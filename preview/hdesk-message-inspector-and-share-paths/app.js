/* MNT Academy portal — router, Supabase auth, entitlement gating.
 *
 * Everything visual here is assembled from tokens already shipping on
 * mntacademy.com (see docs/MNT_DESIGN_TOKENS.md). No new design system.
 *
 * Auth is real Supabase Auth (see portal/supabase-config.js for the client).
 * Students sign in with a login ID like "4957361987-SOCAN", never an email —
 * loginIdToEmail() maps it to the synthetic email Supabase Auth actually uses
 * under the hood. See supabase/migrations/20260828120000_students_admin.sql.
 */

/* Mirrors bin/provision-students.js's TRACKCODE map. The old per-student
 * `enrollments`/`programs` tables were dropped by
 * supabase/migrations/20260828160000_simplify_schema.sql (docs/specs/architecture.md
 * Sprint 1) in favor of a single `track_code` column on `students` — access is
 * now derived from that column instead of joined from the dropped tables. */
const TRACK_CODE_TO_PROGRAM_SLUG = {
  SOCAN: 'soc-analyst',
  HDESK: 'it-support',
  AIENG: 'ai-ml',
  ELECT: 'electrical',
};

/* The simulator lives on its own origin in local development (its own server on
 * 8767, so each half can be reloaded independently) but is a sibling directory
 * on the deployed build, where the Pages workflow mounts portal/ at / and ui/
 * at sim/. Resolving this at runtime rather than hardcoding it is what lets one
 * codebase serve both without a build step — a hardcoded 127.0.0.1 points every
 * deployed Launch Lab button at the visitor's own laptop. */
const SIM_ORIGIN = ['127.0.0.1', 'localhost'].includes(location.hostname)
  ? 'http://127.0.0.1:8767/'
  : location.origin + location.pathname.replace(/[^/]*$/, '') + 'sim/';

/* ---------------------------------------------------------------- session */

function loginIdToEmail(loginId) {
  return loginId.trim().toLowerCase() + STUDENT_EMAIL_DOMAIN;
}

/* Display-only fallback for when a students row can't be found for a
 * session (missing/orphaned row — see admin-provision/provisioning.ts's
 * "students row insert failed" failure mode). Never render the synthetic
 * email's domain to a student; login IDs are otherwise always the
 * students.student_id value, which already carries its real casing. */
function emailToDisplayId(email) {
  return (email || '').split('@')[0];
}

/* currentUser() resolves the Supabase session into the same plain-object shape
 * the rest of this file already expects ({ email, username, name, isAdmin,
 * enrollments: [{ programSlug, status, accessMode, modules }] }) — everything
 * downstream (enrollmentFor, hasModuleAccess, programCard, viewProgram, ...)
 * is untouched and stays synchronous because it only ever reads this resolved
 * object, never calls Supabase directly. Result is cached per page load so
 * render() can call this on every route change without refetching. */
let _cachedUser = null;
let _cachedUserPromise = null;

// The initial screen must always resolve.  A stale auth token, an offline
// browser, or an interrupted profile query should lead to the login screen,
// never leave index.html's loading shell on screen indefinitely.
const MNT_SESSION_RESTORE_TIMEOUT_MS = 12 * 1000;

function settleWithin(promise, label) {
  let timeoutId;
  const timeout = new Promise((_, reject) => {
    timeoutId = setTimeout(() => reject(new Error(`${label} timed out`)), MNT_SESSION_RESTORE_TIMEOUT_MS);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timeoutId));
}

function discardLocalSession() {
  // Local scope only: no network dependency and no attempt to revoke another
  // device's session.  This is recovery for an unusable browser-held token.
  return mntSupabase.auth.signOut({ scope: 'local' }).catch((err) => {
    console.error('Could not clear the local auth session', err);
  });
}

// Split from the old monolithic buildUserFromSession() so signIn() can run
// the queries below concurrently with its login_events / UEBA / site_sessions
// / geofence chain (docs/SESSION_SECURITY_SPEC.md Decision 3) instead of fully
// before it — that chain only ever reads the fields buildCoreUserFromSession()
// returns, never the module/lab detail fetched here, so there was never a
// reason for it to wait on them. Cuts real, otherwise-sequential network
// round-trips off the perceived login-to-portal delay.
async function buildCoreUserFromSession(session) {
  const userId = session.user.id;

  // An instructor is deliberately distinct from an administrator.  The
  // `is_instructor` flag identifies the account type while the assignment
  // roster below is the authority for its course scope.  Do not infer either
  // from a track code: student accounts have track codes too.
  const [studentResult, assignmentResult] = await Promise.all([
    selectOwnStudentRow(userId),
    mntSupabase
      .from('faculty_course_assignments')
      .select('track_code')
      .eq('user_id', userId)
      .eq('active', true),
  ]);
  const studentRow = studentResult.data;
  if (studentResult.error) console.error('Could not load account profile', studentResult.error);
  // Warm the roster-wide name directory in the background; it never blocks
  // sign-in and quietly stays empty against a database without the columns.
  if (studentRow) loadAccountNames();
  if (assignmentResult.error) console.error('Could not load instructor course assignments', assignmentResult.error);
  const instructorTrackCodes = (assignmentResult.data || []).map((row) => row.track_code).filter((code) => !!adminTrackMeta(code));

  // Access is derived from students.track_code, not a joined enrollments row —
  // see the TRACK_CODE_TO_PROGRAM_SLUG comment above. Provisioning only ever
  // creates full-track access today, so this is always a single active,
  // full-access enrollment (or none, for ADMIN / an unrecognized track / a
  // disenrolled student). Disenrollment (admin dashboard, wireAdmin) only
  // ever flips students.is_enrolled — it never deletes the row or the
  // student's progress history — so a disenrolled student still
  // authenticates fine; they just come out of this with no active
  // enrollment, which hasProgramAccess()/viewNoAccess() turn into a locked
  // "You are not enrolled in this program" screen instead of real access.
  const programSlug = studentRow ? TRACK_CODE_TO_PROGRAM_SLUG[studentRow.track_code] : null;
  const enrollments = programSlug && studentRow.is_enrolled !== false
    ? [{ programSlug, status: 'active', accessMode: 'full', modules: [], purchasedAt: null }]
    : [];

  return {
    email: session.user.email,
    username: studentRow ? studentRow.student_id : emailToDisplayId(session.user.email),
    name: studentRow ? studentRow.student_id : emailToDisplayId(session.user.email),
    isAdmin: !!(studentRow && studentRow.is_admin),
    isInstructor: !!(studentRow && studentRow.is_instructor && instructorTrackCodes.length),
    instructorTrackCodes,
    // Academy-level (not per-program) first-login orientation tour state —
    // see AcademyOrientation in orientation.js and the
    // 20260920100000_academy_orientation_state.sql migration.
    academyOrientationCompletedAt: studentRow ? studentRow.academy_orientation_completed_at : null,
    // Display name beside the account number; null until the account-names
    // migration is live and an admin has set one (see accountNameText()).
    firstName: studentRow ? studentRow.first_name || null : null,
    lastName: studentRow ? studentRow.last_name || null : null,
    enrollments,
    // userId/trackCode: added for the module_progress write path (docs/specs/architecture.md
    // §3 Sprint 2). Both come from the studentRow query above, already run for
    // every session — nothing extra is fetched, and it rides the same
    // _cachedUser caching as everything else on this object.
    userId: session.user.id,
    trackCode: studentRow ? studentRow.track_code : null,
  };
}

// moduleCompletion() previously judged "complete" from browser-local
// engagement (localStorage) alone, with no fallback to the module_progress
// rows Supabase actually holds. That meant a student's real progress
// (written from whichever browser/device they did the work on) went
// invisible — back to gray/"Not Started" — the moment they opened the
// portal from a different browser or cleared storage, even though the
// database, admin dashboard, and Last Active all agreed the module was
// done. Fetched once per session here, cached on the user object same as
// buildCoreUserFromSession()'s fields.
//
// The queries below don't depend on each other or on anything the security
// chain in signIn() produces — only on trackCode from the core query — so
// they run via Promise.all rather than sequentially.
/* Official faculty grades (lab_attempt_grades, written by record_lab_grade).
 * RLS gives staff their course's grades and a student their own reviewed
 * attempts' grades. An attempt's newest row is its grade. */
function labTakesOfficialGrade(labKey) {
  return typeof HDESK_PROVE_RUBRICS !== 'undefined' && !!HDESK_PROVE_RUBRICS[labKey];
}

async function fetchOfficialGrades(attemptIds) {
  const grades = new Map();
  if (!attemptIds.length) return grades;
  const { data, error } = await mntSupabase
    .from('lab_attempt_grades')
    .select('lab_attempt_id, decision, official_score, competency_scores, critical_error, critical_error_reason, efficiency_feedback, correction_reason, rubric_version, created_by, created_at')
    .in('lab_attempt_id', attemptIds)
    .order('created_at', { ascending: true });
  if (error) console.error('lab_attempt_grades fetch failed', error);
  (data || []).forEach((row) => grades.set(row.lab_attempt_id, row));
  return grades;
}

/* Records (transcript, evidence bundle, student detail), official-grade labs
 * only: the newest attempt's newest decision is the only one that stands. An
 * approval at or above the pass mark shows its score and date; anything else
 * shows no score and no date. A newest attempt returned with a critical error
 * reads OFFICIAL_CRITICAL_RESULT instead of "In progress" (still no score).
 * Never an older attempt's score, a withdrawn grade or a Fail. Every other
 * lab's record is unchanged. */
const OFFICIAL_CRITICAL_RESULT = 'Critical Error - Not Passed';

function officialLabForModule(moduleKey) {
  const lab = LABS.find((item) => item.module === moduleKey && labTakesOfficialGrade(item.key));
  return lab ? lab.key : null;
}

function officialLabStanding(labKey, attemptRows) {
  const newest = attemptRows.filter((row) => row.lab_key === labKey && row.completed_at)
    .sort((a, b) => String(a.completed_at).localeCompare(String(b.completed_at))).pop() || null;
  const grade = newest && newest.official_grade;
  const score = grade ? Number(grade.official_score) : NaN;
  const mark = newest ? Number(newest.pass_threshold) : NaN;
  const passed = !!(newest && newest.reviewed_at && !newest.redo_requested && grade && grade.decision === 'approved'
    && grade.official_score !== null && grade.official_score !== undefined && (!mark || score >= mark));
  const critical = !!(newest && newest.reviewed_at && newest.redo_requested && grade && grade.critical_error === true);
  // For staff labels only (officialAttemptRecord with staffLabels,
  // adminModuleStatusHtml): the newest attempt is waiting for its review, or
  // was sent back. Student views never read these.
  const awaiting = !!(newest && !newest.reviewed_at);
  const returned = !!(newest && newest.reviewed_at && newest.redo_requested && !critical);
  return { newestId: newest ? newest.id : null, attempted: !!newest, passed, critical, awaiting, returned, score: passed ? score : null, decidedAt: passed ? grade.created_at : null };
}

const OFFICIAL_AWAITING_REVIEW = 'Awaiting review';
const OFFICIAL_RETURNED = 'Returned';
const OFFICIAL_EARLIER_ATTEMPT = 'Earlier attempt: doesn’t count toward the grade';

// One attempt's line in the records, from the decision that stands.
// staffLabels (staff views only): the newest attempt says "Awaiting review"
// or "Returned", and an older finished attempt says it doesn't count,
// instead of "In progress". Students' own downloads keep "In progress".
function officialAttemptRecord(row, standing, staffLabels = false) {
  return standing.passed && row.id === standing.newestId
    ? { status: 'Pass', state: 'complete', score: standing.score, date: standing.decidedAt }
    : standing.critical && row.id === standing.newestId
      ? { status: OFFICIAL_CRITICAL_RESULT, state: 'in_progress', score: null, date: null }
      : staffLabels && standing.awaiting && row.id === standing.newestId
        ? { status: OFFICIAL_AWAITING_REVIEW, state: 'in_progress', score: null, date: null, awaiting: true }
        : staffLabels && standing.returned && row.id === standing.newestId
          ? { status: OFFICIAL_RETURNED, state: 'in_progress', score: null, date: null }
          : staffLabels && row.completed_at && row.id !== standing.newestId
            ? { status: OFFICIAL_EARLIER_ATTEMPT, state: 'earlier_attempt', score: null, date: null }
            : { status: 'In progress', state: 'in_progress', score: null, date: null };
}

// A correction gives an attempt a second decision. The student sees only the
// newest decision's notes; earlier ones stay in the record and on the staff
// views. record_lab_grade saves a decision's grade and notes in one
// transaction, so they share a created_at.
function latestDecisionNotes(feedback, grade) {
  if (!grade || !grade.created_at) return feedback;
  const decided = Date.parse(grade.created_at);
  return feedback.filter((row) => !row.created_at || Date.parse(row.created_at) >= decided);
}

// Records and review lists: an official-grade lab reports the official score.
// lab_attempts.score stays what it is on every other lab.
async function applyOfficialLabGrades(rows) {
  const graded = rows.filter((row) => row.id && labTakesOfficialGrade(row.lab_key));
  const grades = await fetchOfficialGrades(graded.map((row) => row.id));
  graded.forEach((row) => {
    const grade = grades.get(row.id);
    row.official_grade = grade || null;
    row.score = grade ? grade.official_score : null;
  });
  return rows;
}

// Staff review: a note belongs to the decision saved with it. record_lab_grade
// saves both in one transaction, so a note goes to the newest decision no later
// than the note, or the oldest if it's older than them all. grades: newest first.
function labDecisionsWithNotes(grades, notes) {
  const decisions = grades.map((grade) => ({ ...grade, notes: [] }));
  (notes || []).forEach((note) => {
    const at = Date.parse(note.created_at);
    const home = decisions.find((grade) => Date.parse(grade.created_at) <= at) || decisions[decisions.length - 1];
    if (home) home.notes.push(note);
  });
  return decisions;
}

// Staff review: every decision on each official-grade attempt, newest first,
// with its notes. Only Lab Attempts asks, and other labs make no extra read. If
// a read fails the row has no history, and the panel says so.
async function applyOfficialGradeHistory(rows) {
  const graded = rows.filter((row) => row.id && row.official_grade && labTakesOfficialGrade(row.lab_key));
  const gradesByAttempt = new Map();
  const notesByAttempt = new Map();
  const add = (map, row) => map.set(row.lab_attempt_id, [...(map.get(row.lab_attempt_id) || []), row]);
  let complete = true;
  for (let index = 0; index < graded.length; index += 100) {
    const ids = graded.slice(index, index + 100).map((row) => row.id);
    const { data: grades, error: gradesError } = await mntSupabase
      .from('lab_attempt_grades')
      .select('lab_attempt_id, decision, official_score, competency_scores, critical_error, critical_error_reason, efficiency_feedback, correction_reason, rubric_version, created_by, created_at')
      .in('lab_attempt_id', ids)
      .order('created_at', { ascending: false });
    const { data: notes, error: notesError } = await mntSupabase
      .from('lab_attempt_feedback')
      .select('lab_attempt_id, item_label, comment, created_at')
      .in('lab_attempt_id', ids)
      .order('created_at', { ascending: true });
    if (gradesError || notesError) {
      console.error('official grade history fetch failed', gradesError || notesError);
      complete = false;
      break;
    }
    (grades || []).forEach((row) => add(gradesByAttempt, row));
    (notes || []).forEach((row) => add(notesByAttempt, row));
  }
  graded.forEach((row) => {
    row.official_grade_history = complete && gradesByAttempt.has(row.id)
      ? labDecisionsWithNotes(gradesByAttempt.get(row.id), notesByAttempt.get(row.id))
      : null;
  });
  return rows;
}

async function fetchUserDetails(userId, trackCode) {
  let remoteModuleProgress = {};
  let remoteVerifiedModuleProgress = {};
  let remoteModuleEvidence = {};
  let remoteModuleDetail = {};
  let remoteCaseState = {};
  // False when the module_progress read failed: remoteCaseState is then unknown.
  let caseStateLoaded = false;
  let openLabRedosByModuleKey = {};
  // Most recent attempt per lab, so a lab's submit control can tell
  // "under review" (reviewed_at null) from "graded" without another query.
  let latestLabAttemptByKey = {};
  let reviewedLabFeedbackByLabKey = {};
  // Instructor notes on each lab whose latest attempt was sent back, by lab
  // key (openLabRedosByModuleKey keeps only one lab per module).
  let openLabRedoFeedbackByLabKey = {};
  // The required labs of each module, from course_module_labs: the same list
  // student_verified_module_progress checks. null when the read failed, so
  // callers fall back to the client's LABS catalogue.
  let requiredLabsByModuleKey = null;
  let studentMessages = [];
  // True only when this student's lab_attempts read succeeded, so an empty
  // latestLabAttemptByKey means "no attempt" rather than "not loaded".
  let labAttemptsLoaded = false;
  // Help Desk only: what is left before Module 12 opens (see hasModuleAccess).
  let capstoneGate = { loaded: false, items: [] };
  if (!trackCode) {
    return { remoteModuleProgress, remoteVerifiedModuleProgress, remoteModuleEvidence, remoteModuleDetail, remoteCaseState, caseStateLoaded, openLabRedosByModuleKey, openLabRedoFeedbackByLabKey, latestLabAttemptByKey, labAttemptsLoaded, reviewedLabFeedbackByLabKey, requiredLabsByModuleKey, studentMessages, capstoneGate };
  }

  const [
    { data: progressRows, error: progressError },
    verifiedResult,
    evidenceResult,
    { data: attemptRows, error: attemptsError },
    { data: messageRows, error: messagesError },
    { data: requiredLabRows, error: requiredLabsError },
    capstoneGateResult,
  ] = await Promise.all([
    mntSupabase.from('module_progress').select('module_key, state, detail, case_state').eq('user_id', userId).eq('track_code', trackCode),
    // This view is the institutional completion record.  It derives a
    // module's status from the required, passing assessment attempts (and
    // any declared detail requirements), rather than trusting a browser
    // engagement flag or a historical module_progress badge.
    mntSupabase.from('student_verified_module_progress').select('module_key, complete').eq('track_code', trackCode),
    mntSupabase.from('module_completion_evidence').select('module_key, evidence_key').eq('track_code', trackCode),
    // Lab Grading & Notification System, Sprint 2 (see
    // docs/workstreams/lab-grading-notification-system/STATE.md): a student's own open redos,
    // keyed by module so moduleCard() can show the banner on the right card
    // with zero per-module-file changes. "Open" = this lab's single most
    // recent attempt (recordLabAttempt() never upserts — every attempt is a
    // new row) is the one an instructor sent back. A resubmission is a brand
    // new, later row; the moment it lands it becomes "most recent" and the
    // redo clears on its own — no separate acknowledgment step needed.
    mntSupabase
      .from('lab_attempts')
      .select('id, lab_key, completed_at, reviewed_at, redo_requested, superseded_at, score, pass_threshold')
      .eq('user_id', userId)
      .eq('track_code', trackCode)
      .not('completed_at', 'is', null)
      .order('completed_at', { ascending: false }),
    // RLS returns only this student's thread rows. Faculty replies are rows
    // in the same table, so one query drives the student's full inbox.
    mntSupabase
      .from('student_messages')
      .select('id, thread_id, subject, body, sender_role, sender_identity, track_code, context, created_at, read_at')
      .eq('student_id', userId)
      .eq('track_code', trackCode)
      .order('created_at', { ascending: true }),
    // Only the labs that gate completion; Practice It rows (gates_completion
    // false) still save and upload evidence but never make a module required.
    mntSupabase.from('course_module_labs').select('module_key, lab_key').eq('track_code', trackCode).eq('gates_completion', true),
    trackCode === 'HDESK' ? loadCapstoneGate(userId) : Promise.resolve(null),
  ]);
  if (capstoneGateResult) capstoneGate = capstoneGateResult;

  if (progressError) {
    console.error('fetchUserDetails: module_progress fetch failed', progressError);
  } else {
    remoteModuleProgress = Object.fromEntries((progressRows || []).map((r) => [r.module_key, r.state]));
    remoteModuleDetail = Object.fromEntries((progressRows || []).map((r) => [r.module_key, r.detail || {}]));
    remoteCaseState = Object.fromEntries((progressRows || []).map((r) => [r.module_key, r.case_state || {}]));
    caseStateLoaded = true;
  }
  if (verifiedResult.error) {
    console.error('fetchUserDetails: verified module progress fetch failed', verifiedResult.error);
  } else {
    remoteVerifiedModuleProgress = Object.fromEntries((verifiedResult.data || []).map((r) => [r.module_key, r.complete === true]));
  }
  if (evidenceResult.error) {
    console.error('fetchUserDetails: module completion evidence fetch failed', evidenceResult.error);
  } else {
    remoteModuleEvidence = (evidenceResult.data || []).reduce((byModule, row) => {
      byModule[row.module_key] = { ...(byModule[row.module_key] || {}), [row.evidence_key]: true };
      return byModule;
    }, {});
  }

  if (attemptsError) {
    console.error('fetchUserDetails: lab_attempts redo fetch failed', attemptsError);
  } else {
    labAttemptsLoaded = true;
    const latestByLabKey = new Map();
    (attemptRows || []).forEach((row) => {
      if (!latestByLabKey.has(row.lab_key)) latestByLabKey.set(row.lab_key, row);
    });
    latestByLabKey.forEach((row, labKey) => {
      latestLabAttemptByKey[labKey] = { completedAt: row.completed_at, reviewedAt: row.reviewed_at || null, redoRequested: row.redo_requested === true, supersededAt: row.superseded_at || null, belowPass: typeof row.score === 'number' && row.score < (row.pass_threshold ?? 70) };
    });
    // Only labs with official grades ask; every other lab makes no extra read.
    const gradedLatest = Array.from(latestByLabKey.values()).filter((row) => row.reviewed_at && labTakesOfficialGrade(row.lab_key));
    let latestGrades = new Map();
    if (gradedLatest.length) {
      const grades = await fetchOfficialGrades(gradedLatest.map((row) => row.id));
      latestGrades = grades;
      gradedLatest.forEach((row) => {
        const grade = grades.get(row.id);
        latestLabAttemptByKey[row.lab_key].officialScore = grade ? grade.official_score : null;
        latestLabAttemptByKey[row.lab_key].criticalError = !!(grade && grade.critical_error);
      });
    }
    const openAttempts = Array.from(latestByLabKey.values()).filter((row) => row.redo_requested);
    // Notes left while approving were saved but never shown to the learner.
    const approvedAttempts = Array.from(latestByLabKey.values()).filter((row) => row.reviewed_at && !row.redo_requested);
    if (openAttempts.length || approvedAttempts.length) {
      const { data: feedbackRows, error: feedbackError } = await mntSupabase
        .from('lab_attempt_feedback')
        .select('lab_attempt_id, item_label, comment, created_at')
        .in('lab_attempt_id', [...openAttempts, ...approvedAttempts].map((row) => row.id))
        .order('created_at', { ascending: true });
      if (feedbackError) console.error('fetchUserDetails: lab_attempt_feedback fetch failed', feedbackError);
      const feedbackByAttemptId = new Map();
      // A row with no comment is not a note (empty section boxes were saved
      // as blank rows by the first per-section build on 2026-10-17).
      (feedbackRows || []).filter((row) => String(row.comment || '').trim() && latestDecisionNotes([row], latestGrades.get(row.lab_attempt_id)).length).forEach((row) => {
        const list = feedbackByAttemptId.get(row.lab_attempt_id) || [];
        list.push(row);
        feedbackByAttemptId.set(row.lab_attempt_id, list);
      });
      approvedAttempts.forEach((row) => {
        const items = feedbackByAttemptId.get(row.id) || [];
        if (items.length) reviewedLabFeedbackByLabKey[row.lab_key] = items;
      });
      openAttempts.forEach((row) => {
        openLabRedoFeedbackByLabKey[row.lab_key] = feedbackByAttemptId.get(row.id) || [];
        const lab = LABS.find((l) => l.key === row.lab_key);
        // Stale/renamed or retired lab key: nothing the student can redo.
        if (!lab || lab.retired === true) return;
        openLabRedosByModuleKey[lab.module] = {
          labKey: row.lab_key,
          labTitle: lab.title,
          feedback: feedbackByAttemptId.get(row.id) || [],
        };
      });
    }
  }

  if (messagesError) {
    console.error('fetchUserDetails: student_messages fetch failed', messagesError);
  } else {
    studentMessages = messageRows || [];
  }

  if (requiredLabsError) {
    console.error('fetchUserDetails: course_module_labs fetch failed; module cards fall back to the LABS catalogue', requiredLabsError);
  } else {
    requiredLabsByModuleKey = {};
    (requiredLabRows || []).forEach((row) => {
      requiredLabsByModuleKey[row.module_key] = [...(requiredLabsByModuleKey[row.module_key] || []), row.lab_key];
    });
  }

  return { remoteModuleProgress, remoteVerifiedModuleProgress, remoteModuleEvidence, remoteModuleDetail, remoteCaseState, caseStateLoaded, openLabRedosByModuleKey, openLabRedoFeedbackByLabKey, latestLabAttemptByKey, labAttemptsLoaded, reviewedLabFeedbackByLabKey, requiredLabsByModuleKey, studentMessages, capstoneGate };
}

async function buildUserFromSession(session) {
  const core = await buildCoreUserFromSession(session);
  // Faculty never load learner-only progress or their own inbox as if they
  // were a student. Their course dashboard performs its own scoped reads.
  if (core.isInstructor && !core.isAdmin) return core;
  // Before anything reads browser-held progress: an admin may have reset
  // this test account since this browser last saw it.
  await applyPendingProgressReset(core);
  const details = await fetchUserDetails(core.userId, core.trackCode);
  const user = { ...core, ...details };
  restoreSimulatorDrafts(user);
  return user;
}

async function currentUser() {
  if (_cachedUser !== null) return _cachedUser;
  if (_cachedUserPromise) return _cachedUserPromise;
  _cachedUserPromise = (async () => {
    try {
      const { data: { session } } = await settleWithin(mntSupabase.auth.getSession(), 'Session restoration');
      if (!session) {
        _cachedUser = null;
        return null;
      }
      const { data: registered, error: registrationError } = await settleWithin(
        mntSupabase.rpc('has_valid_site_session'),
        'Login security check',
      );
      if (registrationError || registered !== true) {
        if (registrationError) console.error('Could not validate registered login session', registrationError);
        _cachedUser = null;
        await discardLocalSession();
        return null;
      }
      const user = await settleWithin(buildUserFromSession(session), 'Account restoration');
      _cachedUser = user;
      return user;
    } catch (err) {
      console.error('Unable to restore portal session; returning to login', err);
      _cachedUser = null;
      await discardLocalSession();
      return null;
    }
  })();
  try {
    return await _cachedUserPromise;
  } finally {
    _cachedUserPromise = null;
  }
}

/* The Edge Function holds the Auth tokens until UEBA, session-cap, and
 * geofence checks have completed. It creates the trusted site_sessions row
 * itself; the browser never gets permission to register one. */
async function signIn(identifier, password) {
  let response;
  try {
    response = await fetch(`${MNT_SUPABASE_URL}/functions/v1/secure-login`, {
      method: 'POST',
      headers: { apikey: MNT_SUPABASE_ANON_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ identifier, password }),
    });
  } catch (err) {
    console.error('secure-login request failed', err);
    return null;
  }
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    if (payload.action === 'session_limit') return 'session_limit';
    if (payload.action === 'geo_blocked') return 'geo_blocked';
    if (payload.error !== 'Invalid credentials') console.error('secure-login rejected request', payload.error || response.status);
    return null;
  }
  const { data, error } = await mntSupabase.auth.setSession({
    access_token: payload.access_token,
    refresh_token: payload.refresh_token,
  });
  if (error || !data.session) {
    console.error('Could not install secure-login session', error);
    return null;
  }
  _cachedUser = null;
  _cachedUserPromise = null;
  adminRosterCohortSelection = 'all';
  const core = await buildCoreUserFromSession(data.session);
  if (payload.login_event_id) recordLoginGeo(payload.login_event_id);
  // Same check as buildUserFromSession: this path renders without a reload,
  // so an admin's reset must clear this browser before details are read.
  // It returns at once for admins and instructors.
  await applyPendingProgressReset(core);
  const detailsPromise = core.isInstructor && !core.isAdmin
    ? Promise.resolve({})
    : fetchUserDetails(core.userId, core.trackCode);
  const user = { ...core, ...(await detailsPromise) };
  restoreSimulatorDrafts(user);
  _cachedUser = user;
  return user;
}

// Simulator drafts saved at the last sign-out come back to this browser, after
// either way of signing in. A failure here must not fail the sign-in.
function restoreSimulatorDrafts(user) {
  if (user.trackCode !== 'HDESK' || user.isAdmin || user.isInstructor || typeof itsRestoreSimulatorDrafts !== 'function') return;
  try { itsRestoreSimulatorDrafts(user); } catch (err) { console.error('restoring simulator drafts failed', err); }
}

/* Location enrichment for the event secure-login just inserted (supabase/
 * functions/record-login-geo, 20260901130000_login_event_geo.sql). Separate,
 * fire-and-forget follow-up call rather than columns the client inserts
 * itself: the client can't see, and must never be trusted to report, its own
 * IP — the Edge Function reads the real request IP server-side instead. Same
 * session-access idiom as callAdminProvision() below. Never throws past this
 * function: a failed lookup only means the Activity Monitor shows no
 * location for this sign-in, never a broken login. */
function recordLoginGeo(loginEventId) {
  mntSupabase.auth.getSession()
    .then(({ data: { session } }) => {
      const accessToken = session && session.access_token;
      if (!accessToken) return;
      return fetch(`${MNT_SUPABASE_URL}/functions/v1/record-login-geo`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({ login_event_id: loginEventId }),
      });
    })
    .then((res) => {
      if (res && !res.ok) console.error('record-login-geo request failed', res.status);
    })
    .catch((err) => console.error('record-login-geo threw', err));
}

async function signOut(reason = 'user_signed_out', draftsSaved = false) {
  // A tour card left open would keep #app inert (and Tab trapped) on the login page.
  if (typeof AcademyOrientation !== 'undefined') AcademyOrientation.close();
  // The same for the admin dialogs: a diploma preview or reset modal would keep the login page inert.
  closeDiplomaCertificate();
  document.getElementById('test-reset-modal')?.remove();
  document.getElementById('signout-warning')?.remove();
  // Close this JWT session's open site_sessions row before sign-out invalidates
  // the identity the database policy uses. Best-effort,
  // non-blocking: wrapped so a failed/erroring close can never stop the real
  // sign-out from completing. RLS binds this update to the current JWT
  // session_id, so a different active device is left alone.
  // reason defaults to the manual-click case; wireIdleSignOut() below passes
  // 'idle_timeout' instead so the Activity Monitor can tell the two apart —
  // both are the only values the self-update RLS policy accepts
  // (20260901140000_site_sessions_idle_timeout.sql).
  // Land any debounced lab work first: once the session is gone the write
  // would fail RLS and the learner's last edits would be lost.
  const signingOutUser = await currentUser().catch(() => null);
  // Bounded wait: a stalled network must not hang sign-out. Anything that has
  // not landed keeps its unsynced marker and is therefore kept below.
  try {
    let giveUp;
    await Promise.race([settlePendingCaseStateWrites(), new Promise((resolve) => { giveUp = setTimeout(resolve, 3000); })])
      .finally(() => clearTimeout(giveUp));
  } catch (err) { console.error('pending case_state flush before sign-out failed', err); }
  // The purge below deletes the simulator's drafts: copy them to the account
  // first, unless requestSignOut() just did. Bounded, and it never rejects.
  if (!draftsSaved && signingOutUser && typeof itsSaveSimulatorDrafts === 'function') await itsSaveSimulatorDrafts(signingOutUser);
  // Shared PC: remove this student's server-synced cached lab answers (keeps
  // any lab whose unsynced marker is still set).
  if (signingOutUser) {
    try {
      LabRuntime.clearStudentLocalState(signingOutUser);
      // Engagement keys are intentionally kept until they have a server copy.
    } catch (err) { console.error('local student state clear failed', err); }
  }
  // No live-refresh probe may run against the session being closed.
  if (portalLiveRefresh) portalLiveRefresh.stop();
  try {
    const outgoingUser = await currentUser();
    if (outgoingUser && outgoingUser.userId) {
      const { error } = await mntSupabase
        .from('site_sessions')
        .update({ ended_at: new Date().toISOString(), ended_reason: reason })
        .eq('user_id', outgoingUser.userId)
        .is('ended_at', null);
      if (error) console.error('site_sessions self-close failed', error);
    }
  } catch (err) {
    console.error('site_sessions self-close threw', err);
  }
  await mntSupabase.auth.signOut();
  _cachedUser = null;
  _cachedUserPromise = null;
  ACCOUNT_NAMES.byStudentId.clear();
  ACCOUNT_NAMES.byUserId.clear();
  ACCOUNT_NAMES.ready = null;
  // The SOC Instructor Guide holds answer keys: drop it with the session.
  if (typeof SocInstructorGuide !== 'undefined') SocInstructorGuide.reset();
  // Staff-only Prove It recommendations (SOC Submission Sheet, Help Desk
  // grading card) go with the session too.
  if (typeof socProveResetRecommendations === 'function') socProveResetRecommendations();
  if (typeof itsProveResetStaffCaches === 'function') itsProveResetStaffCaches();
  // Purge defender-lab.* keys, or the next student on this browser inherits
  // the previous one's lab environment. PLATFORM_ARCHITECTURE.md §7.2.
  Object.keys(localStorage)
    .filter((k) => k.startsWith('defender-lab.'))
    .forEach((k) => localStorage.removeItem(k));
  Object.keys(sessionStorage)
    .filter((k) => k.startsWith('defender-lab.'))
    .forEach((k) => sessionStorage.removeItem(k));
  // replaceState, not location.hash: signing out should not leave the portal
  // sitting one Back press away.
  history.replaceState(null, '', '#/login');
  render();
}

/* The Sign Out buttons. Signing out deletes the Help Desk simulator's drafts
 * (the defender-lab.* purge above), so they are saved to the account first and
 * the student is asked only about what could not be saved. The idle timer
 * calls signOut() directly: nobody is there to answer. A failed check never
 * blocks signing out. */
let signOutRequestRunning = false;

// control: the button clicked, when focus returns elsewhere (the Menu).
async function requestSignOut(trigger, control) {
  if (signOutRequestRunning) return;
  signOutRequestRunning = true;
  // The save can take seconds: say so on the control.
  const busy = [...new Set([trigger, control])].filter(Boolean).map((el) => {
    const html = el.innerHTML;
    el.setAttribute('aria-busy', 'true');
    el.textContent = 'Signing Out…';
    return () => { el.innerHTML = html; el.removeAttribute('aria-busy'); };
  });
  const done = () => { busy.forEach((restore) => restore()); signOutRequestRunning = false; };
  try {
    let unsaved = [];
    let user = null;
    try {
      user = await currentUser();
      if (user && typeof itsSaveSimulatorDrafts === 'function') unsaved = await itsSaveSimulatorDrafts(user);
    } catch (err) {
      console.error('saving unsubmitted work failed', err);
      try { if (user) unsaved = itsUnsubmittedSimulatorWork(user); } catch (listError) { console.error('unsubmitted work check failed', listError); }
    }
    if (!unsaved.length) { await signOut(undefined, true); return; }
    done(); // before the box, which returns focus to the control
    openSignOutWarning(unsaved, trigger);
  } finally {
    done();
  }
}

function openSignOutWarning(drafts, trigger) {
  document.getElementById('signout-warning')?.remove();
  const pane = document.createElement('div');
  pane.id = 'signout-warning';
  pane.className = 'fixed inset-0 flex items-center justify-center p-4 bg-slate-950/50';
  pane.style.zIndex = '2100'; // above the orientation tour (2000-2002), like the message pane
  pane.innerHTML = `
    <section role="alertdialog" aria-modal="true" aria-labelledby="signout-warning-title" aria-describedby="signout-warning-text" class="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-2xl">
      <div class="border-b border-gray-200 px-6 py-4">
        <h2 id="signout-warning-title" class="text-xl font-bold text-[var(--mn-mission-blue-dark)]">You Have Unfinished Lab Work</h2>
      </div>
      <div class="space-y-4 px-6 py-5">
        <div id="signout-warning-text" class="space-y-3 text-sm leading-relaxed text-gray-800">
          <p>This work is not confirmed as saved to your account. Signing out removes it from this browser:</p>
          <ul class="list-disc pl-5 font-semibold">${drafts.map((label) => `<li>${esc(label)}</li>`).join('')}</ul>
          <p>To keep working on it, stay signed in.</p>
        </div>
        <div class="flex flex-wrap justify-end gap-3">
          <button type="button" data-signout-anyway class="min-h-[44px] rounded-lg border border-[var(--mn-mission-blue)] bg-white px-4 py-2 text-sm font-semibold text-[var(--mn-mission-blue)] hover:bg-gray-50">Sign Out Anyway</button>
          <button type="button" data-signout-stay class="min-h-[44px] rounded-lg bg-[var(--mn-mission-blue)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--mn-mission-blue-dark)]">Stay Signed In</button>
        </div>
      </div>
    </section>`;
  let layer = null;
  const close = () => {
    pane.remove();
    if (layer) layer.close(false);
    trigger?.focus();
  };
  const stay = pane.querySelector('[data-signout-stay]');
  stay.addEventListener('click', close);
  pane.querySelector('[data-signout-anyway]').addEventListener('click', () => signOut(undefined, true)); // removes this pane first
  pane.addEventListener('click', (event) => { if (event.target === pane) close(); });
  document.body.appendChild(pane);
  if (typeof MntModal !== 'undefined') layer = MntModal.open(pane.querySelector('[role="alertdialog"]'), { onEscape: close, initialFocus: stay, restoreFocus: null });
  else {
    layer = plainEscapeLayer(pane, close);
    stay.focus();
  }
}

/* Auto sign-out after MNT_IDLE_TIMEOUT_MS of no mouse/keyboard/touch/scroll
 * activity — site-owner request: previously signOut() only ever fired from
 * an explicit click (or an admin's admin_force_sign_out()), so a browser
 * left open kept its session alive indefinitely. Wired once at startup, not
 * re-wired on every render() (these are document-level listeners, so they
 * survive render()'s DOM rebuilds on their own). The timer keeps running
 * whether or not anyone is signed in; the actual signOut() call only fires
 * if currentUser() resolves to a real session, so idle time on the login
 * screen itself is a no-op beyond resetting a timer nothing is watching. */
const MNT_IDLE_TIMEOUT_MS = 60 * 60 * 1000;
let _idleTimer = null;
// The simulator runs in its own tab, where the listeners below can't see it.
// It writes the time of the student's last action here (hdActivityMark in
// ui/helpdesk.js), and every open portal tab gets a storage event.
const SIMULATOR_ACTIVITY_KEY = 'defender-lab.activity';

// How long ago the simulator was last used; Infinity when unknown.
function simulatorIdleMs() {
  let at = 0;
  try { at = Number(localStorage.getItem(SIMULATOR_ACTIVITY_KEY)); } catch (_) { /* storage blocked */ }
  const age = Date.now() - at;
  return at > 0 && age >= 0 ? age : Infinity;
}

function resetIdleTimer(delay = MNT_IDLE_TIMEOUT_MS) {
  if (_idleTimer) clearTimeout(_idleTimer);
  _idleTimer = setTimeout(async () => {
    // A tab the browser had paused can run this before the storage event lands.
    const idle = simulatorIdleMs();
    if (idle < MNT_IDLE_TIMEOUT_MS) { resetIdleTimer(MNT_IDLE_TIMEOUT_MS - idle); maybeSendHeartbeat(); return; }
    const user = await currentUser();
    if (user) await signOut('idle_timeout');
  }, delay);
}

/* Server-side backstop for the timer above (supabase/migrations/20260901150000_
 * site_sessions_idle_enforcement.sql, close_idle_site_sessions() + its
 * pg_cron sweep). resetIdleTimer() alone only closes a session if THIS
 * browser tab is still alive, unthrottled, and running past this feature's
 * ship date — nothing catches a closed/backgrounded/pre-existing tab. The
 * cron sweep instead measures idleness against site_sessions.last_seen_at,
 * which this function bumps on the same real-activity events as
 * resetIdleTimer(), throttled so it writes at most once per
 * MNT_HEARTBEAT_INTERVAL_MS rather than on every mousemove. */
const MNT_HEARTBEAT_INTERVAL_MS = 5 * 60 * 1000;
let _lastHeartbeatAt = 0;

function maybeSendHeartbeat() {
  const now = Date.now();
  if (now - _lastHeartbeatAt < MNT_HEARTBEAT_INTERVAL_MS) return;
  _lastHeartbeatAt = now;
  currentUser().then((user) => {
    if (!user || !user.userId) return;
    mntSupabase
      .from('site_sessions')
      .update({ last_seen_at: new Date().toISOString() })
      .eq('user_id', user.userId)
      .is('ended_at', null)
      .then(({ error }) => {
        if (error) console.error('site_sessions heartbeat failed', error);
      })
      .catch((err) => console.error('site_sessions heartbeat threw', err));
  });
}

function wireIdleSignOut() {
  ['mousemove', 'mousedown', 'keydown', 'scroll', 'touchstart'].forEach((evt) => {
    document.addEventListener(evt, () => {
      resetIdleTimer();
      maybeSendHeartbeat();
    }, { passive: true });
  });
  // newValue is null when signing out clears the key: not activity.
  window.addEventListener('storage', (event) => {
    if (event.key !== SIMULATOR_ACTIVITY_KEY || !event.newValue) return;
    resetIdleTimer();
    maybeSendHeartbeat();
  });
  resetIdleTimer();
  maybeSendHeartbeat();
}

/* ------------------------------------------------------------ entitlement */

/* Mirrors the has_module_access() SQL function in PLATFORM_ARCHITECTURE.md §4.2.
 * In production this is the DATABASE's answer, enforced by RLS. Here it is a
 * client-side stand-in purely so the UI can be reviewed. The UI must never be
 * the authority on access. */

function enrollmentFor(user, slug) {
  if (!user) return null;
  return user.enrollments.find((e) => e.programSlug === slug && e.status === 'active') || null;
}

function hasProgramAccess(user, slug) {
  return !!enrollmentFor(user, slug);
}

function isModuleEntitled(user, slug, moduleKey) {
  const e = enrollmentFor(user, slug);
  if (!e) return false;
  return e.accessMode === 'full'
    || (e.accessMode === 'partial' && (e.modules || []).includes(moduleKey));
}

/* The Help Desk capstone gate (Module 12). The database lists what a student
 * has not finished in Modules 1 to 11 (hdesk_capstone_gate_missing, migration
 * 20261130180000) and refuses a Module 12 attempt while the list is not empty.
 * The portal reads the same list: the capstone card opens only when the list
 * loaded and is empty. A failed read keeps the card locked. */
const CAPSTONE_GATE_RPC = 'hdesk_capstone_gate_missing';

// Never rejects. { loaded: false, items: [] } when the read failed.
async function loadCapstoneGate(forUserId) {
  try {
    const { data, error } = await mntSupabase.rpc(CAPSTONE_GATE_RPC, { p_user: forUserId });
    if (error || !Array.isArray(data)) {
      if (error) console.error('capstone gate read failed', error);
      return { loaded: false, items: [] };
    }
    return { loaded: true, items: data };
  } catch (err) {
    console.error('capstone gate read threw', err);
    return { loaded: false, items: [] };
  }
}

function isCapstoneGateModule(slug, module) {
  return slug === 'it-support' && !!module && module.isCapstone === true;
}

function capstoneGateIsOpen(user) {
  const gate = user && user.capstoneGate;
  return !!gate && gate.loaded === true && Array.isArray(gate.items) && gate.items.length === 0;
}

// One missing item, as the card and the admin panel word it.
function capstoneGateLine(item) {
  const action = item.kind === 'prove'
    ? (item.status === 'waiting' ? 'Waiting for your instructor' : item.status === 'returned' ? 'Not passed yet' : 'Not submitted yet')
    : item.kind === 'reading' ? 'Finish' // the gate says "Mark as done"; lessons now finish by themselves
    : (item.action || '');
  // The database words a reading "Reading N"; students see its lesson number.
  const label = item.kind === 'reading' && typeof itsLessonTitle === 'function' ? itsLessonTitle(item.module_number, item.label) : item.label;
  return `Module ${item.module_number} · ${label}${action ? ` · ${action}` : ''}`;
}

// "What's left (n)": one line per item, in module order, each a link when asked.
function capstoneGateListHtml(items, { links = true, canOpen = () => true } = {}) {
  // Two items can share a sort (Readings 1 and 1b): the item key settles it.
  const rows = (items || []).slice().sort((a, b) => (a.sort - b.sort) || String(a.item_key).localeCompare(String(b.item_key)));
  return `<p class="text-[var(--mn-mission-blue-dark)] font-semibold text-sm mt-3 mb-1" data-capstone-gate-count>What's left (${rows.length})</p>
    <ul class="text-base space-y-1" data-capstone-gate-list>
      ${rows.map((item, index) => {
        const first = index === 0 || rows[index - 1].module_number !== item.module_number;
        const line = esc(capstoneGateLine(item));
        const body = links && canOpen(item.module_number) && /^#\/program\/[a-z0-9-]+\/module\/\d+$/.test(String(item.link || ''))
          ? `<a href="${esc(item.link)}" class="text-[var(--mn-mission-blue-dark)] underline hover:text-[var(--mn-mission-blue)]">${line}</a>`
          : line;
        return `<li class="${first && index > 0 ? 'pt-2 ' : ''}text-[var(--mn-muted)]" data-capstone-gate-item="${esc(item.item_key)}">${body}</li>`;
      }).join('')}
    </ul>`;
}

// What a student has left before the capstone opens: the database's list, or
// that it could not be read. Used by the program card, the lock page and the alert.
// An item in a module that is still locked has no link: it would open a lock page.
function capstoneGateLeftHtml(user) {
  const program = PROGRAMS.find((p) => p.slug === 'it-support');
  const canOpen = (number) => Object.values(program.modules).some((module) => module.number === number && hasModuleAccess(user, program.slug, module.key));
  const loaded = !!user.capstoneGate && user.capstoneGate.loaded;
  const locked = loaded && user.capstoneGate.items.some((item) => !canOpen(item.module_number));
  return loaded
    ? `${locked ? '<p class="text-[var(--mn-muted)] text-base mt-2">A module without links is still locked. To open it, submit the Prove It in each module before it.</p>' : ''}${capstoneGateListHtml(user.capstoneGate.items, { canOpen })}`
    : '<p class="text-[var(--mn-muted)] text-base" data-capstone-gate-unavailable>We could not check what is left. Reload the page to try again.</p>';
}

// The capstone alert (2026-12-30) is for a student whose capstone is locked,
// never for staff.
function capstoneAlertApplies(user, slug, module) {
  return !!user && !user.isAdmin && !user.isInstructor && isCapstoneGateModule(slug, module)
    && isModuleEntitled(user, slug, module.key) && !capstoneGateIsOpen(user);
}

// Opening the locked capstone from the program card or "Your Modules" lists
// every task left, each a link to its module.
function showCapstoneGateAlert(user, trigger) {
  document.getElementById('capstone-gate-dialog')?.remove();
  const backdrop = document.createElement('div');
  backdrop.id = 'capstone-gate-dialog';
  backdrop.className = 'mnt-marked-lab-backdrop';
  backdrop.innerHTML = `<div class="mnt-marked-lab-dialog bg-white rounded-2xl p-6" role="dialog" aria-modal="true" aria-labelledby="capstone-gate-title">
      <div class="sticky -top-6 -mt-6 pt-6 bg-white flex items-start justify-between gap-4 pb-2">
        <h2 id="capstone-gate-title" class="text-xl font-bold text-[var(--mn-mission-blue-dark)]">Finish Modules 1 to 11 First</h2>
        <button type="button" class="mnt-marked-lab-close" style="position: static" data-close-capstone-gate>Close</button>
      </div>
      <p class="text-base text-[var(--mn-muted)]">The capstone opens when every part of Modules 1 to 11 is complete.</p>
      <div data-capstone-gate>${capstoneGateLeftHtml(user)}</div>
    </div>`;
  let layer = null;
  const close = () => {
    backdrop.remove();
    window.removeEventListener('hashchange', close);
    if (layer) layer.close(false);
    // Opened from "Your Modules": that list is shut now, so focus its button.
    const panel = trigger && trigger.closest('[data-menu-panel].hidden');
    const back = panel ? document.querySelector(`[data-menu-toggle][aria-controls="${panel.id}"]`) : trigger;
    if (back && back.isConnected) back.focus();
  };
  backdrop.addEventListener('click', (event) => {
    if (event.target === backdrop || event.target.closest('[data-close-capstone-gate], a[href]')) close();
  });
  window.addEventListener('hashchange', close);
  document.body.appendChild(backdrop);
  const closeButton = backdrop.querySelector('[data-close-capstone-gate]');
  if (typeof MntModal !== 'undefined') layer = MntModal.open(backdrop.querySelector('[role="dialog"]'), { onEscape: close, initialFocus: closeButton, restoreFocus: null });
  else {
    layer = plainEscapeLayer(backdrop, close);
    closeButton.focus();
  }
}

document.addEventListener('click', async (event) => {
  const trigger = event.target.closest('[data-capstone-alert]');
  if (!trigger) return;
  const user = await currentUser();
  if (user) showCapstoneGateAlert(user, trigger);
});

/* Help Desk unlock rule (owner decision 2026-12-13): submitting a module's
 * Prove It opens the next module. A returned one locks only the modules after
 * it until it is resubmitted (Megan, 2026-12-17). The capstone keeps its own
 * gate. Completion is unchanged. */
function helpDeskProveStates(program, moduleKey, user) {
  return moduleRequiredLabKeys(program, moduleKey, user).map((labKey) => {
    const attempt = (user.latestLabAttemptByKey || {})[labKey];
    const status = requiredLabStatus(attempt);
    // An older approval below the pass mark counts as failed too. Official-grade
    // labs carry the instructor's score, so their approval always passed.
    return status === 'passed' && attempt.belowPass && !labTakesOfficialGrade(labKey) ? 'returned' : status;
  });
}

function helpDeskSubmitted(program, moduleKey, user) {
  // An admin override (verified) counts, even over a returned attempt.
  if ((user.remoteVerifiedModuleProgress || {})[moduleKey] === true) return true;
  const states = helpDeskProveStates(program, moduleKey, user);
  return states.length > 0 && states.every((state) => state === 'waiting' || state === 'passed');
}

// The modules the student has to resubmit. An admin override (verified) clears one.
// A returned capstone counts only while its gate is open: if earlier work was also
// returned, the server refuses a capstone submit until that work is approved.
function helpDeskFailedModules(program, user) {
  if (!program || program.slug !== 'it-support') return [];
  return Object.values(program.modules)
    .filter((module) => (user.remoteVerifiedModuleProgress || {})[module.key] !== true
      && (!module.isCapstone || capstoneGateIsOpen(user))
      && helpDeskProveStates(program, module.key, user).includes('returned'))
    .sort((a, b) => a.number - b.number);
}

// The returned module that locks this one: the lowest-numbered returned module,
// when this module comes after it (display numbers, never keys). Otherwise null.
function helpDeskLockingModule(program, user, module) {
  const lowest = helpDeskFailedModules(program, user)[0];
  return lowest && module && module.number > lowest.number ? lowest : null;
}

function helpDeskResubmitText(locking) {
  return `Resubmit your Module ${locking.number} Prove It to continue. The modules after it stay locked until you do.`;
}

// A submitted, approved or returned attempt on a lab that gates this module.
function hasOwnModuleWork(user, moduleKey) {
  const attempts = user.latestLabAttemptByKey || {};
  return ((user.requiredLabsByModuleKey || {})[moduleKey] || [])
    .some((labKey) => attempts[labKey] && !attempts[labKey].supersededAt);
}

function hasModuleAccess(user, slug, moduleKey) {
  if (!isModuleEntitled(user, slug, moduleKey)) return false;

  const program = PROGRAMS.find((p) => p.slug === slug);
  if (!program || !program.modules) return true;
  const module = program.modules[moduleKey];
  if (!module) return true;
  if (helpDeskLockingModule(program, user, module)) return false;
  if (module.number <= 1) return true;
  // Work already submitted here keeps the module open, so removing an override
  // on an earlier module never relocks it. The returned lock above still wins.
  if (hasOwnModuleWork(user, moduleKey)) return true;
  // Help Desk capstone: the server's list decides (it covers every earlier
  // module and counts an admin override as met).
  if (isCapstoneGateModule(slug, module)) return capstoneGateIsOpen(user);
  return Object.values(program.modules)
    .filter((item) => item.number < module.number)
    .every((item) => moduleCompletion(program, item.key, user).complete
      || (slug === 'it-support' && helpDeskSubmitted(program, item.key, user)));
}

const MODULE_ENGAGEMENT_PREFIX = 'mnt-portal.module-engagement.v1';

function moduleEngagementKey(user) {
  return `${MODULE_ENGAGEMENT_PREFIX}.${LabRuntime.anonymousStudentId(user)}`;
}

function loadModuleEngagement(user) {
  const fallback = { openedModules: [], completedLabs: [] };
  try {
    const saved = JSON.parse(localStorage.getItem(moduleEngagementKey(user)) || 'null');
    if (!saved) return fallback;
    return {
      openedModules: Array.isArray(saved.openedModules) ? saved.openedModules : [],
      completedLabs: Array.isArray(saved.completedLabs) ? saved.completedLabs : [],
    };
  } catch (_) {
    return fallback;
  }
}

function saveModuleEngagement(user, engagement) {
  localStorage.setItem(moduleEngagementKey(user), JSON.stringify(engagement));
}

function moduleEngagementId(programSlug, moduleKey) {
  return `${programSlug}:${moduleKey}`;
}

function moduleLabEngagementId(programSlug, moduleKey, labKey) {
  return `${moduleEngagementId(programSlug, moduleKey)}:${labKey}`;
}

/* ---------------------------------- M360 progress (separate namespace) */
/* M360 Career Readiness items are tracked independently from technical module
 * progress. Each of the 8 items can be marked as done/not-done; completion is
 * persisted in localStorage under a separate key and never feeds into
 * course_progress, pass/fail gates, or technical program completion counts. */

function m360ProgressKey(user) {
  return `mnt.m360-101.progress.v1.${LabRuntime.anonymousStudentId(user)}`;
}

function loadM360Progress(user) {
  const fallback = { completedItems: [] };
  try {
    const saved = JSON.parse(localStorage.getItem(m360ProgressKey(user)) || 'null');
    if (!saved) return fallback;
    return {
      completedItems: Array.isArray(saved.completedItems) ? saved.completedItems : [],
    };
  } catch (_) {
    return fallback;
  }
}

function saveM360Progress(user, progress) {
  localStorage.setItem(m360ProgressKey(user), JSON.stringify(progress));
}

async function toggleM360ItemCompletion(itemKey) {
  const user = await currentUser();
  if (!user) return;
  const progress = loadM360Progress(user);
  const idx = progress.completedItems.indexOf(itemKey);
  if (idx >= 0) {
    progress.completedItems.splice(idx, 1);
  } else {
    progress.completedItems.push(itemKey);
  }
  saveM360Progress(user, progress);
  render({ silent: true });
}

function m360CompletionSummary(user) {
  const progress = loadM360Progress(user);
  const completed = progress.completedItems.length;
  const total = 8;
  return { completed, total };
}

/* ----------------------------------------- admin dashboard local state */

/* Report history is kept in browser storage as a convenience only. The
 * institutional report-generation audit lives in Supabase once the local
 * report_generation_audit migration is deliberately applied. */
const ADMIN_DASHBOARD_STATE_KEY = 'mnt.portal.admin-dashboard.v1';

function loadAdminDashboardState() {
  const fallback = { reportRuns: [] };
  try {
    const saved = JSON.parse(localStorage.getItem(ADMIN_DASHBOARD_STATE_KEY) || 'null');
    if (!saved || typeof saved !== 'object') return fallback;
    return {
      reportRuns: Array.isArray(saved.reportRuns) ? saved.reportRuns : [],
    };
  } catch (_) {
    return fallback;
  }
}

function saveAdminDashboardState(state) {
  localStorage.setItem(ADMIN_DASHBOARD_STATE_KEY, JSON.stringify(state));
}

async function updateAdminEnrollmentRemote(studentId, enrolled) {
  const { error: enrollmentError } = await mntSupabase
    .from('students')
    .update({ is_enrolled: enrolled })
    .eq('student_id', studentId);
  if (enrollmentError) return enrollmentError;

  return null;
}

/* Workstreams C1/C5: planning dates and the effective-dated geography
 * classification are saved through the narrow admin RPC introduced by
 * 20260829125000_enrollment_reporting_history.sql. The RPC preserves prior
 * enrollment episodes; this UI never edits a historical withdrawal. */
async function updateAdminEnrollmentPlanRemote(studentId, fields) {
  const { error } = await mntSupabase.rpc('admin_update_current_enrollment_plan', {
    p_student_id: studentId,
    p_scheduled_start_date: fields.scheduledStartDate || null,
    p_scheduled_completion_date: fields.scheduledCompletionDate || null,
    p_geography_classification: fields.geographyClassification || null,
    p_geography_source_reference: fields.geographySourceReference || null,
  });
  return error || null;
}

function applyAdminDashboardState(row) {
  return {
    ...row,
    enrolled: row.is_enrolled !== false,
    adminStateLabel: row.is_enrolled !== false ? 'Enrolled' : 'Disenrolled',
    // From admin_student_progress (20260829110000_enrollment_dates.sql):
    // status is the view's computed 'completed'/'withdrawn'/'active'/
    // 'not_yet_started' enum; the three dates pass through as-is (null until
    // stamped, or until an admin sets scheduled_start_date directly in the
    // DB — no dashboard input for that one yet, see the migration's TODO).
    status: row.status || null,
    enrollmentDate: row.enrollment_date || null,
    withdrawalDate: row.withdrawal_date || null,
    completionDate: row.completion_date || null,
    scheduledStartDate: row.scheduled_start_date || null,
    scheduledCompletionDate: row.scheduled_completion_date || null,
    programVersionCode: row.program_version_code || null,
    credentialCode: row.credential_code || null,
    credentialName: row.credential_name || null,
    geographyClassification: row.geography_classification || null,
    // From admin_student_progress (20260901090000_completion_reporting_
    // snapshot.sql, appended columns): fixed curriculum-credit minutes
    // awarded per completed module, not measured attendance/session time —
    // see student_hour_reconciliation. Nullable until that migration lands.
    creditedTechnicalMinutes: row.credited_technical_minutes ?? null,
    creditedCareerMinutes: row.credited_career_minutes ?? null,
    creditedProgramMinutes: row.credited_program_minutes ?? null,
  };
}

function filterAdminDashboardRows(rows) {
  return rows
    .filter((row) => row.track_code !== 'ADMIN')
    .map((row) => applyAdminDashboardState(row));
}

/* The multi-track read model is deliberately narrower than the older
 * reporting view.  Normalize its technical fields here so the existing
 * administrative tools (detail drawer, exports, enrollment controls) can
 * continue to consume one roster without issuing a second roster query. */
function normalizeAdminProgramProgressRows(rows) {
  return filterAdminDashboardRows(rows).map((row) => {
    const technicalCompleted = Number(row.technical_completed || 0);
    const technicalRequired = Number(row.technical_required || 12);
    const technicalPercent = Number(row.technical_percent ?? (technicalCompleted * 100 / technicalRequired));
    return {
      ...row,
      modules_complete: technicalCompleted,
      modules_total: technicalRequired,
      modules_in_progress: Number(row.technical_in_progress || 0),
      percent_complete: technicalPercent,
      last_active: row.technical_last_active || null,
    };
  });
}

const ADMIN_TRACKS = [
  { code: 'SOCAN', eyebrow: 'SOC Analyst', title: 'SOC Analyst Administration', purpose: 'Technical progress and learner support.' },
  { code: 'HDESK', eyebrow: 'IT Help Desk', title: 'IT Help Desk Administration', purpose: 'Technical progress and learner support.' },
  { code: 'AIENG', eyebrow: 'AI/ML Engineering', title: 'AI/ML Administration', purpose: 'Technical progress and learner support.', comingSoon: true },
  { code: 'ELECT', eyebrow: 'Electrical', title: 'Electrical Administration', purpose: 'Technical progress and learner support.', comingSoon: true },
];

function adminTrackMeta(trackCode) {
  return ADMIN_TRACKS.find((track) => track.code === trackCode) || null;
}

/* Presentation-only filters. These run after the explicit, role-scoped
 * Supabase reads and must not be used as authorization controls. */
function filterByTrack(rows, trackCode) {
  const list = Array.isArray(rows) ? rows : [];
  return trackCode ? list.filter((row) => row.track_code === trackCode) : list;
}

function isActiveStudent(row, activityMap = null) {
  return (row.modules_complete || 0) > 0
    || (row.modules_in_progress || 0) > 0
    || row.m360_record_exists
    || (row.m360_accepted_weeks || 0) > 0
    || (activityMap && ((activityMap.get(row.student_id)?.lab_attempts_count || 0) > 0
      || (activityMap.get(row.student_id)?.capstone_submissions_count || 0) > 0));
}

// The Student Detail list: every enrolled student, so an admin can reach the
// override buttons of one with no progress, plus anyone with recorded progress.
function adminDetailStudents(rows, activityMap = null) {
  return sortStudentsById(rows.filter((row) => (row.enrolled !== false && !STAFF_TRACK_CODES.includes(row.track_code)) || isActiveStudent(row, activityMap)));
}

function sortStudentsById(rows) {
  return [...rows].sort((a, b) => a.student_id.localeCompare(b.student_id));
}

function resolveAdminTrackCode(routeMatch) {
  const code = routeMatch && routeMatch[1];
  return adminTrackMeta(code) ? code : null;
}

function normalizeAdminTrackData({ rows, activeTrackCode, activeStudents, gradingQueueRows, openLabRedoRows, gradedRows = [], supersededRows = [], facultyMessageRows }) {
  const trackPending = activeTrackCode ? filterByTrack(gradingQueueRows, activeTrackCode) : [];
  const trackGraded = activeTrackCode ? filterByTrack(gradedRows, activeTrackCode) : [];
  const trackStoredSuperseded = activeTrackCode ? filterByTrack(supersededRows, activeTrackCode) : [];
  const attempts = adminNumberAttempts([...trackPending, ...trackGraded, ...trackStoredSuperseded]);
  const withAttempt = (row) => ({ ...row, attempt: attempts.get(row.id) || null });
  const grading = adminSplitSupersededAttempts(trackPending.map(withAttempt), trackGraded.map(withAttempt));
  return {
    rosterRows: filterByTrack(rows, activeTrackCode),
    detailStudents: filterByTrack(activeStudents, activeTrackCode),
    // Owner rule (2026-10-05): LEARN IT and PRACTICE IT are autograded with
    // instant feedback; only PROVE IT waits on an instructor.
    trackGradingQueueRows: grading.pending.filter(adminNeedsInstructorReview),
    trackAutogradedRows: grading.pending.filter((row) => adminAutogradedKind(row)),
    trackLegacyRows: grading.pending.filter((row) => !adminAutogradedKind(row) && !adminNeedsInstructorReview(row)),
    trackSupersededRows: [...grading.superseded, ...trackStoredSuperseded.map(withAttempt)],
    trackGradedRows: trackGraded.map(withAttempt),
    trackOpenLabRedoRows: activeTrackCode ? filterByTrack(openLabRedoRows, activeTrackCode) : [],
    trackFacultyMessageRows: activeTrackCode ? filterByTrack(facultyMessageRows, activeTrackCode) : [],
  };
}

function m360ProgressStatus(row) {
  if (!row.m360_required) return 'Technical coursework only';
  const technicalDone = Number(row.technical_completed || 0) >= Number(row.technical_required || 12);
  const workDone = Number(row.work_items_completed || 0) >= Number(row.work_items_required || 18);
  if (!technicalDone) return 'Technical coursework in progress';
  if (!workDone) return 'Technical complete · M360 pending';
  return row.m360_course_complete ? 'Program requirements complete' : 'M360 verification pending';
}

// The master roster is a programme-level view. Its progress includes required
// M360 work, so a SOCAN learner with technical work only reads 12/18, not 12/12.
function programWorkItemProgress(row) {
  const completed = Number(row.work_items_completed ?? row.modules_complete ?? 0);
  const required = Number(row.work_items_required ?? row.modules_total ?? 12);
  const reportedPercent = Number(row.work_items_percent);
  const percent = Number.isFinite(reportedPercent)
    ? reportedPercent
    : (required > 0 ? (completed * 100 / required) : 0);
  return { completed, required, percent: Math.max(0, Math.min(100, percent)) };
}

function programRequirementsComplete(row) {
  if (row.program_requirements_complete !== null && row.program_requirements_complete !== undefined) {
    return Boolean(row.program_requirements_complete);
  }
  return programWorkItemProgress(row).percent >= 100;
}

function adminTrackAdministrationStrip(rows, activeTrackCode = null, gradingCountsByTrack = new Map(), unreadMessageCountsByTrack = new Map()) {
  const allCount = rows.length;
  // Card grows from a single row to a two-row layout only when there's a
  // notification to show — cards with nothing pending keep the original
  // compact layout. (2026-09-13: the original single-line px-3 py-2.5 tile
  // had no room for this at all — see docs/workstreams/lab-grading-notification-system/
  // 00_SCAN_AND_GAP_COMPARISON.md.)
  // No eyebrow label here anymore (2026-09-13): every card previously
  // repeated the literal word "Administration" — pure redundancy, since the
  // section header right above already says "Track Administration" once for
  // all of them — and it was eating the vertical room the real course name
  // needed, forcing names like "AI/ML Engineering" into an ellipsis. The
  // course name is now the only label, full words, wrapping to a second
  // line instead of truncating if it doesn't fit on one.
  const tile = ({ href, active, title, count, accentClass, pendingGrading, unreadMessages }) => `<a href="${href}" class="flex flex-col gap-1.5 rounded-xl border ${active ? 'border-[var(--mn-mission-blue-dark)] ring-1 ring-[#123754]/20 bg-[#f0f4f8]' : 'border-gray-200 bg-white hover:border-[#123754]/40'} px-3 py-2.5 transition">
    <span class="flex items-start justify-between gap-2">
      <span class="min-w-0 text-sm font-bold ${accentClass || 'text-[var(--mn-mission-blue-dark)]'} leading-snug">${esc(title)}</span>
      <span class="flex-shrink-0 text-xs font-semibold text-gray-600 whitespace-nowrap">${esc(count)}<i class="ri-arrow-right-s-line ml-0.5 align-middle" aria-hidden="true"></i></span>
    </span>
    ${pendingGrading > 0 ? `<span class="inline-flex items-center gap-1 self-start rounded-full bg-[#fef2f2] text-[#b91c1c] text-xs font-semibold px-2 py-0.5"><i class="ri-error-warning-line" aria-hidden="true"></i>${pendingGrading} lab${pendingGrading === 1 ? '' : 's'} need grading</span>` : ''}
    ${unreadMessages > 0 ? `<span class="inline-flex items-center gap-1 self-start rounded-full bg-[#eff6ff] text-[#1d4ed8] text-xs font-semibold px-2 py-0.5"><i class="ri-message-3-line" aria-hidden="true"></i>${unreadMessages} unread message${unreadMessages === 1 ? '' : 's'}</span>` : ''}
  </a>`;
  const trackTile = (track) => {
    const count = rows.filter((row) => row.track_code === track.code).length;
    return tile({
      href: `#/admin/track/${track.code}`,
      active: activeTrackCode === track.code,
      title: track.eyebrow,
      count: track.comingSoon ? 'Coming soon' : `${count} student${count === 1 ? '' : 's'}`,
      pendingGrading: gradingCountsByTrack.get(track.code) || 0,
      unreadMessages: unreadMessageCountsByTrack.get(track.code) || 0,
    });
  };
  return `<section aria-labelledby="track-administration-title" class="order-2 mb-4"><div class="flex items-end justify-between gap-4 border-b border-gray-200 pb-3 mb-3"><div><p class="text-xs font-semibold uppercase tracking-widest text-[var(--mn-mission-blue)] mb-1">Administration workspaces</p><h2 id="track-administration-title" class="text-lg font-bold text-[var(--mn-mission-blue-dark)]">Track Administration</h2></div></div>
    <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
      ${tile({ href: '#/admin', active: !activeTrackCode, title: 'All Students', count: `${allCount} student${allCount === 1 ? '' : 's'}` })}
      ${ADMIN_TRACKS.map(trackTile).join('')}
      ${tile({ href: 'm360/review.html', active: false, title: 'M360', count: 'Open', accentClass: 'text-[var(--mn-mission-blue)]' })}
    </div></section>`;
}

/* One pending attempt's review card: pregraded evidence, per-item written
 * feedback, Approve / Send back. The auto-scored result is an overview only;
 * the instructor writes the specific "what to do differently" by hand, and a
 * send-back always requests a full resubmission (owner, 2026-09-13; see
 * docs/workstreams/lab-grading-notification-system/). `olderAttempt` marks an
 * earlier submission the learner has since replaced; a decision applies to
 * every row of the item. */
// Attempts with an explicitly registered Submission Sheet definition
// (portal/admin-submission-sheet.js plus portal/admin-sheets/) render in the
// shared marked-up student-work layout. Other attempts keep the legacy view.
function adminHasSubmissionSheet(row) {
  return typeof AdminSubmissionSheet !== 'undefined' && AdminSubmissionSheet.has(row);
}

// Teacher notes arrive pre-filled and the student reads them as the
// instructor's own, so sending one untouched takes a tick. A textarea's
// defaultValue is what it was pre-filled with.
function adminPrefillConfirmHtml() {
  return `<div class="mb-3" data-prefill-confirm-row hidden>
      <label class="flex items-start gap-2 min-h-[44px] sm:min-h-[24px] text-sm font-semibold text-gray-900"><input type="checkbox" class="mt-1" data-prefill-confirm /> <span data-prefill-confirm-text></span></label>
    </div>`;
}

// Shows the tick while any note still holds only pre-filled lines; returns
// true when sending must wait.
function adminPrefillUnconfirmed(article) {
  const flat = (text) => String(text || '').replace(/\s+/g, ' ').trim();
  const lines = (text) => String(text || '').split('\n').map(flat).filter(Boolean);
  const boxes = Array.from(article.querySelectorAll('[data-feedback-comment]')).filter((box) => {
    const given = new Set(lines(box.defaultValue));
    return flat(box.value) && (flat(box.value) === flat(box.defaultValue) || lines(box.value).every((line) => given.has(line)));
  });
  const names = boxes.map((box) => box.closest('.feedback-item')?.querySelector('[data-feedback-label]')?.value.trim() || 'Teacher note');
  const row = article.querySelector('[data-prefill-confirm-row]');
  if (!row) return false;
  const tick = row.querySelector('[data-prefill-confirm]');
  // A tick only covers the text it was given for: a new or longer suggestion
  // (the spelling check adds one) clears it.
  const covered = JSON.parse(row.dataset.covered || '[]');
  if (boxes.some((box) => !covered.includes(box.defaultValue))) tick.checked = false;
  row.dataset.covered = JSON.stringify(boxes.map((box) => box.defaultValue));
  row.hidden = !boxes.length;
  row.querySelector('[data-prefill-confirm-text]').textContent = `Send the suggested text as my feedback (${names.join(', ')}).`;
  return boxes.length > 0 && !tick.checked;
}

// Overall note + Approve / Send back for the sheet card. The per-section
// teacher notes are rendered by AdminSubmissionSheet beside each section;
// submitGradingDecision() reads every .feedback-item on the card.
function adminGradingControlsHtml(attemptIds, { approveLabel, sendBackLabel, belowPass = false }) {
  return `<div class="feedback-item mb-3" data-overall-note>
      <input type="hidden" data-feedback-label value="Overall" />
      <label class="block text-xs font-semibold text-gray-600 mb-1" for="admin-overall-note-${esc(attemptIds)}">Overall note (optional)</label>
      <textarea id="admin-overall-note-${esc(attemptIds)}" data-feedback-comment rows="2" placeholder="Anything that is not about one section" class="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#123754]/20"></textarea>
    </div>
    ${adminPrefillConfirmHtml()}
    <div class="flex flex-wrap items-center gap-2 pt-2 border-t border-gray-100">
      ${belowPass ? '<span class="text-xs text-amber-800" data-below-pass-note>Below the pass mark: return it for remediation so the learner can resubmit.</span>' : `<button type="button" data-action="admin-grading-approve" data-attempt-id="${esc(attemptIds)}" class="bg-green-50 hover:bg-green-100 text-green-700 font-semibold text-sm px-4 py-2 rounded-lg transition-colors">${esc(approveLabel)}</button>`}
      <button type="button" data-action="admin-grading-send-back" data-attempt-id="${esc(attemptIds)}" class="bg-[var(--mn-mission-blue)] hover:bg-[var(--mn-mission-blue-dark)] text-white font-semibold text-sm px-4 py-2 rounded-lg transition-colors">${esc(sendBackLabel)}</button>
      <span data-grading-status class="text-xs text-gray-600"></span>
    </div>`;
}

// Each section carries its own teacher note, prefilled where it needs work.
function adminSubmissionSheetReviewCard(item, olderAttempt) {
  const row = item.lead;
  const threshold = row.pass_threshold ?? 70;
  const belowPassSubmission = row.score !== null && row.score !== undefined && Number(row.score) < Number(threshold);
  const notesHtml = adminGradingControlsHtml(item.ids.join(','), { approveLabel: 'Approve submission', sendBackLabel: 'Return for remediation', belowPass: belowPassSubmission });
  return `<article class="bg-white border border-gray-200 rounded-xl p-3 sm:p-4" data-grading-row="${esc(row.id)}">
    ${olderAttempt ? '<p class="mb-2 inline-block rounded bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-800">Older attempt — a newer submission of this lab is below</p>' : ''}
    ${AdminSubmissionSheet.render(row, { item, notesHtml })}
    ${typeof itsEvidenceReviewPanel === 'function' ? itsEvidenceReviewPanel(row) : ''}
  </article>`;
}

function adminAttemptReviewCard(item, olderAttempt) {
  const provingSheet = typeof itsProveGradingCard === 'function' ? itsProveGradingCard(item, olderAttempt) : '';
  if (provingSheet) return provingSheet;
  const row = item.lead;
  // Inline guard (not adminHasSubmissionSheet) so this function still runs on
  // its own in the node tests that load it in isolation.
  if (typeof AdminSubmissionSheet !== 'undefined' && AdminSubmissionSheet.has(row)) return adminSubmissionSheetReviewCard(item, olderAttempt);
  const attemptIds = item.ids.join(',');
  const threshold = row.pass_threshold ?? 70;
  const hasScore = row.score !== null && row.score !== undefined;
  const passing = hasScore && Number(row.score) >= Number(threshold);
  const belowPassSubmission = hasScore && Number(row.score) < Number(threshold);
  const resultJson = (() => { try { return JSON.stringify(row.result || {}, null, 2); } catch { return '{}'; } })();
  const resultBreakdown = row.result && typeof row.result.breakdown === 'object' && !Array.isArray(row.result.breakdown)
    ? Object.entries(row.result.breakdown)
    : [];
  const hasReadableBreakdown = resultBreakdown.length > 0;
  const resultFeedback = hasReadableBreakdown && Array.isArray(row.result.feedback)
    ? row.result.feedback.filter((item) => typeof item === 'string' && item.trim())
    : [];
  // Module 01's independent case supplies structured simulator evidence.
  // Keep it readable and editable here rather than burying competency
  // misses in the generic raw JSON disclosure.
  const simulatorPerformance = row.result && row.result.simulator_performance;
  const competencyPanel = simulatorPerformance && Array.isArray(simulatorPerformance.competencies)
    ? `<div class="mb-3 rounded-lg border border-[#bfdbfe] bg-[#f0f7ff] p-3">
        <p class="text-sm font-semibold text-[var(--mn-mission-blue-dark)] mb-2">Simulator performance assessment</p>
        <div class="grid sm:grid-cols-2 gap-2 text-sm">${simulatorPerformance.competencies.map((item) => `<div class="rounded border ${item.passed ? 'border-green-200 bg-green-50' : 'border-amber-200 bg-amber-50'} px-3 py-2"><strong>${esc(item.label)}</strong><span class="float-right font-semibold">${esc(String(item.percentage))}% · ${item.passed ? 'Pass' : 'Developing'}</span><p class="text-xs text-gray-600 mt-1">${esc(String(item.completed))}/${esc(String(item.required))} required actions observed</p></div>`).join('')}</div>
        <div class="mt-3 text-xs"><strong>Completed simulator actions:</strong> ${esc(String((simulatorPerformance.requirements || []).filter((item) => item.completed).length))}/${esc(String((simulatorPerformance.requirements || []).length))}</div>
        ${(simulatorPerformance.missed_actions || []).length ? `<div class="mt-2 text-xs text-amber-800"><strong>Missed:</strong> ${esc(simulatorPerformance.missed_actions.join('; '))}</div>` : ''}
        ${(simulatorPerformance.unsafe_actions || []).length ? `<div class="mt-2 text-xs text-red-800"><strong>Unsafe actions:</strong> ${esc(simulatorPerformance.unsafe_actions.join('; '))}</div>` : ''}
      </div>`
    : '';
  const generatedRecommendation = simulatorPerformance && Array.isArray(simulatorPerformance.generated_recommendations)
    ? simulatorPerformance.generated_recommendations.join(' ')
    : '';
  const readableResult = hasReadableBreakdown ? `<div class="mb-3 rounded-lg border border-gray-100 bg-gray-50 p-3">
      <p class="text-sm font-semibold text-[var(--mn-mission-blue-dark)] mb-2">System score breakdown (raw points)</p>
      <dl class="divide-y divide-gray-200 rounded-lg border border-gray-200 bg-white text-sm">
        ${resultBreakdown.map(([key, value]) => {
          const label = String(key).replace(/([a-z0-9])([A-Z])/g, '$1 $2').replace(/[_-]+/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());
          return `<div class="grid grid-cols-2 gap-3 px-3 py-2"><dt class="text-gray-600">${esc(label)}</dt><dd class="text-right font-semibold text-[var(--mn-mission-blue-dark)]">${esc(String(value))}</dd></div>`;
        }).join('')}
      </dl>
      ${resultFeedback.length ? `<div class="mt-3"><p class="text-xs font-semibold text-gray-600 mb-1">Auto-scored feedback</p><ul class="list-disc space-y-1 pl-5 text-xs text-gray-600">${resultFeedback.map((item) => `<li>${esc(item)}</li>`).join('')}</ul></div>` : ''}
    </div>` : '';
  // Rubric-based modules (M06 onward) return breakdown as a criterion list;
  // without this the instructor only saw it inside the raw debugging JSON.
  const rubricSource = row.result && (Array.isArray(row.result.breakdown) ? row.result.breakdown : row.result.criteria);
  const rubricCriteria = Array.isArray(rubricSource)
    ? rubricSource.filter((c) => c && typeof c === 'object' && c.label)
    : [];
  // Modules without a case ticket (M11 shift assessment) carry the learner's
  // work only in action_history; show it readably so there is something to review.
  const studentActions = row.result && !row.result.case_display && Array.isArray(row.result.action_history) ? row.result.action_history : [];
  const dispositionLabel = (value) => ({ true_positive: 'True positive', benign_positive: 'Benign positive', false_positive: 'False positive', needs_investigation: 'Needs investigation',
    'true-positive': 'True positive', 'benign-positive': 'Benign positive', 'false-positive': 'False positive', 'needs-investigation': 'Needs investigation' }[value] || String(value || '—'));
  const actionText = (value) => (Array.isArray(value) ? value.map(actionText).join(', ')
    : value && typeof value === 'object' ? Object.entries(value).map(([k, v]) => `${k}: ${actionText(v)}`).join('; ') : String(value ?? ''));
  const studentWorkPanel = studentActions.length ? `<div class="mb-3 rounded-lg border border-[#bfdbfe] bg-[#f0f7ff] p-3">
      <p class="text-sm font-semibold text-[var(--mn-mission-blue-dark)] mb-2">Student work (${esc(String(studentActions.length))} recorded actions)</p>
      <ol class="space-y-2 text-sm list-decimal pl-5">${studentActions.map((action) => (action.type === 'disposition' && action.details && typeof action.details === 'object'
        // Per-alert dispositions read as "Q-13: Needs investigation" plus the learner's full reasoning, not a key/value dump.
        ? `<li><strong class="text-[var(--mn-mission-blue-dark)]">Alert disposition</strong> <span class="text-gray-700"><span class="font-semibold">${esc(String(action.details.itemId || ''))}: ${esc(dispositionLabel(action.details.disposition))}</span>${action.details.reason ? ` &mdash; ${esc(String(action.details.reason))}` : ''}</span></li>`
        : `<li><strong class="text-[var(--mn-mission-blue-dark)]">${esc(String(action.type || '').replace(/_/g, ' '))}</strong> <span class="text-gray-700">${esc(actionText(action.details).slice(0, 1200))}</span></li>`)).join('')}</ol>
    </div>` : '';
  // Module 04 records a verdict and written reasoning per indicator; show them in full beside the rubric.
  const intelVerdicts = row.result && row.result.review_payload && Array.isArray(row.result.review_payload.intelligenceVerdicts)
    ? row.result.review_payload.intelligenceVerdicts.filter((v) => v && typeof v === 'object') : [];
  const verdictLabels = { correct: 'Supported by the case evidence', undecided: 'Left unknown; the case records support a verdict', contradicted: 'Contradicted by the case evidence', missing: 'No verdict recorded' };
  const intelVerdictPanel = intelVerdicts.length ? `<div class="mb-3 rounded-lg border border-[#bfdbfe] bg-[#f0f7ff] p-3" data-admin-intel-verdicts>
      <p class="text-sm font-semibold text-[var(--mn-mission-blue-dark)] mb-2">Student indicator verdicts and reasoning</p>
      <div class="space-y-3">${intelVerdicts.map((v) => `<div class="rounded border border-gray-200 bg-white px-3 py-2 text-sm">
        <div class="flex flex-wrap justify-between gap-2"><strong class="text-[var(--mn-mission-blue-dark)] break-all">${esc(String(v.value || v.indicatorId || ''))}</strong><span class="font-semibold ${v.assessment === 'correct' ? 'text-green-700' : v.assessment === 'contradicted' ? 'text-red-700' : 'text-amber-700'}">${esc(String(v.points ?? 0))} / ${esc(String(v.max ?? '—'))}</span></div>
        <p class="text-xs text-gray-600">${esc(String(v.origin || ''))}</p>
        <p class="mt-1"><span class="text-gray-600">Student verdict:</span> <strong>${esc(String(v.decision || 'none recorded'))}</strong> <span class="text-xs text-gray-600">(${esc(verdictLabels[v.assessment] || String(v.assessment || ''))})</span></p>
        ${v.rationale ? `<p class="mt-1 text-sm text-gray-800 whitespace-pre-wrap leading-relaxed">${esc(String(v.rationale))}</p>` : ''}
      </div>`).join('')}</div>
    </div>` : '';
  const rubricPanel = rubricCriteria.length ? `<div class="mb-3 rounded-lg border border-gray-100 bg-gray-50 p-3">
      <p class="text-sm font-semibold text-[var(--mn-mission-blue-dark)] mb-2">System rubric (recommendation, your review decides)</p>
      <div class="divide-y divide-gray-200 rounded-lg border border-gray-200 bg-white text-sm">
        ${rubricCriteria.map((c) => {
          // M06–M11 use points/supportingEvidence; the M12 capstone uses score/evidence.
          const earned = c.points ?? c.score ?? 0;
          const full = Number(earned) >= Number(c.max);
          const misses = Array.isArray(c.misses) ? c.misses.filter(Boolean) : [];
          const evidence = (Array.isArray(c.supportingEvidence) ? c.supportingEvidence : Array.isArray(c.evidence) ? c.evidence : []).filter(Boolean);
          const deductions = Array.isArray(c.deductions) ? c.deductions.filter((d) => d && d.points) : [];
          return `<div class="px-3 py-2"><div class="flex justify-between gap-3"><span class="text-gray-700">${esc(c.label)}</span><span class="font-semibold ${full ? 'text-green-700' : 'text-amber-700'}">${esc(String(earned))} / ${esc(String(c.max ?? '—'))}</span></div>${misses.length ? `<p class="text-xs text-amber-800 mt-1">Missed: ${esc(misses.join('; '))}</p>` : ''}${deductions.length ? `<p class="text-xs text-red-800 mt-1">Deductions: ${esc(deductions.map((d) => `-${d.points} ${d.reason}`).join('; '))}</p>` : ''}${evidence.length ? `<p class="text-xs text-gray-600 mt-1">Evidence: ${esc(evidence.join(', '))}</p>` : ''}</div>`;
        }).join('')}
      </div>
    </div>` : '';
  return `<article class="bg-white border border-gray-200 rounded-xl p-5" data-grading-row="${esc(row.id)}">
    <div class="flex flex-wrap items-start justify-between gap-3 mb-3">
      <div class="min-w-0">
        <p class="text-sm font-semibold text-[var(--mn-mission-blue-dark)]">${esc(item.name)}${row.attempt ? ` <span class="font-normal text-gray-600">· ${esc(adminAttemptLabel(row))}</span>` : ''}</p>
        <p class="text-xs text-gray-600 mt-0.5">${esc(item.labTitles.join(' · '))} <span class="text-gray-600">·</span> <span class="font-mono">${esc(row.student_id)}</span>${accountNameHtml(row, true)}</p>
        ${olderAttempt ? '<p class="mt-1 inline-block rounded bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-800">Older attempt — a newer submission of this lab is below</p>' : ''}
        <p class="text-xs text-gray-600 mt-0.5">Submitted ${row.completed_at ? new Date(row.completed_at).toLocaleString() : '—'}</p>
      </div>
      <span class="flex-shrink-0 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${!hasScore ? 'bg-gray-100 text-gray-600' : passing ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}">
        ${hasScore ? `${esc(String(row.score))}%` : 'No score'} <span class="opacity-60">/ ${esc(String(threshold))}% to pass</span>
      </span>
    </div>
    ${adminCaseTicketSubmissionPanel(row)}
    ${adminCapstoneReviewPanel(row)}
    ${adminResponseDesignReviewPanel(row)}
    ${adminModuleTwoAccessReviewPanel(row)}
    ${typeof itsEvidenceReviewPanel === 'function' ? itsEvidenceReviewPanel(row) : ''}
    ${typeof itsProveReviewPanel === 'function' ? itsProveReviewPanel(row) : ''}
    ${competencyPanel}
    ${readableResult}
    ${studentWorkPanel}
    ${intelVerdictPanel}
    ${rubricPanel}
    <details class="mb-3 text-sm">
      <summary class="cursor-pointer font-semibold text-[var(--mn-mission-blue-dark)]">Full raw result (for debugging)</summary>
      <pre class="mt-2 bg-gray-50 border border-gray-100 rounded-lg p-3 text-xs text-gray-600 overflow-x-auto">${esc(resultJson)}</pre>
    </details>
    <div data-feedback-items class="space-y-2 mb-2">
      <div class="feedback-item grid sm:grid-cols-2 gap-2">
        <input type="text" data-feedback-label aria-label="What was wrong (instructor's own words)" placeholder="What was wrong (instructor's own words)" class="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#123754]/20" />
        <textarea data-feedback-comment rows="2" aria-label="Why it was wrong and what to do to make it better" placeholder="Why it was wrong, and what to do to make it better" class="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#123754]/20">${esc(generatedRecommendation)}</textarea>
      </div>
    </div>
    <button type="button" data-action="admin-grading-add-item" class="text-xs font-semibold text-[var(--mn-mission-blue-dark)] hover:underline mb-3">+ Add another item</button>
    ${adminPrefillConfirmHtml()}
    <div class="flex flex-wrap items-center gap-2 pt-2 border-t border-gray-100">
      ${belowPassSubmission ? '<span class="text-xs text-amber-800" data-below-pass-note>Below the pass mark: return it for remediation so the learner can resubmit.</span>' : `<button type="button" data-action="admin-grading-approve" data-attempt-id="${esc(attemptIds)}" class="bg-green-50 hover:bg-green-100 text-green-700 font-semibold text-sm px-4 py-2 rounded-lg transition-colors">${simulatorPerformance ? 'Approve submission' : 'Approve'}</button>`}
      <button type="button" data-action="admin-grading-send-back" data-attempt-id="${esc(attemptIds)}" class="bg-[var(--mn-mission-blue)] hover:bg-[var(--mn-mission-blue-dark)] text-white font-semibold text-sm px-4 py-2 rounded-lg transition-colors">${simulatorPerformance ? 'Return for remediation' : 'Send back for redo'}</button>
      <span data-grading-status class="text-xs text-gray-600"></span>
    </div>
  </article>`;
}

function adminOpenRedoRequestsHtml(redoRows) {
  return redoRows.length ? `<section class="mt-8 border-t border-gray-200 pt-6"><h3 class="text-lg font-bold text-[var(--mn-mission-blue-dark)]">Open redo requests</h3><p class="mt-1 mb-3 text-sm text-gray-600">These are the live redo notices learners can currently see. Use this only to reverse a faculty decision made in error; otherwise the learner must submit a new attempt.</p><div class="space-y-3">${redoRows.map((row) => `<article class="bg-amber-50 border border-amber-200 rounded-xl p-4" data-grading-row="${esc(row.id)}"><p class="font-mono text-sm font-semibold text-[var(--mn-mission-blue-dark)]">${esc(row.student_id)}${accountNameHtml(row)}</p><p class="mt-0.5 text-sm text-gray-700">${esc(adminGradingLabMeta(row).moduleLabel)} <span class="text-gray-600">·</span> ${esc(adminGradingLabMeta(row).labTitle)} <span class="text-gray-600">·</span> sent back ${row.reviewed_at ? new Date(row.reviewed_at).toLocaleString() : '—'}</p><div class="mt-3 flex flex-wrap items-center gap-2">${labTakesOfficialGrade(row.lab_key) ? '<span class="text-xs text-gray-600">Waiting for the student\'s new attempt. This lab needs an official grade, so it can\'t be approved here.</span>' : `<button type="button" data-action="admin-grading-approve" data-attempt-id="${esc(row.id)}" class="bg-green-50 hover:bg-green-100 text-green-700 font-semibold text-sm px-4 py-2 rounded-lg transition-colors">Approve without resubmission</button>`}<span data-grading-status class="text-xs text-gray-600"></span></div></article>`).join('')}</div></section>` : '';
}

/* Lab Attempts tab (owner, 2026-10-05): replaces the Grading/Graded split.
 * One card per learner; each pill is a module phase's LATEST attempt — amber
 * Under review, green Passed, red Failed. Clicking a pill opens that attempt:
 * the review card while it still needs a decision, the submitted record once
 * it has one, with earlier attempts folded underneath. The tab badge counts
 * attempts awaiting review. */
let adminOpenAttemptPanel = null; // reopened after a decision re-renders the tab
let adminFocusOpenAttempt = false; // "Open attempt" from another program: focus the pill after render

// A tab can list official-grade labs and other labs together, so it names both
// only when it does. A tab with no official-grade lab keeps its wording as it was.
function adminLabAttemptsGuidance(rows) {
  const official = rows.find((row) => labTakesOfficialGrade(row.lab_key));
  const helpDesk = rows.length > 0 && rows.every((row) => row.track_code === 'HDESK');
  const effect = helpDesk
    ? 'returning an attempt locks only the modules after it until the student resubmits'
    : 'your approval is what unlocks the next module';
  if (!official) return `The score is the system's pregrade; ${effect}.`;
  const mark = Number(official.pass_threshold);
  return `On an official-grade lab, your grade on the grading sheet is the official score, and Approve is only available at ${mark ? `${mark} or more` : 'the pass mark or more'} with no critical error. On every other lab, the score is the system's pregrade; ${effect}.`;
}

function adminLabAttemptsPanel({ pendingRows = [], gradedRows = [], supersededRows = [], autogradedRows = [], legacyRows = [], openRedoRows = [] } = {}) {
  const pending = new Set(pendingRows.map((row) => row.id));
  const superseded = new Set(supersededRows.map((row) => row.id));
  const autograded = new Set(autogradedRows.map((row) => row.id));
  const legacy = new Set(legacyRows.map((row) => row.id));
  const groups = adminGroupGradingRows([...pendingRows, ...gradedRows, ...supersededRows, ...autogradedRows, ...legacyRows]);
  const pendingCount = adminGroupGradingRows(pendingRows).reduce((n, student) => n + student.items.length, 0);
  const header = `<div class="mb-6">
      <h2 class="text-2xl font-bold text-[var(--mn-mission-blue-dark)] mb-2">Lab Attempts</h2>
      <div class="w-10 h-1 bg-[#f97316] rounded-full mb-3"></div>
      <p class="text-gray-600 text-sm">${pendingCount ? `<strong class="text-[var(--mn-mission-blue-dark)]">${pendingCount} awaiting your review.</strong> ` : 'Nothing awaiting review. '}Each pill is a module phase's latest attempt — click one to open it. ${adminLabAttemptsGuidance([...pendingRows, ...gradedRows, ...supersededRows, ...autogradedRows])}</p>
      <div class="mt-3 flex flex-wrap gap-3 text-xs text-gray-600" aria-label="Status key">
        <span class="inline-flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-amber-400"></span>Under Review</span>
        <span class="inline-flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-green-500"></span>Passed</span>
        <span class="inline-flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-[var(--mn-mission-blue)]"></span>Completed (Practice, No Score)</span>
        <span class="inline-flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-red-500"></span>Returned / Failed</span>
        <span class="inline-flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-gray-300"></span>Not Reviewed (Replaced)</span>
      </div>
    </div>`;
  if (!groups.length) {
    return `${header}<div class="bg-gray-50 border border-gray-200 rounded-xl p-12 text-center"><p class="text-gray-600 text-base">No lab attempts have been submitted in this course yet.</p></div>${adminOpenRedoRequestsHtml(openRedoRows)}`;
  }
  const pill = (text, tone) => `<span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${tone}">${esc(text)}</span>`;
  const status = (row) => {
    const hasScore = row.score !== null && row.score !== undefined;
    const passing = hasScore && Number(row.score) >= Number(row.pass_threshold ?? 70);
    if (pending.has(row.id)) return { label: 'Under Review', tone: 'bg-amber-50 text-amber-800 border-amber-300', dot: 'bg-amber-400' };
    if (legacy.has(row.id)) return { label: 'Legacy', tone: 'bg-gray-50 text-gray-600 border-gray-200', dot: 'bg-gray-300' };
    if (superseded.has(row.id)) return { label: 'Not Reviewed', tone: 'bg-gray-50 text-gray-600 border-gray-200', dot: 'bg-gray-300' };
    // A faculty send-back is "Returned" (the student is redoing it), not a fail.
    if (!autograded.has(row.id) && row.redo_requested) return { label: 'Returned', tone: 'bg-red-50 text-red-700 border-red-200', dot: 'bg-red-500' };
    if (!autograded.has(row.id) && hasScore && !passing) return { label: 'Approved below pass', tone: 'bg-amber-50 text-amber-800 border-amber-300', dot: 'bg-amber-400' };
    // A completion-only practice lab has no score to pass: it is done, not passed.
    // Not green: green means passed (style guide).
    if (!hasScore && adminGradingLabMeta(row).kind === 'PRACTICE IT') return { label: 'Completed', tone: 'bg-blue-50 text-[var(--mn-mission-blue-dark)] border-blue-200', dot: 'bg-[var(--mn-mission-blue)]' };
    return autograded.has(row.id) && hasScore && !passing
      ? { label: 'Failed', tone: 'bg-red-50 text-red-700 border-red-200', dot: 'bg-red-500' }
      : { label: 'Passed', tone: 'bg-green-50 text-green-800 border-green-200', dot: 'bg-green-500' };
  };
  const outcomePill = (row) => (legacy.has(row.id)
    ? pill('Legacy · not gradable here', 'bg-gray-100 text-gray-600')
    : autograded.has(row.id)
    ? pill('Autograded', 'bg-blue-50 text-[var(--mn-mission-blue-dark)]')
    : superseded.has(row.id)
    ? pill('Superseded · not reviewed', 'bg-gray-100 text-gray-600')
    : row.redo_requested ? pill('Sent back for redo', 'bg-red-50 text-red-700')
    : (row.score !== null && row.score !== undefined && Number(row.score) < Number(row.pass_threshold ?? 70)) ? pill('Approved below pass', 'bg-amber-50 text-amber-800')
    : pill('Approved', 'bg-green-50 text-green-700'));
  const recordRow = (item, open) => {
    const row = item.lead;
    const hasScore = row.score !== null && row.score !== undefined;
    const passing = hasScore && Number(row.score) >= Number(row.pass_threshold ?? 70);
    const approvedBelowPass = hasScore && !passing && !!row.reviewed_at && !row.redo_requested && !autograded.has(row.id) && !superseded.has(row.id);
    // Decided attempts show the same sheet, read-only, with the notes that
    // were actually sent (row.sent_feedback, loaded with the graded rows).
    const sheet = adminHasSubmissionSheet(row)
      ? AdminSubmissionSheet.render(row, { item, readOnly: true, sentFeedback: superseded.has(row.id) || autograded.has(row.id) || legacy.has(row.id) ? undefined : row.sent_feedback })
      : '';
    const ticket = sheet || adminCaseTicketSubmissionPanel(row);
    return `<details class="rounded-lg border border-gray-200 bg-white px-3 py-2.5" data-graded-row="${esc(row.id)}" ${open ? 'open' : ''}>
      <summary class="cursor-pointer list-none flex flex-wrap items-center justify-between gap-2 text-sm">
        <span class="font-medium text-[var(--mn-mission-blue-dark)]">${esc(item.name)}${row.attempt ? ` <span class="font-normal text-gray-600">· ${esc(adminAttemptLabel(row))}</span>` : ''}</span>
        <span class="flex flex-wrap items-center gap-1.5">${pill(hasScore ? `${row.score}%` : 'No score', !hasScore ? 'bg-gray-100 text-gray-600' : passing ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700')}${outcomePill(row)}<span class="w-7 h-7 grid place-items-center rounded-full bg-gray-50 border border-gray-200 text-gray-600 text-lg transition-transform" data-grading-chevron aria-hidden="true"><i class="ri-arrow-down-s-line"></i></span></span>
      </summary>
      <p class="mt-2 text-xs text-gray-600">${esc(item.labTitles.join(' · '))}</p>
      <p class="mt-1 text-xs text-gray-600">Submitted ${row.completed_at ? new Date(row.completed_at).toLocaleString() : '—'}${row.reviewed_at ? ` · Reviewed ${new Date(row.reviewed_at).toLocaleString()}` : ''}</p>
      ${ticket ? `<div class="mt-3">${ticket}</div>` : ''}
      ${typeof itsEvidenceReviewPanel === 'function' ? itsEvidenceReviewPanel(row) : ''}
      ${approvedBelowPass ? `<article class="mt-3 rounded-lg border border-amber-200 bg-amber-50 p-3" data-approved-below-pass-return>
        <p class="text-xs text-amber-900 mb-2">Approved below the pass mark: the module is still locked. Return it so the learner can resubmit.</p>
        <label class="block text-xs font-semibold text-gray-600 mb-1" for="admin-return-note-${esc(row.id)}">Teacher note (required)</label>
        <div class="feedback-item"><input type="hidden" data-feedback-label value="Overall" /><textarea id="admin-return-note-${esc(row.id)}" data-feedback-comment rows="2" class="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"></textarea></div>
        <div class="mt-2 flex flex-wrap items-center gap-2"><button type="button" data-action="admin-grading-send-back" data-attempt-id="${esc(row.id)}" class="bg-[var(--mn-mission-blue)] hover:bg-[var(--mn-mission-blue-dark)] text-white font-semibold text-sm px-4 py-2 rounded-lg transition-colors">Return for remediation</button><span data-grading-status class="text-xs text-gray-600"></span></div>
      </article>` : ''}
      ${typeof itsProveReviewPanel === 'function' ? itsProveReviewPanel(row) : ''}
      ${typeof itsProveReturnActionHtml === 'function' ? itsProveReturnActionHtml(row, open) : ''}
    </details>`;
  };
  const attemptHtml = (item, isLatest) => (pending.has(item.lead.id) ? adminAttemptReviewCard(item, !isLatest) : recordRow(item, isLatest));
  const phaseOrder = (meta) => meta.number * 10 + Math.max(0, ['LEARN IT', 'PRACTICE IT', 'PROVE IT'].indexOf(meta.kind));
  const domId = (value) => String(value).replace(/[^a-zA-Z0-9_-]/g, '-');

  const students = groups.map((student) => {
    const byName = new Map();
    student.modules.flatMap((module) => module.items).forEach((item) => byName.set(item.name, [...(byName.get(item.name) || []), item]));
    const phases = Array.from(byName.entries()).map(([name, items]) => {
      // Newest first; same-millisecond duplicates fall back to attempt number.
      const ordered = items.slice().sort((a, b) => String(b.lead.completed_at).localeCompare(String(a.lead.completed_at))
        || ((b.lead.attempt && b.lead.attempt.number) || 0) - ((a.lead.attempt && a.lead.attempt.number) || 0));
      const meta = adminGradingLabMeta(ordered[0].lead);
      return { name, items: ordered, meta, key: `${student.studentId}|${name}`, status: status(ordered[0].lead) };
    }).sort((a, b) => phaseOrder(a.meta) - phaseOrder(b.meta));
    return { ...student, phases, pendingItems: student.items.filter((item) => pending.has(item.lead.id)).length };
  }).sort((a, b) => (b.pendingItems > 0) - (a.pendingItems > 0) || String(a.studentId).localeCompare(String(b.studentId)));

  const studentCard = (student) => `<section class="bg-white border ${student.pendingItems ? 'border-amber-200' : 'border-gray-200'} rounded-xl px-5 py-4" data-grading-student="${esc(student.studentId)}">
      <div class="flex flex-wrap items-baseline justify-between gap-2">
        <p class="font-mono text-sm font-semibold text-[var(--mn-mission-blue-dark)]">${esc(student.studentId)}${accountNameHtml(student.studentId)}</p>
        <div class="flex flex-wrap items-center gap-3">
          <p class="text-xs text-gray-600">${student.pendingItems ? `<span class="font-semibold text-amber-700">${student.pendingItems} under review</span> · ` : ''}${student.items.length - student.pendingItems} graded</p>
          <button type="button" data-see-all-labs="${esc(student.studentId)}" aria-label="See all labs for ${esc(student.studentId)}" class="min-h-[44px] sm:min-h-[32px] rounded-lg border border-[var(--mn-mission-blue)] bg-white px-3 text-xs font-semibold text-[var(--mn-mission-blue)] hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#123754]/40">See all labs</button>
          <span class="text-xs text-red-700" data-see-all-labs-status role="status"></span>
        </div>
      </div>
      <div class="mt-3 grid gap-1.5" style="grid-template-columns: repeat(auto-fill, minmax(19rem, 1fr));">${student.phases.map((phase) => {
        const row = phase.items[0].lead;
        const hasScore = row.score !== null && row.score !== undefined;
        return `<button type="button" data-attempt-chip="${esc(phase.key)}" aria-expanded="false" aria-controls="attempt-panel-${esc(domId(phase.key))}" title="Open the latest ${esc(phase.name)} attempt" class="flex items-center justify-between gap-2 rounded-full border px-3 py-1 text-xs font-semibold text-left transition-shadow hover:shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#123754]/40 ${phase.status.tone}">
          <span class="flex items-center gap-1.5 min-w-0"><span class="w-2 h-2 flex-shrink-0 rounded-full ${phase.status.dot}" aria-hidden="true"></span><span class="truncate">${esc(phase.name)}</span></span>
          <span class="flex-shrink-0 tabular-nums">${esc(phase.status.label)}${hasScore ? ` <span class="font-normal opacity-75">· ${esc(String(row.score))}%</span>` : ''}</span>
        </button>`;
      }).join('')}</div>
      ${student.phases.map((phase) => `<div id="attempt-panel-${esc(domId(phase.key))}" data-attempt-panel="${esc(phase.key)}" class="mt-4 rounded-xl border border-gray-200 bg-gray-50 p-3 space-y-3" hidden>
        <div class="flex items-center justify-between gap-2">
          <h3 class="text-sm font-bold text-[var(--mn-mission-blue-dark)]">${esc(phase.meta.moduleLabel)} <span class="text-gray-600">·</span> ${esc(phase.meta.kind)}</h3>
          <button type="button" data-attempt-close class="text-xs font-semibold text-gray-600 hover:text-[var(--mn-mission-blue-dark)]" aria-label="Close ${esc(phase.name)}">Close <i class="ri-close-line" aria-hidden="true"></i></button>
        </div>
        ${attemptHtml(phase.items[0], true)}
        ${phase.items.length > 1 ? `<details class="rounded-lg border border-gray-200 bg-white">
          <summary class="cursor-pointer px-3 py-2 text-xs font-semibold text-gray-600">Earlier attempts (${phase.items.length - 1})</summary>
          <div class="px-3 pb-3 space-y-3">${phase.items.slice(1).map((item) => attemptHtml(item, false)).join('')}</div>
        </details>` : ''}
      </div>`).join('')}
    </section>`;

  return `${header}
    <div class="mb-3"><input type="search" data-grading-filter placeholder="Filter by student ID" aria-label="Filter by student ID" class="w-full sm:w-72 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#123754]/20" /></div>
    <div class="space-y-3">${students.map(studentCard).join('')}</div>
    ${adminOpenRedoRequestsHtml(openRedoRows)}`;
}


// Faculty review must show the student's actual artifact, not only the
// scorer's interpretation of it. Module 01's independent ticket persists a
// complete `case_record` snapshot in lab_attempts.result; render the values
// as the learner saw them (rather than exposing internal select IDs) so the
// instructor can evaluate the written communication and every ticket choice.
function adminCaseTicketSubmissionPanel(row) {
  const record = row?.result?.case_record;
  if (!record || typeof record !== 'object') return '';

  const labels = {
    status: { 'in-progress': 'In Progress', pending: 'Pending', resolved: 'Resolved' },
    severity: { critical: 'Critical', high: 'High', medium: 'Medium', low: 'Low' },
    disposition: {
      'true-positive': 'Confirmed malicious activity',
      'benign-positive': 'Benign activity',
      'false-positive': 'False positive',
      'enterprise-breach': 'Enterprise-wide incident',
      'false-negative': 'False Negative',
      'true-negative': 'True Negative',
    },
    escalation: { required: 'Required', 'not-required': 'Not required' },
    escalateTo: { 'tier2-soc': 'Tier 2 SOC', 'identity-response': 'Identity Response' },
  };
  const display = (field, value) => labels[field]?.[value] || (value ? String(value) : 'Not provided');
  // Modules on the shared case record (portal/case-record.js) send their own
  // label/value rows, findings included; Module 01's older attempts do not.
  const sentRows = Array.isArray(row?.result?.case_display)
    ? row.result.case_display.filter((entry) => Array.isArray(entry) && entry.length === 2).map(([label, value]) => [String(label), String(value)])
    : null;
  const fields = sentRows || [
    ['Status', display('status', record.status)],
    ['Severity', display('severity', record.severity || record.priority)],
    ['Affected user', record.affectedUser || 'Not provided'],
    ['Affected device', record.affectedDevice || 'Not provided'],
    ['Disposition', display('disposition', record.disposition || record.verdict)],
    ['Escalation required', display('escalation', record.escalation)],
    ['Escalate to', record.escalation === 'required' ? display('escalateTo', record.escalateTo) : 'Not applicable'],
  ];
  const handoff = record.handoff && typeof record.handoff === 'object' ? record.handoff : {};
  const handoffFields = [
    ['Observations', handoff.observations],
    ['Analysis', handoff.analysis],
    ['Scope', handoff.scope],
    ['Requested next action', handoff.nextAction],
  ].filter(([, value]) => typeof value === 'string' && value.trim());
  const incidentResolutions = record.incidentResolutions && typeof record.incidentResolutions === 'object' ? record.incidentResolutions : null;
  const childResolutions = incidentResolutions?.children && typeof incidentResolutions.children === 'object'
    ? Object.entries(incidentResolutions.children).filter(([, value]) => value && typeof value === 'object' && (value.resolved || value.note || value.disposition || value.evidence))
    : [];

  return `<section class="mb-3 rounded-lg border border-[#bfdbfe] bg-[#f0f7ff] p-3" aria-label="Student submitted case ticket">
    <div class="flex flex-wrap items-baseline justify-between gap-2 mb-2"><p class="text-sm font-semibold text-[var(--mn-mission-blue-dark)]">Student-submitted case ticket</p><span class="text-xs text-gray-600">Use the note below to grade communication.</span></div>
    <dl class="grid sm:grid-cols-2 gap-x-4 gap-y-2 rounded-lg border border-[#bfdbfe] bg-white p-3 text-sm">
      ${fields.map(([label, value]) => `<div><dt class="text-xs font-semibold uppercase tracking-wide text-gray-600">${esc(label)}</dt><dd class="mt-0.5 text-gray-800">${esc(value)}</dd></div>`).join('')}
    </dl>
    <div class="mt-3 rounded-lg border border-[#bfdbfe] bg-white p-3"><p class="text-xs font-semibold uppercase tracking-wide text-gray-600 mb-1">Analyst work notes · student response</p><p class="whitespace-pre-wrap text-sm text-gray-800">${esc(record.notes || 'Not provided')}</p></div>
    ${handoffFields.length ? `<div class="mt-3 grid sm:grid-cols-2 gap-2">${handoffFields.map(([label, value]) => `<div class="rounded-lg border border-[#bfdbfe] bg-white p-3"><p class="text-xs font-semibold uppercase tracking-wide text-gray-600 mb-1">${esc(label)}</p><p class="whitespace-pre-wrap text-sm text-gray-800">${esc(value)}</p></div>`).join('')}</div>` : ''}
    ${incidentResolutions ? `<div class="mt-3 rounded-lg border border-[#bfdbfe] bg-white p-3"><p class="text-sm font-semibold text-[var(--mn-mission-blue-dark)]">Child incident resolutions · parent ${incidentResolutions.parentClosed ? 'closed' : 'open'}</p>${childResolutions.length ? `<div class="mt-2 space-y-2">${childResolutions.map(([id, item]) => `<article class="rounded border border-gray-200 p-3"><p class="font-semibold text-sm">${esc(id)} · ${esc(item.resolved ? 'Resolved' : 'Open')} · ${esc(display('disposition', item.disposition))}</p><p class="mt-1 text-xs text-gray-600"><strong>Evidence:</strong> ${esc(item.evidence || 'Not provided')}</p><p class="mt-1 whitespace-pre-wrap text-sm text-gray-800"><strong>Student resolution note:</strong> ${esc(item.note || 'Not provided')}</p></article>`).join('')}</div>` : '<p class="mt-2 text-sm text-gray-600">No child incident resolutions recorded.</p>'}</div>` : ''}
  </section>`;
}

// Nested determinations/actions as escaped lists instead of a JSON dump
// (AdminSubmissionSheet.readableHtml; plain escaped text if it is absent).
function adminReadableValueHtml(value) {
  if (typeof AdminSubmissionSheet !== 'undefined') return AdminSubmissionSheet.readableHtml(value);
  return `<p class="whitespace-pre-wrap">${esc(value && typeof value === 'object' ? Object.keys(value).join(', ') : String(value ?? ''))}</p>`;
}

// Module 12's scorer artifact is deliberately rendered as a readable review
// document so faculty do not need to inspect the collapsed raw payload.
function adminCapstoneReviewPanel(row) {
  const review = row?.result?.reviewPayload?.reviewArtifact
    || row?.result?.reviewPayload?.review_artifact;
  if (!review || typeof review !== 'object') return '';
  const responses = Array.isArray(review.studentResponses) ? review.studentResponses : [];
  const determinations = review.studentDeterminations || {};
  const actions = Array.isArray(review.studentActions) ? review.studentActions : [];
  const evidence = Array.isArray(review.selectedEvidence) ? review.selectedEvidence : [];
  const competencies = Array.isArray(review.competencyResults) ? review.competencyResults : [];
  const explanation = Array.isArray(review.scoreExplanation) ? review.scoreExplanation : [];
  const responseRows = responses.length ? responses.map((item) => `<article class="rounded-lg border border-gray-200 bg-white p-3">
    <p class="text-xs font-semibold uppercase tracking-wide text-gray-600">${esc(item.kind || 'Student response')}${item.evidenceIds?.length ? ` · Evidence: ${esc(item.evidenceIds.join(', '))}` : ''}</p>
    <p class="mt-1 whitespace-pre-wrap text-sm text-gray-800">${esc(item.text || 'Not provided')}</p>
  </article>`).join('') : '<p class="text-sm text-gray-600">No written responses recorded.</p>';
  return `<section class="mb-3 rounded-lg border border-[#bfdbfe] bg-[#f0f7ff] p-4" aria-label="Capstone analyst response and scoring">
    <div class="mb-3 flex flex-wrap items-baseline justify-between gap-2"><h3 class="text-sm font-semibold text-[var(--mn-mission-blue-dark)]">Student Analyst Response · Capstone v${esc(row?.result?.reviewPayload?.rubricVersion || '1')}</h3><span class="text-xs text-gray-600">${esc(review.instructorReviewStatus || 'needs_review').replaceAll('_', ' ')}</span></div>
    <div class="space-y-2">${responseRows}</div>
    <h4 class="mt-4 mb-2 text-sm font-semibold text-[var(--mn-mission-blue-dark)]">Competency breakdown</h4>
    <div class="overflow-x-auto rounded-lg border border-gray-200 bg-white"><table class="w-full text-left text-sm"><thead><tr class="border-b border-gray-200 text-xs uppercase tracking-wide text-gray-600"><th class="p-2">Competency</th><th class="p-2">Points</th><th class="p-2">Evidence and scoring explanation</th></tr></thead><tbody>${competencies.map((item) => `<tr class="border-b border-gray-100 align-top"><th class="p-2 font-medium text-gray-800">${esc(item.label || item.id || 'Competency')}</th><td class="p-2 whitespace-nowrap">${esc(item.points ?? 0)} / ${esc(item.max ?? 0)}</td><td class="p-2 text-gray-700">${[...(item.supportingEvidence || []), ...(item.misses || [])].map(esc).join('<br>') || 'No additional detail.'}</td></tr>`).join('')}</tbody></table></div>
    ${explanation.length ? `<ul class="mt-2 list-disc space-y-1 pl-5 text-sm text-gray-700">${explanation.map((line) => `<li>${esc(line)}</li>`).join('')}</ul>` : ''}
    <details class="mt-3 rounded-lg border border-gray-200 bg-white p-3"><summary class="cursor-pointer text-sm font-semibold text-[var(--mn-mission-blue-dark)]">Evidence, determinations, and actions</summary>
      <p class="mt-2 text-sm"><strong>Selected evidence:</strong> ${esc(evidence.join(', ') || 'None')}</p>
      <div class="mt-2 grid gap-3 text-xs text-gray-700 lg:grid-cols-2">
        <div><p class="mb-1 font-semibold text-[var(--mn-mission-blue-dark)]">Determinations</p>${adminReadableValueHtml(determinations)}</div>
        <div><p class="mb-1 font-semibold text-[var(--mn-mission-blue-dark)]">Actions (${esc(String(actions.length))})</p>${actions.length ? `<ol class="list-decimal space-y-1 pl-5">${actions.map((action) => `<li><strong>${esc(String(action?.type || 'action').replace(/[-_]/g, ' '))}</strong>${action?.details && typeof action.details === 'object' ? adminReadableValueHtml(action.details) : action?.details ? ` ${esc(String(action.details))}` : ''}</li>`).join('')}</ol>` : '<p class="text-gray-600">None recorded.</p>'}</div>
      </div>
    </details>
  </section>`;
}

// Module 09's Prove It records the learner's own response workflow design and
// every blocked response attempt. Show both readably, not only in raw JSON.
function adminResponseDesignReviewPanel(row) {
  const payload = row?.result?.review_payload || row?.result?.reviewPayload;
  const review = payload && typeof payload === 'object' ? payload.responseReview : null;
  if (!review || typeof review !== 'object') return '';
  const designs = Array.isArray(review.workflowDesigns) ? review.workflowDesigns : [];
  const attempts = Array.isArray(review.unsafeAttempts) ? review.unsafeAttempts : [];
  const actionName = (value) => String(value || '').replace(/_/g, ' ');
  const designRows = designs.length ? designs.map((design, index) => `<article class="rounded-lg border border-gray-200 bg-white p-3">
    <p class="text-xs font-semibold uppercase tracking-wide text-gray-600">Design ${index + 1} of ${designs.length}${index === designs.length - 1 ? ' (latest)' : ''} · ${esc(design.name || 'Untitled')}</p>
    <p class="mt-1 text-sm text-gray-800"><strong>Steps:</strong> ${esc((design.nodes || []).join(', ') || 'None')}</p>
    <p class="text-sm text-gray-800"><strong>Order (from &gt; to):</strong> ${(design.connections || []).length ? (design.connections || []).map((line) => `<code class="mr-2 rounded bg-gray-100 px-1">${esc(line)}</code>`).join('') : 'No connections drawn'}</p>
  </article>`).join('') : '<p class="text-sm text-gray-600">No response workflow was designed.</p>';
  const attemptRows = attempts.length ? `<ul class="list-disc space-y-1 pl-5 text-sm text-red-800">${attempts.map((attempt) => `<li><strong>${esc(actionName(attempt.actionType))}</strong> on ${esc(attempt.targetId)} was blocked: ${esc(attempt.reasonText || attempt.reason || 'unsafe attempt')}.</li>`).join('')}</ul>`
    : '<p class="text-sm text-gray-600">No blocked or unapproved response attempts were recorded.</p>';
  return `<section class="mb-3 rounded-lg border border-[#bfdbfe] bg-[#f0f7ff] p-4" aria-label="Student response workflow and unsafe attempts">
    <h3 class="mb-2 text-sm font-semibold text-[var(--mn-mission-blue-dark)]">Response workflow design</h3>
    <div class="space-y-2">${designRows}</div>
    <h3 class="mt-4 mb-2 text-sm font-semibold text-[var(--mn-mission-blue-dark)]">Unsafe response attempts (${esc(String(attempts.length))})</h3>
    ${attemptRows}
    <p class="mt-2 text-xs text-gray-600">Each blocked attempt lowers the safe-conduct competency; it does not cap the whole score.</p>
  </section>`;
}

// Same purpose as adminCaseTicketSubmissionPanel() above, for Module 02's
// Network & Identity Security Prove It (portal/soc-analyst-module-02-
// environment.js submitProve()): the student's selected event, decision, cited
// evidence, and analyst note must be readable here without expanding the raw
// JSON debug block (docs/LAB_ASSESSMENT_STANDARD.md "Student writing is
// first-class assessment data").
function adminModuleTwoAccessReviewPanel(row) {
  const record = row?.result?.access_review;
  if (!record || typeof record !== 'object') return '';
  const fields = [
    ['Selected event', record.selectedEvent],
    ['Decision', record.decision],
    ['Evidence referenced', Array.isArray(record.evidenceReferenced) && record.evidenceReferenced.length ? record.evidenceReferenced.join(', ') : 'None selected'],
  ];
  return `<section class="mb-3 rounded-lg border border-[#bfdbfe] bg-[#f0f7ff] p-3" aria-label="Student submitted access review">
    <div class="flex flex-wrap items-baseline justify-between gap-2 mb-2"><p class="text-sm font-semibold text-[var(--mn-mission-blue-dark)]">Student-submitted access review</p><span class="text-xs text-gray-600">Use the note below to grade the written determination.</span></div>
    <dl class="grid sm:grid-cols-2 gap-x-4 gap-y-2 rounded-lg border border-[#bfdbfe] bg-white p-3 text-sm">
      ${fields.map(([label, value]) => `<div><dt class="text-xs font-semibold uppercase tracking-wide text-gray-600">${esc(label)}</dt><dd class="mt-0.5 text-gray-800">${esc(value || 'Not provided')}</dd></div>`).join('')}
    </dl>
    <div class="mt-3 rounded-lg border border-[#bfdbfe] bg-white p-3"><p class="text-xs font-semibold uppercase tracking-wide text-gray-600 mb-1">Analyst note · student response</p><p class="whitespace-pre-wrap text-sm text-gray-800">${esc(record.analystNote || 'Not provided')}</p></div>
  </section>`;
}

function adminMessageInboxPanel(messageRows) {
  const threads = new Map();
  (messageRows || []).forEach((message) => {
    const key = message.thread_id;
    const thread = threads.get(key) || { studentId: message.student_id, userId: message.user_id, trackCode: message.track_code, subject: message.subject, rows: [] };
    thread.rows.push(message);
    threads.set(key, thread);
  });
  const list = Array.from(threads.entries()).sort(([, a], [, b]) => (b.rows[b.rows.length - 1]?.created_at || '').localeCompare(a.rows[a.rows.length - 1]?.created_at || ''));
  if (!list.length) return `<div class="mb-6"><h2 class="text-2xl font-bold text-[var(--mn-mission-blue-dark)] mb-2">Instructor inbox</h2><div class="w-10 h-1 bg-[#f97316] rounded-full mb-3"></div></div><div class="bg-gray-50 border border-gray-200 rounded-xl p-12 text-center"><p class="text-gray-600 text-base">No messages in this course workspace yet.</p></div>`;
  return `<div class="mb-6"><h2 class="text-2xl font-bold text-[var(--mn-mission-blue-dark)] mb-2">Instructor inbox</h2><div class="w-10 h-1 bg-[#f97316] rounded-full mb-3"></div><p class="text-gray-600 text-sm">Messages stay inside the portal. Replying also clears the student's unread message cue for this conversation.</p></div><div class="space-y-4">${list.map(([threadId, thread]) => `<article class="bg-white border border-gray-200 rounded-xl p-5" data-faculty-message-thread="${esc(threadId)}">
    <div class="flex flex-wrap items-start justify-between gap-3 mb-3"><div><p class="font-mono text-sm font-semibold text-[var(--mn-mission-blue-dark)]">${esc(thread.studentId)}${accountNameHtml({ student_id: thread.studentId, user_id: thread.userId })}</p><h3 class="text-sm text-gray-700 mt-1">${esc(thread.subject)}</h3></div></div>
    <div class="space-y-2 mb-4">${thread.rows.map((message) => `<div class="rounded-lg px-3 py-2 ${message.sender_role === 'student' ? 'bg-[#f0f7ff] border border-[#bfdbfe]' : 'bg-gray-50 border border-gray-100'}"><div class="flex justify-between gap-3 text-xs mb-1"><strong class="text-[var(--mn-mission-blue-dark)]">${esc(messageSenderLabel(message, thread.studentId))}${message.sender_role === 'student' ? accountNameHtml({ student_id: thread.studentId, user_id: thread.userId }, true) : ''}</strong><span class="text-gray-600">${esc(message.created_at ? new Date(message.created_at).toLocaleString() : '—')}</span></div><p class="text-sm text-gray-700 whitespace-pre-wrap">${esc(message.body)}</p></div>`).join('')}</div>
    <form data-faculty-message-reply data-thread-id="${esc(threadId)}" data-student-user-id="${esc(thread.userId)}" data-track-code="${esc(thread.trackCode)}" data-subject="${esc(thread.subject)}"><label class="block text-sm font-semibold text-[var(--mn-mission-blue-dark)]">Reply<textarea required rows="3" maxlength="10000" name="body" class="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" placeholder="Write a plain-text reply."></textarea></label><div class="mt-2 flex items-center gap-3"><button type="submit" class="bg-[var(--mn-mission-blue)] hover:bg-[var(--mn-mission-blue-dark)] text-white font-semibold text-sm px-4 py-2 rounded-lg">Send reply</button><span data-faculty-message-status class="text-xs text-gray-600" role="status"></span><span data-faculty-message-error class="text-xs text-[#b91c1c]" role="alert"></span></div></form>
  </article>`).join('')}</div>`;
}

function messageSenderLabel(message, studentLabel = 'You') {
  if (message.sender_role === 'student') return studentLabel;
  if (message.sender_identity === 'global_admin') return 'Global Admin';
  const track = adminTrackMeta(message.track_code);
  return `${track ? track.eyebrow : 'Course'} Instructor`;
}

function adminProgramRosterChip(label, value, tone) {
  const toneClass = tone === 'good'
    ? 'border-green-200 bg-green-50 text-green-700'
    : tone === 'warn'
    ? 'border-[#fed7aa] bg-[#fff7ed] text-[#9a3412]'
    : 'border-gray-200 bg-gray-50 text-gray-600';
  return `<span class="inline-flex flex-col rounded-md border ${toneClass} px-2 py-1 text-xs leading-tight"><span class="text-xs font-semibold uppercase tracking-wide opacity-70">${esc(label)}</span><span class="font-bold">${esc(value)}</span></span>`;
}

function adminProgramRoster(rows, { cohortFilter = false, selectedCohort = 'all' } = {}) {
  const cohortOptions = Array.from(new Map(rows.filter((row) => row.cohort_id && row.cohort_name).map((row) => [row.cohort_id, { id: row.cohort_id, name: row.cohort_name }])).values())
    .sort((a, b) => a.name.localeCompare(b.name));
  const hasUnassignedCohort = rows.some((row) => !row.cohort_id || !row.cohort_name);
  const filterHtml = cohortFilter ? `<div class="flex flex-col sm:flex-row sm:items-end gap-3 mb-4"><label for="admin-roster-cohort-filter" class="text-sm font-semibold text-[var(--mn-mission-blue-dark)]">Filter this SOC Analyst roster by cohort<select id="admin-roster-cohort-filter" data-admin-roster-cohort-filter class="block mt-1 min-w-64 border border-gray-300 rounded-lg px-3 py-2 text-sm font-normal text-gray-900"><option value="all" ${selectedCohort === 'all' ? 'selected' : ''}>All cohorts</option>${cohortOptions.map((cohort) => `<option value="${esc(cohort.id)}" ${selectedCohort === cohort.id ? 'selected' : ''}>${esc(cohort.name)}</option>`).join('')}${hasUnassignedCohort ? `<option value="unassigned" ${selectedCohort === 'unassigned' ? 'selected' : ''}>No cohort assigned</option>` : ''}</select></label><p class="text-xs text-gray-600" data-roster-filter-status role="status" aria-live="polite"></p></div>` : '';
  return `<section aria-labelledby="program-roster-title" class="order-4 mb-6"><div class="flex items-end justify-between gap-4 mb-4"><div><h2 id="program-roster-title" class="text-2xl font-bold text-[var(--mn-mission-blue-dark)]">Student program progress</h2><p class="text-sm text-gray-600 mt-1">One work-item bar combines technical modules and accepted M360 weeks; it is not an attendance or credential claim.</p></div></div>${filterHtml}<div class="space-y-3" data-admin-roster-cards>${rows.map((row) => {
    const { completed, required, percent } = programWorkItemProgress(row);
    const technicalCompleted = Number(row.technical_completed || 0);
    const technicalRequired = Number(row.technical_required || 12);
    const technicalChip = adminProgramRosterChip('Technical', `${technicalCompleted} / ${technicalRequired}`, technicalCompleted >= technicalRequired ? 'good' : 'neutral');
    const m360AcceptedWeeks = Number(row.m360_accepted_weeks || 0);
    const m360RequiredWeeks = Number(row.m360_required_weeks || 6);
    const m360Chip = !row.m360_required
      ? adminProgramRosterChip('M360', 'Not applicable', 'neutral')
      : row.m360_record_exists
      ? adminProgramRosterChip('M360', `${m360AcceptedWeeks} / ${m360RequiredWeeks} accepted`, m360AcceptedWeeks >= m360RequiredWeeks ? 'good' : 'warn')
      : adminProgramRosterChip('M360', 'Not started', 'warn');
    // Start Here / Networking / Interview readiness used to render here on
    // every card. Alex: that level of detail belongs behind "View details",
    // not in the always-visible summary — Technical/M360 chips are the
    // first-glance data. renderStudentDetail() below presents the readiness
    // fields inside the expanded record.
    const detailId = `admin-inline-detail-${row.student_id}`;
    const cohortKey = row.cohort_id && row.cohort_name ? row.cohort_id : 'unassigned';
    return `<article data-roster-cohort="${esc(cohortKey)}" ${selectedCohort !== 'all' && selectedCohort !== cohortKey ? 'hidden' : ''} class="bg-white border border-gray-200 rounded-xl p-5 ${row.enrolled === false ? 'opacity-70' : ''}"><div class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3"><div><p class="font-mono text-sm font-semibold text-[var(--mn-mission-blue-dark)]">${esc(row.student_id)}${accountNameHtml(row)}</p><p class="text-sm text-gray-600 mt-1">${esc((adminTrackMeta(row.track_code) || {}).eyebrow || row.track_code)} · ${esc(academicStatusLabel(deriveAcademicStatus(row)))}</p></div><button type="button" data-admin-progress-detail="${esc(row.student_id)}" aria-controls="${esc(detailId)}" aria-expanded="false" class="inline-flex items-center gap-1 text-sm font-semibold text-[var(--mn-mission-blue-dark)] hover:underline">View details <i class="ri-arrow-down-s-line" aria-hidden="true"></i></button></div><div class="mt-4 h-2 bg-gray-100 rounded-full overflow-hidden"><div class="h-full rounded-full bg-[#f97316]" style="width:${percent}%"></div></div><div class="flex flex-wrap items-center justify-between gap-2 mt-2"><span class="text-sm font-semibold text-[var(--mn-mission-blue-dark)]">Coursework ${completed} / ${required}</span><span class="text-xs font-semibold rounded-full px-2.5 py-1 bg-[#eef4fa] text-[var(--mn-mission-blue-dark)]">${esc(m360ProgressStatus(row))}</span></div><div class="mt-3 flex flex-wrap gap-1.5">${technicalChip}${m360Chip}</div><div id="${esc(detailId)}" data-admin-inline-detail="${esc(row.student_id)}" class="grid transition-all duration-300 ease-out" style="grid-template-rows:0fr"><div class="overflow-hidden"><div class="pt-5"></div></div></div></article>`;
  }).join('')}</div></section>`;
}

function wireAdminRosterCohortFilter() {
  const select = document.querySelector('[data-admin-roster-cohort-filter]');
  const roster = select?.closest('section');
  if (!select || !roster) return;
  const cards = Array.from(roster.querySelectorAll('[data-roster-cohort]'));
  const status = roster.querySelector('[data-roster-filter-status]');
  const apply = () => {
    adminRosterCohortSelection = select.value;
    let visible = 0;
    cards.forEach((card) => {
      card.hidden = select.value !== 'all' && card.dataset.rosterCohort !== select.value;
      if (!card.hidden) visible += 1;
    });
    if (status) status.textContent = `Showing ${visible} of ${cards.length} learners in this SOC Analyst course.`;
  };
  select.addEventListener('change', apply);
  apply();
}

function adminDashboardSummary(rows) {
  const enrolledRows = rows.filter((row) => row.enrolled !== false);
  const notEnrolled = rows.length - enrolledRows.length;
  const notStarted = enrolledRows.filter((row) => programWorkItemProgress(row).completed === 0 && (row.modules_in_progress || 0) === 0).length;
  const complete = enrolledRows.filter(programRequirementsComplete).length;
  const inProgress = enrolledRows.length - notStarted - complete;
  const avgComplete = enrolledRows.length
    ? enrolledRows.reduce((sum, row) => sum + programWorkItemProgress(row).percent, 0) / enrolledRows.length
    : 0;
  return { totalAccounts: rows.length, enrolled: enrolledRows.length, notEnrolled, notStarted, inProgress, complete, avgComplete };
}

/* --------------------------------------------------- D1: academic status */
/* Replaces the old `percent_complete >= 100 → Complete` / `> 0 → In
 * progress` / else `Not started` logic (remediation plan D1). Precedence:
 * completed > withdrawn > active > not yet started. "Leave/paused" and
 * "administrative access disabled" are not implemented anywhere in this
 * schema, so they are intentionally omitted rather than invented.
 *
 * Prefers the authoritative admin_student_progress.status column (view-
 * computed, from the enrollment-dates migration) when present. Falls back to
 * a degraded — but still honest — derivation from percent_complete/enrolled
 * when that column isn't live yet, WITHOUT collapsing "withdrawn" and "never
 * enrolled" into each other (the exact confusion the remediation plan's D1
 * and §3 table call out: "Do not use 'Not enrolled' as a substitute for
 * 'Withdrawn'"). A single `is_enrolled` boolean genuinely cannot distinguish
 * those two cases without enrollment_date/withdrawal_date, so the fallback
 * says so explicitly instead of guessing. */
function deriveAcademicStatus(row) {
  if (row.status) return row.status; // 'completed' | 'withdrawn' | 'active' | 'not_yet_started'
  const percent = row.percent_complete || 0;
  if (percent >= 100) return 'completed';
  if (row.enrolled === false) {
    return (row.withdrawalDate || row.enrollmentDate) ? 'withdrawn' : 'withdrawn_or_never_enrolled';
  }
  if ((row.modules_complete || 0) > 0 || (row.modules_in_progress || 0) > 0) return 'active';
  return 'not_yet_started';
}

function academicStatusLabel(status) {
  switch (status) {
    case 'completed': return 'Completed';
    case 'provisional_completion': return PROVISIONAL_COMPLETION_LABEL;
    case 'credential_awarded': return 'Credential awarded';
    case 'withdrawn': return 'Withdrawn';
    case 'active': return 'Active';
    case 'not_yet_started': return 'Not yet started';
    case 'withdrawn_or_never_enrolled': return 'Withdrawn or never enrolled (unconfirmed — enrollment-dates migration not live)';
    default: return 'Unknown';
  }
}

/* ------------------------------------------- G1: data-backed compliance */
/* Replaces the old adminReportingRequirements(), which was a static array
 * that returned the same seven hard-coded statuses regardless of what data
 * actually exists (docs/specs/ASSESSMENT_REPORTING_SPEC.md §1c). This inspects the
 * cohort rows actually passed in and the known state of the schema/code to
 * decide each status, so a future migration/feature landing (Agents 5-7)
 * naturally upgrades a requirement's status once the underlying field is
 * really there — nothing here needs to be hand-flipped back to "covered."
 *
 * Returns one entry per docs/compliance/Reportingrequirements.txt requirement:
 * { id, requirement, status: covered|partial|missing|not_applicable|unknown,
 *   requiredFields, availableFields, missingFields, sourceTables, note,
 *   lastChecked }. `context.queryError` marks every requirement `unknown`
 * rather than silently treating a failed cohort query as "missing" (G3). */
function evaluateReportingCompliance(rows, context) {
  rows = Array.isArray(rows) ? rows : [];
  context = context || {};
  const lastChecked = context.generatedAt || new Date().toISOString();
  const queryFailed = !!context.queryError;
  const n = rows.length;

  function presentCount(getter) {
    return rows.filter((r) => {
      const v = getter(r);
      return v !== null && v !== undefined && v !== '';
    }).length;
  }

  function req({ id, requirement, requiredFields, dynamicallyPresent, staticallyMissing, sourceTables, note }) {
    if (queryFailed) {
      return { id, requirement, status: 'unknown', requiredFields, availableFields: [], missingFields: requiredFields, sourceTables, note: `Cohort data query failed (${context.queryError}); compliance cannot be verified this run.`, lastChecked };
    }
    if (n === 0) {
      return { id, requirement, status: 'unknown', requiredFields, availableFields: [], missingFields: requiredFields, sourceTables, note: 'No student rows in scope for this report run — cannot verify field coverage.', lastChecked };
    }
    const dynamicAvailable = dynamicallyPresent.filter((f) => presentCount(f.get) === n).map((f) => f.field);
    const dynamicPartial = dynamicallyPresent.filter((f) => { const c = presentCount(f.get); return c > 0 && c < n; }).map((f) => f.field);
    const dynamicMissing = dynamicallyPresent.filter((f) => presentCount(f.get) === 0).map((f) => f.field);
    const availableFields = dynamicAvailable;
    const missingFields = [...dynamicMissing, ...dynamicPartial.map((f) => `${f} — recorded for some students in this report but not all`), ...staticallyMissing];
    let status;
    if (missingFields.length === 0) status = 'covered';
    else if (availableFields.length === 0 && dynamicPartial.length === 0) status = 'missing';
    else status = 'partial';
    return { id, requirement, status, requiredFields, availableFields, missingFields, sourceTables, note, lastChecked };
  }

  return [
    req({
      id: 'student_program_linkage',
      requirement: 'Student-to-program linkage',
      requiredFields: ['student_id', 'program', 'credential', 'enrollment_date', 'scheduled_start_date', 'completion_date', 'academic_status', 'student name or documented lawful substitute'],
      dynamicallyPresent: [
        { field: 'Student ID', get: (r) => r.student_id },
        { field: 'Student name (stored first and last name)', get: (r) => r.firstName && r.lastName ? `${r.firstName} ${r.lastName}` : accountNameText(r) },
        { field: 'Program', get: (r) => r.program_slug },
        { field: 'Credential', get: (r) => r.credentialName || r.credential_name },
        { field: 'Enrollment date', get: (r) => r.enrollmentDate },
        { field: 'Scheduled start date', get: (r) => r.scheduledStartDate || r.scheduled_start_date },
        { field: 'Completion date', get: (r) => r.completionDate },
        { field: 'Academic status', get: (r) => r.status },
      ],
      staticallyMissing: [],
      sourceTables: ['students', 'enrollment_periods', 'program_versions', 'admin_student_progress (view)'],
      note: 'Credential, planned start date, and program-version data are now available from the academy\'s enrollment records. Student name is the first and last name an administrator entered on the account (account display names); it is not a verified identity record, and an account with no stored name is reported as missing the field.',
    }),
    req({
      id: 'clock_hours_attendance',
      requirement: 'Clock hours and attendance',
      requiredFields: ['required_program_hours', 'attempted_clock_hours', 'attended_instructional_hours', 'course_start_completion_dates', 'hour_reconciliation'],
      dynamicallyPresent: [
        { field: 'Credited technical minutes', get: (r) => (r.credited_technical_minutes !== null && r.credited_technical_minutes !== undefined) ? r.credited_technical_minutes : null },
        { field: 'Credited program minutes (technical + career-readiness)', get: (r) => (r.credited_program_minutes !== null && r.credited_program_minutes !== undefined) ? r.credited_program_minutes : null },
        { field: 'Course start/completion dates', get: (r) => r.completionDate || r.completion_date || r.scheduledStartDate || r.scheduled_start_date || null },
      ],
      staticallyMissing: ['Credited minutes are fixed per-module curriculum allocations recorded on module completion, not measured attendance, session time, or browser-open duration — no time-based attendance tracking exists or is planned', 'Career-readiness (M360) completion is not yet a durable award — see student_course_hour_awards migration note'],
      sourceTables: ['portal/data.js program.compliance', 'program_course_hours', 'student_course_hour_awards', 'student_hour_reconciliation', 'admin_student_progress (view)'],
      note: 'Required program hours are defined for each program, and completed modules now award durable, per-student fixed-credit minutes (student_course_hour_awards, live). This is a curriculum-credit model, not measured attendance — a student\'s last login or open-browser time is never counted as instructional time.',
    }),
    req({
      id: 'grades_assessments_progress',
      requirement: 'Grades, assessments, and progress',
      requiredFields: ['module_scores', 'capstone_score', 'grade_scale', 'pass_fail_per_module', 'assessment_attempt_history', 'rubric_scoring_engine_version', 'correction_override_trail'],
      dynamicallyPresent: [
        { field: 'Module progress percentage', get: (r) => (r.percent_complete !== null && r.percent_complete !== undefined) ? r.percent_complete : null },
        { field: 'Capstone score', get: (r) => r.capstone_overall_score },
      ],
      staticallyMissing: ['The scoring-engine version used for each attempt is not yet stamped and stored per record', 'A record of grade corrections or overrides is not yet tracked', 'The grading scale is defined in program documentation but is not yet stored as report-queryable data'],
      sourceTables: ['module_progress', 'lab_attempts', 'capstone_submissions', 'capstone_scorecard'],
      note: 'Each student\'s real scores are read live from their record. Cohort-level completion percentage and capstone score are present; per-attempt scoring-version history and a correction trail are not.',
    }),
    req({
      id: 'labs_competency_outcomes',
      requirement: 'Labs and competency outcomes',
      requiredFields: ['lab_completion_and_date', 'rubric_result', 'evidence_artifact', 'evaluator_reviewer', 'supervision_method'],
      dynamicallyPresent: [
        { field: 'Modules completed (used as a proxy for recorded lab/module activity)', get: (r) => (r.modules_complete || 0) > 0 ? true : null },
      ],
      staticallyMissing: ['Submitted evidence artifacts are captured for the capstone module only; other modules do not yet retain one', 'An evaluator/reviewer is recorded for capstone reviews only, not for every lab or module', 'A supervision method is recorded for capstone reviews only, not as a general module-lab field'],
      sourceTables: ['lab_attempts', 'portfolio_artifacts', 'capstone_reviews'],
      note: 'Completion, date, and rubric-category score are captured per attempt. Capstone artifact submission and optional faculty review are supported; evidence and evaluator/supervision coverage for other modules remain partial.',
    }),
    req({
      id: 'current_academic_transcript',
      requirement: 'Current academic transcript',
      requiredFields: ['human_readable_individual_transcript_pdf'],
      dynamicallyPresent: [],
      staticallyMissing: [],
      sourceTables: ['buildTranscriptData()', 'renderTranscriptPdf()', 'student detail Download Transcript (PDF) action'],
      note: 'A human-readable, per-student PDF transcript is available from the admin student detail panel and the student portal. It is separate from the cohort report and from secondary JSON exports.',
    }),
    (() => {
      const id = 'annual_reporting';
      const requirement = 'Annual reporting (Form 801-style counts)';
      const requiredFields = ['reporting_period_bounds', 'withdrawn_during_period', 'completions_credentials_during_period', 'continuing_enrollment_at_period_end', 'completion_within_150pct_time', 'florida_non_florida_counts'];
      const sourceTables = ['reporting_periods', 'enrollment_periods', 'credential_awards', 'student_geography_classifications', 'admin_enrollment_reporting (view)'];
      if (queryFailed) {
        return { id, requirement, status: 'unknown', requiredFields, availableFields: [], missingFields: requiredFields, sourceTables, note: `Cohort data query failed (${context.queryError}); compliance cannot be verified this run.`, lastChecked };
      }
      const annualCounts = context.annualCounts || null;
      // I2: this is now a real, live-calculated requirement (see
      // fetchAnnualReportingCounts()), not a permanent placeholder — status
      // reflects whether a period is set, the query succeeded, and whether
      // every counted student has a verified Florida/non-Florida geography.
      if (!annualCounts) {
        return {
          id, requirement, status: 'missing', requiredFields, availableFields: [],
          missingFields: ['No reporting period is selected above — choose a period start and end to calculate enrolled, withdrawn, completed, still-enrolled, and 150%-time counts for that window.'],
          sourceTables,
          note: 'The underlying enrollment-history data distinguishes enrollment epochs, credential awards, planned completion, and geography, and this report can calculate real period-bounded counts as soon as a reporting period is chosen above.',
          lastChecked,
        };
      }
      if (annualCounts.queryError) {
        return { id, requirement, status: 'unknown', requiredFields, availableFields: [], missingFields: requiredFields, sourceTables, note: `The reporting-period query failed (${annualCounts.queryError}); annual counts cannot be verified this run.`, lastChecked };
      }
      const totalEnrolledDuring = annualCounts.enrolledDuringPeriod || 0;
      if (totalEnrolledDuring === 0) {
        return {
          id, requirement, status: 'unknown', requiredFields, availableFields: [],
          missingFields: ['No enrollment episodes matched the selected reporting period and scope, so counts cannot be verified for this run.'],
          sourceTables,
          note: 'Enrolled, withdrawn, completed, still-enrolled, and 150%-time counts are calculated live from enrollment-episode history for the selected reporting period, but no episodes fell inside it for this scope.',
          lastChecked,
        };
      }
      const geo = annualCounts.byGeography || {};
      const knownGeo = (geo.florida || 0) + (geo.non_florida || 0);
      const geographyComplete = knownGeo === totalEnrolledDuring;
      const availableFields = ['withdrawn_during_period', 'completions_credentials_during_period', 'continuing_enrollment_at_period_end', 'completion_within_150pct_time'];
      const missingFields = geographyComplete ? [] : [`Florida/non-Florida classification is missing or unverified for ${totalEnrolledDuring - knownGeo} of ${totalEnrolledDuring} students enrolled during this period — record each student's reporting geography on the planning form above before this count can be certified.`];
      return {
        id, requirement, status: missingFields.length === 0 ? 'covered' : 'partial',
        requiredFields, availableFields, missingFields, sourceTables,
        note: geographyComplete
          ? 'Enrolled, withdrawn, completed, still-enrolled, and 150%-time counts are calculated live from enrollment-episode history for the selected reporting period. Florida/non-Florida geography is recorded for every student counted.'
          : 'Enrolled, withdrawn, completed, still-enrolled, and 150%-time counts are calculated live from enrollment-episode history for the selected reporting period. See the geography gap noted for this run.',
        lastChecked,
      };
    })(),
    req({
      id: 'inspection_availability',
      requirement: 'Records available for CIE inspection',
      requiredFields: ['durable_server_side_report_storage', 'report_generation_audit_trail', 'authorized_controlled_retrieval'],
      dynamicallyPresent: [],
      staticallyMissing: ['Generated report files are currently saved by whoever downloads them, not stored centrally — the system retains only the report\'s metadata and an integrity hash, not the file itself', 'A server-side audit trail of report generation is only available once that database feature has been deployed'],
      sourceTables: ['report_generation_audit', 'finalize_report_generation_audit()', 'localStorage (convenience-only recent history)'],
      note: 'On-screen admin drill-down works for captured data. Authorized report-run audit metadata and integrity hashes are now recorded, but downloaded PDFs still need an institutional retention/storage procedure.',
    }),
  ];
}

/* ------------------------------------------------------------------- I2 */
/* Real period-bounded Form 801 counts, queried live from the already-
 * deployed admin_enrollment_reporting view (one row per enrollment episode;
 * see 20260829125000_enrollment_reporting_history.sql). Returns null when
 * no reporting period is selected (nothing to compute — caller/compliance
 * table treats that as "missing", not zero), { queryError } if the query
 * fails (never silently treated as zero either), or the computed buckets.
 * Episodes are the counting unit, not distinct students — a re-enrollment
 * is a second episode, matching the migration's append-only episode model. */
async function fetchAnnualReportingCounts(periodStart, periodEnd, trackFilter) {
  if (!periodStart || !periodEnd) return null;
  let query = mntSupabase.from('admin_enrollment_reporting').select('*');
  if (trackFilter) query = query.eq('track_code', trackFilter);
  const { data, error } = await query;
  if (error) return { queryError: error.message };

  const rows = data || [];
  const startDate = new Date(`${periodStart}T00:00:00.000Z`);
  const endDate = new Date(`${periodEnd}T23:59:59.999Z`);
  const toDate = (v) => (v ? new Date(v) : null);

  const enrolledDuring = rows.filter((r) => {
    const enrolledAt = toDate(r.enrolled_at);
    const withdrawnAt = toDate(r.withdrawn_at);
    return enrolledAt && enrolledAt <= endDate && (!withdrawnAt || withdrawnAt >= startDate);
  });
  const withdrawnDuring = rows.filter((r) => {
    const withdrawnAt = toDate(r.withdrawn_at);
    return withdrawnAt && withdrawnAt >= startDate && withdrawnAt <= endDate;
  });
  const completedDuring = rows.filter((r) => {
    const completionAt = toDate(r.completion_date);
    return completionAt && completionAt >= startDate && completionAt <= endDate;
  });
  const stillEnrolledAtEnd = rows.filter((r) => {
    const enrolledAt = toDate(r.enrolled_at);
    const withdrawnAt = toDate(r.withdrawn_at);
    const completionAt = toDate(r.completion_date);
    return enrolledAt && enrolledAt <= endDate && (!withdrawnAt || withdrawnAt > endDate) && (!completionAt || completionAt > endDate);
  });
  const completedWithin150pct = completedDuring.filter((r) => {
    const completionAt = toDate(r.completion_date);
    const deadline = toDate(r.completion_150pct_deadline);
    return completionAt && deadline && completionAt <= deadline;
  });
  const byGeography = {};
  enrolledDuring.forEach((r) => {
    const key = r.geography_classification || 'not_recorded';
    byGeography[key] = (byGeography[key] || 0) + 1;
  });

  return {
    queryError: null,
    totalEpisodesInScope: rows.length,
    enrolledDuringPeriod: enrolledDuring.length,
    withdrawnDuringPeriod: withdrawnDuring.length,
    completedDuringPeriod: completedDuring.length,
    completedWithin150pct: completedWithin150pct.length,
    stillEnrolledAtPeriodEnd: stillEnrolledAtEnd.length,
    byGeography,
  };
}

/* --------------------------------------------------------------- G2/B1/D4 */
/* Pure data builder for the cohort/annual report — no PDF/DOM work here
 * (that stays in downloadAdminReport(), Agent 4's territory). Splits out of
 * the old buildAdminReport(), which mixed dashboard metrics, a hard-coded
 * compliance table, and a roster into one function with no scope awareness.
 *
 * D4 fix: previously the report always ran against the full, unfiltered
 * `dashboardRows` regardless of what the admin had selected in the Track
 * filter / Hide Not Started controls. This now takes those two values and
 * (a) actually filters the roster by them and (b) records the applied scope
 * on the returned object so the PDF can print what was actually included —
 * "generate report for current filters" is the option implemented; "for all
 * students" is available by passing no filters. */
function buildCohortReportData(rows, options) {
  rows = Array.isArray(rows) ? rows : [];
  options = options || {};
  const trackFilter = options.trackFilter || '';
  const hideNotStarted = !!options.hideNotStarted;
  const generatedAt = new Date().toISOString();

  const scopedRows = rows.filter((row) => {
    const trackMatch = !trackFilter || row.track_code === trackFilter;
    const started = (row.modules_complete || 0) > 0 || (row.modules_in_progress || 0) > 0;
    const startedMatch = !hideNotStarted || started;
    return trackMatch && startedMatch;
  });

  // D1 fix applied per row, then rolled up into cohort counts. Distinguishes
  // withdrawn from not-yet-started instead of the old two-bucket
  // enrolled/notEnrolled split that conflated "withdrawn" with "never
  // enrolled" (remediation plan §3, D1).
  const statuses = scopedRows.map((row) => deriveAcademicStatus(row));
  const summary = {
    totalAccounts: scopedRows.length,
    enrolled: scopedRows.filter((r) => r.enrolled !== false).length,
    completed: statuses.filter((s) => s === 'completed' || s === 'credential_awarded').length,
    credentialAwarded: statuses.filter((s) => s === 'credential_awarded').length,
    provisionalCompletion: statuses.filter((s) => s === 'provisional_completion').length,
    active: statuses.filter((s) => s === 'active').length,
    withdrawn: statuses.filter((s) => s === 'withdrawn').length,
    withdrawnOrNeverEnrolled: statuses.filter((s) => s === 'withdrawn_or_never_enrolled').length,
    notYetStarted: statuses.filter((s) => s === 'not_yet_started').length,
    avgComplete: scopedRows.length
      ? scopedRows.reduce((sum, r) => sum + (r.percent_complete || 0), 0) / scopedRows.length
      : 0,
  };

  const state = loadAdminDashboardState();
  const reportingRequirements = evaluateReportingCompliance(scopedRows, {
    generatedAt,
    queryError: options.sourceQueryError || null,
    annualCounts: options.annualCounts || null,
  });
  // An official record is allowed only when the source query succeeded and
  // every required field is verified for this scope. Current known gaps make
  // this report a draft today; the label changes only when data earns it.
  const recordStatus = !options.sourceQueryError && reportingRequirements.length > 0
    && reportingRequirements.every((requirement) => requirement.status === 'covered')
    ? 'official'
    : 'draft';

  return {
    reportType: 'cohort_annual_report',
    generatedAt,
    asOf: generatedAt,
    sourceDataCutoff: generatedAt,
    recordStatus,
    templateVersion: REPORT_TEMPLATE_VERSION,
    source: 'the academy\'s admin enrollment and progress records',
    excludedAccounts: ['ADMIN'],
    scope: {
      trackFilter: trackFilter || null,
      hideNotStarted,
      totalRowsBeforeFilter: rows.length,
      totalRowsAfterFilter: scopedRows.length,
      // Annual reporting requires a reporting-period start/end (remediation
      // plan B1, C5). No UI or schema for that exists yet — recorded as null
      // rather than silently omitted, so the PDF can print "no period set."
      reportingPeriodStart: options.reportingPeriodStart || null,
      reportingPeriodEnd: options.reportingPeriodEnd || null,
    },
    summary,
    reportingRequirements,
    students: scopedRows.map((row) => {
      const status = deriveAcademicStatus(row);
      return {
        studentId: row.student_id,
        firstName: (accountNameParts(row) || {}).first_name || null,
        lastName: (accountNameParts(row) || {}).last_name || null,
        track: row.track_code,
        program: row.program_slug || '—',
        enrolled: row.enrolled !== false,
        academicStatus: status,
        progressState: academicStatusLabel(status),
        modulesComplete: row.modules_complete,
        modulesTotal: row.modules_total,
        percentComplete: row.percent_complete,
        capstoneScore: row.capstone_overall_score,
        lastActive: row.last_active,
        enrollmentDate: row.enrollmentDate || row.enrollment_date || null,
        completionDate: row.completionDate || row.completion_date || null,
        scheduledStartDate: row.scheduledStartDate || row.scheduled_start_date || null,
        scheduledCompletionDate: row.scheduledCompletionDate || row.scheduled_completion_date || null,
        programVersionCode: row.programVersionCode || row.program_version_code || null,
        credential: row.credentialName || row.credential_name || null,
        geographyClassification: row.geographyClassification || row.geography_classification || null,
      };
    }),
    annualCounts: options.annualCounts || null,
    annualReportingGaps: 'This roster reflects each student\'s current enrollment state, not a reporting-period snapshot. Set a reporting period start and end in the admin dashboard before generating this report to calculate official Form 801 counts (enrolled, withdrawn, and completed within that period) — do not infer period-bounded counts from the totals in this report.',
    stateSnapshot: state,
  };
}

function storeAdminReportRun(report) {
  const state = loadAdminDashboardState();
  state.reportRuns = [
    {
      generatedAt: report.generatedAt,
      summary: report.summary,
    },
    ...(state.reportRuns || []),
  ].slice(0, 10);
  saveAdminDashboardState(state);
}

/* Fetches assets/logo.png once and caches it as a data URI so jsPDF's
 * addImage() (which wants a data URI or raw base64, not a URL) can embed it.
 * Cached at module scope — repeat "Generate Report" clicks in the same
 * session reuse it instead of re-fetching. */
let _adminReportLogoDataUri = null;
async function loadAdminReportLogoDataUri() {
  if (_adminReportLogoDataUri) return _adminReportLogoDataUri;
  try {
    const res = await fetch('assets/logo.png');
    if (!res.ok) throw new Error(`Logo request returned HTTP ${res.status}`);
    const blob = await res.blob();
    _adminReportLogoDataUri = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  } catch (err) {
    console.error('Could not load assets/logo.png for the PDF report header', err);
    _adminReportLogoDataUri = null;
  }
  return _adminReportLogoDataUri;
}

/* Fail before a report run is recorded if the locally vendored PDF runtime is
 * unavailable. This turns a vague TypeError into an actionable admin-facing
 * message and protects the "successful report" history from false entries. */
function assertPdfRuntime() {
  if (!window.jspdf || typeof window.jspdf.jsPDF !== 'function') {
    throw new Error('The local PDF generator did not load. Refresh the portal and try again.');
  }
  const probe = new window.jspdf.jsPDF({ unit: 'pt', format: 'letter' });
  if (typeof probe.autoTable !== 'function') {
    throw new Error('The local PDF table renderer did not load. Refresh the portal and try again.');
  }
}

/* ============================================================ Agent 4: PDF renderers
 * Workstream E (presentation quality) + the renderer half of G2 (separate
 * builders from renderers). Everything below takes a pure data object from
 * one of Agent 3's builders (buildCohortReportData / buildTranscriptData /
 * buildEvidencePacketData) and turns it into a jsPDF document. None of these
 * functions query Supabase or touch the DOM — that stays in the builders and
 * in the thin download*Pdf() wrappers at the end of this section. */

const PDF_NAVY = [30, 58, 95];
const PDF_ORANGE = [249, 115, 22];
const PDF_GREEN = [22, 163, 74], PDF_GREEN_BG = [220, 252, 231];
const PDF_AMBER = [180, 83, 9], PDF_AMBER_BG = [255, 247, 237];
const PDF_RED = [185, 28, 28], PDF_RED_BG = [254, 226, 226];
const PDF_SLATE = [71, 85, 105], PDF_SLATE_BG = [241, 245, 249];
const PDF_BLUE = [29, 78, 216], PDF_BLUE_BG = [219, 234, 254];
const PDF_GRAY = [107, 114, 128];

/* Version the rendered record independently of the portal bundle.  A future
 * layout or field change must advance this value so an audit row can be tied
 * to the exact record template that was downloaded. */
const REPORT_TEMPLATE_VERSION = 'reporting-pdf-v1.2';

/* Five-state compliance styling shared by the cohort report's requirements
 * table and its legend (G1: never collapse partial/missing/unknown into one
 * "not covered" bucket — a reader must be able to tell them apart). */
const PDF_COMPLIANCE_STYLE = {
  covered: { label: 'Covered', fg: PDF_GREEN, bg: PDF_GREEN_BG, def: 'All required fields verified present for every record in this report’s scope.' },
  partial: { label: 'Partial', fg: PDF_AMBER, bg: PDF_AMBER_BG, def: 'Some, but not all, required fields are available.' },
  missing: { label: 'Missing', fg: PDF_RED, bg: PDF_RED_BG, def: 'None of the required fields exist in the current system.' },
  not_applicable: { label: 'N/A', fg: PDF_SLATE, bg: PDF_SLATE_BG, def: 'This requirement does not apply to the current scope.' },
  unknown: { label: 'Unknown', fg: PDF_BLUE, bg: PDF_BLUE_BG, def: 'Could not be verified this run (query failure or empty scope) — not the same as "covered."' },
};

const REPORT_AUDIT_UNAVAILABLE = 'report_audit_unavailable';

/* Report IDs are generated client-side and persisted to the Supabase audit
 * table when the local report-generation audit migration is deployed.
 * Timestamp + random suffix keeps this unique enough to correlate a printed
 * PDF back to a specific generation event in local/draft runs. */
function newReportId(prefix) {
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace('T', '-').slice(0, 15);
  const rand = Math.random().toString(16).slice(2, 8).toUpperCase();
  return `${prefix}-${stamp}-${rand}`;
}

function reportClassificationLabel(report) {
  return report && report.recordStatus === 'official' ? 'OFFICIAL RECORD' : 'DRAFT / INTERNAL REVIEW';
}

function complianceGapOwner(requirementId) {
  const owners = {
    student_program_linkage: 'Registrar / LMS administrator',
    clock_hours_attendance: 'Compliance leadership / LMS administrator',
    grades_assessments_progress: 'Academic lead / assessment owner',
    labs_competency_outcomes: 'Faculty evaluator / portfolio owner',
    current_academic_transcript: 'Portal engineering',
    annual_reporting: 'Registrar / compliance reporting owner',
    inspection_availability: 'Operations / records custodian',
  };
  return owners[requirementId] || 'Compliance owner';
}

function complianceGapTarget(requirement) {
  if (!requirement || requirement.status === 'covered') return 'Validate each reporting period';
  if (requirement.status === 'unknown') return 'Resolve query/scope before relying on report';
  return 'Before external CIE reporting';
}

/* The database audit table is the institutional record.  Browser storage is
 * only a convenience history and is deliberately never used as evidence that
 * a report was generated.  Keep the payload to operational metadata: never
 * send roster rows, student artifacts, or the browser-local stateSnapshot. */
function reportAuditPayload(report, reportId) {
  return {
    report_id: reportId,
    report_type: report.reportType,
    scope_parameters: {
      trackFilter: report.scope && report.scope.trackFilter || null,
      hideNotStarted: !!(report.scope && report.scope.hideNotStarted),
      reportingPeriodStart: report.scope && report.scope.reportingPeriodStart || null,
      reportingPeriodEnd: report.scope && report.scope.reportingPeriodEnd || null,
      totalRowsBeforeFilter: report.scope && report.scope.totalRowsBeforeFilter || 0,
      totalRowsAfterFilter: report.scope && report.scope.totalRowsAfterFilter || 0,
    },
    source_data_cutoff: report.asOf,
    report_classification: report.recordStatus || 'draft',
    template_version: REPORT_TEMPLATE_VERSION,
  };
}

async function assertReportGenerationAuthorized() {
  const user = await currentUser();
  if (!user || !user.isAdmin) throw new Error('Only authorized administrators may generate student-record reports.');
  return user;
}

async function startReportGenerationAudit(report, reportId) {
  const { data, error } = await mntSupabase
    .from('report_generation_audit')
    .insert(reportAuditPayload(report, reportId))
    .select('id')
    .single();
  if (error || !data) {
    const auditError = new Error('The server-side report audit record is unavailable; the local report-generation audit migration may not be applied.');
    auditError.code = REPORT_AUDIT_UNAVAILABLE;
    auditError.originalError = error || null;
    throw auditError;
  }
  return data.id;
}

function safeReportFailureReason(error) {
  // Avoid preserving stack traces, query text, or student information in the
  // audit log. The detailed browser error is not exposed to the UI either.
  const text = error && error.message ? String(error.message) : 'PDF generation failed';
  return text.slice(0, 500);
}

async function finalizeReportGenerationAudit(auditId, outcome) {
  const { error } = await mntSupabase.rpc('finalize_report_generation_audit', {
    p_audit_id: auditId,
    p_generation_status: outcome.status,
    p_file_sha256: outcome.fileHash || null,
    p_storage_reference: outcome.storageReference || null,
    p_failure_reason: outcome.failureReason || null,
  });
  if (error) throw new Error('The server-side report audit record could not be finalized.');
}

function reportAuditUnavailable(error) {
  return !!(error && (error.code === REPORT_AUDIT_UNAVAILABLE
    || /report_generation_audit|finalize_report_generation_audit|audit migration/i.test(String(error.message || ''))));
}

async function sha256Hex(arrayBuffer) {
  if (!window.crypto || !window.crypto.subtle) throw new Error('This browser cannot calculate the report integrity hash.');
  const digest = await window.crypto.subtle.digest('SHA-256', arrayBuffer);
  return Array.from(new Uint8Array(digest)).map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

/* Date/time WITH the viewer's timezone name, per E2 ("generated timestamp
 * and timezone"). toLocaleString() alone omits the zone. */
function formatGeneratedTimestamp(iso) {
  const d = iso ? new Date(iso) : new Date();
  if (isNaN(d.getTime())) return '—';
  try {
    return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'long' }).format(d);
  } catch (err) {
    return d.toLocaleString();
  }
}

/* E4: meaningful PDF title/author/subject/keywords/creation-date metadata,
 * not just visible on-page text. */
function applyPdfMetadata(doc, { title, subject, reportId }) {
  doc.setProperties({
    title,
    subject,
    author: 'Mission Next Technical Academy',
    creator: 'Mission Next Technical Academy Portal',
    keywords: `Mission Next Technical Academy, ${reportId}, CIE reporting, student records`,
  });
}

function fmtVal(v, dash = '—') { return (v === null || v === undefined || v === '') ? dash : String(v); }
function fmtPct(v) { return (v === null || v === undefined) ? '—' : `${Math.round(Number(v))}%`; }
function fmtDate(v) { if (!v) return '—'; const d = new Date(v); return isNaN(d.getTime()) ? '—' : d.toLocaleDateString(); }
function fmtDateTime(v) { if (!v) return '—'; const d = new Date(v); return isNaN(d.getTime()) ? '—' : d.toLocaleString(); }
function fmtScore(v) { return (v === null || v === undefined) ? '—' : (typeof v === 'number' ? v.toFixed(1) : String(v)); }

/* Repeats on EVERY page of `doc`, recomputing page width/height per page
 * rather than assuming one fixed size — the cohort report switches from
 * portrait to landscape mid-document for the roster table (E1), so a footer
 * loop that captured pageWidth once at the top would mis-center on those
 * pages. Implements E2's "page X of Y", confidentiality classification, and
 * report ID; and (when supplied) the data-source/"as of" note. */
function stampPdfFooters(doc, { reportId, confidentiality, dataSourceNote }) {
  const pageCount = doc.internal.getNumberOfPages();
  // Stacked rows, not two texts sharing one y (the old dataSourceNote/
  // confidentiality pair both sat on h-22 and visually collided on every
  // page). Reserve an extra row when dataSourceNote is present instead of
  // overlaying it on top of the confidentiality line. Height (not just
  // width) differs per page here — the cohort report mixes portrait and
  // landscape pages — so it's computed fresh inside the loop, never hoisted.
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    const w = doc.internal.pageSize.getWidth();
    const h = doc.internal.pageSize.getHeight();
    const sep = dataSourceNote ? h - 46 : h - 34;
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.5);
    doc.line(40, sep, w - 40, sep);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(...PDF_GRAY);
    let rowY = sep;
    if (dataSourceNote) {
      rowY += 12;
      doc.text(dataSourceNote, w / 2, rowY, { align: 'center', maxWidth: w - 80 });
    }
    rowY += 12;
    doc.text(confidentiality || 'CONFIDENTIAL — Student education record. Not for public distribution.', 40, rowY);
    doc.text(`Page ${i} of ${pageCount}`, w - 40, rowY, { align: 'right' });
    rowY += 10;
    doc.text(`Report ID: ${reportId}`, 40, rowY);
  }
}

/* Common header block: logo (left) + institution name/title/report-type
 * lines (right), used at the top of the first page of every report type.
 * Returns the Y position immediately below the header rule so callers can
 * keep laying out from there. Institution name is printed as real text (not
 * only baked into the logo image) per E2, so it still appears even when the
 * logo asset fails to load (A3: "generate without the logo, show a
 * warning" — the warning itself is surfaced by the caller via admin-report-status). */
async function drawPdfHeader(doc, { title, reportTypeLabel, metaLines }) {
  const marginX = 40;
  const pageWidth = doc.internal.pageSize.getWidth();
  let cursorY = 40;
  const logoDataUri = await loadAdminReportLogoDataUri();
  if (logoDataUri) {
    const logoW = 130;
    const logoH = logoW * (174 / 1024); // source asset is 1024x174
    try {
      doc.addImage(logoDataUri, 'PNG', marginX, cursorY, logoW, logoH);
    } catch (err) {
      console.error('Could not embed logo in PDF report', err);
    }
  }
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...PDF_NAVY);
  doc.text('Mission Next Technical Academy', marginX, cursorY + 46);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(17);
  doc.setTextColor(...PDF_NAVY);
  doc.text(title, pageWidth - marginX, 50, { align: 'right' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(...PDF_ORANGE);
  doc.text(reportTypeLabel, pageWidth - marginX, 64, { align: 'right' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...PDF_GRAY);
  let metaY = 78;
  metaLines.forEach((line) => {
    doc.text(line, pageWidth - marginX, metaY, { align: 'right' });
    metaY += 12;
  });

  cursorY = Math.max(cursorY + 60, metaY + 6);
  doc.setDrawColor(...PDF_ORANGE);
  doc.setLineWidth(2);
  doc.line(marginX, cursorY, pageWidth - marginX, cursorY);
  return cursorY + 22;
}

function ensureSpace(doc, cursorY, needed) {
  if (cursorY + needed > doc.internal.pageSize.getHeight() - 60) {
    doc.addPage();
    return 40;
  }
  return cursorY;
}

/* --------------------------------------------------------------- E: cohort */
/* renderCohortPdf(): pure renderer for buildCohortReportData()'s output.
 * Portrait for the cover/summary/compliance pages (E1), then switches to
 * landscape for the roster so a realistic student count never has to be
 * crushed into nine columns on a portrait page. autoTable repeats its head
 * row on every page it spans by default, satisfying "repeat table headers on
 * every page" without extra work. Returns the jsPDF `doc` — does not save
 * it; see downloadAdminReport() below for the save step. */
async function renderCohortPdf(cohortData, reportId) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ unit: 'pt', format: 'letter', orientation: 'portrait' });
  const marginX = 40;

  applyPdfMetadata(doc, {
    title: 'Mission Next Technical Academy — Cohort / Annual Progress Report',
    subject: `Cohort/annual progress report covering ${cohortData.students.length} student account(s) in scope`,
    reportId,
  });

  const scope = cohortData.scope || {};
  const periodLine = (scope.reportingPeriodStart || scope.reportingPeriodEnd)
    ? `Reporting period: ${fmtDate(scope.reportingPeriodStart)} – ${fmtDate(scope.reportingPeriodEnd)}`
    : 'Reporting period: not set (no reporting-period control exists yet — see Annual Reporting gap below)';
  const scopeLine = `Program/cohort scope: ${scope.trackFilter ? `Track ${scope.trackFilter}` : 'All tracks'}` +
    `${scope.hideNotStarted ? ', Not Started hidden' : ''} — ${scope.totalRowsAfterFilter} of ${scope.totalRowsBeforeFilter} accounts included`;

  let cursorY = await drawPdfHeader(doc, {
    title: 'Cohort / Annual Progress Report',
    reportTypeLabel: 'REPORT TYPE: COHORT / ANNUAL REPORTING SUMMARY',
    metaLines: [
      `Report ID: ${reportId}`,
      `Record status: ${reportClassificationLabel(cohortData)}`,
      `Template: ${cohortData.templateVersion || REPORT_TEMPLATE_VERSION}`,
      `Generated: ${formatGeneratedTimestamp(cohortData.generatedAt)}`,
      `As of: ${formatGeneratedTimestamp(cohortData.asOf)}`,
      periodLine,
    ],
  });

  // ---- Scope/filters box (D4/E2: the report must visibly print what it was
  // actually run against, not just imply "all students"). ---------------------
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(marginX, cursorY, doc.internal.pageSize.getWidth() - marginX * 2, 34, 4, 4, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...PDF_NAVY);
  doc.text(scopeLine, marginX + 10, cursorY + 14, { maxWidth: doc.internal.pageSize.getWidth() - marginX * 2 - 20 });
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...PDF_GRAY);
  doc.text(`Source: ${cohortData.source}.`, marginX + 10, cursorY + 27, { maxWidth: doc.internal.pageSize.getWidth() - marginX * 2 - 20 });
  cursorY += 46;

  // ---- Cohort Summary stat grid ------------------------------------------
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(...PDF_NAVY);
  doc.text('Cohort Summary', marginX, cursorY);
  cursorY += 14;
  const pageWidth1 = doc.internal.pageSize.getWidth();

  if (cohortData.recordStatus !== 'official') {
    // Box height follows the actual wrapped line count instead of a fixed
    // guess — a hardcoded 23pt fit one line, but this sentence wraps to two
    // at report-page width, so the box border used to cut through the text.
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    const draftLines = doc.splitTextToSize(
      'DRAFT / INTERNAL REVIEW — required source-data checks are not fully verified. This is not an official academic or annual-reporting record.',
      pageWidth1 - marginX * 2 - 18,
    );
    const draftBoxH = draftLines.length * 10 + 8;
    doc.setFillColor(...PDF_AMBER_BG);
    doc.setDrawColor(...PDF_AMBER);
    doc.roundedRect(marginX, cursorY, pageWidth1 - marginX * 2, draftBoxH, 4, 4, 'FD');
    doc.setTextColor(...PDF_AMBER);
    doc.text(draftLines, marginX + 9, cursorY + 12);
    cursorY += draftBoxH + 9;
  }

  const s = cohortData.summary;
  const stats = [
    ['Total Accounts', s.totalAccounts],
    ['Enrolled', s.enrolled],
    ['Not Yet Started', s.notYetStarted],
    ['Active', s.active],
    ['Completed', s.completed],
    ['Withdrawn', s.withdrawn + (s.withdrawnOrNeverEnrolled || 0)],
    ['Avg % Complete', `${s.avgComplete.toFixed(0)}%`],
  ];
  const statBoxW = (pageWidth1 - marginX * 2 - 6 * 8) / 7;
  const statBoxH = 48;
  stats.forEach((stat, i) => {
    const x = marginX + i * (statBoxW + 8);
    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(226, 232, 240);
    doc.roundedRect(x, cursorY, statBoxW, statBoxH, 4, 4, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.setTextColor(...PDF_NAVY);
    doc.text(String(stat[1]), x + statBoxW / 2, cursorY + 22, { align: 'center' });
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.3);
    doc.setTextColor(...PDF_GRAY);
    doc.text(String(stat[0]).toUpperCase(), x + statBoxW / 2, cursorY + 36, { align: 'center', maxWidth: statBoxW - 4 });
  });
  cursorY += statBoxH + 18;

  // ---- Annual reporting: real period-bounded counts (I2) when a period was
  // selected and the query succeeded; otherwise the plain-language gap
  // disclaimer, never silently omitted either way. ------------------------
  const annualCounts = cohortData.annualCounts;
  if (annualCounts && !annualCounts.queryError) {
    cursorY = ensureSpace(doc, cursorY, 92);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(...PDF_NAVY);
    doc.text('Annual Reporting — Period-Bounded Counts', marginX, cursorY);
    cursorY += 12;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...PDF_GRAY);
    doc.text(`For ${fmtDate(scope.reportingPeriodStart)} – ${fmtDate(scope.reportingPeriodEnd)}. Counts are by enrollment episode, so a student who re-enrolled during this window is counted once per episode.`, marginX, cursorY, { maxWidth: pageWidth1 - marginX * 2 });
    cursorY += 14;

    const annualStats = [
      ['Enrolled During Period', annualCounts.enrolledDuringPeriod],
      ['Withdrawn During Period', annualCounts.withdrawnDuringPeriod],
      ['Completed During Period', annualCounts.completedDuringPeriod],
      ['Completed Within 150% Time', annualCounts.completedWithin150pct],
      ['Still Enrolled At Period End', annualCounts.stillEnrolledAtPeriodEnd],
    ];
    const annualBoxW = (pageWidth1 - marginX * 2 - 4 * 8) / 5;
    const annualBoxH = 48;
    annualStats.forEach((stat, i) => {
      const x = marginX + i * (annualBoxW + 8);
      doc.setFillColor(248, 250, 252);
      doc.setDrawColor(226, 232, 240);
      doc.roundedRect(x, cursorY, annualBoxW, annualBoxH, 4, 4, 'FD');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(14);
      doc.setTextColor(...PDF_NAVY);
      doc.text(String(stat[1]), x + annualBoxW / 2, cursorY + 22, { align: 'center' });
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6.1);
      doc.setTextColor(...PDF_GRAY);
      doc.text(String(stat[0]).toUpperCase(), x + annualBoxW / 2, cursorY + 36, { align: 'center', maxWidth: annualBoxW - 4 });
    });
    cursorY += annualBoxH + 12;

    const geo = annualCounts.byGeography || {};
    const unknownGeo = (geo.not_recorded || 0) + (geo.unknown || 0);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...PDF_GRAY);
    doc.text(`Florida/non-Florida, of ${annualCounts.enrolledDuringPeriod} enrolled during period: Florida ${geo.florida || 0}, Non-Florida ${geo.non_florida || 0}, Not yet recorded ${unknownGeo}.`, marginX, cursorY, { maxWidth: pageWidth1 - marginX * 2 });
    cursorY += 18;
  } else if (cohortData.annualReportingGaps) {
    cursorY = ensureSpace(doc, cursorY, 40);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    const noteBodyLines = doc.splitTextToSize(
      annualCounts && annualCounts.queryError
        ? `Could not calculate period-bounded counts this run: ${annualCounts.queryError}. Do not infer annual counts from the totals above.`
        : cohortData.annualReportingGaps,
      pageWidth1 - marginX * 2 - 20,
    );
    // Same dynamic-height fix as the DRAFT banner above: a fixed 34pt fit
    // this note's old two-line wording, but not the three lines it wraps to
    // now, so the border used to slice through the last line.
    const noteBoxH = 16 + noteBodyLines.length * 10 + 6;
    doc.setFillColor(...PDF_AMBER_BG);
    doc.setDrawColor(...PDF_AMBER);
    doc.roundedRect(marginX, cursorY, pageWidth1 - marginX * 2, noteBoxH, 4, 4, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...PDF_AMBER);
    doc.text('Annual reporting note:', marginX + 10, cursorY + 13);
    doc.setFont('helvetica', 'normal');
    doc.text(noteBodyLines, marginX + 10, cursorY + 24);
    cursorY += noteBoxH + 12;
  }

  // ---- CIE reporting-requirements compliance table + legend --------------
  doc.addPage('letter', 'portrait');
  cursorY = 40;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(...PDF_NAVY);
  doc.text('CIE LMS Reporting Requirements — Compliance', marginX, cursorY);
  cursorY += 12;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.8);
  doc.setTextColor(...PDF_GRAY);
  doc.text('Evaluated against the academy\'s CIE Minimum LMS Reporting & Recordkeeping Requirements (Rules 6E-1.003, 6E-2.004, 6E-2.0041; CIE Form 801).', marginX, cursorY);
  cursorY += 14;

  // Legend: never let a reader mistake "unknown"/"missing" for "covered" —
  // the plan explicitly forbids unsupported green "Covered" badges (G1/§3).
  doc.setFontSize(7.3);
  const legendEntries = Object.entries(PDF_COMPLIANCE_STYLE);
  let legendX = marginX;
  legendEntries.forEach(([, style]) => {
    doc.setFillColor(...style.bg);
    doc.setDrawColor(...style.fg);
    doc.roundedRect(legendX, cursorY, 68, 14, 3, 3, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...style.fg);
    doc.text(style.label, legendX + 34, cursorY + 9.5, { align: 'center' });
    legendX += 74;
  });
  cursorY += 22;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.6);
  doc.setTextColor(...PDF_GRAY);
  legendEntries.forEach(([key, style]) => {
    doc.text(`${style.label}: ${style.def}`, marginX, cursorY);
    cursorY += 9;
  });
  cursorY += 8;

  doc.autoTable({
    startY: cursorY,
    margin: { left: marginX, right: marginX, bottom: 60 },
    head: [['Requirement', 'Status', 'Missing / Gap Fields', 'Note']],
    body: cohortData.reportingRequirements.map((r) => [
      r.requirement,
      r.status,
      (r.missingFields || []).length ? r.missingFields.join('; ') : '—',
      r.note || '',
    ]),
    theme: 'grid',
    styles: { font: 'helvetica', fontSize: 7.5, cellPadding: 5, valign: 'top', lineColor: [226, 232, 240], lineWidth: 0.5, overflow: 'linebreak' },
    headStyles: { fillColor: PDF_NAVY, textColor: [255, 255, 255], fontStyle: 'bold', fontSize: 8 },
    columnStyles: {
      0: { cellWidth: 105 },
      1: { cellWidth: 46, halign: 'center' },
      2: { cellWidth: 175 },
      3: { cellWidth: 'auto' },
    },
    didParseCell: (data) => {
      if (data.section === 'body' && data.column.index === 1) {
        const raw = data.cell.raw;
        const style = PDF_COMPLIANCE_STYLE[raw] || PDF_COMPLIANCE_STYLE.unknown;
        data.cell.styles.fillColor = style.bg;
        data.cell.styles.textColor = style.fg;
        data.cell.styles.fontStyle = 'bold';
        data.cell.text = [style.label];
      }
    },
  });

  // ---- Student roster: landscape, wide table, empty-cohort handling ------
  doc.addPage('letter', 'landscape');
  cursorY = 40;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(...PDF_NAVY);
  doc.text(`Student Roster (${cohortData.students.length} in scope)`, marginX, cursorY);
  cursorY += 8;

  if (cohortData.students.length === 0) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(...PDF_GRAY);
    doc.text('No student accounts matched the selected scope/filters for this report run.', marginX, cursorY + 20);
  } else {
    doc.autoTable({
      startY: cursorY + 6,
      margin: { left: marginX, right: marginX, bottom: 60 },
      head: [['Student ID', 'Name', 'Track', 'Program', 'Academic Status', 'Enrolled', 'Modules', '% Complete', 'Capstone Score', 'Last Active']],
      body: cohortData.students.map((st) => [
        st.studentId,
        st.firstName && st.lastName ? `${st.firstName} ${st.lastName}` : '—',
        st.track || '—',
        st.program,
        st.progressState,
        // Not "Not enrolled" — Academic Status already distinguishes
        // withdrawn from never-started (see deriveAcademicStatus's own
        // comment on this exact collapsing risk); repeating a blunt
        // enrolled/not-enrolled flag here just restates or contradicts it.
        st.enrolled ? 'Enrolled' : '—',
        `${fmtVal(st.modulesComplete)}/${fmtVal(st.modulesTotal)}`,
        fmtPct(st.percentComplete),
        st.capstoneScore === null || st.capstoneScore === undefined ? '—' : fmtScore(st.capstoneScore),
        st.lastActive ? new Date(st.lastActive).toLocaleDateString() : '—',
      ]),
      theme: 'striped',
      styles: { font: 'helvetica', fontSize: 8, cellPadding: 5, lineColor: [226, 232, 240], lineWidth: 0.3 },
      headStyles: { fillColor: PDF_NAVY, textColor: [255, 255, 255], fontStyle: 'bold', fontSize: 8 },
      alternateRowStyles: { fillColor: [248, 250, 252] },
      showHead: 'everyPage',
      didParseCell: (data) => {
        if (data.section === 'body' && data.column.index === 4) {
          data.cell.styles.textColor = data.cell.raw === 'Enrolled' ? PDF_GREEN : PDF_GRAY;
        }
      },
    });

    // ---- Student-to-program linkage detail: a second, compact table so the
    // "Student-to-program linkage" compliance verdict above has visible
    // backing evidence in the document itself, not just an unverifiable
    // covered/partial badge (audit finding, docs/handoffs/NEXT_SESSION.md 2026-08-31). ----
    cursorY = (doc.lastAutoTable ? doc.lastAutoTable.finalY : cursorY) + 20;
    cursorY = ensureSpace(doc, cursorY, 60);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(...PDF_NAVY);
    doc.text('Student-to-Program Linkage Detail', marginX, cursorY);
    cursorY += 6;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.8);
    doc.setTextColor(...PDF_GRAY);
    doc.text('Backing evidence for the "Student-to-program linkage" compliance requirement above — credential, enrollment date, scheduled start, and completion date, per student in scope.', marginX, cursorY + 8, { maxWidth: doc.internal.pageSize.getWidth() - marginX * 2 });
    cursorY += 16;

    doc.autoTable({
      startY: cursorY,
      margin: { left: marginX, right: marginX, bottom: 60 },
      head: [['Student ID', 'First Name', 'Last Name', 'Credential', 'Enrollment Date', 'Scheduled Start Date', 'Completion Date']],
      body: cohortData.students.map((st) => [
        st.studentId,
        st.firstName || '—',
        st.lastName || '—',
        st.credential || '—',
        st.enrollmentDate ? new Date(st.enrollmentDate).toLocaleDateString() : '—',
        st.scheduledStartDate ? new Date(st.scheduledStartDate).toLocaleDateString() : '—',
        st.completionDate ? new Date(st.completionDate).toLocaleDateString() : '—',
      ]),
      theme: 'striped',
      styles: { font: 'helvetica', fontSize: 8, cellPadding: 5, lineColor: [226, 232, 240], lineWidth: 0.3 },
      headStyles: { fillColor: PDF_NAVY, textColor: [255, 255, 255], fontStyle: 'bold', fontSize: 8 },
      alternateRowStyles: { fillColor: [248, 250, 252] },
      showHead: 'everyPage',
    });
  }

  stampPdfFooters(doc, {
    reportId,
    confidentiality: 'CONFIDENTIAL — Student education records. Distribute only to authorized personnel.',
    dataSourceNote: `Source: ${cohortData.source} — as of ${formatGeneratedTimestamp(cohortData.asOf)}`,
  });

  return doc;
}

/* --------------------------------------------------------- I: progress snapshot PDF */
/* renderProgressSnapshotPdf(): human-readable companion to the JSON recovery
 * file the bulk "Save Progress File (All Students)" button downloads. The
 * JSON stays the restore-workflow artifact (docs/ADMIN_RESET_FLOW.md); this is a
 * plain roster table for a human to skim, styled after the cohort report's
 * header/footer/roster conventions but deliberately lighter — no compliance
 * table, no audit trail (see downloadProgressSnapshotPdf() below): it's a
 * working reference snapshot, not a durable institutional record. */
async function renderProgressSnapshotPdf(scopedRows, options, reportId) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ unit: 'pt', format: 'letter', orientation: 'landscape' });
  const marginX = 40;

  applyPdfMetadata(doc, {
    title: 'Mission Next Technical Academy — Student Progress Snapshot',
    subject: `Student progress snapshot covering ${scopedRows.length} student account(s) in scope`,
    reportId,
  });

  const scopeLine = `Scope: ${options.trackFilter ? `Track ${options.trackFilter}` : 'All tracks'}` +
    `${options.hideNotStarted ? ', Not Started hidden' : ''}, enrolled students only — ${scopedRows.length} account(s) included`;

  let cursorY = await drawPdfHeader(doc, {
    title: 'Student Progress Snapshot',
    reportTypeLabel: 'REPORT TYPE: PROGRESS SNAPSHOT (WORKING REFERENCE)',
    metaLines: [
      `Report ID: ${reportId}`,
      `Generated: ${formatGeneratedTimestamp(options.capturedAt)}`,
    ],
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  doc.setFillColor(...PDF_AMBER_BG);
  doc.setDrawColor(...PDF_AMBER);
  doc.roundedRect(marginX, cursorY, pageWidth - marginX * 2, 24, 4, 4, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...PDF_AMBER);
  doc.text('Working reference snapshot — not an official record and not a substitute for the Cohort / Annual Progress Report.', marginX + 9, cursorY + 15, { maxWidth: pageWidth - marginX * 2 - 18 });
  cursorY += 32;

  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(marginX, cursorY, pageWidth - marginX * 2, 20, 4, 4, 'FD');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...PDF_NAVY);
  doc.text(scopeLine, marginX + 10, cursorY + 13, { maxWidth: pageWidth - marginX * 2 - 20 });
  cursorY += 32;

  cursorY = ensureSpace(doc, cursorY, 20);

  if (scopedRows.length === 0) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(...PDF_GRAY);
    doc.text('No enrolled student accounts matched the selected scope for this snapshot.', marginX, cursorY + 14);
  } else {
    doc.autoTable({
      startY: cursorY,
      margin: { left: marginX, right: marginX, bottom: 60 },
      head: [['Student ID', 'First Name', 'Last Name', 'Track', 'Program', 'Enrollment', '% Complete', 'Modules', 'Capstone Score', 'Last Active']],
      body: scopedRows.map((row) => [
        row.student_id,
        (accountNameParts(row) || {}).first_name || '—',
        (accountNameParts(row) || {}).last_name || '—',
        row.track_code || '—',
        row.program_slug || '—',
        row.adminStateLabel || (row.enrolled !== false ? 'Enrolled' : 'Disenrolled'),
        fmtPct(row.percent_complete),
        `${fmtVal(row.modules_complete)}/${fmtVal(row.modules_total)}`,
        (row.capstone_overall_score === null || row.capstone_overall_score === undefined) ? '—' : fmtScore(row.capstone_overall_score),
        row.last_active ? new Date(row.last_active).toLocaleDateString() : '—',
      ]),
      theme: 'striped',
      styles: { font: 'helvetica', fontSize: 8, cellPadding: 5, lineColor: [226, 232, 240], lineWidth: 0.3 },
      headStyles: { fillColor: PDF_NAVY, textColor: [255, 255, 255], fontStyle: 'bold', fontSize: 8 },
      alternateRowStyles: { fillColor: [248, 250, 252] },
      showHead: 'everyPage',
    });
  }

  stampPdfFooters(doc, {
    reportId,
    confidentiality: 'CONFIDENTIAL — Student education records. Distribute only to authorized personnel.',
    dataSourceNote: `Source: admin dashboard current-state roster — as of ${formatGeneratedTimestamp(options.capturedAt)}`,
  });

  return doc;
}

async function downloadProgressSnapshotPdf(scopedRows, options) {
  assertPdfRuntime();
  const reportId = newReportId('PS');
  const doc = await renderProgressSnapshotPdf(scopedRows, options, reportId);
  const dateStamp = new Date(options.capturedAt).toISOString().slice(0, 10);
  await doc.save(`student-progress-snapshots-${dateStamp}.pdf`, { returnPromise: true });
  return reportId;
}

async function renderComplianceGapPdf(report, reportId) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ unit: 'pt', format: 'letter', orientation: 'landscape' });
  applyPdfMetadata(doc, {
    title: 'Mission Next Technical Academy — Internal Compliance Gap Report',
    subject: `Internal compliance-gap report for ${report.scope.totalRowsAfterFilter} student account(s) in scope`,
    reportId,
  });

  let cursorY = await drawPdfHeader(doc, {
    title: 'Internal Compliance Gap Report',
    reportTypeLabel: 'REPORT TYPE: INTERNAL COMPLIANCE GAP REPORT',
    metaLines: [
      `Report ID: ${reportId}`,
      `Generated: ${formatGeneratedTimestamp(report.generatedAt)}`,
      `Scope: ${report.scope.trackFilter || 'All tracks'}; ${report.scope.totalRowsAfterFilter} of ${report.scope.totalRowsBeforeFilter} account(s)`,
      `Period: ${report.scope.reportingPeriodStart || 'Not set'} to ${report.scope.reportingPeriodEnd || 'Not set'}`,
    ],
  });

  const marginX = 36;
  const pageWidth = doc.internal.pageSize.getWidth();
  doc.setFillColor(...PDF_AMBER_BG);
  doc.setDrawColor(...PDF_AMBER);
  doc.roundedRect(marginX, cursorY, pageWidth - marginX * 2, 40, 4, 4, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...PDF_AMBER);
  doc.text('Internal use only. This report identifies gaps; it must not be sent as proof that a requirement is covered unless the Status column says Covered and the evidence/source columns support that status.', marginX + 10, cursorY + 17, { maxWidth: pageWidth - marginX * 2 - 20 });
  cursorY += 56;

  doc.autoTable({
    startY: cursorY,
    margin: { left: marginX, right: marginX, bottom: 60 },
    head: [['Requirement', 'Status', 'Data source', 'Evidence included', 'Missing fields', 'Owner', 'Remediation target', 'Last validation']],
    body: report.reportingRequirements.map((r) => {
      const style = PDF_COMPLIANCE_STYLE[r.status] || PDF_COMPLIANCE_STYLE.unknown;
      return [
        r.requirement,
        style.label,
        (r.sourceTables || []).join('; ') || 'Not recorded',
        (r.availableFields || []).join('; ') || 'None verified',
        (r.missingFields || []).join('; ') || 'None',
        complianceGapOwner(r.id),
        complianceGapTarget(r),
        fmtDateTime(r.lastChecked),
      ];
    }),
    theme: 'grid',
    styles: { font: 'helvetica', fontSize: 7, cellPadding: 4, lineColor: [226, 232, 240], lineWidth: 0.35, overflow: 'linebreak', valign: 'top' },
    headStyles: { fillColor: PDF_NAVY, textColor: [255, 255, 255], fontStyle: 'bold', fontSize: 7 },
    columnStyles: {
      0: { cellWidth: 92 },
      1: { cellWidth: 50, fontStyle: 'bold' },
      2: { cellWidth: 118 },
      3: { cellWidth: 112 },
      4: { cellWidth: 156 },
      5: { cellWidth: 82 },
      6: { cellWidth: 82 },
      7: { cellWidth: 70 },
    },
    didParseCell: (data) => {
      if (data.section === 'body' && data.column.index === 1) {
        const raw = String(data.cell.raw || '').toLowerCase();
        const statusKey = Object.keys(PDF_COMPLIANCE_STYLE).find((k) => PDF_COMPLIANCE_STYLE[k].label.toLowerCase() === raw) || 'unknown';
        data.cell.styles.textColor = PDF_COMPLIANCE_STYLE[statusKey].fg;
      }
    },
  });

  stampPdfFooters(doc, {
    reportId,
    confidentiality: 'INTERNAL — Compliance remediation planning. Do not use as an external attestation.',
    dataSourceNote: `Source: ${report.source} — as of ${formatGeneratedTimestamp(report.asOf)}`,
  });
  return doc;
}

async function downloadComplianceGapReport(report) {
  assertPdfRuntime();
  await assertReportGenerationAuthorized();
  const reportId = newReportId('CG');
  const doc = await renderComplianceGapPdf(report, reportId);
  const dateStamp = new Date().toISOString().slice(0, 10);
  await doc.save(`internal-compliance-gap-report-${dateStamp}-${reportId}.pdf`, { returnPromise: true });
  return reportId;
}

/* Thin wrapper: build reportId + filename, render, save. Keeps the actual
 * generation logic (renderCohortPdf) independently callable/testable per
 * G2. */
async function downloadAdminReport(report) {
  assertPdfRuntime();
  await assertReportGenerationAuthorized();
  const reportId = newReportId('CR');
  let auditId = null;
  let auditWarning = null;
  try {
    auditId = await startReportGenerationAudit(report, reportId);
  } catch (error) {
    if (!reportAuditUnavailable(error)) throw error;
    auditWarning = 'Server-side audit migration unavailable; downloaded PDF is draft-only and must not be treated as a durable institutional record.';
  }
  try {
    const doc = await renderCohortPdf(report, reportId);
    if (auditWarning) {
      doc.setPage(1);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(...PDF_AMBER);
      doc.text(auditWarning, 40, doc.internal.pageSize.getHeight() - 46, {
        maxWidth: doc.internal.pageSize.getWidth() - 80,
      });
    }
    const pdfBytes = doc.output('arraybuffer');
    const fileHash = await sha256Hex(pdfBytes);
    const dateStamp = new Date().toISOString().slice(0, 10);
    const filename = `cohort-annual-report-${dateStamp}-${reportId}.pdf`;
    // jsPDF's promise resolves after it has handed the browser the download.
    await doc.save(filename, { returnPromise: true });
    if (auditId) {
      await finalizeReportGenerationAudit(auditId, {
        status: 'succeeded',
        fileHash,
        storageReference: `browser-download:${filename}`,
      });
    }
    return { reportId, fileHash, recordStatus: report.recordStatus || 'draft', auditWarning };
  } catch (error) {
    if (auditId) {
      try {
        await finalizeReportGenerationAudit(auditId, {
          status: 'failed',
          failureReason: safeReportFailureReason(error),
        });
      } catch (_) {
        // The user sees a generic failure below. Do not leak implementation
        // details or student data through the console/status area.
      }
    }
    throw error;
  }
}

/* ----------------------------------------------------------- B2: transcript */
/* renderTranscriptPdf(): pure renderer for buildTranscriptData()'s output.
 * Portrait letter throughout (E1). Every field in plan §5 Workstream B2 is
 * either printed from real data or explicitly labeled as missing/not
 * recorded — nothing here is fabricated. Fields B2 requires that
 * buildTranscriptData() cannot currently supply (a verified legal student
 * name, attempted/attended clock hours) are called out by name so a later
 * agent knows exactly what's still missing; see the final report-back for
 * the pointer to Agent 5/6. */
async function renderTranscriptPdf(transcriptData, reportId) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ unit: 'pt', format: 'letter', orientation: 'portrait' });
  const marginX = 40;

  const programTitle = transcriptData.program ? transcriptData.program.title : 'No program on file';
  applyPdfMetadata(doc, {
    title: `Mission Next Technical Academy — Academic Transcript — ${transcriptData.studentId}${transcriptData.firstName && transcriptData.lastName ? ` (${transcriptData.firstName} ${transcriptData.lastName})` : ''}`,
    subject: `Individual academic transcript for student ${transcriptData.studentId}${transcriptData.firstName && transcriptData.lastName ? ` ${transcriptData.firstName} ${transcriptData.lastName}` : ''} (${programTitle})`,
    reportId,
  });

  let cursorY = await drawPdfHeader(doc, {
    title: 'Academic Transcript',
    reportTypeLabel: 'REPORT TYPE: INDIVIDUAL ACADEMIC TRANSCRIPT',
    metaLines: [
      `Transcript ID: ${reportId}`,
      `Generated: ${formatGeneratedTimestamp(transcriptData.generatedAt)}`,
      `As of: ${formatGeneratedTimestamp(transcriptData.asOf)}`,
    ],
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const colGap = 16;
  const colW = (pageWidth - marginX * 2 - colGap) / 2;

  function kvBlock(x, y, w, pairs) {
    let yy = y;
    pairs.forEach(([label, value]) => {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7);
      doc.setTextColor(...PDF_GRAY);
      doc.text(label.toUpperCase(), x, yy);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);
      doc.setTextColor(...PDF_NAVY);
      const lines = doc.splitTextToSize(String(value), w);
      doc.text(lines, x, yy + 11);
      const valueHeight = lines.length * (9.5 * 1.15);
      yy += Math.max(28, 11 + valueHeight + 6);
    });
    return yy;
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...PDF_NAVY);
  doc.text('Student & Program Identification', marginX, cursorY);
  cursorY += 12;

  const leftPairs = [
    ['Student Identifier', transcriptData.studentId],
    ['Student Name', transcriptData.firstName && transcriptData.lastName ? `${transcriptData.firstName} ${transcriptData.lastName}` : 'Not on file — no first and last name has been entered for this account'],
    ['Track / Program', `${fmtVal(transcriptData.track)} — ${programTitle}`],
    ['Credential', transcriptData.program ? fmtVal(transcriptData.program.credential, 'Not recorded') : 'Not recorded'],
  ];
  const rightPairs = [
    ['Current Academic Status', transcriptData.enrollment.statusLabel],
    ['Enrollment Date', fmtDate(transcriptData.enrollment.enrollmentDate)],
    ['Scheduled Start Date', fmtDate(transcriptData.enrollment.scheduledStartDate)],
    ['Completion / Graduation Date', fmtDate(transcriptData.enrollment.completionDate)],
    ['Withdrawal Date', fmtDate(transcriptData.enrollment.withdrawalDate)],
  ];
  const leftEnd = kvBlock(marginX, cursorY, colW, leftPairs);
  const rightEnd = kvBlock(marginX + colW + colGap, cursorY, colW, rightPairs);
  cursorY = Math.max(leftEnd, rightEnd) + 4;

  cursorY = ensureSpace(doc, cursorY, 90);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...PDF_NAVY);
  doc.text('Program Hours', marginX, cursorY);
  cursorY += 12;
  const rp = transcriptData.requiredProgramHours;
  // rp.technical (70) is technical+lab combined per portal/data.js's
  // compliance schema; lecture-only hours are that minus lab (40), so this
  // row's three numbers are truly additive: 30 + 40 + 12 = 82 (rp.total).
  const lectureOnlyHours = (rp && rp.technical != null && rp.lab != null) ? rp.technical - rp.lab : null;
  const hoursPairs = rp ? [
    ['Required Program Hours (Total)', fmtVal(rp.total)],
    ['Technical / Lab / Career Hours', `${fmtVal(lectureOnlyHours)} / ${fmtVal(rp.lab)} / ${fmtVal(rp.career)}`],
  ] : [['Required Program Hours', 'Not available — no program on file']];
  const hoursPairs2 = [
    ['Attempted Clock Hours (Fixed Credit)', fmtVal(transcriptData.attemptedClockHours, 'Not recorded')],
    ['Credited Instructional Hours (Fixed Credit)', fmtVal(transcriptData.attendedInstructionalHours, 'Not recorded')],
  ];
  const hLeftEnd = kvBlock(marginX, cursorY, colW, hoursPairs);
  const hRightEnd = kvBlock(marginX + colW + colGap, cursorY, colW, hoursPairs2);
  cursorY = Math.max(hLeftEnd, hRightEnd);
  if (transcriptData.hoursNote) {
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(7);
    doc.setTextColor(...PDF_AMBER);
    const noteLines = doc.splitTextToSize(transcriptData.hoursNote, pageWidth - marginX * 2);
    doc.text(noteLines, marginX, cursorY);
    cursorY += noteLines.length * (7 * 1.15) + 10;
  }

  // ---- Module-by-module table --------------------------------------------
  cursorY = ensureSpace(doc, cursorY, 60);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...PDF_NAVY);
  doc.text(`Course / Module Record — Grade scale: ${fmtVal(transcriptData.gradeScale)}`, marginX, cursorY, { maxWidth: pageWidth - marginX * 2 });
  cursorY += 10;

  if (!transcriptData.modules || transcriptData.modules.length === 0) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(...PDF_GRAY);
    doc.text('No module records available for this student/program.', marginX, cursorY + 14);
    cursorY += 30;
  } else {
    doc.autoTable({
      startY: cursorY + 6,
      margin: { left: marginX, right: marginX, bottom: 60 },
      head: [['Module', 'Start Date', 'Completion Date', 'Attempted / Attended Hrs', 'Score', 'Grade']],
      body: transcriptData.modules.map((m) => [
        m.title,
        fmtDate(m.startedAt),
        fmtDate(m.completedAt),
        `${fmtVal(m.attemptedHours, '0')} / ${fmtVal(m.attendedHours, '0')}`,
        fmtScore(m.score),
        m.grade,
      ]),
      theme: 'grid',
      styles: { font: 'helvetica', fontSize: 8, cellPadding: 5, lineColor: [226, 232, 240], lineWidth: 0.4 },
      headStyles: { fillColor: PDF_NAVY, textColor: [255, 255, 255], fontStyle: 'bold', fontSize: 8 },
      didParseCell: (data) => {
        if (data.section === 'body' && data.column.index === 5) {
          const raw = data.cell.raw;
          data.cell.styles.textColor = raw === 'Pass' ? PDF_GREEN : (raw === 'Fail' ? PDF_RED : PDF_GRAY);
          data.cell.styles.fontStyle = 'bold';
        }
      },
    });
    cursorY = doc.lastAutoTable.finalY + 20;
  }

  // M360 is a programme companion with its own durable evidence stream. Keep
  // it visible on every applicable transcript without presenting it as a
  // technical module or silently awarding technical credit for it.
  if (transcriptData.careerReadinessCourse) {
    const m360 = transcriptData.careerReadinessCourse;
    cursorY = ensureSpace(doc, cursorY, 95);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(...PDF_NAVY);
    doc.text('M360 Career Readiness Course Record', marginX, cursorY);
    cursorY += 10;
    doc.autoTable({
      startY: cursorY + 6,
      margin: { left: marginX, right: marginX, bottom: 60 },
      head: [['Course', 'Required Hours', 'Accepted Weeks', 'Final Grade', 'Status']],
      body: [[m360.title, fmtVal(m360.requiredHours, '—'), `${m360.acceptedWeeks} / ${m360.requiredWeeks}`, fmtScore(m360.finalGrade), m360.status]],
      theme: 'grid',
      styles: { font: 'helvetica', fontSize: 8, cellPadding: 5, lineColor: [226, 232, 240], lineWidth: 0.4 },
      headStyles: { fillColor: PDF_NAVY, textColor: [255, 255, 255], fontStyle: 'bold', fontSize: 8 },
    });
    cursorY = doc.lastAutoTable.finalY + 12;
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(7);
    doc.setTextColor(...PDF_AMBER);
    doc.text(m360.note, marginX, cursorY, { maxWidth: pageWidth - marginX * 2 });
    cursorY += 18;
  }

  // ---- Progress & outcome summary ----------------------------------------
  cursorY = ensureSpace(doc, cursorY, 130);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...PDF_NAVY);
  doc.text('Progress, Grades & Final Outcome', marginX, cursorY);
  cursorY += 12;
  const outcomePairs = [
    ['Progress Percentage', fmtPct(transcriptData.progressPercentage)],
    ['Academic Average', transcriptData.academicAverage === null ? 'Not available' : fmtScore(transcriptData.academicAverage)],
    ['Capstone Outcome', fmtVal(transcriptData.capstoneOutcome)],
    ['Total Credited Hours', fmtVal(transcriptData.attendedInstructionalHours, 'Not recorded')],
  ];
  const outcomePairs2 = [
    ['Program Completion (verifiable conditions)', transcriptData.programCompletionAssessment.status === 'all_currently_verifiable_conditions_met' ? 'All currently-verifiable conditions met' : (transcriptData.programCompletionAssessment.status === 'provisional_completion' ? PROVISIONAL_COMPLETION_LABEL : 'Incomplete')],
    ['Credential Award Status', fmtVal(transcriptData.credentialAwardStatus)],
  ];
  const oLeftEnd = kvBlock(marginX, cursorY, colW, outcomePairs);
  const oRightEnd = kvBlock(marginX + colW + colGap, cursorY, colW, outcomePairs2);
  cursorY = Math.max(oLeftEnd, oRightEnd);
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(7);
  doc.setTextColor(...PDF_AMBER);
  doc.text(transcriptData.programCompletionAssessment.note, marginX, cursorY, { maxWidth: pageWidth - marginX * 2 });
  cursorY += 26;

  // ---- Certification / signature block -----------------------------------
  cursorY = ensureSpace(doc, cursorY, 100);
  doc.setDrawColor(...PDF_NAVY);
  doc.setLineWidth(0.75);
  doc.roundedRect(marginX, cursorY, pageWidth - marginX * 2, 88, 4, 4);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(...PDF_NAVY);
  doc.text('Certification', marginX + 12, cursorY + 16);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(...PDF_GRAY);
  doc.text('This transcript reflects data currently recorded in the Mission Next Technical Academy learning management system as of the date above. It is not a certified official transcript of record until signed below by an authorized institutional official.', marginX + 12, cursorY + 29, { maxWidth: pageWidth - marginX * 2 - 24 });
  doc.setDrawColor(...PDF_GRAY);
  doc.line(marginX + 12, cursorY + 68, marginX + 220, cursorY + 68);
  doc.line(marginX + 250, cursorY + 68, marginX + 340, cursorY + 68);
  doc.line(marginX + 370, cursorY + 68, pageWidth - marginX - 12, cursorY + 68);
  doc.setFontSize(7);
  doc.text('Authorized Signature', marginX + 12, cursorY + 78);
  doc.text('Title', marginX + 250, cursorY + 78);
  doc.text('Date', marginX + 370, cursorY + 78);

  stampPdfFooters(doc, {
    reportId,
    confidentiality: 'CONFIDENTIAL — FERPA-protected student education record. Distribute only to the student or authorized personnel.',
    dataSourceNote: `Source: Supabase (live query at export time) — as of ${formatGeneratedTimestamp(transcriptData.asOf)}`,
  });

  return doc;
}

async function downloadTranscriptPdf(studentId, identity) {
  assertPdfRuntime();
  const transcriptData = await buildTranscriptData(studentId, identity);
  const reportId = newReportId('TR');
  const doc = await renderTranscriptPdf(transcriptData, reportId);
  const dateStamp = new Date().toISOString().slice(0, 10);
  doc.save(`transcript-${studentId}-${dateStamp}-${reportId}.pdf`);
  return reportId;
}

/* ------------------------------------------------------------- B3: evidence */
/* renderEvidencePdf(): pure renderer for buildEvidencePacketData()'s output.
 * Portrait letter, accompanies (never replaces) the transcript. Evaluator/
 * supervision fields legitimately read "not recorded" here — that is Agent
 * 3's honest data, not a rendering shortcut (Agent 7 owns actually building
 * that workflow). */
async function renderEvidencePdf(evidenceData, reportId) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ unit: 'pt', format: 'letter', orientation: 'portrait' });
  const marginX = 40;

  applyPdfMetadata(doc, {
    title: `Mission Next Technical Academy — Supporting Evidence Record — ${evidenceData.studentId}${evidenceData.firstName && evidenceData.lastName ? ` (${evidenceData.firstName} ${evidenceData.lastName})` : ''}`,
    subject: `Lab/competency supporting-evidence record for student ${evidenceData.studentId}${evidenceData.firstName && evidenceData.lastName ? ` ${evidenceData.firstName} ${evidenceData.lastName}` : ''}`,
    reportId,
  });

  let cursorY = await drawPdfHeader(doc, {
    title: 'Supporting Evidence Record',
    reportTypeLabel: 'REPORT TYPE: INDIVIDUAL SUPPORTING-EVIDENCE RECORD',
    metaLines: [
      `Record ID: ${reportId}`,
      `Student ID: ${evidenceData.studentId}`,
      ...(evidenceData.firstName && evidenceData.lastName ? [`Student Name: ${evidenceData.firstName} ${evidenceData.lastName}`] : []),
      `Track: ${fmtVal(evidenceData.track)}`,
      `Generated: ${formatGeneratedTimestamp(evidenceData.generatedAt)}`,
    ],
  });

  const pageWidth = doc.internal.pageSize.getWidth();

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...PDF_NAVY);
  doc.text(`Labs & Activities (${evidenceData.labs.length})`, marginX, cursorY);
  cursorY += 8;

  if (evidenceData.labs.length === 0) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(...PDF_GRAY);
    doc.text('No lab attempts recorded for this student.', marginX, cursorY + 16);
    cursorY += 30;
  } else {
    doc.autoTable({
      startY: cursorY + 6,
      margin: { left: marginX, right: marginX, bottom: 60 },
      head: [['Module', 'Lab', 'Status', 'Completed', 'Score', 'Evaluator', 'Supervision']],
      body: evidenceData.labs.map((l) => [
        l.moduleTitle,
        l.labTitle,
        l.completionStatus,
        fmtDate(l.completedAt),
        fmtScore(l.score),
        l.evaluatorReviewer || 'Not requested',
        l.supervisionMethod || 'Not recorded',
      ]),
      theme: 'grid',
      styles: { font: 'helvetica', fontSize: 7.5, cellPadding: 4.5, lineColor: [226, 232, 240], lineWidth: 0.4, overflow: 'linebreak' },
      headStyles: { fillColor: PDF_NAVY, textColor: [255, 255, 255], fontStyle: 'bold', fontSize: 7.8 },
      columnStyles: { 5: { textColor: PDF_AMBER }, 6: { textColor: PDF_AMBER } },
    });
    cursorY = doc.lastAutoTable.finalY + 18;

    // ---- Rubric-category breakdown, flattened across all labs -------------
    const rubricRows = [];
    evidenceData.labs.forEach((l) => {
      if (l.rubricBreakdown && typeof l.rubricBreakdown === 'object') {
        Object.entries(l.rubricBreakdown).forEach(([k, v]) => {
          if (typeof v === 'number' || typeof v === 'string') rubricRows.push([l.labTitle, k, String(v)]);
        });
      }
    });
    if (rubricRows.length) {
      cursorY = ensureSpace(doc, cursorY, 40);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(...PDF_NAVY);
      doc.text('Rubric-Category / Competency Breakdown', marginX, cursorY);
      doc.autoTable({
        startY: cursorY + 6,
        margin: { left: marginX, right: marginX, bottom: 60 },
        head: [['Lab', 'Rubric Category / Competency', 'Value']],
        body: rubricRows,
        theme: 'striped',
        styles: { font: 'helvetica', fontSize: 7.3, cellPadding: 4 },
        headStyles: { fillColor: PDF_SLATE, textColor: [255, 255, 255], fontStyle: 'bold', fontSize: 7.5 },
      });
      cursorY = doc.lastAutoTable.finalY + 20;
    }
  }

  // ---- Artifact / evaluator provenance note -------------------------------
  cursorY = ensureSpace(doc, cursorY, 40);
  doc.setFillColor(...PDF_AMBER_BG);
  doc.setDrawColor(...PDF_AMBER);
  doc.roundedRect(marginX, cursorY, pageWidth - marginX * 2, 32, 4, 4, 'FD');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.3);
  doc.setTextColor(...PDF_AMBER);
  doc.text('Capstone submissions are retained as append-only portfolio artifacts with database-calculated SHA-256 digests. Faculty review is optional for the capstone; a missing review is not approval. Other module artifacts are not yet included in this record.', marginX + 10, cursorY + 18, { maxWidth: pageWidth - marginX * 2 - 20 });
  cursorY += 46;

  // ---- Capstone section -----------------------------------------------
  cursorY = ensureSpace(doc, cursorY, 140);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...PDF_NAVY);
  doc.text('Capstone', marginX, cursorY);
  cursorY += 12;
  const cap = evidenceData.capstone;
  if (!cap || cap.status === 'not_applicable') {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(...PDF_GRAY);
    doc.text(cap ? cap.statusLabel : 'Not applicable — this track has no capstone module.', marginX, cursorY + 14);
    cursorY += 30;
  } else {
    const colGap = 16;
    const colW = (pageWidth - marginX * 2 - colGap) / 2;
    function kv(x, y, w, pairs) {
      let yy = y;
      pairs.forEach(([label, value]) => {
        doc.setFont('helvetica', 'bold'); doc.setFontSize(7); doc.setTextColor(...PDF_GRAY);
        doc.text(label.toUpperCase(), x, yy);
        doc.setFont('helvetica', 'normal'); doc.setFontSize(9); doc.setTextColor(...PDF_NAVY);
        doc.text(String(value), x, yy + 11, { maxWidth: w });
        yy += 26;
      });
      return yy;
    }
    const gate = cap.criticalErrorGate || {};
    const critList = gate.criticalErrorsOnPassingSubmission || gate.criticalErrorsOnLatestAttempt;
    const leftEnd = kv(marginX, cursorY, colW, [
      ['Final Outcome', cap.statusLabel],
      ['Score', fmtScore(cap.score)],
      ['Submitted', fmtDate(cap.submittedAt)],
      ['Compliance Mapping', (cap.complianceMapping && cap.complianceMapping.length) ? cap.complianceMapping.map((p) => p.code).join(', ') : 'Not mapped'],
    ]);
    const rightEnd = kv(marginX + colW + colGap, cursorY, colW, [
      ['Critical-Error Result', (critList && critList.length) ? `${critList.length} critical error(s) recorded — disqualifying` : 'Zero critical errors on record'],
      ['Faculty Review', cap.review ? `${cap.review.status}${cap.review.outcome ? ` · ${cap.review.outcome}` : ''}` : 'Not requested'],
      ['Supervision Method', cap.review ? cap.review.supervisionMethod : 'Optional faculty review'],
    ]);
    cursorY = Math.max(leftEnd, rightEnd);

    if (cap.scorecard) {
      cursorY = ensureSpace(doc, cursorY, 60);
      const dims = [
        ['Investigation', cap.scorecard.investigationAccuracy],
        ['Detection', cap.scorecard.detectionScore],
        ['Threat Hunting', cap.scorecard.threatHuntingScore],
        ['Incident Response', cap.scorecard.incidentResponseScore],
        ['Vulnerability', cap.scorecard.vulnerabilityScore],
        ['Reporting', cap.scorecard.reportingScore],
      ];
      doc.autoTable({
        startY: cursorY + 4,
        margin: { left: marginX, right: marginX, bottom: 60 },
        head: [dims.map((d) => d[0])],
        body: [dims.map((d) => fmtScore(d[1]))],
        theme: 'grid',
        styles: { font: 'helvetica', fontSize: 7.5, cellPadding: 5, halign: 'center' },
        headStyles: { fillColor: PDF_NAVY, textColor: [255, 255, 255], fontStyle: 'bold', fontSize: 7 },
      });
      cursorY = doc.lastAutoTable.finalY + 14;
    } else if (cap.genericBreakdown && cap.genericBreakdown.length) {
      cursorY = ensureSpace(doc, cursorY, 60);
      doc.autoTable({
        startY: cursorY + 4,
        margin: { left: marginX, right: marginX, bottom: 60 },
        head: [cap.genericBreakdown.map((d) => d.label)],
        body: [cap.genericBreakdown.map((d) => fmtScore(d.score))],
        theme: 'grid',
        styles: { font: 'helvetica', fontSize: 7.5, cellPadding: 5, halign: 'center' },
        headStyles: { fillColor: PDF_NAVY, textColor: [255, 255, 255], fontStyle: 'bold', fontSize: 7 },
      });
      cursorY = doc.lastAutoTable.finalY + 14;
    }
  }

  // ---- Corrections / overrides -------------------------------------------
  cursorY = ensureSpace(doc, cursorY, 50);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(...PDF_NAVY);
  doc.text('Corrections / Overrides', marginX, cursorY);
  cursorY += 12;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(...PDF_GRAY);
  const correctionsText = (evidenceData.correctionsOrOverrides && evidenceData.correctionsOrOverrides.length)
    ? `${evidenceData.correctionsOrOverrides.length} correction(s)/override(s) on record.`
    : (evidenceData.correctionsNote || 'None on record.');
  doc.text(correctionsText, marginX, cursorY, { maxWidth: pageWidth - marginX * 2 });

  stampPdfFooters(doc, {
    reportId,
    confidentiality: 'CONFIDENTIAL — FERPA-protected student education record. Distribute only to the student or authorized personnel.',
    dataSourceNote: `Source: Supabase (live query at export time) — as of ${formatGeneratedTimestamp(evidenceData.asOf)}`,
  });

  return doc;
}

async function downloadEvidencePdf(studentId, identity) {
  assertPdfRuntime();
  const evidenceData = await buildEvidencePacketData(studentId, identity);
  const reportId = newReportId('EV');
  const doc = await renderEvidencePdf(evidenceData, reportId);
  const dateStamp = new Date().toISOString().slice(0, 10);
  doc.save(`evidence-record-${studentId}-${dateStamp}-${reportId}.pdf`);
  return reportId;
}

/* ------------------------------------------------ per-student data layer */
/* Shared Supabase fetch used by both buildTranscriptData() and
 * buildEvidencePacketData() (G2: split data acquisition from the old
 * monolithic buildStudentExportRecord(), without re-running five queries
 * twice per report). Same four-table + students pattern as the Sprint H.1
 * admin drill-down and the original buildStudentExportRecord(). */
async function fetchStudentProgressBundle(userId, trackCode) {
  if (!userId || !trackCode) {
    const error = 'userId/trackCode missing — could not query Supabase progress tables for this student';
    console.error('fetchStudentProgressBundle:', error);
    return { error, moduleProgressRows: [], labAttemptRows: [], capstoneSubmissionRows: [], scorecardRow: null, artifactRows: [], capstoneReviewRows: [], studentRow: null };
  }
  // students is queried directly (not through admin_student_progress, which
  // is admin_only() gated) so this works for a student reading their own
  // record — students_self_read (20260828120000_students_admin.sql) already
  // grants that.
  const [moduleRes, labRes, capstoneRes, scorecardRes, artifactRes, reviewRes, studentRes, hourAwardRes, m360Res, owedRes] = await Promise.all([
    mntSupabase.from('module_progress').select('*').eq('user_id', userId).eq('track_code', trackCode),
    mntSupabase.from('lab_attempts').select('*').eq('user_id', userId).eq('track_code', trackCode),
    mntSupabase.from('capstone_submissions').select('*').eq('user_id', userId).eq('track_code', trackCode).order('stage', { ascending: true }),
    mntSupabase.from('capstone_scorecard').select('*').eq('user_id', userId).eq('track_code', trackCode).maybeSingle(),
    mntSupabase.from('portfolio_artifacts').select('*').eq('user_id', userId).eq('track_code', trackCode).order('submitted_at', { ascending: false }),
    mntSupabase.from('capstone_reviews').select('*').eq('user_id', userId).eq('track_code', trackCode).order('created_at', { ascending: false }),
    mntSupabase.from('students').select('is_enrolled, enrollment_date, withdrawal_date, scheduled_start_date, completion_date').eq('user_id', userId).maybeSingle(),
    // Added by the local-only fixed-credit migration. Keep a missing, not-yet-
    // applied table separate from the core academic-data query status.
    mntSupabase.from('student_course_hour_awards').select('*').eq('user_id', userId).eq('track_code', trackCode),
    // M360 is a separate, durable course record. It belongs on the academic
    // transcript without being folded into technical grades or credit hours.
    mntSupabase.from('m360_course_progress').select('*').eq('user_id', userId).eq('track_code', trackCode).maybeSingle(),
    mntSupabase.rpc('override_hours_owed', { p_user_id: userId, p_track_code: trackCode }),
  ]);
  const errors = [];
  if (owedRes.error) errors.push(`override_hours_owed: ${owedRes.error.message}`);
  if (moduleRes.error) errors.push(`module_progress: ${moduleRes.error.message}`);
  if (labRes.error) errors.push(`lab_attempts: ${labRes.error.message}`);
  if (capstoneRes.error) errors.push(`capstone_submissions: ${capstoneRes.error.message}`);
  if (scorecardRes.error) errors.push(`capstone_scorecard: ${scorecardRes.error.message}`);
  if (artifactRes.error) errors.push(`portfolio_artifacts: ${artifactRes.error.message}`);
  if (reviewRes.error) errors.push(`capstone_reviews: ${reviewRes.error.message}`);
  if (studentRes.error) errors.push(`students: ${studentRes.error.message}`);
  if (hourAwardRes.error) console.warn('fetchStudentProgressBundle: fixed-credit awards unavailable:', hourAwardRes.error.message);
  if (m360Res.error) console.warn('fetchStudentProgressBundle: M360 record unavailable:', m360Res.error.message);
  if (errors.length) errors.forEach((e) => console.error('fetchStudentProgressBundle:', e));
  return {
    error: errors.length ? errors.join('; ') : null,
    moduleProgressRows: moduleRes.data || [],
    labAttemptRows: await applyOfficialLabGrades(labRes.data || []),
    capstoneSubmissionRows: capstoneRes.data || [],
    scorecardRow: scorecardRes.data || null,
    artifactRows: artifactRes.data || [],
    capstoneReviewRows: reviewRes.data || [],
    studentRow: studentRes.data || null,
    hourAwardRows: hourAwardRes.data || [],
    hourAwardError: hourAwardRes.error ? hourAwardRes.error.message : null,
    hoursOwed: !!owedRes.error || owedRes.data === true, // a failed check never reads as Completed
    m360ProgressRow: m360Res.data || null,
    m360ProgressError: m360Res.error ? m360Res.error.message : null,
  };
}

/* Per-module grades: real module_progress state/percent, plus each module's
 * best lab_attempts score (LABS' `module` field maps lab_key -> module_key).
 * `result` (rubric-category breakdown jsonb) is kept on each lab attempt for
 * buildEvidencePacketData() — the old buildStudentExportRecord() dropped it. */
function computeModuleScores(program, moduleProgressRows, labAttemptRows, { staffLabels = false } = {}) {
  const moduleKeys = Object.keys(program.modules || {});
  return moduleKeys.map((moduleKey) => {
    const module = program.modules[moduleKey];
    const progressRow = moduleProgressRows.find((m) => m.module_key === moduleKey) || null;
    const labKeysForModule = LABS.filter((l) => l.module === moduleKey).map((l) => l.key);
    const attemptsForModule = labAttemptRows.filter((l) => labKeysForModule.includes(l.lab_key));
    const bestAttempt = attemptsForModule.reduce((best, a) => {
      const aScore = a.score === null || a.score === undefined ? -Infinity : Number(a.score);
      const bestScore = best && best.score !== null && best.score !== undefined ? Number(best.score) : -Infinity;
      return aScore > bestScore ? a : best;
    }, null);
    const state = progressRow ? progressRow.state : 'not_started';
    const officialLab = officialLabForModule(moduleKey);
    const standing = officialLab ? officialLabStanding(officialLab, attemptsForModule) : null;
    return {
      official: standing,
      moduleKey,
      title: module.title,
      state,
      status: adminStateLabel(state),
      percent: progressRow ? progressRow.percent : 0,
      startedAt: progressRow ? progressRow.started_at : null,
      completedAt: progressRow ? progressRow.completed_at : null,
      completed: state === 'complete',
      creditMinutes: Number(module.creditMinutes || module.durationMinutes || 0),
      bestLabScore: standing ? standing.score : bestAttempt && bestAttempt.score !== null && bestAttempt.score !== undefined ? Number(bestAttempt.score) : null,
      labAttempts: attemptsForModule.map((a) => ({
        labKey: a.lab_key,
        title: adminLabLabel(a.lab_key),
        state: a.state,
        score: a.score === null || a.score === undefined ? null : Number(a.score),
        startedAt: a.started_at,
        completedAt: a.completed_at,
        rubricResult: a.result || null,
        officialGrade: a.official_grade || null,
        officialRecord: standing && a.lab_key === officialLab ? officialAttemptRecord(a, standing, staffLabels) : null,
      })),
    };
  });
}

/* Decision 2 / Option 1: fixed course credit, not time tracking. Attempted
 * means a student started or completed an approved technical module; credited
 * instructional hours mean the module is complete. Browser-open time,
 * last_active, and idle time are deliberately excluded. */
function computeFixedCreditHours(program, moduleScores, awardRows, awardError) {
  const toHours = (minutes) => Number((minutes / 60).toFixed(2));
  const technicalRequiredMinutes = moduleScores.reduce((sum, m) => sum + m.creditMinutes, 0);
  const attemptedMinutes = moduleScores
    .filter((m) => m.state === 'in_progress' || m.completed)
    .reduce((sum, m) => sum + m.creditMinutes, 0);
  const calculatedCreditedMinutes = moduleScores
    .filter((m) => m.completed)
    .reduce((sum, m) => sum + m.creditMinutes, 0);
  const durableTechnicalMinutes = (awardRows || [])
    .filter((award) => award.classification === 'technical')
    .reduce((sum, award) => sum + Number(award.credit_minutes || 0), 0);
  const durableCareerMinutes = (awardRows || [])
    .filter((award) => award.classification === 'career_readiness')
    .reduce((sum, award) => sum + Number(award.credit_minutes || 0), 0);
  const hasDurableAwards = !awardError;
  const careerRequiredMinutes = program && program.careerReadiness
    ? Number(program.careerReadiness.durationMinutes || 0)
    : 0;
  const programRequiredMinutes = program && program.compliance
    ? Number(program.compliance.totalHours || 0) * 60
    : technicalRequiredMinutes + careerRequiredMinutes;
  const creditedTechnicalMinutes = hasDurableAwards ? durableTechnicalMinutes : calculatedCreditedMinutes;
  const creditedProgramMinutes = creditedTechnicalMinutes + durableCareerMinutes;

  return {
    model: 'fixed_credit_per_course',
    attemptedClockHours: toHours(attemptedMinutes),
    creditedInstructionalHours: toHours(creditedTechnicalMinutes),
    source: hasDurableAwards
      ? 'student_course_hour_awards (Supabase fixed-credit awards)'
      : 'Calculated from Supabase module_progress plus approved portal/data.js creditMinutes; the durable award migration is not available in this environment.',
    modules: moduleScores.map((m) => ({
      moduleKey: m.moduleKey,
      attemptedHours: (m.state === 'in_progress' || m.completed) ? toHours(m.creditMinutes) : 0,
      // The awards, as in the total: an override can complete a module without adding hours.
      creditedHours: toHours(hasDurableAwards
        ? (awardRows || []).filter((award) => award.course_key === m.moduleKey).reduce((sum, award) => sum + Number(award.credit_minutes || 0), 0)
        : (m.completed ? m.creditMinutes : 0)),
    })),
    reconciliation: {
      technicalRequiredHours: toHours(technicalRequiredMinutes),
      careerReadinessRequiredHours: toHours(careerRequiredMinutes),
      programRequiredHours: toHours(programRequiredMinutes),
      technicalAllocationMatchesProgram: technicalRequiredMinutes + careerRequiredMinutes === programRequiredMinutes,
      attemptedTechnicalHours: toHours(attemptedMinutes),
      creditedTechnicalHours: toHours(creditedTechnicalMinutes),
      creditedCareerReadinessHours: toHours(durableCareerMinutes),
      creditedProgramHours: toHours(creditedProgramMinutes),
      fullyReconciledForCompletion: creditedProgramMinutes === programRequiredMinutes,
      note: careerRequiredMinutes
        ? `Technical module allocations reconcile to ${toHours(technicalRequiredMinutes)} hours. The separately catalogued ${toHours(careerRequiredMinutes)}-hour M360 companion brings the approved program baseline to ${toHours(programRequiredMinutes)} hours, but its browser-local checklist is not durable evidence and is not counted as an institutional credit award.`
        : 'All approved program hours are allocated across the available course records.',
    },
  };
}

/* Finds "the" capstone module for any program generically, instead of
 * hardcoding SOC's 'soc-12' key — both soc-12 and its-12 already carry
 * isCapstone: true in data.js, as does each one's capstone lab record. */
function resolveCapstoneModule(program) {
  const entry = Object.entries((program && program.modules) || {}).find(([, m]) => m.isCapstone);
  if (!entry) return null;
  const [moduleKey, module] = entry;
  const lab = programLabs(program).find((l) => l.module === moduleKey && l.isCapstone)
           || programLabs(program).find((l) => l.module === moduleKey);
  return { moduleKey, module, labKey: lab ? lab.key : null };
}

/* Non-SOC capstones (currently: Help Desk's its-12) don't have a
 * capstone_scorecard view built for their rubric shape — their breakdown
 * rides inside capstone_submissions.answers.breakdown instead. This label
 * map is the single place that shape gets a human-readable name, shared by
 * computeCapstoneRecord() and the admin review UI below. */
// Since 20261130190000 the Help Desk capstone is graded on four parts (the
// instructor's own points, written by the server when a pass is approved):
// ranking, tickets, kb and afterAction. The older seven-domain keys stay so a
// row written before then still reads.
const ITS12_BREAKDOWN_LABELS = {
  ranking: 'Queue ranking', tickets: 'Tickets', kb: 'KB article', afterAction: 'After-action review',
  triage: 'Triage & Prioritization', technical: 'Technical Accuracy', communication: 'Communication',
  escalation: 'Escalation Judgment', security: 'Security Judgment',
};
const ITS12_CURRENT_PARTS = ['ranking', 'tickets', 'kb', 'afterAction'];
// A pass the instructor later took back stays on the table, marked withdrawn.
const CAPSTONE_WITHDRAWN_LABEL = 'Withdrawn (returned after approval)';
const capstonePassRow = (rows) => (rows || []).find((c) => c.stage === 12 && !(c.answers && c.answers.withdrawn === true)) || null;

/* Capstone: Module 12's real data when this track has a capstone module.
 * recordCapstoneSubmission() only ever writes a capstone_submissions row on
 * an actual pass (70%+ AND zero critical errors) — capstone_submissions has
 * no `state` column, so a row's mere existence already means "passed." The
 * critical-error gate itself is not a boolean column anywhere in the schema;
 * the rubric engine's criticalErrors array rides inside jsonb on
 * capstone_submissions.answers.criticalErrors (a passing attempt, expected
 * empty) and on lab_attempts.result.criticalErrors (every capstone attempt,
 * pass or fail). */
function computeCapstoneRecord(program, labAttemptRows, capstoneSubmissionRows, scorecardRow, artifactRows = [], capstoneReviewRows = []) {
  const capstoneInfo = resolveCapstoneModule(program);
  const capstoneModule = capstoneInfo && capstoneInfo.module;
  const capstoneLabKey = capstoneInfo && capstoneInfo.labKey;
  const isSocCapstone = capstoneInfo && capstoneInfo.moduleKey === 'soc-12';
  if (!capstoneModule) {
    return {
      title: 'N/A',
      status: 'not_applicable',
      statusLabel: 'Not applicable — this track has no capstone module',
      score: null,
      stages: [],
      scorecard: null,
      genericBreakdown: null,
      criticalErrorGate: null,
      rubricsApplied: [],
      labKey: null,
      review: { status: 'not_applicable', outcome: null, reviewedBy: null, reviewedAt: null, notes: null, supervisionMethod: null },
    };
  }
  const capstoneLabAttempts = labAttemptRows
    .filter((l) => l.lab_key === capstoneLabKey)
    .slice()
    .sort((a, b) => new Date(b.started_at || 0) - new Date(a.started_at || 0));
  const latestCapstoneAttempt = capstoneLabAttempts[0] || null;
  const passingSubmission = capstonePassRow(capstoneSubmissionRows);
  const criticalErrorsOnPassingSubmission = passingSubmission && passingSubmission.answers && Array.isArray(passingSubmission.answers.criticalErrors)
    ? passingSubmission.answers.criticalErrors
    : null;
  const criticalErrorsOnLatestAttempt = latestCapstoneAttempt && latestCapstoneAttempt.result && Array.isArray(latestCapstoneAttempt.result.criticalErrors)
    ? latestCapstoneAttempt.result.criticalErrors
    : null;

  const capstoneArtifacts = artifactRows.filter((a) => a.lab_key === capstoneLabKey);
  const latestArtifact = capstoneArtifacts[0] || null;
  const latestReview = latestArtifact ? capstoneReviewRows.find((r) => r.artifact_id === latestArtifact.id) : null;
  return {
    title: capstoneModule.title,
    status: passingSubmission ? 'passed' : (capstoneLabAttempts.length ? 'in_progress' : 'not_started'),
    statusLabel: passingSubmission
      ? 'Complete — passed (70%+ and zero critical errors)'
      : (capstoneLabAttempts.length ? 'In progress — attempted, not yet passed' : 'Not started'),
    // A Help Desk capstone takes an official grade, and a returned one is a
    // withdrawn grade: with no standing pass the record shows no score. SOC keeps
    // its latest-attempt fallback.
    score: passingSubmission
      ? Number(passingSubmission.score)
      : (labTakesOfficialGrade(capstoneLabKey) ? null : latestCapstoneAttempt &&latestCapstoneAttempt.score !== null && latestCapstoneAttempt.score !== undefined ? Number(latestCapstoneAttempt.score) : null),
    submittedAt: passingSubmission ? passingSubmission.submitted_at : null,
    scorecard: (isSocCapstone && scorecardRow) ? {
      overallScore: scorecardRow.overall_score,
      investigationAccuracy: scorecardRow.investigation_accuracy,
      detectionScore: scorecardRow.detection_score,
      threatHuntingScore: scorecardRow.threat_hunting_score,
      incidentResponseScore: scorecardRow.incident_response_score,
      vulnerabilityScore: scorecardRow.vulnerability_score,
      reportingScore: scorecardRow.reporting_score,
      stagesSubmitted: scorecardRow.stages_submitted,
    } : null,
    genericBreakdown: (!isSocCapstone && passingSubmission && passingSubmission.answers && passingSubmission.answers.breakdown)
      ? Object.entries(passingSubmission.answers.breakdown).map(([key, value]) => ({ key, label: ITS12_BREAKDOWN_LABELS[key] || key, score: value }))
      : null,
    stages: capstoneSubmissionRows.map((c) => ({
      stage: c.stage,
      score: c.score === null || c.score === undefined ? null : Number(c.score),
      submittedAt: c.submitted_at,
      // A pass the instructor took back stays on the record, and says so.
      ...(c.answers && c.answers.withdrawn === true ? { withdrawn: true, label: CAPSTONE_WITHDRAWN_LABEL } : {}),
    })),
    criticalErrorGate: {
      note: isSocCapstone
        ? 'Module 12 requires 70% (7/10 domains) AND zero critical errors to pass. capstone_submissions has no boolean critical-error column; the criticalErrors array from the rubric engine is instead carried inside jsonb — see the two fields below.'
        : 'Module 12 requires 70/100 points (queue ranking, tickets, KB article and after-action review, as the instructor graded them) AND zero critical errors to pass. The server writes the capstone_submissions row only when an instructor approves a pass; its critical-error columns are 0 and true, and any critical errors on the attempt are in the instructor\'s grade.',
      criticalErrorsOnPassingSubmission,
      criticalErrorsOnLatestAttempt,
      latestAttemptState: latestCapstoneAttempt ? latestCapstoneAttempt.state : null,
      latestAttemptCompletedAt: latestCapstoneAttempt ? latestCapstoneAttempt.completed_at : null,
      totalAttempts: capstoneLabAttempts.length,
    },
    rubricsApplied: isSocCapstone
      ? ['Triage', 'Query', 'Timeline', 'Scope', 'Enrichment', 'ATT&CK', 'Detection', 'Response', 'Reporting', 'Closure']
      : ITS12_CURRENT_PARTS.map((key) => ITS12_BREAKDOWN_LABELS[key]),
    labKey: capstoneLabKey,
    artifacts: capstoneArtifacts.map((a) => ({ id: a.id, title: a.title, submittedAt: a.submitted_at, contentSha256: a.content_sha256 })),
    review: latestReview ? { status: latestReview.review_status, outcome: latestReview.official_outcome, reviewedBy: latestReview.reviewed_by, reviewedAt: latestReview.reviewed_at, notes: latestReview.reviewer_notes, supervisionMethod: latestReview.supervision_method } : { status: latestArtifact ? 'not_requested' : 'not_available', outcome: null, reviewedBy: null, reviewedAt: null, notes: null, supervisionMethod: 'optional faculty review' },
  };
}

/* D1 for an individual student — same precedence as deriveAcademicStatus()
 * above (completed > withdrawn > active > not yet started), computed from a
 * raw students-row read instead of the admin_student_progress view (a
 * student reading their own record can't use that view — it's admin-gated).
 * Two independent implementations of the same precedence logic is a known
 * consistency risk (docs/specs/ASSESSMENT_REPORTING_SPEC.md §1b row 1.6); keeping both
 * versions' precedence order textually identical is the mitigation until
 * the view becomes readable from both sides. */
function deriveStudentEnrollmentStatus(studentRow, moduleScores, hoursOwed = false) {
  const totalModules = moduleScores.length;
  const completedCount = moduleScores.filter((m) => m.completed).length;
  // No "Completed" while an override still owes hours (override_hours_owed()).
  const isFullyComplete = !hoursOwed && totalModules > 0 && completedCount === totalModules;
  const derivedCompletionDate = isFullyComplete
    ? moduleScores.reduce((latest, m) => {
        if (!m.completedAt) return latest;
        return (!latest || new Date(m.completedAt) > new Date(latest)) ? m.completedAt : latest;
      }, null)
    : null;
  const status = isFullyComplete
    ? 'completed'
    : (studentRow && studentRow.is_enrolled === false && studentRow.enrollment_date)
      ? 'withdrawn'
      : (studentRow && studentRow.is_enrolled)
        ? 'active'
        : 'not_yet_started';
  return {
    status,
    statusLabel: academicStatusLabel(status),
    enrollmentDate: studentRow ? studentRow.enrollment_date : null,
    withdrawalDate: studentRow ? studentRow.withdrawal_date : null,
    completionDate: hoursOwed ? null : (studentRow && studentRow.completion_date) || derivedCompletionDate,
    scheduledStartDate: studentRow ? studentRow.scheduled_start_date : null,
    sourceNote: 'Read directly from students (own row, RLS self-read). status/completionDate use the same precedence as deriveAcademicStatus()/the admin_student_progress view.',
  };
}

/* --------------------------------------------------------------- D2 + D3 */
/* D3 fix: the old code computed a single "outcome" (pass/in-progress) from
 * the PERCENTAGE OF MODULES MARKED COMPLETE — that is a progress metric, not
 * a grade, and the remediation plan calls this out explicitly. This function
 * instead returns five genuinely separate values:
 *   - progressPercentage: modules-complete / modules-total (unchanged metric,
 *     correctly labeled as progress, not outcome)
 *   - academicAverage: mean of recorded best-lab-scores across modules that
 *     HAVE a score (a real average of grades, independent of how many
 *     modules a student has even attempted yet)
 *   - moduleGrades: per-module Pass/Fail/Not attempted against the 70%
 *     threshold (docs/specs/ASSESSMENT_REPORTING_SPEC.md §2) — a grade, not a percent
 *   - capstoneOutcome: capstoneRecord.status, already its own field
 *   - programCompletionAssessment (D2): a proper multi-condition object —
 *     required modules, required labs, required assessments passed, capstone
 *     passed, zero critical errors, PLUS required-hours and evaluator-
 *     approval recorded as "not available" rather than silently skipped or
 *     fabricated as true, since no data source exists for either yet
 *     (docs/compliance/COMPLIANCE_DECISIONS_NEEDED.md Decisions 1 & 2 — Agents 6/7). This
 *     status is therefore never a claim of official CIE program completion,
 *     only of what this system can currently verify. */
const PROVISIONAL_COMPLETION_LABEL = 'Provisional Completion';
const PROVISIONAL_COMPLETION_NOTE = 'Provisional Completion: the instructor approved a passing capstone. The admin reviews the complete record and records the review. Completion is final only after that review.';
// Help Desk only (a capstone that takes an official grade): a passing capstone
// whose evaluator review is not recorded yet. A review that asked for changes is
// not provisional. SOC's completion path is unchanged.
function capstoneAwaitsEvaluatorReview(capstoneRecord) {
  return !!capstoneRecord && capstoneRecord.status === 'passed' && labTakesOfficialGrade(capstoneRecord.labKey)
    && !(capstoneRecord.review && ['approved', 'changes_requested'].includes(capstoneRecord.review.status));
}
// A Help Desk capstone with a standing pass whose evaluator review asked for changes.
function capstoneChangesRequested(capstoneRecord) {
  return !!capstoneRecord && capstoneRecord.status === 'passed' && labTakesOfficialGrade(capstoneRecord.labKey)
    && !!(capstoneRecord.review && capstoneRecord.review.status === 'changes_requested');
}
function assessProgressGradesCompletion(program,moduleScores, capstoneRecord, hourRecord) {
  const totalModules = moduleScores.length;
  const completedCount = moduleScores.filter((m) => m.completed).length;
  const progressPercentage = totalModules > 0 ? (completedCount / totalModules) * 100 : 0;

  const passingThreshold = (program.compliance && program.compliance.passingPercent) || 70;
  const scored = moduleScores.filter((m) => m.bestLabScore !== null);
  const academicAverage = scored.length
    ? scored.reduce((sum, m) => sum + m.bestLabScore, 0) / scored.length
    : null;

  const moduleGrades = moduleScores.map((m) => ({
    moduleKey: m.moduleKey,
    title: m.title,
    score: m.bestLabScore,
    grade: m.official && m.official.passed ? 'Pass'
      : m.official && m.official.critical ? OFFICIAL_CRITICAL_RESULT
      : m.official && m.official.attempted ? 'In progress'
      : m.bestLabScore === null ? 'Not attempted' : (m.bestLabScore >= passingThreshold ? 'Pass' : 'Fail'),
  }));

  const hasCapstone = capstoneRecord.status !== 'not_applicable';
  const requiredModulesComplete = totalModules > 0 && completedCount === totalModules;
  // No independent lab-completion signal exists apart from module completion
  // in this schema (lab_attempts feed module_progress, not a separate
  // required-labs table) — documented as a known limitation rather than
  // inventing a stricter check this data can't actually support.
  const requiredLabsComplete = requiredModulesComplete;
  // A critical error on an official-grade lab never counts as passed, even if
  // an admin override keeps its module complete.
  const requiredAssessmentsPassed = moduleGrades.every((g) => g.grade !== 'Fail' && g.grade !== OFFICIAL_CRITICAL_RESULT);
  const capstonePassed = hasCapstone ? capstoneRecord.status === 'passed' : true;
  const zeroCriticalErrors = hasCapstone
    ? !(capstoneRecord.criticalErrorGate
        && capstoneRecord.criticalErrorGate.criticalErrorsOnPassingSubmission
        && capstoneRecord.criticalErrorGate.criticalErrorsOnPassingSubmission.length > 0)
    : true;

  const requiredHoursSatisfied = !!(hourRecord && hourRecord.reconciliation && hourRecord.reconciliation.fullyReconciledForCompletion);
  const evaluatorApprovalObtained = hasCapstone
    ? (capstoneRecord.review && capstoneRecord.review.status === 'approved')
    : 'not_applicable';
  const verifiableConditionsMet = requiredModulesComplete && requiredLabsComplete && requiredAssessmentsPassed && capstonePassed && zeroCriticalErrors && requiredHoursSatisfied && (evaluatorApprovalObtained === true || evaluatorApprovalObtained === 'not_applicable');

  // Help Desk only: an approved passing capstone with no evaluator review
  // recorded yet reads "Provisional Completion", not "incomplete". It is never
  // final: the admin reviews the complete record and records the review first.
  const provisionalCompletion = !verifiableConditionsMet && capstoneAwaitsEvaluatorReview(capstoneRecord)
    && requiredModulesComplete && requiredLabsComplete && requiredAssessmentsPassed && capstonePassed && zeroCriticalErrors && requiredHoursSatisfied;

  return {
    progressPercentage: Number(progressPercentage.toFixed(1)),
    academicAverage: academicAverage === null ? null : Number(academicAverage.toFixed(1)),
    moduleGrades,
    gradeScale: `${passingThreshold}/100 passing threshold per module`,
    capstoneOutcome: capstoneRecord.status,
    programCompletionAssessment: {
      status: verifiableConditionsMet ? 'all_currently_verifiable_conditions_met' : (provisionalCompletion ? 'provisional_completion' : 'incomplete'),
      note: verifiableConditionsMet
        ? 'All currently recorded conditions (required modules, fixed-credit hours, labs, assessments, capstone pass, and zero critical errors) are met. This is NOT an official CIE program-completion or credential determination until the institution records credential award and any required evaluator approval.'
        : (provisionalCompletion
          ? PROVISIONAL_COMPLETION_NOTE
          : 'One or more currently-verifiable completion conditions are not met.'),
      conditions: {
        requiredModulesComplete,
        requiredLabsComplete,
        requiredAssessmentsPassed,
        capstonePassed,
        zeroCriticalErrors,
        requiredHoursSatisfied,
        evaluatorApprovalObtained,
        credentialAwardEvent: 'not recorded here — credential_awards exists in the local enrollment-reporting migration, but the migration may not be deployed or populated',
      },
    },
    credentialAwardStatus: 'not recorded in transcript query — credential_awards exists in the local enrollment-reporting migration and requires deployment/population before awards appear here',
  };
}

/* --------------------------------------------------------------- G2 / B2 */
/* Pure(ish) data builder for an individual academic transcript — one Supabase
 * round trip via fetchStudentProgressBundle(), no PDF/DOM work (Agent 4).
 * `identity` carries what the caller already has in hand (a student's own
 * session, or an admin row) so this function never needs to re-derive
 * userId/trackCode/program itself. */
async function buildTranscriptData(studentId, identity) {
  identity = identity || {};
  const { userId, trackCode, program } = identity;
  const generatedAt = new Date().toISOString();
  const bundle = await fetchStudentProgressBundle(userId, trackCode);
  const moduleScores = program ? computeModuleScores(program, bundle.moduleProgressRows, bundle.labAttemptRows) : [];
  const capstoneRecord = program
    ? computeCapstoneRecord(program, bundle.labAttemptRows, bundle.capstoneSubmissionRows, bundle.scorecardRow, bundle.artifactRows, bundle.capstoneReviewRows)
    : { title: 'N/A', status: 'not_applicable', statusLabel: 'No program supplied', score: null, stages: [], scorecard: null, criticalErrorGate: null, rubricsApplied: [] };
  const transcriptCapstoneInfo = program ? resolveCapstoneModule(program) : null;
  capstoneRecord.complianceMapping = transcriptCapstoneInfo
    ? moduleParentRecords(program, transcriptCapstoneInfo.module, programLabs(program).filter((l) => l.module === transcriptCapstoneInfo.moduleKey)).map((p) => ({ code: p.code, title: p.title }))
    : [];
  const enrollmentStatus = deriveStudentEnrollmentStatus(bundle.studentRow, moduleScores, bundle.hoursOwed);
  const fixedCreditHours = computeFixedCreditHours(program, moduleScores, bundle.hourAwardRows, bundle.hourAwardError);
  const grades = assessProgressGradesCompletion(program || { modules: {}, compliance: {} }, moduleScores, capstoneRecord, fixedCreditHours);
  const m360Eligible = ['SOCAN', 'HDESK', 'AIENG', 'ELECT'].includes(trackCode);
  const m360 = m360Eligible ? bundle.m360ProgressRow : null;
  const careerReadinessCourse = m360Eligible ? {
    title: 'M360 Career Readiness Companion',
    requiredHours: Number((program && program.careerReadiness && program.careerReadiness.durationMinutes) || 720) / 60,
    acceptedWeeks: m360 ? Number(m360.accepted_artifact_count || 0) : 0,
    requiredWeeks: 6,
    finalGrade: m360 && m360.final_grade !== null && m360.final_grade !== undefined ? Number(m360.final_grade) : null,
    startHereComplete: !!(m360 && m360.start_here_completed_at),
    careerSpotlightComplete: !!(m360 && m360.career_spotlight_complete),
    attendanceRequirementMet: !!(m360 && m360.attendance_requirement_met),
    status: m360 && m360.course_complete ? 'Complete' : (m360 ? 'In progress' : 'Not started'),
    completionDate: m360 && m360.course_complete ? (m360.attendance_verified_at || null) : null,
    note: 'M360 is recorded separately from technical coursework. Its completion status is shown here but does not create technical credit hours.',
  } : null;

  return {
    reportType: 'individual_academic_transcript',
    generatedAt,
    asOf: generatedAt,
    institution: { name: 'Mission Next Technical Academy' },
    studentId,
    firstName: (accountNameParts(studentId) || {}).first_name || null,
    lastName: (accountNameParts(studentId) || {}).last_name || null,
    track: trackCode || null,
    program: program ? {
      slug: program.slug,
      title: (program.compliance && program.compliance.programName) || program.title,
      credential: (program.compliance && program.compliance.credential) || null,
      curriculumRevision: (program.compliance && program.compliance.revision) || null,
    } : null,
    // While completion is provisional, or the evaluator asked for changes, there
    // is no final completion date (the roster reads the same way).
    enrollment: grades.programCompletionAssessment.status === 'provisional_completion'
      ? { ...enrollmentStatus, status: 'provisional_completion', statusLabel: PROVISIONAL_COMPLETION_LABEL, completionDate: null }
      : (capstoneChangesRequested(capstoneRecord)
        ? { ...enrollmentStatus, status: 'active', statusLabel: academicStatusLabel('active'), completionDate: null }
        : enrollmentStatus),
    requiredProgramHours: program && program.compliance ? {
      total: program.compliance.totalHours || null,
      technical: program.compliance.technicalHours || null,
      lab: program.compliance.labHours || null,
      career: program.compliance.careerHours || null,
      source: 'portal/data.js program.compliance (static, authoritative)',
    } : null,
    attemptedClockHours: fixedCreditHours.attemptedClockHours,
    attendedInstructionalHours: fixedCreditHours.creditedInstructionalHours,
    fixedCreditHours,
    hoursNote: `Fixed-credit model: attempted hours are approved credits for started or completed technical modules; credited instructional hours are approved credits for completed technical modules. ${fixedCreditHours.reconciliation.note}`,
    gradeScale: grades.gradeScale,
    modules: moduleScores.map((m) => ({
      moduleKey: m.moduleKey,
      title: m.title,
      startedAt: m.startedAt,
      completedAt: m.official ? m.official.decidedAt || (m.official.attempted ? null : m.completedAt) : m.completedAt,
      progressState: m.official && m.official.attempted ? (m.official.passed ? m.status : m.official.critical ? OFFICIAL_CRITICAL_RESULT : 'In progress') : m.status,
      percentComplete: m.percent,
      attemptedHours: (fixedCreditHours.modules.find((h) => h.moduleKey === m.moduleKey) || {}).attemptedHours || 0,
      attendedHours: (fixedCreditHours.modules.find((h) => h.moduleKey === m.moduleKey) || {}).creditedHours || 0,
      score: m.bestLabScore,
      grade: (grades.moduleGrades.find((g) => g.moduleKey === m.moduleKey) || {}).grade || 'Not attempted',
    })),
    careerReadinessCourse,
    progressPercentage: grades.progressPercentage,
    academicAverage: grades.academicAverage,
    capstoneOutcome: grades.capstoneOutcome,
    capstone: capstoneRecord,
    programCompletionAssessment: grades.programCompletionAssessment,
    credentialAwardStatus: grades.credentialAwardStatus,
    dataProvenance: {
      gradesStatus: 'verified from Supabase module_progress and lab_attempts (live query at export time)',
      capstoneStatus: program && resolveCapstoneModule(program)
        ? 'verified from Supabase capstone_submissions and capstone_scorecard (live query at export time)'
        : 'not applicable — this track has no capstone module',
      enrollmentStatusSource: bundle.studentRow
        ? 'verified from Supabase students (own row, live query at export time)'
        : 'students row not found or query failed — enrollment fields default to not_yet_started/null',
      supabaseFetchError: bundle.error,
      m360Status: careerReadinessCourse
        ? (bundle.m360ProgressError || 'verified from Supabase m360_course_progress (live query at export time)')
        : 'not applicable for this program',
    },
  };
}

// The evaluator's display name; the user ID when no name is loaded (a
// student's own download only loads the student's own name).
function evaluatorName(userId) {
  return accountNameText({ user_id: userId }) || userId;
}

/* --------------------------------------------------------------- G2 / B3 */
/* Pure(ish) data builder for the supporting-evidence record (labs, rubric
 * breakdowns, capstone critical-error detail, evaluator/artifact fields).
 * Accompanies buildTranscriptData(), never overloads it (plan B3). Shares
 * the same fetch (fetchStudentProgressBundle) rather than re-querying. */
async function buildEvidencePacketData(studentId, identity) {
  identity = identity || {};
  const { userId, trackCode, program } = identity;
  const generatedAt = new Date().toISOString();
  const bundle = await fetchStudentProgressBundle(userId, trackCode);
  const moduleScores = program ? computeModuleScores(program, bundle.moduleProgressRows, bundle.labAttemptRows, { staffLabels: identity.staffLabels === true }) : [];
  const capstoneRecord = program
    ? computeCapstoneRecord(program, bundle.labAttemptRows, bundle.capstoneSubmissionRows, bundle.scorecardRow, bundle.artifactRows, bundle.capstoneReviewRows)
    : { title: 'N/A', status: 'not_applicable', statusLabel: 'No program supplied', score: null, stages: [], scorecard: null, criticalErrorGate: null, rubricsApplied: [], review: { status: 'not_applicable', outcome: null, reviewedBy: null, reviewedAt: null, notes: null, supervisionMethod: null } };
  const evidenceCapstoneInfo = program ? resolveCapstoneModule(program) : null;
  capstoneRecord.complianceMapping = evidenceCapstoneInfo
    ? moduleParentRecords(program, evidenceCapstoneInfo.module, programLabs(program).filter((l) => l.module === evidenceCapstoneInfo.moduleKey)).map((p) => ({ code: p.code, title: p.title }))
    : [];

  const labs = moduleScores.flatMap((m) =>
    m.labAttempts.map((a) => ({
      moduleKey: m.moduleKey,
      moduleTitle: m.title,
      labKey: a.labKey,
      labTitle: a.title,
      state: a.state,
      completionStatus: a.officialRecord ? a.officialRecord.status : adminStateLabel(a.state),
      startedAt: a.startedAt,
      completedAt: a.officialRecord ? a.officialRecord.date : a.completedAt,
      score: a.officialRecord ? a.officialRecord.score : a.score,
      rubricBreakdown: a.rubricResult,
      competenciesEvaluated: a.rubricResult && typeof a.rubricResult === 'object' ? Object.keys(a.rubricResult) : [],
      submittedArtifactReference: (() => { const artifact = bundle.artifactRows.find((x) => x.lab_key === a.labKey); return artifact ? `Portfolio artifact ${artifact.id}` : 'No durable artifact recorded for this attempt'; })(),
      artifactIntegrityMetadata: (() => { const artifact = bundle.artifactRows.find((x) => x.lab_key === a.labKey); return artifact && artifact.content_sha256 ? `SHA-256 ${artifact.content_sha256}` : 'Not available'; })(),
      evaluatorReviewer: a.officialGrade ? evaluatorName(a.officialGrade.created_by) : a.labKey === capstoneRecord.labKey ? evaluatorName(capstoneRecord.review.reviewedBy) : 'Not applicable — optional faculty review begins with capstone',
      reviewDate: a.officialGrade ? a.officialGrade.created_at : a.labKey === capstoneRecord.labKey ? capstoneRecord.review.reviewedAt : null,
      reviewNotes: a.labKey === capstoneRecord.labKey ? capstoneRecord.review.notes : null,
      supervisionMethod: a.labKey === capstoneRecord.labKey ? capstoneRecord.review.supervisionMethod : 'Automated scoring; no faculty review required for this module',
    }))
  );

  return {
    reportType: 'individual_supporting_evidence_record',
    generatedAt,
    asOf: generatedAt,
    studentId,
    firstName: (accountNameParts(studentId) || {}).first_name || null,
    lastName: (accountNameParts(studentId) || {}).last_name || null,
    track: trackCode || null,
    labs,
    capstone: {
      ...capstoneRecord,
      evaluatorReviewer: evaluatorName(capstoneRecord.review.reviewedBy),
      supervisionMethod: capstoneRecord.review.supervisionMethod,
    },
    correctionsOrOverrides: [],
    correctionsNote: 'No correction/override recording mechanism exists yet — a corrected score or evaluator override would have no field to land in (Agent 5/7).',
    dataProvenance: {
      labsStatus: 'verified from Supabase lab_attempts (live query at export time, including rubric result jsonb)',
      artifactsStatus: 'capstone submission snapshots and database-calculated SHA-256 digests are read from portfolio_artifacts; other module artifacts are not yet in scope',
      evaluatorStatus: 'optional instructor review is available for capstone artifacts; a missing review is reported as not requested, not as approval',
      supabaseFetchError: bundle.error,
    },
  };
}

/* ---------------------------------------------------- legacy JSON export */
/* The student-facing "Export my record" button. Per the remediation plan
 * (A4/G2), this now assembles its JSON payload from the two real builders
 * (buildTranscriptData + buildEvidencePacketData) instead of running its own
 * inline Supabase queries and status/grade logic — that logic used to be
 * duplicated here and in the old buildStudentExportRecord(), both now
 * retired in favor of the shared builders above.
 *
 * This stays a secondary, clearly-labeled machine-readable export (plan A4:
 * "Never label JSON as an academic transcript"). The primary human-readable
 * PDF transcript button now calls buildTranscriptData()/renderTranscriptPdf()
 * directly; this function remains only for the optional secondary data file. */
async function exportStudentRecord(user, program) {
  if (!user || !user.enrollments.length) {
    console.error('Could not build student export record: no active enrollment');
    return null;
  }
  const identity = { userId: user.userId, trackCode: user.trackCode, program };
  const [transcript, evidence] = await Promise.all([
    buildTranscriptData(user.username, identity),
    buildEvidencePacketData(user.username, identity),
  ]);

  const record = {
    _label: 'Machine-readable data export — NOT the official transcript. See transcript.reportType for the individual academic transcript data, and evidence.reportType for the supporting-evidence record.',
    exportedAt: new Date().toISOString(),
    studentId: user.username,
    firstName: user.firstName || null,
    lastName: user.lastName || null,
    email: user.email,
    track: user.trackCode,
    program: program.slug,
    transcript,
    evidence,
  };

  downloadJsonFile(record, `student-record-${user.username}-${new Date().toISOString().slice(0, 10)}.json`);
  return record;
}

/* --------------------------------------------------- A4: student-facing PDF */
/* "Download Transcript (PDF)"/"Download Evidence Record (PDF)" — the primary
 * student-facing actions per plan A4 ("Never label JSON as an academic
 * transcript... Download transcript (PDF) / optional secondary Download
 * data (JSON)"). Global, reached the same way exportStudentRecord() already
 * was: viewProgram() sets window.__mntCurrentUser/__mntCurrentProgram on
 * every render since inline onclick handlers lose the lexical closure once
 * innerHTML is set. */
async function downloadStudentTranscriptPdf(user, program) {
  if (!user || !user.enrollments.length) {
    console.error('Could not build transcript: no active enrollment');
    return null;
  }
  const identity = { userId: user.userId, trackCode: user.trackCode, program };
  return downloadTranscriptPdf(user.username, identity);
}

async function downloadStudentEvidencePdf(user, program) {
  if (!user || !user.enrollments.length) {
    console.error('Could not build evidence record: no active enrollment');
    return null;
  }
  const identity = { userId: user.userId, trackCode: user.trackCode, program };
  return downloadEvidencePdf(user.username, identity);
}

/* ------------------------------------------------------- admin snapshot */
/* "Save Progress File" — an admin-triggered, recoverable JSON snapshot of
 * one student's full transcript + evidence record, built from the same
 * buildTranscriptData()/buildEvidencePacketData() Supabase reads as the
 * student's own export. Exists so a disenrollment is never a one-way door:
 * docs/ADMIN_RESET_FLOW.md documents pasting this file's contents to a connected
 * AI agent to restore a student who was disenrolled by mistake. Available
 * as a standalone per-row button, and always run automatically before an
 * enrolled -> disenrolled toggle (see wireAdmin) so the snapshot exists
 * before the state change that made it necessary. */
async function buildStudentSnapshotRecord(studentId, identity) {
  const [transcript, evidence] = await Promise.all([
    buildTranscriptData(studentId, identity),
    buildEvidencePacketData(studentId, identity),
  ]);
  return {
    _label: 'Admin-captured recoverable progress snapshot — paste into docs/ADMIN_RESET_FLOW.md\'s agent prompt to restore this student if a disenrollment was a mistake.',
    capturedAt: new Date().toISOString(),
    studentId,
    firstName: (accountNameParts(studentId) || {}).first_name || null,
    lastName: (accountNameParts(studentId) || {}).last_name || null,
    track: identity ? identity.trackCode : null,
    transcript,
    evidence,
  };
}

function downloadJsonFile(payload, filename) {
  const json = JSON.stringify(payload, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

async function downloadStudentSnapshot(studentId, identity) {
  const record = await buildStudentSnapshotRecord(studentId, identity);
  downloadJsonFile(record, `student-progress-snapshot-${studentId}-${new Date().toISOString().slice(0, 10)}.json`);
  return record;
}

/* ------------------------------------------- test-account progress reset */
/* Admin-only (never instructors). An admin marks an account as a TEST
 * account with the roster's "Test account" checkbox, then "Reset Progress"
 * erases either all of its coursework or only the selected modules.
 * Every rule that matters (admin only, test accounts only, never an admin or
 * instructor identity) is enforced in SQL by admin_set_test_account() /
 * admin_reset_test_progress(),
 * supabase/migrations/20261110120000_test_account_progress_reset.sql, and
 * 20261112120000_test_account_flag_rpc_only.sql makes those functions the
 * only way to change the flag. The reset does not download a progress file:
 * an admin who wants a copy uses the roster's Save Progress File first (the
 * dialog says so). Against a database without the migration, the roster
 * quietly shows no test-account controls (TEST_ACCOUNTS.available). */
const TEST_ACCOUNTS = { available: null };

function isMissingTestAccountSchema(error) {
  if (!error) return false;
  const text = `${error.message || ''} ${error.details || ''}`;
  if (['42703', '42883', 'PGRST204', 'PGRST202'].includes(error.code)) return true;
  return /is_test_account|progress_reset|admin_set_test_account|admin_reset_test_progress/i.test(text)
    && /does not exist|schema cache|could not find/i.test(text);
}

// Adds is_test_account to each roster row (admin roster only).
async function mergeTestAccountFlags(rows) {
  if (!rows || !rows.length || TEST_ACCOUNTS.available === false) return;
  const { data, error } = await mntSupabase.from('students').select('student_id, is_test_account, is_admin, is_instructor');
  if (error) {
    if (isMissingTestAccountSchema(error)) TEST_ACCOUNTS.available = false;
    else console.error('Could not load test-account flags', error);
    return;
  }
  TEST_ACCOUNTS.available = true;
  const byId = new Map((data || []).map((r) => [r.student_id, r]));
  rows.forEach((row) => {
    const account = byId.get(row.student_id);
    row.is_test_account = !!account && account.is_test_account === true;
    // The database refuses the test flag on admin and instructor accounts.
    row.is_staff_account = !!account && (account.is_admin === true || account.is_instructor === true);
  });
}

/* Help Desk only. A student whose view row reads "completed" but whose capstone
 * has no evaluator review recorded yet is "Provisional Completion": no final
 * completion date, no diploma, and the completion report counts them apart.
 * Admin only (capstone_reviews is staff-readable by admins). A review that
 * asked for changes is not final either: that student reads "active". A failed
 * read fails closed: every candidate stays provisional, never final. */
async function mergeProvisionalCompletion(rows) {
  const candidates = (rows || []).filter((row) => row.track_code === 'HDESK' && row.status === 'completed' && row.user_id);
  if (!candidates.length) return;
  const program = PROGRAMS.find((p) => p.slug === TRACK_CODE_TO_PROGRAM_SLUG.HDESK);
  const info = program ? resolveCapstoneModule(program) : null;
  if (!info || !info.labKey || !labTakesOfficialGrade(info.labKey)) return;
  const ids = candidates.map((row) => row.user_id);
  // In chunks, so a long roster never makes the request address too long.
  const artifactRows = []; const reviewRows = []; const passRows = [];
  let readFailed = false;
  for (let start = 0; start < ids.length && !readFailed; start += 100) {
    const chunk = ids.slice(start, start + 100);
    const [artifacts, reviews, passes] = await Promise.all([
      mntSupabase.from('portfolio_artifacts').select('id, user_id, submitted_at').eq('track_code', 'HDESK').eq('lab_key', info.labKey).in('user_id', chunk),
      mntSupabase.from('capstone_reviews').select('artifact_id, user_id, review_status').eq('track_code', 'HDESK').in('user_id', chunk),
      mntSupabase.from('capstone_submissions').select('user_id, answers').eq('track_code', 'HDESK').eq('stage', 12).in('user_id', chunk),
    ]);
    if (artifacts.error || reviews.error || passes.error) { console.error('Could not check capstone reviews', artifacts.error || reviews.error || passes.error); readFailed = true; break; }
    artifactRows.push(...(artifacts.data || [])); reviewRows.push(...(reviews.data || [])); passRows.push(...(passes.data || []));
  }
  // Only a standing approved pass is provisional. A module completed some other
  // way (an admin override) has no pass and reads as the view says.
  const passed = new Set(passRows.filter((p) => !(p.answers && p.answers.withdrawn === true)).map((p) => p.user_id));
  // The review that counts is the one on the student's newest capstone artifact.
  const newest = new Map();
  artifactRows.forEach((a) => { const seen = newest.get(a.user_id); if (!seen || String(a.submitted_at || '') > String(seen.submitted_at || '')) newest.set(a.user_id, a); });
  const outcome = new Map(reviewRows.filter((r) => newest.has(r.user_id) && newest.get(r.user_id).id === r.artifact_id).map((r) => [r.user_id, r.review_status]));
  candidates.forEach((row) => {
    const status = readFailed ? null : outcome.get(row.user_id);
    if (!readFailed && !passed.has(row.user_id)) return;
    if (status === 'approved') return; // final
    // The view's "completed" counts technical work only: Provisional also needs M360 done.
    const m360Done = programRequirementsComplete(row);
    // Not final: no completion date and no diploma.
    row.completionDate = null;
    row.completion_date = null;
    row.program_requirements_complete = false;
    if (status === 'changes_requested') { row.status = 'active'; row.capstoneChangesRequested = true; return; }
    if (!m360Done) { row.status = 'active'; return; }
    row.status = 'provisional_completion';
    row.provisionalCompletion = true;
  });
}

/* Saves one capstone review (insert, or update when the review already exists).
 * reviewerId is the signed-in staff member's user id: a decided review is
 * signed as them. Returns the Supabase error, or null on success. */
async function saveCapstoneReview({ artifactId, studentRow, reviewStatus, officialOutcome, reviewerNotes, existingId, reviewerId }) {
  if (!artifactId || !studentRow || !reviewerId) return { message: 'Sign in again to save a review.' };
  const outcome = reviewStatus === 'approved' ? officialOutcome : (reviewStatus === 'changes_requested' ? 'changes_requested' : null);
  const payload = { artifact_id: artifactId, user_id: studentRow.user_id, track_code: studentRow.track_code, review_status: reviewStatus, official_outcome: outcome, reviewer_notes: reviewerNotes || null, supervision_method: 'optional faculty review' };
  if (reviewStatus === 'approved' || reviewStatus === 'changes_requested') { payload.reviewed_by = reviewerId; payload.reviewed_at = new Date().toISOString(); }
  const query = existingId ? mntSupabase.from('capstone_reviews').update(payload).eq('id', existingId) : mntSupabase.from('capstone_reviews').insert(payload);
  const { error } = await query;
  return error || null;
}

async function setTestAccountRemote(studentId, isTest) {
  const { error } = await mntSupabase.rpc('admin_set_test_account', { p_student_id: studentId, p_is_test: isTest });
  return error || null;
}

// Generate Diploma reads one student's test flag fresh (select only) right
// before it builds a certificate, so a roster loaded before the flag changed,
// or a flag read that failed, can never print a test account without the
// TEST PREVIEW watermark. Returns true or false, or null when unknown.
async function readTestAccountFlag(studentId) {
  try {
    const { data, error } = await mntSupabase.from('students').select('student_id, is_test_account').eq('student_id', studentId).maybeSingle();
    if (error) {
      // No test-account column at all: no account can be a test account.
      if (isMissingTestAccountSchema(error)) return false;
      console.error('Could not read the test-account flag', studentId, error);
      return null;
    }
    if (!data) return null;
    return data.is_test_account === true;
  } catch (err) {
    console.error('Could not read the test-account flag', studentId, err);
    return null;
  }
}

// The Generate Diploma list: eligible enrolled students, plus every account
// flagged as a test account (complete or not; those get a TEST PREVIEW).
function diplomaStudentOptionsHtml(rows) {
  const candidates = (rows || []).filter((r) => r.is_test_account === true || (r.enrolled !== false && r.program_requirements_complete));
  return `<option value="">Select a student…</option>${candidates.map((r) => `<option value="${esc(r.student_id)}">${esc(r.student_id)} — ${accountNameText(r) ? `${esc(accountNameText(r))} — ` : ''}${esc(r.program_slug || r.track_code)}${r.is_test_account === true ? ' — test preview' : ''}</option>`).join('')}`;
}

// A test preview with no stored name still opens, with this placeholder.
const DIPLOMA_TEST_PREVIEW_NAME = 'Test Student';

// The modules of a roster row's program, in course order.
function testResetModulesForRow(row) {
  const slug = row.program_slug || TRACK_CODE_TO_PROGRAM_SLUG[row.track_code];
  const program = PROGRAMS.find((p) => p.slug === slug);
  if (!program || !program.modules) return { program: null, modules: [] };
  const modules = Object.values(program.modules).sort((a, b) => a.number - b.number);
  return { program, modules };
}

// Every lab key the portal knows belongs to these modules (portal/data.js
// LABS[].module). The SQL function also matches course_module_labs and the
// lab-<module>- naming convention, so this list only needs to add to those.
function testResetLabKeysForModules(moduleKeys) {
  const wanted = new Set(moduleKeys);
  return (typeof LABS !== 'undefined' ? LABS : [])
    .filter((lab) => lab && lab.key && wanted.has(lab.module))
    .map((lab) => lab.key);
}

async function resetTestProgressRemote(row, moduleKeys) {
  const { modules } = testResetModulesForRow(row);
  const includeCapstone = !!moduleKeys && modules.some((m) => m.isCapstone && moduleKeys.includes(m.key));
  const { data, error } = await mntSupabase.rpc('admin_reset_test_progress', {
    p_student_id: row.student_id,
    p_module_keys: moduleKeys || null,
    p_lab_keys: moduleKeys ? testResetLabKeysForModules(moduleKeys) : null,
    p_include_capstone: includeCapstone,
  });
  return { data, error };
}

// Deletes the test account's uploaded evidence files (bucket lab-evidence)
// through the Storage API: all of them, or only the selected modules'
// folders. Storage refuses direct SQL deletes, so this runs after the reset
// RPC. Storage policies allow it only inside a test account's own folder.
async function removeTestEvidenceFiles(row, moduleKeys) {
  const { data, error } = await mntSupabase.rpc('admin_test_evidence_paths', {
    p_student_id: row.student_id,
    p_module_keys: moduleKeys || null,
  });
  if (error) return { found: 0, removed: 0, error };
  const paths = (data || []).map((item) => (typeof item === 'string' ? item : item && item.admin_test_evidence_paths)).filter(Boolean);
  const bucket = mntSupabase.storage.from(typeof ITS_EVIDENCE_BUCKET !== 'undefined' ? ITS_EVIDENCE_BUCKET : 'lab-evidence');
  let removed = 0;
  for (let i = 0; i < paths.length; i += 100) {
    const batch = paths.slice(i, i + 100);
    const result = await bucket.remove(batch);
    if (result.error) return { found: paths.length, removed, error: result.error };
    removed += Array.isArray(result.data) ? result.data.length : batch.length;
  }
  return { found: paths.length, removed, error: null };
}

function testResetSummaryText(result) {
  const deleted = (result && result.deleted) || {};
  const labels = {
    module_progress: ['module record', 'module records'],
    lab_attempts: ['lab attempt', 'lab attempts'],
    module_completion_evidence: ['completion evidence item', 'completion evidence items'],
    portfolio_artifacts: ['portfolio item', 'portfolio items'],
    capstone_reviews: ['capstone review', 'capstone reviews'],
    capstone_submissions: ['capstone submission', 'capstone submissions'],
    student_course_hour_awards: ['hour award', 'hour awards'],
    sim_state: ['saved lab environment', 'saved lab environments'],
  };
  const parts = Object.entries(labels)
    .filter(([key]) => Number(deleted[key]) > 0)
    .map(([key, [one, many]]) => `${deleted[key]} ${Number(deleted[key]) === 1 ? one : many}`);
  const evidence = result && result.evidence;
  if (evidence && evidence.removed > 0) parts.push(`${evidence.removed} evidence file${evidence.removed === 1 ? '' : 's'}`);
  let text = parts.length ? `Erased ${parts.join(', ')}.` : 'There was no saved progress to erase.';
  if (evidence && evidence.error) {
    const left = Math.max((evidence.found || 0) - (evidence.removed || 0), 0);
    text += ` Could not delete ${left ? `${left} ` : ''}uploaded evidence file${left === 1 ? '' : 's'} (${evidence.error.message || 'Storage refused'}); run Reset Progress again to retry.`;
  }
  return text;
}

// The roster's test-account controls (admin roster only): the "Test account"
// checkbox and a red "Reset Progress" button, present on every row so the
// checkbox can show or hide it at once, but `hidden` unless the row is a
// test account. Keep display utilities (inline-flex, block, …) off the
// button: in the bundled Tailwind they override the `hidden` attribute and
// the button would show on real students. Nothing renders on the instructor
// dashboard, against a database without the migration, or on a staff row
// (the database refuses the flag there; the staff track codes back up the flags).
const STAFF_TRACK_CODES = ['ADMIN', 'SOCANINST', 'HDINST'];
function testAccountRosterControlsHtml(row, instructorDashboard) {
  if (instructorDashboard || !TEST_ACCOUNTS.available) return '';
  if (row.is_staff_account || STAFF_TRACK_CODES.includes(row.track_code)) return '';
  const id = esc(row.student_id);
  return `
                             <div class="mt-2 flex items-center gap-3 font-sans">
                               <label class="inline-flex items-center gap-1.5 text-xs text-gray-600 cursor-pointer" title="Only test accounts can have their progress reset">
                                 <input type="checkbox" data-admin-test-account="${id}" ${row.is_test_account ? 'checked' : ''} aria-label="Test account: ${id}" />
                                 Test account
                               </label>
                               <button type="button" data-admin-reset-progress="${id}" ${row.is_test_account ? '' : 'hidden'} class="rounded-md bg-[#b91c1c] hover:bg-[#991b1b] px-2.5 py-1 text-xs font-semibold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b91c1c] focus-visible:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed" title="Erase this test account's progress">Reset Progress</button>
                             </div>`;
}

// The reset dialog asks for a fixed word, not the student ID; the heading
// still names the account, and the server accepts only test accounts.
const TEST_RESET_CONFIRM_WORD = 'RESET';
// No automatic progress file: the admin saves one from the roster if wanted.
const TEST_RESET_WARNING = "This can't be undone. To keep a copy first, use Save Progress File on the roster. Uploaded evidence screenshots are deleted too. Progress saved in the student's own browser is cleared the next time they open the portal.";
function testResetConfirmed(value) {
  return String(value == null ? '' : value).trim() === TEST_RESET_CONFIRM_WORD;
}

// The reset dialog. onDone runs after a successful reset (re-renders the roster).
// No scope is preselected, so one stray click can't choose "Erase all progress".
async function openTestResetModal(row, trigger, onDone) {
  document.getElementById('test-reset-modal')?.remove();
  const { modules } = testResetModulesForRow(row);
  const label = accountLabelText(row.student_id);

  // Current state per module, so the admin can see what each one holds.
  const stateByModule = new Map();
  const progressResult = await mntSupabase
    .from('module_progress')
    .select('module_key, state')
    .eq('user_id', row.user_id);
  if (!trigger?.isConnected) return; // signed out during the read
  if (progressResult.error) console.error('test reset: module_progress read failed', progressResult.error);
  (progressResult.data || []).forEach((r) => stateByModule.set(r.module_key, r.state));
  const stateLabel = (key) => {
    const state = stateByModule.get(key);
    if (state === 'complete') return '<span class="text-[#15803d]">Complete</span>';
    if (state) return '<span class="text-[#c2410c]">In progress</span>';
    return '<span class="text-gray-600">Not started</span>';
  };

  const pane = document.createElement('div');
  pane.id = 'test-reset-modal';
  pane.className = 'fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/50';
  pane.innerHTML = `
    <section role="dialog" aria-modal="true" aria-labelledby="test-reset-title" class="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-2xl">
      <div class="flex items-center justify-between gap-4 border-b border-gray-200 px-6 py-4">
        <div>
          <h2 id="test-reset-title" class="text-xl font-bold text-[var(--mn-mission-blue-dark)]">Reset test account progress</h2>
          <p class="mt-0.5 text-sm text-gray-600"><span class="font-mono">${esc(row.student_id)}</span>${accountNameText(row) ? ` · ${esc(accountNameText(row))}` : ''} <span class="ml-1 inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-violet-50 text-violet-700 border border-violet-200">TEST</span></p>
        </div>
        <button type="button" data-test-reset-close aria-label="Close" class="rounded-lg p-2 text-gray-600 hover:bg-gray-100 hover:text-[var(--mn-mission-blue-dark)]"><i class="ri-close-line text-xl" aria-hidden="true"></i></button>
      </div>
      <form data-test-reset-form class="space-y-4 px-6 py-5">
        <fieldset class="space-y-2">
          <legend class="text-sm font-semibold text-[var(--mn-mission-blue-dark)] mb-1">What should be erased?</legend>
          <label class="flex items-start gap-3 rounded-lg border border-gray-200 px-3 py-2.5 cursor-pointer" data-test-reset-option>
            <input type="radio" name="scope" value="all" class="mt-1" />
            <span><span class="block text-sm font-semibold text-gray-900">Erase all progress</span>
            <span class="block text-xs text-gray-600">Every module, lab attempt, grade, uploaded evidence file, portfolio item and capstone submission for this student.</span></span>
          </label>
          <label class="flex items-start gap-3 rounded-lg border border-gray-200 px-3 py-2.5 cursor-pointer" data-test-reset-option>
            <input type="radio" name="scope" value="modules" class="mt-1" />
            <span><span class="block text-sm font-semibold text-gray-900">Erase selected modules only</span>
            <span class="block text-xs text-gray-600">Only the modules you tick below. Other modules, including later ones, stay as they are.</span></span>
          </label>
        </fieldset>
        <div data-test-reset-modules hidden class="rounded-lg border border-gray-200">
          <div class="flex items-center justify-between border-b border-gray-100 px-3 py-2">
            <span class="text-xs font-semibold text-gray-600">Modules</span>
            <button type="button" data-test-reset-select-started class="text-xs font-semibold text-[var(--mn-mission-blue-dark)] hover:underline">Tick all with progress</button>
          </div>
          <ul class="max-h-60 overflow-y-auto divide-y divide-gray-100">
            ${modules.map((m) => `
              <li><label class="flex items-center gap-3 px-3 py-2 text-sm cursor-pointer hover:bg-gray-50">
                <input type="checkbox" name="module" value="${esc(m.key)}" />
                <span class="flex-1 text-gray-900">Module ${m.number}: ${esc(m.title || m.key)}${m.isCapstone ? ' <span class="text-xs text-gray-600">(capstone)</span>' : ''}</span>
                <span class="text-xs whitespace-nowrap">${stateLabel(m.key)}</span>
              </label></li>`).join('') || '<li class="px-3 py-2 text-sm text-gray-600">No modules found for this program.</li>'}
          </ul>
        </div>
        <p class="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs leading-relaxed text-amber-900">${esc(TEST_RESET_WARNING)}</p>
        <label class="block text-sm font-semibold text-[var(--mn-mission-blue-dark)]">Type <span class="font-mono">${TEST_RESET_CONFIRM_WORD}</span> to confirm
          <input name="confirm" autocomplete="off" spellcheck="false" class="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm font-mono" />
        </label>
        <div class="flex items-center justify-between gap-3">
          <p data-test-reset-status class="text-sm text-gray-700" aria-live="polite"></p>
          <button type="submit" disabled class="shrink-0 bg-[#b91c1c] hover:bg-[#991b1b] disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold text-sm px-4 py-2 rounded-lg">Erase progress</button>
        </div>
      </form>
    </section>`;

  const form = pane.querySelector('[data-test-reset-form]');
  const statusEl = pane.querySelector('[data-test-reset-status]');
  const modulesBox = pane.querySelector('[data-test-reset-modules]');
  const submit = form.querySelector('button[type="submit"]');
  let busy = false;
  let layer = null;
  const close = () => {
    if (busy) return;
    if (layer) layer.close(false);
    pane.remove();
    trigger?.focus();
  };
  const scope = () => form.querySelector('input[name="scope"]:checked')?.value || '';
  const selectedModules = () => [...form.querySelectorAll('input[name="module"]:checked')].map((el) => el.value);
  const refresh = () => {
    modulesBox.hidden = scope() !== 'modules';
    // Highlight the chosen option (the bundled Tailwind 3.0 has no has-[] variant).
    pane.querySelectorAll('[data-test-reset-option]').forEach((option) => {
      const on = option.querySelector('input').checked;
      option.style.borderColor = on ? '#f97316' : '';
      option.style.backgroundColor = on ? '#fff7ed' : '';
    });
    const confirmed = testResetConfirmed(form.elements.confirm.value);
    const hasTarget = scope() === 'all' || (scope() === 'modules' && selectedModules().length > 0);
    submit.disabled = busy || !confirmed || !hasTarget;
    submit.textContent = !scope() ? 'Erase Progress' : scope() === 'all'
      ? 'Erase all progress'
      : `Erase ${selectedModules().length || ''} module${selectedModules().length === 1 ? '' : 's'}`.replace('  ', ' ');
  };

  pane.querySelector('[data-test-reset-close]').addEventListener('click', close);
  pane.addEventListener('click', (event) => { if (event.target === pane) close(); });
  form.addEventListener('input', refresh);
  form.addEventListener('change', refresh);
  pane.querySelector('[data-test-reset-select-started]').addEventListener('click', () => {
    form.querySelectorAll('input[name="module"]').forEach((el) => { el.checked = stateByModule.has(el.value); });
    refresh();
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (submit.disabled) return;
    const moduleKeys = scope() === 'all' ? null : selectedModules();
    busy = true;
    refresh();
    try {
      statusEl.textContent = 'Erasing progress…';
      const { data, error } = await resetTestProgressRemote(row, moduleKeys);
      if (error) throw new Error(error.message || 'Supabase rejected the reset.');
      statusEl.textContent = 'Deleting uploaded evidence files…';
      let evidence;
      try {
        evidence = await removeTestEvidenceFiles(row, moduleKeys);
      } catch (err) {
        evidence = { found: 0, removed: 0, error: err };
      }
      if (evidence.error) console.error('test reset: evidence file removal failed', evidence.error);
      busy = false;
      if (layer) layer.close(false);
      pane.remove();
      if (typeof onDone === 'function') await onDone(`${label}: ${testResetSummaryText({ ...(data || {}), evidence })}`);
    } catch (err) {
      busy = false;
      statusEl.textContent = err && err.message ? err.message : String(err);
      statusEl.className = 'text-sm text-[#b91c1c]';
      refresh();
    }
  });

  document.body.appendChild(pane);
  refresh();
  // MntModal: focus in, Tab kept inside, page behind inert, Escape goes to the top layer only.
  const firstField = form.querySelector('input[name="scope"]');
  if (typeof MntModal !== 'undefined') layer = MntModal.open(pane.querySelector('[role="dialog"]'), { onEscape: close, initialFocus: firstField, restoreFocus: null });
  else {
    pane.addEventListener('keydown', (event) => { if (event.key === 'Escape') close(); });
    requestAnimationFrame(() => firstField.focus());
  }
}

/* Student side: Module 1 and several labs keep progress in the student's own
 * browser, which the admin reset cannot reach. The reset stamps
 * students.progress_reset_at (+ progress_reset_modules, null = all); on the
 * next sign-in or reload this compares it with a per-account local marker
 * and clears the matching browser state once. Never throws; does nothing
 * against a database without the columns. */
const PROGRESS_RESET_SEEN_PREFIX = 'mnt-portal.progress-reset-seen.v1';
const LAB_STATE_PREFIX = 'mnt-portal.lab-state.v1.';

function clearLocalProgressForReset(user, moduleKeys) {
  const anon = LabRuntime.anonymousStudentId(user);
  const programSlug = TRACK_CODE_TO_PROGRAM_SLUG[user.trackCode];
  const all = !Array.isArray(moduleKeys);
  const mods = all ? [] : moduleKeys;
  // SOC lab ids drop the program prefix ('m01-first-soc-alert-v2' for soc-01).
  const compact = mods.flatMap((mk) => (/^soc-\d+$/.test(mk) ? [mk.replace('-', ''), `m${mk.slice(4)}-`] : [mk.replace('-', '')]));
  const remove = (store, test) => Object.keys(store).filter(test).forEach((k) => store.removeItem(k));

  // Per-lab runtime state: mnt-portal.lab-state.v1.<labId>.<anon>, plus its
  // ".unsynced" save marker; labIds look like 'aim01-cli-utility-v1' (module
  // key without its hyphen).
  remove(localStorage, (k) => k.startsWith(LAB_STATE_PREFIX) && (k.endsWith(`.${anon}`) || k.endsWith(`.${anon}.unsynced`))
    && (all || compact.some((c) => k.slice(LAB_STATE_PREFIX.length).startsWith(c))));

  // Module 1's old "Lesson 1.1 closed" memory (before Start Here moved to the player).
  if (all || mods.includes('its-01')) localStorage.removeItem(`its01-lesson-closed:${user.userId}`);

  // Simulator state (defender-lab.*). The simulator names a student's own
  // saved work after the anonymous id the portal sends in every launch
  // (student=, the same LabRuntime.anonymousStudentId as `anon` here):
  // defender-lab.helpdesk.prove.v1.<module>.<student-…> and
  // defender-lab.helpdesk.practice.v1.<set>.<student-…>. Another student's
  // key is never touched. Keys with no student id are shared by everyone on
  // this browser: erase-all clears them, a module reset clears those that
  // name the module.
  const otherStudentsKey = (k) => {
    const owner = /\.(student-[A-Za-z0-9_-]+)$/.exec(k);
    return !!owner && owner[1] !== anon;
  };
  [localStorage, sessionStorage].forEach((store) => remove(store, (k) => k.startsWith('defender-lab.')
    && !otherStudentsKey(k)
    && (all || mods.some((mk) => k.includes(`.${mk}.`)))));

  // Opened modules / completed labs engagement list.
  const engagementKey = moduleEngagementKey(user);
  if (all) {
    localStorage.removeItem(engagementKey);
  } else {
    const engagement = loadModuleEngagement(user);
    const prefixes = mods.map((mk) => moduleEngagementId(programSlug, mk));
    const keep = (id) => !prefixes.some((p) => id === p || String(id).startsWith(`${p}:`));
    saveModuleEngagement(user, {
      openedModules: engagement.openedModules.filter(keep),
      completedLabs: engagement.completedLabs.filter(keep),
    });
  }

  // Imported Mission Next lab player progress, bucketed per module.
  try {
    if (all) {
      localStorage.removeItem('mission_next_progress_ext');
    } else {
      const ext = JSON.parse(localStorage.getItem('mission_next_progress_ext') || 'null');
      if (ext && typeof ext === 'object') {
        mods.forEach((mk) => { delete ext[`guest_learner_${mk}`]; });
        localStorage.setItem('mission_next_progress_ext', JSON.stringify(ext));
      }
    }
  } catch (_) { /* unreadable: leave it */ }

  // The coach's resume record (ui/coach.js) is one key per browser that
  // names its student inside. Clear it only when it is this account's, or
  // names no one (a launch from an older course page).
  if (all) {
    let resumeStudent = '';
    try {
      const resume = JSON.parse(localStorage.getItem('mnt.coach.resume') || 'null');
      resumeStudent = (resume && typeof resume.student === 'string') ? resume.student : '';
    } catch (_) { /* unreadable: nobody's, clear it */ }
    if (!resumeStudent || resumeStudent === anon) localStorage.removeItem('mnt.coach.resume');
  }
}

async function applyPendingProgressReset(core) {
  if (!core || !core.userId || core.isAdmin || core.isInstructor) return;
  try {
    const { data, error } = await mntSupabase
      .from('students')
      .select('progress_reset_at, progress_reset_modules')
      .eq('user_id', core.userId)
      .maybeSingle();
    if (error) {
      if (!isMissingTestAccountSchema(error)) console.error('Could not check for a progress reset', error);
      return;
    }
    if (!data || !data.progress_reset_at) return;
    const seenKey = `${PROGRESS_RESET_SEEN_PREFIX}.${core.userId}`;
    if (localStorage.getItem(seenKey) === data.progress_reset_at) return;
    clearLocalProgressForReset(core, data.progress_reset_modules);
    localStorage.setItem(seenKey, data.progress_reset_at);
  } catch (err) {
    console.error('Could not apply a progress reset to this browser', err);
  }
}

/* ---------------------------------------------- module_progress (Supabase) */
/* Additive write path alongside the localStorage engagement tracking above
 * (docs/specs/architecture.md §3 Sprint 2). localStorage stays the source of truth the
 * UI reads synchronously — these calls persist the same signal to
 * module_progress so course_progress/admin_student_progress have real data.
 * Fire-and-forget: never awaited by a caller, never blocks navigation.
 * Errors are logged, not swallowed. Every entry point guards on
 * user.userId/user.trackCode, which are only populated on a real Supabase
 * Auth session (buildUserFromSession) — no session, no write, no throw. */

async function upsertModuleProgress(user, moduleKey, fields, { insertOnly = false } = {}) {
  if (!user || !user.userId || !user.trackCode) return false;
  try {
    const { error } = await mntSupabase.from('module_progress').upsert(
      {
        user_id: user.userId,
        module_key: moduleKey,
        track_code: user.trackCode,
        ...fields,
      },
      // insertOnly: ON CONFLICT DO NOTHING, so a row another tab or device
      // created since our read keeps its values.
      { onConflict: 'user_id,module_key', ignoreDuplicates: insertOnly }
    );
    if (error) console.error('module_progress upsert failed', moduleKey, fields, error);
    return !error;
  } catch (err) {
    console.error('module_progress upsert threw', moduleKey, fields, err);
    return false;
  }
}

/* Persist an isolated lab draft inside its module's shared case_state JSON.
 * Read/merge/write preserves sibling labs in that module's single row. The
 * cache is origin-scoped; this authenticated row is the cross-origin source. */
const moduleCaseStateQueues = new Map();

/* Send every debounced case_state save now and wait for all of them to land.
 * render() calls this before it re-fetches the learner's rows: otherwise the
 * fetch can return the row as it was before the learner's last action, and
 * Object.assign() would replace the newer in-session copy with it. */
async function settlePendingCaseStateWrites() {
  const flushed = (typeof LabRuntime !== 'undefined' && typeof LabRuntime.flushAllCaseStateWrites === 'function')
    ? LabRuntime.flushAllCaseStateWrites() : null;
  await Promise.all([flushed, ...Array.from(moduleCaseStateQueues.values())]);
}

// Resolves to true once the row holds this state, or false when it doesn't
// (bad arguments, a failed read or write, or a throw). It never rejects.
async function persistModuleCaseState(user, moduleKey, labId, state) {
  if (!user || !user.userId || !user.trackCode || !moduleKey || !labId) return false;
  const queueKey = `${user.userId}:${user.trackCode}:${moduleKey}`;
  const previous = moduleCaseStateQueues.get(queueKey) || Promise.resolve();
  const write = previous.catch(() => {}).then(async () => {
    const { data, error: readError } = await mntSupabase.from('module_progress')
      .select('case_state').eq('user_id', user.userId).eq('track_code', user.trackCode)
      .eq('module_key', moduleKey).maybeSingle();
    if (readError) { console.error('module case_state read failed', moduleKey, readError); return false; }
    const current = data && data.case_state && typeof data.case_state === 'object' ? data.case_state : {};
    const caseState = { ...current, [labId]: state };
    let writeResult;
    // True when the last write was an update: it returns the changed row.
    let wasUpdate = false;
    if (data) {
      wasUpdate = true;
      writeResult = await mntSupabase.from('module_progress').update({ case_state: caseState })
        .eq('user_id', user.userId).eq('track_code', user.trackCode).eq('module_key', moduleKey).select('module_key');
    } else {
      writeResult = await mntSupabase.from('module_progress').insert({
        user_id: user.userId, module_key: moduleKey, track_code: user.trackCode,
        state: 'in_progress', case_state: caseState,
      });
      // Another lab may have inserted this module row after our read. Merge
      // into that row and retry so the first concurrent case_state writes land.
      if (writeResult.error && writeResult.error.code === '23505') {
        const { data: racedRow, error: racedReadError } = await mntSupabase.from('module_progress')
          .select('case_state').eq('user_id', user.userId).eq('track_code', user.trackCode)
          .eq('module_key', moduleKey).maybeSingle();
        if (racedReadError) throw racedReadError;
        const racedState = racedRow?.case_state && typeof racedRow.case_state === 'object' ? racedRow.case_state : {};
        wasUpdate = true;
        writeResult = await mntSupabase.from('module_progress').update({ case_state: { ...racedState, [labId]: state } })
          .eq('user_id', user.userId).eq('track_code', user.trackCode).eq('module_key', moduleKey).select('module_key');
      }
    }
    if (writeResult.error) { console.error('module case_state write failed', moduleKey, labId, writeResult.error); return false; }
    // An update that matches no row returns no error: it saved nothing (the
    // row went away after the read, or the update was refused). The updates
    // return the changed row, so no row back means no save.
    if (wasUpdate && !(Array.isArray(writeResult.data) && writeResult.data.length > 0)) { console.error('module case_state update changed no row', moduleKey, labId); return false; }
    // LabRuntime.saveCaseState() already put every newer action from this
    // session in the in-session copy. Replacing it with this write's older
    // snapshot made the next load undo actions taken while it was in flight.
    const live = user.remoteCaseState && user.remoteCaseState[moduleKey];
    const liveLabs = live && typeof live === 'object' && !live.labId ? live : {};
    user.remoteCaseState = { ...(user.remoteCaseState || {}), [moduleKey]: { ...caseState, ...liveLabs } };
    return true;
  }).catch((err) => { console.error('module case_state persistence threw', moduleKey, labId, err); return false; });
  moduleCaseStateQueues.set(queueKey, write);
  return write;
}

/* Only ever writes 'in_progress', and only when this module's row isn't
 * already 'in_progress' or 'complete' — a read-before-write, chosen over a
 * conditional upsert because supabase-js has no clean way to express an upsert
 * with a WHERE predicate on the existing row. This is the sole guard against
 * regressing a completed module back to in_progress (and against resetting
 * started_at); markModuleCompleteRemote below never needs a symmetric check
 * since going TO complete is never a regression. Updates the in-session copy
 * of the row so later opens this session skip the round trip. */
const moduleInProgressWrites = new Set();
function markModuleInProgressRemote(user, moduleKey) {
  if (!user || !user.userId || !user.trackCode) return Promise.resolve(false);
  const writeKey = `${user.userId}:${user.trackCode}:${moduleKey}`;
  if (moduleInProgressWrites.has(writeKey)) return Promise.resolve(false);
  moduleInProgressWrites.add(writeKey);
  const remember = (state) => { user.remoteModuleProgress = { ...(user.remoteModuleProgress || {}), [moduleKey]: state }; };
  return mntSupabase
    .from('module_progress')
    .select('state')
    .eq('user_id', user.userId)
    .eq('track_code', user.trackCode)
    .eq('module_key', moduleKey)
    .maybeSingle()
    .then(({ data, error }) => {
      if (error) { console.error('module_progress read failed', moduleKey, error); return false; }
      if (data && (data.state === 'complete' || data.state === 'in_progress')) { remember(data.state); return true; }
      const fields = { state: 'in_progress', started_at: new Date().toISOString() };
      // No row yet: insert only. Two tabs or devices opening the module at
      // once both see "no row"; the second insert is ignored instead of
      // resetting the first one's started_at.
      if (!data) {
        return upsertModuleProgress(user, moduleKey, fields, { insertOnly: true })
          .then((saved) => { if (saved) remember('in_progress'); return saved; });
      }
      // A not_started row (e.g. one an admin override created): update it
      // only while it still says not_started, so a second tab that read the
      // same row can't overwrite the first tab's started_at.
      return mntSupabase
        .from('module_progress')
        .update(fields)
        .eq('user_id', user.userId)
        .eq('track_code', user.trackCode)
        .eq('module_key', moduleKey)
        .eq('state', 'not_started')
        .select('state')
        .then(({ data: updated, error: updateError }) => {
          if (updateError) { console.error('module_progress in_progress update failed', moduleKey, updateError); return false; }
          // No row matched: another tab or device moved it on first; the next
          // open reads whatever it wrote.
          if (!updated || !updated.length) return false;
          remember('in_progress');
          return true;
        });
    })
    .catch((err) => { console.error('module_progress in_progress write threw', moduleKey, err); return false; })
    .finally(() => moduleInProgressWrites.delete(writeKey));
}

function markModuleCompleteRemote(user, moduleKey) {
  // Completion is no longer a client-side write.  The database derives it
  // from passing attempts in student_verified_module_progress; this refresh
  // merely lets the current page see the server's result without a relog.
  refreshVerifiedModuleProgress(user, moduleKey);
}

async function refreshVerifiedModuleProgress(user, moduleKey = null) {
  if (!user || !user.trackCode) return;
  let query = mntSupabase
    .from('student_verified_module_progress')
    .select('module_key, complete')
    .eq('track_code', user.trackCode);
  if (moduleKey) query = query.eq('module_key', moduleKey);
  try {
    const { data, error } = await query;
    if (error) { console.error('verified module progress refresh failed', moduleKey, error); return; }
    const refreshed = Object.fromEntries((data || []).map((row) => [row.module_key, row.complete === true]));
    user.remoteVerifiedModuleProgress = moduleKey
      ? { ...(user.remoteVerifiedModuleProgress || {}), ...refreshed }
      : refreshed;
  } catch (err) {
    console.error('verified module progress refresh threw', moduleKey, err);
  }
}

function recordModuleCompletionEvidence(user, moduleKey, evidenceKeys) {
  if (!user || !user.userId || !user.trackCode || !Array.isArray(evidenceKeys) || !evidenceKeys.length) return Promise.resolve(null);
  const uniqueKeys = [...new Set(evidenceKeys)];
  return mntSupabase.from('module_completion_evidence').select('evidence_key')
    .eq('user_id', user.userId).eq('track_code', user.trackCode).eq('module_key', moduleKey)
    .then(({ data, error }) => {
      if (error) { console.error('module completion evidence read failed', moduleKey, error); return null; }
      const existing = new Set((data || []).map((row) => row.evidence_key));
      const missing = uniqueKeys.filter((key) => !existing.has(key));
      return missing.length
        ? mntSupabase.from('module_completion_evidence').insert(
          missing.map((evidence_key) => ({ user_id: user.userId, track_code: user.trackCode, module_key: moduleKey, evidence_key }))
        )
        : { error: null };
    }).then(({ error } = {}) => {
    if (error) { console.error('module completion evidence insert failed', moduleKey, error); return null; }
    user.remoteModuleEvidence = {
      ...(user.remoteModuleEvidence || {}),
      [moduleKey]: {
        ...((user.remoteModuleEvidence || {})[moduleKey] || {}),
        ...Object.fromEntries(uniqueKeys.map((key) => [key, true])),
      },
    };
    return refreshVerifiedModuleProgress(user, moduleKey);
  }).catch((err) => { console.error('module completion evidence insert threw', moduleKey, err); return null; });
}

/* The browser flag still feeds the card of programs without
 * truthfulModuleStates. The database write used to sit inside that flag's
 * first-time check: when the card trusted this browser, the row was only a
 * copy for admin reports, and skipping it saved a read and a write on every
 * open. A failed write, or a first open on another device, then left no row
 * at all. The row is now the record, so it is written whenever this
 * session's copy of the database has no in_progress/complete row for the
 * module, whatever this browser remembers. */
function markModuleContentOpened(user, programSlug, moduleKey) {
  if (!user) return;
  const engagement = loadModuleEngagement(user);
  const id = moduleEngagementId(programSlug, moduleKey);
  if (!engagement.openedModules.includes(id)) {
    engagement.openedModules.push(id);
    saveModuleEngagement(user, engagement);
  }
  const remoteState = (user.remoteModuleProgress || {})[moduleKey];
  if (remoteState !== 'in_progress' && remoteState !== 'complete') markModuleInProgressRemote(user, moduleKey);
}

function markModuleLabComplete(user, programSlug, moduleKey, labKey, completed = true) {
  if (!user) return;
  const engagement = loadModuleEngagement(user);
  const id = moduleLabEngagementId(programSlug, moduleKey, labKey);
  engagement.completedLabs = completed
    ? [...new Set([...engagement.completedLabs, id])]
    : engagement.completedLabs.filter((item) => item !== id);
  saveModuleEngagement(user, engagement);

  // moduleCompletion() is the derived-completion read (defined below); this is
  // the "did this call just flip it to complete" check docs/specs/architecture.md §3
  // calls for. It re-reads engagement from localStorage, so it sees the save
  // above. Only checked when completing a lab — clearing one (completed ===
  // false) can never newly complete a module.
  if (completed) {
    const program = PROGRAMS.find((p) => p.slug === programSlug);
    if (program && program.modules && program.modules[moduleKey]) {
      const { complete } = moduleCompletion(program, moduleKey, user);
      if (complete) markModuleCompleteRemote(user, moduleKey);
    }
  }
}

/* ------------------------------------------------------------ lab_attempts (Supabase) */
/* docs/specs/architecture.md §3 Sprint 3: "wire what already computes a result" half only
 * — every module (01-12) already grades its own in-page artifact with a
 * moduleXScore()-shaped function (score/breakdown/feedback) and a passing
 * threshold; this just persists that already-computed result. Deliberately
 * NOT the simulator->portal postMessage contract (ui/mnt-lab-harness.js) —
 * that is flagged in docs/specs/architecture.md as separate, unscoped work.
 *
 * lab_attempts has no one-row-per-lab uniqueness constraint (append-only, one
 * row per attempt — see supabase/migrations/20260828160000_simplify_schema.sql),
 * so this is a plain insert, never an upsert: every graded submit — pass or
 * fail — becomes its own row, giving real attempt history instead of only the
 * latest try. Call this once per lab_key right after a module computes its
 * own score, alongside (not instead of) its existing markModuleLabComplete()
 * call. Same fire-and-forget/guard/error-logging convention as
 * upsertModuleProgress above: no session or no track_code silently skips the
 * write so local LabRuntime/engagement behavior is never affected. */
// `${userId}:${labKey}` -> 'pending' | 'saved' for lab_attempts inserts made
// in this tab. A route refresh can reload latestLabAttemptByKey while an
// insert is still in flight; proveItLatchIsStale() reads this so it never
// reopens a case whose attempt is on its way or already landed.
const labAttemptSaves = new Map();
// `${userId}:${labKey}` -> the database's own words for the one refusal a student
// can act on, Help Desk's Prove It lock (20261227182503), or a plain "not
// accepted" for any other refusal, so nobody is told to check the connection.
const labAttemptRefusals = new Map();

function recordLabAttempt(user, labKey, {
  id = null, state, score = null, result = {}, submittedAt = null,
  rubricVersion = 'soc-analyst-rubric-v1',
  scoringEngineVersion = 'portal-client-scorer-v1',
  passThreshold = 70,
} = {}) {
  if (!user || !user.userId || !user.trackCode) return Promise.resolve(false);
  const now = submittedAt || new Date().toISOString();
  const savedState = state === 'complete' && typeof score === 'number' && score < passThreshold ? 'submitted' : state;
  const saveKey = `${user.userId}:${labKey}`;
  if (labAttemptSaves.get(saveKey) !== 'saved') labAttemptSaves.set(saveKey, 'pending');
  labAttemptRefusals.delete(saveKey);
  const notifySaveFailure = (error) => {
    if (labAttemptSaves.get(saveKey) === 'pending') labAttemptSaves.delete(saveKey);
    // A server code (P0001, 23xxx, PGRSTxxx) means the server answered and said
    // no. A failed connection has none, and an expired sign-in (PGRST3xx) keeps
    // the retry advice.
    const hint = (error && error.hint) || '';
    const code = (error && error.code) || '';
    const refusal = ['prove_labs_left', 'one_pending_submission', 'already_approved'].includes(hint) ? error.message
      : /^(P0|22|23|42|57|PGRST(?!3))/.test(code) ? 'The server did not accept this submission, so it was not saved. Message your instructor.' : '';
    if (refusal) labAttemptRefusals.set(saveKey, refusal);
    window.dispatchEvent(new CustomEvent('mnt:lab-attempt-save-failed', {
      detail: { labKey, code: error && error.code || '', message: error && error.message || '', ...(refusal ? { refusal } : {}) },
    }));
  };
  return Promise.resolve()
    .then(() => mntSupabase
      .from('lab_attempts')
      .insert({
        // Optional: a caller that stored files under an attempt folder first
        // (Help Desk evidence, it-support-shared.js) supplies that folder's id.
        ...(id ? { id } : {}),
        user_id: user.userId,
        lab_key: labKey,
        track_code: user.trackCode,
        state: savedState,
        score,
        result,
        rubric_version: rubricVersion,
        scoring_engine_version: scoringEngineVersion,
        pass_threshold: passThreshold,
        started_at: now,
        completed_at: savedState === 'complete' || savedState === 'submitted' ? now : null,
      }))
    .then(({ error }) => {
      if (error) {
        console.error('lab_attempts insert failed', labKey, error);
        notifySaveFailure(error);
        return false;
      }
      labAttemptSaves.set(saveKey, 'saved');
      const lab = LABS.find((item) => item.key === labKey);
      // Opted-in module cards read lab_attempts as loaded at sign-in; record
      // this saved row in that copy so the program page is current without a
      // reload. Other programs' module pages keep their own copies.
      const labProgram = lab && PROGRAMS.find((p) => p.modules && p.modules[lab.module]);
      if (labProgram && labProgram.truthfulModuleStates && (savedState === 'complete' || savedState === 'submitted')) {
        user.latestLabAttemptByKey = { ...(user.latestLabAttemptByKey || {}), [labKey]: { completedAt: now, reviewedAt: null, redoRequested: false, supersededAt: null } };
      }
      // The insert's database trigger updates the verified read model. Fetch
      // that result after the successful write instead of promoting local
      // storage to an academic completion fact.
      return refreshVerifiedModuleProgress(user, lab && lab.module).then(() => true);
    })
    .catch((err) => { console.error('lab_attempts insert threw', labKey, err); notifySaveFailure(err); return false; });
}

/* Prove It submitted latch (docs/handoffs/BUG_2026-10-17_PROVE_IT_BELOW_PASS_SILENTLY_DROPPED.md,
 * follow-up). Each SOC Prove It saves its own "submitted" flag in case state
 * before the lab_attempts insert resolves. These two helpers keep that flag
 * honest for every module instead of one copy per module:
 * - recordProveItAttempt() marks the lab "under review" in
 *   latestLabAttemptByKey, saves the attempt (one row per lab key), and when a
 *   signed-in save fails puts the previous entry back and runs the module's
 *   own rollback so the student can submit again. The red banner from
 *   mnt:lab-attempt-save-failed tells them why. Resolves true only when every
 *   row saved.
 * - proveItLatchIsStale() is for module load: true when the sign-in read of
 *   lab_attempts succeeded, has no attempt for the lab, and this tab has no
 *   pending or saved insert for it — a latch left behind by a save that never
 *   landed. The module then reopens the case the same way it does for a redo. */
function recordProveItAttempt(user, labKeys, fields, rollback) {
  const allKeys = Array.isArray(labKeys) ? labKeys : [labKeys];
  const previous = { ...((user && user.latestLabAttemptByKey) || {}) };
  // A module that records one submit under several lab keys (M07, M08) can
  // fail part-way. The server refuses a second pending attempt of a lab
  // (20261005210000_one_pending_prove_it_submission.sql), so a resubmit sends
  // only the keys still without one. If every key has one, send them all and
  // let the refusal surface.
  const awaitingReview = (key) => previous[key] && !previous[key].reviewedAt && !previous[key].redoRequested && !previous[key].supersededAt;
  const unsent = allKeys.filter((key) => !awaitingReview(key));
  const keys = unsent.length ? unsent : allKeys;
  if (user) {
    const completedAt = fields.submittedAt || new Date().toISOString();
    user.latestLabAttemptByKey = { ...previous, ...Object.fromEntries(keys.map((key) => [key, { completedAt, reviewedAt: null, redoRequested: false, supersededAt: null }])) };
  }
  return Promise.all(keys.map((key) => recordLabAttempt(user, key, fields))).then((results) => {
    if (results.every(Boolean)) return true;
    // No session: nothing was sent, so there is no server record to match.
    if (!user || !user.userId || !user.trackCode) return false;
    const attempts = { ...(user.latestLabAttemptByKey || {}) };
    keys.forEach((key, index) => {
      if (results[index]) return;
      if (previous[key]) attempts[key] = previous[key];
      else delete attempts[key];
    });
    user.latestLabAttemptByKey = attempts;
    if (typeof rollback === 'function') rollback();
    return false;
  });
}

function proveItLatchIsStale(user, labKeys) {
  if (!user || user.labAttemptsLoaded !== true || !user.userId) return false;
  const attempts = user.latestLabAttemptByKey || {};
  return (Array.isArray(labKeys) ? labKeys : [labKeys])
    .some((key) => !attempts[key] && !labAttemptSaves.has(`${user.userId}:${key}`));
}

/* An artifact is an immutable, server-stored snapshot of a submission.  This
 * intentionally inserts for every submit; browser LabRuntime state remains a
 * working draft only and is never presented as the institutional record. */
function persistPortfolioArtifact(user, { moduleKey, labKey, kind, title, content, rubricVersion = 'soc-analyst-rubric-v1', scoringEngineVersion = 'portal-client-scorer-v1', passThreshold = 70 } = {}) {
  if (!user || !user.userId || !user.trackCode || !content) return Promise.resolve(null);
  return mntSupabase.from('portfolio_artifacts').insert({
    user_id: user.userId,
    track_code: user.trackCode,
    module_key: moduleKey || null,
    lab_key: labKey || null,
    kind: kind || 'capstone_report',
    title: title || 'Submitted portfolio artifact',
    content,
    submitted_by: user.userId,
    rubric_version: rubricVersion,
    scoring_engine_version: scoringEngineVersion,
    pass_threshold: passThreshold,
  }).select('id').single().then(({ data, error }) => {
    if (error) { console.error('portfolio_artifacts insert failed', error); return null; }
    return data;
  }).catch((err) => { console.error('portfolio_artifacts insert threw', err); return null; });
}

/* --------------------------------------------------------- capstone_submissions (Supabase) */
/* docs/specs/architecture.md §3 Sprint 4, scope confirmed against docs/specs/CURRICULUM_ALIGNMENT_ARCHITECTURE.md
 * §5 ("12 stages remain one Prove assessment"): there is no 12-stage capstone
 * flow, and none is being built here. Module 12 (portal/soc-analyst-module-12.js) IS the
 * capstone, graded once by its own moduleTwelveScore(). `stage` in the schema
 * is a 1-12 check constraint left over from an earlier per-stage design, but
 * since the capstone is always module 12, this always writes stage = 12 — a
 * constant, not a loop variable.
 *
 * Like recordLabAttempt(), this inserts a new immutable row per attempt.
 * Re-submissions are retained as separate evidence; the learner-facing
 * scorecard uses only the latest submission per stage. Official outcomes are
 * recorded separately in admin-only capstone_reviews.
 *
 * Same fire-and-forget/guard/error-logging convention as upsertModuleProgress
 * and recordLabAttempt: no session or no track_code silently skips the write;
 * errors are logged, never swallowed; never awaited by the caller. Call this
 * only on an actual pass — capstone_submissions has no `state` column to mark
 * an in-progress/failed attempt, so a failed submit is not written here (it is
 * still captured by soc-analyst-module-12.js's existing recordLabAttempt() call for
 * lab_key 'lab-capstone', which does log every attempt, pass or fail). */
function recordCapstoneSubmission(user, { score, answers = {}, criticalErrorCount = 0, rubricVersion = 'soc-analyst-capstone-v1' } = {}) {
  if (!user || !user.userId || !user.trackCode) return;
  mntSupabase
    .from('capstone_submissions')
    .insert(
      {
        user_id: user.userId,
        track_code: user.trackCode,
        stage: 12,
        score,
        answers,
        critical_error_count: criticalErrorCount,
        passed_critical_error_gate: criticalErrorCount === 0,
        rubric_version: rubricVersion,
        scoring_engine_version: 'portal-client-scorer-v1',
        pass_threshold: 70,
        submitted_at: new Date().toISOString(),
      }
    )
    .then(({ error }) => {
      if (error) console.error('capstone_submissions insert failed', user.trackCode, error);
    })
    .catch((err) => console.error('capstone_submissions insert threw', user.trackCode, err));
}

// An instructor-requested redo keeps the module incomplete until the learner
// resubmits; see docs/workstreams/lab-grading-notification-system/STATE.md.
function moduleCompletion(program, moduleKey, user) {
  const module = program.modules[moduleKey];
  const fixtureState = (user.progress || {})[moduleKey] || 'not_started';
  // The database's own record of this module, independent of which browser/
  // device the student is on right now. A 'complete' row here only ever gets
  // written (markModuleCompleteRemote) after this same completeness check
  // already passed once on whichever device did the work, so trusting it
  // outright — rather than re-deriving from local engagement — can't
  // falsely mark an untouched module complete.
  const remoteState = (user.remoteModuleProgress || {})[moduleKey];
  const remoteDetail = (user.remoteModuleDetail || {})[moduleKey] || {};
  const remoteComplete = (user.remoteVerifiedModuleProgress || {})[moduleKey] === true;
  const engagement = loadModuleEngagement(user);
  const moduleId = moduleEngagementId(program.slug, moduleKey);
  const labs = programLabs(program).filter((lab) => lab.module === moduleKey && lab.optional !== true);
  const contentOpened = fixtureState === 'complete' || remoteComplete || remoteState === 'in_progress'
    || engagement.openedModules.includes(moduleId);
  const allLabsComplete = remoteComplete || labs.every((lab) => {
    const engagementComplete = engagement.completedLabs.includes(moduleLabEngagementId(program.slug, moduleKey, lab.key));
    if (moduleKey === 'soc-01' && lab.key === 'lab-soc-environment') {
      const guidedLabState = LabRuntime.load(MODULE_ONE_LAB_ID, user, MODULE_ONE_DEFAULT_STATE);
      return ((engagementComplete || guidedLabState.completed) && guidedLabState.consoleCompleted === true)
        || remoteDetail.consoleCompleted === true;
    }
    if (moduleKey === 'soc-01' && lab.key === 'lab-soc-escalation') {
      const guidedLabState = LabRuntime.load(MODULE_ONE_LAB_ID, user, MODULE_ONE_DEFAULT_STATE);
      return engagementComplete || guidedLabState.lab2?.completed === true || remoteDetail.lab2Completed === true;
    }
    return engagementComplete || fixtureState === 'complete';
  });
  const hasOpenLabRedo = !!(user.openLabRedosByModuleKey && user.openLabRedosByModuleKey[moduleKey]);
  // The UI is deliberately stricter than its old localStorage calculation:
  // only the backend's verified assessment rollup can make a module complete.
  // Local engagement remains useful for the in-progress affordance, never for
  // course credit or the percentage displayed to a learner/admin.
  const complete = module.status !== 'draft' && remoteComplete && !hasOpenLabRedo;
  return { complete, contentOpened, allLabsComplete, fixtureState, module };
}

/* ---------------------------------------------- database-only module card */
/* Programs with `truthfulModuleStates: true` (portal/data.js) derive a module
 * card's state only from database rows fetchUserDetails() loaded: the
 * verified record, course_module_labs, lab_attempts and module_progress.
 * Nothing here reads browser storage, so every device shows the same card. */

// The module's required labs: its course_module_labs rows, the list
// student_verified_module_progress checks. If that read failed, the LABS
// catalogue's non-optional, non-practice labs stand in (they matched the
// registry for every Help Desk module when this was written).
function moduleRequiredLabKeys(program, moduleKey, user) {
  const registry = user && user.requiredLabsByModuleKey;
  if (registry) return registry[moduleKey] || [];
  return programLabs(program)
    .filter((lab) => lab.module === moduleKey && lab.optional !== true && lab.phase !== 'practice')
    .map((lab) => lab.key);
}

// Practice labs are only those a lab record explicitly marks
// `phase: 'practice'` and not retired. Help Desk Module 1's guided lab and
// practice tickets are, so Module 1 can show Practice Submitted.
function modulePracticeLabKeys(program, moduleKey) {
  return programLabs(program)
    .filter((lab) => lab.module === moduleKey && lab.optional !== true && lab.phase === 'practice')
    .map((lab) => lab.key);
}

function requiredLabStatus(attempt) {
  if (!attempt || !attempt.completedAt || attempt.supersededAt) return 'not_submitted';
  if (attempt.redoRequested) return 'returned';
  if (attempt.reviewedAt) return 'passed';
  return 'waiting';
}

/* State order: locked, draft, needs_redo, complete, awaiting_approval,
 * practice_submitted, in_progress, not_started. */
function moduleCardState(program, moduleKey, user, unlocked) {
  const module = program.modules[moduleKey];
  const attempts = (user && user.latestLabAttemptByKey) || {};
  const notes = (user && user.openLabRedoFeedbackByLabKey) || {};
  const labs = moduleRequiredLabKeys(program, moduleKey, user).map((key) => {
    const record = LABS.find((lab) => lab.key === key);
    const status = requiredLabStatus(attempts[key]);
    return { key, title: record ? record.title : key, status, feedback: status === 'returned' ? (notes[key] || []) : [],
      criticalError: status === 'returned' && attempts[key].criticalError === true };
  });
  const submitted = labs.filter((lab) => lab.status === 'waiting' || lab.status === 'passed').length;
  const waiting = labs.filter((lab) => lab.status === 'waiting').length;
  const summary = { labs, required: labs.length, submitted, waiting };
  const practiceKeys = modulePracticeLabKeys(program, moduleKey);
  const hasAttempt = (key) => !!(attempts[key] && attempts[key].completedAt);
  // Started: any attempt on any of the module's labs, retired ones included,
  // so an older attempt still counts as activity.
  const moduleLabKeys = [...labs.map((lab) => lab.key), ...practiceKeys,
    ...LABS.filter((lab) => lab.module === moduleKey).map((lab) => lab.key),
    `${moduleKey}-knowledge-check`];
  const state = !unlocked ? 'locked'
    : module.status === 'draft' ? 'draft'
    : labs.some((lab) => lab.status === 'returned') ? 'needs_redo'
    : moduleCompletion(program, moduleKey, user).complete ? 'complete'
    : labs.length && submitted === labs.length && waiting > 0 ? 'awaiting_approval'
    : practiceKeys.length && practiceKeys.every(hasAttempt) && labs.every((lab) => !attempts[lab.key]) ? 'practice_submitted'
    : Object.prototype.hasOwnProperty.call((user && user.remoteModuleProgress) || {}, moduleKey)
      || moduleLabKeys.some(hasAttempt) ? 'in_progress'
    : 'not_started';
  return { state, ...summary };
}

const TRUTHFUL_DOT_LABELS = {
  complete: 'Module Passed: all required labs passed and reviewed by your instructor.',
  incomplete: 'Module not passed yet: complete the module and submit every required lab for review by your instructor.',
};

function truthfulLabLine(lab) {
  if (lab.status === 'passed') return `${esc(lab.title)} passed. ${markedLabLinkHtml(lab.key)}`;
  if (lab.status === 'returned' && lab.criticalError) return `${esc(lab.title)}: ${OFFICIAL_CRITICAL_RESULT}, returned for revision. ${markedLabLinkHtml(lab.key)}`;
  if (lab.status === 'returned') return `${esc(lab.title)} returned for revision. ${markedLabLinkHtml(lab.key)}`;
  if (lab.status === 'waiting') return `${esc(lab.title)}: waiting on your instructor.`;
  return `${esc(lab.title)}: not submitted yet.`;
}

// The per-lab panel under the card summary. Only promises the next module
// unlocks on approval once every required lab is in.
function truthfulLabStatusPanel(card, { capstone = false } = {}) {
  // Completed modules keep the panel so the student can reopen a marked lab.
  const showFor = ['needs_redo', 'awaiting_approval', 'in_progress', 'complete'];
  if (!showFor.includes(card.state) || !card.required) return '';
  if (card.state === 'in_progress' && !card.labs.some((lab) => lab.status !== 'not_submitted')) return '';
  if (card.state === 'complete' && !card.labs.some((lab) => lab.status === 'passed')) return '';
  const tone = card.state === 'needs_redo'
    ? { box: 'border-red-200 bg-red-50', text: 'text-red-700', icon: 'ri-error-warning-line' }
    : card.state === 'awaiting_approval'
      ? { box: 'border-[#bfdbfe] bg-[#eff6ff]', text: 'text-[#1d4ed8]', icon: 'ri-time-line' }
      : card.state === 'complete'
        ? { box: 'border-green-200 bg-green-50', text: 'text-green-800', icon: 'ri-checkbox-circle-line' }
        : { box: 'border-[var(--mn-light-slate)] bg-[var(--mn-mist)]', text: 'text-[var(--mn-ink)]', icon: 'ri-flask-line' };
  const footer = card.state === 'needs_redo'
    ? `See your marked lab for your instructor’s notes on each section, then open the module to resubmit.${capstone ? '' : ' The modules after it stay locked until you do.'}`
    : card.submitted < card.required
      ? 'The next module unlocks once every required lab is submitted.'
      : card.waiting
        ? (capstone ? 'Your instructor is reviewing your work.' : 'You can keep going while your instructor reviews.')
        : card.state === 'complete'
          ? 'You passed this module. Open it to review your work.'
          : 'Every required lab is approved. Open the module to finish its remaining steps.';
  return `<div class="mb-3 rounded-lg border ${tone.box} px-3 py-2.5" data-module-lab-status>
          <p class="text-sm font-semibold ${tone.text} flex items-center gap-1.5"><i class="${tone.icon}" aria-hidden="true"></i>${card.submitted} of ${card.required} required lab${card.required === 1 ? '' : 's'} submitted</p>
          <ul class="mt-1.5 space-y-1 text-base ${tone.text}">
            ${card.labs.map((lab) => `<li data-lab-status="${lab.status}">${truthfulLabLine(lab)}${lab.feedback.length
              ? ` <span class="opacity-90">(${lab.feedback.length} note${lab.feedback.length === 1 ? '' : 's'} from your instructor)</span>`
              : ''}</li>`).join('')}
          </ul>
          <p class="mt-1.5 text-base ${tone.text} opacity-90">${footer}</p>
        </div>`;
}

function programProgress(user, program) {
  const keys = Object.keys(program.modules || {});
  if (!keys.length) return { done: 0, total: 0, percent: 0 };
  const done = keys.filter((key) => moduleCompletion(program, key, user).complete).length;
  return { done, total: keys.length, percent: Math.round((done / keys.length) * 100) };
}

/* A track is openable once its 12-module skeleton exists — all four tracks now
 * carry one (docs/specs/MODULE_STANDARD.md). Publication is a separate flag: an unpublished
 * track shows its standardized outline with each module marked as in
 * development, rather than pretending the lessons are ready. */
function isBuilt(program) {
  return !!(program.modules && program.weekGroups);
}

/* -------------------------------------------------------------- fragments */

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ------------------------------------------------------ account display names
 * First + last name shown beside an account number (docs/workstreams/
 * ACCOUNT_DISPLAY_NAMES.md). Names live in public.students.first_name /
 * last_name (migration 20261102120000). The students table is already
 * RLS-scoped to exactly who may see an account number (admin: all, instructor:
 * their course's students, student: self), so one directory query gives every
 * render site the names it is allowed to show, keyed by student_id and user_id.
 *
 * Graceful before the migration is pushed: if the columns or RPC are missing
 * the old query runs instead and no name renders. That verdict is cached for
 * the page session (ACCOUNT_NAMES.available === false) so it is never retried
 * on every call.
 */
const ACCOUNT_NAMES = {
  available: null, // null = unknown, true = columns exist, false = DB lacks them
  rpcAvailable: null,
  byStudentId: new Map(),
  byUserId: new Map(),
  ready: null, // in-flight/finished loadAccountNames() promise
};
const ACCOUNT_NAMES_PAGE = 1000;

// PostgREST/Postgres signals for "the column or function is not there yet":
// 42703 undefined column, 42883 undefined function, PGRST204 column missing in
// the schema cache, PGRST202 function missing in the schema cache.
function isMissingAccountNameSchema(error) {
  if (!error) return false;
  if (['42703', '42883', 'PGRST204', 'PGRST202'].includes(error.code)) return true;
  return /first_name|last_name|admin_set_account_name/i.test(`${error.message || ''} ${error.details || ''}`)
    && /does not exist|schema cache|could not find/i.test(`${error.message || ''} ${error.details || ''}`);
}

function rememberAccountName(row) {
  if (!row || !(row.first_name && row.last_name)) return;
  const entry = { first_name: row.first_name, last_name: row.last_name };
  if (row.student_id) ACCOUNT_NAMES.byStudentId.set(row.student_id, entry);
  if (row.user_id) ACCOUNT_NAMES.byUserId.set(row.user_id, entry);
}

// The signed-in user's own students row, with names when the DB has them.
async function selectOwnStudentRow(userId) {
  const base = 'student_id, track_code, is_admin, is_instructor, is_enrolled, academy_orientation_completed_at';
  const query = (cols) => mntSupabase.from('students').select(cols).eq('user_id', userId).single();
  if (ACCOUNT_NAMES.available !== false) {
    const result = await query(`${base}, first_name, last_name`);
    if (!result.error) {
      ACCOUNT_NAMES.available = true;
      rememberAccountName({ ...result.data, user_id: userId });
      return result;
    }
    if (!isMissingAccountNameSchema(result.error)) return result;
    ACCOUNT_NAMES.available = false;
  }
  return query(base);
}

// Loads (once; pass force to refresh) the name directory for every account the
// viewer may see. Resolves to true when names are available. Never throws.
function loadAccountNames(force = false) {
  if (ACCOUNT_NAMES.available === false) return Promise.resolve(false);
  if (ACCOUNT_NAMES.ready && !force) return ACCOUNT_NAMES.ready;
  ACCOUNT_NAMES.ready = (async () => {
    try {
      for (let from = 0; ; from += ACCOUNT_NAMES_PAGE) {
        const { data, error } = await mntSupabase
          .from('students')
          .select('student_id, user_id, first_name, last_name')
          .order('student_id')
          .range(from, from + ACCOUNT_NAMES_PAGE - 1);
        if (error) {
          if (isMissingAccountNameSchema(error)) ACCOUNT_NAMES.available = false;
          else ACCOUNT_NAMES.ready = null; // transient: allow a later retry
          return false;
        }
        (data || []).forEach(rememberAccountName);
        if (!data || data.length < ACCOUNT_NAMES_PAGE) break;
      }
      ACCOUNT_NAMES.available = true;
      window.dispatchEvent(new CustomEvent('mnt:account-names-loaded'));
      return true;
    } catch (err) {
      console.error('Could not load account names', err);
      ACCOUNT_NAMES.ready = null;
      return false;
    }
  })();
  return ACCOUNT_NAMES.ready;
}

// Resolves a name from a profile-like row ({first_name,last_name}), a row with
// student_id / user_id / username, or a bare account number string.
function accountNameParts(p) {
  if (!p) return null;
  if (typeof p === 'object' && p.first_name && p.last_name) return p;
  if (typeof p === 'object' && p.firstName && p.lastName) return { first_name: p.firstName, last_name: p.lastName };
  const sid = typeof p === 'string' ? p : (p.student_id || p.studentId || p.username);
  const uid = typeof p === 'object' ? (p.user_id || p.userId) : null;
  return (sid && ACCOUNT_NAMES.byStudentId.get(sid)) || (uid && ACCOUNT_NAMES.byUserId.get(uid)) || null;
}

// "First Last", or "" when there is no name (pre-migration DB, or not loaded).
function accountNameText(p) {
  const n = accountNameParts(p);
  return n ? `${n.first_name} ${n.last_name}`.trim() : '';
}

// <span class="acct-name">First Last</span> (escaped), or "" when no name.
// Pass inline = true for run-in text: renders " · First Last" on one line.
function accountNameHtml(p, inline = false) {
  const text = accountNameText(p);
  if (!text) return '';
  return `<span class="acct-name${inline ? ' acct-name--inline' : ''}">${esc(text)}</span>`;
}

// Signed-in header/topbar chip: account number with the first + last name
// stacked directly under it (no truncation to a stub, shown at every width
// the chip itself is shown).
function accountChipHtml(id, p) {
  const name = accountNameText(p);
  return `<span class="acct-chip"><span class="acct-chip-id">${esc(id)}</span>${name ? `<span class="acct-name acct-chip-name" title="${esc(name)}">${esc(name)}</span>` : ''}</span>`;
}

// Avatar initials, one rule for every top bar (2026-12-20, the Help Desk Module Home's rule): the
// first letter of the stored name's first and last words. No stored name gives '', and the caller
// shows a person icon instead (the account label is an ID, so its letters would mean nothing).
function accountInitials(user) {
  const words = accountNameText(user).split(/\s+/).filter(Boolean);
  return words.length ? (words[0][0] + (words.length > 1 ? words[words.length - 1][0] : '')).toUpperCase() : '';
}

// The initials circle's content: the initials, or a person icon when there is no stored name.
function accountAvatarInner(user) {
  const initials = accountInitials(user);
  return initials ? esc(initials) : '<i class="ri-user-line" aria-hidden="true"></i>';
}

// Plain-text label for status/confirm strings: "ID (First Last)" or just "ID".
function accountLabelText(p) {
  const id = typeof p === 'string' ? p : (p && (p.student_id || p.studentId || p.username)) || '';
  const name = accountNameText(p);
  return name ? `${id} (${name})` : id;
}

// Admin-only. Resolves { ok, unavailable, error }; unavailable = the RPC is not
// deployed yet (non-blocking for callers, who show a warning).
async function setAccountName(userId, firstName, lastName) {
  if (ACCOUNT_NAMES.rpcAvailable === false) return { ok: false, unavailable: true };
  const { error } = await mntSupabase.rpc('admin_set_account_name', {
    p_user_id: userId,
    p_first_name: firstName,
    p_last_name: lastName,
  });
  if (error) {
    if (isMissingAccountNameSchema(error)) {
      ACCOUNT_NAMES.rpcAvailable = false;
      return { ok: false, unavailable: true, error };
    }
    return { ok: false, unavailable: false, error };
  }
  ACCOUNT_NAMES.rpcAvailable = true;
  ACCOUNT_NAMES.available = true;
  await loadAccountNames(true);
  return { ok: true };
}

Object.assign(window, { accountNameText, accountNameHtml, accountLabelText, loadAccountNames, setAccountName });

// A refusal with its own words is not a connection problem, so it replaces the advice.
function labSaveFailedText(detail) {
  return (detail && detail.refusal) || 'Your submission did not reach your instructor. Nothing was lost on this page: check your connection and submit again. If it keeps happening, use Message Instructor.';
}

function showLabSaveFailed(event) {
  // One banner at a time, showing the newest failure's words.
  const shown = document.querySelector('#mnt-lab-attempt-save-failed p');
  if (shown) { shown.textContent = labSaveFailedText(event.detail); return; }
  document.body.insertAdjacentHTML('afterbegin', `<div id="mnt-lab-attempt-save-failed" role="alert" style="z-index:1000" class="fixed top-0 inset-x-0 bg-red-50 border-b border-red-200 text-red-900 px-4 py-3 shadow-sm"><div class="max-w-7xl mx-auto flex items-start justify-between gap-4"><p class="text-sm font-medium">${esc(labSaveFailedText(event.detail))}</p><button type="button" data-dismiss-lab-save-failed aria-label="Dismiss submission error" class="shrink-0 rounded px-2 py-1 text-red-800 hover:bg-red-100">Dismiss</button></div></div>`);
}
window.addEventListener('mnt:lab-attempt-save-failed', showLabSaveFailed);
document.addEventListener('click', (event) => {
  if (event.target.closest('[data-dismiss-lab-save-failed]')) document.getElementById('mnt-lab-attempt-save-failed')?.remove();
});

function chip(text, compact) {
  const size = compact ? 'text-xs px-2.5 py-1 rounded-lg' : 'text-sm px-4 py-2 rounded-xl';
  return `<span class="bg-[var(--mn-mist)] border border-[var(--mn-light-slate)] text-[var(--mn-muted)] font-medium ${size}">${esc(text)}</span>`;
}

// A program's live labs. A lab record marked `retired: true` (Help Desk
// Module 1's old LMS & Environment Validation) is left out: it stays in LABS
// only so past attempts keep their title and module.
function programLabs(program) {
  const moduleKeys = new Set(Object.keys((program && program.modules) || {}));
  return LABS.filter((lab) => moduleKeys.has(lab.module) && lab.retired !== true);
}

function formatInstructionalMinutes(minutes) {
  const total = Number(minutes) || 0;
  const hours = Math.floor(total / 60);
  const remainder = total % 60;
  if (!hours) return `${remainder} Minute${remainder === 1 ? '' : 's'}`;
  if (!remainder) return `${hours} Hour${hours === 1 ? '' : 's'}`;
  return `${hours} Hour${hours === 1 ? '' : 's'} ${remainder} Minutes`;
}

function formatHandsOnDuration(minutes) {
  const base = formatInstructionalMinutes(minutes);
  return `${base} hands-on`;
}

// A Help Desk module card shows its Module Home's own title, description (HTML)
// and step counts (2026-12-20), so the two pages can't drift. null for other
// programs, which keep their card text.
function helpDeskHomeFacts(program, key) {
  if (program.slug !== 'it-support') return null;
  return typeof HdeskLearn !== 'undefined' ? HdeskLearn.homeFacts(key, program.modules[key]) : null;
}

function moduleParentRecords(program, module, labs) {
  const codes = new Set();
  [...(module.curriculumItems || []), ...labs].forEach((record) => {
    (record.parentAllocations || []).forEach((allocation) => codes.add(allocation.code));
  });
  const parents = new Map((program.parents || []).map((parent) => [parent.code, parent]));
  return [...codes].map((code) => parents.get(code)).filter(Boolean);
}

function curriculumItemRow(item) {
  return `
  <div class="bg-[#f8fafc] border border-gray-100 rounded-xl px-5 py-4">
    <div class="flex items-start justify-between gap-4 flex-wrap mb-2">
      <p class="text-[var(--mn-mission-blue-dark)] font-medium text-base">${esc(item.title)}</p>
      <span class="text-[var(--mn-muted)] text-sm whitespace-nowrap">${formatInstructionalMinutes(item.durationMinutes)}</span>
    </div>
    <p class="text-[var(--mn-muted)] text-base leading-relaxed mb-3">${esc(item.objective)}</p>
    <div class="flex flex-wrap gap-2">
      ${(item.parentAllocations || []).map((allocation) => `
        <span class="bg-white border border-[var(--mn-light-slate)] text-[var(--mn-muted)] text-xs font-medium px-2.5 py-1 rounded-lg">
          ${esc(allocation.code)} · ${formatInstructionalMinutes(allocation.minutes)}
        </span>`).join('')}
    </div>
  </div>`;
}

/* Phone menu of the generic module top bar (below 1,024 px; SOC and other courses' module pages).
 * The bar shows Back plus one Menu button; the controls that already exist in the
 * wide row move into the panel and nothing new is added. The wide row and the
 * panel are two copies of the same controls, so wireCommon() wires every
 * Sign Out and Message Instructor button, not only the first. The page header
 * uses academyTopbar() instead (2026-12-20). */
const HEADER_MENU_ITEM = 'flex w-full items-center gap-2 px-4 min-h-[44px] rounded-lg text-sm font-medium text-gray-700 hover:bg-[#1F4E79]/8 text-left cursor-pointer';
const HEADER_MENU_SIGNOUT = 'mt-1 w-full min-h-[44px] bg-[var(--mn-mission-blue)] hover:bg-[var(--mn-mission-blue-dark)] text-white text-sm font-semibold px-5 py-2 rounded-xl transition-colors whitespace-nowrap cursor-pointer';

function headerMenuToggleHtml(panelId, bp = 'lg') {
  return `<button type="button" data-menu-toggle aria-controls="${panelId}" aria-expanded="false" class="inline-flex ${bp}:hidden items-center gap-1.5 min-h-[44px] px-3 rounded-lg text-sm font-semibold text-[var(--mn-mission-blue-dark)] hover:bg-[#1F4E79]/8 cursor-pointer">
      <i class="ri-menu-line text-lg" aria-hidden="true"></i> Menu
    </button>`;
}

function headerMenuPanelHtml(panelId, label, innerHtml, bp = 'lg') {
  return `<div id="${panelId}" data-menu-panel data-menu-min="${bp === 'xl' ? 1280 : 1024}" role="region" aria-label="${label}" class="hidden ${bp}:hidden absolute left-0 right-0 top-full bg-white border-b border-gray-200 shadow-lg max-h-[calc(100dvh-5rem)] overflow-y-auto">
      <div class="max-w-7xl mx-auto px-4 py-3 flex flex-col gap-1">${innerHtml}</div>
    </div>`;
}

function headerMenuUserHtml(user, label) {
  return `<div class="flex items-center gap-2 px-4 py-2 text-sm text-gray-600">
        <span class="w-8 h-8 shrink-0 rounded-full bg-[#1F4E79]/8 text-[var(--mn-mission-blue-dark)] font-semibold text-xs flex items-center justify-center">${accountAvatarInner(user)}</span>
        ${accountChipHtml(label, user)}
      </div>`;
}

/* The one Academy top bar (2026-12-20): every page built with header() (My Programs, the
 * curriculum page, lock pages, admin and M360 entry) and the Help Desk module pages
 * (moduleTopbar's 'hdesk-v2' variant). The logo (the M mark on phones) links home; the
 * stored name sits over the ID; the initials button opens the account menu, wired by
 * wireHeaderMenus(); then Sign Out. options.program adds Curriculum Home,
 * options.moduleNumber adds Module Home, options.downloads adds the Downloads group
 * (only the curriculum page sets window.__mntCurrentProgram, which those buttons read).
 * Staff get Admin or Course Dashboard and no student links. Styled (hdv2-*) in
 * it-support-learn-engine.css, which every page loads. The sticky <header> is the bar
 * itself, so pages need no top padding under it. */
function academyTopbar(user, options = {}) {
  const logo = `<a href="#/portal" class="hdv2-home">
        <img src="assets/logo.png" alt="Mission Next Technical Academy" class="hdv2-logo" />
        <img src="assets/mark.png" alt="Mission Next Technical Academy" class="hdv2-mark" />
      </a>`;
  if (!user) return `
  <header class="hdv2-topbar"><nav class="hdv2-topbar-row" aria-label="Academy">${logo}</nav></header>`;
  const name = accountNameText(user);
  const id = user.username || user.name || 'Student';
  const staff = user.isAdmin || user.isInstructor;
  const program = options.program;
  const link = (href, icon, label) => `<a href="${href}" class="hdv2-menu-item"><i class="${icon}" aria-hidden="true"></i> ${label}</a>`;
  const download = (fn, icon, label, idAttr = '') => `<button type="button"${idAttr} onclick="${fn}(window.__mntCurrentUser, window.__mntCurrentProgram)" class="hdv2-menu-item"><i class="${icon}" aria-hidden="true"></i> ${label}</button>`;
  const items = [
    program && options.moduleNumber != null ? link(`#/program/${esc(program.slug)}/module/${Number(options.moduleNumber)}`, 'ri-home-4-line', 'Module Home') : '',
    program ? link(`#/program/${esc(program.slug)}`, 'ri-list-check', 'Curriculum Home') : '',
    staff ? '' : link('#/portal', 'ri-apps-line', 'My Programs'),
    staff ? '' : '<button type="button" data-message-instructor class="hdv2-menu-item"><i class="ri-message-3-line" aria-hidden="true"></i> Message Instructor</button>',
    user.isAdmin ? link('#/admin', 'ri-shield-user-line', 'Admin') : '',
    user.isInstructor && !user.isAdmin && (user.instructorTrackCodes || [])[0] ? link(`#/admin/track/${esc(user.instructorTrackCodes[0])}`, 'ri-dashboard-line', 'Course Dashboard') : '',
    options.downloads ? `<div class="hdv2-menu-group" role="group" aria-label="Downloads"><p class="hdv2-menu-label" aria-hidden="true">Downloads</p>
              ${download('downloadStudentTranscriptPdf', 'ri-file-text-line', 'Transcript (PDF)', ' id="student-transcript-pdf-btn"')}
              ${download('downloadStudentEvidencePdf', 'ri-file-list-3-line', 'Evidence Report (PDF)', ' id="student-evidence-pdf-btn"')}
              ${download('exportStudentRecord', 'ri-download-2-line', 'Progress Data (JSON)')}</div>` : '',
  ].filter(Boolean).join('\n            ');
  return `
  <header class="hdv2-topbar">
    <nav class="hdv2-topbar-row" aria-label="Academy">
      ${logo}
      <div class="hdv2-account">
        <p class="hdv2-account-who"><strong>${esc(name || id)}</strong>${name ? `<span>${esc(id)}</span>` : ''}</p>
        <div class="hdv2-menu-wrap">
          <button type="button" class="hdv2-account-button" data-menu-toggle aria-expanded="false" aria-controls="mnt-topbar-menu" aria-label="Account menu for ${esc(name || id)}">
            <span class="hdv2-avatar" aria-hidden="true">${accountAvatarInner(user)}</span>
            <i class="ri-arrow-down-s-line hdv2-chevron" aria-hidden="true"></i>
          </button>
          <div id="mnt-topbar-menu" data-menu-panel role="region" aria-label="Account menu" class="hidden hdv2-menu">
            ${items}
          </div>
        </div>
        <button type="button" data-action="signout" class="hdv2-signout">Sign Out</button>
      </div>
    </nav>
  </header>`;
}

function header(user, options = {}) {
  return academyTopbar(user, { program: options.program, downloads: !!options.program });
}

/* Resolve the catalogue record represented by a module route. Keeping this in
 * the shared topbar means every existing course — and future registered
 * courses — gets the current module label without each module having to pass
 * or maintain a duplicate title. Explicit options remain useful when the
 * topbar is rendered outside the router (for example, in an isolated preview). */
function moduleTopbarModule(program, options = {}) {
  const modules = Object.values((program && program.modules) || {});
  if (options.moduleKey && program && program.modules && program.modules[options.moduleKey]) {
    return program.modules[options.moduleKey];
  }
  if (options.moduleNumber !== undefined && options.moduleNumber !== null) {
    return modules.find((module) => Number(module.number) === Number(options.moduleNumber)) || null;
  }

  const routeHash = options.routeHash !== undefined
    ? options.routeHash
    : (typeof location !== 'undefined' ? location.hash : '');
  const route = String(routeHash || '').match(/^#\/program\/([a-z0-9-]+)\/module\/(\d+)$/);
  if (!route || !program || route[1] !== program.slug) return null;
  return modules.find((module) => Number(module.number) === Number(route[2])) || null;
}

function moduleTopbarTitle(program, options = {}) {
  const module = moduleTopbarModule(program, options);
  if (!module) return program.title || program.cardTitle || '';
  const number = Number(module.number);
  const numberLabel = Number.isFinite(number) ? `Module ${String(number).padStart(2, '0')}` : 'Module';
  return module.title ? `${numberLabel} \u00b7 ${module.title}` : numberLabel;
}

/* Imported Mission Next projects that extend a module's core Guided and
 * Assessment labs. Module files pass prebuilt same-page launch links. */
/* Imported Mission Next labs open as a portal route
 * (#/program/<slug>/module/<n>/lab/<labSlug>) that frames the lab app, so
 * the address bar stays in the portal and never shows the imported app's
 * path or its module query. Module files keep authoring the lab app's own
 * deep link; these helpers translate between the two shapes. */
const MISSION_NEXT_LAB_APP_BASE = 'imported-labs/mission-next-labs/';
const MISSION_NEXT_LAB_TRACKS = {
  sa: 'security-assessments', ma: 'malware-analysis', vm: 'vulnerability-management',
  wf: 'windows-forensics', ad: 'active-directory', lap: 'log-analysis',
};

function missionNextLabSlugFromHref(href) {
  const match = String(href || '').match(/imported-labs\/mission-next-labs\/(?:index\.html)?#\/track\/[a-z-]+\/(?:project\/([a-z0-9-]+)\/lab|module\/([a-z0-9-]+))$/i);
  return match ? (match[1] || match[2]) : null;
}

function missionNextLabAppRoute(labSlug) {
  if (/^[a-z0-9-]+-log-analysis$/.test(labSlug)) return `#/track/splunk/module/${labSlug}`;
  const match = String(labSlug || '').match(/^([a-z]+)-\d+$/);
  const track = match && MISSION_NEXT_LAB_TRACKS[match[1]];
  return track ? `#/track/${track}/project/${labSlug}/lab` : null;
}

function missionNextLabPortalHref(moduleNumber, href) {
  const labSlug = missionNextLabSlugFromHref(href);
  const programMatch = typeof location !== 'undefined' && location.hash.match(/^#\/program\/([a-z0-9-]+)/);
  if (!programMatch) return href;
  if (!labSlug || !missionNextLabAppRoute(labSlug)) {
    if (String(href || '').includes('imported-labs/mission-next-labs')) {
      console.warn('[mission-next-lab] unmapped lab href', href);
    }
    return href;
  }
  return `#/program/${programMatch[1]}/module/${Number(moduleNumber)}/lab/${labSlug}`;
}

function viewMissionNextLab(user, program, moduleLab, labSlug) {
  const moduleNumber = Number(moduleLab.moduleNumber);
  const moduleHref = `#/program/${program.slug}/module/${moduleNumber}`;
  const src = `${MISSION_NEXT_LAB_APP_BASE}?mntModule=${encodeURIComponent(moduleLab.moduleKey)}&embed=1${missionNextLabAppRoute(labSlug)}`;
  return `<div class="mn-lab-view">
    ${moduleTopbar(user, program, { backHref: moduleHref, backLabel: `Back to Module ${String(moduleNumber).padStart(2, '0')}` })}
    <iframe class="mn-lab-frame" src="${esc(src)}" title="Mission Next lab" data-mn-lab-frame></iframe>
  </div>`;
}

/* The framed lab's own Back/exit control asks the portal to return to the
 * module that launched it. Same-origin only. */
window.addEventListener('message', (event) => {
  if (event.origin !== location.origin || event.data?.type !== 'mission-next-lab:exit') return;
  const labRoute = location.hash.match(/^(#\/program\/[a-z0-9-]+\/module\/\d+)\/lab\//);
  if (labRoute) location.hash = labRoute[1];
});

/* SOC Modules 4–12: retained supplemental labs, shown apart from the scored
 * Assessment Lab. Completing them is tracked but never required, scored or
 * used to gate a submission or module progress. */
function missionNextOptionalLabsSection(moduleNumber, labs, bucket) {
  const group = missionNextLabLaunchGroup(moduleNumber, 'optional', labs, bucket);
  if (!group) return '';
  return `<section class="mn-additional-labs mn-optional-labs" aria-labelledby="mn-optional-labs-${moduleNumber}">
    <div class="mn-additional-labs-heading"><div><p class="mn-additional-labs-kicker">OPTIONAL LABS</p><h2 id="mn-optional-labs-${moduleNumber}">Optional Mission Next Labs</h2></div><span>Not graded · never required</span></div>
    <p class="mn-additional-labs-copy">Extra practice on this module's topic. They do not affect your Assessment Lab score, submission or module progress.</p>
    ${group}
  </section>`;
}

function missionNextAdditionalLabsSection(moduleNumber, links) {
  const items = Array.isArray(links) ? links : [];
  if (!items.length) return '';
  return `<section class="mn-additional-labs" aria-labelledby="mn-additional-labs-${moduleNumber}">
    <div class="mn-additional-labs-heading"><div><p class="mn-additional-labs-kicker">REQUIRED LABS</p><h2 id="mn-additional-labs-${moduleNumber}">Additional Mission Next Labs</h2></div><span>Graded and required for module completion</span></div>
    <p class="mn-additional-labs-copy">These related projects extend the module topic and are required. Complete them for credit alongside the Guided Lab and Assessment Lab.</p>
    <div class="mn-additional-labs-grid">${items.map((item) => `<a class="mn-additional-lab-card" href="${esc(missionNextLabPortalHref(moduleNumber, item.href))}"><span class="mn-additional-lab-icon" aria-hidden="true"><i class="ri-play-circle-line"></i></span><span class="mn-additional-lab-copy"><strong>${esc(item.label)}</strong><small>${esc(item.detail || 'Required lab project')}</small></span><span class="mn-additional-lab-cta"><i class="ri-external-link-line" aria-hidden="true"></i> Launch lab</span></a>`).join('')}</div>
  </section>`;
}

/* Standardized primary Guided/Assessment lab launch card, shared by every
 * module so the "which real lab is this" title is always visible on the
 * card itself, not just inferred from the section kicker. When a module has
 * more than one lab under the same kind (Guided or Assessment), pass index/
 * total to get a "Guided Lab 2"-style label; a single lab of that kind gets
 * the plain "Guided Lab"/"Assessment Lab" label with no number. */
function missionNextLabLaunchLabel(kind, index, total) {
  const kindLabel = kind === 'assessment' ? 'Assessment Lab' : kind === 'additional' ? 'Required Lab' : kind === 'optional' ? 'Optional Lab' : 'Guided Lab';
  return total > 1 ? `${kindLabel} ${index}` : kindLabel;
}

/* Per-lab completion tracking, shared by every launch card so a lab is
 * required and gated rather than a link a student can skip. `bucket` is a
 * plain object the caller owns and persists as part of its own module state
 * (e.g. moduleXState.labProgress), keyed by a stable labId — this file never
 * persists anything itself, it only reads/writes the object it's handed.
 * Completion, once true, is never cleared by re-rendering or by this code —
 * only wireMissionNextLabGating()'s toggle click can flip it, and existing
 * completed:true entries are always left alone (no retroactive un-gating of
 * historical/demo data). */
function missionNextLabProgressEntry(bucket, labId) {
  if (!bucket || typeof bucket !== 'object' || !labId) return { complete: false, note: '' };
  return bucket[labId] || { complete: false, note: '' };
}

function missionNextAllLabsComplete(bucket, labIds) {
  const ids = Array.isArray(labIds) ? labIds.filter(Boolean) : [];
  if (!ids.length) return true;
  return ids.every((id) => missionNextLabProgressEntry(bucket, id).complete === true);
}

/* Verified completion written by the imported lab player itself
 * (MISSION_NEXT_PROGRESS_EXT.markCourseLabComplete) once every required step
 * passes. It lives in two places: this origin's localStorage (same-origin
 * static app, keyed by the per-module guest username) and the module's
 * shared case_state row, so either browser/origin can see it. */
function missionNextImportedLabCompleted(user, moduleKey, importedLabId) {
  if (!moduleKey || !importedLabId) return false;
  const remote = user?.remoteCaseState?.[moduleKey]?.[`imported-lab-progress:${importedLabId}`];
  if (remote?.completedAt) return true;
  try {
    const local = JSON.parse(localStorage.getItem('mission_next_progress_ext') || '{}');
    return Boolean(local?.[`guest_learner_${moduleKey}`]?.[importedLabId]?.completedAt);
  } catch (_) {
    return false;
  }
}

function missionNextLabLaunchCard(moduleNumber, opts) {
  const { kind = 'guided', index = 1, total = 1, title, detail, href, labId, progress, requireNote, verified } = opts || {};
  if (!href || !title) return '';
  const label = missionNextLabLaunchLabel(kind, index, total);
  const launchHref = missionNextLabPortalHref(moduleNumber, href);
  const entry = labId ? (progress || { complete: false, note: '' }) : null;
  // Verified labs have no manual toggle: the student completes the lab by
  // finishing its steps, and the card only reports that status.
  const gateHtml = labId && verified ? `<div class="mn-lab-gate mn-lab-gate--verified" role="status">
      <span class="mn-lab-gate-status${entry.complete ? ' is-complete' : ''}">${entry.complete ? '✓ Completed — all lab steps verified' : 'Not complete yet — finish every step in the lab'}</span>
    </div>` : labId ? `<div class="mn-lab-gate" data-mn-lab-gate="${esc(labId)}">
      ${requireNote ? `<textarea class="mn-lab-gate-note" data-mn-lab-note="${esc(labId)}" rows="2" maxlength="600" placeholder="Briefly note what you found in this lab…">${esc(entry.note || '')}</textarea>` : ''}
      <button type="button" class="mn-lab-gate-toggle${entry.complete ? ' is-complete' : ''}" data-mn-lab-toggle="${esc(labId)}" aria-pressed="${entry.complete ? 'true' : 'false'}">${entry.complete ? '✓ Marked complete' : 'Mark complete'}</button>
    </div>` : '';
  return `<div class="mn-lab-launch-wrap">
    <a class="mn-lab-launch-card mn-lab-launch-card--${esc(kind)}" href="${esc(launchHref)}">
      <span class="mn-lab-launch-eyebrow">${esc(label)}</span>
      <span class="mn-lab-launch-title">${esc(title)}</span>
      ${detail ? `<span class="mn-lab-launch-detail">${esc(detail)}</span>` : ''}
      <span class="mn-lab-launch-cta"><i class="ri-external-link-line" aria-hidden="true"></i> Launch lab</span>
    </a>
    ${gateHtml}
  </div>`;
}

/* Wraps one or more missionNextLabLaunchCard() cards for a single Guided or
 * Assessment section. `labs` is an array of { title, detail, href, labId?,
 * requireNote? } in display order; index/total numbering is derived from
 * array position. Pass `bucket` (the module's own labProgress state object)
 * so each card with a labId renders its current gated state; omit labId on
 * an entry to render a plain ungated launch card (legacy behavior). */
function missionNextLabLaunchGroup(moduleNumber, kind, labs, bucket) {
  const items = Array.isArray(labs) ? labs.filter((lab) => lab && lab.href && lab.title) : [];
  if (!items.length) return '';
  const total = items.length;
  return `<div class="mn-lab-launch-group mn-lab-launch-group--${esc(kind)}">${items
    .map((lab, i) => missionNextLabLaunchCard(moduleNumber, {
      kind, index: i + 1, total, title: lab.title, detail: lab.detail, href: lab.href,
      labId: lab.labId, requireNote: lab.requireNote, verified: lab.verified,
      progress: lab.labId ? missionNextLabProgressEntry(bucket, lab.labId) : null,
    }))
    .join('')}</div>`;
}

/* Wires every [data-mn-lab-toggle]/[data-mn-lab-note] control found under
 * `root` (a DOM node or selector) to `bucket` (the same plain object passed
 * to missionNextLabLaunchGroup). Call this once after each render inside the
 * module's own wire*() function. `onChange(labId, entry)` fires after every
 * toggle/note edit so the caller can re-run its own completion check and
 * persist state via its existing save() path — this function never saves or
 * re-renders anything itself. */
function wireMissionNextLabGating(root, bucket, onChange) {
  const scope = typeof root === 'string' ? document.querySelector(root) : root;
  if (!scope || !bucket) return;
  scope.querySelectorAll('[data-mn-lab-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-mn-lab-toggle');
      if (!id) return;
      if (!bucket[id]) bucket[id] = { complete: false, note: '' };
      bucket[id].complete = !bucket[id].complete;
      if (typeof onChange === 'function') onChange(id, bucket[id]);
    });
  });
  scope.querySelectorAll('[data-mn-lab-note]').forEach((ta) => {
    ta.addEventListener('input', () => {
      const id = ta.getAttribute('data-mn-lab-note');
      if (!id) return;
      if (!bucket[id]) bucket[id] = { complete: false, note: '' };
      bucket[id].note = ta.value;
      const { selectionStart, selectionEnd } = ta;
      if (typeof onChange === 'function') onChange(id, bucket[id]);
      // Callers save and re-render synchronously, which replaces this
      // textarea. Put focus and the caret back on its replacement so the
      // learner can keep typing.
      if (!ta.isConnected) {
        const next = document.querySelector(`[data-mn-lab-note="${CSS.escape(id)}"]`);
        if (next) {
          next.focus({ preventScroll: true });
          next.setSelectionRange(selectionStart, selectionEnd);
        }
      }
    });
  });
}

/* Shared topbar for every module-lab surface (IT Support, SOC Analyst,
 * Electrical, AI/ML — one 'view(user, program)' function per module, see
 * module-registry.js). Before this, each module hand-rolled its own
 * "<header class='mNN-topbar'>" with a brand mark and a "Course overview"
 * exit link only — no way back to the portal without the browser Back
 * button, no sign-out, no sense of how much of the program was done.
 * data-action="signout" is picked up by wireCommon() automatically (same
 * attribute the main header() button uses), so no extra wiring is needed
 * per module. */
/* Opt-in bar (options.variant 'hdesk-v2'), used by the Help Desk module pages:
 * the shared Academy top bar (academyTopbar) with Module Home and Curriculum Home. */
function moduleTopbar(user, program, options = {}) {
  if (options.variant === 'hdesk-v2') return academyTopbar(user, { program, moduleNumber: options.moduleNumber });
  const progress = programProgress(user, program);
  const backHref = options.backHref || `#/program/${program.slug}`;
  const backLabel = options.backLabel || 'Back to Modules';
  const contextTitle = moduleTopbarTitle(program, options);
  const who = user.username || user.name || 'student';
  const mi = HEADER_MENU_ITEM;
  // The bar's label reads the same done / total and percent the program page shows.
  const progressHtml = `<div class="flex flex-col gap-1 w-40 shrink-0" role="group" aria-label="Program progress: ${progress.done} of ${progress.total} modules, ${progress.percent}% complete">
          <div class="flex items-baseline justify-between gap-2 text-xs font-semibold text-gray-600 whitespace-nowrap"><span>Program ${progress.done} / ${progress.total}</span><span>${progress.percent}%</span></div>
          <div class="h-1.5 rounded-full bg-gray-100 overflow-hidden"><div class="h-full rounded-full bg-[#f97316]" style="width:${progress.percent}%"></div></div>
        </div>`;
  const menuInner = `
      <button type="button" data-message-instructor class="${mi}"><i class="ri-message-3-line" aria-hidden="true"></i> Message Instructor</button>
      <div class="px-4 py-2">${progressHtml}</div>
      ${headerMenuUserHtml(user, user.username || user.name || 'Student')}
      <button type="button" data-action="signout" class="${HEADER_MENU_SIGNOUT}">Sign Out</button>`;
  return `
  <header class="sticky top-0 z-[60] bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 py-2 lg:py-3 flex items-center justify-between gap-4">
      <div class="flex items-center gap-3 min-w-0 flex-1">
        <a href="${esc(backHref)}" class="flex items-center gap-1.5 text-gray-600 hover:text-[var(--mn-mission-blue-dark)] text-sm font-semibold transition-colors cursor-pointer shrink-0">
          <i class="ri-arrow-left-line" aria-hidden="true"></i> ${esc(backLabel)}
        </a>
        <span class="hidden sm:block w-px h-5 bg-gray-200 shrink-0"></span>
        <div class="hidden sm:flex items-center gap-2 min-w-0">
          <img src="assets/logo.png" alt="" class="h-6 w-auto shrink-0" />
          <span class="text-sm text-gray-600 truncate" aria-label="Current module: ${esc(contextTitle)}" title="${esc(contextTitle)}">${esc(contextTitle)}</span>
        </div>
      </div>
      <div class="hidden lg:flex items-center gap-4 shrink-0">
        <button type="button" data-message-instructor class="inline-flex items-center gap-1.5 text-[var(--mn-mission-blue-dark)] hover:bg-[#1F4E79]/8 text-sm font-semibold px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap cursor-pointer">
          <i class="ri-message-3-line text-sm" aria-hidden="true"></i> Message Instructor
        </button>
        ${progressHtml}
        <span class="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600 whitespace-nowrap" aria-label="Signed in as ${esc(who)}${accountNameText(user) ? ` (${esc(accountNameText(user))})` : ''}">
          <i class="ri-user-line text-sm" aria-hidden="true"></i>
          ${accountChipHtml(user.username || user.name || 'Student', user)}
        </span>
        <button data-action="signout" class="bg-[var(--mn-mission-blue)] hover:bg-[var(--mn-mission-blue-dark)] text-white text-sm font-semibold px-5 py-2 rounded-xl transition-colors whitespace-nowrap cursor-pointer">
          Sign Out
        </button>
      </div>
      ${headerMenuToggleHtml('mnt-topbar-menu')}
    </div>
    ${headerMenuPanelHtml('mnt-topbar-menu', 'Account menu', menuInner)}
  </header>`;
}

/* Module progress shell: a sticky sub-header showing current lesson, completed
 * sections, overall progress %, jump-to-section links, and a "Review Module"
 * button that toggles review mode (expands all collapsible sections).
 *
 * Usage:
 *   sections: array of {id, title, type, isComplete, scrollId}
 *   state: object with {reviewMode} flag
 *   options: {onReviewToggle: (newValue) => void}
 */
function moduleProgressShell(sections, state = {}, options = {}) {
  // Kept as the compatibility entry point for modules authored before the
  // three-stage course model. Every module navigation now uses the same
  // left rail instead of a separate horizontal progress strip.
  return moduleUnifiedNav(sections, state);
  /*
  if (!Array.isArray(sections) || !sections.length) return '';

  const reviewMode = state.reviewMode || false;
  const currentIndex = sections.findIndex((s) => !s.isComplete);
  const currentSection = currentIndex >= 0 ? sections[currentIndex] : sections[sections.length - 1];
  const completedCount = sections.filter((s) => s.isComplete).length;
  const overallPercent = Math.round((completedCount / sections.length) * 100);

  const typeIcon = {
    lecture: 'ri-book-open-line',
    quiz: 'ri-question-line',
    lab: 'ri-flask-line',
    review: 'ri-eye-line',
  };

  const typeLabel = {
    lecture: 'Learn It',
    quiz: 'Quiz',
    lab: 'Lab',
    review: 'Review',
  };

  return `
  <div class="mnav-shell">
    <div class="mnav-bar">
      <div class="mnav-progress">
        <span class="mnav-percent">${overallPercent}%</span>
        <span class="mnav-label">Module progress</span>
      </div>

      <div class="mnav-chips">
        ${sections.map((section) => {
          const isCurrentUncomplete = section === currentSection && !section.isComplete;
          const statusClass = section.isComplete
            ? 'mnav-chip-complete'
            : isCurrentUncomplete ? 'mnav-chip-current' : 'mnav-chip-locked';
          const isLocked = statusClass === 'mnav-chip-locked';
          return `<a href="#${esc(section.scrollId)}" class="mnav-chip ${statusClass}" title="${esc(section.title)}${isLocked ? ' (complete the current section first)' : ''}" data-mnav-chip-scroll="${esc(section.scrollId)}" aria-disabled="${isLocked}">
            <i class="${esc(typeIcon[section.type] || 'ri-file-line')}" aria-hidden="true"></i>
            <span>${esc(section.title)}</span>
            ${section.isComplete ? '<i class="ri-check-fill" aria-hidden="true"></i>' : ''}
          </a>`;
        }).join('')}
      </div>

      <div class="mnav-actions">
        <button class="mnav-review" type="button" data-mnav-review-toggle aria-pressed="${reviewMode}">
          <i class="ri-eye-${reviewMode ? 'off' : 'line'}" aria-hidden="true"></i>
          ${reviewMode ? 'Exit Review' : 'Review Module'}
        </button>
      </div>
    </div>
  </div>`;
  */
}

/* A module cannot opt out of the Academy learning rhythm.  Earlier module
 * files supplied their own arrays of navigation sections; when one forgot a
 * `review` entry, moduleUnifiedNav() silently omitted Prove It altogether.
 * Normalize the array at the shared boundary instead.  The two generated
 * rows point to common, real surfaces appended by module-registry.js.
 */
function standardModuleStageId(moduleKey, stage) {
  return `standard-${String(moduleKey || 'module').replace(/[^a-z0-9_-]/gi, '-')}-${stage}`;
}

function normalizeModuleStages(sections, state = {}) {
  // Generated stage sections (Foundations / Guided Lab / Assessment Lab) are
  // rendered by moduleAssessmentModule() with ids built from the module's
  // catalogue key (e.g. 'its-01'). Some modules pass a different rail key
  // (e.g. 'its01') for styling/state, so they can pass `stageKey` to make the
  // rail's links match the section ids. Without it, behavior is unchanged.
  const moduleKey = state.stageKey || state.moduleKey || 'module';
  const source = Array.isArray(sections) ? sections : [];
  const phaseFor = (section) => {
    if (section.phase) return section.phase;
    if (section.type === 'review') return 'prove';
    if (section.type === 'lab' || section.type === 'quiz') return 'practice';
    return 'learn';
  };
  const normalized = source.map((section) => ({ ...section, phase: phaseFor(section) }));

  // Capstones and skeleton modules sometimes start directly with an exercise.
  // Keep the first stage visible in those modules too, rather than making the
  // Academy's stated learning sequence depend on local authoring choices.
  if (!normalized.some((section) => section.phase === 'learn')) {
    normalized.unshift({
      id: 'standard-foundations', title: 'Foundations', type: 'lecture', phase: 'learn',
      isComplete: false, gated: false, standardStage: 'foundations',
      scrollId: standardModuleStageId(moduleKey, 'foundations'),
    });
  }

  // A course with no authored hands-on block still exposes the Guided Lab
  // contract and explains that the activity is pending authoring.  Published
  // courses already have one or more real labs, so no duplicate is added.
  if (!normalized.some((section) => section.phase === 'practice')) {
    normalized.push({
      id: 'standard-guided-lab', title: 'Guided Lab', type: 'lab', phase: 'practice',
      isComplete: false, gated: false, standardStage: 'guided',
      scrollId: standardModuleStageId(moduleKey, 'guided-lab'),
    });
  }

  // Make the independent assessment explicit unless the module already
  // authored an Assessment Lab of its own (e.g. Module 01's case console).
  // Other review-phase sections, such as a Module Review, do not replace the
  // assessment surface and must retain the generic fallback.
  if (!normalized.some((section) => section.title === 'Assessment Lab')) {
    normalized.push({
      id: 'standard-assessment-module', title: 'Assessment Lab', type: 'review', phase: 'prove',
      isComplete: false, gated: false, standardStage: 'assessment',
      scrollId: standardModuleStageId(moduleKey, 'assessment-module'),
    });
  }
  return normalized;
}

// The Academy rail is the shared Prove It status surface. Keep its state
// anchored to the same durable attempt rows used by the student and faculty
// review views, rather than to a module's optimistic/local completion flag.
const ACADEMY_PROVE_IT_KEYS_BY_MODULE = {
  'soc-01': ['lab-soc-escalation'],
  'soc-02': ['lab-identity-investigation'],
  'soc-03': ['lab-siem-triage'],
  'soc-04': ['lab-detection-rule'],
  'soc-05': ['lab-endpoint-investigation'],
  'soc-06': ['lab-threat-hunt-independent'],
  'soc-07': ['lab-email-triage', 'lab-network-investigation', 'lab-network-email-independent'],
  'soc-08': ['lab-vuln-prioritization', 'lab-vuln-queue'],
  'soc-09': ['lab-active-incident'],
  'soc-10': ['lab-attack-mapping'],
  'soc-11': ['lab-exec-report'],
  'soc-12': ['lab-capstone'],
};

// The durable-review rail and summary are SOC-only. Other tracks (Help Desk
// sets its own reviewState in itsLabRail) keep their existing rail.
function academyProveItReviewApplies(moduleKey) {
  return Object.prototype.hasOwnProperty.call(ACADEMY_PROVE_IT_KEYS_BY_MODULE, moduleKey);
}

function academyProveItReviewState(user, program, moduleKey) {
  const registeredKeys = user?.requiredLabsByModuleKey?.[moduleKey];
  const labKeys = ACADEMY_PROVE_IT_KEYS_BY_MODULE[moduleKey]
    || (registeredKeys?.length ? registeredKeys : null)
    || (typeof programLabs === 'function' ? programLabs(program).filter((lab) => lab.module === moduleKey && lab.optional !== true && lab.phase !== 'practice').map((lab) => lab.key) : []);
  const attempts = (labKeys || []).map((key) => (user?.latestLabAttemptByKey || {})[key]).filter((attempt) => attempt?.completedAt && !attempt.supersededAt);
  if (!attempts.length) {
    const verified = user?.remoteVerifiedModuleProgress?.[moduleKey] === true;
    return { state: verified ? 'approved' : '', complete: verified, label: '' };
  }
  if (attempts.some((attempt) => !attempt.reviewedAt && !attempt.redoRequested)) return { state: 'review', complete: false, label: 'In review' };
  if (attempts.some((attempt) => attempt.redoRequested)) return { state: 'returned', complete: false, label: 'Returned' };
  if (attempts.some((attempt) => attempt.belowPass)) return { state: 'approved-below-pass', complete: false, label: 'Approved below pass' };
  return { state: 'approved', complete: true, label: 'Approved' };
}

function applyAcademyProveItReviewState(sections, state = {}) {
  const context = typeof activeModuleRenderContext === 'function' ? activeModuleRenderContext() : null;
  const moduleKey = context?.def?.moduleKey || state.stageKey || state.moduleKey;
  if (!moduleKey || !context?.user || !academyProveItReviewApplies(moduleKey)) return sections;
  const review = academyProveItReviewState(context.user, context.program, moduleKey);
  const applyRow = (section) => {
    const isProveItRow = section.phase === 'prove'
      || section.title === 'Assessment Lab'
      || section.title === 'Module Review';
    const row = Array.isArray(section.items) ? { ...section, items: section.items.map(applyRow) } : section;
    if (!isProveItRow || section.supplemental) return row;
    return { ...row, isComplete: review.complete, reviewState: review.state, reviewLabel: review.label };
  };
  return sections.map(applyRow);
}

function academyProveItReviewSummaryHtml(html, user, program, moduleKey) {
  if (!academyProveItReviewApplies(moduleKey)) return html;
  const review = academyProveItReviewState(user, program, moduleKey);
  if (!review.state) return html;
  const label = review.label || (review.complete ? 'Approved' : 'In review');
  return html.replace(/(<dt\b[^>]*>\s*Assessment Lab\s*<\/dt>\s*<dd\b[^>]*>)[\s\S]*?(<\/dd>)/i,
    (_match, opening, closing) => `${opening.replace(/<dd\b/i, `<dd data-prove-review-state="${esc(review.state)}"`)}${esc(label)}${closing}`);
}

function moduleAssessmentState(moduleKey, user) {
  const labId = `academy-assessment-${moduleKey}`;
  return LabRuntime.load(labId, user, { rationale: '', submittedAt: '', attempts: 0 });
}

function moduleAssessmentLabKey(moduleKey) {
  return `${moduleKey}-assessment-module`;
}

// The box's review status comes only from the student's newest attempt on
// the server (user.latestLabAttemptByKey, loaded at sign-in), never from
// browser storage, so clearing site data or another browser can't unlock it.
// 'open' (none yet), 'pending', 'returned' (one new submission) or 'approved'.
function moduleAssessmentReviewStatus(attempt) {
  if (!attempt || !attempt.completedAt) return 'open';
  if (attempt.redoRequested === true) return 'returned';
  return attempt.reviewedAt ? 'approved' : 'pending';
}

const MODULE_ASSESSMENT_LOCKED_TEXT = {
  pending: 'Submitted. Your assessment is waiting for instructor review.',
  approved: 'Approved by your instructor.',
};

// Rationale already stored as an artifact for a submission whose lab attempt
// then failed, so a retry with the same text doesn't store it twice.
const moduleAssessmentStoredArtifacts = new Map();

// Reads the student's newest attempt for this box from the server into
// user.latestLabAttemptByKey and returns its review status, or null when the
// read fails.
async function refreshModuleAssessmentStatus(user, labKey) {
  try {
    const { data, error } = await mntSupabase.from('lab_attempts')
      .select('completed_at, reviewed_at, redo_requested')
      .eq('user_id', user.userId)
      .eq('track_code', user.trackCode)
      .eq('lab_key', labKey)
      .not('completed_at', 'is', null)
      .order('completed_at', { ascending: false })
      .limit(1);
    if (error) throw error;
    const latest = data && data[0];
    if (latest) {
      user.latestLabAttemptByKey = { ...(user.latestLabAttemptByKey || {}), [labKey]: {
        completedAt: latest.completed_at, reviewedAt: latest.reviewed_at || null, redoRequested: latest.redo_requested === true, supersededAt: null,
      } };
    }
    return moduleAssessmentReviewStatus(user.latestLabAttemptByKey && user.latestLabAttemptByKey[labKey]);
  } catch (err) {
    console.error('Assessment Lab: could not check the latest attempt', labKey, err);
    return null;
  }
}

/* Saves one Assessment Lab submission: the artifact first, the lab attempt
 * last, so an instructor's queue never holds an attempt without its saved
 * work. Both save helpers return a falsy value instead of throwing, so each
 * result is checked. Re-reads the newest attempt first: the sign-in copy can
 * be stale (another tab or browser, or a reply lost after an insert landed).
 * The database's one-pending rule refuses a second waiting attempt from a
 * concurrent tab; a refused save re-reads so that tab shows it waiting.
 * Resolves { ok, status }: ok only when both rows were stored. */
async function submitModuleAssessment(user, { moduleKey, programSlug, rationale, attempt }) {
  if (!user || !user.userId || !user.trackCode) return { ok: false, status: 'open' };
  const labKey = moduleAssessmentLabKey(moduleKey);
  const current = await refreshModuleAssessmentStatus(user, labKey);
  if (!current) return { ok: false, status: 'open' };
  if (current === 'pending' || current === 'approved') return { ok: false, status: current };

  const storedKey = `${user.userId}|${labKey}`;
  if (moduleAssessmentStoredArtifacts.get(storedKey) !== rationale) {
    const artifact = await persistPortfolioArtifact(user, {
      moduleKey, labKey, kind: 'module_assessment',
      title: `${programSlug} ${moduleKey} Assessment Lab`, content: rationale,
      rubricVersion: 'academy-module-assessment-v1', scoringEngineVersion: 'instructor-review-v1',
    });
    if (!artifact) return { ok: false, status: current };
    moduleAssessmentStoredArtifacts.set(storedKey, rationale);
  }
  // 'submitted' puts the attempt in the instructor's Lab Attempts queue; it
  // never completes the module (this key is not in course_module_labs).
  const saved = await recordLabAttempt(user, labKey, {
    state: 'submitted', score: null,
    result: { rationale, attested: true, attempt, assessmentType: 'instructor_review' },
  });
  if (!saved) {
    const after = await refreshModuleAssessmentStatus(user, labKey);
    return { ok: false, status: after === 'pending' || after === 'approved' ? after : current };
  }
  moduleAssessmentStoredArtifacts.delete(storedKey);
  user.latestLabAttemptByKey = { ...(user.latestLabAttemptByKey || {}), [labKey]: {
    completedAt: new Date().toISOString(), reviewedAt: null, redoRequested: false, supersededAt: null,
  } };
  return { ok: true, status: 'pending' };
}

/* The common Prove It surface is intentionally a reviewable artifact rather
 * than another completion checkbox.  Module authors can (and do) add richer,
 * domain-specific scored exercises above it; this guarantees that every
 * module still has one named Assessment Lab with a durable submission.
 */
function moduleAssessmentModule(user, program, moduleKey, options = {}) {
  const module = program?.modules?.[moduleKey] || {};
  const assessmentId = standardModuleStageId(moduleKey, 'assessment-module');
  const guidedId = standardModuleStageId(moduleKey, 'guided-lab');
  const foundationsId = standardModuleStageId(moduleKey, 'foundations');
  const state = moduleAssessmentState(moduleKey, user);
  const labKey = moduleAssessmentLabKey(moduleKey);
  const reviewStatus = moduleAssessmentReviewStatus(((user && user.latestLabAttemptByKey) || {})[labKey]);
  const locked = reviewStatus === 'pending' || reviewStatus === 'approved';
  const returnNotes = reviewStatus === 'returned' ? (((user && user.openLabRedoFeedbackByLabKey) || {})[labKey] || []) : [];
  const pill = {
    open: ['bg-amber-100 text-amber-800', 'Assessment required'],
    pending: ['bg-amber-100 text-amber-800', 'Waiting for review'],
    returned: ['bg-red-100 text-red-800', 'Returned for revision'],
    approved: ['bg-emerald-100 text-emerald-800', 'Approved'],
  }[reviewStatus];
  const objective = Array.isArray(module.objectives) && module.objectives[0]
    ? module.objectives[0]
    : `Apply the module skill in ${module.title || 'this module'}.`;
  const foundations = options.needsFoundations ? `<section id="${esc(foundationsId)}" class="max-w-5xl mx-auto mt-8 px-6" aria-labelledby="${esc(foundationsId)}-title">
    <div class="rounded-2xl border border-indigo-200 bg-indigo-50 p-6">
      <p class="text-xs font-bold uppercase tracking-[.16em] text-indigo-800">Learn It · Foundations</p>
      <h2 id="${esc(foundationsId)}-title" class="mt-2 text-xl font-bold text-[var(--mn-mission-blue-dark)]">Foundations</h2>
      <p class="mt-2 text-sm leading-6 text-slate-700">Before attempting the independent work, review the module objective and the evidence standards below. This foundation keeps even a capstone or in-development module on the same Learn It → Practice It → Prove It path.</p>
    </div>
  </section>` : '';
  const guidedLab = options.needsGuidedLab ? `<section id="${esc(guidedId)}" class="max-w-5xl mx-auto mt-8 px-6" aria-labelledby="${esc(guidedId)}-title">
    <div class="rounded-2xl border border-sky-200 bg-sky-50 p-6">
      <p class="text-xs font-bold uppercase tracking-[.16em] text-sky-800">Practice It · Guided Lab</p>
      <h2 id="${esc(guidedId)}-title" class="mt-2 text-xl font-bold text-[var(--mn-mission-blue-dark)]">Guided Lab</h2>
      <p class="mt-2 text-sm leading-6 text-slate-700">The guided activity for this module is being authored. Its place in the learning sequence is reserved before the independent Assessment Lab so learners never lose the Learn It → Practice It → Prove It path.</p>
    </div>
  </section>` : '';
  return `${foundations}${guidedLab}<section id="${esc(assessmentId)}" class="max-w-5xl mx-auto my-8 px-6" aria-labelledby="${esc(assessmentId)}-title">
    <div class="rounded-2xl border-2 border-[var(--mn-mission-blue-dark)] bg-white p-6 shadow-sm">
      <div class="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p class="text-xs font-bold uppercase tracking-[.16em] text-[var(--mn-mission-blue-dark)]">Prove It · Assessment Lab</p>
          <h2 id="${esc(assessmentId)}-title" class="mt-2 text-2xl font-bold text-[var(--mn-mission-blue-dark)]">Independent evidence submission</h2>
          <p class="mt-2 max-w-3xl text-sm leading-6 text-slate-600">Use evidence from the Guided Lab to explain your independent decision. This submission is retained as an instructor-reviewable assessment artifact; it is not practice work.</p>
        </div>
        <span class="rounded-full ${pill[0]} px-3 py-1 text-xs font-bold" data-module-assessment-pill>${pill[1]}</span>
      </div>
      <div class="mt-5 rounded-xl bg-slate-50 p-4 text-sm text-slate-700"><strong class="text-[var(--mn-mission-blue-dark)]">Assessment focus:</strong> ${esc(objective)}</div>
      ${reviewStatus === 'returned' ? `<div class="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900" data-module-assessment-returned>
        <strong>Your instructor returned this assessment.</strong> Revise your rationale and submit it once more.
        ${returnNotes.length ? `<ul class="mt-2 list-disc space-y-1 pl-5">${returnNotes.map((note) => `<li>${note.item_label ? `<strong>${esc(note.item_label)}:</strong> ` : ''}${esc(note.comment)}</li>`).join('')}</ul>` : ''}
      </div>` : ''}
      ${locked ? `<p class="mt-5 text-sm font-semibold text-[var(--mn-mission-blue-dark)]" data-module-assessment-status aria-live="polite">${MODULE_ASSESSMENT_LOCKED_TEXT[reviewStatus]}</p>` : `<form class="mt-5 space-y-4" data-module-assessment-form data-module-key="${esc(moduleKey)}" data-program-slug="${esc(program.slug)}">
        <label class="block text-sm font-semibold text-[var(--mn-mission-blue-dark)]" for="${esc(assessmentId)}-rationale">Evidence-backed rationale
          <textarea id="${esc(assessmentId)}-rationale" name="rationale" required minlength="120" rows="5" class="mt-2 w-full rounded-xl border border-slate-300 p-3 font-normal text-slate-800" placeholder="State the evidence you used, the decision you made, and why that decision is appropriately scoped.">${esc(state.rationale || '')}</textarea>
        </label>
        <label class="flex items-start gap-3 text-sm text-slate-700"><input name="attestation" required type="checkbox" class="mt-1" /><span>This is my independent work and the rationale is supported by the module evidence.</span></label>
        <div class="flex flex-wrap items-center gap-3"><button type="submit" class="rounded-xl bg-[var(--mn-mission-blue)] px-5 py-2.5 text-sm font-bold text-white hover:bg-[var(--mn-mission-blue-dark)] disabled:cursor-not-allowed disabled:opacity-50">${reviewStatus === 'returned' ? 'Resubmit assessment' : 'Submit assessment for review'}</button><p class="text-sm text-slate-600" data-module-assessment-status aria-live="polite">A rationale of at least 120 characters and your attestation are required.</p></div>
      </form>`}
    </div>
  </section>`;
}

/* Module quick-nav rail: a persistent left sidebar on desktop, or a toggle drawer on mobile,
 * showing all lessons and labs with their completion status. Allows jump-to-lesson navigation.
 *
 * Usage:
 *   items: array of {id, title, kind, isComplete, scrollId, lessonNumber?}
 *   state: object with {moduleKey} for styling scope
 * Returns HTML for the rail container and the toggle button.
 */
function moduleQuickNavRail(items, state = {}) {
  if (!Array.isArray(items) || !items.length) return '';

  const moduleKey = state.moduleKey || 'm01';
  const navStatuses = moduleNavStatuses(items);

  const railItemHtml = items.map((item, index) => {
    const nav = navStatuses[index];
    const statusClass = nav.statusClass;

    const icon = item.kind === 'lab' ? 'ri-flask-line'
      : item.kind === 'quiz' ? 'ri-question-line'
      : 'ri-book-open-line';

    const label = item.kind === 'lab' ? 'Lab'
      : item.kind === 'quiz' ? 'Quiz'
      : (item.lessonNumber ? `Lesson ${String(item.lessonNumber).padStart(2, '0')}` : 'Lesson');

    return `<li><a href="#${esc(item.scrollId)}" class="mquick-nav-link ${statusClass}" data-mquick-nav-scroll="${esc(item.scrollId)}" title="${esc(item.title)}" ${moduleNavLockAttrs(nav)}>
      <i class="${esc(icon)}" aria-hidden="true"></i>
      <span class="mquick-nav-label">${esc(item.title)}</span>
      ${nav.locked ? '<i class="ri-lock-line mnav-lock-icon" aria-hidden="true"></i>' : ''}
      ${item.isComplete ? '<i class="ri-check-fill" aria-hidden="true"></i>' : ''}
    </a></li>`;
  }).join('');

  return `<aside class="mquick-nav-rail" data-mquick-nav-rail="${moduleKey}" aria-label="Module navigation">
    <button class="mquick-nav-toggle" type="button" data-mquick-nav-toggle aria-label="Toggle navigation" aria-expanded="false" aria-controls="mquick-nav-drawer">
      <i class="ri-menu-line" aria-hidden="true"></i>
    </button>
    <nav class="mquick-nav-drawer" id="mquick-nav-drawer" hidden>
      <ul class="mquick-nav-list">
        ${railItemHtml}
      </ul>
    </nav>
  </aside>`;
}

/* Per-row sequencing policy shared by every rail renderer.  A row is locked
 * only when it is unfinished AND an earlier "blocking" row is unfinished.
 * Blocking rows are gated rows that are neither complete nor in instructor
 * hands (reviewState 'review' = submitted/awaiting review, 'returned' =
 * sent back for remediation) and are not Assessment Labs: faculty review
 * owns an assessment's outcome, so it never gates what follows it, and a
 * returned or pending assessment stays openable (it is 'current', not
 * locked, once the lessons and labs before it are done).  Ungated rows are
 * never locked.  Locked state, aria-disabled, title and click behavior all
 * read the same {locked, reason, target} result.
 */
function moduleNavStatuses(rows, titleOf = (row) => row.title) {
  const gated = (row) => row.gated !== false;
  const isAssessment = (row) => row.standardStage === 'assessment' || row.title === 'Assessment Lab';
  const inReview = (row) => row.reviewState === 'review' || row.reviewState === 'returned';
  // A row marked nonBlocking (the Help Desk "Readings" row) shows its own
  // state but never holds up a later row and is never locked itself.
  const blockerIndex = rows.findIndex((row) => gated(row) && !row.isComplete && !row.nonBlocking && !inReview(row) && !isAssessment(row));
  const blocker = rows[blockerIndex];
  return rows.map((row, index) => {
    if (!gated(row)) return { statusClass: 'munified-row-ungated', locked: false };
    // Only rows labelled by applyAcademyProveItReviewState (SOC) take these.
    if (row.reviewLabel && row.reviewState === 'review') return { statusClass: 'mnav-chip-review', locked: false };
    if (row.reviewLabel && row.reviewState === 'returned') return { statusClass: 'mnav-chip-returned', locked: false };
    if (row.reviewLabel && row.reviewState === 'approved-below-pass') return { statusClass: 'mnav-chip-review', locked: false };
    if (row.isComplete) return { statusClass: 'mnav-chip-complete', locked: false };
    // Not "current" either, so the rail's open group stays on the student's real next row.
    if (row.nonBlocking) return { statusClass: 'munified-row-ungated', locked: false };
    if (blockerIndex >= 0 && blockerIndex < index) {
      // Help Desk Module 1's Prove It: recommended after Practice It, never
      // locked behind it. It still counts toward the rail's percent.
      if (row.neverLocked) return { statusClass: 'munified-row-ungated', locked: false };
      return { statusClass: 'mnav-chip-locked', locked: true, reason: titleOf(blocker), target: blocker.scrollId };
    }
    return { statusClass: 'mnav-chip-current', locked: false };
  });
}

// aria-disabled plus the data the click handler reads to explain the lock.
function moduleNavLockAttrs(nav) {
  return nav.locked
    ? `aria-disabled="true" data-mnav-locked-reason="${esc(nav.reason)}" data-mnav-locked-target="${esc(nav.target)}"`
    : 'aria-disabled="false"';
}

/* Merged replacement for moduleProgressShell() + moduleQuickNavRail(), used
 * together on every prior module. Owner feedback live-testing Module 01,
 * 2026-09-16: the horizontal progress bar duplicated the left rail's job
 * and cost a full screen's worth of vertical space. This folds both into
 * one vertical panel: overall percent + review toggle at the top, then
 * every section in reading order as one row each; a section with granular
 * sub-items (Foundations' 9 lessons, Guided Labs' 2 labs) nests them in a
 * slide-out sublist behind its own arrow, closed by default except the
 * current section.
 *
 * Reference implementation only — built and verified on Module 01. Not yet
 * rolled out to modules 2-12 or other tracks; see
 * docs/workstreams/module-completion-integrity/BRIEF.md's sibling rollout doc before
 * replicating (that doc is completion-logic, not this nav — a matching nav
 * rollout doc should point here the same way).
 *
 * Usage:
 *   sections: same shape moduleProgressShell() took, plus optional
 *     `items` (the moduleQuickNavRail() item shape) and `gated` (default
 *     true — set false for read-only sections with no completion state of
 *     their own, e.g. explanatory content between exercises; ungated rows
 *     are always clickable and never count toward the lock chain).
 *   state: {moduleKey, reviewMode}
 *
 * Which group starts expanded is recomputed fresh every full render (the
 * section containing the student's current position) — a click on a
 * group's own arrow toggles it directly in the DOM afterward (see
 * wireModuleQuickNavRail()) without needing that choice fed back in here,
 * the same way the mobile drawer toggle already works statelessly.
 */
function moduleUnifiedNav(sections, state = {}) {
  sections = applyAcademyProveItReviewState(normalizeModuleStages(sections, state), state);
  if (!sections.length) return '';

  const moduleKey = state.moduleKey || 'm01';
  const hasGeneratedFoundations = sections.some((section) => section.standardStage === 'foundations');
  const hasGeneratedGuidedLab = sections.some((section) => section.standardStage === 'guided');
  const hasGeneratedAssessment = sections.some((section) => section.standardStage === 'assessment');
  const reviewMode = state.reviewMode || false;

  // Display title for a row; also what a locked row's message names. A row's
  // own `navTitle` wins (Help Desk Module 1 numbers its two Practice It labs).
  const navTitleFor = (section) => section.navTitle ? section.navTitle
    : section.standardStage === 'assessment'
    ? 'Assessment Lab'
    : section.standardStage === 'guided'
      ? 'Guided Lab'
      // The item inside Practice It has one Academy-wide name.  Individual
      // lab titles remain on the destination surface, but the rail never
      // alternates among Module Lab, Hands-On Lab, walkthrough, etc.
      : section.phase === 'practice' && section.type === 'lab'
        ? 'Guided Lab'
        : section.title;
  const sectionNav = moduleNavStatuses(sections, navTitleFor);
  const gatedSections = sections.filter((s) => s.gated !== false);
  const currentGatedSection = sections.find((s, i) => sectionNav[i].statusClass === 'mnav-chip-current') || gatedSections[gatedSections.length - 1];
  const completedCount = gatedSections.filter((s) => s.isComplete).length;
  const overallPercent = gatedSections.length ? Math.round((completedCount / gatedSections.length) * 100) : 0;

  const typeIcon = {
    lecture: 'ri-book-open-line',
    quiz: 'ri-question-line',
    lab: 'ri-flask-line',
    review: 'ri-eye-line',
    read: 'ri-article-line',
  };

  // Supplemental sections (e.g. Sources & Further Reading) are reference
  // material, not module work — they sit below the Learn/Practice/Prove
  // phases rather than being grouped inside one of them.
  const supplementalSections = sections.filter((section) => section.supplemental === true);
  const phaseFor = (section) => section.phase || 'learn';
  const phases = [
    { id: 'learn', title: 'Learn It', icon: 'ri-book-open-line' },
    { id: 'practice', title: 'Practice It', icon: 'ri-tools-line' },
    { id: 'prove', title: 'Prove It', icon: 'ri-award-line' },
  ].map((phase) => ({ ...phase, sections: sections.filter((section) => !section.supplemental && phaseFor(section) === phase.id) }));

  const sectionRow = (section) => {
    const isGated = section.gated !== false;
    const nav = sectionNav[sections.indexOf(section)];
    const statusClass = nav.statusClass;

    const items = Array.isArray(section.items) ? section.items : null;
    const hasChildren = !!(items && items.length);
    const childNav = hasChildren ? moduleNavStatuses(items) : [];
    const childComplete = hasChildren ? items.filter((item) => item.isComplete).length : 0;
    const groupId = `munified-group-${esc(section.id)}`;
    const isOpen = hasChildren && section === currentGatedSection;

    const navTitle = navTitleFor(section);
    const rowHtml = `<a href="#${esc(section.scrollId)}" class="munified-row ${statusClass}" data-mnav-chip-scroll="${esc(section.scrollId)}" title="${esc(navTitle)}" ${moduleNavLockAttrs(nav)}>
      <i class="${esc(typeIcon[section.type] || 'ri-file-line')}" aria-hidden="true"></i>
      <span class="munified-row-label">${esc(navTitle)}</span>
      ${hasChildren ? `<span class="munified-row-sub">${childComplete}/${items.length}</span>` : ''}
      ${!hasChildren && (section.reviewLabel || (!section.isComplete && section.reviewState)) ? `<span class="munified-row-sub">${esc(section.reviewLabel || (section.reviewState === 'returned' ? 'Returned' : 'In review'))}</span>` : ''}
      ${!hasChildren && section.isComplete && section.doneLabel && !section.reviewLabel ? `<span class="munified-row-sub">${esc(section.doneLabel)}</span>` : ''}
      ${nav.locked ? '<i class="ri-lock-line mnav-lock-icon" aria-hidden="true"></i>' : ''}
      ${isGated && section.isComplete ? '<i class="ri-check-fill" aria-hidden="true"></i>' : ''}
    </a>`;

    const toggleHtml = hasChildren
      ? `<button class="munified-group-toggle" type="button" data-munified-group-toggle data-munified-group-key="${esc(section.id)}" aria-expanded="${isOpen}" aria-controls="${groupId}" aria-label="${isOpen ? 'Collapse' : 'Expand'} ${esc(section.title)}">
          <i class="ri-arrow-down-s-line" aria-hidden="true"></i>
        </button>`
      : '';

    const childrenHtml = hasChildren
      ? `<ul class="mquick-nav-list munified-group-body" id="${groupId}" ${isOpen ? '' : 'hidden'}>
          ${items.map((item, itemIndex) => {
            const itemNav = childNav[itemIndex];
            const itemStatusClass = itemNav.statusClass;
            const itemIcon = item.kind === 'lab' ? 'ri-flask-line' : item.kind === 'quiz' ? 'ri-question-line' : 'ri-book-open-line';
            return `<li><a href="#${esc(item.scrollId)}" class="mquick-nav-link munified-child-link ${itemStatusClass}" data-mquick-nav-scroll="${esc(item.scrollId)}" title="${esc(item.title)}" ${moduleNavLockAttrs(itemNav)}>
              <i class="${esc(itemIcon)}" aria-hidden="true"></i>
              <span class="mquick-nav-label">${esc(item.title)}</span>
              ${itemNav.locked ? '<i class="ri-lock-line mnav-lock-icon" aria-hidden="true"></i>' : ''}
              ${item.isComplete ? '<i class="ri-check-fill" aria-hidden="true"></i>' : ''}
            </a></li>`;
          }).join('')}
        </ul>`
      : '';

    return `<li class="munified-section">
      <div class="munified-group-row">${rowHtml}${toggleHtml}</div>
      ${childrenHtml}
    </li>`;
  };

  const rowsHtml = phases.filter((phase) => phase.sections.length).map((phase) => {
    const phaseId = `munified-phase-${esc(moduleKey)}-${phase.id}`;
    const phaseContainsCurrent = phase.sections.includes(currentGatedSection);
    // Keep the student's active stage open; Learn It is also open initially
    // so first-time learners see where the course starts.
    const isOpen = phaseContainsCurrent || phase.id === 'learn';
    return `<li class="munified-group munified-phase">
      <div class="munified-phase-row">
        <i class="${phase.icon}" aria-hidden="true"></i>
        <span class="munified-phase-label">${phase.title}</span>
        <button class="munified-group-toggle" type="button" data-munified-group-toggle data-munified-group-key="${phase.id}" aria-expanded="${isOpen}" aria-controls="${phaseId}" aria-label="${isOpen ? 'Collapse' : 'Expand'} ${phase.title}">
          <i class="ri-arrow-down-s-line" aria-hidden="true"></i>
        </button>
      </div>
      <ul class="mquick-nav-list munified-phase-body${isOpen ? '' : ' is-collapsed'}" id="${phaseId}" aria-hidden="${!isOpen}">
        ${phase.sections.map(sectionRow).join('')}
      </ul>
    </li>`;
  }).join('');

  return `<aside class="mquick-nav-rail munified-nav" data-mquick-nav-rail="${moduleKey}" data-standard-foundations="${hasGeneratedFoundations}" data-standard-guided="${hasGeneratedGuidedLab}" data-standard-assessment="${hasGeneratedAssessment}" aria-label="Module navigation">
    <button class="mquick-nav-toggle" type="button" data-mquick-nav-toggle aria-label="Toggle navigation" aria-expanded="false" aria-controls="mquick-nav-drawer">
      <i class="ri-menu-line" aria-hidden="true"></i>
    </button>
    <nav class="mquick-nav-drawer" id="mquick-nav-drawer" hidden>
      <div class="munified-header">
        <span class="munified-percent">${overallPercent}%</span>
        <span class="munified-label">Module progress</span>
        <button class="mnav-review" type="button" data-mnav-review-toggle aria-pressed="${reviewMode}">
          <i class="ri-eye-${reviewMode ? 'off' : 'line'}" aria-hidden="true"></i>
          ${reviewMode ? 'Exit Review' : 'Review'}
        </button>
      </div>
      <ul class="mquick-nav-list munified-groups">
        ${rowsHtml}
      </ul>
      <div class="munified-lock-msg" data-mnav-lock-msg role="status" aria-live="polite"></div>
    </nav>
    ${supplementalSections.length ? `<div class="munified-supplemental" id="munified-supplemental-panel" hidden>
      <div class="munified-supplemental-row">
        <i class="ri-book-open-line" aria-hidden="true"></i>
        <span class="munified-phase-label">Reference</span>
      </div>
      <ul class="mquick-nav-list munified-phase-body">
        ${supplementalSections.map(sectionRow).join('')}
      </ul>
    </div>` : ''}
  </aside>`;
}

/* Reusable Further Reading / Sources block: renders a compact list of authoritative
 * citations supporting the lesson content. Each source is an object with:
 *   {title, org, url, note}
 * where title and note are HTML-escaped, and URL is used as-is.
 *
 * Usage:
 *   moduleSourcesBlock([
 *     {title: 'Zero Trust Architecture', org: 'NIST', url: 'https://...', note: 'Foundational reference'},
 *     ...
 *   ])
 */
function moduleSourcesBlock(sources) {
  if (!Array.isArray(sources) || !sources.length) return '';
  return `
    <div class="msources-block">
      <h3 class="msources-title">Further Reading</h3>
      <ul class="msources-list">
        ${sources.map((source) => `
          <li class="msources-item">
            <a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer" class="msources-link">
              <span class="msources-title-text">${esc(source.title)}</span>
              <span class="msources-org">${esc(source.org)}</span>
            </a>
            ${source.note ? `<p class="msources-note">${esc(source.note)}</p>` : ''}
          </li>
        `).join('')}
      </ul>
    </div>
  `;
}

function footer() {
  return `
  <footer class="border-t border-gray-100 py-10 px-8 mt-20">
    <div class="max-w-7xl mx-auto text-center">
      <p class="text-gray-600 text-xs">
        © Mission Next Technical Academy. All rights reserved. <span aria-label="Portal version">v${esc(PORTAL_RELEASE.version)}</span>
      </p>
    </div>
  </footer>`;
}

/* ------------------------------------------------------------- login view */

function viewLogin() {
  return `
  <div class="min-h-screen grid grid-cols-1 lg:grid-cols-2">

    <!-- brand panel -->
    <div class="relative hidden lg:flex flex-col justify-between p-12 overflow-hidden"
         style="background: linear-gradient(135deg, #0a1628 0%, #123754 45%, #0f2440 100%)">
      <div class="absolute -top-32 -right-32 w-[520px] h-[520px] rounded-full opacity-20 pointer-events-none"
           style="background: radial-gradient(circle, #f97316 0%, transparent 70%)"></div>
      <div class="absolute -bottom-40 -left-40 w-[600px] h-[600px] rounded-full opacity-15 pointer-events-none"
           style="background: radial-gradient(circle, #60a5fa 0%, transparent 65%)"></div>
      <div class="mnt-stars"></div>

      <!-- The wordmark is dark navy, so it needs inverting to read on the dark
           panel. brightness-0 invert renders it solid white. -->
      <div class="relative z-10">
        <img src="assets/logo.png" alt="Mission Next Technical Academy"
             class="h-16 w-auto brightness-0 invert opacity-95" />
      </div>
      <div class="relative z-10 max-w-md">
        <div class="inline-flex items-center gap-2 bg-white/10 text-white/80 text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-widest mb-6 border border-white/15">
          <span class="w-1.5 h-1.5 rounded-full bg-[#f97316]"></span>Student Portal
        </div>
        <h1 class="text-3xl font-bold text-white mb-4 leading-tight">Pick up where you left off.</h1>
        <div class="w-12 h-1 bg-[#f97316] rounded-full mb-6"></div>
        <p class="text-white/55 text-base leading-relaxed">
          Your programs, curriculum, hands-on labs, and capstone progress — all in one place.
        </p>
      </div>
      <div class="relative z-10 text-white/40 text-xs">© Mission Next Technical Academy <span aria-label="Portal version">v${esc(PORTAL_RELEASE.version)}</span></div>
    </div>

    <!-- form panel -->
    <div class="flex items-center justify-center p-8 lg:p-12">
      <div class="w-full max-w-md">
        <img src="assets/logo.png" alt="Mission Next Technical Academy" class="h-12 w-auto mb-10 lg:hidden" />

        <p class="hidden lg:block text-[var(--mn-mission-blue)] text-xs font-semibold uppercase tracking-widest mb-1.5">Mission Next</p>
        <h2 class="text-3xl font-bold text-[var(--mn-mission-blue-dark)] mb-4">Sign in</h2>
        <div class="w-12 h-1 bg-[#f97316] rounded-full mb-8"></div>

        <style>#login-error-text:not(:empty) { margin-top: 0.5rem; }</style>
        <form id="login-form" class="flex flex-col gap-5" novalidate>
          <div>
            <label for="email" class="block text-sm font-medium text-[var(--mn-mission-blue-dark)] mb-1.5">Username</label>
            <input id="email" name="email" type="text" autocomplete="username" required
                   class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 placeholder:text-gray-600
                          focus:outline-none focus:border-[var(--mn-mission-blue-dark)] focus:ring-2 focus:ring-[#123754]/10 transition-colors"
                   placeholder="Enter your username" aria-describedby="login-error" />
          </div>
          <div>
            <label for="password" class="block text-sm font-medium text-[var(--mn-mission-blue-dark)] mb-1.5">Password</label>
            <input id="password" name="password" type="password" autocomplete="current-password" required
                   class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 placeholder:text-gray-600
                          focus:outline-none focus:border-[var(--mn-mission-blue-dark)] focus:ring-2 focus:ring-[#123754]/10 transition-colors"
                   placeholder="Enter your password" aria-describedby="login-error" />
            <!-- Always in the page and empty until a sign-in fails, so a screen reader is already
                 watching it when the text arrives. It has no height while empty. setFormMessage()
                 fills only #login-error-text. -->
            <p id="login-error" role="alert" class="text-sm text-[#dc2626]"><span id="login-error-text" class="block"></span></p>
          </div>


          <button type="submit"
                  class="w-full bg-[var(--mn-mission-blue)] hover:bg-[var(--mn-mission-blue-dark)] text-white font-semibold px-8 py-3.5 rounded-xl
                         transition-all hover:-translate-y-0.5 whitespace-nowrap cursor-pointer">
            Sign In
          </button>
        </form>

        <!-- Plain help text: not part of the error box, never announced. -->
        <p class="mt-5 text-sm text-gray-600 text-center">Need Help Signing In?
          <a href="mailto:techsupport@mntacademy.com?subject=Help%20signing%20in"
             class="inline-block py-3 -my-3 font-medium text-[var(--mn-mission-blue-dark)] underline rounded
                    focus:outline-none focus-visible:ring-2 focus-visible:ring-[#123754]/40">techsupport@mntacademy.com</a></p>

      </div>
    </div>
  </div>`;
}

/* --------------------------------------------------------- dashboard view */

const PROGRAM_BUTTON_NAMES = { 'it-support': 'IT Help Desk', 'soc-analyst': 'SOC Analyst' };

// Live Lesson line. Only an https:// URL becomes a link; an empty or malformed one
// (no scheme would be a broken relative link) renders plain muted text instead.
function liveLessonLine(url) {
  const cls = 'inline-flex items-center gap-1.5 text-xs font-semibold self-start';
  return /^https:\/\/[^\s/]/i.test(String(url || ''))
    ? `<a data-live-lesson href="${esc(url)}" target="_blank" rel="noopener" class="${cls} text-[var(--mn-mission-blue-dark)] underline">
         <span aria-hidden="true">🎥</span>LIVE LESSON<span class="sr-only"> (opens in a new tab)</span>
       </a>`
    : `<span data-live-lesson aria-disabled="true" class="${cls} text-gray-600 cursor-default">
         <span aria-hidden="true">🎥</span>LIVE LESSON · Link coming soon
       </span>`;
}

function programCard(program, user) {
  const unlocked = hasProgramAccess(user, program.slug);
  const openable = unlocked && isBuilt(program);
  const enrollment = enrollmentFor(user, program.slug);
  const partial = enrollment && enrollment.accessMode === 'partial';
  const prog = unlocked && program.modules ? programProgress(user, program) : null;

  // Locked: dimmed, desaturated, and genuinely non-interactive — not just
  // styled to look disabled. pointer-events-none removes it from the tab order
  // and from click handling; aria-disabled reports it to assistive tech.
  const lockedShell = 'mnt-locked-strong select-none';

  return `
  <div class="relative ${unlocked ? '' : lockedShell}">
    ${
      unlocked
        ? ''
        : `<div class="absolute inset-0 z-20 flex items-start justify-end p-4 pointer-events-none">
             <span class="inline-flex items-center gap-1.5 bg-white border border-gray-200 text-gray-600 text-xs font-semibold px-3 py-1.5 rounded-full shadow-sm">
               <i class="ri-lock-line"></i> Not enrolled
             </span>
           </div>`
    }
    <div ${openable ? `data-open="${esc(program.slug)}"${program.isPublished ? '' : ' role="button" tabindex="0"'}` : 'aria-disabled="true"'}
         class="h-full bg-white border border-gray-200 rounded-2xl p-7 flex flex-col gap-5 shadow-sm transition-transform duration-200
                ${openable ? 'hover:-translate-y-1 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#123754]/20'
                           : unlocked ? 'cursor-default' : 'pointer-events-none cursor-not-allowed'}">

      <div class="w-12 h-12 flex items-center justify-center rounded-xl bg-[#1F4E79]/8">
        <i class="${esc(program.icon)} text-2xl text-[var(--mn-mission-blue-dark)]"></i>
      </div>

      <div class="flex-1">
        <p class="text-[var(--mn-mission-blue)] text-xs font-semibold uppercase tracking-widest mb-1.5">${esc(program.eyebrow)}</p>
        <h3 class="text-[var(--mn-mission-blue-dark)] font-bold text-base leading-snug mb-3">${esc(program.cardTitle)}</h3>
        <p class="text-gray-600 text-sm leading-relaxed">${esc(program.description)}</p>
      </div>

      ${
        prog
          ? `<div>
               <div class="flex items-center justify-between text-xs mb-1.5">
                 <span class="text-gray-600">${partial ? 'Modules unlocked' : 'Progress'}</span>
                 <span class="text-[var(--mn-mission-blue-dark)] font-semibold">
                   ${partial ? `${enrollment.modules.length} / ${prog.total}` : `${prog.percent}%`}
                 </span>
               </div>
               <div class="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                 <div class="h-full bg-[#f97316] rounded-full transition-all"
                      style="width: ${partial ? Math.round((enrollment.modules.length / prog.total) * 100) : prog.percent}%"></div>
               </div>
             </div>`
          : ''
      }

      ${openable && program.isPublished && 'liveLessonUrl' in program ? liveLessonLine(program.liveLessonUrl) : ''}

      <div class="h-px bg-gray-100"></div>

      ${
        openable && program.isPublished
          ? `<button type="button" class="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--mn-mission-blue)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--mn-mission-blue-dark)] focus:outline-none focus:ring-2 focus:ring-[#123754]/25">
               Open ${esc(PROGRAM_BUTTON_NAMES[program.slug] || 'Program')} <i class="ri-arrow-right-line" aria-hidden="true"></i>
             </button>`
          : openable && !program.isPublished && ['ai-ml', 'electrical'].includes(program.slug)
          ? `<span class="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--mn-mission-blue)] self-start">
               <i class="ri-time-line text-sm"></i>Coming soon…
             </span>`
          : openable
          ? `<span class="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--mn-mission-blue)] self-start">
               <i class="ri-list-check-2 text-sm"></i>View Curriculum Outline
             </span>`
          : `<span class="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600 self-start">
               <i class="ri-lock-line text-sm"></i>${esc(program.badge)}
             </span>`
      }
    </div>
  </div>`;
}

function studentMessagesPanel(messages = []) {
  const threads = new Map();
  messages.forEach((message) => {
    const thread = threads.get(message.thread_id) || { subject: message.subject, rows: [] };
    thread.rows.push(message);
    threads.set(message.thread_id, thread);
  });
  const threadList = Array.from(threads.entries()).sort(([, a], [, b]) => {
    const aLast = a.rows[a.rows.length - 1]?.created_at || '';
    const bLast = b.rows[b.rows.length - 1]?.created_at || '';
    return bLast.localeCompare(aLast);
  });
  const formatTime = (value) => value ? new Date(value).toLocaleString() : '—';
  return `<section id="mnt-student-messages" class="py-2 px-8 pb-16" aria-labelledby="student-messages-title">
    <div class="max-w-5xl mx-auto grid lg:grid-cols-5 gap-6">
      <div class="lg:col-span-2 bg-[var(--mn-mist)] border border-[var(--mn-light-slate)] rounded-2xl p-6 h-fit">
        <div class="flex items-center gap-2 mb-2"><i class="ri-message-3-line text-2xl text-[var(--mn-mission-blue-dark)]" aria-hidden="true"></i><h2 id="student-messages-title" class="text-2xl font-bold text-[var(--mn-mission-blue-dark)]">Message Instructor</h2></div>
        <p class="text-base text-[var(--mn-muted)] mb-5">Send a plain-text question to your course instructor. Replies stay here in your portal.</p>
        <form data-student-message-form class="space-y-3">
          <label class="block text-base font-semibold text-[var(--mn-mission-blue-dark)]">Subject<input name="subject" maxlength="160" required class="mt-1 w-full bg-white border border-[var(--mn-muted)] rounded-lg px-3 py-2 text-base text-[var(--mn-ink)]" placeholder="What do you need help with?" /></label>
          <label class="block text-base font-semibold text-[var(--mn-mission-blue-dark)]">Message<textarea name="body" maxlength="10000" required rows="6" class="mt-1 w-full bg-white border border-[var(--mn-muted)] rounded-lg px-3 py-2 text-base text-[var(--mn-ink)]" placeholder="Write your question or describe where you are stuck."></textarea></label>
          <p class="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm leading-relaxed text-amber-900">Don’t include personal information, like your phone number or home address, in your message. It’s against Academy policy.</p>
          <button type="submit" class="bg-[var(--mn-mission-blue)] hover:bg-[var(--mn-mission-blue-dark)] text-white font-semibold text-base px-4 py-2 rounded-lg">Send Message</button>
          <p data-student-message-status class="text-sm text-[var(--mn-ink)]" role="status"></p>
          <p data-student-message-error class="text-sm text-[#b91c1c]" role="alert"></p>
        </form>
      </div>
      <div class="lg:col-span-3">
        <h2 class="text-2xl font-bold text-[var(--mn-mission-blue-dark)] mb-3">Your Conversations</h2>
        ${threadList.length ? `<div class="space-y-4">${threadList.map(([threadId, thread]) => `<article class="bg-white border border-[var(--mn-light-slate)] rounded-2xl p-5" data-message-thread="${esc(threadId)}">
          <h3 class="font-semibold text-[var(--mn-mission-blue-dark)] mb-3">${esc(thread.subject)}</h3>
          <div class="space-y-3">${thread.rows.map((message) => `<div class="rounded-lg px-3 py-2 border ${message.sender_role === 'faculty' ? 'bg-[var(--mn-mist)] border-[var(--mn-light-slate)]' : 'bg-white border-[var(--mn-light-slate)]'}">
            <div class="flex items-center justify-between gap-3 text-xs mb-1"><strong class="text-[var(--mn-mission-blue-dark)]">${esc(messageSenderLabel(message))}</strong><span class="text-[var(--mn-muted)]">${esc(formatTime(message.created_at))}</span></div>
            <p class="text-base text-[var(--mn-ink)] whitespace-pre-wrap">${esc(message.body)}</p>
          </div>`).join('')}</div>
        </article>`).join('')}</div>` : `<div class="bg-[var(--mn-mist)] border border-[var(--mn-light-slate)] rounded-2xl p-8 text-center text-base text-[var(--mn-muted)]">No messages yet. Start a conversation with your instructor when you need support.</div>`}
      </div>
    </div>
  </section>`;
}

function viewPortal(user) {
  const enrolledCount = user.enrollments.filter((e) => e.status === 'active').length;
  // The student dashboard is a personal program list, not a catalogue. The
  // route-level entitlement checks remain in place as defense in depth, but
  // there is no reason to advertise programs this student cannot access.
  const visiblePrograms = PROGRAMS.filter((program) => hasProgramAccess(user, program.slug));

  return `
  ${header(user)}
  <main>
    <section class="relative py-16 px-8 overflow-hidden"
             style="background: linear-gradient(150deg, #0c1e32 0%, #123754 50%, #162d4a 100%)">
      <div class="mnt-stars"></div>
      <div class="absolute -top-20 right-1/4 w-96 h-96 bg-[#f97316]/10 rounded-full blur-3xl pointer-events-none"></div>
      <div class="absolute -bottom-20 -left-20 w-80 h-80 bg-[#3b82f6]/8 rounded-full blur-3xl pointer-events-none"></div>
      <div class="relative z-10 max-w-7xl mx-auto">
        <div class="inline-flex items-center gap-2 bg-white/10 text-white/80 text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-widest mb-6 border border-white/15">
          <span class="w-1.5 h-1.5 rounded-full bg-[#f97316]"></span>Student Portal
        </div>
        <h1 class="text-3xl font-bold text-white mb-4">Welcome back!</h1>
        <div class="w-12 h-1 bg-[#f97316] rounded-full mb-6"></div>
        <p class="text-white/55 text-base max-w-xl">
          ${
            enrolledCount
              ? `You have ${enrolledCount} active program${enrolledCount > 1 ? 's' : ''}.`
              : 'You do not currently have an active program. Contact Mission Next Technical Academy for enrollment support.'
          }
        </p>
      </div>
    </section>

    <section id="mnt-my-programs" class="py-16 px-8">
      <div class="max-w-7xl mx-auto">
        <!-- Section header copy is the live site's, verbatim. -->
        <div class="text-center mb-16">
          <div class="inline-flex items-center gap-2 bg-[#1F4E79]/10 text-[var(--mn-mission-blue)] text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-widest mb-6">
            <span class="w-1.5 h-1.5 rounded-full bg-[#f97316]"></span>My Learning
          </div>
          <h2 class="text-3xl font-bold text-[var(--mn-mission-blue-dark)] mb-4">My Programs</h2>
          <div class="w-12 h-1 bg-[#f97316] rounded-full mx-auto mb-6"></div>
          <p class="text-gray-600 text-base max-w-xl mx-auto">
            Your enrolled technical program and its included coursework.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          ${visiblePrograms.map((p) => programCard(p, user)).join('')}
        </div>

        ${
          visiblePrograms.length
            ? ''
            : `<p class="text-center text-sm text-gray-600">No programs are available on this account right now.</p>`
        }
      </div>
    </section>
    ${studentMessagesPanel(user.studentMessages || [])}
  </main>
  ${footer()}`;
}

/* ----------------------------------------------------------- program view */

const STATE_STYLES = {
  complete:    { label: 'Complete',    icon: 'ri-checkbox-circle-fill', cls: 'bg-[#f0fdf4] border-[#bbf7d0] text-[#15803d]' },
  in_progress: { label: 'In Progress', icon: 'ri-progress-4-line',      cls: 'bg-[#fff7ed] border-[#fed7aa] text-[#c2410c]' },
  needs_redo:  { label: 'Redo Requested', icon: 'ri-error-warning-line', cls: 'bg-[#fef2f2] border-[#fecaca] text-[#b91c1c]' },
  awaiting_approval: { label: 'Awaiting Approval', icon: 'ri-time-line', cls: 'bg-[#eff6ff] border-[#bfdbfe] text-[#1d4ed8]' },
  // Reached only by programs with truthfulModuleStates (moduleCardState()).
  practice_submitted: { label: 'Practice Submitted', icon: 'ri-flask-line', cls: 'bg-[#f0fdfa] border-[#99f6e4] text-[#0f766e]' },
  not_started: { label: 'Not Started', icon: 'ri-circle-line',          cls: 'bg-[var(--mn-mist)] border-[var(--mn-light-slate)] text-[var(--mn-muted)]' },
  locked:      { label: 'Locked',      icon: 'ri-lock-line',            cls: 'bg-[var(--mn-mist)] border-[var(--mn-light-slate)] text-[var(--mn-muted)]' },
  draft:       { label: 'In Development', icon: 'ri-tools-line',        cls: 'bg-[var(--mn-mist)] border-[var(--mn-light-slate)] text-[var(--mn-muted)]' },
};

// One numbered button per module in the program nav, beside Curriculum, so a
// student can jump straight to any module card without scrolling the list.
// Completed modules read green, matching the cards' completion dot.
function moduleJumpButtons(program, user) {
  const keys = (program.weekGroups || []).flatMap((w) => w.modules || []);
  if (keys.length < 2) return '';
  return `<span class="flex items-center gap-1 pl-2 pr-3 mr-1 border-r border-gray-100" aria-label="Jump to module">
    ${keys.map((key) => {
      const m = program.modules[key];
      if (!m) return '';
      const done = moduleCompletion(program, key, user).complete;
      const home = helpDeskHomeFacts(program, key);
      return `<a href="#sec-module-${m.number}" data-module-jump="${m.number}" title="Module ${m.number} · ${esc(home ? home.title : m.title)}"
         class="inline-flex items-center justify-center min-w-8 h-8 px-1.5 rounded-lg text-xs font-bold tabular-nums transition-colors
                ${done ? 'text-[#166534] bg-[#dcfce7]/60 hover:bg-[#dcfce7]' : 'text-[var(--mn-mission-blue-dark)] bg-[var(--mn-mist)] hover:bg-[#1F4E79]/10'}">${String(m.number).padStart(2, '0')}</a>`;
    }).join('')}
  </span>`;
}

// Program-nav links (sections and module buttons) scroll in place rather
// than following their href: a bare #sec-… hash would replace the
// #/program/… route in the address bar, so a reload or a copied link would
// lose the page.
if (typeof document !== 'undefined' && !window.moduleJumpBound) {
  window.moduleJumpBound = true;
  document.addEventListener('click', (event) => {
    const link = event.target.closest('[data-module-jump], [data-section-jump]');
    if (!link) return;
    const card = document.getElementById(link.dataset.sectionJump || `sec-module-${link.dataset.moduleJump}`);
    if (!card) return;
    event.preventDefault();
    const behavior = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    card.scrollIntoView({ behavior, block: 'start' });
  });
}

function moduleCard(program, key, user) {
  const m = program.modules[key];
  // home.description is HTML built from the repo's own module text, never
  // from student or database text, so it goes in unescaped.
  const home = helpDeskHomeFacts(program, key);
  const title = home ? home.title : m.title;
  // Locked is DERIVED here, never stored. PLATFORM_ARCHITECTURE.md §4.3.
  const unlocked = hasModuleAccess(user, program.slug, key);
  const lockingModule = helpDeskLockingModule(program, user, m);
  const completion = moduleCompletion(program, key, user);
  const openRedo = (user.openLabRedosByModuleKey || {})[key];
  const labs = programLabs(program).filter((lab) => lab.module === key && lab.optional !== true);
  // Every module completes only on instructor approval
  // (20261005120000_instructor_approval_gate_and_write_lockdown.sql), so a
  // submitted lab with no review yet is waiting on faculty, not the student.
  const awaitingApproval = !completion.complete && labs.some((lab) => {
    const attempt = (user.latestLabAttemptByKey || {})[lab.key];
    return attempt && attempt.completedAt && !attempt.reviewedAt;
  });
  const truthful = program.truthfulModuleStates === true ? moduleCardState(program, key, user, unlocked) : null;
  const state = truthful ? truthful.state
              : !unlocked ? 'locked'
              : m.status === 'draft' ? 'draft'
              : openRedo ? 'needs_redo'
              : completion.complete ? 'complete'
              : awaitingApproval ? 'awaiting_approval'
              : completion.contentOpened || completion.fixtureState !== 'not_started' ? 'in_progress'
              : 'not_started';
  const s = { ...STATE_STYLES[state], label: (program.stateLabels || {})[state] || STATE_STYLES[state].label };
  // Help Desk capstone: nothing left in Modules 1 to 11 reads "Ready".
  if (state === 'not_started' && isCapstoneGateModule(program.slug, m)) s.label = 'Ready';
  const curriculumItems = Array.isArray(m.curriculumItems) ? m.curriculumItems : [];
  const parentRecords = moduleParentRecords(program, m, labs);
  const completionLabel = moduleCompletionDotLabel(program, completion.complete);
  const moduleActionLabel = state === 'complete' ? 'Review Module' : ['in_progress', 'needs_redo', 'awaiting_approval', 'practice_submitted'].includes(state) ? 'Continue Module' : 'Start Module';

  return `
  <div id="sec-module-${m.number}" class="bg-white border border-[var(--mn-light-slate)] rounded-2xl shadow-sm overflow-hidden scroll-mt-32 ${unlocked ? '' : 'mnt-locked'}" data-module-card>
    <div class="w-full p-5 sm:p-7 flex flex-wrap sm:flex-nowrap items-start gap-5 hover:bg-[var(--mn-mist)] transition-colors">
      <div class="flex-1 basis-full sm:basis-0 min-w-0 flex flex-wrap sm:flex-nowrap items-start gap-5">

      <div class="w-12 h-12 shrink-0 flex items-center justify-center rounded-xl bg-[#1F4E79]/8 text-[var(--mn-mission-blue-dark)] font-bold">
        ${String(m.number).padStart(2, '0')}
      </div>

      <div class="flex-1 min-w-0 basis-full sm:basis-0 order-last sm:order-none">
        <div class="flex items-center gap-3 flex-wrap mb-1.5">
          <span class="inline-flex items-center gap-1.5 border ${s.cls} text-xs font-semibold px-2.5 py-1 rounded-full">
            <i class="${s.icon}"></i>${s.label}
          </span>
          ${m.isCapstone ? '<span class="inline-flex items-center gap-1.5 bg-[#1F4E79]/10 text-[var(--mn-mission-blue)] text-xs font-semibold px-2.5 py-1 rounded-full uppercase tracking-widest">Capstone</span>' : ''}
        </div>
        <h3 class="text-[var(--mn-mission-blue-dark)] font-bold text-lg leading-snug mb-2">${esc(title)}</h3>
        <p class="text-[var(--mn-muted)] text-base leading-relaxed mb-3">${home ? home.description : esc(m.summary)}</p>
        ${truthful ? truthfulLabStatusPanel(truthful, { capstone: !!m.isCapstone }) : ''}${!truthful && openRedo ? `<div class="mb-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2.5">
          <p class="text-sm font-semibold text-red-700 flex items-center gap-1.5"><i class="ri-error-warning-line" aria-hidden="true"></i>Redo requested: ${esc(openRedo.labTitle)}</p>
          <p class="mt-1 text-base text-red-700/90">${openRedo.feedback.length ? `Your instructor left ${openRedo.feedback.length} note${openRedo.feedback.length === 1 ? '' : 's'}.` : 'Your instructor sent this back.'} ${markedLabLinkHtml(openRedo.labKey)}</p>
        </div>` : ''}
        ${!truthful && state === 'awaiting_approval' ? `<div class="mb-3 rounded-lg border border-[#bfdbfe] bg-[#eff6ff] px-3 py-2.5">
          <p class="text-sm font-semibold text-[#1d4ed8] flex items-center gap-1.5"><i class="ri-time-line" aria-hidden="true"></i>Submitted for instructor review</p>
          <p class="mt-1 text-base text-[#1d4ed8]/90">The next module unlocks as soon as your instructor approves this lab.</p>
        </div>` : ''}
        <div class="flex items-center gap-4 text-sm text-[var(--mn-muted)] flex-wrap">
          ${home
            ? `<span><i class="ri-book-open-line"></i> ${home.lessons} ${home.lessons === 1 ? 'Lesson or Check' : 'Lessons &amp; Checks'}</span>
          <span><i class="ri-flask-line"></i> ${home.labs} Lab${home.labs === 1 ? '' : 's'}</span>
          ${home.decks ? `<span><i class="ri-stack-line"></i> ${home.decks} Flashcard Deck</span>` : ''}
          ${m.durationMinutes ? `<span><i class="ri-time-line"></i> ${formatInstructionalMinutes(m.durationMinutes)}</span>` : ''}`
            : `${m.durationMinutes ? `<span><i class="ri-time-line"></i> ${formatHandsOnDuration(m.durationMinutes)}</span>` : ''}
          ${curriculumItems.length ? `<span><i class="ri-book-open-line"></i> ${curriculumItems.length} Curriculum Block${curriculumItems.length === 1 ? '' : 's'}</span>` : ''}
          ${labs.length ? `<span><i class="ri-flask-line"></i> ${labs.length} Performance Lab${labs.length === 1 ? '' : 's'}</span>` : ''}`}
          <span>Week ${m.week}</span>
        </div>
      </div>

      <span class="flex items-center gap-3 shrink-0 pt-1">
        <span class="mnt-module-completion-dot w-2.5 h-2.5 rounded-full ${completion.complete ? 'bg-[#22c55e] ring-4 ring-[#dcfce7]' : 'bg-gray-300 ring-4 ring-gray-100'}"
              role="status" aria-label="${completionLabel}" title="${completionLabel}"></span>
      </span>
      </div>
      <button type="button" aria-expanded="false" aria-controls="body-${esc(key)}" aria-label="View curriculum blocks and labs for ${esc(title)}" title="View curriculum blocks and labs" data-acc
              data-program="${esc(program.slug)}" data-module="${esc(key)}"
              class="w-8 h-8 shrink-0 grid place-items-center rounded-full bg-[var(--mn-mist)] border border-[var(--mn-light-slate)] hover:border-[var(--mn-mission-blue-dark)] hover:bg-[#f0f4f8] cursor-pointer"
              >
        <i class="ri-arrow-down-s-line acc-chev text-xl text-[var(--mn-muted)] transition-transform duration-200" aria-hidden="true"></i>
      </button>
      ${unlocked && m.status !== 'draft'
        ? `<a href="#/program/${esc(program.slug)}/module/${m.number}"
             class="shrink-0 inline-flex items-center justify-center bg-[var(--mn-mission-blue)] hover:bg-[var(--mn-mission-blue-dark)] text-white font-semibold px-4 py-2.5 rounded-xl transition-all hover:-translate-y-0.5 text-sm cursor-pointer"
             data-module-primary-action>${moduleActionLabel}</a>`
        : m.status !== 'draft' && capstoneAlertApplies(user, program.slug, m)
        ? `<button type="button" data-capstone-alert aria-haspopup="dialog"
             class="shrink-0 inline-flex items-center justify-center gap-2 border border-[var(--mn-mission-blue)] text-[var(--mn-mission-blue)] font-semibold px-4 py-2.5 rounded-xl text-sm cursor-pointer"><i class="ri-lock-line" aria-hidden="true"></i> Open Capstone</button>`
        : ''}
    </div>

    <div class="acc-body" id="body-${esc(key)}">
      <div>
        <div class="px-5 sm:px-7 pb-5 sm:pb-7">
          <div class="h-px bg-gray-100 mb-6"></div>

          ${
            m.skills.length
              ? `<p class="text-xs font-semibold uppercase tracking-widest text-[var(--mn-muted)] mb-3">Skills Developed</p>
                 <div class="flex flex-wrap gap-2 mb-6">${m.skills.map((sk) => chip(sk, true)).join('')}</div>`
              : ''
          }

          ${
            curriculumItems.length
              ? `<p class="text-xs font-semibold uppercase tracking-widest text-[var(--mn-muted)] mb-3">Curriculum Blocks</p>
                 <div class="grid grid-cols-1 lg:grid-cols-2 gap-3 mb-6">
                   ${curriculumItems.map(curriculumItemRow).join('')}
                 </div>`
              : m.isCapstone
              ? `<div class="bg-[#fff7ed] border border-[#fed7aa] rounded-xl px-5 py-4 mb-6">
                   <p class="text-[#9a3412] font-medium text-base mb-1">Integrated Prove assessment</p>
                   <p class="text-[#9a3412]/80 text-base">No new instructional blocks are introduced in the capstone.</p>
                 </div>`
              : ''
          }

          ${
            // Curriculum/compliance review status for this parent mapping is
            // tracked in docs/specs/CURRICULUM_ALIGNMENT_ARCHITECTURE.md and
            // docs/specs/CURRICULUM_MAP.md, not surfaced to students here.
            parentRecords.length
              ? `<p class="text-xs font-semibold uppercase tracking-widest text-[var(--mn-muted)] mb-3">Technical Parent Mapping</p>
                 <div class="flex flex-col gap-2 mb-6">
                   ${parentRecords.map((parent) => `
                     <div class="border border-gray-100 rounded-xl px-4 py-3">
                       <p class="text-[var(--mn-mission-blue-dark)] font-semibold text-xs mb-1">${esc(parent.code)}</p>
                       <p class="text-[var(--mn-muted)] text-base leading-relaxed">${esc(parent.title)}</p>
                     </div>`).join('')}
                 </div>`
              : ''
          }

          ${
            m.status === 'draft'
              ? `<div class="flex items-start gap-4 bg-[#f8fafc] border border-gray-100 rounded-xl px-5 py-4">
                   <div class="w-10 h-10 flex items-center justify-center rounded-xl bg-[#1F4E79]/10 shrink-0">
                     <i class="ri-tools-line text-lg text-[var(--mn-mission-blue-dark)]"></i>
                   </div>
                   <div>
                     <p class="text-[var(--mn-mission-blue-dark)] font-medium text-base mb-1">Lessons and labs are being authored.</p>
                     <p class="text-[var(--mn-muted)] text-base">
                       This module's place in the program is set. Its lessons, hands-on exercises, and skills will
                       appear here as the curriculum is completed.
                     </p>
                   </div>
                 </div>`
              : unlocked
              ? `<p class="text-xs font-semibold uppercase tracking-widest text-[var(--mn-muted)] mb-3">Hands-On Labs</p>
                 <div class="flex flex-col gap-3 mb-6">
                   ${
                     labs.length
                       ? labs.map((l) => labRow(l)).join('')
                       : '<p class="text-[var(--mn-muted)] text-base">No lab in this module.</p>'
                   }
                 </div>
                 <a href="#/program/${esc(program.slug)}/module/${m.number}"
                    class="inline-block bg-[var(--mn-mission-blue)] hover:bg-[var(--mn-mission-blue-dark)] text-white font-semibold px-6 py-2.5 rounded-xl
                           transition-all hover:-translate-y-0.5 text-sm cursor-pointer">
                   ${moduleActionLabel}
                 </a>`
              : `<div class="flex items-start gap-4 bg-[#f8fafc] border border-gray-100 rounded-xl px-5 py-4">
                   <div class="w-10 h-10 flex items-center justify-center rounded-xl bg-[#1F4E79]/10 shrink-0">
                     <i class="ri-lock-line text-lg text-[var(--mn-mission-blue-dark)]"></i>
                   </div>
                   <div>
                     ${isModuleEntitled(user, program.slug, key) && isCapstoneGateModule(program.slug, m)
                       ? `<div data-capstone-gate>
                            <p class="text-[var(--mn-mission-blue-dark)] font-medium text-base mb-1">The capstone opens when every part of Modules 1 to 11 is complete.</p>
                            ${capstoneGateLeftHtml(user)}
                          </div>`
                     : isModuleEntitled(user, program.slug, key) && program.slug === 'it-support'
                       ? (lockingModule
                          ? `<p class="text-[var(--mn-mission-blue-dark)] font-medium text-base mb-1">${esc(helpDeskResubmitText(lockingModule))}</p>`
                          : `<p class="text-[var(--mn-mission-blue-dark)] font-medium text-base mb-1">Submit the previous module’s Prove It to unlock this one.</p>`)
                     : isModuleEntitled(user, program.slug, key)
                       ? `<p class="text-[var(--mn-mission-blue-dark)] font-medium text-base mb-1">Complete the previous module to unlock this one.</p>
                          <p class="text-[var(--mn-muted)] text-base">
                            Each module opens once the one before it is marked complete. The outline stays visible so
                            you can see what is coming next.
                          </p>`
                       : `<p class="text-[var(--mn-mission-blue-dark)] font-medium text-base mb-1">This module is not included in your enrollment.</p>
                          <p class="text-[var(--mn-muted)] text-base">
                            Lessons and labs are unavailable, but the module outline stays visible so you can see what the
                            full program covers.
                          </p>`}
                   </div>
                 </div>`
          }
        </div>
      </div>
    </div>
  </div>`;
}

function moduleCompletionDotLabel(program, complete) {
  if (program.truthfulModuleStates === true) return complete ? TRUTHFUL_DOT_LABELS.complete : TRUTHFUL_DOT_LABELS.incomplete;
  return complete
    ? 'Module complete: module content opened and every lab completed'
    : 'Module not complete: open the module content and complete every lab';
}

function refreshModuleCompletionDot(button, user) {
  const program = PROGRAMS.find((item) => item.slug === button.dataset.program);
  if (!program || !program.modules[button.dataset.module]) return;
  const dot = button.closest('[data-module-card]')?.querySelector('.mnt-module-completion-dot');
  if (!dot) return;
  const complete = moduleCompletion(program, button.dataset.module, user).complete;
  dot.classList.toggle('bg-[#22c55e]', complete);
  dot.classList.toggle('ring-[#dcfce7]', complete);
  dot.classList.toggle('bg-gray-300', !complete);
  dot.classList.toggle('ring-gray-100', !complete);
  const label = moduleCompletionDotLabel(program, complete);
  dot.setAttribute('aria-label', label);
  dot.title = label;
}

function labRow(lab) {
  return `
  <div class="flex items-center gap-4 bg-[#f8fafc] border border-gray-100 rounded-xl px-5 py-4">
    <div class="w-10 h-10 flex items-center justify-center rounded-xl bg-[#1F4E79]/10 shrink-0">
      <i class="ri-flask-line text-lg text-[var(--mn-mission-blue-dark)]"></i>
    </div>
    <div class="flex-1 min-w-0">
      <p class="text-[var(--mn-mission-blue-dark)] font-medium text-base">${esc(lab.title)}</p>
      <p class="text-[var(--mn-muted)] text-sm mt-0.5">${esc(lab.difficulty)} · ${formatInstructionalMinutes(lab.instructionalMinutes || lab.minutes)}</p>
    </div>
    <span class="text-[var(--mn-muted)] font-semibold text-xs whitespace-nowrap">
      Hands-On Lab
    </span>
  </div>`;
}

function viewProgram(user, slug) {
  const program = PROGRAMS.find((p) => p.slug === slug);
  if (!program) return viewNotFound(user);
  if (!hasProgramAccess(user, slug)) return viewNoAccess(user, program);
  // Enrolled, but this track's content file is still a stub.
  if (!isBuilt(program)) return viewInDevelopment(user, program);

  const enrollment = enrollmentFor(user, slug);
  const prog = programProgress(user, program);
  // Inline onclick handlers in the rendered HTML lose the lexical `user`/
  // `program` closures once innerHTML is set, so the export button reaches
  // them via these globals instead — set on every render, read only by
  // exportStudentRecord() at click time (Sprint F, docs/specs/architecture.md).
  window.__mntCurrentUser = user;
  window.__mntCurrentProgram = program;
  const displayTitle = (program.compliance && program.compliance.programName) || program.title;
  // Progress already states the module count, and the compliance summary owns
  // approved/lab hours. Keep the at-a-glance card to the distinct essentials.
  const compactStats = program.stats.filter((s) => ![
    'Learning Experience', 'Approved Program', 'Lab Instruction',
  ].includes(s.label));

  return `
  ${header(user, { program })}
  <main data-program-page>

    <!-- hero -->
    <section class="relative py-16 px-8 overflow-hidden"
             style="background: linear-gradient(150deg, #0c1e32 0%, #123754 50%, #162d4a 100%)">
      <div class="mnt-stars"></div>
      <div class="absolute -top-20 right-1/4 w-96 h-96 bg-[#f97316]/10 rounded-full blur-3xl pointer-events-none"></div>
      <div class="relative z-10 max-w-7xl mx-auto">
        <a href="#/portal" class="inline-flex items-center gap-1.5 text-white/55 hover:text-white text-sm mb-6 transition-colors cursor-pointer">
          <i class="ri-arrow-left-line"></i> All Programs
        </a>
        <div class="inline-flex items-center gap-2 bg-white/10 text-white/80 text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-widest mb-6 border border-white/15">
          <span class="w-1.5 h-1.5 rounded-full bg-[#f97316]"></span>${esc(program.category)}
        </div>
        <h1 class="text-[2rem] font-bold text-white mb-4">${esc(displayTitle)}</h1>
        <div class="w-12 h-1 bg-[#f97316] rounded-full mb-6"></div>
        <p class="text-white/80 text-base max-w-2xl mb-3">${esc(program.tagline || '')}</p>
        <p class="text-white/55 text-base max-w-2xl">${esc(program.intro || program.description)}</p>

        <!-- Curriculum/compliance review status (developer-mapped, pending
             comparison against the controlling Form 301) is tracked in
             docs/specs/CURRICULUM_ALIGNMENT_ARCHITECTURE.md and docs/specs/CURRICULUM_MAP.md, not
             shown to students on this page. -->

        ${
          !program.isPublished
            ? `<div class="mt-8 inline-flex items-start gap-3 bg-white/10 border border-white/15 rounded-xl px-5 py-4 max-w-2xl">
                 <i class="ri-tools-line text-white/80 text-lg mt-0.5" aria-hidden="true"></i>
                 <p class="text-white/80 text-base">
                   ${program.slug === 'it-support'
                     ? 'This <strong class="text-white">12-module Help Desk outline is in development</strong>. Lesson and lab allocations remain unresolved, including the approved virtualization requirement; no training-hour claim is shown here.'
                     : 'This <strong class="text-white">12-module outline is in development</strong>. Lessons, labs, hours, and the capstone remain draft until this track\'s governing curriculum is mapped and reviewed.'}
                 </p>
               </div>`
            : ''
        }
        ${
          enrollment.accessMode === 'partial'
            ? `<div class="mt-8 inline-flex items-start gap-3 bg-white/10 border border-white/15 rounded-xl px-5 py-4 max-w-2xl">
                 <i class="ri-information-line text-white/80 text-lg mt-0.5" aria-hidden="true"></i>
                 <p class="text-white/80 text-base">
                   Your enrollment covers <strong class="text-white">${enrollment.modules.length} of ${prog.total} modules</strong>.
                   Remaining modules stay visible but locked.
                 </p>
               </div>`
            : ''
        }
      </div>
    </section>

    <!-- concise program summary -->
    <section class="py-8 px-8 mnt-band border-b border-gray-100">
      <div class="max-w-7xl mx-auto">
        <div class="bg-white border border-[var(--mn-light-slate)] rounded-2xl px-4 py-3 shadow-sm mb-4">
          <div class="flex flex-wrap items-center gap-x-5 gap-y-2">
            <p class="text-[var(--mn-mission-blue)] text-xs font-semibold uppercase tracking-widest whitespace-nowrap">Your Progress</p>
            <p class="text-[var(--mn-mission-blue-dark)] font-semibold text-base whitespace-nowrap">${prog.done} of ${prog.total} modules</p>
            <div class="flex-1 min-w-32 h-1.5 bg-gray-100 rounded-full overflow-hidden" role="progressbar" aria-label="Program progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${prog.percent}">
              <div class="h-full bg-[#f97316] rounded-full transition-all" style="width: ${prog.percent}%"></div>
            </div>
            <span class="text-lg font-bold text-[var(--mn-mission-blue-dark)]">${prog.percent}%</span>
          </div>
        </div>

        ${
          program.compliance
            ? (() => {
                const c = program.compliance;
                const hasCareer = !!c.careerHours;
                const technicalTheory = c.technicalTheoryHours || (hasCareer ? c.theoryHours - c.careerHours : c.theoryHours);
                return `<div class="bg-white border border-[var(--mn-light-slate)] rounded-2xl shadow-sm overflow-hidden">
                  <div class="grid grid-cols-2 ${compactStats.length > 2 ? 'md:grid-cols-4' : 'md:grid-cols-3'} divide-x divide-y md:divide-y-0 divide-gray-100">
                    ${compactStats.map((s) => `
                      <div class="flex items-center gap-2.5 px-4 py-3">
                        <i class="${esc(s.icon)} text-base text-[var(--mn-mission-blue)]" aria-hidden="true"></i>
                        <div>
                          <p class="text-[var(--mn-muted)] text-xs uppercase tracking-wide">${esc(s.label)}</p>
                          <p class="text-[var(--mn-mission-blue-dark)] font-semibold text-base leading-snug">${esc(s.value)}</p>
                        </div>
                      </div>`).join('')}
                    <div class="flex items-center gap-2.5 px-4 py-3">
                      <i class="ri-time-line text-base text-[var(--mn-mission-blue)]" aria-hidden="true"></i>
                      <div>
                        <p class="text-[var(--mn-muted)] text-xs uppercase tracking-wide">Program Hours</p>
                        <p class="text-[var(--mn-mission-blue-dark)] font-semibold text-base leading-snug">${c.totalHours} clock hours</p>
                      </div>
                    </div>
                  </div>
                  <div class="flex flex-wrap items-center gap-x-4 gap-y-1 px-4 py-3 bg-slate-50 border-t border-gray-100 text-sm text-[var(--mn-muted)]">
                    <span><strong class="text-[var(--mn-mission-blue-dark)]">${c.technicalHours}h</strong> technical training</span>
                    ${hasCareer ? `<span><strong class="text-[var(--mn-mission-blue-dark)]">${c.careerHours}h</strong> M360 career readiness</span>` : ''}
                    <span><strong class="text-[var(--mn-mission-blue-dark)]">${technicalTheory}h</strong> technical theory</span>
                    <span><strong class="text-[var(--mn-mission-blue-dark)]">${c.labHours}h</strong> lab instruction</span>
                  </div>
                </div>`;
              })()
            : `<div class="bg-white border border-[var(--mn-light-slate)] rounded-2xl shadow-sm overflow-hidden">
                <div class="grid grid-cols-2 md:grid-cols-3 divide-x divide-y md:divide-y-0 divide-gray-100">
                  ${compactStats.map((s) => `
                    <div class="flex items-center gap-2.5 px-4 py-3">
                      <i class="${esc(s.icon)} text-base text-[var(--mn-mission-blue)]" aria-hidden="true"></i>
                      <div><p class="text-[var(--mn-muted)] text-xs uppercase tracking-wide">${esc(s.label)}</p><p class="text-[var(--mn-mission-blue-dark)] font-semibold text-base leading-snug">${esc(s.value)}</p></div>
                    </div>`).join('')}
                </div>
              </div>`
        }
      </div>
    </section>

    <!-- program nav -->
    <nav class="sticky mnt-below-topbar z-40 bg-white/95 backdrop-blur-sm border-b border-gray-100">
      <div class="max-w-7xl mx-auto px-8 flex gap-1 overflow-x-auto" style="scrollbar-width: none">
        ${[
          ['Curriculum', 'curriculum'],
          [program.careerReadiness ? 'M360 Companion' : 'Career Readiness', 'career-readiness'],
        ].map(([label, anchor]) => `
          <a href="#sec-${anchor}" data-section-jump="sec-${anchor}"
             class="relative whitespace-nowrap text-[var(--mn-muted)] hover:text-[var(--mn-mission-blue-dark)] text-base font-medium transition-all duration-300
                    cursor-pointer px-4 py-4 hover:bg-[#1F4E79]/8 group">
            ${label}
            <span class="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-[#f97316] rounded-full transition-all duration-300 group-hover:w-3/4"></span>
          </a>${anchor === 'curriculum' ? moduleJumpButtons(program, user) : ''}`).join('')}
      </div>
    </nav>

    <!-- curriculum -->
    <section id="sec-curriculum" class="py-16 px-4 sm:px-8 scroll-mt-32">
      <div class="max-w-7xl mx-auto">
        <h2 class="text-[1.75rem] font-bold text-[var(--mn-mission-blue-dark)] mb-3">Curriculum</h2>
        <div class="w-12 h-1 bg-[#f97316] rounded-full mb-3"></div>
        <div id="sec-curriculum-summary" class="flex items-center justify-between gap-4 flex-wrap mb-12">
          <p class="text-[var(--mn-muted)] text-base">6 Weeks · 12 Modules</p>
          <p class="inline-flex items-center gap-2 text-[var(--mn-muted)] text-base">
            <span class="w-2.5 h-2.5 rounded-full bg-[#22c55e] ring-4 ring-[#dcfce7]"></span>
            ${program.truthfulModuleStates === true
              ? 'Green means you passed this module: your instructor approved your Prove It.'
              : 'Green means the content was opened and every module lab was completed'}
          </p>
        </div>

        ${program.weekGroups.map((w) => `
          <div class="mb-12">
            <div class="flex items-center gap-4 mb-6">
              <p class="text-[var(--mn-mission-blue)] text-xs font-semibold uppercase tracking-widest min-w-0">${esc(w.label)}</p>
              <div class="h-px bg-gray-100 flex-1"></div>
            </div>
            <div class="flex flex-col gap-4">
              ${w.modules.map((k) => moduleCard(program, k, user)).join('')}
            </div>
          </div>`).join('')}

        ${
          // SOC only (owner decision 2026-12-20). It sits in the curriculum section, not the
          // career readiness one, because m360-entry.js removes that whole section on every program page.
          program.compliance && program.slug === 'soc-analyst'
            ? `<div class="border-t border-gray-100 pt-8 max-w-4xl" data-security-plus-note>
                 <p class="text-[var(--mn-mission-blue-dark)] font-semibold text-base mb-2">Secondary CompTIA Security+ Alignment</p>
                 <p class="text-[var(--mn-muted)] text-base leading-relaxed">
                   Some SOC concepts may overlap with CompTIA Security+ certification objectives. Any future crosswalk is secondary
                   metadata only and does not define this syllabus. Mission Next is independent of CompTIA and is not affiliated
                   with, endorsed by, or authorized by CompTIA. CompTIA Security+ certification is not required for program completion.
                   CompTIA and CompTIA Security+ are registered trademarks of CompTIA, Inc.
                 </p>
               </div>`
            : ''
        }
      </div>
    </section>

    <!-- separately accounted career readiness -->
    <section id="sec-career-readiness" class="py-16 px-8 scroll-mt-32">
      <div class="max-w-6xl mx-auto">
        ${
          program.careerReadiness
            ? (() => {
                const m360Sum = m360CompletionSummary(user);
                return `<div class="flex items-start justify-between gap-8 flex-wrap mb-10">
                 <div class="max-w-3xl">
                   <div class="inline-flex items-center gap-2 bg-[#1F4E79]/10 text-[var(--mn-mission-blue)] text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-widest mb-6">
                     ${esc(program.careerReadiness.code)} · Separate Companion Course
                   </div>
                   <h2 class="text-[1.75rem] font-bold text-[var(--mn-mission-blue-dark)] mb-4 leading-tight">M360 Career Readiness Companion</h2>
                   <div class="w-12 h-1 bg-[#f97316] rounded-full mb-6"></div>
                   <p class="text-[var(--mn-muted)] text-base leading-relaxed mb-3">${esc(program.careerReadiness.title)}</p>
                   <p class="text-[var(--mn-muted)] text-base leading-relaxed">${esc(program.careerReadiness.boundary)}</p>
                 </div>
                 <div class="bg-[#f8fafc] border border-gray-100 rounded-2xl p-6 min-w-56">
                   <p class="text-[var(--mn-muted)] text-sm mb-1">Separate Duration</p>
                   <p class="text-[var(--mn-mission-blue-dark)] text-2xl font-bold">${program.careerReadiness.hours} Hours</p>
                   <p class="text-[var(--mn-muted)] text-sm font-medium mt-3">${m360Sum.completed}/${m360Sum.total} Complete</p>
                 </div>
               </div>
               <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                 ${program.careerReadiness.items.map((item) => {
                   const progress = loadM360Progress(user);
                   const isCompleted = progress.completedItems.includes(item.key);
                   return `
                   <div class="bg-[#f8fafc] border border-gray-100 rounded-xl px-5 py-4 cursor-pointer transition-all hover:border-[var(--mn-mission-blue)] hover:shadow-md"
                        onclick="toggleM360ItemCompletion('${item.key}')">
                     <div class="flex items-start justify-between gap-2 mb-2">
                       <p class="text-[var(--mn-mission-blue-dark)] font-medium text-base flex-1">${esc(item.title)}</p>
                       ${isCompleted ? `<i class="ri-check-circle-fill text-[#f97316] text-base flex-shrink-0"></i>` : `<i class="ri-checkbox-blank-circle-line text-gray-300 text-base flex-shrink-0"></i>`}
                     </div>
                     <p class="text-[var(--mn-muted)] text-sm">${formatInstructionalMinutes(item.durationMinutes)}</p>
                   </div>`;
                 }).join('')}
               </div>`;
              })()
            : `<div class="text-center max-w-3xl mx-auto">
                 <h2 class="text-[1.75rem] font-bold text-[var(--mn-mission-blue-dark)] mb-4">Career Readiness</h2>
                 <p class="text-[var(--mn-muted)] text-base">Career-readiness curriculum details for this track are still in development.</p>
               </div>`
        }
      </div>
    </section>
  </main>
  ${footer()}`;
}

function viewInDevelopment(user, program) {
  return `
  ${header(user)}
  <main>
    <section class="relative py-16 px-8 overflow-hidden"
             style="background: linear-gradient(150deg, #0c1e32 0%, #123754 50%, #162d4a 100%)">
      <div class="mnt-stars"></div>
      <div class="relative z-10 max-w-7xl mx-auto">
        <a href="#/portal" class="inline-flex items-center gap-1.5 text-white/55 hover:text-white text-sm mb-6 transition-colors cursor-pointer">
          <i class="ri-arrow-left-line"></i> All Programs
        </a>
        <h1 class="text-3xl font-bold text-white mb-4">${esc(program.title)}</h1>
        <div class="w-12 h-1 bg-[#f97316] rounded-full mb-6"></div>
        <p class="text-white/55 text-base max-w-2xl">${esc(program.description)}</p>
      </div>
    </section>

    <section class="py-16 px-8">
      <div class="max-w-3xl mx-auto text-center">
        <div class="w-12 h-12 mx-auto flex items-center justify-center rounded-xl bg-[#1F4E79]/8 mb-6">
          <i class="ri-tools-line text-2xl text-[var(--mn-mission-blue-dark)]"></i>
        </div>
        <h2 class="text-3xl font-bold text-[var(--mn-mission-blue-dark)] mb-4">Curriculum in development</h2>
        <div class="w-12 h-1 bg-[#f97316] rounded-full mx-auto mb-6"></div>
        <p class="text-gray-600 text-base leading-relaxed mb-8">
          Your enrollment in this program is active. The module-by-module curriculum, hands-on labs, and capstone
          are being authored now, and will appear here as soon as the track is published.
        </p>
        <a href="#/portal" class="inline-block bg-[var(--mn-mission-blue)] hover:bg-[var(--mn-mission-blue-dark)] text-white font-semibold px-8 py-3.5
                                  rounded-xl transition-all hover:-translate-y-0.5 cursor-pointer">Back to My Programs</a>
      </div>
    </section>
  </main>
  ${footer()}`;
}

function viewNoAccess(user, program, reason = 'not_enrolled', moduleKey = null) {
  const moduleLocked = reason === 'module_locked';
  const locking = moduleLocked && program ? helpDeskLockingModule(program, user, (program.modules || {})[moduleKey]) : null;
  const helpDesk = !!program && program.slug === 'it-support';
  const capstone = moduleLocked && helpDesk && isCapstoneGateModule(program.slug, (program.modules || {})[moduleKey]);
  return `
  ${header(user)}
  <main>
    <section class="py-24 px-8">
      <div class="max-w-xl mx-auto text-center">
        <div class="w-12 h-12 mx-auto flex items-center justify-center rounded-xl bg-[#1F4E79]/8 mb-6">
          <i class="ri-lock-line text-2xl text-[var(--mn-mission-blue-dark)]"></i>
        </div>
        <h1 class="text-[2rem] leading-tight font-bold text-[var(--mn-mission-blue-dark)] mb-4">${!moduleLocked ? 'You Are Not Enrolled in This Program' : locking ? 'Resubmit First' : capstone ? 'Finish Modules 1 to 11 First' : helpDesk ? 'Submit the Previous Module First' : 'Complete the Previous Module First'}</h1>
        <div class="w-12 h-1 bg-[#f97316] rounded-full mx-auto mb-6"></div>
        <p class="text-[var(--mn-muted)] text-base mb-8">
          ${locking
            ? esc(helpDeskResubmitText(locking))
            : capstone
            ? 'You’ll be able to open the capstone once every part of Modules 1 to 11 is complete: lessons, checks, guided labs, practice labs, and Prove Its.'
            : moduleLocked && helpDesk
            ? 'You’ll be able to open this module once you submit the Prove It for the one before it.'
            : moduleLocked
            ? 'You’ll be able to open this module once the one before it is marked complete.'
            : `${esc(program.cardTitle)} is not part of your current enrollment.`}
        </p>
        ${capstone && capstoneAlertApplies(user, program.slug, program.modules[moduleKey])
          ? `<div class="text-left mb-8" data-capstone-gate>${capstoneGateLeftHtml(user)}</div>`
          : ''}
        <a href="#/portal" class="inline-block bg-[var(--mn-mission-blue)] hover:bg-[var(--mn-mission-blue-dark)] text-white font-semibold px-8 py-3.5
                                  rounded-xl transition-all hover:-translate-y-0.5 cursor-pointer">Back to My Programs</a>
      </div>
    </section>
  </main>
  ${footer()}`;
}

function viewNotFound(user) {
  return `${header(user)}
  <main><section class="py-24 px-8 text-center">
    <h1 class="text-3xl font-bold text-[var(--mn-mission-blue-dark)] mb-4">Page not found</h1>
    <a href="#/portal" class="text-[var(--mn-mission-blue)] font-semibold text-sm">Back to My Programs</a>
  </section></main>${footer()}`;
}

// Persists the admin table's active sort column/direction across the full
// app.innerHTML rebuilds render() does on every admin data refresh (enrollment
// toggle, planning-record save, re-poll) — a DOM/element-local variable would
// reset to the default sort on every one of those, same class of bug as the
// pre-existing track-filter/hide-not-started reset weakness (docs/handoffs/NEXT_SESSION.md
// 2026-08-31 sortable-columns sprint). null key = default modules_complete/
// last_active sort (unchanged from before this feature existed).
let adminTableSort = { key: null, dir: 1 };

// Persists which admin tab is showing across a full render() rebuild — same
// reason as adminTableSort above (the "Run archive sweep now" action calls
// render() to pick up the refreshed cohorts list, and without this the admin
// would land back on the Student Progress tab every time). Client-side tab
// clicks in wireAdmin() below update this directly (no re-render needed for
// those); only a full render() reads it, in viewAdmin().
let adminActiveTab = 'progress';

// A tab refresh already has the roster that rendered the admin workspace.
// Reuse it for that one immediate re-render instead of displaying the global
// loader and issuing a duplicate roster request after the lazy tab finishes.
let adminRosterSnapshot = null;
let adminRosterCohortSelection = 'all';

// Secondary admin surfaces are deliberately loaded on first tab selection.
// This cache is page-session state only; it contains no credentials or raw
// query telemetry and avoids repeating the same bounded read after a render.
const adminLazyTabData = {
  activity: null,
  cohorts: null,
  archived: null,
};

// Activity Monitor is an operational snapshot, not an unbounded audit export.
// Keeping every participating read within this ceiling prevents a long session
// or completion history from holding the entire admin workspace hostage.
const ADMIN_ACTIVITY_ROW_LIMIT = 250;
const ADMIN_GRADED_ROW_LIMIT = 500;
const ADMIN_ACTIVITY_LOAD_TIMEOUT_MS = 12000;

function withAdminReadTimeout(label, promise, timeoutMs = ADMIN_ACTIVITY_LOAD_TIMEOUT_MS) {
  let timer = null;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error(`${label} took longer than ${Math.round(timeoutMs / 1000)} seconds. Please try again.`)), timeoutMs);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

function resetAdminLazyTabData() {
  adminLazyTabData.activity = null;
  adminLazyTabData.cohorts = null;
  adminLazyTabData.archived = null;
}

/* ------------------------------------------------- completion-speed review flags */
/* Bug-bounty finding, 2026-09-01 (docs/handoffs/NEXT_SESSION.md, supabase/migrations/
 * 20260901103000_completion_integrity_guards.sql): that migration's guard
 * trigger stops a student from marking a module complete with zero recorded
 * lab work, but it can't prove a *specific* completed lab attempt belongs to
 * a *specific* completed module — the DB-side modules/labs catalogue that
 * would let it was deliberately dropped in favor of portal/data.js
 * (20260828160000_simplify_schema.sql). A determined student could still
 * fabricate one plausible-looking lab_attempts row per module they want to
 * fake. What that kind of forgery can't fake is time: module_progress.
 * started_at is stamped the moment a student first opens a module's content
 * (markModuleContentOpened -> markModuleInProgressRemote), and completed_at
 * when they finish it — a human reading real curriculum content (150-720
 * credited minutes per SOC module, per program_course_hours) cannot compress
 * that to seconds, but a scripted direct-API forgery naturally does.
 *
 * This is a REVIEW signal, not a verdict — flagged accounts need a human
 * look, not automatic action. It also has real, legitimate explanations:
 * a student who already knows the material (prior experience, re-taking
 * after a reset), reviewed the content in an earlier session before this
 * server-recorded started_at, or has multiple tabs/devices open can all
 * trip the same threshold. The admin UI says this explicitly wherever the
 * flag appears — never present it as confirmed misconduct. */
const FAST_MODULE_COMPLETION_MS = 3 * 60 * 1000;   // 3 minutes start-to-finish
const FAST_TRACK_COMPLETION_MS = 24 * 60 * 60 * 1000; // 24 hours enrollment-to-completion

function formatDuration(ms) {
  if (ms < 60 * 1000) return `${Math.max(1, Math.round(ms / 1000))} sec`;
  if (ms < 60 * 60 * 1000) return `${Math.round(ms / (60 * 1000))} min`;
  if (ms < 24 * 60 * 60 * 1000) return `${(ms / (60 * 60 * 1000)).toFixed(1)} hr`;
  return `${(ms / (24 * 60 * 60 * 1000)).toFixed(1)} days`;
}

/* moduleProgressRows: bulk-fetched, admin-visible 'complete' rows across all
 * students (module_progress_admin_read policy). Returns Map<user_id,
 * reason[]> — only students with at least one review-worthy signal appear. */
function buildCheatingReviewFlags(dashboardRows, moduleProgressRows) {
  const flags = new Map();
  const addReason = (userId, reason) => {
    if (!flags.has(userId)) flags.set(userId, []);
    flags.get(userId).push(reason);
  };

  (moduleProgressRows || []).forEach((row) => {
    if (row.state !== 'complete' || !row.started_at || !row.completed_at) return;
    const elapsedMs = new Date(row.completed_at).getTime() - new Date(row.started_at).getTime();
    if (elapsedMs >= 0 && elapsedMs < FAST_MODULE_COMPLETION_MS) {
      addReason(row.user_id, `Module ${row.module_key} marked complete ${formatDuration(elapsedMs)} after being opened`);
    }
  });

  (dashboardRows || []).forEach((row) => {
    if (!row.user_id || !row.enrollmentDate || !row.completionDate) return;
    const elapsedMs = new Date(row.completionDate).getTime() - new Date(row.enrollmentDate).getTime();
    if (elapsedMs >= 0 && elapsedMs < FAST_TRACK_COMPLETION_MS && (row.modules_complete || 0) >= (row.modules_total || 12)) {
      addReason(row.user_id, `Entire track completed ${formatDuration(elapsedMs)} after enrollment`);
    }
  });

  return flags;
}

/* ----------------------------------------- admin-provision Edge Function */

/* Calls supabase/functions/admin-provision (COHORT_USER_LIFECYCLE_SPRINT_
 * PLAN.md Sprint 3/4) for the "Generate New User" and "Generate New Cohort"
 * admin panel actions. Reuses the exact session-access idiom already used by
 * currentUser() above (mntSupabase.auth.getSession()) rather than inventing a
 * new one. The function URL is derived from MNT_SUPABASE_URL exactly as the
 * sprint plan specifies — that constant is declared in
 * portal/supabase-config.js, a sibling plain <script> loaded before this
 * file, so it is already in scope here the same way mntSupabase itself is. */
async function callAdminProvision(action, payload) {
  const { data: { session } } = await mntSupabase.auth.getSession();
  const accessToken = session && session.access_token;
  if (!accessToken) throw new Error('No active admin session. Sign in again and retry.');

  const res = await fetch(`${MNT_SUPABASE_URL}/functions/v1/admin-provision`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify({ action, ...payload }),
  });

  let body = null;
  try {
    body = await res.json();
  } catch {
    // Fall through with body still null — handled below.
  }
  if (!res.ok) {
    throw new Error((body && body.error) || `admin-provision request failed (status ${res.status}).`);
  }
  if (!body) throw new Error('admin-provision returned an unexpected empty response.');
  return body;
}

/* One-click-to-select-all for the plaintext credential blocks below, per the
 * sprint plan's "copyable... plain text selection is fine — do not add a
 * clipboard-API dependency" instruction. Re-wired every time a result panel's
 * innerHTML is replaced, since DOM nodes (and any listeners on them) are
 * discarded on each re-render — same rule as every other post-render wiring
 * step in this file. */
function wireSelectAllBlocks(container) {
  if (!container) return;
  container.querySelectorAll('[data-select-all]').forEach((el) => {
    el.addEventListener('click', () => {
      const range = document.createRange();
      range.selectNodeContents(el);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    });
  });
}

async function toggleCredentialsPanel(studentId, btn, trackCode) {
  const panel = document.querySelector(`[data-cred-panel="${studentId}"]`);
  const inner = document.querySelector(`[data-cred-panel-inner="${studentId}"]`);
  const chevron = document.querySelector(`[data-cred-chevron="${studentId}"]`);
  if (!panel || !inner) return;

  const isOpen = btn.getAttribute('aria-expanded') === 'true';
  if (isOpen) {
    panel.style.maxHeight = '0px';
    btn.setAttribute('aria-expanded', 'false');
    if (chevron) chevron.style.transform = '';
    return;
  }

  btn.setAttribute('aria-expanded', 'true');
  if (chevron) chevron.style.transform = 'rotate(90deg)';
  if (!inner.dataset.loaded) {
    // Rotate password lives inside the expanded panel, away from the row's
    // chevron, so it can't be hit by accident. Admins only.
    const rotateButton = btn.dataset.canRotate === '1'
      ? `<button type="button" data-rotate-password="${esc(studentId)}" class="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-md text-xs font-sans font-semibold text-gray-600 bg-white border border-gray-200 hover:text-[var(--mn-mission-blue)] hover:border-[var(--mn-mission-blue)]" title="Generate a new password for this account and sign out its sessions"><i class="ri-key-2-line"></i>Rotate password</button>`
      : '';
    inner.innerHTML = '<p class="text-sm text-gray-600">Loading credentials…</p>';
    panel.style.maxHeight = '48px';
    const { data, error } = await mntSupabase
      .from('student_credentials')
      .select('password, created_at')
      .eq('student_id', studentId)
      .maybeSingle();

    if (error) {
      inner.innerHTML = `<p class="text-sm text-red-600">Could not load credentials — ${esc(error.message)}</p>`;
    } else if (!data) {
      inner.innerHTML = `<div class="flex items-center gap-6">
        <p class="text-sm text-gray-600">No stored password for this account — it was likely created before this feature existed, or the write failed at creation time.</p>
        ${rotateButton}
      </div>`;
    } else {
      inner.innerHTML = `
        <p class="text-xs font-semibold uppercase tracking-widest text-gray-600 mb-2">Login Credentials</p>
        <div class="flex items-center gap-6">
        <pre data-select-all tabindex="0" class="inline-block bg-white border border-gray-200 rounded-lg p-3 text-sm font-mono text-gray-900 cursor-text overflow-x-auto" title="Click to select all">Student ID: ${esc(studentId)}${accountNameText(studentId) ? `\nName:       ${esc(accountNameText(studentId))}` : ''}
Password:   ${esc(data.password)}</pre>
        ${rotateButton}
        </div>
        <p class="text-xs text-gray-600 mt-2">Generated ${new Date(data.created_at).toLocaleDateString()}</p>`;
      wireSelectAllBlocks(inner);
    }
    if (['SOCANINST', 'HDINST'].includes(trackCode)) {
      const offboard = document.createElement('div');
      offboard.className = 'mt-4 pt-4 border-t border-red-100';
      offboard.innerHTML = `<p class="text-xs text-gray-600 mb-2">Offboarding automatically downloads a non-secret account archive, then permanently deletes this instructor account, active sessions, course assignment, and stored credential.</p>
        <button type="button" data-delete-instructor="${esc(studentId)}" class="text-xs font-semibold text-red-700 hover:text-red-900 hover:underline">Delete instructor account</button>
        <p data-delete-instructor-status class="text-xs mt-2" aria-live="polite"></p>`;
      inner.appendChild(offboard);
      const deleteButton = offboard.querySelector('[data-delete-instructor]');
      const deleteStatus = offboard.querySelector('[data-delete-instructor-status]');
      deleteButton.addEventListener('click', async () => {
        if (!window.confirm(`Permanently delete ${accountLabelText(studentId)}? This cannot be undone.`)) return;
        deleteButton.disabled = true;
        deleteStatus.textContent = 'Deleting instructor account…';
        try {
          const result = await callAdminProvision('delete_instructor', { student_id: studentId });
          if (!result.archive) throw new Error('The account was not deleted because its offboarding archive was unavailable.');
          downloadJsonFile(
            result.archive,
            `instructor-offboarding-${studentId}-${new Date().toISOString().slice(0, 10)}.json`,
          );
          deleteStatus.className = 'text-xs mt-2 text-green-700';
          deleteStatus.textContent = 'Instructor account deleted. Refreshing the roster…';
          await render({ reuseAdminRoster: false });
        } catch (deleteError) {
          deleteButton.disabled = false;
          deleteStatus.className = 'text-xs mt-2 text-red-700';
          deleteStatus.textContent = `Could not delete the instructor account: ${deleteError && deleteError.message ? deleteError.message : String(deleteError)}`;
        }
      });
    }
    inner.dataset.loaded = '1';
  }
  panel.style.maxHeight = `${panel.scrollHeight}px`;
}

/* Roster "Rotate password": first click arms the button, a second click
 * within 5s rotates via admin-provision's rotate_password action, then
 * admin_force_sign_out() revokes sessions opened with the old password. The
 * new password is shown by reloading the row's credentials panel. */
async function rotateAccountPassword(rotateBtn) {
  let btn = rotateBtn;
  const studentId = btn.getAttribute('data-rotate-password');
  if (btn.dataset.armed !== '1') {
    btn.dataset.armed = '1';
    btn.dataset.label = btn.innerHTML;
    btn.innerHTML = '<i class="ri-error-warning-line"></i>Click again to confirm';
    btn.classList.add('text-red-700', 'border-red-300');
    btn._disarm = setTimeout(() => {
      btn.dataset.armed = '';
      btn.innerHTML = btn.dataset.label;
      btn.classList.remove('text-red-700', 'border-red-300');
    }, 5000);
    return;
  }
  clearTimeout(btn._disarm);
  btn.dataset.armed = '';
  btn.disabled = true;
  btn.innerHTML = '<i class="ri-loader-4-line"></i>Rotating…';
  let note;
  try {
    const result = await callAdminProvision('rotate_password', { student_id: studentId });
    const { error: signOutError } = await mntSupabase.rpc('admin_force_sign_out', { target_user_id: result.user_id });
    note = signOutError
      ? 'Password rotated, but existing sessions could not be signed out.'
      : 'Password rotated; existing sessions signed out.';
    if (!result.credential_stored) {
      note += ` The lookup copy failed to save — record this now: ${result.password}`;
    }
    const inner = document.querySelector(`[data-cred-panel-inner="${studentId}"]`);
    const credBtn = document.querySelector(`[data-view-credentials="${studentId}"]`);
    if (inner && credBtn) {
      delete inner.dataset.loaded;
      if (credBtn.getAttribute('aria-expanded') === 'true') credBtn.setAttribute('aria-expanded', 'false');
      await toggleCredentialsPanel(studentId, credBtn, credBtn.getAttribute('data-credential-track'));
      btn = inner.querySelector('[data-rotate-password]') || btn;
    }
    btn.innerHTML = '<i class="ri-check-line"></i>Rotated';
    btn.classList.remove('text-red-700', 'border-red-300');
    btn.classList.add('text-green-700', 'border-green-300');
  } catch (err) {
    note = `Could not rotate password: ${err && err.message ? err.message : String(err)}`;
    btn.disabled = false;
    btn.innerHTML = btn.dataset.label;
    btn.classList.remove('text-red-700', 'border-red-300');
  }
  btn.title = note;
  const status = document.getElementById('admin-report-status');
  if (status) status.textContent = `${accountLabelText(studentId)}: ${note}`;
}

/* Readable "3h 20m" formatting for a single admin_site_sessions row's own
 * duration_minutes. Deliberately labeled "site time" everywhere it's shown
 * in the UI, never "hours" alone — matches site_sessions' own migration
 * comment that this is operational visibility only, not an
 * instructional/credited/attendance figure (that remains
 * computeFixedCreditHours() elsewhere in this file). */
function formatSiteMinutes(totalMinutes) {
  const minutes = Math.max(0, Math.round(Number(totalMinutes) || 0));
  const hours = Math.floor(minutes / 60);
  const remainder = minutes % 60;
  return hours > 0 ? `${hours}h ${remainder}m` : `${remainder}m`;
}

/* "City, Region, Country" for a login_events row, from the geo_* columns
 * supabase/functions/record-login-geo fills in shortly after the sign-in row
 * is inserted (20260901130000_login_event_geo.sql). Any of the three can be
 * missing (a coarser lookup, or a provider that didn't return one), so this
 * joins only whatever is present rather than showing blank commas; returns
 * '—' when nothing has landed yet (enrichment is async and best-effort — see
 * this tab's own "not proof of anything by itself" framing). */
function formatLoginLocation(ev) {
  const parts = [ev.geo_city, ev.geo_region, ev.geo_country].filter(Boolean);
  return parts.length ? parts.join(', ') : '—';
}

function viewAdmin(user, rows, error, activeStudents, extra) {
  const {
    cheatingFlagsByUserId = new Map(), loginEvents = [], activityRowLimit = ADMIN_ACTIVITY_ROW_LIMIT,
    activityLoadError = null, cohorts = [], cohortStudentCounts = new Map(), archivedStudents = [],
    siteSessionsByStudentId = new Map(), gradingQueueRows = [], openLabRedoRows = [],
    unreadMessageRows = [], facultyMessageRows = [], facultyMessageTrackCodes: assignedFacultyMessageTrackCodes = [],
    activeTrackCode = null, activeTab: requestedAdminTab = 'progress', normalizedTrackData = {},
  } = extra || {};
  const instructorDashboard = !!(user.isInstructor && !user.isAdmin);
  const facultyMessageTrackCodes = new Set(assignedFacultyMessageTrackCodes);
  const gradingCountsByTrack = adminGradableCountsByTrack(gradingQueueRows);
  const unreadMessageCountsByTrack = new Map();
  unreadMessageRows.forEach((row) => unreadMessageCountsByTrack.set(row.track_code, (unreadMessageCountsByTrack.get(row.track_code) || 0) + 1));
  const activeCohorts = cohorts.filter((c) => !c.archived_at);
  // The Grading tab only exists inside a track workspace (below) — if the
  // admin left that workspace (e.g. back to "All Students") while still on
  // Grading, fall back to Student Progress rather than rendering a
  // still-"active" tab whose panel no longer exists in the DOM at all.
  // Grading and Graded are one "Lab Attempts" tab now (data key 'grading').
  const requestedTab = requestedAdminTab === 'graded' ? 'grading' : requestedAdminTab;
  let activeTab = (!activeTrackCode && requestedTab === 'grading') ? 'progress' : requestedTab;
  if (instructorDashboard && !['progress', 'grading', 'graded', 'messages', 'guide'].includes(activeTab)) activeTab = 'progress';
  const activeTrack = activeTrackCode ? adminTrackMeta(activeTrackCode) : null;
  // Administrators supervise every course workspace. Instructors remain
  // limited to their explicit faculty_course_assignments.
  const canManageTrackMessages = Boolean(activeTrackCode && (user.isAdmin || facultyMessageTrackCodes.has(activeTrackCode)));
  if (!canManageTrackMessages && activeTab === 'messages') activeTab = 'progress';
  // The Instructor Guide tab exists only in the SOC Analyst workspace. Its
  // content is read from public.instructor_guides, which RLS limits to admins
  // and that course's assigned instructors (soc-instructor-guide.js).
  const showInstructorGuide = canManageTrackMessages && typeof SocInstructorGuide !== 'undefined' && activeTrackCode === SocInstructorGuide.track;
  if (!showInstructorGuide && activeTab === 'guide') activeTab = 'progress';
  const rosterRows = normalizedTrackData.rosterRows || filterByTrack(rows, activeTrackCode);
  // The All Students workspace intentionally retains its cross-track detail
  // picker. A track workspace must not expose another track's student record.
  const detailStudents = normalizedTrackData.detailStudents || filterByTrack(activeStudents, activeTrackCode);
  // Grading lives inside each course's own workspace, not as a cross-track
  // list — an instructor scoped to one course should only ever see that
  // course's queue (owner's framing, 2026-09-13: "separated for each
  // instructor"). The per-card badge on the Track Administration strip
  // still shows from the All Students view (that's the whole point of the
  // notification), but the actual Grading tab only exists once you're
  // inside a specific track's workspace.
  const trackGradingQueueRows = normalizedTrackData.trackGradingQueueRows || (activeTrackCode ? filterByTrack(gradingQueueRows, activeTrackCode) : []);
  const trackOpenLabRedoRows = normalizedTrackData.trackOpenLabRedoRows || (activeTrackCode ? filterByTrack(openLabRedoRows, activeTrackCode) : []);
  const trackGradedRows = normalizedTrackData.trackGradedRows || [];
  const trackSupersededRows = normalizedTrackData.trackSupersededRows || [];
  const trackAutogradedRows = normalizedTrackData.trackAutogradedRows || [];
  const trackLegacyRows = normalizedTrackData.trackLegacyRows || [];
  const trackGradingItemCount = adminGroupGradingRows(trackGradingQueueRows).reduce((n, student) => n + student.items.length, 0);
  const trackFacultyMessageRows = normalizedTrackData.trackFacultyMessageRows || (activeTrackCode ? filterByTrack(facultyMessageRows, activeTrackCode) : []);
  const tabIsActive = (key) => key === activeTab;
  const tabBtnClass = (key) =>
    `admin-tab-btn px-4 py-2.5 text-sm font-semibold border-b-2 cursor-pointer ${
      tabIsActive(key) ? 'border-[var(--mn-mission-blue-dark)] text-[var(--mn-mission-blue-dark)]' : 'border-transparent text-gray-600 hover:text-[var(--mn-mission-blue-dark)]'
    }`;
  const cheatingFlagsByStudentId = new Map(
    rows.filter((r) => cheatingFlagsByUserId.has(r.user_id)).map((r) => [r.student_id, cheatingFlagsByUserId.get(r.user_id)])
  );
  activeStudents = activeStudents || [];
  // Summary statistics are based on the local dashboard state, not the raw
  // backend rows. The ADMIN account is filtered out upstream.
  let totalStudents = rows.length;
  const enrolledRows = rows.filter((r) => r.enrolled !== false);
  let notEnrolled = totalStudents - enrolledRows.length;
  let notStarted = enrolledRows.filter((r) => programWorkItemProgress(r).completed === 0 && (r.modules_in_progress || 0) === 0).length;
  let complete = enrolledRows.filter(programRequirementsComplete).length;
  let inProgress = enrolledRows.length - notStarted - complete;
  let avgComplete = enrolledRows.length > 0
    ? enrolledRows.reduce((sum, r) => sum + programWorkItemProgress(r).percent, 0) / enrolledRows.length
    : 0;

  // Track options for filter
  const trackSet = new Set(rows.map((r) => r.track_code));
  const trackOptions = Array.from(trackSet).sort();

  // Pairs each login_events row with its own admin_site_sessions row for the
  // Activity Monitor table below. The two tables share no foreign key —
  // secure-login inserts both records in sequence, so this matches by nearest
  // started_at to occurred_at, per student, within a tight tolerance.
  // usedSiteSessionIds prevents the same site_sessions
  // row (e.g. from a rapid double sign-in) from being claimed by two
  // different login_events rows. A login from before the site_sessions
  // table existed (or a row that never matched) correctly finds nothing.
  const SITE_SESSION_MATCH_TOLERANCE_MS = 30 * 1000;
  const usedSiteSessionIds = new Set();
  const matchSiteSession = (ev) => {
    const candidates = (siteSessionsByStudentId.get(ev.student_id) || [])
      .filter((s) => !usedSiteSessionIds.has(s.id));
    if (candidates.length === 0) return null;
    const evMs = new Date(ev.occurred_at).getTime();
    let best = null;
    let bestDiffMs = Infinity;
    candidates.forEach((s) => {
      const diffMs = Math.abs(new Date(s.started_at).getTime() - evMs);
      if (diffMs < bestDiffMs) {
        bestDiffMs = diffMs;
        best = s;
      }
    });
    if (!best || bestDiffMs > SITE_SESSION_MATCH_TOLERANCE_MS) return null;
    usedSiteSessionIds.add(best.id);
    return best;
  };

  return `${header(user)}
  <main>
    <section class="py-8 px-8">
      <div class="max-w-6xl mx-auto">
        <div class="mb-3">
          <div class="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h1 class="text-3xl font-bold text-[var(--mn-mission-blue-dark)]">${instructorDashboard ? 'Course Dashboard' : 'Student Progress'}</h1>
            <span class="text-sm text-gray-600">${instructorDashboard ? 'Monitor progress and support learners in your assigned course.' : 'Monitor student progress across all programs.'}</span>
          </div>
          ${activeTrack ? `<div class="mt-2 flex flex-wrap items-center gap-3">${instructorDashboard ? '' : '<a href="#/admin" class="text-sm font-semibold text-[var(--mn-mission-blue-dark)] hover:underline">← All Students</a>'}<span class="text-sm text-gray-600">${esc(activeTrack.title)}</span></div>` : ''}
        </div>

        <div class="flex gap-2 border-b border-gray-200 mb-5 flex-wrap" role="tablist">
          <button type="button" role="tab" aria-selected="${tabIsActive('progress')}" data-admin-tab="progress" class="${tabBtnClass('progress')}">Student Progress</button>
          ${!instructorDashboard ? `<button type="button" role="tab" aria-selected="${tabIsActive('activity')}" data-admin-tab="activity" class="${tabBtnClass('activity')}">
            Student Activity Monitor${cheatingFlagsByStudentId.size ? ` <span class="ml-1 inline-flex items-center justify-center min-w-[1.25rem] h-5 px-1 rounded-full text-xs font-bold bg-amber-100 text-amber-700">${cheatingFlagsByStudentId.size}</span>` : ''}
          </button>
          <button type="button" role="tab" aria-selected="${tabIsActive('cohorts')}" data-admin-tab="cohorts" class="${tabBtnClass('cohorts')}">Cohorts</button>
          <button type="button" role="tab" aria-selected="${tabIsActive('archived')}" data-admin-tab="archived" class="${tabBtnClass('archived')}">Archived Students</button>` : ''}
          ${activeTrackCode ? `<button type="button" role="tab" aria-selected="${tabIsActive('grading')}" data-admin-tab="grading" class="${tabBtnClass('grading')}">
            Lab Attempts${trackGradingItemCount ? ` <span aria-label="${trackGradingItemCount} awaiting review" class="ml-1 inline-flex items-center justify-center min-w-[1.25rem] h-5 px-1 rounded-full text-xs font-bold bg-red-100 text-red-700">${trackGradingItemCount}</span>` : ''}
          </button>
${canManageTrackMessages ? `<button type="button" role="tab" aria-selected="${tabIsActive('messages')}" data-admin-tab="messages" class="${tabBtnClass('messages')} inline-flex items-center gap-1.5" aria-label="Course messages${(unreadMessageCountsByTrack.get(activeTrackCode) || 0) ? `, ${unreadMessageCountsByTrack.get(activeTrackCode)} unread` : ''}">
            <i class="ri-notification-3-line" aria-hidden="true"></i> Messages${(unreadMessageCountsByTrack.get(activeTrackCode) || 0) ? ` <span class="inline-flex items-center justify-center min-w-[1.25rem] h-5 px-1 rounded-full text-xs font-bold bg-blue-100 text-blue-700">${unreadMessageCountsByTrack.get(activeTrackCode)}</span>` : ''}
          </button>` : ''}
${showInstructorGuide ? `<button type="button" role="tab" aria-selected="${tabIsActive('guide')}" data-admin-tab="guide" class="${tabBtnClass('guide')} inline-flex items-center gap-1.5">
            <i class="ri-book-open-line" aria-hidden="true"></i> Instructor Guide
          </button>` : ''}` : ''}
        </div>

        <div id="admin-tab-panel-progress" ${tabIsActive('progress') ? '' : 'hidden'}>
        ${
          error
            ? `<div class="bg-red-50 border border-red-200 rounded-xl p-6 mb-8">
                 <div class="flex items-start gap-4">
                   <i class="ri-error-warning-line text-2xl text-red-600 flex-shrink-0 mt-0.5"></i>
                   <div>
                     <h3 class="font-semibold text-red-900 mb-1">Could not load student progress</h3>
                     <p class="text-red-700 text-sm">There was an error retrieving the data. Please try again.</p>
                   </div>
                 </div>
               </div>`
            : rows.length === 0
            ? `<div class="bg-gray-50 border border-gray-200 rounded-xl p-12 text-center">
                 <div class="w-12 h-12 mx-auto flex items-center justify-center rounded-xl bg-gray-100 mb-4">
                   <i class="ri-inbox-line text-2xl text-gray-600"></i>
                 </div>
                 <p class="text-gray-600 text-base">No students provisioned yet.</p>
               </div>`
            : `<div class="flex flex-col">
                 ${!activeTrackCode ? `
                 <div class="order-1 grid grid-cols-3 md:grid-cols-6 gap-2 mb-4">
                   <div class="bg-white border border-gray-200 rounded-lg px-2.5 py-1.5">
                     <p class="text-gray-600 text-xs font-semibold uppercase tracking-wide leading-tight">Total Student Accounts</p>
                     <p class="text-base font-bold text-[var(--mn-mission-blue-dark)] leading-tight">${totalStudents}</p>
                   </div>
                   <div class="bg-white border border-gray-200 rounded-lg px-2.5 py-1.5">
                     <p class="text-gray-600 text-xs font-semibold uppercase tracking-wide leading-tight">Enrolled</p>
                     <p class="text-base font-bold text-[var(--mn-mission-blue-dark)] leading-tight">${enrolledRows.length}</p>
                   </div>
                   <div class="bg-white border border-gray-200 rounded-lg px-2.5 py-1.5">
                     <p class="text-gray-600 text-xs font-semibold uppercase tracking-wide leading-tight">Not Enrolled</p>
                     <p class="text-base font-bold text-gray-600 leading-tight">${notEnrolled}</p>
                   </div>
                   <div class="bg-white border border-gray-200 rounded-lg px-2.5 py-1.5">
                     <p class="text-gray-600 text-xs font-semibold uppercase tracking-wide leading-tight">Not Started</p>
                     <p class="text-base font-bold text-gray-600 leading-tight">${notStarted}</p>
                   </div>
                   <div class="bg-white border border-gray-200 rounded-lg px-2.5 py-1.5">
                     <p class="text-gray-600 text-xs font-semibold uppercase tracking-wide leading-tight">In Progress</p>
                     <p class="text-base font-bold text-[var(--mn-mission-blue)] leading-tight">${inProgress}</p>
                   </div>
                   <div class="bg-white border border-gray-200 rounded-lg px-2.5 py-1.5">
                     <p class="text-gray-600 text-xs font-semibold uppercase tracking-wide leading-tight">Complete</p>
                     <p class="text-base font-bold text-[#22c55e] leading-tight">${complete}</p>
                   </div>
                 </div>

                 <!-- Controls -->
                 <div class="order-4 flex flex-col gap-1.5 mb-1.5">
                   <div class="flex flex-wrap xl:flex-nowrap items-center gap-1.5">
                     <div class="flex items-center gap-1.5">
                       <label for="track-filter" class="text-xs font-semibold uppercase tracking-widest text-gray-600 whitespace-nowrap">Filter by Track</label>
                       <select id="track-filter" class="border border-gray-200 rounded-lg px-2 py-1.5 text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#123754]/20">
                         <option value="">All Tracks</option>
                         ${trackOptions.map((track) => `<option value="${esc(track)}">${esc(track)}</option>`).join('')}
                       </select>
                     </div>
                     <div class="flex items-center gap-1.5 whitespace-nowrap">
                       <input type="checkbox" id="hide-not-started" class="w-3.5 h-3.5 rounded border-gray-200 text-[var(--mn-mission-blue)] cursor-pointer" />
                       <label for="hide-not-started" class="text-xs text-gray-600 cursor-pointer">Hide Not Started</label>
                     </div>
                   </div>
                   <div class="grid grid-cols-3 md:grid-cols-6 gap-2">
                     <button class="inline-flex w-full items-center justify-center gap-1.5 bg-white border border-gray-200 text-[var(--mn-mission-blue-dark)] hover:border-[var(--mn-mission-blue-dark)] hover:bg-[#f0f4f8] font-semibold px-2 py-1.5 rounded-lg text-xs shadow-sm transition-all cursor-pointer" data-action="admin-toggle-generate-user" aria-expanded="false" aria-controls="admin-generate-user-panel" type="button">Generate New User</button>
                     <button class="inline-flex w-full items-center justify-center gap-1.5 bg-white border border-gray-200 text-[var(--mn-mission-blue-dark)] hover:border-[var(--mn-mission-blue-dark)] hover:bg-[#f0f4f8] font-semibold px-2 py-1.5 rounded-lg text-xs shadow-sm transition-all cursor-pointer" data-action="admin-toggle-generate-cohort" aria-expanded="false" aria-controls="admin-generate-cohort-panel" type="button">Generate New Cohort</button>
                     <button class="inline-flex w-full items-center justify-center gap-1.5 bg-white border border-gray-200 text-[#c2410c] hover:text-[#9a3412] hover:border-[var(--mn-mission-blue)] hover:bg-[#fff7ed] font-semibold px-2 py-1.5 rounded-lg text-xs shadow-sm transition-all cursor-pointer" data-action="admin-save-progress-file" type="button" title="Download one recoverable progress snapshot for every student in the current filtered scope">Save Progress File (All Students)</button>
                     <button class="inline-flex w-full items-center justify-center gap-1.5 bg-white border border-gray-200 text-[var(--mn-mission-blue-dark)] hover:border-[var(--mn-mission-blue-dark)] hover:bg-[#f0f4f8] font-semibold px-2 py-1.5 rounded-lg text-xs shadow-sm transition-all cursor-pointer" data-action="admin-toggle-enrollment-planning" aria-expanded="false" aria-controls="admin-enrollment-planning-panel" type="button">Enrollment Planning</button>
                     <button class="inline-flex w-full items-center justify-center gap-1.5 bg-[var(--mn-mission-blue)] hover:bg-[var(--mn-mission-blue-dark)] text-white font-semibold px-2.5 py-1.5 rounded-lg text-xs shadow-sm transition-all cursor-pointer" data-action="admin-toggle-generate-diploma" aria-expanded="false" aria-controls="admin-generate-diploma-panel" type="button">Generate Diploma</button>
                     <button class="inline-flex w-full items-center justify-center gap-1.5 bg-[var(--mn-mission-blue)] hover:bg-[var(--mn-mission-blue-dark)] text-white font-semibold px-2.5 py-1.5 rounded-lg text-xs shadow-sm transition-all cursor-pointer" data-action="admin-generate-report" aria-expanded="false" aria-controls="admin-report-preview" type="button">Preview &amp; Generate Report</button>
                   </div>

                   <!-- Sprint 4: "Generate New User" — one auto-enrolled student
                        account on demand, via supabase/functions/admin-provision.
                        COHORT_USER_LIFECYCLE_SPRINT_PLAN.md. -->
                   <div id="admin-generate-user-panel" class="acc-body">
                    <div><div class="bg-white border border-gray-200 rounded-xl p-4 mb-3">
                     <h3 class="text-sm font-bold text-[var(--mn-mission-blue-dark)] mb-1">Generate Account</h3>
                     <p class="text-xs text-gray-600 mb-3">Create a student account or an instructor account. Student accounts begin unassigned and not enrolled. An instructor is assigned to exactly the course selected below and can only open that course dashboard. The password is shown once — copy it now.</p>
                     <div class="grid sm:grid-cols-2 gap-3 mb-3">
                       <label class="text-xs font-semibold text-gray-600">First name
                         <input id="gen-user-first-name" type="text" required maxlength="80" autocomplete="off" class="block mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm font-normal text-gray-900" />
                       </label>
                       <label class="text-xs font-semibold text-gray-600">Last name
                         <input id="gen-user-last-name" type="text" required maxlength="80" autocomplete="off" class="block mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm font-normal text-gray-900" />
                       </label>
                     </div>
                     <div class="grid sm:grid-cols-4 gap-3 items-end">
                       <label class="text-xs font-semibold text-gray-600">Account type
                         <select id="gen-user-role" class="block mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm font-normal text-gray-900">
                           <option value="student">Student</option>
                           <option value="instructor">Course instructor</option>
                         </select>
                       </label>
                       <label class="text-xs font-semibold text-gray-600">Track
                         <select id="gen-user-track" class="block mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm font-normal text-gray-900">
                           <option value="SOCAN">SOCAN — SOC Analyst</option>
                           <option value="HDESK">HDESK — IT Support</option>
                           <option value="AIENG">AIENG — AI/ML</option>
                           <option value="ELECT">ELECT — Electrical</option>
                           <option value="ADMIN">ADMIN</option>
                         </select>
                       </label>
                       <label id="gen-user-cohort-label" class="text-xs font-semibold text-gray-600">Cohort (optional)
                         <select id="gen-user-cohort" class="block mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm font-normal text-gray-900">
                           <option value="">No cohort</option>
                           ${activeCohorts.map((c) => `<option value="${esc(c.id)}">${esc(c.name)}</option>`).join('')}
                         </select>
                       </label>
                       <button type="button" data-action="admin-generate-user-submit" class="bg-[var(--mn-mission-blue)] hover:bg-[var(--mn-mission-blue-dark)] text-white font-semibold px-4 py-2 rounded-lg text-sm cursor-pointer">Generate</button>
                     </div>
                     <div id="admin-generate-user-status" class="text-sm text-gray-600 mt-2"></div>
                     <div id="admin-generate-user-result" class="mt-2"></div>
                    </div></div>
                   </div>

                   <!-- Sprint 4: "Generate New Cohort" — names a cohort and
                        batch-generates a chosen student count per track into it
                        in one action, via the same Edge Function. -->
                   <div id="admin-generate-cohort-panel" class="acc-body">
                    <div><div class="bg-white border border-gray-200 rounded-xl p-4 mb-3">
                     <h3 class="text-sm font-bold text-[var(--mn-mission-blue-dark)] mb-1">Generate New Cohort</h3>
                     <p class="text-xs text-gray-600 mb-3">Creates a named cohort and immediately batch-generates the chosen number of student accounts per track into it. Every generated password appears once, in the roster table below — copy it now, it is not shown again.</p>
                     <div class="grid sm:grid-cols-2 gap-3 mb-3">
                       <label class="text-xs font-semibold text-gray-600">Cohort name
                         <input id="gen-cohort-name" type="text" placeholder="e.g. Fall 2026 intake" class="block mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm font-normal text-gray-900" />
                       </label>
                       <label class="text-xs font-semibold text-gray-600">Start date
                         <input id="gen-cohort-start" type="date" class="block mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm font-normal text-gray-900" />
                         <span class="block mt-1 text-xs font-normal text-gray-600">Cohort runs exactly 6 weeks from this date — end date is set automatically.</span>
                       </label>
                     </div>
                     <p class="text-xs font-semibold text-gray-600 mb-2">Students per track (0 = none)</p>
                     <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-3">
                       <label class="text-xs font-semibold text-gray-600">SOCAN
                         <input id="gen-cohort-count-SOCAN" type="number" min="0" step="1" value="0" class="block mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm font-normal text-gray-900" />
                       </label>
                       <label class="text-xs font-semibold text-gray-600">HDESK
                         <input id="gen-cohort-count-HDESK" type="number" min="0" step="1" value="0" class="block mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm font-normal text-gray-900" />
                       </label>
                       <label class="text-xs font-semibold text-gray-600">AIENG
                         <input id="gen-cohort-count-AIENG" type="number" min="0" step="1" value="0" class="block mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm font-normal text-gray-900" />
                       </label>
                       <label class="text-xs font-semibold text-gray-600">ELECT
                         <input id="gen-cohort-count-ELECT" type="number" min="0" step="1" value="0" class="block mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm font-normal text-gray-900" />
                       </label>
                     </div>
                     <button type="button" data-action="admin-generate-cohort-submit" class="bg-[var(--mn-mission-blue)] hover:bg-[var(--mn-mission-blue-dark)] text-white font-semibold px-4 py-2 rounded-lg text-sm cursor-pointer">Generate cohort</button>
                     <div id="admin-generate-cohort-status" class="text-sm text-gray-600 mt-2"></div>
                     <div id="admin-generate-cohort-result" class="mt-2"></div>
                    </div></div>
                   </div>

                   <!-- "Generate Diploma" — renders a print-ready diploma for
                        one student. The typed name exists only in the DOM for
                        this render and is discarded (never sent to Supabase
                        or any storage) when the certificate closes; see
                        openDiplomaCertificate() / closeDiplomaCertificate(). -->
                   <div id="admin-generate-diploma-panel" class="acc-body">
                    <div><div class="bg-white border border-gray-200 rounded-xl p-4 mb-3">
                     <h3 class="text-sm font-bold text-[var(--mn-mission-blue-dark)] mb-1">Generate Diploma</h3>
                     <p class="text-xs text-gray-600 mb-3">Renders a printable diploma for one student, titled to match their track. Only enrolled students who have completed every technical module (including the module 12 capstone) and, on M360-required tracks, every M360 requirement are eligible. Accounts flagged as test accounts are always listed and always get a watermarked TEST PREVIEW, which is not a valid diploma. The name printed on the diploma is the student's stored first and last name (use Edit name in the student detail panel to set or correct it).</p>
                     <div class="grid sm:grid-cols-2 xl:grid-cols-4 gap-3 items-end mb-3">
                       <label class="text-xs font-semibold text-gray-600 xl:col-span-2">Student
                         <select id="diploma-student-select" class="block mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm font-normal text-gray-900">
                           ${diplomaStudentOptionsHtml(rows)}
                         </select>
                         ${rows.filter((r) => r.enrolled !== false && r.program_requirements_complete).length === 0 ? '<span class="block mt-1 text-xs text-gray-600">No enrolled student has completed every technical module and M360 requirement yet.</span>' : ''}
                       </label>
                       <button type="button" data-action="admin-generate-diploma-submit" class="bg-[var(--mn-mission-blue)] hover:bg-[var(--mn-mission-blue-dark)] text-white font-semibold px-4 py-2 rounded-lg text-sm cursor-pointer">Generate Diploma</button>
                     </div>
                     <div id="admin-generate-diploma-status" class="text-sm text-gray-600"></div>
                    </div></div>
                   </div>

                   <div id="admin-enrollment-planning-panel" class="acc-body">
                    <div><section class="bg-white border border-gray-200 rounded-xl p-4 mb-3" aria-labelledby="academic-record-heading">
                     <h2 id="academic-record-heading" class="text-sm font-bold text-[var(--mn-mission-blue-dark)]">Current enrollment planning record</h2>
                     <p class="text-xs text-gray-600 mt-1 mb-3">Set scheduled dates and the reporting geography for an active enrollment. Saving does not overwrite a withdrawal or prior enrollment episode.</p>
                     <div class="grid sm:grid-cols-2 xl:grid-cols-5 gap-3 items-end">
                       <label class="text-xs font-semibold text-gray-600">Student
                         <select id="admin-planning-student" class="block mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm font-normal text-gray-900">
                           <option value="">Select an active student…</option>
                           ${rows.filter((r) => r.enrolled !== false).map((r) => `<option value="${esc(r.student_id)}">${esc(r.student_id)}${accountNameText(r) ? ` — ${esc(accountNameText(r))}` : ''} — ${esc(r.program_slug || r.track_code)}</option>`).join('')}
                         </select>
                       </label>
                       <label class="text-xs font-semibold text-gray-600">Scheduled start
                         <input id="admin-planning-start" type="date" class="block mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm font-normal text-gray-900" />
                       </label>
                       <label class="text-xs font-semibold text-gray-600">Scheduled completion
                         <input id="admin-planning-completion" type="date" class="block mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm font-normal text-gray-900" />
                       </label>
                       <label class="text-xs font-semibold text-gray-600">Reporting geography
                         <select id="admin-planning-geography" class="block mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm font-normal text-gray-900">
                           <option value="">Not recorded</option><option value="florida">Florida</option><option value="non_florida">Non-Florida</option><option value="unknown">Unknown / verify</option>
                         </select>
                       </label>
                       <button type="button" data-action="admin-save-enrollment-plan" class="bg-[var(--mn-mission-blue)] hover:bg-[var(--mn-mission-blue-dark)] text-white font-semibold px-4 py-2 rounded-lg text-sm">Save planning record</button>
                     </div>
                    </section></div>
                   </div>

                   <div id="admin-report-status" class="text-sm text-gray-600"></div>
                   <div id="admin-report-preview" class="acc-body"><div>
                     <section class="bg-white border border-gray-200 rounded-xl p-4 mb-3" aria-labelledby="annual-reporting-scope-heading">
                       <div class="flex flex-col lg:flex-row lg:items-end gap-3">
                         <div class="lg:flex-1">
                           <h2 id="annual-reporting-scope-heading" class="text-sm font-bold text-[var(--mn-mission-blue-dark)]">Annual reporting scope</h2>
                           <p class="text-xs text-gray-600 mt-1">These dates apply only to this report. Period-based Form 801 counts require the enrollment-history migration and its reporting view; the current dashboard roster is not a historical source.</p>
                         </div>
                         <label class="text-xs font-semibold text-gray-600">Period start
                           <input id="reporting-period-start" type="date" class="block mt-1 border border-gray-200 rounded-lg px-3 py-2 text-sm font-normal text-gray-900" />
                         </label>
                         <label class="text-xs font-semibold text-gray-600">Period end
                           <input id="reporting-period-end" type="date" class="block mt-1 border border-gray-200 rounded-lg px-3 py-2 text-sm font-normal text-gray-900" />
                         </label>
                         <button type="button" data-action="admin-preview-report" class="bg-[var(--mn-mission-blue)] hover:bg-[var(--mn-mission-blue-dark)] text-white font-semibold px-4 py-2 rounded-lg text-sm cursor-pointer">Preview report</button>
                       </div>
                     </section>
                     <div id="admin-report-preview-inner"></div>
                   </div></div>
                 </div>
                 ` : ''}
                 ${instructorDashboard ? '' : adminTrackAdministrationStrip(rows, activeTrackCode, activeTrackCode ? new Map(gradingCountsByTrack).set(activeTrackCode, trackGradingItemCount) : gradingCountsByTrack, unreadMessageCountsByTrack)}
                 ${activeTrack ? `<section class="order-3 bg-[#f8fafc] border border-gray-200 rounded-xl p-4 mb-4"><h2 class="text-lg font-bold text-[var(--mn-mission-blue-dark)]">${esc(activeTrack.title)} summary</h2><p class="text-sm text-gray-600 mt-1">${rosterRows.filter((r) => r.enrolled !== false).length} enrolled · ${rosterRows.filter((r) => (r.modules_complete || 0) === 0 && (r.modules_in_progress || 0) === 0).length} not started · ${rosterRows.filter((r) => (r.modules_complete || 0) >= 12).length} technical complete · ${rosterRows.filter((r) => r.m360_course_complete).length} M360 complete · ${rosterRows.filter((r) => Number(r.work_items_completed || 0) >= 18 && !r.m360_course_complete).length} verification pending</p></section>` : ''}
                 ${activeTrackCode ? adminProgramRoster(rosterRows, { cohortFilter: instructorDashboard && activeTrackCode === 'SOCAN', selectedCohort: adminRosterCohortSelection }) : ''}
                 ${!activeTrackCode ? `
                 <div class="order-3 bg-[#f8fafc] border border-gray-200 rounded-xl p-4 mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                   <p class="text-sm text-gray-600">Average progress across enrolled student accounts: <strong class="text-[var(--mn-mission-blue-dark)]">${avgComplete.toFixed(0)}%</strong></p>
                   <p class="text-xs text-gray-600">Report exports capture the current enrollment state from Supabase and a local export history in this browser.</p>
                 </div>

                 <!-- Table -->
                 <div class="order-5 overflow-x-auto">
                   <table class="w-full border-collapse">
                     <thead>
                       <tr class="border-b border-gray-200 bg-gray-50">
                         <th class="text-left px-6 py-3 text-sm font-semibold text-[var(--mn-mission-blue-dark)] cursor-pointer select-none hover:text-[var(--mn-mission-blue)]" data-sort-key="studentId">Student ID<span data-sort-arrow class="ml-1 text-xs text-gray-600"></span></th>
                         <th class="text-left px-6 py-3 text-sm font-semibold text-[var(--mn-mission-blue-dark)] cursor-pointer select-none hover:text-[var(--mn-mission-blue)]" data-sort-key="track">Track<span data-sort-arrow class="ml-1 text-xs text-gray-600"></span></th>
                         <th class="text-left px-6 py-3 text-sm font-semibold text-[var(--mn-mission-blue-dark)] cursor-pointer select-none hover:text-[var(--mn-mission-blue)]" data-sort-key="program">Program<span data-sort-arrow class="ml-1 text-xs text-gray-600"></span></th>
                         <th class="text-left px-6 py-3 text-sm font-semibold text-[var(--mn-mission-blue-dark)] cursor-pointer select-none hover:text-[var(--mn-mission-blue)]" data-sort-key="progress">Progress<span data-sort-arrow class="ml-1 text-xs text-gray-600"></span></th>
                         <th class="text-left px-6 py-3 text-sm font-semibold text-[var(--mn-mission-blue-dark)] cursor-pointer select-none hover:text-[var(--mn-mission-blue)]" data-sort-key="modules">Coursework<span data-sort-arrow class="ml-1 text-xs text-gray-600"></span></th>
                         <th class="text-left px-6 py-3 text-sm font-semibold text-[var(--mn-mission-blue-dark)] cursor-pointer select-none hover:text-[var(--mn-mission-blue)]" data-sort-key="capstone">Capstone<span data-sort-arrow class="ml-1 text-xs text-gray-600"></span></th>
                         <th class="text-left px-6 py-3 text-sm font-semibold text-[var(--mn-mission-blue-dark)] cursor-pointer select-none hover:text-[var(--mn-mission-blue)]" data-sort-key="lastActive">Last Active<span data-sort-arrow class="ml-1 text-xs text-gray-600"></span></th>
                         <th class="text-left px-6 py-3 text-sm font-semibold text-[var(--mn-mission-blue-dark)] cursor-pointer select-none hover:text-[var(--mn-mission-blue)]" data-sort-key="enrollment">Enrollment<span data-sort-arrow class="ml-1 text-xs text-gray-600"></span></th>
                         <th class="text-left px-6 py-3 text-sm font-semibold text-[var(--mn-mission-blue-dark)]"></th>
                       </tr>
                     </thead>
                     <tbody id="admin-table-body">
                       ${rosterRows.map((row) => {
                         const programmeProgress = programWorkItemProgress(row);
                         return `
                         <tr class="border-b border-gray-100 hover:bg-gray-50 transition-colors admin-table-row ${row.enrolled === false ? 'opacity-65' : ''}"
                             data-track="${esc(row.track_code)}" data-progress="${programmeProgress.percent}" data-started="${(programmeProgress.completed > 0 || (row.modules_in_progress || 0) > 0) ? '1' : '0'}" data-enrolled="${row.enrolled !== false ? '1' : '0'}">
                           <td class="px-6 py-4 text-sm text-gray-900 font-mono">
                             <button type="button" data-view-credentials="${esc(row.student_id)}" data-credential-track="${esc(row.track_code)}"${instructorDashboard ? '' : ' data-can-rotate="1"'} aria-expanded="false" class="inline-flex items-center gap-1 hover:text-[var(--mn-mission-blue)] cursor-pointer group" title="View login credentials">
                               <i class="ri-arrow-right-s-line text-gray-600 group-hover:text-[var(--mn-mission-blue)] transition-transform" data-cred-chevron="${esc(row.student_id)}"></i>
                               ${esc(row.student_id)}
                             </button>
                             ${!instructorDashboard && row.is_test_account ? '<span data-test-badge class="ml-2 inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-violet-50 text-violet-700 border border-violet-200">TEST</span>' : ''}
                             ${cheatingFlagsByStudentId.has(row.student_id) ? `<span class="ml-2 inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200 cursor-help" title="${esc(cheatingFlagsByStudentId.get(row.student_id).join(' · '))}">Review</span>` : ''}
                             ${accountNameHtml(row)}
                             ${testAccountRosterControlsHtml(row, instructorDashboard)}
                           </td>
                           <td class="px-6 py-4 text-sm text-gray-600">${esc(row.track_code)}</td>
                           <td class="px-6 py-4 text-sm text-gray-600">${esc(row.program_slug || '—')}</td>
                           <td class="px-6 py-4 text-sm">
                             <div class="flex items-center gap-2">
                               <div class="h-1.5 w-24 bg-gray-100 rounded-full overflow-hidden">
                                 <div class="h-full rounded-full" style="width: ${programmeProgress.percent}%; background-color: ${programRequirementsComplete(row) ? '#22c55e' : programmeProgress.percent > 0 ? '#f97316' : '#d1d5db'};"></div>
                               </div>
                               <span class="text-gray-600 text-xs min-w-fit">${programmeProgress.percent}%</span>
                             </div>
                           </td>
                           <td class="px-6 py-4 text-sm text-gray-600">${programmeProgress.completed} / ${programmeProgress.required}</td>
                           <td class="px-6 py-4 text-sm text-gray-600">${row.capstone_overall_score !== null && row.capstone_overall_score !== undefined ? row.capstone_overall_score.toFixed(2) : '—'}</td>
                           <td class="px-6 py-4 text-sm text-gray-600">${row.last_active !== null ? new Date(row.last_active).toLocaleDateString() : '—'}</td>
                           <td class="px-6 py-4 text-sm">
                             ${instructorDashboard ? `<span class="text-xs font-semibold text-gray-600">${esc(row.adminStateLabel)}</span>` : `<label class="inline-flex items-center gap-2 cursor-pointer">
                               <input type="checkbox" class="sr-only peer" data-admin-enrollment="${esc(row.student_id)}" ${row.enrolled !== false ? 'checked' : ''} aria-label="Enrollment for ${esc(row.student_id)}" />
                               <span class="relative w-10 h-5 rounded-full bg-gray-300 peer-checked:bg-[#22c55e] transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:w-4 after:h-4 after:bg-white after:rounded-full after:shadow after:transition-transform peer-checked:after:translate-x-5"></span>
                               <span class="text-xs font-semibold text-gray-600">${esc(row.adminStateLabel)}</span>
                             </label>`}
                             ${row.enrolled !== false && row.enrollmentDate
                               ? `<div class="ml-12 text-xs text-gray-600 mt-1">Since ${new Date(row.enrollmentDate).toLocaleDateString()}</div>`
                               : (row.enrolled === false && row.withdrawalDate
                                   ? `<div class="ml-12 text-xs text-gray-600 mt-1">Since ${new Date(row.withdrawalDate).toLocaleDateString()}</div>`
                                   : '')}
                           </td>
                           <td class="px-6 py-4 text-sm whitespace-nowrap">
                             <button type="button" data-admin-snapshot="${esc(row.student_id)}" class="text-xs font-semibold text-[var(--mn-mission-blue-dark)] hover:underline" title="Download a recoverable progress snapshot for this student">Save Progress File</button>
                           </td>
                         </tr>
                         <tr class="admin-cred-row" data-cred-row="${esc(row.student_id)}">
                           <td colspan="9" class="p-0 border-b border-gray-100">
                             <div class="overflow-hidden transition-[max-height] duration-300 ease-out" style="max-height: 0" data-cred-panel="${esc(row.student_id)}">
                               <div class="px-6 py-4 bg-[#f9fbfd]" data-cred-panel-inner="${esc(row.student_id)}"></div>
                             </div>
                           </td>
                         </tr>
                       `;
                       }).join('')}
                     </tbody>
                   </table>
                 </div>
                 ` : ''}
               </div>`
        }

        ${
          error
            ? ''
            : `<div class="mt-8">
                 <div class="mb-6">
                   <h2 class="text-2xl font-bold text-[var(--mn-mission-blue-dark)] mb-2">Student Detail</h2>
                   <div class="w-10 h-1 bg-[#f97316] rounded-full mb-3"></div>
                   <p class="text-gray-600 text-sm">Drill into one student’s technical and M360 course record. Every enrolled student appears below.</p>
                 </div>
                 ${
                   detailStudents.length === 0
                     ? `<div class="bg-gray-50 border border-gray-200 rounded-xl p-8 text-center">
                          <p class="text-gray-600 text-sm">No students are enrolled yet.</p>
                        </div>`
                     : `<div class="mb-6">
                          <label for="student-detail-select" class="block text-xs font-semibold uppercase tracking-widest text-gray-600 mb-1.5">Select a Student</label>
                          <select id="student-detail-select" class="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#123754]/20 w-full sm:w-96">
                            <option value="">Choose a student…</option>
                            ${detailStudents.map((r) => {
                              const programmeProgress = programWorkItemProgress(r);
                              return `<option value="${esc(r.student_id)}">${esc(r.student_id)}${accountNameText(r) ? ` — ${esc(accountNameText(r))}` : ''} — ${esc(r.program_slug || r.track_code)} (${programmeProgress.completed}/${programmeProgress.required} coursework${programmeProgress.completed === 0 && (r.modules_in_progress || 0) > 0 ? ', in progress' : ''})</option>`;
                            }).join('')}
                          </select>
                        </div>
                        <div id="student-detail-panel"></div>`
                 }
               </div>`
        }
        </div>

        <div id="admin-tab-panel-activity" ${tabIsActive('activity') ? '' : 'hidden'}>
          <div class="mb-6">
            <h2 class="text-2xl font-bold text-[var(--mn-mission-blue-dark)] mb-2">Student Activity Monitor</h2>
            <div class="w-10 h-1 bg-[#f97316] rounded-full mb-3"></div>
            <p class="text-gray-600 text-sm">Up to the ${activityRowLimit} most recent sign-ins, newest first. Search by student ID, track, location, or date.</p>
          </div>
          <div class="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <label class="relative block w-full sm:max-w-md">
              <span class="sr-only">Search activity logs</span>
              <input id="admin-activity-search" type="search" autocomplete="off" aria-label="Search activity logs" placeholder="Search activity logs" class="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 shadow-sm outline-none transition placeholder:text-gray-600 focus:border-[var(--mn-mission-blue-dark)] focus:ring-2 focus:ring-[#123754]/20">
            </label>
            <div class="flex items-center gap-3">
              <label class="text-xs font-semibold text-gray-600 whitespace-nowrap">Rows per page
                <select id="admin-activity-page-size" class="block mt-1 border border-gray-200 rounded-lg px-3 py-2 text-sm font-normal text-gray-900">
                  ${[10, 30, 50, 100].map((n) => `<option value="${n}" ${n === 30 ? 'selected' : ''}>${n}</option>`).join('')}
                  <option value="all">All</option>
                </select>
              </label>
              <p id="admin-activity-result-count" class="text-sm text-gray-600 whitespace-nowrap" aria-live="polite">${loginEvents.length} ${loginEvents.length === 1 ? 'sign-in' : 'sign-ins'} total</p>
            </div>
          </div>
          <div id="admin-activity-status" class="text-sm text-gray-600 mb-3" aria-live="polite"></div>
          ${
            cheatingFlagsByStudentId.size
              ? `<div class="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6">
                   <p class="text-sm font-semibold text-amber-800 mb-1">${cheatingFlagsByStudentId.size} student account(s) flagged for review</p>
                   <p class="text-xs text-amber-700">Unusually fast module or track completion relative to the curriculum's credited time. This is a heuristic, not proof of misconduct — a fast completion can also mean the student already knew the material, reviewed it in an earlier session before this one, or has multiple tabs/devices open. Verify with the student before acting. Hover a "Review" tag below for the specific reason, or open the student in the Student Progress tab's Student Detail section.</p>
                 </div>`
              : ''
          }
          ${
            activityLoadError
              ? `<div class="bg-amber-50 border border-amber-200 rounded-xl p-5 text-sm text-amber-800"><p class="font-semibold mb-1">Activity Monitor could not finish loading</p><p>${esc(activityLoadError)} The monitor uses a bounded recent-activity snapshot; retry the tab to request a fresh snapshot.</p></div>`
              : loginEvents.length === 0
              ? `<div class="bg-gray-50 border border-gray-200 rounded-xl p-12 text-center"><p class="text-gray-600 text-base">No sign-ins recorded yet.</p></div>`
              : `<div class="overflow-x-auto">
                   <table class="w-full border-collapse">
                     <thead>
                       <tr class="border-b border-gray-200 bg-gray-50">
                         <th class="text-left px-6 py-3 text-sm font-semibold text-[var(--mn-mission-blue-dark)]">Student ID</th>
                         <th class="text-left px-6 py-3 text-sm font-semibold text-[var(--mn-mission-blue-dark)]">Track</th>
                         <th class="text-left px-6 py-3 text-sm font-semibold text-[var(--mn-mission-blue-dark)]" title="Approximate, IP-based lookup — not a precise address">Location</th>
                         <th class="text-left px-6 py-3 text-sm font-semibold text-[var(--mn-mission-blue-dark)]">Signed in</th>
                         <th class="text-left px-6 py-3 text-sm font-semibold text-[var(--mn-mission-blue-dark)]">Signed out</th>
                         <th class="text-left px-6 py-3 text-sm font-semibold text-[var(--mn-mission-blue-dark)]" title="This sign-in's own session length — not a running or cumulative total">Site time</th>
                         <th class="text-left px-6 py-3 text-sm font-semibold text-[var(--mn-mission-blue-dark)]"></th>
                       </tr>
                     </thead>
                     <tbody>
                       ${loginEvents.map((ev) => {
                         const siteSession = matchSiteSession(ev);
                         // A forced sign-out only has meaning for this event's
                         // still-open site session. Historical (and unmatched)
                         // sign-ins are audit records, not actionable sessions.
                         const canForceSignOut = Boolean(ev.user_id && siteSession && !siteSession.ended_at);
                         return `
                         <tr class="admin-activity-row border-b border-gray-100 hover:bg-gray-50 transition-colors">
                           <td class="px-6 py-3 text-sm text-gray-900 font-mono">
                             ${esc(ev.student_id || '—')}
                             ${cheatingFlagsByStudentId.has(ev.student_id) ? `<span class="ml-2 inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200 cursor-help" title="${esc(cheatingFlagsByStudentId.get(ev.student_id).join(' · '))}">Review</span>` : ''}
                             ${accountNameHtml(ev)}
                           </td>
                           <td class="px-6 py-3 text-sm text-gray-600">${esc(ev.track_code || '—')}</td>
                           <td class="px-6 py-3 text-sm text-gray-600" ${ev.ip_address ? `title="${esc(ev.ip_address)}"` : ''}>${esc(formatLoginLocation(ev))}</td>
                           <td class="px-6 py-3 text-sm text-gray-600">${new Date(ev.occurred_at).toLocaleString()}</td>
                           <td class="px-6 py-3 text-sm text-gray-600">${siteSession ? (siteSession.ended_at ? new Date(siteSession.ended_at).toLocaleString() : '<span class="text-green-700 font-semibold">Still signed in</span>') : '—'}</td>
                           <td class="px-6 py-3 text-sm text-gray-600">${siteSession ? esc(formatSiteMinutes(siteSession.duration_minutes)) : '—'}</td>
                           <td class="px-6 py-3 text-sm whitespace-nowrap">
                             ${canForceSignOut ? `<button type="button" data-force-signout="${esc(ev.user_id)}" data-force-signout-student="${esc(ev.student_id ? accountLabelText(ev) : 'this student')}" class="text-xs font-semibold text-red-600 hover:underline cursor-pointer">Sign out</button>` : ''}
                           </td>
                         </tr>`;
                       }).join('')}
                     </tbody>
                   </table>
                 </div>`
          }
          ${
            loginEvents.length === 0
              ? ''
              : `<div id="admin-activity-pagination" class="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                   <p id="admin-activity-page-info" class="text-sm text-gray-600">Page 1</p>
                   <div class="flex items-center gap-2">
                     <button type="button" id="admin-activity-prev" class="px-3 py-1.5 rounded-lg border border-gray-200 text-sm font-semibold text-[var(--mn-mission-blue-dark)] hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer" disabled>Previous</button>
                     <button type="button" id="admin-activity-next" class="px-3 py-1.5 rounded-lg border border-gray-200 text-sm font-semibold text-[var(--mn-mission-blue-dark)] hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer">Next</button>
                   </div>
                 </div>`
          }
        </div>

        <div id="admin-tab-panel-cohorts" ${tabIsActive('cohorts') ? '' : 'hidden'}>
          <div class="mb-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
            <div>
              <h2 class="text-2xl font-bold text-[var(--mn-mission-blue-dark)] mb-2">Cohorts</h2>
              <div class="w-10 h-1 bg-[#f97316] rounded-full mb-3"></div>
              <p class="text-gray-600 text-sm">Named intake groups with a start/end window. An expired cohort archives automatically once a day; use the button below to run that sweep on demand for testing.</p>
            </div>
            <button type="button" data-action="admin-run-archive-sweep" class="inline-flex items-center justify-center gap-2 bg-white border border-gray-200 text-[var(--mn-mission-blue-dark)] hover:border-[var(--mn-mission-blue-dark)] hover:bg-[#f0f4f8] font-semibold px-4 py-2.5 rounded-xl shadow-sm transition-all whitespace-nowrap cursor-pointer">Run archive sweep now</button>
          </div>
          <div id="admin-archive-sweep-status" class="text-sm text-gray-600 mb-4"></div>
          ${
            cohorts.length === 0
              ? `<div class="bg-gray-50 border border-gray-200 rounded-xl p-12 text-center"><p class="text-gray-600 text-base">No cohorts created yet.</p></div>`
              : `<div class="overflow-x-auto">
                   <table class="w-full border-collapse">
                     <thead>
                       <tr class="border-b border-gray-200 bg-gray-50">
                         <th class="text-left px-6 py-3 text-sm font-semibold text-[var(--mn-mission-blue-dark)]">Name</th>
                         <th class="text-left px-6 py-3 text-sm font-semibold text-[var(--mn-mission-blue-dark)]">Start</th>
                         <th class="text-left px-6 py-3 text-sm font-semibold text-[var(--mn-mission-blue-dark)]">End</th>
                         <th class="text-left px-6 py-3 text-sm font-semibold text-[var(--mn-mission-blue-dark)]">Status</th>
                         <th class="text-left px-6 py-3 text-sm font-semibold text-[var(--mn-mission-blue-dark)]">Students</th>
                       </tr>
                     </thead>
                     <tbody>
                       ${cohorts.map((c) => `
                         <tr class="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                           <td class="px-6 py-3 text-sm text-gray-900">${esc(c.name)}</td>
                           <td class="px-6 py-3 text-sm text-gray-600">${esc(c.start_date)}</td>
                           <td class="px-6 py-3 text-sm text-gray-600">${esc(c.end_date)}</td>
                           <td class="px-6 py-3 text-sm">
                             <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${c.archived_at ? 'bg-gray-100 text-gray-600' : 'bg-green-50 text-green-700'}">
                               <span class="w-1.5 h-1.5 rounded-full ${c.archived_at ? 'bg-gray-400' : 'bg-green-500'}"></span>
                               ${c.archived_at ? 'Archived' : 'Active'}
                             </span>
                           </td>
                           <td class="px-6 py-3 text-sm text-gray-600">${cohortStudentCounts.get(c.id) || 0}</td>
                         </tr>`).join('')}
                     </tbody>
                   </table>
                 </div>`
          }
        </div>

        <div id="admin-tab-panel-archived" ${tabIsActive('archived') ? '' : 'hidden'}>
          <div class="mb-6">
            <h2 class="text-2xl font-bold text-[var(--mn-mission-blue-dark)] mb-2">Archived Students</h2>
            <div class="w-10 h-1 bg-[#f97316] rounded-full mb-3"></div>
            <p class="text-gray-600 text-sm">Read-only historical view. One row per student archived out of an expired cohort — see the site's cohort archival design notes for what is and isn't frozen here. This is not the compliance-of-record table.</p>
          </div>
          ${
            archivedStudents.length === 0
              ? `<div class="bg-gray-50 border border-gray-200 rounded-xl p-12 text-center"><p class="text-gray-600 text-base">No archived students yet.</p></div>`
              : `<div>
                   <label for="archived-student-search" class="block text-xs font-semibold uppercase tracking-widest text-gray-600 mb-1.5">Search archived records</label>
                   <input id="archived-student-search" type="search" autocomplete="off" aria-label="Search archived students" placeholder="Student ID, name, cohort, track, program, or status…" class="w-full sm:max-w-xl border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#123754]/20 mb-4" />
                   <p id="archived-student-search-status" class="text-xs text-gray-600 mb-3">${archivedStudents.length} archived record${archivedStudents.length === 1 ? '' : 's'}</p>
                   <div class="overflow-x-auto">
                   <table class="w-full border-collapse">
                     <thead>
                       <tr class="border-b border-gray-200 bg-gray-50">
                         <th class="text-left px-6 py-3 text-sm font-semibold text-[var(--mn-mission-blue-dark)]">Student ID</th>
                         <th class="text-left px-6 py-3 text-sm font-semibold text-[var(--mn-mission-blue-dark)]">Cohort</th>
                         <th class="text-left px-6 py-3 text-sm font-semibold text-[var(--mn-mission-blue-dark)]">Track</th>
                         <th class="text-left px-6 py-3 text-sm font-semibold text-[var(--mn-mission-blue-dark)]">Program</th>
                         <th class="text-left px-6 py-3 text-sm font-semibold text-[var(--mn-mission-blue-dark)]">Modules</th>
                         <th class="text-left px-6 py-3 text-sm font-semibold text-[var(--mn-mission-blue-dark)]">Progress</th>
                         <th class="text-left px-6 py-3 text-sm font-semibold text-[var(--mn-mission-blue-dark)]">Capstone</th>
                         <th class="text-left px-6 py-3 text-sm font-semibold text-[var(--mn-mission-blue-dark)]">Status at archive</th>
                         <th class="text-left px-6 py-3 text-sm font-semibold text-[var(--mn-mission-blue-dark)]">Archived</th>
                       </tr>
                     </thead>
                     <tbody>
                       ${archivedStudents.map((r) => `
                         <tr data-archived-student-row data-archive-search="${esc([r.student_id, accountNameText(r), r.cohort_name, r.track_code, r.program_slug, r.status_at_archive].filter(Boolean).join(' ').toLowerCase())}" class="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                           <td class="px-6 py-3 text-sm text-gray-900 font-mono">${esc(r.student_id)}${accountNameHtml(r)}</td>
                           <td class="px-6 py-3 text-sm text-gray-600">${esc(r.cohort_name || '—')}</td>
                           <td class="px-6 py-3 text-sm text-gray-600">${esc(r.track_code || '—')}</td>
                           <td class="px-6 py-3 text-sm text-gray-600">${esc(r.program_slug || '—')}</td>
                           <td class="px-6 py-3 text-sm text-gray-600">${r.modules_complete ?? '—'} / ${r.modules_total ?? '—'}</td>
                           <td class="px-6 py-3 text-sm text-gray-600">${r.percent_complete !== null && r.percent_complete !== undefined ? esc(String(r.percent_complete)) + '%' : '—'}</td>
                           <td class="px-6 py-3 text-sm text-gray-600">${r.capstone_overall_score !== null && r.capstone_overall_score !== undefined ? esc(Number(r.capstone_overall_score).toFixed(2)) : '—'}</td>
                           <td class="px-6 py-3 text-sm text-gray-600">${esc(r.status_at_archive || '—')}</td>
                           <td class="px-6 py-3 text-sm text-gray-600">${r.archived_at ? new Date(r.archived_at).toLocaleDateString() : '—'}</td>
                         </tr>`).join('')}
                     </tbody>
                   </table>
                 </div></div>`
          }
        </div>

        ${activeTrackCode ? `<div id="admin-tab-panel-grading" ${tabIsActive('grading') ? '' : 'hidden'}>
          ${adminLabAttemptsPanel({ pendingRows: trackGradingQueueRows, gradedRows: trackGradedRows, supersededRows: trackSupersededRows, autogradedRows: trackAutogradedRows, legacyRows: trackLegacyRows, openRedoRows: trackOpenLabRedoRows })}
        </div>` : ''}
        ${activeTrackCode ? `<div id="admin-tab-panel-messages" ${tabIsActive('messages') ? '' : 'hidden'}>
          ${adminMessageInboxPanel(trackFacultyMessageRows)}
        </div>` : ''}
        ${showInstructorGuide ? `<div id="admin-tab-panel-guide" ${tabIsActive('guide') ? '' : 'hidden'}>
          ${SocInstructorGuide.panel()}
        </div>` : ''}

        ${!instructorDashboard ? `<div class="mt-8">
          <a href="#/portal" class="inline-block bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold px-6 py-3 rounded-xl transition-colors">
            <i class="ri-arrow-left-line"></i> Back to My Programs
          </a>
        </div>` : ''}
      </div>
    </section>
  </main>
  ${footer()}`;
}

/* ----------------------------------------------------------- live refresh */
/* Owner request (UAT 2026-10-17): every signed-in view picks up other
 * people's changes without a manual reload — learners see approvals,
 * returns, unlocks and instructor messages; faculty see new submissions,
 * grading badges, progress and messages. One shared controller
 * (portal/live-refresh.js); each route registers a cheap probe at the end
 * of render(). Polling, not Supabase Realtime: the portal has no realtime
 * subscriptions or publication, and the faculty queues are views, which
 * postgres_changes cannot watch. */
const LIVE_REFRESH_LEARNER_PENDING_MS = 30 * 1000; // a submission is awaiting review
const LIVE_REFRESH_LEARNER_IDLE_MS = 120 * 1000;   // nothing pending: messages/overrides only
const LIVE_REFRESH_FACULTY_MS = 60 * 1000;
const portalLiveRefresh = typeof LiveRefresh !== 'undefined' && typeof document !== 'undefined'
  ? LiveRefresh.create({ win: window, doc: document })
  : null;

// Only what changes because of someone else: staff decisions (inserts are
// always unreviewed, guard_lab_attempt_write), verified completion (unlocks,
// admin overrides) and faculty messages. The learner's own new submissions
// only set `pending`, which speeds the poll up.
function learnerLiveSnapshot(attemptRows = [], verifiedRows = [], facultyMessageRows = []) {
  const decisions = {};
  let pending = false;
  (attemptRows || []).forEach((row) => {
    if (row.reviewed_at) decisions[row.id] = { labKey: row.lab_key, reviewedAt: row.reviewed_at, redo: row.redo_requested === true };
    else if (!row.superseded_at) pending = true;
  });
  const complete = (verifiedRows || []).filter((row) => row.complete === true).map((row) => row.module_key).sort();
  const facultyMessages = (facultyMessageRows || []).map((row) => row.id).sort();
  return {
    signature: LiveRefresh.stableSignature({ decisions, complete, facultyMessages }),
    pending,
    decisions,
    complete,
    facultyMessages,
  };
}

async function probeLearnerLiveState(user) {
  if (!user || !user.userId || !user.trackCode) return null;
  const [attempts, verified, messages] = await Promise.all([
    mntSupabase.from('lab_attempts')
      .select('id, lab_key, reviewed_at, redo_requested, superseded_at')
      .eq('user_id', user.userId)
      .eq('track_code', user.trackCode)
      .not('completed_at', 'is', null),
    mntSupabase.from('student_verified_module_progress').select('module_key, complete').eq('track_code', user.trackCode),
    mntSupabase.from('student_messages').select('id')
      .eq('student_id', user.userId)
      .eq('track_code', user.trackCode)
      .eq('sender_role', 'faculty'),
  ]);
  const failed = [attempts, verified, messages].find((result) => !result || result.error);
  if (failed) {
    if (failed && failed.error) console.error('live refresh: learner probe failed', failed.error);
    return null;
  }
  return learnerLiveSnapshot(attempts.data, verified.data, messages.data);
}

function liveModuleLabel(moduleKey) {
  const program = PROGRAMS.find((p) => p.modules && p.modules[moduleKey]);
  const module = program && program.modules[moduleKey];
  return module ? { program, module, label: `Module ${module.number}` } : null;
}

// Plain-language lines for the notice, from what changed between snapshots.
function describeLearnerLiveChange(previous, next, user = null) {
  const lines = [];
  const before = (previous && previous.decisions) || {};
  Object.entries((next && next.decisions) || {}).forEach(([id, decision]) => {
    const old = before[id];
    if (old && old.reviewedAt === decision.reviewedAt && old.redo === decision.redo) return;
    const lab = LABS.find((item) => item.key === decision.labKey);
    const where = lab ? liveModuleLabel(lab.module) : null;
    const subject = where ? `${where.label}${lab.title ? `: ${lab.title}` : ''}` : 'your submission';
    lines.push(decision.redo
      ? `Your instructor returned ${subject} with notes to revise.`
      : `Your instructor approved ${subject}.`);
  });
  const wasComplete = new Set((previous && previous.complete) || []);
  ((next && next.complete) || []).filter((key) => !wasComplete.has(key)).forEach((key) => {
    const where = liveModuleLabel(key);
    if (!where) return;
    const following = Object.values(where.program.modules).find((m) => m.number === where.module.number + 1);
    // The Help Desk capstone stays locked until the whole gate is clear (what is
    // left in Modules 1 to 11), so finishing the module before it does not open it.
    const stillLocked = following && isCapstoneGateModule(where.program.slug, following) && !capstoneGateIsOpen(user);
    // Help Desk modules open on submit, so only the capstone opens on approval.
    const opensNow = following && !stillLocked
      && (where.program.slug !== 'it-support' || isCapstoneGateModule(where.program.slug, following));
    lines.push(opensNow ? `Module ${following.number} is now open.` : `${where.label} is complete.`);
  });
  const hadMessages = new Set((previous && previous.facultyMessages) || []);
  if (((next && next.facultyMessages) || []).some((id) => !hadMessages.has(id))) lines.push('You have a new message from your instructor.');
  return lines;
}

function facultyLiveSnapshot({ queueRows = [], redoRows = [], unreadRows = [], rosterRows = [], messageRows = [] } = {}) {
  const queue = (queueRows || []).map((row) => row.id).sort();
  const redos = (redoRows || []).map((row) => `${row.id}|${row.reviewed_at || ''}`).sort();
  const unread = (unreadRows || []).map((row) => row.id).sort();
  const progress = (rosterRows || []).map((row) => `${row.user_id}|${row.track_code}|${row.technical_completed || 0}|${row.technical_in_progress || 0}`).sort();
  const messages = (messageRows || []).map((row) => row.id).sort();
  return { signature: LiveRefresh.stableSignature({ queue, redos, unread, progress, messages }), pending: queue.length > 0, queue, unread, messages };
}

async function probeFacultyLiveState(user, trackCode) {
  const scoped = user.isInstructor && !user.isAdmin;
  const withTrack = (query) => (trackCode ? query.eq('track_code', trackCode) : query);
  const reads = [
    withTrack(mntSupabase.from(scoped ? 'faculty_grading_queue' : 'admin_grading_queue').select('id')),
    withTrack(mntSupabase.from(scoped ? 'faculty_open_lab_redos' : 'admin_open_lab_redos').select('id, reviewed_at')),
    mntSupabase.from('admin_unread_student_messages').select('id'),
    withTrack(mntSupabase.from(scoped ? 'faculty_course_student_progress' : 'admin_student_program_progress').select('user_id, track_code, technical_completed, technical_in_progress')),
    trackCode ? mntSupabase.from('student_messages').select('id').eq('track_code', trackCode) : Promise.resolve({ data: [], error: null }),
  ];
  const [queue, redos, unread, roster, messages] = await Promise.all(reads);
  const failed = [queue, redos, unread, roster, messages].find((result) => !result || result.error);
  if (failed) {
    if (failed && failed.error) console.error('live refresh: faculty probe failed', failed.error);
    return null;
  }
  return facultyLiveSnapshot({ queueRows: queue.data, redoRows: redos.data, unreadRows: unread.data, rosterRows: roster.data, messageRows: messages.data });
}

// Besides typing and drafts (LiveRefresh.busyState), something the person
// opened on the page (an attempt panel, a student row, a curriculum list) is
// 'viewing': the update waits behind an "Update now" notice instead of
// reshuffling what they are reading.
function portalLiveBusy() {
  const busy = LiveRefresh.busyState(document);
  if (busy) return busy;
  // The orientation tour is open: never redraw the page under it, on any step (click steps are not modal).
  if (typeof AcademyOrientation !== 'undefined' && AcademyOrientation.isOpen()) return 'viewing';
  if (typeof InstructorHelp !== 'undefined' && InstructorHelp.isOpen()) return 'viewing';
  return document.querySelector('#app [aria-expanded="true"]') ? 'viewing' : null;
}

function liveRefreshDeferredNotice(message, { applyNow, busy }) {
  // An unsent draft is never thrown away for an update; otherwise the person
  // may take it now.
  LiveRefresh.showNotice(document, busy === 'draft'
    ? { message: `${message} They will load once your unsent text is saved or sent.` }
    : { message, actionLabel: 'Update now', onAction: applyNow });
}

/* Called at the end of every signed-in render(). Learner program/portal
 * pages update in place on their own; module and lab pages offer the update
 * instead, so a lab in progress is never rebuilt under the learner. */
function startLiveRefreshForRoute(user, hash, { adminTrackCode = null } = {}) {
  if (!portalLiveRefresh) return;
  if (!user) { portalLiveRefresh.stop(); return; }
  if (user.isAdmin || user.isInstructor) {
    portalLiveRefresh.watch({
      key: `faculty:${user.userId}:${hash}`,
      intervalMs: LIVE_REFRESH_FACULTY_MS,
      probe: () => probeFacultyLiveState(user, adminTrackCode),
      isBusy: portalLiveBusy,
      apply: () => render({ silent: true, preserveView: true }),
      onDeferred: (change, info) => liveRefreshDeferredNotice('New submissions, messages or progress are available.', info),
    });
    return;
  }
  const onModulePage = /^#\/program\/[a-z0-9-]+\/module\//.test(hash);
  portalLiveRefresh.watch({
    key: `learner:${user.userId}:${hash}`,
    intervalMs: (snapshot) => (snapshot && snapshot.pending ? LIVE_REFRESH_LEARNER_PENDING_MS : LIVE_REFRESH_LEARNER_IDLE_MS),
    probe: () => probeLearnerLiveState(user),
    isBusy: portalLiveBusy,
    autoApply: !onModulePage,
    // On a module page a completion with no staff decision or message is the
    // learner's own work, which that page already shows.
    isRelevant: (change) => !onModulePage || describeLearnerLiveChange(change.previous, change.next, user).some((line) => !/ is now open\.$| is complete\.$/.test(line)),
    apply: async (change, { forced } = {}) => {
      const lines = describeLearnerLiveChange(change.previous, change.next, user);
      await render({ silent: true, preserveView: true });
      if (lines.length) LiveRefresh.showNotice(document, { message: lines.join(' '), autoHideMs: forced ? 8000 : 15000, setTimer: setTimeout });
    },
    onDeferred: (change, info) => {
      const lines = describeLearnerLiveChange(change.previous, change.next, user);
      const message = lines.length ? lines.join(' ') : 'Your instructor updated your coursework.';
      if (!onModulePage) { liveRefreshDeferredNotice(message, info); return; }
      // Module and lab pages: the learner chooses when. render() flushes
      // their saved lab work first (settlePendingCaseStateWrites).
      LiveRefresh.showNotice(document, {
        message: info.busy === 'draft' ? `${message} Finish what you are typing, then update the page.` : message,
        actionLabel: 'Update page',
        onAction: info.applyNow,
      });
    },
  });
}

/* ------------------------------------------------------------------ router */

// Route changes can wait on several Supabase reads (the admin workspace is
// the heaviest example). Keep the branded loading treatment visible
// immediately on every navigation rather than leaving the previous route
// on screen or gambling on load speed.
let routeRenderGeneration = 0;
let routeLoadingTimer = null;

// An in-page anchor is only safe to leave alone once a real route has already
// rendered. On a cold load #m01-flow (or any copied section anchor) arrives
// with the startup loading shell in #app; treating that shell as page content
// strands the learner there forever.
function hasRenderedRouteContent(app) {
  return Boolean(app && app.innerHTML.trim() && !app.querySelector('.portal-loading'));
}

function viewRouteLoading(hash) {
  const adminRoute = /^#\/admin(?:\/|$)/.test(hash);
  const heading = adminRoute ? 'Preparing your administrative workspace' : 'Preparing your learning space';
  const message = adminRoute
    ? 'Loading current student progress, cohorts, and activity.'
    : 'Restoring your progress and course workspace.';

  return `
    <div class="portal-loading" role="status" aria-live="polite" aria-label="Loading Mission Next portal">
      <div class="mnt-stars portal-loading__stars"></div>
      <div class="portal-loading__card">
        <div class="portal-loading__mark" aria-hidden="true"><div class="portal-loading__orbit"></div></div>
        <p class="portal-loading__eyebrow">Mission Next Technical Academy</p>
        <h1>${heading}</h1>
        <p class="portal-loading__copy">${message}</p>
        <div class="portal-loading__line" aria-hidden="true"></div>
      </div>
    </div>`;
}

function beginRouteLoading(app, hash, generation, options = {}) {
  clearTimeout(routeLoadingTimer);
  routeLoadingTimer = null;
  app.setAttribute('aria-busy', 'true');
  // A silent render is an in-place data refresh on the route already on
  // screen (e.g. toggleM360ItemCompletion() after a checklist click) — not
  // a navigation. Blanking the whole page with the branded takeover for
  // that would make every small interaction feel like a fresh page load;
  // leave the current content up and swap in the refreshed result directly.
  if (options.silent) return false;
  // An in-page anchor (#m01-foundations, a mnav-chip target, a lesson id)
  // shares the hash with the router but isn't a route change — render()
  // detects this same condition further down and returns without touching
  // app.innerHTML, on the assumption nothing replaced it in the meantime.
  // Showing the full-page loading takeover here first would break that
  // assumption: render() would return having already blanked the real page,
  // stranding the student on the loading screen forever. Skip it and let
  // the browser's native same-page anchor scroll happen against the
  // content that's already there.
  if (hash && !hash.startsWith('#/') && hasRenderedRouteContent(app)) return false;
  // Every real navigation shows the branded loading view immediately, with
  // no delay threshold. A silent, unstyled gap between routes reads as
  // broken to a non-technical student even when it resolves in well under a
  // second — always show something rather than gambling on load speed.
  if (generation === routeRenderGeneration) app.innerHTML = viewRouteLoading(hash);
  return true;
}

// A DOM replacement alone is not a guarantee that the browser has displayed
// it: synchronous route work can replace the loader again before the next
// paint. Two animation frames guarantee a paint boundary between showing the
// loader and beginning the potentially expensive admin render.
//
// requestAnimationFrame never fires while the tab isn't visible/painting
// (backgrounded tab, minimized window, OS focus elsewhere) — waiting on it
// unconditionally stranded students on the loading screen forever if that
// happened mid-navigation (reported: hard-refresh, page stuck spinning with
// no recovery). A capped fallback timer guarantees render() still moves on
// even when no paint frame ever comes; the rAF path is still preferred and
// wins the race in the normal (visible-tab) case, well under the cap.
function waitForRouteLoadingPaint(generation) {
  return new Promise((resolve) => {
    let settled = false;
    const settle = () => {
      if (settled) return;
      settled = true;
      resolve(isCurrentRouteRender(generation));
    };
    const fallback = setTimeout(settle, 300);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      clearTimeout(fallback);
      settle();
    }));
  });
}

function isCurrentRouteRender(generation) {
  return generation === routeRenderGeneration;
}

function completeRouteLoading(generation) {
  if (!isCurrentRouteRender(generation)) return false;
  clearTimeout(routeLoadingTimer);
  routeLoadingTimer = null;
  return true;
}

function captureLiveView(app, options = {}) {
  return options.silent && options.preserveView && typeof LiveRefresh !== 'undefined'
    ? LiveRefresh.captureView(app, window)
    : null;
}

async function render(options = {}) {
  const app = document.getElementById('app');
  let hash = location.hash || '#/login';
  const renderGeneration = ++routeRenderGeneration;
  const loadingShownImmediately = beginRouteLoading(app, hash, renderGeneration, options);
  if (loadingShownImmediately && !await waitForRouteLoadingPaint(renderGeneration)) return;
  // currentUser() handles expected restoration errors itself.  Retain this
  // last-resort guard because render owns replacement of the loading shell.
  let user = null;
  try {
    user = await currentUser();
  } catch (err) {
    console.error('Portal startup failed; returning to login', err);
    _cachedUser = null;
    _cachedUserPromise = null;
    discardLocalSession();
  }

  // A route may have changed while session restoration was in flight.
  if (!isCurrentRouteRender(renderGeneration)) return;

  // In-page anchors (#sec-curriculum etc.) share the hash with the router.
  // Only hashes beginning '#/' are routes; everything else is the browser
  // scrolling within the current view and must not trigger a re-render.
  if (hash && !hash.startsWith('#/') && hasRenderedRouteContent(app)) {
    completeRouteLoading(renderGeneration);
    return;
  }

  if (!user) {
    // The session ended (expiry, another tab). A tour card or pop-up left open would keep #app inert over the login form.
    if (typeof AcademyOrientation !== 'undefined') AcademyOrientation.close();
    document.getElementById('instructor-message-pane')?.remove();
    document.getElementById('marked-lab-dialog')?.remove();
    document.getElementById('capstone-gate-dialog')?.remove();
    closeDiplomaCertificate();
    document.getElementById('test-reset-modal')?.remove();
    // Keep the address bar aligned with the view.  Rendering the login screen
    // alone left a protected route (for example #/admin) in the URL, which
    // made reloads and copied links misleading.
    if (hash !== '#/login') history.replaceState(null, '', '#/login');
    if (!completeRouteLoading(renderGeneration)) return;
    app.innerHTML = viewLogin();
    app.setAttribute('aria-busy', 'false');
    wireLogin();
    startLiveRefreshForRoute(null, hash);
    return;
  }
  // A link to sign out (M360's pages), with the same warning as the buttons.
  // Replaced, so neither Back nor a re-render signs out again.
  if (hash === '#/signout') {
    history.replaceState(null, '', '#/portal');
    hash = '#/portal';
    await requestSignOut();
    if (!isCurrentRouteRender(renderGeneration)) return;
  }
  // Names beside account numbers: wait briefly (never fail) so the first
  // paint already carries them; an unavailable/slow directory just means none.
  await Promise.race([loadAccountNames(), new Promise((resolve) => setTimeout(resolve, 2500))]);
  if (!isCurrentRouteRender(renderGeneration)) return;
  // Signed in but sitting on the login route: replace the entry rather than
  // pushing a new one, so Back never lands on a login screen that just bounces
  // the student forward again.
  if (hash === '#/login') {
    history.replaceState(null, '', '#/portal');
    // fall through and render the portal
    hash = '#/portal';
  }

  // Faculty decisions are made in a separate session and update the
  // institutional lab_attempts record after the learner's session object was
  // built. Re-fetch the learner detail whenever they return to a program or
  // the module dashboard so an approved attempt immediately removes any
  // formerly-open redo banner. This applies to every technical track; cached
  // profile and enrollment data remains intact.
  const isLearnerReturnRoute = hash === '#/portal' || /^#\/program\//.test(hash);
  if (isLearnerReturnRoute && !user.isAdmin && !user.isInstructor) {
    await settlePendingCaseStateWrites();
    const refreshedDetails = await fetchUserDetails(user.userId, user.trackCode);
    if (!isCurrentRouteRender(renderGeneration)) return;
    Object.assign(user, refreshedDetails);
    _cachedUser = user;
  }

  // Administrative accounts retain the cross-course dashboard. Instructor
  // accounts never do: their first active assignment is their one permitted
  // destination, even if a copied #/admin or student URL is pasted directly.
  // The database still enforces the same scope; this is the navigation guard.
  let adminTrackMatch = hash.match(/^#\/admin\/track\/([A-Z0-9]+)$/);
  const instructorHomeRoute = user.isInstructor && !user.isAdmin && user.instructorTrackCodes.length
    ? `#/admin/track/${user.instructorTrackCodes[0]}`
    : null;
  if (instructorHomeRoute && hash !== instructorHomeRoute) {
    history.replaceState(null, '', instructorHomeRoute);
    hash = instructorHomeRoute;
    adminTrackMatch = hash.match(/^#\/admin\/track\/([A-Z0-9]+)$/);
  }
  if (user.isAdmin && hash !== '#/admin' && !adminTrackMatch) {
    history.replaceState(null, '', '#/admin');
    hash = '#/admin';
  }
  const activeTrackCode = resolveAdminTrackCode(adminTrackMatch);

  let dashboardRows = [];
  let activeStudents = [];
  let cheatingFlagsByUserId = new Map();
  let gradingQueueRows = [];
  let openLabRedoRows = [];
  let gradedRows = [];
  let supersededRows = [];
  let unreadMessageRows = [];
  let facultyMessageRows = [];
  let facultyMessageTrackCodes = [];
  let normalizedTrackData = null;
  // A live-refresh re-render (preserveView) keeps scroll and open disclosures.
  let liveView = null;
  if (hash === '#/admin' || adminTrackMatch) {
    if (!user.isAdmin && !user.isInstructor) {
      history.replaceState(null, '', '#/portal');
      if (!completeRouteLoading(renderGeneration)) return;
      app.innerHTML = viewPortal(user);
    } else {
      const selectedAdminTrack = activeTrackCode;
      // This is deliberately separate from general admin access. A faculty
      // member only receives the message control and rows for courses to
      // which they have explicitly been assigned.
      if (user.isInstructor && !user.isAdmin) {
        facultyMessageTrackCodes = user.instructorTrackCodes.slice(0, 1);
      } else {
        const facultyAssignmentsResult = await mntSupabase
          .from('faculty_course_assignments')
          .select('track_code')
          .eq('user_id', user.userId)
          .eq('active', true);
        if (facultyAssignmentsResult.error) console.error('faculty course assignments fetch failed', facultyAssignmentsResult.error);
        facultyMessageTrackCodes = (facultyAssignmentsResult.data || []).map((row) => row.track_code);
      }
      const cachedRoster = options.reuseAdminRoster && adminRosterSnapshot && adminRosterSnapshot.route === hash
        ? adminRosterSnapshot
        : null;
      let error = null;
      if (cachedRoster) {
        dashboardRows = cachedRoster.dashboardRows;
      } else {
        // One authoritative roster select feeds both the master roster and the
        // client-side filtered track workspace.  Do not add per-student M360
        // reads here: this view is the cross-track M360 projection.
        // The faculty read model is assignment-scoped in SQL.  Do not use the
        // broader admin view and merely filter it in JavaScript: that would
        // make a direct API request capable of exposing another course.
        const rosterView = user.isInstructor && !user.isAdmin
          ? 'faculty_course_student_progress'
          : 'admin_student_program_progress';
        const rosterColumns = user.isInstructor && !user.isAdmin
          ? 'student_id, user_id, track_code, is_enrolled, technical_completed, technical_required, technical_percent, technical_in_progress, technical_last_active, lab_attempts_count, capstone_submissions_count, cohort_id, cohort_name, cohort_start_date, cohort_end_date'
          : 'student_id, user_id, track_code, program_slug, is_enrolled, technical_completed, technical_required, technical_percent, technical_in_progress, technical_last_active, m360_required, m360_record_exists, m360_accepted_weeks, m360_required_weeks, m360_graded_weeks, m360_final_grade, m360_start_here_complete, m360_spotlight_complete, m360_attendance_complete, m360_course_complete, networking_comfort, interview_readiness, support_flag, work_items_completed, work_items_required, work_items_percent, program_requirements_complete, status, enrollment_date, withdrawal_date, completion_date, scheduled_start_date, scheduled_completion_date, program_version_code, credential_code, credential_name, geography_classification, credited_technical_minutes, credited_career_minutes, credited_program_minutes';
        let rosterQuery = mntSupabase
          .from(rosterView)
          .select(rosterColumns)
          .order('track_code', { ascending: true });
        if (selectedAdminTrack) rosterQuery = rosterQuery.eq('track_code', selectedAdminTrack);
        const result = await rosterQuery;
        error = result.error;
        const sorted = result.data || [];
        // Sort by active progress first: modules_complete desc, then last_active desc for tiebreaker
        sorted.sort((a, b) => {
          const aComplete = a.technical_completed || 0;
          const bComplete = b.technical_completed || 0;
          if (bComplete !== aComplete) return bComplete - aComplete;
          const aActive = a.technical_last_active ? new Date(a.technical_last_active).getTime() : 0;
          const bActive = b.technical_last_active ? new Date(b.technical_last_active).getTime() : 0;
          return bActive - aActive;
        });
        dashboardRows = normalizeAdminProgramProgressRows(sorted);
        // Admin only: faculty never see or set test-account flags.
        if (user.isAdmin) await mergeTestAccountFlags(dashboardRows);
        if (user.isAdmin) await mergeProvisionalCompletion(dashboardRows);
        adminRosterSnapshot = { route: hash, dashboardRows };
      }

      // Grading queue: deliberately NOT cached/lazy like activity/cohorts/
      // archived below. It backs the per-course-card "N Labs need grading"
      // badge, which must be current on every admin render, not just after
      // the Grading tab has been opened once. Small, bounded result set
      // (only reviewed_at is null rows — the view itself is the queue).
      const gradingView = user.isInstructor && !user.isAdmin
        ? 'faculty_grading_queue'
        : 'admin_grading_queue';
      let gradingQuery = mntSupabase
        .from(gradingView)
        .select('id, user_id, student_id, track_code, lab_key, score, pass_threshold, result, started_at, completed_at')
        .order('completed_at', { ascending: true });
      if (selectedAdminTrack) gradingQuery = gradingQuery.eq('track_code', selectedAdminTrack);
      const gradingResult = await gradingQuery;
      if (gradingResult.error) console.error('admin_grading_queue fetch failed', gradingResult.error);
      gradingQueueRows = gradingResult.data || [];

      // A sent-back attempt is deliberately absent from the pending queue, but
      // it remains the learner's active state until another attempt replaces
      // it. The companion view exposes exactly those live redo records so a
      // faculty member can correct an accidental return without guessing at
      // stale history or asking the learner to make a pointless resubmission.
      const openRedoView = user.isInstructor && !user.isAdmin
        ? 'faculty_open_lab_redos'
        : 'admin_open_lab_redos';
      let openRedoQuery = mntSupabase
        .from(openRedoView)
        .select('id, user_id, student_id, track_code, lab_key, score, pass_threshold, result, started_at, completed_at, reviewed_at, reviewed_by')
        .order('reviewed_at', { ascending: true });
      if (selectedAdminTrack) openRedoQuery = openRedoQuery.eq('track_code', selectedAdminTrack);
      const openRedoResult = await openRedoQuery;
      if (openRedoResult.error) console.error('open lab redo fetch failed', openRedoResult.error);
      openLabRedoRows = openRedoResult.data || [];

      // Graded tab: reviewed attempts for the selected course only. RLS limits
      // instructors to their assigned courses (lab_attempts_assigned_instructor_read).
      if (selectedAdminTrack) {
        const gradedResult = await mntSupabase
          .from('lab_attempts')
          .select('id, user_id, track_code, lab_key, score, pass_threshold, result, started_at, completed_at, reviewed_at, redo_requested')
          .eq('track_code', selectedAdminTrack)
          .not('reviewed_at', 'is', null)
          .order('reviewed_at', { ascending: false })
          .limit(ADMIN_GRADED_ROW_LIMIT);
        if (gradedResult.error) console.error('graded lab attempts fetch failed', gradedResult.error);
        const gradedStudentIdByUserId = new Map(dashboardRows.map((row) => [row.user_id, row.student_id]));
        gradedRows = (gradedResult.data || []).map((row) => ({ ...row, student_id: gradedStudentIdByUserId.get(row.user_id) || 'Unknown student' }));
        await applyOfficialLabGrades(gradedRows);
        await applyOfficialGradeHistory(gradedRows);

        // Read-only Submission Sheets show the notes actually sent with each
        // decision. Read-only select (existing admin / assigned-instructor
        // RLS); only rows that render a sheet, in chunks to keep URLs short.
        const sheetRows = gradedRows.filter(adminHasSubmissionSheet);
        if (sheetRows.length) {
          const sentByAttempt = new Map();
          for (let index = 0; index < sheetRows.length; index += 100) {
            const { data: feedbackRows, error: feedbackError } = await mntSupabase
              .from('lab_attempt_feedback')
              .select('lab_attempt_id, item_label, comment, created_at')
              .in('lab_attempt_id', sheetRows.slice(index, index + 100).map((row) => row.id))
              .order('created_at', { ascending: true });
            if (feedbackError) { console.error('graded lab attempt feedback fetch failed', feedbackError); break; }
            (feedbackRows || []).forEach((entry) => sentByAttempt.set(entry.lab_attempt_id, [...(sentByAttempt.get(entry.lab_attempt_id) || []), entry]));
          }
          sheetRows.forEach((row) => { row.sent_feedback = sentByAttempt.get(row.id) || []; });
        }

        // Unreviewed attempts a newer submission replaced (superseded_at,
        // 20261005210000_one_pending_prove_it_submission.sql). The grading
        // queues skip them, so Graded lists them as history instead.
        const supersededResult = await mntSupabase
          .from('lab_attempts')
          .select('id, user_id, track_code, lab_key, score, pass_threshold, result, started_at, completed_at, superseded_at')
          .eq('track_code', selectedAdminTrack)
          .not('superseded_at', 'is', null)
          .order('completed_at', { ascending: false })
          .limit(ADMIN_GRADED_ROW_LIMIT);
        if (supersededResult.error) console.error('superseded lab attempts fetch failed', supersededResult.error);
        supersededRows = (supersededResult.data || []).map((row) => ({ ...row, student_id: gradedStudentIdByUserId.get(row.user_id) || 'Unknown student' }));
      }

      const unreadMessagesResult = await mntSupabase
        .from('admin_unread_student_messages')
        .select('id, thread_id, user_id, student_id, track_code, subject, body, context, created_at')
        .order('created_at', { ascending: true });
      if (unreadMessagesResult.error) console.error('admin_unread_student_messages fetch failed', unreadMessagesResult.error);
      unreadMessageRows = unreadMessagesResult.data || [];

      // Full correspondence is only loaded for the selected course workspace;
      // the cross-track admin landing needs the small unread queue only.
      if (selectedAdminTrack && (user.isAdmin || facultyMessageTrackCodes.includes(selectedAdminTrack))) {
        const facultyMessagesResult = await mntSupabase
          .from('student_messages')
          .select('id, thread_id, student_id, track_code, subject, body, sender_role, sender_identity, context, created_at, read_at')
          .eq('track_code', selectedAdminTrack)
          .order('created_at', { ascending: true });
        if (facultyMessagesResult.error) console.error('student_messages faculty inbox fetch failed', facultyMessagesResult.error);
        const studentIdByUserId = new Map(dashboardRows.map((row) => [row.user_id, row.student_id]));
        facultyMessageRows = (facultyMessagesResult.data || []).map((row) => ({ ...row, user_id: row.student_id, student_id: studentIdByUserId.get(row.student_id) || 'Student' }));
      }

      // Secondary activity, completion-speed, cohort, archive, session, and
      // query-telemetry reads are intentionally deferred until their tab is
      // selected. The roster view already exposes module/M360 progress, which
      // is sufficient to preserve the default Student Detail chooser; the
      // activity tab enriches that list with lab-only records when opened.
      activeStudents = adminDetailStudents(dashboardRows);

      // The user can select another track while these reads are pending.  The
      // newer render owns the screen; discard this now-stale result.
      if (!completeRouteLoading(renderGeneration)) return;
      if (adminLazyTabData.activity) {
        const activityMap = new Map((adminLazyTabData.activity.activityRows || []).map((row) => [row.student_id, row]));
        activeStudents = adminDetailStudents(dashboardRows, activityMap);
        cheatingFlagsByUserId = buildCheatingReviewFlags(dashboardRows, adminLazyTabData.activity.completedRows || []);
      }
      normalizedTrackData = normalizeAdminTrackData({ rows: dashboardRows, activeTrackCode, activeStudents, gradingQueueRows, openLabRedoRows, gradedRows, supersededRows, facultyMessageRows });
      liveView = captureLiveView(app, options);
      app.innerHTML = viewAdmin(user, dashboardRows, error, activeStudents, applyAdminLazyData({
        cheatingFlagsByUserId,
        activeTab: adminActiveTab,
        activeTrackCode,
        normalizedTrackData,
        gradingQueueRows,
        openLabRedoRows,
        unreadMessageRows,
        facultyMessageRows,
        facultyMessageTrackCodes,
      }));
    }
    if (!isCurrentRouteRender(renderGeneration)) return;
    wireCommon();
    const wiredRows = normalizedTrackData ? normalizedTrackData.rosterRows : filterByTrack(dashboardRows, activeTrackCode);
    const wiredActiveStudents = normalizedTrackData ? normalizedTrackData.detailStudents : filterByTrack(activeStudents, activeTrackCode);
    wireAdmin(wiredRows, wiredActiveStudents, cheatingFlagsByUserId, gradingQueueRows, facultyMessageRows);
    if (typeof InstructorHelp !== 'undefined') InstructorHelp.mount(user, activeTrackCode); // tour + "?" help (instructor-help.js)
    app.setAttribute('aria-busy', 'false');
    if (liveView) LiveRefresh.restoreView(app, window, liveView);
    else window.scrollTo(0, 0);
    startLiveRefreshForRoute(user, hash, { adminTrackCode: activeTrackCode });
    return;
  }

  const labMatch = hash.match(/^#\/program\/([a-z0-9-]+)\/module\/(\d+)\/lab\/([a-z0-9-]+)$/);
  const labModule = labMatch && missionNextLabAppRoute(labMatch[3]) ? moduleLabFor(labMatch[1], labMatch[2]) : null;
  const moduleMatch = hash.match(/^#\/program\/([a-z0-9-]+)\/module\/(\d+)$/);
  const programMatch = hash.match(/^#\/program\/([a-z0-9-]+)/);
  const moduleLab = moduleMatch ? moduleLabFor(moduleMatch[1], moduleMatch[2]) : null;
  // A module route with no registered lab is not an error: that module simply
  // has no interactive surface built yet, so it falls through to the program
  // overview the same way it always did.
  if (!completeRouteLoading(renderGeneration)) return;
  liveView = captureLiveView(app, options);
  if (labModule) {
    const program = PROGRAMS.find((item) => item.slug === labMatch[1]);
    app.innerHTML = hasModuleAccess(user, program.slug, labModule.moduleKey)
      ? viewMissionNextLab(user, program, labModule, labMatch[3])
      : viewNoAccess(user, program, enrollmentFor(user, program.slug) ? 'module_locked' : 'not_enrolled', labModule.moduleKey);
  } else if (moduleLab) {
    const program = PROGRAMS.find((item) => item.slug === moduleMatch[1]);
    const canAccessModule = hasModuleAccess(user, program.slug, moduleLab.moduleKey);
    app.innerHTML = canAccessModule
      ? moduleLab.view(user, program)
      : viewNoAccess(user, program, enrollmentFor(user, program.slug) ? 'module_locked' : 'not_enrolled', moduleLab.moduleKey);
  } else if (programMatch) {
    app.innerHTML = viewProgram(user, programMatch[1]);
  } else {
    app.innerHTML = viewPortal(user);
  }
  app.setAttribute('aria-busy', 'false');
  wireCommon();
  if (liveView) LiveRefresh.restoreView(app, window, liveView);
  else window.scrollTo(0, 0);
  startLiveRefreshForRoute(user, hash);
  // Universal Academy first-login orientation (orientation.js). Admin never
  // sees it — that whole route branch already returned above. A no-op when
  // the student has already completed it or no tour is in progress.
  if (typeof AcademyOrientation !== 'undefined') AcademyOrientation.onRouteRendered(user, hash);
}

// Puts a message into an error or status box that is already in the page with its role set
// (role="alert" or role="status"). An empty text clears the box. After a full re-render the box
// is brand new, so pass { defer: true }: the text goes in a moment later, which lets
// Safari with VoiceOver register the live region first and then announce the text.
function setFormMessage(el, text, opts) {
  if (!el) return;
  const value = text || '';
  clearTimeout(el._formMessageTimer);
  if (opts && opts.defer && value) el._formMessageTimer = setTimeout(() => { el.textContent = value; }, 120);
  else el.textContent = value;
}

function setLoginFieldsInvalid(form, invalid) {
  for (const field of [form.email, form.password]) {
    if (!field) continue;
    if (invalid) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
  }
}

function wireLogin() {
  const form = document.getElementById('login-form');
  // Typing in either field means the student is fixing it: drop the error and the invalid mark.
  // (An input event while the error text is still on its way, such as autofill, is ignored.)
  form.addEventListener('input', () => {
    const errorText = document.getElementById('login-error-text');
    if (!errorText || !errorText.textContent) return;
    setLoginFieldsInvalid(form, false);
    setFormMessage(errorText, '');
  });
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = form.email.value;
    const password = form.password.value;
    const app = document.getElementById('app');

    // Mount the same route loader that the portal uses *before* starting the
    // authentication/security request chain. Previously setLoginLoading()
    // covered the form while signIn() ran, but the full loading view was not
    // inserted until after that chain completed. On a slow connection that
    // made the app appear to do nothing and then flash the loader just before
    // the destination arrived.
    //
    // Give this replacement a paint boundary before issuing any request. The
    // security checks in signIn() are deliberately awaited, so without this
    // boundary the browser is free to defer displaying the loader until those
    // checks have already returned.
    const loadingGeneration = ++routeRenderGeneration;
    app.setAttribute('aria-busy', 'true');
    app.innerHTML = viewRouteLoading('#/portal');
    if (!await waitForRouteLoadingPaint(loadingGeneration)) return;

    let result = null;
    try {
      result = await signIn(email, password);
    } catch (err) {
      // A transient network failure should return the form to a usable state
      // just like an unrecognized credential pair.
      console.error('sign-in failed unexpectedly', err);
    }
    // signIn() returns a user object on success, null on bad credentials
    // (unchanged), or one of two string sentinels — 'session_limit' /
    // 'geo_blocked' — for a login that authenticated fine but was then
    // blocked (docs/SESSION_SECURITY_SPEC.md Decision 3). Both sentinel cases
    // reuse #login-error with distinct text rather than new DOM.
    if (result && typeof result === 'object') {
      const user = result;
      // Every student sign-in lands on My Programs (owner decision,
      // 2026-09-24) — never back on a module, even after an idle sign-out or
      // a walkthrough return — so they choose between technical coursework
      // and M360 Professional Readiness. A walkthrough completion token stays
      // in the query string, so Module 1 still records it when opened. Instructors go
      // to their track; admins are sent on to #/admin by render().
      const destination = user.isInstructor && !user.isAdmin
        ? `#/admin/track/${user.instructorTrackCodes[0]}`
        : '#/portal';
      history.replaceState(null, '', destination);
      await render();
    } else {
      // Message text does not hardcode a session-count number: the cap
      // differs by role (Decision 1) and the two roles must not drift out
      // of sync with two independent hardcoded strings.
      const messages = {
        session_limit: 'Maximum active sessions reached for this account. Sign out on another device or tab, then try again.',
        geo_blocked: 'Sign-in is not available from your current location.',
      };
      // The full-page loader has replaced the form by this point. Restore a
      // usable login view on a rejected or interrupted attempt, including the
      // values the student had entered just as the former in-place overlay
      // did.
      if (!isCurrentRouteRender(loadingGeneration)) return;
      app.innerHTML = viewLogin();
      app.setAttribute('aria-busy', 'false');
      const restoredForm = document.getElementById('login-form');
      restoredForm.email.value = email;
      restoredForm.password.value = password;
      wireLogin();
      setLoginFieldsInvalid(restoredForm, true);
      setFormMessage(document.getElementById('login-error-text'),
        messages[result] || 'That username and password combination was not recognized.', { defer: true });
      restoredForm.email.focus();
    }
  });

}

// Coursework pages deliberately begin as a compact outline.  Individual
// modules can still render a disclosure as open while composing their state
// (for example, to make an unfinished lab prominent), but that must not turn
// a full course page into a long, expanded wall of content on arrival.
function collapseCourseCardsByDefault() {
  const main = document.querySelector('main[class*="m0"], main[class*="m1"]');
  const courseCards = main ? [...main.querySelectorAll(':scope > [class*="section-collapsible"]')] : [];
  const savedCurrentCard = courseCards.find((card) => card.matches('details')
    ? card.open
    : card.querySelector('[data-m01-section-toggle][aria-expanded="true"]'));
  const fallbackCurrentCard = courseCards.find((card) => !card.matches('.m01-checklist'));

  // Keep the first card already marked as current by its module's progress
  // logic. If a module has no explicit current marker, start at its first
  // learning card. Other cards remain available through their chevrons/nav.
  courseCards.forEach((card) => {
    if (card.matches('details')) card.open = card === (savedCurrentCard || fallbackCurrentCard);
    else {
      const button = card.querySelector('[data-m01-section-toggle]');
      if (button) {
        const isOpen = card === (savedCurrentCard || fallbackCurrentCard);
        button.setAttribute('aria-expanded', String(isOpen));
        button.setAttribute('aria-label', `${isOpen ? 'Collapse' : 'Expand'} ${button.dataset.m01SectionLabel || 'section'}`);
        const body = document.getElementById(button.getAttribute('aria-controls'));
        if (body) body.hidden = !isOpen;
      }
    }
  });

  // Nested lesson cards start closed; the student opens one from its chevron
  // or the left rail, and wireLessonCardAccordion() keeps it to one at a time.
  document.querySelectorAll('main details').forEach((details) => {
    if (isLessonCard(details)) details.open = false;
  });
}

function isLessonCard(details) {
  return details?.tagName === 'DETAILS' && /(?:lesson|foundation)/.test(details.className || '');
}

// One open lesson card per parent, however it was opened (chevron, left-rail
// link, or revealCourseCardTarget()). `toggle` does not bubble, so listen in
// the capture phase once for the whole document.
let lessonCardAccordionWired = false;
function wireLessonCardAccordion() {
  if (lessonCardAccordionWired) return;
  lessonCardAccordionWired = true;
  document.addEventListener('toggle', (event) => {
    const opened = event.target;
    if (!opened.open || !isLessonCard(opened)) return;
    [...(opened.parentElement?.querySelectorAll(':scope > details') || [])].forEach((sibling) => {
      if (sibling !== opened && sibling.open && isLessonCard(sibling)) sibling.open = false;
    });
  }, true);
}

function revealCourseCardTarget(target) {
  if (!target) return;

  // A destination can sit inside several collapsed course cards. Reveal each
  // ancestor before scrolling so the target has a real layout position.
  let ancestor = target.parentElement;
  while (ancestor) {
    if (ancestor.tagName === 'DETAILS' && !ancestor.open) {
      ancestor.open = true;
    }
    if ((ancestor.hasAttribute('hidden') || ancestor.classList?.contains('is-collapsed')) && ancestor.id) {
      const sectionToggle = document.querySelector(`[aria-controls="${ancestor.id}"]`);
      if (sectionToggle) sectionToggle.click();
    }
    ancestor = ancestor.parentElement;
  }
  if (target.tagName === 'DETAILS') target.open = true;
}

let headerMenuDocumentWired = false;
let headerMenuFocusPanelId = null; // id of the Menu panel that last held focus
// Closes every open header menu. Returns focus to the Menu button when asked.
function closeHeaderMenus(returnFocus) {
  document.querySelectorAll('[data-menu-panel]:not(.hidden)').forEach((panel) => {
    const toggle = document.querySelector(`[data-menu-toggle][aria-controls="${panel.id}"]`);
    panel.classList.add('hidden');
    if (!toggle) return;
    toggle.setAttribute('aria-expanded', 'false');
    if (returnFocus) toggle.focus();
  });
}

function wireHeaderMenus() {
  document.querySelectorAll('[data-menu-toggle]').forEach((toggle) => {
    const panel = document.getElementById(toggle.getAttribute('aria-controls'));
    if (!panel) return;
    toggle.addEventListener('click', () => {
      const open = panel.classList.contains('hidden');
      panel.classList.toggle('hidden', !open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    // Choosing a control closes the menu. A link leaves the page; a button
    // (Downloads, Sign Out) hands focus back to the Menu button so a keyboard
    // user keeps their place. Message Instructor passes its own trigger.
    panel.addEventListener('click', (event) => {
      const item = event.target.closest('a, button');
      if (!item) return;
      // A link to the page you are already on changes no hash, so nothing re-renders and the
      // focused link would vanish: hand focus back to the Menu button for that case too.
      const sameRoute = item.tagName === 'A' && item.getAttribute('href') === location.hash;
      // Message Instructor opens its own pane and passes the Menu button as its trigger.
      closeHeaderMenus(sameRoute || (item.tagName === 'BUTTON' && !item.hasAttribute('data-message-instructor')));
    });
  });
  // One document listener for the whole page life. A click outside closes an
  // open menu. Escape closes it even when focus is not inside it (Safari and
  // Firefox on Mac do not focus a button when it is clicked).
  if (headerMenuDocumentWired) return;
  headerMenuDocumentWired = true;
  document.addEventListener('click', (event) => {
    document.querySelectorAll('[data-menu-panel]:not(.hidden)').forEach((panel) => {
      const toggle = document.querySelector(`[data-menu-toggle][aria-controls="${panel.id}"]`);
      if (panel.contains(event.target) || (toggle && toggle.contains(event.target))) return;
      // Only this panel: a page with two menus must not close the one just opened.
      panel.classList.add('hidden');
      if (toggle) toggle.setAttribute('aria-expanded', 'false');
    });
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    // Mark the key as handled when a Menu was open, so the tour or a pop-up does not also act on it.
    if (document.querySelector('[data-menu-panel]:not(.hidden)')) event.preventDefault();
    closeHeaderMenus(true);
  });
  // Crossing a menu breakpoint hides that menu's panel with CSS but would leave aria-expanded="true",
  // and portalLiveBusy() reads that as "the learner is viewing something" and holds back automatic
  // updates. Each panel carries its own breakpoint (data-menu-min: 1,280 px on the program page, 1,024 px
  // on the other headers and the module top bar), so only the menu whose line was crossed closes.
  // If focus was inside it, focus moves to a visible header control instead of being lost.
  document.addEventListener('focusin', (event) => {
    const panel = event.target.closest && event.target.closest('[data-menu-panel]');
    headerMenuFocusPanelId = panel ? panel.id : null;
  });
  if (typeof window.matchMedia === 'function') {
    [1024, 1280].forEach((min) => {
      window.matchMedia(`(min-width: ${min}px)`).addEventListener('change', () => {
        const wasInside = new Set();
        document.querySelectorAll(`[data-menu-panel][data-menu-min="${min}"]:not(.hidden)`).forEach((panel) => {
          // Track focus ourselves: the panel may already be hidden when this runs.
          if (headerMenuFocusPanelId === panel.id) wasInside.add(panel);
          const toggle = document.querySelector(`[data-menu-toggle][aria-controls="${panel.id}"]`);
          panel.classList.add('hidden');
          if (toggle) toggle.setAttribute('aria-expanded', 'false');
        });
        if (!wasInside.size) return;
        // The wide row appears with the same change; wait one frame for it to lay out.
        requestAnimationFrame(() => {
          wasInside.forEach((panel) => {
            const stillLost = !document.activeElement || document.activeElement === document.body || panel.contains(document.activeElement);
            if (!stillLost) return;
            const next = Array.from(document.querySelectorAll('header a[href="#/portal"], [data-action="signout"]'))
              .find((el) => !panel.contains(el) && el.offsetParent !== null);
            if (next) next.focus();
            headerMenuFocusPanelId = null;
          });
        });
      });
    });
  }
}

function wireCommon() {
  collapseCourseCardsByDefault();
  wireLessonCardAccordion();
  // requestSignOut() asks first when simulator drafts would be lost, then calls
  // signOut() with no argument. Never pass signOut the click Event: it would
  // land in its `reason` param instead of the default 'user_signed_out' — the
  // DB then rejects the site_sessions close (ended_reason check constraint
  // wants one of a fixed set of strings), leaving the old row open to trip
  // the next sign-in's concurrency cap.
  // The wide row and the phone menu each have a Sign Out button; wire both.
  document.querySelectorAll('[data-action="signout"]').forEach((signout) => {
    // From the Menu, focus goes back to its button: the panel is hidden by then.
    const panel = signout.closest('[data-menu-panel]');
    const menuToggle = panel ? document.querySelector(`[data-menu-toggle][aria-controls="${panel.id}"]`) : null;
    signout.addEventListener('click', () => requestSignOut(menuToggle || signout, signout));
  });
  wireHeaderMenus();

  // Keep students in their current lesson: messaging is a focused compose
  // action, not a navigation action back to the program dashboard.
  document.querySelectorAll('[data-message-instructor]').forEach((messageInstructor) => {
    messageInstructor.addEventListener('click', () => {
      // Opened from the phone menu, focus returns to the Menu button on close
      // (the menu's own button is hidden again by then).
      const panel = messageInstructor.closest('[data-menu-panel]');
      const menuToggle = panel ? document.querySelector(`[data-menu-toggle][aria-controls="${panel.id}"]`) : null;
      openInstructorMessagePane(menuToggle || messageInstructor);
    });
  });

  // Program cards. Locked cards carry pointer-events-none, so they never fire.
  document.querySelectorAll('[data-open]').forEach((el) => {
    const go = () => { location.hash = '#/program/' + el.dataset.open; };
    // The card is no longer a button: its Open button is the keyboard control.
    // A click on the Live Lesson line must not open the program.
    el.addEventListener('click', (e) => { if (!e.target.closest('[data-live-lesson]')) go(); });
    // Unpublished cards have no inner Open button, so the card itself takes the keys.
    if (el.getAttribute('role') === 'button') el.addEventListener('keydown', (e) => {
      if (e.target === el && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); go(); }
    });
  });

  document.querySelectorAll('[data-acc]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const willOpen = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      const panel = document.getElementById(btn.getAttribute('aria-controls'));
      if (panel) panel.classList.toggle('is-open', willOpen);
      btn.querySelector('.acc-chev')?.classList.toggle('rotate-180', willOpen);
      if (willOpen && btn.dataset.program && btn.dataset.module) {
        const user = await currentUser();
        markModuleContentOpened(user, btn.dataset.program, btn.dataset.module);
        refreshModuleCompletionDot(btn, user);
      }
    });
  });

  // The chip's color/cursor already signaled "locked," but the href still
  // worked — a student could click straight to Guided Labs before finishing
  // Foundations. Block navigation for anything past the current section.
  document.querySelectorAll('[data-mnav-chip-scroll]').forEach((chip) => {
    chip.addEventListener('click', (e) => {
      e.preventDefault();
      if (chip.getAttribute('aria-disabled') === 'true') { showModuleNavLock(chip); return; }
      const target = document.getElementById(chip.dataset.mnavChipScroll);
      revealCourseCardTarget(target);
      // Keyboard focus follows the row to its section, so closing the drawer doesn't drop it.
      if (target) { target.setAttribute('tabindex', '-1'); target.focus({ preventScroll: true }); }
      markModuleNavCurrent(chip, true);
      // Close the phone drawer after a row tap, as the section links do.
      if (document.getElementById('mquick-nav-drawer') && window.innerWidth <= 920) setModuleNavDrawerOpen(false);
      target?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // The platform-owned Assessment Lab is available in every registered
  // course module.  Save the student's exact submitted rationale separately
  // from any guided-lab draft and create an append-only attempt/artifact for
  // faculty review.  It deliberately does not mark the module complete: a
  // reviewer, or the module's own domain-specific scorer, owns that decision.
  document.querySelectorAll('[data-module-assessment-form]').forEach((form) => {
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const rationale = form.elements.rationale.value.trim();
      const status = form.querySelector('[data-module-assessment-status]');
      const submit = form.querySelector('button[type="submit"]');
      if (rationale.length < 120 || !form.elements.attestation.checked) {
        if (status) status.textContent = 'Add an evidence-backed rationale of at least 120 characters and confirm the attestation.';
        return;
      }
      const user = await currentUser();
      const moduleKey = form.dataset.moduleKey;
      const programSlug = form.dataset.programSlug;
      // The draft text is kept locally; the submit time and attempt number
      // are recorded only once the server has the submission.
      const state = moduleAssessmentState(moduleKey, user);
      state.rationale = rationale;
      LabRuntime.save(`academy-assessment-${moduleKey}`, user, state);
      submit.disabled = true;
      if (status) status.textContent = 'Saving your assessment artifact…';
      const attempt = Number(state.attempts || 0) + 1;
      const outcome = await submitModuleAssessment(user, { moduleKey, programSlug, rationale, attempt });
      if (outcome.ok) {
        state.attempts = attempt;
        state.submittedAt = new Date().toISOString();
        LabRuntime.save(`academy-assessment-${moduleKey}`, user, state);
      }
      if (outcome.ok || MODULE_ASSESSMENT_LOCKED_TEXT[outcome.status]) {
        // Waiting for review (or already approved): nothing more to submit.
        Array.from(form.elements).forEach((el) => { el.disabled = true; });
        const pill = form.closest('section')?.querySelector('[data-module-assessment-pill]');
        if (pill) {
          pill.className = `rounded-full ${outcome.status === 'approved' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'} px-3 py-1 text-xs font-bold`;
          pill.textContent = outcome.status === 'approved' ? 'Approved' : 'Waiting for review';
        }
        if (status) status.textContent = outcome.ok ? 'Submitted for instructor review. Your submitted rationale has been retained.' : MODULE_ASSESSMENT_LOCKED_TEXT[outcome.status];
        return;
      }
      // The local draft is already saved.  Give the learner a clear retry
      // path if the remote record could not be stored.
      submit.disabled = false;
      if (status) status.textContent = 'Your assessment is saved locally, but it could not be sent for review. Please submit again.';
    });
  });

  wireModuleQuickNavRail();
  wireRegisteredModuleLabs();
  wireStudentMessages();
  restoreModulePosition();
}

// Remember the learner's working position independently for each module.
// These preferences are local to this browser and are keyed by account and
// route, so finishing one module never changes another module's menu state.
function modulePositionStorageKey() {
  if (!document.querySelector('[data-mquick-nav-rail]')) return null;
  const route = (location.hash || '').split('#')[1]?.split('?')[0] || '';
  const userId = _cachedUser?.userId || _cachedUser?.username || 'student';
  return `mn-module-position:${encodeURIComponent(userId)}:${encodeURIComponent(route)}`;
}

function readModulePosition() {
  const key = modulePositionStorageKey();
  if (!key) return null;
  try { return JSON.parse(localStorage.getItem(key) || 'null'); }
  catch (_) { return null; }
}

function saveModulePosition() {
  const key = modulePositionStorageKey();
  if (!key) return;
  const phaseOpen = [...document.querySelectorAll('.munified-phase-body')]
    .filter((body) => !body.classList.contains('is-collapsed'))
    .map((body) => body.id.slice(body.id.lastIndexOf('-') + 1));
  const openSections = [...document.querySelectorAll('main details[class*="section-collapsible"][open]')]
    .map((details) => details.id).filter(Boolean);
  try {
    localStorage.setItem(key, JSON.stringify({ y: window.scrollY, phaseOpen, openSections }));
  } catch (_) { /* Storage can be disabled; navigation remains usable. */ }
}

function restoreModulePosition() {
  const position = readModulePosition();
  if (!position) return;
  if (Array.isArray(position.phaseOpen)) {
    document.querySelectorAll('.munified-phase-body').forEach((body) => {
      const phase = body.id.slice(body.id.lastIndexOf('-') + 1);
      const open = position.phaseOpen.includes(phase);
      body.classList.toggle('is-collapsed', !open);
      body.setAttribute('aria-hidden', String(!open));
      const toggle = document.querySelector(`[data-munified-group-toggle][aria-controls="${CSS.escape(body.id)}"]`);
      if (toggle) {
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', `${open ? 'Collapse' : 'Expand'} ${phase === 'learn' ? 'Learn It' : phase === 'practice' ? 'Practice It' : 'Prove It'}`);
      }
    });
  }
  if (Array.isArray(position.openSections)) {
    const open = new Set(position.openSections);
    document.querySelectorAll('main details[class*="section-collapsible"]').forEach((details) => {
      details.open = open.has(details.id);
    });
  }
  const y = Number(position.y);
  if (Number.isFinite(y) && y > 0) requestAnimationFrame(() => window.scrollTo(0, y));
}

let modulePositionSaveTimer = null;
window.addEventListener('scroll', () => {
  if (!modulePositionStorageKey()) return;
  clearTimeout(modulePositionSaveTimer);
  modulePositionSaveTimer = setTimeout(saveModulePosition, 180);
}, { passive: true });
window.addEventListener('pagehide', saveModulePosition);
document.addEventListener('toggle', (event) => {
  if (event.target instanceof HTMLDetailsElement && event.target.matches('main details[class*="section-collapsible"]')) {
    saveModulePosition();
  }
}, true);
document.addEventListener('click', (event) => {
  if (event.target.closest('[data-munified-group-toggle]')) setTimeout(saveModulePosition, 0);
}, true);
document.addEventListener('click', (event) => {
  if (event.target.closest('a[href^="#/"]')) saveModulePosition();
}, true);

/* The student's marked lab: their latest graded attempt of one lab, section
 * by section, with the teacher note beside each section
 * (AdminSubmissionSheet.renderStudent). Opened from any
 * [data-action="open-marked-lab"] link; reads only the signed-in student's
 * own rows (lab_attempts / lab_attempt_feedback student RLS). */
function markedLabLinkHtml(labKey, label = 'See your marked lab') {
  return `<button type="button" class="mnt-marked-lab-link" data-action="open-marked-lab" data-lab-key="${esc(labKey)}">${esc(label)} <i class="ri-arrow-right-line" aria-hidden="true"></i></button>`;
}

// modal-a11y.js failed to load: a plain document Escape handler stands in for the MntModal layer.
// close() removes it, so the dialog's own close (which calls layer.close) cleans it up. A dialog
// removed some other way (reopened over itself) drops its handler on the next key. As in MntModal,
// only the top dialog still on screen acts on Escape.
const plainEscapeLayers = [];
function plainEscapeLayer(dialog, onEscape) {
  const layer = {
    dialog,
    close() {
      document.removeEventListener('keydown', onKey);
      const index = plainEscapeLayers.indexOf(layer);
      if (index >= 0) plainEscapeLayers.splice(index, 1);
    },
  };
  function onKey(event) {
    if (!dialog.isConnected) { layer.close(); return; }
    if (event.key !== 'Escape' || event.defaultPrevented) return;
    if (plainEscapeLayers.filter((other) => other.dialog.isConnected).pop() !== layer) return;
    event.preventDefault();
    onEscape();
  }
  plainEscapeLayers.push(layer);
  document.addEventListener('keydown', onKey);
  return layer;
}

async function openMarkedLab(labKey, trigger) {
  document.getElementById('marked-lab-dialog')?.remove();
  const backdrop = document.createElement('div');
  backdrop.id = 'marked-lab-dialog';
  backdrop.className = 'mnt-marked-lab-backdrop';
  backdrop.innerHTML = `<div class="mnt-marked-lab-dialog" role="dialog" aria-modal="true" aria-label="Your marked lab">
      <button type="button" class="mnt-marked-lab-close" data-close-marked-lab>Close</button>
      <div data-marked-lab-body><p class="mnt-marked-lab-status">Loading your marked lab…</p></div>
    </div>`;
  let layer = null;
  const close = () => {
    backdrop.remove();
    if (layer) layer.close(false);
    if (trigger && typeof trigger.focus === 'function') trigger.focus();
  };
  backdrop.addEventListener('click', (event) => {
    if (event.target === backdrop || event.target.closest('[data-close-marked-lab]')) close();
  });
  document.body.appendChild(backdrop);
  // MntModal: Escape goes to the top layer only (so it never also reaches an open tour), Tab stays inside.
  if (typeof MntModal !== 'undefined') layer = MntModal.open(backdrop.querySelector('[role="dialog"]'), { onEscape: close, initialFocus: backdrop.querySelector('[data-close-marked-lab]'), restoreFocus: null });
  else {
    layer = plainEscapeLayer(backdrop, close);
    backdrop.querySelector('[data-close-marked-lab]').focus();
  }
  const body = backdrop.querySelector('[data-marked-lab-body]');
  const fail = (message) => { body.innerHTML = `<p class="mnt-marked-lab-status">${esc(message)}</p>`; };
  try {
    const { data: { session } } = await mntSupabase.auth.getSession();
    const userId = session && session.user && session.user.id;
    if (!userId) return fail('Sign in again to see your marked lab.');
    const { data: attempts, error } = await mntSupabase
      .from('lab_attempts')
      .select('id, lab_key, track_code, score, pass_threshold, result, completed_at, reviewed_at, redo_requested')
      .eq('user_id', userId)
      .eq('lab_key', labKey)
      .not('completed_at', 'is', null)
      .order('completed_at', { ascending: false })
      .limit(1);
    if (error) throw error;
    const row = attempts && attempts[0];
    if (!row) return fail('No submission of this lab was found.');
    if (!row.reviewed_at) return fail('Your instructor has not marked this lab yet. It will appear here once they have.');
    const { data: feedback, error: feedbackError } = await mntSupabase
      .from('lab_attempt_feedback')
      .select('item_label, comment, created_at')
      .eq('lab_attempt_id', row.id)
      .order('created_at', { ascending: true });
    if (feedbackError) throw feedbackError;
    if (labTakesOfficialGrade(labKey) && typeof itsProveMarkedLabHtml === 'function') {
      const graded = itsProveMarkedLabHtml(row, (await fetchOfficialGrades([row.id])).get(row.id), feedback || []);
      if (graded) { body.innerHTML = graded; return; }
    }
    const sheet = typeof AdminSubmissionSheet !== 'undefined' ? AdminSubmissionSheet.renderStudent(row, { feedback: feedback || [] }) : '';
    if (sheet) { body.innerHTML = sheet; return; }
    // Labs without a sheet definition: the notes as a list.
    const lab = LABS.find((entry) => entry.key === labKey);
    body.innerHTML = `<div class="mnt-marked-lab-status"><p class="font-semibold text-[var(--mn-mission-blue-dark)]">${esc(lab ? lab.title : labKey)}: ${row.redo_requested ? 'returned for revision' : 'approved'}</p>${(feedback || []).length
      ? `<ul class="mt-2 list-disc pl-5 space-y-1">${feedback.map((item) => `<li>${item.item_label ? `<strong>${esc(item.item_label)}:</strong> ` : ''}${esc(item.comment)}</li>`).join('')}</ul>`
      : '<p class="mt-1 text-gray-600">Your instructor did not leave written notes.</p>'}</div>`;
  } catch (err) {
    console.error('openMarkedLab failed', err);
    fail('Your marked lab could not be loaded. Try again in a moment.');
  }
}

document.addEventListener('click', (event) => {
  const link = event.target.closest('[data-action="open-marked-lab"]');
  if (!link) return;
  event.preventDefault();
  openMarkedLab(link.dataset.labKey, link);
});

function openInstructorMessagePane(trigger) {
  document.getElementById('instructor-message-pane')?.remove();

  const pane = document.createElement('div');
  pane.id = 'instructor-message-pane';
  pane.className = 'fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/50';
  pane.style.zIndex = '2100'; // above the orientation tour (2000-2002), which can be open on a click step
  pane.innerHTML = `
    <section role="dialog" aria-modal="true" aria-labelledby="instructor-message-pane-title" class="w-full max-w-xl rounded-2xl bg-white shadow-2xl">
      <div class="flex items-center justify-between gap-4 border-b border-gray-200 px-6 py-4">
        <h2 id="instructor-message-pane-title" class="text-2xl font-bold text-[var(--mn-mission-blue-dark)]">Message Instructor</h2>
        <button type="button" data-close-instructor-message aria-label="Close message pane" class="rounded-lg p-2 text-gray-600 hover:bg-gray-100 hover:text-[var(--mn-mission-blue-dark)]"><i class="ri-close-line text-xl" aria-hidden="true"></i></button>
      </div>
      <form data-instructor-message-pane-form class="space-y-4 px-6 py-5">
        <label class="block text-sm font-semibold text-[var(--mn-mission-blue-dark)]">Subject
          <input name="subject" maxlength="160" required class="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" placeholder="What do you need help with?" />
        </label>
        <label class="block text-sm font-semibold text-[var(--mn-mission-blue-dark)]">Message
          <textarea name="body" maxlength="10000" required rows="7" class="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" placeholder="Write your message."></textarea>
        </label>
        <p class="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm leading-relaxed text-amber-900">Don’t include personal information, like your phone number or home address, in your message. It’s against Academy policy.</p>
        <div class="flex items-center justify-between gap-3">
          <p data-instructor-message-pane-status class="text-sm" role="status"></p>
          <p data-instructor-message-pane-error class="text-sm text-[#b91c1c]" role="alert"></p>
          <button type="submit" class="shrink-0 bg-[var(--mn-mission-blue)] hover:bg-[var(--mn-mission-blue-dark)] text-white font-semibold text-sm px-4 py-2 rounded-lg">Send Message</button>
        </div>
      </form>
    </section>`;

  let layer = null;
  const close = () => {
    pane.remove();
    if (layer) layer.close(false);
    trigger?.focus();
  };
  const form = pane.querySelector('[data-instructor-message-pane-form]');
  const statusEl = pane.querySelector('[data-instructor-message-pane-status]');
  const errorEl = pane.querySelector('[data-instructor-message-pane-error]');
  const closeButton = pane.querySelector('[data-close-instructor-message]');
  closeButton.addEventListener('click', close);
  pane.addEventListener('click', (event) => { if (event.target === pane) close(); });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const submit = form.querySelector('button[type="submit"]');
    const subject = form.elements.subject.value.trim();
    const body = form.elements.body.value.trim();
    if (!subject || !body) return;
    submit.disabled = true;
    setFormMessage(errorEl, '');
    setFormMessage(statusEl, 'Sending…');
    try {
      const user = await currentUser();
      if (!user?.userId || !user?.trackCode) throw new Error('Your session is unavailable. Sign in again and retry.');
      const { error } = await mntSupabase.from('student_messages').insert({
        student_id: user.userId,
        track_code: user.trackCode,
        subject,
        body,
        sender_role: 'student',
        sender_identity: 'student',
        context: { portal_route: location.hash || 'module' },
      });
      if (error) throw error;
      _cachedUser = null;
      _cachedUserPromise = null;
      close();
    } catch (err) {
      submit.disabled = false;
      setFormMessage(statusEl, '');
      setFormMessage(errorEl, `Could not send: ${err && err.message ? err.message : String(err)}`);
    }
  });

  document.body.appendChild(pane);
  // MntModal: focus in, Tab kept inside, page behind inert, Escape goes to the top layer only.
  if (typeof MntModal !== 'undefined') layer = MntModal.open(pane.querySelector('[role="dialog"]'), { onEscape: close, initialFocus: form.elements.subject, restoreFocus: null });
  else {
    layer = plainEscapeLayer(pane, close);
    form.elements.subject.focus();
  }
}

function wireStudentMessages() {
  const form = document.querySelector('[data-student-message-form]');
  if (!form) return;
  const statusEl = form.querySelector('[data-student-message-status]');
  const errorEl = form.querySelector('[data-student-message-error]');

  // Opening the inbox acknowledges faculty replies. This is intentionally the
  // only student-side update: message rows themselves remain immutable.
  currentUser().then(async (user) => {
    const unreadFacultyIds = (user?.studentMessages || [])
      .filter((message) => message.sender_role === 'faculty' && !message.read_at)
      .map((message) => message.id);
    if (!unreadFacultyIds.length) return;
    const { error } = await mntSupabase
      .from('student_messages')
      .update({ read_at: new Date().toISOString() })
      .in('id', unreadFacultyIds);
    if (error) console.error('Could not mark faculty messages read', error);
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const submit = form.querySelector('button[type="submit"]');
    const subject = form.elements.subject.value.trim();
    const body = form.elements.body.value.trim();
    if (!subject || !body) return;
    submit.disabled = true;
    setFormMessage(errorEl, '');
    setFormMessage(statusEl, 'Sending…');
    try {
      const user = await currentUser();
      if (!user?.userId || !user?.trackCode) throw new Error('Your session is unavailable. Sign in again and retry.');
      const { error } = await mntSupabase.from('student_messages').insert({
        student_id: user.userId,
        track_code: user.trackCode,
        subject,
        body,
        sender_role: 'student',
        sender_identity: 'student',
        context: { portal_route: 'portal' },
      });
      if (error) throw error;
      setFormMessage(statusEl, 'Message sent. Refreshing your inbox…');
      _cachedUser = null;
      _cachedUserPromise = null;
      await render();
    } catch (err) {
      submit.disabled = false;
      setFormMessage(statusEl, '');
      setFormMessage(errorEl, `Could not send: ${err && err.message ? err.message : String(err)}`);
    }
  });
}

// Explain a blocked click in the rail's shared aria-live region (created
// lazily if a renderer didn't emit one).  Text comes from the row's
// data-mnav-locked-reason, set from the same lock value that disabled it.
function showModuleNavLock(el) {
  const reason = el.dataset.mnavLockedReason || 'the current item';
  const targetId = el.dataset.mnavLockedTarget;
  const host = el.closest('[data-mquick-nav-rail]') || document.body;
  let box = host.querySelector('[data-mnav-lock-msg]');
  if (!box) {
    box = document.createElement('div');
    box.className = 'munified-lock-msg';
    box.setAttribute('data-mnav-lock-msg', '');
    box.setAttribute('role', 'status');
    box.setAttribute('aria-live', 'polite');
    host.appendChild(box);
  }
  const text = document.createElement('span');
  text.textContent = `Complete ${reason} first.`;
  box.replaceChildren(text);
  if (targetId) {
    const go = document.createElement('button');
    go.type = 'button';
    go.className = 'munified-lock-go';
    go.textContent = `Go to ${reason}`;
    go.addEventListener('click', () => {
      const target = document.getElementById(targetId);
      revealCourseCardTarget(target);
      target?.scrollIntoView({ behavior: 'smooth' });
    });
    box.appendChild(go);
  }
}

// Opens or closes the phone drawer. The button's aria-expanded, the drawer's
// hidden attribute and the detached Reference panel always change together.
function setModuleNavDrawerOpen(open) {
  const toggle = document.querySelector('[data-mquick-nav-toggle]');
  if (toggle) toggle.setAttribute('aria-expanded', String(open));
  const drawer = document.getElementById('mquick-nav-drawer');
  if (drawer) drawer.hidden = !open;
  // The Reference panel sits outside the drawer so it never borders the
  // graded-phase menu, but on a phone it collapses with the same button.
  const supplemental = document.getElementById('munified-supplemental-panel');
  if (supplemental) supplemental.hidden = !open;
}

// The rail row for the section the student is reading carries
// aria-current="true" (and the highlight in module-labs.css).
let moduleNavClickUntil = 0;
function markModuleNavCurrent(link, fromClick = false) {
  const rail = link?.closest('[data-mquick-nav-rail]');
  if (!rail) return;
  // After a click the highlight stays on that row while the smooth scroll runs.
  if (fromClick) moduleNavClickUntil = Date.now() + 900;
  rail.querySelectorAll('[aria-current="true"]').forEach((row) => { if (row !== link) row.removeAttribute('aria-current'); });
  link.setAttribute('aria-current', 'true');
}

let moduleNavScrollHandler = null;
function wireModuleNavCurrentRow() {
  if (moduleNavScrollHandler) window.removeEventListener('scroll', moduleNavScrollHandler);
  moduleNavScrollHandler = null;
  const rail = document.querySelector('[data-mquick-nav-rail]');
  if (!rail) return;
  const update = () => {
    // The student left the module page: drop the listener with the rail.
    if (!rail.isConnected) {
      // Remove only this wiring's own handler; a newer render may have set another.
      window.removeEventListener('scroll', ownHandler);
      if (moduleNavScrollHandler === ownHandler) moduleNavScrollHandler = null;
      return;
    }
    // A click just chose a row and the page is still scrolling to it.
    if (Date.now() < moduleNavClickUntil) return;
    // A section counts as reached once its top passes just below the sticky header.
    // 160 is below the largest section scroll-margin (SOC uses 148), so a
    // section the student just jumped to counts as reached on every program.
    const line = 160;
    let current = null;
    rail.querySelectorAll('[data-mnav-chip-scroll], [data-mquick-nav-scroll]').forEach((link) => {
      if (link.getAttribute('aria-disabled') === 'true') return;
      const target = document.getElementById(link.dataset.mnavChipScroll || link.dataset.mquickNavScroll);
      if (!target) return;
      const box = target.getBoundingClientRect();
      if (box.height > 0 && box.top <= line) current = link;
    });
    // At the very bottom the last sections can't reach the line: keep the row
    // the student chose while its section is on screen and has not reached the line.
    // Once it has, the section being read (current) takes the highlight.
    const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    const chosen = rail.querySelector('[aria-current="true"]');
    if (atBottom && chosen && chosen.getAttribute('aria-disabled') !== 'true') {
      const chosenTarget = document.getElementById(chosen.dataset.mnavChipScroll || chosen.dataset.mquickNavScroll);
      const chosenBox = chosenTarget?.getBoundingClientRect();
      if (chosenBox && chosenBox.height > 0 && chosenBox.top < window.innerHeight && chosenBox.bottom > 0 && chosenBox.top > line) return;
    }
    if (current && current.getAttribute('aria-current') !== 'true') markModuleNavCurrent(current);
  };
  let queued = false;
  const ownHandler = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; update(); });
  };
  moduleNavScrollHandler = ownHandler;
  window.addEventListener('scroll', ownHandler, { passive: true });
  update();
}

function wireModuleQuickNavRail() {
  wireModuleAccordionCards();
  // Toggle the drawer on mobile and handle lesson opening
  const railToggle = document.querySelector('[data-mquick-nav-toggle]');
  if (railToggle) {
    railToggle.addEventListener('click', () => {
      setModuleNavDrawerOpen(railToggle.getAttribute('aria-expanded') !== 'true');
    });
    // Escape closes an open drawer and returns focus to its button.
    railToggle.closest('[data-mquick-nav-rail]')?.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape' || railToggle.getAttribute('aria-expanded') !== 'true') return;
      setModuleNavDrawerOpen(false);
      railToggle.focus();
    });
  }
  wireModuleNavCurrentRow();

  // Handle lesson/lab opening on link click
  document.querySelectorAll('[data-mquick-nav-scroll]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      // Locked items are visually grayed out, but the link itself still
      // worked underneath — a student could jump straight to lesson 9
      // without opening 1-8. Stop here rather than opening/scrolling, but say why.
      if (link.getAttribute('aria-disabled') === 'true') { showModuleNavLock(link); return; }
      const scrollId = link.dataset.mquickNavScroll;
      const target = document.getElementById(scrollId);
      revealCourseCardTarget(target);
      // Keyboard focus follows the row to its section, so closing the drawer doesn't drop it.
      if (target) { target.setAttribute('tabindex', '-1'); target.focus({ preventScroll: true }); }
      // Close the drawer on mobile after clicking a link
      const drawer = document.getElementById('mquick-nav-drawer');
      const toggle = document.querySelector('[data-mquick-nav-toggle]');
      if (drawer && toggle && window.innerWidth <= 920) setModuleNavDrawerOpen(false);
      markModuleNavCurrent(link, true);
      // Scroll to the element
      target?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Expand/collapse a munified-nav group's nested sublist (moduleUnifiedNav()).
  // DOM-only, same as the mobile drawer toggle above: no model state to keep
  // in sync, so a click just flips the attributes directly rather than
  // triggering a full render().
  document.querySelectorAll('[data-munified-group-toggle]').forEach((toggle) => {
    toggle.addEventListener('click', () => {
      const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
      const body = document.getElementById(toggle.getAttribute('aria-controls'));
      toggle.setAttribute('aria-expanded', String(!isExpanded));
      if (body?.classList.contains('munified-phase-body')) {
        // Stage bodies remain in the DOM so their compact slide animation
        // can run; nested section bodies retain the existing hidden toggle.
        body.classList.toggle('is-collapsed', isExpanded);
        body.setAttribute('aria-hidden', String(isExpanded));
      } else if (body) {
        body.hidden = isExpanded;
      }
    });
  });
}

// Keep the main course cards focused on one working position at a time.
// Module 01 uses section buttons and hidden bodies; Modules 02–12 use native
// details/summary cards. The same behavior applies to both patterns.
function wireModuleAccordionCards() {
  const main = document.querySelector('main[class*="m0"], main[class*="m1"]');
  if (!main) return;
  const cards = [...main.querySelectorAll(':scope > [class*="section-collapsible"]')];
  if (!cards.length) return;

  // Initial markup may mark each incomplete macro section open. Keep the
  // first open card, which follows the course order and therefore represents
  // the student's earliest unfinished position.
  let foundOpen = false;
  cards.forEach((card) => {
    const isOpen = card.matches('details') ? card.open : card.querySelector('[data-m01-section-toggle]')?.getAttribute('aria-expanded') === 'true';
    if (!isOpen || !foundOpen) {
      if (isOpen) foundOpen = true;
      return;
    }
    if (card.matches('details')) card.open = false;
    else setModuleOneCardOpen(card, false);
  });

  main.addEventListener('click', (event) => {
    const trigger = event.target.closest('summary, [data-m01-section-toggle]');
    if (!trigger || !main.contains(trigger)) return;
    const activeCard = trigger.matches('summary') ? trigger.parentElement : trigger.closest('[class*="section-collapsible"]');
    if (!activeCard || !cards.includes(activeCard)) return;
    cards.forEach((card) => {
      if (card === activeCard) return;
      if (card.matches('details')) card.open = false;
      else setModuleOneCardOpen(card, false);
    });
  }, true);
}

function setModuleOneCardOpen(card, open) {
  const button = card.querySelector('[data-m01-section-toggle]');
  if (!button) return;
  const body = document.getElementById(button.getAttribute('aria-controls'));
  button.setAttribute('aria-expanded', String(open));
  button.setAttribute('aria-label', `${open ? 'Collapse' : 'Expand'} ${button.dataset.m01SectionLabel || 'section'}`);
  if (body) body.hidden = !open;
  const key = button.dataset.m01SectionKey;
  if (key && window.moduleOneState?.sectionOpen) {
    window.moduleOneState.sectionOpen[key] = open;
    if (typeof window.moduleOneSave === 'function') window.moduleOneSave();
  }
}

/* "Generate Diploma" (admin panel). Diploma title is derived from the
 * account's track_code — the four active programs below. The typed student
 * name is intentionally never part of any data model: it lives only in the
 * DOM node openDiplomaCertificate() builds, and closeDiplomaCertificate()
 * removes that node outright (not just hides it) so nothing survives the
 * close, a refresh, or a storage inspection. */
const DIPLOMA_TITLES_BY_TRACK = {
  SOCAN: 'Security Operation Center (SOC) Analyst',
  HDESK: 'Mission Next: IT Help Desk & Career Accelerator',
  AIENG: 'Professional Diploma in Artificial Intelligence & Machine Learning Engineering',
  ELECT: 'Professional Diploma in Electrical Engineering Technology',
};

function ordinalSuffix(n) {
  const v = n % 100;
  if (v >= 11 && v <= 13) return `${n}th`;
  switch (n % 10) {
    case 1: return `${n}st`;
    case 2: return `${n}nd`;
    case 3: return `${n}rd`;
    default: return `${n}th`;
  }
}

function diplomaAwardedLine(date) {
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return `Awarded ${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
}

/* Fixed-size Letter diploma.  All dimensions use the physical page, so the
 * preview and the printed result share the same geometry. */
const DIPLOMA_MARK_PATHS = [
  'M0 404 0 964 193 1070 193 651 500 836 807 651 807 1070 1000 964 1000 404 500 705Z',
  'M0 193 0 321 500 622 1000 321 1000 193 500 494Z',
  'M0 0 0 128 500 429 1000 128 1000 0 500 301Z',
];
const DIPLOMA_SWOOP = 'M0 1839 C699 1836 1397 1793 1746 1763 C2096 1735 2445 1647 2794 1539 L2794 2159 L0 2159 Z';

function diplomaMarkSvg(fill = '#1e3a5f') {
  return `<svg viewBox="0 0 1000 1070" aria-hidden="true">${DIPLOMA_MARK_PATHS.map((d) => `<path d="${d}" fill="${fill}"/>`).join('')}</svg>`;
}

function diplomaSealSvg() {
  return `<svg viewBox="0 0 200 200" role="img" aria-label="Official seal of Mission Next Technical Academy">
    <defs><path id="diplomaSealTop" d="M100 100m-87 0a87 87 0 1 1 174 0"/><path id="diplomaSealBottom" d="M100 100m85 0a85 85 0 1 1-170 0"/></defs>
    <circle cx="100" cy="100" r="97" fill="none" stroke="#c9cdd4" stroke-width="5"/><circle cx="100" cy="100" r="94" fill="#0c1e32"/><circle cx="100" cy="100" r="91" fill="none" stroke="#f97316" stroke-width="2"/><circle cx="100" cy="100" r="72" fill="none" stroke="#c9cdd4" stroke-width="3"/><circle cx="100" cy="100" r="70" fill="#16304f"/>
    <text fill="#fff" font-family="Space Grotesk,sans-serif" font-size="15" font-weight="700" letter-spacing="4.2"><textPath href="#diplomaSealTop" startOffset="50%" text-anchor="middle">MISSION NEXT</textPath></text><text fill="#fff" font-family="Space Grotesk,sans-serif" font-size="11" font-weight="600" letter-spacing="3.7"><textPath href="#diplomaSealBottom" startOffset="50%" text-anchor="middle">TECHNICAL ACADEMY</textPath></text>
    <g transform="translate(62 60) scale(.075)">${DIPLOMA_MARK_PATHS.map((d) => `<path d="${d}" fill="#fff"/>`).join('')}</g>
  </svg>`;
}

function diplomaArtworkSvg() {
  const nodes = [[30,40],[110,20],[200,60],[280,30],[160,110],[60,150],[260,160],[300,220],[120,210],[210,270],[40,280]];
  const edges = [[0,1],[1,2],[2,3],[2,4],[4,5],[5,0],[5,8],[8,9],[9,7],[6,7],[8,10],[4,6]];
  const pattern = (id, light) => `<pattern id="${id}" width="640" height="640" patternUnits="userSpaceOnUse" viewBox="0 0 320 320"><g stroke="${light ? 'rgba(30,58,95,.06)' : 'rgba(255,255,255,.08)'}" stroke-width="1">${edges.map(([a,b], i) => `<line x1="${nodes[a][0]}" y1="${nodes[a][1]}" x2="${nodes[b][0]}" y2="${nodes[b][1]}" stroke="${i === 11 ? 'rgba(249,115,22,.35)' : ''}"/>`).join('')}</g>${nodes.map(([x,y], i) => `<circle cx="${x}" cy="${y}" r="${i % 3 ? 2 : 2.6}" fill="${i === 4 ? 'rgba(249,115,22,.4)' : (light ? 'rgba(30,58,95,.16)' : 'rgba(255,255,255,.22)')}"/>`).join('')}</pattern>`;
  const ghost = DIPLOMA_MARK_PATHS.map((d) => `<path d="${d}"/>`).join('');
  return `<svg viewBox="0 0 2794 2159" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="diplomaSwoopGradient" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#0a1628"/><stop offset=".45" stop-color="#1e3a5f"/><stop offset="1" stop-color="#0f2440"/></linearGradient><clipPath id="diplomaSwoopClip"><path d="${DIPLOMA_SWOOP}"/></clipPath>${pattern('diplomaStarsLight', true)}${pattern('diplomaStarsDark', false)}</defs><g transform="translate(626 255) scale(1.542)" fill="#e9edf3">${ghost}</g><rect width="2794" height="2159" fill="url(#diplomaStarsLight)"/><path d="${DIPLOMA_SWOOP}" fill="url(#diplomaSwoopGradient)"/><g clip-path="url(#diplomaSwoopClip)"><g transform="translate(626 255) scale(1.542)" fill="#274b76">${ghost}</g><rect width="2794" height="2159" fill="url(#diplomaStarsDark)"/></g><path d="M0 1839C699 1836 1397 1793 1746 1763C2096 1735 2445 1647 2794 1539" fill="none" stroke="#f97316" stroke-width="12"/><rect x="90" y="90" width="2614" height="1979" fill="none" stroke="#1e3a5f" stroke-width="11"/><rect x="124" y="124" width="2546" height="1911" fill="none" stroke="#1e3a5f" stroke-width="3"/></svg>`;
}

function buildDiplomaCertificateHtml({ fullName, diplomaTitle, awardedLine, studentId, testPreview = false }) {
  const testMark = testPreview
    ? '<div class="dip-test-mark" data-diploma-test-preview><span>TEST PREVIEW · NOT A VALID DIPLOMA</span></div>'
    : '';
  return `<style id="diploma-runtime-style">
    #diploma-certificate .dip-test-mark{position:absolute;inset:0;z-index:5;display:flex;align-items:center;justify-content:center;pointer-events:none}#diploma-certificate .dip-test-mark span{transform:rotate(-24deg);white-space:nowrap;font-size:8.5mm;font-weight:800;letter-spacing:.06em;color:rgba(185,28,28,.32);border:1.2mm solid rgba(185,28,28,.32);padding:3mm 8mm}
    #diploma-certificate{position:relative;width:min(100%,279.4mm);height:215.9mm;background:#fff;color:#1e3a5f;overflow:hidden;font-family:Inter,Segoe UI,sans-serif;box-shadow:0 18px 48px rgba(30,58,95,.25)}#diploma-certificate *{box-sizing:border-box}.dip-art{position:absolute;inset:0}.dip-art svg{display:block;width:100%;height:100%}.dip-content{position:absolute;inset:20mm 26mm 60mm;display:grid;grid-template-rows:17mm 10mm 26mm 8mm 14mm 18mm 1fr 27mm;text-align:center}.dip-row{min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center}.dip-logo{height:15mm;max-width:100%;object-fit:contain}.dip-copy{margin:0;color:#4b5563;font-size:11pt;line-height:1.5;max-width:170mm}.dip-name{max-width:100%;font-family:'Space Grotesk',Segoe UI,sans-serif;font-size:44pt;font-weight:700;line-height:1.05;letter-spacing:-.015em;white-space:nowrap;transform-origin:center}.dip-rule{width:12mm;height:1mm;margin-top:5mm;background:#f97316;border-radius:999px}.dip-connective,.dip-recognition{margin:0;color:#6b7280;font-size:10pt;line-height:1.6}.dip-program{margin:0;max-width:210mm;font-family:'Space Grotesk',Segoe UI,sans-serif;font-size:17pt;font-weight:700;line-height:1.25;letter-spacing:.03em;text-transform:uppercase}.dip-date{margin:3mm 0 0;font-size:10pt;font-weight:600}.dip-signatures{display:grid;grid-template-columns:1fr 34mm 1fr;align-items:end;width:100%}.dip-sig{display:flex;flex-direction:column;align-items:center}.dip-sig-mark{height:8mm;display:flex;align-items:flex-end;font-family:'Space Grotesk',sans-serif;font-size:15pt;font-style:italic}.dip-sig-mark img{height:11mm;max-width:55mm;object-fit:contain}.dip-sig-rule{width:66mm;height:.3mm;margin-top:2mm;background:#1e3a5f}.dip-sig-title{margin-top:2.4mm;font-size:7.5pt;font-weight:600;letter-spacing:.16em;text-transform:uppercase}.dip-seal{width:30mm;height:30mm}.dip-seal svg{width:100%;height:100%}.dip-record{position:absolute;left:26mm;right:26mm;bottom:18mm;display:flex;align-items:flex-end;gap:12mm;padding-top:3mm;border-top:.3mm solid rgba(255,255,255,.15)}.dip-field-k{margin-bottom:1mm;color:rgba(255,255,255,.55);font-size:6pt;font-weight:600;letter-spacing:.16em;text-transform:uppercase}.dip-field-v{color:#fff;font-size:8.5pt;font-weight:500;white-space:nowrap}.dip-qr{margin-left:auto;width:17mm;height:17mm;border-radius:2mm;background:#fff;padding:1.4mm}@media print{#diploma-certificate{box-shadow:none}}
  </style><div id="diploma-certificate"><div class="dip-art">${diplomaArtworkSvg()}</div>${testMark}<div class="dip-content"><div class="dip-row"><img class="dip-logo" src="assets/logo.png" alt="Mission Next Technical Academy"></div><div class="dip-row"><p class="dip-copy">Upon the recommendation of the faculty and by the authority of the Academy, this diploma is conferred upon</p></div><div class="dip-row"><div class="dip-name">${esc(fullName)}</div><div class="dip-rule"></div></div><div class="dip-row"><p class="dip-connective">who has completed the prescribed programme of study in</p></div><div class="dip-row"><h1 class="dip-program">${esc(diplomaTitle)}</h1></div><div class="dip-row"><p class="dip-recognition">Awarded for completion of the coursework, hands-on laboratory exercises, and capstone assessment of Mission Next Technical Academy.</p><p class="dip-date">${esc(awardedLine)}</p></div><div class="dip-row"></div><div class="dip-row"><div class="dip-signatures"><div class="dip-sig"><div class="dip-sig-mark">Randy Gilbert</div><div class="dip-sig-rule"></div><div class="dip-sig-title">Cofounder &amp; CEO</div></div><div class="dip-seal">${diplomaSealSvg()}</div><div class="dip-sig"><div class="dip-sig-mark">Pablo Perez</div><div class="dip-sig-rule"></div><div class="dip-sig-title">Founder</div></div></div></div></div><div class="dip-record"><div><div class="dip-field-k">Student ID</div><div class="dip-field-v">${esc(studentId)}</div></div><div><div class="dip-field-k">Issued</div><div class="dip-field-v">${esc(new Date().toISOString().slice(0, 10))}</div></div><div><div class="dip-field-k">Verify at</div><div class="dip-field-v">mntacademy.com/verify</div></div></div></div>`;
}

let diplomaLayer = null;

function closeDiplomaCertificate() {
  const existing = document.getElementById('diploma-overlay');
  if (diplomaLayer) { diplomaLayer.close(true); diplomaLayer = null; }
  if (existing) existing.remove();
  document.body.style.overflow = '';
  document.removeEventListener('keydown', diplomaEscHandler);
}

function diplomaEscHandler(e) {
  if (e.key === 'Escape') closeDiplomaCertificate();
}

function openDiplomaCertificate({ fullName, diplomaTitle, studentId, testPreview = false }) {
  closeDiplomaCertificate();
  const awardedLine = diplomaAwardedLine(new Date());
  const overlay = document.createElement('div');
  overlay.id = 'diploma-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', 'Diploma preview');
  overlay.style.cssText = 'position:fixed;inset:0;z-index:60;background:rgba(15,23,42,0.7);display:flex;flex-direction:column;align-items:center;overflow-y:auto;padding:2rem 1rem;';
  overlay.innerHTML = `
    <div class="diploma-no-print w-full max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-3 mb-4">
      <p class="text-white text-xs sm:text-sm">${testPreview ? 'Test account: TEST PREVIEW, not a valid diploma. The watermark prints too.' : 'Preview only — this name is never saved. Use Print to save it as a PDF.'}</p>
      <div class="flex gap-2">
        <button type="button" data-action="diploma-print" class="bg-[var(--mn-mission-blue)] hover:bg-[var(--mn-mission-blue-dark)] text-white font-semibold px-4 py-2 rounded-lg text-sm cursor-pointer">Print / Save as PDF</button>
        <button type="button" data-action="diploma-close" class="bg-white text-gray-700 font-semibold px-4 py-2 rounded-lg text-sm cursor-pointer">Close</button>
      </div>
    </div>
    ${buildDiplomaCertificateHtml({ fullName, diplomaTitle, awardedLine, studentId, testPreview })}
  `;
  document.body.appendChild(overlay);
  const fitName = () => {
    const name = overlay.querySelector('.dip-name');
    if (!name) return;
    name.style.transform = 'scale(1)';
    const available = name.parentElement.clientWidth;
    if (name.scrollWidth > available) name.style.transform = `scale(${(available / name.scrollWidth).toFixed(4)})`;
  };
  requestAnimationFrame(fitName);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitName);
  document.body.style.overflow = 'hidden';
  overlay.querySelector('[data-action="diploma-close"]').addEventListener('click', closeDiplomaCertificate);
  overlay.querySelector('[data-action="diploma-print"]').addEventListener('click', () => window.print());
  overlay.addEventListener('click', (e) => { if (e.target === overlay) closeDiplomaCertificate(); });
  // MntModal: focus in, Tab kept inside, page behind inert, Escape goes to the top layer only,
  // focus back on the Generate Diploma button when it closes.
  if (typeof MntModal !== 'undefined') {
    diplomaLayer = MntModal.open(overlay, {
      onEscape: closeDiplomaCertificate,
      initialFocus: overlay.querySelector('[data-action="diploma-close"]'),
      restoreFocus: document.querySelector('[data-action="admin-generate-diploma-submit"]'),
    });
  } else {
    document.addEventListener('keydown', diplomaEscHandler);
  }
}

async function loadAdminLazyTab(tab, options = {}) {
  if (tab === 'activity') {
    const [activity, completed, logins, sessions] = await withAdminReadTimeout('Student Activity Monitor', Promise.all([
      mntSupabase.from('admin_student_activity').select('student_id, user_id, track_code, program_slug, modules_total, modules_complete, percent_complete, capstone_overall_score, lab_attempts_count, capstone_submissions_count, last_active, modules_in_progress').limit(ADMIN_ACTIVITY_ROW_LIMIT),
      // A browser-supplied "now" can be wrong. Fetch the bounded recent
      // history directly instead of allowing a skewed device clock to hide
      // every valid record behind a client-generated timestamp filter.
      mntSupabase.from('module_progress').select('user_id, module_key, track_code, started_at, completed_at').eq('state', 'complete').order('completed_at', { ascending: false }).limit(ADMIN_ACTIVITY_ROW_LIMIT),
      mntSupabase.from('login_events').select('user_id, student_id, track_code, occurred_at, ip_address, geo_city, geo_region, geo_country').order('occurred_at', { ascending: false }).limit(ADMIN_ACTIVITY_ROW_LIMIT),
      mntSupabase.from('admin_site_sessions').select('id, user_id, student_id, track_code, started_at, ended_at, ended_reason, duration_minutes').order('started_at', { ascending: false }).limit(ADMIN_ACTIVITY_ROW_LIMIT),
    ]));
    const readError = [activity, completed, logins, sessions].find((result) => result.error)?.error;
    if (readError) throw readError;
    return { loginEvents: logins.data || [], siteSessionsByStudentId: groupRowsByKey(sessions.data || [], 'student_id'), activityRows: activity.data || [], completedRows: completed.data || [], activityRowLimit: ADMIN_ACTIVITY_ROW_LIMIT };
  }
  if (tab === 'cohorts') {
    const [cohorts, members] = await Promise.all([
      mntSupabase.from('cohorts').select('id, name, start_date, end_date, created_at, created_by, archived_at').order('start_date', { ascending: false }),
      mntSupabase.from('students').select('cohort_id').not('cohort_id', 'is', null),
    ]);
    if (cohorts.error) console.error('cohorts fetch failed', cohorts.error);
    const counts = new Map();
    (members.data || []).forEach((r) => counts.set(r.cohort_id, (counts.get(r.cohort_id) || 0) + 1));
    return { cohorts: cohorts.data || [], cohortStudentCounts: counts };
  }
  if (tab === 'archived') {
    const result = await mntSupabase.from('admin_archived_students').select('id, user_id, student_id, cohort_id, cohort_name, cohort_start_date, cohort_end_date, track_code, program_slug, modules_total, modules_complete, percent_complete, capstone_overall_score, enrollment_date, withdrawal_date, status_at_archive, archived_at, archive_reason').order('archived_at', { ascending: false });
    if (result.error) console.error('admin_archived_students fetch failed', result.error);
    return { archivedStudents: result.data || [] };
  }
  return {};
}

function groupRowsByKey(rows, key) {
  const grouped = new Map();
  rows.forEach((row) => {
    const list = grouped.get(row[key]) || [];
    list.push(row);
    grouped.set(row[key], list);
  });
  return grouped;
}

function applyAdminLazyData(extra) {
  const activity = adminLazyTabData.activity;
  const cohorts = adminLazyTabData.cohorts;
  const archived = adminLazyTabData.archived;
  if (activity) Object.assign(extra, activity);
  if (cohorts) Object.assign(extra, cohorts);
  if (archived) Object.assign(extra, archived);
  return extra;
}

async function ensureAdminLazyTab(tab, options = {}) {
  if (adminLazyTabData[tab] && !(tab === 'activity' && adminLazyTabData[tab].activityLoadError)) return adminLazyTabData[tab];
  try {
    const loaded = await loadAdminLazyTab(tab, options);
    adminLazyTabData[tab] = loaded;
  } catch (err) {
    adminLazyTabData[tab] = tab === 'activity'
      ? { loginEvents: [], siteSessionsByStudentId: new Map(), activityRows: [], completedRows: [], activityRowLimit: ADMIN_ACTIVITY_ROW_LIMIT, activityLoadError: err && err.message ? err.message : 'This tab could not be loaded.' }
      : { error: err && err.message ? err.message : 'This tab could not be loaded.' };
  }
  return adminLazyTabData[tab];
}

function wireAdmin(dashboardRows, activeStudents, cheatingFlagsByUserId, gradingQueueRows, facultyMessageRows) {
  dashboardRows = dashboardRows || [];
  activeStudents = activeStudents || [];
  cheatingFlagsByUserId = cheatingFlagsByUserId || new Map();
  gradingQueueRows = gradingQueueRows || [];
  facultyMessageRows = facultyMessageRows || [];

  wireAdminRosterCohortFilter();

  const tabButtons = document.querySelectorAll('[data-admin-tab]');
  const tabPanels = {
    progress: document.getElementById('admin-tab-panel-progress'),
    activity: document.getElementById('admin-tab-panel-activity'),
    cohorts: document.getElementById('admin-tab-panel-cohorts'),
    archived: document.getElementById('admin-tab-panel-archived'),
    grading: document.getElementById('admin-tab-panel-grading'),
    graded: document.getElementById('admin-tab-panel-graded'),
    messages: document.getElementById('admin-tab-panel-messages'),
    guide: document.getElementById('admin-tab-panel-guide'),
  };
  const mountInstructorGuide = () => { if (tabPanels.guide && !tabPanels.guide.hidden && typeof SocInstructorGuide !== 'undefined') SocInstructorGuide.mount(); };
  mountInstructorGuide();
  tabButtons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const target = btn.dataset.adminTab;
      adminActiveTab = target; // persists the selection across a future full render() (see its declaration)
      tabButtons.forEach((b) => {
        const active = b.dataset.adminTab === target;
        b.setAttribute('aria-selected', active ? 'true' : 'false');
        b.classList.toggle('border-[var(--mn-mission-blue-dark)]', active);
        b.classList.toggle('text-[var(--mn-mission-blue-dark)]', active);
        b.classList.toggle('border-transparent', !active);
        b.classList.toggle('text-gray-600', !active);
      });
      Object.entries(tabPanels).forEach(([key, panel]) => { if (panel) panel.hidden = key !== target; });
      if (target === 'guide') { mountInstructorGuide(); return; }
      if (!['progress', 'grading', 'graded', 'messages'].includes(target) && (!adminLazyTabData[target] || (target === 'activity' && adminLazyTabData.activity.activityLoadError))) {
        await ensureAdminLazyTab(target);
        await render({ reuseAdminRoster: true });
      }
    });
  });

  document.querySelectorAll('[data-faculty-message-reply]').forEach((form) => {
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const submit = form.querySelector('button[type="submit"]');
      const statusEl = form.querySelector('[data-faculty-message-status]');
      const body = form.elements.body.value.trim();
      if (!body) return;
      submit.disabled = true;
      setFormMessage(form.querySelector('[data-faculty-message-error]'), '');
      setFormMessage(statusEl, 'Sending…');
      try {
        const sender = await currentUser();
        const { error: replyError } = await mntSupabase.from('student_messages').insert({
          thread_id: form.dataset.threadId,
          student_id: form.dataset.studentUserId,
          track_code: form.dataset.trackCode,
          subject: form.dataset.subject,
          body,
          sender_role: 'faculty',
          sender_identity: sender?.isAdmin ? 'global_admin' : 'course_instructor',
        });
        if (replyError) throw replyError;
        const unreadStudentIds = facultyMessageRows
          .filter((message) => message.thread_id === form.dataset.threadId && message.sender_role === 'student' && !message.read_at)
          .map((message) => message.id);
        if (unreadStudentIds.length) {
          const { error: readError } = await mntSupabase.from('student_messages').update({ read_at: new Date().toISOString() }).in('id', unreadStudentIds);
          if (readError) throw readError;
        }
        setFormMessage(statusEl, 'Reply sent. Refreshing…');
        await render({ reuseAdminRoster: true });
      } catch (err) {
        submit.disabled = false;
        setFormMessage(statusEl, '');
        setFormMessage(form.querySelector('[data-faculty-message-error]'), `Could not send: ${err && err.message ? err.message : String(err)}`);
      }
    });
  });


  /* Sprint 4 (COHORT_USER_LIFECYCLE_SPRINT_PLAN.md): "Generate New User" /
   * "Generate New Cohort" / "Generate Diploma" / "Preview & Generate Report"
   * panel toggles. These share one toolbar, so only one panel may be
   * open at a time (opening one slides the others shut) — otherwise the
   * admin ends up with several stacked panels open at once. Each panel is
   * an .acc-body (index.html) driven by an `is-open` class rather than the
   * adjacent-sibling `[aria-expanded="true"] + .acc-body` rule the module
   * accordions use, since these triggers live in a shared button row, not
   * immediately before their panel. */
  const adminAccordionEntries = [
    ['admin-toggle-generate-user', 'admin-generate-user-panel'],
    ['admin-toggle-generate-cohort', 'admin-generate-cohort-panel'],
    ['admin-toggle-enrollment-planning', 'admin-enrollment-planning-panel'],
    ['admin-toggle-generate-diploma', 'admin-generate-diploma-panel'],
    ['admin-generate-report', 'admin-report-preview'],
  ]
    .map(([action, panelId]) => ({
      btn: document.querySelector(`[data-action="${action}"]`),
      panel: document.getElementById(panelId),
    }))
    .filter((entry) => entry.btn && entry.panel);

  function closeOtherAdminPanels(exceptPanel) {
    adminAccordionEntries.forEach(({ btn, panel }) => {
      if (panel === exceptPanel) return;
      panel.classList.remove('is-open');
      btn.setAttribute('aria-expanded', 'false');
      if (panel.id === 'admin-report-preview') {
        const inner = document.getElementById('admin-report-preview-inner');
        if (inner) inner.innerHTML = '';
      }
    });
  }

  const toggleGenerateUserBtn = document.querySelector('[data-action="admin-toggle-generate-user"]');
  const generateUserPanel = document.getElementById('admin-generate-user-panel');
  if (toggleGenerateUserBtn && generateUserPanel) {
    toggleGenerateUserBtn.addEventListener('click', () => {
      const willOpen = !generateUserPanel.classList.contains('is-open');
      closeOtherAdminPanels(generateUserPanel);
      generateUserPanel.classList.toggle('is-open', willOpen);
      toggleGenerateUserBtn.setAttribute('aria-expanded', String(willOpen));
    });
  }
  const toggleGenerateCohortBtn = document.querySelector('[data-action="admin-toggle-generate-cohort"]');
  const generateCohortPanel = document.getElementById('admin-generate-cohort-panel');
  if (toggleGenerateCohortBtn && generateCohortPanel) {
    toggleGenerateCohortBtn.addEventListener('click', () => {
      const willOpen = !generateCohortPanel.classList.contains('is-open');
      closeOtherAdminPanels(generateCohortPanel);
      generateCohortPanel.classList.toggle('is-open', willOpen);
      toggleGenerateCohortBtn.setAttribute('aria-expanded', String(willOpen));
    });
  }
  const toggleGenerateDiplomaBtn = document.querySelector('[data-action="admin-toggle-generate-diploma"]');
  const generateDiplomaPanel = document.getElementById('admin-generate-diploma-panel');
  if (toggleGenerateDiplomaBtn && generateDiplomaPanel) {
    toggleGenerateDiplomaBtn.addEventListener('click', () => {
      const willOpen = !generateDiplomaPanel.classList.contains('is-open');
      closeOtherAdminPanels(generateDiplomaPanel);
      generateDiplomaPanel.classList.toggle('is-open', willOpen);
      toggleGenerateDiplomaBtn.setAttribute('aria-expanded', String(willOpen));
    });
  }
  const toggleEnrollmentPlanningBtn = document.querySelector('[data-action="admin-toggle-enrollment-planning"]');
  const enrollmentPlanningPanel = document.getElementById('admin-enrollment-planning-panel');
  if (toggleEnrollmentPlanningBtn && enrollmentPlanningPanel) {
    toggleEnrollmentPlanningBtn.addEventListener('click', () => {
      const willOpen = !enrollmentPlanningPanel.classList.contains('is-open');
      closeOtherAdminPanels(enrollmentPlanningPanel);
      enrollmentPlanningPanel.classList.toggle('is-open', willOpen);
      toggleEnrollmentPlanningBtn.setAttribute('aria-expanded', String(willOpen));
    });
  }
  const toggleReportBtn = document.querySelector('[data-action="admin-generate-report"]');
  const reportPanel = document.getElementById('admin-report-preview');
  if (toggleReportBtn && reportPanel) {
    toggleReportBtn.addEventListener('click', () => {
      const willOpen = !reportPanel.classList.contains('is-open');
      closeOtherAdminPanels(reportPanel);
      reportPanel.classList.toggle('is-open', willOpen);
      toggleReportBtn.setAttribute('aria-expanded', String(willOpen));
    });
  }

  /* "Generate Diploma": looks up the selected student's track_code (already
   * in dashboardRows — no extra fetch) to pick the matching diploma title,
   * then hands the student's stored first/last name (account display names)
   * to openDiplomaCertificate(). Nothing here is written to Supabase or
   * browser storage. */
  const generateDiplomaSubmitBtn = document.querySelector('[data-action="admin-generate-diploma-submit"]');
  if (generateDiplomaSubmitBtn) {
    generateDiplomaSubmitBtn.addEventListener('click', async () => {
      const studentSelect = document.getElementById('diploma-student-select');
      const statusEl = document.getElementById('admin-generate-diploma-status');
      if (!studentSelect) return;

      const studentId = studentSelect.value;
      if (!studentId) { if (statusEl) statusEl.textContent = 'Select a student first.'; return; }

      const row = dashboardRows.find((r) => r.student_id === studentId);
      const rosterTestFlag = row && row.is_test_account;
      // An admin-flagged test account always gets a watermarked TEST PREVIEW,
      // complete or not, so staff can check the layout without a finished
      // student. It is never a valid diploma: the watermark prints too. The
      // flag is read fresh; while it is unknown, nothing is generated.
      generateDiplomaSubmitBtn.disabled = true;
      if (statusEl) statusEl.textContent = 'Checking the account…';
      const freshTestFlag = await readTestAccountFlag(studentId);
      // The admin view may have been replaced while the lookup was pending.
      if (!generateDiplomaSubmitBtn.isConnected) return;
      generateDiplomaSubmitBtn.disabled = false;
      if (statusEl) statusEl.textContent = '';
      if (studentSelect.value !== studentId || (row && row.is_test_account !== rosterTestFlag)) {
        if (statusEl) statusEl.textContent = 'The selection or account status changed while checking. Try again.';
        return;
      }
      if (freshTestFlag === null) {
        if (statusEl) statusEl.textContent = 'Could not confirm whether this is a test account, so no diploma was generated. Try again.';
        return;
      }
      const testPreview = freshTestFlag;
      // Re-check eligibility against the live dashboard rows, not just the
      // <select>'s already-filtered options — a stale/tampered DOM should
      // never be able to generate a diploma for an incomplete student.
      // program_requirements_complete comes straight from the
      // admin_student_program_progress view: technical modules AND (on
      // M360-required tracks) M360 course completion. percent_complete is
      // technical-only and must never gate diploma eligibility by itself.
      if (!testPreview && row && row.provisionalCompletion) {
        if (statusEl) statusEl.textContent = 'This student is at Provisional Completion. Record the capstone review first; the diploma is available after that.';
        return;
      }
      if (!testPreview && (!row || row.enrolled === false || !row.program_requirements_complete)) {
        if (statusEl) statusEl.textContent = 'This student has not completed every technical module and M360 requirement yet — diploma not available.';
        return;
      }
      const diplomaTitle = (row && DIPLOMA_TITLES_BY_TRACK[row.track_code]) || 'Diploma of Completion';
      const fullName = accountNameText(studentId) || (testPreview ? DIPLOMA_TEST_PREVIEW_NAME : '');
      if (!fullName) {
        if (statusEl) statusEl.textContent = ACCOUNT_NAMES.available === false
          ? 'Student names are not available yet (the account-name database update has not been applied), so a diploma cannot be generated.'
          : `${studentId} has no stored first and last name. Open the student's detail panel and use Edit name, then generate the diploma.`;
        return;
      }

      openDiplomaCertificate({ fullName, diplomaTitle, studentId, testPreview });
      if (statusEl) statusEl.textContent = '';
    });
  }

  /* "Generate New User": one account, via admin-provision's create_user
   * action. The password is shown exactly once, in this response — never
   * stored client-side beyond this render, never logged. */
  const generateUserSubmitBtn = document.querySelector('[data-action="admin-generate-user-submit"]');
  if (generateUserSubmitBtn) {
    const accountRoleSelect = document.getElementById('gen-user-role');
    const accountTrackSelect = document.getElementById('gen-user-track');
    const accountCohortSelect = document.getElementById('gen-user-cohort');
    const syncAccountTypeControls = () => {
      if (!accountRoleSelect || !accountTrackSelect) return;
      const instructor = accountRoleSelect.value === 'instructor';
      // Current course-instructor dashboards exist only for SOC Analyst and
      // IT Help Desk. The API receives the distinct credential suffix, while
      // the UI keeps the familiar learner-facing course labels.
      Array.from(accountTrackSelect.options).forEach((option) => {
        option.disabled = instructor && !['SOCAN', 'HDESK'].includes(option.value);
      });
      if (instructor && !['SOCAN', 'HDESK'].includes(accountTrackSelect.value)) accountTrackSelect.value = 'SOCAN';
      if (accountCohortSelect) {
        accountCohortSelect.disabled = instructor;
        if (instructor) accountCohortSelect.value = '';
      }
    };
    if (accountRoleSelect) accountRoleSelect.addEventListener('change', syncAccountTypeControls);
    syncAccountTypeControls();
    generateUserSubmitBtn.addEventListener('click', async () => {
      const trackSelect = document.getElementById('gen-user-track');
      const cohortSelect = document.getElementById('gen-user-cohort');
      const resultEl = document.getElementById('admin-generate-user-result');
      const statusEl = document.getElementById('admin-generate-user-status');
      const firstNameInput = document.getElementById('gen-user-first-name');
      const lastNameInput = document.getElementById('gen-user-last-name');
      if (!trackSelect || !resultEl) return;
      const firstName = firstNameInput ? firstNameInput.value.trim() : '';
      const lastName = lastNameInput ? lastNameInput.value.trim() : '';
      if (!firstName || !lastName) {
        if (statusEl) statusEl.textContent = 'First name and last name are required.';
        (firstName ? lastNameInput : firstNameInput)?.focus();
        return;
      }
      generateUserSubmitBtn.disabled = true;
      if (statusEl) statusEl.textContent = 'Creating account…';
      resultEl.innerHTML = '';
      try {
        const instructor = accountRoleSelect && accountRoleSelect.value === 'instructor';
        const account = instructor
          ? await callAdminProvision('create_instructor', {
            instructor_track_code: trackSelect.value === 'SOCAN' ? 'SOCANINST' : 'HDINST',
          })
          : await callAdminProvision('create_user', {
            track_code: trackSelect.value,
            cohort_id: cohortSelect && cohortSelect.value ? cohortSelect.value : null,
          });
        // admin-provision does not return the new user's uuid (and is not
        // redeployed by this feature), so resolve it from the students row.
        // Any failure here is a non-blocking warning: the account exists.
        let nameWarning = '';
        let savedName = '';
        try {
          const { data: created, error: lookupError } = await mntSupabase
            .from('students').select('user_id').eq('student_id', account.student_id).single();
          if (lookupError || !created) throw lookupError || new Error('lookup failed');
          const nameResult = await setAccountName(created.user_id, firstName, lastName);
          if (nameResult.ok) savedName = `${firstName} ${lastName}`;
          else if (nameResult.unavailable) nameWarning = 'The name could not be saved: account names are not available on this database yet. Set it later with Edit name once the update is applied.';
          else nameWarning = `The account was created but the name could not be saved (${nameResult.error && nameResult.error.message ? nameResult.error.message : 'unknown error'}). Use Edit name on the student detail panel.`;
        } catch (nameErr) {
          nameWarning = 'The account was created but the name could not be saved. Use Edit name on the student detail panel.';
        }
        if (statusEl) statusEl.textContent = '';
        resultEl.innerHTML = `
          <div class="bg-green-50 border border-green-200 rounded-lg p-4">
            <p class="text-xs font-semibold text-green-800 mb-2">${instructor ? 'Instructor account created — it opens only its assigned course dashboard.' : 'Account created'} Copy this now; it is not shown again.</p>
            <pre data-select-all tabindex="0" class="bg-white border border-green-200 rounded-lg p-3 text-sm font-mono text-gray-900 cursor-text overflow-x-auto" title="Click to select all">Student ID: ${esc(account.student_id)}${savedName ? `\nName:       ${esc(savedName)}` : ''}
Password:   ${esc(account.password)}
Track:      ${esc(account.track_code)}${instructor ? `\nDashboard:  ${esc(trackSelect.options[trackSelect.selectedIndex].text)}` : ''}</pre>
            ${nameWarning ? `<p class="mt-2 text-xs font-semibold text-amber-700" role="status">${esc(nameWarning)}</p>` : ''}
          </div>`;
        wireSelectAllBlocks(resultEl);
        if (firstNameInput) firstNameInput.value = '';
        if (lastNameInput) lastNameInput.value = '';
      } catch (err) {
        if (statusEl) statusEl.textContent = '';
        resultEl.innerHTML = `<div class="bg-red-50 border border-red-200 rounded-lg p-4 text-sm text-red-700">${esc(err && err.message ? err.message : String(err))}</div>`;
      } finally {
        generateUserSubmitBtn.disabled = false;
      }
    });
  }

  /* "Generate New Cohort": names a cohort and batch-generates the chosen
   * per-track counts into it in one admin-provision create_cohort call. */
  const generateCohortSubmitBtn = document.querySelector('[data-action="admin-generate-cohort-submit"]');
  if (generateCohortSubmitBtn) {
    generateCohortSubmitBtn.addEventListener('click', async () => {
      const nameInput = document.getElementById('gen-cohort-name');
      const startInput = document.getElementById('gen-cohort-start');
      const resultEl = document.getElementById('admin-generate-cohort-result');
      const statusEl = document.getElementById('admin-generate-cohort-status');
      if (!nameInput || !resultEl) return;

      const counts = {};
      ['SOCAN', 'HDESK', 'AIENG', 'ELECT'].forEach((track) => {
        const input = document.getElementById(`gen-cohort-count-${track}`);
        counts[track] = input ? Math.max(0, Math.floor(Number(input.value) || 0)) : 0;
      });

      if (!nameInput.value.trim() || !startInput.value) {
        if (statusEl) statusEl.textContent = 'Name and start date are both required.';
        return;
      }
      if (Object.values(counts).every((n) => n === 0)) {
        if (statusEl) statusEl.textContent = 'Enter at least one positive per-track count.';
        return;
      }

      generateCohortSubmitBtn.disabled = true;
      if (statusEl) statusEl.textContent = 'Creating cohort and generating accounts…';
      resultEl.innerHTML = '';
      try {
        const result = await callAdminProvision('create_cohort', {
          name: nameInput.value.trim(),
          start_date: startInput.value,
          counts,
        });
        if (statusEl) {
          statusEl.textContent = `Cohort created with ${result.roster.length} account(s)${result.failures.length ? `, ${result.failures.length} failure(s)` : ''}.`;
        }
        resultEl.innerHTML = `
          <div class="bg-green-50 border border-green-200 rounded-lg p-4 mb-3">
            <p class="text-sm font-semibold text-green-800">Cohort "${esc(result.cohort_name)}" created.</p>
            <p class="text-xs text-amber-700 mt-1 font-semibold">This roster contains plaintext passwords. Copy them now and move them to your password vault — they will not be shown again.</p>
          </div>
          ${result.failures.length ? `
            <div class="bg-amber-50 border border-amber-200 rounded-lg p-3 mb-3 text-xs text-amber-700">
              <p class="font-semibold mb-1">${result.failures.length} account(s) failed to create:</p>
              <ul class="list-disc pl-4 space-y-0.5">${result.failures.map((f) => `<li>${esc(f.track_code)}: ${esc(f.error)}</li>`).join('')}</ul>
            </div>` : ''}
          <div class="overflow-x-auto">
            <table data-select-all tabindex="0" title="Click to select the whole roster table" class="w-full border-collapse text-sm">
              <thead>
                <tr class="border-b border-gray-200 bg-gray-50">
                  <th class="text-left px-3 py-2 font-semibold text-[var(--mn-mission-blue-dark)]">Student ID</th>
                  <th class="text-left px-3 py-2 font-semibold text-[var(--mn-mission-blue-dark)]">Password</th>
                  <th class="text-left px-3 py-2 font-semibold text-[var(--mn-mission-blue-dark)]">Track</th>
                </tr>
              </thead>
              <tbody>
                ${result.roster.map((a) => `<tr class="border-b border-gray-100"><td class="px-3 py-2 font-mono">${esc(a.student_id)}</td><td class="px-3 py-2 font-mono">${esc(a.password)}</td><td class="px-3 py-2">${esc(a.track_code)}</td></tr>`).join('')}
              </tbody>
            </table>
          </div>`;
        wireSelectAllBlocks(resultEl);
      } catch (err) {
        if (statusEl) statusEl.textContent = '';
        resultEl.innerHTML = `<div class="bg-red-50 border border-red-200 rounded-lg p-4 text-sm text-red-700">${esc(err && err.message ? err.message : String(err))}</div>`;
      } finally {
        generateCohortSubmitBtn.disabled = false;
      }
    });
  }

  /* Cohorts tab: "Run archive sweep now" — admin-callable RPC wrapper around
   * archive_expired_cohorts() for on-demand testing, per the sprint plan (the
   * daily pg_cron schedule is the production path; this is so an admin
   * doesn't have to wait for it). A full render() afterward is the simplest
   * correct way to refresh the cohorts list/counts and the now-possibly-
   * changed Student Progress/Archived Students data; adminActiveTab (see its
   * declaration) keeps the admin looking at the Cohorts tab through that
   * rebuild instead of bouncing back to Student Progress. */
  const archiveSweepBtn = document.querySelector('[data-action="admin-run-archive-sweep"]');
  if (archiveSweepBtn) {
    archiveSweepBtn.addEventListener('click', async () => {
      const sweepStatus = document.getElementById('admin-archive-sweep-status');
      archiveSweepBtn.disabled = true;
      if (sweepStatus) sweepStatus.textContent = 'Running archive sweep…';
      try {
        const { error: sweepError } = await mntSupabase.rpc('archive_expired_cohorts');
        if (sweepError) throw sweepError;
        if (sweepStatus) sweepStatus.textContent = 'Archive sweep completed. Refreshing…';
        await render();
        return; // render() rebuilt the DOM and re-wired everything; this node set is stale now.
      } catch (err) {
        archiveSweepBtn.disabled = false;
        if (sweepStatus) sweepStatus.textContent = `Archive sweep failed: ${err && err.message ? err.message : String(err)}`;
      }
    });
  }

  /* Grading tab: per-attempt "+ Add another item" (client-side only, adds a
   * blank label/comment pair), "Approve" (mark reviewed, no redo — score is
   * already passing), and "Send back for redo" (writes every non-blank
   * feedback item to lab_attempt_feedback, then marks the attempt reviewed
   * with redo_requested = true, requesting a full resubmission of the lab
   * attempt — never a per-field patch, per the owner's framing). Both
   * actions need the admin's own auth uid for reviewed_by/created_by, same
   * session-access idiom callAdminProvision() already uses above. */
  document.querySelectorAll('[data-action="admin-grading-add-item"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const container = btn.closest('article').querySelector('[data-feedback-items]');
      const item = document.createElement('div');
      item.className = 'feedback-item grid sm:grid-cols-2 gap-2';
      item.innerHTML = `<input type="text" data-feedback-label aria-label="What was wrong (instructor's own words)" placeholder="What was wrong (instructor's own words)" class="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#123754]/20" />
        <textarea data-feedback-comment rows="2" aria-label="Why it was wrong and what to do to make it better" placeholder="Why it was wrong, and what to do to make it better" class="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#123754]/20"></textarea>`;
      container.appendChild(item);
    });
  });

  // Post-render text analyzers on Submission Sheet narrative fields (S6
  // spelling registers one). No-op until an analyzer is registered.
  if (typeof AdminSubmissionSheet !== 'undefined') AdminSubmissionSheet.runTextAnalyzers(document);

  async function submitGradingDecision(attemptIdList, article, { redo }) {
    const attemptIds = String(attemptIdList).split(',').filter(Boolean);
    const statusEl = article.querySelector('[data-grading-status]');
    const buttons = article.querySelectorAll('button[data-action^="admin-grading-"]');
    if (adminPrefillUnconfirmed(article)) {
      if (statusEl) statusEl.textContent = 'Tick to send the suggested text, or rewrite it.';
      return;
    }
    buttons.forEach((b) => { b.disabled = true; });
    if (statusEl) statusEl.textContent = redo ? 'Sending back…' : 'Approving…';
    try {
      const { data: { session } } = await mntSupabase.auth.getSession();
      const adminUserId = session && session.user && session.user.id;
      if (!adminUserId) throw new Error('No active admin session. Sign in again and retry.');

      // Legacy cards keep their items in [data-feedback-items]; Submission
      // Sheets put one beside each section plus the overall note.
      const feedbackItems = Array.from(article.querySelectorAll('.feedback-item'))
        .map((row) => {
          const label = row.querySelector('[data-feedback-label]');
          return {
            item_label: label.value.trim(),
            comment: row.querySelector('[data-feedback-comment]').value.trim(),
            // Section and overall notes carry their label in a hidden input,
            // so an empty box beside a passing section is not a note.
            labelTyped: label.type !== 'hidden',
          };
        })
        .filter((item) => item.comment || (item.labelTyped && item.item_label))
        .map(({ item_label, comment }) => ({ item_label, comment }));

      if (redo && feedbackItems.length === 0) {
        throw new Error('Write at least one teacher note before sending back — the student needs to know what to redo and why.');
      }

      if (feedbackItems.length > 0) {
        const { error: feedbackError } = await mntSupabase.from('lab_attempt_feedback').insert(
          attemptIds.flatMap((attemptId) => feedbackItems.map((item) => ({
            lab_attempt_id: attemptId,
            item_label: item.item_label || '(untitled item)',
            comment: item.comment,
            created_by: adminUserId,
          })))
        );
        if (feedbackError) throw feedbackError;
      }

      const { data: reviewed, error: reviewError } = await mntSupabase
        .from('lab_attempts')
        .update({ reviewed_at: new Date().toISOString(), reviewed_by: adminUserId, redo_requested: !!redo })
        .in('id', attemptIds)
        .select('id');
      if (reviewError) throw reviewError;
      // RLS filters unauthorised rows out silently; a short result means the
      // attempt is still in the queue, so say so rather than "Approved".
      if (!reviewed || reviewed.length < attemptIds.length) throw new Error('The review was not saved for every attempt (no permission or already changed). Reload and retry.');

      if (statusEl) statusEl.textContent = redo ? 'Sent back. Refreshing…' : 'Approved. Refreshing…';
      // The refresh re-opens the same attempt (adminOpenAttemptPanel), now
      // showing its recorded outcome instead of the review card.
      // Approve / send-back can change module completion, so re-read the roster.
      await render({ reuseAdminRoster: false });
      return; // render() rebuilt the DOM and re-wired everything; this node set is stale now.
    } catch (err) {
      buttons.forEach((b) => { b.disabled = false; });
      if (statusEl) statusEl.textContent = `Failed: ${err && err.message ? err.message : String(err)}`;
    }
  }

  if (typeof itsProveWireGrading === 'function') itsProveWireGrading(() => render({ reuseAdminRoster: true }));
  // SOC Prove It sheets: fill each "Server recommendation" box (staff only).
  if (typeof socProveWireRecommendations === 'function') socProveWireRecommendations();

  // "See all labs": the student's View details record in Student Progress,
  // which isn't limited to the newest graded attempts.
  document.querySelectorAll('[data-see-all-labs]').forEach((button) => {
    button.addEventListener('click', () => {
      const details = document.querySelector(`[data-admin-progress-detail="${CSS.escape(button.dataset.seeAllLabs)}"]`);
      const tab = document.querySelector('[data-admin-tab="progress"]');
      if (!details || !tab) {
        button.parentElement.querySelector('[data-see-all-labs-status]').textContent = 'This student isn’t listed in Student Progress.';
        return;
      }
      tab.click();
      const cohort = document.querySelector('[data-admin-roster-cohort-filter]');
      if (details.closest('[data-roster-cohort]')?.hidden && cohort) {
        cohort.value = 'all';
        cohort.dispatchEvent(new Event('change'));
      }
      if (details.getAttribute('aria-expanded') !== 'true') details.click();
      details.focus();
      // Centered, so the sticky header doesn't cover it.
      details.scrollIntoView({ block: 'center' });
    });
  });

  document.querySelectorAll('[data-grading-filter]').forEach((input) => {
    const panel = input.closest('[id^="admin-tab-panel-"]') || document;
    input.addEventListener('input', () => {
      const query = input.value.trim().toLocaleLowerCase();
      panel.querySelectorAll('[data-grading-student]').forEach((group) => {
        group.hidden = !!query && !group.dataset.gradingStudent.toLocaleLowerCase().includes(query);
      });
    });
  });

  // Lab Attempts pills: one open attempt per learner card; clicking the open
  // pill (or Close) folds it away again.
  const setAttemptPanel = (card, key) => {
    card.querySelectorAll('[data-attempt-panel]').forEach((panel) => { panel.hidden = panel.dataset.attemptPanel !== key; });
    card.querySelectorAll('[data-attempt-chip]').forEach((chip) => {
      const open = chip.dataset.attemptChip === key;
      chip.setAttribute('aria-expanded', open ? 'true' : 'false');
      chip.classList.toggle('ring-2', open);
      chip.classList.toggle('ring-[#123754]/40', open);
    });
    adminOpenAttemptPanel = key;
  };
  document.querySelectorAll('[data-attempt-chip]').forEach((chip) => {
    chip.addEventListener('click', () => {
      const card = chip.closest('[data-grading-student]');
      const key = chip.dataset.attemptChip;
      setAttemptPanel(card, chip.getAttribute('aria-expanded') === 'true' ? null : key);
      const panel = key && Array.from(card.querySelectorAll('[data-attempt-panel]')).find((el) => el.dataset.attemptPanel === key);
      if (panel && !panel.hidden) panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  });
  document.querySelectorAll('[data-attempt-close]').forEach((btn) => {
    btn.addEventListener('click', () => setAttemptPanel(btn.closest('[data-grading-student]'), null));
  });
  if (adminOpenAttemptPanel) {
    const chip = Array.from(document.querySelectorAll('[data-attempt-chip]')).find((el) => el.dataset.attemptChip === adminOpenAttemptPanel);
    if (chip) setAttemptPanel(chip.closest('[data-grading-student]'), adminOpenAttemptPanel);
    // Once, after "Open attempt" switched program: bring the pill into view.
    if (chip && adminFocusOpenAttempt) {
      chip.focus();
      adminFocusOpenAttempt = false;
    }
  }

  document.querySelectorAll('[data-prefill-confirm-row]').forEach((row) => {
    const article = row.closest('article');
    article.addEventListener('input', () => adminPrefillUnconfirmed(article));
    adminPrefillUnconfirmed(article);
  });
  document.querySelectorAll('[data-action="admin-grading-approve"]').forEach((btn) => {
    btn.addEventListener('click', () => submitGradingDecision(btn.dataset.attemptId, btn.closest('article'), { redo: false }));
  });
  document.querySelectorAll('[data-action="admin-grading-send-back"]').forEach((btn) => {
    btn.addEventListener('click', () => submitGradingDecision(btn.dataset.attemptId, btn.closest('article'), { redo: true }));
  });

  /* Activity Monitor tab: per-row "Sign out" button, calling
   * admin_force_sign_out() (20260901122000_activity_monitor_sessions.sql) via
   * RPC. A real, immediate action against a real student's session, so this
   * always confirms first and gives disabled/status feedback either way —
   * never a silent one-click. */
  const activityStatus = document.getElementById('admin-activity-status');
  const activitySearch = document.getElementById('admin-activity-search');
  const activityPageSizeSelect = document.getElementById('admin-activity-page-size');
  const activityRows = Array.from(document.querySelectorAll('.admin-activity-row'));
  const activityResultCount = document.getElementById('admin-activity-result-count');
  const activityPageInfo = document.getElementById('admin-activity-page-info');
  const activityPrevBtn = document.getElementById('admin-activity-prev');
  const activityNextBtn = document.getElementById('admin-activity-next');
  if (activityRows.length) {
    let activityPage = 1;

    const activityPageSize = () => {
      if (!activityPageSizeSelect || activityPageSizeSelect.value === 'all') return Infinity;
      return Number(activityPageSizeSelect.value) || 30;
    };

    const renderActivityPage = () => {
      const query = activitySearch ? activitySearch.value.trim().toLocaleLowerCase() : '';
      const matched = activityRows.filter((row) => !query || row.textContent.toLocaleLowerCase().includes(query));
      const pageSize = activityPageSize();
      const totalPages = Math.max(1, Math.ceil(matched.length / pageSize));
      activityPage = Math.min(Math.max(1, activityPage), totalPages);
      const start = (activityPage - 1) * pageSize;
      const end = start + pageSize;
      const pageRows = new Set(matched.slice(start, end));

      activityRows.forEach((row) => { row.hidden = !pageRows.has(row); });

      if (activityResultCount) {
        activityResultCount.textContent = query
          ? `${matched.length} ${matched.length === 1 ? 'matching sign-in' : 'matching sign-ins'}`
          : `${matched.length} ${matched.length === 1 ? 'sign-in' : 'sign-ins'} total`;
      }
      if (activityPageInfo) {
        activityPageInfo.textContent = matched.length === 0 ? 'No results' : `Page ${activityPage} of ${totalPages}`;
      }
      if (activityPrevBtn) activityPrevBtn.disabled = activityPage <= 1;
      if (activityNextBtn) activityNextBtn.disabled = activityPage >= totalPages;
    };

    if (activitySearch) {
      activitySearch.addEventListener('input', () => { activityPage = 1; renderActivityPage(); });
    }
    if (activityPageSizeSelect) {
      activityPageSizeSelect.addEventListener('change', () => { activityPage = 1; renderActivityPage(); });
    }
    if (activityPrevBtn) {
      activityPrevBtn.addEventListener('click', () => { activityPage -= 1; renderActivityPage(); });
    }
    if (activityNextBtn) {
      activityNextBtn.addEventListener('click', () => { activityPage += 1; renderActivityPage(); });
    }

    renderActivityPage();
  }
  document.querySelectorAll('[data-force-signout]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const targetUserId = btn.getAttribute('data-force-signout');
      const label = btn.getAttribute('data-force-signout-student') || 'this student';
      if (!confirm(`Force sign out ${label}? They will be blocked from staying signed in past their next token refresh or page reload.`)) return;
      btn.disabled = true;
      const originalLabel = btn.textContent;
      btn.textContent = 'Signing out…';
      if (activityStatus) activityStatus.textContent = `Signing out ${label}…`;
      try {
        const { error: signOutError } = await mntSupabase.rpc('admin_force_sign_out', { target_user_id: targetUserId });
        if (signOutError) throw signOutError;
        btn.textContent = 'Signed out';
        if (activityStatus) activityStatus.textContent = `${label} was signed out.`;
      } catch (err) {
        btn.disabled = false;
        btn.textContent = originalLabel;
        if (activityStatus) activityStatus.textContent = `Could not sign out ${label}: ${err && err.message ? err.message : String(err)}`;
      }
    });
  });

  const trackFilter = document.getElementById('track-filter');
  const hideNotStarted = document.getElementById('hide-not-started');
  const reportingPeriodStart = document.getElementById('reporting-period-start');
  const reportingPeriodEnd = document.getElementById('reporting-period-end');
  const planningStudent = document.getElementById('admin-planning-student');
  const planningStart = document.getElementById('admin-planning-start');
  const planningCompletion = document.getElementById('admin-planning-completion');
  const planningGeography = document.getElementById('admin-planning-geography');
  const savePlanningButton = document.querySelector('[data-action="admin-save-enrollment-plan"]');
  const tableRows = document.querySelectorAll('.admin-table-row');
  const status = document.getElementById('admin-report-status');

  // Sortable column headers. rowPairs zips each rendered <tr> with the
  // dashboardRows entry it was built from (same order — viewAdmin rendered
  // them from this exact array) so sorting never needs a Supabase re-fetch
  // or a full render(): it just reorders existing DOM nodes.
  const sortHeaders = document.querySelectorAll('[data-sort-key]');
  const tableBodyEl = document.getElementById('admin-table-body');
  const rowPairs = Array.from(tableRows).map((el, i) => ({ el, row: dashboardRows[i] }));
  const sortGetters = {
    studentId: (r) => r.student_id || '',
    track: (r) => r.track_code || '',
    program: (r) => r.program_slug || '',
    enrollment: (r) => (r.enrolled !== false ? 1 : 0),
    progress: (r) => programWorkItemProgress(r).percent,
    modules: (r) => programWorkItemProgress(r).completed,
    capstone: (r) => (r.capstone_overall_score === null || r.capstone_overall_score === undefined ? null : r.capstone_overall_score),
    lastActive: (r) => (r.last_active ? new Date(r.last_active).getTime() : null),
  };

  function compareRows(a, b, key, dir) {
    const get = sortGetters[key];
    if (!get) return 0;
    const aVal = get(a.row);
    const bVal = get(b.row);
    if (typeof aVal === 'string' || typeof bVal === 'string') {
      return String(aVal).localeCompare(String(bVal)) * dir;
    }
    // Nulls (e.g. no capstone score yet, never active) always sort to one
    // consistent end regardless of direction, per the sprint's null-handling
    // requirement — never `new Date(null)`, never let a reversed sort
    // scatter blanks through the middle of the table.
    const aNull = aVal === null || aVal === undefined;
    const bNull = bVal === null || bVal === undefined;
    if (aNull && bNull) return 0;
    if (aNull) return 1;
    if (bNull) return -1;
    return (aVal - bVal) * dir;
  }

  function updateSortArrows() {
    sortHeaders.forEach((th) => {
      const arrow = th.querySelector('[data-sort-arrow]');
      if (!arrow) return;
      arrow.textContent = th.dataset.sortKey === adminTableSort.key ? (adminTableSort.dir === 1 ? '▲' : '▼') : '';
    });
  }

  function applySort() {
    if (!adminTableSort.key || !tableBodyEl || rowPairs.length === 0) return;
    rowPairs.sort((a, b) => compareRows(a, b, adminTableSort.key, adminTableSort.dir));
    rowPairs.forEach((pair) => tableBodyEl.appendChild(pair.el));
    updateSortArrows();
    applyFilters();
  }

  sortHeaders.forEach((th) => {
    th.setAttribute('tabindex', '0');
    th.setAttribute('role', 'button');
    const activate = () => {
      const key = th.dataset.sortKey;
      if (adminTableSort.key === key) {
        adminTableSort.dir *= -1;
      } else {
        adminTableSort = { key, dir: 1 };
      }
      applySort();
    };
    th.addEventListener('click', activate);
    th.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(); }
    });
  });

  // Re-apply a sort chosen before this render() (e.g. before an enrollment
  // toggle triggered a full rebuild) so it survives the rebuild instead of
  // silently resetting to the default modules_complete/last_active order.
  applySort();

  function applyFilters() {
    const selectedTrack = trackFilter ? trackFilter.value : '';
    const hideNotStartedChecked = hideNotStarted ? hideNotStarted.checked : false;

    tableRows.forEach((row) => {
      const rowTrack = row.dataset.track;
      const rowStarted = row.dataset.started === '1';

      const trackMatch = !selectedTrack || rowTrack === selectedTrack;
      const showMatch = !hideNotStartedChecked || rowStarted;

      row.style.display = trackMatch && showMatch ? '' : 'none';
    });
  }

  if (trackFilter) trackFilter.addEventListener('change', applyFilters);
  if (hideNotStarted) hideNotStarted.addEventListener('change', applyFilters);

  function dateInputValue(value) {
    return value ? String(value).slice(0, 10) : '';
  }

  function populatePlanningRecord() {
    const row = dashboardRows.find((item) => item.student_id === (planningStudent && planningStudent.value));
    if (!row) return;
    if (planningStart) planningStart.value = dateInputValue(row.scheduledStartDate);
    if (planningCompletion) planningCompletion.value = dateInputValue(row.scheduledCompletionDate);
    if (planningGeography) planningGeography.value = row.geographyClassification || '';
  }

  if (planningStudent) planningStudent.addEventListener('change', populatePlanningRecord);
  if (savePlanningButton) savePlanningButton.addEventListener('click', async () => {
    const studentId = planningStudent && planningStudent.value;
    if (!studentId) {
      if (status) status.textContent = 'Choose an active student before saving a planning record.';
      return;
    }
    savePlanningButton.disabled = true;
    if (status) status.textContent = `Saving the current enrollment planning record for ${accountLabelText(studentId)}...`;
    const error = await updateAdminEnrollmentPlanRemote(studentId, {
      scheduledStartDate: planningStart && planningStart.value,
      scheduledCompletionDate: planningCompletion && planningCompletion.value,
      geographyClassification: planningGeography && planningGeography.value,
      geographySourceReference: 'admin dashboard',
    });
    savePlanningButton.disabled = false;
    if (error) {
      if (status) status.textContent = `Could not save the planning record: ${error.message || 'the enrollment-reporting migration may not be deployed yet.'}`;
      return;
    }
    await render();
    const nextStatus = document.getElementById('admin-report-status');
    if (nextStatus) nextStatus.textContent = `Saved the current enrollment planning record for ${accountLabelText(studentId)}.`;
  });

  function identityForRow(row) {
    const program = PROGRAMS.find((p) => p.slug === row.program_slug) || null;
    return { userId: row.user_id, trackCode: row.track_code, program };
  }

  const tableBody = document.getElementById('admin-table-body');
  if (tableBody) {
    tableBody.addEventListener('click', async (event) => {
      const credBtn = event.target.closest('[data-view-credentials]');
      if (credBtn) {
        await toggleCredentialsPanel(
          credBtn.getAttribute('data-view-credentials'),
          credBtn,
          credBtn.getAttribute('data-credential-track'),
        );
        return;
      }
      const rotateBtn = event.target.closest('[data-rotate-password]');
      if (rotateBtn) {
        await rotateAccountPassword(rotateBtn);
        return;
      }
      const resetBtn = event.target.closest('[data-admin-reset-progress]');
      if (resetBtn) {
        const resetRow = dashboardRows.find((item) => item.student_id === resetBtn.getAttribute('data-admin-reset-progress'));
        if (!resetRow || !resetRow.is_test_account) return;
        resetBtn.disabled = true;
        try {
          await openTestResetModal(resetRow, resetBtn, async (summary) => {
            await render({ reuseAdminRoster: false });
            const status = document.getElementById('admin-report-status');
            if (status) status.textContent = summary;
          });
        } finally {
          resetBtn.disabled = false;
        }
        return;
      }
      const snapshotBtn = event.target.closest('[data-admin-snapshot]');
      if (!snapshotBtn) return;
      const studentId = snapshotBtn.getAttribute('data-admin-snapshot');
      const row = dashboardRows.find((item) => item.student_id === studentId);
      const message = document.getElementById('admin-report-status');
      if (!row) return;
      snapshotBtn.disabled = true;
      if (message) message.textContent = `Saving progress file for ${accountLabelText(studentId)}...`;
      try {
        await downloadStudentSnapshot(studentId, identityForRow(row));
        if (message) message.textContent = `Progress file saved for ${accountLabelText(studentId)}.`;
      } catch (err) {
        console.error('downloadStudentSnapshot failed', err);
        if (message) message.textContent = `Could not save the progress file for ${accountLabelText(studentId)} — see console for details.`;
      } finally {
        snapshotBtn.disabled = false;
      }
    });

    tableBody.addEventListener('change', async (event) => {
      const testToggle = event.target.closest('[data-admin-test-account]');
      if (!testToggle) return;
      const studentId = testToggle.getAttribute('data-admin-test-account');
      const row = dashboardRows.find((item) => item.student_id === studentId);
      const message = document.getElementById('admin-report-status');
      if (!row) return;
      const desired = testToggle.checked;
      // Ticking makes Reset Progress able to erase this account, so a wrong row
      // must be caught here. Unticking stays one click.
      if (desired && !confirm(`Mark ${accountLabelText(studentId)} as a test account? Reset Progress can then erase all of this account’s coursework and evidence files. Only tick this for a test account, never a real student.`)) {
        testToggle.checked = false;
        testToggle.focus();
        return;
      }
      testToggle.disabled = true;
      const error = await setTestAccountRemote(studentId, desired);
      testToggle.disabled = false;
      if (error) {
        testToggle.checked = !desired;
        if (message) message.textContent = `Could not update the test-account flag for ${accountLabelText(studentId)}: ${error.message || 'Supabase rejected the update.'}`;
        return;
      }
      row.is_test_account = desired;
      // The Generate Diploma list depends on the flag: rebuild it now.
      const diplomaSelect = document.getElementById('diploma-student-select');
      if (diplomaSelect) {
        const kept = diplomaSelect.value;
        diplomaSelect.innerHTML = diplomaStudentOptionsHtml(dashboardRows);
        if (Array.from(diplomaSelect.options).some((option) => option.value === kept)) diplomaSelect.value = kept;
      }
      const resetBtn = tableBody.querySelector(`[data-admin-reset-progress="${CSS.escape(studentId)}"]`);
      if (resetBtn) resetBtn.hidden = !desired;
      const idCell = testToggle.closest('tr')?.querySelector('td');
      const badge = idCell?.querySelector('[data-test-badge]');
      if (desired && idCell && !badge) {
        idCell.querySelector('[data-view-credentials]')?.insertAdjacentHTML('afterend', '<span data-test-badge class="ml-2 inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-violet-50 text-violet-700 border border-violet-200">TEST</span>');
      } else if (!desired && badge) {
        badge.remove();
      }
      if (message) message.textContent = desired
        ? `${accountLabelText(studentId)} is now a test account. Its progress can be reset.`
        : `${accountLabelText(studentId)} is no longer a test account.`;
    });

    tableBody.addEventListener('change', async (event) => {
      const toggle = event.target.closest('[data-admin-enrollment]');
      if (!toggle) return;
      const studentId = toggle.getAttribute('data-admin-enrollment');
      const row = dashboardRows.find((item) => item.student_id === studentId);
      const message = document.getElementById('admin-report-status');
      if (!row) return;

      const desired = toggle.checked;

      // Going enrolled -> disenrolled: capture a recoverable progress
      // snapshot first, unconditionally, in place of a confirm() popup.
      // This never deletes module_progress/lab_attempts/capstone data —
      // disenrollment only ever flips students.is_enrolled — but the
      // snapshot file is what makes docs/ADMIN_RESET_FLOW.md's "restore a
      // mistaken disenrollment" workflow possible after the fact. If the
      // snapshot can't be captured, the disenroll does not proceed.
      if (!desired) {
        toggle.disabled = true;
        if (message) message.textContent = `Saving progress file for ${accountLabelText(studentId)} before disenrolling...`;
        try {
          await downloadStudentSnapshot(studentId, identityForRow(row));
        } catch (err) {
          console.error('Pre-disenroll snapshot failed', err);
          toggle.disabled = false;
          toggle.checked = true;
          if (message) message.textContent = `Could not save a progress file for ${accountLabelText(studentId)} — disenrollment cancelled. See console for details.`;
          return;
        }
      }

      toggle.disabled = true;
      if (message) message.textContent = `Saving enrollment for ${accountLabelText(studentId)}...`;
      const error = await updateAdminEnrollmentRemote(studentId, desired);
      toggle.disabled = false;
      if (error) {
        toggle.checked = !desired;
        if (message) message.textContent = `Could not save enrollment for ${accountLabelText(studentId)}: ${error.message || 'Supabase rejected the update.'}`;
        return;
      }

      row.is_enrolled = desired;
      row.enrolled = desired;
      row.adminStateLabel = desired ? 'Enrolled' : 'Disenrolled';
      render();
      const nextMessage = document.getElementById('admin-report-status');
      if (nextMessage) nextMessage.textContent = desired
        ? `${accountLabelText(studentId)} is now enrolled.`
        : `${accountLabelText(studentId)} is now disenrolled. Progress file saved.`;
    });
  }

  /* E5: report preview/confirmation. "Preview & Generate Report" no longer
   * downloads immediately — it builds the cohort data (buildCohortReportData
   * is cheap/synchronous, it only reads dashboardRows already in memory) and
   * shows report type, scope/filters, included record count, and known
   * missing-data warnings inline, with an explicit confirm step before the
   * PDF actually generates. Deliberately a plain inline panel, not a modal
   * component, per the remediation plan's "keep it simple" instruction. */
  const reportPreviewButtons = document.querySelectorAll('[data-action="admin-preview-report"]');
  reportPreviewButtons.forEach((previewBtn) => {
    previewBtn.addEventListener('click', async () => {
      const previewPanel = document.getElementById('admin-report-preview');
      const preview = document.getElementById('admin-report-preview-inner');
      if (!preview || !previewPanel) return;
      // D4: preview/generate for the admin's *current* filters, not always
      // the full dashboardRows — matches what's visible in the table now.
      const periodStart = reportingPeriodStart ? reportingPeriodStart.value : null;
      const periodEnd = reportingPeriodEnd ? reportingPeriodEnd.value : null;
      const activeTrackFilter = trackFilter ? trackFilter.value : '';
      previewBtn.disabled = true;
      if (periodStart && periodEnd && status) status.textContent = 'Calculating period-bounded annual counts…';
      const annualCounts = await fetchAnnualReportingCounts(periodStart, periodEnd, activeTrackFilter);
      previewBtn.disabled = false;
      if (status) status.textContent = '';
      const report = buildCohortReportData(dashboardRows, {
        trackFilter: activeTrackFilter,
        hideNotStarted: hideNotStarted ? hideNotStarted.checked : false,
        reportingPeriodStart: periodStart,
        reportingPeriodEnd: periodEnd,
        annualCounts,
      });
      const warnings = report.reportingRequirements.filter((r) => r.status !== 'covered');
      previewPanel.classList.add('is-open');
      if (toggleReportBtn) toggleReportBtn.setAttribute('aria-expanded', 'true');
      preview.innerHTML = `
        <div class="mt-3 bg-white border border-gray-200 rounded-xl p-5">
          <p class="text-xs font-semibold uppercase tracking-widest text-gray-600 mb-2">Report Preview</p>
          <div class="grid sm:grid-cols-2 gap-x-6 gap-y-1 text-sm text-gray-700 mb-3">
            <p><strong>Report type:</strong> Cohort / Annual Progress Report</p>
            <p><strong>Included records:</strong> ${report.scope.totalRowsAfterFilter} of ${report.scope.totalRowsBeforeFilter} accounts</p>
            <p><strong>Program/cohort scope:</strong> ${esc(report.scope.trackFilter || 'All tracks')}</p>
            <p><strong>Filters:</strong> ${report.scope.hideNotStarted ? 'Not Started hidden' : 'None'}</p>
            <p><strong>Reporting period:</strong> ${esc(report.scope.reportingPeriodStart || 'Not set')} – ${esc(report.scope.reportingPeriodEnd || 'Not set')}</p>
          </div>
          ${warnings.length ? `
            <div class="bg-amber-50 border border-amber-200 rounded-lg p-3 mb-3">
              <p class="text-xs font-semibold text-amber-800 mb-1">${warnings.length} of ${report.reportingRequirements.length} CIE requirements are not fully covered by current data:</p>
              <ul class="text-xs text-amber-700 list-disc pl-4 space-y-0.5">
                ${warnings.map((w) => `<li>${esc(w.requirement)} — ${esc(w.status)}</li>`).join('')}
              </ul>
            </div>` : ''}
          <div class="bg-slate-50 border border-slate-200 rounded-lg p-3 mb-3 text-xs text-slate-700">
            <strong>Confidential student records:</strong> Download only on an approved device, share only with authorized personnel, and store or delete the file under the institution's records-retention policy. This report is labeled <strong>${esc(reportClassificationLabel(report))}</strong>.
          </div>
          <div class="flex flex-wrap gap-3">
            <button type="button" data-action="admin-confirm-generate-report" class="bg-[var(--mn-mission-blue)] hover:bg-[var(--mn-mission-blue-dark)] text-white font-semibold px-4 py-2 rounded-lg text-sm cursor-pointer">Confirm &amp; Download PDF</button>
            <button type="button" data-action="admin-download-compliance-gap-pdf" class="bg-white border border-amber-200 text-amber-700 hover:bg-amber-50 font-semibold px-4 py-2 rounded-lg text-sm cursor-pointer">Download Internal Gap Report (PDF)</button>
            <button type="button" data-action="admin-download-report-json" class="bg-white border border-gray-200 text-gray-600 hover:text-gray-900 font-semibold px-4 py-2 rounded-lg text-sm cursor-pointer">Download data (JSON, secondary)</button>
            <button type="button" data-action="admin-cancel-report-preview" class="text-gray-600 hover:text-gray-800 text-sm px-2 cursor-pointer">Cancel</button>
          </div>
        </div>`;

      preview.querySelector('[data-action="admin-cancel-report-preview"]').addEventListener('click', () => {
        preview.innerHTML = '';
        previewPanel.classList.remove('is-open');
        if (toggleReportBtn) toggleReportBtn.setAttribute('aria-expanded', 'false');
      });

      preview.querySelector('[data-action="admin-download-report-json"]').addEventListener('click', () => {
        // Browser state is implementation detail, not an institutional
        // export. Keep it out of even the explicitly secondary JSON file.
        const { stateSnapshot, ...exportableReport } = report;
        const json = JSON.stringify({ _label: 'Machine-readable cohort report data — NOT the official PDF report.', ...exportableReport }, null, 2);
        const blob = new Blob([json], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `cohort-report-data-${new Date().toISOString().slice(0, 10)}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      });

      preview.querySelector('[data-action="admin-download-compliance-gap-pdf"]').addEventListener('click', async (event) => {
        const gapBtn = event.currentTarget;
        gapBtn.disabled = true;
        if (status) status.textContent = 'Generating internal compliance-gap PDF...';
        try {
          const reportId = await downloadComplianceGapReport(report);
          if (status) status.textContent = `Downloaded internal compliance-gap PDF ${reportId}.`;
        } catch (err) {
          if (status) status.textContent = `Could not generate the internal compliance-gap PDF: ${safeReportFailureReason(err)}`;
        } finally {
          gapBtn.disabled = false;
        }
      });

      preview.querySelector('[data-action="admin-confirm-generate-report"]').addEventListener('click', async (event) => {
        const confirmBtn = event.currentTarget;
        confirmBtn.disabled = true;
        previewBtn.disabled = true;
        if (status) status.textContent = 'Creating an authorized server-side audit record and generating the PDF...';
        try {
          const result = await downloadAdminReport(report);
          // Convenience-only browser history follows a successful durable
          // audit finalization; it is not an institutional audit record.
          storeAdminReportRun(report);
          if (status) status.textContent = `Downloaded ${result.recordStatus} PDF report ${result.reportId}. Integrity hash: ${result.fileHash.slice(0, 12)}…${result.auditWarning ? ` ${result.auditWarning}` : ''}`;
          preview.innerHTML = '';
          previewPanel.classList.remove('is-open');
          if (toggleReportBtn) toggleReportBtn.setAttribute('aria-expanded', 'false');
        } catch (err) {
          if (status) status.textContent = `Could not generate an authorized PDF report: ${safeReportFailureReason(err)}`;
        } finally {
          confirmBtn.disabled = false;
          previewBtn.disabled = false;
        }
      });
    });
  });

  /* Workstream I: one combined recovery file for the students in the
   * currently selected scope. Sequential reads deliberately avoid fanning a
   * large cohort into dozens of simultaneous Supabase requests; unlike the
   * per-student snapshot this creates one download, not N browser prompts. */
  const saveAllButtons = document.querySelectorAll('[data-action="admin-save-progress-file"]');
  saveAllButtons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const selectedTrack = trackFilter ? trackFilter.value : '';
      const hideNotStartedChecked = hideNotStarted ? hideNotStarted.checked : false;
      const scopedRows = dashboardRows.filter((row) => {
        const trackMatch = !selectedTrack || row.track_code === selectedTrack;
        const started = (row.modules_complete || 0) > 0 || (row.modules_in_progress || 0) > 0;
        return trackMatch && (!hideNotStartedChecked || started) && row.enrolled !== false;
      });
      btn.disabled = true;
      if (status) status.textContent = `Preparing progress files for 0 of ${scopedRows.length} student account(s)…`;
      try {
        const snapshots = [];
        for (let i = 0; i < scopedRows.length; i++) {
          const row = scopedRows[i];
          if (status) status.textContent = `Preparing progress files for ${i + 1} of ${scopedRows.length}: ${accountLabelText(row)}…`;
          snapshots.push(await buildStudentSnapshotRecord(row.student_id, identityForRow(row)));
        }
        const capturedAt = new Date().toISOString();
        downloadJsonFile({
          _label: 'Admin-captured recoverable progress snapshots for the current filtered scope. This is a recovery file, not an official transcript or report.',
          capturedAt,
          scope: { trackFilter: selectedTrack || null, hideNotStarted: hideNotStartedChecked, includedAccounts: snapshots.length },
          snapshots,
        }, `student-progress-snapshots-${capturedAt.slice(0, 10)}.json`);
        if (status) status.textContent = `Saving a readable PDF summary for ${scopedRows.length} student account(s)…`;
        await downloadProgressSnapshotPdf(scopedRows, { trackFilter: selectedTrack || null, hideNotStarted: hideNotStartedChecked, capturedAt });
        if (status) status.textContent = `Saved a recovery file and a readable PDF summary for ${snapshots.length} student progress snapshot(s). No progress data was changed.`;
      } catch (err) {
        console.error('Bulk progress snapshot failed', err);
        if (status) status.textContent = 'Could not create the combined progress file. No enrollment or progress data was changed.';
      } finally {
        btn.disabled = false;
      }
    });
  });

  // Sprint H.1: student detail drill-down. Track cards use the same renderer
  // inline, so opening a record never jumps an administrator to the bottom of
  // a long roster.
  async function loadAdminStudentDetail(panel, studentId) {
    if (!panel || !studentId) return;
    const row = activeStudents.find((candidate) => candidate.student_id === studentId);
    if (!row) { panel.innerHTML = ''; return; }
    panel.dataset.studentId = studentId;
    panel.innerHTML = `<div class="text-sm text-gray-600 py-6">Loading student record…</div>`;
    const [moduleRes, labRes, capstoneRes, scorecardRes, artifactRes, reviewRes, capstoneGate] = await Promise.all([
      mntSupabase.from('module_progress').select('module_key, state, percent, started_at, completed_at, admin_override, admin_override_at').eq('user_id', row.user_id).eq('track_code', row.track_code),
      mntSupabase.from('lab_attempts').select('id, lab_key, state, score, started_at, completed_at, result, reviewed_at, redo_requested, pass_threshold').eq('user_id', row.user_id).eq('track_code', row.track_code),
      mntSupabase.from('capstone_submissions').select('stage, score, submitted_at, answers').eq('user_id', row.user_id).eq('track_code', row.track_code).order('stage', { ascending: true }),
      mntSupabase.from('capstone_scorecard').select('overall_score, investigation_accuracy, detection_score, threat_hunting_score, incident_response_score, vulnerability_score, reporting_score, stages_submitted').eq('user_id', row.user_id).eq('track_code', row.track_code).maybeSingle(),
      mntSupabase.from('portfolio_artifacts').select('id, lab_key, submitted_at, content_sha256').eq('user_id', row.user_id).eq('track_code', row.track_code).order('submitted_at', { ascending: false }),
      mntSupabase.from('capstone_reviews').select('id, artifact_id, review_status, official_outcome, reviewed_by, reviewed_at, reviewer_notes, supervision_method').eq('user_id', row.user_id).eq('track_code', row.track_code).order('created_at', { ascending: false }),
      // The same list the student's Module 12 card shows (Help Desk only).
      row.track_code === 'HDESK' ? loadCapstoneGate(row.user_id) : Promise.resolve(null),
    ]);
    await applyOfficialLabGrades(labRes.data || []);
    if (panel.dataset.studentId !== studentId) return;
    // Edit name is admin-only (admin_set_account_name enforces it server-side
    // too) and hidden while the DB has no account-name columns/RPC.
    const detailViewer = await currentUser();
    const canEditName = !!(detailViewer && detailViewer.isAdmin) && ACCOUNT_NAMES.available !== false && ACCOUNT_NAMES.rpcAvailable !== false;
    // Module completion override is admin-only too (admin_set_module_override).
    const isAdminViewer = !!(detailViewer && detailViewer.isAdmin);
    const historyRes = isAdminViewer
      ? await mntSupabase.from('module_override_events').select('module_key, action, add_hours, reason, admin_user_id, created_at').eq('user_id', row.user_id).eq('track_code', row.track_code).order('created_at', { ascending: true })
      : { data: [] };
    if (historyRes.error) console.error('module_override_events read failed', historyRes.error);
    panel.innerHTML = renderStudentDetail(row, moduleRes.data || [], labRes.data || [], capstoneRes.data || [], scorecardRes.data || null, artifactRes.data || [], reviewRes.data || [], cheatingFlagsByUserId.get(row.user_id) || [], canEditName, isAdminViewer, capstoneGate, historyRes.error ? null : historyRes.data || []);
  }

  const archivedSearch = document.getElementById('archived-student-search');
  if (archivedSearch) {
    archivedSearch.addEventListener('input', () => {
      const query = archivedSearch.value.trim().toLowerCase();
      const archiveRows = Array.from(document.querySelectorAll('[data-archived-student-row]'));
      let visible = 0;
      archiveRows.forEach((archiveRow) => {
        const matches = !query || (archiveRow.dataset.archiveSearch || '').includes(query);
        archiveRow.hidden = !matches;
        if (matches) visible += 1;
      });
      const status = document.getElementById('archived-student-search-status');
      if (status) status.textContent = `${visible} archived record${visible === 1 ? '' : 's'}${query ? ' match your search' : ''}`;
    });
  }

  const detailSelect = document.getElementById('student-detail-select');
  document.querySelectorAll('[data-admin-progress-detail]').forEach((button) => {
    button.addEventListener('click', async () => {
      const studentId = button.getAttribute('data-admin-progress-detail') || '';
      const inlinePanel = document.querySelector(`[data-admin-inline-detail="${studentId}"]`);
      if (inlinePanel) {
        const isOpen = button.getAttribute('aria-expanded') === 'true';
        button.setAttribute('aria-expanded', String(!isOpen));
        inlinePanel.style.gridTemplateRows = isOpen ? '0fr' : '1fr';
        if (!isOpen && !inlinePanel.dataset.loaded) {
          await loadAdminStudentDetail(inlinePanel.firstElementChild.firstElementChild, studentId);
          inlinePanel.dataset.loaded = 'true';
        }
        return;
      }
      if (!detailSelect) return;
      detailSelect.value = studentId;
      detailSelect.dispatchEvent(new Event('change'));
    });
  });
  // Admin "Edit name" in the student detail panel (account display names).
  // Delegated per panel, outside the detailSelect block, so inline track-card
  // panels work too. setAccountName() refreshes the directory; a full render
  // then redraws every place the name shows.
  [document.getElementById('student-detail-panel'), ...document.querySelectorAll('[data-admin-inline-detail]')].filter(Boolean).forEach((namePanel) => {
    namePanel.addEventListener('click', (event) => {
      const editBtn = event.target.closest('[data-edit-name]');
      const cancelBtn = event.target.closest('[data-edit-name-cancel]');
      if (!editBtn && !cancelBtn) return;
      const wrap = (editBtn || cancelBtn).closest('div');
      const form = wrap.querySelector('[data-edit-name-form]');
      const toggle = wrap.querySelector('[data-edit-name]');
      if (!form) return;
      form.hidden = !editBtn;
      if (toggle) toggle.setAttribute('aria-expanded', String(!!editBtn));
      if (editBtn) { const first = form.querySelector('input[name="first"]'); if (first) first.focus(); }
    });
    namePanel.addEventListener('submit', async (event) => {
      const form = event.target.closest('[data-edit-name-form]');
      if (!form) return;
      event.preventDefault();
      const studentId = form.getAttribute('data-edit-name-form');
      const target = activeStudents.find((r) => r.student_id === studentId);
      const statusEl = form.querySelector('[data-edit-name-status]');
      const submit = form.querySelector('button[type="submit"]');
      const first = form.elements.first.value.trim();
      const last = form.elements.last.value.trim();
      if (!target) return;
      if (!first || !last) { if (statusEl) statusEl.textContent = 'First name and last name are required.'; return; }
      if (submit) submit.disabled = true;
      if (statusEl) statusEl.textContent = 'Saving…';
      const result = await setAccountName(target.user_id, first, last);
      if (result.ok) { await render({ reuseAdminRoster: true }); return; }
      if (submit) submit.disabled = false;
      if (statusEl) {
        statusEl.textContent = result.unavailable
          ? 'Account names are not available on this database yet.'
          : `Could not save the name: ${result.error && result.error.message ? result.error.message : 'unknown error'}`;
      }
    });
  });

  if (detailSelect) {
    detailSelect.addEventListener('change', async () => {
      const panel = document.getElementById('student-detail-panel');
      if (!panel) return;
      const studentId = detailSelect.value;
      if (!studentId) { panel.innerHTML = ''; return; }
      await loadAdminStudentDetail(panel, studentId);
    });

    // Agent 4 / B2+B3: per-student "Download Transcript (PDF)" and "Download
    // Evidence Record (PDF)" buttons live inside renderStudentDetail()'s
    // markup (data-transcript-pdf/data-evidence-pdf). The panel element
    // itself persists across re-renders (only its innerHTML changes on each
    // student selection), so one delegated listener here covers every
    // student without re-binding per render.
    const detailPanels = [document.getElementById('student-detail-panel'), ...document.querySelectorAll('[data-admin-inline-detail]')];
    detailPanels.filter(Boolean).forEach((detailPanel) => {
      detailPanel.addEventListener('click', async (event) => {
        // "Open attempt" on a lab awaiting review: switch to the Lab Attempts
        // tab and open that attempt's pill.
        const openAttemptBtn = event.target.closest('[data-admin-open-attempt]');
        if (openAttemptBtn) {
          const key = openAttemptBtn.getAttribute('data-admin-open-attempt');
          const findChip = () => Array.from(document.querySelectorAll('[data-attempt-chip]')).find((el) => el.dataset.attemptChip === key);
          // A student filter on the Lab Attempts tab can hide the card: clear it.
          const foundChip = findChip();
          const filteredCard = foundChip && foundChip.closest('[data-grading-student]');
          if (filteredCard && filteredCard.hidden) {
            document.querySelectorAll('[data-grading-filter]').forEach((input) => { input.value = ''; input.dispatchEvent(new Event('input')); });
          }
          // No program selected (All Students has no Lab Attempts tab): open the
          // student's program on that tab; render() reopens and focuses the attempt.
          const trackCode = resolveAdminTrackCode([null, openAttemptBtn.getAttribute('data-admin-open-attempt-track')]);
          if (!findChip() && trackCode && location.hash !== `#/admin/track/${trackCode}`) {
            adminActiveTab = 'grading';
            adminOpenAttemptPanel = key;
            adminFocusOpenAttempt = true;
            location.hash = `#/admin/track/${trackCode}`;
            return;
          }
          const tab = document.querySelector('[data-admin-tab="grading"]');
          if (tab) tab.click();
          const chip = findChip();
          if (chip && chip.getAttribute('aria-expanded') !== 'true') chip.click();
          else if (chip) chip.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          // The button is now in the hidden Progress tab: move focus to the pill.
          if (chip) chip.focus({ preventScroll: true });
          return;
        }
        const overrideBtn = event.target.closest('[data-admin-module-override]');
        if (overrideBtn) {
          const overrideValue = overrideBtn.getAttribute('data-override-value') === 'true';
          const studentId = overrideBtn.getAttribute('data-student-id');
          const moduleKey = overrideBtn.getAttribute('data-module-key');
          const label = adminModuleLabel(overrideBtn.getAttribute('data-track-code'), moduleKey);
          const saved = await askOverride({
            removing: !overrideValue,
            label,
            who: accountLabelText(studentId),
            save: async ({ addHours, reason }) => {
              const { error } = await mntSupabase.rpc('admin_set_module_override', {
                p_user_id: overrideBtn.getAttribute('data-user-id'),
                p_track_code: overrideBtn.getAttribute('data-track-code'),
                p_module_key: moduleKey,
                p_override: overrideValue,
                p_note: reason,
                ...(overrideValue ? { p_add_hours: addHours } : {}),
              });
              if (!error) return '';
              console.error('admin_set_module_override failed', moduleKey, error);
              return error.message || 'The change was not saved.';
            },
          });
          if (!saved) return;
          const targetPanel = detailPanel.id === 'student-detail-panel' ? detailPanel : detailPanel.firstElementChild.firstElementChild;
          await loadAdminStudentDetail(targetPanel, studentId);
          return;
        }
        const transcriptBtn = event.target.closest('[data-transcript-pdf]');
        const evidenceBtn = event.target.closest('[data-evidence-pdf]');
        const trigger = transcriptBtn || evidenceBtn;
        if (!trigger) return;
        const studentId = trigger.getAttribute('data-transcript-pdf') || trigger.getAttribute('data-evidence-pdf');
        const row = activeStudents.find((r) => r.student_id === studentId);
        if (!row) return;
        const identity = { userId: row.user_id, trackCode: row.track_code, program: PROGRAMS.find((p) => p.slug === row.program_slug) || null };
        trigger.disabled = true;
        const originalText = trigger.textContent;
        trigger.textContent = 'Generating…';
        try {
          if (transcriptBtn) await downloadTranscriptPdf(studentId, identity);
          // Staff download: the newest attempt says "Awaiting review" or "Returned".
          else await downloadEvidencePdf(studentId, { ...identity, staffLabels: true });
        } catch (err) {
          console.error('Per-student PDF generation failed', err);
          trigger.textContent = 'Failed — see console';
          setTimeout(() => { trigger.textContent = originalText; }, 2500);
          trigger.disabled = false;
          return;
        }
        trigger.textContent = originalText;
        trigger.disabled = false;
      });
      detailPanel.addEventListener('submit', async (event) => {
        const form = event.target.closest('[data-capstone-review-form]');
        if (!form) return;
        event.preventDefault();
        const artifactId = form.getAttribute('data-artifact-id');
        const studentId = form.getAttribute('data-student-id');
        const row = activeStudents.find((r) => r.student_id === studentId);
        if (!artifactId || !row) return;
        // The signed-in staff member, read the way the rest of this page does.
        const reviewer = await currentUser();
        const status = form.querySelector('[data-review-status]');
        const reviewError = await saveCapstoneReview({
          artifactId,
          studentRow: row,
          reviewStatus: form.elements.review_status.value,
          officialOutcome: form.elements.official_outcome.value,
          reviewerNotes: form.elements.reviewer_notes.value.trim(),
          existingId: form.getAttribute('data-review-id'),
          reviewerId: reviewer && reviewer.userId,
        });
        if (reviewError) { if (status) status.textContent = `Could not save review: ${reviewError.message}`; return; }
        if (status) status.textContent = 'Review saved. Refreshing the roster…';
        // The roster's Provisional Completion and the diploma list depend on this
        // review: reload the roster and redraw, so no stale row stays on screen.
        adminRosterSnapshot = null;
        const inMainPanel = detailPanel.id === 'student-detail-panel';
        await render({ reuseAdminRoster: false, silent: true, preserveView: true });
        // The redraw empties the panel: open the same student again with the
        // new page's handlers. A student no longer listed leaves it empty.
        if (inMainPanel) {
          const select = document.getElementById('student-detail-select');
          if (select) { select.value = studentId; select.dispatchEvent(new Event('change')); }
        } else {
          document.querySelector(`[data-admin-progress-detail="${CSS.escape(studentId)}"]`)?.click();
        }
      });
    });
  }
}

/* --------------------------------------------- admin student detail panel */

/* module_key only resolves within its own program's catalogue (see PROGRAMS
 * in portal/data.js), so the student's track_code is required to look it up
 * — mirrors the join docs/specs/CURRICULUM_MAP.md documents against the same catalogue. */
function adminModuleLabel(trackCode, moduleKey) {
  const slug = TRACK_CODE_TO_PROGRAM_SLUG[trackCode];
  const program = PROGRAMS.find((p) => p.slug === slug);
  const module = program && program.modules && program.modules[moduleKey];
  return module ? module.title : moduleKey;
}

// A module's display number, for listing modules in course order. Help Desk
// numbers differ from key order (its-10 is Module 2), so sort by this, not
// by key. A key not in the catalogue sorts last.
function adminModuleOrder(trackCode, moduleKey) {
  const slug = TRACK_CODE_TO_PROGRAM_SLUG[trackCode];
  const program = PROGRAMS.find((p) => p.slug === slug);
  const module = program && program.modules && program.modules[moduleKey];
  return module && Number.isFinite(module.number) ? module.number : Infinity;
}

// The generic Assessment Lab saves as `<module key>-assessment-module`
// (moduleAssessmentLabKey), which has no LABS entry.
function adminAssessmentModuleKey(labKey) {
  const match = /^(.+)-assessment-module$/.exec(String(labKey || ''));
  return match ? match[1] : '';
}

function adminLabLabel(labKey, trackCode) {
  const lab = LABS.find((l) => l.key === labKey);
  if (lab) return lab.title;
  const assessmentModule = adminAssessmentModuleKey(labKey);
  if (!assessmentModule) return labKey;
  const number = trackCode ? adminModuleOrder(trackCode, assessmentModule) : Infinity;
  return Number.isFinite(number) ? `Module ${number} · Assessment Lab` : 'Assessment Lab';
}

/* Grading/Graded tabs group attempts student → module → item so faculty can
 * see at a glance which module and which piece of work each one is. */

// Lab keys each module's Prove It submits today (soc-analyst-module-NN.js).
// Modules 07 and 08 write one row per catalog lab from a single submit; those
// rows are shown and graded together as one item.
const ADMIN_PROVE_IT_LAB_KEYS = new Set([
  'lab-soc-escalation', 'lab-identity-investigation', 'lab-siem-triage', 'lab-detection-rule',
  'lab-endpoint-investigation', 'lab-threat-hunt-independent', 'lab-email-triage', 'lab-network-investigation',
  'lab-network-email-independent', 'lab-vuln-prioritization', 'lab-vuln-queue', 'lab-active-incident',
  'lab-attack-mapping', 'lab-exec-report',
]);

function adminGradingLabMeta(row) {
  const lab = LABS.find((l) => l.key === row.lab_key);
  // Knowledge checks are recorded as `<module key>-knowledge-check`.
  const knowledgeCheck = !lab && /^(.+)-knowledge-check$/.exec(String(row.lab_key || ''));
  const assessmentModule = !lab && adminAssessmentModuleKey(row.lab_key);
  const moduleKey = lab ? lab.module : knowledgeCheck ? knowledgeCheck[1] : assessmentModule || '';
  const slug = TRACK_CODE_TO_PROGRAM_SLUG[row.track_code];
  const program = PROGRAMS.find((p) => p.slug === slug);
  const module = program && program.modules && program.modules[moduleKey];
  const number = module ? module.number : null;
  // The Academy's own phase names: Learn It (knowledge check), Practice It
  // (guided lab), Prove It (assessment lab or capstone).
  // Outside SOC every catalogued lab is the module's instructor-approved
  // assessment (course_module_labs maps all HDESK/AIENG labs), so it is a
  // Prove It, not an unlabelled "LAB", unless its record marks it
  // `phase: 'practice'` (Help Desk Module 1's Labs 1.1 and 1.2).
  const kind = knowledgeCheck ? 'LEARN IT'
    : (lab && lab.kind === 'capstone') || ADMIN_PROVE_IT_LAB_KEYS.has(row.lab_key) ? 'PROVE IT'
    : lab && lab.phase === 'practice' ? 'PRACTICE IT'
    : slug === 'soc-analyst' ? 'PRACTICE IT' : lab ? 'PROVE IT' : 'LAB';
  return {
    moduleKey: module ? moduleKey : 'other',
    number: number === null ? 999 : number,
    moduleLabel: module ? `Module ${number} · ${module.title}` : 'Other labs',
    labTitle: lab ? lab.title : knowledgeCheck ? 'Knowledge check' : assessmentModule ? 'Assessment Lab' : row.lab_key,
    kind,
    // The Assessment Lab keeps its own item name, so its pill never merges
    // with the module's Prove It pill (both are keyed by this name).
    itemName: module && assessmentModule ? `Module ${number} · Assessment Lab`
      : module ? `Module ${number} · ${kind}` : (lab ? lab.title : row.lab_key),
  };
}

// Rows from the same learner, module, kind, and submit time are one item.
function adminGroupGradingRows(rows) {
  const byStudent = new Map();
  rows.forEach((row) => {
    const meta = adminGradingLabMeta(row);
    const student = byStudent.get(row.student_id) || { studentId: row.student_id, items: [], modules: new Map() };
    const module = student.modules.get(meta.moduleKey) || { key: meta.moduleKey, number: meta.number, label: meta.moduleLabel, items: new Map() };
    let itemKey = `${row.user_id}|${meta.moduleKey}|${meta.kind}|${row.completed_at}`;
    let item = module.items.get(itemKey);
    // Two attempts of the SAME lab are never one item, even when a repeated
    // submit stamped both with the same millisecond; merging them hid the
    // second attempt from Graded after one Approve reviewed both.
    while (item && item.rows.some((other) => other.lab_key === row.lab_key)) {
      itemKey += '+';
      item = module.items.get(itemKey);
    }
    if (!item) {
      item = { lead: row, rows: [], ids: [], name: meta.itemName, labTitles: [] };
      module.items.set(itemKey, item);
      student.items.push(item);
    }
    item.rows.push(row);
    item.ids.push(row.id);
    item.labTitles.push(meta.labTitle);
    student.modules.set(meta.moduleKey, module);
    byStudent.set(row.student_id, student);
  });
  return Array.from(byStudent.values())
    .sort((a, b) => String(a.studentId).localeCompare(String(b.studentId)))
    .map((student) => ({
      ...student,
      modules: Array.from(student.modules.values())
        .sort((a, b) => a.number - b.number)
        .map((module) => ({ ...module, items: Array.from(module.items.values()) })),
    }));
}



// "Attempt N of M" per learner and lab, over every submitted attempt faculty
// can see (pending + reviewed), oldest first.
function adminNumberAttempts(rows) {
  const byLab = new Map();
  rows.forEach((row) => {
    const key = `${row.user_id}|${row.lab_key}`;
    byLab.set(key, [...(byLab.get(key) || []), row]);
  });
  const numbers = new Map();
  byLab.forEach((attempts) => attempts
    .sort((a, b) => String(a.completed_at).localeCompare(String(b.completed_at)))
    .forEach((row, index) => numbers.set(row.id, { number: index + 1, of: attempts.length })));
  return numbers;
}

function adminAutogradedKind(row) {
  return ['LEARN IT', 'PRACTICE IT'].includes(adminGradingLabMeta(row).kind);
}

// Only a current Prove It the instructor can open and decide from the Lab
// Attempts tab is queue work (and badge-counted). Retired or unmapped lab keys
// stay unreviewed forever, so they would pin the badge; they are listed apart
// as "legacy" and never counted.
function adminNeedsInstructorReview(row) {
  const meta = adminGradingLabMeta(row);
  // Other tracks keep the original rule (every non Learn/Practice row is work).
  if (TRACK_CODE_TO_PROGRAM_SLUG[row.track_code] !== 'soc-analyst') return !adminAutogradedKind(row);
  return meta.kind === 'PROVE IT' && meta.moduleKey !== 'other'
    && LABS.some((lab) => lab.key === row.lab_key);
}

// Pending Prove It items per track that an instructor can actually clear.
function adminGradableCountsByTrack(rows) {
  const counts = new Map();
  const byTrack = new Map();
  (rows || []).filter(adminNeedsInstructorReview).forEach((row) => byTrack.set(row.track_code, [...(byTrack.get(row.track_code) || []), row]));
  byTrack.forEach((trackRows, code) => counts.set(code, adminGroupGradingRows(trackRows).reduce((n, student) => n + student.items.length, 0)));
  return counts;
}

function adminAttemptLabel(row) {
  return row.attempt ? `Attempt ${row.attempt.number} of ${row.attempt.of}` : '';
}

// A pending attempt is superseded once the same learner has a later attempt of
// the same lab that faculty already reviewed; it no longer needs a decision.
function adminSplitSupersededAttempts(pendingRows, gradedRows) {
  const latestReviewed = new Map();
  (gradedRows || []).forEach((row) => {
    const key = `${row.user_id}|${row.lab_key}`;
    if (String(row.completed_at) > String(latestReviewed.get(key) || '')) latestReviewed.set(key, row.completed_at);
  });
  const pending = [];
  const superseded = [];
  (pendingRows || []).forEach((row) => {
    const reviewedAt = latestReviewed.get(`${row.user_id}|${row.lab_key}`);
    (reviewedAt && String(reviewedAt) > String(row.completed_at) ? superseded : pending).push(row);
  });
  return { pending, superseded };
}

// Student detail: official-grade labs read the decision that stands.
function adminModuleStatusHtml(m, labRows) {
  const labKey = officialLabForModule(m.module_key);
  const standing = labKey ? officialLabStanding(labKey, labRows) : null;
  if (standing && standing.attempted) {
    const label = standing.passed ? 'Passed'
      : standing.awaiting ? OFFICIAL_AWAITING_REVIEW
      : standing.critical ? OFFICIAL_CRITICAL_RESULT
      : standing.returned ? OFFICIAL_RETURNED
      : 'In progress';
    return `<span style="color:${adminStateColor(standing.passed ? 'complete' : 'in_progress')}">${label}</span>`;
  }
  return `<span style="color:${adminStateColor(m.state)}">${adminStateLabel(m.state)}</span>`;
}

// student: the detail's row (student_id, track_code). An attempt awaiting
// review links to its pill on the Lab Attempts tab, whose key is
// `<student id>|<item name>` (adminLabAttemptsPanel).
function adminLabRecordCells(l, labRows, student) {
  const record = labTakesOfficialGrade(l.lab_key) ? officialAttemptRecord(l, officialLabStanding(l.lab_key, labRows), true) : null;
  if (record) {
    const attemptKey = record.awaiting && student && student.student_id
      ? `${student.student_id}|${adminGradingLabMeta({ lab_key: l.lab_key, track_code: student.track_code }).itemName}`
      : '';
    const openLink = attemptKey ? ` <button type="button" class="ml-1 text-xs font-semibold text-[var(--mn-mission-blue-dark)] underline hover:text-[var(--mn-mission-blue)]" data-admin-open-attempt="${esc(attemptKey)}" data-admin-open-attempt-track="${esc(student.track_code)}">Open attempt</button>` : '';
    // Records keep "Pass"; this staff table says "Passed", as the rail does.
    return `<td class="px-4 py-2"><span style="color:${adminStateColor(record.state)}">${record.state === 'complete' ? 'Passed' : record.status}</span>${openLink}</td>
                 <td class="px-4 py-2 text-gray-600">${adminScore(record.score)}</td>
                 <td class="px-4 py-2 text-gray-600">${record.date ? adminDate(record.date) : '—'}</td>`;
  }
  // Help Desk: without an official grade a finished lab is only submitted, not
  // passed; only an official pass (above) reads green. Other programs take no
  // official grade, so their finished labs keep green "Complete".
  const state = l.state === 'complete' && student && student.track_code === 'HDESK' ? 'submitted' : l.state;
  return `<td class="px-4 py-2"><span style="color:${adminStateColor(state)}">${adminStateLabel(state)}</span></td>
                 <td class="px-4 py-2 text-gray-600">${adminScore(l.score)}</td>
                 <td class="px-4 py-2 text-gray-600">${adminDate(l.completed_at)}</td>`;
}

function adminStateLabel(state) {
  return state === 'complete' ? 'Complete' : state === 'in_progress' ? 'In Progress' : state === 'submitted' ? 'Submitted' : 'Not Started';
}

function adminStateColor(state) {
  return state === 'complete' ? '#22c55e' : state === 'in_progress' ? '#f97316' : state === 'submitted' ? '#4b5563' : '#9ca3af';
}

function adminScore(value) {
  return value === null || value === undefined || value === '' ? '—' : Number(value).toFixed(1);
}

function adminDate(value) {
  return value ? new Date(value).toLocaleDateString() : '—';
}

const OVERRIDE_REASON_MIN = 10;

// The override dialog. Setting asks for the hours choice and a reason; removing
// asks for a reason. It stays open until save() answers: save() gets
// { addHours, reason } and resolves an error message, or '' when saved.
function askOverride({ removing, label, who, save }) {
  return new Promise((resolve) => {
    const dialog = document.createElement('dialog');
    dialog.className = 'rounded-xl border border-gray-200 p-6 max-w-md w-full shadow-xl';
    dialog.setAttribute('aria-modal', 'true');
    dialog.setAttribute('aria-labelledby', 'override-title');
    const focus = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--mn-mission-blue)]';
    const choice = (value, title, note) => `<label class="flex gap-3 rounded-lg border border-gray-300 p-3 mt-3 cursor-pointer"><input type="radio" name="hours" value="${value}" class="mt-1 ${focus}"><span><span class="block text-sm font-semibold text-[var(--mn-mission-blue-dark)]">${title}</span><span class="block text-xs text-gray-600 mt-1">${note}</span></span></label>`;
    dialog.innerHTML = `<form method="dialog">
      <h2 id="override-title" class="text-base font-semibold text-[var(--mn-mission-blue-dark)]">${removing ? `Remove the override on ${esc(label)} for ${esc(who)}?` : `Mark ${esc(label)} complete for ${esc(who)}?`}</h2>
      ${removing
        ? '<p class="text-sm text-gray-600 mt-2">Unless approved work completes the module, it reopens and the hours the override added are removed. Later modules with submitted work stay open.</p>'
        : `${choice('add', 'Complete and add hours', 'The module’s hours are added to the student’s total now.')}
           ${choice('none', 'Complete without hours', 'The student gets the hours only after their work for this module is approved.')}`}
      <label class="block text-sm font-semibold text-gray-900 mt-4" for="override-reason">${removing ? 'Why are you removing this override?' : 'Why are you completing this module, and why with or without hours?'}</label>
      <textarea id="override-reason" rows="3" maxlength="1000" class="mt-1 w-full border border-gray-300 rounded-lg p-2 text-sm ${focus}"></textarea>
      <p class="text-xs text-gray-600 mt-1">At least ${OVERRIDE_REASON_MIN} characters, not counting spaces. Kept on the student’s record, so leave out private details.</p>
      <p data-override-error role="alert" class="text-sm text-red-800 mt-2" hidden></p>
      <div class="flex justify-end gap-3 mt-4">
        <button type="button" data-override-cancel autofocus class="text-sm font-semibold text-gray-600 cursor-pointer ${focus}">Cancel</button>
        <button type="submit" disabled class="text-sm font-semibold px-3 py-2 rounded-lg bg-[var(--mn-mission-blue)] text-white cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${focus}">${removing ? 'Remove override' : 'Save override'}</button>
      </div>
    </form>`;
    const form = dialog.querySelector('form');
    const reason = dialog.querySelector('textarea');
    const submit = dialog.querySelector('[type="submit"]');
    const errorLine = dialog.querySelector('[data-override-error]');
    let saving = false;
    const picked = () => dialog.querySelector('input[name="hours"]:checked');
    const check = () => { submit.disabled = saving || !overrideReasonIsEnough(reason.value) || (!removing && !picked()); };
    form.addEventListener('input', check);
    form.addEventListener('change', check);
    dialog.querySelector('[data-override-cancel]').addEventListener('click', () => { if (!saving) dialog.close(); });
    dialog.addEventListener('cancel', (event) => { if (saving) event.preventDefault(); });
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (submit.disabled) return;
      saving = true; check(); errorLine.hidden = true;
      const error = await save({ addHours: removing ? null : picked().value === 'add', reason: reason.value.trim() });
      saving = false; check();
      if (!error) { dialog.close('saved'); return; }
      errorLine.textContent = error; errorLine.hidden = false;
    });
    dialog.addEventListener('close', () => { dialog.remove(); resolve(dialog.returnValue === 'saved'); });
    document.body.appendChild(dialog);
    dialog.showModal();
  });
}

function overrideReasonIsEnough(text) {
  return String(text || '').replace(/\s/g, '').length >= OVERRIDE_REASON_MIN;
}

// Each module's override history in the admin student detail. Admins only: the
// rows are admin-read in the database, and a name is shown, never an email.
function overrideHistoryHtml(events) {
  return events.map((e) => `<div class="text-xs text-gray-600 mt-1" data-override-event>${esc(new Date(e.created_at).toLocaleString())} · ${esc(accountNameText({ user_id: e.admin_user_id }) || 'Admin with no name on file')} · ${e.action === 'set' ? 'Override set' : 'Override removed'} ${e.add_hours ? 'with hours' : 'without hours'} · ${esc(e.reason)}</div>`).join('');
}

// The current override's reason: its newest history row.
function currentOverrideReasonHtml(events) {
  const latest = events[events.length - 1];
  return latest && latest.action === 'set' ? `<div class="text-xs text-gray-600 mt-1" data-override-reason>Reason: ${esc(latest.reason)}</div>` : '';
}

function renderStudentDetail(row, moduleRows, labRows, capstoneRows, scorecardRow, artifactRows = [], reviewRows = [], reviewFlagReasons = [], canEditName = false, canOverrideModules = false, capstoneGate = null, overrideEvents = []) {
  // Help Desk only: the list the student's locked Module 12 card shows.
  const capstoneGateSection = !capstoneGate ? ''
    : `<section class="mt-8" data-admin-capstone-gate>
         <h3 class="text-base font-semibold text-[var(--mn-mission-blue-dark)] mb-3">Capstone gate</h3>
         ${!capstoneGate.loaded
           ? '<p class="text-sm text-gray-600">Could not load the list. Reload the record to try again.</p>'
           : capstoneGate.items.length === 0
             ? '<p class="text-sm text-gray-600">Ready: every part of Modules 1 to 11 is complete, so Module 12 is open for this student.</p>'
             : `<p class="text-sm text-gray-600">Module 12 is locked until every part of Modules 1 to 11 is complete.</p>${capstoneGateListHtml(capstoneGate.items, { links: false })}`}
       </section>`;
  const m360Detail = row.m360_required
    ? `<section class="mt-8"><h3 class="text-base font-semibold text-[var(--mn-mission-blue-dark)] mb-3">M360 Career Readiness</h3><div class="grid grid-cols-2 md:grid-cols-3 gap-3"><div class="bg-[#f8fafc] border border-gray-200 rounded-lg p-3"><p class="text-xs text-gray-600 uppercase tracking-wide">Accepted weeks</p><p class="text-lg font-semibold text-[var(--mn-mission-blue-dark)]">${Number(row.m360_accepted_weeks || 0)} / ${Number(row.m360_required_weeks || 6)}</p></div><div class="bg-[#f8fafc] border border-gray-200 rounded-lg p-3"><p class="text-xs text-gray-600 uppercase tracking-wide">Final grade</p><p class="text-lg font-semibold text-[var(--mn-mission-blue-dark)]">${row.m360_final_grade == null ? '—' : esc(Number(row.m360_final_grade).toFixed(1))}</p></div><div class="bg-[#f8fafc] border border-gray-200 rounded-lg p-3"><p class="text-xs text-gray-600 uppercase tracking-wide">Start Here</p><p class="text-lg font-semibold text-[var(--mn-mission-blue-dark)]">${row.m360_start_here_complete ? 'Complete' : 'Not started'}</p></div><div class="bg-[#f8fafc] border border-gray-200 rounded-lg p-3"><p class="text-xs text-gray-600 uppercase tracking-wide">Networking confidence</p><p class="text-lg font-semibold text-[var(--mn-mission-blue-dark)]">${row.networking_comfort == null ? '— / 5' : `${Number(row.networking_comfort)} / 5`}</p></div><div class="bg-[#f8fafc] border border-gray-200 rounded-lg p-3"><p class="text-xs text-gray-600 uppercase tracking-wide">Interview readiness</p><p class="text-lg font-semibold text-[var(--mn-mission-blue-dark)]">${row.interview_readiness == null ? '— / 5' : `${Number(row.interview_readiness)} / 5`}</p></div><div class="bg-[#f8fafc] border border-gray-200 rounded-lg p-3"><p class="text-xs text-gray-600 uppercase tracking-wide">Course status</p><p class="text-lg font-semibold text-[var(--mn-mission-blue-dark)]">${row.m360_course_complete ? 'Complete' : 'In progress'}</p></div></div><p class="text-xs text-gray-600 mt-3">M360 is a separate career-readiness course record. It appears on the student transcript but is not technical-module credit.</p></section>`
    : '';
  // Admin completion override (public.admin_set_module_override RPC): the
  // one durable, formula-independent way to mark a module complete for a
  // student. Unlike backfilling detail flags or a synthetic lab_attempts row
  // (fragile — silently breaks whenever student_verified_module_progress's
  // formula is next tightened, see the 2026-09-23 migration), this always
  // reads complete everywhere — nav rail, module cards, sequential gating,
  // this roster — because student_verified_module_progress ORs it in ahead
  // of every other condition.
  // List every module in the student's program, not only those with a
  // module_progress row: a module the student has never opened (or cannot
  // open yet, because the one before it is locked) has no row, and without a
  // line here an admin could not override it. admin_set_module_override()
  // upserts, so it creates the row. Placeholders read "Not Started".
  const detailProgram = PROGRAMS.find((p) => p.slug === TRACK_CODE_TO_PROGRAM_SLUG[row.track_code]);
  const recordedModuleKeys = new Set(moduleRows.map((m) => m.module_key));
  const allModuleRows = moduleRows.concat(Object.keys((detailProgram && detailProgram.modules) || {})
    .filter((key) => !recordedModuleKeys.has(key))
    .map((key) => ({ module_key: key, state: 'not_started', percent: null, admin_override: false })));
  const moduleSection = allModuleRows.length === 0
    ? `<p class="text-sm text-gray-600">No module progress recorded.</p>`
    : `${overrideEvents ? '' : '<p role="alert" class="text-sm text-red-800 mb-2">Override history could not be loaded.</p>'}<div class="overflow-x-auto">
         <table class="w-full border-collapse text-sm">
           <thead>
             <tr class="border-b border-gray-200">
               <th class="text-left px-4 py-2 text-xs font-semibold text-gray-600 uppercase tracking-wide">Module</th>
               <th class="text-left px-4 py-2 text-xs font-semibold text-gray-600 uppercase tracking-wide">Status</th>
               <th class="text-left px-4 py-2 text-xs font-semibold text-gray-600 uppercase tracking-wide">Percent</th>
               <th class="text-left px-4 py-2 text-xs font-semibold text-gray-600 uppercase tracking-wide">Admin override</th>
             </tr>
           </thead>
           <tbody>
             ${allModuleRows.slice().sort((a, b) => (adminModuleOrder(row.track_code, a.module_key) - adminModuleOrder(row.track_code, b.module_key)) || String(a.module_key).localeCompare(String(b.module_key))).map((m) => `
               <tr class="border-b border-gray-100">
                 <td class="px-4 py-2 text-gray-900">${esc(adminModuleLabel(row.track_code, m.module_key))}${canOverrideModules ? overrideHistoryHtml((overrideEvents || []).filter((e) => e.module_key === m.module_key)) : ''}</td>
                 <td class="px-4 py-2">${adminModuleStatusHtml(m, labRows)}${m.admin_override ? ' <span class="text-xs font-semibold text-amber-700">(admin override)</span>' : ''}${m.admin_override && canOverrideModules ? currentOverrideReasonHtml((overrideEvents || []).filter((e) => e.module_key === m.module_key)) : ''}</td>
                 <td class="px-4 py-2 text-gray-600">${m.percent === null || m.percent === undefined || m.percent === '' ? '—' : `${esc(m.percent)}%`}</td>
                 <td class="px-4 py-2">
                   ${!canOverrideModules ? '<span class="text-xs text-gray-600" title="Only a global administrator can override module completion">—</span>' : `<button type="button"
                     data-admin-module-override
                     data-user-id="${esc(row.user_id)}"
                     data-track-code="${esc(row.track_code)}"
                     data-student-id="${esc(row.student_id)}"
                     data-module-key="${esc(m.module_key)}"
                     data-override-value="${m.admin_override ? 'false' : 'true'}"
                     class="text-xs font-semibold px-2.5 py-1.5 rounded-lg border cursor-pointer ${m.admin_override ? 'bg-white border-gray-300 text-gray-600 hover:border-gray-400' : 'bg-[var(--mn-mission-blue)] border-[var(--mn-mission-blue-dark)] text-white hover:bg-[var(--mn-mission-blue-dark)]'}">
                     ${m.admin_override ? 'Remove override' : 'Mark complete (override)'}
                   </button>`}
                 </td>
               </tr>`).join('')}
           </tbody>
         </table>
       </div>`;

  // A student can retry a lab, so lab_attempts legitimately holds more than
  // one row per lab_key — each a real attempt, not a duplicate. Sorting
  // groups a lab's attempts together; numbering them (oldest first) makes
  // that repetition read as attempt history instead of looking like an error.
  const labAttemptCounts = new Map();
  labRows.forEach((l) => labAttemptCounts.set(l.lab_key, (labAttemptCounts.get(l.lab_key) || 0) + 1));
  const labAttemptIndex = new Map();
  const labSection = labRows.length === 0
    ? `<p class="text-sm text-gray-600">No lab attempts recorded.</p>`
    : `<div class="overflow-x-auto">
         <table class="w-full border-collapse text-sm">
           <thead>
             <tr class="border-b border-gray-200">
               <th class="text-left px-4 py-2 text-xs font-semibold text-gray-600 uppercase tracking-wide">Lab</th>
               <th class="text-left px-4 py-2 text-xs font-semibold text-gray-600 uppercase tracking-wide">Status</th>
               <th class="text-left px-4 py-2 text-xs font-semibold text-gray-600 uppercase tracking-wide">Score</th>
               <th class="text-left px-4 py-2 text-xs font-semibold text-gray-600 uppercase tracking-wide">Submitted</th>
             </tr>
           </thead>
           <tbody>
             ${labRows.slice()
               // Module display order first (its-10 is Module 2), then lab key, so
               // a lab's attempts stay together, oldest first, for the numbering below.
               .sort((a, b) => (adminGradingLabMeta({ lab_key: a.lab_key, track_code: row.track_code }).number - adminGradingLabMeta({ lab_key: b.lab_key, track_code: row.track_code }).number)
                 || String(a.lab_key).localeCompare(String(b.lab_key)) || new Date(a.started_at || a.completed_at || 0) - new Date(b.started_at || b.completed_at || 0))
               .map((l) => {
                 const attemptNumber = (labAttemptIndex.get(l.lab_key) || 0) + 1;
                 labAttemptIndex.set(l.lab_key, attemptNumber);
                 const attemptLabel = labAttemptCounts.get(l.lab_key) > 1 ? ` <span class="text-xs text-gray-600">(Attempt ${attemptNumber} of ${labAttemptCounts.get(l.lab_key)})</span>` : '';
                 return `
               <tr class="border-b border-gray-100">
                 <td class="px-4 py-2 text-gray-900">${esc(adminLabLabel(l.lab_key, row.track_code))}${attemptLabel}</td>
                 ${adminLabRecordCells(l, labRows, row)}
               </tr>`;
               }).join('')}
           </tbody>
         </table>
       </div>`;

  const capstoneSection = capstoneRows.length === 0
    ? `<p class="text-sm text-gray-600">No capstone stages submitted.</p>`
    : `<div class="overflow-x-auto">
         <table class="w-full border-collapse text-sm">
           <thead>
             <tr class="border-b border-gray-200">
               <th class="text-left px-4 py-2 text-xs font-semibold text-gray-600 uppercase tracking-wide">Stage</th>
               <th class="text-left px-4 py-2 text-xs font-semibold text-gray-600 uppercase tracking-wide">Score</th>
               <th class="text-left px-4 py-2 text-xs font-semibold text-gray-600 uppercase tracking-wide">Submitted</th>
             </tr>
           </thead>
           <tbody>
             ${capstoneRows.map((c) => `
               <tr class="border-b border-gray-100">
                 <td class="px-4 py-2 text-gray-900">Stage ${c.stage}${c.answers && c.answers.withdrawn === true ? ` · ${CAPSTONE_WITHDRAWN_LABEL}` : ''}</td>
                 <td class="px-4 py-2 text-gray-600">${adminScore(c.score)}</td>
                 <td class="px-4 py-2 text-gray-600">${adminDate(c.submitted_at)}</td>
               </tr>`).join('')}
           </tbody>
         </table>
       </div>`;

  const studentProgram = PROGRAMS.find((p) => p.slug === TRACK_CODE_TO_PROGRAM_SLUG[row.track_code]);
  const studentCapstoneInfo = studentProgram ? resolveCapstoneModule(studentProgram) : null;
  const isSocCapstoneStudent = studentCapstoneInfo && studentCapstoneInfo.moduleKey === 'soc-12';
  const scorecardDimensions = [
    ['Overall', scorecardRow && scorecardRow.overall_score],
    ['Investigation', scorecardRow && scorecardRow.investigation_accuracy],
    ['Detection', scorecardRow && scorecardRow.detection_score],
    ['Threat Hunting', scorecardRow && scorecardRow.threat_hunting_score],
    ['Incident Response', scorecardRow && scorecardRow.incident_response_score],
    ['Vulnerability', scorecardRow && scorecardRow.vulnerability_score],
    ['Reporting', scorecardRow && scorecardRow.reporting_score],
  ];
  const passingCapstoneRow = capstonePassRow(capstoneRows);
  const genericBreakdown = passingCapstoneRow && passingCapstoneRow.answers && passingCapstoneRow.answers.breakdown
    ? Object.entries(passingCapstoneRow.answers.breakdown).map(([key, value]) => [ITS12_BREAKDOWN_LABELS[key] || key, value])
    : [];
  const scorecardSection = isSocCapstoneStudent
    ? (!scorecardRow ? '' : `<div class="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
         ${scorecardDimensions.map(([label, value]) => `
           <div class="bg-gray-50 border border-gray-200 rounded-lg p-3">
             <p class="text-xs text-gray-600 uppercase tracking-wide">${esc(label)}</p>
             <p class="text-lg font-semibold text-[var(--mn-mission-blue-dark)]">${adminScore(value)}</p>
           </div>`).join('')}
       </div>`)
    : (genericBreakdown.length === 0 ? '' : `<div class="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
         ${genericBreakdown.map(([label, value]) => `
           <div class="bg-gray-50 border border-gray-200 rounded-lg p-3">
             <p class="text-xs text-gray-600 uppercase tracking-wide">${esc(label)}</p>
             <p class="text-lg font-semibold text-[var(--mn-mission-blue-dark)]">${adminScore(value)}</p>
           </div>`).join('')}
       </div>`);
  // The capstone's own newest artifact (not another lab's).
  // A Help Desk capstone never falls back to another lab's artifact (SOC keeps its fallback).
  const capstoneOwnArtifact = artifactRows.find((a) => studentCapstoneInfo && a.lab_key === studentCapstoneInfo.labKey) || null;
  const capstoneArtifact = capstoneOwnArtifact || (studentCapstoneInfo && labTakesOfficialGrade(studentCapstoneInfo.labKey) ? null : artifactRows[0] || null);
  const capstoneReview = capstoneArtifact ? reviewRows.find((review) => review.artifact_id === capstoneArtifact.id) : null;
  // Help Desk: the banner follows the roster. mergeProvisionalCompletion (admin
  // only) marks a row only when every other completion requirement is met and
  // the passing capstone has no evaluator review yet, so the two always agree.
  // Instructors never get that mark, so they never see the banner.
  const provisionalStudent = !!(canOverrideModules && row.provisionalCompletion === true
    && studentCapstoneInfo && labTakesOfficialGrade(studentCapstoneInfo.labKey) && passingCapstoneRow
    && !(capstoneReview && ['approved', 'changes_requested'].includes(capstoneReview.review_status)));
  const provisionalBanner = provisionalStudent
    ? `<p class="mt-4 rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900" data-provisional-completion><strong>${esc(PROVISIONAL_COMPLETION_LABEL)}.</strong> The instructor approved a passing capstone. Review the complete record and save the review below; completion is final only after that.</p>`
    : '';
  const reviewSection = !capstoneArtifact
    ? `${provisionalBanner}<p class="text-sm text-gray-600 mt-4">No durable capstone artifact is available for review yet.${provisionalStudent ? ' It is written the next time the student opens Module 12.' : ''}</p>`
    : provisionalBanner + `<form data-capstone-review-form data-artifact-id="${esc(capstoneArtifact.id)}" data-review-id="${esc(capstoneReview ? capstoneReview.id : '')}" data-student-id="${esc(row.student_id)}" class="mt-5 border border-[#fed7aa] bg-[#fff7ed] rounded-xl p-4">
         <p class="text-sm font-semibold text-[#9a3412]">Optional faculty review · latest submitted capstone artifact</p>
         <p class="text-xs text-gray-600 mt-1">Artifact ${esc(capstoneArtifact.id)} · submitted ${adminDate(capstoneArtifact.submitted_at)} · SHA-256 ${esc(capstoneArtifact.content_sha256 || 'pending')}</p>
         <div class="grid sm:grid-cols-2 gap-3 mt-3"><label class="text-xs font-semibold text-gray-600">Review status<select name="review_status" class="mt-1 block w-full border border-gray-300 rounded px-2 py-1.5"><option value="pending" ${capstoneReview && capstoneReview.review_status === 'pending' ? 'selected' : ''}>Pending</option><option value="approved" ${capstoneReview && capstoneReview.review_status === 'approved' ? 'selected' : ''}>Approved</option><option value="changes_requested" ${capstoneReview && capstoneReview.review_status === 'changes_requested' ? 'selected' : ''}>Changes requested</option></select></label><label class="text-xs font-semibold text-gray-600">Official outcome<select name="official_outcome" class="mt-1 block w-full border border-gray-300 rounded px-2 py-1.5"><option value="approved" ${capstoneReview && capstoneReview.official_outcome === 'approved' ? 'selected' : ''}>Approved</option><option value="approved_with_notes" ${capstoneReview && capstoneReview.official_outcome === 'approved_with_notes' ? 'selected' : ''}>Approved with notes</option></select></label></div>
         <label class="block text-xs font-semibold text-gray-600 mt-3">Reviewer notes<textarea name="reviewer_notes" class="mt-1 block w-full border border-gray-300 rounded px-2 py-1.5" rows="3">${esc(capstoneReview ? capstoneReview.reviewer_notes || '' : '')}</textarea></label>
         <div class="flex items-center gap-3 mt-3"><button type="submit" class="text-xs font-semibold bg-[var(--mn-mission-blue)] hover:bg-[var(--mn-mission-blue-dark)] text-white px-3 py-2 rounded-lg">Save review</button><span data-review-status class="text-xs text-gray-600"></span></div>
       </form>`;

  const reviewFlagSection = reviewFlagReasons.length === 0 ? '' : `
    <div class="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6">
      <p class="text-sm font-semibold text-amber-800 mb-1">Flagged for review — unusually fast completion</p>
      <ul class="text-xs text-amber-700 list-disc pl-4 space-y-0.5 mb-2">
        ${reviewFlagReasons.map((r) => `<li>${esc(r)}</li>`).join('')}
      </ul>
      <p class="text-xs text-amber-700">This is a heuristic, not proof of misconduct — a fast completion can also mean the student already knew the material, reviewed it in an earlier session before this one, or has multiple tabs/devices open. Verify with the student before taking any action.</p>
    </div>`;

  return `
    <div class="bg-white border border-gray-200 rounded-xl p-6">
      ${reviewFlagSection}
      <div class="mb-6 pb-4 border-b border-gray-100 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p class="font-mono text-sm text-gray-900">${esc(row.student_id)}${accountNameHtml(row)}</p>
          ${canEditName ? `<button type="button" data-edit-name="${esc(row.student_id)}" aria-expanded="false" class="mt-1 text-xs font-semibold text-[var(--mn-mission-blue-dark)] hover:underline cursor-pointer">Edit name</button>
          <form data-edit-name-form="${esc(row.student_id)}" hidden class="mt-2 flex flex-wrap items-end gap-2">
            <label class="text-xs font-semibold text-gray-600">First name
              <input type="text" name="first" required maxlength="80" autocomplete="off" value="${esc((accountNameParts(row) || {}).first_name || '')}" class="block mt-1 w-40 border border-gray-200 rounded-lg px-2 py-1.5 text-sm font-normal text-gray-900" />
            </label>
            <label class="text-xs font-semibold text-gray-600">Last name
              <input type="text" name="last" required maxlength="80" autocomplete="off" value="${esc((accountNameParts(row) || {}).last_name || '')}" class="block mt-1 w-40 border border-gray-200 rounded-lg px-2 py-1.5 text-sm font-normal text-gray-900" />
            </label>
            <button type="submit" class="bg-[var(--mn-mission-blue)] hover:bg-[var(--mn-mission-blue-dark)] text-white font-semibold px-3 py-1.5 rounded-lg text-xs cursor-pointer">Save</button>
            <button type="button" data-edit-name-cancel class="text-xs font-semibold text-gray-600 hover:underline cursor-pointer">Cancel</button>
            <span data-edit-name-status class="basis-full text-xs text-gray-600" role="status"></span>
          </form>` : ''}
          <p class="text-xs text-gray-600 mt-1">${esc(row.program_slug || row.track_code)} · ${row.modules_complete}/${row.modules_total} modules · ${row.percent_complete}% complete</p>
        </div>
        <div class="flex flex-wrap gap-2">
          <button type="button" data-transcript-pdf="${esc(row.student_id)}" class="text-xs font-semibold bg-[var(--mn-mission-blue)] hover:bg-[var(--mn-mission-blue-dark)] text-white px-3 py-2 rounded-lg whitespace-nowrap cursor-pointer" title="Individual academic transcript (Workstream B2)">Download Transcript (PDF)</button>
          <button type="button" data-evidence-pdf="${esc(row.student_id)}" class="text-xs font-semibold bg-white border border-gray-200 text-[var(--mn-mission-blue-dark)] hover:border-[var(--mn-mission-blue-dark)] px-3 py-2 rounded-lg whitespace-nowrap cursor-pointer" title="Supporting evidence record — labs, rubric breakdown, capstone (Workstream B3)">Download Evidence Record (PDF)</button>
        </div>
      </div>
      <h3 class="text-base font-semibold text-[var(--mn-mission-blue-dark)] mb-3">Modules</h3>
      ${moduleSection}
      ${capstoneGateSection}
      <h3 class="text-base font-semibold text-[var(--mn-mission-blue-dark)] mt-8 mb-3">Labs</h3>
      ${labSection}
      <h3 class="text-base font-semibold text-[var(--mn-mission-blue-dark)] mt-8 mb-3">Capstone</h3>
      ${capstoneSection}
      ${scorecardSection}
      ${reviewSection}
      ${m360Detail}
    </div>`;
}

window.addEventListener('hashchange', render);
window.addEventListener('message', dispatchModuleLabMessage);
document.addEventListener('DOMContentLoaded', render);
document.addEventListener('DOMContentLoaded', wireIdleSignOut);
