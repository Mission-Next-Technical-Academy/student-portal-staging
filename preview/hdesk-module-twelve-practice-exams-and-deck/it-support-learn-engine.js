/* The shared Help Desk Learn It engine (2026-12-16). One global, HdeskLearn.
 *
 * A Help Desk module page registers its data once (HdeskLearn.register, the
 * data contract in docs/HDESK_LEARN_ENGINE.md) and the engine draws:
 *   - Module Home: header, path, progress card, Up Next, step groups and the
 *     "Your Modules" list in the header.
 *   - The Learn It player: one lesson page at a time, each ending in one to
 *     three ungraded questions; Next waits for every question on the page.
 *     The saved place (page and picks, this browser only, cleared on Sign
 *     Out) and one browser history entry per page.
 *   - The Knowledge Check screen(s): one question per screen, every result at
 *     once, saved only on a pass, and only "Done" once the account has it.
 *   - The Prove It instructions screen.
 *   - Interactive parts shared by more than one module.
 *
 * Saved to the account: a lesson's done date (itsReadingSet) and a passed
 * check's existing case-state fields. Nothing here scores, grades or gates a
 * module: the Prove It and its review are unchanged.
 *
 * Module 2 (its-10) built this design in its own files (Parts A to G); the
 * code moved here unchanged in behavior. Its saved places keep the prefix
 * its10-player-, and its element ids and history entries keep "its10". */

