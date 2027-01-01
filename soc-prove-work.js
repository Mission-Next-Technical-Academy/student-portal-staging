/* SOC Prove It: a student's browser submits work, never a score (2026-12-31,
 * docs/workstreams/SOC_SERVER_ONLY_SCORING_SPRINT.md). The database scores the
 * work as a staff-only recommendation. This file removes the scores that
 * earlier versions of Modules 1-12 saved in the student's own draft.
 *
 * Only pass it Prove It records. Quizzes, knowledge checks and practice labs
 * keep their scores. */
const SocProveWork = (() => {
  'use strict';

  // lab_attempts.scoring_engine_version for work the database scores. Rows with
  // 'portal-client-scorer-v1' carry a score calculated in the student's browser.
  const ENGINE_VERSION = 'prove-engine-v1';

  const SCORE_FIELDS = Object.freeze(['score', 'bestScore', 'breakdown', 'feedback', 'assessmentScore']);
  // What a saved review payload may keep: which submission it was, and the
  // student's own work. Everything else in it came from the scorer.
  const REVIEW_KEEP = Object.freeze(['caseId', 'scenarioId', 'revision', 'attemptNumber', 'submittedAt', 'intelligenceVerdicts', 'responseReview']);
  const VERDICT_KEEP = Object.freeze(['indicatorId', 'value', 'type', 'origin', 'decision', 'rationale', 'recordedAt']);

  const isRecord = (value) => Boolean(value) && typeof value === 'object' && !Array.isArray(value);
  const pick = (source, keys) => Object.fromEntries(keys.filter((key) => source[key] !== undefined).map((key) => [key, source[key]]));
  // Empty defaults (0, null, []) are removed too, but do not count as a change.
  const holdsScore = (value) => (Array.isArray(value) ? value.length > 0 : Boolean(value));

  function cleanReview(payload) {
    const kept = pick(payload, REVIEW_KEEP);
    if (Array.isArray(kept.intelligenceVerdicts)) kept.intelligenceVerdicts = kept.intelligenceVerdicts.filter(isRecord).map((verdict) => pick(verdict, VERDICT_KEEP));
    return kept;
  }

  // Removes the scores from one saved Prove It record and the ticket inside it,
  // in place. Returns true if a saved score was removed, so the caller saves.
  function stripDraft(record) {
    if (!isRecord(record)) return false;
    let changed = false;
    SCORE_FIELDS.forEach((key) => {
      if (!(key in record)) return;
      if (holdsScore(record[key])) changed = true;
      delete record[key];
    });
    if (isRecord(record.reviewPayload)) {
      const kept = cleanReview(record.reviewPayload);
      if (JSON.stringify(kept) !== JSON.stringify(record.reviewPayload)) changed = true;
      record.reviewPayload = kept;
    }
    if (stripDraft(record.caseRecord)) changed = true;
    // Module 5 keeps a copy of every submission: a review payload plus its ticket.
    if (Array.isArray(record.assessmentAttempts)) {
      const cleaned = record.assessmentAttempts.filter(isRecord).map((attempt) => {
        const kept = cleanReview(attempt);
        if (isRecord(attempt.caseRecord)) {
          kept.caseRecord = JSON.parse(JSON.stringify(attempt.caseRecord));
          stripDraft(kept.caseRecord);
        }
        return kept;
      });
      if (JSON.stringify(cleaned) !== JSON.stringify(record.assessmentAttempts)) changed = true;
      record.assessmentAttempts = cleaned;
    }
    return changed;
  }

  // A copy of a console's saved state, for the submission. LabRuntime puts
  // score: 0 in every new draft, so those placeholders are dropped as well.
  function copyWork(state) {
    const copy = JSON.parse(JSON.stringify(state));
    SCORE_FIELDS.forEach((key) => { delete copy[key]; });
    return copy;
  }

  return Object.freeze({ ENGINE_VERSION, stripDraft, copyWork });
})();
