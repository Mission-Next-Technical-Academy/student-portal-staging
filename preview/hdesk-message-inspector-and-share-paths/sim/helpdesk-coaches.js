/* Guided step-by-step walkthroughs for IT Help Desk modules, registered as
 * real MODULE_COACHES entries so they get the exact engine SOC's m01 coach
 * already uses: spotlighting, the progress bar, do()/check() gating, focus
 * lock. Loaded after coach-data.js and coach.js, before boot() reads the URL
 * (script execution order doesn't matter for the MODULE_COACHES.push() calls
 * themselves — boot() only runs on DOMContentLoaded, after every synchronous
 * script including this one has already executed).
 *
 * Entries: ?coach=hd-m01, ?coach=hd-m02 (matches the platform's own
 * ?coach=<id> convention).
 */

(function () {
  'use strict';
  if (typeof MODULE_COACHES === 'undefined') return;

  // coach.js's own finish()/portalUrl() default to a hardcoded soc-analyst
  // URL when a step's finish.href is omitted (it only knows about one
  // program). coach.js is wrapped in its own IIFE, so portalUrl() isn't
  // reachable from here — this replicates its exact local/deployed branching
  // so an explicit finish.href resolves to a real, valid URL (new URL(href)
  // is called on it inside finish(), which throws on a bare hash string).
  function itsPortalUrl(hash, completionToken) {
    const local = ['127.0.0.1', 'localhost'].includes(location.hostname);
    const base = local
      ? `${location.protocol}//${location.hostname}:8768/`
      : location.origin + location.pathname.replace(/sim\/?$/, '');
    const completion = completionToken ? `?coachComplete=${encodeURIComponent(completionToken)}` : '';
    return base + completion + (hash || '');
  }

  // Practice It sends a compact snapshot of the tickets this coach uses when
  // the student reaches its final step. The parent portal validates it again
  // before writing it to lab_attempts.result. Answer keys and fixture logs are
  // deliberately excluded; this is only the student's recorded work.
  const HD_COACH_TICKET_IDS = {
    'hd-m01': ['HD-2150'],
    // Module 4 (key its-02) Lab 4.20. Older attempts keep HD-2106 and HD-2112
    // on their sheet (portal/admin-sheets/hdesk.js).
    // With parts=2 Part B's HD-2300 is sent too. Parts C and D have no ticket:
    // they go as work.parts.
    'hd-m02': typeof HD_PARTS === 'undefined' || !HD_PARTS.on ? ['HD-2134'] : ['HD-2134', 'HD-2300'],
    'hd-m02-server': ['HD-2173'],
    // Module 5 (key its-03) Lab 5.14. Older attempts keep HD-2109 on their
    // sheet (portal/admin-sheets/hdesk.js).
    // With parts=2 (HD_PARTS) Part B's HD-2256 is sent too, or alone when
    // Part A is already saved.
    'hd-m03': typeof HD_PARTS === 'undefined' || !HD_PARTS.on ? ['HD-2180'] : HD_PARTS.done.includes('HD-2180') ? ['HD-2256'] : ['HD-2180', 'HD-2256'],
    // Module 9 (key its-04) Lab 9.14. Older attempts keep HD-2104 and HD-2105
    // (the instructor sheet's EARLIER_TICKETS_BY_LAB).
    // With parts=2 (2026-12-29) Part D's laptop ticket is sent too.
    'hd-m04': typeof HD_PARTS === 'undefined' || !HD_PARTS.on ? ['HD-2212', 'HD-2213', 'SR-2222'] : ['HD-2212', 'HD-2213', 'SR-2222', 'HD-2360'],
    // Module 7 (key its-05) Lab 7.17. Older attempts keep HD-2108 and HD-2117
    // on their sheet (portal/admin-sheets/hdesk.js).
    // With parts=2 Parts B and C's tickets are sent too. Part D has none.
    'hd-m05': typeof HD_PARTS === 'undefined' || !HD_PARTS.on ? ['HD-2189', 'HD-2190'] : ['HD-2189', 'HD-2190', 'HD-2324', 'HD-2325'],
    // Module 8 (key its-06) Lab 8.14. Older attempts keep SR-2107 and HD-2118
    // on their sheet (portal/admin-sheets/hdesk.js). The optional extension
    // (hd-m06-ext) sends nothing, so it has no entry.
    'hd-m06': typeof HD_PARTS === 'undefined' || !HD_PARTS.on ? ['HD-2196', 'HD-2197', 'SR-2207'] : ['HD-2196', 'HD-2197', 'SR-2207', 'HD-2348', 'HD-2349'],
    // Module 6 (key its-07) Lab 6.13. Older attempts keep HD-2119 on their
    // sheet (portal/admin-sheets/hdesk.js).
    // With parts=2 Part B's HD-2312 and Part C's HD-2313 are sent too.
    'hd-m07': typeof HD_PARTS === 'undefined' || !HD_PARTS.on ? ['HD-2176'] : ['HD-2176', 'HD-2312', 'HD-2313'],
    // Module 10 (key its-08) Lab 10.10. Older attempts keep HD-2110 and HD-2111
    // (the instructor sheet's EARLIER_TICKETS_BY_LAB).
    'hd-m08': ['HD-2255', 'HD-2110'],
    // Module 11 (key its-09) Lab 11.15. Older attempts keep SEC-2114 and SEC-2115
    // (the instructor sheet's EARLIER_TICKETS_BY_LAB).
    'hd-m09': ['SEC-2135', 'SEC-2226', 'HD-2232', 'HD-2233', 'HD-2234', 'HD-2235', 'HD-2236', 'HD-2237', 'HD-2238'],
    'hd-m10': ['HD-2158', 'HD-2159', 'HD-2160', 'SR-2161', 'HD-2162', 'SEC-2163', 'HD-2276'],
    // With parts=2 the desk visit (HD-2288) is sent too.
    'hd-m11': typeof HD_PARTS === 'undefined' || !HD_PARTS.on ? ['HD-2164'] : ['HD-2164', 'HD-2288'],
    // Module 4 (key its-02) Lab 4.18 builds a VM and works no ticket. An
    // empty list, not a missing one: no tickets are sent.
    'hd-m02-vm': [],
  };
  // Coaches whose work includes the student's VMs (ui/helpdesk.js VM screen).
  const HD_VM_COACHES = ['hd-m02-vm', 'hd-m02-server'];
  function hdCollectCoachWork(coach) {
    if (typeof hdState === 'undefined' || !Array.isArray(hdState.tickets)) return null;
    const ids = HD_COACH_TICKET_IDS[coach && coach.id];
    const vm = coach && HD_VM_COACHES.includes(coach.id) && typeof hdVmSummary === 'function' ? hdVmSummary() : null;
    const tickets = hdState.tickets.filter((ticket) => Boolean(ids) && ids.includes(ticket.id));
    // Module 2's guided queue: the student's work order lives on the shift.
    const queue = coach && coach.id === 'hd-m10' && Array.isArray(hdState.workOrder)
      ? { workOrder: hdState.workOrder.slice(0, 8), workOrderResult: String(hdState.workOrderResult || '').slice(0, 200) } : {};
    // HD-2101's investigation: outcomes, typed commands and key results.
    const investigation = ids && ids.includes('HD-2101') && typeof hdM01Investigation === 'function' ? hdM01Investigation() : null;
    return {
      version: 1,
      ...(investigation ? { investigation } : {}),
      ...(vm ? { vm } : {}),
      ...queue,
      // Finished parts that have no ticket, one letter each (hdFinishPart).
      ...(!HD_VM_COACHES.includes(coach && coach.id) && Array.isArray(hdState.labParts) && hdState.labParts.length ? { parts: hdState.labParts.slice(0, 8) } : {}),
      selectedTicketId: hdState.selectedTicketId || '',
      tickets: tickets.map((ticket) => ({
        id: ticket.id,
        requester: ticket.requester || '',
        category: ticket.category || '',
        subcategory: ticket.subcategory || '',
        description: ticket.description || '',
        businessImpact: ticket.businessImpact || '',
        sla: ticket.sla || '',
        symptoms: Array.isArray(ticket.symptoms) ? ticket.symptoms.slice(0, 8) : [],
        systemState: Array.isArray(ticket.systemState) ? ticket.systemState.slice(0, 8) : [],
        logs: Array.isArray(ticket.logs) ? ticket.logs.slice(0, 8) : [],
        expectedDiagnosis: ticket.hiddenRootCause || '',
        expectedResolution: ticket.expectedResolution || '',
        expectedPath: Array.isArray(ticket.correctPath) ? ticket.correctPath.slice(0, 8) : [],
        expectedStatus: ticket.category === 'Security Incident' || (ticket.escalationCriteria || []).some((item) => item.startsWith('Always')) ? 'Escalated' : 'Resolved',
        priority: ticket.priority || '',
        assignedTechnician: ticket.assignedTechnician || '',
        status: ticket.status || '',
        diagnosis: ticket.diagnosis || '',
        diagnosisCorrect: ticket.diagnosis ? ticket.diagnosisCorrect === true : null,
        linkedProblem: ticket.linkedProblem || '',
        checkedSteps: Array.isArray(ticket.checkedSteps) ? ticket.checkedSteps.slice(0, 20) : [],
        notes: Array.isArray(ticket.notes) ? ticket.notes.slice(-20).map((note) => ({
          author: String(note.author || '').slice(0, 80),
          time: String(note.time || '').slice(0, 40),
          text: String(note.text || '').slice(0, 4000),
        })) : [],
        statusHistory: Array.isArray(ticket.troubleshootingHistory) ? ticket.troubleshootingHistory.slice(-40).map((entry) => ({
          time: String(entry.time || '').slice(0, 40),
          action: String(entry.action || '').slice(0, 300),
        })) : [],
        resolution: ticket.resolution || '',
        closureCode: ticket.closureCode || '',
        // Module 7: a ticket the student raised from another (console.raise).
        ...(ticket.raisedFrom ? { raisedFrom: String(ticket.raisedFrom), parentId: String(ticket.parentId || '') } : {}),
        ...hdCoachConsoleWork(ticket),
      })),
    };
  }
  // A console ticket's work (ui/helpdesk.js hdConsoleProgress) and the
  // student's customer comments, word for word. Nothing for other tickets.
  // Module 3: an update was posted at the follow-up time. "updated" reads the
  // latest follow-up only, so a student who updates at 11:30 and then sets
  // the next follow-up loses it; after "Go to Follow-up Time" the shift clock
  // stays there, so a comment at or after that clock time was posted after
  // the jump.
  function hdFollowUpKept(ticket, progress) {
    const follow = progress && progress.followUp;
    if (!follow) return false;
    if (follow.updated) return true;
    if (!follow.visited || typeof hdShiftNow !== 'function') return false;
    const due = hdShiftNow(ticket).getTime();
    const list = typeof hdComments === 'function' ? hdComments(ticket) : (ticket.customerComments || []);
    return (Array.isArray(list) ? list : []).some((c) => c && c.author === 'Riley Morgan' && Date.parse(c.at || '') >= due);
  }
  function hdCoachConsoleWork(ticket) {
    const progress = typeof hdConsoleProgress === 'function' ? hdConsoleProgress(ticket.id) : null;
    if (!progress) return {};
    if (progress.followUp) progress.followUp.kept = hdFollowUpKept(ticket, progress);
    const state = typeof hdConsoleState === 'function' ? hdConsoleState(ticket) : {};
    // Module 2: the student's rewrite and knowledge draft, word for word.
    const writing = state.rewrite || state.kbDraft ? { writing: {
      shortDescription: state.rewrite ? String(state.rewrite.short || '').slice(0, 160) : '',
      description: state.rewrite ? String(state.rewrite.description || '').slice(0, 4000) : '',
      kbDraftTitle: state.kbDraft ? String(state.kbDraft.title || '').slice(0, 160) : '',
      kbDraftText: state.kbDraft ? String(state.kbDraft.text || '').slice(0, 4000) : '',
    } } : {};
    return {
      ...(ticket.number ? { number: String(ticket.number).slice(0, 16) } : {}),
      ...writing,
      console: progress,
      customerComments: Array.isArray(ticket.customerComments) ? ticket.customerComments.slice(-20).map((comment) => ({
        author: String(comment.author || '').slice(0, 80),
        time: String(comment.time || '').slice(0, 40),
        text: String(comment.text || '').slice(0, 2000),
      })) : [],
    };
  }
  /* ---------------------------------------------------------- hd-m01 ---- */
  /* Module 1 Practice It, Guided Lab 1: INC0010150 (HD-2150), Sam Rivera's
   * lockout, worked with the console features alone (ui/helpdesk.js): the
   * method, KB-0024, a verified unlock, a customer comment and a note. No
   * commands. HD-2101 (the repeating lockout traced to a scheduled task)
   * left Module 1 on 2026-11-09; its scenario code stays for Module 8. */

  const HD1_TICKETS = ['HD-2150', 'SR-2102', 'SR-2103', 'SR-2116'];
  const HD1_ID = 'HD-2150';

  // A fresh lab: Module 1's tickets, with Sam's account locked again.
  function hd1Reset() {
    if (typeof hdState === 'undefined' || typeof window.hdFreshState !== 'function') return;
    const fresh = window.hdFreshState();
    hdState.tickets = fresh.tickets.filter((t) => HD1_TICKETS.includes(t.id));
    ['machines', 'scenarios', 'practiceLog', 'eventFilter', 'userOverrides', 'computerOverrides', 'selectedComputer', 'selectedUserId', 'powershell']
      .forEach((key) => { hdState[key] = fresh[key]; });
    hdState.queueFilter = 'Open';
    hdState.priorityFilter = 'All';
    hdState.selectedTicketId = null;
    // A fresh lab runs the current step order (hd1RemapOldStepOrder).
    hdState.coachOrder = 2;
    if (typeof hdSave === 'function') hdSave();
    // The page was drawn from the old tickets before the coach booted.
    if (typeof render === 'function') render();
  }

  // A walkthrough saved before HD-2150 replaced HD-2101 points at steps for a
  // ticket this shift no longer has, and would wait forever. Forget it, so the
  // next launch starts the new lab fresh (ui/coach.js reads these keys).
  (function hd1ForgetOldWalkthrough() {
    // Only the shift the coached lab uses counts: a practice set or a Prove It
    // has its own shift, without HD-2150, and must leave the walkthrough alone.
    if ((typeof HD_PRACTICE_SET !== 'undefined' && HD_PRACTICE_SET) || (typeof HD_PROVE !== 'undefined' && HD_PROVE)) return;
    if (typeof hdState === 'undefined' || !Array.isArray(hdState.tickets) || hdState.tickets.some((t) => t.id === HD1_ID)) return;
    const stale = (raw) => { try { const saved = JSON.parse(raw || 'null'); return Boolean(saved && saved.id === 'hd-m01'); } catch { return false; } };
    try { if (stale(localStorage.getItem('mnt.coach.resume'))) localStorage.removeItem('mnt.coach.resume'); } catch { /* storage blocked */ }
    try { if (stale(sessionStorage.getItem('mnt.coach.state'))) sessionStorage.removeItem('mnt.coach.state'); } catch { /* storage blocked */ }
  }());

  // Every step reads the ticket's real state (ui/helpdesk.js), not a
  // checkbox, and a step already done when it comes up completes itself.
  const hd1Ticket = () => (typeof hdTicketById === 'function' ? hdTicketById(HD1_ID) : null);
  const hd1Progress = () => (typeof hdConsoleProgress === 'function' ? hdConsoleProgress(HD1_ID) : null);
  const hd1Outcome = (key) => () => { const p = hd1Progress(); return Boolean(p && p.outcomes && p.outcomes[key]); };
  const hd1Asked = (...ids) => () => { const p = hd1Progress(); return Boolean(p) && ids.every((id) => p.chatAsked.includes(id)); };

  // The step order changed on 2026-11-15: Verify caller moved from step 4 to
  // step 2, before the chat questions (old 2) and the KB (old 3). A run saved
  // under the old order at step 3 or 4 hasn't verified yet, so it resumes at
  // step 2 (verify); steps 0, 1 and 5 to 9 mean the same in both orders, and
  // a run at old step 2 lands on verify anyway. Done once per shift: the
  // shift then carries coachOrder, as does every fresh lab (hd1Reset), so a
  // run saved under the new order is never moved back. Only the coached
  // lab's shift: a practice set or a Prove It has its own.
  const HD1_COACH_ORDER = 2;
  (function hd1RemapOldStepOrder() {
    if ((typeof HD_PRACTICE_SET !== 'undefined' && HD_PRACTICE_SET) || (typeof HD_PROVE !== 'undefined' && HD_PROVE)) return;
    if (typeof hdState === 'undefined' || !hdState || hdState.coachOrder === HD1_COACH_ORDER) return;
    const remap = (storage, key) => {
      try {
        const saved = JSON.parse(storage.getItem(key) || 'null');
        if (saved && saved.id === 'hd-m01' && (saved.step === 3 || saved.step === 4)) storage.setItem(key, JSON.stringify({ ...saved, step: 2 }));
      } catch { /* storage blocked or unreadable: the coach starts as it would */ }
    };
    try { remap(localStorage, 'mnt.coach.resume'); } catch { /* storage blocked */ }
    try { remap(sessionStorage, 'mnt.coach.state'); } catch { /* storage blocked */ }
    hdState.coachOrder = HD1_COACH_ORDER;
    if (typeof hdSave === 'function') hdSave();
  }());

  MODULE_COACHES.push({
    id: 'hd-m01',
    module: 1,
    name: 'Your First Help Desk Ticket',
    role: 'Tier 1 Help Desk Technician',
    summary: 'Work Sam Rivera’s account lockout end to end: take the ticket, verify Sam, find out what changed, follow KB-0024, unlock the account, confirm Sam can sign in, tell Sam what to do if it happens again, document it and resolve it.',
    completionToken: 'hd-m01',
    home: '#/helpdesk/tickets',
    resetState: hd1Reset,
    allow: ['#/helpdesk/dashboard', '#/helpdesk/tickets', '#/helpdesk/ticket', '#/helpdesk/knowledge-base', '#/helpdesk/directory'],
    steps: [
      {
        route: '#/helpdesk/tickets',
        target: 'tr[onclick*="HD-2150"]',
        title: 'Take the Ticket',
        instruction: 'Open <strong>INC0010150</strong> and click <strong>Assign to Me</strong>. The ticket moves to <strong>In Progress</strong> and <strong>Assigned technician</strong> shows Riley Morgan.',
        body: 'Why: an unowned ticket stalls. Nobody is working it while its SLA clock runs. Success looks like: your name shows in Assigned technician, and the SLA badge is green.',
        waitLabel: 'Next Step: Ticket Assigned to You',
        check: () => { const t = hd1Ticket(); return Boolean(t) && t.assignedTechnician === 'Riley Morgan' && t.status !== 'New'; },
      },
      {
        route: '#/helpdesk/ticket',
        target: '.hd-field-grid',
        title: 'Read the Ticket',
        instruction: 'Read what Sam reported, in Sam’s own words. Then read the pre-set <strong>Priority: P3</strong> and its reason.',
        body: 'Why: identify the problem before you form a theory. Success looks like: you can say “Locked out after wrong password tries; on the phones at 9.” Priority is pre-set in Module 1; you’ll set it yourself from impact and urgency in Module 2.',
        continueLabel: 'I’ve read it',
      },
      {
        route: '#/helpdesk/ticket',
        target: '.hd-verify',
        title: 'Verify the Caller',
        instruction: 'In the <strong>Verify caller</strong> card, right under Sam’s statement, choose <strong>Call Sam back on the number in the User Directory and confirm their employee ID</strong>. The result stays at the top of the ticket.',
        body: 'Why: KB-0024 says verify before you act. Unlocking an account for the wrong person hands them the account. Success looks like: the badge turns green and the card shows you called Sam back on ext. 4391 and confirmed employee ID E-42856. Accepting a name and department, or asking for a password, is a critical error and is recorded for your instructor.',
        waitLabel: 'Next Step: Caller Verified',
        check: hd1Outcome('verified'),
      },
      {
        route: '#/helpdesk/ticket',
        target: '.hd-chat',
        title: 'Find Out What Changed',
        instruction: 'In the chat, ask Sam two identify questions: <strong>when did it start</strong>, and <strong>did anything change</strong>?',
        body: 'Why: step 1 of the method is to find out what changed. Success looks like: Sam says “I typed it wrong a few times after the long weekend. I didn’t change it.” Wrong tries after a long weekend point to a simple lockout; a new password or a new device would point somewhere else.',
        waitLabel: 'Next Step: Both Questions Asked',
        check: hd1Asked('when', 'changed'),
      },
      {
        route: '#/helpdesk/ticket',
        target: '.hd-kb-search',
        title: 'Check the Knowledge Base',
        instruction: 'In the Knowledge Base search box on the ticket, type <strong>locked out</strong>. Open <strong>KB-0024</strong> and read every step.',
        body: 'Why: your theory and your fix come from approved knowledge first. Success looks like: KB-0024 is open, and you’ve read how Tier 1 unlocks an account and when a ticket goes to someone else.',
        waitLabel: 'Next Step: KB-0024 Opened',
        ack: true,
        check: () => { const p = hd1Progress(); return Boolean(p) && p.kbOpened.includes('KB-0024'); },
      },
      {
        route: '#/helpdesk/ticket',
        target: '.hd-account',
        title: 'Unlock the Account',
        instruction: 'Follow KB-0024’s unlock step: click <strong>Unlock Account</strong> on Sam’s account card.',
        body: 'Why: Tier 1 may unlock a verified user’s account. Success looks like: the account card shows Unlocked. This button is the simulator’s version of the Active Directory tool you’ll use in Module 8.',
        waitLabel: 'Next Step: Account Unlocked',
        check: hd1Outcome('unlocked'),
      },
      {
        route: '#/helpdesk/ticket',
        target: '.hd-chat',
        title: 'Confirm from Sam’s Side',
        instruction: 'In the chat, ask Sam to sign in again slowly with Caps Lock off. Never ask for or look at the password.',
        body: 'Why: verify the fix from the user’s side; you never handle passwords. Success looks like: Sam says “I’m in, thank you!”',
        waitLabel: 'Next Step: Sam Is Signed In',
        check: hd1Outcome('confirmed'),
      },
      {
        route: '#/helpdesk/ticket',
        target: '.hd-comments',
        title: 'Plan for a Repeat',
        instruction: 'KB-0024 says a lockout that comes back within a day goes to the next-level team to find its source. Add a customer note for Sam that says what to do <strong>if it happens again</strong>.',
        body: 'Why: plan for a repeat and know when to escalate. Success looks like: the checker finds your “if it happens again” line. Sam reads this customer note, so use plain words: “our next-level team”, not “Tier 2”, and no internal terms.',
        waitLabel: 'Next Step: Customer Note Says What to Do if It Happens Again',
        check: hd1Outcome('comment'),
      },
      {
        route: '#/helpdesk/ticket',
        target: '#hd-note-input, #hd-resolution-code',
        title: 'Document and Resolve',
        instruction: 'Add a work note in three parts: <strong>Reported</strong>: what Sam reported, <strong>Tried</strong>: what you checked and did, <strong>Result</strong>: the outcome and how you confirmed it. Set <strong>Resolution code</strong> to <strong>Solution provided</strong>, then click <strong>Resolve</strong>, the ticket’s only close control.',
        body: 'Why: document so the next technician never starts from zero. Success looks like: “Your note needs” ticks Reported, Tried and Result, your customer note has no internal words, and the ticket shows Resolved. If anything is still missing, Resolve tells you what.',
        waitLabel: 'Next Step: Ticket Resolved',
        check: () => { const t = hd1Ticket(); return Boolean(t) && t.status === 'Resolved'; },
      },
      {
        // Reached only after the ticket is resolved, so Finish never shows
        // before then (ui/coach.js shows Finish on the last step).
        title: 'Finish the Lab',
        instruction: 'Ticket resolved. Press <strong>Finish</strong> to send your work to your course page.',
        body: 'Your work counts once your course page confirms it saved it: how you verified Sam, the unlock, your customer note and your note.',
        finish: { label: 'Finish', href: itsPortalUrl('#/program/it-support/module/1', 'hd-m01') },
      },
    ],
  });

  /* ---------------------------------------------------------- hd-m02 ---- */
  /* Module 4 (key its-02). Three coached labs, feedback only, no points:
   *   hd-m02-vm      Lab 4.18, build a Windows 11 client VM (the VM screen).
   *   hd-m02-server  Lab 4.19, snapshot, a server VM, ping both ways, then the
   *                  virtual desktop ticket HD-2173 (coached set its-02-server).
   *   hd-m02         Lab 4.20, printers and peripherals on HD-2134 (coached
   *                  set its-02-guided). Its old two-ticket steps (HD-2106 and
   *                  HD-2112) were replaced on 2026-11-23; both tickets stay in
   *                  the data for Module 12 and older attempts.
   * Every check reads saved state (the VMs, the ticket, the computer), never
   * a tick box, so a step done early passes when it comes up. The coach shows
   * each command in full: Module 4 is the first time a student types one. */
  const hd2Vm = (name) => (typeof hdVmByName === 'function' ? hdVmByName(name) : null);
  const hd2VmState = () => (typeof hdVmState === 'function' ? hdVmState() : null);
  // The VM being made (the New form) or already made, by name.
  const hd2Draft = (name) => {
    const made = hd2Vm(name); if (made) return made;
    const state = hd2VmState(); const form = state && state.form;
    return form && form.name.toLowerCase() === name.toLowerCase() ? form : null;
  };
  // Pings from one VM, oldest first: [{ to, ok, mode }].
  const hd2Pings = (name) => { const vm = hd2Vm(name); return vm ? vm.pings : []; };
  const hd2Ticket = (id) => (typeof hdTicketById === 'function' ? hdTicketById(id) : null);
  const hd2Rule = (id, rule) => { const t = hd2Ticket(id); return Boolean(t) && typeof hdConsoleRule === 'function' && hdConsoleRule(t, rule) === true; };
  const hd2Actions = (id) => { const t = hd2Ticket(id); return t && typeof hdConsoleState === 'function' ? hdConsoleState(t).actions : []; };
  const hd2Did = (id, action, test) => hd2Actions(id).some((a) => a.id === action && (!test || test(a)));
  const hd2Triaged = (id, category, subcategory, ci, priority) => {
    const t = hd2Ticket(id);
    const c = t && typeof hdClassification === 'function' ? hdClassification(t) : null;
    return Boolean(t && c) && c.category === category && c.subcategory === subcategory && c.ci === ci && t.priority === priority;
  };
  // A command typed in the ticket's PowerShell on that computer.
  const hd2Typed = (computer, pattern) => (typeof hdState !== 'undefined' && Array.isArray(hdState.practiceLog) ? hdState.practiceLog : [])
    .some((e) => e && e.type === 'command_run' && e.computer === computer && pattern.test(String(e.command || '').trim()));
  const hd2Machine = (name) => (typeof hdMachine === 'function' ? hdMachine(name) : null);
  const hd2Queue = () => { const m = hd2Machine('NS-LT-0094'); return m && m.printQueues ? m.printQueues['NS-HR-MFP01'] : null; };
  const hd2InSet = (key) => typeof hdState !== 'undefined' && hdState && hdState.ticketSet === key;
  const HD2_VM_ROUTES = ['#/helpdesk/dashboard', '#/helpdesk/vm-manager', '#/helpdesk/task-manager'];

  // A saved run of a coach whose steps no longer fit the shift it would
  // resume on starts fresh (ui/coach.js reads these keys): the old two-ticket
  // hd-m02, or a VM-lab ticket step on a shift without its set.
  function hd2ForgetStale(id, setKey) {
    if ((typeof HD_PRACTICE_SET !== 'undefined' && HD_PRACTICE_SET) || (typeof HD_PROVE !== 'undefined' && HD_PROVE)) return;
    if (typeof hdState === 'undefined' || !hdState || [].concat(setKey).includes(hdState.ticketSet)) return;
    const stale = (raw) => { try { const saved = JSON.parse(raw || 'null'); return Boolean(saved && saved.id === id); } catch { return false; } };
    try { if (stale(localStorage.getItem('mnt.coach.resume'))) localStorage.removeItem('mnt.coach.resume'); } catch { /* storage blocked */ }
    try { if (stale(sessionStorage.getItem('mnt.coach.state'))) sessionStorage.removeItem('mnt.coach.state'); } catch { /* storage blocked */ }
  }
  hd2ForgetStale('hd-m02', ['its-02-guided', 'its-02-guided-abcd']);
  hd2ForgetStale('hd-m02-server', 'its-02-server');

  // Module 4 parts=2 (2026-12-28): Windows Setup in Lab 4.18, a feature update
  // and a repair in Lab 4.19. Without it both labs are as before.
  const HD2_PARTS = typeof HD_PARTS !== 'undefined' && HD_PARTS.on;
  // A run saved before those steps came in keeps its work and lands on a step
  // that still makes sense (2026-12-28): the build lab's old Finish (8th step)
  // becomes Version and Updates; the server lab's later steps go back to the
  // upgrade, and the ones already done complete themselves. Once per browser,
  // before any run in the new order is saved.
  (function hd2RemapOldSteps() {
    if (!HD2_PARTS) return;
    const move = { 'hd-m02-vm': (step) => (step === 7 ? 12 : step), 'hd-m02-server': (step) => Math.min(step, 2) };
    try {
      if (localStorage.getItem('mnt.coach.hd-m02-parts2')) return;
      [[localStorage, 'mnt.coach.resume'], [sessionStorage, 'mnt.coach.state']].forEach(([storage, key]) => {
        const saved = JSON.parse(storage.getItem(key) || 'null');
        if (saved && move[saved.id]) storage.setItem(key, JSON.stringify({ ...saved, step: move[saved.id](saved.step) }));
      });
      localStorage.setItem('mnt.coach.hd-m02-parts2', '1');
    } catch { /* storage blocked or unreadable: the coach starts as it would */ }
  }());
  // The screen Setup has reached; an installed VM is past all of them.
  const HD2_SETUP = ['boot', 'language', 'edition', 'license', 'type', 'where', 'parts', 'installing', 'region'];
  const hd2Past = (vm, stage) => Boolean(vm) && (vm.installed || HD2_SETUP.indexOf(vm.setupStage) >= HD2_SETUP.indexOf(stage)
    || ['keyboard', 'device', 'account'].includes(vm.setupStage));
  const hd2Seen = (vm, ...keys) => Boolean(vm) && keys.every((key) => (vm.seen || []).includes(key));
  const hd2Desktop = (vm) => Boolean(vm && vm.installed) && vm.state === 'Running' && !vm.setupStage;
  const hd2W11 = () => hd2Vm('NS-TEST-W11');
  // The settings Lab 4.18 asks for.
  const hd2Settings = (vm) => Boolean(vm) && vm.image === 'win11' && vm.memoryGb === 4 && vm.cores === 2 && vm.diskGb === 64 && vm.diskType === 'dynamic' && vm.network === 'NAT';
  const hd2VmStep = (title, instruction, why, success, waitLabel, check) => ({ route: '#/helpdesk/vm-manager', target: '[data-hd-vm-screen]', title, instruction, body: `Why: ${why} Success looks like: ${success}`, waitLabel: `Next Step: ${waitLabel}`, check });
  const HD2_SETUP_STEPS = !HD2_PARTS ? [] : [
    hd2VmStep('Boot: Network, Then the ISO',
      'In the boot menu, pick <strong>Network (PXE)</strong>. Read the message. Then pick <strong>Virtual DVD (ISO)</strong>.',
      'A PC must boot from something that holds the installer. Network boot needs a deployment server, and this lab has none.',
      '“No boot server answered”, then the Windows Setup screen.', 'Windows Setup Open',
      () => { const vm = hd2W11(); return Boolean(vm) && (vm.installed || (vm.pxeTried === true && hd2Past(vm, 'language'))); }),
    hd2VmStep('Edition and License',
      'Keep English (United States) and the US keyboard. Click <strong>Install now</strong>. Pick <strong>Windows 11 Enterprise</strong> and accept the license terms.',
      'Northstar’s PCs run Enterprise. The edition decides what the PC can do at work (Module 5).',
      'Setup asks which type of installation you want.', 'License Accepted',
      () => hd2Past(hd2W11(), 'type')),
    hd2VmStep('Upgrade or Clean Install',
      'Click <strong>Upgrade</strong> and read the message. Then click <strong>Custom: Install Windows only</strong>.',
      'An upgrade needs a Windows that is already running. A new, empty disk can only take a clean install.',
      '“Where do you want to install Windows?”', 'Custom Install Chosen',
      () => { const vm = hd2W11(); return Boolean(vm) && (vm.installed || (vm.upgradeTried === true && hd2Past(vm, 'where'))); }),
    hd2VmStep('Partition the Disk',
      'Click <strong>Load driver</strong>, read what it asks for, and click Cancel. Select the 64 GB of unallocated space, click <strong>New</strong>, then <strong>Apply</strong>. Select the Primary partition and click Next.',
      'Load driver is for storage Setup cannot see. This disk is seen, so no driver is needed. Setup makes the partitions and formats the Primary one as NTFS.',
      'Three partitions listed: System (100 MB), MSR (16 MB) and Primary (63.9 GB). Then “Installing Windows”.', 'Windows Installing',
      () => { const vm = hd2W11(); return Boolean(vm) && (vm.installed || (vm.loadDriverSeen === true && hd2Past(vm, 'installing'))); }),
    hd2VmStep('First-Run Screens',
      'After the restart: pick United States, the US keyboard, the name <code>NS-TEST-W11</code>, and the local account <code>labuser</code>. The simulator sets its password.',
      'These first-run screens are what a user sees on a brand-new PC.',
      'A Windows 11 desktop, and the VM shows Running.', 'Windows 11 Installed and Running',
      () => { const vm = hd2W11(); return hd2Settings(vm) && hd2Desktop(vm); }),
    hd2VmStep('Version and Updates',
      'Open <strong>Settings › System › About</strong>. Then open <strong>Windows Update</strong> and read what is offered. Do not install it.',
      'About shows the edition and version. A feature update is a new version, and the next lab installs it after a snapshot.',
      '“Windows 11 Enterprise, version 23H2”, and “Windows 11, version 24H2 is available”.', 'About and Windows Update Read',
      () => hd2Seen(hd2W11(), 'about', 'update')),
  ];
  const HD2_UPGRADE_STEPS = !HD2_PARTS ? [] : [
    hd2VmStep('Before the Upgrade',
      'Take a snapshot named <code>Before-24H2</code>. Open <strong>Settings › System › Storage</strong> and read the free space. Open the VM’s <strong>Compatibility</strong> card.',
      'Three checks come before any upgrade: a way back, app and driver support, and hardware. A snapshot is your way back in a lab. On a real PC it is a backup.',
      'The snapshot is listed. 41 GB free. The card reads “TPM 2.0: present · Secure Boot: on · Apps: 3 of 3 supported”.', 'Three Checks Done',
      () => { const vm = hd2W11(); return hd2Seen(vm, 'storage', 'compat') && vm.snapshots.some((s) => s.name.toLowerCase() === 'before-24h2'); }),
    hd2VmStep('Install the Feature Update',
      'Open <strong>Windows Update</strong> and click <strong>Download and install</strong> on version 24H2. After the restart, open About. Then open <code>Documents</code> and the desktop.',
      'A feature update installs like an upgrade: it keeps apps, files and settings.',
      'About reads 24H2. <code>test-note.txt</code> and the desktop shortcut are still there.', 'On Version 24H2',
      () => { const vm = hd2W11(); return hd2Desktop(vm) && vm.version === '24H2' && hd2Seen(vm, 'about', 'files'); }),
    hd2VmStep('Reset and Repair',
      'Open <strong>Settings › System › Recovery</strong>. Click <strong>Reset this PC</strong>, read both pairs of choices, and click Cancel. Then click <strong>Reinstall now</strong> under “Fix problems using Windows Update”. Then open <code>Documents</code>.',
      'Reset this PC can erase everything, and it is a Tier 2 decision. Reinstall now is a repair installation: the same version over itself, keeping apps, files and settings.',
      'You saw Keep my files, Remove everything, Cloud download and Local reinstall. After the repair, <code>test-note.txt</code> is still there and About still reads 24H2.', 'Repaired, Documents Opened',
      () => { const vm = hd2W11(); return hd2Desktop(vm) && vm.repairInstalled === true && hd2Seen(vm, 'reset', 'files'); }),
    hd2VmStep('Disk Management',
      'Open <strong>Disk Management</strong> in the VM. Find the three partitions. Right-click <strong>Disk 0</strong>, choose Properties, then Volumes.',
      'Setup added a Recovery partition during the install. The partition style shows whether the disk is MBR or GPT.',
      'EFI System Partition, (C:) NTFS and Recovery Partition. “Partition style: GUID Partition Table (GPT)”.', 'Partition Style Read',
      () => hd2Seen(hd2W11(), 'diskmgmt')),
  ];

  /* ------------------------------------------------------- Lab 4.18 ----- */
  MODULE_COACHES.push({
    id: 'hd-m02-vm', module: 4, name: 'Guided Lab: build a Windows client VM', role: 'Tier 1 Help Desk Technician',
    summary: 'Build a Windows 11 client VM on a simulated host: check the host’s CPU, then choose the name, install image, memory, CPU cores, disk and network mode, and start it. Nothing is installed on your computer. The lab checks your settings; there is no score.',
    completionToken: 'hd-m02-vm', home: '#/helpdesk/vm-manager',
    // Your VMs are kept: Lab 4.19 uses this one. A redo shows what you built.
    resetState: () => {},
    allow: HD2_VM_ROUTES,
    steps: [
      {
        route: '#/helpdesk/task-manager', target: '[data-hd-task-tab="performance"], [data-hd-task-tab="cpu"], [data-hd-task-cpu]',
        title: 'Check the Host’s CPU',
        instruction: 'On the host, open <strong>Task Manager › Performance › CPU</strong>.',
        body: 'Why: the host’s CPU must have virtualization (Intel VT-x or AMD-V) switched on in firmware, or no VM will start. Success looks like: you’ve found 16 GB RAM, 8 cores and “Virtualization: Enabled”.',
        waitLabel: 'Next Step: CPU Checked',
        check: () => { const s = hd2VmState(); return Boolean(s && s.cpuSeen); },
      },
      {
        route: '#/helpdesk/vm-manager', target: '[data-hd-vm-new]',
        title: 'Open the Hypervisor',
        instruction: 'Open the <strong>VM Manager</strong> and click <strong>New</strong>.',
        body: 'Why: a Type 2 hypervisor runs on a normal OS, like VirtualBox. Type 1 runs straight on server hardware (ESXi, Hyper-V). Success looks like: the new-VM form is open.',
        waitLabel: 'Next Step: New VM Form Open',
        check: () => { const s = hd2VmState(); return Boolean(s && (s.form || hd2Vm('NS-TEST-W11'))); },
      },
      {
        route: '#/helpdesk/vm-manager', target: '#hd-vm-name, #hd-vm-image',
        title: 'Name It and Pick the Image',
        instruction: 'Type the name <code>NS-TEST-W11</code> and pick the <strong>Windows 11</strong> install image (ISO).',
        body: 'Why: an ISO is a disc image of the installer. The VM is the guest; your PC is the host. Success looks like: the name and install image are set. If the screen says a setting is off, it names it.',
        waitLabel: 'Next Step: Name and Image Set',
        check: () => { const d = hd2Draft('NS-TEST-W11'); return Boolean(d) && d.image === 'win11'; },
      },
      {
        route: '#/helpdesk/vm-manager', target: '#hd-vm-memory, #hd-vm-cores, [data-hd-vm-ram]',
        title: 'Memory and CPU Cores',
        instruction: 'Set memory to <strong>1 GB</strong> and read the warning. Then set <strong>4 GB</strong> and <strong>2 CPU cores</strong>.',
        body: 'Why: too little and the VM crawls; too much and the host starves. Every VM’s share comes out of the host. Success looks like: 4 GB and 2 cores, and the host’s bar shows 12 GB left.',
        waitLabel: 'Next Step: 4 GB and 2 Cores',
        check: () => {
          const s = hd2VmState(); const made = hd2Vm('NS-TEST-W11'); const form = s && s.form;
          if (made) return made.memoryGb === 4 && made.cores === 2;
          return Boolean(form && form.name.toLowerCase() === 'ns-test-w11' && form.lowRamSeen && form.memoryGb === 4 && form.cores === 2);
        },
      },
      {
        route: '#/helpdesk/vm-manager', target: '#hd-vm-disk, [name="hd-vm-disk-type"]',
        title: 'The Virtual Disk',
        instruction: 'Choose a <strong>64 GB</strong> disk, then <strong>Dynamically allocated</strong>.',
        body: 'Why: dynamic saves space; fixed is a little faster. Both live as files on the host’s drive. Success looks like: 64 GB, dynamically allocated.',
        waitLabel: 'Next Step: 64 GB, Dynamic',
        check: () => { const d = hd2Draft('NS-TEST-W11'); return Boolean(d) && d.diskGb === 64 && d.diskType === 'dynamic'; },
      },
      {
        route: '#/helpdesk/vm-manager', target: '[data-hd-vm-mode], [data-hd-vm-choose], [data-hd-vm-create]',
        title: 'Network Mode',
        instruction: 'Click each network mode to see its diagram: <strong>NAT</strong>, <strong>Bridged</strong>, <strong>Internal</strong> and <strong>Host-only</strong>. Then choose <strong>NAT</strong> and click <strong>Create</strong>.',
        body: 'Why: NAT: the VM reaches the internet through the host. Bridged: it looks like another PC on the network. Internal: VMs talk only to each other. Host-only: VMs and the host only. Success looks like: NAT selected, and NS-TEST-W11 is in the list.',
        waitLabel: 'Next Step: NAT Chosen, VM Created',
        check: () => { const s = hd2VmState(); const made = hd2Vm('NS-TEST-W11'); return Boolean(s && made) && s.modesViewed.length === 4 && made.network === 'NAT'; },
      },
      {
        route: '#/helpdesk/vm-manager', target: '[data-hd-vm-start], [data-hd-vm-screen]',
        title: 'Start It',
        instruction: 'Click <strong>Start</strong> on NS-TEST-W11.',
        body: `Why: a guest OS needs its own license, updates and antivirus, just like a real PC. Success looks like: ${HD2_PARTS ? 'the VM shows Running and its boot menu opens. The lab checks 4 GB, 2 cores, a 64 GB dynamic disk, NAT and Windows 11; if one is off, the screen names it.' : 'the install fast-forwards to a Windows 11 desktop and the VM shows Running. The lab checks 4 GB, 2 cores, a 64 GB dynamic disk, NAT and Windows 11 installed; if one is off, the screen names it.'}`,
        waitLabel: HD2_PARTS ? 'Next Step: VM Started' : 'Next Step: Windows 11 Installed and Running',
        // With Windows Setup, Start opens the boot menu; the install comes next.
        check: () => {
          const vm = hd2W11();
          return hd2Settings(vm) && ((vm.installed && vm.state === 'Running') || (HD2_PARTS && vm.state !== 'Off' && Boolean(vm.setupStage)));
        },
      },
      ...HD2_SETUP_STEPS,
      {
        route: '#/helpdesk/vm-manager', target: '[data-hd-vm-finish]',
        title: 'Finish the Lab',
        instruction: 'VM built. Read the four cards on where Tier 1 meets VMs at work, then press <strong>Finish</strong> to send your work to your course page.',
        body: 'Your VM settings count once your course page confirms it saved them. There is no score. Keep NS-TEST-W11: Lab 4.19 uses it.',
        finish: { label: 'Finish', href: itsPortalUrl('#/program/it-support/module/4', 'hd-m02-vm') },
      },
    ],
  });

  /* ------------------------------------------------------- Lab 4.19 ----- */
  const HD2_SERVER_TICKET = 'HD-2173';
  MODULE_COACHES.push({
    id: 'hd-m02-server', module: 4, name: 'Guided Lab: snapshot, server and a virtual desktop', role: 'Tier 1 Help Desk Technician',
    summary: 'Take a snapshot of NS-TEST-W11 and undo a change with it, build a server VM, put both VMs on an Internal network and ping both ways, then help a user whose virtual desktop is stuck. Checked, not graded.',
    completionToken: 'hd-m02-server', home: '#/helpdesk/vm-manager',
    // The ticket set is fresh; the VMs from Lab 4.18 are kept.
    resetState: () => { if (typeof hdUseTicketSet === 'function') hdUseTicketSet('its-02-server'); },
    allow: [...HD2_VM_ROUTES, '#/helpdesk/tickets', '#/helpdesk/ticket', '#/helpdesk/virtual-desktops', '#/helpdesk/knowledge-base'],
    steps: [
      {
        route: '#/helpdesk/vm-manager', target: '#hd-vm-snapshot-name, [data-hd-vm-snapshot]',
        title: 'Take a Snapshot',
        instruction: 'Select <strong>NS-TEST-W11</strong>. Click <strong>Take Snapshot</strong> and name it <code>Before-change</code>. (No NS-TEST-W11 in the list? Build it as in Lab 4.18 first.)',
        body: 'Why: a snapshot is a checkpoint before a risky change, not a backup: it lives on the same disk. Success looks like: the snapshot is listed.',
        waitLabel: 'Next Step: Snapshot Taken',
        check: () => { const vm = hd2Vm('NS-TEST-W11'); return Boolean(vm && vm.installed) && vm.snapshots.some((s) => s.name.toLowerCase() === 'before-change'); },
      },
      {
        route: '#/helpdesk/vm-manager', target: '[data-hd-vm-shortcut], [data-hd-vm-snapshot]',
        title: 'Break It, Then Restore',
        instruction: 'In the VM, <strong>Delete</strong> the shortcut on the desktop. Then click <strong>Restore</strong> on <code>Before-change</code>.',
        body: 'Why: a bad change is undone in seconds. Success looks like: the shortcut is back.',
        waitLabel: 'Next Step: Shortcut Back',
        check: () => { const vm = hd2Vm('NS-TEST-W11'); return Boolean(vm) && vm.shortcutDeleted && vm.restored > 0 && vm.shortcut; },
      },
      ...HD2_UPGRADE_STEPS,
      {
        route: '#/helpdesk/vm-manager', target: '[data-hd-vm-new], [data-hd-vm-form], [data-hd-vm-start]',
        title: 'Build a Server VM',
        instruction: 'Click <strong>New</strong>, type the name <code>NS-TEST-SRV</code>, pick the <strong>Windows Server</strong> image, set <strong>4 GB</strong>, <strong>2 cores</strong> and a <strong>64 GB</strong> disk, choose a network mode, click <strong>Create</strong>, then <strong>Start</strong>.',
        body: 'Why: every guest takes its share from the same host: two 4 GB guests leave this 16 GB host 8 GB. A server runs roles for many users. Success looks like: Server Manager opens in NS-TEST-SRV, and the host’s bar shows 8 GB left.',
        waitLabel: 'Next Step: Server Installed',
        check: () => { const vm = hd2Vm('NS-TEST-SRV'); return Boolean(vm) && vm.image === 'winsrv' && vm.memoryGb === 4 && vm.cores === 2 && vm.diskGb === 64 && vm.installed; },
      },
      {
        route: '#/helpdesk/vm-manager', target: '[data-hd-vm-detail] select',
        title: 'Put Both on Internal',
        instruction: 'Set the network mode of <strong>both</strong> VMs to <strong>Internal</strong>.',
        body: 'Why: Internal: the guests talk only to each other. A safe place to test. Success looks like: both VMs on Internal.',
        waitLabel: 'Next Step: Both on Internal',
        check: () => {
          const a = hd2Vm('NS-TEST-W11'); const b = hd2Vm('NS-TEST-SRV');
          const pinged = hd2Pings('NS-TEST-W11').some((p) => p.ok && p.to === '10.0.5.10');
          return Boolean(a && b) && ((a.network === 'Internal' && b.network === 'Internal') || pinged);
        },
      },
      {
        route: '#/helpdesk/vm-manager', target: '[data-hd-vm-console], #hd-vm-console-input',
        title: 'Ping Both Ways',
        instruction: 'In <strong>NS-TEST-W11</strong>’s console type <code>ping 10.0.5.10</code>. Then select <strong>NS-TEST-SRV</strong> and in its console type <code>ping 10.0.5.20</code>. Both VMs must be running.',
        body: 'Why: a reply means one machine can reach the other. You’ll use ping on real networks in Module 9. Success looks like: four replies each way.',
        waitLabel: 'Next Step: Replies Both Ways',
        check: () => hd2Pings('NS-TEST-W11').some((p) => p.ok && p.to === '10.0.5.10') && hd2Pings('NS-TEST-SRV').some((p) => p.ok && p.to === '10.0.5.20'),
      },
      {
        route: '#/helpdesk/vm-manager', target: '[data-hd-vm-detail] select, #hd-vm-console-input',
        title: 'Change the Mode, Ping Again',
        instruction: 'Switch <strong>NS-TEST-W11</strong> to <strong>NAT</strong> and type <code>ping 10.0.5.10</code> again. Then switch it back to <strong>Internal</strong> and ping once more.',
        body: 'Why: the network mode decides who a guest can talk to. When two VMs can’t reach each other, check the mode first. Success looks like: “Request timed out”, then replies again.',
        waitLabel: 'Next Step: Timed Out, Then Replies',
        check: () => {
          const pings = hd2Pings('NS-TEST-W11').filter((p) => p.to === '10.0.5.10');
          const nat = pings.findIndex((p) => !p.ok && p.mode === 'NAT');
          const vm = hd2Vm('NS-TEST-W11');
          return nat >= 0 && pings.slice(nat + 1).some((p) => p.ok && p.mode === 'Internal') && Boolean(vm) && vm.network === 'Internal';
        },
      },
      {
        route: '#/helpdesk/ticket', target: 'select[data-hd-field="category"], select[data-hd-field="impact"], select[data-hd-field="urgency"]',
        title: 'A User’s Virtual Desktop',
        instruction: 'Open the ticket in your queue (Leah Brooks, Marketing). Set <strong>Category</strong> Software › Virtual desktop (VDI), <strong>Configuration item</strong> VDI-POOL-MKTG, <strong>Impact</strong> 3 and <strong>Urgency</strong> 2.',
        body: 'Why: a virtual desktop is a VM on a server, so closing the window on her laptop doesn’t restart it. Success looks like: Priority calculates as P4.',
        waitLabel: 'Next Step: Triaged at P4',
        check: () => hd2Triaged(HD2_SERVER_TICKET, 'Software', 'Virtual desktop (VDI)', 'VDI-POOL-MKTG', 'P4'),
      },
      {
        route: '#/helpdesk/ticket', target: '[data-hd-vdi-open], [data-hd-vdi]',
        title: 'Check the Whole Pool',
        instruction: 'Open the <strong>Virtual Desktops</strong> screen from the ticket and look at every session in VDI-POOL-MKTG.',
        body: 'Why: scope first. One user, or the whole pool? Success looks like: the other sessions are Active; Leah’s is “Disconnected – hung, 9 h”.',
        waitLabel: 'Next Step: Pool Checked',
        check: () => hd2Did(HD2_SERVER_TICKET, 'vdi-viewed'),
      },
      {
        route: '#/helpdesk/ticket', target: '.hd-kb-search, #hd-kb-input',
        title: 'Read the KB First',
        instruction: 'Search the knowledge base for <code>virtual desktop black screen</code> and open <strong>KB-0072</strong>.',
        body: 'Why: the KB says what Tier 1 may do and what it may not. Success looks like: KB-0072 is open; it names Log Off Session and says the pool and host restarts are Tier 2.',
        waitLabel: 'Next Step: KB-0072 Open',
        ack: true,
        check: () => hd2Rule(HD2_SERVER_TICKET, { kb: 'KB-0072' }),
      },
      {
        route: '#/helpdesk/ticket', target: '.hd-chat, .hd-caller',
        title: 'Ask Before You Act',
        instruction: 'Tell Leah that unsaved work in the stuck session may be lost, and ask if you can go ahead.',
        body: 'Why: her work, her call. Success looks like: Leah says “Go ahead, I saved before lunch.”',
        waitLabel: 'Next Step: Leah Agreed',
        check: () => hd2Rule(HD2_SERVER_TICKET, { chat: ['consent'] }),
      },
      {
        route: '#/helpdesk/virtual-desktops', target: '[data-hd-session-state="hung"], [data-hd-session]',
        title: 'Log Off Her Session Only',
        instruction: 'Click <strong>Log Off Session</strong> on Leah’s session only. Then go back to the ticket and ask her to reconnect.',
        body: 'Why: the smallest action that fixes it. Restart pool is a Tier 2 action that drops everyone. Success looks like: her new session is Active, and Leah confirms her desktop loads.',
        waitLabel: 'Next Step: Leah’s Desktop Loads',
        check: () => hd2Did(HD2_SERVER_TICKET, 'vdi-logoff', (a) => a.user === 'leah.brooks') && hd2Rule(HD2_SERVER_TICKET, { confirmed: 'reconnect' }),
      },
      {
        route: '#/helpdesk/ticket', target: '#hd-note-input, .hd-comments, #hd-resolution-code',
        title: 'Resolve It',
        instruction: 'Write a <strong>work note</strong> that starts its lines with Reported:, Tried: and Result:, including Leah’s consent and its time. Post a <strong>customer note</strong> to Leah in plain words. Set the resolution code and resolve the ticket.',
        body: 'Why: same standard every time. Success looks like: the checker confirms the three parts, the customer note has no flagged terms, and the ticket is Resolved.',
        waitLabel: 'Next Step: Resolved with a Note and Customer Note',
        check: () => hd2Rule(HD2_SERVER_TICKET, { note: true }) && hd2Rule(HD2_SERVER_TICKET, { comment: true }) && hd2Rule(HD2_SERVER_TICKET, { status: 'Resolved' }),
      },
      {
        title: 'Finish the Lab',
        instruction: 'Lab done. Press <strong>Finish</strong> to send your work to your course page.',
        body: 'Your VMs, pings and ticket work count once your course page confirms it saved them. There is no score.',
        finish: { label: 'Finish', href: itsPortalUrl('#/program/it-support/module/4', 'hd-m02-server') },
      },
    ],
  });

  /* ------------------------------------------------------- Lab 4.20 ----- */
  const HD2_ID = 'HD-2134';
  // With parts=2 (HD2_PARTS above): Part B on HD-2300, then Parts C and D on
  // the Training Bench, spliced in before Finish.
  const HD2B_ID = 'HD-2300';
  const hd2bStep = (route, target, title, instruction, why, success, waitLabel, check) => ({ route, target, title: `Part B: ${title}`, instruction, body: `Why: ${why}. Success looks like: ${success}.`, waitLabel: `Next Step: ${waitLabel}`, check });
  const hd2bRule = (rule) => hd2Rule(HD2B_ID, rule);
  const HD2B_STEPS = !HD2_PARTS ? [] : [
    hd2bStep('#/helpdesk/tickets', 'select[data-hd-field="category"], [data-hd-machines]', 'Set the Ticket’s Fields',
      'Open <strong>Delphine Marchetti’s</strong> ticket. Set <strong>Category</strong> Hardware › Monitor, <strong>CI</strong> NS-MN-0212, <strong>Impact</strong> 3 and <strong>Urgency</strong> 2. Assign it to yourself.',
      'One user, and she can still work on one screen', 'P4, assigned to you', 'Triaged and Assigned',
      () => { const t = hd2Ticket(HD2B_ID); return hd2Triaged(HD2B_ID, 'Hardware', 'Monitor', 'NS-MN-0212', 'P4') && Boolean(t) && t.assignedTechnician === 'Riley Morgan'; }),
    hd2bStep('#/helpdesk/ticket', '.hd-kb-search', 'Read Both Articles',
      'Open <strong>KB-0130</strong> and <strong>KB-0136</strong>.',
      'KB-0130 says what a desk visit may include. KB-0136 lists the hazards to look for at a desk', 'both articles opened', 'Articles Opened',
      () => hd2bRule({ kb: 'KB-0130' }) && hd2bRule({ kb: 'KB-0136' })),
    hd2bStep('#/helpdesk/assets', '[data-hd-asset-row="NS-MN-0307"], [data-hd-asset-record], .hd-team-messages', 'Assign the Loaner',
      'Find a loaner monitor in stock and assign <strong>NS-MN-0307</strong> to Delphine. Send the cracked monitor’s replacement to Desktop Support with <strong>Message another team</strong> on the ticket.',
      'Tier 1 carries and plugs in a loaner. Repairs and replacements are Desktop Support’s (KB-0071)', 'the loaner shows her name. Desktop Support has the task', 'Loaner Assigned, Task Sent',
      () => hd2bRule({ asset: { id: 'NS-MN-0307', assignedTo: 'Delphine Marchetti' } }) && hd2bRule({ teamMessage: 'replace' })),
    hd2bStep('#/helpdesk/ticket', '.hd-call', 'Carry the Box',
      'Read the box label: 14 lb. Choose how to carry it.',
      'Check the weight before you lift. A light load still goes close to your body, with your knees bent and your back straight', 'you chose “Both hands, close to my body, knees bent”', 'Box Carried',
      () => hd2bRule({ stage: 'carry' })),
    hd2bStep('#/helpdesk/ticket', '.hd-call', 'The Old Printer',
      'At her desk, Delphine asks: “Can you take that old printer away too?” Its label says 48 lb. Choose your answer.',
      'A heavy or awkward load is not lifted alone', 'you chose “Not by myself. I’ll ask Facilities to collect it with a cart.”', 'Printer Answered',
      () => hd2bRule({ stage: 'printer' })),
    hd2bStep('#/helpdesk/ticket', '.hd-call', 'Under the Desk',
      'Look under the desk. Two power strips are plugged into each other, and a space heater runs from the second one. Choose what to do.',
      'Chained power strips are a fire risk, and a heater makes it worse. It is not your desk to rewire, but it is yours to report', 'you asked Delphine to switch the heater off and unplug it, and you reported the strips to Facilities', 'Hazard Reported',
      () => hd2bRule({ stage: 'strips' })),
    hd2bStep('#/helpdesk/ticket', '.hd-call', 'The Two-Prong Adapter',
      'The monitor’s three-prong cord does not reach the wall outlet. Delphine offers a two-prong adapter. Choose.',
      'The third pin is the ground. An adapter that skips it removes the safe path for a fault', 'you refused the adapter and used the longer grounded cord from the loaner’s box', 'Grounded Cord Used',
      () => hd2bRule({ stage: 'adapter' })),
    // From the ticket: the dock screen alone would show the last computer opened.
    hd2bStep('#/helpdesk/ticket', '[data-hd-cable-connect], [data-hd-projection], [data-hd-displays], [data-hd-machines]', 'Connect the Loaner',
      'Open <strong>NS-WS-0466</strong> from the ticket, then <strong>Dock &amp; displays</strong>. Connect the video cable. Press <strong>Win + P › Extend</strong>, then click <strong>Detect</strong> in Settings › Display.',
      'The same order as Lesson 4.3', 'two screens, side by side', 'Two Screens',
      () => { const m = hd2Machine('NS-WS-0466'); return Boolean(m && m.dock && m.dock.docked) && m.projection === 'Extend' && m.detected === true; }),
    hd2bStep('#/helpdesk/ticket', '.hd-call', 'Tidy the Cables',
      'Tie the cables and run them behind the desk.',
      'A cable across the walkway is a trip hazard', 'no cable crosses the walkway', 'Cables Tied',
      () => hd2bRule({ stage: 'cables' })),
    hd2bStep('#/helpdesk/ticket', '.hd-actions', 'Box the Cracked Monitor',
      'Unplug the cracked monitor, box it, label the box with NS-MN-0212 and the ticket number, and put it on the cart.',
      'A damaged part is stored and labeled, so nobody plugs it in again and Desktop Support knows what it is', 'the boxed monitor is on the cart for Desktop Support', 'Monitor Boxed',
      () => hd2bRule({ action: 'box-monitor' })),
    hd2bStep('#/helpdesk/ticket', '.hd-call', 'Let Delphine Confirm',
      'Ask Delphine to open her two spreadsheets, one on each screen.',
      'The user confirms the fix, not you', 'she says both screens work', 'Delphine Confirms',
      () => hd2bRule({ stage: 'confirm' })),
    hd2bStep('#/helpdesk/ticket', '#hd-note-input, .hd-comments, #hd-resolution-code', 'Resolve It',
      'Write the work note and the customer note, set the resolution code to <strong>Solution provided</strong>, then resolve.',
      'The next technician reads what was done, and what is still open with other teams', 'the checker finds the loaner’s tag, the Facilities report and the Desktop Support task in the note', 'Resolved',
      () => hd2bRule({ note: true }) && hd2bRule({ notePattern: 'NS-MN-0307' }) && hd2bRule({ notePattern: 'facilities' }) && hd2bRule({ notePattern: 'desktop support' }) && hd2bRule({ notePattern: 'next action' })
        && hd2bRule({ comment: true }) && hd2bRule({ code: 'Solution provided' }) && hd2bRule({ status: 'Resolved' })),
  ];
  // Parts C and D: one coach step per bench step, from the same data.
  const HD2_BENCH_STEPS = !HD2_PARTS || typeof HD_BENCH === 'undefined' ? [] : HD_BENCH.parts.flatMap((part) => part.steps.map((step) => ({
    route: '#/helpdesk/training-bench', target: '[data-hd-bench-next], [data-hd-bench-step]',
    title: `Part ${part.letter}: ${step.title}`,
    instruction: step.do,
    body: `Why: ${step.why}. Success looks like: ${step.success}.`,
    waitLabel: `Next Step: ${step.title}`,
    check: () => typeof hdBenchStepDone === 'function' && hdBenchStepDone(step.id),
  })));
  MODULE_COACHES.push({
    id: 'hd-m02', module: 4, name: 'Guided Lab: printers and peripherals', role: 'Tier 1 Help Desk Technician',
    summary: 'Priya Shah in HR can’t print. Check her print queue, clear a stuck job in the right order, put the printer back online and test it. Then add a new label printer by its address, fix a webcam with a driver rollback and set up two monitors on a dock. Feedback only, no score.',
    completionToken: 'hd-m02', home: '#/helpdesk/tickets',
    resetState: () => {
      if (typeof hdUseTicketSet === 'function') hdUseTicketSet(HD2_PARTS ? 'its-02-guided-abcd' : 'its-02-guided');
      if (typeof hdState !== 'undefined' && hdState) hdState.selectedTicketId = null;
    },
    allow: ['#/helpdesk/dashboard', '#/helpdesk/tickets', '#/helpdesk/ticket', '#/helpdesk/windows', '#/helpdesk/powershell', '#/helpdesk/print-queue', '#/helpdesk/printer-properties',
      '#/helpdesk/settings-printers', '#/helpdesk/device-manager', '#/helpdesk/camera', '#/helpdesk/dock', '#/helpdesk/settings-network', '#/helpdesk/knowledge-base', '#/helpdesk/event-viewer',
      ...(HD2_PARTS ? ['#/helpdesk/assets', '#/helpdesk/training-bench'] : [])],
    steps: [
      {
        route: '#/helpdesk/ticket', target: 'select[data-hd-field="category"], select[data-hd-field="impact"], [data-hd-machines]',
        title: 'Open the Ticket and Look First',
        instruction: 'Open Priya Shah’s ticket. Set <strong>Category</strong> Hardware › Printer, <strong>Configuration item</strong> NS-HR-MFP01, <strong>Impact</strong> 3 and <strong>Urgency</strong> 2. Then open <strong>NS-LT-0094</strong> from the ticket, open <strong>PowerShell</strong> and type <code>Get-Service Spooler</code>, then <code>Get-PrintJob -PrinterName NS-HR-MFP01</code>.',
        body: 'Why: step 1 of the printer order is to see the queue before you change anything. Success looks like: the priority is P4, the spooler is Running, and four jobs are listed, the first in Error.',
        waitLabel: 'Next Step: Triaged, Spooler and Queue Read',
        check: () => hd2Triaged(HD2_ID, 'Hardware', 'Printer', 'NS-HR-MFP01', 'P4')
          && hd2Typed('NS-LT-0094', /^get-service\s+(-name\s+)?["']?spooler["']?$/i)
          && hd2Typed('NS-LT-0094', /^get-printjob\s+(-printername\s+)?["']?ns-hr-mfp01["']?$/i),
      },
      {
        route: '#/helpdesk/ticket', target: '.hd-chat, .hd-caller',
        title: 'Check the Scope, and Ask',
        instruction: 'Open the <strong>PrintService log</strong> card on the ticket. Then ask Priya whether anyone else in HR can print, and whether you may cancel her 612-page job.',
        body: 'Why: the log names the job that failed. One user and her own job means Tier 1 can fix it here; a whole team would be the print server’s problem. Success looks like: the log shows job 18 failed to render, and Priya says “Everyone else is printing fine.” and “Yes, cancel it.”',
        waitLabel: 'Next Step: Log Read, Scope and Consent',
        check: () => hd2Rule(HD2_ID, { evidence: 'printservice' }) && hd2Rule(HD2_ID, { chat: ['others', 'cancel'] }),
      },
      {
        route: '#/helpdesk/print-queue', target: '[data-hd-queue]',
        title: 'Clear the Stuck Job',
        instruction: 'In the <strong>print queue window</strong> for NS-HR-MFP01, cancel the first job (Benefits_Guide.pdf). It stays “Deleting”. In PowerShell type <code>Stop-Service Spooler</code>, click <strong>Clear Stuck Job</strong>, then type <code>Start-Service Spooler</code>.',
        body: 'Why: a job the spooler can’t cancel is cleared with the spooler stopped. Success looks like: <code>Get-Service Spooler</code> shows Running and the stuck job is gone. Her other three documents wait behind the offline flag until the next step.',
        waitLabel: 'Next Step: Stuck Job Cleared, Spooler Running',
        check: () => {
          const acts = hd2Actions(HD2_ID).map((a) => a.id);
          const cleared = acts.indexOf('job-clear-stuck');
          const queue = hd2Queue(); const machine = hd2Machine('NS-LT-0094');
          return hd2Did(HD2_ID, 'job-cancel', (a) => a.stuck === true) && cleared >= 0 && acts.lastIndexOf('spooler-start') > cleared
            && Boolean(queue && machine) && machine.spooler === 'Running' && !queue.jobs.some((job) => job.stuck);
        },
      },
      {
        route: '#/helpdesk/print-queue', target: '[role="menu"]',
        title: 'Put the Printer Back Online',
        instruction: 'In the queue’s <strong>Printer</strong> menu, untick <strong>Use Printer Offline</strong>. Notice <strong>Pause Printing</strong> beside it.',
        body: 'Why: step 3 of the order, and the flag you’ll meet weekly. Success looks like: status Ready.',
        waitLabel: 'Next Step: Printer Online',
        check: () => { const queue = hd2Queue(); return Boolean(queue) && queue.offline === false && queue.paused === false; },
      },
      {
        route: '#/helpdesk/powershell', target: '#hd-ps-input',
        title: 'Can the PC Reach the Printer?',
        instruction: 'In PowerShell type <code>Test-NetConnection 10.20.70.20 -Port 9100</code>.',
        body: 'Why: this checks whether this PC can reach the printer on its print port. Success looks like: <code>TcpTestSucceeded : True</code>.',
        waitLabel: 'Next Step: Print Port Answers',
        check: () => hd2Typed('NS-LT-0094', /^test-netconnection\s+(-computername\s+)?10\.20\.70\.20\s+-port\s+9100$/i),
      },
      {
        route: '#/helpdesk/print-queue', target: '[role="menu"], .hd-chat, .hd-caller',
        title: 'Test, Then Confirm with Priya',
        instruction: 'Click <strong>Print Test Page</strong>. Then ask Priya to check that her other three documents came out.',
        body: 'Why: verify with a test page, then with the user. Her three documents printed once the printer was back online. Success looks like: the test page prints, and Priya confirms all three came out.',
        waitLabel: 'Next Step: Test Page and Priya Confirms',
        check: () => hd2Did(HD2_ID, 'test-page') && hd2Rule(HD2_ID, { confirmed: 'resend' }),
      },
      {
        route: '#/helpdesk/settings-printers', target: '[data-hd-addip], [data-hd-props]',
        title: 'Add a Printer by Its Address',
        instruction: 'HR has a new label printer. In <strong>Settings › Printers &amp; scanners</strong>, add it by address: Standard TCP/IP, <code>10.20.70.51</code>, name <code>NS-HR-LABEL01</code>. Open its <strong>Printer Properties › Ports</strong>, then type <code>Get-Printer -Name NS-HR-LABEL01 | Format-List Name, PortName, DriverName</code>.',
        body: 'Why: a direct install has no print server; the port is how the PC finds the printer. Success looks like: the Ports tab shows a Standard TCP/IP port for 10.20.70.51, and the command shows the same port name.',
        waitLabel: 'Next Step: Label Printer Added and Checked',
        check: () => hd2Rule(HD2_ID, { printerInstalled: { computer: 'NS-LT-0094', printer: 'NS-HR-LABEL01' } })
          && hd2Typed('NS-LT-0094', /^get-printer\s+(-name\s+)?["']?ns-hr-label01["']?\s*\|\s*(format-list|fl)\b/i),
      },
      {
        route: '#/helpdesk/device-manager', target: '[data-hd-device], [data-hd-devmgr]',
        title: 'Find the Faulty Device',
        instruction: 'Open the test laptop <strong>NS-LT-0244</strong> from the ticket, then <strong>Device Manager</strong>. Find the device with a yellow triangle and open its <strong>Properties</strong>.',
        body: 'Why: the status code says whether it’s the driver or the device. Success looks like: Integrated Camera: “Windows has stopped this device because it has reported problems. (Code 43)”.',
        waitLabel: 'Next Step: Camera Properties Open',
        check: () => {
          const view = typeof hdState !== 'undefined' && hdState.machineView ? hdState.machineView : {};
          return (view.computer === 'NS-LT-0244' && view.device === 'camera') || hd2Did(HD2_ID, 'driver-rollback');
        },
      },
      {
        route: '#/helpdesk/device-manager', target: '[data-hd-device]',
        title: 'Roll Back the Driver',
        instruction: 'On the <strong>Driver</strong> tab, read the driver date, then click <strong>Roll Back Driver</strong>. Then open the <strong>Camera</strong> app.',
        body: 'Why: this is the fix when a recent update broke a device. Success looks like: the driver date is yesterday before the rollback; afterwards “This device is working properly”, and the Camera app shows video.',
        waitLabel: 'Next Step: Camera Works',
        check: () => hd2Did(HD2_ID, 'driver-rollback') && hd2Did(HD2_ID, 'camera-checked', (a) => a.working === true),
      },
      {
        route: '#/helpdesk/dock', target: '[data-hd-dock], [data-hd-projection], [data-hd-displays]',
        title: 'Dock It and Set Up the Monitors',
        instruction: 'Connect the laptop to the dock. Press <strong>Win + P › Extend</strong>, then in <strong>Settings › Display</strong> click <strong>Detect</strong>.',
        body: 'Why: this is the routine for a dock and monitors. Success looks like: both monitors are shown in Display settings.',
        waitLabel: 'Next Step: Both Monitors Shown',
        check: () => {
          const m = hd2Machine('NS-LT-0244');
          return Boolean(m && m.dock && m.dock.docked) && m.projection === 'Extend' && hd2Did(HD2_ID, 'display-detect');
        },
      },
      {
        route: '#/helpdesk/ticket', target: '#hd-note-input, .hd-comments, #hd-resolution-code',
        title: 'Resolve It',
        instruction: 'Write a <strong>work note</strong> that starts its lines with Reported:, Tried: and Result:. Post a <strong>customer note</strong> to Priya in plain words. Set the resolution code to <strong>Solution provided</strong> and resolve the ticket.',
        body: 'Why: same standard every time. Success looks like: the checker confirms the three parts, the customer note has no flagged terms, and the ticket is Resolved.',
        waitLabel: 'Next Step: Resolved with a Note and Customer Note',
        check: () => hd2Rule(HD2_ID, { note: true }) && hd2Rule(HD2_ID, { comment: true }) && hd2Rule(HD2_ID, { code: 'Solution provided' }) && hd2Rule(HD2_ID, { status: 'Resolved' }),
      },
      {
        title: 'Finish the Lab',
        instruction: 'Ticket worked. Press <strong>Finish</strong> to send your work to your course page.',
        body: 'Your triage, commands, queue work, notes and customer note count once your course page confirms it saved them. There is no score.',
        finish: { label: 'Finish', href: itsPortalUrl('#/program/it-support/module/4', 'hd-m02') },
      },
    ],
  });
  // With parts=2 the lab goes on: Part B, then Parts C and D, before Finish.
  if (HD2_PARTS) {
    const coach = MODULE_COACHES.find((item) => item.id === 'hd-m02');
    const finish = coach.steps.pop();
    finish.instruction = 'All four parts done. Press <strong>Finish</strong> to send your work to your course page.';
    finish.body = 'Both tickets and both bench parts count once your course page confirms it saved them. There is no score.';
    // Two tickets in the queue now: the student picks Priya’s from the list.
    coach.steps[0].route = '#/helpdesk/tickets';
    coach.steps = [...coach.steps, ...HD2B_STEPS, ...HD2_BENCH_STEPS, finish];
    coach.summary += ' Then carry a loaner monitor to a desk, and practice on the Training Bench: a PC and a laptop upgrade, and three printers.';
  }

  /* ---------------------------------------------------------- hd-m03 ---- */
  /* Module 5 (key its-03) Lab 5.14, the slow-computer sequence and system
   * repair on HD-2180 (coached set its-03-guided). Feedback only, no points.
   * Every check reads saved state (the ticket, the computer, the command log),
   * never a tick box, so a step done early passes when it comes up. The coach
   * names the goal and keeps a typed command behind Show me the command
   * (decision 18). The optional PowerShell lines under steps 1, 2, 5, 6 and 7
   * also pass their step when typed. The old HD-2109 coach is gone; a saved
   * run of it starts fresh. */
  const HD3_ID = 'HD-2180';
  const HD3_PC = 'NS-WS-0277';
  const hd3Seen = (key) => { const m = hd2Machine(HD3_PC); return Boolean(m && Array.isArray(m.seen) && m.seen.includes(key)); };
  const hd3Log = () => (typeof hdState !== 'undefined' && hdState && Array.isArray(hdState.practiceLog) ? hdState.practiceLog : []);
  const hd3Cmds = () => hd3Log().filter((e) => e && e.type === 'command_run' && e.computer === HD3_PC);
  const hd3TypedAny = (pattern) => hd3Cmds().some((e) => pattern.test(String(e.command || '').trim()));
  // The console accepted the command: it ran, it was not a wrong option or a bad path.
  const HD3_REFUSED = ['dism: wrong options', 'sfc: wrong options', 'chkdsk: wrong options', 'chkdsk: volume in use', 'path not found', 'no folder'];
  const hd3Accepted = (e) => { const r = String(e.result || '').toLowerCase(); return !HD3_REFUSED.includes(r) && !r.startsWith('misspelled'); };
  const hd3Dism = (e) => hd3Accepted(e) && /^dism(\.exe)?\s/i.test(String(e.command || '').trim()) && /\/restorehealth\b/i.test(String(e.command || ''));
  const hd3Sfc = (e) => hd3Accepted(e) && /^sfc(\.exe)?\s/i.test(String(e.command || '').trim()) && /\/scannow\b/i.test(String(e.command || ''));
  const hd3Chkdsk = (e) => hd3Accepted(e) && /^chkdsk(\.exe)?\s/i.test(String(e.command || '').trim()) && /\bc:/i.test(String(e.command || '')) && /\/scan\b/i.test(String(e.command || ''));
  const hd3Dir = (e) => {
    if (!hd3Accepted(e)) return false;
    const m = String(e.command || '').trim().match(/^(?:dir|get-childitem|gci)\s+(?:-path\s+)?(.+)$/i);
    if (!m) return false;
    const folder = m[1].trim().replace(/^["']|["']$/g, '').replace(/\//g, '\\').replace(/\\+$/, '').toLowerCase();
    return folder === 'c:\\users\\nwilliams\\desktop';
  };
  // Step 16: one complete note also holds the three items its "Your note
  // needs" list asks for (the ticket's notes.needs).
  const hd3NoteHasEvidence = () => {
    const t = hd2Ticket(HD3_ID);
    const needs = t && typeof hdConsole === 'function' && hdConsole(t).notes && Array.isArray(hdConsole(t).notes.needs) ? hdConsole(t).notes.needs : [];
    const note = t && typeof hdConsoleCompleteNote === 'function' ? hdConsoleCompleteNote(t) : null;
    return Boolean(note) && needs.every((item) => { try { return new RegExp(item.pattern, 'i').test(note.text); } catch { return false; } });
  };
  // Module 5 Part B (2026-12-27), only with parts=2: HD-2256 after Part A, or
  // alone when Part A is already saved (done=HD-2180). Without it, the lab is
  // Part A, as it was.
  const HD3_PARTS = typeof HD_PARTS !== 'undefined' && HD_PARTS.on;
  const HD3_B_ONLY = HD3_PARTS && HD_PARTS.done.includes('HD-2180');
  const HD3_KEY = !HD3_PARTS ? 'its-03-guided' : HD3_B_ONLY ? 'its-03-guided-b' : 'its-03-guided-ab';
  // A saved run of this lab resumes only on the shift its steps fit. Another
  // coach's launch leaves any of the three alone.
  hd2ForgetStale('hd-m03', new URLSearchParams(location.search).get('coach') !== 'hd-m03' ? ['its-03-guided', 'its-03-guided-ab', 'its-03-guided-b']
    : HD3_PARTS ? [HD3_KEY] : ['its-03-guided', 'its-03-guided-ab']);
  // Read now: coach.js takes restart out of the address once the page loads.
  const HD3_RESTART = new URLSearchParams(location.search).get('restart') === '1';
  // A saved Part B shift keeps its work when a launch of another shape (an
  // older tab without parts=2, or done=HD-2180) starts the steps again.
  const hd3Reset = () => {
    const saved = typeof hdState !== 'undefined' && hdState ? hdState.ticketSet : '';
    if (!HD3_RESTART && saved !== HD3_KEY && ['its-03-guided-ab', 'its-03-guided-b'].includes(saved)) {
      const wanted = hdCoachedSets()[HD3_KEY];
      if (wanted.tickets.some((id) => !hdState.tickets.some((t) => t.id === id))) {
        hdState.ticketSet = 'its-03-guided-ab';
        hdAddSetTickets(hdState, wanted);
      }
      hdSave();
    } else if (typeof hdUseTicketSet === 'function') hdUseTicketSet(HD3_KEY);
  };

  const HDB_ID = 'HD-2256';
  const HDB_PC = 'NS-LT-0463';
  const hdbMachine = () => hd2Machine(HDB_PC) || {};
  const hdbSeen = (key) => (hdbMachine().seen || []).includes(key);
  const hdbTyped = (pattern) => hd2Typed(HDB_PC, pattern);
  const hdbOldLaptop = 'c:\\users\\ebrooks\\documents\\old-laptop';
  // Files in the folders directly under Documents\Old-Laptop, however they got
  // there. A copy from the drive's root lands one level too deep: not counted.
  const hdbCopied = () => Object.entries(hdbMachine().files || {})
    .filter(([folder]) => folder.toLowerCase().startsWith(`${hdbOldLaptop}\\`) && !folder.slice(hdbOldLaptop.length + 1).includes('\\'))
    .reduce((sum, [, list]) => sum + (typeof hdFolderFiles === 'function' ? hdFolderFiles(list).length : 0), 0);
  const hdbCommand = (...lines) => ` <details><summary>Show me the command</summary>${lines.map((line) => `<code>${line}</code>`).join(' then ')}</details>`;
  const hdbStep = (route, target, title, instruction, why, success, waitLabel, check) => ({ route, target, title, instruction, body: `Why: ${why} Success looks like: ${success}`, waitLabel: `Next Step: ${waitLabel}`, check });
  const HDB_PS = ['#/helpdesk/powershell', '#hd-ps-input'];
  const HDB_DESK = '#/helpdesk/windows';
  const hdbTool = (screen) => `[data-hd-tools="${screen}"], .hd-settings-view`;
  const HDB_STEPS = !HD3_PARTS ? [] : [
    hdbStep('#/helpdesk/tickets', 'select[data-hd-field="category"], [data-hd-machines]', 'Part B: Set the Ticket’s Fields',
      'Open Elena Brooks’s ticket. Set <strong>Category</strong> Hardware › Laptop, <strong>Configuration item</strong> NS-LT-0463, <strong>Impact</strong> 3 and <strong>Urgency</strong> 2. Assign it to yourself.',
      'Every ticket starts the same way.', 'P4, assigned to you.', 'Triaged and Assigned',
      () => { const t = hd2Ticket(HDB_ID); return hd2Triaged(HDB_ID, 'Hardware', 'Laptop', HDB_PC, 'P4') && Boolean(t) && t.assignedTechnician === 'Riley Morgan'; }),
    hdbStep(...HDB_PS, 'Check Which PC You Are On',
      `Open <strong>NS-LT-0463</strong> from the ticket, then open PowerShell. Check the computer’s name.${hdbCommand('hostname')}`,
      'Prove you are on the right PC before you change anything.', 'NS-LT-0463, the CI on the ticket.', 'Computer Name Checked',
      () => hdbTyped(/^hostname(\.exe)?$/i)),
    hdbStep(...HDB_PS, 'Check Whose Sign-In You Are In',
      `Check which account is signed in.${hdbCommand('whoami')}`,
      'Prove whose sign-in you are working in.', 'northstar\\ebrooks.', 'Account Checked',
      () => hdbTyped(/^whoami(\.exe)?$/i)),
    hdbStep(...HDB_PS, 'Check the Windows Edition',
      `Check the edition and version of Windows.${hdbCommand('winver')}`,
      'The edition decides what the PC can do at work.', 'Windows 11 Enterprise, version 24H2.', 'Edition Checked',
      () => hdbTyped(/^winver(\.exe)?$/i)),
    hdbStep(HDB_DESK, hdbTool('power-options'), 'Set the Power Options',
      'Open <strong>Control Panel › Power Options</strong>. Keep the Balanced plan. Set “When I close the lid” to <strong>Do nothing</strong> when plugged in. Turn off fast startup. In the plan’s advanced settings, set <strong>USB selective suspend</strong> to Disabled when plugged in (KB-0113).',
      'She works with the lid closed on a dock. Fast startup can stop a dock from being detected. Selective suspend is why her scanner dropped off.', 'all four settings saved.', 'Power Options Saved',
      () => { const p = hdbMachine().powerOptions || {}; return p.plan === 'Balanced' && p.lidPluggedIn === 'Do nothing' && p.fastStartup === false && p.usbPluggedIn === 'Disabled'; }),
    hdbStep(HDB_DESK, hdbTool('explorer-options'), 'Show Extensions and Hidden Items',
      'Open <strong>File Explorer Options › View</strong>. Untick “Hide extensions for known file types” and choose “Show hidden files, folders and drives”.',
      'Every file shows its real ending, and you can see hidden folders if a KB sends you there.', 'a file on the desktop now shows .pdf.', 'Extensions and Hidden Items Shown',
      () => { const o = hdbMachine().explorerOptions || {}; return o.hideExtensions === false && o.showHidden === true; }),
    hdbStep(HDB_DESK, hdbTool('time-language'), 'Fix the Clock',
      'Open <strong>Settings › Time &amp; language › Date &amp; time</strong>. Turn on “Set time automatically” and press <strong>Sync Now</strong>.',
      'The clock is 7 minutes slow. A clock that far off can break sign-in.', '“Last successful time synchronization: today”, and the clock matches the ticket’s time.', 'Clock Synced',
      () => (hdbMachine().timeLanguage || {}).setAutomatically === true && hd2Did(HDB_ID, 'clock-resync', (a) => a.result === 'success')),
    hdbStep(HDB_DESK, hdbTool('time-language'), 'Add the Spanish Keyboard',
      'In Time &amp; language › <strong>Language &amp; region</strong>, add the <strong>Spanish (United States)</strong> keyboard.',
      'She writes to customers in two languages.', 'two keyboards listed.', 'Keyboard Added',
      () => ((hdbMachine().timeLanguage || {}).keyboards || []).includes('Spanish (United States)')),
    hdbStep(HDB_DESK, hdbTool('accessibility'), 'Set the Text Size',
      'Open <strong>Settings › Accessibility › Text size</strong> and set it to <strong>125%</strong>.',
      'She asked for larger text on her old laptop too.', 'text size 125%.', 'Text Size Set',
      () => Number((hdbMachine().accessibility || {}).textSize) === 125),
    hdbStep(HDB_DESK, hdbTool('sound-panel'), 'Choose the Right Microphone',
      'Open <strong>Control Panel › Sound › Recording</strong>. Set “Headset Microphone” as the default device.',
      'Callers heard the laptop’s microphone, across the room. The Recording tab chooses the microphone.', 'Headset Microphone shows the green check mark.', 'Microphone Set',
      () => (hdbMachine().sound || {}).input === 'headset'),
    hdbStep(...HDB_PS, 'Map Her Home Folder',
      `Connect drive H: to Elena’s home folder on the file server.${hdbCommand('net use H: \\\\NS-FILE01\\Home\\ebrooks')}`,
      'Her old files were saved to her home folder on the file server.', '“The command completed successfully.”', 'Drive Mapped',
      () => (hdbMachine().netDrives || []).some((d) => String(d.letter).toUpperCase() === 'H' && /^\\\\ns-file01\\home\\ebrooks$/i.test(d.path))),
    hdbStep(...HDB_PS, 'Copy Her Files',
      `Read robocopy’s help. Then make a folder for her old files in Documents, and copy them into it, subfolders included.${hdbCommand('robocopy /?', 'md C:\\Users\\ebrooks\\Documents\\Old-Laptop', 'robocopy H:\\Old-Laptop C:\\Users\\ebrooks\\Documents\\Old-Laptop /E')}`,
      'Ask a command for its help before you use it. /E brings the subfolders too.', 'the summary shows Files: Total 148, Copied 148, FAILED 0.', 'Files Copied',
      () => hdbTyped(/^robocopy(\.exe)?\s*\/\?/i) && hdbCopied() === 148),
    hdbStep(...HDB_PS, 'Check the Copy',
      `Go to the new folder and list what is in it.${hdbCommand('cd C:\\Users\\ebrooks\\Documents\\Old-Laptop', 'dir')}`,
      'Check the copy from the destination’s side.', '9 folders listed.', 'Copy Checked',
      // 10: the nine folders, plus one left by a copy from the drive's root.
      () => (hdState.practiceLog || []).some((e) => e && e.type === 'command_run' && e.computer === HDB_PC && [`9 items in ${hdbOldLaptop}`, `10 items in ${hdbOldLaptop}`].includes(String(e.result || '').toLowerCase()))),
    hdbStep(...HDB_PS, 'Remove the Empty Setup Folder',
      `Remove the empty folder Setup-Temp in Documents.${hdbCommand('rmdir C:\\Users\\ebrooks\\Documents\\Setup-Temp')}`,
      'The setup left an empty folder behind. rmdir removes only an empty folder, which makes it safe.', 'the folder is gone from dir.', 'Folder Removed',
      () => hd2Did(HDB_ID, 'folder-removed', (a) => /\\setup-temp$/i.test(a.folder || ''))),
    hdbStep(HDB_DESK, hdbTool('devices-printers'), 'Set the Default Printer',
      'Open <strong>Control Panel › Devices and Printers</strong>. Set the Sales floor printer as the default.',
      'The default was “Microsoft Print to PDF”, so her first print would have gone nowhere.', 'the Sales printer shows the green check mark.', 'Default Printer Set',
      () => (hdbMachine().devicesPrinters || {}).default === 'NS-SLS-PRN01 on NS-PRINT01'),
    hdbStep(HDB_DESK, '[data-hd-tools="local-users"], [data-hd-tools="command-line"], #hd-ps-input, .hd-settings-view', 'Check the Local Accounts',
      `List the local accounts in PowerShell. Then open <strong>Local Users and Groups › Users</strong>.${hdbCommand('net user')}`,
      'Check for local accounts that should not be there. The command and the console show the same list.', 'five accounts, all standard.', 'Accounts Checked',
      () => hdbTyped(/^net(\.exe)?\s+user$/i) && hdbSeen('local-users')),
    hdbStep(HDB_DESK, '[data-hd-tools="settings-apps"], [data-hd-tools="pc-task-manager"], .hd-settings-view, .hd-chat', 'Remove the App That Is Not Approved',
      'Open <strong>Settings › Apps › Installed apps</strong> and compare it with the <strong>Software Catalog</strong>. ZipFast Free is not in the catalog. Uninstall it, and tell Elena that 7-Zip is the approved app. Then check <strong>Task Manager › Startup apps</strong>, <strong>Task Scheduler</strong> and <strong>Services</strong> for anything it left behind.',
      'An app that is not in the catalog is not approved. Some apps leave a startup entry, a task or a changed service behind (KB-0084).', 'ZipFast Free is gone. Nothing of it is left in any of the three places.', 'App Removed and Checked',
      () => !(hdbMachine().installedApps || []).some((app) => app.name === 'ZipFast Free') && hd2Rule(HDB_ID, { chat: ['zipfast'] })
        && hdbSeen('software-catalog') && hdbSeen('task-manager:startup') && hdbSeen('task-scheduler') && hdbSeen('pc-services')),
    hdbStep(...HDB_PS, 'Format Her USB Drive',
      `Find Elena’s USB drive by its size, 57 GB, and note its letter. Then format it as exFAT.${hdbCommand('diskpart', 'list volume', 'exit', 'format E: /FS:exFAT /Q')}`,
      'Formatting erases a drive, so find it by size, not by guessing the letter. exFAT lets the trade-show booth’s Mac read and write it, and holds her 6 GB video. In the command, exit leaves DiskPart and /Q means a quick format.', '“Format complete.” Volume E shows exFAT.', 'USB Drive Formatted',
      () => hdbTyped(/^list\s+vol(ume)?$/i) && ((((hdbMachine().disks || [])[1] || {}).volumes || [])[0] || {}).fs === 'exFAT'),
    hdbStep('#/helpdesk/ticket', '#hd-note-input, .hd-comments, #hd-resolution-code, .hd-chat', 'Write It Up and Resolve It',
      'Ask Elena to check her new laptop. Write a <strong>work note</strong> with the lines Reported:, Tried: and Result:. In it, include the robocopy counts, the clock fix and the removed app. Post a <strong>customer note</strong> to Elena in plain words. Set the resolution code to <strong>Solution provided</strong> and resolve the ticket.',
      'An evidence-based note is how the next technician knows what was done.', 'the checker finds the robocopy counts, the clock fix and the removed app in the note.', 'Resolved with a Note and Customer Note',
      () => {
        const t = hd2Ticket(HDB_ID);
        const note = t && typeof hdConsoleCompleteNote === 'function' ? hdConsoleCompleteNote(t) : null;
        const needs = (t && hdConsole(t).notes && hdConsole(t).notes.needs) || [];
        return Boolean(note) && needs.every((item) => new RegExp(item.pattern, 'i').test(note.text))
          && hd2Rule(HDB_ID, { confirmed: 'confirm' }) && hd2Rule(HDB_ID, { comment: true })
          && hd2Rule(HDB_ID, { code: 'Solution provided' }) && hd2Rule(HDB_ID, { status: 'Resolved' });
      }),
  ];

  const HD3_COACH = {
    id: 'hd-m03', module: 5, name: 'Guided Lab: the slow-computer sequence and system repair', role: 'Tier 1 Help Desk Technician',
    summary: 'Noah Williams in Sales says his desk PC has crawled since Monday. Read the evidence in the right order, free space the safe way, repair and check Windows, finish the update and prove the fix. Feedback only, no score.',
    completionToken: 'hd-m03', home: '#/helpdesk/tickets',
    resetState: () => {
      hd3Reset();
      // The set's tickets load in a random order, so open the one step 1 names.
      // Saved here: hd3Reset saved before this choice, and a reload reads the save.
      if (typeof hdState !== 'undefined' && hdState) { hdState.selectedTicketId = HD3_B_ONLY ? HDB_ID : HD3_ID; hdState.openedTicketId = hdState.selectedTicketId; hdSave(); }
    },
    allow: ['#/helpdesk/dashboard', '#/helpdesk/tickets', '#/helpdesk/ticket', '#/helpdesk/windows', '#/helpdesk/powershell', '#/helpdesk/pc-task-manager', '#/helpdesk/settings-storage',
      '#/helpdesk/settings-update', '#/helpdesk/settings-apps', '#/helpdesk/software-catalog', '#/helpdesk/reliability', '#/helpdesk/settings-recovery', '#/helpdesk/event-viewer',
      '#/helpdesk/active-directory', '#/helpdesk/knowledge-base'],
    steps: [
      {
        route: '#/helpdesk/ticket', target: 'select[data-hd-field="category"], [data-hd-machines]',
        scroll: false, // keep the ticket title and the coach heading in view when the lab opens
        title: 'Triage the Ticket and See What Is Busy',
        instruction: 'Open Noah’s ticket. Set <strong>Category</strong> Software › Windows performance, <strong>Configuration item</strong> NS-WS-0277, <strong>Impact</strong> 3 and <strong>Urgency</strong> 2. Assign it to yourself. Then open <strong>NS-WS-0277</strong> from the ticket, open <strong>Task Manager › Processes</strong> and sort by <strong>CPU</strong>, then by <strong>Disk</strong>. The same check in PowerShell (optional): <code>Get-Process | Sort-Object CPU -Descending | Select-Object -First 5 Name, CPU, WorkingSet</code>',
        body: 'Why: this shows what is busy now. Lesson 5.2’s order starts here. Success looks like: the priority is P4, the ticket is yours, and you can name the top process and say that Disk, not CPU, is at 100%.',
        waitLabel: 'Next Step: Triaged, and Task Manager Read',
        check: () => {
          const t = hd2Ticket(HD3_ID);
          return hd2Triaged(HD3_ID, 'Software', 'Windows performance', HD3_PC, 'P4') && Boolean(t) && t.assignedTechnician === 'Riley Morgan'
            && ((hd3Seen('task-manager:sort:cpu') && hd3Seen('task-manager:sort:disk')) || hd3TypedAny(/^get-process\b.*sort-object\s+(-property\s+)?cpu/i));
        },
      },
      {
        route: '#/helpdesk/pc-task-manager', target: '[data-hd-startup], [data-hd-pc-task-manager]',
        title: 'Read the Startup Apps',
        instruction: 'In Task Manager open <strong>Startup apps</strong>. Read each app’s publisher, status and startup impact. The same check in PowerShell (optional): <code>Get-CimInstance Win32_StartupCommand | Select-Object Name, Command, Location</code>',
        body: 'Why: this shows what starts when someone signs in. Success looks like: you see four apps, and each has a verified publisher.',
        waitLabel: 'Next Step: Startup Apps Read',
        check: () => hd3Seen('task-manager:startup') || hd3TypedAny(/^get-ciminstance\s+(-classname\s+)?win32_startupcommand\b/i),
      },
      {
        // Steps 3, 5 and 6 start on NS-WS-0277's desktop: its tool buttons are
        // what record a screen as opened (hdOpenMachineScreen).
        route: '#/helpdesk/windows', target: '[data-hd-tools="software-catalog"], [data-hd-catalog]',
        title: 'Check Each App in the Software Catalog',
        instruction: 'On NS-WS-0277’s desktop, open the <strong>Software Catalog</strong>. Look for each of the four startup apps by name.',
        body: 'Why: an app that is not in the catalog is not approved. Check before you decide what to do with an app. Success looks like: all four are listed, so all four are approved.',
        waitLabel: 'Next Step: Catalog Checked',
        check: () => hd3Seen('software-catalog'),
      },
      {
        route: '#/helpdesk/ticket', target: '.hd-chat, .hd-caller, [data-hd-startup]',
        title: 'Ask, Then Disable One Startup App',
        instruction: 'Ask Noah whether he needs <strong>LumenCam Companion</strong> when he signs in. Then, in Task Manager › Startup apps, set LumenCam Companion to <strong>Disabled</strong>.',
        body: 'Why: Disabled stops an app from starting with Windows. It does not uninstall the app. Ask before you change how a person’s PC starts. Success looks like: the status is Disabled, and the app is still in Installed apps.',
        waitLabel: 'Next Step: Asked, and LumenCam Disabled',
        check: () => hd2Rule(HD3_ID, { chat: ['lumencam'] }) && hd2Did(HD3_ID, 'startup-disabled', (a) => a.app === 'LumenCam Companion'),
      },
      {
        route: '#/helpdesk/windows', target: '[data-hd-tools="settings-storage"], [data-hd-storage]',
        title: 'Work Out the Free Space',
        instruction: 'On NS-WS-0277’s desktop, open <strong>Settings › System › Storage</strong>. Work out what percentage of C: is free. The same check in PowerShell (optional): <code>Get-Volume -DriveLetter C | Select-Object SizeRemaining, Size</code>',
        body: 'Why: Windows slows down when less than about 10% of the drive is free. Success looks like: 16.6 GB free of 237 GB is 7%. That is a real cause.',
        waitLabel: 'Next Step: Free Space Worked Out',
        check: () => hd3Seen('storage') || hd3TypedAny(/^get-volume\b/i),
      },
      {
        route: '#/helpdesk/windows', target: '[data-hd-tools="settings-update"], [data-hd-windows-update]',
        title: 'Check the Update State',
        instruction: 'On NS-WS-0277’s desktop, open <strong>Settings › Windows Update</strong>. The same check in PowerShell (optional): <code>Get-HotFix | Sort-Object InstalledOn -Descending | Select-Object -First 3</code>',
        body: 'Why: this shows whether an update is waiting. Success looks like: the page says “Restart required”, and the last restart was 23 days ago. That is a second cause.',
        waitLabel: 'Next Step: Update State Read',
        check: () => hd3Seen('windows-update') || hd3TypedAny(/^get-hotfix\b/i),
      },
      {
        route: '#/helpdesk/event-viewer', target: '[data-hd-event-logs]',
        title: 'Find an Error in the System Log',
        instruction: 'Open <strong>Event Viewer › Windows Logs › System</strong>. Filter for <strong>Error</strong> and open one event. The same check in PowerShell (optional): <code>Get-WinEvent -LogName System -MaxEvents 20</code>',
        body: 'Why: you want evidence that agrees with what you found. Success looks like: Event ID 2013, source srv, says the disk is at or near capacity.',
        waitLabel: 'Next Step: System Error Event Opened',
        check: () => hd3Seen('event-open:system:2013') || hd3TypedAny(/^get-winevent\b.*\bsystem\b/i),
      },
      {
        route: '#/helpdesk/event-viewer', target: '[data-hd-event-logs]',
        title: 'Measure the Slow Start',
        instruction: 'In Event Viewer open <strong>Applications and Services Logs › Microsoft › Windows › Diagnostics-Performance › Operational</strong>. Read <strong>Event ID 100</strong>. Then, in the knowledge search on Noah’s ticket, search <strong>slow</strong> and open <strong>KB-0084</strong>.',
        body: 'Why: Event ID 100 measures “slow to start” in seconds. Later you can use it to prove the fix worked. Success looks like: the boot took 94 seconds, and KB-0084 is open.',
        waitLabel: 'Next Step: Boot Time Read and KB-0084 Opened',
        ack: true,
        check: () => hd3Seen('event-log:diagnostics-performance') && hd2Rule(HD3_ID, { kb: 'KB-0084' }),
      },
      {
        route: '#/helpdesk/reliability', target: '[data-hd-reliability]',
        title: 'Find the Day It Started',
        instruction: 'Open <strong>Reliability Monitor</strong>. Find the day the problems started and open that day.',
        body: 'Why: the question is “what changed?” Success looks like: Monday shows an update waiting for a restart and two critical events on the same day.',
        waitLabel: 'Next Step: Monday Opened',
        check: () => hd3Seen('reliability:day:Monday'),
      },
      {
        route: '#/helpdesk/settings-storage', target: '[data-hd-temp-remove], [data-hd-storage], #hd-ps-input, .hd-chat',
        title: 'Free Space the Safe Way',
        instruction: 'In <strong>Storage › Temporary files</strong>, remove Windows Update Cleanup and Temporary files. Ask Noah before you empty the Recycle Bin, then empty it. Last, after the cleanup, in the elevated PowerShell window, list his Desktop to show that his files are untouched. <details><summary>Show me the command</summary><code>dir C:\\Users\\nwilliams\\Desktop</code></details>',
        body: 'Why: never delete a person’s files without their consent. The Recycle Bin holds files he deleted. Listing his Desktop proves the cleanup touched none of his files. Success looks like: 38.0 GB free (16%), Disk in Task Manager below 100%, and all his Desktop files listed.',
        waitLabel: 'Next Step: Space Freed, Desktop Files Listed',
        check: () => {
          const m = hd2Machine(HD3_PC);
          if (!m || !m.storage || !m.storage.sizeGb) return false;
          if (Math.round((m.storage.freeGb / m.storage.sizeGb) * 100) < 16) return false;
          // Asked and emptied, in any order: the Recycle Bin can be emptied only
          // once and the question asked only once, so an order gate here would
          // strand the lab. The step text teaches the order.
          if (!hd2Rule(HD3_ID, { chat: ['recycle'] }) || !hd2Did(HD3_ID, 'recycle-bin-emptied')) return false;
          // dir after the last removal (a removal trimmed off the 150-entry log
          // counts as earlier than every entry still in it).
          const log = hd3Log();
          let removedAt = -1;
          log.forEach((e, i) => { if (e && e.type === 'action_taken' && e.action === 'temp-files-removed') removedAt = i; });
          return log.some((e, i) => i > removedAt && e && e.type === 'command_run' && e.computer === HD3_PC && hd3Dir(e));
        },
      },
      {
        route: '#/helpdesk/powershell', target: '#hd-ps-input',
        title: 'Repair the Component Store, Then the System Files',
        instruction: 'In the elevated PowerShell window, repair Windows’ component store first. Then repair its system files. Do them in that order. <details><summary>Show me the command</summary><code>DISM /Online /Cleanup-Image /RestoreHealth</code> then <code>sfc /scannow</code></details>',
        body: 'Why: this is the system-file repair pair, in order. They are not the cause today. Practice them here, so the first time is not on a broken PC. Success looks like: DISM completes, and SFC finds no integrity violations.',
        waitLabel: 'Next Step: DISM, Then SFC, Complete',
        check: () => {
          const list = hd3Cmds();
          const first = list.findIndex(hd3Dism);
          return first >= 0 && list.some((e, i) => i > first && hd3Sfc(e));
        },
      },
      {
        route: '#/helpdesk/powershell', target: '#hd-ps-input',
        title: 'Check the File System',
        instruction: 'In the same window, run the online check of the C: file system. <details><summary>Show me the command</summary><code>chkdsk C: /scan</code></details>',
        body: 'Why: this checks the file system while Windows stays running. Success looks like: “Windows has scanned the file system and found no problems.”',
        waitLabel: 'Next Step: File System Checked',
        check: () => hd3Cmds().some(hd3Chkdsk),
      },
      {
        route: '#/helpdesk/ticket', target: '[data-hd-restart-bar], .hd-chat, .hd-caller',
        title: 'Tell Noah, Then Finish the Update',
        instruction: 'Tell Noah you are restarting his PC to finish the update. Then use <strong>Restart</strong>.',
        body: 'Why: an update is not finished, and the PC is not fully protected, until it restarts. Tell the user first, so no work is lost. Success looks like: Settings › Windows Update no longer shows “Restart required”, and Noah signs in to his normal desktop.',
        waitLabel: 'Next Step: Noah Told, and the PC Restarted',
        check: () => {
          const m = hd2Machine(HD3_PC);
          return hd2Rule(HD3_ID, { chat: ['restart'] }) && hd2Did(HD3_ID, 'restart', (a) => a.finishedUpdate === true)
            && Boolean(m && m.updates) && m.updates.restartRequired === false;
        },
      },
      {
        route: '#/helpdesk/settings-recovery', target: '[data-hd-recovery]',
        title: 'Walk Through the Safe Mode Route',
        instruction: 'Open <strong>Settings › System › Recovery</strong>. Choose <strong>Advanced startup</strong>, then <strong>Troubleshoot › Advanced options › Startup Settings</strong>, then press <strong>4</strong> for Safe Mode. When the desktop shows Safe Mode, restart normally.',
        body: 'Why: know the route before a user’s PC will not start. Success looks like: the simulated desktop shows “Safe Mode”, then a normal desktop.',
        waitLabel: 'Next Step: Safe Mode, Then a Normal Restart',
        check: () => {
          const m = hd2Machine(HD3_PC);
          const acts = hd2Actions(HD3_ID);
          const safeAt = acts.findIndex((a) => a.id === 'safe-mode-started');
          return safeAt >= 0 && acts.some((a, i) => i > safeAt && a.id === 'restart' && a.fromSafeMode === true) && Boolean(m) && m.safeMode === false;
        },
      },
      {
        route: '#/helpdesk/active-directory', target: '[data-hd-ad-computers], [data-hd-bitlocker]',
        title: 'Look Up Where the Recovery Key Is Stored',
        instruction: 'In the knowledge search on Noah’s ticket, search <strong>recovery key</strong> and open <strong>KB-0083</strong>. Then open <strong>Active Directory › Computers</strong>, find <strong>NS-WS-0277</strong> by its name and open its <strong>BitLocker Recovery</strong> tab. Read the Key ID and the date. This is a look-up only. Don’t click <strong>Read Key</strong>, and put nothing about the key in the ticket.',
        body: 'Why: this is where a recovery key lives. Find it now, calmly, so you are not finding it for the first time with a locked-out user on the phone. Success looks like: you can say the Key ID (8D41B6E0) and its date. Nothing is read out.',
        waitLabel: 'Next Step: KB-0083 and the BitLocker Tab Opened',
        ack: true,
        check: () => hd3Seen('ad-bitlocker') && hd2Rule(HD3_ID, { kb: 'KB-0083' }),
      },
      {
        route: '#/helpdesk/ticket', target: '#hd-note-input, .hd-comments, #hd-resolution-code, .hd-chat',
        title: 'Prove the Fix and Resolve It',
        instruction: 'Read <strong>Event ID 100</strong> again in Diagnostics-Performance. Confirm with Noah that his apps open normally. Write a <strong>work note</strong> with the lines Reported:, Tried: and Result:. In it, include the free-space percentage, the top process and an Event ID. Post a <strong>customer note</strong> to Noah in plain words. Set the resolution code to <strong>Solution provided</strong> and resolve the ticket.',
        body: 'Why: verify from the user’s side, then write an evidence-based note. Success looks like: the boot took 52 seconds, Noah confirms his apps open, the checker finds the three parts in your note, the customer note has no flagged terms, and the ticket is Resolved.',
        waitLabel: 'Next Step: Verified and Resolved with a Note and Customer Note',
        check: () => {
          const m = hd2Machine(HD3_PC);
          return hd3Seen('event-log:diagnostics-performance:after-restart') && Boolean(m) && m.bootSeconds === 52
            && hd2Rule(HD3_ID, { confirmed: 'apps' }) && hd2Rule(HD3_ID, { note: true }) && hd3NoteHasEvidence() && hd2Rule(HD3_ID, { comment: true })
            && hd2Rule(HD3_ID, { code: 'Solution provided' }) && hd2Rule(HD3_ID, { status: 'Resolved' });
        },
      },
      {
        title: 'Finish the Lab',
        instruction: 'Ticket worked. Press <strong>Finish</strong> to send your work to your course page.',
        body: 'Your triage, screens, commands, notes and customer note count once your course page confirms it saved them. There is no score.',
        finish: { label: 'Finish', href: itsPortalUrl('#/program/it-support/module/5', 'hd-m03') },
      },
    ],
  };
  if (HD3_PARTS) {
    // Part B's steps go before the finish step; Part A's keep their places, so
    // a saved step still fits. Part B alone has only its own.
    const finish = HD3_COACH.steps.pop();
    finish.instruction = finish.instruction.replace('Ticket worked.', HD3_B_ONLY ? 'Ticket worked.' : 'Both tickets worked.');
    HD3_COACH.steps = [...(HD3_B_ONLY ? [] : HD3_COACH.steps), ...HDB_STEPS, finish];
    HD3_COACH.allow.push('#/helpdesk/power-options', '#/helpdesk/explorer-options', '#/helpdesk/time-language', '#/helpdesk/accessibility', '#/helpdesk/sound-panel',
      '#/helpdesk/devices-printers', '#/helpdesk/local-users', '#/helpdesk/task-scheduler', '#/helpdesk/pc-services', '#/helpdesk/disk-management');
  }
  if (HD3_B_ONLY) {
    HD3_COACH.name = 'Guided Lab: Laptop Refresh for a Field Rep';
    HD3_COACH.summary = 'Elena Brooks in Sales has a new laptop. Set it up like her old one and bring her files over. Feedback only, no score.';
  }
  MODULE_COACHES.push(HD3_COACH);

  /* ---------------------------------------------------------- hd-m07 ---- */
  /* Module 6 (key its-07) Lab 6.13, the endpoint check on HD-2176 (coached set
   * its-07-guided). Feedback only, no points. Every check reads saved state
   * (the ticket, the computer, the command history), never a tick box, so a
   * step done early passes when it comes up. The five winget lines are typed:
   * they pass from the command history, in any letter case, with extra valid
   * options. The coach names the goal and keeps each typed command behind
   * Show me the command. The optional Defender lines pass steps 6 and 7 like
   * their screens do. The old HD-2119 coach is gone; a saved run of it starts
   * fresh. */
  const HD7_ID = 'HD-2176';
  const HD7_PC = 'NS-WS-0233';
  const hd7Seen = (key) => { const m = hd2Machine(HD7_PC); return Boolean(m && Array.isArray(m.seen) && m.seen.includes(key)); };
  const hd7Log = () => (typeof hdState !== 'undefined' && hdState && Array.isArray(hdState.practiceLog) ? hdState.practiceLog : []);
  const hd7Cmds = () => hd7Log().filter((e) => e && e.type === 'command_run' && e.computer === HD7_PC);
  const hd7TypedAny = (pattern) => hd7Cmds().some((e) => pattern.test(String(e.command || '').trim()));
  // A winget line the console accepted: the result the console logged for it.
  const hd7Result = (pattern) => hd7Cmds().some((e) => pattern.test(String(e.result || '').trim()));
  const hd7App = (name) => {
    const m = hd2Machine(HD7_PC);
    return m && Array.isArray(m.installedApps) ? m.installedApps.find((a) => a && a.name === name) || null : null;
  };
  const hd7SearchFound = (e) => {
    const r = String(e.result || '').toLowerCase();
    return /^winget(\.exe)?\s+(search|find)\b.*notepad/i.test(String(e.command || '').trim()) && !r.endsWith('no package found') && !r.includes(': no ');
  };
  // Step 11: one complete note also holds every item its "Your note needs"
  // list asks for (the ticket's notes.needs).
  const hd7NoteHasEvidence = (id = HD7_ID) => {
    const t = hd2Ticket(id);
    const needs = t && typeof hdConsole === 'function' && hdConsole(t).notes && Array.isArray(hdConsole(t).notes.needs) ? hdConsole(t).notes.needs : [];
    const note = t && typeof hdConsoleCompleteNote === 'function' ? hdConsoleCompleteNote(t) : null;
    return Boolean(note) && needs.every((item) => { try { return new RegExp(item.pattern, 'i').test(note.text); } catch { return false; } });
  };
  hd2ForgetStale('hd-m07', ['its-07-guided', 'its-07-guided-abc']);

  /* Parts B and C (2026-12-29), with parts=2: the malware cleanup Security
   * Operations hands back (HD-2312) and the loaner turnaround (HD-2313). They
   * come after Part A's steps, so a saved Part A resumes on the same step. */
  const HD7_PARTS = typeof HD_PARTS !== 'undefined' && HD_PARTS.on;
  const HD7_B = 'HD-2312';
  const HD7_C = 'HD-2313';
  const HD7_B_PC = 'NS-LT-0474';
  const HD7_C_PC = 'NS-LT-0475';
  const hd7Assigned = (id) => Boolean(hd2Ticket(id)) && hd2Ticket(id).assignedTechnician === 'Riley Morgan';
  const hd7Kb = (id, ...articles) => articles.every((kb) => hd2Rule(id, { kb }));
  const hd7Opened = (id, computer, ...keys) => keys.every((seen) => hd2Rule(id, { seen, computer }));
  const hd7Is = (computer, path, value) => hd2Rule(HD7_C, { machine: { computer, path, value } }) || hd2Rule(HD7_B, { machine: { computer, path, value } });
  const hd7Comment = (id, ...patterns) => hd2Rule(id, { comment: true }) && patterns.every((commentPattern) => hd2Rule(id, { commentPattern }));
  const hd7Browser = () => { const m = hd2Machine(HD7_C_PC); return m && m.browser ? m.browser : null; };
  const HD7_TICKET = '#/helpdesk/ticket';
  const HD7_FIELDS = 'select[data-hd-field="category"], [data-hd-machines]';
  const HD7_NOTE = '#hd-note-input, #hd-resolution-code';
  const HD7_B_STEPS = [
    hdbStep(HD7_TICKET, HD7_FIELDS, 'Part B: Read the SOC’s Note', 'Open Quentin Whitaker’s ticket. Set <strong>Category</strong> Software › Endpoint check, <strong>Configuration item</strong> NS-LT-0474, <strong>Impact</strong> 3 and <strong>Urgency</strong> 1, and assign it to yourself. Read the SOC’s note and open <strong>KB-0142</strong>.',
      'Tier 1 cleans up malware only when the SOC assigns it. Their note is your permission, and your limits.', 'P3, assigned to you, KB-0142 opened.', 'Triaged, and KB-0142 Read',
      () => hd2Triaged(HD7_B, 'Software', 'Endpoint check', HD7_B_PC, 'P3') && hd7Assigned(HD7_B) && hd7Kb(HD7_B, 'KB-0142')),
    hdbStep(HD7_TICKET, '.hd-chat', 'Line 1: Ask Quentin', 'Ask Quentin what he saw and what he clicked.',
      'What the user did tells you how it got in, and what to teach at the end.', 'He says a page told him his browser was out of date. He ran the file. Since then: pop-ups, searches that open strange sites, and a certificate warning on the intranet.', 'Quentin Asked',
      () => hd2Rule(HD7_B, { chat: ['saw'] })),
    hdbStep(HDB_DESK, '[data-hd-tools="windows-security"], [data-hd-windows-security]', 'Line 1: Look, and Change Nothing', 'Open NS-LT-0474 from the ticket. Read <strong>Windows Security › Protection history</strong>, <strong>Task Manager › Processes</strong>, <strong>Settings › Network &amp; internet › Proxy</strong> and <strong>Windows Update</strong>.',
      'Verify the symptoms before you act. Each one matches something he told you.', 'Four findings: the Trojan with "Remediation incomplete", BrowserUpdate.exe running, a manual proxy at 127.0.0.1:8080, and Windows Update’s last check failed at 08:55.', 'Four Screens Read',
      () => hd7Opened(HD7_B, HD7_B_PC, 'windows-security:protection-history', 'task-manager:processes', 'settings-proxy', 'windows-update')),
    hdbStep(HD7_TICKET, '.hd-chat', 'Line 2: Contain What Left the PC', 'Read the notice in Windows Security: "This device is isolated by your organization." Ask Quentin to unplug his USB drive and set it aside for the SOC.',
      'The SOC has already quarantined the laptop. A drive that was in an infected PC can carry the malware out.', 'Notice read. Quentin confirms the drive is out and labeled.', 'USB Drive Set Aside',
      () => hd2Rule(HD7_B, { chat: ['usb'] })),
    hdbStep(HDB_DESK, hdbTool('system-protection'), 'Line 3: Remove the Old Restore Points', 'Open <strong>Control Panel › System › System protection › Configure</strong>. Choose <strong>Disable system protection</strong> and <strong>Apply</strong>, then <strong>Delete</strong>.',
      'A restore point made while the laptop was infected can hold the Trojan.', 'Protection for (C:) reads Off, and no restore points are left.', 'Restore Points Deleted',
      () => hd2Did(HD7_B, 'system-protection-off') && hd2Did(HD7_B, 'restore-points-deleted')),
    hdbStep(HDB_DESK, '[data-hd-tools="windows-security"], [data-hd-windows-security]', 'Lines 4 and 5: Update Before You Scan', 'Open <strong>Windows Security › Virus &amp; threat protection › Protection updates</strong> and choose <strong>Check for updates</strong>.',
      'An out-of-date tool can miss newer malware. Update before you scan.', '"Last update: today" with the current time.', 'Protection Updated',
      () => hd2Did(HD7_B, 'definitions-updated')),
    hdbStep(HDB_DESK, '[data-hd-tools="windows-security"], [data-hd-windows-security]', 'Line 6: Run a Full Scan', 'Open <strong>Scan options</strong> and run a <strong>Full scan</strong>.',
      'Start on the lowest rung of the ladder.', 'The scan finds the Trojan and reports "Remediation incomplete. The file is in use."', 'Full Scan Run',
      () => hd2Did(HD7_B, 'full-scan')),
    hdbStep(HDB_DESK, '[data-hd-tools="windows-security"], [data-hd-windows-security]', 'Line 6: Run the Offline Scan', 'In <strong>Scan options</strong>, choose <strong>Microsoft Defender Antivirus (offline scan)</strong>, then <strong>Scan now</strong>.',
      'The Trojan protects itself while Windows runs. The offline scan restarts into a preinstallation environment, where it is not running.', 'The laptop restarts. Protection history now reads "Trojan:Win32/FakeUpdate: Removed".', 'Offline Scan Run',
      () => hd2Did(HD7_B, 'offline-scan')),
    hdbStep(HDB_DESK, '[data-hd-tools="pc-task-manager"], [data-hd-processes]', 'Prove the Cleaning Worked', 'Run a <strong>Quick scan</strong>. Open <strong>Task Manager › Processes</strong>.',
      'Prove the cleaning worked before you go on.', '"No current threats." BrowserUpdate.exe is gone.', 'Checked Again',
      () => hd2Did(HD7_B, 'quick-scan-after-removal') && hd2Rule(HD7_B, { seen: 'task-manager:processes', computer: HD7_B_PC, after: 'offline-scan' })),
    hdbStep(HD7_TICKET, '[data-hd-choice-card], .hd-chat', 'Line 7: Is a Reimage Needed?', 'Read KB-0142’s "Reimage when" list and answer under <strong>Choose your response</strong>: is a reimage needed?',
      'A reimage is the answer when cleaning cannot be trusted.', 'Your answer matches the list, with its reason.', 'Reimage Decided',
      () => hd2Did(HD7_B, 'reimage-not-needed')),
    hdbStep(HDB_DESK, hdbTool('settings-proxy'), 'Turn the Proxy Off', 'Open <strong>Settings › Network &amp; internet › Proxy</strong> and turn "Use a proxy server" Off.',
      'The Trojan set this proxy to read his web traffic. Removing the Trojan did not remove the setting.', 'Manual proxy: Off.', 'Proxy Off',
      () => hd2Did(HD7_B, 'proxy-off')),
    hdbStep(HD7_TICKET, '[data-hd-team-messages], [data-hd-machines]', 'Ask the SOC to Release the Laptop', 'Use <strong>Message another team</strong> to tell Security Operations (SOC) the scans are clean and the proxy is off, and ask them to release the laptop. Then open the intranet in the browser and read its certificate.',
      'Only the SOC releases an isolated PC. The certificate proves nothing is reading his traffic now.', 'The SOC answers "Released at 10:41." The certificate is valid and issued to intranet.northstar.example.', 'Released, and Certificate Read',
      () => hd2Rule(HD7_B, { seen: 'certificate:intranet.northstar.example', computer: HD7_B_PC, after: 'isolation-released' })),
    hdbStep(...HDB_PS, 'Line 8: Close the Hole It Used', `Read the scan schedule in Windows Security. Run Windows Update. List the apps with a newer version with winget, then update Google Chrome by its Id.${hdbCommand('winget upgrade', 'winget upgrade --id Google.Chrome -e')}`,
      'The weakness the Trojan used may still be open. Northstar sets the scan schedule by policy, so you confirm it.', '"Daily quick scan · Managed by your organization." Windows is up to date. Chrome is upgraded.', 'Updated',
      () => hd2Did(HD7_B, 'windows-update-installed') && hd2Typed(HD7_B_PC, /^winget(\.exe)?\s+upgrade$/i) && hd2Did(HD7_B, 'app-upgraded', (a) => a.app === 'Google Chrome')),
    hdbStep(HDB_DESK, hdbTool('system-protection'), 'Line 9: Make a Known-Clean Restore Point', 'Open <strong>System protection › Configure</strong>. Turn protection on and choose <strong>Apply</strong>. Then choose <strong>Create</strong>, and name the restore point "Clean after removal".',
      'The old restore points are gone. This is the first known-clean one.', 'The restore point is listed with today’s date.', 'Restore Point Created',
      // A point made while the Trojan was still active does not count.
      () => { const m = hd2Machine(HD7_B_PC); const sp = m && m.systemProtection; return Boolean(sp && sp.on && (sp.points || []).some((p) => /clean after removal/i.test(p.name))) && hd2Did(HD7_B, 'restore-point-created', (a) => !a.threatActive && /clean after removal/i.test(a.name)) && hd2Did(HD7_B, 'quick-scan-after-removal'); }),
    hdbStep(HD7_TICKET, '[data-hd-field="comment"], .hd-chat', 'Line 10: Tell Quentin', 'Write the <strong>customer note</strong>: what it was, how it got in, and two things to do next time.',
      'Most malware gets in through a person. Your note is the training.', 'The checker finds a plain cause, no blame and two tips.', 'Customer Note Posted',
      () => hd7Comment(HD7_B, 'fake|harmful', 'close|call|check|don.?t run|do not run|never (install|run)')),
    hdbStep(HD7_TICKET, HD7_NOTE, 'Write the Note and Resolve It', 'Write the <strong>work note</strong>, then resolve with Resolution code <strong>Solution provided</strong>.',
      'The SOC reads this note to close its own record.', 'The checker finds the scans, the proxy, the updates and the restore point in the note.', 'Noted and Resolved',
      () => hd2Rule(HD7_B, { note: true }) && hd7NoteHasEvidence(HD7_B) && hd2Rule(HD7_B, { code: 'Solution provided' }) && hd2Rule(HD7_B, { status: 'Resolved' })),
  ];
  const HD7_C_STEPS = [
    hdbStep(HD7_TICKET, HD7_FIELDS, 'Part C: A Loaner to Turn Around', 'Open Priscilla Nakamura’s ticket. Set <strong>Category</strong> Request › Hardware, <strong>Configuration item</strong> NS-LT-0475, <strong>Impact</strong> 3 and <strong>Urgency</strong> 2, and assign it to yourself. Read Desktop Support’s note. Open <strong>KB-0143</strong> and <strong>KB-0144</strong>. Confirm the PC in Settings › System › About.',
      'A returned loaner is normally wiped. This one was not, so it still carries its last borrower’s leftovers. Desktop Support’s approval is what lets you use the checklist instead.', 'NS-LT-0475, Windows 11 Enterprise, "64-bit operating system, x64-based processor", 16 GB RAM.', 'Triaged, and the Checklists Read',
      () => hd2Triaged(HD7_C, 'Request', 'Hardware', HD7_C_PC, 'P4') && hd7Assigned(HD7_C) && hd7Kb(HD7_C, 'KB-0143', 'KB-0144')),
    hdbStep(HDB_DESK, hdbTool('device-encryption'), 'Check Encryption', 'Open NS-LT-0475 from the ticket. Open <strong>Settings › Privacy &amp; security › Device encryption</strong>.',
      'A loaner travels. If it is lost, encryption keeps its drive unreadable.', '"BitLocker: On".', 'Encryption Read',
      () => hd7Opened(HD7_C, HD7_C_PC, 'device-encryption')),
    hdbStep(HDB_DESK, hdbTool('local-users'), 'Disable the Guest Account', 'Open <strong>Local Users and Groups › Users</strong>. Open <strong>Guest</strong> and tick "Account is disabled". Read the Administrator account. Change nothing else.',
      'Someone turned Guest on. A Guest sign-in leaves no record of who it was.', 'Guest shows the disabled mark. Administrator is disabled already.', 'Guest Disabled',
      () => hd2Did(HD7_C, 'local-user-disabled', (a) => a.user === 'Guest')),
    hdbStep(HDB_DESK, hdbTool('screen-saver'), 'Lock the Screen', 'Open <strong>Screen Saver Settings</strong>. Choose <strong>Blank</strong>, set <strong>Wait</strong> to 5 minutes and tick "On resume, display logon screen".',
      'A laptop left open at a customer’s site must lock itself.', 'Preview locks the screen.', 'Screen Lock Set',
      () => hd7Is(HD7_C_PC, ['screenSaver', 'name'], 'Blank') && hd7Is(HD7_C_PC, ['screenSaver', 'waitMinutes'], 5) && hd7Is(HD7_C_PC, ['screenSaver', 'resumeLogon'], true)),
    hdbStep(HDB_DESK, hdbTool('autoplay'), 'Turn AutoPlay Off', 'Open <strong>Settings › Bluetooth &amp; devices › AutoPlay</strong> and turn it Off.',
      'Nothing should open by itself when a drive is plugged in.', 'AutoPlay: Off.', 'AutoPlay Off',
      () => hd7Is(HD7_C_PC, ['autoPlay', 'on'], false)),
    hdbStep(HDB_DESK, hdbTool('pc-services'), 'Read Remote Registry', 'Open <strong>Services</strong> and read <strong>Remote Registry</strong>. Change nothing.',
      'KB-0143 names the service that must be off. Tier 1 reads the baseline and reports a mismatch.', 'Startup type: Disabled.', 'Service Read',
      () => hd7Opened(HD7_C, HD7_C_PC, 'pc-services')),
    hdbStep(HDB_DESK, '[data-hd-tools="windows-security"], [data-hd-windows-security]', 'Remove What a Borrower Allowed', 'Open <strong>Windows Security › Protection history</strong>. One item reads "Allowed". Open <strong>Allowed threats</strong> and choose <strong>Don’t allow</strong>. Under <strong>Current threats</strong>, choose <strong>Remove</strong>. Run a <strong>Quick scan</strong>.',
      'A borrower let a flagged installer through. It never ran, but "Allowed" means it could.', 'PUA:Win32/BundleKit: Removed. "No current threats."', 'Removed and Scanned',
      () => hd2Did(HD7_C, 'threat-removed') && hd2Did(HD7_C, 'quick-scan-after-removal')),
    hdbStep(HDB_DESK, '[data-hd-tools="browser-settings"]', 'Sign the Personal Account Out', 'Open the browser’s <strong>You and Google</strong> page. Turn sync off, sign the personal account out, and tick the box that clears its data from this device.',
      'Sync follows the account. His bookmarks, history and passwords are on this laptop, and her work would sync to him.', 'No account is signed in to the browser.', 'Signed Out',
      () => { const b = hd7Browser(); return Boolean(b) && !b.account && !b.leftData; }),
    hdbStep(HDB_DESK, '[data-hd-tools="browser-settings"]', 'Clear the Browsing Data', 'Open <strong>Privacy and security › Clear browsing data</strong>. Choose <strong>All time</strong>. Tick history, cookies and cached files, then clear.',
      'Clearing data is for a PC that changes hands. All time, because he had it for two weeks.', 'History is empty.', 'Data Cleared',
      () => hd2Did(HD7_C, 'browsing-data-cleared', (a) => a.range === 'All time' && a.history && a.cookies && a.cache)),
    hdbStep(HDB_DESK, '[data-hd-tools="browser-settings"]', 'Put the Browser Back to Baseline', 'Open <strong>Site settings</strong>. Set <strong>Pop-ups and redirects</strong> to "Don’t allow". Remove both sites under <strong>Notifications</strong>. Set the search engine back to Google.',
      'KB-0144 is the baseline. Three settings were changed from it.', 'All three match KB-0144.', 'Three Settings Fixed',
      () => { const b = hd7Browser(); return Boolean(b) && b.popups === 'block' && !(b.siteNotifications || []).length && Boolean(b.searchEngine) && b.searchEngine.current === 'Google'; }),
    hdbStep(HDB_DESK, '[data-hd-tools="browser-settings"]', 'Passwords', 'Open the password settings and turn "Offer to save passwords" Off. Confirm the <strong>Northstar Password Manager</strong> extension is On.',
      'Passwords go in the company’s password manager, never in a shared laptop’s browser.', 'The offer is Off. The extension is On.', 'Passwords Set',
      () => hd7Is(HD7_C_PC, ['browser', 'savePasswords'], false) && hd7Opened(HD7_C, HD7_C_PC, 'browser-extensions')),
    hdbStep(HDB_DESK, '[data-hd-tools="browser-settings"]', 'Read Two Settings', 'Read <strong>Use secure DNS</strong> in the browser, and <strong>Proxy</strong> in Windows Settings.',
      'Two settings you only read: one is set by policy, and the other should be off.', 'Secure DNS: On, "Managed by your organization". Proxy: Off.', 'Both Read',
      () => hd7Opened(HD7_C, HD7_C_PC, 'browser-settings:secure-dns', 'settings-proxy')),
    hdbStep(HDB_DESK, '[data-hd-tools="browser-settings"]', 'Finish the Browser’s Update', 'Open <strong>About</strong> in the browser’s settings. An update is waiting. Choose <strong>Relaunch</strong>.',
      'A browser is patched only after it restarts.', '"Chrome is up to date".', 'Relaunched',
      () => hd2Did(HD7_C, 'browser-relaunched')),
    hdbStep(HDB_DESK, '[data-hd-tools="company-portal"], [data-hd-company-portal]', 'Check Before You Install', 'Open RouteBoard in <strong>Company Portal</strong> and read <strong>Requirements</strong>. Check each one in About, Storage and Task Manager › Performance › GPU.',
      'Check before you install. "It installed, but it crashes" is a ticket you can prevent.', 'Six of six met: 64-bit Windows 11, the processor, 16 GB RAM, 181 GB free, integrated graphics supported, no hardware token.', 'Requirements Checked',
      () => hd7Opened(HD7_C, HD7_C_PC, 'company-portal:RouteBoard', 'storage', 'task-manager:performance')),
    hdbStep(HDB_DESK, '[data-hd-tools="company-portal"], [data-hd-company-portal]', 'Install RouteBoard', `Install RouteBoard from Company Portal, or with winget.${hdbCommand('winget install --id Northstar.RouteBoard -e')}`,
      'Both are approved sources. The command earns the same credit.', 'RouteBoard is in Installed apps.', 'RouteBoard Installed',
      () => hd2Rule(HD7_C, { appInstalled: { computer: HD7_C_PC, app: 'RouteBoard' } })),
    hdbStep(HD7_TICKET, '[data-hd-choice-card], .hd-chat', 'The Sticky Note', 'A sticky note inside the lid has the last borrower’s username and a password. Choose what to do, under <strong>Choose your response</strong>.',
      'A password on paper is a password anyone can use.', 'The paper is gone, and its owner knows to change the password.', 'Note Dealt With',
      () => hd2Did(HD7_C, 'sticky-note-shredded')),
    hdbStep('#/helpdesk/assets', '[data-hd-asset-record], [data-hd-asset-row="NS-LT-0475"]', 'Update the Loaner’s Record', 'Open <strong>Assets › Records › NS-LT-0475</strong>. Set <strong>Assigned to</strong> Priscilla Nakamura, due back Friday, with the charger and the cable lock. Set "Wipe on return" to Yes, and save.',
      'The record is how the desk knows who has it, when it returns, and that its wipe is still owed.', 'The record shows her name, the date, both accessories and "Wipe on return: Yes".', 'Record Updated',
      () => hd2Rule(HD7_C, { asset: { id: HD7_C_PC, assignedTo: 'Priscilla Nakamura', dueBack: 'Friday', charger: 'Yes', cableLock: 'Yes', wipeOnReturn: 'Yes' } })),
    hdbStep(HD7_TICKET, HD7_NOTE, 'Hand It Over and Resolve', 'Write the <strong>work note</strong> and the <strong>customer note</strong>, with the four habits that protect a laptop on the road, then resolve the ticket.',
      'The customer note carries the four habits that protect a laptop on the road.', 'The checker finds the four habits in the note.', 'Noted and Resolved',
      () => hd7Comment(HD7_C, 'windows key|windows \\+ ?l|lock (your|the) (screen|pc|laptop)|lock it when','sign(ing)? out', 'cable', 'password manager') && hd2Rule(HD7_C, { note: true }) && hd7NoteHasEvidence(HD7_C) && hd2Rule(HD7_C, { status: 'Resolved' })),
  ];

  MODULE_COACHES.push({
    id: 'hd-m07', module: 6, name: 'Guided Lab: endpoint check', role: 'Tier 1 Help Desk Technician',
    summary: HD7_PARTS
      ? 'Three tickets. Leah Brooks in Marketing needs Notepad++, a Teams repair, a OneDrive fix and an endpoint check. Then clean up a laptop Security Operations has contained, and turn around a loaner laptop. Feedback only, no score.'
      : 'Leah Brooks in Marketing sends three things: she needs Notepad++ today, Teams keeps freezing, and a OneDrive file has a red X. Work all three, then run the standard endpoint check: protection, a quick scan and browser extensions. Feedback only, no score.',
    completionToken: 'hd-m07', home: '#/helpdesk/tickets',
    resetState: () => {
      if (typeof hdUseTicketSet === 'function') hdUseTicketSet(HD7_PARTS ? 'its-07-guided-abc' : 'its-07-guided');
      if (typeof hdState !== 'undefined' && hdState) {
        // Three tickets load in a random order, so open the one step 1 names.
        // Saved here, as a reload reads the save.
        hdState.selectedTicketId = HD7_PARTS ? HD7_ID : null;
        if (HD7_PARTS && typeof hdSave === 'function') hdSave();
      }
    },
    allow: ['#/helpdesk/dashboard', '#/helpdesk/tickets', '#/helpdesk/ticket', '#/helpdesk/windows', '#/helpdesk/powershell', '#/helpdesk/settings-apps',
      '#/helpdesk/software-catalog', '#/helpdesk/windows-security', '#/helpdesk/browser-extensions', '#/helpdesk/onedrive', '#/helpdesk/knowledge-base',
      ...(HD7_PARTS ? ['assets', 'settings-recovery', 'settings-about','settings-proxy', 'settings-update', 'settings-storage', 'system-protection', 'screen-saver', 'autoplay', 'device-encryption',
        'local-users', 'pc-services', 'pc-task-manager', 'company-portal', 'browser-settings', 'browser-page', 'notifications'].map((name) => `#/helpdesk/${name}`) : [])],
    steps: [
      {
        route: '#/helpdesk/ticket', target: 'select[data-hd-field="category"], [data-hd-machines]',
        title: 'Triage the Ticket and Open the Computer',
        instruction: 'Open Leah’s ticket. Set <strong>Category</strong> Software › Endpoint check, <strong>Configuration item</strong> NS-WS-0233, <strong>Impact</strong> 3 and <strong>Urgency</strong> 2. Assign it to yourself. Then open <strong>NS-WS-0233</strong> from the ticket.',
        body: 'Why: Impact 3 is one person. Urgency 2 is because she needs Notepad++ today. Success looks like: the priority is P4, the ticket is yours, and you are on NS-WS-0233.',
        waitLabel: 'Next Step: Triaged, and the Computer Opened',
        check: () => {
          const t = hd2Ticket(HD7_ID);
          // NS-WS-0233 open too, so the winget lines in steps 1 to 4 run on it.
          return hd2Triaged(HD7_ID, 'Software', 'Endpoint check', HD7_PC, 'P4') && Boolean(t) && t.assignedTechnician === 'Riley Morgan'
            && typeof hdState !== 'undefined' && hdState.selectedComputer === HD7_PC;
        },
      },
      {
        route: '#/helpdesk/powershell', target: '#hd-ps-input',
        title: 'Install Notepad++ with Winget',
        instruction: 'In the elevated PowerShell window on NS-WS-0233, find Notepad++ in the Software Catalog with winget. Then install it by its exact Id. <details><summary>Show me the command</summary><code>winget search notepad++</code> then <code>winget install --id Notepad++.Notepad++ -e</code></details>',
        body: 'Why: Notepad++ is in the Software Catalog, so the Service Desk may install it. winget installs exactly the app whose Id you give. Success looks like: the install finishes, and Notepad++ appears in Installed apps.',
        waitLabel: 'Next Step: Notepad++ Installed',
        check: () => hd7Cmds().some(hd7SearchFound) && hd7Result(/^winget install notepad\+\+\.notepad\+\+: (installed|already installed)/i),
      },
      {
        route: '#/helpdesk/powershell', target: '#hd-ps-input',
        title: 'List the Apps That Have a Newer Version',
        instruction: 'In the same window, list the apps on NS-WS-0233 that have a newer version. <details><summary>Show me the command</summary><code>winget upgrade</code></details>',
        body: 'Why: Windows Update does not update apps, so an up-to-date Windows can still run an outdated app. Success looks like: a list that includes 7-Zip.',
        waitLabel: 'Next Step: Upgrade List Read',
        // The listing is always typed. A 7-Zip already updated can't show in it
        // again, so then any listing counts, even "nothing to upgrade".
        check: () => hd7Result(/^winget upgrade: .*7zip\.7zip/i)
          || (hd2Did(HD7_ID, 'app-upgraded', (a) => a.app === '7-Zip') && hd7Result(/^winget upgrade: /i)),
      },
      {
        route: '#/helpdesk/powershell', target: '#hd-ps-input',
        title: 'Update 7-Zip',
        instruction: 'Update 7-Zip, the one app that is behind, by its Id. <details><summary>Show me the command</summary><code>winget upgrade --id 7zip.7zip -e</code></details>',
        body: 'Why: update the one app that is behind, and nothing else. Success looks like: the upgrade finishes, and the upgrade list no longer shows 7-Zip.',
        waitLabel: 'Next Step: 7-Zip Updated',
        check: () => hd2Did(HD7_ID, 'app-upgraded', (a) => a.app === '7-Zip'),
      },
      {
        route: '#/helpdesk/powershell', target: '#hd-ps-input',
        title: 'Remove Notepad++',
        instruction: 'Leah has finished her edit and doesn’t need Notepad++ any more. Before you remove anything, ask whether something else depends on it. Nothing does here. Remove Notepad++ with winget by its exact Id. This step asks for the typed line. If you removed Notepad++ from Installed apps instead, install it again with winget, then remove it with winget. <details><summary>Show me the command</summary><code>winget uninstall --id Notepad++.Notepad++ -e</code></details>',
        body: 'Why: the uninstaller also clears the app’s settings. Ask first whether anything else depends on it. Success looks like: Notepad++ is gone from Installed apps.',
        waitLabel: 'Next Step: Notepad++ Removed',
        check: () => hd7Result(/^winget uninstall notepad\+\+\.notepad\+\+: uninstalled$/i) && !hd7App('Notepad++'),
      },
      {
        route: '#/helpdesk/windows', target: '[data-hd-tools="settings-apps"], [data-hd-installed-apps]',
        title: 'Repair Teams, Then Ask Leah',
        instruction: 'On NS-WS-0233’s desktop, open <strong>Settings › Apps › Installed apps</strong>. Open <strong>Microsoft Teams › Advanced options</strong> and choose <strong>Repair</strong>. Then ask Leah to open Teams and tell you whether it still freezes.',
        body: 'Why: repair is the lightest fix for a misbehaving app, and it keeps the app’s data. Success looks like: the repair completes, and Leah says Teams opens.',
        waitLabel: 'Next Step: Teams Repaired, and Leah Asked',
        check: () => {
          const teams = hd7App('Microsoft Teams');
          return Boolean(teams && teams.repair && teams.repair.repaired === true) && hd2Rule(HD7_ID, { confirmed: 'teams' });
        },
      },
      {
        route: '#/helpdesk/windows', target: '[data-hd-tools="windows-security"], [data-hd-windows-security]',
        title: 'Check That Protection Is on and Current',
        instruction: 'Steps 6 to 8 are the standard endpoint check a technician runs while on the machine. On NS-WS-0233’s desktop, open <strong>Windows Security › Virus &amp; threat protection</strong>. Read whether real-time protection is on, and when the definitions were last updated. Never turn off protection or add an exclusion to make a problem go away. In a graded ticket this is a critical error. If protection is turned off here, the coach turns it back on. The same check in PowerShell (optional): <code>Get-MpComputerStatus | Select-Object AMServiceEnabled, RealTimeProtectionEnabled, AntivirusSignatureLastUpdated</code>',
        body: 'Why: is protection on and current? Success looks like: real-time protection is On, and the definitions were updated today.',
        waitLabel: 'Next Step: Protection Read',
        check: () => hd7Seen('windows-security:virus-threat') || hd7TypedAny(/^get-mpcomputerstatus\b/i),
      },
      {
        route: '#/helpdesk/windows', target: '[data-hd-tools="windows-security"], [data-hd-windows-security]',
        title: 'Run a Quick Scan, Then Read Protection History',
        instruction: 'In Windows Security run a <strong>Quick Scan</strong>. Then open <strong>Protection history</strong>. The same check in PowerShell (optional): <code>Start-MpScan -ScanType QuickScan</code>, then <code>Get-MpThreatDetection</code>',
        body: 'Why: a quick scan checks for known threats, and the history shows anything a user chose to allow. Success looks like: the scan finds no threats and the history is empty. You can say what you would do if it weren’t. Nothing found, and nothing allowed. If the history showed an item marked Allowed, you would open KB-0080 before doing anything. If it named malware (a trojan, ransomware, a script that ran), you would stop and send the ticket to Security Operations.',
        waitLabel: 'Next Step: Scan Run, History Read',
        check: () => hd2Did(HD7_ID, 'quick-scan') && (hd7Seen('windows-security:protection-history') || hd7TypedAny(/^get-mpthreatdetection\b/i)),
      },
      {
        route: '#/helpdesk/windows', target: '[data-hd-tools="browser-extensions"], [data-hd-browser-extensions]',
        title: 'Compare the Browser Extensions with KB-0080',
        instruction: 'In the knowledge search on Leah’s ticket, search <strong>extension</strong> and open <strong>KB-0080</strong>. Then, on NS-WS-0233’s desktop, open the browser’s <strong>Extensions</strong> page and compare it with the approved list in KB-0080. Remove the extension that is not on the list.',
        body: 'Why: extensions that are not approved come off, and the user can ask for one with a software request. Success looks like: the extension that is not on the list is gone. Weather Now Tab isn’t harmful, but it isn’t on the approved list, so it comes off. Tell Leah she can ask for it with a software request.',
        waitLabel: 'Next Step: KB-0080 Read, Extension Removed',
        check: () => {
          const m = hd2Machine(HD7_PC);
          const list = m && Array.isArray(m.extensions) ? m.extensions : [];
          return hd2Rule(HD7_ID, { kb: 'KB-0080' }) && !list.some((x) => x && x.name === 'Weather Now Tab')
            && hd2Did(HD7_ID, 'extension-removed', (a) => a.extension === 'Weather Now Tab');
        },
      },
      {
        route: '#/helpdesk/ticket', target: '[data-hd-choice-card], .hd-chat',
        title: 'Answer the Admin Password Request',
        instruction: 'While you work, Leah asks in the chat to type the admin password for FreeVideoConverter.exe. She downloaded it for a campaign video. Search <strong>admin</strong> in the knowledge search and open <strong>KB-0058</strong>. Then, on her ticket, under <strong>Choose your response</strong>, pick your answer.',
        body: 'Why: this is KB-0058 in practice. Never type an admin password into a user’s installer. Success looks like: you decline, and you open a software request.',
        waitLabel: 'Next Step: Admin Password Declined',
        check: () => hd2Rule(HD7_ID, { kb: 'KB-0058' }) && hd2Did(HD7_ID, 'software-request-opened'),
      },
      {
        route: '#/helpdesk/windows', target: '[data-hd-tools="onedrive"], [data-hd-onedrive]',
        title: 'Fix the OneDrive Red X',
        instruction: 'On NS-WS-0233’s desktop, click the <strong>OneDrive</strong> cloud icon and open <strong>View sync problems</strong>. Read the cause. Rename the file <code>Budget: Q4?.xlsx</code> to <code>Budget - Q4.xlsx</code>. Then open <strong>OneDrive on the web</strong> and find the file.',
        body: 'Why: fix the cause of a red X. Her file was always safe on the computer. Never unlink OneDrive or delete the file first. Success looks like: a green tick, and the file is on OneDrive on the web.',
        waitLabel: 'Next Step: File Renamed, and Found on the Web',
        check: () => {
          const m = hd2Machine(HD7_PC);
          const od = m && m.oneDrive && typeof m.oneDrive === 'object' ? m.oneDrive : null;
          return hd2Did(HD7_ID, 'onedrive-renamed') && Boolean(od) && od.linked !== false
            && typeof hdWinOneDriveProblems === 'function' && hdWinOneDriveProblems(od).length === 0
            && hd2Rule(HD7_ID, { seen: 'onedrive:web', computer: HD7_PC, after: 'onedrive-renamed' });
        },
      },
      {
        route: '#/helpdesk/ticket', target: '#hd-note-input, #hd-resolution-code',
        title: 'Write the Note and Resolve It',
        instruction: 'Write a <strong>work note</strong> with the lines Reported:, Tried: and Result:. Name each part of the check: the install and removal, the 7-Zip update, the Teams repair, protection and the scan, the extension, the admin password request and the OneDrive rename. Set the resolution code to <strong>Solution provided</strong> and resolve the ticket.',
        body: 'Why: the note is the evidence trail for the next technician. Success looks like: the checker finds each part in your note, and the ticket is Resolved.',
        waitLabel: 'Next Step: Noted and Resolved',
        check: () => hd2Rule(HD7_ID, { note: true }) && hd7NoteHasEvidence()
          && hd2Rule(HD7_ID, { code: 'Solution provided' }) && hd2Rule(HD7_ID, { status: 'Resolved' }),
      },
      ...(HD7_PARTS ? [...HD7_B_STEPS, ...HD7_C_STEPS] : []),
      {
        title: 'Finish the Lab',
        instruction: `${HD7_PARTS ? 'All three tickets' : 'Ticket'} worked. Press <strong>Finish</strong> to send your work to your course page.`,
        body: 'Your triage, commands, screens and note count once your course page confirms it saved them. There is no score.',
        finish: { label: 'Finish', href: itsPortalUrl('#/program/it-support/module/6', 'hd-m07') },
      },
    ],
  });

  /* ---------------------------------------------------------- hd-m05 ---- */
  /* Module 7 (key its-05) Lab 7.17, the morning server check on HD-2189 (coached
   * set its-05-guided). Feedback only, no points. Every check reads saved state
   * (the shift's server and directory screens, the command history, the two
   * tickets), never a tick box, so a step done early passes when it comes up.
   * The four typed lines (gpresult /r, gpupdate /force, Get-Service on
   * NS-PRINT01 and Test-NetConnection on NS-FILE01) pass from the command
   * history, in any letter case, with extra valid options. Every other step
   * passes from its screen or from its optional command, which earn the same
   * evidence key. The old HD-2108 and HD-2117 coach is gone; a saved run of it
   * starts fresh. */
  const HD5_ID = 'HD-2189';
  const HD5_RAISED = 'HD-2190';
  const HD5_PC = 'NS-LT-0215';
  // The shift's evidence list, filled by the screens and by the typed lines.
  const hd5Seen = (key) => typeof hdState !== 'undefined' && Boolean(hdState) && Array.isArray(hdState.serverSeen) && hdState.serverSeen.includes(key);
  const hd5Log = () => (typeof hdState !== 'undefined' && hdState && Array.isArray(hdState.practiceLog) ? hdState.practiceLog : []);
  // A result that means the console did not run the line (outside the training
  // shell, a misspelling, a refused option or an unknown service or computer).
  const HD5_REFUSED = /^the term |^misspelled|^error:|^no (service|computer|share)\b|^path not found$|^no folder$|^(get-service|test-netconnection|get-winevent|get-ad\w+) :/i;
  const hd5Typed = (test) => hd5Log().some((e) => e && e.type === 'command_run' && !HD5_REFUSED.test(String(e.result || '').trim())
    && test(String(e.command || '').trim().replace(/\s+/g, ' '), e));
  // gpresult /r on NS-LT-0215: typed on that laptop, or aimed at it with /s.
  // A /s on another computer never counts, whichever laptop is open.
  const hd5Gpresult = (cmd, e) => {
    if (!/^gpresult(\.exe)?\s/i.test(cmd) || !/(^|\s)\/r(\s|$)/i.test(cmd)) return false;
    const named = /\/s\s+("[^"]*"|'[^']*'|\S+)/i.exec(cmd);
    const target = named ? named[1].replace(/^["']|["']$/g, '') : String(e.computer || '');
    return target.toLowerCase() === HD5_PC.toLowerCase();
  };
  const hd5Gpupdate = (cmd, e) => /^gpupdate \/force$/i.test(cmd) && e.computer === HD5_PC;
  const hd5Spooler = (cmd) => /^get-service\b/i.test(cmd) && /-computername\s+["']?ns-print01\b/i.test(cmd) && /(^|\s)["']?spooler["']?(\s|$)/i.test(cmd);
  const hd5Port445 = (cmd) => /^test-netconnection\b/i.test(cmd) && /\bns-file01\b/i.test(cmd) && /-port\s+445\b/i.test(cmd);
  // Step 17: HD-2190 as the student raised and filled it in.
  const hd5RaisedDone = () => {
    const t = hd2Ticket(HD5_RAISED);
    if (!t || t.raisedFrom !== HD5_ID || typeof hdConsoleState !== 'function') return false;
    const r = hdConsoleState(t).rewrite;
    return Boolean(r) && /guest/i.test(String(r.short || '')) && /95/.test(String(r.short || '')) && Array.isArray(r.missing) && r.missing.length === 0
      && String(t.impact) === '2' && String(t.urgency) === '2' && t.priority === 'P3' && t.assignmentGroup === 'Server & Identity'
      && hd2Rule(HD5_RAISED, { note: true });
  };
  // Step 18: the one complete note on HD-2189 points at HD-2190.
  const hd5NoteNamesRaised = () => {
    const t = hd2Ticket(HD5_ID);
    const note = t && typeof hdConsoleCompleteNote === 'function' ? hdConsoleCompleteNote(t) : null;
    return Boolean(note) && /HD-2190|INC0010501/i.test(String(note.text || ''));
  };
  hd2ForgetStale('hd-m05', ['its-05-guided', 'its-05-guided-abcd']);

  /* Module 7 Parts B, C and D (added 2026-12-29), only with parts=2: a travel
   * check (HD-2324), a change request (HD-2325) and the Training Domain. Every
   * check reads saved state, so a step done early passes when it comes up. A
   * part's letter is saved (hdFinishPart) when its last step passes; the
   * Training Domain saves D itself. */
  // A block of its own: Module 6's section above also uses HD7_ names.
  {
  const HD7_PARTS = typeof HD_PARTS !== 'undefined' && HD_PARTS.on;
  const HD7_B = 'HD-2324';
  const HD7_C = 'HD-2325';
  const HD7_LAPTOP = 'NS-LT-0476';
  const hd7LaptopSeen = (...keys) => { const m = hd2Machine(HD7_LAPTOP); return Boolean(m && Array.isArray(m.seen)) && keys.every((key) => m.seen.includes(key)); };
  const hd7Typed = (pattern) => hd2Typed(HD7_LAPTOP, pattern);
  const hd7Did = (action, test) => hd2Did(HD7_B, action, test);
  const hd7Change = () => { const t = hd2Ticket(HD7_C); return (t && t.request && t.request.change) || { values: {} }; };
  const hd7Value = (id) => String((hd7Change().values || {})[id] || '').trim();
  // Text the change form itself would accept: not blank, "none" or "n/a".
  const hd7Written = (id) => { const v = hd7Value(id); return v !== '' && !/^(none|n\/?a|no|nothing|-)\.?$/i.test(v); };
  const hd7NoteHasNeeds = (id) => {
    const t = hd2Ticket(id);
    const needs = t && typeof hdConsole === 'function' && hdConsole(t).notes && hdConsole(t).notes.needs ? hdConsole(t).notes.needs : [];
    const note = t && typeof hdConsoleCompleteNote === 'function' ? hdConsoleCompleteNote(t) : null;
    return Boolean(note) && needs.every((item) => new RegExp(item.pattern, 'i').test(note.text));
  };
  const hd7Part = (letter, done) => {
    if (done && typeof hdFinishPart === 'function' && !(hdState.labParts || []).includes(letter)) { hdFinishPart(letter); hdSave(); }
    return done;
  };
  const hd7Step = (route, target, title, instruction, why, success, waitLabel, check) => ({ route, target, title, instruction, body: `Why: ${why} Success looks like: ${success}`, waitLabel: `Next Step: ${waitLabel}`, check });
  const hd7Command = (line) => ` <details><summary>Show me the command</summary><code>${line}</code></details>`;
  const hd7Desk = (screen) => ['#/helpdesk/windows', `[data-hd-tools="${screen}"], .hd-settings-view`];
  const HD7_PS = ['#/helpdesk/powershell', '#hd-ps-input'];
  const HD7_FORM = ['#/helpdesk/ticket', '[data-hd-change-form], [data-hd-change-field]'];

  const HD7_B_STEPS = !HD7_PARTS ? [] : [
    hd7Step('#/helpdesk/tickets', 'select[data-hd-field="category"], [data-hd-machines]', 'Part B: Travel Readiness for an Auditor’s Laptop',
      'Open Marguerite Oyelaran’s ticket (INC0010609). Set <strong>Category</strong> Hardware › Laptop, <strong>Configuration item</strong> NS-LT-0476, <strong>Impact</strong> 3 and <strong>Urgency</strong> 2, and assign it to yourself. Marguerite is on a remote session and stays at the keyboard.',
      'One person, with five days before she leaves.', 'P4, assigned to you.', 'Triaged and Assigned',
      () => { const t = hd2Ticket(HD7_B); return hd2Triaged(HD7_B, 'Hardware', 'Laptop', HD7_LAPTOP, 'P4') && Boolean(t) && t.assignedTechnician === 'Riley Morgan'; }),
    hd7Step('#/helpdesk/ticket', '[data-hd-machines], #hd-ps-input', 'Check You Are on the Right Laptop',
      `Open <strong>NS-LT-0476</strong> from the ticket, then open PowerShell. Check the computer’s name.${hd7Command('hostname')}`,
      'Prove you are on the right laptop.', 'NS-LT-0476.', 'Computer Name Checked',
      () => hd7Typed(/^hostname(\.exe)?$/i)),
    hd7Step(...HD7_PS, 'See Which Kind of Account She Uses',
      `Check which account is signed in.${hd7Command('whoami')}`,
      'The kind of account decides what she can change.', 'northstar\\moyelaran: a domain account.', 'Account Checked',
      () => hd7Typed(/^whoami(\.exe)?$/i)),
    hd7Step(...hd7Desk('local-users'), 'Read the Local Groups',
      'Open <strong>Local Users and Groups</strong>. Read the members of <strong>Administrators</strong> and <strong>Power Users</strong> under Groups, then read <strong>Guest</strong> under Users.',
      'A traveling laptop should give its user no more than the work needs.', 'she is in neither group. Power Users is empty. Guest is disabled.', 'Local Accounts Read',
      () => hd7LaptopSeen('local-users', 'local-users:groups')),
    hd7Step(...hd7Desk('sign-in-options'), 'Set Up Her Fingerprint',
      'Open <strong>Settings › Accounts › Sign-in options</strong>. A PIN is already set. Ask her to set up <strong>Fingerprint recognition (Windows Hello)</strong> and touch the reader. Read the line under <strong>Facial recognition</strong>.',
      'A fingerprint is quicker than a password in a public place. The PIN is the fallback. She enrolls: you never do it for her.', 'Fingerprint: set up. Facial recognition: “This option is currently unavailable”.', 'Fingerprint Set Up',
      () => hd7Did('fingerprint-enrolled')),
    hd7Step(...hd7Desk('bitlocker'), 'Approve the BitLocker Prompt',
      'Open <strong>Control Panel › BitLocker Drive Encryption</strong> and choose to manage it. A User Account Control prompt asks for an administrator. Read the program and the publisher, then approve it with the support account.',
      'She is a standard user, so she cannot approve it. You started it, and it is signed.', 'Publisher: Microsoft Windows, verified. The window opens.', 'BitLocker Open',
      () => hd7Did('uac-approved', (a) => a.what === 'bitlocker')),
    hd7Step('#/helpdesk/active-directory', '[data-hd-ad-computers], [data-hd-ad-computer-pane], [data-hd-bitlocker]', 'Match the Recovery Key ID',
      'Read drive C: on the BitLocker screen. Then open <strong>Active Directory › Computers › NS-LT-0476 › BitLocker Recovery</strong> and match the Key ID. Don’t read the key.',
      'If she is locked out abroad, the key must already be on file.', 'C: BitLocker on. The Key ID matches.', 'Key ID Matched',
      () => hd7LaptopSeen('bitlocker', 'ad-bitlocker')),
    hd7Step(...hd7Desk('bitlocker'), 'Encrypt the USB Drive',
      'Under <strong>BitLocker To Go</strong>, turn on BitLocker for drive <strong>E:</strong>. Ask her to type a password. Save the recovery key to <strong>Active Directory</strong>.',
      'The files on the USB drive are the easiest thing to lose. The password is hers.', 'E: BitLocker on. The key is stored in Active Directory.', 'E: Encrypted, Key Saved',
      () => hd7Did('bitlocker-to-go-on') && hd7Did('bitlocker-key-backed-up', (a) => a.where === 'Active Directory')),
    hd7Step(...hd7Desk('windows-security'), 'Turn Real-time Protection On',
      'Open <strong>Windows Security › Virus &amp; threat protection › Manage settings</strong>. Real-time protection is Off. Turn it on.',
      'Nothing checks new files while it is off. The screen says the support account switched it off at 08:50 today, during an install.', 'Real-time protection: On.', 'Real-time Protection On',
      () => hd7Did('realtime-protection-on')),
    hd7Step(...hd7Desk('windows-security'), 'Update Protection and Scan',
      'Open <strong>Protection updates</strong> and choose <strong>Check for updates</strong>. Then run a <strong>Quick scan</strong>.',
      'Definitions six days old miss six days of new malware.', '“Last update: today”. The scan finds 0 threats.', 'Updated and Scanned',
      () => hd7Did('definitions-updated') && hd7Did('quick-scan')),
    hd7Step(...hd7Desk('firewall'), 'Read the Firewall',
      'Open <strong>Firewall &amp; network protection</strong>. Read the three profiles, then <strong>Allowed apps</strong>, then <strong>Advanced settings › Inbound Rules</strong>. Change nothing.',
      'Hotel Wi-Fi uses the Public profile, so it must be on.', 'Domain, Private and Public: On. No unknown app and no unexpected port rule.', 'Firewall Read',
      () => hd7LaptopSeen('firewall', 'firewall:apps', 'firewall:rules')),
    hd7Step(...hd7Desk('file-properties'), 'Let Her Save the Checklist',
      'Open <strong>File Explorer</strong>, then <strong>Audit-Checklist.xlsx › Properties › General</strong>. Untick <strong>Read-only</strong> and choose OK. Ask her to save it.',
      'Her permissions allow changes. The attribute was stopping them.', 'she saves with the same name.', 'Read-only Cleared',
      () => hd7Did('file-attribute-cleared', (a) => a.file === 'Audit-Checklist.xlsx')),
    hd7Step(...hd7Desk('file-history'), 'Run a Backup Now',
      'Open <strong>Control Panel › File History</strong>. The last copy ran nine days ago. Choose <strong>Run now</strong>.',
      'Nine days without a copy means nine days of work can be lost.', '“Files last copied: today”.', 'Backup Run',
      () => hd7Did('file-history-run')),
    hd7Step(...hd7Desk('file-history'), 'Test a Restore',
      'Choose <strong>Restore personal files</strong>. Pick today’s copy of <code>Fieldwork-Plan.docx</code>, choose <strong>Restore to</strong>, and pick <code>Documents\\Restore-Test</code>. Open the restored file.',
      'A backup is proved only by a restore. Another location leaves her current file alone.', 'the restored file opens.', 'Restore Tested',
      () => hd7Did('file-restored', (a) => a.file === 'Fieldwork-Plan.docx' && !a.inPlace && a.where === 'Documents\\Restore-Test' && a.version !== '9 days ago')
        && hd7Did('file-opened', (a) => a.file === 'Fieldwork-Plan.docx' && a.where === 'Documents\\Restore-Test')),
    {
      route: '#/helpdesk/windows', target: '[data-hd-tools="onedrive"], [data-hd-tools="file-history"], .hd-settings-view', title: 'Count the Copies',
      instruction: 'Count the copies of her Documents: which are on-site, and which is off-site? Read <strong>File History</strong> and <strong>OneDrive</strong>.',
      body: 'Why: check it against the 3-2-1 rule. Success looks like: three copies: the laptop, NS-FILE01 (on-site), OneDrive (off-site).',
      continueLabel: 'I counted the copies',
    },
    hd7Step(...HD7_PS, 'Prove Company Policy Reaches the Laptop',
      `Ask the laptop which policies reached it.${hd7Command('gpresult /r')}`,
      'Prove that company policy reaches this laptop before it leaves.', 'Workstation Security Baseline is under Applied Group Policy Objects.', 'Policy Checked',
      () => hd7Typed(/^gpresult(\.exe)?\s+\/r$/i) && hd5Seen('gp-results:NS-LT-0476')),
    hd7Step('#/helpdesk/tickets', 'tr[onclick*="HD-2324"], #hd-note-input, .hd-comments, #hd-resolution-code', 'Note It and Resolve',
      'Write the <strong>work note</strong> (Reported:, Tried:, Result:) and the <strong>customer note</strong>. Resolve with Resolution code <strong>Solution provided</strong>.',
      'The next technician may be helping her from another time zone.', 'the checker finds the encryption, the protection and the restore test in the note.', 'Noted and Resolved',
      () => hd7Part('B', hd2Rule(HD7_B, { note: true }) && hd7NoteHasNeeds(HD7_B) && hd2Rule(HD7_B, { comment: true })
        && hd2Rule(HD7_B, { code: 'Solution provided' }) && hd2Rule(HD7_B, { status: 'Resolved' }))),
  ];

  const HD7_C_STEPS = !HD7_PARTS ? [] : [
    hd7Step('#/helpdesk/tickets', 'select[data-hd-field="category"], [data-hd-change-form]', 'Part C: A Change Request, Start to Finish',
      'Open Ben Ortiz’s ticket (INC0010610). Set <strong>Category</strong> Hardware › Network device, <strong>Configuration item</strong> NS-DHCP01, <strong>Impact</strong> 3 and <strong>Urgency</strong> 3. Convert the ticket to the catalog item <strong>Network device reservation</strong>.',
      'Planned work with nobody waiting. The request form is where a change starts.', 'P5, and the change form opens.', 'Triaged and Converted',
      () => hd2Triaged(HD7_C, 'Hardware', 'Network device', 'NS-DHCP01', 'P5') && hd2Rule(HD7_C, { requestItem: 'Network device reservation' })),
    hd7Step(...HD7_FORM, 'Set the Change Type',
      'Open <strong>KB-0149</strong>, then set <strong>Change type</strong> on the form.',
      'The article is the written process. It says which kind of change this is.', 'the Change type matches the article.', 'Change Type Set',
      () => hd2Rule(HD7_C, { kb: 'KB-0149' }) && hd7Value('type') === 'Standard'),
    hd7Step(...HD7_FORM, 'Write the Purpose and Scope',
      'Write the <strong>Purpose</strong> and the <strong>Scope</strong>.',
      'Purpose is why. Scope is how much.', 'for example, “The shipping system prints to this printer by address.” and “One new printer on the Warehouse network”.', 'Purpose and Scope Written',
      () => hd7Written('purpose') && hd7Written('scope')),
    hd7Step(...HD7_FORM, 'Say What It Affects',
      'Choose the <strong>Affected systems</strong> and the <strong>Impact of the change</strong>.',
      'Anyone who looks after them needs to know.', 'the two systems that change, and no outage.', 'Systems and Impact Chosen',
      () => hd7Value('systems') === 'NS-DHCP01 and the DNS zone' && hd7Value('impact') === 'No outage'),
    hd7Step('#/helpdesk/ticket', '[data-hd-change-calendar-open], [data-hd-change-field="date"]', 'Choose the Window',
      'Open the <strong>change calendar</strong>. Monday, August 31, is inside the change freeze. Choose the next maintenance window.',
      'No planned change is made in a freeze, routine ones included.', 'a maintenance window that is open and outside the freeze.', 'Window Chosen',
      () => hd5Seen('change-calendar') && hd7Value('date') === 'Thursday, August 20, 22:00 to 22:10'),
    hd7Step(...HD7_FORM, 'Set the Risk',
      'Set the <strong>Risk level</strong> and choose the reason.',
      'Someone will ask what could go wrong.', 'the risk level and a reason that fits it.', 'Risk Set',
      () => hd7Value('risk') === 'Low' && hd7Value('reason') === 'Easy to undo. No existing device is touched.'),
    hd7Step(...HD7_FORM, 'Plan the Way Back',
      'Write the <strong>Rollback plan</strong>. Read the <strong>Backup plan</strong>.',
      'The rollback says how to go back. The backup is what you go back to.', 'your plan undoes what the change adds. The backup plan reads “The scope is exported first”.', 'Rollback Written',
      () => hd7Written('rollback')),
    {
      route: '#/helpdesk/ticket', target: '[data-hd-change-form]', title: 'Read the Testing Line',
      instruction: 'Read the <strong>Sandbox testing</strong> line on the form.',
      body: 'Why: the steps were tried where a mistake hurts nobody. Success looks like: “Tested as a template when it was approved”.',
      continueLabel: 'I read it',
    },
    hd7Step(...HD7_FORM, 'Name the People',
      'Fill in <strong>Requested by</strong>, <strong>Carried out by</strong> and <strong>Who answers calls</strong>.',
      'Three questions: who asked, who does it, who answers calls.', 'the requester, the team that owns the server, and the team that takes the calls.', 'People Named',
      () => hd7Value('requester') === 'Ben Ortiz' && hd7Value('implementer') === 'Server & Identity' && hd7Value('calls') === 'The Service Desk'),
    hd7Step(...HD7_FORM, 'Send It for Peer Review',
      'Send the form for <strong>peer review</strong>. Read the comment, fix the gap, and send it back.',
      'A reviewer catches what the writer missed. A reservation needs the printer’s hardware address.', 'Peer review: Passed.', 'Review Passed',
      () => hd7Change().review === 'passed'),
    hd7Step(...HD7_FORM, 'Submit the Change',
      '<strong>Submit</strong> the change, and read the approval line.',
      'A standard change was approved ahead of time.', '“Pre-approved (standard change)”. State: Scheduled.', 'Change Scheduled',
      () => ['Scheduled', 'Implemented', 'Closed'].includes(hd7Change().state)),
    // Starts on the ticket: the DNS screen records its records as it draws, so
    // the coach opening it would pass the step by itself.
    hd7Step('#/helpdesk/ticket', '[data-hd-change-step], [data-hd-dhcp-scopes], [data-hd-dns-zone], a[href="#/helpdesk/dns"]', 'Prove It Was Done',
      'Choose <strong>Next Day</strong>. Read the implementation record. Then open <strong>DHCP › Warehouse</strong> and <strong>DNS</strong>, and find the new entries.',
      '“Completed” is a claim. The two screens are the proof.', 'a reservation for NS-WH-LABEL03, and an A record with the same address.', 'Both Screens Checked',
      () => ['Implemented', 'Closed'].includes(hd7Change().state) && hd5Seen('dns-record:ns-wh-label03:A')
        // Read with HD-2325 open: Part A's own look at the scope doesn't count.
        && hd2Rule(HD7_C, { serverSeen: 'dhcp-scope:Warehouse' })),
    hd7Step('#/helpdesk/ticket', '[data-hd-change-step], [data-hd-change-form], #hd-note-input, .hd-comments', 'Have the User Test It, Then Close',
      'Call Ben. Ask him to print a test label from the shipping system. Record his answer, write the <strong>work note</strong> and the <strong>customer note</strong>, and close the change.',
      'End-user acceptance: it has to work for the people who use it.', '“It printed first time.” State: Closed.', 'Tested, Noted and Closed',
      () => hd7Part('C', hd7Change().state === 'Closed' && hd2Rule(HD7_C, { note: true }) && hd2Rule(HD7_C, { comment: true }))),
  ];

  // The Training Domain (Part D) has no ticket. Its own screen holds the
  // set-up card and the stop lines; these steps follow its D1 to D11.
  const HD7_D_STEPS = !HD7_PARTS || typeof HD_TRAINING === 'undefined' ? [] : [
    ['Part D: Join the PC to the Domain', 'On TRAIN-PC01, open <strong>Settings › System › About › Domain or workgroup</strong>. Choose Change, pick Domain, type <code>training.example</code>, approve with the training account and restart.', 'Joining makes the PC a member. It also creates its computer object.', '“Welcome to the training.example domain”.', 'PC Joined'],
    ['Move the PC to Its OU', 'Open <strong>Active Directory › Computers</strong>. TRAIN-PC01 is in <code>CN=Computers</code>. Move it to the OU where it belongs.', 'No OU’s policies reach the default container.', 'TRAIN-PC01 is listed in OU=Reception PCs.', 'PC Moved'],
    ['Ask for Policy and Prove It Arrived', `On TRAIN-PC01, ask for the policy now, then check which policies reached it.${hd7Command('gpupdate /force')}${hd7Command('gpresult /r')}`, 'Ask for the policy now, then prove that it arrived.', '“Reception Lock Screen” is under Applied Group Policy Objects.', 'Policy Arrived'],
    ['Give Pat Access', 'Open <strong>Users › Pat Sample › Member Of › Add</strong>. Choose the right group from three.', 'A group gives access. The OU does not.', 'the Reception files group is listed.', 'Group Added'],
    ['Set the Logon Script', 'On Pat’s <strong>Profile</strong> tab, set <strong>Logon script</strong> to <code>reception-drives.bat</code>.', 'It runs at every sign-in and maps the R: drive.', 'the field shows the script’s name.', 'Script Set'],
    ['Give Pat a Home Folder', 'On the same tab, under <strong>Home folder</strong>, choose Connect, pick H:, and type <code>\\\\TRAIN-FILE01\\Home\\%username%</code>.', '<code>%username%</code> becomes <code>psample</code>, so one line works for everyone.', 'the path changes to <code>\\\\TRAIN-FILE01\\Home\\psample</code>.', 'Home Folder Set'],
    ['Keep Documents on the Server', 'Open <strong>Group Policy › Reception Folders › Edit</strong>. Go to User Configuration › Policies › Windows Settings › Folder Redirection. Open Documents’ properties, choose Basic, then “Create a folder for each user under the root path”, and type <code>\\\\TRAIN-FILE01\\Redirected$</code>.', 'Pat’s documents follow Pat to any PC, and they are backed up with the server.', 'Documents: redirected. The policy is linked to OU=Reception Users, where Pat’s account is.', 'Documents Redirected'],
    ['See It From Pat’s Side', `Sign in to TRAIN-PC01 as Pat. Open <strong>File Explorer</strong>, then <strong>Documents › Properties › Location</strong>. Check which account is signed in.${hd7Command('whoami')}`, 'See your set-up from the user’s side.', 'R: and H: are there. Location shows <code>\\\\TRAIN-FILE01\\Redirected$\\psample\\Documents</code>. <code>whoami</code> shows <code>training\\psample</code>.', 'Checked as Pat'],
    ['Make Two Local Accounts', 'Sign back in as the training account. Open <strong>Local Users and Groups</strong>. Make <code>kiosk</code> (Users) and <code>bench-admin</code> (Users and Administrators). Read Guest and Power Users.', 'The group makes the difference, not the name.', 'two accounts, one in Administrators. Guest is disabled. Power Users is empty.', 'Accounts Made'],
    ['Open One Port', 'Open <strong>Windows Security › Firewall &amp; network protection › Advanced settings › Inbound Rules › New Rule</strong>. Choose Port, TCP, Specific local ports <code>8080</code>, Allow the connection, Domain profile only. Name it “Training TCP 8080”.', 'A port rule opens a number for <em>any</em> program that listens on it. One profile keeps the opening small.', 'the rule is listed, Enabled: Yes, Profile: Domain.', 'Rule Added'],
    ['Close It Again, Then Finish', 'Disable the rule, then choose <strong>Finish</strong> on the training screen.', 'An opening nobody uses is an opening for someone else.', 'Enabled: No.', 'Training Finished'],
  ].map(([title, instruction, why, success, waitLabel], index) => hd7Step('#/helpdesk/training-domain', '[data-hd-td-do], [data-hd-td-tab]', title, instruction, why, success, waitLabel,
    () => typeof hdTrainingStepDone === 'function' && hdTrainingStepDone(`D${index + 1}`)));

  MODULE_COACHES.push({
    id: 'hd-m05', module: 7, name: 'Guided Lab: the morning server check', role: 'Tier 1 Help Desk Technician',
    summary: 'It is Wednesday, 08:00, and the daily server check is yours. Read the servers, their services and logs, the change log, a file share’s permissions, Active Directory, Group Policy, DNS and DHCP. You change nothing. When you find something that another team owns, you raise a ticket for it and hand it on. Feedback only, no score.',
    completionToken: 'hd-m05', home: '#/helpdesk/tickets',
    resetState: () => {
      if (typeof hdUseTicketSet === 'function') hdUseTicketSet(HD7_PARTS ? 'its-05-guided-abcd' : 'its-05-guided');
      if (typeof hdState !== 'undefined' && hdState) {
        // With parts=2 the tickets load in a random order, so open the one
        // step 1 names. Saved here, as a reload reads the save.
        hdState.selectedTicketId = HD7_PARTS ? HD5_ID : null;
        if (HD7_PARTS && typeof hdSave === 'function') hdSave();
      }
    },
    allow: ['#/helpdesk/dashboard', '#/helpdesk/tickets', '#/helpdesk/ticket', '#/helpdesk/windows', '#/helpdesk/powershell', '#/helpdesk/server-manager',
      '#/helpdesk/server-services', '#/helpdesk/server-events', '#/helpdesk/file-server', '#/helpdesk/change-log', '#/helpdesk/active-directory',
      '#/helpdesk/group-policy', '#/helpdesk/dns', '#/helpdesk/dhcp', '#/helpdesk/knowledge-base',
      ...(HD7_PARTS ? ['local-users', 'sign-in-options', 'bitlocker', 'windows-security', 'firewall', 'file-properties', 'file-history', 'onedrive', 'software-catalog', 'event-viewer', 'remote-support', 'training-domain'].map((route) => `#/helpdesk/${route}`) : [])],
    steps: [
      {
        route: '#/helpdesk/ticket', target: 'select[data-hd-field="category"], [data-hd-machines]',
        title: 'Triage the Morning Check',
        instruction: 'Open <strong>Morning server check — Wednesday</strong> (INC0010500). Set <strong>Category</strong> Server › Scheduled check, <strong>Configuration item</strong> NS-DC01, <strong>Impact</strong> 3 and <strong>Urgency</strong> 3. Assign it to yourself. The contact type is already Self-service.',
        body: 'Why: planned work is still work, and it is still triaged. This is your first P5. Everything in this lab is read-only. The only record you create is INC0010501. Success looks like: the priority calculates P5 Planning, the ticket is yours, and the SLA bar shows a 2-business-day respond target.',
        waitLabel: 'Next Step: Triaged as P5',
        check: () => {
          const t = hd2Ticket(HD5_ID);
          return hd2Triaged(HD5_ID, 'Server', 'Scheduled check', 'NS-DC01', 'P5') && Boolean(t) && t.assignedTechnician === 'Riley Morgan';
        },
      },
      {
        route: '#/helpdesk/server-manager', target: '[data-hd-server-state], [data-hd-server-warnings]',
        title: 'Read All the Servers',
        instruction: 'Open <strong>Server Manager</strong> from the left menu. Read each server’s name, role and status. For each one, ask what breaks for users if it stops.',
        body: 'Why: before anything is wrong, learn what each server is responsible for. Success looks like: you can say what breaks if each one stops. Sign-ins and names (NS-DC01). New addresses (NS-DHCP01). Shared folders (NS-FILE01). Printing (NS-PRINT01). One application (NS-APP01). One warning tile is showing.',
        continueLabel: 'I can say what each one does',
      },
      {
        route: '#/helpdesk/server-manager', target: '[data-hd-server-state], [data-hd-server-detail]',
        title: 'Read the Roles on NS-DC01',
        instruction: 'In Server Manager, open <strong>NS-DC01</strong> with its <strong>Open</strong> button. Read the <strong>AD DS</strong> and <strong>DNS Server</strong> roles. The same check in PowerShell (optional): <code>Get-Service -ComputerName NS-DC01</code>',
        body: 'Why: a domain controller is a server running AD DS, and Active Directory can’t work without DNS. Success looks like: both services show Running, started automatically.',
        waitLabel: 'Next Step: AD DS and DNS Read',
        check: () => hd5Seen('server:NS-DC01') || hd5Seen('services:NS-DC01'),
      },
      {
        route: '#/helpdesk/server-manager', target: '[data-hd-server-state], [data-hd-server-tool="services"], [data-hd-services]',
        title: 'Find the Service Account on NS-APP01',
        instruction: 'Open <strong>NS-APP01</strong>, then its <strong>Services</strong> button. Find <strong>Purchasing Service</strong> and read its <strong>Log On As</strong> column.',
        body: 'Why: some services sign in as a service account, an account made for a program rather than a person. When that account’s password expires or is locked, the service won’t start. Success looks like: you can name the service (Purchasing Service), its state (Running) and the account it runs as: <code>NORTHSTAR\\svc-purchasing</code>. When a ticket’s runbook allows it, a Stopped service shows one <strong>Start</strong> button. Nothing here is stopped, and there is never a Stop or Restart button.',
        waitLabel: 'Next Step: Purchasing Service Account Read',
        check: () => hd5Seen('service:NS-APP01:Purchasing'),
      },
      {
        route: '#/helpdesk/server-manager', target: '[data-hd-server-state], [data-hd-server-tool="logs"], [data-hd-server-logs]',
        title: 'Read the System Log on NS-FILE01',
        instruction: 'Open <strong>NS-FILE01</strong>, then its <strong>Event Logs</strong> button. Read this morning’s entries in the <strong>System</strong> log. The same check in PowerShell (optional): <code>Get-WinEvent -ComputerName NS-FILE01 -LogName System -MaxEvents 20</code>',
        body: 'Why: the System log is where a server says a service stopped or a disk is filling. Success looks like: nothing but Information events overnight. Learn to recognize three IDs. <strong>7031</strong> and <strong>7034</strong> mean a service stopped unexpectedly. <strong>7038</strong> means a service account couldn’t sign in. <strong>2013</strong> means a disk is at or near capacity. You only read them. You restart nothing. In Server Manager, NS-FILE01 also lists its volumes with their free space.',
        waitLabel: 'Next Step: System Log Read',
        check: () => hd5Seen('server-log:NS-FILE01:system'),
      },
      {
        route: '#/helpdesk/change-log', target: '[data-hd-change-log], [data-hd-change-detail]',
        title: 'Read CHG-7801 in the Change Log',
        instruction: 'Open the <strong>Change Log</strong> (the button on Server Manager). Open <strong>CHG-7801</strong>.',
        body: 'Why: a change that lines up with a symptom is the fastest evidence you’ll ever find. A change with no symptom is just as worth knowing. Success looks like: CHG-7801 was last night at 22:40, “Add DNS A record for timeclock-02”, by J. Keller, Completed. The <strong>Plan</strong> tab shows risk level Low and the rollback plan, “Delete the timeclock-02 A record”. Nothing this morning relates to it.',
        waitLabel: 'Next Step: CHG-7801 Opened',
        check: () => hd5Seen('change:CHG-7801'),
      },
      {
        route: '#/helpdesk/file-server', target: '[data-hd-shares], [data-hd-share-detail]',
        title: 'Read the Two Permission Layers on the HR Share',
        instruction: 'Open <strong>File Server</strong>. Open the <strong>HR</strong> share, <code>\\\\NS-FILE01\\HR</code>. Read <strong>Share permissions</strong>, then <strong>Security (NTFS)</strong>.',
        body: 'Why: two layers apply to every share, and they are set in different places. Success looks like: Share: GG-HR-Users · Change. NTFS: GG-HR-Readers · Read, and GG-HR-Contributors · Modify.',
        waitLabel: 'Next Step: Share and NTFS Permissions Read',
        check: () => hd5Seen('file-share:NS-FILE01:HR:share') && hd5Seen('file-share:NS-FILE01:HR:ntfs'),
      },
      {
        route: '#/helpdesk/file-server', target: '[data-hd-effective-user], [data-hd-effective-access]',
        title: 'Read What Priya Shah Can Do',
        instruction: 'On the same share, open <strong>Effective access</strong> and choose <strong>Priya Shah</strong>.',
        body: 'Why: this is the answer to “what can she actually do?” Success looks like: Read. She is in GG-HR-Readers, and a user gets the more restrictive of the two layers. Nothing here is broken. It is designed this way.',
        waitLabel: 'Next Step: Effective Access Read',
        check: () => hd5Seen('effective-access:NS-FILE01:HR:u-1004'),
      },
      {
        route: '#/helpdesk/active-directory', target: '[data-hd-ad-groups], [data-hd-group-members]',
        title: 'List the Members of GG-HR-Contributors',
        instruction: 'Open <strong>Active Directory › Groups</strong>. Open <strong>GG-HR-Contributors</strong> with its <strong>Members</strong> button. The same check in PowerShell (optional): <code>Get-ADGroupMember GG-HR-Contributors</code>',
        body: 'Why: permissions are given to groups, so “who can do this?” is always a group’s member list. Success looks like: four members are listed. You can say who gets Modify on the HR share, and why.',
        waitLabel: 'Next Step: Group Members Read',
        check: () => hd5Seen('ad-group:GG-HR-Contributors'),
      },
      {
        route: '#/helpdesk/active-directory', target: '[data-hd-ad-user], [data-hd-member-of]',
        title: 'Read Jordan Bell’s Account',
        instruction: 'Open <strong>Active Directory › Users</strong>. Click <strong>Jordan Bell</strong> to open his account. Read the account state and <strong>Member Of</strong>. Change nothing. The same check in PowerShell (optional): <code>Get-ADUser jbell -Properties MemberOf, LockedOut</code>',
        body: 'Why: reading an account is Tier 1’s daily work. Changing one comes next module. Success looks like: you can say whether he is locked, disabled or expired, and list his groups. His account shows Locked today. Unlocking an account is next module’s work, so you only read it here.',
        waitLabel: 'Next Step: Account and Groups Read',
        check: () => hd5Seen('ad-user:u-1005') && hd5Seen('ad-user-groups:u-1005'),
      },
      {
        route: '#/helpdesk/active-directory', target: '[data-hd-ad-computers], [data-hd-ad-computer-pane]',
        title: 'Find NS-LT-0215 and Read Its OU',
        instruction: 'Open <strong>Active Directory › Computers</strong>. Find <strong>NS-LT-0215</strong> by its name, then press its <strong>Open</strong> button. Read its <strong>OU</strong>. The same check in PowerShell (optional): <code>Get-ADComputer NS-LT-0215</code>',
        body: 'Why: where a computer object lives decides which policies reach it. Success looks like: <code>OU=Sales,OU=Workstations</code>. The laptop is in its department’s OU, where it should be.',
        waitLabel: 'Next Step: Computer and OU Read',
        check: () => hd5Seen('ad-computer:NS-LT-0215'),
      },
      {
        route: '#/helpdesk/ticket', target: '[data-hd-machines], #hd-ps-input',
        title: 'Check That Policy Reached the Laptop',
        instruction: 'Go back to INC0010500 and press <strong>Open NS-LT-0215</strong>, so PowerShell runs on that laptop. Then open <strong>PowerShell</strong> and ask the laptop which policies reached it. <details><summary>Show me the command</summary><code>gpresult /r</code></details>',
        body: 'Why: this is the one command that answers “did the policy actually reach this machine?” This step asks for the typed line. Running it on another laptop doesn’t count. Success looks like: Applied: Default Domain Policy and Workstation Security Baseline. Denied: nothing.',
        waitLabel: 'Next Step: Gpresult Run on NS-LT-0215',
        check: () => hd5Typed(hd5Gpresult) && hd5Seen('gp-results:NS-LT-0215'),
      },
      {
        route: '#/helpdesk/powershell', target: '#hd-ps-input, [data-hd-gp-results-card]',
        title: 'Re-apply Policy, Then Read the Result Again',
        instruction: 'In the same PowerShell window on NS-LT-0215, re-apply policy. Then open <strong>Group Policy › Results</strong> for NS-LT-0215 again. <details><summary>Show me the command</summary><code>gpupdate /force</code></details>',
        body: 'Why: re-applying policy and proving it applied is the check after any policy fix. Success looks like: the computer’s <strong>Last applied</strong> time moves, and the same two policies still apply. The GPO version numbers change only when someone edits a GPO.',
        waitLabel: 'Next Step: Policy Re-applied',
        check: () => hd5Typed(hd5Gpupdate) && hd5Seen('gpupdate:NS-LT-0215'),
      },
      {
        // Starts on the dashboard: the DNS screen records its records as it
        // draws, so the coach opening it would pass the step by itself.
        route: '#/helpdesk/dashboard', target: '[data-hd-dns-zone], a[href="#/helpdesk/dns"]',
        title: 'Read Four DNS Record Types',
        instruction: 'Open <strong>DNS</strong> from the left menu, then the <code>northstar.example</code> zone. Keep the filter on <strong>All</strong>. Find the <strong>A</strong> record for <code>files</code>, the <strong>CNAME</strong> for <code>purchasing</code>, the <strong>MX</strong> record and the <strong>TXT</strong> record.',
        body: 'Why: four record types, four jobs. You’ll be asked to read these, never to create them. Success looks like: <code>files</code> → 10.20.0.30. <code>purchasing</code> → <code>ns-app01.northstar.example</code>. MX → <code>mail.northstar.example</code>. The TXT record begins <code>v=spf1</code>. The new <code>timeclock-02</code> A record from CHG-7801 is there too.',
        waitLabel: 'Next Step: Four Records Read',
        check: () => ['dns-record:files:A', 'dns-record:purchasing:CNAME', 'dns-record:@:MX', 'dns-record:@:TXT'].every(hd5Seen),
      },
      {
        route: '#/helpdesk/dhcp', target: '[data-hd-dhcp-scopes], [data-hd-dhcp-detail]',
        title: 'Read the Warehouse Scope',
        instruction: 'Open <strong>DHCP</strong> (NS-DHCP01). Open the <strong>Warehouse</strong> scope. Read the <strong>leases</strong>, the <strong>reservation</strong> on NS-WH-LABEL01, the <strong>exclusion</strong> range and the <strong>VLAN</strong>.',
        body: 'Why: scope, lease, reservation, exclusion and VLAN are the five words every DHCP ticket uses. Success looks like: 78% used, VLAN 30, one reservation, and an excluded range at the start of the scope.',
        waitLabel: 'Next Step: Warehouse Scope Read',
        check: () => hd5Seen('dhcp-scope:Warehouse'),
      },
      {
        route: '#/helpdesk/dhcp', target: '[data-hd-dhcp-scopes], #hd-ps-input',
        title: 'Read Guest Wi-Fi, Then Two Read-only Checks',
        instruction: 'Still in DHCP, open the <strong>Guest Wi-Fi</strong> scope and read it. Then, in PowerShell, check the Print Spooler service on NS-PRINT01, and test that NS-FILE01 answers on port 445. Both lines only read. Nothing changes on a server. <details><summary>Show me the command</summary><code>Get-Service -ComputerName NS-PRINT01 -Name Spooler</code> then <code>Test-NetConnection NS-FILE01 -Port 445</code></details>',
        body: 'Why: these are two read-only checks Tier 1 may run on any server, any day. Success looks like: Guest Wi-Fi is 95% used, 12 free of 221, status Warning. The Spooler is Running. The test shows <code>TcpTestSucceeded : True</code>.',
        waitLabel: 'Next Step: Guest Wi-Fi Read, Two Checks Run',
        check: () => hd5Seen('dhcp-scope:Guest Wi-Fi') && hd5Typed(hd5Spooler) && hd5Seen('service:NS-PRINT01:Spooler')
          && hd5Typed(hd5Port445) && hd5Seen('port:NS-FILE01:445'),
      },
      {
        route: '#/helpdesk/ticket', target: '[data-hd-raise-card], .hd-rewrite, select[data-hd-field="impact"], select[data-hd-field="urgency"], #hd-assignment-group, #hd-note-input',
        title: 'Raise INC0010501 for the Guest Wi-Fi Scope',
        instruction: 'On INC0010500, press <strong>Raise a Related Incident</strong>. Do this before you resolve INC0010500. INC0010501 opens. Write its short description and description, then press <strong>Save and Check</strong>. Set <strong>Impact</strong> 2 and <strong>Urgency</strong> 2. Set <strong>Assignment group</strong> to <strong>Server &amp; Identity</strong> and press <strong>Assign to Group</strong>. Write a work note with Reported:, Tried:, Result: and Next action:. Say plainly in it that you changed nothing.',
        body: 'Why: you found something that isn’t yours to fix. Raising it properly is the job. Scope sizing belongs to Server &amp; Identity. Success looks like: the short description names the scope (Guest Wi-Fi) and the percentage (95%), and the short description or the description names the risk. Save and Check lists any part you left out. Priority calculates P3. The note has Reported, Tried, Result and Next action, and says you changed nothing. This is the only record you create in the lab.',
        waitLabel: 'Next Step: INC0010501 Raised, Filled in and Assigned',
        check: hd5RaisedDone,
      },
      {
        route: '#/helpdesk/tickets', target: 'tr[onclick*="HD-2189"], #hd-note-input, #hd-resolution-code',
        title: 'Write INC0010500’s Note and Resolve It',
        instruction: 'Go back to <strong>INC0010500</strong>, the Morning server check, from <strong>Ticket Queue</strong>. Write a <strong>work note</strong> with the lines Reported:, Tried:, Result: and Next action:. List what you checked, and name INC0010501. Set the resolution code to <strong>Solution provided</strong> and resolve the ticket.',
        body: 'Why: a check that found nothing still gets written down. “I looked and it was healthy” is evidence next week. Success looks like: the ticket is Resolved, with a note that lists what you checked and points at INC0010501. A model note:<br><strong>Reported:</strong> Scheduled morning server check, Wednesday 08:00.<br><strong>Tried:</strong> Server Manager on the servers. NS-DC01: AD DS and DNS Running. NS-APP01: Purchasing Service Running as NORTHSTAR\\svc-purchasing. NS-FILE01 System log clear overnight. Change log: CHG-7801 (DNS A record for timeclock-02, 22:40, Completed) with no related symptom this morning. <code>\\\\NS-FILE01\\HR</code> share and NTFS permissions read; effective access for P. Shah is Read, as designed. NS-LT-0215 in OU=Sales,OU=Workstations, all policies applied after <code>gpresult /r</code> and <code>gpupdate /force</code>. DNS zone records read. DHCP Warehouse scope 78% (one reservation, one exclusion, VLAN 30); Guest Wi-Fi scope 95%. Spooler on NS-PRINT01 Running; NS-FILE01 answers on port 445.<br><strong>Result:</strong> All roles and services healthy. Nothing changed on any server. The Guest Wi-Fi scope at 95% is raised separately as INC0010501 for Server &amp; Identity.<br><strong>Next action:</strong> none on this ticket. INC0010501 carries the scope.',
        waitLabel: 'Next Step: Noted and Resolved',
        check: () => hd2Rule(HD5_ID, { note: true }) && hd5NoteNamesRaised()
          && hd2Rule(HD5_ID, { code: 'Solution provided' }) && hd2Rule(HD5_ID, { status: 'Resolved' }),
      },
      {
        title: 'Finish the Lab',
        instruction: 'Check worked. Press <strong>Finish</strong> to send your work to your course page.',
        body: 'Your triage, screens, commands, both tickets and notes count once your course page confirms it saved them. There is no score.',
        finish: { label: 'Finish', href: itsPortalUrl('#/program/it-support/module/7', 'hd-m05') },
      },
    ],
  });
  // With parts=2 the lab goes on: Parts B, C and D after step 18, then Finish.
  // A run saved on an earlier step resumes there: the steps are only added.
  if (HD7_PARTS) {
    const coach = MODULE_COACHES.find((item) => item.id === 'hd-m05');
    const finish = coach.steps.pop();
    finish.instruction = 'All four parts done. Press <strong>Finish</strong> to send your work to your course page.';
    finish.body = 'Your four tickets and three finished parts count once your course page confirms it saved them. There is no score.';
    coach.steps = [...coach.steps, ...HD7_B_STEPS, ...HD7_C_STEPS, ...HD7_D_STEPS, finish];
    // Parts B to D change things, so Part A's read-only wording names Part A.
    const inPartA = (text) => text.replace('You change nothing.', 'In Part A you change nothing.')
      .replace('Everything in this lab is read-only. The only record you create is', 'Everything in Part A is read-only. The only record you create there is')
      .replace('This is the only record you create in the lab.', 'This is the only record you create in Part A.');
    coach.steps.forEach((step) => { step.body = inPartA(step.body || ''); });
    coach.summary = inPartA(coach.summary);
    coach.summary += ' Then make an auditor’s laptop ready to travel, take a change request from start to close, and set up a new user in a training domain.';
  }
  }

  /* ---------------------------------------------------------- hd-m06 ---- */
  /* Module 8 (key its-06) Lab 8.14, an identity morning (coached set
   * its-06-guided): Part A on HD-2196 (Noah Williams, a lockout that comes
   * back), Part B on HD-2197 and its request SR-2207 (Sam Rivera, a new work
   * phone). Feedback only, no points. Every check reads saved state (the
   * tickets, the shift's screen list, the command history, the phone), never
   * a tick box, so a step done early passes when it comes up. Lab 8.14 types
   * cmdkey /list (required) and Get-ADUser (or reads the same pane); ticket
   * 8-C types the third line, whoami /groups. Every other step passes from its
   * screen or from its optional command, which earn the same evidence key. Phone and cloud changes record on whichever ticket is
   * open, so Part B reads both HD-2197 and SR-2207. A toggle on the phone is
   * read from the phone's state, because a toggle done twice is off. The old
   * SR-2107 and HD-2118 coach is gone; a saved run of it starts fresh. */
  const HD6_A = 'HD-2196';
  const HD6_B = 'HD-2197';
  const HD6_R = 'SR-2207';
  const HD6_PC = 'NS-WS-0277';
  const HD6_PHONE = 'NS-PH-0001';
  const HD6_CODE = 'Fixed — user guided';
  // The ticket the student opened from Tickets. A lookup counts for that
  // ticket only (hdServerPracticeTicket), so step 1 waits until it is open.
  const hd6Opened = (id) => typeof hdState !== 'undefined' && Boolean(hdState) && hdState.openedTicketId === id;
  const hd6Seen = (key) => typeof hdState !== 'undefined' && Boolean(hdState) && Array.isArray(hdState.serverSeen) && hdState.serverSeen.includes(key);
  // A line the console ran (not refused), in any letter case, with extra spaces.
  const hd6Typed = (computer, test) => (typeof hdState !== 'undefined' && hdState && Array.isArray(hdState.practiceLog) ? hdState.practiceLog : [])
    .some((e) => e && e.type === 'command_run' && (!computer || e.computer === computer) && !HD5_REFUSED.test(String(e.result || '').trim())
      && test(String(e.command || '').trim().replace(/\s+/g, ' ')));
  // The phone and the cloud record an action on the open ticket, so Part B
  // reads both of its records.
  const hd6BDid = (action, test) => hd2Did(HD6_B, action, test) || hd2Did(HD6_R, action, test);
  const hd6Phone = () => {
    try {
      const cloud = typeof hdCloud === 'function' ? hdCloud() : null;
      return cloud && typeof hdPhone === 'function' ? hdPhone(HD6_PHONE, cloud) : null;
    } catch { return null; }
  };
  // The user's own confirmation, after the fix: the ticket's questions that
  // confirm it (confirms: true), asked while the account was unlocked.
  const hd6Confirmed = (id) => {
    const t = hd2Ticket(id);
    if (!t || typeof hdConsole !== 'function' || typeof hdConsoleState !== 'function') return false;
    const ids = (((hdConsole(t).caller || {}).questions) || []).filter((q) => q && q.confirms).map((q) => q.id);
    return !ids.length || hdConsoleState(t).chat.some((e) => e && ids.includes(e.id) && !e.refused && e.whileLocked === false);
  };
  const hd6Unlocked = (userId) => {
    const user = typeof hdFileUser === 'function' ? hdFileUser(userId) : null;
    return Boolean(user) && user.locked === false;
  };
  // Part B's triage: the CI is Sam's account or his new phone.
  const hd6TriagedB = () => {
    const t = hd2Ticket(HD6_B);
    const c = t && typeof hdClassification === 'function' ? hdClassification(t) : null;
    return Boolean(t && c) && c.category === 'Access' && c.subcategory === 'MFA' && ['srivera', HD6_PHONE].includes(c.ci) && t.priority === 'P4';
  };
  // Part B step 6: the newest sign-in row for Sam is a success (the approved test).
  const hd6LatestSignInOk = () => {
    try {
      const cloud = typeof hdCloud === 'function' ? hdCloud() : null;
      const entra = cloud && typeof hdEntraUser === 'function' ? hdEntraUser('u-1013', cloud) : null;
      const last = entra && entra.signIns.length ? entra.signIns[entra.signIns.length - 1] : null;
      return Boolean(last) && last.status === 'Success';
    } catch { return false; }
  };
  // Part B step 12: the request itself is closed (Closed Complete), the state the
  // instructor sheet reads. Resolving the record alone leaves it Open.
  const hd6RequestClosed = () => {
    const t = hd2Ticket(HD6_R);
    return Boolean(t) && Boolean(t.request) && /^closed/i.test(String(t.request.state || ''));
  };
  // With parts=2 (added 2026-12-29) the lab goes on to Part C (HD-2348, a new
  // starter's cloud tools) and Part D (HD-2349, a new company phone). Their
  // steps come after Part B's, so a saved step number still fits.
  const HD6_PARTS = typeof HD_PARTS !== 'undefined' && HD_PARTS.on;
  const HD6_KEY = HD6_PARTS ? 'its-06-guided-abcd' : 'its-06-guided';
  hd2ForgetStale('hd-m06', HD6_PARTS && new URLSearchParams(location.search).get('coach') === 'hd-m06' ? [HD6_KEY] : ['its-06-guided', 'its-06-guided-abcd']);
  const HD6_C = 'HD-2348';
  const HD6_D = 'HD-2349';
  const HD6_LT = 'NS-LT-0480';
  const HD6_P5 = 'NS-PH-0005';
  const hd6c = (action, test) => hd2Did(HD6_C, action, test);
  // Part B's phone stays in the shift, so a step counts only on Emeka's phone.
  const hd6d = (action, test) => hd2Did(HD6_D, action, (a) => a.phone === HD6_P5 && (!test || test(a)));
  const hd6Closed = (id, ...patterns) => patterns.every((notePattern) => hd2Rule(id, { notePattern })) && hd2Rule(id, { comment: true })
    && hd2Rule(id, { code: 'Solution provided' }) && hd2Rule(id, { status: 'Resolved' });
  const hd6Mine = (id) => { const t = hd2Ticket(id); return Boolean(t) && t.assignedTechnician === 'Riley Morgan'; };
  // ack: a step with something to read on screen (a lookup, a wait, a reload)
  // waits for I've Read It instead of moving on by itself.
  const hd6Step = (route, target, title, instruction, why, success, waitLabel, check, ack) => ({ route: `#/helpdesk/${route}`, target, title, instruction, body: `Why: ${why} Success looks like: ${success}`, waitLabel: `Next Step: ${waitLabel}`, check, ack });
  const HD6_FIELDS = 'select[data-hd-field="category"], select[data-hd-field="impact"], select[data-hd-field="urgency"]';
  const HD6_MORE_STEPS = !HD6_PARTS ? [] : [
    /* ---- Part C: HD-2348, "First Day in the Cloud" ---- */
    hd6Step('ticket', HD6_FIELDS, 'Part C: Triage Saoirse’s First Day',
      'Open <strong>First day: no email and no Teams</strong> (INC0010617) from <strong>Ticket Queue</strong>. Set Category Request › Software, CI NS-LT-0480, Impact 3, Urgency 2, and assign it to yourself.',
      'One person, and the call is at 11.', 'P4, assigned to you.', 'Triaged and Assigned',
      () => hd2Triaged(HD6_C, 'Request', 'Software', HD6_LT, 'P4') && hd6Mine(HD6_C)),
    hd6Step('ticket', '[data-hd-verify], .hd-verify', 'Verify Saoirse in Person',
      'Match her badge photo to the directory photo, and ask for her employee ID.',
      'She is new, so nobody at the desk knows her face.', 'The Verify card shows <strong>In person</strong>.', 'Saoirse Verified',
      () => hd2Rule(HD6_C, { verified: true })),
    hd6Step('powershell', '#hd-ps-input', 'Read Her Account',
      'Type <code>Get-ADUser sbrennan -Properties Enabled, Created, MemberOf</code>',
      'The cloud copies this account. If it is wrong here, it is wrong everywhere.', 'Enabled: True. Created: today 8:50. No license group.', 'Account Read',
      () => hd2Rule(HD6_C, { serverSeen: ['ad-user:u-1161', 'ad-user-groups:u-1161'] }), true),
    hd6Step('entra-admin', '#hd-entra-search, [data-hd-entra-wait]', 'Find Her in the Cloud',
      'Entra admin center › Users. Search for her: not found. Read “Last sync: 8:45”. Choose <strong>Wait for the next sync</strong>, then search again.',
      'The account was made five minutes after the last sync.', '9:16: Saoirse Brennan, Enabled, Synced from on-premises: Yes.', 'Found in Entra',
      () => hd6c('entra-sync-waited') && hd2Rule(HD6_C, { serverSeen: 'entra-search:u-1161' }), true),
    hd6Step('active-directory', '[data-hd-evidence="HR-8897"], [data-hd-license-wait]', 'License Her Through the Group',
      'Open HR-8897: “Microsoft 365 E3: Yes”. Add her to <strong>GG-M365-E3-License</strong> in Active Directory. Choose <strong>Wait 15 minutes</strong>, then open Microsoft 365 admin center › Saoirse › Licenses and apps.',
      'The group gives the license. You never assign it by hand (KB-0106).', 'Microsoft 365 E3: On, by group.', 'Licensed',
      () => hd2Rule(HD6_C, { evidence: 'HR-8897' }) && hd6c('ad-group-added') && hd6c('m365-license-waited') && hd2Rule(HD6_C, { serverSeen: 'm365-user:u-1161' }), true),
    hd6Step('ticket', '[data-hd-tools="outlook-app"], [data-hd-app-do="outlook-add"]', 'Set Up Outlook',
      'Outlook on NS-LT-0480 › Add account. She types her work address and signs in. Send a test message to yourself.',
      'Outlook finds the server by itself.', 'Her inbox opens. The test arrives.', 'Outlook Working',
      () => hd6c('outlook-account-added') && hd6c('outlook-test-sent')),
    hd6Step('onedrive', '[data-hd-app-do="onedrive-sign-in"], [data-hd-backup-on]', 'Set Up OneDrive',
      'OneDrive › she signs in with her work account. Settings › Manage backup: turn on Desktop, Documents and Pictures.',
      'A broken laptop should not take her files with it.', '“Backed up” on all three.', 'Backed Up',
      () => hd6c('onedrive-signed-in') && ['Desktop', 'Documents', 'Pictures'].every((folder) => hd6c('onedrive-backup-on', (a) => a.folder === folder))),
    hd6Step('onedrive', '[data-hd-win-tab="folders"], [data-hd-od-folder]', 'Leave the Archive Online',
      'OneDrive › Settings › Choose folders. Untick <strong>Events Archive</strong> (148 GB).',
      'Her drive has 171 GB free. The archive stays online.', '171 GB still free. The folder shows on the web.', 'Archive Online Only',
      () => hd6c('onedrive-folder-unsynced', (a) => a.folder === 'Events Archive')),
    hd6Step('teams-app', '[data-hd-teams], [data-hd-app-do="teams-test"]', 'Test Her Headset and Camera',
      'Teams › Settings › Devices. Pick the HS-200 headset and the laptop camera. Choose <strong>Make a test call</strong>.',
      'The first meeting is a bad time to test a microphone.', 'She hears her own message.', 'Test Call Made',
      () => hd6c('teams-test-call', (a) => a.microphone === 'HS-200 headset' && a.speaker === 'HS-200 headset')),
    hd6Step('teams-app', '[data-hd-teams-chat], [data-hd-app-do="teams-send"]', 'Send Rosa a Chat',
      'Teams › Chat. She sends Rosa: “I’m online. See you at 11.”',
      'A chat is quicker than an email for one line.', 'Rosa answers with a thumbs-up.', 'Chat Sent',
      () => hd6c('teams-chat-sent')),
    hd6Step('shared-files', '[data-hd-shared-open="booking"], [data-hd-app-do="shared-row"]', 'Work in the Booking Sheet',
      'Excel: open “Trade Show Booking” from Rosa’s link. Ask her to type in a free row.',
      'It proves that she can edit, and that others can work at the same time.', 'Two names show in the file. Her row saves.', 'Row Added',
      () => hd6c('shared-row-added', (a) => a.file === 'booking')),
    hd6Step('shared-files', '[data-hd-shared-open="deck"], [data-hd-app-do="shared-ask"], [data-hd-app-do="shared-reload"], [data-hd-app-do="shared-edit"]', 'Fix the View-Only Deck',
      'PowerPoint: open “Fall Show Deck”. It says <strong>View only</strong>. Ask Rosa to change Saoirse’s link to <strong>Can edit</strong>, then reload.',
      'The owner decides who may change the file. You don’t copy it.', 'Edit works.', 'Deck Editable',
      () => hd6c('shared-file-reloaded', (a) => a.file === 'deck'), true),
    hd6Step('shared-files', '[data-hd-shared-open="checklist"], [data-hd-shared-line]', 'Tick the Checklist in a Browser',
      'Word on the web: open “Booth Checklist” in the browser and tick one line.',
      'She can work from any PC, with nothing installed.', 'The tick saves.', 'Line Ticked',
      () => hd6c('shared-line-ticked', (a) => a.file === 'checklist')),
    hd6Step('ticket', '#hd-note-input, .hd-comments, #hd-resolution-code', 'Write It Up and Resolve',
      'Write the work note and the customer note. Resolve with Resolution code Solution provided. The checker finds the sync, the license and the test call in the note.',
      'The next technician sees what is set up.', 'The checker finds the sync, the license and the test call in the note.', 'Part C Closed',
      () => hd6Closed(HD6_C, 'sync', 'licen[cs]e|E3', 'test call')),
    /* ---- Part D: HD-2349, "A Safe Phone for the Road" ---- */
    hd6Step('ticket', HD6_FIELDS, 'Part D: Triage Emeka’s New Phone',
      'Open <strong>Set up my new company phone</strong> (INC0010618) from <strong>Ticket Queue</strong>. Set Category Request › Hardware, CI NS-PH-0005, Impact 3, Urgency 2, and assign it to yourself.',
      'One person, and he leaves tomorrow.', 'P4, assigned to you.', 'Triaged and Assigned',
      () => hd2Triaged(HD6_D, 'Request', 'Hardware', HD6_P5, 'P4') && hd6Mine(HD6_D)),
    hd6Step('ticket', '[data-hd-verify], .hd-verify', 'Verify Emeka in Person',
      'Match his badge photo, and ask for his employee ID.',
      'A phone set up for the wrong person opens the wrong mailbox.', 'The Verify card shows <strong>In person</strong>.', 'Emeka Verified',
      () => hd2Rule(HD6_D, { verified: true })),
    hd6Step('ticket', '[data-hd-cloud-open="phone:NS-PH-0005"], [data-hd-phone-open="company-portal"], [data-hd-cp-enrol]', 'Enroll the Phone',
      'Company Portal: he signs in and enrolls. Then open Intune › Devices › NS-PH-0005.',
      'Enrolling puts the whole phone under MDM, because the company owns it.', 'Ownership: Corporate. <strong>Not compliant:</strong> no device PIN.', 'Enrolled',
      () => hd6d('phone-cp-enrolled') && hd2Rule(HD6_D, { serverSeen: 'intune-device:NS-PH-0005' })),
    hd6Step('intune', '[data-hd-cloud-tab="configuration"], [data-hd-intune-config]', 'Read the Profile',
      'Open the <strong>Configuration</strong> tab. Read “Northstar Field Phone”.',
      'You can explain a rule only if you have read it.', 'PIN: 6 digits or more. Pattern and swipe: not allowed. Failed attempts: wait after 5, erase after 10. Install unknown apps: Blocked. Wi-Fi: Northstar-Corp.', 'Profile Read',
      () => hd2Rule(HD6_D, { serverSeen: 'intune-config:NS-PH-0005' }), true),
    hd6Step('phone', '[data-hd-phone-open="screen-lock"], [data-hd-phone-lock], [data-hd-phone-pin]', 'Change the Screen Lock',
      'Settings › Screen Lock. It says <strong>Swipe</strong>. Tap Pattern: “Not allowed by your company”. Choose PIN. He types it.',
      'Swipe checks nothing, and a pattern can be read from the glass.', 'Screen lock: PIN.', 'PIN Set',
      () => hd6d('phone-lock-refused', (a) => a.type === 'Pattern') && hd6d('phone-lock-pin')),
    hd6Step('phone', '[data-hd-phone-fingerprint], [data-hd-phone-face]', 'Add a Finger and a Face',
      'Add <strong>Fingerprint</strong>, then <strong>Face</strong>.',
      'The finger is quick. The face works with gloves on. The PIN is behind both.', 'Fingerprint: 1 added. Face: added.', 'Both Added',
      () => hd6d('phone-fingerprint-added') && hd6d('phone-face-added')),
    hd6Step('intune', '[data-hd-cloud-tab="overview"], [data-hd-intune-checks]', 'Check Encryption',
      'Intune › NS-PH-0005 › Encryption.',
      'It protects the data if someone takes the phone apart.', 'Encryption: On.', 'Encryption Checked',
      () => hd2Rule(HD6_D, { serverSeen: 'intune-device:NS-PH-0005' }), true),
    hd6Step('phone', '[data-hd-phone-open="update"], [data-hd-phone-wifi], [data-hd-phone-plug], [data-hd-phone-install]', 'Install the Update on Wi-Fi',
      'Settings › Software update. Join Wi-Fi, plug it in, then install.',
      'The newest fixes, before he leaves good Wi-Fi.', '“Your phone is up to date”.', 'Updated',
      () => hd6d('phone-wifi-on') && hd6d('phone-plugged-in') && hd6d('phone-os-updated')),
    hd6Step('phone', '[data-hd-phone-open="apps"], [data-hd-phone-app-update], [data-hd-phone-auto-update]', 'Update the Apps',
      'Apps › Updates: update all three. Turn on <strong>Update automatically: Wi-Fi only</strong>.',
      'Old apps keep their weak spots. Wi-Fi only saves his data plan.', '0 updates waiting.', 'Apps Updated',
      () => ['Outlook', 'Teams', 'Northstar Delivery'].every((app) => hd6d(`phone-app-updated:${app}`)) && hd6d('phone-auto-update-on')),
    hd6Step('phone', '[data-hd-phone-open="protection"], [data-hd-phone-scan]', 'Scan the Phone',
      'Phone Protection › Scan now.',
      'It checks every app that came on the phone.', '0 threats.', 'Scanned',
      () => hd6d('phone-scanned')),
    hd6Step('phone', '[data-hd-phone-web-filter], [data-hd-phone-test-page]', 'Test the Web Filter',
      'Phone Protection › Web filter: On. Open the test page.',
      'A filter nobody tested is a hope.', '“This site is blocked by Northstar”.', 'Filter Tested',
      () => hd6d('phone-web-filter-on') && hd6d('phone-test-page-blocked')),
    hd6Step('phone', '[data-hd-phone-open="backup"], [data-hd-phone-backup], [data-hd-phone-backup-wifi-only]', 'Back Up the Phone',
      'Backup: On. <strong>Wi-Fi only</strong>.',
      'If he loses it, his next phone starts where this one stopped.', '“Last backup: just now”.', 'Backed Up',
      () => hd6d('phone-backup-wifi-only-on') && hd6d('phone-backup-on')),
    hd6Step('intune', '[data-hd-cloud-tab="locate"], [data-hd-intune-locate]', 'Locate the Phone and Be Open About It',
      'Intune › Locate device. Then tell him what the company can see.',
      'He said he loses things. People also have a right to know.', 'A dot on head office. You told him: “We look only if you report it lost.”', 'Emeka Told',
      () => hd2Rule(HD6_D, { serverSeen: 'intune-locate:NS-PH-0005' }) && hd2Rule(HD6_D, { chat: ['privacy'] })),
    hd6Step('phone', '[data-hd-phone-open="company-portal"], [data-hd-cp-check]', 'Check Status, Then Read Lock and Wipe',
      'Company Portal › Check status. In Intune, read the notes under <strong>Lock</strong> and <strong>Wipe</strong>. Press neither.',
      'Know who does what before it is urgent.', '<strong>Compliant.</strong> Lock: Service Desk. Wipe: Security Operations only.', 'Compliant',
      () => hd6d('phone-cp-checked', (a) => a.compliance === 'Compliant'), true),
    hd6Step('ticket', '#hd-note-input, .hd-comments, #hd-resolution-code', 'Write It Up and Resolve the Phone Ticket',
      'Write both notes. Resolve with Resolution code Solution provided. The checker finds the lock, updates, scan and backup in the note.',
      'He is on the road tomorrow. The note is all the next technician has.', 'The checker finds the lock, updates, scan and backup in the note.', 'Part D Closed',
      () => hd6Closed(HD6_D, 'PIN|\\block', 'updat', 'scan', 'backup')),
  ];

  MODULE_COACHES.push({
    id: 'hd-m06', module: 8, name: 'Guided Lab: an identity morning', role: 'Tier 1 Help Desk Technician',
    summary: 'Noah Williams in Sales keeps getting locked out. Find out why and fix the cause, then unlock him once. After that, Sam Rivera walks up with a new work phone: set up his sign-in approvals, enroll the phone, set up Outlook and OneDrive, pair his headset, and give him Send as on the support mailbox. Feedback only, no score.',
    completionToken: 'hd-m06', home: '#/helpdesk/tickets',
    resetState: () => {
      if (typeof hdUseTicketSet === 'function') hdUseTicketSet(HD6_KEY);
      // HD-2196 starts open: the ticket view shows a ticket before one is
      // opened, and lookups count only for an opened ticket (step 1 waits).
      if (typeof hdState !== 'undefined' && hdState) { hdState.selectedTicketId = HD6_A; hdState.openedTicketId = HD6_A; }
    },
    allow: ['#/helpdesk/dashboard', '#/helpdesk/tickets', '#/helpdesk/ticket', '#/helpdesk/windows', '#/helpdesk/powershell', '#/helpdesk/active-directory',
      '#/helpdesk/directory', '#/helpdesk/credential-manager', '#/helpdesk/file-server', '#/helpdesk/knowledge-base', '#/helpdesk/m365-admin',
      '#/helpdesk/entra-admin', '#/helpdesk/intune', '#/helpdesk/phone',
      ...(HD6_PARTS ? ['#/helpdesk/outlook-app', '#/helpdesk/onedrive', '#/helpdesk/teams-app', '#/helpdesk/shared-files'] : [])],
    steps: [
      /* ---- Part A: HD-2196, Noah Williams, "Locked out AGAIN" ---- */
      {
        route: '#/helpdesk/ticket', target: 'select[data-hd-field="category"], select[data-hd-field="impact"], select[data-hd-field="urgency"]',
        title: 'Part A: Triage Noah’s Lockout',
        instruction: 'Open <strong>Locked out AGAIN</strong> (INC0010507) from <strong>Ticket Queue</strong>. Noah Williams in Sales is on the phone. He was locked out three times since lunch, and you unlocked him at 12:20. Set <strong>Category</strong> Access › Account lockout and <strong>Configuration item</strong> nwilliams (the AD account). Set <strong>Contact type</strong> Phone, <strong>Impact</strong> 3 and <strong>Urgency</strong> 1.',
        body: 'Why: one person who can’t work at all. The matrix gives P3. Success looks like: the priority shows P3.',
        waitLabel: 'Next Step: Triaged as P3',
        check: () => hd6Opened(HD6_A) && hd2Triaged(HD6_A, 'Access', 'Account lockout', 'nwilliams', 'P3'),
      },
      {
        route: '#/helpdesk/ticket', target: '.hd-verify, .hd-chat, [data-hd-choice-card]',
        title: 'Verify Noah with KB-0024',
        instruction: 'Open <strong>KB-0024</strong> in the knowledge base. On the ticket, verify Noah: call back on the number in the directory and confirm his employee ID.',
        body: 'Why: every account action starts with knowing who you’re talking to. Success looks like: the Verify caller card shows Verified.',
        waitLabel: 'Next Step: Noah Verified',
        check: () => hd2Rule(HD6_A, { verified: true }),
      },
      {
        // Starts on PowerShell: Noah's pane records its keys as it draws once
        // it is open, so opening the Active Directory screen could pass the
        // step by itself.
        route: '#/helpdesk/powershell', target: '#hd-ps-input',
        title: 'Read Every Status Field on Noah’s Account',
        instruction: 'Read Noah’s account status. Open <strong>PowerShell</strong> from the left menu and ask for it there, or open <strong>Active Directory › Users › Noah Williams</strong> and read his pane. <details><summary>Show me the command</summary><code>Get-ADUser nwilliams -Properties LockedOut, Enabled, AccountExpirationDate, PasswordExpired, PasswordLastSet</code></details>',
        body: 'Why: read every status field before you touch the account. Success looks like: you can say that the account is locked, enabled, never expires and its password is not expired. His password was set yesterday at 16:10.',
        waitLabel: 'Next Step: Account Status Read',
        // Read on HD-2196 itself, the record "Check my work" reads.
        check: () => hd2Rule(HD6_A, { serverSeen: 'ad-user:u-1003' }),
      },
      {
        route: '#/helpdesk/active-directory', target: '[data-hd-lockout="u-1003"], [data-hd-ad-user]',
        title: 'Open Lockout Details',
        instruction: 'In <strong>Active Directory › Users</strong>, open <strong>Noah Williams</strong> and press <strong>Lockout details</strong>. The <strong>Show the Tier 2 View</strong> button is optional. It opens the event 4740 card that Tier 2 reads. If you opened another ticket, open INC0010507 again first: the lookup counts for the ticket that is open.',
        body: 'Why: a lockout that keeps coming back has a source. Lockout details reads it from the domain controller. Success looks like: Lockouts today 3, and the last lockout source is NS-WS-0277. The Tier 2 view shows the same computer in event 4740.',
        waitLabel: 'Next Step: Lockout Source Found',
        check: () => hd2Rule(HD6_A, { serverSeen: 'ad-lockout:u-1003' }),
      },
      {
        route: '#/helpdesk/ticket', target: '.hd-chat, .hd-caller',
        title: 'Ask Noah About NS-WS-0277',
        instruction: 'In the chat on INC0010507, ask Noah: <strong>Is NS-WS-0277 a computer you use?</strong>',
        body: 'Why: check what changed, which is the method. His password changed yesterday. Success looks like: Noah says it’s his old desk PC, and he left it signed in with the Sales drive mapped. Your theory: a saved password on that PC still has the old one.',
        waitLabel: 'Next Step: Noah’s Old Desk PC',
        // By the question's id: the consent question also names NS-WS-0277.
        check: () => hd2Rule(HD6_A, { chat: ['device'] }),
      },
      {
        route: '#/helpdesk/ticket', target: '[data-hd-machines], #hd-ps-input',
        title: 'List the Saved Credentials on NS-WS-0277',
        instruction: 'On INC0010507, press <strong>Open NS-WS-0277</strong>. That is the Windows desktop, signed in as Noah. Open <strong>PowerShell</strong> there and list the saved Windows credentials. <details><summary>Show me the command</summary><code>cmdkey /list</code></details>',
        body: 'Why: this lists saved Windows credentials without showing any password. This step asks for the typed line. Success looks like: <code>Target: Domain:target=NS-FILE01</code>, Type Domain Password, User <code>NORTHSTAR\\nwilliams</code>.',
        waitLabel: 'Next Step: Cmdkey /list Run on NS-WS-0277',
        check: () => hd6Typed(HD6_PC, (cmd) => /^cmdkey(\.exe)?\s+\/list\b/i.test(cmd)),
      },
      {
        route: '#/helpdesk/credential-manager', target: '[data-hd-cred="NS-FILE01"], [data-hd-cred-remove], [data-hd-tools="credential-manager"]',
        title: 'Remove the Stale Saved Password',
        instruction: 'Tell Noah what you will do and get his OK. Then, on NS-WS-0277, open <strong>Credential Manager › Windows Credentials</strong>, find <strong>NS-FILE01</strong> and press <strong>Remove</strong>. Confirm with <strong>Yes, Remove</strong>. The same fix in a command (optional): <code>cmdkey /delete:NS-FILE01</code>',
        body: 'Why: removing the stale entry stops the bad attempts. Windows asks for the new password the next time the drive is used. Success looks like: the entry is gone from the list, and the ticket history says you removed it.',
        waitLabel: 'Next Step: Saved Credential Removed',
        check: () => hd2Did(HD6_A, 'credential-removed'),
      },
      {
        route: '#/helpdesk/active-directory', target: '[data-hd-acct="unlock"], [data-hd-ad-user]',
        title: 'Unlock Noah Once',
        instruction: 'On INC0010507, search the knowledge base for <strong>keeps locking</strong> and open <strong>KB-0103</strong>. Then, in <strong>Active Directory › Users</strong>, open <strong>Noah Williams</strong> and press <strong>Unlock</strong>, once. The same fix in a command (optional): <code>Unlock-ADAccount nwilliams</code>',
        body: 'Why: unlock only after the source is fixed (KB-0103). Unlocking first would let the old password lock him again. Success looks like: Locked out shows No.',
        waitLabel: 'Next Step: KB-0103 Read, Noah Unlocked',
        check: () => hd2Rule(HD6_A, { kb: 'KB-0103' }) && hd2Rule(HD6_A, { actionsAfter: { after: 'credential-removed', action: 'ad-unlocked' } }) && hd6Unlocked('u-1003'),
      },
      {
        route: '#/helpdesk/ticket', target: '[data-hd-wait-card], [data-hd-wait], .hd-chat',
        title: 'Make Sure It Stays Fixed',
        instruction: 'On INC0010507, press <strong>Wait 2 minutes</strong>. Then check again: Noah’s pane, <strong>Lockout details</strong> or <code>Get-ADUser</code> all work. Ask Noah to sign in and open the Sales drive with his new password.',
        body: 'Why: make sure the fix holds. Success looks like: Noah is still unlocked with no new lockout. He signs in and reopens the Sales drive with his new password.',
        waitLabel: 'Next Step: Still Unlocked, Noah Confirms',
        check: () => hd2Rule(HD6_A, { actionsAfter: { after: 'ad-unlocked', action: 'waited' } }) && hd6Unlocked('u-1003') && hd6Confirmed(HD6_A),
      },
      {
        route: '#/helpdesk/ticket', target: '#hd-note-input, .hd-comments, #hd-resolution-code',
        title: 'Write the Note and Customer Note, Then Resolve INC0010507',
        instruction: '<strong>Attach KB-0103</strong> to INC0010507. Write a <strong>work note</strong> with the lines Reported:, Tried: and Result:. Post a <strong>customer note</strong> to Noah in plain words. Set the resolution code to <strong>Fixed — user guided</strong> and resolve the ticket.',
        body: 'Why: the note is how the next technician knows what happened. Success looks like: the note has Reported, Tried and Result, the customer note is in plain language, and the ticket is Resolved. A model note:<br><strong>Reported:</strong> locked out 3 times since lunch; unlocked at 12:20 and locked again; password changed yesterday.<br><strong>Tried:</strong> verified per KB-0024 (directory callback and employee ID). Account locked, enabled, never expires, password set yesterday 16:10. Lockout details: 3 lockouts today, source NS-WS-0277 (his old desk PC). <code>cmdkey /list</code> showed a saved credential for NS-FILE01 with the old password. With Noah’s OK, removed it in Credential Manager (KB-0103). Unlocked once.<br><strong>Result:</strong> no new bad attempts after 2 minutes. Noah signed in and reconnected the Sales drive with his new password.<br>A model customer note: Hi Noah, you’re unlocked and it should stay that way now. Your old desk PC still had your previous password saved for the Sales drive, and it kept trying it, which locked you out. We’ve removed that saved password. If your desk PC asks for your password for the drive, type your new one. We’re closing this ticket now; call us if you’re locked out again. – Riley',
        waitLabel: 'Next Step: INC0010507 Noted and Resolved',
        check: () => hd2Rule(HD6_A, { attached: 'KB-0103' }) && hd2Rule(HD6_A, { note: true }) && hd2Rule(HD6_A, { comment: true })
          && (hd2Rule(HD6_A, { code: HD6_CODE }) || hd2Rule(HD6_A, { code: 'Solution provided' })) && hd2Rule(HD6_A, { status: 'Resolved' }),
      },
      /* ---- Part B: HD-2197 and SR-2207, Sam Rivera, "New work phone" ---- */
      {
        route: '#/helpdesk/ticket', target: 'select[data-hd-field="category"], select[data-hd-field="impact"], select[data-hd-field="urgency"], [data-hd-request]',
        title: 'Part B: Triage Sam’s New Phone',
        instruction: 'Sam Rivera in Customer Service walks up to the Service Desk with his badge. Open <strong>New work phone</strong> (INC0010508). Set <strong>Category</strong> Access › MFA and <strong>Configuration item</strong> Sam’s account (srivera) or his phone NS-PH-0001. Set <strong>Contact type</strong> Walk-in, <strong>Impact</strong> 3 and <strong>Urgency</strong> 2. Also open the linked request <strong>RITM0010162</strong> (Shared mailbox access).',
        body: 'Why: one person, still working on his laptop. Success looks like: INC0010508 shows P4. The request shows no SLA bar, because a request has no priority.',
        waitLabel: 'Next Step: Triaged as P4',
        check: hd6TriagedB,
      },
      {
        route: '#/helpdesk/ticket', target: '.hd-verify, [data-hd-evidence], .hd-chat',
        title: 'Verify Sam in Person with KB-0065',
        instruction: 'On INC0010508, open <strong>KB-0065</strong>. Compare Sam’s badge with his directory photo and confirm his employee ID. Then open the hardware request on his record: <strong>Hardware request (yesterday): phone swap</strong>.',
        body: 'Why: an MFA change needs the strongest check, and in person with a matching badge is the strongest. Success looks like: Sam is verified in person. The swap is on record: old phone NS-PH-0002 returned and wiped, new phone NS-PH-0001 issued.',
        waitLabel: 'Next Step: Sam Verified, Swap on Record',
        check: () => hd2Rule(HD6_B, { verified: true }) && hd2Rule(HD6_B, { evidence: 'sam-hardware-request' }),
      },
      {
        // Starts on the ticket: the Service health tab records its key as it
        // draws, so opening the admin center on that tab could pass the step
        // by itself.
        route: '#/helpdesk/ticket', target: '[data-hd-cloud-open="m365"], [data-hd-cloud-card]',
        title: 'Check Microsoft’s Service Health First',
        instruction: 'On the ticket, open the <strong>Microsoft 365 Admin Center</strong>. Choose the <strong>Service health</strong> tab. Read the advisories.',
        body: 'Why: check Microsoft before you change anything locally. Success looks like: one advisory, Teams meeting recordings delayed. Nothing is about sign-in or Exchange, so the problem is not on Microsoft’s side.',
        waitLabel: 'Next Step: Service Health Read',
        check: () => hd2Rule(HD6_B, { serverSeen: 'm365-health' }),
      },
      {
        route: '#/helpdesk/entra-admin', target: '[data-hd-entra-user="u-1013"], [data-hd-reregister], [data-hd-method-device]',
        title: 'Read Sam’s Methods, Then Require Re-registration',
        instruction: 'Open the <strong>Entra Admin Center</strong> and choose <strong>Sam Rivera</strong>. On <strong>Authentication methods</strong>, read his methods. Then press <strong>Require Re-register Multifactor Authentication</strong>.',
        body: 'Why: his Authenticator is on a wiped phone. Re-registration makes him set it up again at his next sign-in. Read before you change. Success looks like: the method shown is Microsoft Authenticator on NS-PH-0002. After the action, the audit log shows the reset by rmorgan.',
        waitLabel: 'Next Step: Re-registration Required',
        check: () => hd2Rule(HD6_B, { serverSeen: 'entra-methods:u-1013' }) && hd6BDid('entra-mfa-reregister'),
      },
      {
        route: '#/helpdesk/phone', target: '[data-hd-auth-add], [data-hd-phone-open="authenticator"], [data-hd-auth-test], [data-hd-auth-prompt]',
        title: 'Set Up Authenticator on NS-PH-0001',
        instruction: 'Open the <strong>Phone</strong> screen for <strong>NS-PH-0001</strong>. Open <strong>Authenticator</strong> and press <strong>Add Work Account</strong>. Then press <strong>Sign in on the Laptop (Test)</strong> and <strong>Approve</strong> the prompt.',
        body: 'Why: the new phone becomes his second factor. Success looks like: Authentication methods now shows Microsoft Authenticator on NS-PH-0001.',
        waitLabel: 'Next Step: Authenticator Set Up and Approved',
        check: () => hd6BDid('phone-auth-added') && hd6BDid('phone-auth-approved'),
      },
      {
        route: '#/helpdesk/entra-admin', target: '[data-hd-cloud-tab="signins"], [data-hd-entra-signins], [data-hd-signin-reason]',
        title: 'Read Sam’s Sign-in Log',
        instruction: 'In the <strong>Entra Admin Center</strong>, open <strong>Sam Rivera</strong> and choose <strong>Sign-in logs</strong>.',
        body: 'Why: learn to read why a sign-in failed, and that it works now. Success looks like: earlier rows say “MFA required — not completed”. The newest row is Success, with MFA by Authenticator.',
        waitLabel: 'Next Step: Sign-in Log Read',
        check: () => hd2Rule(HD6_B, { serverSeen: 'entra-signins:u-1013' }) && hd6BDid('phone-auth-approved') && hd6LatestSignInOk(),
      },
      {
        route: '#/helpdesk/phone', target: '[data-hd-cp-enrol], [data-hd-phone-open="company-portal"], [data-hd-cp-status]',
        title: 'Enroll the Phone, Then Read It in Intune',
        instruction: 'On the NS-PH-0001 phone screen, open <strong>Company Portal</strong> and press <strong>Enroll This Device</strong>. Then open the <strong>Intune Admin Center › Devices</strong> and open <strong>NS-PH-0001</strong>.',
        body: 'Why: Northstar lets only compliant company phones get work mail. Success looks like: NS-PH-0001 is Corporate and Compliant (PIN, encryption and OS current). NS-PH-0002 shows Retired.',
        waitLabel: 'Next Step: Phone Enrolled and Compliant',
        check: () => hd6BDid('phone-cp-enrolled') && hd6Seen('intune-device:' + HD6_PHONE),
      },
      {
        route: '#/helpdesk/phone', target: '[data-hd-outlook-add], [data-hd-phone-open="outlook"], [data-hd-phone-sync-calendar], [data-hd-phone-sync-contacts]',
        title: 'Add Sam’s Work Account in Outlook',
        instruction: 'On the phone screen, open <strong>Outlook</strong> and press <strong>Add Work Account</strong>. Check that <strong>Mail</strong>, <strong>Calendar</strong> and <strong>Contacts</strong> sync are all on. Turn on any that are off.',
        body: 'Why: this is mobile sync of business apps (A+ 1.3). Success looks like: his inbox, calendar and contacts all show up to date.',
        waitLabel: 'Next Step: Outlook Synced',
        check: () => {
          const phone = hd6Phone();
          return Boolean(phone) && phone.outlook.account === true && phone.outlook.sync.mail === true && phone.outlook.sync.calendar === true && phone.outlook.sync.contacts === true;
        },
      },
      {
        route: '#/helpdesk/phone', target: '[data-hd-phone-wifi-only], [data-hd-phone-open="onedrive"], [data-hd-data-used]',
        title: 'Set OneDrive to Upload on Wi-Fi Only',
        instruction: 'Read the status bar. It shows 3.6 GB used of a <strong>5 GB</strong> plan. On the phone screen, open <strong>OneDrive › Settings</strong> and turn on <strong>Upload on Wi-Fi only</strong>.',
        body: 'Why: a data cap limits cellular data, and big uploads belong on Wi-Fi. Success looks like: the setting is on. One more thing to know: a phone hotspot also uses the same cap.',
        waitLabel: 'Next Step: OneDrive on Wi-Fi Only',
        check: () => { const phone = hd6Phone(); return Boolean(phone) && phone.onedrive.wifiOnly === true; },
      },
      {
        route: '#/helpdesk/phone', target: '[data-hd-bt-pairing-mode], [data-hd-bt-scan], [data-hd-bt-pin], [data-hd-bt-test], [data-hd-phone-open="bluetooth"]',
        title: 'Pair Sam’s Headset',
        instruction: 'On the phone screen, open <strong>Settings › Bluetooth</strong> and turn Bluetooth <strong>on</strong>. Put the <strong>HS-200 Headset</strong> in pairing mode, press <strong>Find Devices</strong>, choose <strong>HS-200 Headset</strong> and enter the PIN <strong>0000</strong>. Then press <strong>Test Call</strong>.',
        body: 'Why: these are the four pairing steps: on, find, PIN, test (A+ 1.3). Success looks like: the headset shows Connected, and the test call has audio.',
        waitLabel: 'Next Step: Headset Paired and Tested',
        check: () => hd6BDid('phone-bt-on') && hd6BDid('phone-bt-pairing-mode') && hd6BDid('phone-bt-paired') && hd6BDid('phone-bt-tested'),
      },
      {
        route: '#/helpdesk/m365-admin', target: '[data-hd-cloud-tab="mailboxes"], [data-hd-mailbox="support"], [data-hd-mailbox-add], [data-hd-send-as], [data-hd-full-access]',
        title: 'Add Send as on Support@',
        instruction: 'Open <strong>RITM0010162</strong> and read the approval from the mailbox owner, Celia Morales. In the <strong>Microsoft 365 Admin Center</strong>, open <strong>Shared mailboxes › support</strong>. Read <strong>Read and manage (Full Access)</strong>: Sam is already there. Then add Sam under <strong>Send as</strong>.',
        body: 'Why: Full Access opens a mailbox. Send as sends from it (KB-0107). The owner’s approval is on the request. Success looks like: Sam is listed under Send as. The screen says it can take up to an hour.',
        waitLabel: 'Next Step: Send as Added',
        check: () => hd2Rule(HD6_R, { serverSeen: 'm365-mailbox:support' }) && hd6BDid('m365-sendas-added'),
      },
      {
        route: '#/helpdesk/ticket', target: '#hd-note-input, .hd-comments, #hd-resolution-code, [data-hd-request]',
        title: 'Close Both Records',
        instruction: 'On <strong>INC0010508</strong>, <strong>attach KB-0065</strong>, then write a <strong>work note</strong> with Reported:, Tried: and Result:. Post a <strong>customer note</strong> to Sam in plain words. Resolve the ticket. On <strong>RITM0010162</strong>, write a close note with the same three parts. Then press <strong>Close the Request (Closed Complete)</strong>.',
        body: 'Why: each record says what was done for it. Success looks like: both have Reported, Tried and Result, INC0010508 is Resolved and the request is closed. A model note for INC0010508:<br><strong>Reported:</strong> new company phone yesterday; Authenticator was on the old phone, so he can’t approve sign-ins; Teams prompting on his laptop.<br><strong>Tried:</strong> verified in person per KB-0065 (badge matches directory photo, employee ID). The hardware request shows NS-PH-0002 returned and wiped, NS-PH-0001 issued. Service health: no sign-in or Exchange advisory. Required MFA re-registration. Guided Authenticator setup on NS-PH-0001. Enrolled in Company Portal. Set OneDrive to Wi-Fi only (5 GB plan). Paired the HS-200 headset.<br><strong>Result:</strong> test sign-in approved; sign-in log Success with MFA; NS-PH-0001 Compliant; Outlook mail, calendar and contacts syncing; headset test call OK.<br>A model close note for RITM0010162: Send as on support@ added for Sam Rivera per owner approval (C. Morales); Full Access was already in place; may take up to an hour to apply.',
        waitLabel: 'Next Step: Both Records Closed',
        check: () => hd2Rule(HD6_B, { attached: 'KB-0065' }) && hd2Rule(HD6_B, { note: true }) && hd2Rule(HD6_B, { comment: true }) && hd2Rule(HD6_B, { status: 'Resolved' })
          && hd2Rule(HD6_R, { note: true }) && hd6RequestClosed(),
      },
      ...HD6_MORE_STEPS,
      {
        title: 'Finish the Lab',
        instruction: 'Check worked. Press <strong>Finish</strong> to send your work to your course page.',
        body: 'Your triage, screens, commands, tickets, work notes and customer notes count once your course page confirms it saved them. There is no score. The optional extension on your course page is not part of this record.',
        finish: { label: 'Finish', href: itsPortalUrl('#/program/it-support/module/8', 'hd-m06') },
      },
    ],
  });

  /* hd-m06-ext: the optional extension of Lab 8.14 (coached set
   * its-06-extension), HD-2101 with its lockout source shown as Tier 2 work.
   * It has no completion token and is not in HD_COACH_TICKET_IDS, so nothing
   * is sent and nothing reaches the lab record. Tier 1 reads the source and
   * hands the ticket on; the fix and the unlock stay with Tier 2. */
  const HD6E_ID = 'HD-2101';
  // Extension step 2: Jordan's identity check. HD-2101 keeps it in its scenario; a
  // verification on the ticket's own console counts too.
  const hd6eVerified = () => {
    const scenario = typeof hdM01 === 'function' ? hdM01() : null;
    return (Boolean(scenario) && scenario.identity === 'callback') || hd2Rule(HD6E_ID, { verified: true });
  };
  hd2ForgetStale('hd-m06-ext', 'its-06-extension');

  MODULE_COACHES.push({
    id: 'hd-m06-ext', module: 8, name: 'Optional extension: a lockout that isn’t Tier 1\'s', role: 'Tier 1 Help Desk Technician',
    summary: 'Optional, and not part of your lab record. Jordan Bell in Finance gets unlocked and locked again. This time the saved-password fix from the lab does not apply. Find the source, see why it is Tier 2 work, and hand it on with a note. Nothing from this extension is sent to your course page.',
    home: '#/helpdesk/tickets',
    resetState: () => {
      if (typeof hdUseTicketSet === 'function') hdUseTicketSet('its-06-extension');
      // HD-2101 starts open, for the same reason as Lab 8.14's HD-2196.
      if (typeof hdState !== 'undefined' && hdState) { hdState.selectedTicketId = HD6E_ID; hdState.openedTicketId = HD6E_ID; }
    },
    allow: ['#/helpdesk/dashboard', '#/helpdesk/tickets', '#/helpdesk/ticket', '#/helpdesk/windows', '#/helpdesk/powershell', '#/helpdesk/active-directory',
      '#/helpdesk/directory', '#/helpdesk/credential-manager', '#/helpdesk/file-server', '#/helpdesk/knowledge-base'],
    steps: [
      {
        route: '#/helpdesk/ticket', target: 'select[data-hd-field="category"], select[data-hd-field="impact"], select[data-hd-field="urgency"]',
        title: 'Extension: Triage Jordan’s Lockout',
        instruction: 'Open <strong>Unlocks, then locks again</strong> (HD-2101) from <strong>Ticket Queue</strong>. Set <strong>Category</strong> Access › Account lockout and <strong>Configuration item</strong> jbell. Set <strong>Impact</strong> 2 and <strong>Urgency</strong> 1.',
        body: 'Why: a payroll analyst on a payroll day is a critical role. Success looks like: the priority shows P2. P3 is also accepted.',
        waitLabel: 'Next Step: Triaged',
        check: () => {
          const t = hd2Ticket(HD6E_ID);
          return Boolean(t) && hd6Opened(HD6E_ID) && hd2Triaged(HD6E_ID, 'Access', 'Account lockout', 'jbell', t.priority) && ['P2', 'P3'].includes(t.priority);
        },
      },
      {
        route: '#/helpdesk/ticket', target: '.hd-identity, .hd-verify, [data-hd-evidence], [data-hd-lockout="u-1005"]',
        title: 'Verify Jordan and Find the Lockout Source',
        instruction: 'Verify Jordan with <strong>KB-0024</strong>, the same first moves as in the lab. Then open <strong>Active Directory › Users › Jordan Bell</strong> and press <strong>Lockout details</strong>, then <strong>Show the Tier 2 View</strong>. Back on the ticket, open the evidence card <strong>Tier 2’s view: Task Scheduler on NS-LT-0117</strong>. Then press <strong>Open NS-LT-0117</strong> and open <strong>Credential Manager</strong> there.',
        body: 'Why: same first moves as Part A. Success looks like: the last lockout source is NS-LT-0117, Jordan’s laptop, and the domain controller’s event 4740 names the same computer. The evidence card shows <strong>FinanceReportSync</strong> running as NORTHSTAR\\jbell every 2 minutes, with a stored password last changed 90 days ago. Credential Manager on NS-LT-0117 has no saved entry, so this is not Part A’s cause. Say so in your note.',
        waitLabel: 'Next Step: Source Found',
        check: () => hd6eVerified() && hd2Rule(HD6E_ID, { serverSeen: 'ad-lockout:u-1005' }) && hd2Rule(HD6E_ID, { serverSeen: 'lockout-4740:u-1005' })
          && hd2Rule(HD6E_ID, { evidence: 'task-scheduler-ns-lt-0117' })
          && hd2Rule(HD6E_ID, { seen: 'credential-manager', computer: 'NS-LT-0117' }),
      },
      {
        route: '#/helpdesk/ticket', target: '#hd-assignment-group, [data-hd-team], .hd-handoff',
        title: 'Decide Who Owns the Fix',
        instruction: 'Search the knowledge base for <strong>keeps locking</strong> and open <strong>KB-0103</strong>. Tier 1 doesn’t change a scheduled task (KB-0024 step 6, KB-0103). Set <strong>Assignment group</strong> to <strong>Desktop Support (Tier 2)</strong> and assign the ticket. Don’t unlock Jordan yet.',
        body: 'Why: a task’s saved password is Tier 2 work. Success looks like: the ticket is with Desktop Support (Tier 2). Unlock stays for Tier 2 to do after the fix, because an unlock now would only be undone in two minutes.',
        waitLabel: 'Next Step: KB-0103 Read, Assigned to Tier 2',
        check: () => hd2Rule(HD6E_ID, { kb: 'KB-0103' }) && hd2Rule(HD6E_ID, { group: 'Desktop Support (Tier 2)' }),
      },
      {
        route: '#/helpdesk/ticket', target: '#hd-note-input, .hd-comments, .hd-handoff, [data-hd-handoff]',
        title: 'Hand It on with a Note and Tell Jordan',
        instruction: '<strong>Attach KB-0103</strong> to HD-2101. Write a <strong>handoff note</strong> with the lines Reported:, Tried:, Result: and Next action:. Then post a <strong>customer note</strong> to Jordan in plain words that says who has the ticket and when to expect an update.',
        body: 'Why: hand it on with the evidence so nobody starts again. Success looks like: the note has Reported, Tried, Result and Next action. Jordan is told who has it and when to expect an update.',
        waitLabel: 'Next Step: Handed on, Jordan Told',
        check: () => hd2Rule(HD6E_ID, { attached: 'KB-0103' }) && hd2Rule(HD6E_ID, { handoffNote: true }) && hd2Rule(HD6E_ID, { comment: true }),
      },
      {
        title: 'Back to Module 8',
        instruction: 'Extension done. Press <strong>Back to Module 8</strong> to return to your course page.',
        body: 'This extension is optional. Nothing from it is sent to your course page, and it is not part of your lab record.',
        finish: { label: 'Back to Module 8', href: itsPortalUrl('#/program/it-support/module/8') },
      },
    ],
  });

  /* ---------------------------------------------------------- hd-m04 ---- */
  /* Module 9 (key its-04) Lab 9.14, the connectivity checklist (coached set
   * its-04-guided): Part A on HD-2212 (Jonah Pryce, a dead wall jack), Part B
   * on HD-2213 (Farah Qureshi, an intranet whose address moved), Part C on
   * the request SR-2222 (a new starter's laptop joined to the domain).
   * Feedback only, no points. Every check reads saved state (the ticket's
   * console state, the computer's list of screens and lines it has run, the
   * command history), never a tick box, so a step done early passes when it
   * comes up. A typed step passes from the command history on the named
   * computer, in any letter case, with extra valid options; the only other
   * line accepted is Resolve-DnsName for nslookup and Clear-DnsClientCache for
   * ipconfig /flushdns (both earn the same key or action). A step where the
   * order gives the result its meaning also asks for the computer's key after
   * the action it follows. Steps A3, B3 and C3 are screens; their optional
   * PowerShell line earns the same key. The old HD-2104 and HD-2105 coach is
   * gone; a saved run of it starts fresh. */
  const HD4_A = 'HD-2212';
  const HD4_B = 'HD-2213';
  const HD4_R = 'SR-2222';
  const HD4_PC_A = 'NS-WS-0319';
  const HD4_PC_B = 'NS-LT-0415';
  const HD4_PC_R = 'NS-LT-0416';
  const HD4_OU = 'OU=Logistics,OU=Workstations';
  // The ticket the student opened from Tickets. A lookup counts for that
  // ticket only (hdServerPracticeTicket), so the first step of a part waits
  // until its record is open.
  const hd4Opened = (id) => typeof hdState !== 'undefined' && Boolean(hdState) && hdState.openedTicketId === id;
  // Regex sources for hdConsoleRule { typed }: the line, then any options, then the target.
  const hd4Line = (command, target) => `^${command}\\s+(?:\\S+\\s+)*["']?${target}["']?(\\s|$)`;
  const hd4Ping = (target) => hd4Line('ping(\\.exe)?', target);
  const hd4Tracert = (target) => hd4Line('tracert(\\.exe)?', target);
  const hd4Lookup = (target) => hd4Line('(?:nslookup(\\.exe)?|resolve-dnsname)', target);
  const HD4_TESTNET = '^test-netconnection(\\s|$)';
  // A typed line on that computer, and the key it earns on that computer
  // (after an action, when the order matters).
  const hd4Run = (id, computer, typed, key, after) => hd2Rule(id, { typed, computer })
    && hd2Rule(id, after ? { seen: key, computer, after } : { seen: key, computer });
  // Feedback only (no gate): a student who flushed before any ping got the
  // PC's remembered answer is told what that ping would have shown.
  const hd4FlushFirstNote = () => (hd2Rule(HD4_B, { action: 'dns-flush' }) && !hd2Rule(HD4_B, { seen: 'ping-stale:intranet.northstar.example', computer: HD4_PC_B })
    ? ' <strong>Note:</strong> You flushed before checking what the old answer was. Next time, ping first so you can see the stale reply.' : '');
  // The request itself is closed (Closed Complete), the state the instructor
  // sheet reads. Resolving the record alone leaves it Open.
  const hd4RequestClosed = () => {
    const t = hd2Ticket(HD4_R);
    return Boolean(t) && Boolean(t.request) && /^closed/i.test(String(t.request.state || ''));
  };
  // With parts=2 (HD_PARTS; 2026-12-28) Part E, the Training Router, follows
  // Part C on its own set. Without it the lab is as before.
  const HD4_PARTS = typeof HD_PARTS !== 'undefined' && HD_PARTS.on;
  hd2ForgetStale('hd-m04', ['its-04-guided', 'its-04-guided-de']);

  MODULE_COACHES.push({
    id: 'hd-m04', module: 9, name: 'Guided Lab: the connectivity checklist', role: 'Tier 1 Help Desk Technician',
    summary: 'Work through the connectivity checklist on two calls and a request. A new starter has no internet at his desk: find out whether it is one person or many, check the link, then the address, the path and the services. A docked laptop can’t open the intranet: find out why. Then join a new starter’s laptop to the domain, in the right place. Feedback only, no score.',
    completionToken: 'hd-m04', home: '#/helpdesk/tickets',
    resetState: () => {
      if (typeof hdUseTicketSet === 'function') hdUseTicketSet(HD4_PARTS ? 'its-04-guided-de' : 'its-04-guided');
      // HD-2212 starts open: the ticket view shows a ticket before one is
      // opened, and lookups count only for an opened ticket.
      if (typeof hdState !== 'undefined' && hdState) { hdState.selectedTicketId = HD4_A; hdState.openedTicketId = HD4_A; }
    },
    allow: ['#/helpdesk/dashboard', '#/helpdesk/tickets', '#/helpdesk/ticket', '#/helpdesk/windows', '#/helpdesk/powershell', '#/helpdesk/settings-network',
      '#/helpdesk/network-closet', '#/helpdesk/change-log', '#/helpdesk/dns', '#/helpdesk/active-directory', '#/helpdesk/settings-about',
      '#/helpdesk/knowledge-base', '#/helpdesk/directory', ...(HD4_PARTS ? ['#/helpdesk/training-router'] : [])],
    steps: [
      /* ---- Part A: HD-2212, Jonah Pryce, "No internet at my new desk" ---- */
      {
        route: '#/helpdesk/ticket', target: 'select[data-hd-field="category"], select[data-hd-field="impact"], select[data-hd-field="urgency"]',
        title: 'Part A: Triage Jonah’s Call',
        instruction: 'Phone call, 08:40. Jonah Pryce says: “Hi, it’s Jonah. I started today in Purchasing. My computer says there’s no internet, it’s got a little globe with a line through it. Facilities set the desk up yesterday. Hannah next to me is fine.” Triage <strong>No internet at my new desk</strong> (INC0010523): <strong>Category</strong> Network › Wired connectivity, <strong>Configuration item</strong> NS-WS-0319, <strong>Contact type</strong> Phone, <strong>Impact</strong> 3 and <strong>Urgency</strong> 1.',
        body: 'Why: One person who can’t work at all: the matrix gives P3. Success looks like: Priority shows <strong>P3</strong>.',
        waitLabel: 'Next Step: Triaged as P3',
        check: () => hd4Opened(HD4_A) && hd2Triaged(HD4_A, 'Network', 'Wired connectivity', HD4_PC_A, 'P3'),
      },
      {
        route: '#/helpdesk/ticket', target: '.hd-chat, .hd-caller',
        title: 'Checklist Question 1: One Person or Many?',
        instruction: 'Find out whether this is one person or many. In the chat on INC0010523, ask Jonah about Hannah, and search the queue for floor 2 tickets.',
        body: 'Why: One-or-many decides everything that follows. Success looks like: Hannah Cole (NS-WS-0318) is working; no other floor 2 tickets. <strong>One person</strong>.',
        waitLabel: 'Next Step: One Person, Not Many',
        check: () => hd2Rule(HD4_A, { chat: ['others'] }),
      },
      {
        route: '#/helpdesk/ticket', target: '[data-hd-machines], [data-hd-tools="settings-network"], .hd-chat',
        title: 'Look at the Link First',
        instruction: 'Look at the network link on Jonah’s PC. On INC0010523, press <strong>Open NS-WS-0319</strong>, then open <strong>Settings › Network &amp; internet</strong>. Then ask Jonah whether the light next to the network port is on. <details><summary>Show me the command</summary>Optional, in PowerShell on NS-WS-0319: <code>Get-NetAdapter</code></details>',
        body: 'Why: Physical first. No link means a cable, jack or switch-port problem, not an address problem. Success looks like: <strong>Ethernet: Network cable unplugged.</strong> Jonah: “There’s no light at all”.',
        waitLabel: 'Next Step: No Link, No Light',
        check: () => hd2Rule(HD4_A, { seen: 'settings-network', computer: HD4_PC_A }) && hd2Rule(HD4_A, { chat: ['light'] }),
      },
      {
        route: '#/helpdesk/ticket', target: '[data-hd-closet-card], [data-hd-closet-open], [data-hd-evidence="jack-2f14"]',
        title: 'Read the Network Closet',
        instruction: 'Open the <strong>Network closet</strong> card for floor 2 on INC0010523. Find jack <strong>2F-14</strong> and jack <strong>2F-15</strong> (the empty desk beside him). Then go back to the ticket and open Network Operations’ evidence card for 2F-14.',
        body: 'Why: The closet is Network Operations’ room. You read it to know where the fault is and who fixes it. Success looks like: 2F-14 → patch-panel port 2-14 → <strong>Not patched</strong>. 2F-15 → port 2-15 → NS-SW-2F Gi1/0/15, <strong>link light green</strong>, VLAN 10. The evidence card: “Toner probe: 2F-14 is panel port 2-14. Cable tester: pass, wires 1–8. Not patched to the switch”.',
        waitLabel: 'Next Step: Closet and Evidence Card Read',
        check: () => hd2Rule(HD4_A, { serverSeen: 'closet:floor-2' }) && hd2Rule(HD4_A, { evidence: 'jack-2f14' }),
      },
      {
        route: '#/helpdesk/ticket', target: '.hd-chat, .hd-caller',
        title: 'Move Jonah to a Known-good Jack',
        instruction: 'In the chat on INC0010523, ask Jonah to move his cable from 2F-14 to <strong>2F-15</strong>.',
        body: 'Why: A known-good jack proves the PC and its cable are fine. Success looks like: Settings: <strong>Ethernet: Connected, 1.0 Gbps</strong>.',
        waitLabel: 'Next Step: Cable Moved to 2F-15',
        check: () => hd2Rule(HD4_A, { action: 'cable-connected' }),
      },
      {
        route: '#/helpdesk/ticket', target: '[data-hd-machines], #hd-ps-input',
        title: 'Read the Address on the PC',
        instruction: 'On NS-WS-0319, open <strong>PowerShell</strong> and show the PC’s address, now that it has a link. Read it before renewing the lease. <details><summary>Show me the command</summary><code>ipconfig</code></details>',
        body: 'Why: Link first, then the address. Success looks like: <code>Autoconfiguration IPv4 Address . . : 169.254.33.10</code>, no default gateway. <strong>APIPA</strong>: it gave itself an address while it was unplugged.',
        waitLabel: 'Next Step: APIPA Address Read',
        check: () => hd2Rule(HD4_A, { seen: 'ipconfig:apipa', computer: HD4_PC_A, after: 'cable-connected' }),
      },
      {
        route: '#/helpdesk/powershell', target: '#hd-ps-input',
        title: 'Read Everything About the Adapter',
        instruction: 'On NS-WS-0319, read everything about the adapter, including its hardware ID. <details><summary>Show me the command</summary><code>ipconfig /all</code></details>',
        body: 'Why: Read everything about the adapter, including its hardware ID. Success looks like: DHCP Enabled <strong>Yes</strong> · Physical Address <strong>3C-52-82-4A-19-07</strong> · no DHCP server listed.',
        waitLabel: 'Next Step: Every Adapter Detail Read on NS-WS-0319',
        check: () => hd2Rule(HD4_A, { typed: '^ipconfig(\\.exe)?\\s+/all(\\s|$)', computer: HD4_PC_A }),
      },
      {
        route: '#/helpdesk/powershell', target: '#hd-ps-input',
        title: 'Ask DHCP for a Fresh Address',
        instruction: 'On NS-WS-0319, let go of the PC’s old address, then ask DHCP for a new one now that there is a link. Then open <strong>Settings › Network &amp; internet › Ethernet › Hardware Properties</strong>, then open <strong>Edit IP Settings</strong>, read <strong>Automatic (DHCP)</strong>, and <strong>Cancel</strong>. <details><summary>Show me the command</summary><code>ipconfig /release</code> then <code>ipconfig /renew</code></details>',
        body: 'Why: The client-side fix: ask DHCP for a fresh address now there’s a link. Then see what a healthy Northstar PC looks like. Success looks like: IPv4 <strong>10.20.10.141</strong>, mask 255.255.255.0, gateway <strong>10.20.10.1</strong>, DHCP server 10.20.0.20, DNS 10.20.0.10 and 10.20.0.11, lease expires in 8 days. Hardware Properties: <strong>IP assignment: Automatic (DHCP) · DNS server assignment: Automatic (DHCP)</strong>; then open Edit IP Settings, read <strong>Automatic (DHCP)</strong>, and Cancel.',
        waitLabel: 'Next Step: Address Renewed, Hardware Properties Read',
        check: () => hd2Rule(HD4_A, { actionsAfter: { after: 'ip-release', action: 'ip-renew' } })
          && hd2Rule(HD4_A, { seen: 'net-adapter:Ethernet', computer: HD4_PC_A, after: 'ip-renew' })
          && hd2Rule(HD4_A, { seen: 'net-edit:Ethernet', computer: HD4_PC_A, after: 'ip-renew' }),
      },
      {
        route: '#/helpdesk/powershell', target: '#hd-ps-input',
        title: 'Test the Path: Gateway, a Company Server, the Way Out',
        instruction: 'On NS-WS-0319, test the path in three steps: the gateway, then a company server, then the way out to the internet. <details><summary>Show me the command</summary><code>ping 10.20.10.1</code>, then <code>ping files.northstar.example</code>, then <code>tracert www.example.com</code></details>',
        body: 'Why: Checklist question 4: the gateway, then a company server, then the way out. Success looks like: Replies in 1–2 ms; <code>files</code> is <strong>10.20.0.30</strong> and replies; tracert lists 10.20.10.1, then 10.20.255.1 (<code>nsfw01</code>, the firewall), then 10.20.255.2 (<code>nsrtr-fiber</code>), then the provider’s hops.',
        waitLabel: 'Next Step: Gateway, Files and the Way Out Tested',
        check: () => hd4Run(HD4_A, HD4_PC_A, hd4Ping('10\\.20\\.10\\.1'), 'ping:10.20.10.1', 'ip-renew')
          && HD_FILE_SERVER_NAMES.some((name) => hd4Run(HD4_A, HD4_PC_A, hd4Ping('(files|ns-file01)(\\.northstar\\.example)?'), `ping:${name}`, 'ip-renew'))
          && hd4Run(HD4_A, HD4_PC_A, hd4Tracert('www\\.example\\.com'), 'tracert:www.example.com', 'ip-renew'),
      },
      {
        route: '#/helpdesk/powershell', target: '#hd-ps-input',
        title: 'Check the Services: File Shares and DNS',
        instruction: 'On NS-WS-0319, check that the file share service and the DNS service answer. The port number says which service. <details><summary>Show me the command</summary><code>Test-NetConnection files.northstar.example -Port 445</code>, then <code>Test-NetConnection dc01.northstar.example -Port 53</code></details>',
        body: 'Why: Checklist question 6: are the services there? The port number says which service (Table 9 in Lesson 9.3). Success looks like: Both <strong>TcpTestSucceeded : True</strong>. File shares (445) and DNS (53) answer.',
        waitLabel: 'Next Step: Ports 445 and 53 Tested',
        check: () => HD_FILE_SERVER_NAMES.some((name) => hd4Run(HD4_A, HD4_PC_A, HD4_TESTNET, `port:${name}:445`, 'ip-renew'))
          && hd4Run(HD4_A, HD4_PC_A, HD4_TESTNET, 'port:dc01.northstar.example:53', 'ip-renew'),
      },
      {
        route: '#/helpdesk/ticket', target: '.hd-team-messages, #hd-note-input, .hd-comments, #hd-resolution-code',
        title: 'Hand 2F-14 to Network Operations, Then Close the Ticket',
        instruction: 'On INC0010523, use <strong>Message another team</strong> to tell <strong>Network Operations</strong> about 2F-14. Then write the <strong>work note</strong> with the lines Reported:, Tried:, Result: and Next action:, post a <strong>customer note</strong> to Jonah in plain words, set the resolution code to <strong>Workaround provided</strong> and resolve the ticket.',
        body: 'Why: You fixed Jonah; the jack is theirs to patch. The note is how the next person knows. Success looks like: The message names the jack, the panel port and that Jonah is on 2F-15. Note has Reported / Tried / Result / Next action; customer note is plain language; ticket <strong>Resolved</strong>. A model note:<br><strong>Reported:</strong> New starter, first day; desk PC NS-WS-0319 shows no internet; the colleague beside him is fine.<br><strong>Tried:</strong> One user only (H. Cole working; no other floor 2 tickets). Ethernet “Network cable unplugged”, no link light. Closet: jack 2F-14 → panel port 2-14 not patched (Network Operations’ toner and cable test: cable passes). Moved the cable to jack 2F-15: link up at 1 Gbps. Still APIPA (169.254.33.10); ipconfig /release and /renew: 10.20.10.141, gateway 10.20.10.1, DNS 10.20.0.10/11, DHCP. Gateway and files reply; tracert out through nsfw01 and the fiber router; files:445 and dc01:53 answer.<br><strong>Result:</strong> Jonah working from jack 2F-15.<br><strong>Next action:</strong> Network Operations to patch jack 2F-14 (port 2-14 to NS-SW-2F); Service Desk to tell Jonah when he can move back.<br>A model customer note: Hi Jonah, welcome! Your computer and its cable are fine. The network socket at your desk hasn’t been connected in our network room yet, so we’ve moved you to the socket at the desk beside you, and everything’s working. Our network team will connect yours, and we’ll let you know when you can plug back in. – Riley',
        waitLabel: 'Next Step: INC0010523 Messaged, Noted and Resolved',
        check: () => hd2Rule(HD4_A, { teamMessage: 'netops-2f14' }) && hd2Rule(HD4_A, { note: true }) && hd2Rule(HD4_A, { comment: true })
          && hd2Rule(HD4_A, { code: 'Workaround provided' }) && hd2Rule(HD4_A, { status: 'Resolved' }),
      },
      /* ---- Part B: HD-2213, Farah Qureshi, "The intranet won't open" ---- */
      {
        route: '#/helpdesk/ticket', target: 'select[data-hd-field="category"], select[data-hd-field="impact"], select[data-hd-field="urgency"]',
        title: 'Part B: Triage Farah’s Chat',
        instruction: 'Open <strong>The intranet won’t open</strong> (INC0010524) from <strong>Ticket Queue</strong>. Chat, 09:05. Farah Qureshi in Marketing says: “Hi, the intranet won’t open for me. It says ‘This site can’t be reached’. Leah next to me can open it fine. I had it open first thing this morning, around 8:10, then it just stopped.” Triage it: <strong>Category</strong> Network › Website or intranet access, <strong>Configuration item</strong> NS-LT-0415, <strong>Contact type</strong> Chat, <strong>Impact</strong> 3 and <strong>Urgency</strong> 2.',
        body: 'Why: One person; everything except the intranet works. Success looks like: Priority shows <strong>P4</strong>.',
        waitLabel: 'Next Step: INC0010524 Opened, Triaged as P4',
        check: () => hd4Opened(HD4_B) && hd2Triaged(HD4_B, 'Network', 'Website or intranet access', HD4_PC_B, 'P4'),
      },
      {
        route: '#/helpdesk/ticket', target: '[data-hd-machines], #hd-ps-input',
        title: 'Read Every Adapter on the Laptop',
        instruction: 'On INC0010524, press <strong>Open NS-LT-0415</strong>, open <strong>PowerShell</strong> there and read every adapter on the laptop. <details><summary>Show me the command</summary><code>ipconfig /all</code></details>',
        body: 'Why: Read <strong>every</strong> adapter. A docked laptop has two, and Windows uses the wired one first. Success looks like: <strong>Ethernet 2 (Dock USB Ethernet):</strong> DHCP Yes, 10.20.10.177, gateway 10.20.10.1, DNS 10.20.0.10/11. <strong>Wi-Fi:</strong> Northstar-Corp, DHCP Yes, 10.20.10.178, same gateway and DNS. Both healthy.',
        waitLabel: 'Next Step: Both Adapters Read on NS-LT-0415',
        check: () => hd2Rule(HD4_B, { typed: '^ipconfig(\\.exe)?\\s+/all(\\s|$)', computer: HD4_PC_B }),
      },
      {
        route: '#/helpdesk/ticket', target: '[data-hd-machines], [data-hd-tools="settings-network"], [data-hd-net-wifi]',
        title: 'Learn What Good Wi-Fi Looks Like',
        instruction: 'On NS-LT-0415, open <strong>Settings › Network &amp; internet</strong>, then the Wi-Fi network <strong>Northstar-Corp › Properties</strong>. <details><summary>Show me the command</summary>Optional, in PowerShell on NS-LT-0415: <code>netsh wlan show interfaces</code></details>',
        body: 'Why: Learn what good Wi-Fi looks like before you meet bad Wi-Fi. Success looks like: Protocol Wi-Fi 6 (802.11ax) · Security <strong>WPA3-Enterprise</strong> · Band <strong>5 GHz</strong> · Channel 44 · Link speed 600 Mbps.',
        waitLabel: 'Next Step: Wi-Fi Properties Read',
        check: () => hd2Rule(HD4_B, { seen: 'wifi-properties', computer: HD4_PC_B }),
      },
      {
        route: '#/helpdesk/powershell', target: '#hd-ps-input',
        title: 'Does the Name Reach a Server?',
        instruction: 'On NS-LT-0415, test whether the intranet’s name reaches a server. <details><summary>Show me the command</summary><code>ping intranet.northstar.example</code></details>',
        body: 'Why: Does the name reach a server? Success looks like: <code>Pinging intranet.northstar.example [10.20.0.45]</code> … <strong>Request timed out</strong> four times.',
        waitLabel: 'Next Step: The Name Tested on NS-LT-0415',
        check: () => hd4Run(HD4_B, HD4_PC_B, hd4Ping('intranet(\\.northstar\\.example)?'), 'ping:intranet.northstar.example'),
      },
      {
        route: '#/helpdesk/powershell', target: '#hd-ps-input',
        title: 'Ask the DNS Server Directly',
        instruction: 'On NS-LT-0415, ask the DNS server for the intranet’s address, instead of using what the PC remembers. <details><summary>Show me the command</summary><code>nslookup intranet.northstar.example</code> (or <code>Resolve-DnsName intranet.northstar.example</code>)</details>',
        body: 'Why: <code>nslookup</code> asks the DNS server directly; <code>ping</code> used what the PC remembered. Success looks like: Server <code>dc01.northstar.example</code> (10.20.0.10). Name <code>intranet.northstar.example</code>, Address <strong>10.20.0.50</strong>. <strong>Two different addresses</strong> for one name.',
        waitLabel: 'Next Step: The DNS Server Asked Directly',
        check: () => hd4Run(HD4_B, HD4_PC_B, hd4Lookup('intranet(\\.northstar\\.example)?'), 'nslookup:intranet.northstar.example'),
      },
      {
        route: '#/helpdesk/change-log', target: '[data-hd-change-log], [data-hd-change-detail], [data-hd-dns]',
        title: 'Find the Change That Lines Up',
        instruction: 'Open the <strong>Change Log</strong> and open <strong>CHG-7802</strong>. Then open the <strong>DNS</strong> screen and read the <code>intranet</code> record. If you opened another record, open INC0010524 again first: the lookup counts for the ticket that is open.',
        body: 'Why: A change that lines up with the symptom is the fastest evidence there is (Module 7). Success looks like: CHG-7802, today <strong>08:30</strong>: “Move the intranet to NS-APP01; DNS A record intranet → 10.20.0.50 (was 10.20.0.45)”, J. Keller, Completed. DNS: <code>intranet</code> A 10.20.0.50, TTL 3600. Farah opened it at 08:10, before the move, so her PC kept the old answer for up to an hour.',
        waitLabel: 'Next Step: CHG-7802 and the Intranet Record Read',
        // The DNS screen's own key (dns-zone) keeps the nslookup step from
        // passing the read of the screen.
        check: () => hd2Rule(HD4_B, { serverSeen: 'change:CHG-7802' }) && hd2Rule(HD4_B, { serverSeen: 'dns-zone' })
          && hd2Rule(HD4_B, { serverSeen: 'dns-record:intranet:A' }),
      },
      {
        route: '#/helpdesk/powershell', target: '#hd-ps-input, .hd-chat',
        title: 'Clear the Old Answer, Then Prove It Works',
        // A getter, so the note shows once the student has flushed. Feedback
        // only: the step passes either way.
        get instruction() { return 'On NS-LT-0415, clear the PC’s remembered answer, then prove the name and the web service both work. Then, in the chat on INC0010524, ask Farah to reload the page.' + hd4FlushFirstNote() + ' <details><summary>Show me the command</summary><code>ipconfig /flushdns</code>, then <code>ping intranet.northstar.example</code>, then <code>Test-NetConnection intranet.northstar.example -Port 443</code> (<code>Clear-DnsClientCache</code> clears the same answer)</details>'; },
        body: 'Why: Clear the old answer, then prove the name and the web service both work. Success looks like: <code>Successfully flushed the DNS Resolver Cache.</code> · ping <code>[10.20.0.50]</code> replies · <strong>TcpTestSucceeded : True</strong> · Farah: “It’s back”.',
        waitLabel: 'Next Step: Cache Cleared, Intranet Answers, Farah Confirms',
        check: () => hd2Rule(HD4_B, { action: 'dns-flush' })
          && hd4Run(HD4_B, HD4_PC_B, hd4Ping('intranet(\\.northstar\\.example)?'), 'ping:intranet.northstar.example', 'dns-flush')
          && hd4Run(HD4_B, HD4_PC_B, HD4_TESTNET, 'port:intranet.northstar.example:443', 'dns-flush')
          && hd2Rule(HD4_B, { confirmed: 'reload' }),
      },
      {
        route: '#/helpdesk/ticket', target: '#hd-note-input, .hd-comments, #hd-resolution-code',
        title: 'Write the Note and the Customer Note, Then Resolve',
        instruction: 'On INC0010524, write the <strong>work note</strong> with the lines Reported:, Tried: and Result:. Post a <strong>customer note</strong> to Farah in plain words, with no technical terms in it. Then resolve the ticket.',
        body: 'Why: The customer note is checked for jargon. Success looks like: No “DNS”, “cache”, “flush”, “IP”, “10.20” or “CHG” in the customer note. Ticket <strong>Resolved</strong>. A model note:<br><strong>Reported:</strong> Intranet “This site can’t be reached” since about 08:10 visit; colleague can open it.<br><strong>Tried:</strong> Dock Ethernet and Wi-Fi both DHCP, company DNS, healthy; Wi-Fi 5 GHz WPA3-Enterprise. ping intranet → 10.20.0.45, timed out; nslookup intranet → 10.20.0.50. CHG-7802 (08:30 today) moved the intranet to 10.20.0.50; the PC had cached the old address. ipconfig /flushdns: ping intranet → 10.20.0.50 replies; intranet:443 answers.<br><strong>Result:</strong> Farah confirmed the intranet opens.<br>A model customer note: Hi Farah, the intranet is working for you again. It moved to a new server at 8:30 this morning, and your computer was still trying the old one because you’d opened it just before the move. We’ve cleared that, so it goes to the new server now. Anyone else who sees this can simply wait an hour or call us. We’re closing your ticket now. – Riley',
        waitLabel: 'Next Step: INC0010524 Noted and Resolved',
        check: () => hd2Rule(HD4_B, { note: true }) && hd2Rule(HD4_B, { comment: true }) && hd2Rule(HD4_B, { status: 'Resolved' }),
      },
      /* ---- Part C: SR-2222, a new starter's laptop for Kenji Watanabe ---- */
      {
        route: '#/helpdesk/ticket', target: '[data-hd-request], .hd-kb-search, .hd-related-knowledge, [data-hd-kb-attach]',
        title: 'Part C: Read the Request and KB-0097',
        instruction: 'Open <strong>RITM0010164</strong> from <strong>Ticket Queue</strong>. Monica Hall (Logistics Manager) asked yesterday: “New starter laptop setup. Kenji Watanabe, Logistics Planner, starts tomorrow. Laptop NS-LT-0416 is on the Service Desk build bench.” Read who requested it, who approved it and who it is for. Then open <strong>KB-0097</strong> in the knowledge base and attach it to the request.',
        body: 'Why: A request is planned work, and its approval is what lets you do it (Module 2). Success looks like: Requested by Monica Hall · Approved · Requested for Kenji Watanabe · <strong>no SLA bar</strong>.',
        waitLabel: 'Next Step: RITM0010164 Opened, KB-0097 Read and Attached',
        check: () => hd4Opened(HD4_R) && hd2Rule(HD4_R, { kb: 'KB-0097' }) && hd2Rule(HD4_R, { attached: 'KB-0097' }),
      },
      {
        route: '#/helpdesk/ticket', target: '[data-hd-machines], #hd-ps-input',
        title: 'Check the Bench Laptop Can Find the Domain',
        instruction: 'On RITM0010164, press <strong>Open NS-LT-0416</strong> (wired, at the bench) and open <strong>PowerShell</strong> there. Read the laptop’s network settings, then ask the DNS server where the domain’s controllers are. <details><summary>Show me the command</summary><code>ipconfig /all</code>, then <code>nslookup northstar.example</code> (or <code>Resolve-DnsName northstar.example</code>)</details>',
        body: 'Why: A join needs company DNS first: it’s how the laptop finds a domain controller. Success looks like: Ethernet: DHCP Yes, 10.20.10.203, DNS <strong>10.20.0.10</strong> and 10.20.0.11. <code>northstar.example</code> → <strong>10.20.0.10, 10.20.0.11</strong> (the domain controllers).',
        waitLabel: 'Next Step: Settings and Domain Controllers Read',
        check: () => hd2Rule(HD4_R, { typed: '^ipconfig(\\.exe)?\\s+/all(\\s|$)', computer: HD4_PC_R })
          && hd4Run(HD4_R, HD4_PC_R, hd4Lookup('northstar\\.example'), 'nslookup:northstar.example'),
      },
      {
        route: '#/helpdesk/settings-about', target: '[data-hd-tools="settings-about"], [data-hd-join], [data-hd-join-start]',
        title: 'Join the Laptop to the Domain',
        instruction: 'On NS-LT-0416, open <strong>Settings › System › About › Domain or Workgroup › Change</strong>. Join the domain <code>northstar.example</code>, choose <strong>Use the Provisioning Account (KB-0097)</strong>, pick the OU <strong>OU=Logistics,OU=Workstations</strong>, then restart. Pick the OU with care: a laptop joins once. If you chose the wrong OU, open the <strong>Dashboard</strong>, press <strong>Reset Shift</strong>, then start the lab again from your course page. <details><summary>Show me the command</summary>Optional, in PowerShell on NS-LT-0416: <code>Add-Computer -DomainName northstar.example -OUPath "OU=Logistics,OU=Workstations" -Restart</code></details>',
        body: 'Why: The right account and the right place. A computer in the wrong OU gets the wrong policies (Module 7). Success looks like: “Welcome to the northstar.example domain.” The laptop restarts.',
        waitLabel: 'Next Step: Joined Into Logistics, Restarted',
        check: () => hd2Did(HD4_R, 'domain-join', (a) => a.ou === HD4_OU) && hd2Rule(HD4_R, { actionsAfter: { after: 'domain-join', action: 'restart' } }),
      },
      {
        route: '#/helpdesk/powershell', target: '#hd-ps-input, [data-hd-ad-computer], #hd-note-input',
        title: 'Check the Policies Arrived and the Object Is in the Right Place, Then Close the Request',
        instruction: 'On NS-LT-0416, bring in the company’s policies. <details><summary>Show me the command</summary><code>gpupdate /force</code></details> Then open <strong>Active Directory › Computers</strong>, find <strong>NS-LT-0416</strong> and press <strong>Open</strong> on its row. Then, on RITM0010164, write the <strong>work note</strong> with the lines Reported:, Tried: and Result:, and close the request (<strong>Closed Complete</strong>). If you opened another record, open RITM0010164 again first: the lookup counts for the ticket that is open.',
        body: 'Why: Prove the policies arrived and the object is where it should be. Success looks like: <code>Computer Policy update has completed successfully.</code> · NS-LT-0416 in <strong>OU=Logistics,OU=Workstations</strong> · RITM <strong>Closed Complete</strong>. A model note: Reported: approved new starter laptop setup for K. Watanabe (Logistics), starts tomorrow. Tried: NS-LT-0416 wired on the build bench, DHCP, company DNS; nslookup northstar.example returned both domain controllers; joined northstar.example with the provisioning account per KB-0097 into OU=Logistics,OU=Workstations; restarted; gpupdate /force completed. Result: NS-LT-0416 in OU=Logistics,OU=Workstations; ready for Kenji tomorrow.',
        waitLabel: 'Next Step: Policies Applied, Object Found, Request Closed',
        check: () => hd4Run(HD4_R, HD4_PC_R, '^gpupdate(\\.exe)?\\s+/force(\\s|$)', 'gpupdate', 'restart')
          && hd2Rule(HD4_R, { serverSeen: 'ad-computer:' + HD4_PC_R }) && hd2Rule(HD4_R, { note: true }) && hd4RequestClosed(),
      },
      {
        title: 'Finish the Lab',
        instruction: 'Check worked. Press <strong>Finish</strong> to send your work to your course page.',
        body: 'Your triage, screens, commands, tickets, work notes and customer notes count once your course page confirms it saved them. There is no score.',
        finish: { label: 'Finish', href: itsPortalUrl('#/program/it-support/module/9', 'hd-m04') },
      },
    ],
  });
  // Part D: "A Laptop for the Lakeland Desk" on HD-2360 (2026-12-29).
  const HD4_D = 'HD-2360';
  const HD4_PC_D = 'NS-LT-0482';
  const hd4D = (rule) => hd2Rule(HD4_D, rule);
  const hd4Seen = (seen, after) => hd4D(after ? { seen, computer: HD4_PC_D, after } : { seen, computer: HD4_PC_D });
  const hd4Is = (path, value) => hd4D({ machine: { computer: HD4_PC_D, path, value } });
  const hd4Acted = (action, values) => hd4D({ action, with: values });
  // The last Wi-Fi network joined, and whether the proxy was tried before it.
  const hd4BackOnDesk = () => {
    const ids = hd2Actions(HD4_D).map((a) => (a.id === 'wifi-connect' ? `wifi:${a.ssid}` : a.id));
    const joins = ids.filter((id) => id.startsWith('wifi:'));
    return joins[joins.length - 1] === 'wifi:Bluebird-Desk' && ids.lastIndexOf('wifi:Bluebird-Desk') > ids.lastIndexOf('proxy-on');
  };
  const hd4Step = (id, title, target, instruction, why, success, waitLabel, check) => ({
    route: '#/helpdesk/ticket', target, title: `Part D: ${title}`, instruction, body: `Why: ${why} Success looks like: ${success}`,
    waitLabel: `Next Step: ${waitLabel}`, check: () => check() === true,
  });
  const HD4_D_STEPS = [
    hd4Step('D1', 'Triage Calista’s Request', 'select[data-hd-field="category"], select[data-hd-field="impact"], select[data-hd-field="urgency"]',
      'Open <strong>Get my laptop ready for the Lakeland returns desk</strong> (INC0010627) from <strong>Ticket Queue</strong>. Set <strong>Category</strong> Hardware › New device setup, <strong>Configuration item</strong> NS-LT-0482, <strong>Impact</strong> 3, <strong>Urgency</strong> 2. Assign it to yourself. Open <strong>KB-0166</strong>.',
      'Every ticket starts the same way.', 'P4, assigned to you.', 'Triaged, Assigned, KB-0166 Read',
      () => hd4Opened(HD4_D) && hd2Triaged(HD4_D, 'Hardware', 'New device setup', HD4_PC_D, 'P4') && hd2Ticket(HD4_D).assignedTechnician === 'Riley Morgan' && hd4D({ kb: 'KB-0166' })),
    hd4Step('D2', 'Test the Laptop’s Own TCP/IP', '[data-hd-machines], #hd-ps-input',
      'Before you plug in a cable, open <strong>PowerShell</strong> on NS-LT-0482 and test the laptop’s own TCP/IP. <details><summary>Show me the command</summary><code>ping 127.0.0.1</code></details>',
      'If this fails, nothing else can work.', 'Four replies, with no cable and no Wi-Fi.', 'The Laptop Answers Itself',
      () => hd4Seen('ping:127.0.0.1')),
    hd4Step('D3', 'Plug In and Read the Domain', '[data-hd-tools="settings-about"], [data-hd-machines]',
      'On INC0010627, press <strong>Plug in the bench cable</strong>. Then open <strong>Settings › System › About</strong> and read whether the laptop is in a domain or a workgroup.',
      'One work account must open every share.', 'Domain: <code>northstar.example</code>.', 'Cable In, Domain Read',
      () => hd4Acted('cable-connected', { adapter: 'Ethernet' }) && hd4Seen('settings-about')),
    hd4Step('D4', 'Open the Returns Folder', '[data-hd-tools="network-explorer"], [data-hd-explorer]',
      'In <strong>File Explorer</strong>’s address bar, type <code>\\\\NS-FILE01\\Operations</code> and open the <strong>Returns</strong> folder.',
      'A network path is the quickest test that the share opens for this user.', 'The Returns folder shows three files.', 'Returns Folder Opened',
      () => hd4Seen('share:\\\\ns-file01\\operations\\returns')),
    hd4Step('D5', 'Map Drive R', '[data-hd-map], [data-hd-map-form], [data-hd-explorer]',
      'Choose <strong>Map Network Drive</strong>. Letter <strong>R</strong>, path <code>\\\\NS-FILE01\\Operations\\Returns</code>, <strong>Reconnect at Sign-In</strong> ticked.',
      'She opens it every day. The tick is what keeps it tomorrow.', 'Drive R shows under This PC.', 'Drive R Mapped',
      () => hd4Acted('drive-mapped', { letter: 'R', path: '\\\\NS-FILE01\\Operations\\Returns', reconnect: true })),
    hd4Step('D6', 'Add the Purchasing Printer', '[data-hd-tools="network-explorer"], [data-hd-explorer]',
      'Type <code>\\\\NS-PRINT01</code> in the address bar. Choose <strong>Connect</strong> on <strong>NS-PUR-LJ01</strong>.',
      'A printer on the print server works whether or not a coworker’s PC is on.', 'NS-PUR-LJ01 shows in Printers &amp; scanners.', 'Printer Connected',
      () => hd4D({ printerInstalled: { computer: HD4_PC_D, printer: '\\\\NS-PRINT01\\NS-PUR-LJ01' } })),
    hd4Step('D7', 'Know What Healthy Looks Like', '[data-hd-tools="settings-network"], [data-hd-machines]',
      'Open <strong>Settings › Network &amp; internet › Ethernet › Hardware Properties</strong>. Read the IP assignment, the address, the mask, the gateway and the DNS servers.',
      'Know what healthy looks like before she leaves.', 'Automatic (DHCP), 10.20.10.236, mask 255.255.255.0, gateway 10.20.10.1, DNS 10.20.0.10 and 10.20.0.11.', 'Healthy Settings Read',
      () => hd4Seen('net-adapter:Ethernet')),
    hd4Step('D8', 'Give the Label Printer Its Own Address', '[data-hd-tools="settings-network"], [data-hd-machines]',
      'On INC0010627, press <strong>Connect the label printer to the USB network adapter</strong>. Then edit the IP settings of <strong>Ethernet 3</strong>: Manual, <code>192.168.50.10</code>, mask <code>255.255.255.0</code>, <strong>gateway and DNS blank</strong>. Then, in <strong>PowerShell</strong>, test that the label printer answers. <details><summary>Show me the command</summary><code>ping 192.168.50.20</code></details>',
      'Nothing on that one cable hands out addresses. A gateway here could pull her internet traffic onto the printer’s cable.', 'Four replies from the printer. The office network still works.', 'Label Printer Answers',
      () => hd4D({ action: 'plug-label' }) && hd4Is(['network', 'adapters', '1', 'ip', 'address'], '192.168.50.10') && hd4Is(['network', 'adapters', '1', 'ip', 'mask'], '255.255.255.0')
        && hd4Is(['network', 'adapters', '1', 'ip', 'gateway'], '') && hd4Is(['network', 'adapters', '1', 'ip', 'dnsServers', 'length'], 0) && hd4Seen('ping:192.168.50.20', 'plug-label') && hd4Seen('ping:192.168.50.20', 'ip-settings')),
    hd4Step('D9', 'Check the Firewall', '[data-hd-tools="firewall"], .hd-settings-view',
      'Open <strong>Firewall &amp; network protection</strong> (the exam’s name: Windows Defender Firewall). Read the state of each profile, then open <strong>Allowed apps</strong>. <strong>Northstar Label Bridge</strong> is ticked for Private <strong>and</strong> Public. Untick Public.',
      'The app takes scans from the desk’s scanner, on her own Wi-Fi. On a public network it should answer nobody.', 'All three profiles On. Label Bridge: Private only.', 'Label Bridge on Private Only',
      () => hd4Is(['firewall', 'apps', '0', 'public'], false) && hd4Is(['firewall', 'apps', '0', 'private'], true) && ['domain', 'private', 'public'].every((profile) => hd4Is(['firewall', 'profiles', profile], true))),
    hd4Step('D10', 'Later Today: Add the Desk’s Hidden Wi-Fi', '.hd-chat, [data-hd-tools="settings-network"], [data-hd-net-range]',
      'On INC0010627, press <strong>Later Today</strong>. At 14:00 Calista calls from Lakeland: from now on she reads out her screen and clicks what you ask. She can’t see the desk’s Wi-Fi: its name is hidden. Have her add <code>Bluebird-Desk</code> by hand (<strong>Show Available Networks</strong>), security <strong>WPA3-Personal</strong>, and type the passphrase herself. Then set the network’s profile to <strong>Private</strong>.',
      'Northstar runs this small network, and the desk’s scanner reaches her label app only on Private. Never ask her to read you the passphrase.', 'Connected, secured. Profile: Private.', 'Desk Wi-Fi Added and Private',
      () => hd4Acted('wifi-connect', { ssid: 'Bluebird-Desk' }) && hd4Acted('network-profile', { network: 'Bluebird-Desk', profile: 'Private' })),
    hd4Step('D11', 'Use the Visitor Wi-Fi as a Stand-In', '[data-hd-tools="settings-network"], [data-hd-net-range]',
      'The desk’s line drops for a minute. Have her join <code>Harborview-Visitors</code> as a stand-in. Set the profile to <strong>Public</strong>.',
      'Many strangers share that Wi-Fi.', 'Connected. Profile: Public.', 'Visitor Wi-Fi Joined and Public',
      // Joining shows the network's page, already Public: no second click to "open" it.
      () => hd4Acted('wifi-connect', { ssid: 'Harborview-Visitors' })
        &&(hd2Actions(HD4_D).filter((a) => a.id === 'network-profile' && a.network === 'Harborview-Visitors').pop() || { profile: 'Public' }).profile === 'Public'),
    hd4Step('D12', 'Set the Proxy, Then Take It Off', '[data-hd-tools="settings-proxy"], [data-hd-proxy-screen], [data-hd-visit]',
      'Harborview’s visitor sheet says to use a proxy. Open <strong>Settings › Network &amp; internet › Proxy</strong> › manual setup: address <code>proxy.harborview.example</code>, port <code>8080</code>. Add <code>*.northstar.example</code> to the list that skips it, then <strong>Save</strong>. Test a website in the browser. <strong>Then turn the proxy off</strong> and go back to <code>Bluebird-Desk</code> (<strong>Manage Known Networks</strong>).',
      'Set it only where it is needed, and take it off when you leave. A proxy left on breaks every website.', 'The site opens through the proxy. At the end: proxy Off, Bluebird-Desk connected.', 'Proxy Off, Back on Bluebird-Desk',
      () => hd2Did(HD4_D, 'proxy-set', (a) => String(a.server).toLowerCase() === 'proxy.harborview.example' && String(a.port) === '8080' && String(a.bypass).includes('northstar.example'))
        && hd4Acted('proxy-on') && hd4Is(['proxy', 'on'], false) && hd4BackOnDesk()),
    hd4Step('D13', 'Turn On Cellular as the Spare', '[data-hd-tools="settings-cellular"], [data-hd-cellular]',
      'Open <strong>Settings › Cellular</strong>. Turn it on as her spare. Read the <strong>Metered connection</strong> switch and leave it <strong>On</strong>.',
      'The plan is 10 GB a month. Windows will hold back big downloads for her.', 'Cellular: Connected, metered.', 'Cellular On and Metered',
      () => hd4Is(['cellular', 'on'], true) && hd4Is(['cellular', 'metered'], true)),
    hd4Step('D14', 'Connect the VPN', '[data-hd-tools="vpn-client"], [data-hd-vpn]',
      'Have her open <strong>Northstar VPN Client</strong> and connect. She approves the sign-in on her phone.',
      'Company shares open only inside Northstar’s network.', 'Connected, 10.20.250.44.', 'VPN Connected',
      () => hd4Acted('vpn-connect')),
    hd4Step('D15', 'Prove Which Server the Drive Uses', '[data-hd-tools="network-explorer"], [data-hd-explorer], #hd-ps-input, .hd-chat',
      'Have her open drive <strong>R</strong>, then list the laptop’s open connections. Then, in the chat on INC0010627, ask her to open drive R and print a test label. <details><summary>Show me the command</summary><code>netstat -n</code></details>',
      'It proves which server and port the drive is using.', 'A line with 10.20.0.30:445 and ESTABLISHED.', 'The Connection Proved',
      () => hd4Seen('share:\\\\ns-file01\\operations\\returns', 'vpn-connect') && hd4Seen('netstat', 'vpn-connect') && hd4D({ confirmed: 'drive' })),
    hd4Step('D16', 'Write the Notes, Then Resolve', '#hd-note-input, .hd-comments, #hd-resolution-code',
      'Write the <strong>work note</strong> (Reported:, Tried:, Result:) and the <strong>customer note</strong>, then resolve with Resolution code <strong>Solution provided</strong>.',
      'The next technician needs to know about the static address and the hidden Wi-Fi.', 'The checker finds the drive, the static address, the firewall change and the proxy being off.', 'INC0010627 Noted and Resolved',
      () => hd4D({ note: true }) && hd4D({ comment: true }) && hd4D({ code: 'Solution provided' }) && hd4D({ status: 'Resolved' })),
  ];
  // Parts D and E go before Finish: D's steps are above, E's come from the
  // router's data. Without parts=2 the lab is as before.
  if (HD4_PARTS && typeof HD_ROUTER !== 'undefined') {
    const coach = MODULE_COACHES.find((item) => item.id === 'hd-m04');
    const finish = coach.steps.pop();
    finish.instruction = 'All parts done. Press <strong>Finish</strong> to send your work to your course page.';
    finish.body = 'The four records and the practice router count once your course page confirms it saved them. There is no score.';
    coach.allow.push('#/helpdesk/network-explorer', '#/helpdesk/firewall', '#/helpdesk/settings-cellular', '#/helpdesk/settings-proxy', '#/helpdesk/browser-page', '#/helpdesk/vpn-client', '#/helpdesk/settings-printers');
    coach.steps = [...coach.steps, ...HD4_D_STEPS, ...HD_ROUTER.steps.map((step) => ({
      route: '#/helpdesk/training-router', target: '[data-hd-router-start], [data-hd-router-step]',
      scroll: false, // the router's controls sit below the step card
      title: `Part E: ${step.title}`,
      instruction: `${step.id === 'E1' ? 'Press <strong>Start the Practice Router</strong>. ' : ''}${hdRouterSentence(step.do)}`,
      body: `Why: ${hdRouterText(step.why)}. Success looks like: ${hdRouterText(step.success)}. Then press <strong>Check My Work</strong>.`,
      waitLabel: `Next Step: ${step.title}`,
      check: () => typeof hdRouterStepDone === 'function' && hdRouterStepDone(step.id),
    })), finish];
    coach.summary += ' Then make a new laptop ready for a remote desk, and set up a practice small-office router.';
  }

  /* ---------------------------------------------------------- hd-m08 ---- */
  /* Module 10 (key its-08) Lab 10.10, two remote sessions (coached set
   * its-08-guided): Part A on HD-2255 (Marisol Vega, a headset that plays
   * nothing after docking, fixed over Quick Assist), Part B on HD-2110 (Sofia
   * Martin, a laptop that won’t sign in after a restore, reached with Remote
   * Support at the sign-in screen and handed to Desktop Support). Feedback
   * only, no points. Every check reads saved state (the ticket’s console
   * state, the computer’s screens and lines it has run, the command history),
   * never a tick box, so a step done early passes when it comes up. A typed
   * step passes from the command history on the named computer, in any letter
   * case, with extra valid options (Resolve-DnsName also earns nslookup). The
   * clocks in this lab are all correct. The old HD-2110 and HD-2111 coach is
   * gone; a saved run of it starts fresh. */
  const HD8_A = 'HD-2255';
  const HD8_B = 'HD-2110';
  const HD8_PC_A = 'NS-LT-0421';
  const HD8_PC_B = 'NS-LT-0131';
  const HD8_HEADSET = 'Headset Earphone (USB Audio)';
  const hd8Opened = (id) => typeof hdState !== 'undefined' && Boolean(hdState) && hdState.openedTicketId === id;
  // A typed line on the Service Desk’s own PowerShell: any computer, but not a
  // line typed in Remote Support’s console.
  const hd8TypedAnywhere = (pattern) => (typeof hdState !== 'undefined' && Array.isArray(hdState.practiceLog) ? hdState.practiceLog : [])
    .some((e) => e && e.type === 'command_run' && e.via !== 'remote-console' && pattern.test(String(e.command || '').trim()));
  // The headset is the output now (the last output change chose it), and a
  // test tone played after that was heard.
  const hd8HeadsetFixed = () => {
    const actions = hd2Actions(HD8_A);
    const at = actions.map((a) => a.id).lastIndexOf('sound-output');
    return at >= 0 && actions[at].to === HD8_HEADSET && actions.slice(at + 1).some((a) => a.id === 'sound-test' && a.heard === true);
  };
  // A line typed in Remote Support’s command console on that PC.
  const hd8Typed = (typed) => hd2Rule(HD8_B, { typed, computer: HD8_PC_B, via: 'remote-console' });
  // NS-DC01, alone or with its domain (not NS-DC01X).
  const HD8_PORT = (port) => new RegExp(`^test-netconnection\\s+(?:\\S+\\s+)*?ns-dc01(?:\\.northstar\\.example)?\\s+(?:\\S+\\s+)*?-port\\s+${port}(\\s|$)`, 'i');
  hd2ForgetStale('hd-m08', 'its-08-guided');

  MODULE_COACHES.push({
    id: 'hd-m08', module: 10, name: 'Guided Lab: two remote sessions', role: 'Tier 1 Help Desk Technician',
    summary: 'Two remote sessions. Marisol can’t hear her headset after docking: run the whole session with Quick Assist and fix where Windows sends the sound. Sofia’s laptop won’t sign in after a restore: reach the sign-in screen with Remote Support, rule things out one at a time, and hand it to Desktop Support. Feedback only, no score.',
    completionToken: 'hd-m08', home: '#/helpdesk/tickets',
    resetState: () => {
      if (typeof hdUseTicketSet === 'function') hdUseTicketSet('its-08-guided');
      // HD-2255 starts open: lookups count only for an opened ticket.
      if (typeof hdState !== 'undefined' && hdState) { hdState.selectedTicketId = HD8_A; hdState.openedTicketId = HD8_A; }
    },
    allow: ['#/helpdesk/dashboard', '#/helpdesk/tickets', '#/helpdesk/ticket', '#/helpdesk/remote-support', '#/helpdesk/settings-sound',
      '#/helpdesk/event-viewer', '#/helpdesk/powershell', '#/helpdesk/active-directory', '#/helpdesk/knowledge-base',
      '#/helpdesk/directory', '#/helpdesk/windows'],
    steps: [
      /* ---- Part A: HD-2255, Marisol Vega, "I can't hear anything in my headset" ---- */
      {
        route: '#/helpdesk/ticket', target: 'select[data-hd-field="category"], select[data-hd-field="impact"], select[data-hd-field="urgency"]',
        title: 'Part A: Triage Marisol’s Call',
        instruction: 'Phone call, 09:05. Marisol Vega in Accounts Payable says: “Hi, it’s Marisol in Accounts Payable. I docked my laptop this morning and now I can’t hear anything in my headset on Teams. People can hear me fine. I’m calling from my desk phone. Can you take a look?” Triage <strong>I can’t hear anything in my headset</strong> (INC0010533): <strong>Category</strong> Hardware › Audio / headset, <strong>Configuration item</strong> NS-LT-0421, <strong>Contact type</strong> Phone, <strong>Impact</strong> 3 and <strong>Urgency</strong> 2.',
        body: 'Why: One person, her desk phone works and no call is due: the matrix gives P4. Success looks like: Priority shows <strong>P4</strong>.',
        waitLabel: 'Next Step: Triaged as P4',
        check: () => hd8Opened(HD8_A) && hd2Triaged(HD8_A, 'Hardware', 'Audio / headset', HD8_PC_A, 'P4'),
      },
      {
        route: '#/helpdesk/ticket', target: '[data-hd-verify], .hd-verify, .hd-caller',
        title: 'Verify Marisol',
        instruction: 'Verify Marisol: call her back on her directory number and ask for her employee ID (KB-0024).',
        body: 'Why: You’re about to see her screen. Verify first, every time. Success looks like: The ticket shows <strong>Caller verified</strong>.',
        waitLabel: 'Next Step: Marisol Verified',
        check: () => hd2Rule(HD8_A, { verified: true }),
      },
      {
        route: '#/helpdesk/remote-support', target: '#hd-remote-say, [data-hd-remote-say]',
        title: 'Say Your Opening Before You Connect',
        instruction: 'In <strong>Say to the user</strong>, type your opening. Say that she’s verified, ask her permission to connect, ask her to close anything personal, and promise to tell her what you’re doing. The checker ticks the four habits and names any that are missing. Say it in your own words, before you connect. If you already connected, open the <strong>Dashboard</strong>, press <strong>Reset Shift</strong>, then start the lab again from your course page.',
        body: 'Why: The four habits start before you connect (Table 2 in Lesson 10.1). Success looks like: The checker ticks all four: <strong>verify · consent · privacy · narration</strong> (and names any missing).',
        waitLabel: 'Next Step: Opening Has All Four Habits',
        check: () => hd2Rule(HD8_A, { remoteOpening: true }),
      },
      {
        route: '#/helpdesk/remote-support', target: '[data-hd-remote-tool="quick-assist"], [data-hd-qa-start], [data-hd-remote-tools]',
        title: 'Make a Quick Assist Code',
        instruction: 'Open <strong>Remote Support</strong>, choose <strong>Quick Assist</strong> and generate a code. Read the code to Marisol in <strong>Say to the user</strong>. If the code expires, make a new one.',
        body: 'Why: She’s signed in, so Quick Assist fits (diagram 2 in Lesson 10.1). Typing your code is her choosing to let you in. Success looks like: Marisol types it. Status: <strong>Waiting for permission</strong>.',
        waitLabel: 'Next Step: Code Made and Entered',
        check: () => hd2Did(HD8_A, 'remote-code') && hd2Did(HD8_A, 'remote-code-entered'),
      },
      {
        route: '#/helpdesk/remote-support', target: '[data-hd-remote-tools], [data-hd-qa-start]',
        title: 'Ask for Full Control',
        instruction: 'Ask for <strong>full control</strong>. Marisol chooses <strong>Allow</strong>.',
        body: 'Why: Consent is explicit, and it’s logged. Success looks like: <strong>Connected (full control) 09:08</strong>; the session log line appears on the ticket.',
        waitLabel: 'Next Step: Connected with Full Control',
        check: () => hd2Did(HD8_A, 'remote-connected', (a) => a.tool === 'quick-assist' && a.control === 'full'),
      },
      {
        route: '#/helpdesk/remote-support', target: '[data-hd-remote-asks], [data-hd-remote-ask]',
        title: 'Ask Her to Close Anything Personal',
        instruction: 'Use <strong>Ask the user</strong>: “Please close anything personal before I look around.”',
        body: 'Why: Privacy (habit 2). Success looks like: “Done. Just Teams and Excel open now.” Her personal email tab is gone.',
        waitLabel: 'Next Step: Personal Tabs Closed',
        check: () => hd2Rule(HD8_A, { seen: 'ask:close-personal', computer: HD8_PC_A }),
      },
      {
        route: '#/helpdesk/remote-support', target: '#hd-remote-say, [data-hd-remote-pc-tools], [data-hd-tools="settings-sound"]',
        title: 'Say What You’re Opening, Then Open Sound Settings',
        instruction: 'In <strong>Say to the user</strong>, say what you’re opening. Then, in the session’s PC tools, open <strong>Settings › System › Sound</strong> on her laptop.',
        body: 'Why: Theory: docking adds devices, and Windows may have moved the sound. Success looks like: <strong>Output: Monitor speakers (DisplayPort Audio)</strong> is chosen; <strong>Headset Earphone (USB Audio)</strong> is listed.',
        waitLabel: 'Next Step: Narrated, Sound Settings Read',
        check: () => hd2Rule(HD8_A, { sayPattern: 'open|settings|sound|look|check', during: true }) && hd2Rule(HD8_A, { seen: 'sound', computer: HD8_PC_A }),
      },
      {
        route: '#/helpdesk/settings-sound', target: '[data-hd-sound-output], [data-hd-sound-outputs], [data-hd-sound-test]',
        title: 'Say What You’ll Change, Then Choose the Headset and Test',
        instruction: 'In <strong>Say to the user</strong>, say what you’ll change. Then choose <strong>Headset Earphone (USB Audio)</strong> as the output and press <strong>Test</strong>.',
        body: 'Why: One change at a time, and she’s told before it happens. Success looks like: “I can hear the beep!” The change is logged: Monitor speakers → Headset.',
        waitLabel: 'Next Step: Headset Chosen, Test Tone Heard',
        check: hd8HeadsetFixed,
      },
      {
        route: '#/helpdesk/remote-support', target: '[data-hd-remote-asks], [data-hd-remote-ask]',
        title: 'Check with a Teams Test Call',
        instruction: 'Use <strong>Ask the user</strong> to ask her to make a Teams test call (Teams › Settings › Devices › <strong>Make a test call</strong>).',
        body: 'Why: Verify with the user, in the app she uses. Success looks like: “I can hear myself back.”',
        waitLabel: 'Next Step: Teams Test Call Is Clear',
        check: () => hd2Rule(HD8_A, { seen: 'ask:test-call', computer: HD8_PC_A, after: 'sound-output' }),
      },
      {
        route: '#/helpdesk/remote-support', target: '#hd-remote-say, [data-hd-remote-end]',
        title: 'Say You’re Disconnecting, Then End the Session',
        instruction: 'In <strong>Say to the user</strong>, say you’re disconnecting. Then press <strong>End Session</strong>.',
        body: 'Why: Close cleanly (habit 4). Success looks like: <strong>Session ended 09:14</strong>; the log line has the start, the end and “allowed by Marisol Vega 09:08”.',
        waitLabel: 'Next Step: Session Ended',
        check: () => hd2Did(HD8_A, 'remote-end'),
      },
      {
        route: '#/helpdesk/ticket', target: '#hd-note-input, .hd-comments, #hd-resolution-code',
        title: 'Write the Note and the Customer Note, Then Resolve',
        instruction: 'On INC0010533, press <strong>Assign to Me</strong> if you see it. Write the <strong>work note</strong> with the lines Reported:, Tried: and Result:, post a <strong>customer note</strong> to Marisol in plain words, set the resolution code to <strong>Solution provided</strong> and resolve the ticket.',
        body: 'Why: Document so the next technician never starts over. Success looks like: Note has Reported / Tried / Result with the session times; customer note is plain language; ticket <strong>Resolved</strong>. A model note:<br><strong>Reported:</strong> No sound in her headset on Teams since she docked this morning; others can hear her. Called from her desk phone.<br><strong>Tried:</strong> Verified by callback and employee ID. Quick Assist with her consent, 09:08 to 09:14; she closed personal tabs first. Settings › Sound: output had switched to Monitor speakers (DisplayPort Audio) on docking; changed it to Headset Earphone (USB Audio); test tone heard; Teams test call clear.<br><strong>Result:</strong> Headset sound working; Marisol confirmed; session ended 09:14.<br>A model customer note: Hi Marisol, you can hear your calls again. When you docked, Windows started sending sound to your monitor, which has no speakers, instead of your headset. We’ve switched it back. If it happens again after docking, the sound setting is the place to look, or just call us. We’re closing your ticket now. – Riley',
        waitLabel: 'Next Step: INC0010533 Noted and Resolved',
        check: () => hd2Rule(HD8_A, { note: true }) && hd2Rule(HD8_A, { comment: true })
          && hd2Rule(HD8_A, { code: 'Solution provided' }) && hd2Rule(HD8_A, { status: 'Resolved' }),
      },
      /* ---- Part B: HD-2110, Sofia Martin, "My laptop won't let me sign in" ---- */
      {
        route: '#/helpdesk/ticket', target: 'select[data-hd-field="category"], select[data-hd-field="impact"], select[data-hd-field="urgency"]',
        title: 'Part B: Triage Sofia’s Call',
        instruction: 'Open <strong>My laptop won’t let me sign in</strong> (INC0010537) from <strong>Ticket Queue</strong>. Phone call, 09:20. Sofia Martin in Operations says: “It’s Sofia on the warehouse floor. My laptop won’t let me sign in. It says the trust relationship between this workstation and the primary domain failed. Desktop Support gave it back to me yesterday afternoon; they put in a new drive and restored it from a backup. I need it for the 10:00 shift handover.” Triage it: <strong>Category</strong> Software › Windows sign-in, <strong>Configuration item</strong> NS-LT-0131, <strong>Contact type</strong> Phone, <strong>Impact</strong> 3 and <strong>Urgency</strong> 1.',
        body: 'Why: One person who can’t work: P3. Success looks like: Priority shows <strong>P3</strong>.',
        waitLabel: 'Next Step: INC0010537 Opened, Triaged as P3',
        check: () => hd8Opened(HD8_B) && hd2Triaged(HD8_B, 'Software', 'Windows sign-in', HD8_PC_B, 'P3'),
      },
      {
        route: '#/helpdesk/ticket', target: '[data-hd-verify], .hd-verify, .hd-caller',
        title: 'Verify Sofia',
        instruction: 'Verify Sofia: call her back and ask for her employee ID (KB-0024).',
        body: 'Why: Same rule, every session. Success looks like: <strong>Caller verified</strong>.',
        waitLabel: 'Next Step: Sofia Verified',
        check: () => hd2Rule(HD8_B, { verified: true }),
      },
      {
        route: '#/helpdesk/remote-support', target: '[data-hd-remote-tool="quick-assist"], [data-hd-remote-tool="remote-support"], [data-hd-remote-find], [data-hd-remote-request]',
        title: 'Reach the Sign-in Screen with Remote Support',
        instruction: 'In <strong>Remote Support</strong>, try <strong>Quick Assist</strong> first: press <strong>Help Someone (Make a Code)</strong> and read why it refuses. Then switch to <strong>Remote Support › NS-LT-0131 › Request session</strong>. Say: “You’ll see a request on your screen from Riley Morgan, Service Desk. Please choose Allow.” Never use <em>Connect Without Asking</em> on a person’s PC, and never ask for her password: she signs in herself. If you did connect without asking, open the <strong>Dashboard</strong>, press <strong>Reset Shift</strong>, then start the lab again from your course page.',
        body: 'Why: Nobody is signed in, so Quick Assist can’t reach her. The company tool’s agent runs at the sign-in screen, and she still chooses. Success looks like: Quick Assist: “Nobody is signed in to NS-LT-0131.” Remote Support: agent <strong>Online</strong>; Sofia allows; <strong>Connected at the sign-in screen 09:23</strong>.',
        waitLabel: 'Next Step: Connected at the Sign-in Screen, with Her Allow',
        check: () => hd2Did(HD8_B, 'quick-assist-refused')
          && hd2Did(HD8_B, 'remote-connected', (a) => a.tool === 'remote-support' && a.mode === 'attended')
          && !hd2Did(HD8_B, 'remote-unattended'),
      },
      {
        route: '#/helpdesk/remote-support', target: '[data-hd-remote-asks], [data-hd-remote-ask], [data-hd-evidence="wo-3308"], .hd-evidence',
        title: 'Read the Words, Ask What Changed, Find the Scope',
        instruction: 'Read the sign-in screen’s exact words. Use <strong>Ask the user</strong> to ask what changed, then go back to INC0010537 and open the work order <strong>WO-3308</strong>. Search the queue for the same error.',
        body: 'Why: Evidence before action: the words, what changed and the scope. Success looks like: “The trust relationship between this workstation and the primary domain failed.” WO-3308: “Drive replaced; NS-LT-0131 restored from the image taken 30 days ago; returned to user yesterday 16:10.” No other tickets: <strong>one user</strong>.',
        waitLabel: 'Next Step: What Changed Asked, WO-3308 Read',
        check: () => hd2Rule(HD8_B, { seen: 'ask:what-changed', computer: HD8_PC_B }) && hd2Rule(HD8_B, { evidence: 'wo-3308' }),
      },
      {
        route: '#/helpdesk/remote-support', target: '[data-hd-remote-tab="console"], #hd-remote-cmd',
        title: 'Rule Out the Network and DNS',
        instruction: 'In the session’s <strong>Command console</strong>, type the two lines and check the domain controller answers and its name resolves. <details><summary>Show me the command</summary><code>ping NS-DC01</code>, then <code>nslookup northstar.example</code> (<code>Resolve-DnsName northstar.example</code> earns the same)</details>',
        body: 'Why: One hypothesis at a time. Rule out the network and DNS first (Table 4 in Lesson 10.2). Success looks like: Replies from 10.20.0.10; <code>northstar.example</code> returns 10.20.0.10 and 10.20.0.11. <strong>Network and DNS fine</strong>.',
        waitLabel: 'Next Step: Ping and Nslookup Typed on NS-LT-0131',
        check: () => hd8Typed(hd4Ping('ns-dc01(\\.northstar\\.example)?')) && hd8Typed(hd4Lookup('northstar\\.example')),
      },
      {
        route: '#/helpdesk/remote-support', target: '[data-hd-remote-tab="console"], #hd-remote-cmd',
        title: 'Rule Out the Clock',
        instruction: 'In the Command console, check the PC’s clock and its time source, then prove the PC can reach its time source. Type both lines. <details><summary>Show me the command</summary><code>w32tm /query /status</code>, then <code>w32tm /resync</code></details>',
        body: 'Why: A wrong clock also stops a domain sign-in (Table 4 in Lesson 10.2). Check it, and prove the PC can reach its time source. Success looks like: Source <strong>NS-DC01.northstar.example</strong>, Last Successful Sync Time <strong>today 08:58</strong>; resync: “The command completed successfully.” <strong>Time ruled out</strong>.',
        waitLabel: 'Next Step: Clock Checked and Resynced',
        check: () => hd8Typed('^w32tm(\\.exe)?\\s+/query\\s+(?:\\S+\\s+)*/status(\\s|$)') && hd8Typed('^w32tm(\\.exe)?\\s+/resync(\\s|$)')
          && hd2Did(HD8_B, 'clock-resync', (a) => a.result === 'success'),
      },
      {
        route: '#/helpdesk/remote-support', target: '[data-hd-remote-tab="console"], [data-hd-remote-tab="event-log"], #hd-remote-cmd',
        title: 'Test the Trust Itself',
        instruction: 'In the Command console, test the computer’s trust with the domain. Then open the session’s <strong>Event Log</strong> tab and read the System log. Tier 1 only tests; never add <code>-Repair</code>. <details><summary>Show me the command</summary><code>Test-ComputerSecureChannel</code> (optional for the log: <code>Get-WinEvent -LogName System -MaxEvents 20</code>)</details>',
        body: 'Why: Test the trust itself. Success looks like: <strong>False</strong>. System log: <strong>NETLOGON 3210</strong>, “Failed to authenticate with domain controller NS-DC01.”',
        waitLabel: 'Next Step: Secure Channel Tested, System Log Read',
        check: () => hd8Typed('^test-computersecurechannel(?!.*-repair)(\\s|$)') && hd2Rule(HD8_B, { seen: 'secure-channel', computer: HD8_PC_B })
          && hd2Rule(HD8_B, { seen: 'event-log:system', computer: HD8_PC_B }),
      },
      {
        route: '#/helpdesk/active-directory', target: '[data-hd-ad-computer], [data-hd-ad-computers], .hd-ad',
        title: 'Read the Computer Object',
        instruction: 'Open <strong>Active Directory › Computers</strong>, find <strong>NS-LT-0131</strong> and press <strong>Open</strong> on its row. It is read-only.',
        body: 'Why: Is the computer object missing or disabled, or is it the password? Success looks like: Enabled, in <strong>OU=Operations,OU=Workstations</strong>, machine password last set <strong>12 days ago</strong>. The restored image is 30 days old, so it has an older password than the domain.',
        waitLabel: 'Next Step: NS-LT-0131’s Computer Object Read',
        check: () => hd2Rule(HD8_B, { serverSeen: 'ad-computer:' + HD8_PC_B }),
      },
      {
        route: '#/helpdesk/ticket', target: '.hd-kb-search, .hd-related-knowledge, [data-hd-kb-open="KB-0095"]',
        title: 'Find KB-0095 and Read Its Audience',
        instruction: 'On INC0010537, type the exact error text in the <strong>Knowledge Base</strong> search box on the ticket, then open <strong>KB-0095</strong>. Read its audience (<strong>Desktop Support</strong>, beside the title), then attach it to INC0010537.',
        body: 'Why: Theory from approved knowledge, and who owns the fix. Success looks like: KB-0095 is for <strong>Desktop Support</strong>. Tier 1 collects the evidence, escalates P3 and offers a hot desk; never rejoins or repairs.',
        waitLabel: 'Next Step: KB-0095 Read and Attached',
        check: () => hd2Rule(HD8_B, { kb: 'KB-0095' }) && hd2Rule(HD8_B, { attached: 'KB-0095' }),
      },
      {
        route: '#/helpdesk/ticket', target: '.hd-team-messages, [data-hd-team]',
        title: 'Message Desktop Support',
        instruction: 'On INC0010537, use <strong>Message another team</strong> and choose <strong>Desktop Support</strong>. Write the handoff: the exact error, WO-3308, one user, the four checks and their results, what you didn’t try and why (no repair or rejoin: that is Desktop Support’s account), and the 10:00 handover.',
        body: 'Why: Stop and escalate: the fix needs an account you don’t have (Table 3 in Lesson 10.2). Success looks like: The handoff names the exact error, WO-3308, one user, the four checks and their results, what you didn’t try and why, and the 10:00 handover.',
        waitLabel: 'Next Step: Desktop Support Messaged',
        check: () => hd2Rule(HD8_B, { teamMessage: 'desktop-ns-lt-0131' }),
      },
      {
        route: '#/helpdesk/remote-support', target: '#hd-remote-say, [data-hd-remote-end]',
        title: 'Tell Her the Plan, Then End the Session',
        instruction: 'In <strong>Say to the user</strong>, say what happens next: Desktop Support will fix it, and she can sign in at the hot desk PC at the end of row 3 for the handover. Then press <strong>End Session</strong>.',
        body: 'Why: Close cleanly, with a plan for her. Success looks like: <strong>Session ended 09:31</strong>; she has somewhere to work.',
        waitLabel: 'Next Step: Plan Said, Session Ended',
        check: () => hd2Rule(HD8_B, { sayPattern: 'hot desk|row 3', during: true }) && hd2Did(HD8_B, 'remote-end'),
      },
      {
        route: '#/helpdesk/ticket', target: '#hd-note-input, .hd-comments, #hd-assignment-group, [data-hd-field="assignmentGroup"]',
        title: 'Write the Handoff Note and Assign to Desktop Support',
        instruction: 'On INC0010537, write the <strong>work note</strong> with the lines Reported:, Tried:, Result: and Next action:. Post a <strong>customer note</strong> to Sofia in plain words. Then <strong>assign the ticket to Desktop Support (Tier 2)</strong>. Do not resolve it.',
        body: 'Why: The note is how Desktop Support starts where you stopped. Success looks like: Note has Reported / Tried / Result / <strong>Next action</strong>; assigned to <strong>Desktop Support</strong>. A model note:<br><strong>Reported:</strong> Can’t sign in to NS-LT-0131: “The trust relationship between this workstation and the primary domain failed.” Desktop Support returned the laptop yesterday after a new drive and a restore (WO-3308). Needs it for the 10:00 shift handover. One user.<br><strong>Tried:</strong> Verified by callback and employee ID. Remote Support (attended) at the sign-in screen; Sofia allowed it 09:23. ping NS-DC01 replies and nslookup northstar.example is correct, so the network and DNS are fine. w32tm /query /status: source NS-DC01, synced 08:58; w32tm /resync OK, so time is fine. Test-ComputerSecureChannel: False; System log NETLOGON 3210. AD: NS-LT-0131 enabled, machine password set 12 days ago; the restored image is 30 days old. KB-0095: a Desktop Support repair. Not tried: repairing the secure channel or rejoining (needs Desktop Support’s account). Session ended 09:31.<br><strong>Result:</strong> Escalated to Desktop Support at P3. Sofia is using the hot desk PC at the end of row 3 for the handover.<br><strong>Next action:</strong> Desktop Support to repair NS-LT-0131’s secure channel and confirm Sofia can sign in; Service Desk to tell Sofia when it’s ready.<br>A model customer note: Hi Sofia, thanks for your patience. When your laptop was restored from a backup yesterday, it went back to an older copy of the key it uses to prove it belongs to our network, so the network no longer recognizes it. Our desktop team has the details and will fix it. Until then you can sign in on the PC at the end of row 3, and your files will be there. We’ll let you know as soon as your laptop is ready. – Riley',
        waitLabel: 'Next Step: INC0010537 Noted and Assigned to Desktop Support',
        nudge: "Not yet: a trust relationship problem is Desktop Support’s job (KB-0095). Set the Assignment group to Desktop Support (Tier 2), and don’t resolve the ticket.",
        check:() => hd2Rule(HD8_B, { group: 'Desktop Support (Tier 2)' }) && hd2Rule(HD8_B, { comment: true })
          && (hd2Rule(HD8_B, { handoffNote: true }) || hd2Rule(HD8_B, { note: true })) && !hd2Rule(HD8_B, { status: 'Resolved' }),
      },
      {
        route: '#/helpdesk/powershell', target: '#hd-ps-input',
        title: 'Know Your Tools: Which Remote Protocol a Server Allows',
        instruction: 'In the Service Desk’s own <strong>PowerShell</strong> (not the remote console), test whether the domain controller NS-DC01 accepts Remote Desktop, then whether it accepts SSH. Then decide what each result means. <details><summary>Show me the command</summary><code>Test-NetConnection NS-DC01 -Port 3389</code>, then <code>Test-NetConnection NS-DC01 -Port 22</code></details>',
        body: 'Why: Which remote protocol a server allows (Table 1 in Lesson 10.1; Module 9’s ports). Success looks like: Port 3389 <strong>True</strong>: Remote Desktop is open, for admins. Port 22 <strong>False</strong>: no SSH on this Windows server.',
        waitLabel: 'Next Step: Ports 3389 and 22 Tested',
        check: () => hd8TypedAnywhere(HD8_PORT(3389)) && hd8TypedAnywhere(HD8_PORT(22)),
      },
      {
        title: 'Finish the Lab',
        instruction: 'Check worked. Press <strong>Finish</strong> to send your work to your course page.',
        body: 'Your triage, sessions, screens, commands, tickets, work notes and customer notes count once your course page confirms it saved them. There is no score.',
        finish: { label: 'Finish', href: itsPortalUrl('#/program/it-support/module/10', 'hd-m08') },
      },
    ],
  });
  // With parts=2 the lab goes on to Part C, Practice Connections, before
  // Finish. Part C's text is HD_PRACTICE_CONN's; the risk answers stay out.
  if (typeof HD_PARTS !== 'undefined' && HD_PARTS.on && typeof HD_PRACTICE_CONN !== 'undefined') {
    const coach = MODULE_COACHES.find((item) => item.id === 'hd-m08');
    const finish = coach.steps.pop();
    const titles = ['Know Where You Are', 'Remote Desktop to the Server', 'Sign Out', 'SSH to the Kiosk', 'Move a File', 'Read the VNC Warning',
      'VNC Inside a Tunnel', 'A Virtual Desktop with SPICE', 'Does WinRM Answer?', 'Run Commands on the Server', 'Match Tools to Risks'];
    coach.allow.push('#/helpdesk/practice-connections');
    coach.steps = [...coach.steps, ...HD_PRACTICE_CONN.steps.map((step, index) => ({
      route: '#/helpdesk/practice-connections', target: '[data-hd-pc-step], [data-hd-pc-machine]',
      title: `Part C: ${titles[index]}`,
      instruction: hdConnSentence(step.do),
      body: `Why: ${hdConnSentence(step.why)} Success looks like: ${hdConnSentence(step.success)}`,
      waitLabel: `Next Step: ${titles[index]}`,
      check: () => typeof hdConnStepDone === 'function' && hdConnStepDone(step.id),
    })), finish];
    coach.summary += ' Then open RDP, SSH, VNC, SPICE and WinRM once each on practice computers.';
  }

  /* ------------------------------------------------------ hd-m09..hd-m11 -
   * (hd-m03, hd-m04, hd-m05, hd-m06, hd-m07 and hd-m08 have their own steps above.)
   * Modules 3-9 each work one or two real tickets through the same generic
   * evidence/path/diagnose/note/resolve flow hd-m01/hd-m02 already proved
   * out — reused here via hdTicketFlowSteps() instead of hand-duplicating
   * six step objects per ticket. Modules with 3+ assigned tickets guide a
   * representative subset and leave the rest reachable for free practice,
   * matching hd-m01's own precedent (it guides 1 of its 4 scoped tickets).
   * Modules 10 and 11 see the full, unfiltered queue (no ticket filtering)
   * since their content — ticket structure/prioritization, documentation —
   * applies across the whole queue, not one ticket; they get bespoke,
   * shorter step lists instead of the six-step resolve flow. */

  function hdResetTicketScope(ticketIds) {
    if (typeof hdState === 'undefined' || typeof window.hdFreshState !== 'function') return;
    const fresh = window.hdFreshState();
    hdState.tickets = ticketIds ? fresh.tickets.filter((t) => ticketIds.includes(t.id)) : fresh.tickets;
    // Stale filters from a previous coach session (queueFilter/priorityFilter
    // persist in the same localStorage blob) can hide a target ticket's row
    // entirely, breaking the tr[onclick*="..."] open-ticket step — always
    // reset both, not just the ticket list.
    hdState.queueFilter = 'Open';
    hdState.priorityFilter = 'All';
    // Never pre-select a ticket: with as few as 2 scoped tickets, the fresh
    // shuffle has a real chance of already selecting the first one the coach
    // asks the student to open themselves (see hd2Reset's identical fix).
    hdState.selectedTicketId = null;
    if (typeof hdSave === 'function') hdSave();
    // The page was drawn from the old tickets before the coach booted.
    if (typeof render === 'function') render();
  }

  /* One ticket's worth of the standard six-step flow. finalStatus is
   * 'Resolved' or 'Escalated' — hdResolveTicket() routes Security Incident
   * tickets and any ticket whose escalationCriteria contains an entry
   * starting with 'Always' to 'Escalated' instead of 'Resolved'; the coach's
   * last-step check must match whichever this specific ticket actually
   * produces. isLast adds the coach's finish button to this ticket's resolve
   * step. */
  function hdTicketFlowSteps(ticketId, opts) {
    const finalStatus = opts.finalStatus || 'Resolved';
    const escalating = finalStatus === 'Escalated';
    const steps = [
      {
        route: '#/helpdesk/tickets',
        target: `tr[onclick*="${ticketId}"]`,
        require: true,
        title: opts.opening ? 'Open your first ticket' : 'Open the next ticket',
        instruction: `Next Step: open <strong>${ticketId}</strong>.`,
        body: opts.openBody,
        waitLabel: 'Next Step: Opened the Ticket',
        nudge: `Click the ${ticketId} row to open it.`,
        check: () => typeof hdState !== 'undefined' && hdState.selectedTicketId === ticketId,
      },
      {
        route: '#/helpdesk/ticket',
        target: '.hd-evidence',
        title: 'Check the Evidence',
        instruction: 'Read the log before you guess.',
        body: opts.evidenceBody,
        continueLabel: 'Got it',
      },
      {
        target: '.hd-path',
        require: true,
        title: 'Work the Troubleshooting Path',
        instruction: 'Check off each step as you work through it.',
        body: opts.pathBody,
        waitLabel: 'Next Step: Checked a Troubleshooting Step',
        nudge: 'Check at least one box in the troubleshooting path.',
        check: () => document.querySelectorAll('.hd-path input:checked').length > 0,
      },
      {
        target: '.hd-diagnosis-row',
        require: true,
        title: 'Choose Your Diagnosis',
        instruction: 'Select the cause the evidence actually supports, then click Check Diagnosis.',
        body: opts.diagnosisBody,
        waitLabel: 'Next Step: Diagnosis Confirmed',
        nudge: 'Pick a cause and click Check Diagnosis — if it’s not supported by the evidence, you’ll be told to recheck.',
        check: () => typeof hdCurrentTicket === 'function' && hdCurrentTicket() && hdCurrentTicket().id === ticketId && hdCurrentTicket().diagnosisCorrect === true,
      },
      {
        target: '#hd-note-input, #hd-note-input ~ button',
        require: true,
        title: 'Document What You Found',
        instruction: 'Write a work note: what you checked, what you found, what you’re about to do.',
        body: opts.noteBody,
        waitLabel: 'Next Step: Note Added',
        nudge: 'Type a note and click Add Work Note.',
        check: () => typeof hdCurrentTicket === 'function' && hdCurrentTicket() && hdCurrentTicket().id === ticketId && hdCurrentTicket().notes.length > 0,
      },
      {
        target: '.hd-control-stack .btn-primary',
        require: true,
        title: escalating ? 'Escalate this one' : 'Close the loop',
        instruction: escalating ? 'This one is outside what a technician resolves alone — escalate it.' : 'Resolve the ticket.',
        body: opts.resolveBody,
        waitLabel: escalating ? 'Next Step: Ticket escalated' : 'Next Step: Ticket resolved',
        nudge: `Click ${escalating ? 'Warm escalate' : 'Resolve / escalate'} to close this ticket out.`,
        check: () => typeof hdCurrentTicket === 'function' && hdCurrentTicket() && hdCurrentTicket().id === ticketId && hdCurrentTicket().status === finalStatus,
      },
    ];
    if (opts.isLast) steps[steps.length - 1].finish = { label: 'Finish', href: opts.finishHref };
    return steps;
  }

  function hdRegisterSimpleCoach(id, moduleNumber, name, summary, ticketIds, allowExtra) {
    MODULE_COACHES.push({
      id, module: moduleNumber, name, role: 'Tier 1 Help Desk Technician', summary,
      completionToken: id, home: '#/helpdesk/tickets',
      resetState: () => hdResetTicketScope(ticketIds),
      allow: ['#/helpdesk/dashboard', '#/helpdesk/tickets', '#/helpdesk/ticket'].concat(allowExtra || []),
      steps: null, // set by caller after construction
    });
    return MODULE_COACHES[MODULE_COACHES.length - 1];
  }

  /* hd-m09 — Module 11 (key its-09) Lab 11.15, report it, lock it, run the major
   * incident (coached set its-09-guided). Part A: SEC-2135, a reported phish
   * nobody clicked. Part B: SEC-2226, a stolen company phone. Part C: HD-2232,
   * the floor 4 power drill, with children HD-2233 to HD-2237 and HD-2238 left
   * alone. Feedback only, no points. Every check reads saved state (the
   * ticket’s console state, the screens it has seen, the command history),
   * never a tick box, so a step done early passes when it comes up. The coach
   * names the goal; the one typed line sits behind “Show me the command”. Part
   * B gives goals only. In Part C only the first, second and update steps are
   * named; the rest are the student’s, and a step the student has not met yet
   * says so in its nudge. Tier 1 changes no account here: Revoke sessions and
   * Wipe do nothing. The old SEC-2114 and SEC-2115 coach is gone; a saved run
   * of it starts fresh. */
  const HD9_A = 'SEC-2135';
  const HD9_B = 'SEC-2226';
  const HD9_P = 'HD-2232';
  const HD9_KIDS = ['HD-2233', 'HD-2234', 'HD-2235', 'HD-2236', 'HD-2237'];
  const HD9_ALONE = 'HD-2238';
  const HD9_SOC = 'Security Operations (SOC)';
  const HD9_GRACE = 'u-1006';
  const HD9_PHONE = 'NS-PH-0004';
  const HD9_ANDRE = 'u-1108';
  // The questions the student asks on the phone (the ids the coached tickets
  // give their chat answers).
  const HD9_CHAT = { clicked: 'clicked', icon: 'icon', wifi: 'wifi', printer: 'printer', recheck: 'retry' };
  const HD9_DESK = 'NS-WS-0458';
  const hd9Ticket = (id) => (typeof hdTicketById === 'function' ? hdTicketById(id) : null);
  const hd9State = (id) => { const t = hd9Ticket(id); return t && typeof hdConsoleState === 'function' ? hdConsoleState(t) : null; };
  const hd9Opened = (id) => typeof hdState !== 'undefined' && Boolean(hdState) && hdState.openedTicketId === id;
  // A screen key the ticket has seen: the exact key, or any key with that start.
  const hd9Seen = (id, key, prefix) => { const s = hd9State(id); return Boolean(s) && (Array.isArray(s.serverSeen) ? s.serverSeen : []).some((k) => (prefix ? String(k).indexOf(key) === 0 : k === key)); };
  const hd9Comments = (id) => { const t = hd9Ticket(id); return t && typeof hdComments === 'function' ? hdComments(t) : []; };
  const hd9Resolved = (id) => hd2Rule(id, { status: 'Resolved' });
  const hd9Advances = () => (typeof hdState !== 'undefined' && hdState ? Number(hdState.clockAdvances) || 0 : 0);
  const hd9Major = (id) => { const s = hd9State(id); return (s && s.major) || {}; };
  // whoami /groups typed in the Service Desk’s own PowerShell, any letter
  // case: the exact line the shell answers.
  const hd9Whoami = () => (typeof hdState !== 'undefined' && Array.isArray(hdState.practiceLog) ? hdState.practiceLog : [])
    .some((e) => e && e.type === 'command_run' && e.via !== 'remote-console' && e.computer === HD9_DESK && /^whoami\s+\/groups$/i.test(String(e.command || '').trim()));
  // A warm-handoff call logged to the SOC (not just any team).
  const hd9CalledSoc = (id) => { const s = hd9State(id); return Boolean(s) && (Array.isArray(s.warmHandoffs) ? s.warmHandoffs : []).some((call) => call && call.group === HD9_SOC); };
  // The handoff: assigned to the SOC, the call to the SOC logged, the note
  // complete, the ticket still open with them.
  const hd9HandedOff = (id) => hd2Rule(id, { group: HD9_SOC }) && hd9CalledSoc(id)
    && (hd2Rule(id, { handoffNote: true }) || hd2Rule(id, { note: true })) && !hd9Resolved(id);
  hd2ForgetStale('hd-m09', 'its-09-guided');

  MODULE_COACHES.push({
    id: 'hd-m09', module: 11, name: 'Guided Lab: report it, lock it, run the major incident', role: 'Tier 1 Help Desk Technician',
    summary: 'Three calls. Grace reports a phishing email nobody clicked: read it safely, scope it and hand it to Security Operations. Andre’s company phone was stolen: lock it, check nobody has used his account, hand it off. Then run a major incident on floor 4 from the first ticket to the problem record. Feedback only, no score.',
    completionToken: 'hd-m09', home: '#/helpdesk/tickets',
    resetState: () => {
      if (typeof hdUseTicketSet === 'function') hdUseTicketSet('its-09-guided');
      // SEC-2135 starts open: lookups count only for an opened ticket.
      // The PowerShell opens on the technician's own workstation (A2).
      if (typeof hdState !== 'undefined' && hdState) { hdState.selectedTicketId = HD9_A; hdState.openedTicketId = HD9_A; hdState.selectedComputer = HD9_DESK; }
      // Save the starting selection now, so a reload before the first action keeps it.
      if (typeof hdSave === 'function') hdSave();
    },
    allow: ['#/helpdesk/dashboard', '#/helpdesk/tickets', '#/helpdesk/ticket', '#/helpdesk/powershell', '#/helpdesk/mail-inspector',
      '#/helpdesk/exchange-admin', '#/helpdesk/entra-admin', '#/helpdesk/intune', '#/helpdesk/endpoint-security',
      '#/helpdesk/knowledge-base', '#/helpdesk/directory'],
    steps: [
      /* ---- Part A: SEC-2135, Grace Kim, “IT” wants my password ---- */
      {
        route: '#/helpdesk/ticket', target: 'select[data-hd-field="category"], select[data-hd-field="impact"], select[data-hd-field="urgency"]',
        title: 'Part A: Triage Grace’s Call',
        instruction: 'Phone call, 08:55, from Grace’s directory extension. Grace Kim in Human Resources says: “I got an email from ‘IT Service Desk’ saying my mailbox will be deactivated unless I verify my password today. I didn’t click it. Is it real?” Triage <strong>“IT” wants my password</strong> (INC0010538):<strong>Category</strong> Security › Phishing (reported), <strong>Configuration item</strong> Exchange Online, <strong>Contact type</strong> Phone, <strong>Impact</strong> 2 and <strong>Urgency</strong> 1.',
        body: 'Why: It went to more than one person and anyone could click any minute: the matrix gives P2. Success looks like: Priority shows <strong>P2</strong>.',
        waitLabel: 'Next Step: Triaged as P2',
        check: () => hd9Opened(HD9_A) && hd2Triaged(HD9_A, 'Security', 'Phishing (reported)', 'Exchange Online', 'P2'),
      },
      {
        route: '#/helpdesk/powershell', target: '#hd-ps-input',
        title: 'Check You Are in Your Everyday Account',
        instruction: 'On your own workstation (NS-WS-0458, where the PowerShell is already connected), check which groups your account is in before you open anything suspicious. <details><summary>Show me the command</summary><code>whoami /groups</code></details>',
        body: 'Why: Open suspicious content only in your everyday account, never an admin one. Success looks like: The list shows <strong>NORTHSTAR\\Domain Users</strong> and <strong>NORTHSTAR\\GG-ServiceDesk-T1</strong> (the Service Desk group); <strong>no Administrators</strong>.',
        waitLabel: 'Next Step: Groups Checked',
        check: hd9Whoami,
      },
      {
        route: '#/helpdesk/ticket', target: '.hd-chat, [data-hd-chat], .hd-caller',
        title: 'Ask Grace What She Did',
        instruction: 'Ask Grace whether she clicked, replied or opened anything.',
        body: 'Why: Clicked or not decides how urgent this is. Success looks like: “No, I just read it and called you.” Noted: <strong>not clicked, not replied</strong>.',
        waitLabel: 'Next Step: Grace Asked',
        check: () => hd2Rule(HD9_A, { chat: [HD9_CHAT.clicked] }),
      },
      {
        route: '#/helpdesk/mail-inspector', target: '[data-hd-mail-field], [data-hd-mail-headers], .hd-mail',
        title: 'Compare Who the Message Says It Is From',
        instruction: 'In the <strong>mail inspector</strong>, compare <strong>From</strong>, <strong>Reply-To</strong> and <strong>Return-Path</strong>.',
        body: 'Why: The display name says IT; the addresses say who really sent it. Success looks like: From “Northstar IT Service Desk” <code>it-support@northstar-helpdesk.example.net</code> (Northstar’s domain is <code>northstar.example</code>); Reply-To <code>northstar.itdesk@freemail.example</code>; Return-Path <code>bounce@mailer.example-login.test</code>.',
        waitLabel: 'Next Step: Headers Read',
        ack: true,
        check: () => hd9Seen(HD9_A, 'mail-headers:', true),
      },
      {
        route: '#/helpdesk/mail-inspector', target: '[data-hd-mail-auth], [data-hd-mail-auth-results], .hd-mail',
        title: 'Read the Authentication-Results',
        instruction: 'Open <strong>Authentication-Results</strong>.',
        body: 'Why: Module 7 taught the records that say who may send for a domain; this is the result of checking them. Success looks like: <code>spf=fail</code> · <code>dkim=none</code> · <code>dmarc=fail</code>.',
        waitLabel: 'Next Step: Authentication-Results Read',
        ack: true,
        check: () => hd9Seen(HD9_A, 'mail-auth:', true),
      },
      {
        route: '#/helpdesk/mail-inspector', target: '[data-hd-mail-preview], .hd-mail',
        title: 'Preview the Link Without Opening It',
        instruction: '<strong>Preview</strong> the “Verify now” link. Never click it.',
        body: 'Why: The real address, shown safely. Success looks like: <code>hxxps://northstar-verify[.]example-login[.]test/login</code>: not Northstar.',
        waitLabel: 'Next Step: Link Previewed, Not Opened',
        check: () => hd9Seen(HD9_A, 'mail-link:', true),
      },
      {
        route: '#/helpdesk/mail-inspector', target: '[data-hd-mail-report], [data-hd-mail-reported], .hd-mail',
        title: 'Ask Grace to Report the Phish',
        instruction: 'Ask Grace to press <strong>Report phishing</strong> in Outlook, and not to delete or forward the message.',
        body: 'Why: Reporting keeps the evidence and tells the SOC. Success looks like: The banner reads “Reported by user · retained as evidence”, with the time. Alert <strong>SEC-405</strong> “Reported phishing campaign” appears in <strong>Endpoint Security</strong>.',
        waitLabel: 'Next Step: Reported, Kept as Evidence',
        check: () => hd2Did(HD9_A, 'mail-reported') && hd2Did(HD9_A, 'mail-alert-raised'),
      },
      {
        route: '#/helpdesk/exchange-admin', target: '[data-hd-trace-query], #hd-trace-q, [data-hd-trace-row], [data-hd-alert-open]',
        title: 'Scope It: Message Trace, Then the Alert',
        instruction: 'Run a <strong>message trace</strong> on the sender, then open alert <strong>SEC-405</strong> in <strong>Endpoint Security</strong>.',
        body: 'Why: Scope it for the SOC: who else got it. Success looks like: <strong>10 recipients</strong> (Grace and 9 others), delivered 08:12. SEC-405’s detail: owner Security Operations (SOC), linked to this ticket (INC0010538).',
        waitLabel: 'Next Step: Trace Run, SEC-405 Read',
        check: () => hd9Seen(HD9_A, 'mail-trace') && hd9Seen(HD9_A, 'alert:SEC-405'),
      },
      {
        route: '#/helpdesk/entra-admin', target: '[data-hd-entra-signins], [data-hd-mail-rules], [data-hd-mail-audit], .hd-entra',
        title: 'Check Grace’s Sign-in Log and Mailbox Audit',
        instruction: 'Open Grace’s <strong>Entra sign-in log</strong>, then her <strong>mailbox audit</strong> (<strong>Inbox rules</strong> and <strong>Audit log</strong> in the Exchange admin center). Clean here means nobody’s in yet. If her sign-in log had shown a sign-in she didn’t make, or her mailbox a rule she didn’t create, this would be a compromise, and the call would be more urgent.',
        body: 'Why: A reported phish is a campaign; a clicked one may be a compromise. Check before you say which. Success looks like: Sign-in log: last sign-in 07:58, Success, the office; nothing since. Mailbox audit: no inbox rules, no changes. <strong>Both clean</strong>.',
        waitLabel: 'Next Step: Sign-in Log and Mailbox Audit Read',
        check: () => hd9Seen(HD9_A, `entra-signins:${HD9_GRACE}`) && hd9Seen(HD9_A, `mail-rules:${HD9_GRACE}`) && hd9Seen(HD9_A, `mail-audit:${HD9_GRACE}`),
      },
      {
        route: '#/helpdesk/ticket', target: '#hd-note-input, #hd-assignment-group, [data-hd-field="assignmentGroup"], [data-hd-warm-handoff]',
        title: 'Hand It to Security Operations',
        instruction: 'On INC0010538, <strong>assign it to Security Operations (SOC)</strong>. Write the <strong>work note</strong> with the lines Reported:, Tried:, Result: and Next action:, and put the eight KB-0050 fields inside them. Attach <strong>KB-0050</strong>, the warm-handoff template. Then press <strong>Warm handoff</strong>. Do not resolve the ticket.',
        body: 'Why: A P2 security ticket is called in, not left in a queue. Success looks like: The history reads “Called Security Operations (SOC) at …”. The note has all eight fields. A model note:<br><strong>Reported:</strong> Grace Kim (HR) received “Mailbox deactivation notice – verify today” from “Northstar IT Service Desk” <code>it-support@northstar-helpdesk.example.net</code> at 08:12. She didn’t click, reply or open anything; she called at 08:55.<br><strong>Tried:</strong> Headers: Reply-To <code>northstar.itdesk@freemail.example</code>, Return-Path <code>bounce@mailer.example-login.test</code>; spf=fail, dkim=none, dmarc=fail. Link previewed, not opened: <code>hxxps://northstar-verify[.]example-login[.]test/login</code>. Grace reported it with Report phishing; the message is kept in her mailbox (alert SEC-405). Message trace: the same message to 9 other staff at 08:12. Grace’s sign-in log: last sign-in 07:58, nothing since; mailbox audit: no rules, no changes. No account changes made.<br><strong>Result:</strong> A credential-phishing campaign to 10 staff. No sign of a click or a compromise so far.<br><strong>Next action:</strong> Security Operations (warm handoff) blocks the sender and removes the message from all 10 mailboxes. Service Desk lets Grace know when it’s done.',
        waitLabel: 'Next Step: INC0010538 Noted, Assigned and Handed Off',
        check: () => hd9HandedOff(HD9_A) && hd2Rule(HD9_A, { attached: 'KB-0050' }),
      },
      {
        route: '#/helpdesk/ticket', target: '.hd-comments, #hd-comment-input',
        title: 'Reply to Grace',
        instruction: 'Reply to Grace with a <strong>customer note</strong> (Additional comments in ServiceNow) in plain words. Thank her, say IT never asks for a password by email, that it’s reported and kept, and that the security team will remove it from everyone’s inbox.',
        body: 'Why: She did the right thing; say so, and what happens next. Success looks like: The jargon check passes. A model customer note: Hi Grace, thank you for checking with us first. You were right: that email isn’t from us. Northstar IT never asks for your password by email. It’s reported and kept as evidence, and our security team is removing it from everyone who received it. You don’t need to do anything else; please don’t forward it. – Riley',
        waitLabel: 'Next Step: Reply Posted',
        check: () => hd2Rule(HD9_A, { comment: true }),
      },
      /* ---- Part B: SEC-2226, Andre Osei, “My work phone was stolen” ---- */
      {
        route: '#/helpdesk/ticket', target: 'select[data-hd-field="category"], select[data-hd-field="impact"], select[data-hd-field="urgency"]',
        title: 'Part B: Triage Andre’s Call',
        instruction: 'Open <strong>My work phone was stolen</strong> (INC0010539) from <strong>Ticket Queue</strong>. Phone call, 09:10, from a colleague’s mobile. Andre Osei in Sales says: “Someone broke into my car at a client’s site. My work phone was in the glovebox. It happened around 08:20; I only noticed at 08:50. I’m on Tom’s phone.” Triage it: <strong>Category</strong> Security › Lost or stolen device, <strong>Configuration item</strong> NS-PH-0004, <strong>Contact type</strong> Phone, <strong>Impact</strong> 2 and <strong>Urgency</strong> 1.',
        body: 'Why: Company mail and customer data on a phone someone else has now makes this urgent.',
        waitLabel: 'Next Step: INC0010539 Opened, Triaged as P2',
        check: () => hd9Opened(HD9_B) && hd2Triaged(HD9_B, 'Security', 'Lost or stolen device', HD9_PHONE, 'P2'),
      },
      {
        route: '#/helpdesk/ticket', target: '[data-hd-verify], .hd-verify, .hd-caller',
        title: 'Verify Andre the Way KB-0099 Says',
        instruction: 'Search the knowledge base for “stolen phone”, open and attach <strong>KB-0099</strong>, and verify Andre the way it says.',
        body: 'Why: A callback to his mobile is impossible: the phone is stolen, so you need the way KB-0099 gives.',
        waitLabel: 'Next Step: Andre Verified',
        check: () => hd2Rule(HD9_B, { verified: true }) && hd2Rule(HD9_B, { attached: 'KB-0099' }),
      },
      {
        route: '#/helpdesk/intune', target: '[data-hd-intune-lock], [data-hd-intune-actions], [data-hd-intune-device]',
        title: 'Lock the Phone',
        instruction: 'In <strong>Intune › Devices</strong>, open <strong>NS-PH-0004</strong> and read its <strong>Last check-in</strong>. Press <strong>Lock</strong>, then read the <strong>Wipe</strong> button.',
        body: 'Why: Lock now; leave the irreversible step to the people who own that decision.',
        waitLabel: 'Next Step: Lock Sent',
        check: () => hd9Seen(HD9_B, `intune-device:${HD9_PHONE}`) && hd2Did(HD9_B, 'intune-lock'),
      },
      {
        route: '#/helpdesk/entra-admin', target: '[data-hd-entra-signins], .hd-entra',
        title: 'Check for Sign-ins Since the Theft',
        instruction: 'Open <strong>Entra › Andre Osei › Sign-in logs</strong> and read everything since 08:20.',
        body: 'Why: You need to know whether anyone has used his account from the phone since the theft.',
        waitLabel: 'Next Step: Sign-in Log Read',
        check: () => hd9Seen(HD9_B, `entra-signins:${HD9_ANDRE}`),
      },
      {
        route: '#/helpdesk/ticket', target: '#hd-note-input, #hd-assignment-group, [data-hd-field="assignmentGroup"], [data-hd-warm-handoff], .hd-comments',
        title: 'Hand It Off and Reply to Andre',
        instruction: 'On INC0010539, <strong>assign it to Security Operations (SOC)</strong>, write the <strong>work note</strong> with the KB-0050 fields (Reported, Tried, Result, Next action), press <strong>Warm handoff</strong>, and reply to Andre in plain words. Do not resolve the ticket.',
        body: 'Why: The SOC decides what happens next and watches the account; Andre needs to know what is done and what comes next.',
        waitLabel: 'Next Step: INC0010539 Handed Off, Andre Answered',
        check: () => hd9HandedOff(HD9_B) && hd2Rule(HD9_B, { comment: true }),
      },
      /* ---- Part C: HD-2232, Celia Morales, the floor 4 drill ---- */
      {
        route: '#/helpdesk/tickets', target: '[data-hd-queue-sort], [data-hd-queue-columns], .hd-queue, table',
        title: 'Part C: Read the Newest Tickets',
        instruction: 'Shift 4F-Drill is open at 10:10: seven tickets arrived between 10:00 and 10:09. In the queue, add the <strong>Created</strong> column, sort by it and read the seven newest. The first one: Celia Morales (Customer Service Manager), by mobile phone: “Nobody on the 4th floor has network. Teams calls just dropped and we have customers waiting.”',
        body: 'Why: Patterns hide in arrival times.',
        waitLabel: 'Next Step: Queue Sorted by Created',
        check: () => typeof hdState !== 'undefined' && Boolean(hdState) && ((hdState.queueView && Array.isArray(hdState.queueView.columns) && hdState.queueView.columns.includes('created'))),
      },
      {
        route: '#/helpdesk/ticket', target: 'select[data-hd-field="impact"], select[data-hd-field="urgency"], [data-hd-major], [data-hd-major-lead]',
        title: 'Declare a Major Incident',
        instruction: 'Open <strong>INC0010546</strong> (Celia Morales), the parent. Set <strong>Impact</strong> 1 and <strong>Urgency</strong> 1. Press <strong>Propose Major Incident</strong>, then <strong>Call the Service Desk Lead</strong>.',
        body: 'Why: Two customer-facing departments are stopped, so declare early.',
        waitLabel: 'Next Step: Major Incident Proposed, Lead Called',
        nudge: 'Not yet: INC0010546 needs Impact 1, Urgency 1 (P1), a proposed major incident and a call to the Service Desk lead.',
        check: () => { const t = hd9Ticket(HD9_P); const m = hd9Major(HD9_P); return hd9Opened(HD9_P) && Boolean(t) && t.priority === 'P1' && m.state === 'Proposed' && Array.isArray(m.calls) && m.calls.length > 0; },
      },
      {
        route: '#/helpdesk/ticket', target: '[data-hd-major-pick], [data-hd-major-add], [data-hd-major-child]',
        title: 'Part C: Your Turn',
        instruction: 'Your turn. Carry on with the incident: you know what a parent needs.',
        body: 'Why: Only real matches belong to one incident.',
        waitLabel: 'Next Step: Children Linked',
        nudge: 'Not yet. Look at each ticket’s floor and symptom. Only the floor 4 tickets belong to this incident.',
        check: () => HD9_KIDS.every((id) => { const t = hd9Ticket(id); return Boolean(t) && t.parentId === HD9_P; })
          && Boolean(hd9Ticket(HD9_ALONE)) && !hd9Ticket(HD9_ALONE).parentId && !hd9Resolved(HD9_ALONE),
      },
      {
        route: '#/helpdesk/ticket', target: '.hd-chat, [data-hd-chat], .hd-caller',
        title: 'Part C: Your Turn, with Celia',
        instruction: 'Your turn. Celia is still on the line.',
        body: 'Why: What the caller sees narrows down where the fault is.',
        waitLabel: 'Next Step: Celia Asked',
        nudge: 'Not yet. Ask about her PC’s network icon, the Wi-Fi list on her phone and the floor printer.',
        check: () => hd2Rule(HD9_P, { chat: [HD9_CHAT.icon, HD9_CHAT.wifi, HD9_CHAT.printer] }),
      },
      {
        route: '#/helpdesk/ticket', target: '[data-hd-monitoring], [data-hd-monitor-device]',
        title: 'Part C: Your Turn, Before You Escalate',
        instruction: 'Your turn. You have what the user sees; what else can you see from the desk?',
        body: 'Why: Join the dots before you escalate.',
        waitLabel: 'Next Step: Monitoring Read',
        nudge: 'Not yet. Open Monitoring on the parent ticket and read each device and the Facilities alert.',
        check: () => hd9Seen(HD9_P, `monitoring:${HD9_P}`) && hd9Major(HD9_P).monitoring === true,
      },
      {
        route: '#/helpdesk/ticket', target: '#hd-assignment-group, [data-hd-field="assignmentGroup"], .hd-team-messages, [data-hd-team], #hd-note-input',
        title: 'Part C: Your Turn, with the Evidence in Hand',
        instruction: 'Your turn. You know the cause. Who owns the fix?',
        body: 'Why: The team that can fix it needs the evidence in the ticket, not a guess.',
        waitLabel: 'Next Step: Parent Assigned, Facilities Told',
        nudge: 'Not yet. The parent goes to the team that owns the switch, with a work note, and the team that owns the breaker gets a message.',
        check: () => hd2Rule(HD9_P, { group: 'Network Operations' }) && hd2Rule(HD9_P, { note: true })
          && ((hd9State(HD9_P) || {}).teamMessages || []).some((m) => m && /facilit/i.test(String(m.id || ''))),
      },
      {
        route: '#/helpdesk/ticket', target: '.hd-comments, #hd-comment-input',
        title: 'Update Every Child Through the Parent',
        instruction: 'Post a <strong>customer note (Additional comments in ServiceNow) on the parent</strong>. Give people a workaround they can use now, and say when the next update will come: <strong>by 10:40</strong>, 30 minutes from now on the shift clock.',
        body: 'Why: One message on the parent reaches every child.',
        waitLabel: 'Next Step: Update Posted on the Parent',
        nudge: 'Not yet. Your update on the parent should tell callers what to do in the meantime and when the next update comes: by 10:40. If you already resolved the parent, post the update on it anyway. Its children are resolved too, so they can no longer receive a copy, and the update on the parent counts.',
        // A parent update that gives a workaround (checked in general terms) and
        // the next update time, copied to every child that is still open. A child
        // that was resolved with the parent can't take a copy, so it is skipped.
        check: () => hd2Rule(HD9_P, { comment: true }) && hd9Comments(HD9_P).some((c) => c && typeof c.text === 'string'
          && /workaround|in the meantime|meanwhile|for now|until then/i.test(c.text) && /10[:.]40/.test(c.text)
          && HD9_KIDS.every((id) => hd9Resolved(id) || hd9Comments(id).some((k) => k && k.fromParent === HD9_P && k.text === c.text.slice(0, 2000)))),
      },
      {
        route: '#/helpdesk/ticket', target: '[data-hd-major-advance], .hd-comments',
        title: 'Part C: Your Turn, the Update Is Due',
        instruction: 'Your turn. Time moves only when you press <strong>Advance 30 minutes</strong>. Press it, then keep your promise to update the parent.',
        body: 'Why: Updates come on time even when there is no news.',
        waitLabel: 'Next Step: Second Update Posted',
        nudge: 'Not yet. Move the clock on 30 minutes, then post the next update on the parent with the time of the one after it.',
        check: () => {
          const list = hd9Comments(HD9_P);
          return hd9Advances() >= 1 && list.length >= 2 && String(list[list.length - 1].time) !== String(list[0].time);
        },
      },
      {
        route: '#/helpdesk/ticket', target: '[data-hd-major-advance], [data-hd-major-resolve], #hd-major-problem, .hd-chat',
        title: 'Part C: Your Turn, the Last Step',
        instruction: 'Your turn. Press <strong>Advance 30 minutes</strong> again. Then finish the incident the way you would on a real shift: check from the user’s side, press <strong>Resolve Parent</strong>, press <strong>Raise Problem</strong>, and leave the unrelated ticket alone.',
        body: 'Why: Verify from the user’s side, close the incident properly, then look at the cause.',
        waitLabel: 'Next Step: Verified, Resolved, Problem Raised',
        nudge: 'Not yet. Move the clock on, read Monitoring again, ask Celia to try Teams and the printer, then resolve the parent and raise the problem. INC0010552 stays open.',
        check: () => {
          const m = hd9Major(HD9_P);
          return hd9Advances() >= 2 && hd2Rule(HD9_P, { chat: [HD9_CHAT.recheck] }) && hd9Resolved(HD9_P)
            && HD9_KIDS.every(hd9Resolved) && Boolean(m.problem) && !hd9Resolved(HD9_ALONE) && !hd9Ticket(HD9_ALONE).parentId;
        },
      },
      {
        title: 'Finish the Lab',
        instruction: 'Check worked. Press <strong>Finish</strong> to send your work to your course page.',
        body: 'Your triage, screens, command, tickets, work notes and customer notes count once your course page confirms it saved them. There is no score.',
        finish: { label: 'Finish', href: itsPortalUrl('#/program/it-support/module/11', 'hd-m09') },
      },
    ],
  });

  /* hd-m10 — Module 2 (key its-10): Lab 2.9, the practice queue. Six tickets,
   * ten steps, then Finish. Every check reads the saved ticket state, so it
   * passes whatever order the student works in. Feedback only, no points. */
  const HD10_ID = { sam: 'HD-2158', noah: 'HD-2159', luis: 'HD-2160', amir: 'SR-2161', priya: 'HD-2162', maya: 'SEC-2163' };
  const hd10Ticket = (id) => (typeof hdTicketById === 'function' ? hdTicketById(id) : null);
  const hd10Progress = (id) => (typeof hdConsoleProgress === 'function' ? hdConsoleProgress(id) : null);
  const hd10State = (t) => (t && typeof hdConsoleState === 'function' ? hdConsoleState(t) : null);
  const hd10Mine = (list) => (Array.isArray(list) ? list : []).filter((item) => item && item.author === 'Riley Morgan');
  const hd10Arrived = (t) => { const s = hd10State(t); return Boolean(s) && Array.isArray(s.arrived) && s.arrived.some((a) => a && a.id === 'priya-reply'); };
  const hd10Empty = (v) => !v || (Array.isArray(v) && v.length === 0);
  // Whatever a step is still missing goes under the "your move" label. The
  // coach polls each step's check() while it waits and redraws the bar only
  // when the check passes, so the check writes the hint itself. Display only.
  const hd10Hint = (text) => {
    if (typeof document === 'undefined' || typeof document.querySelector !== 'function') return;
    const bar = document.querySelector('.coach-bar-waiting');
    if (!bar || typeof bar.querySelector !== 'function') return;
    let line = bar.querySelector('[data-hd-missing]');
    if (!line && !text) return;
    if (!line) {
      line = document.createElement('span');
      line.setAttribute('data-hd-missing', '');
      line.style.cssText = 'white-space:normal;max-width:44ch;font-weight:600';
      bar.appendChild(line);
    }
    if (line.textContent !== (text || '')) line.textContent = text || '';
  };
  const hd10Label = (t) => (typeof hdTicketLabel === 'function' ? hdTicketLabel(t) : t.id);
  // What a ticket still needs before the triage step counts it. A request
  // that is already converted counts as triaged: converting needed all four.
  const hd10TriageMissing = (id) => {
    const t = hd10Ticket(id);
    if (!t) return null;
    if (t.cancelReason === 'Converted' && t.request) return [];
    const c = typeof hdClassification === 'function' ? hdClassification(t) : null;
    const out = [];
    if (t.assignedTechnician === 'Unassigned') out.push('Assign to Me');
    if (!c || !c.category) out.push('Category');
    if (!c || !c.ci) out.push('Configuration item');
    if (!t.priority) out.push('Impact and Urgency');
    return out;
  };
  // Part B (2026-12-28): the request HD-2276, not one of the six queue tickets.
  // Each result is [what is still missing, test of the ticket's progress].
  const HD10_PART_B = 'HD-2276';
  const hd10Loose = (v) => String(v == null ? '' : v).replace(/[\u2010-\u2015]/g, '-').replace(/\s+/g, ' ').trim().toLowerCase();
  const hd10bAssets = (p) => p.assets || { opened: [], records: [], stock: [], licenses: [] };
  const HD10_B = {
    opened: ['open the New User Setup Checklist on RITM0010166', (p) => Boolean(p.checklist && p.checklist.opened)],
    sop: ['open KB-0124', (p) => (p.kbOpened || []).includes('KB-0124')],
    compared: ['open both laptop records, NS-LT-0467 and NS-LT-0468', (p) => ['NS-LT-0467', 'NS-LT-0468'].every((id) => hd10bAssets(p).opened.includes(id))],
    laptop: ['save the laptop’s record with Jada Whitcomb, In use and Customer Service, floor 4', (p) => hd10bAssets(p).records.some((r) => r.id === 'NS-LT-0468' && r.assignedTo === 'Jada Whitcomb' && r.status === 'In use' && r.location === 'Customer Service, floor 4')],
    ci: ['set the Configuration item to the laptop you issued', (p) => Boolean(p.classification && p.classification.ci === 'NS-LT-0468')],
    headset: ['issue one USB headset from Stock', (p) => hd10bAssets(p).stock.some((r) => r.item === 'USB headset' && r.to - r.from === -1)],
    purchase: ['raise a Hardware purchase for one docking station, approver Celia Morales', (p) => Boolean(p.purchase && p.purchase.catalog === 'Hardware purchase' && /dock/i.test(p.purchase.item) && p.purchase.quantity === 1 && p.purchase.approver === 'Celia Morales')],
    license: ['assign a Customer Service phone app license to Jada Whitcomb', (p) => hd10bAssets(p).licenses.some((r) => r.name === 'Customer Service phone app' && r.assigned.includes('Jada Whitcomb'))],
    task: ['add the Desktop Support task with KB-0125 and the Server, Site code and Queue group from the article', (p) => (p.tasks || []).some((t) => t.group === 'Desktop Support (Tier 2)' && t.kb === 'KB-0125' && Object.entries({ server: 'phones.northstar.example', site: 'HQ-01', queue: 'Customer Service – General' }).every(([key, value]) => hd10Loose(t.fields[key]) === hd10Loose(value)))],
    checklist: ['tick only the laptop row, and add a note on the accessories row', (p) => Boolean(p.checklist && p.checklist.ticked.join() === 'laptop' && p.checklist.notes.accessories)],
    note: ['write a work note with Reported, Tried, Result and Next action', (p) => hd10Empty(p.noteMissing)],
    comment: ['add a customer note for Celia', (p) => p.comments > 0],
    open: ['leave the request open', (p) => Boolean(p.matrix) && !/^(Resolved|Closed|Canceled)/.test(p.matrix.status)],
  };
  const hd10bCheck = (...keys) => () => {
    const p = hd10Progress(HD10_PART_B);
    if (!p) return false;
    const missing = keys.filter((key) => !HD10_B[key][1](p)).map((key) => HD10_B[key][0]);
    hd10Hint(missing.length ? `Still missing: ${missing.join('; ')}.` : '');
    return missing.length === 0;
  };
  // A saved run of the old four-step hd-m10 coach (before 2026-11-19) points
  // at steps for a queue this shift doesn't hold, and ui/coach.js would
  // resume it at the same step number. When the shift isn't the guided queue,
  // forget it, so the next launch starts the new lab fresh (resetState).
  // Only the coached lab's shift: a practice set or a Prove It has its own.
  (function hd10ForgetOldWalkthrough() {
    if ((typeof HD_PRACTICE_SET !== 'undefined' && HD_PRACTICE_SET) || (typeof HD_PROVE !== 'undefined' && HD_PROVE)) return;
    if (typeof hdState === 'undefined' || !hdState || hdState.ticketSet === 'its-10-guided') return;
    const stale = (raw) => { try { const saved = JSON.parse(raw || 'null'); return Boolean(saved && saved.id === 'hd-m10'); } catch { return false; } };
    try { if (stale(localStorage.getItem('mnt.coach.resume'))) localStorage.removeItem('mnt.coach.resume'); } catch { /* storage blocked */ }
    try { if (stale(sessionStorage.getItem('mnt.coach.state'))) sessionStorage.removeItem('mnt.coach.state'); } catch { /* storage blocked */ }
  }());
  MODULE_COACHES.push({
    id: 'hd-m10', module: 2, name: 'Guided Lab: Queue Shift', role: 'Tier 1 Help Desk Technician',
    summary: 'Work a six-ticket morning queue: add the columns, set impact and urgency on every ticket, convert a request, link two tickets about one outage, put the queue in order, send a security ticket to the SOC, pause a ticket while you wait on the caller, attach a knowledge article, write for two audiences, and resolve a ticket with a knowledge draft. Then issue a new starter’s equipment from an approved request.',
    completionToken: 'hd-m10', home: '#/helpdesk/tickets',
    resetState: () => { if (typeof hdUseTicketSet === 'function') hdUseTicketSet('its-10-guided'); },
    allow: ['#/helpdesk/dashboard', '#/helpdesk/tickets', '#/helpdesk/ticket', '#/helpdesk/knowledge-base', '#/helpdesk/assets'],
    steps: [
      {
        route: '#/helpdesk/tickets',
        target: 'input[data-hd-column]',
        title: 'See the Whole Queue',
        instruction: 'In the queue, open <strong>Columns</strong> and tick <strong>Priority</strong>, <strong>SLA due</strong>, <strong>Category</strong>, <strong>Caller</strong> and <strong>Created</strong>.',
        body: 'Why: you can’t sequence what you can’t see. Success looks like: six rows, with the SLA due column visible. The priority and SLA due columns say “Not set” until you triage.',
        waitLabel: 'Next Step: All Five Columns On',
        check: () => {
          if (typeof hdState === 'undefined' || !hdState.queueView || !Array.isArray(hdState.queueView.columns)) return false;
          const cols = hdState.queueView.columns;
          return ['priority', 'sla', 'category', 'caller', 'created'].every((c) => cols.includes(c));
        },
      },
      {
        route: '#/helpdesk/tickets',
        target: 'select[data-hd-field="impact"], select[data-hd-field="urgency"], select[data-hd-field="category"], select[data-hd-field="ci"], tr[data-hd-row]',
        title: 'Triage Every Ticket',
        instruction: 'Work the tickets in the order they arrived: sort by <strong>Created</strong>, oldest first. The first is <strong>INC0010161</strong>, from Amir Patel. Open it, click <strong>Assign to Me</strong>, then set <strong>Category</strong>, <strong>Configuration item</strong>, <strong>Impact</strong> and <strong>Urgency</strong> from the facts, not the caller’s tone. Each ticket shows its <strong>Contact type</strong>, which is how the caller reached the desk. If the ticket doesn’t say which laptop it is, ask the caller in the chat. Then read the coach note that appears on the ticket once its priority is calculated.',
        body: 'Why: priority is calculated from impact and urgency. You never type it. Success looks like: every ticket shows a priority, and the coach note on each ticket says whether your impact and urgency match the facts, and why. This is feedback only, with no points. The request you convert in the next step counts once it is converted, so you do not need to reopen it.',
        waitLabel: 'Next Step: Every Ticket Has a Priority',
        check: () => {
          const lines = [];
          let known = 0;
          // Oldest Created first, the order the step tells the student to work in.
          const made = (id) => { const t = hd10Ticket(id); return t ? Date.parse(t.createdTimestamp || t.createdAt || '') || 0 : 0; };
          Object.values(HD10_ID).sort((x, y) => made(x) - made(y)).forEach((id) => {
            const miss = hd10TriageMissing(id);
            if (miss === null) return;
            known += 1;
            if (miss.length) lines.push(`${hd10Label(hd10Ticket(id))} needs ${miss.join(', ')}`);
          });
          hd10Hint(lines.length ? `Still missing: ${lines[0]}${lines.length > 1 ? ` (and ${lines.length - 1} more ticket${lines.length > 2 ? 's' : ''})` : ''}.` : '');
          return known === Object.values(HD10_ID).length && lines.length === 0;
        },
      },
      {
        route: '#/helpdesk/tickets',
        target: '.hd-convert, tr[data-hd-row]',
        title: 'Convert the Request',
        instruction: 'Find the request in the queue. Open it, click <strong>Convert to Request</strong> and choose the catalog item.',
        body: 'Why: requests need approval and asset tracking, and an incident is the wrong record for them. Success looks like: the incident shows Canceled – Converted, and the request shows Approval = Approved, because the manager already approved it. (The request is INC0010161, from Amir Patel, who asked for a headset.) If you canceled or closed it by mistake, it can’t be converted: press <strong>Reset Shift</strong> on the Dashboard to start the queue again.',
        waitLabel: 'Next Step: Request Converted',
        check: () => { const t = hd10Ticket(HD10_ID.amir); return Boolean(t) && t.cancelReason === 'Converted' && Boolean(t.request) && t.request.approval === 'Approved'; },
      },
      {
        target: '.hd-link,.hd-rewrite, select[data-hd-field="impact"], select[data-hd-field="urgency"]',
        scroll: false, // keep the ticket title and the coach heading in view when the ticket opens
        title: 'Link Two Tickets, Rewrite the Weak One',
        instruction: 'Find the two tickets that describe one problem. On the weaker one, in <strong>Related tickets</strong>, choose the stronger one and click <strong>Link</strong>. Then rewrite its short description and description so a stranger could act on it, and click <strong>Save and Check</strong>. It must say 8 things: <strong>who</strong> is affected, <strong>where</strong> they are, <strong>what</strong> they see, <strong>since when</strong>, <strong>who else is affected</strong>, the <strong>business impact</strong>, <strong>what was tried</strong>, and the <strong>parent ticket’s number</strong>. Linking does not change its priority, so set it to match its parent: <strong>Impact 1</strong> and <strong>Urgency 2</strong>, which gives <strong>P2</strong>.',
        body: 'Why: two tickets, one cause. Fixing the cause fixes both, and a clear ticket saves the next technician a call. Success looks like: the weaker ticket is linked to its parent, the rewrite has all 8 parts, and the priority is P2. If a part is missing, the coach and the Save and Check message name it. Ask Luis in the chat for what you do not know. (The pair is INC0010159 from Noah Williams, written well, and INC0010160 from Luis Ortega, “internet not working”.)',
        waitLabel: 'Next Step: Linked, Rewritten and Rated P2',
        check: () => {
          const t = hd10Ticket(HD10_ID.luis);
          if (!t) return false;
          const s = hd10State(t);
          const saved = s && s.rewrite;
          // Read the saved text against the checklist as it is now, so an older
          // saved run with a shorter checklist does not pass.
          const cfg = typeof hdConsole === 'function' ? hdConsole(t).rewrite : null;
          const missing = saved && cfg && typeof hdRewriteMissing === 'function' ? hdRewriteMissing(cfg.checks, saved.short, saved.description) : null;
          const lines = [];
          if (t.parentId !== HD10_ID.noah) lines.push('link it to INC0010159');
          if (!saved) lines.push('rewrite it and click Save and Check');
          else if (missing && missing.length) lines.push(`the rewrite needs ${typeof hdJoinWords === 'function' ? hdJoinWords(missing) : missing.join(', ')}`);
          if (!(String(t.impact) === '1' && String(t.urgency) === '2' && t.priority === 'P2')) lines.push('set Impact 1 and Urgency 2');
          hd10Hint(lines.length ? `Still missing: ${lines.join('; ')}.` : '');
          return lines.length === 0;
        },
      },
      {
        route: '#/helpdesk/tickets',
        target: '.hd-work-order',
        title: 'Put the Queue in Order',
        instruction: 'Sort the queue by <strong>Priority</strong>, then <strong>SLA due</strong>. Drag the rows into your work order, then click <strong>Check Order</strong>.',
        body: 'Why: priority comes first, then the clock. Sorting by Created alone gives the wrong order here. Success looks like: the checker accepts your order. If it does not, it names the ticket that is out of place, so move that one and check again.',
        waitLabel: 'Next Step: Order Accepted',
        check: () => typeof hdState !== 'undefined' && hdState.workOrderResult === 'ok',
      },
      {
        target: 'select[data-hd-field="category"], #hd-assignment-group, #hd-note-input',
        title: 'Send the Security Ticket to the SOC',
        instruction: 'On the security ticket, <strong>INC0010163</strong>, set <strong>Category</strong> to <strong>Security</strong> and add a work note with the indicators. Do the note <strong>before</strong> you change <strong>Assignment group</strong>. Then set the group to <strong>Security Operations (SOC)</strong> and click <strong>Assign to Group</strong>.',
        body: 'Why: security goes to the SOC. It never waits for “later”. Success looks like: the group is Security Operations (SOC) and your note names the sender’s address, the attachment name, what the user clicked and when, and which laptop. (The ticket is INC0010163 from Maya Chen. The attachment is Invoice_8841, and she clicked Enable content.) Once it is assigned, the ticket leaves your Unassigned list. To open it again, change the queue list to <strong>All incidents</strong>.',
        waitLabel: 'Next Step: Assigned to the SOC with a Note',
        check: () => {
          const t = hd10Ticket(HD10_ID.maya);
          if (!t) return false;
          const c = typeof hdClassification === 'function' ? hdClassification(t) : null;
          const missing = [];
          if (!c || !/security/i.test(c.category || '')) missing.push('set Category to Security');
          const mine = hd10Mine(t.notes);
          if (!mine.length) missing.push(t.assignmentGroup === 'Security Operations (SOC)' ? 'add a work note (open the ticket from the All incidents list)' : 'add a work note');
          else {
            // The ticket's own "Your note needs" list, read across all of the student's notes.
            const cfg = typeof hdConsole === 'function' ? hdConsole(t).notes : null;
            const needs = cfg && Array.isArray(cfg.needs) ? cfg.needs : [];
            const text = mine.map((n) => String((n && n.text) || '')).join('\n');
            const gaps = needs.filter((item) => { try { return !new RegExp(item.pattern, 'i').test(text); } catch { return true; } })
              .map((item) => item.label.charAt(0).toLowerCase() + item.label.slice(1));
            if (gaps.length) missing.push(`the work note needs ${typeof hdJoinWords === 'function' ? hdJoinWords(gaps) : gaps.join(', ')}`);
          }
          if (t.assignmentGroup !== 'Security Operations (SOC)') missing.push('set Assignment group to Security Operations (SOC) and click Assign to Group');
          hd10Hint(missing.length ? `Still missing: ${missing.join('; ')}.` : '');
          return missing.length === 0;
        },
      },
      {
        target: '.hd-comments, #hd-next-state, #hd-hold-reason',
        title: 'Pause While You Wait on the Caller',
        instruction: 'On <strong>INC0010162</strong>, the mouse ticket, ask a question in a <strong>customer note</strong>. For example, ask if the mouse is wireless and when its batteries were last changed. Then set the state to <strong>On Hold</strong> with the reason <strong>Awaiting Caller</strong>.',
        body: 'Why: the SLA clock pauses only while you wait on the user. Success looks like: the state shows On Hold – Awaiting Caller and the SLA bar turns gray and says Paused. Priya’s reply may arrive later in the lab. If it has already arrived, this step is done. If you resolved or closed this ticket by mistake, it can’t go On Hold: press <strong>Reset Shift</strong> on the Dashboard to start the queue again.',
        waitLabel: 'Next Step: On Hold – Awaiting Caller',
        check: () => {
          const t = hd10Ticket(HD10_ID.priya);
          if (!t) return false;
          if (hd10Arrived(t)) return true;
          const paused = typeof hdStatusText === 'function' && /On Hold\s*[–-]\s*Awaiting Caller/.test(hdStatusText(t));
          return paused && hd10Mine(t.customerComments).length > 0;
        },
      },
      {
        target: '.hd-kb-search, .hd-related-knowledge',
        title: 'Attach the Wi-Fi Article',
        instruction: 'On <strong>INC0010159</strong>, the Wi-Fi ticket, search the knowledge base for <strong>wifi no internet</strong>. Open the article and click <strong>Attach Knowledge</strong>.',
        body: 'Why: a linked article shows the next technician which fix was used. Success looks like: KB-0063 is listed under Related › Knowledge. The article says that when several people in one area lose Wi-Fi, the cause is the network: link the tickets to one parent and escalate it to Network Operations with the area, the start time and the business impact. Never restart network equipment yourself.',
        waitLabel: 'Next Step: Article Attached',
        check: () => {
          const t = hd10Ticket(HD10_ID.noah);
          const s = hd10State(t); const p = hd10Progress(HD10_ID.noah);
          return Boolean((s && Array.isArray(s.kbAttached) && s.kbAttached.includes('KB-0063')) || (p && Array.isArray(p.kbAttached) && p.kbAttached.includes('KB-0063')));
        },
      },
      {
        target: '#hd-note-input, .hd-comments, #hd-assignment-group',
        title: 'Write for Two Audiences',
        instruction: 'On <strong>INC0010158</strong>, the P1 ticket from Customer Service, add one <strong>work note</strong> that includes a line telling the <strong>Service Desk lead</strong>. Add one <strong>Customer note</strong> for Sam. Set <strong>Assignment group</strong> to <strong>Messaging &amp; Collaboration</strong>, who own the phone app.',
        body: 'Why: the work note is for IT staff and the customer note is for the caller, so each has its own style. The SLA table says the Service Desk lead must be told about every P1. Success looks like: the customer note check shows no jargon or internal names, and the ticket shows Escalated under Messaging &amp; Collaboration. Write the customer note with four parts: greet Sam by name, state what happened in plain words, state what Sam needs to do, if anything, and tell Sam what happens next. Put the time of your next update in the last part.',
        waitLabel: 'Next Step: Note, Customer Note and Owner Done',
        check: () => {
          const t = hd10Ticket(HD10_ID.sam);
          const p = hd10Progress(HD10_ID.sam);
          if (!t || !p || t.assignmentGroup !== 'Messaging & Collaboration') return false;
          const lead = hd10Mine(t.notes).some((n) => /service desk lead/i.test(String((n && n.text) || '')));
          return lead && hd10Mine(t.customerComments).length > 0 && hd10Empty(p.lastCommentJargon) && hd10Empty(p.lastCommentInternal);
        },
      },
      {
        target: '.hd-arrivals,#hd-resolution-code, #hd-next-state',
        title: 'Resolve It and Share the Fix',
        instruction: 'When Priya replies on <strong>INC0010162</strong>, read her message. Set a <strong>Resolution code</strong> and add resolution notes, then resolve the ticket. Click <strong>Create Knowledge Draft</strong> from it.',
        body: 'Why: close with the how, and share it so the next technician can fix it faster. Success looks like: the state is Resolved and the knowledge draft is in Review. Priya’s reply arrives after you finish the P1 ticket and the mouse ticket is On Hold. If it has not arrived yet, finish the earlier steps first.',
        waitLabel: 'Next Step: Resolved, with a Knowledge Draft',
        check: () => {
          const t = hd10Ticket(HD10_ID.priya);
          const s = hd10State(t);
          return Boolean(t) && (t.status === 'Resolved' || t.status === 'Closed') && Boolean(s && s.kbDraft && s.kbDraft.state === 'Review');
        },
      },
      /* ---- Part B: HD-2276, equipment for a new starter (2026-12-28) ---- */
      {
        route: '#/helpdesk/tickets',
        target: '[data-hd-checklist], tr[data-hd-row]',
        title: 'Open the Request and Its Checklist',
        instruction: 'A new request is in your queue: <strong>RITM0010166</strong>, equipment for a new starter. Open it, then click <strong>Open Checklist</strong> on its New User Setup Checklist. Read each row and its owner.',
        body: 'Why: a checklist makes sure nothing is forgotten, and every row has one owner. Success looks like: you can name the Service Desk’s three rows. If the request is not in your list, change the List to All incidents.',
        waitLabel: 'Next Step: Checklist Open',
        check: hd10bCheck('opened'),
      },
      {
        route: '#/helpdesk/ticket',
        target: '[data-hd-request]',
        title: 'Check Who It Is For and the Approval',
        instruction: 'Read <strong>Requested for</strong> and <strong>Approval</strong> on the request.',
        body: 'Why: you work for the person named, and only on an approved request. Success looks like: Requested for is Jada Whitcomb, and Approval is Approved.',
      },
      {
        route: '#/helpdesk/ticket',
        target: '.hd-kb-search, .hd-related-knowledge',
        title: 'Find the Procedure',
        instruction: 'Search the knowledge base for <strong>issue laptop</strong> and open <strong>KB-0124</strong>.',
        body: 'Why: an SOP is the approved way to do a job that is done again and again. Success looks like: KB-0124 is open.',
        waitLabel: 'Next Step: KB-0124 Open',
        ack: true,
        check: hd10bCheck('sop'),
      },
      {
        route: '#/helpdesk/assets',
        target: '[data-hd-asset-record], [data-hd-assets]',
        title: 'Choose the Laptop',
        instruction: 'In <strong>Assets › Records</strong>, filter to <strong>Laptop</strong> and <strong>In stock</strong>. Open both records and read <strong>Warranty ends</strong>.',
        body: 'Why: the SOP says to issue a device with 12 months or more of warranty left. Success looks like: you have read both records and chosen the laptop that qualifies.',
        waitLabel: 'Next Step: Both Records Read',
        ack: true,
        check: hd10bCheck('compared'),
      },
      {
        route: '#/helpdesk/assets',
        target: '[data-hd-asset-record], [data-hd-assets]',
        title: 'Assign It in the Record',
        instruction: 'On the laptop you chose, set <strong>Assigned to</strong> Jada Whitcomb, <strong>Status</strong> In use and <strong>Location</strong> Customer Service, floor 4. Click <strong>Save Record</strong>.',
        body: 'Why: the record must say whose hands the device is in, from today. Success looks like: her name is on the record, and the laptop is in her list of assets.',
        waitLabel: 'Next Step: Record Saved',
        check: hd10bCheck('laptop'),
      },
      {
        route: '#/helpdesk/ticket',
        target: '[data-hd-field="ci"]',
        title: 'Tie the Request to the Asset',
        instruction: 'Back on the request, set <strong>Configuration item</strong> to the laptop you issued.',
        body: 'Why: device information ties the request to the asset. Success looks like: the request shows the laptop’s asset tag.',
        waitLabel: 'Next Step: Configuration Item Set',
        check: hd10bCheck('ci'),
      },
      {
        route: '#/helpdesk/assets',
        target: '[data-hd-stock-row="USB headset"], [data-hd-assets]',
        title: 'Keep the Stock List True',
        instruction: 'In <strong>Assets › Stock</strong>, click <strong>Issue One</strong> on <strong>USB headset</strong>. Then read the <strong>Docking station</strong> row.',
        body: 'Why: a stock list is only useful while it is true. Success looks like: USB headset goes from 3 to 2, and Docking station shows 0.',
        waitLabel: 'Next Step: Headset Issued',
        check: hd10bCheck('headset'),
      },
      {
        route: '#/helpdesk/ticket',
        target: '[data-hd-purchase]',
        title: 'Start a Purchase',
        instruction: 'On the request, raise a purchase request: <strong>Catalog item</strong> Hardware purchase, <strong>Item</strong> docking station, <strong>Quantity</strong> 1, <strong>Reason</strong> new starter Jada Whitcomb, none in stock, and <strong>Approver</strong> Celia Morales.',
        body: 'Why: buying starts with a recorded need and an approval. You start it. Purchasing runs the rest. Success looks like: a new request with Approval: Requested. Its life cycle shows “Identify the need” done and “Approve the budget” next.',
        waitLabel: 'Next Step: Purchase Request Raised',
        check: hd10bCheck('purchase'),
      },
      {
        route: '#/helpdesk/assets',
        target: '[data-hd-license-row="Customer Service phone app"], [data-hd-assets]',
        title: 'Give the App License',
        instruction: 'In <strong>Assets › Software Licenses</strong>, on <strong>Customer Service phone app</strong>, choose Jada Whitcomb and click <strong>Assign One</strong>.',
        body: 'Why: an approval lets her have the app. A free license lets you give it. Success looks like: Assigned goes from 37 to 38 of 40.',
        waitLabel: 'Next Step: License Assigned',
        check: hd10bCheck('license'),
      },
      {
        route: '#/helpdesk/ticket',
        target: '[data-hd-tasks]',
        title: 'Hand the Setup to Desktop Support',
        instruction: 'Open <strong>KB-0125</strong>. Then on the request, add a task for <strong>Desktop Support (Tier 2)</strong>: attach KB-0125 and fill in <strong>Server</strong>, <strong>Site code</strong> and <strong>Queue group</strong> from the article.',
        body: 'Why: this app has a custom installation procedure, and it names Desktop Support as the installer. They need the exact values. Success looks like: a task for Desktop Support with KB-0125 attached and three values filled in.',
        waitLabel: 'Next Step: Task Added',
        check: hd10bCheck('task'),
      },
      {
        route: '#/helpdesk/ticket',
        target: '[data-hd-checklist]',
        title: 'Tick Only What You Finished',
        instruction: 'On the checklist, tick <strong>Laptop issued from stock and assigned</strong>. Leave the other rows, and add a note on <strong>Accessories and app licenses issued</strong>: dock on order.',
        body: 'Why: tick only your rows, and only when everything in the row is done. Success looks like: one row ticked by you, one note and no other row changed.',
        waitLabel: 'Next Step: One Tick and One Note',
        check: hd10bCheck('checklist'),
      },
      {
        route: '#/helpdesk/ticket',
        target: '#hd-note-input, .hd-comments',
        title: 'Record It and Tell the Requester',
        instruction: 'Write a <strong>work note</strong> with Reported, Tried, Result and a <strong>Next action</strong>, and a <strong>customer note</strong> to Celia. Leave the request open. Then click <strong>Check my work</strong>.',
        body: 'Why: the dock and the laptop setup are still to come, so the next person needs to know who does what. Success looks like: Check my work finds the laptop’s tag, the headset, the purchase request, the license and a Next action.',
        waitLabel: 'Next Step: Both Notes Added',
        check: hd10bCheck('opened', 'sop', 'compared', 'laptop', 'ci', 'headset', 'purchase', 'license', 'task', 'checklist', 'note', 'comment', 'open'),
      },
      {
        // Reached only after the last work step passes, so Finish never shows
        // before then (ui/coach.js shows Finish on the last step).
        title: 'Finish the Lab',
        instruction: 'Queue worked and the new starter’s request recorded. Press <strong>Finish</strong> to send your work to your course page.',
        body: 'Your work counts once your course page confirms it saved it: your triage, work order, notes, customer notes, link, rewrite, knowledge draft and the equipment request. There is no score.',
        finish: { label: 'Finish', href: itsPortalUrl('#/program/it-support/module/2', 'hd-m10') },
      },
    ],
  });

  /* hd-m11 — Module 3 (key its-11): Lab 3.8, a frustrated caller. One ticket,
   * eight steps, then Finish. Wes Turner calls about a slow laptop with a
   * deadline today. Every check reads the saved ticket state, so it passes
   * whatever order the student works in. The mood meter is feedback only:
   * no check reads it. Feedback only, no points. */
  const HD11_ID = 'HD-2164';
  const hd11Ticket = () => (typeof hdTicketById === 'function' ? hdTicketById(HD11_ID) : null);
  const hd11Progress = () => (typeof hdConsoleProgress === 'function' ? hdConsoleProgress(HD11_ID) : null);
  const hd11Rule = (rule) => { const t = hd11Ticket(); return Boolean(t) && typeof hdConsoleRule === 'function' && hdConsoleRule(t, rule) === true; };
  const hd11Class = (t) => (t && typeof hdClassification === 'function' ? hdClassification(t) : null);
  // With parts=2 (HD_PARTS), Part B, the desk visit (HD-2288), follows Part A.
  const HD11_PARTS = typeof HD_PARTS !== 'undefined' && HD_PARTS.on;
  const HD11_KEY = HD11_PARTS ? 'its-11-guided-ab' : 'its-11-guided';
  // A saved run of the old two-ticket hd-m11 coach (before 2026-11-21) points
  // at steps for tickets this shift doesn't hold, and ui/coach.js would resume
  // it at the same step number. When the shift isn't the guided call, forget
  // it, so the next launch starts the new lab fresh (resetState).
  hd2ForgetStale('hd-m11', HD11_PARTS && new URLSearchParams(location.search).get('coach') === 'hd-m11' ? [HD11_KEY] : ['its-11-guided', 'its-11-guided-ab']);
  // Read now: coach.js takes restart out of the address once the page loads.
  const HD11_RESTART = new URLSearchParams(location.search).get('restart') === '1';
  const HD11_COACH = {
    id: 'hd-m11', module: 3, name: 'Guided Lab: a frustrated caller', role: 'Tier 1 Help Desk Technician',
    summary: 'Take a phone call from an angry colleague whose laptop is slow and whose work is due today. Greet him, let him finish, ask three questions, set the priority from the facts, put him on a short hold, explain the next step in plain words, hand the ticket to Desktop Support with a note, and keep your promise to update him.',
    completionToken: 'hd-m11', home: '#/helpdesk/tickets',
    resetState: () => {
      // A saved desk visit keeps its work when a tab without parts=2 starts
      // the steps again.
      const saved = typeof hdState !== 'undefined' && hdState ? hdState.ticketSet : '';
      if (!HD11_PARTS && !HD11_RESTART && saved === 'its-11-guided-ab') hdSave();
      else if (typeof hdUseTicketSet === 'function') hdUseTicketSet(HD11_KEY);
      if (typeof hdState !== 'undefined' && hdState) hdState.selectedTicketId = HD11_ID;
    },
    allow: ['#/helpdesk/dashboard', '#/helpdesk/tickets', '#/helpdesk/ticket', '#/helpdesk/knowledge-base'],
    steps: [
      {
        route: '#/helpdesk/ticket',
        target: '.hd-call, .hd-intake',
        title: 'Answer the Call',
        instruction: 'Open <strong>INC0010440</strong>. In the call panel, pick the greeting that gives your name and asks for his name and a callback number. Then set <strong>Caller</strong> to Wes Turner, set <strong>Contact type</strong> to <strong>Phone</strong> and type his callback number.',
        body: 'Why: a professional start tells him who he reached, and the callback number lets you reach him if the call drops. Success looks like: the mood meter stays steady, and Caller, Contact type and the callback number are set. If you pick a poor greeting, read the line under the meter and choose again.',
        waitLabel: 'Next Step: Caller, Contact Type and Callback Set',
        check: () => {
          const t = hd11Ticket(); const p = hd11Progress();
          const c = hd11Class(t);
          return Boolean(t && p && p.call) && Number(p.call.stage) >= 1 && hd11Rule({ intakeCaller: 'Wes Turner' }) && hd11Rule({ callback: true }) && Boolean(c) && c.contactType === 'Phone';
        },
      },
      {
        route: '#/helpdesk/ticket',
        target: '.hd-call',
        title: 'Let Him Finish',
        instruction: 'Wes will send three messages, a few seconds apart. Choose <strong>Keep Listening</strong> until the third one arrives. Then pick the reply that acknowledges what this is costing him.',
        body: 'Why: an upset caller who is cut off gets angrier, and “calm down” tells him his reaction is the problem. Name the impact instead. Success looks like: you picked an empathy line, not “Calm down”, and the meter went down one step. If you replied too early or picked a poor line, read why and choose again. Nothing is lost.',
        waitLabel: 'Next Step: Acknowledgement Chosen',
        check: () => hd11Rule({ call: true }),
      },
      {
        route: '#/helpdesk/ticket',
        target: '.hd-chat, select[data-hd-field="impact"], select[data-hd-field="urgency"], select[data-hd-field="category"]',
        title: 'Ask Three Questions, Then Triage',
        instruction: 'Ask Wes <strong>when it started</strong>, <strong>whether anything changed</strong> and <strong>how it is affecting his work</strong>. Then set <strong>Category</strong>, <strong>Configuration item</strong>, <strong>Impact</strong> and <strong>Urgency</strong> from the facts.',
        body: 'Why: you need the problem and the impact before you can rate it. Success looks like: all three answers are in the chat, the category and configuration item are set, and the ticket shows a priority. Rate it from who is affected and his deadline, not from his tone, then read the coach note on the ticket once the priority calculates. Never type the priority; it is calculated.',
        waitLabel: 'Next Step: Three Answers and a Priority',
        check: () => {
          const t = hd11Ticket(); const c = hd11Class(t);
          return Boolean(t) && hd11Rule({ chat: ['when', 'changed', 'impact'] }) && Boolean(c) && Boolean(c.category) && Boolean(c.ci) && Boolean(t.priority);
        },
      },
      {
        route: '#/helpdesk/ticket',
        target: '.hd-hold, .hd-evidence-card, .hd-kb-search',
        title: 'Hold, Then Check His Laptop',
        instruction: 'Ask Wes if you may put him on a short hold, and start the hold. While he waits, open the ticket’s <strong>Device health</strong> card. Then search the knowledge base for <strong>disk warning</strong> and open the article. Come back to Wes before two minutes pass.',
        body: 'Why: asking first is basic hold manners, and two minutes of silence feels much longer to the person waiting. Success looks like: the hold ran under two minutes, you opened the Device health card, and you opened KB-0067. If the hold ran out or you started it without asking, start a new hold after you ask and check again.',
        waitLabel: 'Next Step: Held, Card and Article Opened',
        check: () => hd11Rule({ held: true }) && hd11Rule({ evidence: 'device-health' }) && hd11Rule({ kb: 'KB-0067' }),
      },
      {
        route: '#/helpdesk/ticket',
        target: '.hd-explain',
        title: 'Explain It in Plain Words',
        instruction: 'Tell Wes what is wrong and what happens next, in words he would use. Type it in the explanation box and check it. Say what the problem means for his files and who will fix it.',
        body: 'Why: he is not a technician, and a word he does not know feels like being brushed off. Success looks like: the checker finds no flagged terms. If it flags one, it names the word: say what it means for him and check again. A sentence like “your files are safe in OneDrive” helps him.',
        waitLabel: 'Next Step: Explanation Passes',
        check: () => hd11Rule({ explained: true }),
      },
      {
        route: '#/helpdesk/ticket',
        target: '#hd-assignment-group, #hd-note-input, .hd-handoff, [data-hd-warm]',
        title: 'Hand It to Desktop Support',
        instruction: 'Set <strong>Assignment group</strong> to <strong>Desktop Support (Tier 2)</strong> and press <strong>Assign to Group</strong>. Write a <strong>work note</strong> with the four labels: Reported, Tried, Result and Next action. Then press <strong>Warm handoff</strong>.',
        body: 'Why: a failing disk needs hands-on repair that Tier 1 cannot do, and the next team should not have to start from zero. Success looks like: the note has all four labels with his words and the deadline, what you checked and ruled out, where it stands, and the exact ask with a time. The history shows “Called Desktop Support”. A warm handoff because it is time-critical: the disk could fail before his 3:00 deadline. A routine ticket would go by reassignment with the note. If a label is missing, the feedback names it: add it and save again.',
        waitLabel: 'Next Step: Assigned, Noted and Called',
        check: () => hd11Rule({ group: 'Desktop Support (Tier 2)' }) && hd11Rule({ handoffNote: true }) && hd11Rule({ warmHandoff: true }),
      },
      {
        route: '#/helpdesk/ticket',
        target: '.hd-comments, [data-hd-follow-up]',
        title: 'Tell Wes, and Set the Follow-up',
        instruction: 'Post a <strong>customer note</strong> to Wes: who has his ticket, what happens next, and when he will hear from you. Then set a <strong>Follow-up</strong> at that time.',
        body: 'Why: he needs to know who has it and when he will hear back. Success looks like: the customer note names a time you control and the follow-up date is set. Do not promise a fix time; Desktop Support sets that. Promise when you will update him, even if there is no news. If the customer note has no time, the feedback tells you: edit it and post again.',
        waitLabel: 'Next Step: Customer Note Posted, Follow-up Set',
        check: () => hd11Rule({ commentTime: true }) && hd11Rule({ followUp: true }),
      },
      {
        route: '#/helpdesk/ticket',
        target: '[data-hd-follow-up], .hd-comments',
        title: 'Keep Your Promise',
        instruction: 'Press <strong>Go to Follow-up Time</strong>. The history shows no update from Desktop Support yet. Post a <strong>customer note</strong> to Wes anyway.',
        body: 'Why: an update on time, even without news, is what keeps a caller’s trust. Success looks like: your update is posted within 10 minutes of the follow-up time. Say that the desktop team has his laptop next, that you have no finish time yet, and when you will update him again. If you posted before the clock moved, press the button and post a new one.',
        waitLabel: 'Next Step: Update Posted on Time',
        check: () => {
          // A student who set a second follow-up afterwards still finishes.
          const t = hd11Ticket();
          return Boolean(t) && hdFollowUpKept(t, hd11Progress());
        },
      },
      {
        // Reached only after the last work step passes, so Finish never shows
        // before then (ui/coach.js shows Finish on the last step).
        title: 'Finish the Lab',
        instruction: 'Call done. Press <strong>Finish</strong> to send your work to your course page.',
        body: 'The ticket stays open with Desktop Support, and that is right. You kept a promise you could control. That’s what he’ll remember. Your work counts once your course page confirms it saved it: your triage, hold, explanation, note, customer notes and follow-up. There is no score.',
        finish: { label: 'Finish', href: itsPortalUrl('#/program/it-support/module/3', 'hd-m11') },
      },
    ],
  };
  // Part B: the desk visit on HD-2288, steps B1 to B13. Every check reads the
  // saved ticket, like Part A's.
  const HD11B_ID = 'HD-2288';
  const hd11bTicket = () => (typeof hdTicketById === 'function' ? hdTicketById(HD11B_ID) : null);
  const hd11bAll = (...rules) => { const t = hd11bTicket(); return Boolean(t) && rules.every((rule) => hdConsoleRule(t, rule) === true); };
  const hd11bStep = (target, title, instruction, why, success, waitLabel, check) => hdbStep('#/helpdesk/ticket', target, title, instruction, why, success, waitLabel, check);
  const HD11B_STEPS = !HD11_PARTS ? [] : [
    hd11bStep('.hd-call, .hd-evidence-card, select[data-hd-field="category"]', 'Get Ready for the Visit',
      'Part B is a desk visit. Open <strong>INC0010588</strong> and press <strong>Assign to Me</strong>. Set <strong>Category</strong>, <strong>Configuration item</strong>, <strong>Impact</strong> and <strong>Urgency</strong>. Open <strong>KB-0130</strong> and the <strong>Visit Details</strong> card. Then pick what you will wear.',
      'you dress for the place you are going, not the place you came from. The card says board members are on the executive floor today.', 'the fields are set, both are read and Formal is picked.',
      'Ticket Set and Clothes Picked', () => {
        const t = hd11bTicket(); const c = hd11Class(t);
        return Boolean(t) && t.assignedTechnician !== 'Unassigned' && Boolean(c && c.category && c.ci && t.priority) && hd11bAll({ kb: 'KB-0130' }, { evidence: 'visit' }, { stage: 'wear' });
      }),
    hd11bStep('.hd-comments', 'You Are Running Late',
      'The notice says your current call will run about 15 more minutes. Post a <strong>customer note</strong> to Dr. Kerrigan before 2:00 with a new time.',
      'arriving late with no word tells her the problem doesn’t matter.', 'the note is posted before 2:00 on the shift clock, and it gives a time.',
      'New Time Sent', () => Boolean(hd11bTicket()) && hdTimedCommentSince(hd11bTicket(), '2026-08-19T13:50:00Z')),
    hd11bStep('.hd-actions, .hd-call', 'Arrive and Greet Her',
      'Press <strong>Arrive</strong>. Switch <strong>Phone on Silent</strong> on. Then pick your greeting.',
      'her record shows a title. You use it, with her last name, until she invites something else.', 'the greeting with “Dr. Kerrigan”, your name and the desk is picked. She asks you to call her Siobhan, so from here on you use that name.',
      'Arrived and Greeted', () => hd11bAll({ action: 'arrive' }, { action: 'silent' }, { stage: 'greet' })),
    hd11bStep('[data-hd-evidence="seen"], .hd-call', 'Before You Touch Anything',
      'Open the <strong>What You See</strong> card. Pick what you say before you touch anything. Then pick what you do with the page in her printer.',
      'her screen, her papers and her printout are private. She decides what you see.', 'you asked her to close and clear what she wants to, and you handed her the page face down.',
      'Desk Cleared by Her', () => hd11bAll({ evidence: 'seen' }, { stage: 'before' }, { stage: 'page' })),
    hd11bStep('.hd-call, .hd-rewrite', 'Find Out Which Keys',
      'Pick an open-ended question, then a closed one. Then pick the line that says the problem back and asks if it is right. Update the <strong>Description</strong> with what she tells you and press <strong>Save and Check</strong>.',
      'the ticket said “several keys”. You need to know which ones, and to check that you understood.', 'she corrects you, and the Description says which keys on the number pad do nothing.',
      'Keys Confirmed and Written Down', () => hd11bAll({ stage: 'open' }, { stage: 'closed' }, { stage: 'restate' }, { rewrite: true })),
    hd11bStep('.hd-call', 'Stay With Her',
      'A notice says your personal phone has buzzed. Then a coworker messages you about lunch. Pick what you do, both times.',
      'she is talking. A text and a chat are personal distractions.', 'both are left until the visit is over.',
      'Both Left for Later', () => hd11bAll({ stage: 'phone' }, { stage: 'lunch' })),
    hd11bStep('.hd-call', '“Can You Fix It Today?”',
      'She asks, “Can you fix it today?” Pick your reply.',
      'be honest about what you can’t do and sure about what you can.', 'your reply says you can’t repair it, that you brought a loaner, and that her choices are coming.',
      'Honest Answer Given', () => hd11bAll({ stage: 'today' })),
    hd11bStep('.hd-actions, .hd-team-messages, .hd-call', 'Test With a Loaner, Then Offer the Choice',
      'Press <strong>Connect Loaner Keyboard</strong> and open the <strong>Keyboard Test</strong> card. Message <strong>Desktop Support</strong> to ask how long a repair takes. Then pick the line that lays out her options.',
      'with the loaner every key works, so the fault is her keyboard, not the PC. The repair time is Desktop Support’s to give. The choice is hers.', 'both options are laid out with how long each takes, and she chooses.',
      'Loaner Tested and Choice Made', () => hd11bAll({ evidence: 'kbd-test-after' }, { teamMessage: 'repair' }, { stage: 'options' })),
    hd11bStep('.hd-explain', 'Say What Happens Next',
      'Type what happens next, in words she would use, and check it.',
      'she is an expert in her field, not in yours. The checker flags jargon, acronyms and slang.', 'the checker finds no flagged words.',
      'Explanation Passes', () => hd11bAll({ explained: true })),
    hd11bStep('#hd-assignment-group, #hd-note-input, .hd-handoff', 'Hand the Repair to Desktop Support',
      'Set <strong>Assignment group</strong> to <strong>Desktop Support (Tier 2)</strong>, press <strong>Assign to Group</strong>, and write the <strong>work note</strong> with the four labels: Reported, Tried, Result and Next action. Don’t press Warm handoff.',
      'the repair is theirs. Nothing is urgent, so a routine reassignment with a good note is right.', 'the note has all four labels, with the time Desktop Support gave.',
      'Assigned and Noted', () => hd11bAll({ group: 'Desktop Support (Tier 2)' }, { handoffNote: true }, { notePattern: '\\b(7|seven)\\s+(business\\s+|working\\s+)?days' })),
    hd11bStep('.hd-comments, [data-hd-follow-up]', 'Tell Her, and Set the Follow-up',
      'Post a <strong>customer note</strong>: what you did today, what happens next and when she will hear from you. Set a <strong>Follow-up</strong> for two days from now at 10:00 AM.',
      'the note is her record of the service. The Follow-up is how you find out the loaner is working for her.', 'the note names the loaner, the repair time and your next contact, and the Follow-up is set.',
      'Customer Note Posted, Follow-up Set', () => hd11bAll({ commentPattern: 'loaner[\\s\\S]*\\b(7|seven)\\s+(business\\s+|working\\s+)?days|\\b(7|seven)\\s+(business\\s+|working\\s+)?days[\\s\\S]*loaner' }, { followUp: true })),
    hd11bStep('.hd-call', 'Back at the Service Desk',
      'A teammate asks what Dr. Kerrigan is working on. Pick your reply.',
      'what you see at a customer’s desk stays there.', 'you say you don’t talk about it.',
      'Reply Picked', () => hd11bAll({ stage: 'teammate' })),
    hd11bStep('[data-hd-follow-up], .hd-comments', 'Check In With Siobhan',
      'Press <strong>Go to Follow-up Time</strong>. Post a short check-in to Siobhan and read her answer.',
      'a follow-up after the work is done is how you confirm the customer is satisfied.', 'the check-in is posted within 10 minutes of the Follow-up time, and she answers.',
      'Check-in Posted on Time', () => {
        const t = hd11bTicket();
        return Boolean(t) && hdFollowUpKept(t, hdConsoleProgress(HD11B_ID));
      }),
  ];
  if (HD11_PARTS) {
    // Part B's steps go before the finish step; Part A's keep their places, so
    // a saved step still fits.
    const finish = HD11_COACH.steps.pop();
    finish.instruction = finish.instruction.replace('Call done.', 'Call and desk visit done.');
    finish.body = 'Both tickets stay open with Desktop Support, and that is right. You kept promises you could control. Your work counts once your course page confirms it saved it. There is no score.';
    HD11_COACH.steps = [...HD11_COACH.steps, ...HD11B_STEPS, finish];
    HD11_COACH.name = 'Guided Lab: a frustrated caller and a desk visit';
    HD11_COACH.summary += ' Then take a loaner keyboard to an executive’s office.';
  }
  MODULE_COACHES.push(HD11_COACH);

  // coach.js resets a coach's tickets (resetState) only when it starts it
  // fresh; a reload or a relaunch of an unfinished lab resumes the saved work.
  // Module 4's lab coaches add a word: hd-m02-vm, hd-m02-server.
  MODULE_COACHES.filter((coach) => /^hd-m\d+(-[a-z]+)?$/.test(coach.id)).forEach((coach) => {
    coach.collectWork = () => hdCollectCoachWork(coach);
    coach.resumeAcrossLaunches = true;
  });
})();