const HdeskLearn = (() => {
  const modules = {};
  // The lesson a "Review Lesson" link to another module asked for ('9.6'), until that module's page opens it.
  let lessonToOpen = null;
  let deckToOpen = null; // a module number, from a [data-hdl-other-deck] link

  const SECTIONS = [
    { id: 'learn', title: 'Learn It', icon: 'ri-book-open-line', verb: 'Done' },
    { id: 'practice', title: 'Practice It', icon: 'ri-tools-line', verb: 'Done' },
    { id: 'prove', title: 'Prove It', icon: 'ri-award-line', verb: 'Passed' },
  ];
  const STATUS_LABELS = { done: 'Done', next: 'Up Next', todo: 'Not Started', review: 'In Review', returned: 'Returned' };
  const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

  // Shuffles show questions and choices in a random order. Only the order on
  // screen changes: answers, saved picks and saved places keep the original
  // question and choice numbers. HdeskLearn.random is the one random source
  // (tests replace it). shuffled(n) is 0..n-1 in a random order.
  function shuffled(n) {
    const list = Array.from({ length: n }, (_, i) => i);
    for (let i = n - 1; i > 0; i -= 1) {
      const j = Math.floor(HdeskLearn.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    return list;
  }
  // An order for a list of questions: q, the question numbers in display order;
  // c[question], that question's choice numbers in display order.
  const orderOf = (questions, count) => ({ q: shuffled(questions.length), c: questions.map((question) => shuffled(count(question))) });

  /* ------------------------------------------------------ Text and blocks */

  // Escaped text; **...** becomes emphasized text and `...` inline code. Both
  // run on the escaped text, so no markup gets in. [label](https://...) and
  // [label](mailto:...) become links; [label](jump:id) becomes a button that
  // closes the lesson and scrolls Module Home to that id (2026-12-17).
  function text(value) {
    return esc(value)
      .replace(/\[([^\]]+)\]\(((?:https|mailto):[^)\s]+)\)/g, (_, label, url) => `<a href="${url}"${url.startsWith('https:') ? ' target="_blank" rel="noopener noreferrer"' : ''}>${label}</a>`)
      .replace(/\[([^\]]+)\]\(jump:([a-z0-9-]+)\)/g, '<button type="button" class="hdl-jump" data-hdl-jump="$2">$1</button>')
      .replace(/`([^`]+)`/g, '<code class="hdl-code">$1</code>')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  }

  // The reference table. its10-table is the Help Desk table class every
  // module's pages use (it-support-module-10.css), so it keeps its name.
  function table(data) {
    const caption = esc(data.caption);
    const head = data.head.map((cell) => `<th scope="col">${text(cell)}</th>`).join('');
    const rows = data.rows.map((row) => `<tr>${row.map((cell) => `<td>${text(cell)}</td>`).join('')}</tr>`).join('');
    return `<div class="its10-table-wrap" tabindex="0" role="region" aria-label="${caption}"><table class="its10-table"><caption>${caption}</caption><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>`;
  }

  function day(iso) {
    const date = iso ? new Date(iso) : null;
    return date && !Number.isNaN(date.getTime()) ? date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) : '';
  }

  /* -------------------------------------------------------- SVG diagrams */

  /* Each diagram is inline SVG drawn by the module's own layout function: a
   * wide layout and a narrow (phone) one, switched by a container query in
   * the stylesheet. The shared look comes from the its01-dg-* classes. Text
   * sizes are in diagram units, by layout (DG). The wide layout draws about
   * 1:1 at 1,280 px and wider, so its text is 16 px or more there. The narrow
   * layout is 320 units wide and draws about 290 px wide on a 375 px phone,
   * so its 18-unit text is 16 px or more there. */
  const DG = {
    wide: { pad: 12, title: 17, text: 16, lh: 22, llh: 20, charW: 0.56 },
    narrow: { pad: 12, title: 19, text: 18, lh: 24, llh: 22, charW: 0.56 },
  };

  // Splits text into lines of at most max characters, at word breaks.
  function wrap(value, max) {
    const lines = [];
    let line = '';
    String(value).split(/\s+/).forEach((word) => {
      if (line && (line.length + 1 + word.length) > max) { lines.push(line); line = word; } else line = line ? `${line} ${word}` : word;
    });
    if (line) lines.push(line);
    return lines;
  }

  // One box's wrapped lines: [{ text, cls }], laid out for width w.
  function boxLines(box, w, g) {
    const inner = w - g.pad * 2;
    const titleMax = Math.max(8, Math.floor(inner / (g.title * g.charW)));
    const textMax = Math.max(8, Math.floor(inner / (g.text * g.charW)));
    const out = [];
    if (box.title) wrap(box.title, titleMax).forEach((line) => out.push({ text: line, cls: 'its01-dg-title' }));
    if (box.sub) wrap(box.sub, textMax).forEach((line) => out.push({ text: line, cls: 'its01-dg-sub' }));
    (box.lines || []).forEach((item) => {
      wrap(item, textMax).forEach((line) => out.push({ text: line, cls: 'its01-dg-text' }));
    });
    if (box.text) wrap(box.text, textMax).forEach((line) => out.push({ text: line, cls: 'its01-dg-text' }));
    return out;
  }
  function boxHeight(box, w, g) {
    return g.pad * 2 + boxLines(box, w, g).length * g.lh + 4;
  }
  function box(data, x, y, w, h, g) {
    const lines = boxLines(data, w, g).map((line, i) => `<text class="${line.cls}" x="${x + g.pad}" y="${y + g.pad + g.title - 1 + i * g.lh}">${esc(line.text)}</text>`).join('');
    return `<rect class="its01-dg-box${data.hl ? ' its01-dg-hl' : ''}" x="${x}" y="${y}" width="${w}" height="${h}" rx="10"/>${lines}`;
  }
  function arrow(x1, y1, x2, y2, id, hl, both) {
    const ref = `url(#${id}${hl ? '-hl' : ''})`;
    return `<line class="its01-dg-line${hl ? ' its01-dg-line-hl' : ''}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-end="${ref}"${both ? ` marker-start="${ref}"` : ''}/>`;
  }
  function label(value, x, y, anchor, hl, max, g) {
    return wrap(value, max).map((line, i) => `<text class="its01-dg-label${hl ? ' its01-dg-label-hl' : ''}" x="${x}" y="${y + i * g.llh}" text-anchor="${anchor}">${esc(line)}</text>`).join('');
  }
  function markers(id) {
    const marker = (suffix, cls) => `<marker id="${id}${suffix}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="${cls}" d="M0,0 L10,5 L0,10 z"/></marker>`;
    return `<defs>${marker('', 'its01-dg-head')}${marker('-hl', 'its01-dg-head its01-dg-head-hl')}</defs>`;
  }
  // The <svg> around one layout's drawing.
  function frame(title, descId, layout, width, height, body) {
    return `<svg class="its01-dg-${layout}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(title)}" aria-describedby="${descId}" focusable="false">${body}</svg>`;
  }

  /* ------------------------------------------------------------- Modules */

  function register(config) {
    const m = createModule(config);
    modules[config.moduleKey] = m;
    if (typeof window !== 'undefined' && window.addEventListener) {
      // Sign Out, the idle timeout and an expired login all end in SIGNED_OUT.
      if (typeof mntSupabase !== 'undefined' && mntSupabase.auth && typeof mntSupabase.auth.onAuthStateChange === 'function') {
        mntSupabase.auth.onAuthStateChange((event) => { if (event === 'SIGNED_OUT') m.forget(); });
      }
      window.addEventListener('popstate', m.pop);
      window.addEventListener('popstate', m.screenPop);
      // Leaving the module closes the lesson or screen, so coming back starts on Home.
      window.addEventListener('hashchange', () => {
        if (window.location.hash === m.hash) return;
        m.player = null;
        m.screen = null;
        if (lessonToOpen && lessonToOpen.split('.')[0] === String(config.moduleNumber)) lessonToOpen = null;
        if (deckToOpen === String(config.moduleNumber)) deckToOpen = null;
      });
      // A reload or tab close cancels a save in flight. That is not a failed
      // save: the pass stays in this browser, marked unsynced, and the next
      // load sends it again. A page restored from the back/forward cache
      // goes on as before. A download or mailto link fires beforeunload but
      // the page stays: after 3 seconds it counts as staying, and a save
      // result held back meanwhile is settled then.
      const stay = () => { m.leaving = false; m.held.splice(0).forEach((settle) => settle()); };
      window.addEventListener('beforeunload', () => { m.leaving = true; setTimeout(stay, 3000); });
      window.addEventListener('pagehide', () => { m.leaving = true; });
      window.addEventListener('pageshow', stay);
    }
    return m;
  }

  function get(moduleKey) {
    return modules[moduleKey];
  }

  // A module's saved state, read only (2026-12-26): this browser's copy under
  // the server's, as LabRuntime.loadCaseState merges them, but with no save, no
  // resend and no "opened" mark. For the Your Modules list, which counts the
  // tasks left in modules the student hasn't opened on this page.
  function savedCopy(user, moduleKey, stateId) {
    const held = user && user.remoteCaseState && user.remoteCaseState[moduleKey];
    const server = held && typeof held === 'object' && held[stateId] ? held[stateId] : (held && held.labId === stateId ? held : null);
    const local = LabRuntime.load(stateId, user, {});
    const remote = server && typeof server === 'object' ? server : {};
    // This browser's save that never landed is the newest copy, as in loadCaseState.
    return LabRuntime.isCaseStateUnsynced(stateId, user) ? { ...remote, ...local } : { ...local, ...remote };
  }

  // A module's saved lesson dates, read only (the itsReadingsState fields).
  function savedReadings(user, moduleKey) {
    const readings = savedCopy(user, moduleKey, `${moduleKey}-${ITS_READINGS_STATE_VERSION}`).readings;
    return readings && typeof readings === 'object' && !Array.isArray(readings) ? readings : {};
  }

  // "Lab 2.9 and Lab 2.10"; three or more take the serial comma.
  function andList(items) {
    return items.length < 3 ? items.join(' and ') : `${items.slice(0, -1).join(', ')}, and ${items[items.length - 1]}`;
  }

  // Module titles come from portal/data.js: "&" reads "and", and a list of
  // three or more gets its serial comma ("Hardware, Devices, and Peripherals").
  // shortcut: treats any ", X and Y" as a list (true for all 12 titles); check a new title that isn't a list.
  const moduleTitle = (value) => String(value).replace(/ & /g, ' and ').replace(/(, [^,]+?) and /g, '$1, and ');

  // What a module's Home shows, for its card on the program page (2026-12-20):
  // the title, the description (HTML) and the step counts, read from the
  // registered steps so the two pages can't drift. Labs are Practice It and
  // Prove It steps. null when the module doesn't use this engine.
  function homeFacts(moduleKey, module) {
    const m = modules[moduleKey];
    if (!m) return null;
    const steps = m.config.steps;
    const lessons = steps.filter((step) => step.section === 'learn').length;
    return { title: moduleTitle(module.title), description: text(m.config.objective), lessons, labs: steps.length - lessons, ...(m.config.flashcards ? { decks: 1 } : {}) };
  }

  function createModule(cfg) {
    const P = cfg.idPrefix || cfg.moduleKey.replace(/-/g, '');
    const N = cfg.moduleNumber;
    const HASH = `#/program/${cfg.program}/module/${N}`;
    const SHELL = `.${P}-shell`;
    // A step's `start` names a lesson built from a whole filed lesson (cfg.sources): it opens like a reading.
    const steps = cfg.steps.map((step) => (step.start !== undefined && step.reading === undefined ? { ...step, reading: step.start } : step));
    const sections = cfg.sections || SECTIONS;
    const players = cfg.player;
    const rid = (reading) => itsReadingParse(String(reading));
    // A reading's ID from its heading block: the "Reading N" number, or, for a
    // filed lesson with no such heading, the ID cfg.headingReadings gives that
    // heading's exact text ({ '1b': 'Before You Build: …' }). 0 if none.
    const readingOf = (block) => {
      const filed = itsReadingNumberOf(block);
      if (filed || !cfg.headingReadings || !block || typeof block.h !== 'string') return filed;
      const found = Object.keys(cfg.headingReadings).find((key) => cfg.headingReadings[key] === block.h);
      return found === undefined ? 0 : rid(found);
    };

    const m = {
      config: cfg, hash: HASH,
      user: null, loadedFor: null,
      leaving: false, // true once the page starts to close (register)
      held: [], // save results held back while the page was closing
      player: null, // { reading, page } while a lesson is open
      picks: {}, // '<reading>.<page>.<question>' -> every pick, in order
      ui: {}, // interactive part -> its current choice(s)
      deck: null, deckSwapped: false, // the flashcard run on screen
      saves: {}, // reading -> 'saving' | 'failed'
      screen: null, // a check id or 'prove' while that screen is open
      open: {}, openUser: null, // which step groups the student opened or closed
      unwinding: false,
      at: 0, // the number of the lesson entry last shown: a higher one is Forward
      checks: {},
    };
    const state = () => cfg.state.get();
    const program = () => PROGRAMS.find((entry) => entry.slug === cfg.program);

    /* ------------------------------------------------------- Checks */

    // Each check saves to its own existing case-state fields:
    // saved: [done, at, picks] or a list of them (the first set's picks come back).
    const checkConfig = (id) => cfg.checks[id];
    const fieldSets = (id) => {
      const saved = checkConfig(id).saved;
      return (Array.isArray(saved[0]) ? saved : [saved]).map(([done, at, picks]) => ({ done, at, picks }));
    };
    const questionsOf = (id) => checkConfig(id).data.questions;
    function freshCheck() {
      return { answers: {}, at: 'intro', saving: false, failed: false, resend: null, confirmed: { done: false, fields: {} }, seq: 0, order: null };
    }
    // This attempt's display order. A new attempt (Start, Retake) shuffles again;
    // a saved pass shown on its results keeps the written order.
    function checkOrder(id) {
      const c = m.checks[id];
      if (!c.order) c.order = { q: questionsOf(id).map((_, i) => i), c: questionsOf(id).map((question) => question.choices.map((_, i) => i)) };
      return c.order;
    }
    const newCheckOrder = (id) => orderOf(questionsOf(id), (question) => question.choices.length);
    Object.keys(cfg.checks || {}).forEach((id) => { m.checks[id] = freshCheck(); });
    const checkStep = (id) => steps.find((step) => step.check === id);

    // The account's pass, as saved: true only when every field set says so.
    function savedDone(id, saved = state()) {
      if (!saved) return false;
      if (typeof checkConfig(id).isDone === 'function') return checkConfig(id).isDone(saved);
      return fieldSets(id).every((set) => saved[set.done] === true);
    }
    function savedFields(id, saved = state()) {
      const fields = {};
      fieldSets(id).forEach((set) => [set.done, set.at, set.picks].filter(Boolean).forEach((name) => {
        fields[name] = saved && saved[name] !== undefined ? JSON.parse(JSON.stringify(saved[name])) : null;
      }));
      return fields;
    }
    const passes = (id, right) => right * 10 >= questionsOf(id).length * checkConfig(id).passTenths;

    // The saved answers, back into page memory, only when they are a whole passing
    // check. Saved picks are { questionIndex: [choice, ...] }: older saves can hold
    // more than one pick on a question, and the first one is the answer. Anything
    // else (an older save with no picks, or a damaged one) returns null and the
    // student sees a fresh check.
    function readSavedPicks(saved, id = Object.keys(cfg.checks)[0]) {
      const field = fieldSets(id)[0].picks;
      const picks = field && saved && saved[field];
      if (!picks || typeof picks !== 'object') return null;
      const answers = {};
      const questions = questionsOf(id);
      for (let i = 0; i < questions.length; i += 1) {
        const list = picks[i];
        if (!Array.isArray(list) || !list.length) return null;
        if (!list.every((choice) => Number.isInteger(choice) && choice >= 0 && choice < questions[i].choices.length) || new Set(list).size !== list.length) return null;
        answers[i] = list[0];
      }
      return passes(id, checkRight(id, answers)) ? { answers } : null;
    }

    function checkRight(id, answers = m.checks[id].answers) {
      return questionsOf(id).filter((question, i) => answers[i] === question.answer).length;
    }
    function checkDone(id) {
      return questionsOf(id).every((_, i) => Object.prototype.hasOwnProperty.call(m.checks[id].answers, i));
    }
    // Whole numbers only, so 3.5 of 5 can never round to a pass.
    const checkPassed = (id) => passes(id, checkRight(id));
    // Done on Module Home only once the account has the pass: not while a first
    // pass is still saving.
    function checkCompleted(id) {
      const c = m.checks[id];
      return Boolean(state() && savedDone(id) && !(c.saving && !c.confirmed.done));
    }
    // What a pass saves: { questionIndex: [the answer] }.
    function picksToSave(id) {
      return Object.fromEntries(questionsOf(id).map((_, i) => [i, [m.checks[id].answers[i]]]));
    }
    // True when the account's saved check isn't these answers: not complete, or a
    // different first pick on some question.
    function picksDiffer(id) {
      const saved = state();
      const field = fieldSets(id)[0].picks;
      if (!savedDone(id)) return true;
      if (!field) return false;
      const picks = saved[field];
      return !picks || questionsOf(id).some((_, i) => !Array.isArray(picks[i]) || picks[i][0] !== m.checks[id].answers[i]);
    }

    /* ----------------------------------------------------- Page state */

    // Called on every draw. Page memory (check answers, the open lesson or
    // screen) belongs to one student: another student signing in without a
    // reload starts fresh. A completed check's saved answers come back into
    // memory once, here, so a render in the middle of a retake never
    // overwrites that retake.
    function load(user) {
      const userId = user && user.userId;
      const changed = userId !== m.loadedFor;
      if (changed) {
        m.loadedFor = userId;
        Object.keys(m.checks).forEach((id) => {
          const seq = m.checks[id].seq + 1;
          m.checks[id] = { ...freshCheck(), seq };
        });
        m.screen = null;
        reset();
      }
      m.user = user;
      // The server's copy, before the load can send this browser's copy again.
      const server = changed ? serverCopy(user) : null;
      const resends = [];
      const loaded = cfg.state.load(user, changed ? { onResult: (ok) => resends.forEach((settle) => settle(ok)) } : undefined);
      // After a reload, the history entry says which lesson or screen was open.
      if (changed) { forgetOthers(); resume(); m.screen = m.player ? null : screenEntry(); }
      if (changed) {
        // A pass this browser saved but the server never confirmed (a reload
        // before the save landed) is being sent again: "Saving…", not Done,
        // until the server answers. A pass the server holds is Done at once.
        const unsynced = Boolean(cfg.state.id && LabRuntime.isCaseStateUnsynced(cfg.state.id, user));
        Object.keys(m.checks).forEach((id) => {
          const c = m.checks[id];
          c.confirmed = { done: savedDone(id, loaded), fields: savedFields(id, loaded) };
          if (!savedDone(id, loaded)) return;
          const saved = readSavedPicks(loaded, id);
          // A saved pass opens on its results.
          if (saved) { c.answers = saved.answers; c.at = 'results'; }
          const held = server || {};
          if (!unsynced || JSON.stringify(savedFields(id, held)) === JSON.stringify(savedFields(id, loaded))) return;
          c.confirmed = { done: savedDone(id, held), fields: savedFields(id, held) };
          c.saving = true;
          const seq = ++c.seq;
          const written = { done: true, fields: savedFields(id, loaded) };
          // No answers to show (or to save again from): Try Again resends this.
          if (!saved) c.resend = written;
          resends.push((ok) => settleCheck(id, seq, user.userId, written, ok));
        });
      }
      return loaded;
    }

    // The server's saved copy of the module's state, as the signed-in profile
    // holds it (the same lookup as LabRuntime.loadCaseState).
    function serverCopy(user) {
      const held = user && user.remoteCaseState && user.remoteCaseState[cfg.moduleKey];
      const copy = held && typeof held === 'object' && held[cfg.state.id] ? held[cfg.state.id]
        : (held && held.labId === cfg.state.id ? held : null);
      return copy && typeof copy === 'object' ? JSON.parse(JSON.stringify(copy)) : null;
    }

    /* ---------------------------------------------------- Step states */

    // A check step, or the Prove It step: they open as a screen of their own.
    function screenOf(step) {
      if (!step) return null;
      if (step.check) return step.check;
      return cfg.prove && step.labKey === cfg.prove.labKey ? 'prove' : null;
    }
    const stepByTarget = (target) => steps.find((step) => step.target === target);
    const stepOfReading = (reading) => steps.find((step) => step.reading !== undefined && rid(step.reading) === rid(reading));
    const stepAfter = (step) => steps[steps.indexOf(step) + 1];
    const stepOfScreen = (screen) => steps.find((step) => screenOf(step) === screen);

    // The module lock (cfg.lock): until lock.isOpen(savedState, user) is true,
    // every step but lock.startStep is closed, on Home, by link, saved place
    // and Back. It reads saved state only. Staff view is never locked.
    const staff = (user) => Boolean(user && (user.isAdmin || user.isInstructor));
    const lockOn = (user = m.user) => Boolean(cfg.lock && !staff(user) && !cfg.lock.isOpen(state() || {}, user));
    // The Prove It lock (2026-12-26): the Prove It opens once every Practice It
    // step is done or submitted. A Prove It already submitted, returned or
    // passed never locks again; staff and an admin override are never locked.
    // The database refuses the same attempt (20261227182503). When the sign-in
    // read of the lab attempts failed, nothing is known, so nothing locks: a
    // returned student must never lose Reopen to a failed read.
    const proveStep = cfg.prove ? steps.find((step) => step.labKey === cfg.prove.labKey) : null;
    // cfg.prove.needsAll (Module 12, 2026-12-30): every step before the Prove It
    // holds it, Learn It included. Those steps read saved state, not lab
    // attempts, so a failed attempts read doesn't lift this lock.
    const needsAll = Boolean(cfg.prove && cfg.prove.needsAll);
    const holdsProve = (step) => (needsAll ? step !== proveStep : step.section === 'practice');
    const openLabs = (user = m.user) => steps.filter((step) => holdsProve(step) && !['done', 'review'].includes(stepState(user, step)));
    const proveLockOn = (user = m.user) => Boolean(proveStep && user && !staff(user) && (needsAll || user.labAttemptsLoaded !== false)
      && (user.remoteVerifiedModuleProgress || {})[cfg.moduleKey] !== true
      && stepState(user, proveStep) === 'todo' && openLabs(user).length);
    const openName = (step) => `${step.section === 'practice' ? 'Lab' : step.reading !== undefined ? 'Lesson' : 'Check'} ${step.num}`;
    // cfg.prove.name ('Capstone') replaces the words "Prove It" on its lock line and screen.
    const proveName = (cfg.prove && cfg.prove.name) || '';
    const proveLockText = (user = m.user) => `Finish ${andList(openLabs(user).map(openName))} to unlock your ${proveName ? proveName.toLowerCase() : 'Prove It'}.`;
    const locked = (step, user = m.user) => Boolean(step && ((lockOn(user) && step.num !== cfg.lock.startStep)
      || (proveStep && step.labKey === proveStep.labKey && proveLockOn(user))));

    // A lab's status, with the rule the module cards use (helpDeskProveStates in
    // app.js): an approval below the pass mark counts as returned, unless the lab
    // takes an official grade, whose approval is the instructor's grade.
    function labStatus(user, labKey) {
      const status = itsLabStatus(user, labKey);
      const official = typeof labTakesOfficialGrade === 'function' && labTakesOfficialGrade(labKey);
      return status === 'passed' && (itsLabAttempt(user, labKey) || {}).belowPass && !official ? 'returned' : status;
    }

    // 'done', 'review' (submitted, waiting for the instructor), 'returned' or 'todo'.
    function stepState(user, step, saved = null) {
      if (step.reading !== undefined) return doneDate(rid(step.reading), user, saved) ? 'done' : 'todo';
      if (step.check) return (saved ? savedDone(step.check, saved.state) : checkCompleted(step.check)) ? 'done' : 'todo';
      const status = labStatus(user, step.labKey);
      if (status === 'passed' || status === 'practice') return 'done';
      return status === 'waiting' ? 'review' : status === 'returned' ? 'returned' : 'todo';
    }

    // The steps with their state. The first one not started or returned is
    // marked next; "next" is separate from the state, so a returned lab still
    // reads Returned.
    function stepsOf(user) {
      const list = steps.map((step) => ({ ...step, state: stepState(user, step), locked: locked(step, user) }));
      const open = list.filter((step) => !step.locked);
      // The locked Prove It's line, worked out once per draw (lockNote reads it).
      const note = !lockOn(user) && proveLockOn(user) ? proveLockText(user) : '';
      list.forEach((step) => {
        step.note = note && proveStep && step.labKey === proveStep.labKey ? note : '';
        step.news = step.reading !== undefined ? newPagesLine(rid(step.reading)) : '';
      });
      const next = open.find((step) => step.state === 'returned') || open.find((step) => step.state === 'todo');
      list.forEach((step) => {
        step.isNext = step === next;
        step.label = step.locked ? 'Locked' : STATUS_LABELS[step.isNext && step.state === 'todo' ? 'next' : step.state];
        step.look = step.locked ? 'locked' : step.state === 'done' ? 'done' : step.isNext || step.state === 'returned' ? 'next' : step.state === 'review' ? 'review' : 'todo';
      });
      return list;
    }

    // The tasks left in each part, for the Your Modules list (2026-12-26): the
    // steps not started or returned. A submitted step waiting for review is
    // not a task left. When this module isn't loaded for the student, it reads
    // the saved state only (savedCopy): no load, no save, no "opened" mark.
    function tasksLeft(user) {
      const live = Boolean(state()) && m.loadedFor === (user && user.userId);
      const saved = live ? null : { state: savedCopy(user, cfg.moduleKey, cfg.state.id), readings: savedReadings(user, cfg.moduleKey) };
      return sections.map((section) => {
        const own = steps.filter((step) => step.section === section.id);
        return { title: section.title, steps: own.length, left: own.filter((step) => ['todo', 'returned'].includes(stepState(user, step, saved))).length };
      }).filter((part) => part.steps);
    }

    /* ---------------------------------------------------- Module Home */

    // A locked Prove It's line, "Finish Lab 2.9 and Lab 2.10 to unlock your Prove It." ('' otherwise).
    const lockNote = (step) => step.note || '';

    function stepLink(step, className, inner, aria) {
      return `<a class="${className}" href="${HASH}" data-hdl-go="${step.target}"${aria ? ` aria-label="${esc(aria)}"` : ''}>${inner}</a>`;
    }
    const title = moduleTitle;

    function boxes(list) {
      return sections.map((section) => {
        const own = list.filter((step) => step.section === section.id);
        const done = own.filter((step) => step.state === 'done').length;
        return `<div class="hdl-box"><span class="hdl-box-name">${section.title}</span><strong>${done}/${own.length} ${section.verb}</strong><span class="hdl-bar" aria-hidden="true"><span style="width:${Math.round((done / own.length) * 100)}%"></span></span></div>`;
      }).join('');
    }

    // More than 13 steps don't fit one row (their labels touch), so the path
    // takes two rows of equal columns (2026-12-27, Module 5's 16 steps).
    function path(list) {
      const cols = list.length > 13 ? Math.ceil(list.length / 2) : list.length;
      return pathRow(list, list.slice(0, cols), cols) + (list.length > cols ? pathRow(list, list.slice(cols), cols) : '');
    }

    function pathRow(all, row, cols) {
      const heads = sections.map((section) => {
        const own = row.filter((step) => step.section === section.id);
        if (!own.length) return '';
        const done = all.filter((step) => step.section === section.id).every((step) => step.state === 'done');
        return `<span class="hdl-path-head is-${section.id}${done ? ' is-done' : ''}" style="--hdl-span:${own.length}" aria-hidden="true">${section.title}</span>`;
      }).join('');
      const nodes = row.map((step, i) => {
        const section = sections.find((entry) => entry.id === step.section);
        const first = i > 0 && row[i - 1].section !== step.section;
        // step.circle: an icon class for a step whose number is a word (Start Here).
        // A locked Prove It (it has a lock note) shows a lock, so phones without a tooltip see it too (2026-12-27).
        const note = lockNote(step);
        const inner = `<span class="hdl-circle" aria-hidden="true">${step.state === 'done' ? '<i class="ri-check-line"></i>' : note ? '<i class="ri-lock-line"></i>' : step.circle ? `<i class="${step.circle}"></i>` : step.num}</span><span class="hdl-node-label" aria-hidden="true">${esc(step.short)}</span>`;
        return `<li class="hdl-node is-${step.look}${first ? ' is-first' : ''}"${note ? ` title="${esc(note)}"` : ''}>${stepLink(step, 'hdl-node-link', inner, `Step ${step.num}, ${section.title}: ${step.short}, ${step.label}${note ? `. ${note}` : ''}`)}</li>`;
      }).join('');
      return `<div class="hdl-path-heads" style="--hdl-cols:${cols}">${heads}</div><ol class="hdl-nodes" style="--hdl-cols:${cols}">${nodes}</ol>`;
    }

    function upNext(list) {
      const next = list.find((step) => step.isNext);
      const message = '<button type="button" class="hdl-stuck" data-hdl-message><i class="ri-message-3-line" aria-hidden="true"></i> Stuck? Message Instructor</button>';
      if (next) {
        const line = next.state === 'returned' ? 'Returned by your instructor.' : '';
        // While the Prove It waits for the labs: say so (2026-12-26).
        const prove = list.find((step) => lockNote(step));
        return `<div class="hdl-next">
      <div><span class="hdl-pill"><i class="ri-play-fill" aria-hidden="true"></i> Up Next</span>
        <h3>${next.num} · ${esc(next.title)}</h3>
        ${line ? `<p>${line}</p>` : ''}
        ${prove ? `<p class="hdl-next-lock"><i class="ri-lock-line" aria-hidden="true"></i> ${prove.num} · ${esc(prove.title)}: Locked. ${esc(lockNote(prove))}</p>` : ''}</div>
      <div class="hdl-next-actions">${stepLink(next, 'hdl-continue', 'Continue <i class="ri-arrow-right-line" aria-hidden="true"></i>')}${message}</div>
    </div>`;
      }
      const waiting = list.find((step) => step.state === 'review');
      return `<div class="hdl-next is-waiting">
    <div><h3>${waiting ? 'Waiting for Your Instructor' : 'All Steps Done'}</h3>
      <p>${waiting ? `${waiting.num} · ${esc(waiting.title)} is submitted.` : `You finished every step in Module ${N}.`}</p></div>
    <div class="hdl-next-actions">${message}</div>
  </div>`;
    }

    function progress(list) {
      const done = list.filter((step) => step.state === 'done').length;
      const percent = Math.round((done / list.length) * 100);
      const all = done === list.length;
      return `<div class="hdl-progress-row">
      <div class="hdl-ring${all ? ' is-done' : ''}" role="img" aria-label="Module ${N} progress: ${percent} percent">
        <svg viewBox="0 0 150 150" aria-hidden="true"><circle class="hdl-ring-track" cx="75" cy="75" r="60"></circle>${done ? `<circle class="hdl-ring-arc" cx="75" cy="75" r="60" pathLength="100" stroke-dasharray="${percent} 100" transform="rotate(-90 75 75)"></circle>` : ''}</svg>
        <span aria-hidden="true">${all ? '<i class="ri-check-line"></i>' : `${percent}%`}</span>
      </div>
      <div><h2 id="${P}-progress-title">Your Progress</h2><p>${done} of ${list.length} steps done</p></div>
    </div>
    ${Object.values(m.saves).includes('failed') ? '<p class="hdl-save-failed" role="alert">A lesson didn’t save, so it is not marked done yet. Open it and go to its last page to try again.</p>' : ''}
    ${upNext(list)}`;
    }

    function groups(list) {
      return sections.map((section) => {
        const own = list.filter((step) => step.section === section.id);
        const done = own.filter((step) => step.state === 'done').length;
        const has = (value) => own.some((step) => step.state === value);
        const active = own.some((step) => step.isNext) || has('returned');
        const look = done === own.length ? 'done' : active ? 'next' : has('review') ? 'review' : done ? 'next' : 'todo';
        // A group stays Not Started until a step in it is done or submitted;
        // look (the color) still marks the group the next step is in.
        const begun = done || has('review');
        const chip = has('returned') ? 'Returned' : { done: 'Done', next: begun ? 'In Progress' : 'Not Started', review: 'In Review', todo: 'Not Started' }[look];
        const open = m.open[section.id] ?? own.some((step) => step.isNext);
        const rows = own.map((step) => `<li>${stepLink(step, `hdl-row is-${step.look}`, `<span class="hdl-row-icon" aria-hidden="true"><i class="${step.locked ? 'ri-lock-line' : step.icon}"></i></span><span class="hdl-row-title">${step.num} · ${esc(step.title)}${lockNote(step) || step.news ? `<span class="hdl-row-note">${esc(lockNote(step) || step.news)}</span>` : ''}</span><span class="hdl-chip">${step.label}</span>`)}</li>`).join('');
        return `<div class="hdl-group is-${look}">
      <h2><button type="button" class="hdl-group-head" data-hdl-group="${section.id}" aria-expanded="${open}" aria-controls="${P}-group-${section.id}">
        <i class="${section.icon}" aria-hidden="true"></i><span class="hdl-group-name">${section.title}</span>
        <span class="hdl-group-count">${done} of ${own.length} done</span>
        <span class="hdl-chip">${chip}</span>
        <span class="hdl-chevron" aria-hidden="true"><i class="ri-arrow-down-s-line"></i></span>
      </button></h2>
      <div id="${P}-group-${section.id}"${open ? '' : ' hidden'}><ul class="hdl-rows">${rows}</ul></div>
    </div>`;
      }).join('');
    }

    // A module's parts with their tasks left, from its registered steps. null when unknown.
    function tasksOf(key, user) {
      const other = key === cfg.moduleKey ? m : get(key);
      return other ? other.tasksLeft(user) : null;
    }

    // "3 Tasks to Complete:", then one chip per part: "Learn It · 2 left", or a green "Learn It · Done".
    function tasksBox(parts) {
      const total = parts.reduce((sum, part) => sum + part.left, 0);
      return `<p>${total} ${total === 1 ? 'Task' : 'Tasks'} to Complete:</p><ul>${parts.map((part) => (part.left
        ? `<li class="hdl-task">${esc(part.title)} · ${part.left} left</li>`
        : `<li class="hdl-task is-done"><i class="ri-check-line" aria-hidden="true"></i> ${esc(part.title)} · Done</li>`)).join('')}</ul>`;
    }

    // "Your Modules": all 12 in display order, with the real pass and unlock rules.
    function moduleList(user, prog) {
      const keys = (prog.weekGroups || []).flatMap((week) => week.modules || []);
      const passed = (key) => moduleCompletion(prog, key, user).complete;
      // The curriculum page's words: Help Desk overrides some of the shared ones.
      const stateLabel = (value) => (prog.stateLabels || {})[value] || STATE_STYLES[value].label;
      const items = keys.map((key) => {
        const module = prog.modules[key];
        const done = passed(key);
        const current = key === cfg.moduleKey;
        const open = current || (module.status !== 'draft' && hasModuleAccess(user, prog.slug, key));
        let status = done ? 'Passed <span aria-hidden="true">✓</span>' : '';
        if (!status && current) {
          const card = moduleCardState(prog, key, user, true).state;
          status = card === 'awaiting_approval' || card === 'needs_redo' ? stateLabel(card) : 'In Progress';
        }
        if (!status && !open) {
          // A submitted Prove It no longer holds the next module back.
          const unmet = keys.filter((other) => prog.modules[other].number < module.number && !passed(other) && !helpDeskSubmitted(prog, other, user));
          status = unmet.length === 1 && unmet[0] === cfg.moduleKey && !module.isCapstone && isModuleEntitled(user, prog.slug, key) ? `Opens after Module ${N} Prove It` : 'Locked';
        }
        if (!status) status = stateLabel(moduleCardState(prog, key, user, true).state);
        const inner = `<span class="hdl-mod-num">${module.number}</span><span><span class="hdl-mod-title">${esc(title(module.title))}</span><span class="hdl-mod-status">${status}</span></span>`;
        const cls = `hdl-mod${done ? ' is-passed' : ''}${current ? ' is-current' : ''}`;
        // The tasks-left box (2026-12-26): every module not passed. A locked row
        // is not a link, so it takes focus itself; screen readers hear the box
        // through aria-describedby without hovering.
        const parts = done ? null : tasksOf(key, user);
        const boxId = `${P}-tasks-${key}`;
        const described = parts ? ` aria-describedby="${boxId}"` : '';
        // A locked capstone opens the list of what is left (app.js, 2026-12-30).
        const alerts = !open && typeof capstoneAlertApplies === 'function' && capstoneAlertApplies(user, prog.slug, module);
        const row = open ? `<a class="${cls}" href="#/program/${esc(prog.slug)}/module/${module.number}"${current ? ' aria-current="page"' : ''}${described}>${inner}</a>`
          : alerts ? `<button type="button" class="${cls}" data-capstone-alert aria-haspopup="dialog"${described}>${inner}</button>`
            : `<span class="${cls}"${parts ? ` tabindex="0"${described}` : ''}>${inner}</span>`;
        return `<li${parts ? ' class="hdl-mod-item" data-hdl-tasks' : ''}>${row}${parts ? `<div class="hdl-tasks" id="${boxId}">${tasksBox(parts)}</div>` : ''}</li>`;
      }).join('');
      return `<div class="hdl-modlist-head"><strong>Your Modules</strong><span>${keys.filter(passed).length} of ${keys.length} passed</span></div><ul>${items}</ul>`;
    }

    // The lock's message, with a way to the open step. An alert once, when a
    // closed step was asked for.
    function lockNotice() {
      const asked = m.lockAsked;
      if (!lockOn()) {
        // The Prove It lock speaks only when the Prove It was asked for, with a way to the first open lab.
        m.lockAsked = false;
        const lab = asked && proveLockOn() && openLabs()[0];
        return lab ? `<section class="hdl-card hdl-lock" data-hdl-lock tabindex="-1" role="alert">
        <p><i class="ri-lock-line" aria-hidden="true"></i> ${esc(proveLockText())}</p>
        ${stepLink(lab, 'hdl-continue', `Go to ${lab.num} · ${esc(lab.title)}`)}
      </section>
      ` : '';
      }
      const start = steps.find((step) => step.num === cfg.lock.startStep);
      m.lockAsked = false;
      return `<section class="hdl-card hdl-lock" data-hdl-lock tabindex="-1" role="${asked ? 'alert' : 'status'}">
        <p><i class="ri-lock-line" aria-hidden="true"></i> ${esc(cfg.lock.message)}</p>
        ${start ? stepLink(start, 'hdl-continue', `Go to ${start.num} · ${esc(start.title)}`) : ''}
      </section>
      `;
    }

    // A closed step was asked for: Module Home, with the lock's message.
    async function showLock() {
      m.lockAsked = true;
      m.player = null;
      m.screen = null;
      await rerender();
      const notice = document.querySelector(`${SHELL} [data-hdl-lock]`);
      if (notice) { notice.focus({ preventScroll: true }); notice.scrollIntoView(); }
    }

    function home(user, prog) {
      if (m.openUser !== user.userId) { m.openUser = user.userId; m.open = {}; }
      const module = prog.modules[cfg.moduleKey];
      const list = stepsOf(user);
      return `<nav class="hdl-crumbs" aria-label="Breadcrumb"><ol>
        <li><a href="#/portal">My Programs</a></li>
        <li><a href="#/program/${esc(prog.slug)}">IT Help Desk</a></li>
        <li><span aria-current="page">Module ${N}</span></li>
      </ol></nav>

      <section class="hdl-header" aria-labelledby="${P}-title">
        <div class="hdl-header-top">
          <p class="hdl-eyebrow">Module ${N} · ${formatInstructionalMinutes(module.durationMinutes)} · Week ${Math.ceil(N / 2)}</p>
          <h1 id="${P}-title">${esc(title(module.title))}</h1>
          <p class="hdl-lede">${text(cfg.objective)}</p>
          <div class="hdl-header-row">
            <div class="hdl-boxes" data-hdl-boxes>${boxes(list)}</div>
            <div class="hdl-modules">
              <button type="button" class="hdl-modules-button" data-menu-toggle aria-expanded="false" aria-controls="${P}-modlist"><i class="ri-menu-2-line" aria-hidden="true"></i> Your Modules <i class="ri-arrow-down-s-line" aria-hidden="true"></i></button>
              <div id="${P}-modlist" data-menu-panel role="region" aria-label="Your modules" class="hidden hdl-modlist">
                ${moduleList(user, prog)}
                <button type="button" class="hdl-modlist-close">Close</button>
              </div>
            </div>
          </div>
        </div>
        <nav class="hdl-path" aria-label="Module ${N} path" data-hdl-path>${path(list)}</nav>
      </section>

      ${lockNotice()}<section class="hdl-card hdl-progress" aria-labelledby="${P}-progress-title" data-hdl-progress>${progress(list)}</section>

      <section class="hdl-groups" aria-label="Module steps" data-hdl-groups>${groups(list)}</section>${deck ? `
      <button type="button" class="hdl-card hdl-deck-link" data-hdl-jump="${P}-flashcards"><i class="ri-stack-line" aria-hidden="true"></i> Flashcards · Optional, not graded</button>` : ''}`;
    }

    /* ---------------------------------------------------- Flashcards */

    // cfg.flashcards: { sets: [{ id, title, lesson }], cards: [{ id, set,
    // lesson, front, back, exam? }] } (2026-12-27). An optional study aid: no
    // score, no completion, nothing sent to the server. m.deck is the run on
    // screen (page memory). Got It and Still Learning marks stay in this
    // browser, per student and module; Sign Out removes them (savedAt).
    const deck = cfg.flashcards;
    const marksId = `${P}-flashcards`;
    const MIXED_COUNT = 10;
    const deckMarks = () => (m.user && LabRuntime.load(marksId, m.user).marks) || {};

    function deckMark(cardId, value) {
      try {
        LabRuntime.save(marksId, m.user, { labId: marksId, anonymousStudentId: LabRuntime.anonymousStudentId(m.user), marks: { ...deckMarks(), [cardId]: value }, savedAt: new Date().toISOString() });
      } catch (_) { /* storage blocked or full: the mark is not kept */ }
    }

    // One pass through cards (positions in deck.cards). from: a set id or 'mixed'.
    const deckRun = (from, cards) => ({ from, cards, at: 0, turned: false, got: [], done: false });
    const deckCard = () => deck.cards[m.deck.cards[m.deck.at]];
    // Swap Sides shows the meaning first and asks for the term.
    const deckOnTerm = () => m.deck.turned === m.deckSwapped;
    const deckButton = (act, label, cls, key = act, extra = '') => `<button type="button" class="${cls}" data-hdl-deck-act="${act}" data-k="${key}"${extra}>${label}</button>`;
    const cardsIn = (setId) => deck.cards.map((card, i) => [card, i]).filter(([card]) => card.set === setId).map(([, i]) => i);

    function deckPicker() {
      const marks = deckMarks();
      const lessons = [...new Set(deck.sets.map((set) => set.lesson))];
      return `${deckButton('mixed', `Mixed Review · ${Math.min(MIXED_COUNT, deck.cards.length)} cards`, 'hdl-continue', 'mixed')}
      ${lessons.map((lesson) => {
    const step = steps.find((entry) => entry.num === lesson);
    return `<h3>Lesson ${esc(lesson)}${step ? ` · ${esc(step.title)}` : ''}</h3>
      <div class="hdl-deck-sets">${deck.sets.filter((set) => set.lesson === lesson).map((set) => {
    const own = cardsIn(set.id);
    const got = own.filter((i) => marks[deck.cards[i].id] === 'got').length;
    return deckButton('set', `<strong>${esc(set.title)}</strong><span>${own.length} cards${got ? ` · ${got} marked Got It` : ''}</span>`, 'hdl-deck-set', `set:${set.id}`, ` data-value="${esc(set.id)}"`);
  }).join('')}</div>`;
  }).join('')}`;
    }

    // Only the side on screen is drawn, so a screen reader can't read the answer early.
    function deckCardHtml(turning) {
      const card = deckCard();
      const term = deckOnTerm();
      return `<p class="hdl-deck-count">Card ${m.deck.at + 1} of ${m.deck.cards.length}</p>
      <div class="hdl-deck-card${term ? '' : ' is-meaning'}${turning ? ' is-turning' : ''}">
        ${term
    ? `<p class="hdl-deck-term">${text(card.front)}</p>${card.exam ? `<p class="hdl-deck-exam"><strong>On the Exam:</strong> ${text(card.exam)}</p>` : ''}`
    : `<p>${text(card.back)}</p><p class="hdl-deck-from">From Lesson ${esc(card.lesson)}</p>`}
      </div>
      <div class="hdl-deck-row">${deckButton('flip', 'Flip Card', 'hdl-continue')}${deckButton('got', 'Got It', 'hdl-back')}${deckButton('learning', 'Still Learning', 'hdl-back')}</div>
      <div class="hdl-deck-row">${deckButton('shuffle', 'Shuffle', 'hdl-find')}${deckButton('swap', 'Swap Sides', 'hdl-find', 'swap', ` aria-pressed="${m.deckSwapped}"`)}${deckButton('sets', 'Back to Sets', 'hdl-find')}</div>`;
    }

    function deckSummary() {
      const { got, cards } = m.deck;
      const all = got.length === cards.length;
      return `<p class="hdl-deck-summary" tabindex="-1" data-hdl-deck-focus>You marked ${got.length} of ${cards.length} Got It.${all ? ' Every card is Got It.' : ''}</p>
      <div class="hdl-deck-row">${all ? '' : deckButton('again', 'Run Still Learning Cards Again', 'hdl-continue')}${deckButton('sets', 'Back to Sets', 'hdl-back')}</div>`;
    }

    function deckHtml(turning) {
      // The deck sits under Module Home, outside the engine's steps, so it checks the module lock itself.
      if (lockOn()) {
        const start = steps.find((step) => step.num === cfg.lock.startStep);
        return `<div class="hdl-deck-locked"><p><i class="ri-lock-line" aria-hidden="true"></i> ${esc(cfg.lock.message)}</p>${start ? stepLink(start, 'hdl-continue', `Go to ${start.num} · ${esc(start.title)}`) : ''}</div>`;
      }
      if (!m.deck) return deckPicker();
      return m.deck.done ? deckSummary() : deckCardHtml(turning);
    }

    // module.flashcards(): the section a module places in its `after` HTML.
    function flashcards() {
      if (!deck) return '';
      return `<section class="its01-section hdl-deck-section" id="${P}-flashcards" aria-labelledby="${P}-flashcards-title">
      <div class="its01-section-heading"><span><i class="ri-stack-line" aria-hidden="true"></i></span><div><p class="its01-kicker">Reference — not a graded step</p><h2 id="${P}-flashcards-title" tabindex="-1">Flashcards</h2></div></div>
      <p>Run a set before a check, or any time you have five minutes. Flashcards are optional and are not graded.</p>
      <div class="hdl-deck" data-hdl-deck>${deckHtml()}</div>
      <p class="its01-sr-only" data-hdl-deck-live aria-live="polite"></p>
    </section>`;
    }

    // What the screen reader hears after a change: the side showing, or the result.
    function deckSays() {
      if (!m.deck) return '';
      if (m.deck.done) return `You marked ${m.deck.got.length} of ${m.deck.cards.length} Got It.`;
      const term = deckOnTerm();
      const card = deckCard();
      const side = term ? `${card.front}${card.exam ? `. On the Exam: ${card.exam}` : ''}` : card.back;
      return `${term ? 'Front' : 'Back'} of card ${m.deck.at + 1} of ${m.deck.cards.length}: ${side.replace(/\*\*|`/g, '')}`;
    }

    function deckDraw(focusKey, turning) {
      const box = document.querySelector(`${SHELL} [data-hdl-deck]`);
      if (!box) return;
      box.innerHTML = deckHtml(turning);
      const target = (focusKey && box.querySelector(`[data-k="${focusKey}"]`)) || box.querySelector('[data-hdl-deck-focus]');
      if (target && typeof target.focus === 'function') target.focus({ preventScroll: true });
      const live = document.querySelector(`${SHELL} [data-hdl-deck-live]`);
      if (live) live.textContent = deckSays();
    }

    // act: set, mixed, flip, got, learning, shuffle, swap, sets, again, and the
    // arrow keys' prev and next. value: the set id.
    function deckAction(act, value) {
      if (!deck || !m.user || lockOn()) return;
      const run = m.deck;
      let focus = 'flip';
      if (act === 'set') {
        const own = cardsIn(value);
        if (!own.length) return;
        m.deck = deckRun(value, own);
      } else if (act === 'mixed') m.deck = deckRun('mixed', shuffled(deck.cards.length).slice(0, MIXED_COUNT));
      else if (!run) return;
      else if (act === 'sets') { focus = run.from === 'mixed' ? 'mixed' : `set:${run.from}`; m.deck = null; }
      else if (act === 'again') {
        const left = run.cards.filter((i) => !run.got.includes(i));
        if (!run.done || !left.length) return;
        m.deck = deckRun(run.from, left);
      } else if (run.done) return;
      else if (act === 'flip') run.turned = !run.turned;
      else if (act === 'swap') { m.deckSwapped = !m.deckSwapped; run.turned = false; focus = 'swap'; }
      else if (act === 'shuffle') { m.deck = deckRun(run.from, shuffled(run.cards.length).map((i) => run.cards[i])); focus = 'shuffle'; }
      else if (act === 'prev') { if (!run.at) return; run.at -= 1; run.turned = false; }
      else if (act === 'got' || act === 'learning' || act === 'next') {
        const index = run.cards[run.at];
        if (act !== 'next') {
          deckMark(deck.cards[index].id, act);
          run.got = run.got.filter((i) => i !== index).concat(act === 'got' ? [index] : []);
        }
        run.turned = false;
        if (run.at === run.cards.length - 1) run.done = true; else run.at += 1;
      } else return;
      deckDraw(focus, act === 'flip');
    }

    /* -------------------------------------------------------- Blocks */

    function diagram(key) {
      const d = cfg.diagrams && cfg.diagrams.data[key];
      const draw = cfg.diagrams && cfg.diagrams.draw[key];
      if (!d || !draw) return '';
      return `<figure class="its01-dg" data-hdl-diagram="${esc(key)}">
    <p class="its01-dg-heading">${esc(d.title)}</p>
    ${draw('wide')}
    ${draw('narrow')}
    <p class="its01-sr-only" id="${P}-dg-${esc(key)}-desc">${esc(cfg.diagrams.words(key))}</p>
    ${d.caption ? `<figcaption>${esc(d.caption)}</figcaption>` : ''}
  </figure>`;
    }

    // Block types: h (sub-heading), h5 (a smaller heading under it), p, ul,
    // ol, note ({ title, text }), table ({ caption, head, rows }) and diagram
    // (a key of the module's diagrams). In p, ul and ol text, **...** is emphasized.
    function blocks(list) {
      return list.map((block) => {
        if (block.h) {
          const reading = readingOf(block);
          // Students see the lesson numbers, from the steps. The data keeps
          // 'Reading N', which names the saved done mark.
          const step = reading && stepOfReading(reading);
          const named = itsReadingNumberOf(block);
          const heading = !reading ? block.h : !named ? `Lesson ${step ? step.num : `${N}.${reading}`} · ${block.h}` : step ? block.h.replace(/^Reading \S+/, `Lesson ${step.num}`) : block.h.replace(/^Reading /, `Lesson ${N}.`);
          return `<h4${reading ? ` id="${P}-reading-${reading}"` : ''}>${esc(heading)}</h4>`;
        }
        if (block.h5) return `<h5>${esc(block.h5)}</h5>`;
        if (block.p) return `<p>${text(block.p)}</p>`;
        // An item may be several lines (an array): one line each, never joined by a comma.
        const itemHtml = (item) => `<li>${[].concat(item).map(text).join('<br>')}</li>`;
        if (block.ul) return `<ul>${block.ul.map(itemHtml).join('')}</ul>`;
        if (block.ol) return `<ol>${block.ol.map(itemHtml).join('')}</ol>`;
        if (block.table) return table(block.table);
        if (block.diagram) return diagram(block.diagram);
        // quote: lines shown as an example, one paragraph each (2026-12-30).
        if (block.quote) return `<blockquote class="hdl-quote">${block.quote.map((line) => `<p>${text(line)}</p>`).join('')}</blockquote>`;
        // A note's text is one paragraph, or a list of paragraphs.
        if (block.note) return `<div class="its01-note"><strong>${esc(block.note.title)}</strong>${[].concat(block.note.text).map((paragraph) => `<p>${text(paragraph)}</p>`).join('')}</div>`;
        return '';
      }).join('');
    }

    /* -------------------------------------------------------- Player */

    function reset() {
      m.player = null;
      m.picks = {};
      m.ui = {};
      m.saves = {};
      m.deck = null;
      m.deckSwapped = false;
    }

    // A lesson's blocks: the ones after its "Reading N" heading in the lessons.
    function reading(id) {
      const want = rid(id);
      const source = sourceOf(want);
      if (source) return { lesson: cfg.lessons[source.lesson], blocks: cfg.lessons[source.lesson].blocks, head: {}, first: true, last: true };
      for (const lesson of cfg.lessons) {
        let start = -1;
        for (let i = 0; i <= lesson.blocks.length; i += 1) {
          const number = i < lesson.blocks.length ? readingOf(lesson.blocks[i]) : -1;
          if (start >= 0 && number) return { lesson, blocks: lesson.blocks.slice(start, i), head: lesson.blocks[start - 1], first: start === 1, last: i === lesson.blocks.length };
          if (number === want) start = i + 1;
        }
      }
      return null;
    }

    // A page may have no questions (check omitted).
    const pageQuestions = (id, page) => [players[id][page].check, ...(players[id][page].more || [])].filter(Boolean);
    // page.warm (2026-12-27): one question from an earlier lesson, drawn first
    // on the page. It is not one of pageQuestions, so their written numbers and
    // older saved places still fit. Its pick is saved as '<lesson>.<page>.w'.
    const warmOf = (id, page) => players[id][page].warm;
    const warmRight = (id, page) => !warmOf(id, page) || (m.picks[`${id}.${page}.w`] || []).includes(warmOf(id, page).answer);
    const questionsRight = (id, page) => warmRight(id, page) && pageQuestions(id, page).every((check, q) => (m.picks[`${id}.${page}.${q}`] || []).includes(check.answer));
    // A page's display order: new each time the page opens (each open sets a new
    // m.player or a new page), and kept while the student retries a wrong pick.
    function pageOrder(id, page) {
      const key = `${id}.${page}`;
      if (!m.pageOrder || m.pageOrder.player !== m.player || m.pageOrder.key !== key) {
        const warm = warmOf(id, page);
        m.pageOrder = { player: m.player, key, ...orderOf(pageQuestions(id, page), (check) => check.options.length), warm: warm ? shuffled(warm.options.length) : null };
      }
      return m.pageOrder;
    }

    // A page counts only when every question on it is right, and its gate (if
    // any: cfg.gates['<lesson>.<page>'], reading saved state) is open.
    function gateOpen(id, page) {
      const gate = cfg.gates && cfg.gates[`${id}.${page}`];
      return !gate || Boolean(gate(state(), m.user, m));
    }
    function pageRight(id, page) {
      return questionsRight(id, page) && gateOpen(id, page);
    }

    // A lesson built from a whole filed lesson (cfg.sources) is done by its
    // module's own saved rule; a reading, by its saved done date.
    const sourceOf = (id) => cfg.sources && cfg.sources[id];
    // saved: { state, readings } read only (savedFor), when this module isn't loaded for the student.
    function doneDate(id, user = m.user, saved = null) {
      const source = sourceOf(id);
      if (source) return user && source.isDone && source.isDone(saved ? saved.state : state(), user) ? true : '';
      if (saved) return typeof saved.readings[itsReadingKey(cfg.moduleKey, id)] === 'string' ? saved.readings[itsReadingKey(cfg.moduleKey, id)] : '';
      return itsReadingDate(user, cfg.moduleKey, id);
    }

    // cfg.newPages (2026-12-30): { <reading>: { before, text } }. The line for a
    // student whose done mark is older than `before`: the lesson has grown since.
    function newPagesLine(id) {
      const news = cfg.newPages && cfg.newPages[id];
      const date = news ? doneDate(id) : '';
      return date && date < news.before ? news.text : '';
    }

    // Every page is open once the lesson has a saved date; otherwise pages open
    // up to the first one whose check isn't right yet.
    function pageOpen(id) {
      const pages = players[id];
      if (doneDate(id)) return pages.length - 1;
      const first = pages.findIndex((_, i) => !pageRight(id, i));
      return first < 0 ? pages.length - 1 : first;
    }

    const placeVersion = (id) => (cfg.placeVersions && cfg.placeVersions[rid(id)]) || undefined;
    // Under LabRuntime's prefix, so Sign Out already removes it.
    const keepKey = (id) => LabRuntime.storageKey(cfg.keepPrefix + id, m.user);

    function keep(id) {
      if (!m.user) return;
      try {
        if (doneDate(id)) { localStorage.removeItem(keepKey(id)); return; }
        const picks = Object.fromEntries(Object.entries(m.picks).filter(([key]) => key.startsWith(`${id}.`)));
        const page = m.player && m.player.reading === id ? m.player.page : 0;
        LabRuntime.save(cfg.keepPrefix + id, m.user, { labId: cfg.keepPrefix + id, anonymousStudentId: LabRuntime.anonymousStudentId(m.user), page, picks, version: placeVersion(id), savedAt: new Date().toISOString() });
        // savedAt is what makes Sign Out remove it (LabRuntime.clearStudentLocalState).
      } catch (_) { /* storage blocked or full: the place lasts until reload */ }
    }

    // Puts an unfinished lesson's stored picks back and returns its stored page.
    // What is stored is checked: anything that doesn't fit the questions is dropped.
    function recall(id) {
      if (doneDate(id)) return 0;
      const stored = LabRuntime.load(cfg.keepPrefix + id, m.user);
      // Saved picks are option positions: after a lesson's options move, its older saves no longer fit.
      const saved = stored.version === placeVersion(id) ? stored : {};
      // Answers still in memory are at least as new as the stored ones, which may have failed to save.
      const inMemory = Object.keys(m.picks).some((key) => key.startsWith(`${id}.`));
      const restore = (key, check) => {
        const list = saved.picks && saved.picks[key];
        if (!inMemory && Array.isArray(list) && list.every((c) => Number.isInteger(c) && c >= 0 && c < check.options.length)) m.picks[key] = [...new Set(list)];
      };
      players[id].forEach((_, page) => {
        pageQuestions(id, page).forEach((check, q) => restore(`${id}.${page}.${q}`, check));
        if (warmOf(id, page)) restore(`${id}.${page}.w`, warmOf(id, page));
      });
      return Number.isInteger(saved.page) && saved.page > 0 ? Math.min(saved.page, pageOpen(id)) : 0;
    }

    // The signed-in student's own ids (it-support-shared.js), current one first.
    const ownIds = () => (typeof itsOwnStudentIds === 'function' ? itsOwnStudentIds(m.user) : [LabRuntime.anonymousStudentId(m.user)]);

    // Another student signed in on this browser: their places are removed.
    function forgetOthers() {
      const mine = ownIds().flatMap((id) => [`.${id}`, `.${id}.unsynced`]);
      const keys = [];
      for (let i = 0; i < localStorage.length; i += 1) keys.push(localStorage.key(i));
      keys.filter((key) => key && key.includes(`.${cfg.keepPrefix}`) && !mine.some((end) => key.endsWith(end))).forEach((key) => localStorage.removeItem(key));
    }

    /* ----------------------------------------------- Browser history */

    // One entry per page, so Back goes to the page before and then to Module Home.
    // The entries keep the page's own address: the portal's router isn't involved.
    function entry(saved = typeof history === 'undefined' ? null : history.state) {
      const found = saved && saved[P];
      return found && m.user && ownIds().includes(found.who) && players[found.reading] ? found : null;
    }

    function push(id, from, to) {
      if (typeof history === 'undefined' || !history.pushState) return;
      const who = LabRuntime.anonymousStudentId(m.user);
      // Otherwise the browser puts Back where the student had scrolled, below the shorter page.
      history.scrollRestoration = 'manual';
      const last = entry();
      m.at = last ? last.n : 0;
      for (let page = from; page <= to; page += 1) history.pushState({ [P]: { who, reading: id, page, n: ++m.at } }, '');
    }

    // After a reload, the entry the browser is on says which page was open.
    function resume() {
      Object.keys(players).forEach((id) => recall(rid(id)));
      const found = entry();
      if (found) m.at = found.n;
      if (found) m.player = { reading: found.reading, page: Math.max(0, Math.min(found.page, pageOpen(found.reading))) };
    }

    // Signed out: drop the lesson held in memory, so Back stores nothing and the
    // next sign-in starts on Module Home.
    function forget() {
      reset();
      m.user = null;
      m.loadedFor = null;
    }

    async function pop(event) {
      if (window.location.hash !== HASH || !m.user) return;
      const found = entry(event.state);
      if (m.unwinding) {
        if (found) history.go(-(found.page + 1));
        else m.unwinding = false;
        return;
      }
      const forward = found && found.n > m.at;
      if (found) m.at = found.n;
      if (found && locked(stepOfReading(found.reading))) { showLock(); return; }
      if (found && m.player && m.player.reading === found.reading) {
        m.player.page = Math.max(0, Math.min(found.page, pageOpen(found.reading)));
        keep(found.reading);
        draw();
        focusTitle();
        return;
      }
      if (found && (!m.player || forward)) {
        m.player = { reading: found.reading, page: Math.max(0, Math.min(found.page, pageOpen(found.reading))) };
        await rerender();
        focusTitle();
        return;
      }
      if (!m.player) return;
      // Back from a lesson's first page. A lesson opened before this one is skipped over.
      m.player = null;
      if (found) { m.unwinding = true; history.go(-(found.page + 1)); }
      await rerender();
      if (typeof window.scrollTo === 'function') window.scrollTo(0, 0);
    }

    /* ---------------------------------------------- Interactive parts */

    const ui = (key, fallback) => (m.ui[key] === undefined ? fallback : m.ui[key]);
    const seen = (key) => ui(key, []);

    // A button that records a choice: data-hdl-set is one value, data-hdl-add
    // collects them.
    function partButton(mode, key, value, pressed, cls, inner, attr = 'aria-pressed', locked = false) {
      return `<button type="button" class="${cls}" data-hdl-${mode}="${key}" data-value="${esc(value)}" data-k="${key}:${esc(value)}" ${attr}="${pressed}"${locked ? ' aria-disabled="true"' : ''}>${inner}</button>`;
    }

    function toggle(key, options, current) {
      return `<div class="hdl-switch" role="group">${options.map(([value, name]) => partButton('set', key, value, current === value, 'hdl-switch-option', esc(name))).join('')}</div>`;
    }

    function cards(key, list, prompt) {
      const open = seen(key);
      return `<ul class="hdl-cards">${list.map((card, i) => {
        const shown = open.includes(String(i));
        return `<li>${partButton('add', key, i, shown, 'hdl-flip', `<strong>${esc(card.name)}</strong><span>${text(card.front)}</span>${shown ? '' : `<em>${esc(prompt)} →</em>`}`, 'aria-expanded')}
      <div class="hdl-flip-back" data-live="${key}:${i}" aria-live="polite">${shown ? card.back : ''}</div></li>`;
      }).join('')}</ul>`;
    }

    // A table as a set of buttons, one per row; the detail shows the other cells.
    // Cells may use **bold** and `code`, as in a table block. An empty cell is left out.
    function explorer(key, data, hint, noun, samples) {
      const found = seen(key);
      const current = ui(`${key}-current`);
      const row = current === undefined ? null : data.rows[Number(current)];
      return `<div class="hdl-part"><p class="hdl-part-label">${esc(data.caption)}. ${esc(hint)}</p>
    <div class="hdl-explore">${data.rows.map((cells, i) => partButton('add', key, i, current === String(i), `hdl-explore-item${found.includes(String(i)) ? ' is-seen' : ''}`,
    `<strong>${found.includes(String(i)) ? '<i class="ri-check-line" aria-hidden="true"></i> ' : ''}${text(cells[0])}</strong>${samples ? `<span>${esc(samples[i])}</span>` : ''}`)).join('')}</div>
    <div class="hdl-detail" data-live="${key}" aria-live="polite">${row ? `<strong>${text(row[0])}</strong>${row.slice(1).map((cell, i) => (cell ? `<p><b>${esc(data.head[i + 1])}:</b> ${text(cell)}</p>` : '')).join('')}` : ''}</div>
    <p class="hdl-count">${found.length} of ${data.rows.length}${noun ? ` ${noun}` : ''} explored</p></div>`;
    }

    // Buttons that each highlight one line and show their list item.
    function finder(key, names, lines, lineOf, itemText) {
      const found = seen(key);
      const current = ui(`${key}-current`);
      const lit = current === undefined ? -1 : lineOf(Number(current));
      return `<ul class="hdl-lines">${lines.map((line, i) => `<li class="${i === lit ? 'is-lit' : ''}">${text(line)}</li>`).join('')}</ul>
    <div class="hdl-finds">${names.map((name, i) => partButton('add', key, i, current === String(i), `hdl-find${found.includes(String(i)) ? ' is-seen' : ''}`, `${found.includes(String(i)) ? '<i class="ri-check-line" aria-hidden="true"></i> ' : ''}${esc(name)}`)).join('')}</div>
    <div class="hdl-detail" data-live="${key}" aria-live="polite">${current === undefined ? '' : `<p>${text(itemText(Number(current)))}</p>`}</div>
    <p class="hdl-count">${found.length} of ${names.length} found</p>`;
    }

    // The tables in `at`, with a button per line that highlights its row.
    // finds: [button label, the row's first cell].
    function rowFinder(filed, at, key, prompt, finds) {
      const current = ui(`${key}-current`);
      const lit = current === undefined ? null : finds[Number(current)];
      const found = seen(key);
      const cells = (row, tag) => row.map((cell) => `<${tag}${tag === 'th' ? ' scope="col"' : ''}>${text(cell)}</${tag}>`).join('');
      return `${at.map((i) => {
        const t = filed[i].table;
        return `<div class="its10-table-wrap" tabindex="0" role="region" aria-label="${esc(t.caption)}"><table class="its10-table"><caption>${esc(t.caption)}</caption><thead><tr>${cells(t.head, 'th')}</tr></thead><tbody>${t.rows.map((row) => `<tr${lit && row[0] === lit[1] ? ' class="is-lit"' : ''}>${cells(row, 'td')}</tr>`).join('')}</tbody></table></div>`;
      }).join('')}
    <div class="hdl-part"><p class="hdl-part-label">${esc(prompt)} Each button highlights the matching table row.</p>
    <div class="hdl-finds">${finds.map(([name], i) => partButton('add', key, i, current === String(i), `hdl-find${found.includes(String(i)) ? ' is-seen' : ''}`, `${found.includes(String(i)) ? '<i class="ri-check-line" aria-hidden="true"></i> ' : ''}${esc(name)}`)).join('')}</div>
    <p class="hdl-count" data-live="${key}" aria-live="polite">${lit ? `${esc(lit[0])}${/[.?!]$/.test(lit[0]) ? '' : ':'} ${text(lit[1])}` : ''}</p></div>`;
    }

    function ticket(tone, rows, foot = '') {
      return `<div class="hdl-ticket is-${tone}" data-live="ticket" aria-live="polite"><dl>${rows.map(([name, value]) => `<dt>${esc(name)}</dt><dd>${esc(value)}</dd>`).join('')}</dl>${foot}</div>`;
    }

    // One line per item, each with its own switch; a pick says Right or Not quite, and why.
    // items: [text, the right choice's value, why].
    function sorter(key, heading, items, choices) {
      return `<div class="hdl-part"><p class="hdl-part-label">${esc(heading)}</p>${items.map(([line, answer, why], i) => {
        const picked = ui(`${key}${i}`);
        return `<div class="hdl-sortline"><p>${esc(line)}</p>${toggle(`${key}${i}`, choices, picked)}
        <p class="hdl-verdict" data-live="${key}${i}" aria-live="polite">${picked === undefined ? '' : `<strong>${picked === answer ? 'Right.' : 'Not quite.'}</strong> ${esc(why)}`}</p></div>`;
      }).join('')}</div>`;
    }

    // Lines the student answers one at a time, each with its own choices; a pick
    // says Right or Not quite, and why when there is a reason.
    // lines: [text, [choice, ...], the right choice, why].
    function pickLines(key, heading, lines) {
      return `<div class="hdl-part"><p class="hdl-part-label">${text(heading)}</p>${lines.map(([line, choices, answer, why], i) => {
        const picked = ui(`${key}${i}`);
        return `<div class="hdl-sortline"><p>${text(line)}</p><div class="hdl-switch" role="group">${choices.map((choice) => partButton('set', `${key}${i}`, choice, picked === choice, 'hdl-switch-option', text(choice))).join('')}</div>
      <p class="hdl-verdict" data-live="${key}${i}" aria-live="polite">${picked === undefined ? '' : `<strong>${picked === answer ? 'Right.' : 'Not quite.'}</strong>${why ? ` ${text(why)}` : ''}`}</p></div>`;
      }).join('')}</div>`;
    }

    // Lines the student puts in order with Move Up and Move Down, then Check
    // Order (2026-12-29). `lines` come in their right order; the kit shuffles
    // them. after: one label per line, shown once the order is right.
    function order(key, heading, lines, { after } = {}) {
      let now = ui(`${key}-order`);
      if (!now) {
        now = shuffled(lines.length);
        // Never start solved.
        if (now.every((line, spot) => line === spot)) now = now.slice(1).concat(now[0]);
        m.ui[`${key}-order`] = now;
      }
      const done = ui(`${key}-right`) === lines.length;
      const move = (line, dir, label, off) => `<button type="button" class="hdl-find" data-hdl-order="${key}" data-value="${dir}:${line}" data-k="${key}:${dir}:${line}" aria-label="${label}: ${esc(lines[line])}"${off ? ' disabled' : ''}>${label}</button>`;
      return `<div class="hdl-part hdl-order"><p class="hdl-part-label">${esc(heading)}</p>
      <ol${done ? ` tabindex="-1" data-k="${key}:done"` : ''}>${now.map((line, spot) => `<li><span>${text(lines[line])}</span>${done
    ? (after ? ` <strong>${esc(after[line])}</strong>` : '')
    : `<span class="hdl-order-moves">${move(line, 'up', 'Move Up', spot === 0)}${move(line, 'down', 'Move Down', spot === lines.length - 1)}</span>`}</li>`).join('')}</ol>
      ${done ? '' : `<button type="button" class="hdl-continue" data-hdl-order="${key}" data-value="check" data-k="${key}:check">Check Order</button>`}
      <p class="hdl-verdict" data-live="${key}" aria-live="polite">${ui(`${key}-said`, '')}</p></div>`;
    }

    // value: 'check', or '<up|down>:<line>'. A right order locks the list.
    function orderAction(key, value) {
      const now = ui(`${key}-order`);
      if (!now || ui(`${key}-right`) === now.length) return;
      if (value === 'check') {
        const right = now.filter((line, spot) => line === spot).length;
        m.ui[`${key}-right`] = right;
        m.ui[`${key}-said`] = right === now.length
          ? `<strong>Right.</strong> All ${right} lines are in order.`
          : `<strong>Not quite.</strong> ${right} of ${now.length} lines are in the right place.`;
        draw(right === now.length ? `${key}:done` : `${key}:check`, key);
        return;
      }
      const [dir, line] = value.split(':');
      const from = now.indexOf(Number(line));
      const to = from + (dir === 'up' ? -1 : 1);
      if (from < 0 || to < 0 || to >= now.length) return;
      const next = now.slice();
      [next[from], next[to]] = [next[to], next[from]];
      m.ui[`${key}-order`] = next;
      m.ui[`${key}-said`] = `Now line ${to + 1} of ${next.length}.`;
      // At an end that button is disabled, so focus goes to the tile's other one.
      const keep = to === 0 ? 'down' : to === next.length - 1 ? 'up' : dir;
      draw(`${key}:${keep}:${line}`, key);
    }

    // Steps worked one at a time; the next shows once this one is right. A
    // step answered right stays answered. done: the ticket rows shown at the end.
    function walk(key, heading, list, done) {
      const right = list.map((step, i) => ui(`${key}${i}`) === String(step.answer));
      const stop = right.indexOf(false);
      const shown = stop < 0 ? list : list.slice(0, stop + 1);
      return `<div class="hdl-part"><p class="hdl-part-label">${esc(heading)}</p>
      <p class="hdl-count">${stop < 0 ? list.length : stop} of ${list.length} steps done</p>
      ${shown.map((step, i) => {
    const picked = ui(`${key}${i}`);
    return `<div class="hdl-walkstep${right[i] ? ' is-right' : ''}"><h3>${esc(step.name)}</h3>${step.ticket ? `<p><b>Ticket ${esc(step.ticket)}</b></p>` : ''}<p>${esc(step.story)}</p><p><b>${esc(step.q)}</b></p>
          <div class="hdl-finds">${step.options.map(([name], c) => partButton('set', `${key}${i}`, c, picked === String(c), 'hdl-find', esc(name), 'aria-pressed', right[i])).join('')}</div>
          <p class="hdl-verdict" data-live="${key}${i}" aria-live="polite">${picked === undefined ? '' : `<strong>${right[i] ? 'Right.' : 'Not quite.'}</strong> ${esc(step.options[Number(picked)][1])}`}</p></div>`;
  }).join('')}
      ${stop < 0 && done ? ticket('good', done) : ''}</div>`;
    }

    // Steps in order; a click shows that step's detail (an example line).
    // loop: { from: step index, label } draws a "go back" note under that step.
    function pipeline(key, heading, list, loop) {
      const found = seen(key);
      const current = ui(`${key}-current`);
      const chosen = current === undefined ? null : list[Number(current)];
      return `<div class="hdl-part"><p class="hdl-part-label">${esc(heading)}</p>
    <ol class="hdl-pipeline">${list.map((step, i) => `<li>${partButton('add', key, i, current === String(i), `hdl-pipe${found.includes(String(i)) ? ' is-seen' : ''}`,
    `<span class="hdl-pipe-num" aria-hidden="true">${found.includes(String(i)) ? '<i class="ri-check-line"></i>' : i + 1}</span><span>${text(step.name)}</span>`)}${loop && loop.from === i ? `<p class="hdl-pipe-loop"><i class="ri-arrow-go-back-line" aria-hidden="true"></i> ${esc(loop.label)}</p>` : ''}</li>`).join('')}</ol>
    <div class="hdl-detail" data-live="${key}" aria-live="polite">${chosen ? `<strong>${text(chosen.name)}</strong><p>${text(chosen.detail)}</p>` : ''}</div>
    <p class="hdl-count">${found.length} of ${list.length} steps explored</p></div>`;
    }

    // A flow of steps, every word shown: each node is a filed block (or text)
    // with an optional title; tone 'go' or 'stop' marks an outcome.
    function verifyFlow(heading, nodes) {
      return `<div class="hdl-part"><p class="hdl-part-label">${esc(heading)}</p>
    <ol class="hdl-flow">${nodes.map((node) => `<li class="hdl-flow-node${node.tone ? ` is-${node.tone}` : ''}">${node.title ? `<strong>${esc(node.title)}</strong>` : ''}${node.block ? blocks([node.block]) : `<p>${text(node.text)}</p>`}</li>`).join('')}</ol></div>`;
    }

    // Groups placed around a hub on a grid ({ name, owns, row, col, hub }); a
    // click shows what the group owns. One column on a phone.
    function hub(key, heading, groupList) {
      const found = seen(key);
      const current = ui(`${key}-current`);
      const chosen = current === undefined ? null : groupList[Number(current)];
      return `<div class="hdl-part"><p class="hdl-part-label">${esc(heading)}</p>
    <div class="hdl-hub">${groupList.map((group, i) => `<div class="hdl-hub-cell${group.hub ? ' is-hub' : ''}" style="--hdl-row:${Number(group.row)};--hdl-col:${Number(group.col)}">${partButton('add', key, i, current === String(i), `hdl-hub-item${found.includes(String(i)) ? ' is-seen' : ''}`,
    `<strong>${found.includes(String(i)) ? '<i class="ri-check-line" aria-hidden="true"></i> ' : ''}${esc(group.name)}</strong>`)}</div>`).join('')}</div>
    <div class="hdl-detail" data-live="${key}" aria-live="polite">${chosen ? `<strong>${esc(chosen.name)}</strong><p>${chosen.label === '' ? '' : `<b>${esc(chosen.label || 'Owns')}:</b> `}${text(chosen.owns)}</p>` : ''}</div>
    <p class="hdl-count">${found.length} of ${groupList.length} groups explored</p></div>`;
    }

    // Items the student ticks off (page memory only). A page gate can wait
    // for every tick: kit.ticked(key) === items.length.
    function checklist(key, heading, items) {
      const on = seen(key);
      return `<div class="hdl-part"><p class="hdl-part-label">${esc(heading)}</p>
    <ul class="hdl-ticks">${items.map((item, i) => {
    const isOn = on.includes(String(i));
    return `<li><button type="button" class="hdl-tick" data-hdl-tick="${key}" data-value="${i}" data-k="${key}:${i}" aria-pressed="${isOn}"><span class="hdl-tick-box" aria-hidden="true">${isOn ? '<i class="ri-check-line"></i>' : ''}</span><span>${text(item)}</span></button></li>`;
  }).join('')}</ul>
    <p class="hdl-count" data-live="${key}" aria-live="polite">${on.length} of ${items.length} ticked</p></div>`;
    }
    const ticked = (key) => seen(key).length;

    // What a module's own parts draw with.
    const kit = { ui, seen, button: partButton, toggle, cards, explorer, finder, rowFinder, ticket, sorter, pickLines, order, walk, pipeline, verifyFlow, hub, checklist, ticked, text, table, blocks };

    /* ------------------------------------------------------ Lesson page */

    // page.parts: part names drawn after the page's blocks (Module 1's orientation
    // check, Module 3's practice pages; usually a page with at: []).
    function pageBlocks(page, list) {
      return page.at.map((i) => {
        const swap = page.swap && page.swap[i];
        const after = page.after && page.after[i];
        return `${swap ? cfg.parts[swap](list, kit) : blocks([list[i]])}${after ? cfg.parts[after](list, kit) : ''}`;
      }).join('') + (page.parts || []).map((name) => cfg.parts[name](list, kit)).join('');
    }

    // One page question's choices and feedback. picks: the choices already made.
    // order: the choice numbers as shown. attr(c): the button's click and focus marks.
    function questionBody(check, picks, order, attr, promptId, live) {
      const settled = picks.includes(check.answer);
      const last = picks[picks.length - 1];
      const options = order.map((c, spot) => {
        const picked = picks.includes(c);
        return `<button type="button" class="its01-choice${picked ? (c === check.answer ? ' is-answer' : ' is-wrong') : ''}" ${attr(c)} aria-pressed="${picked}"${settled || picked ? ' aria-disabled="true"' : ''}><span>${LETTERS[spot]}</span> ${text(check.options[c][0])}</button>`;
      }).join('');
      const feedback = last === undefined ? '' : `<p class="its01-check-result ${settled ? 'is-right' : 'is-wrong'}"><i class="${settled ? 'ri-check-line' : 'ri-close-line'}" aria-hidden="true"></i> <strong>${settled ? 'Correct.' : 'Not quite.'}</strong> ${text(check.options[last][1])}</p>`;
      return `<p class="its01-check-prompt" id="${promptId}">${text(check.q)}</p>
      <div class="its01-choices" role="group" aria-labelledby="${promptId}">${options}</div>
      <div data-live="${live}" aria-live="polite">${feedback}</div>`;
    }

    // The warm-up, above the page's blocks (page.warm).
    function pageWarm(id, index) {
      const warm = warmOf(id, index);
      if (!warm) return '';
      const body = questionBody(warm, m.picks[`${id}.${index}.w`] || [], pageOrder(id, index).warm, (c) => `data-hdl-warm="${c}" data-k="warm:${c}"`, `${P}-page-warm`, 'warm');
      return `<section class="hdl-understand hdl-warm" aria-labelledby="${P}-warm-title">
    <h3 id="${P}-warm-title">Warm-Up: From an Earlier Lesson</h3>
    <div class="hdl-question">${body}</div>
  </section>`;
    }

    // A wrong pick says why (never the right answer) and the student tries again. Not graded and not saved.
    function pageCheck(id, index) {
      const questions = pageQuestions(id, index);
      if (!questions.length) return '';
      const order = pageOrder(id, index);
      // q and c are the written numbers (picks keep them); shown and spot are the places on screen.
      const body = order.q.map((q, shown) => `<div class="hdl-question">
      ${questions.length > 1 ? `<p class="hdl-question-num">Question ${shown + 1} of ${questions.length}</p>` : ''}
      ${questionBody(questions[q], m.picks[`${id}.${index}.${q}`] || [], order.c[q], (c) => `data-hdl-pick="${q}.${c}" data-k="pick:${q}.${c}"`, `${P}-page-q${q}`, `pick${q}`)}
    </div>`).join('');
      return `<section class="hdl-understand" aria-labelledby="${P}-understand-title">
    <h3 id="${P}-understand-title">Check Your Understanding</h3>
    ${body}
  </section>`;
    }

    // A reading's own "What You'll Learn" and "Coming up" sit on its heading block
    // ({ h, learn, comingUp }); otherwise the filed lesson's apply (see playerHtml).
    function playerDone(id, lesson, lastReading, head = {}) {
      const comingUp = head.comingUp || (lastReading || !cfg.comingUpOnLast ? lesson.comingUp : '');
      const pages = players[id];
      const save = m.saves[id];
      const unsaved = !sourceOf(id) && !doneDate(id) && pages.every((_, i) => pageRight(id, i));
      if (save === 'saving') return '<div class="hdl-card hdl-done" role="status" tabindex="-1" data-hdl-done><p>Saving…</p></div>';
      if (save === 'failed' || unsaved) {
        return `<div class="hdl-card hdl-done" role="alert" tabindex="-1" data-hdl-done><p>That didn’t save, so this lesson is not marked done yet. Try again.</p>
      <button type="button" class="hdl-continue" data-hdl-save-retry data-k="retry">Try Again</button></div>`;
      }
      // The last check must be right on this visit too: a revisit of a done lesson shows no card until then.
      if (!doneDate(id) || !pageRight(id, pages.length - 1)) return '';
      const step = stepOfReading(id);
      const next = stepAfter(step);
      const all = pages.every((_, i) => pageRight(id, i));
      const total = pages.reduce((sum, _, i) => sum + pageQuestions(id, i).length + (warmOf(id, i) ? 1 : 0), 0);
      return `<div class="hdl-card hdl-done" role="status" tabindex="-1" data-hdl-done data-live="done">
    <span class="hdl-done-pill">${step.num} · Done</span>
    <h2>${esc((sourceOf(id) && sourceOf(id).doneTitle) || 'You Finished the Lesson')}</h2>
    <p>${all && total && !(sourceOf(id) && sourceOf(id).noCount) ? `All ${total} checks answered. ` : ''}${esc((sourceOf(id) && sourceOf(id).doneText) || `This lesson now counts as done on Module ${N} Home.`)}</p>
    ${comingUp ? `<div class="its01-preview"><i class="ri-arrow-right-circle-line" aria-hidden="true"></i><span><strong>Coming up in your lab:</strong> ${esc(comingUp)}</span></div>` : ''}
    ${next ? `<button type="button" class="hdl-continue" data-hdl-next="${next.num}" data-k="next-step">Next: ${next.num} · ${esc(next.title)}</button>` : ''}
  </div>`;
    }

    function crumbs(prog, num) {
      return `<nav class="hdl-crumbs" aria-label="Breadcrumb"><ol>
      <li><a href="#/portal">My Programs</a></li>
      <li><a href="#/program/${esc(prog.slug)}">IT Help Desk</a></li>
      <li><a href="#/program/${esc(prog.slug)}/module/${N}">Module ${N}</a></li>
      <li><span aria-current="page">${num}</span></li>
    </ol></nav>`;
    }

    function playerHtml(prog) {
      const { reading: id, page: index } = m.player;
      const pages = players[id];
      const page = pages[index];
      const { lesson, blocks: list, head, first, last: lastReading } = reading(id);
      const learn = head.learn || (first ? lesson.learn : null);
      const step = stepOfReading(id);
      const done = Boolean(doneDate(id));
      const open = pageOpen(id);
      const right = done ? pages.length : pages.filter((_, i) => pageRight(id, i)).length;
      const pageTitle = (p) => p.title || list[p.h].h5 || list[p.h].h;
      const last = index === pages.length - 1;
      const canGo = !last && (done || pageRight(id, index));
      const rows = pages.map((p, i) => {
        const ticked = done || pageRight(id, i);
        return `<li><button type="button" class="hdl-toc-row${ticked ? ' is-done' : ''}" data-hdl-page="${i}" data-k="page:${i}"${i === index ? ' aria-current="step"' : ''}${i > open ? ' disabled' : ''}><span class="hdl-toc-mark" aria-hidden="true">${ticked ? '<i class="ri-check-line"></i>' : i + 1}</span><span>${esc(pageTitle(p))}</span>${ticked ? '<span class="its01-sr-only">, done</span>' : ''}</button></li>`;
      }).join('');
      // A source lesson (Start Here) may name its own eyebrow, heading and breadcrumb.
      const own = sourceOf(id) || {};
      return `${crumbs(prog, own.crumb || step.num)}
    <section class="hdl-header" aria-labelledby="${P}-title"><div class="hdl-header-top">
      <p class="hdl-eyebrow">${esc(own.eyebrow || `Learn It · Lesson ${step.num}`)}</p>
      <h1 id="${P}-title">${esc(own.heading || `${step.num} · ${step.title}`)}</h1>
      <p class="hdl-lede">${right} of ${pages.length} Complete</p>${newPagesLine(id) ? `
      <p class="hdl-new-pages">${esc(newPagesLine(id))}</p>` : ''}
    </div></section>
    <div class="hdl-player">
      <nav class="hdl-card hdl-toc" aria-labelledby="${P}-toc-title">
        <h2 id="${P}-toc-title">In This Lesson</h2>
        <span class="hdl-bar" aria-hidden="true"><span style="width:${Math.round((right / pages.length) * 100)}%"></span></span>
        <ol>${rows}</ol>
      </nav>
      <div class="hdl-player-main">
        <article class="hdl-card hdl-page its01-lesson-body">
          <p class="hdl-page-eyebrow">Page ${index + 1} of ${pages.length}</p>
          <h2 tabindex="-1" data-hdl-page-title>${esc(pageTitle(page))}</h2>
          ${index === 0 && learn ? `<h4>What You’ll Learn</h4><ul>${learn.map((item) => `<li>${text(item)}</li>`).join('')}</ul>` : ''}
          ${pageWarm(id, index)}
          ${pageBlocks(page, list)}
          ${pageCheck(id, index)}
        </article>
        <div class="hdl-pager">
          <button type="button" class="hdl-back" data-hdl-page="${index - 1}" data-k="back"${index ? '' : ' disabled'}>Back</button>
          ${!last && !canGo ? `<p>${questionsRight(id, index) ? 'Finish this page to go on.' : warmOf(id, index) ? 'Answer every question on this page to go on.' : 'Answer the check at the end of this page to go on.'}</p>` : ''}
          <button type="button" class="hdl-continue" data-hdl-page="${index + 1}" data-k="forward"${canGo ? '' : ' disabled'}>${last ? 'Last Page' : 'Next Page'}</button>
        </div>
        ${last ? playerDone(id, lesson, lastReading, head) : ''}
      </div>
    </div>`;
    }

    /* --------------------------------------------- Knowledge Check screen */

    function checkIntro(id) {
      const c = m.checks[id];
      const total = questionsOf(id).length;
      const tenths = checkConfig(id).passTenths;
      // A pass being sent again with no answers to show: its save status here.
      const status = c.resend && (c.saving || c.failed) ? checkSaveLine(id) : '';
      return `<div class="hdl-ai-box"><i class="ri-robot-2-line" aria-hidden="true"></i><p>Answer without the assistance of AI. No AI tools for knowledge checks.</p></div>
    <p>${total} questions. To pass, get ${Math.ceil((total * tenths) / 10)} right (${tenths * 10}%). You can retake it.</p>
    ${status}${c.saving ? '' : '<div class="hdl-quiz-actions"><button type="button" class="hdl-continue" data-hdl-quiz="start" data-k="start">Start</button></div>'}`;
    }

    // One question. A pick is only "selected": nothing says whether it is right.
    // index is the place on screen; q and c are the written numbers.
    function checkQuestion(id, index) {
      const order = checkOrder(id);
      const q = order.q[index];
      const question = questionsOf(id)[q];
      const total = questionsOf(id).length;
      const picked = m.checks[id].answers[q];
      const has = picked !== undefined;
      // Roving tabindex: the picked choice, or the first one shown, takes Tab.
      const options = order.c[q].map((c, spot) => `<button type="button" role="radio" class="hdl-option" aria-checked="${picked === c}" tabindex="${(has ? picked === c : spot === 0) ? 0 : -1}" data-hdl-choice="${c}" data-k="choice:${c}"><span class="hdl-option-letter" aria-hidden="true">${LETTERS[spot]}</span><span>${text(question.choices[c])}</span></button>`).join('');
      const last = index === total - 1;
      return `<p class="hdl-page-eyebrow">Question ${index + 1} of ${total}</p>
    <h2 id="${P}-quiz-q" tabindex="-1" data-hdl-quiz-focus>${text(question.q)}</h2>
    <div class="hdl-options" role="radiogroup" aria-labelledby="${P}-quiz-q">${options}</div>
    <div class="hdl-pager">
      <button type="button" class="hdl-back" data-hdl-quiz="back" data-k="back"${index ? '' : ' disabled'}>Back</button>
      ${has ? '' : '<p>Choose an answer to go on.</p>'}
      <button type="button" class="hdl-continue" data-hdl-quiz="${last ? 'submit' : 'next'}" data-k="forward"${has ? '' : ' disabled'}>${last ? 'Submit' : 'Next'}</button>
    </div>`;
    }

    // The save line under a passing result: "Done" only once the account has it.
    function checkSaveLine(id) {
      const c = m.checks[id];
      const num = checkStep(id).num;
      if (c.saving) return '<p class="hdl-quiz-save" role="status">Saving…</p>';
      if (c.failed) {
        return `<p class="hdl-quiz-save is-failed" role="alert">${c.confirmed.done ? `This result didn’t save. Your earlier pass still counts on Module ${N} Home.` : `Your result didn’t save, so ${num} is not marked done yet.`} Try again.</p>
      <button type="button" class="hdl-continue" data-hdl-quiz="retry" data-k="retry">Try Again</button>`;
      }
      if (checkCompleted(id) && !picksDiffer(id)) {
        const at = fieldSets(id)[0].at;
        const when = day(at && state()[at]);
        return `<p class="hdl-quiz-save is-done" role="status"><i class="ri-check-line" aria-hidden="true"></i> Saved. ${num} counts as done on Module ${N} Home${when ? ` (passed ${esc(when)})` : ''}.</p>`;
      }
      return '';
    }

    function reviewLesson(lesson, q) {
      return steps.some((step) => step.num === lesson)
        ? `<button type="button" class="hdl-result-lesson" data-hdl-lesson="${lesson}" data-k="lesson:${q}">Review Lesson ${lesson}</button>`
        : `<a class="hdl-result-lesson" href="#/program/${cfg.program}/module/${lesson.split('.')[0]}" data-hdl-other-lesson="${lesson}" data-k="lesson:${q}">Review Lesson ${lesson}</a>`;
    }

    function checkResults(id) {
      const c = m.checks[id];
      const questions = questionsOf(id);
      const total = questions.length;
      const right = checkRight(id);
      const passed = checkPassed(id);
      const percent = Math.round((right / total) * 100);
      // In this attempt's order, numbered as shown.
      const list = checkOrder(id).q.map((q, i) => {
        const question = questions[q];
        const answer = c.answers[q];
        const ok = answer === question.answer;
        // A wrong answer shows only why that choice is wrong, never the right one.
        const why = ok ? question.why : question.ifWrong[answer];
        // topic and lesson (2026-12-30): what the question covers, and the step
        // number of the lesson to reread. A lesson of this module opens here; one
        // from another module is a link to that module's page.
        const about = question.topic ? `
      <p class="hdl-result-topic">${text(question.topic)}${question.lesson ? ` · ${reviewLesson(question.lesson, q)}` : ''}</p>` : '';
        return `<li class="hdl-result ${ok ? 'is-right' : 'is-wrong'}">
      <p class="hdl-page-eyebrow">Question ${i + 1}</p>
      <p class="hdl-result-q">${text(question.q)}</p>
      <p class="hdl-result-answer"><span>Your answer: <strong>${text(question.choices[answer])}</strong></span> <span class="hdl-result-chip">${ok ? '<i class="ri-check-line" aria-hidden="true"></i> Correct' : '<i class="ri-close-line" aria-hidden="true"></i> Incorrect'}</span></p>
      <p class="hdl-result-why">${text(why)}</p>${about}
    </li>`;
      }).join('');
      const next = stepAfter(checkStep(id));
      const buttons = [
        right < total ? `<button type="button" class="hdl-back" data-hdl-quiz="retake" data-k="retake"${c.saving ? ' disabled' : ''}><i class="ri-restart-line" aria-hidden="true"></i> Retake the Check</button>` : '',
        passed ? '' : `<a class="hdl-continue" href="${HASH}" data-k="review">Review Lessons</a>`,
        passed && next && !c.saving && !c.failed ? `<button type="button" class="hdl-continue" data-hdl-quiz="next-step" data-k="next-step">Next: ${next.num} · ${esc(next.title)}</button>` : '',
      ].filter(Boolean).join('');
      return `<div class="hdl-quiz-score ${passed ? 'is-pass' : 'is-fail'}">
      <p class="hdl-quiz-percent">${percent}%</p>
      <p class="hdl-quiz-count">${right} of ${total} correct</p>
    </div>
    <h2 id="${P}-quiz-result" tabindex="-1" data-hdl-quiz-focus class="hdl-quiz-verdict">${passed ? 'CONGRATULATIONS!' : `You need ${checkConfig(id).passTenths * 10}%. Review the lessons, then retake it.`}</h2>
    ${passed ? checkSaveLine(id) : (checkCompleted(id) ? `<p class="hdl-quiz-save">Your earlier pass still counts on Module ${N} Home.</p>` : '')}
    <ol class="hdl-results">${list}</ol>
    ${buttons ? `<div class="hdl-quiz-actions">${buttons}</div>` : ''}`;
    }

    function checkScreen(prog, id) {
      const c = m.checks[id];
      const step = checkStep(id);
      const at = c.at;
      const body = at === 'results' && checkDone(id) ? checkResults(id) : typeof at === 'number' ? checkQuestion(id, at) : checkIntro(id);
      return `${crumbs(prog, step.num)}
    <section class="hdl-card hdl-quiz" id="${step.target}" aria-labelledby="${P}-quiz-title" data-hdl-check="${id}">
      <h1 id="${P}-quiz-title" class="hdl-quiz-title"${at === 'intro' ? ' tabindex="-1" data-hdl-quiz-focus' : ''}>${step.num} · ${esc(checkConfig(id).data.title)}</h1>
      ${body}
    </section>`;
    }

    /* ------------------------------------------ Prove It instructions */

    // Start opens the queue shift in the simulator (?prove=<moduleKey>); the
    // instructor reviews it. Practice It comes first: the Prove It lock (proveLockOn, 2026-12-26).
    // A submitted attempt has nothing left to open. What it shows comes from
    // the server's attempt (itsLabStatus); the simulator reports back by
    // message (itsProveReceiveMessage). The pass mark is the database's
    // (public.lab_pass_mark(), 70), and a submitted Prove It opens the next
    // module (helpDeskSubmitted in portal/app.js).
    // What opens after this Prove It. The capstone opens only when every earlier
    // module is complete and approved; any other module opens on submit, unless
    // an earlier Prove It is returned (it locks the modules after it; Megan, 2026-12-17).
    function nextModuleLine(prog, number) {
      const next = Object.values((prog && prog.modules) || {}).find((entry) => entry.number === number);
      if (next && next.isCapstone) return `Module ${number}, the capstone, opens once every task in Modules 1 to ${number - 1} is complete and your instructor has approved your Prove Its.`;
      const own = ((prog && prog.modules) || {})[cfg.moduleKey];
      const earlier = own && m.user ? helpDeskFailedModules(prog, m.user).find((entry) => entry.number < own.number) : null;
      return earlier
        ? `Once you resubmit your Module ${earlier.number} Prove It and submit this one, Module ${number} opens.`
        : `Once you submit, Module ${number} opens, even before it’s graded.`;
    }

    function proveScreen(prog) {
      const user = m.user;
      const prove = cfg.prove;
      const status = labStatus(user, prove.labKey);
      const returned = status === 'returned';
      const submitted = status === 'waiting' || status === 'passed';
      const step = steps.find((entry) => entry.labKey === prove.labKey);
      // The ticket count is the rubric's, which matches ui/helpdesk-data.js (a unit test checks it).
      const tickets = (typeof HDESK_PROVE_RUBRICS !== 'undefined' && HDESK_PROVE_RUBRICS[prove.labKey] || {}).ticketCount;
      const facts = [Number.isInteger(tickets) ? `${tickets} tickets` : '', 'No coach'].filter(Boolean);
      // The old "Work Lab N.x, the guided lab, first" line is gone (2026-12-26):
      // the Prove It lock's message on Module Home names the labs still open.
      facts.push(...(prove.facts || []));
      const before = submitted ? '' : `<h2 id="${P}-prove-before">Before You Start</h2>
      <ul class="hdl-prove-list">
        <li>Work alone. Don’t put any course content into an AI tool.</li>
        <li>There are no hints and no right/wrong feedback while you work.</li>
        <li>Your instructor reviews your work and sets your grade.</li>
        ${prove.nextModule ? `<li>${esc(nextModuleLine(prog, prove.nextModule))}</li>` : ''}
        <li>If your result is under 70%, your instructor will ask you to review and redo it.</li>
      </ul>
      <div class="hdl-quiz-actions">
        <a class="hdl-continue" data-hdl-prove-launch href="${esc(itsProveLaunchHref(cfg.moduleKey, user))}" target="_blank" rel="opener"><i class="${returned ? 'ri-restart-line' : 'ri-play-fill'}" aria-hidden="true"></i> ${returned ? `Reopen the ${proveName || 'Prove It'}` : proveName ? `Start the ${proveName}` : 'Start Prove It'}</a>
        <a class="hdl-back" href="${HASH}">Not Yet</a>
      </div>`;
      return `${crumbs(prog, step.num)}
    <section class="hdl-card hdl-prove" id="${step.target}" aria-labelledby="${step.target}-title">
      <p class="hdl-page-eyebrow">${proveName || 'Prove It'} · Graded by Your Instructor</p>
      <h1 id="${step.target}-title" tabindex="-1" data-hdl-quiz-focus>${esc(itsLabTitle(prove.labKey))}</h1>
      <p class="hdl-prove-summary">${esc(prove.summary)}</p>
      <ul class="hdl-prove-facts">${facts.map((fact) => `<li>${esc(fact)}</li>`).join('')}</ul>
      ${before}
      ${itsLabStatusHtml(user, prove.labKey, { label: proveName || 'Prove It', prefix: 'its01', pendingText: prove.pendingText || 'Press Submit in the simulator when you finish the queue.' })}
      ${status === 'passed' && typeof markedLabLinkHtml === 'function' ? `<p>${markedLabLinkHtml(prove.labKey, 'See your score and feedback')}</p>` : ''}
      ${itsRedoNoticeHtml(user, [{ key: prove.labKey, action: `Reopen the ${proveName ? proveName.toLowerCase() : 'Prove It'}, make your changes, then press Resubmit in the simulator. You can resubmit once for each return.` }])}
    </section>`;
    }

    /* ---------------------------------------------------------- View */

    // The whole page. An open lesson, a check or the Prove It instructions take
    // the whole page; Module Home is followed by the module's own sections.
    function view(user, prog, options = {}) {
      load(user);
      if ((m.player && locked(stepOfReading(m.player.reading))) || (m.screen && locked(stepOfScreen(m.screen)))) {
        m.player = null;
        m.screen = null;
        m.lockAsked = true;
      }
      const topbar = moduleTopbar(user, prog, { variant: 'hdesk-v2', moduleNumber: N });
      const screen = m.player ? playerHtml(prog)
        : m.screen === 'prove' && cfg.prove ? proveScreen(prog)
          : m.screen && m.checks[m.screen] ? checkScreen(prog, m.screen) : '';
      if (screen) {
        return `<div class="hdl-shell ${P}-shell">
    ${topbar}
    <main class="its01-main" data-hdl-main>${screen}</main>
  </div>`;
      }
      return `<div class="hdl-shell ${P}-shell">
    ${topbar}
    <main class="its01-main">
      ${home(user, prog)}
${options.after ? options.after() : ''}
    </main>
  </div>`;
    }

    /* ----------------------------------------------------- Re-renders */

    // A full redraw after a lab save, keeping scroll. The shared scroll
    // restore needs the left rail, which this page doesn't have.
    function rerender() {
      return render({ silent: true, preserveView: true });
    }

    // Redraws the parts of Module Home that follow saved work, in place:
    // the module list's button and focus elsewhere stay as they are.
    function refreshHome() {
      const boxesEl = document.querySelector(`${SHELL} [data-hdl-boxes]`);
      if (!boxesEl || !m.user) return;
      const list = stepsOf(m.user);
      // The flashcards follow the lock: redraw them only when it just opened or shut, so a card on screen keeps focus.
      const cardsEl = deck && document.querySelector(`${SHELL} [data-hdl-deck]`);
      if (cardsEl && Boolean(cardsEl.querySelector('.hdl-deck-locked')) !== lockOn()) cardsEl.innerHTML = deckHtml();
      const parts = [['[data-hdl-path]', path], ['[data-hdl-progress]', progress], ['[data-hdl-groups]', groups]]
        .map(([attr, html]) => [document.querySelector(`${SHELL} ${attr}`), html]);
      // A keyboard user on a step link keeps focus on the same link after the redraw.
      const active = document.activeElement;
      const held = parts.find(([el]) => active && el.contains && el.contains(active) === true);
      const at = held ? [...held[0].querySelectorAll('a, button')].indexOf(active) : -1;
      boxesEl.innerHTML = boxes(list);
      parts.forEach(([el, html]) => { el.innerHTML = html(list); });
      // This module's tasks-left box in Your Modules follows the same saves.
      const tasks = document.getElementById(`${P}-tasks-${cfg.moduleKey}`);
      if (tasks) tasks.innerHTML = tasksBox(tasksLeft(m.user));
      const again = at >= 0 && held[0].querySelectorAll('a, button')[at];
      if (again) again.focus({ preventScroll: true });
    }

    // The live region waiting to be refilled: { part, page, timer }.
    let pendingLive = null;

    // Redraws the player in place. Focus stays on the control that was used, and
    // the part's live region is refilled so it is announced. A redraw of the same
    // page before the refill (a save landing) keeps the announcement; a newer pick
    // replaces it, and another page or Module Home cancels it.
    function draw(focusKey, livePart) {
      const main = document.querySelector(`${SHELL} [data-hdl-main]`);
      if (!main || !m.player || !m.user) return;
      // A redraw nobody clicked for (the save finishing) keeps focus where it was.
      const held = main.contains(document.activeElement);
      const key = focusKey || (held && (document.activeElement.dataset || {}).k);
      main.innerHTML = playerHtml(program());
      const control = (key && main.querySelector(`[data-k="${key}"]`))
        || ((key || held) && (main.querySelector('[data-hdl-done]') || main.querySelector('[data-hdl-page-title]')));
      if (control) control.focus({ preventScroll: true });
      const page = `${m.player.reading}:${m.player.page}`;
      if (pendingLive) clearTimeout(pendingLive.timer);
      if (livePart) pendingLive = { part: livePart, page };
      else if (!pendingLive || pendingLive.page !== page) { pendingLive = null; return; }
      const pending = pendingLive;
      // The regions are found again when the timer fires, so a redraw in between
      // never leaves the refill on a region that is no longer on the page.
      const regions = () => {
        const now = document.querySelector(`${SHELL} [data-hdl-main]`);
        const found = [];
        if (now) now.querySelectorAll(`[data-live="${pending.part}"]`).forEach((live) => found.push(live));
        return found;
      };
      const html = regions().map((live) => live.innerHTML);
      regions().forEach((live) => { live.innerHTML = ''; });
      pending.timer = setTimeout(() => {
        if (pendingLive !== pending) return;
        pendingLive = null;
        if (!m.player || `${m.player.reading}:${m.player.page}` !== pending.page) return;
        regions().forEach((live, i) => { live.innerHTML = html[i] === undefined ? live.innerHTML : html[i]; });
      }, 100);
    }

    function focusTitle() {
      const heading = document.querySelector(`${SHELL} [data-hdl-page-title]`);
      if (!heading) return;
      // The redraw may have focused it without scrolling, and focusing it again does nothing.
      heading.blur();
      heading.focus({ preventScroll: false });
    }

    // Redraws an open check or Prove It screen in place. Focus goes to the
    // control named by focusKey, or else to the screen's heading.
    function screenDraw(focusKey) {
      const main = document.querySelector(`${SHELL} [data-hdl-main]`);
      if (!main || !m.screen || m.player || !m.user) return;
      main.innerHTML = m.screen === 'prove' ? proveScreen(program()) : checkScreen(program(), m.screen);
      const target = (focusKey && main.querySelector(`[data-k="${focusKey}"]`)) || main.querySelector('[data-hdl-quiz-focus]');
      if (target && typeof target.focus === 'function') target.focus({ preventScroll: Boolean(focusKey) });
    }

    /* ------------------------------------------------- Player actions */

    // Opens a lesson at its saved page, or (null) goes back to Module Home.
    async function show(id) {
      if (id && locked(stepOfReading(id))) return showLock();
      if (id) {
        const lesson = rid(id);
        const page = recall(lesson);
        m.player = { reading: lesson, page };
        m.ui = {};
        push(lesson, 0, page);
        saveIfLast(lesson);
      } else {
        const found = entry();
        m.player = null;
        // Leave the lesson's history entries too, so Back doesn't reopen it.
        if (found && history.go) { m.unwinding = true; history.go(-(found.page + 1)); }
      }
      await rerender();
      if (typeof window.scrollTo === 'function') window.scrollTo(0, 0);
      if (id) focusTitle();
    }

    function save(id) {
      const user = m.user;
      // A source lesson's done mark is its module's own save.
      if (!user || sourceOf(id) || m.saves[id] === 'saving' || doneDate(id)) return;
      if (!players[id].every((_, i) => pageRight(id, i))) return;
      m.saves[id] = 'saving';
      itsReadingSet(user, cfg.moduleKey, id, true, (ok) => {
        // Another student may have signed in on this tab while the save ran.
        if (!m.user || m.user.userId !== user.userId) return;
        if (ok) { delete m.saves[id]; keep(id); } else m.saves[id] = 'failed';
        // Another lesson may be open by now: leave it alone.
        if (!m.player) refreshHome();
        else if (m.player.reading === id) draw(undefined, 'done');
      });
    }

    function pick(question, choice) {
      const { reading: id, page } = m.player;
      const check = pageQuestions(id, page)[question];
      const key = `${id}.${page}.${question}`;
      const picks = m.picks[key] || [];
      if (picks.includes(check.answer) || picks.includes(choice)) return;
      m.picks[key] = picks.concat(choice);
      keep(id);
      if (page === players[id].length - 1) save(id);
      draw(`pick:${question}.${choice}`, `pick${question}`);
    }

    function pickWarm(choice) {
      const { reading: id, page } = m.player;
      const warm = warmOf(id, page);
      const key = `${id}.${page}.w`;
      const picks = m.picks[key] || [];
      if (!warm || picks.includes(warm.answer) || picks.includes(choice)) return;
      m.picks[key] = picks.concat(choice);
      keep(id);
      if (page === players[id].length - 1) save(id);
      draw(`warm:${choice}`, 'warm');
    }

    function go(page) {
      const { reading: id, page: from } = m.player;
      // An earlier page is already in the browser's history: go back to it.
      const found = entry();
      if (page < from && found && found.reading === id && found.page === from && history.go) { history.go(page - from); return; }
      if (page > from) push(id, from + 1, page);
      m.player.page = page;
      keep(id);
      saveIfLast(id);
      draw();
      focusTitle();
    }

    // Being on the last page saves the lesson once every page is done
    // (save() checks): opening it, reaching it, or a gate opening later.
    function saveIfLast(id) {
      if (m.player && m.player.reading === id && m.player.page === players[id].length - 1) save(id);
    }

    // The module's own save changed something a gate or the lock reads:
    // redraw what is open.
    // livePart: on a player page, the data-live region to announce again after the redraw.
    function refresh(livePart) {
      if (m.player) { saveIfLast(m.player.reading); draw(undefined, livePart); } else if (m.screen) screenDraw(); else rerender();
    }

    // Opens a step: a lesson, a screen, or a section on Module Home.
    function openStep(step) {
      if (locked(step)) return showLock();
      if (step.reading !== undefined) return show(step.reading);
      if (screenOf(step)) return show(null).then(() => screenShow(screenOf(step)));
      return show(null).then(() => focusOnHome(step.target));
    }

    function focusOnHome(id) {
      const target = document.getElementById(id);
      if (!target) return;
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
      target.scrollIntoView();
    }

    // The player's clicks. True when the click was one of them.
    function playerClick(event) {
      if (!m.player) return false;
      const hit = (selector) => event.target.closest(selector);
      // Module Home and the breadcrumb's Module link point at the page already open.
      if (hit(`a[href="${HASH}"]:not([data-hdl-go])`)) {
        event.preventDefault();
        show(null);
        return true;
      }
      const next = hit('[data-hdl-next]');
      if (next) {
        openStep(steps.find((step) => step.num === next.dataset.hdlNext));
        return true;
      }
      const move = hit('[data-hdl-page]');
      if (move) {
        const page = Number(move.dataset.hdlPage);
        if (!move.disabled && page >= 0 && page < players[m.player.reading].length) go(page);
        return true;
      }
      const choice = hit('[data-hdl-pick]');
      if (choice) {
        pick(...choice.dataset.hdlPick.split('.').map(Number));
        return true;
      }
      const warm = hit('[data-hdl-warm]');
      if (warm) {
        pickWarm(Number(warm.dataset.hdlWarm));
        return true;
      }
      if (hit('[data-hdl-save-retry]')) {
        delete m.saves[m.player.reading];
        save(m.player.reading);
        draw('retry');
        return true;
      }
      const tick = hit('[data-hdl-tick]');
      if (tick) {
        const key = tick.dataset.hdlTick;
        const { value } = tick.dataset;
        m.ui[key] = seen(key).includes(value) ? seen(key).filter((v) => v !== value) : [...seen(key), value];
        // A gate can read these: the last tick may finish the lesson.
        if (m.player) saveIfLast(m.player.reading);
        draw(tick.dataset.k, key);
        return true;
      }
      const sorted = hit('[data-hdl-order]');
      if (sorted) {
        orderAction(sorted.dataset.hdlOrder, sorted.dataset.value);
        return true;
      }
      const part = hit('[data-hdl-set], [data-hdl-add]');
      if (part) {
        // A step already answered right stays answered.
        if (part.closest('.hdl-walkstep.is-right')) return true;
        const key = part.dataset.hdlSet || part.dataset.hdlAdd;
        const { value } = part.dataset;
        if (part.dataset.hdlSet) m.ui[key] = value;
        else {
          m.ui[key] = [...new Set([...seen(key), value])];
          m.ui[`${key}-current`] = value;
        }
        // The module may act on a part's pick (cfg.onPart), such as saving a finished sort.
        if (typeof cfg.onPart === 'function') cfg.onPart(key, value, m.ui);
        // A switch above a ticket card announces the card itself.
        const holder = part.closest('.hdl-part');
        const ticketed = part.dataset.hdlSet && holder && holder.querySelector('[data-live="ticket"]');
        // A flip card announces only its own back (its region is named by the card's data-k).
        const flip = String(part.className || '').split(' ').includes('hdl-flip');
        if (m.player) saveIfLast(m.player.reading);
        draw(part.dataset.k, ticketed ? 'ticket' : flip ? part.dataset.k : key);
        return true;
      }
      return false;
    }

    /* ------------------------------------------------- Screen actions */

    // The screen a history entry names, for the student signed in.
    function screenEntry(saved = typeof history === 'undefined' ? null : history.state) {
      return saved && saved[`${P}screen`] && m.user && ownIds().includes(saved.who) ? saved[`${P}screen`] : null;
    }

    // Opens a check or the Prove It in the page, or (null) goes back to Module
    // Home. The screen gets one history entry, so Back returns to Module Home.
    async function screenShow(screen, tries = 0) {
      // Leaving a lesson unwinds its history entries first (show(null)).
      if (m.unwinding && tries < 40) return new Promise((resolve) => { setTimeout(() => resolve(screenShow(screen, tries + 1)), 50); });
      // The student may have left the module meanwhile: then there is nothing to open.
      if (screen && window.location.hash !== HASH) return;
      if (screen && locked(stepOfScreen(screen))) return showLock();
      const found = screenEntry();
      m.screen = screen;
      if (typeof history !== 'undefined' && history.pushState) {
        if (screen) history[found ? 'replaceState' : 'pushState']({ [`${P}screen`]: screen, who: LabRuntime.anonymousStudentId(m.user) }, '');
        else if (found) history.back();
      }
      await rerender();
      if (typeof window.scrollTo === 'function') window.scrollTo(0, 0);
      const heading = screen && document.querySelector(`${SHELL} [data-hdl-quiz-focus]`);
      if (heading) heading.focus({ preventScroll: true });
    }

    // Back and Forward between Module Home and an open screen.
    function screenPop(event) {
      if (window.location.hash !== HASH || !m.user || m.unwinding || m.player) return;
      const screen = screenEntry(event.state);
      if (screen === m.screen) return;
      if (screen && locked(stepOfScreen(screen))) { showLock(); return; }
      m.screen = screen;
      rerender();
    }

    // Closes the screen, then opens the step after it.
    async function showOnHome(step) {
      if (locked(step)) { showLock(); return; }
      if (step.reading !== undefined) { await screenShow(null); show(step.reading); return; }
      if (screenOf(step)) { screenShow(screenOf(step)); return; }
      await screenShow(null);
      focusOnHome(step.target);
    }

    // Saves a passing result, with its answers. "Done" shows only once the account
    // confirms it (checkCompleted); while it saves, the results say Saving….
    // If the account reports the save failed, the saved state goes back to the
    // last one the account confirmed (a first pass loses its tick, a passing
    // retake keeps the old pass), the results stay on screen and Try Again shows.
    // An unknown result counts as saved, as before. Only the newest save may undo
    // itself, and a result for another student who has since signed in is ignored.
    function saveCheck(id) {
      const c = m.checks[id];
      const saved = state();
      const userId = m.user && m.user.userId;
      const picks = picksToSave(id);
      const now = new Date().toISOString();
      fieldSets(id).forEach((set) => {
        saved[set.done] = true;
        if (set.at && !saved[set.at]) saved[set.at] = now;
        if (set.picks) saved[set.picks] = JSON.parse(JSON.stringify(picks));
      });
      const written = { done: true, fields: savedFields(id, saved) };
      const seq = ++c.seq;
      c.failed = false;
      c.saving = true;
      cfg.state.save((ok) => settleCheck(id, seq, userId, written, ok));
    }

    // One save's result: the newest save owns the page state and the lock.
    function settleCheck(id, seq, userId, written, ok) {
      const c = m.checks[id];
      // Another student is on the page now: this result is not theirs.
      if (m.user && m.user.userId !== userId) return;
      // The page is closing: keep the unsynced pass for the next load. If the
      // page stays after all, the result is settled then (register). A redraw
      // meanwhile may have resent the state and saved it: with the marker
      // gone, the newest local state (this pass) is on the server.
      if (m.leaving && ok !== true) {
        m.held.push(() => settleCheck(id, seq, userId, written, m.user && cfg.state.id && !LabRuntime.isCaseStateUnsynced(cfg.state.id, m.user) ? true : ok));
        return;
      }
      if (ok === true) { c.confirmed = written; c.resend = null; }
      if (seq !== c.seq) return;
      c.saving = false;
      const saved = state();
      if (ok === false && saved && m.user) {
        Object.assign(saved, JSON.parse(JSON.stringify(c.confirmed.fields)));
        c.failed = true;
        cfg.state.save();
      }
      redraw(ok === false ? 'retry' : 'next-step');
      refreshHome();
    }

    // A check in a lesson page (Start Here's orientation check) redraws the
    // player; a check screen redraws itself.
    function redraw(focusKey) {
      if (m.player) draw(); else screenDraw(focusKey);
    }

    // One choice on the open question. Nothing says whether it is right.
    // A check drawn inside a lesson page (Start Here's orientation check) sets
    // answers itself: checkBegin starts a new attempt (a new shuffle) once, and
    // checkSet records one answer. Submit, Retake and Try Again are checkAction.
    function checkBegin(id) {
      const c = m.checks[id];
      if (c && c.at === 'intro') { c.order = newCheckOrder(id); c.at = 0; }
    }
    function checkSet(id, q, choice) {
      const c = m.checks[id];
      if (c && !c.saving && c.at !== 'results') c.answers[q] = choice;
    }

    // The open check's screen, or else the module's first check.
    const currentCheck = () => (m.checks[m.screen] ? m.screen : Object.keys(m.checks)[0]);

    function checkChoose(choice, id = currentCheck()) {
      const c = m.checks[id];
      const index = c && c.at;
      const q = typeof index === 'number' ? checkOrder(id).q[index] : undefined;
      const question = c && questionsOf(id)[q];
      if (typeof index !== 'number' || !question || !Number.isInteger(choice) || choice < 0 || choice >= question.choices.length) return;
      c.answers[q] = choice;
      screenDraw(`choice:${choice}`);
    }

    // Start, Back, Next, Submit, Retake, Try Again and Next: <step> on a check screen.
    function checkAction(action, id = currentCheck()) {
      const c = m.checks[id];
      if (!c) return;
      const at = c.at;
      const answered = typeof at === 'number' && c.answers[checkOrder(id).q[at]] !== undefined;
      if ((action === 'start' || action === 'retake') && !c.saving) {
        c.answers = {};
        c.order = newCheckOrder(id);
        c.failed = false;
        c.resend = null;
        c.at = 0;
      } else if (action === 'back' && typeof at === 'number' && at > 0) c.at = at - 1;
      else if (action === 'next' && answered && at < questionsOf(id).length - 1) c.at = at + 1;
      else if (action === 'submit' && checkDone(id)) {
        c.at = 'results';
        if (state() && checkPassed(id) && picksDiffer(id)) saveCheck(id);
      } else if (action === 'retry' && c.failed && checkDone(id) && checkPassed(id)) {
        saveCheck(id);
        redraw();
        return;
      } else if (action === 'retry' && c.failed && c.resend && state()) {
        Object.assign(state(), JSON.parse(JSON.stringify(c.resend.fields)));
        const seq = ++c.seq;
        const userId = m.user && m.user.userId;
        const written = c.resend;
        c.failed = false;
        c.saving = true;
        cfg.state.save((ok) => settleCheck(id, seq, userId, written, ok));
        redraw();
        return;
      } else if (action === 'next-step') {
        showOnHome(stepAfter(checkStep(id)));
        return;
      } else return;
      redraw();
    }

    /* ---------------------------------------------------------- Wire */

    // The page's clicks and keys. onClick gets the clicks the engine doesn't take.
    function wire(onClick) {
      const shell = document.querySelector(SHELL);
      if (!shell || !state()) return;
      if (lessonToOpen) {
        const step = steps.find((item) => item.num === lessonToOpen);
        lessonToOpen = null;
        if (step && step.reading !== undefined && !locked(step)) show(step.reading);
      }
      // After the router has scrolled the new page to the top.
      if (deckToOpen === String(N)) {
        deckToOpen = null;
        setTimeout(() => focusOnHome(`${P}-flashcards`), 0);
      }
      shell.addEventListener('click', (event) => {
        // The link itself opens the other module; its page then opens the lesson or deck.
        const other = event.target.closest('[data-hdl-other-lesson]');
        if (other && !event.metaKey && !event.ctrlKey && !event.shiftKey) lessonToOpen = other.dataset.hdlOtherLesson;
        const wantsDeck = event.target.closest('[data-hdl-other-deck]');
        if (wantsDeck && !event.metaKey && !event.ctrlKey && !event.shiftKey) deckToOpen = wantsDeck.dataset.hdlOtherDeck;
        const jump = event.target.closest('[data-hdl-jump]');
        if (jump) {
          event.preventDefault();
          (m.player ? show(null) : Promise.resolve()).then(() => focusOnHome(jump.dataset.hdlJump));
          return;
        }
        if (playerClick(event)) return;
        const card = event.target.closest('[data-hdl-deck-act]');
        if (card) {
          deckAction(card.dataset.hdlDeckAct, card.dataset.value);
          return;
        }
        // Module Home, the breadcrumb's Module link, Not Yet and Review Lessons
        // point at the page already open: they close the screen.
        if (m.screen && event.target.closest(`a[href="${HASH}"]:not([data-hdl-go])`)) {
          event.preventDefault();
          screenShow(null);
          return;
        }
        const goTo = event.target.closest('[data-hdl-go]');
        if (goTo) {
          event.preventDefault();
          const step = stepByTarget(goTo.dataset.hdlGo);
          if (locked(step)) { showLock(); return; }
          if (step && step.reading !== undefined) { show(step.reading); return; }
          if (step && screenOf(step)) { screenShow(screenOf(step)); return; }
          const target = document.getElementById(goTo.dataset.hdlGo);
          if (!target) return;
          revealCourseCardTarget(target);
          const smooth = !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
          target.setAttribute('tabindex', '-1');
          target.focus({ preventScroll: true });
          target.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto' });
          return;
        }
        const group = event.target.closest('[data-hdl-group]');
        if (group) {
          const open = group.getAttribute('aria-expanded') !== 'true';
          m.open[group.dataset.hdlGroup] = open;
          group.setAttribute('aria-expanded', String(open));
          document.getElementById(group.getAttribute('aria-controls')).hidden = !open;
          return;
        }
        const message = event.target.closest('[data-hdl-message]');
        if (message) {
          openInstructorMessagePane(message);
          return;
        }
        const lesson = event.target.closest('[data-hdl-lesson]');
        if (lesson) {
          showOnHome(steps.find((step) => step.num === lesson.dataset.hdlLesson));
          return;
        }
        const choice = event.target.closest('[data-hdl-choice]');
        if (choice) {
          checkChoose(Number(choice.dataset.hdlChoice));
          return;
        }
        const quiz = event.target.closest('[data-hdl-quiz]');
        if (quiz) {
          if (!quiz.disabled) checkAction(quiz.dataset.hdlQuiz);
          return;
        }
        if (onClick) onClick(event);
      });
      // The choices are one radio group: the arrow keys move the choice.
      shell.addEventListener('keydown', (event) => {
        // Left and Right move through flashcards, only while focus is inside the deck.
        const turn = { ArrowRight: 'next', ArrowLeft: 'prev' }[event.key];
        if (turn && m.deck && !m.deck.done && !(event.altKey || event.ctrlKey || event.metaKey) && event.target.closest && event.target.closest('.hdl-deck')) {
          event.preventDefault();
          deckAction(turn);
          return;
        }
        const radio = event.target.closest && event.target.closest('[data-hdl-choice]');
        const move = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
        const id = currentCheck();
        const c = m.checks[id];
        if (!radio || !move || !c || typeof c.at !== 'number') return;
        event.preventDefault();
        // Arrows move through the choices in the order shown.
        const shown = checkOrder(id).c[checkOrder(id).q[c.at]];
        const spot = shown.indexOf(Number(radio.dataset.hdlChoice));
        checkChoose(shown[(spot + move + shown.length) % shown.length]);
      });
      wireTasks(shell.querySelector('.hdl-modlist > ul'));
    }

    // The tasks-left boxes in Your Modules (2026-12-26). Hover and focus open a
    // box with CSS. On a phone (no hover), the first tap on a module opens its
    // box and a second tap follows its link. Escape closes the box first, then
    // the menu. Wired on the list, so it runs before the menu's own click and
    // Escape handlers in app.js (wireHeaderMenus), which stay unchanged.
    function wireTasks(list) {
      if (!list) return;
      const itemOf = (node) => (node && node.closest ? node.closest('[data-hdl-tasks]') : null);
      list.addEventListener('click', (event) => {
        const item = itemOf(event.target);
        const touch = typeof window.matchMedia === 'function' && window.matchMedia('(hover: none)').matches;
        // event.detail 0: Enter on a keyboard, which already showed the box by focus.
        if (!item || !touch || event.detail === 0) return;
        const link = item.querySelector('a, button');
        if (item.classList.contains('is-open') && link) return;
        const open = !item.classList.contains('is-open');
        list.querySelectorAll('.is-open').forEach((other) => other.classList.remove('is-open'));
        item.classList.toggle('is-open', open);
        item.classList.remove('is-shut');
        event.preventDefault();
        event.stopPropagation();
      });
      list.addEventListener('keydown', (event) => {
        const item = itemOf(event.target);
        if (event.key !== 'Escape' || !item || item.classList.contains('is-shut')) return;
        item.classList.add('is-shut');
        item.classList.remove('is-open');
        event.stopPropagation();
      });
      // Leaving a module (focus or mouse) lets its box open again next time.
      const leave = (event) => {
        const item = itemOf(event.target);
        if (item && !item.contains(event.relatedTarget)) item.classList.remove('is-shut');
      };
      list.addEventListener('focusout', leave);
      list.addEventListener('mouseout', leave);
      // A floating box with no room below in the scrolling list opens above its row instead.
      const place = (event) => {
        const item = itemOf(event.target);
        const tasks = item && item.querySelector('.hdl-tasks');
        const panel = list.closest('.hdl-modlist');
        if (!tasks || !panel) return;
        item.classList.remove('is-up');
        if (!tasks.offsetHeight || getComputedStyle(tasks).position !== 'absolute') return;
        const room = panel.getBoundingClientRect();
        item.classList.toggle('is-up', tasks.getBoundingClientRect().bottom > room.bottom && item.getBoundingClientRect().top - tasks.offsetHeight >= room.top);
      };
      list.addEventListener('mouseover', place);
      list.addEventListener('focusin', place);
    }

    Object.assign(m, {
      load, view, wire, reset, forget, refresh, locked, stepOfReading, reading, pageQuestions, pageRight, pageOpen, keep, recall, resume,
      pop, show, save, pick, go, draw, focusTitle, playerHtml, playerClick, kit,
      stepsOf, tasksLeft, moduleList, home, refreshHome, rerender, showOnHome,
      screenShow, screenPop, screenDraw, screenEntry, checkAction, checkChoose, checkCompleted, readSavedPicks, picksDiffer,
      checkBegin, checkSet, checkOrder, checkRight, checkDone, checkPassed,
      pickWarm, flashcards, deckHtml, deckAction, orderAction,
    });
    return m;
  }

  return {
    register, get, homeFacts, savedCopy, savedReadings, moduleTitle, SECTIONS, LETTERS, DG, text, table, day, random: Math.random,
    svg: { wrap, boxLines, boxHeight, box, arrow, label, markers, frame },
  };
})();
