#!/usr/bin/env bash
# shellcheck disable=SC2015,SC2016 # pass/fail lines and eval strings are written this way on purpose
# Runs deploy-staging.yml's own build steps on a real student-portal checkout,
# then its publish check, so a file in the real tree that publish would refuse
# is caught before a deploy. Steps are read from the workflow file itself, so
# the test runs exactly the code a deploy runs. Changes only a temporary
# copy: never the checkout itself, GitHub or a database.
#
# Usage: tests/run-build-steps.sh <student-portal checkout>
set -euo pipefail

here="$(cd "$(dirname "$0")/.." && pwd)"
workflow="$here/.github/workflows/deploy-staging.yml"
src="$(cd "${1:?usage: run-build-steps.sh <student-portal checkout>}" && pwd)"
work="$(mktemp -d)"
trap 'rm -rf -- "$work"' EXIT

# Prints the run block of the step with this exact name, unindented.
step() {
  python3 - "$workflow" "$1" <<'PY'
import sys
text = open(sys.argv[1]).read()
marker = f"- name: {sys.argv[2]}\n"
assert text.count(marker) == 1, f"step not found exactly once: {sys.argv[2]}"
rest = text[text.index(marker):]
rest = rest[rest.index("        run: |\n") + len("        run: |\n"):]
lines = []
for line in rest.split("\n"):
    if line.strip() and not line.startswith("          "):
        break
    lines.append(line[10:])
print("\n".join(lines))
PY
}

export STAGING_SUPABASE_URL="https://xbblgtrfwgeiyttdlbue.supabase.co"
export STAGING_SUPABASE_PUBLISHABLE_KEY="sb_publishable_test_only"
export PRODUCTION_REF="eokvngifir""jgfozzbieu"
export DEPLOY_REF="test" PREVIEW=""
fails=0
pass() { echo "PASS: $1"; }
fail() { echo "FAIL: $1"; fails=$((fails + 1)); }

# Run a step in a directory; $1 = dir, $2 = step name, rest = extra env.
run_step() {
  local dir="$1" name="$2"; shift 2
  (cd "$dir" && env GITHUB_STEP_SUMMARY="$work/summary" "$@" bash -c "$(step "$name")")
}

# 1. The real tree: every build step, then the publish check.
cp -R "$src/." "$work/src"
: > "$work/summary"
for name in "Assemble single-origin site (same layout as production)" \
            "Point the site at the staging database" \
            "Mark every page as staging and hide it from search engines" \
            "Write version tags" \
            "Verify the assembled staging site" \
            "Remove .git and .github folders from the build"; do
  if run_step "$work/src" "$name" > "$work/out" 2>&1; then pass "build step: $name"
  else fail "build step: $name"; cat "$work/out"; fi
done
nested="$(cd "$work/src/_site" && find . -mindepth 1 \( -name .git -o -name .github \) -print)"
[ -z "$nested" ] && pass "real tree: no .git or .github folder left" || fail "real tree: still holds $nested"
if run_step "$work/src" "Check the build before publishing" BUILD_DIR=_site > "$work/out" 2>&1; then
  pass "real tree: publish check accepts the build"
else
  fail "real tree: publish check refused the build"; cat "$work/out"
fi
echo "Removed from the real tree:"; sed -n 's/^- /  /p' "$work/summary"

# 2. Nested .github and .git folders are removed and named in the summary.
site="$work/src/_site"
mkdir -p "$site/sim/labs/x/.github/workflows" "$site/labs/y/.git"
echo "on: push" > "$site/sim/labs/x/.github/workflows/ci.yml"
echo "ref: x" > "$site/labs/y/.git/HEAD"
: > "$work/summary"
run_step "$work/src" "Remove .git and .github folders from the build" > /dev/null
[ ! -e "$site/sim/labs/x/.github" ] && [ ! -e "$site/labs/y/.git" ] && pass "planted .github and .git removed" || fail "planted folders still there"
grep -qx -- '- `sim/labs/x/.github`' "$work/summary" && grep -qx -- '- `labs/y/.git`' "$work/summary" \
  && pass "summary names each removed path" || { fail "summary does not name the removed paths"; cat "$work/summary"; }
[ -f "$site/.nojekyll" ] && pass ".nojekyll kept" || fail ".nojekyll removed"

# 3. The publish check stays strict: anything that still reaches it fails.
refused() { # $1 = what, $2 = setup, $3 = undo
  eval "$2"
  if run_step "$work/src" "Check the build before publishing" BUILD_DIR=_site > "$work/out" 2>&1; then
    fail "publish check accepted a build with $1"
  else
    grep -q '::error::' "$work/out" && pass "publish check refuses $1" || fail "no error for $1"
  fi
  eval "$3"
}
refused "a .github folder" 'mkdir -p "$site/a/.github"' 'rm -rf -- "$site/a"'
refused "a .git folder" 'mkdir -p "$site/a/.git"' 'rm -rf -- "$site/a"'
refused "a link" 'ln -s /etc/hosts "$site/link"' 'rm -f -- "$site/link"'
refused "a preview/ folder" 'mkdir -p "$site/preview/hdesk-x"' 'rm -rf -- "$site/preview"'
refused "the production ref" 'echo "$PRODUCTION_REF" > "$site/prod.txt"' 'rm -f -- "$site/prod.txt"'
if run_step "$work/src" "Check the build before publishing" BUILD_DIR=_site > /dev/null 2>&1; then
  pass "clean build accepted again after each case"
else
  fail "clean build refused after the cases"
fi

# 4. Version tags (2026-12-27): script present, missing and failing. Stand-in
# scripts, so the cases hold whether or not the checkout has the real one.
stamp="$work/src/bin/stamp-asset-tags.py"
cat > "$stamp" <<'PY'
import os, pathlib, sys
assert sys.argv[1:] == ['_site'] and sys.flags.isolated
assert os.environ['STAGING_SUPABASE_URL'] in pathlib.Path('_site/supabase-config.js').read_text()
pathlib.Path('_site/stamped.txt').write_text('stamped')
PY
run_step "$work/src" "Write version tags" > "$work/out" 2>&1 && [ -f "$site/stamped.txt" ] \
  && pass "version tags: script present, it runs on _site" || { fail "version tags: script present"; cat "$work/out"; }

rm -f -- "$stamp"
run_step "$work/src" "Write version tags" > "$work/out" 2>&1 \
  && grep -qx "No version tag script in this commit; tags left as written." "$work/out" \
  && pass "version tags: script missing, the build carries on" || { fail "version tags: script missing"; cat "$work/out"; }

echo 'raise SystemExit("stand-in failure")' > "$stamp"
if run_step "$work/src" "Write version tags" > "$work/out" 2>&1; then
  fail "version tags: script failed but the step passed"
else
  grep -qx "stand-in failure" "$work/out" && pass "version tags: script fails, the step fails" \
    || { fail "version tags: step failed for another reason"; cat "$work/out"; }
fi

echo
if [ "$fails" -gt 0 ]; then echo "$fails check(s) failed."; exit 1; fi
echo "All build-step checks passed."
