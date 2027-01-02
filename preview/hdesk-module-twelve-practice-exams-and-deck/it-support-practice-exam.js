/* The Module 12 (key its-12) practice exams (2027-01-02): one full-page screen
 * each, opened from the module's Resources. Practice only: not graded, not
 * recorded, in no gate and not on any count. An attempt is saved in this browser
 * (Sign Out removes it). Questions are in it-support-module-12-exams.js.
 *
 * In an attempt, `order` lists the items as shown (performance items first) and
 * `shown[i]` is item i's choices as shown: places for a multiple-choice item,
 * [rows, answers] for a performance item. A performance item's row i is right
 * with answer i. */
const HdPracticeExam = (() => {
  const HASH = '#/program/it-support/module/12';
  const SECONDS = 90 * 60;
  const INTRO = 'This is practice. It isn’t the A+ exam, and your score doesn’t predict your exam score. Use it to find what to study next.';
  const built = {};
  let user = null;
  let open = null; // 'core1' or 'core2' while an exam screen is showing
  let held = {};
  let warned = false;
  let warnedAt = 0;
  let openedAt = 0;
  let timer = null;

  const keyOf = (id) => `its12-exam-${id}`;
  const root = () => document.querySelector('.its12-shell [data-px-main]');

  // The exam's 90 items, in written order.
  function itemsOf(id) {
    if (built[id]) return built[id];
    const exam = ITS12_EXAMS[id];
    const topics = id === 'core1' ? ITS12_CORE1_TOPICS : ITS12_CORE2_TOPICS;
    // A tag is an objective, then the lesson that teaches this question when it isn't the objective's usual one.
    const topicOf = (tag) => {
      const [objective, lesson] = tag.split(' ');
      return [topics[objective][0], lesson || topics[objective][1]];
    };
    const performance = exam.items.map((item) => {
      const [topic, lesson] = topicOf(item.tag);
      const ordered = !!item.order;
      return {
        tag: item.tag, q: item.q, topic, lesson, ordered,
        prompts: ordered ? item.order : item.match.map((row) => row[0]),
        options: ordered ? item.order.map((step, i) => String(i + 1)) : [...item.match.map((row) => row[1]), item.extra],
      };
    });
    built[id] = [...performance, ...its12Check(exam.title, exam.questions, topicOf).questions];
    return built[id];
  }

  function shuffled(count) {
    const list = Array.from({ length: count }, (_, i) => i);
    for (let i = count - 1; i > 0; i -= 1) {
      const j = Math.floor(HdeskLearn.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    return list;
  }

  function newAttempt(id) {
    const items = itemsOf(id);
    const first = ITS12_EXAMS[id].items.length;
    return {
      startedAt: Date.now(), at: 0, hidden: false, done: false, answers: {},
      order: [...shuffled(first), ...shuffled(items.length - first).map((i) => i + first)],
      shown: items.map((item) => {
        if (!item.prompts) return shuffled(item.choices.length);
        const rows = shuffled(item.prompts.length);
        // Steps must not arrive already in order.
        if (item.ordered && rows.every((row, i) => row === i)) rows.push(rows.shift());
        return [rows, item.ordered ? item.options.map((_, i) => i) : shuffled(item.options.length)];
      }),
    };
  }

  // A saved attempt that no longer fits the questions is dropped.
  function fits(saved, items) {
    return !!saved && Array.isArray(saved.order) && saved.order.length === items.length
      && saved.order.every((i) => items[i]) && Array.isArray(saved.shown) && saved.shown.length === items.length
      && items.every((item, i) => (item.prompts
        ? saved.shown[i]?.length === 2 && saved.shown[i][0]?.length === item.prompts.length && saved.shown[i][1]?.length === item.options.length
        : saved.shown[i]?.length === item.choices.length))
      && !!saved.answers && saved.at >= 0 && saved.at < items.length;
  }

  function attempt(id) {
    if (!user) return null;
    if (!held[id]) {
      const saved = LabRuntime.load(keyOf(id), user, {});
      if (fits(saved, itemsOf(id))) held[id] = saved;
    }
    return held[id] || null;
  }

  function keep(id) {
    Object.assign(held[id], { labId: keyOf(id), anonymousStudentId: LabRuntime.anonymousStudentId(user), savedAt: new Date().toISOString() });
    // Blocked or full storage keeps the attempt on screen; only a reload loses it.
    try { LabRuntime.save(keyOf(id), user, held[id]); } catch (_) { /* see above */ }
  }

  const answered = (item, given) => (item.prompts ? !!given && item.prompts.every((_, i) => given[i] !== undefined) : given !== undefined);
  const right = (item, given) => (item.prompts ? !!given && item.prompts.every((_, i) => given[i] === i) : given === item.answer);

  function score(id, a) {
    const domains = {};
    let got = 0;
    itemsOf(id).forEach((item, i) => {
      const number = item.tag.split('.')[0];
      const domain = domains[number] || (domains[number] = { name: ITS12_EXAMS[id].domains[number], got: 0, of: 0 });
      const ok = right(item, a.answers[i]) ? 1 : 0;
      domain.of += 1;
      domain.got += ok;
      got += ok;
    });
    const list = Object.keys(domains).sort().map((number) => {
      const d = domains[number];
      return { ...d, percent: Math.floor((d.got * 100) / d.of), weak: d.got * 10 < d.of * 8 };
    });
    const of = itemsOf(id).length;
    return { got, of, percent: Math.floor((got * 100) / of), domains: list };
  }

  function clockText(startedAt, now = Date.now()) {
    const left = SECONDS - Math.floor((now - startedAt) / 1000);
    if (left <= 0) return 'Time is up. Nothing is cut off, so finish when you’re ready.';
    const two = (n) => String(n).padStart(2, '0');
    return `${Math.floor(left / 3600)}:${two(Math.floor(left / 60) % 60)}:${two(left % 60)} left`;
  }

  function tick() {
    const node = document.querySelector('.its12-shell [data-px-clock]');
    const a = open && attempt(open);
    if (!node || !a || a.done) { clearInterval(timer); timer = null; return; }
    node.textContent = clockText(a.startedAt);
  }

  function startClock() {
    if (!timer && typeof setInterval === 'function') timer = setInterval(tick, 1000);
  }

  /* ------------------------------------------------------------ Screens */

  const button = (act, label, cls = 'hdl-back', off = false) => `<button type="button" class="${cls}" data-px-act="${act}"${off ? ' disabled' : ''}>${label}</button>`;
  const homeLink = `<a class="hdl-back" href="${HASH}">Back to Module Home</a>`;

  function intro(id) {
    return `<div class="its01-section px-panel">
<h1 tabindex="-1" data-px-focus>${ITS12_EXAMS[id].title}</h1>
<p>${INTRO}</p>
<ul><li>90 questions. The first four are performance-based: match, or put in order.</li><li>A 90-minute clock you can hide. Nothing is cut off when it runs out.</li><li>Your place and your result stay in this browser until you sign out.</li></ul>
<div class="px-nav">${button('start', 'Start Exam', 'hdl-continue')}${homeLink}</div>
</div>`;
  }

  function choicesHtml(a, index, item) {
    const given = a.answers[index];
    if (!item.prompts) {
      return a.shown[index].map((choice) => `<label class="px-choice"><input type="radio" name="px-choice" data-px-choice value="${choice}"${given === choice ? ' checked' : ''}><span>${esc(item.choices[choice])}</span></label>`).join('');
    }
    const [rows, options] = a.shown[index];
    return `<p>${item.ordered ? 'Choose a number for each step: 1 is first.' : 'Choose an answer for each line.'}</p>` + rows.map((row) => `<label class="px-row"><span>${esc(item.prompts[row])}</span>
<select data-px-prompt="${row}"><option value="">Choose…</option>${options.map((o) => `<option value="${o}"${given && given[row] === o ? ' selected' : ''}>${esc(item.options[o])}</option>`).join('')}</select></label>`).join('');
  }

  function question(id) {
    const a = attempt(id);
    const items = itemsOf(id);
    const index = a.order[a.at];
    const missing = items.filter((item, i) => !answered(item, a.answers[i])).length;
    return `<div class="its01-section px-panel">
<div class="px-bar"><h1>${ITS12_EXAMS[id].title}\u00a0· Question ${a.at + 1} of ${items.length}</h1>
<div class="px-clock"><span data-px-clock${a.hidden ? ' hidden' : ''}>${clockText(a.startedAt)}</span>${button('clock', a.hidden ? 'Show Clock' : 'Hide Clock', 'hdl-find')}</div></div>
<fieldset><legend tabindex="-1" data-px-focus>${esc(items[index].q)}</legend>${choicesHtml(a, index, items[index])}</fieldset>
<div class="px-nav">${button('back', 'Back', 'hdl-back', a.at === 0)}${a.at < items.length - 1 ? button('next', 'Next', 'hdl-continue') : ''}${button('submit', 'Submit Exam', a.at < items.length - 1 ? 'hdl-back' : 'hdl-continue')}</div>
${warned && missing ? `<div class="its01-note" role="alert"><p>${missing === 1 ? '1 question has' : `${missing} questions have`} no answer. An unanswered question counts as wrong.</p><div class="px-nav">${button('find', 'Go to the First One')}${button('finish', 'Submit Anyway')}</div></div>` : ''}
</div>`;
  }

  function resultHtml(a, index, item, number) {
    const given = a.answers[index];
    // A partly filled performance question was answered, and is wrong.
    const blank = item.prompts ? !given || !Object.keys(given).length : given === undefined;
    const state = blank ? ['Not Answered', 'ri-indeterminate-circle-line'] : right(item, given) ? ['Right', 'ri-check-line'] : ['Wrong', 'ri-close-line'];
    let detail;
    if (item.prompts) {
      detail = `<ul>${item.prompts.map((prompt, i) => {
        const yours = given && given[i] !== undefined ? item.options[given[i]] : 'nothing';
        return `<li>${esc(prompt)}: <strong>${esc(item.options[i])}</strong>${given && given[i] === i ? '' : ` (you chose ${esc(yours)})`}</li>`;
      }).join('')}</ul>`;
    } else {
      detail = `${given !== undefined && given !== item.answer ? `<p>Your answer: ${esc(item.choices[given])} — ${esc(item.ifWrong[given])}</p>` : ''}<p>Right answer: <strong>${esc(item.choices[item.answer])}</strong> — ${esc(item.why)}</p>`;
    }
    return `<li class="hdl-result${state[0] === 'Right' ? '' : ' is-wrong'}"><p class="hdl-result-q">Question ${number}. ${esc(item.q)}</p>
<span class="hdl-result-chip"><i class="${state[1]}" aria-hidden="true"></i> ${state[0]}</span>${detail}
<p class="hdl-result-topic">${esc(item.topic)} · <a class="hdl-result-lesson" href="#/program/it-support/module/${item.lesson.split('.')[0]}" data-hdl-other-lesson="${item.lesson}">Review Lesson ${item.lesson}</a></p></li>`;
  }

  function results(id) {
    const a = attempt(id);
    const items = itemsOf(id);
    const s = score(id, a);
    const weak = s.domains.filter((d) => d.weak);
    return `<div class="its01-section px-panel">
<h1 tabindex="-1" data-px-focus>${ITS12_EXAMS[id].title}\u00a0· Results</h1>
<p class="px-score">${s.percent}%</p><p>${s.got} of ${s.of} right.</p>
<table class="px-domains"><caption>Score by Domain</caption><thead><tr><th scope="col">Domain</th><th scope="col">Right</th><th scope="col">Score</th></tr></thead>
<tbody>${s.domains.map((d) => `<tr><th scope="row">${d.name}</th><td>${d.got} of ${d.of}</td><td>${d.percent}%</td></tr>`).join('')}</tbody></table>
<h2>Review Next</h2>
${weak.length ? `<ul>${weak.map((d) => `<li>${d.name}</li>`).join('')}</ul>` : '<p>Every domain is at 80% or higher.</p>'}
<div class="px-nav">${button('start', 'Start Again', 'hdl-continue')}${homeLink}</div>
<ol class="hdl-results">${a.order.map((index, i) => resultHtml(a, index, items[index], i + 1)).join('')}</ol>
</div>`;
  }

  function body() {
    const a = attempt(open);
    const screen = !a ? intro(open) : a.done ? results(open) : question(open);
    return `<nav class="hdl-crumbs" aria-label="Breadcrumb"><ol><li><a href="#/portal">My Programs</a></li><li><a href="#/program/it-support">IT Help Desk</a></li><li><a href="${HASH}">Module 12</a></li><li><span aria-current="page">${ITS12_EXAMS[open].title}</span></li></ol></nav>
${screen}`;
  }

  /* ------------------------------------------------------------ History */

  // The exam a history entry names, for the student signed in.
  function entryOf(state) {
    return state && ITS12_EXAMS[state.its12exam] && user && state.who === LabRuntime.anonymousStudentId(user) ? state.its12exam : null;
  }

  function forget() {
    user = null;
    open = null;
    held = {};
    warned = false;
  }

  function signIn(current) {
    if (user && LabRuntime.anonymousStudentId(user) === LabRuntime.anonymousStudentId(current)) { user = current; return; }
    forget();
    user = current;
    open = entryOf(typeof history === 'undefined' ? null : history.state);
  }

  // The exam page, or '' when no exam is open and Module Home should draw.
  function view(current, program) {
    signIn(current);
    if (!open) return '';
    its12Learn.load(current);
    return `<div class="hdl-shell its12-shell">
${moduleTopbar(current, program, { variant: 'hdesk-v2', moduleNumber: 12 })}
<main class="its01-main" data-px-main>${body()}</main>
</div>`;
  }

  // The two buttons in Module 12's Resources.
  function links(current) {
    signIn(current);
    const cards = Object.keys(ITS12_EXAMS).map((id) => {
      const a = attempt(id);
      const note = !a ? `${itemsOf(id).length} questions` : a.done ? `Last result: ${score(id, a).percent}%` : `In progress: question ${a.at + 1} of ${itemsOf(id).length}`;
      return `<button type="button" class="hdl-card px-exam" data-px-open="${id}"><strong>${ITS12_EXAMS[id].title}</strong><span>${note}</span></button>`;
    }).join('');
    return `<p>${INTRO}</p><div class="px-exams">${cards}</div>`;
  }

  // Redraws the exam screen in place.
  function draw(toTop, focus = '[data-px-focus]') {
    const main = root();
    if (!main) return;
    main.innerHTML = body();
    const target = main.querySelector(focus);
    // Staying on the question, focusing scrolls the warning into view if it is below the fold.
    if (target) target.focus({ preventScroll: toTop });
    if (toTop && typeof window.scrollTo === 'function') window.scrollTo(0, 0);
    startClock();
  }

  // Swaps between Module Home and the exam page.
  async function redraw(was) {
    await its12Learn.rerender();
    if (open && typeof window.scrollTo === 'function') window.scrollTo(0, 0);
    const target = document.querySelector(open ? '.its12-shell [data-px-focus]' : `.its12-shell [data-px-open="${was}"]`);
    if (target) target.focus();
  }

  function show(id) {
    open = id;
    openedAt = Date.now();
    warned = false;
    // One history entry per exam screen: a second click while the page redraws replaces it.
    if (typeof history !== 'undefined' && history.pushState) history[entryOf(history.state) ? 'replaceState' : 'pushState']({ its12exam: id, who: LabRuntime.anonymousStudentId(user) }, '');
    return redraw(id);
  }

  function leave() {
    const was = open;
    if (typeof history !== 'undefined' && history.state && history.state.its12exam) { history.back(); return undefined; }
    open = null;
    return redraw(was);
  }

  function act(name) {
    if (name === 'start') {
      held[open] = newAttempt(open);
      keep(open);
      warned = false;
      draw(true);
      return;
    }
    const a = attempt(open);
    if (!a || a.done) return;
    const items = itemsOf(open);
    const missing = () => a.order.findIndex((i) => !answered(items[i], a.answers[i]));
    // Moving to another question drops the warning, so the next Submit warns again.
    if (name === 'back' || name === 'next' || name === 'find') warned = false;
    if (name === 'clock') a.hidden = !a.hidden;
    else if (name === 'back') a.at = Math.max(0, a.at - 1);
    else if (name === 'next') a.at = Math.min(items.length - 1, a.at + 1);
    else if (name === 'find') a.at = Math.max(0, missing());
    // With gaps, only Submit Anyway finishes.
    else if (name === 'submit' && missing() !== -1) { warned = true; warnedAt = Date.now(); }
    else if (name === 'submit' || name === 'finish') a.done = true;
    keep(open);
    const stays = { clock: '[data-px-act="clock"]', submit: a.done ? '[data-px-focus]' : '[data-px-act="find"]' };
    draw(a.done || name === 'back' || name === 'next' || name === 'find', stays[name]);
  }

  // The clicks the Learn It engine doesn't take.
  function click(event) {
    const opener = event.target.closest('[data-px-open]');
    if (opener) { show(opener.dataset.pxOpen); return; }
    if (!open) return;
    // The second click of a double click on an exam button must not pick an answer.
    if (Date.now() - openedAt < 700 && event.target.closest('.px-choice')) { event.preventDefault(); return; }
    // The address already says Module 12, so these links close the exam.
    if (event.target.closest(`a[href="${HASH}"]`)) { event.preventDefault(); leave(); return; }
    const control = event.target.closest('[data-px-act]');
    if (!control || control.disabled) return;
    // The second click or tap of a double on Submit Exam: the scroll to the
    // warning can put Submit Anyway under the pointer.
    if (control.dataset.pxAct === 'finish' && Date.now() - warnedAt < 700) return;
    act(control.dataset.pxAct);
  }

  function change(event) {
    const a = open && attempt(open);
    if (!a || a.done) return;
    const control = event.target;
    const index = a.order[a.at];
    if (control.dataset.pxChoice !== undefined) {
      a.answers[index] = Number(control.value);
    } else if (control.dataset.pxPrompt !== undefined) {
      const given = a.answers[index] || (a.answers[index] = {});
      if (control.value === '') delete given[control.dataset.pxPrompt];
      else given[control.dataset.pxPrompt] = Number(control.value);
    } else return;
    keep(open);
  }

  function wire() {
    const shell = document.querySelector('.its12-shell');
    if (!shell || !open) return;
    shell.addEventListener('change', change);
    startClock();
  }

  if (typeof window !== 'undefined' && window.addEventListener) {
    // Sign Out, the idle timeout and an expired login all end in SIGNED_OUT.
    if (typeof mntSupabase !== 'undefined' && mntSupabase.auth && typeof mntSupabase.auth.onAuthStateChange === 'function') {
      mntSupabase.auth.onAuthStateChange((event) => { if (event === 'SIGNED_OUT') forget(); });
    }
    // Back and Forward between Module Home and an exam.
    window.addEventListener('popstate', (event) => {
      if (window.location.hash !== HASH || !user) return;
      const next = entryOf(event.state);
      if (next === open) return;
      const was = open;
      open = next;
      warned = false;
      redraw(was);
    });
    // Leaving the module closes the exam, so coming back starts on Module Home.
    window.addEventListener('hashchange', () => { if (window.location.hash !== HASH) open = null; });
  }

  return { view, links, wire, click, act, change, show, attempt, itemsOf, score, clockText, INTRO, SECONDS };
})();
