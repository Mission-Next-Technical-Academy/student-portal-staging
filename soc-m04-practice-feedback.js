// Instant feedback for the guided case.
const SocVerdictCoach = (() => {
  'use strict';

  const MIN_RATIONALE = 25;
  const list = (value) => Array.isArray(value) ? value : [];
  const mentions = (text, token) => typeof text === 'string' && typeof token === 'string' && token.length > 0
    && text.toLowerCase().includes(token.toLowerCase());
  function evaluateVerdict(truth, indicatorId, entry) {
    const expected = truth?.indicatorDecisions?.[indicatorId];
    const refs = list(truth?.indicatorEvidence?.[indicatorId]);
    const decidable = Boolean(expected) && expected !== 'unknown';
    const decision = entry && typeof entry.decision === 'string' ? entry.decision : '';
    const rationale = entry && typeof entry.rationale === 'string' ? entry.rationale.trim() : '';
    if (!expected || !['malicious', 'benign', 'unknown'].includes(decision)) return { id: indicatorId, expected, decision, verdict: 'missing', reasoning: false, cites: false, decidable };
    const cites = refs.some((token) => mentions(rationale, token));
    const documented = rationale.length >= MIN_RATIONALE && (!decidable || cites);
    if (decision === expected) return { id: indicatorId, expected, decision, verdict: 'correct', reasoning: documented, cites, decidable };
    if (decision === 'unknown') return { id: indicatorId, expected, decision, verdict: 'undecided', reasoning: documented, cites, decidable };
    return { id: indicatorId, expected, decision, verdict: 'contradicted', reasoning: false, cites, decidable };
  }

  return Object.freeze({ evaluateVerdict });
})();
