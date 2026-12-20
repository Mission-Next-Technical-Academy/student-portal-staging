/* Optional SOC Learn It practice questions.
 * These banks are formative only: answers are checked in the browser, never
 * saved as a grade or completion signal, and never affect a module gate.
 */
const SocFormativePractice = (() => {
  'use strict';

  const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));

  function render(moduleKey, banks) {
    const concepts = (banks || []).filter((bank) => Array.isArray(bank.questions) && bank.questions.length);
    const count = concepts.reduce((total, bank) => total + bank.questions.length, 0);
    if (!count) return '';
    return `<section id="soc-${esc(moduleKey)}-formative-practice" class="soc-formative-practice mt-6 rounded-xl border border-blue-200 bg-blue-50/50 p-4" aria-label="Ungraded Learn It practice">
      <details>
        <summary class="cursor-pointer font-semibold text-[var(--mn-mission-blue-dark)]">Practice questions · ${count} ungraded questions</summary>
        <p class="mt-2 text-sm text-gray-700">Use these questions to practice the ideas in Learn It. Your answers are not graded, saved as an assignment, or used to unlock anything.</p>
        <div class="mt-4 space-y-5">${concepts.map((bank, bankIndex) => `<section aria-labelledby="soc-${esc(moduleKey)}-practice-concept-${bankIndex}"><h4 id="soc-${esc(moduleKey)}-practice-concept-${bankIndex}" class="mb-2 font-semibold text-gray-900">${esc(bank.conceptTitle || `Concept ${bankIndex + 1}`)}</h4><div class="space-y-4">${bank.questions.map((question, questionIndex) => {
          const options = (question.options || []).map((option, optionIndex) => typeof option === 'string'
            ? { id: String(optionIndex), text: option }
            : { id: String(option?.id ?? optionIndex), text: option?.text ?? '' });
          const questionId = String(question.id || `${moduleKey}-${bankIndex}-${questionIndex}`);
          const correctId = String(question.correctId ?? question.correctAnswerId ?? '');
          const correctOption = options.find((option) => option.id === correctId);
          const feedbackCorrect = question.feedbackCorrect || question.explanation || 'Review the lesson idea and try another answer.';
          const feedbackIncorrect = question.feedbackIncorrect || question.explanation || 'Review the lesson idea, then change your answer and check again.';
          return `<fieldset class="soc-formative-question rounded-lg border border-gray-200 bg-white p-3" data-soc-formative-question data-correct-id="${esc(correctId)}" data-feedback-correct="${esc(feedbackCorrect)}" data-feedback-incorrect="${esc(feedbackIncorrect)}" data-correct-text="${esc(correctOption?.text || '')}"><legend class="px-1 text-sm font-medium text-gray-900">${questionIndex + 1}. ${esc(question.prompt || '')}</legend><div class="mt-2 space-y-2">${options.map((option, optionIndex) => `<label class="flex cursor-pointer items-start gap-2 rounded-md p-2 text-sm text-gray-800 hover:bg-gray-50"><input class="mt-0.5" type="radio" name="soc-${esc(moduleKey)}-${esc(questionId)}" value="${esc(option.id)}" data-soc-formative-answer><span>${esc(option.text)}</span></label>`).join('')}</div><div class="mt-2 flex items-center gap-3"><button type="button" class="rounded-lg bg-[var(--mn-mission-blue)] px-3 py-1.5 text-sm font-semibold text-white hover:bg-[var(--mn-mission-blue-dark)]" data-soc-formative-check>Check answer</button><p class="text-sm text-gray-700" data-soc-formative-feedback role="status" aria-live="polite" aria-atomic="true"></p></div></fieldset>`;
        }).join('')}</div></section>`).join('')}</div>
      </details>
    </section>`;
  }

  if (typeof document !== 'undefined') {
    document.addEventListener('change', (event) => {
      const answer = event.target.closest?.('[data-soc-formative-answer]');
      if (!answer) return;
      const question = answer.closest('[data-soc-formative-question]');
      const feedback = question?.querySelector('[data-soc-formative-feedback]');
      if (feedback) feedback.textContent = '';
    });
    document.addEventListener('click', (event) => {
      const button = event.target.closest?.('[data-soc-formative-check]');
      if (!button) return;
      const question = button.closest('[data-soc-formative-question]');
      if (!question) return;
      const feedback = question.querySelector('[data-soc-formative-feedback]');
      const selected = question.querySelector('[data-soc-formative-answer]:checked');
      if (!selected) {
        if (feedback) feedback.textContent = 'Choose an answer first.';
        question.querySelector('[data-soc-formative-answer]')?.focus();
        return;
      }
      if (selected.value === question.dataset.correctId) {
        feedback.textContent = `That's right. ${question.dataset.feedbackCorrect}`;
      } else {
        feedback.textContent = `Not quite. The best answer is: ${question.dataset.correctText}. ${question.dataset.feedbackIncorrect}`;
      }
    });
  }

  return { render };
})();
