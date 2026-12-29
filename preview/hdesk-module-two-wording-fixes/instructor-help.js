/* Instructor dashboard help: a replayable "Take the tour" button and a "?" popover beside each
 * panel heading. Opt-in per course: TRACKS below. SOCAN only for now; the Help Desk side
 * opts in later with InstructorHelp.register('HDESK', { ... }) (see register()).
 *
 * app.js calls InstructorHelp.mount(user, activeTrackCode) after wireAdmin() and asks
 * InstructorHelp.isOpen() before a live refresh. Everything else lives here.
 *
 * Reuses, does not fork: the orientation card (mnt-orient-* classes in orientation.css,
 * AcademyOrientation.positionCard) and MntModal (focus trap, Escape, inert page).
 * UI and text only: no queries, roles or writes. Help text never contains student data or
 * staff emails. Admin-only controls (account creation, resets, overrides) are never in a tour.
 */
const InstructorHelp = (() => {
  'use strict';

  const GUIDE_TAB = '[data-admin-tab="guide"]';

  /* Panels that get a "?" button. `heading` is a CSS selector for the panel's h2; `match`
     (optional) picks the h2 by its text when it has no id. Text is per role. */
  const SOC_TOPICS = [
    {
      id: 'summary', heading: '#admin-tab-panel-progress h2', match: /summary$/i,
      title: 'Course summary',
      what: 'Counts for this course: how many students are enrolled, not started, and complete.',
      actions: 'Nothing to click here. Use it to see at a glance how the group is doing.',
    },
    {
      id: 'roster', heading: '#program-roster-title',
      title: 'Student roster',
      what: {
        instructor: 'An academy admin selects your SOC Analyst course when creating your instructor account. This roster includes current and past students from that course; past students who were disenrolled stay dimmed. Use the Cohort menu to focus on one group, or choose All cohorts.',
        admin: 'You see the roster for the course you opened, including past students who were disenrolled (dimmed). Use the course strip above to switch course rosters, or go back to All Students.',
      },
      actions: 'Select View details on a card to open that student\'s record: progress module by module and their lab attempts.',
    },
    {
      id: 'grading', heading: '#admin-tab-panel-grading h2',
      title: 'Lab Attempts',
      what: 'Every lab your students have submitted, grouped by student. Each pill is one module phase; select it to open the latest attempt.',
      actions: 'Read the submission, then Approve it or send it back for redo with notes. Your approval is the grade of record; automatic scores are only a recommendation.',
    },
    {
      id: 'messages', heading: '#admin-tab-panel-messages h2',
      title: 'Instructor inbox',
      what: 'Messages your students have sent to this course. They stay inside the portal.',
      actions: 'Write a reply under the thread and select Send reply. The student sees it in the portal.',
    },
  ];

  /* The tour, written for someone who has never used an LMS. One idea per step, two short
     sentences at most. Fields:
       roles    who sees it ('instructor' / 'admin').
       has      selectors that must exist on the page; a missing control drops the step.
       tab      the dashboard tab to show first (switched in code, before the card opens).
       target   selectors for the spotlight (first visible wins; [selector, ancestor] rings the ancestor);
                pick: a named finder (below). No target = a centred card.
       click    "Try it" step: the person presses the real, harmless control (a tab, a pill, View
                details). The step waits for that click. Nothing is ever approved, sent or saved.
       emptyBody / hasContent   text used instead of `body` when the hasContent controls are
                missing, so an empty list explains itself instead of showing a bare box.
       guideButton  adds an "Open the Instructor Guide" button to the card. */
  const SOC_STEPS = [
    {
      // Mirrors the student tour's opening card: greeting, what this is, how long it takes.
      id: 'welcome', roles: ['instructor', 'admin'], has: ['main h1'], cta: 'Begin Tour', eyebrow: (u) => (u && u.firstName ? `Welcome, ${u.firstName}, to your` : 'Welcome to your'),
      title: 'Course Dashboard',
      body: "Here is a quick tour of what you do on this page. It takes about 2 minutes.",
    },
    {
      id: 'job', roles: ['instructor', 'admin'], has: ['main h1'],
      title: 'Your main job',
      body: 'Your main job: review submitted Prove It labs. Approve them, or send them back with a note.',
    },
    {
      id: 'course-strip', roles: ['admin'], has: ['[aria-labelledby="track-administration-title"]'], target: ['[aria-labelledby="track-administration-title"]'],
      title: 'Course workspaces',
      body: 'Admins use this strip to choose a course and open its roster, submissions, and messages. For SOC Analyst, an academy admin selects the course when creating the instructor account.',
    },
    {
      id: 'open-queue', roles: ['instructor', 'admin'], tab: 'progress', click: true, has: ['[data-admin-tab="grading"]'], target: ['[data-admin-tab="grading"]'],
      title: 'open Lab Attempts',
      body: 'Prove It = the graded lab a student submits for your review. Select Lab Attempts to see what is waiting.',
    },
    {
      id: 'queue', roles: ['instructor', 'admin'], tab: 'grading', has: ['#admin-tab-panel-grading h2'], target: ['[data-grading-student]', '#admin-tab-panel-grading'],
      title: 'Submissions appear here',
      body: 'Each student with work has a row of pills here. An amber pill is waiting for you.',
      hasContent: ['[data-attempt-chip]'],
      emptyBody: 'No submissions waiting. When a student submits a Prove It, it shows up here.',
    },
    {
      id: 'open-one', roles: ['instructor', 'admin'], tab: 'grading', click: true, has: ['[data-attempt-chip]'], target: ['[data-attempt-chip]'],
      title: 'open a submission',
      body: "Select a pill to read the student's work next to what the answer key expects.",
    },
    {
      id: 'decide', roles: ['instructor', 'admin'], tab: 'grading', has: ['[data-attempt-chip]'], pick: 'decide',
      title: 'Approve or send back',
      body: "Approve it if the work is good, or send it back with a note so the student can redo it. Your approval is the student's official grade.",
    },
    {
      // Modules are gated on purpose (Florida CIE supervised evaluation): no unlock or override path is offered or mentioned here.
      id: 'stuck', roles: ['instructor', 'admin'], has: ['[data-admin-tab="grading"]'],
      title: 'When a student is stuck',
      body: "A student moves to the next module after meeting the requirements and receiving your Prove It approval. If they're stuck, review it promptly: approve it, or send it back with a clear note on what to fix, and message them if they need help.",
    },
    {
      id: 'capabilities', roles: ['instructor', 'admin'], has: ['main h1'],
      title: 'What you can do',
      body: 'You can view your course roster and each learner\'s progress, review and approve Prove It labs, send work back with notes, and message students. Course setup, enrollment, and account changes are admin tasks.',
    },
    {
      id: 'messages', roles: ['instructor', 'admin'], tab: 'grading', click: true, has: ['[data-admin-tab="messages"]'], target: ['[data-admin-tab="messages"]'],
      title: 'open Messages',
      body: 'Students write to you here. Select Messages, then reply under their message.',
    },
    {
      id: 'inbox', roles: ['instructor', 'admin'], tab: 'messages', has: ['#admin-tab-panel-messages h2'], target: ['[data-faculty-message-thread]', '#admin-tab-panel-messages'],
      title: 'Your inbox',
      body: 'Type a reply under a message and press Send reply. The student sees it in the portal.',
      hasContent: ['[data-faculty-message-thread]'],
      emptyBody: 'No messages waiting. When a student writes to you, it shows up here.',
    },
    {
      id: 'roster', roles: ['instructor', 'admin'], tab: 'progress', has: ['#admin-tab-panel-progress'], target: [['[data-admin-progress-detail]', 'article'], '#admin-tab-panel-progress'],
      title: 'Your students',
      body: 'This roster shows current and past students from one course; past students who were disenrolled are dimmed. Admins choose a course above, while instructors can filter their assigned SOC Analyst roster by cohort.',
      hasContent: ['#program-roster-title'],
      emptyBody: 'No students yet. When students join your course, they appear here.',
    },
    {
      id: 'cohort-filter', roles: ['instructor'], tab: 'progress', has: ['[data-admin-roster-cohort-filter]'], target: ['[data-admin-roster-cohort-filter]'],
      title: 'Filter by cohort',
      body: 'Choose a cohort to focus the roster on that SOC Analyst group. Choose All cohorts to show everyone in your assigned SOC Analyst course.',
    },
    {
      id: 'detail', roles: ['instructor', 'admin'], tab: 'progress', click: true, has: ['[data-admin-progress-detail]'], target: ['[data-admin-progress-detail]'],
      title: 'see one student',
      body: "Select View details to see that student's progress module by module.",
    },
    {
      id: 'help', roles: ['instructor', 'admin'], tab: 'progress', has: ['.mnt-ih-help'], target: ['.mnt-ih-help'],
      title: 'Help on every section',
      body: 'Press the ? next to a heading to see what that section shows and what you can do there.',
    },
    {
      id: 'guide', roles: ['instructor', 'admin'], tab: 'messages', click: true, has: [GUIDE_TAB], target: [GUIDE_TAB],
      title: 'open the Instructor Guide',
      body: 'It tells you what to say each day and what a passing Prove It looks like. Select it to take a look.',
    },
    {
      id: 'done', roles: ['instructor', 'admin'], has: ['main h1'], final: true, guideButton: true,
      title: "You're all set",
      body: "You're set. Press ? on any section for help, or Take the tour to see this again.",
    },
  ];

  const TRACKS = { SOCAN: { topics: SOC_TOPICS, steps: SOC_STEPS, guide: true } };

  /* Help Desk opt-in (needs mcorreira's OK): register('HDESK', { topics, steps, guide: false })
     with the same shapes as SOC_TOPICS / SOC_STEPS, then add its script tag. Nothing else changes. */
  function register(track, config) { TRACKS[track] = config; }

  const roleOf = (user) => (user && user.isAdmin ? 'admin' : (user && user.isInstructor ? 'instructor' : null));
  const pickText = (value, role) => (value && typeof value === 'object' ? (value[role] || value.instructor) : value);

  /* Pure: the steps this person gets on this page. `present(selector)` says whether a control
     exists. A step is dropped when its role does not match or a required control is missing. */
  function tourSteps(user, config, present) {
    const role = roleOf(user);
    if (!role || !config) return [];
    return (config.steps || []).filter((s) => s.roles.includes(role) && (s.has || []).every((sel) => present(sel)));
  }

  /* Pure: the text for a step. A list that is empty explains itself (emptyBody). */
  function stepBody(step, present) {
    const full = !step.hasContent || step.hasContent.every((sel) => present(sel));
    return full ? step.body : (step.emptyBody || step.body);
  }

  /* Pure: the help topics for this role, with text resolved. */
  function topicsFor(user, config) {
    const role = roleOf(user);
    if (!role || !config) return [];
    return (config.topics || []).map((t) => ({ ...t, what: pickText(t.what, role), actions: pickText(t.actions, role) }));
  }

  /* One popover: a button (aria-expanded) and the panel it opens. Escape closes it and puts
     focus back on the button. Works on any objects with setAttribute/hidden/focus. */
  function createPopover(button, panel) {
    let isOpen = false;
    const api = {
      get isOpen() { return isOpen; },
      open() { isOpen = true; panel.hidden = false; button.setAttribute('aria-expanded', 'true'); },
      close(returnFocus) {
        isOpen = false; panel.hidden = true; button.setAttribute('aria-expanded', 'false');
        if (returnFocus) button.focus();
      },
      toggle() { if (isOpen) api.close(false); else api.open(); },
      onKeydown(key) { if (key === 'Escape' && isOpen) { api.close(true); return true; } return false; },
    };
    return api;
  }

  /* ----------------------------------------------------------------- DOM */

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const exists = (sel) => !!document.querySelector(sel);
  const isVisible = (el) => !!el && !el.hidden && (el.offsetParent !== null || (el.getClientRects && el.getClientRects().length > 0));

  let popovers = [];
  let tour = null;
  let appObserver = null;
  let docListeners = false;

  function closeAllPopovers(except) { popovers.forEach((p) => { if (p !== except && p.api.isOpen) p.api.close(false); }); }

  function findHeading(topic) {
    const all = Array.from(document.querySelectorAll(topic.heading));
    return all.find((h) => !topic.match || topic.match.test((h.textContent || '').trim())) || null;
  }

  function decorateHeadings(user, config) {
    const hasGuide = config.guide && exists(GUIDE_TAB);
    topicsFor(user, config).forEach((topic) => {
      const h = findHeading(topic);
      if (!h || h.parentNode.hasAttribute('data-ih-head')) return;
      const wrap = document.createElement('div');
      wrap.className = 'mnt-ih-head';
      wrap.setAttribute('data-ih-head', topic.id);
      h.parentNode.insertBefore(wrap, h);
      wrap.appendChild(h);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mnt-ih-help';
      btn.setAttribute('aria-expanded', 'false');
      btn.setAttribute('aria-controls', `mnt-ih-pop-${topic.id}`);
      btn.setAttribute('aria-label', `Help: ${topic.title}`);
      btn.textContent = '?';
      const pop = document.createElement('div');
      pop.id = `mnt-ih-pop-${topic.id}`;
      pop.className = 'mnt-ih-pop';
      pop.setAttribute('role', 'region');
      pop.setAttribute('aria-label', `${topic.title} help`);
      pop.hidden = true;
      pop.innerHTML = `<p class="mnt-ih-pop-title">${esc(topic.title)}</p>
        <p><strong>What this shows.</strong> ${esc(topic.what)}</p>
        <p><strong>What you can do.</strong> ${esc(topic.actions)}</p>
        ${hasGuide ? '<button type="button" class="mnt-ih-guide-link" data-ih-open-guide>Open the Instructor Guide</button>' : ''}`;
      wrap.appendChild(btn);
      wrap.parentNode.insertBefore(pop, wrap.nextSibling);
      const api = createPopover(btn, pop);
      btn.addEventListener('click', () => { closeAllPopovers(api); api.toggle(); });
      const guideLink = pop.querySelector('[data-ih-open-guide]');
      if (guideLink) {
        guideLink.addEventListener('click', () => {
          const tab = document.querySelector(GUIDE_TAB);
          api.close(false);
          if (tab) { tab.click(); tab.focus(); }
        });
      }
      popovers.push({ api, btn, pop });
    });
  }

  function onDocKeydown(event) {
    if (event.key !== 'Escape') return;
    const open = popovers.find((p) => p.api.isOpen);
    if (open) open.api.onKeydown('Escape');
  }
  function onDocClick(event) {
    popovers.forEach((p) => {
      if (p.api.isOpen && !p.pop.contains(event.target) && !p.btn.contains(event.target)) p.api.close(false);
    });
  }

  function addTourButton(user, config) {
    const h1 = document.querySelector('main h1');
    const row = h1 && h1.parentNode;
    if (!row || row.querySelector('[data-ih-tour]')) return;
    const steps = tourSteps(user, config, exists);
    if (!steps.length) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'mnt-ih-tour-btn';
    btn.setAttribute('data-ih-tour', '');
    btn.innerHTML = '<i class="ri-compass-3-line" aria-hidden="true"></i> Take the tour';
    btn.addEventListener('click', () => startTour(user, config, btn));
    row.appendChild(btn);
  }

  /* ---------------------------------------------------------------- tour */

  function selectedTab() { return document.querySelector('[data-admin-tab][aria-selected="true"]'); }
  function showTab(name) {
    if (!name) return;
    const current = selectedTab();
    if (current && current.getAttribute('data-admin-tab') === name) return;
    const btn = document.querySelector(`[data-admin-tab="${name}"]`);
    if (btn) btn.click();
  }

  function resolveTarget(step) {
    if (step.pick === 'decide') {
      // The row holding Approve and Send back, in whichever submission is open. Never clicked by the tour.
      const btn = Array.from(document.querySelectorAll('[data-action="admin-grading-send-back"], [data-action="admin-grading-approve"]')).find(isVisible);
      return btn ? btn.parentElement : null;
    }
    // A target is a selector, or [selector, ancestor] to ring the card around the match.
    for (const entry of step.target || []) {
      const [sel, climb] = Array.isArray(entry) ? entry : [entry, null];
      const found = Array.from(document.querySelectorAll(sel)).find(isVisible);
      if (found) return climb ? (found.closest(climb) || found) : found;
    }
    return null;
  }

  function dropOverlay() {
    if (!tour || !tour.els) return;
    if (tour.unclick) { tour.unclick(); tour.unclick = null; }
    if (tour.els.layer) tour.els.layer.close(false);
    tour.els.root.remove();
    tour.els = null;
    if (tour.ro) { tour.ro.disconnect(); tour.ro = null; }
    if (tour.reposition) {
      window.removeEventListener('resize', tour.reposition);
      window.removeEventListener('scroll', tour.reposition, true);
      tour.reposition = null;
    }
  }

  function endTour(restore = true) {
    if (!tour) return;
    const t = tour;
    dropOverlay();
    tour = null;
    // Leave the page as we found it: close any submission the tour opened.
    document.querySelectorAll('[data-attempt-chip][aria-expanded="true"]').forEach((chip) => {
      const close = document.querySelector(`[data-attempt-panel="${chip.getAttribute('data-attempt-chip')}"] [data-attempt-close]`);
      if (close) close.click();
    });
    if (restore && t.originalTab && t.originalTab.isConnected) t.originalTab.click();
    if (restore && t.opener && t.opener.isConnected) t.opener.focus({ preventScroll: true });
  }

  function startTour(user, config, opener) {
    endTour(false);
    closeAllPopovers();
    const steps = tourSteps(user, config, exists);
    if (!steps.length) return;
    tour = { user, config, steps, index: 0, opener, originalTab: selectedTab(), els: null, ro: null, reposition: null };
    showStep(0);
  }

  function showStep(index) {
    if (!tour) return;
    dropOverlay();
    if (index >= tour.steps.length) { endTour(); return; }
    tour.index = index;
    const step = tour.steps[index];
    showTab(step.tab); // switch before the page goes inert behind the card
    const target = resolveTarget(step);
    const last = index === tour.steps.length - 1;
    const tryIt = !!(step.click && target);
    const body = stepBody(step, (sel) => !!document.querySelector(sel));

    const root = document.createElement('div');
    root.className = 'mnt-orient mnt-ih-tour';
    document.body.appendChild(root);
    tour.els = { root, layer: null };
    const backdrop = document.createElement('div');
    backdrop.className = 'mnt-orient-backdrop';
    backdrop.hidden = true;
    root.appendChild(backdrop);
    const ring = document.createElement('div');
    ring.className = 'mnt-orient-ring mnt-orient-ring-dim';
    ring.hidden = true;
    root.appendChild(ring);

    const card = document.createElement('div');
    card.className = 'mnt-orient-card ' + (target ? 'mnt-orient-card-anchored' : 'mnt-orient-card-center');
    card.setAttribute('role', 'dialog');
    // A "Try it" step leaves the page live so the real control can be pressed; every other step holds focus on the card.
    card.setAttribute('aria-modal', tryIt ? 'false' : 'true');
    card.setAttribute('aria-labelledby', 'mnt-ih-title');
    card.innerHTML = `
      <p class="mnt-orient-count">Step ${index + 1} of ${tour.steps.length}</p>
      ${step.eyebrow ? `<p class="mnt-orient-eyebrow">${esc(typeof step.eyebrow === 'function' ? step.eyebrow(tour.user) : step.eyebrow)}</p>` : ''}
      <h2 class="mnt-orient-title" id="mnt-ih-title">${esc(step.title)}</h2>
      <p class="mnt-orient-body">${esc(body)}</p>
      ${tryIt ? '<p class="mnt-orient-hint"><i class="ri-cursor-line" aria-hidden="true"></i> Click the highlighted control to continue</p>' : ''}
      <div class="mnt-orient-actions">
        <div class="mnt-orient-actions-main">
          ${tryIt ? '' : `<button type="button" class="mnt-orient-next" data-ih-next>${step.cta || (last ? 'Done' : 'Next')}</button>`}
          ${step.guideButton && exists(GUIDE_TAB) ? '<button type="button" class="mnt-orient-back" data-ih-guide>Open the Instructor Guide</button>' : ''}
          ${index > 0 ? '<button type="button" class="mnt-orient-back" data-ih-back>Back</button>' : ''}
        </div>
        ${last ? '' : '<button type="button" class="mnt-orient-skip" data-ih-end>Skip tour</button>'}
      </div>`;
    root.appendChild(card);
    const next = card.querySelector('[data-ih-next]');
    if (next) next.addEventListener('click', () => showStep(index + 1));
    const back = card.querySelector('[data-ih-back]');
    if (back) back.addEventListener('click', () => showStep(index - 1));
    const end = card.querySelector('[data-ih-end]');
    if (end) end.addEventListener('click', () => endTour());
    const guide = card.querySelector('[data-ih-guide]');
    if (guide) guide.addEventListener('click', () => { endTour(false); const tab = document.querySelector(GUIDE_TAB); if (tab) { tab.click(); tab.focus(); } });
    if (tryIt) {
      // Wait for the real click, then move on once the page has handled it.
      const onTry = () => setTimeout(() => { if (tour && tour.index === index) showStep(index + 1); }, 60);
      target.addEventListener('click', onTry, { once: true });
      tour.unclick = () => target.removeEventListener('click', onTry);
    }

    if (typeof MntModal !== 'undefined') {
      tour.els.layer = MntModal.open(card, { modal: !tryIt, onEscape: () => endTour(), initialFocus: next || card, restoreFocus: null, base: true });
    }

    const place = () => {
      if (!tour || !tour.els || tour.els.root !== root) return;
      if (!target || !target.isConnected) {
        backdrop.hidden = false; ring.hidden = true;
        if (typeof AcademyOrientation !== 'undefined') AcademyOrientation.positionCard(card, null);
        return;
      }
      backdrop.hidden = true;
      const rect = target.getBoundingClientRect();
      const pad = 8;
      const r = { top: rect.top - pad, left: rect.left - pad, right: rect.right + pad, bottom: rect.bottom + pad };
      ring.hidden = false;
      ring.style.cssText = `top:${r.top}px;left:${r.left}px;width:${r.right - r.left}px;height:${r.bottom - r.top}px`;
      if (typeof AcademyOrientation !== 'undefined') AcademyOrientation.positionCard(card, r);
    };
    if (target) target.scrollIntoView({ block: 'center', behavior: 'auto' });
    else backdrop.hidden = false;
    requestAnimationFrame(place);
    tour.reposition = place;
    window.addEventListener('resize', place);
    window.addEventListener('scroll', place, true);
    if (target && typeof ResizeObserver === 'function') {
      tour.ro = new ResizeObserver(place);
      tour.ro.observe(target);
      tour.ro.observe(document.documentElement);
    }
  }

  /* --------------------------------------------------------------- mount */

  function watchPageGone() {
    const app = document.getElementById('app');
    if (appObserver) { appObserver.disconnect(); appObserver = null; }
    if (!app || typeof MutationObserver !== 'function') return;
    // A route change, sign-out or session end replaces #app: drop the tour so it never sits over another page.
    appObserver = new MutationObserver(() => {
      if (tour && !(tour.opener && tour.opener.isConnected)) endTour(false);
    });
    appObserver.observe(app, { childList: true, subtree: true });
  }

  /* The first time an instructor opens the course workspace the tour starts by itself. The flag is
     browser-only (localStorage, per person and course): no database change. Admins are not nagged. */
  function seenKey(user, track) { return `mnt_ih_tour_seen_v1:${user.userId || 'anon'}:${track}`; }
  function seen(user, track) { try { return !!localStorage.getItem(seenKey(user, track)); } catch (err) { return true; } }
  function markSeen(user, track) { try { localStorage.setItem(seenKey(user, track), '1'); } catch (err) { /* not fatal */ } }

  function mount(user, activeTrackCode) {
    endTour(false);
    popovers = popovers.filter((p) => p.btn.isConnected); // a re-render replaces the page; drop what it took away
    const config = TRACKS[activeTrackCode];
    if (!config || !roleOf(user)) return;
    decorateHeadings(user, config);
    addTourButton(user, config);
    watchPageGone();
    const opener = document.querySelector('[data-ih-tour]');
    if (opener && roleOf(user) === 'instructor' && config.autostart !== false && !seen(user, activeTrackCode)) {
      markSeen(user, activeTrackCode);
      setTimeout(() => { if (opener.isConnected && !tour) startTour(user, config, opener); }, 350);
    }
    if (!docListeners) {
      document.addEventListener('keydown', onDocKeydown);
      document.addEventListener('click', onDocClick);
      docListeners = true;
    }
  }

  function isOpen() { return !!tour || popovers.some((p) => p.api.isOpen); }
  function close() { endTour(false); closeAllPopovers(); }

  return { mount, isOpen, close, register, tourSteps, stepBody, topicsFor, createPopover, TRACKS };
})();
