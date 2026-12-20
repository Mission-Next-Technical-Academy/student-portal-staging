/* Universal, program-agnostic first-login Academy orientation tour.
 *
 * Sprint brief: build ONE reusable orientation framework for the whole
 * Academy (Welcome -> LMS navigation -> the student's enrolled program ->
 * that program's module structure -> Module 1 -> Learn It/Practice It/
 * Prove It), fed entirely from PROGRAMS (data.js) and the real rendered
 * portal DOM — never a program-specific copy of this file. See ROADMAP.md
 * "Locked Module 1 sequence" for why a beginning-of-course orientation is a
 * required build item.
 *
 * How it survives route transitions: app.js's render() is a full
 * `app.innerHTML = ...` replace on every hashchange, so nothing DOM-based
 * here can persist across a navigation on its own. Progress is instead kept
 * as {programSlug, stepId} in sessionStorage, and render() calls
 * AcademyOrientation.onRouteRendered(user, hash) once at the end of every
 * non-admin route render. That function is the whole state machine: it
 * looks at the current step and the current hash and decides whether to
 * (re)mount the step's spotlight, advance past a step whose required click
 * already happened, or just tear down the overlay until the student
 * navigates back to a route the tour cares about.
 *
 * Completion is Academy-level, not per-program (module_progress/students
 * distinction — see the migration comment): students.academy_orientation_
 * completed_at, written once via the mark_academy_orientation_complete() RPC.
 */
