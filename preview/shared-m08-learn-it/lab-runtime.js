/* Shared, local-only state helpers for isolated course labs.
 *
 * Labs keep their own storage record so resetting one exercise cannot erase
 * course progress or another module's work. The identifier is a stable hash of
 * the local demo account; the account value itself is never written to the lab
 * record or synthetic telemetry.
 */

const LabRuntime = (() => {
  const PREFIX = 'mnt-portal.lab-state.v1';
  const CASE_STATE_DEBOUNCE_MS = 300;
  const pendingCaseStateWrites = new Map();
  // Saves this session wrote into the profile copy before the server
  // confirmed them: '<marker key>@<savedAt>'. A confirmed write removes its own.
  const unconfirmedCaseStates = new Set();
  let caseStateFlushListenersRegistered = false;

  function hashText(value) {
    let hash = 2166136261;
    for (let index = 0; index < value.length; index += 1) {
      hash ^= value.charCodeAt(index);
      hash = Math.imul(hash, 16777619);
    }
    return (hash >>> 0).toString(16).padStart(8, '0');
  }

  function anonymousStudentId(user) {
    const localIdentity = user && (user.email || user.username) ? (user.email || user.username) : 'local-learner';
    return `student-${hashText(`mission-next:${localIdentity}`)}`;
  }

  function storageKey(labId, user) {
    return `${PREFIX}.${labId}.${anonymousStudentId(user)}`;
  }

  function cloneDefaults(defaults) {
    if (!defaults || typeof defaults !== 'object') return {};
    try {
      return typeof structuredClone === 'function' ? structuredClone(defaults) : JSON.parse(JSON.stringify(defaults));
    } catch (_) {
      return JSON.parse(JSON.stringify(defaults));
    }
  }

  function freshState(labId, user, defaults) {
    return {
      anonymousStudentId: anonymousStudentId(user),
      labId,
      attempts: 0,
      selectedEvidence: [],
      notes: '',
      score: 0,
      bestScore: 0,
      flags: [],
      completed: false,
      ...cloneDefaults(defaults),
    };
  }

  function load(labId, user, defaults = {}) {
    const fresh = freshState(labId, user, defaults);
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey(labId, user)) || 'null');
      if (!saved || saved.labId !== labId || saved.anonymousStudentId !== fresh.anonymousStudentId) return fresh;
      return { ...fresh, ...saved };
    } catch (_) {
      return fresh;
    }
  }

  function save(labId, user, state) {
    localStorage.setItem(storageKey(labId, user), JSON.stringify(state));
    return state;
  }

  function reset(labId, user, defaults = {}) {
    const fresh = freshState(labId, user, defaults);
    localStorage.setItem(storageKey(labId, user), JSON.stringify(fresh));
    return fresh;
  }

  function stateMatchesFreshDefault(labId, user, state, defaults) {
    const { savedAt, ...rest } = state || {};
    return JSON.stringify(rest) === JSON.stringify(freshState(labId, user, defaults));
  }

  // Set when a case-state save is queued and cleared once the server confirms
  // it, so a reload can tell "this browser's last save never landed" apart
  // from "another device saved something newer".
  function unsyncedKey(labId, user) {
    return `${storageKey(labId, user)}.unsynced`;
  }

  // True while this browser's last case-state save for the lab hasn't been
  // confirmed by the server (the marker above). Reads only; changes nothing.
  function isCaseStateUnsynced(labId, user) {
    try { return localStorage.getItem(unsyncedKey(labId, user)) !== null; } catch (_) { return false; }
  }

  // options.onResult(ok) is optional: when this load sends the cached copy
  // to the server again (below), it hears that write's result, as
  // saveCaseState's onResult does. A load that sends nothing never calls it.
  function loadCaseState(labId, moduleKey, user, defaults = {}, options = {}) {
    const localState = load(labId, user, defaults);
    const moduleState = user && user.remoteCaseState && user.remoteCaseState[moduleKey];
    const remoteState = moduleState && typeof moduleState === 'object' && moduleState[labId]
      ? moduleState[labId]
      : (moduleState && moduleState.labId === labId ? moduleState : null);
    const remoteHasState = remoteState && typeof remoteState === 'object' && !Array.isArray(remoteState)
      && Object.keys(remoteState).length > 0;

    // Server state wins over the origin-scoped cache so another browser's
    // newer saved copy always hydrates. The cache remains useful for fast
    // synchronous rendering while the authenticated profile is loading.
    if (remoteHasState) {
      // Except when the tab reloaded or closed before the debounced write
      // landed: then this cache holds the newest work and the row is behind,
      // so keep it and send it again rather than discarding it.
      const unsyncedAt = localStorage.getItem(unsyncedKey(labId, user));
      if (unsyncedAt && localState.savedAt === unsyncedAt
        && (!remoteState.savedAt || unsyncedAt > remoteState.savedAt)) {
        return saveCaseState(labId, moduleKey, user, localState, { debounceMs: 1, onResult: options.onResult });
      }
      // This session's profile copy is written before the server confirms
      // it. While that write waits, runs or has failed, a redraw reads that
      // copy back: it proves nothing, so the marker stays (2026-12-16).
      if (!unconfirmedCaseStates.has(`${unsyncedKey(labId, user)}@${unsyncedAt}`)) localStorage.removeItem(unsyncedKey(labId, user));
      const hydratedState = { ...localState, ...remoteState };
      save(labId, user, hydratedState);
      return hydratedState;
    }
    // One-time migration: if this origin already has work and the shared row
    // does not yet contain this lab, copy it up instead of stranding it.
    if (!stateMatchesFreshDefault(labId, user, localState, defaults)) {
      saveCaseState(labId, moduleKey, user, localState, { debounceMs: 1, onResult: options.onResult });
    }
    return localState;
  }

  function pendingCaseStateKey(labId, moduleKey, user) {
    return `${storageKey(labId, user)}.${moduleKey}`;
  }

  // Server writes started by flushCaseStateWrite() and not yet settled, so
  // sign-out can wait for them (and their unsynced-marker cleanup).
  const inFlightCaseStateWrites = new Set();

  function flushCaseStateWrite(key) {
    const pending = pendingCaseStateWrites.get(key);
    if (!pending) return;
    if (pending.timer) clearTimeout(pending.timer);
    pendingCaseStateWrites.delete(key);
    const { savedAt } = pending.state;
    // One server write settles both duties: the unsynced marker (cleared only
    // on a confirmed save, B9) and each carried onResult callback. Only an
    // explicit true or false is a result; anything else is reported as
    // undefined, which callers must treat as "not known".
    const write = Promise.resolve(persistModuleCaseState(pending.user, pending.moduleKey, pending.labId, pending.state))
      .then((ok) => ok, () => false)
      .then((saved) => {
        const marker = unsyncedKey(pending.labId, pending.user);
        if (saved === true) unconfirmedCaseStates.delete(`${marker}@${savedAt}`);
        if (saved === true && localStorage.getItem(marker) === savedAt) localStorage.removeItem(marker);
        const result = saved === true || saved === false ? saved : undefined;
        // Report the write's result to every caller whose save this one carries.
        pending.onResult.forEach((callback) => {
          try { callback(result); } catch (err) { console.error('case_state onResult threw', err); }
        });
      })
      .catch(() => {})
      .then(() => { inFlightCaseStateWrites.delete(write); });
    inFlightCaseStateWrites.add(write);
  }

  // Resolves once every started write has settled and its marker is updated.
  function flushAllCaseStateWrites() {
    Array.from(pendingCaseStateWrites.keys()).forEach(flushCaseStateWrite);
    return Promise.all(Array.from(inFlightCaseStateWrites)).then(() => {});
  }

  // Sign-out: drop this student's cached lab answers so the next person on a
  // shared PC cannot read them. A lab whose unsynced marker is still set holds
  // work the server never received, so it and its marker are kept.
  function clearStudentLocalState(user) {
    const suffix = `.${anonymousStudentId(user)}`;
    const keys = [];
    for (let i = 0; i < localStorage.length; i += 1) keys.push(localStorage.key(i));
    // Only state routed through saveCaseState() carries savedAt; browser-only
    // labs (load/save) have no server copy, so they are left alone.
    const hasSavedAt = (k) => {
      try { const v = JSON.parse(localStorage.getItem(k)); return !!(v && typeof v === 'object' && v.savedAt); } catch (e) { return false; }
    };
    keys.filter((k) => k && k.startsWith(`${PREFIX}.`) && k.endsWith(suffix)
      && localStorage.getItem(`${k}.unsynced`) === null && hasSavedAt(k))
      .forEach((k) => localStorage.removeItem(k));
  }

  function registerCaseStateFlushListeners() {
    if (caseStateFlushListenersRegistered || typeof window === 'undefined' || typeof document === 'undefined') return;
    caseStateFlushListenersRegistered = true;
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) flushAllCaseStateWrites();
    });
    window.addEventListener('beforeunload', flushAllCaseStateWrites);
  }

  function saveCaseState(labId, moduleKey, user, state, options = {}) {
    state.savedAt = new Date().toISOString();
    save(labId, user, state);
    localStorage.setItem(unsyncedKey(labId, user), state.savedAt);
    unconfirmedCaseStates.add(`${unsyncedKey(labId, user)}@${state.savedAt}`);
    // loadCaseState() lets the server copy win. Keep this session's copy of
    // that row current now, or a reload before the debounced write lands
    // hands back the pre-save snapshot and silently discards the learner's
    // latest action.
    if (user && user.remoteCaseState && typeof user.remoteCaseState === 'object') {
      const moduleState = user.remoteCaseState[moduleKey];
      const labMap = moduleState && typeof moduleState === 'object' && !moduleState.labId ? moduleState : {};
      user.remoteCaseState = { ...user.remoteCaseState, [moduleKey]: { ...labMap, [labId]: state } };
    }
    registerCaseStateFlushListeners();

    const key = pendingCaseStateKey(labId, moduleKey, user);
    const existing = pendingCaseStateWrites.get(key);
    if (existing && existing.timer) clearTimeout(existing.timer);
    // options.onResult(ok) is optional. A newer save replaces a waiting one,
    // so it carries the waiting save's callbacks and reports to them too.
    const onResult = (existing ? existing.onResult : []).slice();
    if (typeof options.onResult === 'function') onResult.push(options.onResult);
    const pending = { user, moduleKey, labId, state, timer: null, onResult };
    pending.timer = setTimeout(() => flushCaseStateWrite(key), options.debounceMs || CASE_STATE_DEBOUNCE_MS);
    pendingCaseStateWrites.set(key, pending);
    return state;
  }

  function resetCaseState(labId, moduleKey, user, defaults = {}) {
    const fresh = reset(labId, user, defaults);
    return saveCaseState(labId, moduleKey, user, fresh, { debounceMs: 1 });
  }

  return { anonymousStudentId, load, save, reset, storageKey, loadCaseState, saveCaseState, resetCaseState, flushAllCaseStateWrites, clearStudentLocalState, isFreshState: stateMatchesFreshDefault, isCaseStateUnsynced };
})();

