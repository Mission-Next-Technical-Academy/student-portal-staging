// Shared learner experience for SOC lesson knowledge checks (M02-M06, M08).
// Same behaviour as the Module 1 fix (#262): a changed answer clears that
// question's stale verdict ("Changed, not checked yet"), the button reads
// "Check again" after the first check, "Try again" clears an unpassed
// lesson's answers and check, and a failed save shows a visible note.
// It never touches pass marks, completion gating or server evidence: each
// module still decides what "passed" means and passes it in.
const SocKnowledgeCheck = (() => {
  let saveFailed = false;
  const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const answersOf = (work) => (work && work.answers) || {};
  const hasCheck = (work) => Boolean(work && work.checkedAnswers && typeof work.checkedAnswers === 'object');
  const changed = (work, key) => hasCheck(work) && String(work.checkedAnswers[key]) !== String(answersOf(work)[key]);
  const anyChanged = (work, keys) => hasCheck(work) && keys.some((key) => changed(work, key));
  const indexKeys = (questions) => (questions || []).map((_, index) => String(index));

  // results: [{ key, ok, text }], one per question, from the check the learner just ran.
  function record(work, results, summary) {
    work.checkedAnswers = { ...answersOf(work) };
    work.qFeedback = {};
    results.forEach((item) => { work.qFeedback[item.key] = { ok: item.ok === true, text: String(item.text || '') }; });
    work.checkSummary = String(summary || '');
    work.feedback = [];
  }

  function slotInner(work, key) {
    if (!hasCheck(work)) return '';
    if (changed(work, key)) {
      return '<div class="soc-kc-feedback is-pending" role="status"><i class="ri-edit-line" aria-hidden="true"></i><span>Changed, not checked yet. Press Check again to see if this answer is right.</span></div>';
    }
    const item = work.qFeedback && work.qFeedback[key];
    if (!item) return '';
    return `<div class="soc-kc-feedback ${item.ok ? 'is-correct' : 'is-incorrect'}"><i class="${item.ok ? 'ri-check-line' : 'ri-close-line'}" aria-hidden="true"></i><span>${esc(item.text)}</span></div>`;
  }
  const slotHtml = (work, lessonId, key) => `<div class="soc-kc-slot" data-soc-kc-slot="${esc(lessonId)}|${esc(key)}">${slotInner(work, key)}</div>`;

  function summaryInner(work, keys, opts = {}) {
    let html = '';
    if (hasCheck(work)) {
      if (anyChanged(work, keys)) html = '<p class="soc-kc-summary is-pending" role="status">You changed an answer. <strong>Press Check again</strong> to update your result.</p>';
      else if (work.checkSummary) html = `<p class="soc-kc-summary ${opts.passed ? 'is-pass' : 'is-hint'}" role="status">${esc(work.checkSummary)}</p>`;
    }
    // Notices (missing answers, task messages, and states saved before this
    // change) keep their original paragraph and class.
    if (Array.isArray(work.feedback) && work.feedback.length) {
      const cls = opts.noticeClass ? `${opts.noticeClass} ${opts.noticePassed ? 'is-pass' : 'is-hint'}` : 'soc-kc-summary is-hint';
      html += `<p class="${esc(cls)}" role="status">${esc(work.feedback.join(' '))}</p>`;
    }
    return html;
  }
  const summaryHtml = (work, lessonId, keys, opts) => `<div class="soc-kc-summary-slot" data-soc-kc-summary="${esc(lessonId)}">${summaryInner(work, keys, opts)}</div>`;

  // opts: lessonId, checkAttr (full attribute text), checkClass, firstLabel,
  // canRetry (module says the check is not passed), showCheck (default true)
  function actionsHtml(work, opts) {
    const again = hasCheck(work);
    const check = opts.showCheck === false ? '' : `<button type="button" class="${esc(opts.checkClass || '')}" ${opts.checkAttr}>${again ? 'Check again' : esc(opts.firstLabel)}</button>`;
    const retry = opts.canRetry ? `<button type="button" class="${esc(opts.checkClass || '')} soc-kc-retry" data-soc-kc-retry="${esc(opts.lessonId)}">Try again</button>` : '';
    return `<div class="soc-kc-actions">${check}${retry}</div><p class="soc-kc-save-note" role="alert" data-soc-kc-save-note ${saveFailed ? '' : 'hidden'}>Your answers could not be saved to your account yet. They are kept in this browser; stay on this page and try again.</p>`;
  }

  // Try again: clears the answers and last check, only while not passed.
  function retry(work, passed) {
    if (passed) return false;
    work.answers = {};
    work.checked = false;
    work.feedback = [];
    delete work.checkedAnswers;
    delete work.qFeedback;
    delete work.checkSummary;
    return true;
  }

  // Update one question and the summary in place (no re-render, so focus and
  // scroll stay where the learner is).
  function refresh(rootEl, lessonId, work, keys, opts) {
    if (!rootEl || typeof rootEl.querySelector !== 'function') return;
    keys.forEach((key) => {
      const el = rootEl.querySelector(`[data-soc-kc-slot="${lessonId}|${key}"]`);
      if (el) el.innerHTML = slotInner(work, key);
    });
    const summary = rootEl.querySelector(`[data-soc-kc-summary="${lessonId}"]`);
    if (summary) summary.innerHTML = summaryInner(work, keys, opts);
  }

  // Pass as the saveCaseState options so a failed server write is shown.
  const saveOptions = () => ({
    onResult: (ok) => {
      saveFailed = ok === false;
      if (typeof document !== 'undefined') document.querySelectorAll('[data-soc-kc-save-note]').forEach((el) => { el.hidden = !saveFailed; });
    },
  });

  return { hasCheck, changed, anyChanged, indexKeys, record, slotHtml, summaryHtml, actionsHtml, retry, refresh, saveOptions };
})();