const AcademyOrientation = (() => {
  const STORAGE_KEY = 'mnt_orientation_progress_v1';

  function loadProgress() {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (err) {
      return null;
    }
  }
  function saveProgress(progress) {
    try {
      if (progress) sessionStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
      else sessionStorage.removeItem(STORAGE_KEY);
    } catch (err) { /* private-browsing storage failure is not fatal here */ }
  }

  /* ---------------------------------------------------------- program data */

  function activeProgramFor(user) {
    const enrollment = (user.enrollments || []).find((e) => e.status === 'active');
    if (!enrollment) return null;
    return (typeof PROGRAMS !== 'undefined' ? PROGRAMS : []).find((p) => p.slug === enrollment.programSlug) || null;
  }

  function firstModuleOf(program) {
    const modules = Object.values(program.modules || {}).filter((m) => m && typeof m === 'object' && m.number);
    modules.sort((a, b) => a.number - b.number);
    return modules[0] || null;
  }

  function programContext(user) {
    const program = activeProgramFor(user);
    if (!program) return null;
    const firstModule = firstModuleOf(program);
    if (!firstModule) return null;
    const modulesPerWeek = program.weeks ? Math.round((program.moduleCount || 0) / program.weeks) : null;
    return {
      user, program, firstModule,
      programName: program.cardTitle || program.title,
      moduleCount: program.moduleCount,
      weeks: program.weeks,
      modulesPerWeek,
      programRoute: `#/program/${program.slug}`,
      firstModuleRoute: `#/program/${program.slug}/module/${firstModule.number}`,
    };
  }


  /* --------------------------------------------------------------- steps */
  // route: RegExp the current hash must match for this step to be shown.
  // hash: the concrete route the step lives on (Back goes there).
  // selectors: CSS selectors for the control to spotlight, first visible match wins. They are
  //   data (not a closure) so a test can check each one against the page the route renders.
  //   pick(): optional, returns the element when a selector alone is not enough.
  //   No selector (or none found) = a centred card with no spotlight.
  // advance: 'button' (a Next/Begin/Start control moves to the next step) or
  //   'click' (the spotlighted control itself is the real navigation — the
  //   tour waits for the resulting route change instead of drawing its own
  //   button over a control the student must actually use).
  // nextRoute: only for advance:'click' steps — the route pattern that means
  //   the click happened and it is safe to move on.
  // Steps with advance:'button' and a dim backdrop are modal (the page behind is inert and Tab
  //   stays on the card). Click steps and dim:false steps leave the page live, because the
  //   student has to be able to click the real control.

  // Programs whose module pages have the phase rail (moduleUnifiedNav). Fixed per program, not read
  // from the page, so "Step N of M" does not change between the dashboard and the module page.
  const PHASE_RAIL_PROGRAMS = ['soc-analyst'];
  const PHASE_ROW_SELECTOR = (phase) => `[data-mquick-nav-rail] [data-munified-group-key="${phase}"]`;

  function isVisible(el) {
    return !!el && !el.hidden && (el.offsetParent !== null || (el.getClientRects && el.getClientRects().length > 0));
  }
  function firstVisible(selectors) {
    for (const selector of selectors || []) {
      const found = Array.from(document.querySelectorAll(selector)).find(isVisible);
      if (found) return found;
    }
    return null;
  }
  function resolveTarget(step) {
    if (typeof step.pick === 'function') return step.pick();
    return firstVisible(step.selectors);
  }

  // On a phone the module rail's drawer is closed behind its toggle; open it so the phase rows are
  // on screen. On a wide screen the toggle is not shown and the drawer is always open.
  function openNavRailIfClosed() {
    const toggle = document.querySelector('[data-mquick-nav-rail] [data-mquick-nav-toggle]');
    if (isVisible(toggle) && toggle.getAttribute('aria-expanded') === 'false') toggle.click();
  }
  // The whole phase header row (icon, label and toggle), not the 44 x 33 toggle inside it.
  const phasePick = (phase) => () => {
    openNavRailIfClosed();
    const toggle = firstVisible([PHASE_ROW_SELECTOR(phase)]);
    return toggle ? (toggle.closest('.munified-phase-row') || toggle) : null;
  };

  function buildSteps(ctx) {
    const hasPhaseRail = PHASE_RAIL_PROGRAMS.includes(ctx.program.slug);
    const moduleRoute = new RegExp(`^${escapeRe(ctx.firstModuleRoute)}$`);
    const programRoute = new RegExp(`^${escapeRe(ctx.programRoute)}$`);

    const learnPracticeProveSteps = hasPhaseRail
      ? [
        {
          id: 'learn-it', route: moduleRoute, hash: ctx.firstModuleRoute, advance: 'button', dim: false,
          selectors: [PHASE_ROW_SELECTOR('learn')], pick: phasePick('learn'),
          title: 'Learn It',
          body: `Build the knowledge behind the skill through focused instruction, demonstrations, and examples.`,
        },
        {
          id: 'practice-it', route: moduleRoute, hash: ctx.firstModuleRoute, advance: 'button', dim: false,
          selectors: [PHASE_ROW_SELECTOR('practice')], pick: phasePick('practice'),
          title: 'Practice It',
          body: `Apply the skill with guidance, feedback, and opportunities to try again.`,
        },
        {
          id: 'prove-it', route: moduleRoute, hash: ctx.firstModuleRoute, advance: 'button', dim: false,
          selectors: [PHASE_ROW_SELECTOR('prove')], pick: phasePick('prove'),
          title: 'Prove It',
          body: `Demonstrate that you can perform the skill with less guidance through graded, hands-on work.`,
        },
      ]
      : [
        // No rail to anchor three call-outs, so one combined, un-anchored card.
        {
          id: 'learn-it', route: moduleRoute, hash: ctx.firstModuleRoute, advance: 'button', dim: false,
          title: 'Learn It, Practice It, Prove It',
          body: `Every module follows the same pattern. Learn It builds the knowledge through focused instruction and examples. Practice It lets you apply the skill with guidance and room to try again. Prove It has you demonstrate the skill with less guidance, through graded, hands-on work.`,
        },
      ];

    return [
      {
        id: 'welcome', route: /^#\/portal$/, hash: '#/portal', advance: 'button',
        cta: 'Begin Orientation',
        eyebrow: ctx.user && ctx.user.firstName ? `Welcome, ${escapeHtml(ctx.user.firstName)}, to the` : 'Welcome to the',
        title: 'Mission Next Technical Academy',
        body: `Your training starts here. We’ll give you a quick tour of the Academy, show you how your program is organized, and take you to your first module so you know exactly where to begin.`,
      },
      {
        id: 'academy-nav', route: /^#\/portal$/, hash: '#/portal', advance: 'button',
        selectors: ['header nav'],
        title: 'Getting Around the Academy',
        // Under 1,024 px My Programs sits inside the header Menu.
        body: () => (isVisible(document.querySelector('header [data-menu-toggle]'))
          ? `This bar is always here. Your logo takes you home, and “My Programs” in the Menu always brings you back to this dashboard from anywhere in the site.`
          : `This bar is always here. Your logo takes you home, and “My Programs” always brings you back to this dashboard from anywhere in the site.`),
      },
      {
        id: 'academy-programs', route: /^#\/portal$/, hash: '#/portal', advance: 'button',
        selectors: ['#mnt-my-programs'],
        title: 'Where Your Coursework Lives',
        body: `Every program you’re enrolled in shows up here as a card, with your overall progress. This is always your starting point.`,
      },
      {
        id: 'academy-help', route: /^#\/portal$/, hash: '#/portal', advance: 'button',
        // The wide header row and the Menu each hold a Message Instructor button; the first visible
        // one is the target. On a phone neither is visible until the Menu opens, so the Menu button is.
        selectors: ['header [data-message-instructor]', 'header [data-menu-toggle]'],
        title: 'Getting Help',
        // 2026-12-20: the tour names no reply location. Message Instructor opens a send-only pane, and the
        // dashboard that m360-entry.js renders does not include app.js's studentMessagesPanel (the only place
        // replies are listed), so no page shows replies today. Say where once that panel is back on the dashboard.
        body: (target) => (target && target.hasAttribute('data-menu-toggle')
          ? `Open the Menu at the top of any page, then click Message Instructor to send your instructor a question.`
          : `Click Message Instructor at the top of any page to send your instructor a question.`),
      },
      {
        id: 'program-discovery', route: /^#\/portal$/, hash: '#/portal', advance: 'click',
        nextRoute: new RegExp(`^${escapeRe(ctx.programRoute)}(/module/\\d+)?$`),
        selectors: [`[data-open="${cssEscape(ctx.program.slug)}"]`],
        title: 'This Is Your Program',
        body: `Click it to view your coursework, progress, and modules.`,
      },
      // From here on the student has actually navigated into their program: the page stays legible
      // and interactive (dim: false); the ring and card still call out the right control.
      {
        id: 'program-structure', route: programRoute, hash: ctx.programRoute, advance: 'button', dim: false,
        // The curriculum list is thousands of pixels tall; the compact summary line right above it
        // ("6 Weeks · 12 Modules") says the same thing at a size that fits on screen.
        selectors: ['#sec-curriculum-summary', '#sec-curriculum'],
        title: ctx.programName,
        body: ctx.weeks && ctx.moduleCount
          ? `Your program has ${ctx.moduleCount} modules over ${ctx.weeks} week${ctx.weeks === 1 ? '' : 's'}${ctx.modulesPerWeek ? `, about ${ctx.modulesPerWeek} each week` : ''}. Work through them in order: finish each module’s required work before you move on to the next.`
          : `Work through your modules in order: finish each module’s required work before you move on to the next.`,
      },
      {
        id: 'module-one', route: programRoute, hash: ctx.programRoute, advance: 'click', dim: false,
        nextRoute: moduleRoute,
        // The module's real button (Start, Continue or Review Module); the card if it is not there.
        selectors: ['#sec-curriculum [data-module-card] [data-module-primary-action]', '#sec-curriculum [data-module-card]'],
        title: 'Your Training Begins Here',
        body: (target) => {
          const label = target && target.hasAttribute('data-module-primary-action') ? String(target.textContent || '').replace(/\s+/g, ' ').trim() : '';
          return label ? `Click ${escapeHtml(label)} to open ${escapeHtml(ctx.firstModule.title)}.` : `Click ${escapeHtml(ctx.firstModule.title)} to get started.`;
        },
      },
      ...learnPracticeProveSteps,
      {
        // Grading/review is Academy-wide infrastructure (lab_attempts + faculty review + the "Redo
        // Requested" pill), not something a module's own content explains. Reuses Prove It's own
        // spot (or the combined no-rail card) as a second call-out. One sentence covers the capstone.
        id: 'review-gate', route: moduleRoute, hash: ctx.firstModuleRoute, advance: 'button', dim: false,
        selectors: hasPhaseRail ? [PHASE_ROW_SELECTOR('prove')] : undefined,
        pick: hasPhaseRail ? phasePick('prove') : undefined,
        title: 'Graded Work Gets Reviewed',
        body: `Submitting a lab isn’t the finish line — a module isn’t marked complete until your instructor has reviewed the work. If something needs another pass, you’ll see a “Redo Requested” note on the module telling you what to fix, and you resubmit. Your program’s capstone works the same way, just at a larger scale.`,
      },
      {
        id: 'done', route: moduleRoute, hash: ctx.firstModuleRoute, advance: 'button', dim: false,
        cta: 'Start Module 1',
        title: 'You’re Ready',
        body: `You know how to navigate your program, how your coursework is structured, and how it’s graded.\nLearn It &rarr; Practice It &rarr; Prove It`,
        final: true,
      },
    ];
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function escapeRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function cssEscape(s) { return window.CSS && CSS.escape ? CSS.escape(s) : s.replace(/["\\]/g, '\\$&'); }

  /* --------------------------------------------------------------- engine */

  let els = null; // live overlay DOM, torn down/rebuilt across route renders
  let reposition = null;
  let resizeObserver = null;

  function teardown() {
    if (els) {
      if (els.layer) els.layer.close(false);
      els.root.remove();
      els = null;
    }
    if (resizeObserver) { resizeObserver.disconnect(); resizeObserver = null; }
    if (reposition) {
      window.removeEventListener('resize', reposition);
      window.removeEventListener('scroll', reposition, true);
      reposition = null;
    }
  }

  function markComplete(user) {
    saveProgress(null);
    user.academyOrientationCompletedAt = new Date().toISOString();
    if (typeof mntSupabase !== 'undefined') {
      mntSupabase.rpc('mark_academy_orientation_complete').then(({ error }) => {
        if (error) console.error('mark_academy_orientation_complete failed', error);
      });
    }
  }

  function skipTour(ctx) {
    teardown();
    markComplete(ctx.user);
  }

  function goToStep(ctx, steps, index, hash) {
    if (index >= steps.length) { teardown(); markComplete(ctx.user); return; }
    saveProgress({ programSlug: ctx.program.slug, stepId: steps[index].id });
    mount(ctx, steps, index, hash);
  }

  // Back: the previous step may live on another route (module page -> program page). Save the step,
  // then change the route; onRouteRendered mounts it once that page has rendered.
  function goBack(ctx, steps, index) {
    const prev = steps[index - 1];
    if (!prev) return;
    saveProgress({ programSlug: ctx.program.slug, stepId: prev.id });
    const here = location.hash || '#/portal';
    if (prev.route.test(here)) { mount(ctx, steps, index - 1, here); return; }
    teardown();
    location.hash = prev.hash;
  }

  function mount(ctx, steps, index, hash) {
    const step = steps[index];
    if (!step.route.test(hash)) { teardown(); return; } // paused: wrong route, wait for return
    teardown();

    const target = resolveTarget(step);
    const dim = step.dim !== false;
    const modal = step.advance === 'button' && dim;
    const bodyHtml = typeof step.body === 'function' ? step.body(target) : step.body;

    const root = document.createElement('div');
    root.className = 'mnt-orient';
    document.body.appendChild(root);
    els = { root, layer: null };

    // One overlay. With a target, the ring's own box-shadow is the dim backdrop (a cutout over the
    // target, no seams). With no target, a plain full-screen backdrop. dim:false = no shade at all.
    const backdrop = document.createElement('div');
    backdrop.className = 'mnt-orient-backdrop';
    backdrop.hidden = true;
    root.appendChild(backdrop);
    const ring = document.createElement('div');
    ring.className = 'mnt-orient-ring' + (dim ? ' mnt-orient-ring-dim' : '');
    ring.hidden = true;
    root.appendChild(ring);

    const card = document.createElement('div');
    card.className = 'mnt-orient-card' + (target ? ' mnt-orient-card-anchored' : ' mnt-orient-card-center');
    card.setAttribute('role', 'dialog');
    card.setAttribute('aria-modal', modal ? 'true' : 'false');
    card.setAttribute('aria-labelledby', 'mnt-orient-title');
    card.innerHTML = `
      <p class="mnt-orient-count">Step ${index + 1} of ${steps.length}</p>
      ${step.eyebrow ? `<p class="mnt-orient-eyebrow">${step.eyebrow}</p>` : ''}
      <h2 class="mnt-orient-title" id="mnt-orient-title">${step.title}</h2>
      <p class="mnt-orient-body">${bodyHtml}</p>
      ${step.advance === 'click' ? `<p class="mnt-orient-hint"><i class="ri-cursor-line" aria-hidden="true"></i> Click the highlighted button to continue.</p>` : ''}
      <div class="mnt-orient-actions">
        <div class="mnt-orient-actions-main">
          ${step.advance === 'click'
            ? ''
            : `<button type="button" class="mnt-orient-next" data-mnt-orient-next>${step.cta || 'Next'}</button>`}
          ${index > 0 ? `<button type="button" class="mnt-orient-back" data-mnt-orient-back>Back</button>` : ''}
        </div>
        ${!step.final ? `<button type="button" class="mnt-orient-skip" data-mnt-orient-skip>Skip Orientation</button>` : ''}
      </div>`;
    root.appendChild(card);

    const nextButton = card.querySelector('[data-mnt-orient-next]');
    nextButton?.addEventListener('click', () => {
      goToStep(ctx, steps, index + 1, location.hash || '#/portal');
    });
    card.querySelector('[data-mnt-orient-back]')?.addEventListener('click', () => goBack(ctx, steps, index));
    card.querySelector('[data-mnt-orient-skip]')?.addEventListener('click', () => skipTour(ctx));

    // Escape asks first: there is no way to restart the tour, so a reflex Escape must not end it.
    // MntModal sends Escape to the top layer only, so a pane opened over the tour gets it instead.
    const onEscape = () => {
      if (step.final) return;
      // On a live page Escape may be meant for something else (focus is in the page): leave it.
      const active = document.activeElement;
      if (!modal && active && active !== document.body && !card.contains(active)) return;
      if (window.confirm('Skip the orientation tour? You won’t be able to restart it.')) skipTour(ctx);
      else (nextButton || card).focus({ preventScroll: true });
    };
    if (typeof MntModal !== 'undefined') {
      els.layer = MntModal.open(card, { modal, onEscape, initialFocus: nextButton || card, restoreFocus: null, base: true });
    } else {
      // modal-a11y.js failed to load: a plain Escape handler, removed by teardown (els.layer.close).
      // It stands down while a pane is open over the tour, so one Escape closes only that pane.
      const onKey = (event) => {
        if (event.key !== 'Escape' || event.defaultPrevented) return;
        if (Array.from(document.querySelectorAll('[aria-modal="true"]')).some((el) => el !== card)) return;
        onEscape();
      };
      document.addEventListener('keydown', onKey);
      els.layer = { close: () => document.removeEventListener('keydown', onKey) };
    }

    const place = () => {
      if (!els || els.root !== root) return;
      // A target removed or hidden by a resize (no client rects) counts as missing. If the step now has
      // another visible control (on a phone, the Menu button instead of Message Instructor), mount the
      // step again so its ring and text match. Otherwise: centred card, no ring.
      const shown = isVisible(target);
      if (!shown) {
        const now = resolveTarget(step);
        if (now && now !== target) { mount(ctx, steps, index, location.hash || hash); return; }
      }
      card.classList.toggle('mnt-orient-card-center', !shown);
      card.classList.toggle('mnt-orient-card-anchored', shown);
      if (!shown) {
        backdrop.hidden = !dim;
        ring.hidden = true;
        positionCard(card, null);
        return;
      }
      backdrop.hidden = true;
      const rect = target.getBoundingClientRect();
      const pad = 8;
      const r = { top: rect.top - pad, left: rect.left - pad, right: rect.right + pad, bottom: rect.bottom + pad };
      ring.hidden = false;
      ring.style.cssText = `top:${r.top}px;left:${r.left}px;width:${r.right - r.left}px;height:${r.bottom - r.top}px`;
      positionCard(card, r);
    };

    if (target) {
      target.scrollIntoView({ block: 'center', behavior: 'instant' in window ? 'instant' : 'auto' });
    } else if (dim) {
      backdrop.hidden = false;
    }
    requestAnimationFrame(place);
    reposition = place;
    window.addEventListener('resize', reposition);
    window.addEventListener('scroll', reposition, true);
    // Web fonts and late layout move the target after the first measure.
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
    if (target && typeof ResizeObserver === 'function') {
      resizeObserver = new ResizeObserver(place);
      resizeObserver.observe(target);
      resizeObserver.observe(document.documentElement);
    }
  }

  // Prefers below/above the target (the common case), but a target taller
  // than the viewport (e.g. a full program card) leaves neither with room —
  // fall back to beside it, and only pin to a bare corner if the target
  // fills the screen in both axes. Whichever branch fires, the result must
  // never overlap `r`, or the card blocks the very control it says to click.
  function positionCard(card, r) {
    if (!r) { card.style.cssText = ''; return; }
    const vw = window.innerWidth, vh = window.innerHeight;
    const cardW = 360, cardH = 270, margin = 16;
    const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi);
    let top, left;
    if (vh - r.bottom >= cardH + margin) {
      top = r.bottom + margin;
      left = clamp(r.left, margin, vw - cardW - margin);
    } else if (r.top >= cardH + margin) {
      top = r.top - cardH - margin;
      left = clamp(r.left, margin, vw - cardW - margin);
    } else if (vw - r.right >= cardW + margin) {
      left = r.right + margin;
      top = clamp(r.top, margin, vh - cardH - margin);
    } else if (r.left >= cardW + margin) {
      left = r.left - cardW - margin;
      top = clamp(r.top, margin, vh - cardH - margin);
    } else {
      top = margin;
      left = vw - cardW - margin;
    }
    card.style.cssText = `position:fixed;top:${top}px;left:${left}px;width:${cardW}px`;
  }

  /* -------------------------------------------------------------- driver */

  function startTour(user) {
    const ctx = programContext(user);
    if (!ctx) return; // no active/built program to orient into
    const steps = buildSteps(ctx);
    goToStep(ctx, steps, 0, location.hash || '#/portal');
  }

  function resumeTour(user, progress, hash) {
    const ctx = programContext(user);
    if (!ctx || ctx.program.slug !== progress.programSlug) { saveProgress(null); teardown(); return; }
    const steps = buildSteps(ctx);
    let index = steps.findIndex((s) => s.id === progress.stepId);
    if (index < 0) { saveProgress(null); teardown(); return; }
    // A click-target step's job is done once the hash moved to its expected
    // next route — advance past it instead of re-showing a step whose
    // control the student already used.
    while (steps[index].advance === 'click' && steps[index].nextRoute.test(hash) && !steps[index].route.test(hash)) {
      index += 1;
      if (index >= steps.length) { teardown(); markComplete(user); return; }
    }
    saveProgress({ programSlug: ctx.program.slug, stepId: steps[index].id });
    mount(ctx, steps, index, hash);
  }

  function onRouteRendered(user, hash) {
    if (!user || user.isAdmin) return;
    if (user.academyOrientationCompletedAt) { saveProgress(null); teardown(); return; }
    const progress = loadProgress();
    if (!progress) {
      if (hash === '#/portal') startTour(user);
      return;
    }
    resumeTour(user, progress, hash);
  }

  // The tour card is on screen. The live refresh stays paused for the whole tour so the page
  // is never redrawn under it (portalLiveBusy in app.js reads this).
  function isOpen() { return !!els; }
  // Sign-out: drop the card and release the page (inert, Tab trap) before the login page renders.
  function close() { teardown(); }

  // For tests: each step's id, route and target selectors for a user.
  function stepTargets(user) {
    const ctx = programContext(user);
    if (!ctx) return [];
    return buildSteps(ctx).map((s) => ({ id: s.id, hash: s.hash, selectors: s.selectors || [], advance: s.advance, dim: s.dim !== false }));
  }

  // Shared with instructor-help.js, which reuses this card and its placement.
  return { onRouteRendered, isOpen, close, stepTargets, positionCard };
})();