/* Shared mechanics for the knowledge checks used by SOC modules. Question
 * banks, selection rules, scoring, and pass thresholds stay in each module;
 * this only owns the identical transient attempt shape and retry reset. */
function createQuizAttempt(questionPool, options = {}) {
  const selection = selectQuizQuestions(questionPool, options);
  return {
    selectedQuestions: selection.selectedQuestions,
    questionsByAnswer: selection.questionsByAnswer,
    answers: {},
    scored: false,
    attempts: options.attempts || 0,
    score: 0,
    bestScore: options.bestScore || 0,
    feedback: [],
    passed: false,
  };
}

function resetQuizAttempt(previousState, questionPool, options = {}) {
  const { preserveScoredResult = false, ...selectionOptions } = options;
  const nextAttempt = createQuizAttempt(questionPool, {
    ...selectionOptions,
    attempts: previousState && previousState.attempts,
    bestScore: previousState && previousState.bestScore,
  });
  // Modules 02–04 historically retained the last scored result in memory
  // until the next submission, even though it was hidden by `scored: false`.
  // Preserve that state contract while sharing selection/reset mechanics.
  if (preserveScoredResult) {
    return {
      ...previousState,
      selectedQuestions: nextAttempt.selectedQuestions,
      questionsByAnswer: nextAttempt.questionsByAnswer,
      answers: {},
      scored: false,
    };
  }
  return nextAttempt;
}

/* Each module supplies its own state owner and presentation details. This
 * helper deliberately changes only the repeated DOM toggle mechanics. */
function wireReviewToggle({ button, sectionSelector, getReviewMode, setReviewMode, enabledLabel, disabledLabel, enabledIcon, disabledIcon }) {
  if (!button) return;
  button.addEventListener('click', () => {
    const isOpen = !getReviewMode();
    setReviewMode(isOpen);
    document.querySelectorAll(sectionSelector).forEach((details) => { details.open = isOpen; });
    button.setAttribute('aria-pressed', String(isOpen));
    const icon = button.querySelector('i');
    if (icon) icon.className = isOpen ? enabledIcon : disabledIcon;
    const label = button.querySelector('span');
    if (label) label.textContent = isOpen ? enabledLabel : disabledLabel;
  });
}

/* Shared score-section rendering for every module's independent-lab result
 * panel. Every module's score function already returns a named breakdown
 * (observation/analysis/decision/communication, or Module 12's own labeled
 * array) — this only makes that existing breakdown visible instead of a
 * flat number. See docs/workstreams/soc-analyst-track-reimagining/REBUILD_PLAN.md Phase 1b. */
const LAB_SCORE_SECTION_ORDER = ['observation', 'analysis', 'decision', 'communication'];
const LAB_SCORE_SECTION_LABELS = { observation: 'Observation', analysis: 'Analysis', decision: 'Decision', communication: 'Communication' };

function renderLabScoreSections(result) {
  if (!result || typeof result !== 'object') return '';
  const breakdown = result.breakdown;
  let sections = [];
  if (Array.isArray(breakdown)) {
    sections = breakdown
      .filter((item) => item && typeof item === 'object' && 'label' in item)
      .map((item) => ({ label: String(item.label), value: item.score }));
  } else if (breakdown && typeof breakdown === 'object') {
    sections = LAB_SCORE_SECTION_ORDER
      .filter((key) => key in breakdown)
      .map((key) => ({ label: LAB_SCORE_SECTION_LABELS[key], value: breakdown[key] }));
  }
  const feedback = Array.isArray(result.feedback) ? result.feedback.filter((item) => typeof item === 'string' && item.trim()) : [];
  if (!sections.length && !feedback.length) return '';
  const sectionsHtml = sections.length ? `<dl class="lab-score-sections grid grid-cols-2 sm:grid-cols-4 gap-2 mb-2">${sections.map((section) => `<div class="rounded-lg border border-gray-200 bg-white px-3 py-2 text-center"><dt class="text-xs text-gray-500">${esc(section.label)}</dt><dd class="text-lg font-semibold text-[#1e3a5f]">${esc(String(section.value))}</dd></div>`).join('')}</dl>` : '';
  const feedbackHtml = feedback.length ? `<ul class="lab-score-feedback list-disc space-y-1 pl-5 text-sm text-gray-600">${feedback.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>` : '';
  return `<div class="lab-score-breakdown mt-3 mb-1">${sectionsHtml}${feedbackHtml}</div>`;
}
