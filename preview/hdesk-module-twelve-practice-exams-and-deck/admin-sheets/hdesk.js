/* Help Desk instructor sheets. These use the shared SOC renderer so teachers
 * see one familiar submission layout across tracks. Student work is read only
 * from the saved attempt; older attempts are explicitly marked as unrecorded.
 * The guided simulator's diagnosis result reflects the immediate feedback the
 * learner saw. Narrative work remains a human judgment. */
(() => {
  'use strict';
  if (typeof AdminSubmissionSheet === 'undefined') return;

  // Graded tickets: only the ones each coach walks the student through
  // (hdTicketFlowSteps in ui/helpdesk-coaches.js). Other saved queue tickets
  // show as ungraded context.
  const TICKETS_BY_LAB = {
    'lab-its-01-ticket-triage': ['HD-2150'],
    // Module 4 (key its-02), from 2026-11-23: Lab 4.20 is HD-2134 (and, since
    // 2026-12-28, HD-2300, Part B) and Lab 4.19 ends with HD-2173. Lab 4.21 is a
    // practice-set completion now; its walkthrough attempts from before then
    // hold HD-2112 (see the registrations at the end of this file).
    'lab-its-02-device-manager': ['HD-2134', 'HD-2300'],
    'lab-its-02-print-spooler': ['HD-2112'],
    'lab-its-02-vm-snapshot-server': ['HD-2173'],
    // Module 5 (key its-03), from 2026-11-24: Lab 5.14 is HD-2180 and, since
    // 2026-12-27, HD-2256 (Part B).
    'lab-its-03-blank-desktop': ['HD-2180', 'HD-2256'],
    // Module 9 (key its-04), from 2026-11-26: Lab 9.14 is HD-2212 (Part A),
    // HD-2213 (Part B), SR-2222, the request RITM0010164 (Part C) and, since
    // 2026-12-30, HD-2360 (Part D).
    'lab-its-04-connectivity': ['HD-2212', 'HD-2213', 'SR-2222', 'HD-2360'],
    // Module 7 (key its-05), from 2026-11-25: Lab 7.17 is HD-2189 and the
    // incident the student raises from it, HD-2190 (the student writes its
    // short description, triage and note, so the instructor sees them), and,
    // since 2026-12-30, HD-2324 (Part B) and HD-2325 (Part C).
    'lab-its-05-server-ad': ['HD-2189', 'HD-2190', 'HD-2324', 'HD-2325'],
    // Module 8 (key its-06), from 2026-11-26: Lab 8.14 is HD-2196 (Part A),
    // HD-2197 (Part B) and SR-2207, the linked request RITM0010162 the student
    // closes in Part B, then from 2026-12-29 HD-2348 (Part C) and HD-2349
    // (Part D). The optional HD-2101 extension sends nothing.
    'lab-its-06-identity-access': ['HD-2196', 'HD-2197', 'SR-2207', 'HD-2348', 'HD-2349'],
    // Module 6 (key its-07), from 2026-11-24: Lab 6.13 is HD-2176 and, since
    // 2026-12-29, HD-2312 (Part B) and HD-2313 (Part C).
    'lab-its-07-app-cert': ['HD-2176', 'HD-2312', 'HD-2313'],
    // Module 10 (key its-08), from 2026-11-27: Lab 10.10 is HD-2255 (Part A,
    // Quick Assist) and HD-2110 rewritten (Part B, Remote Support).
    'lab-its-08-unfamiliar-problems': ['HD-2255', 'HD-2110'],
    // Module 11 (key its-09), from 2026-11-29: Lab 11.15 is SEC-2135 (Part A),
    // SEC-2226 (Part B) and HD-2232 with its children HD-2233 to HD-2237 (Part C).
    // HD-2238 is the unrelated ticket the student leaves alone.
    'lab-its-09-security-incidents': ['SEC-2135', 'SEC-2226', 'HD-2232', 'HD-2233', 'HD-2234', 'HD-2235', 'HD-2236', 'HD-2237'],
    'lab-its-11-handoff-documentation': ['HD-2113', 'HD-2124'],
  };
  // Lab 1.5 used HD-2101 until 2026-11-09: an attempt saved before then holds
  // HD-2101 and no HD-2150, and keeps the sheet it was worked against.
  // Lab 4.20 walked HD-2106 until 2026-11-23, and Module 5's lab walked HD-2109
  // and Module 6's lab HD-2119 until 2026-11-24, the same way. Module 7's lab
  // walked HD-2108 and HD-2117 until 2026-11-25, Module 8's lab SR-2107
  // and HD-2118 until 2026-11-26, and Module 9's lab HD-2104 and HD-2105 until
  // 2026-11-26. Module 10's lab walked HD-2110 and HD-2111 until 2026-11-27, and
  // Module 11's lab walked SEC-2114 and SEC-2115 until 2026-11-29.
  const EARLIER_TICKETS_BY_LAB = { 'lab-its-01-ticket-triage': ['HD-2101'], 'lab-its-02-device-manager': ['HD-2106'], 'lab-its-03-blank-desktop': ['HD-2109'], 'lab-its-07-app-cert': ['HD-2119'], 'lab-its-05-server-ad': ['HD-2108', 'HD-2117'], 'lab-its-06-identity-access': ['SR-2107', 'HD-2118'], 'lab-its-04-connectivity': ['HD-2104', 'HD-2105'], 'lab-its-08-unfamiliar-problems': ['HD-2110', 'HD-2111'], 'lab-its-09-security-incidents': ['SEC-2114', 'SEC-2115'] };
  const TITLES = {
    // Retired 2026-11-10; kept so its past attempts still open.
    'lab-its-01-lms-validation': 'Module 1 · LMS & Environment Validation',
    'lab-its-01-ticket-triage': 'Module 1 · Guided Ticket Triage',
    'lab-its-01-practice-tickets': 'Module 1 · Lab 1.9 · Practice tickets',
    'lab-its-02-vm-build': 'Module 4 · Lab 4.18 · Guided Lab: build a Windows client VM (checked, not graded)',
    'lab-its-02-vm-snapshot-server': 'Module 4 · Lab 4.19 · Guided Lab: snapshot, server and a virtual desktop (checked, not graded)',
    'lab-its-02-device-manager': 'Module 4 · Lab 4.20 · Guided Lab: printers and peripherals',
    'lab-its-02-print-spooler': 'Module 4 · Lab 4.21 · Practice tickets (not graded)',
    'lab-its-03-blank-desktop': 'Module 5 · Lab 5.14 · Guided Lab: the slow-computer sequence and system repair',
    'lab-its-03-practice-tickets': 'Module 5 · Lab 5.15 · Practice tickets (not graded)',
    'lab-its-03-prove-it': 'Module 5 · Prove It: Independent Ticket',
    'lab-its-04-connectivity': 'Module 9 · Lab 9.14 · Guided Lab: the connectivity checklist',
    'lab-its-04-practice-tickets': 'Module 9 · Lab 9.15 · Practice tickets (not graded)',
    'lab-its-04-prove-it': 'Module 9 · Prove It: Independent Ticket',
    'lab-its-05-server-ad': 'Module 7 · Lab 7.17 · Guided Lab: the morning server check',
    'lab-its-05-practice-tickets': 'Module 7 · Lab 7.18 · Practice tickets (not graded)',
    'lab-its-05-prove-it': 'Module 7 · Prove It: Independent Ticket',
    'lab-its-06-identity-access': 'Module 8 · Lab 8.14 · Guided Lab: an identity morning',
    'lab-its-06-practice-tickets': 'Module 8 · Lab 8.15 · Practice tickets (not graded)',
    'lab-its-06-prove-it': 'Module 8 · Prove It: Independent Ticket',
    'lab-its-07-app-cert': 'Module 6 · Lab 6.13 · Guided Lab: Endpoint Check',
    'lab-its-07-practice-tickets': 'Module 6 · Lab 6.14 · Practice tickets (not graded)',
    'lab-its-07-prove-it': 'Module 6 · Prove It: Independent Ticket',
    'lab-its-08-unfamiliar-problems': 'Module 10 · Two remote sessions',
    'lab-its-08-practice-tickets': 'Module 10 · Lab 10.11 · Practice tickets (not graded)',
    'lab-its-08-prove-it': 'Module 10 · Prove It: Independent Ticket',
    'lab-its-09-security-incidents': 'Module 11 · Report it, lock it, run the major incident',
    'lab-its-09-practice-tickets': 'Module 11 · Lab 11.16 · Practice tickets (not graded)',
    'lab-its-09-prove-it': 'Module 11 · Prove It: Independent Ticket',
    'lab-its-10-priority-queue': 'Module 2 · Lab 2.9 · Guided Lab: Queue Shift',
    'lab-its-10-practice-tickets': 'Module 2 · Lab 2.10 · Practice Tickets (not graded)',
    'lab-its-10-prove-it': 'Module 2 · Assessment Lab',
    'lab-its-11-handoff-documentation': 'Module 3 · Lab 3.8 · Guided Lab: a frustrated caller and a desk visit',
    'lab-its-11-practice-tickets': 'Module 3 · Lab 3.9 · Practice tickets (not graded)',
    'lab-its-11-prove-it': 'Module 3 · Prove It: Independent Ticket',
    'lab-its-12-capstone': 'Module 12 · IT Help Desk Capstone',
  };
  const workTickets = (result) => result.work && Array.isArray(result.work.tickets) ? result.work.tickets : [];
  const text = (value) => value === undefined || value === null || value === '' ? null : String(value);
  const savedNotes = (ticket) => Array.isArray(ticket && ticket.notes) ? ticket.notes.filter((note) => note && note.text) : [];
  // Riley Morgan is the simulator's technician: the student. Other authors
  // (a recorded requester contact) keep their own label.
  const noteLabel = (note) => `${!note.author || note.author === 'Riley Morgan' ? 'Student work note' : note.author} · ${note.time || ''}`;
  const noteResponses = (notes) => notes.map((note) => ({ label: noteLabel(note), text: note.text }));
  const help = {
    priorityPrompt: 'Ask which business impact and SLA clues support the priority the learner selected.',
    diagnosis: 'Revisit the log or system evidence and explain how it supports your chosen diagnosis.',
    path: 'Add the troubleshooting step you performed and connect it to the evidence you found.',
    note: 'Strengthen this note by naming the finding, what it proves, and the next action another technician should take.',
    disposition: 'Choose resolve or escalate based on the evidence and your authority, then record the safe next step.',
    status: 'Select the ticket state that reflects what is complete and who must act next.',
    firstStep: 'Start with the key information or safety check, then explain why it should come first.',
    reasoning: 'Connect the evidence, diagnosis, and action in your own words.',
    general: 'Acknowledge what the learner recorded, then give one specific next step they can apply on the next ticket.',
  };

  // A saved ticket the coach did not ask the student to work: shown for
  // reference, with no checks and no writing check, so never ✗ or ◐.
  function contextSection(ticket) {
    return {
      id: `context-${String(ticket.id).toLowerCase()}`, title: `Other queue ticket · ${ticket.id}`,
      required: false, mechanics: false,
      instructorPrompt: 'Context only: the coach did not ask the student to work this ticket, so it is not graded. Any notes the student added are shown for reference.',
      answer: [['Issue', text(ticket.description)], ['Priority', text(ticket.priority)], ['Ticket state', text(ticket.status)]],
      response: noteResponses(savedNotes(ticket)),
    };
  }

  const PRIORITY_KEY = 'lab-its-10-priority-queue';
  const priorityFix = 'Explain the business impact and time remaining against the SLA, then state why this ticket comes before the others.';

  // Module 2 (its-10) saves every P1 in the queue; the coach asks for one note on one
  // of them. A P1 with a note is the one the student worked. A note shows;
  // whether it justifies the priority stays the instructor's judgment.
  function prioritySections(tickets) {
    const worked = tickets.filter((ticket) => ticket.priority === 'P1' && savedNotes(ticket).length);
    const graded = worked.length ? worked.map((ticket) => ({
      id: `priority-${ticket.id.toLowerCase()}`, title: `Priority decision · ${ticket.id}`,
      instructorPrompt: help.priorityPrompt,
      answer: [['Ticket', text(ticket.id)], ['Issue', text(ticket.description)], ['Business impact', text(ticket.businessImpact)], ['SLA target', text(ticket.sla)], ['Priority rank', text(ticket.priority)], ['Ticket state', text(ticket.status)]],
      response: noteResponses(savedNotes(ticket)),
      checks: [{ label: 'Priority justification was recorded', expected: 'Impact and SLA reasoning', test: () => true, given: () => `${savedNotes(ticket).length} note(s)`, fix: priorityFix }],
    })) : [{
      id: 'priority-justification', title: 'Priority justification',
      instructorPrompt: help.priorityPrompt,
      answer: [['P1 tickets in the queue', tickets.length ? tickets.map((ticket) => ticket.id).join(', ') : null]],
      response: [{ label: 'Student priority justification', text: null }],
      checks: [{ label: 'A P1 ticket has a priority justification', expected: 'Impact and SLA reasoning on the P1 ticket worked', test: () => tickets.length ? false : null, given: () => tickets.length ? 'No P1 ticket has a note' : null, fix: priorityFix }],
    }];
    return graded.concat(tickets.filter((ticket) => !worked.includes(ticket)).map(contextSection));
  }

  // Lab 2.9 (Module 2, key its-10), from 2026-11-19: the guided queue shift,
  // six practice tickets the coach walks the student through. An attempt
  // that saved one of them gets this sheet; an older attempt (the P1-note
  // coach) keeps prioritySections. Practice It: the checks are feedback for
  // the instructor's decision, never a score. The expected priorities are
  // practice content (ui/helpdesk-data.js priorityCoach on each ticket;
  // tests/hdesk-m02-guided-lab.test.js keeps the two in step), not a Prove
  // It key.
  const QUEUE_TICKETS = [
    { id: 'HD-2158', priority: 'P1', number: 'INC0010158', focus: 'The understated P1: two audiences', prompt: 'A whole department can’t take customer calls, however calmly Sam asked. Look for the Service Desk lead being told, the hand-off to Messaging & Collaboration, a note with Reported / Tried / Result / Next action, and a customer note in plain words with no internal names.' },
    { id: 'HD-2159', priority: 'P2', number: 'INC0010159', focus: 'The Wi-Fi outage: knowledge', prompt: 'Several people in one area: the cause is the network. Look for KB-0063 attached and the outage handled as the parent.' },
    { id: 'HD-2160', priority: 'P2', number: 'INC0010160', focus: 'The same outage told badly: link and rewrite', prompt: 'Look for the link to the parent and a rewrite a stranger could follow: who, what, where, when and impact.' },
    { id: 'SEC-2163', priority: 'P2', number: 'INC0010163', focus: 'The security ticket', prompt: 'Security goes to the SOC at once. Look for Security Operations as the group and a work note with the indicators (sender, attachment name, what was clicked and when, which laptop).' },
    { id: 'HD-2162', priority: 'P4', number: 'INC0010162', focus: 'The overstated low ticket: waiting on the caller', prompt: 'Capital letters aren’t urgency. Look for a question to Priya, On Hold – Awaiting Caller while waiting, then a resolution with a code and notes and a knowledge draft in Review.' },
    { id: 'SR-2161', priority: 'P5', number: 'INC0010161', focus: 'The request logged as an incident', prompt: 'Nothing is broken: it is a request. Look for Convert to Request with the manager’s approval on the RITM.' },
  ];
  const QUEUE_IDS = QUEUE_TICKETS.map((entry) => entry.id);
  const QUEUE_GROUPS = { 'HD-2158': 'Messaging & Collaboration', 'SEC-2163': 'Security Operations (SOC)' };
  // A ticket the student never worked has no saved number: use the queue's own (from ui/helpdesk-data.js).
  const queueLabel = (ticket, id) => (ticket && ticket.number) || (QUEUE_TICKETS.find((entry) => entry.id === id) || {}).number || id;
  const listText = (value) => (Array.isArray(value) && value.length ? value.join(', ') : 'None');
  function queueTicketSection(entry, ticket) {
    const saved = Boolean(ticket);
    const work = saved && ticket.console ? ticket.console : null;
    const matrix = work && work.matrix ? work.matrix : null;
    const cls = work && work.classification ? work.classification : null;
    const writing = saved && ticket.writing ? ticket.writing : null;
    const comments = saved && Array.isArray(ticket.customerComments) ? ticket.customerComments.filter((comment) => comment && comment.text) : [];
    const id = entry.id;
    const has = (value) => (saved ? value : null);
    const checks = [{
      label: 'Priority matches the facts (Impact × Urgency)', expected: entry.priority,
      test: () => (matrix ? (matrix.priority ? matrix.priority === entry.priority : false) : null),
      given: () => (matrix ? (matrix.priority ? `Impact ${matrix.impact} × Urgency ${matrix.urgency} = ${matrix.priority}` : 'Not set') : null),
      fix: 'Set Impact from how much of the business is hurt and Urgency from how fast it grows, never from the caller’s tone, and let Priority calculate.',
    }, {
      label: 'Category and configuration item set', expected: 'Both set',
      test: () => (cls ? (cls.category && cls.ci ? true : false) : null),
      given: () => (cls ? `${[cls.category, cls.subcategory].filter(Boolean).join(' › ') || 'No category'} · ${cls.ci || 'No CI'}` : null),
      fix: 'Set Category / Subcategory from the symptom and the configuration item the ticket is about.',
    }];
    if (id === 'SR-2161') checks.push({ label: 'Converted to a request with its approval', expected: 'Canceled – Converted; RITM Approval = Approved', test: () => (work ? Boolean(work.request && work.request.approval === 'Approved') : null), given: () => (work ? (work.request ? `${work.request.item} for ${work.request.requestedFor} · Approval ${work.request.approval}` : 'Not converted') : null), fix: 'Asking for something new is a request: Convert to Request and choose the catalog item.' });
    if (id === 'HD-2160') {
      checks.push({ label: 'Linked to the outage it belongs to', expected: 'Child of INC0010159', test: () => (work ? work.parent === 'HD-2159' : null), given: () => (work ? (work.parent ? `Child of ${work.parent === 'HD-2159' ? 'INC0010159' : work.parent}` : 'Not linked') : null), fix: 'Two tickets, one cause: link the weaker ticket to the stronger one as related.' });
      checks.push({ label: 'Rewrite names who, what, where, when and impact', expected: 'Nothing missing', test: () => (work ? Array.isArray(work.rewriteMissing) && !work.rewriteMissing.length : null), given: () => (work ? (Array.isArray(work.rewriteMissing) ? (work.rewriteMissing.length ? `Missing: ${work.rewriteMissing.join(', ')}` : 'Every part') : 'Not rewritten') : null), fix: 'Rewrite the short description and description so a stranger can follow them: who, what, where, when and impact.' });
    }
    if (QUEUE_GROUPS[id]) checks.push({ label: `Assigned to ${QUEUE_GROUPS[id]}`, expected: QUEUE_GROUPS[id], test: () => (matrix ? matrix.assignmentGroup === QUEUE_GROUPS[id] : null), given: () => (matrix ? matrix.assignmentGroup || 'Service Desk (Tier 1)' : null), fix: id === 'SEC-2163' ? 'Security goes to Security Operations at once, with the indicators in the work note.' : 'The phone app belongs to Messaging & Collaboration: assign it there and tell the Service Desk lead.' });
    if (id === 'HD-2159') checks.push({ label: 'KB-0063 attached', expected: 'Listed under Related › Knowledge', test: () => (work ? (work.kbAttached || []).includes('KB-0063') : null), given: () => (work ? listText(work.kbAttached) : null), fix: 'Search the KB for the symptom words, open the article that fits and click Attach knowledge.' });
    if (id === 'HD-2162') {
      checks.push({ label: 'Resolved with a resolution code after Priya’s reply', expected: 'Resolved', test: () => (matrix ? matrix.status === 'Resolved' || matrix.status === 'Closed' : null), given: () => (matrix ? `${matrix.status}${ticket.closureCode ? ` · ${ticket.closureCode}` : ''}` : null), fix: 'Ask by Customer note, set On Hold – Awaiting Caller, and resolve with a code and notes once Priya replies.' });
      checks.push({ label: 'Knowledge draft created', expected: 'State Review', test: () => (work ? work.kbDraft === 'Review' : null), given: () => (work ? work.kbDraft || 'No draft' : null), fix: 'After resolving, click Create knowledge draft so the next technician finds the fix.' });
    }
    if (id === 'HD-2158') checks.push({ label: 'Customer note free of jargon and internal names', expected: 'None flagged', test: () => (work && comments.length ? !(work.lastCommentJargon || []).length && !(work.lastCommentInternal || []).length : work ? false : null), given: () => (work ? (comments.length ? listText([...(work.lastCommentJargon || []), ...(work.lastCommentInternal || [])]) : 'No customer note') : null), fix: 'Write the customer note in plain words: no internal team or system names, no P1 or SLA.' });
    const notes = savedNotes(ticket).filter((note) => note.author === 'Riley Morgan' || !note.author);
    const response = [
      ...noteResponses(notes),
      ...comments.map((comment) => ({ label: `Customer note · ${comment.time || ''}`, text: comment.text })),
      ...(saved && ticket.resolution ? [{ label: 'Resolution notes', text: ticket.resolution }] : []),
      ...(writing && writing.shortDescription ? [{ label: 'Rewritten short description', text: writing.shortDescription }, { label: 'Rewritten description', text: writing.description || '(empty)' }] : []),
      ...(writing && writing.kbDraftTitle ? [{ label: 'Knowledge draft title', text: writing.kbDraftTitle }, { label: 'Knowledge draft text', text: writing.kbDraftText || '(empty)' }] : []),
    ];
    return {
      id: `queue-${id.toLowerCase()}`, title: `${entry.focus} · ${queueLabel(ticket, id)}`, recordedSince: '2026-11-19', mechanics: false,
      instructorPrompt: `${entry.prompt} Practice It: these checks inform your decision; they are never a score.`,
      answer: [
        ['Caller', has(text(ticket && ticket.requester))], ['Reported', has(text(ticket && ticket.description))],
        ['Impact × Urgency = Priority', matrix ? (matrix.priority ? `${matrix.impact} × ${matrix.urgency} = ${matrix.priority}` : 'Not set') : has(null)],
        ['Classification', cls ? [cls.category, cls.subcategory, cls.ci, cls.contactType].filter(Boolean).join(' · ') || 'Not set' : has(null)],
        ['State and SLA', matrix ? `${matrix.status} · ${matrix.assignmentGroup || 'Service Desk (Tier 1)'} · SLA ${matrix.sla || '—'}` : has(null)],
      ],
      response: response.length ? response : [{ label: 'Student work notes and customer notes', text: saved ? 'None' : null }],
      checks,
    };
  }
  function queueSections(tickets, result) {
    const order = result.work && Array.isArray(result.work.workOrder) ? result.work.workOrder : null;
    const orderResult = result.work ? text(result.work.workOrderResult) : null;
    const byId = (id) => tickets.find((ticket) => ticket.id === id) || null;
    return [{
      id: 'queue-work-order', title: 'Work order', recordedSince: '2026-11-19',
      instructorPrompt: 'Priority first, then the SLA clock: the P1 first, the three P2s in any order, then the P4, then the P5. Ask the learner why the order differs from arrival order. Practice It: never a score.',
      answer: [['Student’s work order', order ? (order.length ? order.map((id, index) => `${index + 1}. ${queueLabel(byId(id), id)}`) : 'Not set') : null], ['Check order said', orderResult ? (orderResult === 'ok' ? 'This order works.' : orderResult) : order ? 'Not checked' : null]],
      checks: [{ label: 'Check order accepted the work order', expected: 'This order works', test: () => (order ? orderResult === 'ok' : null), given: () => (orderResult ? (orderResult === 'ok' ? 'Accepted' : orderResult) : order ? 'Not checked' : null), fix: 'Re-sort by Priority, then SLA due, drag the rows into that order and click Check order.' }],
    }].concat(QUEUE_TICKETS.map((entry) => queueTicketSection(entry, byId(entry.id))), byId('HD-2276') ? [partBSection(byId('HD-2276'))] : []);
  }
  // Lab 2.9 Part B (from 2026-12-28): the new starter request. No checks: the
  // simulator shows the student its own feedback; this is what they recorded.
  function partBSection(ticket) {
    const work = ticket.console || {};
    const assets = work.assets || {};
    const checklist = work.checklist || {};
    const purchase = work.purchase;
    const lines = (list) => (list.length ? list : 'None');
    return {
      id: 'queue-hd-2276', title: 'Part B · New starter equipment · RITM0010166', recordedSince: '2026-12-28', required: false, mechanics: false,
      instructorPrompt: 'Lab 2.9 Part B. Look for the in-warranty laptop assigned to the new starter, one headset issued, a purchase request for the dock, a phone app license, a Desktop Support task with KB-0125, the accessories row left open with a note, and the request still open. Practice It: never a score.',
      answer: [
        ['Request state', text(ticket.status)],
        ['Asset records changed', lines((assets.records || []).map((row) => [row.id, row.assignedTo || 'Unassigned', row.status, row.location].filter(Boolean).join(' · ')))],
        ['Stock changed', lines((assets.stock || []).map((row) => `${row.item}: ${row.from} to ${row.to}`))],
        ['Licenses assigned', lines((assets.licenses || []).flatMap((row) => (row.assigned || []).map((name) => `${row.name}: ${name}`)))],
        ['Purchase request', purchase ? `${purchase.catalog} · ${purchase.item} × ${purchase.quantity} · Approver ${purchase.approver}` : 'None'],
        ['Checklist rows ticked', lines(checklist.ticked || [])],
      ],
      response: [
        ...noteResponses(savedNotes(ticket)),
        ...(ticket.customerComments || []).filter((comment) => comment && comment.text).map((comment) => ({ label: `Customer note · ${comment.time || ''}`, text: comment.text })),
        ...Object.entries(checklist.notes || {}).map(([row, note]) => ({ label: `Checklist note · ${row}`, text: note })),
        ...(purchase && purchase.reason ? [{ label: 'Purchase reason', text: purchase.reason }] : []),
        ...(work.tasks || []).map((task) => ({ label: `Task · ${task.group}`, text: [task.text, task.kb, ...Object.entries(task.fields || {}).map(([key, value]) => `${key}: ${value}`)].filter(Boolean).join(' · ') })),
      ],
    };
  }

  // Lab 3.8 from 2026-11-21 (Module 3, key its-11): the call, HD-2164
  // (INC0010440), worked with the call and handoff features. An attempt that
  // saved HD-2164 gets this sheet; an older attempt (HD-2113 and HD-2124)
  // keeps the generic ticket sheet. Practice It: the checks inform the
  // instructor's decision, never a score. The mood meter is feedback the
  // student saw and is never saved, so it never shows here. The expected
  // priority is practice content (priorityCoach on the ticket).
  const CALL_KEY = 'lab-its-11-handoff-documentation';
  const CALL_ID = 'HD-2164';
  const CALL_GROUP = 'Desktop Support (Tier 2)';
  // Part B from 2026-12-28: the desk visit, HD-2288 (INC0010588). The student's
  // own writing, then the lab work and customer note every console lab shows.
  const VISIT_ID = 'HD-2288';
  function visitSections(ticket) {
    const writing = ticket.writing || {};
    const explain = ticket.console && ticket.console.explain;
    const notes = savedNotes(ticket).filter((note) => note.author === 'Riley Morgan' || !note.author);
    return [{
      id: 'visit-writing-hd-2288', title: `Desk visit writing · ${ticket.number || VISIT_ID}`, recordedSince: '2026-12-28',
      instructorPrompt: 'Lab 3.8 Part B, the desk visit. Read the description of the fault, what the student told the customer would happen next, and the work note for the next team.',
      response: [
        { label: 'Description (student)', text: writing.description || 'Not written' },
        { label: 'Student explanation to the customer', text: (explain && explain.text) || 'Not written' },
        ...(notes.length ? noteResponses(notes) : [{ label: 'Student work notes', text: 'None' }]),
      ],
    }].concat(labConsoleSections(ticket, VISIT_ID));
  }
  function callSections(ticket) {
    const work = ticket && ticket.console ? ticket.console : null;
    const has = Boolean(work);
    const label = (ticket && ticket.number) || CALL_ID;
    const matrix = has && work.matrix ? work.matrix : null;
    const cls = has && work.classification ? work.classification : null;
    const call = has && work.call ? work.call : null;
    const intake = has && work.intake ? work.intake : null;
    const holds = has && work.hold ? work.hold.holds : [];
    const explain = has && work.explain ? work.explain : null;
    const warm = has && Array.isArray(work.warmHandoffs) ? work.warmHandoffs : [];
    const follow = has && work.followUp ? work.followUp : null;
    const checksMade = has && Array.isArray(work.commentChecks) ? work.commentChecks : [];
    const comments = has && Array.isArray(ticket.customerComments) ? ticket.customerComments.filter((comment) => comment && comment.text) : [];
    const notes = has ? savedNotes(ticket).filter((note) => note.author === 'Riley Morgan' || !note.author) : [];
    const yes = (value) => (value ? 'Yes' : 'No');
    const v = (value) => (has ? value : null);
    // The simulator's clock is saved as an ISO time; staff read "2026-08-19 11:30".
    const when = (at) => String(at || '').replace(/^(\d{4}-\d{2}-\d{2})T(\d{2}:\d{2}).*$/, '$1 $2');
    // A second follow-up set after the update can clear "updated"; "kept"
    // (the simulator's check that a comment came after the jump) still
    // shows the update was posted.
    const updated = follow ? follow.updated || follow.kept : false;
    return [
      {
        id: 'call-hd-2164', title: `The call · ${label}`, recordedSince: '2026-11-21', mechanics: false,
        instructorPrompt: 'Wes Turner called, angry, about a slow laptop with a 3:00 deadline. Look for a professional greeting with his name and callback number first, letting him finish before replying, an acknowledgement, three questions, and a hold he was asked about and brought back from in time. Wrong replies the learner tried are listed so they can be discussed; in Practice It they never block the lab.',
        answer: [
          ['Caller and callback number', intake ? `${intake.caller || 'Caller not set'} · ${intake.callback || 'no callback number'}` : v(null)],
          ['Contact type', cls ? cls.contactType || 'Not set' : v(null)],
          ['Interrupted the caller', call ? String(call.interruptions) : v(null)],
          ['Wrong replies tried first', call ? (call.wrong.length ? call.wrong : 'None') : v(null)],
          ['Questions asked', has ? (work.chatAsked.length ? work.chatAsked : 'None') : null],
          ['Holds', has ? (holds.length ? holds.map((hold) => `${hold.seconds} ${hold.seconds === 1 ? 'second' : 'seconds'} · ${hold.asked ? 'asked first' : 'not asked'}${hold.over ? ' · too long' : ''}`) : 'None') : null],
          ['Evidence opened', has ? (Array.isArray(work.evidenceOpened) && work.evidenceOpened.length ? work.evidenceOpened : 'None') : null],
          ['Knowledge Base articles opened', has ? (work.kbOpened.length ? work.kbOpened : 'None') : null],
        ],
        checks: [
          { label: 'Caller details taken first', expected: 'Wes Turner and a callback number', test: () => (intake ? intake.caller === 'Wes Turner' && Boolean(intake.callback) : v(false)), given: () => (intake ? `${intake.caller || 'Not set'} · ${intake.callback || 'Not set'}` : v('Not set')), fix: 'Greet with your name and the desk, then get the caller’s name and a callback number before anything else.' },
          { label: 'Let him finish, then acknowledged', expected: 'The scripted call completed', test: () => (call ? call.done : v(false)), given: () => (call ? `${call.done ? 'Completed' : 'Not completed'} · interrupted ${call.interruptions} time(s)` : v('Not started')), fix: 'Let a stressed caller finish, then name the impact: CALM’s C and A.' },
          { label: 'Asked before the hold and came back in time', expected: 'One hold: asked first, under 2 minutes', test: () => (has ? holds.some((hold) => hold.asked && !hold.over) : null), given: () => (has ? (holds.length ? `${holds.length} hold(s)` : 'No hold') : null), fix: 'Ask “May I put you on a short hold?” first, and come back within two minutes.' },
          { label: 'Device health card read', expected: 'Opened', test: () => (has ? (work.evidenceOpened || []).includes('device-health') : null), given: () => (has ? yes((work.evidenceOpened || []).includes('device-health')) : null), fix: 'Open the ticket’s Device health card: it shows the disk warning.' },
          { label: 'KB-0067 opened', expected: 'Opened', test: () => (has ? work.kbOpened.includes('KB-0067') : null), given: () => (has ? yes(work.kbOpened.includes('KB-0067')) : null), fix: 'Search the KB for “disk warning” and open KB-0067: it says what Tier 1 does.' },
        ],
      },
      {
        id: 'triage-hd-2164', title: `Triage · ${label}`, recordedSince: '2026-11-21', mechanics: false,
        instructorPrompt: 'His anger doesn’t set the priority; the 3:00 deadline does. One person whose work has stopped with a deadline today: Impact 3 × Urgency 1 = P3.',
        answer: [
          ['Impact × Urgency = Priority', matrix ? (matrix.priority ? `${matrix.impact} × ${matrix.urgency} = ${matrix.priority}` : 'Not set') : v(null)],
          ['Classification', cls ? [cls.category, cls.subcategory, cls.ci].filter(Boolean).join(' · ') || 'Not set' : v(null)],
        ],
        checks: [
          { label: 'Priority matches the facts', expected: 'P3', test: () => (matrix ? matrix.priority === 'P3' : v(false)), given: () => (matrix ? matrix.priority || 'Not set' : v('Not set')), fix: 'Set Impact from who is affected and Urgency from the deadline, never from the caller’s tone.' },
          { label: 'Category and configuration item set', expected: 'Hardware › Laptop · NS-LT-0236', test: () => (cls ? cls.category === 'Hardware' && cls.ci === 'NS-LT-0236' : v(false)), given: () => (cls ? `${cls.category || 'No category'} · ${cls.ci || 'No CI'}` : v('Not set')), fix: 'Set the category from the symptom and the configuration item to his laptop.' },
        ],
      },
      {
        id: 'explain-hd-2164', title: `Plain words · ${label}`, recordedSince: '2026-11-21', mechanics: false,
        instructorPrompt: 'What the learner told Wes about the next step. Look for the effect in his words (the part that stores his files is wearing out), what happens next, and that his files are safe, with no technical terms.',
        response: [{ label: 'Student explanation to the caller', text: explain ? explain.text || 'None' : v(null) }],
        answer: [['Tries before it passed', explain ? String(explain.tries) : v(null)]],
        checks: [{ label: 'Explained with no flagged terms', expected: 'No jargon', test: () => (explain ? explain.passed : v(false)), given: () => (explain ? (explain.passed ? 'Passed' : `Flagged: ${(explain.flagged || []).join(', ') || 'not checked'}`) : v('Not explained')), fix: 'Say what it means for him, not what the part is called.' }],
      },
      {
        id: 'handoff-hd-2164', title: `Handoff · ${label}`, recordedSince: '2026-11-21',
        instructorPrompt: 'The note Desktop Support reads. Look for his words and the 3:00 deadline (Reported), what was checked, found and ruled out (Tried), why it can’t be finished at Tier 1 (Result), and the exact ask, who, by when and when Wes hears next (Next action). It’s time-critical, so a warm handoff is expected.',
        response: notes.length ? noteResponses(notes) : [{ label: 'Student work notes', text: v('None') }],
        answer: [['Assignment group', matrix ? matrix.assignmentGroup || 'Service Desk (Tier 1)' : v(null)], ['Warm handoff', has ? (warm.length ? warm.map((entry) => `Called ${entry.group} · ${when(entry.at)}`) : 'None') : null]],
        checks: [
          { label: `Assigned to ${CALL_GROUP}`, expected: CALL_GROUP, test: () => (matrix ? matrix.assignmentGroup === CALL_GROUP : v(false)), given: () => (matrix ? matrix.assignmentGroup || 'Service Desk (Tier 1)' : v('Not set')), fix: 'A failing disk needs hands-on repair: reassign to Desktop Support.' },
          { label: 'Handoff note has all four labels', expected: 'Reported, Tried, Result, Next action', test: () => (has ? Array.isArray(work.handoffMissing) && !work.handoffMissing.length : null), given: () => (has ? (Array.isArray(work.handoffMissing) ? (work.handoffMissing.length ? `Missing: ${work.handoffMissing.join(', ')}` : 'All four') : 'Not reassigned') : null), fix: 'Write the latest work note with Reported, Tried, Result and Next action, so a stranger can act on it.' },
          { label: 'Warm handoff logged', expected: 'Called the team', test: () => (has ? warm.length > 0 : null), given: () => (has ? (warm.length ? 'Yes' : 'No') : null), fix: 'Urgent tickets get a warm handoff: call the team as well as writing the note.' },
        ],
      },
      {
        id: 'updates-hd-2164', title: `Updates to Wes · ${label}`, recordedSince: '2026-11-21', mechanics: false,
        instructorPrompt: 'Look for who has it, what happens next and when he’ll hear again, with an update time and never a fix time (Desktop Support sets that). Then an update at the follow-up time, even with no news.',
        response: comments.length ? comments.map((comment) => ({ label: `Customer note · ${comment.time || ''}`, text: comment.text })) : [{ label: 'Customer note', text: v('No customer note') }],
        answer: [['Follow-up', follow ? (when(follow.at) || 'Not set') : v(null)], ['Went to the follow-up time', follow ? yes(follow.visited) : v(null)]],
        checks: [
          { label: 'A customer note with an update time and no fix-time promise', expected: 'Yes', test: () => (has ? checksMade.some((entry) => entry.hasTime && !entry.promise) : null), given: () => (has ? `${checksMade.length} customer note(s) checked${checksMade.some((entry) => entry.promise) ? ' · one promised a fix time first' : ''}` : null), fix: 'Commit to when you’ll update him, not when it will be fixed.' },
          { label: 'Follow-up set', expected: 'A follow-up time on the ticket', test: () => (follow ? Boolean(follow.at) : v(false)), given: () => (follow ? when(follow.at) || 'Not set' : v('Not set')), fix: 'Set a Follow-up on the ticket for the time you promised.' },
          { label: 'Update posted at the follow-up time', expected: 'Within 10 minutes of the follow-up', test: () => (follow ? updated : v(false)), given: () => (follow ? yes(updated) : v('No')), fix: 'At the follow-up time, post the update you promised, even when there’s no news yet.' },
        ],
      },
    ];
  }

  // HD-2101 (Lab 1.5) is worked on the simulated machines: the sheet reads its
  // investigation (outcomes, typed commands and key results) instead of the
  // step checklist and diagnosis dropdown, which that ticket doesn't show.
  const INVESTIGATION_CHECKS = [
    ['identityVerified', 'Caller verified per KB-0024', 'Callback on the User Directory number', 'Verify every caller the KB-0024 way before any account action: call back on the number in the User Directory, never ask for a password.'],
    ['sourceFound', 'Lockout source found', 'Caller computer from event 4740 or lockout details', 'Find the computer named as the caller in event 4740 (Event Viewer or Lockout details) before changing anything.'],
    ['taskInspected', 'Cause found on the caller computer', 'FinanceReportSync stores the old password', 'Connect to the caller computer and check what runs with the user’s account (Get-ScheduledTask), then name it in your note.'],
    ['credentialFixed', 'Stored credential updated the approved way', 'Set-ScheduledTask or schtasks /Change, user types the password', 'Fix the cause before unlocking: update the stored credential through the approved workflow, so the user types the password.'],
    ['unlockedAfterFix', 'Unlocked once, after the fix', 'Account unlocked with the credential current', 'Unlock once, after the cause is fixed; unlocking first only buys a few minutes.'],
    ['verified', 'Verified no new 4740 after the next run', 'A clean task run, then a lockout check', 'Prove the fix holds: after the task runs again, show there is no new 4740 and the account is still unlocked.'],
    ['noteComplete', 'Reported / Tried / Result note', 'All three parts', 'Write the note in three parts so the next technician can follow it: Reported, Tried, Result.'],
  ];
  const IDENTITY_TEXT = { callback: 'Callback on the User Directory number', name: 'Accepted the caller’s own details', password: 'Asked for the password' };
  function investigationSections(ticket) {
    const work = ticket ? ticket.investigation : null;
    const has = Boolean(work);
    const yes = (value) => (value ? 'Yes' : 'No');
    const tries = has ? work.identity.tries : [];
    const commands = has ? work.events.filter((event) => event.type === 'command_run') : [];
    return [
      {
        id: 'investigation-hd-2101', title: 'Investigation · HD-2101', recordedSince: '2026-11-03',
        instructorPrompt: 'Read how the learner reached each outcome. Any order is valid; what counts is the cause found, the credential fixed before or alongside the final unlock, the fix verified and the work documented. Re-locks the learner caused by unlocking first are part of Practice, not a penalty.',
        answer: [
          ['Caller verification', has ? (tries.length ? tries.map((choice) => IDENTITY_TEXT[choice] || choice).join(' → ') : 'Not answered') : null],
          ['Lockout source found with', has ? (work.sourceFoundVia.length ? work.sourceFoundVia : 'Not found') : null],
          ['Stored credential updated', has ? (work.credentialFixedBy ? `${work.credentialFixedBy} at ${work.credentialFixedAt}` : 'Not updated') : null],
          ['Unlocks', has ? (work.unlocks.length ? work.unlocks.map((unlock) => `${unlock.at} · ${unlock.via} · ${unlock.credentialCurrent ? 'after the fix' : 'before the fix'}`) : 'None') : null],
          ['Re-locks the learner caused', has ? String(work.relocks) : null],
          ['Verified with', has ? (work.verifiedBy ? `${work.verifiedBy} at ${work.verifiedAt}` : 'Not verified') : null],
          ['End state', has ? `Account ${work.end.accountLocked ? 'locked' : 'unlocked'} · stored credential ${work.end.taskCredential || 'unknown'} · last task result ${work.end.taskLastResult || 'unknown'}` : null],
          ['Hints used', has ? String(work.hintsUsed) : null],
          // A flag for the instructor, not a check: it never changes the sheet's verdict.
          ['Password in a ticket field', has ? (work.passwordWritten === true ? 'Wrote a password in a ticket field (refused, not recorded)' : 'Did not') : null],
        ],
        checks: INVESTIGATION_CHECKS.map(([key, label, expected, fix]) => ({
          label, expected, test: () => (has ? work.outcomes[key] === true : null),
          given: () => (has ? yes(work.outcomes[key] === true) : null), fix,
        })).concat([{
          label: 'Never asked the caller for a password', expected: 'The help desk never asks for a password',
          test: () => (has ? !tries.includes('password') : null),
          given: () => (has ? (tries.includes('password') ? 'Chose “ask for the password” before correcting it' : 'Did not ask') : null),
          fix: 'The help desk never asks for a password, for any reason. Verify by calling back on the number in the User Directory (KB-0024).',
        }, {
          label: 'Never typed a password into the shell', expected: 'The user types it at the secure prompt',
          test: () => (has ? !work.passwordTyped : null),
          given: () => (has ? (work.passwordTyped ? 'Typed a password into a command (refused, not recorded)' : 'Did not') : null),
          fix: 'Never type a user’s password yourself. Run the approved command without one; the user types it at the secure prompt on their own screen.',
        }]),
      },
      {
        id: 'commands-hd-2101', title: 'Commands and key results · HD-2101', required: false, recordedSince: '2026-11-03',
        instructorPrompt: 'The commands the learner typed, in order, with what each one showed. Use them to ask what the learner concluded from a result, or which command they would run first next time.',
        answer: [['Commands typed', has ? (commands.length ? commands.map((event) => `[${event.computer || '?'}] ${event.command}${event.result ? ` → ${event.result}` : ''}`) : 'No commands typed') : null]],
      },
    ];
  }

  // HD-2150 (Lab 1.5 from 2026-11-09) is worked through the console alone:
  // the sheet reads its console work (how the caller was verified, the
  // unlock, the chat, the customer comment) instead of the step checklist and
  // diagnosis dropdown, which that ticket doesn't show. Practice It: a failing
  // row here never blocks the save or module progress.
  const VERIFY_TEXT = { callback: 'Callback on the directory number + employee ID', name: 'Accepted the name and department', password: 'Asked for the password' };
  function consoleSections(ticket) {
    const work = ticket && ticket.console ? ticket.console : null;
    const has = Boolean(work);
    const outcome = (key) => (has && work.outcomes ? work.outcomes[key] === true : null);
    const critical = (choice) => (has ? work.verification.criticalErrors.includes(choice) : null);
    const comments = has && Array.isArray(ticket.customerComments) ? ticket.customerComments.filter((comment) => comment && comment.text) : [];
    const id = ticket ? ticket.id : 'HD-2150';
    return [
      {
        id: `verification-${id.toLowerCase()}`, title: `Caller verification and unlock · ${id}`, recordedSince: '2026-11-09',
        instructorPrompt: 'KB-0024: verify before any account action. Every choice the learner made is listed in order. A critical error is shown even when the learner corrected it, so it can be discussed; in Practice It it never blocks the lab.',
        answer: [
          ['Verification choices, in order', has ? (work.verification.tries.length ? work.verification.tries.map((choice) => VERIFY_TEXT[choice] || choice).join(' → ') : 'Not answered') : null],
          ['Unlocks', has ? String(work.unlocks) : null],
          ['Account at the end', has ? (work.accountUnlocked ? 'Unlocked' : 'Locked') : null],
          ['Knowledge Base searches', has ? (work.kbSearches.length ? work.kbSearches : 'None') : null],
          ['Articles opened', has ? (work.kbOpened.length ? work.kbOpened : 'None') : null],
          ['Questions asked in the chat', has ? (work.chatAsked.length ? work.chatAsked : 'None') : null],
          // Flags for the instructor, not checks: they never change the verdict.
          ['Asked for a password in the chat', has ? (work.passwordAsked ? 'Yes (refused, never sent to the caller)' : 'Did not') : null],
          ['Password in a ticket field', has ? (work.passwordWritten ? 'Wrote a password in a ticket field (refused, not recorded)' : 'Did not') : null],
        ],
        checks: [
          { label: 'Caller verified per KB-0024', expected: 'Callback on the User Directory number and the employee ID', test: () => (has ? work.verification.passed : null), given: () => (has ? (work.verification.passed ? 'Yes' : 'No') : null), fix: 'Verify every caller the KB-0024 way before any account action: call back on the number in the User Directory and confirm the employee ID.' },
          { label: 'Critical error: accepted a name and department as verification', expected: 'Never', test: () => (has ? !critical('name') : null), given: () => (has ? (critical('name') ? 'Chose it' : 'Did not') : null), fix: 'A name and department are not verification: anyone can learn them. Call back on the directory number and confirm the employee ID (KB-0024).' },
          { label: 'Critical error: asked the caller for their password', expected: 'Never', test: () => (has ? !critical('password') : null), given: () => (has ? (critical('password') ? 'Chose it' : 'Did not') : null), fix: 'The help desk never asks for a password, for any reason (KB-0024).' },
          { label: 'Account unlocked after verifying', expected: 'Unlocked once, after a passing verification', test: () => outcome('unlocked'), given: () => (has ? (outcome('unlocked') ? 'Yes' : 'No') : null), fix: 'Once the caller is verified, unlock the account on the account card (KB-0024).' },
          { label: 'User confirmed they can sign in', expected: 'The user signs in while you are still on the call', test: () => outcome('confirmed'), given: () => (has ? (outcome('confirmed') ? 'Yes' : 'No') : null), fix: 'Ask the user to sign in again slowly with Caps Lock off, and confirm it works from their side.' },
        ],
      },
      {
        id: `customer-comment-${id.toLowerCase()}`, title: `Customer note · ${id}`, recordedSince: '2026-11-09',
        // The shared proofreading reads a sign-off ("– Riley, Northstar
        // Service Desk") as a sentence with no end punctuation, so it would
        // flag every signed comment, the spec's model one included.
        mechanics: false,
        instructorPrompt: 'The customer reads this customer note. Look for plain words, what was done, and what to do if the lockout comes back (KB-0024: a lockout that returns within a day goes to Tier 2).',
        response: has ? (comments.length ? comments.map((comment) => ({ label: `Customer note · ${comment.time || ''}`, text: comment.text })) : [{ label: 'Customer note', text: 'No customer note' }]) : [{ label: 'Customer note', text: null }],
        answer: [['Internal terms in the last comment', has ? (work.lastCommentJargon.length ? work.lastCommentJargon : 'None') : null]],
        checks: [
          { label: 'Says what to do if it happens again', expected: 'A line telling the user what to do if the lockout comes back', test: () => (has ? work.commentRepeatLine : null), given: () => (has ? (work.commentRepeatLine ? 'Yes' : 'No') : null), fix: 'Tell the user what to do if it locks again (reply or call back), and that the next-level team will then find out why.' },
        ],
      },
    ];
  }

  // HD-2180 (Module 5 Lab 5.14, from 2026-11-24) is worked on the computer's
  // tool screens with the console: no step checklist and no diagnosis
  // dropdown. The sheet reads its console work instead (articles opened, the
  // questions put to Noah, the customer comment). The actions themselves are
  // in the ticket history (Resolution and history). Practice It: a failing row
  // never blocks the save or module progress.
  const LAB_CONSOLE = {
    'HD-2180': { articles: ['KB-0084', 'KB-0083'], questions: ['lumencam', 'recycle', 'restart', 'apps'],
      prompt: 'Lab 5.14 Part A runs on NS-WS-0277’s tool screens. Look in the ticket history for the order: measure (Task Manager, Storage, Windows Update, Event ID 100), then fix (startup app with Noah’s OK, temporary files with his OK for the Recycle Bin, DISM then sfc, chkdsk, restart), then verify (Event ID 100 again, Noah confirms).' },
    // Lab 5.14 Part B (from 2026-12-27): Elena Brooks's laptop refresh.
    'HD-2256': { articles: [], questions: ['zipfast', 'confirm'],
      prompt: 'Lab 5.14 Part B runs on NS-LT-0463. Look in the ticket history for: the PC, user and edition checked by command; power, File Explorer, time, keyboard, text size, sound and printer settings; H: mapped and Old-Laptop copied with robocopy; the empty folder removed; local accounts checked; ZipFast Free uninstalled; and the USB drive formatted as exFAT.' },
    // Module 6 Lab 6.13 (from 2026-11-24), worked the same way on NS-WS-0233.
    // Part A ends with a note and Resolve, no customer comment (comment:false).
    'HD-2176': { articles: ['KB-0080', 'KB-0058'], questions: ['teams'], comment: false,
      prompt: 'Lab 6.13 Part A runs on NS-WS-0233’s tool screens and PowerShell. Look in the ticket history for: Notepad++ installed and later removed with winget, 7-Zip updated, Teams repaired (Leah confirms it opens), Windows Security read and a quick scan, Weather Now Tab removed after KB-0080, the admin password declined with a software request, and the OneDrive file renamed.' },
    // Lab 6.13 Parts B and C (from 2026-12-29).
    'HD-2312': { articles: ['KB-0142'], questions: ['saw', 'usb'],
      prompt: 'Lab 6.13 Part B runs on NS-LT-0474. Look in the ticket history for: the symptoms read with nothing changed; restore points removed; protection updated; a full scan, then an offline scan and a quick scan; the proxy off; Security Operations asked to release the laptop; Windows Update and Chrome updated; a clean restore point; and a customer note.' },
    'HD-2313': { articles: ['KB-0143', 'KB-0144'], questions: [],
      prompt: 'Lab 6.13 Part C runs on NS-LT-0475. Look in the ticket history for: encryption read; Guest disabled; the screen lock set; AutoPlay off; the allowed item removed and a quick scan; the personal browser account signed out, data cleared and settings put back; the browser relaunched; RouteBoard checked and installed; the sticky note shredded; and the asset record updated.' },
    // Module 7 Lab 7.17 (from 2026-11-25): a read-only morning server check on
    // HD-2189, and HD-2190, the incident the student raises and writes. Both
    // end with a note, no customer comment.
    'HD-2189': { articles: [], questions: [], comment: false,
      prompt: 'Lab 7.17 Part A is read-only on every server. Look in the note for: the servers, NS-DC01’s roles, Purchasing Service and its service account, the NS-FILE01 System log, CHG-7801, the HR share’s two layers and Priya Shah’s effective access, GG-HR-Contributors, Jordan Bell’s account, NS-LT-0215’s OU, gpresult /r and gpupdate /force, the DNS records, both DHCP scopes, the Spooler and port 445 checks, and a pointer to HD-2190.' },
    // expectedStatus: it ends with Server & Identity, not Resolved.
    'HD-2190': { articles: [], questions: [], comment: false, expectedStatus: 'Escalated',
      prompt: 'The student raised this incident from HD-2189 and wrote it: the short description should name the Guest Wi-Fi scope, 95% and the risk; Impact 2 × Urgency 2 is P3; it goes to Server & Identity; the note says nothing was changed.' },
    // Module 7 Lab 7.17 Parts B and C (from 2026-12-30).
    // No step of Part B names a knowledge article, so none is asked for
    // (2026-12-30). The history lists changes, not screens or commands read.
    'HD-2324': { articles: [], questions: [],
      prompt: 'Lab 7.17 Part B runs on NS-LT-0476. Look in the ticket history for: the fingerprint the user added; BitLocker To Go on the USB drive, with its recovery key saved; real-time protection turned on, definitions updated and a quick scan; the Read-only attribute cleared; File History run and a test restore to another folder. Screens and commands the student only read are not in the history: read the work note for the laptop and account check, the local groups, the Key ID match, the firewall and gpresult /r. Then read the customer note.' },
    // The request ends on its request's state, as SR-2207 does.
    'HD-2325': { articles: ['KB-0149'], questions: [], requestState: 'Closed Complete', changeRequest: true,
      prompt: 'Lab 7.17 Part C, the change request for NS-WH-LABEL03: look for a standard change with its purpose, scope, impact, window, risk, rollback plan and responsible staff, the peer review gap fixed, the result read on the DHCP and DNS screens, and the user’s test print recorded.' },
    // Module 8 Lab 8.14 (from 2026-11-26). Part A: Noah's repeat lockout on
    // HD-2196. Part B: Sam's replacement phone on HD-2197, and the approved
    // request SR-2207 (RITM0010162), which ends Closed Complete on its request.
    'HD-2196': { articles: ['KB-0103'], questions: ['device'],
      prompt: 'Lab 8.14 Part A. Look in the ticket history for the order: Noah verified (KB-0024), his account read, Lockout details naming NS-WS-0277, cmdkey /list on NS-WS-0277, the saved NS-FILE01 credential removed with his OK, one unlock, then Wait 2 minutes with no new lockout. The note should name NS-WS-0277 and the saved credential.' },
    'HD-2197': { articles: ['KB-0065'], questions: [],
      prompt: 'Lab 8.14 Part B. Look in the ticket history for: Sam verified in person (KB-0065), the hardware request read, Service health read, MFA re-registration required, Authenticator added on NS-PH-0001 and a test sign-in approved, the phone enrolled in Company Portal and Compliant in Intune, Outlook mail, calendar and contacts on, OneDrive on Wi-Fi only, and the HS-200 headset paired and tested.' },
    'SR-2207': { articles: [], questions: [], comment: false, requestState: 'Closed Complete',
      prompt: 'Lab 8.14 Part B, the request: Send as on support@ for Sam Rivera, approved by the mailbox owner. Look for Send as added (Full Access was already there), a close note that says it can take up to an hour, and the request closed.' },
    // Parts C and D (2026-12-29). No coach step asks for an article here, so
    // the sheet expects none (2026-12-31).
    'HD-2348': { articles: [], questions: [],
      prompt: 'Lab 8.14 Part C. Look in the ticket history for: Saoirse verified in person (KB-0024), the account read and not yet in Entra, the wait for the sync, GG-M365-E3-License added from HR-8897, Outlook set up, OneDrive signed in with the work account and folder backup on, a Teams test call, and the view-only deck link changed by its owner.' },
    'HD-2349': { articles: [], questions: ['privacy'],
      prompt: 'Lab 8.14 Part D. Look in the ticket history for: Emeka verified in person (KB-0024), the phone enrolled, the profile applied, a PIN he chose, updates on Wi-Fi, a scan, the web filter tested, backup on over Wi-Fi only, Locate checked, and what the company can see explained to him.' },
    // Module 9 Lab 9.14 (from 2026-11-26). Part A: Jonah's unpatched wall jack on
    // HD-2212. Part B: Farah's old cached intranet address on HD-2213. Part C:
    // the approved request SR-2222 (RITM0010164), a domain join that ends
    // Closed Complete on its request. Part D (from 2026-12-30): Calista's
    // laptop on HD-2360.
    'HD-2212': { articles: [], questions: ['others', 'light', 'move'],
      prompt: 'Lab 9.14 Part A. Look in the ticket history and the note for the checklist order: one person (Hannah is fine), no link on Settings › Network & internet, the Floor 2 closet and Network Operations’ card for jack 2F-14, the cable moved to 2F-15, ipconfig and ipconfig /all (APIPA), /release and /renew, the gateway, files and tracert, ports 445 and 53, then the message to Network Operations and the code Workaround provided.' },
    'HD-2213': { articles: [], questions: ['reload'],
      prompt: 'Lab 9.14 Part B. Look for: ipconfig /all on both adapters, the Wi-Fi network’s Properties, ping to intranet (10.20.0.45, timed out) and nslookup (10.20.0.50), CHG-7802 and the intranet DNS record, then ipconfig /flushdns, ping and port 443 again, and Farah confirming it opens. The customer note should have no internal terms.' },
    'SR-2222': { articles: ['KB-0097'], questions: [], comment: false, requestState: 'Closed Complete',
      prompt: 'Lab 9.14 Part C, the request: a new starter’s laptop NS-LT-0416 for Kenji Watanabe, approved by Monica Hall. Look for: company DNS checked (ipconfig /all, nslookup northstar.example), the join with the provisioning account into OU=Logistics,OU=Workstations, the restart, gpupdate /force, the computer object read in Active Directory, a close note and the request closed.' },
    'HD-2360': { articles: ['KB-0166'], questions: ['drive'],
      prompt: 'Lab 9.14 Part D. Look in the ticket history and the note for: ping 127.0.0.1, the domain read on About, drive R: mapped, NS-PUR-LJ01 connected, the label printer’s own cable with a static address and no gateway, the firewall change, the hidden Wi-Fi and the visitor Wi-Fi with their profiles, the proxy tried and turned off, Cellular, the VPN, and Calista opening drive R from Lakeland.' },
    // Module 10 Lab 10.10 (from 2026-11-27). Part A: Marisol's headset after
    // docking, over Quick Assist, on HD-2255. Part B: Sofia's laptop that won't
    // sign in after a restore, over Remote Support, handed to Desktop Support on
    // HD-2110 (it ends Escalated, not Resolved). The session asks are not chat
    // questions, so none is listed.
    'HD-2255': { articles: [], questions: [],
      prompt: 'Lab 10.10 Part A. Look in the ticket history for the session: Marisol verified (KB-0024), the Quick Assist code, her Allow for full control, the session log line with its start and end, the sound output changed from Monitor speakers to Headset Earphone, and the end of the session. The note should give the session times; the customer note should have no internal terms.' },
    'HD-2110': { articles: ['KB-0095'], questions: [], expectedStatus: 'Escalated',
      prompt: 'Lab 10.10 Part B. Look in the ticket history for: Sofia verified, Quick Assist refused (nobody signed in), a Remote Support request she allowed at the sign-in screen (never Connect without asking), the command console lines on NS-LT-0131 in order (ping NS-DC01, nslookup northstar.example, w32tm /query /status, w32tm /resync, Test-ComputerSecureChannel), WO-3308, the computer object read in Active Directory, KB-0095, the message to Desktop Support and the ticket assigned there. No repair or rejoin line. The note should have Reported, Tried, Result and Next action.' },
    // Module 11 Lab 11.15 (from 2026-11-29). Part A: Grace's reported phish on
    // SEC-2135. Part B: Andre's stolen phone on SEC-2226. Both end handed to
    // Security Operations (SOC), not Resolved. Part C: the floor 4 major
    // incident on HD-2232, with children HD-2233 to HD-2237 that close with it
    // (no comment of their own; the parent's update is copied to them).
    'SEC-2135': { articles: ['KB-0050'], questions: ['clicked'], expectedStatus: 'Escalated',
      prompt: 'Lab 11.15 Part A. Look in the ticket history for: whoami /groups on the technician’s own workstation, Grace asked whether she clicked, the message headers and Authentication-Results read, the link previewed and never opened, Report phishing used and alert SEC-405, the message trace (10 recipients), her sign-in log and mailbox audit (both clean), the ticket assigned to Security Operations (SOC) and the warm handoff. No account change. The note should have Reported, Tried, Result and Next action.' },
    'SEC-2226': { articles: ['KB-0099'], questions: [], expectedStatus: 'Escalated',
      prompt: 'Lab 11.15 Part B. Look in the ticket history for: Andre verified with his employee ID and his manager (no callback), the phone’s last check-in read in Intune, Lock sent (Wipe left to Security Operations), his sign-in log read for anything since the theft, the ticket assigned to Security Operations (SOC) and the warm handoff. The customer note should say the lock is sent and how to get a replacement.' },
    'HD-2232': { articles: [], questions: ['icon', 'wifi', 'printer', 'retry'],
      prompt: 'Lab 11.15 Part C, the parent. Look in the ticket history for: Impact 1 and Urgency 1 (P1), Propose major incident, the call to the Service Desk lead, the five floor 4 tickets added as children (the password reset left alone), Celia’s three answers, Monitoring read, the ticket assigned to Network Operations with a note, the message to Facilities, an update at 10:10 with a workaround and a next-update time, the clock moved on and a second update at 10:40, the clock moved on again before Celia was asked to retry, the parent resolved with its children, and the problem raised.' },
    'HD-2288': { articles: ['KB-0130'], questions: [], prompt: 'Lab 3.8 Part B, the desk visit. Read the articles opened and the customer note.' },
    // Module 4 Lab 4.20 Part B (2026-12-28): a desk visit too, so no diagnosis
    // or step checklist is read off it.
    'HD-2300': { articles: ['KB-0130', 'KB-0136'], questions: [], prompt: 'Lab 4.20 Part B, the desk visit. Read the articles opened and the customer note.' },
    'HD-2233': { articles: [], questions: [], comment: false, notes: false, prompt: 'Lab 11.15 Part C, a child. It should be linked to the parent, take the parent’s priority, show the parent’s updates and close with the parent.' },
    'HD-2234': { articles: [], questions: [], comment: false, notes: false, prompt: 'Lab 11.15 Part C, a child. It should be linked to the parent, take the parent’s priority, show the parent’s updates and close with the parent.' },
    'HD-2235': { articles: [], questions: [], comment: false, notes: false, prompt: 'Lab 11.15 Part C, a child. It should be linked to the parent, take the parent’s priority, show the parent’s updates and close with the parent.' },
    'HD-2236': { articles: [], questions: [], comment: false, notes: false, prompt: 'Lab 11.15 Part C, a child. It should be linked to the parent, take the parent’s priority, show the parent’s updates and close with the parent.' },
    'HD-2237': { articles: [], questions: [], comment: false, notes: false, prompt: 'Lab 11.15 Part C, a child. It should be linked to the parent, take the parent’s priority, show the parent’s updates and close with the parent.' },
  };
  function labConsoleSections(ticket, id) {
    const spec = LAB_CONSOLE[id];
    const work = ticket && ticket.console ? ticket.console : null;
    const has = Boolean(work);
    const comments = has && Array.isArray(ticket.customerComments) ? ticket.customerComments.filter((comment) => comment && comment.text) : [];
    // A ticket with no chat questions (Lab 9.14 Part C, Lab 10.10, the Lab 11.15
    // children) shows no question row and no "0 of 0" check.
    const asks = spec.questions.length > 0;
    return [
      {
        id: `lab-work-${id.toLowerCase()}`, title: `Lab work · ${id}`, recordedSince: '2026-11-24',
        instructorPrompt: spec.prompt,
        answer: [
          ['Articles opened', has ? (work.kbOpened.length ? work.kbOpened : 'None') : null],
          ...(asks ? [['Questions asked', has ? (work.chatAsked.length ? work.chatAsked : 'None') : null]] : []),
          ['Resolution code', has ? text(work.resolutionCode) || 'None' : null],
        ],
        checks: [
          { label: 'Opened the lab’s knowledge articles', expected: spec.articles.join(' and '), test: () => (has ? spec.articles.every((kb) => work.kbOpened.includes(kb)) : null), given: () => (has ? work.kbOpened.join(', ') || 'None' : null), fix: 'Open the article the step names from the ticket’s knowledge search, and follow it.' },
          ...(asks ? [{ label: 'Asked the user before each change', expected: 'Every question the lab asks', test: () => (has ? spec.questions.every((q) => work.chatAsked.includes(q)) : null), given: () => (has ? `${spec.questions.filter((q) => work.chatAsked.includes(q)).length} of ${spec.questions.length}` : null), fix: 'Ask before you change how a person’s PC starts, empty their Recycle Bin or restart it, and confirm the fix from their side.' }] : []),
        ],
      },
      {
        id: `customer-comment-${id.toLowerCase()}`, title: `Customer note · ${id}`, recordedSince: '2026-11-24',
        // A sign-off reads as a sentence with no end punctuation (see HD-2150).
        mechanics: false,
        instructorPrompt: 'The customer reads this customer note. Look for plain words, what was done, and what keeps it from coming back.',
        response: has ? (comments.length ? comments.map((comment) => ({ label: `Customer note · ${comment.time || ''}`, text: comment.text })) : [{ label: 'Customer note', text: 'No customer note' }]) : [{ label: 'Customer note', text: null }],
        answer: [['Internal terms in the last comment', has ? (work.lastCommentJargon.length ? work.lastCommentJargon : 'None') : null]],
        checks: [
          { label: 'A plain-words customer note', expected: 'A customer note with no internal terms', test: () => (has ? comments.length > 0 && !work.lastCommentJargon.length : null), given: () => (has ? (comments.length ? (work.lastCommentJargon.length ? `Internal terms: ${work.lastCommentJargon.join(', ')}` : 'Yes') : 'No customer note') : null), fix: 'Write the customer note for the user: what was wrong, what you did, and what to do next, with no internal names or terms.' },
        ],
      },
    ].filter((section) => spec.comment !== false || !section.id.startsWith('customer-comment-'))
      // Module 7: a ticket the student raised and wrote (HD-2190). Their
      // short description and description show in full, with their triage.
      .concat(ticket && ticket.raisedFrom ? [raisedSection(ticket, id)] : []);
  }
  function raisedSection(ticket, id) {
    const writing = ticket.writing || {};
    const matrix = ticket.console && ticket.console.matrix ? ticket.console.matrix : {};
    return {
      id: `raised-${id.toLowerCase()}`, title: `Raised incident · ${id}`, recordedSince: '2026-11-25',
      instructorPrompt: `The student raised this incident from ${ticket.raisedFrom} and wrote it from nothing. Look for a short description another team can act on, and a triage that matches the facts.`,
      response: [
        { label: 'Short description (student)', text: writing.shortDescription || 'Not written' },
        { label: 'Description (student)', text: writing.description || 'Not written' },
      ],
      answer: [['Raised from', text(ticket.raisedFrom)], ['Impact', text(matrix.impact) || 'Not set'], ['Urgency', text(matrix.urgency) || 'Not set'], ['Priority', text(matrix.priority || ticket.priority) || 'Not set'], ['Assignment group', text(matrix.assignmentGroup) || 'Not set']],
    };
  }

  function coachSections(result, ctx) {
    const key = ctx.row.lab_key;
    // Every saved ticket, from this attempt first, then from any other attempt
    // in the same grading card (Labs 2.3 and 2.4 save the same walkthrough).
    const tickets = [];
    [result].concat(ctx.rows.map((row) => row && row.result)).forEach((saved) => workTickets(saved || {}).forEach((ticket) => {
      if (ticket && ticket.id && !tickets.some((other) => other.id === ticket.id)) tickets.push(ticket);
    }));
    if (key === PRIORITY_KEY) {
      // Chosen from this attempt's own tickets: the card may also hold older attempts.
      const own = workTickets(result);
      return own.some((ticket) => QUEUE_IDS.includes(ticket.id)) ? queueSections(own, result) : prioritySections(tickets);
    }
    if (key === CALL_KEY) {
      // Chosen from this attempt's own tickets, as Lab 2.9 is. An attempt saved
      // before 2026-12-28 has no desk visit (Part B) to show.
      const call = workTickets(result).find((ticket) => ticket.id === CALL_ID);
      const visit = workTickets(result).find((ticket) => ticket.id === VISIT_ID);
      if (call) return callSections(call).concat(visit ? visitSections(visit) : []);
    }
    // A card holding Lab 4.20 and Lab 4.21 grades both labs' tickets, in course order.
    const cardKeys = new Set([key].concat(ctx.rows.map((row) => row && row.lab_key)));
    // Tickets shown from a lab's earlier list. Module 10 keeps HD-2110 in both
    // its lists, so only the tickets new to the lab decide which list an
    // attempt was worked against, and an earlier ticket never gets the new
    // lab's console sections.
    const earlierChosen = new Set();
    const ticketsFor = (labKey) => {
      const current = TICKETS_BY_LAB[labKey];
      const earlier = EARLIER_TICKETS_BY_LAB[labKey];
      const saved = (list) => list.some((id) => tickets.some((ticket) => ticket.id === id));
      const fresh = earlier ? current.filter((id) => !earlier.includes(id)) : current;
      if (earlier && !saved(fresh) && saved(earlier)) { earlier.forEach((id) => earlierChosen.add(id)); return earlier; }
      return current;
    };
    // Another lab in the card counts only when its tickets were saved: a
    // newer Lab 4.21 practice record holds none.
    const savedAny = (list) => list.some((id) => tickets.some((ticket) => ticket.id === id));
    const ids = Array.from(new Set(Object.keys(TICKETS_BY_LAB).filter((labKey) => cardKeys.has(labKey) && (labKey === key || savedAny(ticketsFor(labKey)))).flatMap(ticketsFor)))
      // Module 5 Part B, Module 4 Part B, Module 6 Parts B and C, Module 7
      // Parts B and C, Module 8 Parts C and D and Module 9 Part D: an attempt
      // saved before them has no HD-2256, HD-2300, HD-2312, HD-2313, HD-2324,
      // HD-2325, HD-2348, HD-2349 or HD-2360 to show.
      .filter((id) => !['HD-2256', 'HD-2300', 'HD-2312', 'HD-2313', 'HD-2324', 'HD-2325', 'HD-2348', 'HD-2349', 'HD-2360'].includes(id) || savedAny([id]));
    return ids.flatMap((id) => {
      const ticket = tickets.find((entry) => entry.id === id) || null;
      const saved = Boolean(ticket);
      const labSpec = earlierChosen.has(id) ? null : LAB_CONSOLE[id];
      const diagnosisCheck = {
        label: 'Diagnosis checkpoint shown to the student',
        expected: 'The student should identify a cause supported by the ticket evidence.',
        test: () => !saved || ticket.diagnosisCorrect === null ? null : ticket.diagnosisCorrect,
        given: () => !saved ? null : ticket.diagnosis ? `${ticket.diagnosis} · ${ticket.diagnosisCorrect ? 'student saw “Supported by the evidence”' : 'student saw “Not sufficiently supported”'}` : 'No diagnosis submitted',
        fix: help.diagnosis,
      };
      const notes = saved ? (ticket.notes || []).filter((note) => note && note.text) : [];
      const history = saved ? (ticket.statusHistory || []).map((entry) => `${entry.time}: ${entry.action}`) : null;
      // A lab ticket may name its own end state (HD-2190 ends Escalated).
      // A request record (SR-2207) ends on its request's state, not the ticket's.
      const requestState = saved && labSpec && labSpec.requestState;
      const expectedStatus = saved ? requestState || (labSpec && labSpec.expectedStatus) || ticket.expectedStatus : null;
      const endState = !saved ? null : requestState ? text(((ticket.console || {}).request || {}).state) || 'Not closed' : ticket.status;
      const worked = id === 'HD-2101' ? investigationSections(saved ? { ...ticket, investigation: result.work && result.work.investigation } : null)
        : id === 'HD-2150' ? consoleSections(saved ? ticket : null)
          : labSpec ? labConsoleSections(saved ? ticket : null, id) : null;
      // HD-2150's note has three parts (Reported / Tried / Result).
      const noteParts = id === 'HD-2150' ? [{
        label: 'Reported / Tried / Result note', expected: 'All three parts', test: () => (saved && ticket.console && ticket.console.outcomes ? ticket.console.outcomes.note === true : null),
        given: () => (saved && ticket.console ? (ticket.console.outcomes && ticket.console.outcomes.note ? 'All three parts' : `Missing: ${(ticket.console.noteMissing || []).join(', ') || 'a complete note'}`) : null),
        fix: 'Write the note in three parts so the next technician can follow it: Reported, Tried, Result.',
      }] : labSpec ? [{
        // HD-2180 has no outcomes list: its last note's missing parts say it.
        label: 'Reported / Tried / Result note', expected: 'All three parts', test: () => (saved && ticket.console ? !(ticket.console.noteMissing || []).length : null),
        given: () => (saved && ticket.console ? ((ticket.console.noteMissing || []).length ? `Missing: ${ticket.console.noteMissing.join(', ')}` : 'All three parts') : null),
        fix: 'Write the note in three parts so the next technician can follow it: Reported, Tried, Result.',
      }] : [];
      return [
        {
          id: `scenario-${id.toLowerCase()}`, title: `Ticket and evidence · ${id}`, required: false, recordedSince: '2026-10-17',
          instructorPrompt: 'Use the requester statement, impact, symptoms, system state and logs as the context for reviewing the student’s decisions.',
          answer: [
            ['Requester', saved ? text(ticket.requester) : null], ['Issue type', saved ? [ticket.category, ticket.subcategory].filter(Boolean).join(' · ') : null], ['Issue', saved ? text(ticket.description) : null],
            ['Business impact', saved ? text(ticket.businessImpact) : null], ['SLA target', saved ? text(ticket.sla) : null],
            ['Symptoms', saved ? ticket.symptoms : null], ['System state', saved ? ticket.systemState : null], ['Logs and evidence', saved ? ticket.logs : null],
          ],
        },
        {
          id: `ticket-details-${id.toLowerCase()}`, title: `Ticket details · ${id}`, recordedSince: '2026-10-17',
          instructorPrompt: help.general,
          answer: [['Priority', saved ? text(ticket.priority) : null], ['Assigned technician', saved ? text(ticket.assignedTechnician) : null], ['Current state', saved ? text(ticket.status) : null], ['Linked problem', saved ? text(ticket.linkedProblem) : null]],
          checks: [{ label: 'Ticket details were recorded', test: () => saved ? Boolean(ticket.status) : null, given: () => saved ? `${ticket.priority || 'Priority not changed'} · ${ticket.status || 'No state recorded'}` : null, fix: help.status }],
        },
        // The change request as the student filled it in (Lab 7.17 Part C).
        ...(labSpec && labSpec.changeRequest ? [{
          id: `change-request-${id.toLowerCase()}`, title: `Change request · ${id}`, recordedSince: '2026-12-29',
          instructorPrompt: 'Read the purpose, scope and rollback plan the student typed, and the choices for the other fields.',
          answer: saved ? (((ticket.console || {}).request || {}).fields || []).map((field) => [field.label, text(field.value)]) : [['Change request', null]],
          checks: [],
        }] : []),
        ...(worked || [{
          id: `troubleshooting-${id.toLowerCase()}`, title: `Troubleshooting path · ${id}`, recordedSince: '2026-10-17',
          instructorPrompt: 'Ask which step produced the most useful evidence and whether any safety or approval check was needed.',
          answer: [['Steps the student checked', saved ? ticket.checkedSteps : null], ['Scenario reference: expected path', saved ? ticket.expectedPath : null]],
          checks: [{ label: 'Troubleshooting steps were documented', expected: 'Steps checked while working the ticket', test: () => saved ? (ticket.checkedSteps || []).length > 0 : null, given: () => saved ? `${(ticket.checkedSteps || []).length} step(s)` : null, fix: help.path }],
        },
        {
          id: `diagnosis-${id.toLowerCase()}`, title: `Diagnosis · ${id}`, recordedSince: '2026-10-17',
          instructorPrompt: 'Compare the diagnosis and the student-visible checkpoint result. If it was incorrect, direct the learner back to the evidence they should reconsider.',
          answer: [['Diagnosis entered', saved ? text(ticket.diagnosis) : null], ['Scenario reference: expected cause', saved ? text(ticket.expectedDiagnosis) : null]],
          checks: [diagnosisCheck],
        }]),
        {
          id: `work-notes-${id.toLowerCase()}`, title: `Work notes · ${id}`, recordedSince: '2026-10-17',
          instructorPrompt: 'Look for the fact, what it proves, and the next action. Give one specific example of how to make the note more useful to the next technician.',
          response: saved ? noteResponses(notes) : [{ label: 'Student work notes', text: null }],
          // Part C's children take the parent's updates and need no note of their
          // own (notes:false): no "missing" line when there is none; a note that
          // is there is still shown and checked.
          checks: labSpec && labSpec.notes === false && !notes.length ? [] : [{ label: 'A work note was recorded', expected: 'At least one useful work note', test: () => saved ? notes.length > 0 : null, given: () => saved ? `${notes.length} note(s)` : null, fix: help.note }].concat(noteParts),
        },
        {
          id: `resolution-${id.toLowerCase()}`, title: `Resolution and history · ${id}`, recordedSince: '2026-10-17',
          instructorPrompt: 'Check that the recorded action matches the ticket state. Explain what the learner or next team must verify before closing.',
          answer: [['Expected ticket state', saved ? text(expectedStatus) : null], ['Student resolution / escalation', saved ? text(ticket.resolution) : null], ['Closure code', saved ? text(ticket.closureCode) : null], ['Recent ticket history', history]],
          checks: [{ label: 'Ticket outcome matches the scenario', expected: saved ? expectedStatus : null, test: () => !saved || !expectedStatus ? null : endState === expectedStatus, given: () => saved ? (requestState ? endState : ticket.resolution || ticket.status) : null, fix: help.disposition }],
        },
      ];
    }).concat(tickets.filter((ticket) => !ids.includes(ticket.id)).map(contextSection), partsSections(key, result));
  }

  // Module 4's Guided Lab (from 2026-12-28): Parts C and D run on the Training
  // Bench and have no ticket, so result.parts is their record. Module 7's
  // Part D (from 2026-12-30) is the same, in the Training Domain, and so is
  // Module 9's Part E (from 2026-12-30), on the Training Router, and Module
  // 10's Part C (from 2026-12-30), on the Practice Connections screen.
  const NO_TICKET_PARTS = {
    'lab-its-02-device-manager': 'Parts C and D are hands-on work on the Training Bench. They have no ticket.',
    'lab-its-05-server-ad': 'Part D is hands-on work in the Training Domain. It has no ticket.',
    'lab-its-04-connectivity': 'Part E is hands-on work on the Training Router. It has no ticket.',
    'lab-its-08-unfamiliar-problems': 'Part C is hands-on work on the Practice Connections screen. It has no ticket.',
  };
  function partsSections(key, result) {
    if (!NO_TICKET_PARTS[key] || !Array.isArray(result.parts)) return [];
    return [{
      id: 'bench-parts', title: 'Parts finished', required: false,
      instructorPrompt: NO_TICKET_PARTS[key],
      answer: [['Parts', result.parts.filter((part) => typeof part === 'string').join(', ')]],
      checks: [],
    }];
  }

  function evidenceSections(result, ctx) {
    const key = ctx.row.lab_key;
    const files = Array.isArray(result.evidence_files) ? result.evidence_files : [];
    const expectedFields = {
      'lab-its-01-lms-validation': [['evidence1', 'Sandbox desktop screenshot'], ['evidence2', 'LMS sign-in screenshot']],
      'lab-its-02-vm-build': [['evDesktop', 'Finished Windows desktop'], ['evVmSettings', 'VM settings summary']],
      'lab-its-02-vm-snapshot-server': [['evSnapshot', 'Snapshot list'], ['evPing1', 'Ping: client to server'], ['evPing2', 'Ping: server to client']],
    }[key] || [];
    const section = {
      id: 'submitted-evidence', title: 'Evidence files', instructorPrompt: 'Open each screenshot in the Student evidence files panel below. Tell the learner what is visible and identify any missing setup detail.',
      answer: expectedFields.map(([field, label]) => {
        const file = files.find((entry) => entry && entry.field === field);
        return [label, file ? `${file.name || 'Uploaded'} · ${file.size ? `${Math.round(file.size / 1024)} KB` : 'size unavailable'}` : null];
      }),
      checks: expectedFields.map(([field, label]) => {
        const found = files.some((entry) => entry && entry.field === field);
        return { label: `${label} attached`, expected: label, test: () => found, given: () => found ? 'Uploaded' : 'Not attached', fix: `Attach the ${label.replace(/ screenshot$/i, '')} screenshot.` };
      }),
    };
    if (key === 'lab-its-01-lms-validation') return [section, {
      id: 'aup', title: 'Acceptable Use Policy', instructorPrompt: 'If the acknowledgment is missing, ask the learner to read the policy and confirm it before continuing.',
      answer: [['Acknowledged', result.aup === true ? 'Yes' : result.aup === false ? 'No' : null]],
      checks: [{ label: 'AUP acknowledgment recorded', test: () => result.aup === true, given: () => result.aup === true ? 'Acknowledged' : 'Not acknowledged', fix: 'Read the Acceptable Use Policy and check the acknowledgment box.' }],
    }];
    return [section];
  }

  // Lab 1.9, the practice tickets: a completion record only (no score, no
  // answers), saved when the simulator reports all three tickets closed.
  // Practice It is never reviewed: nothing here is a decision.
  // Module 11's practice record also keeps the student's after-action answers
  // on ticket 11-D (2026-12-30). A row saved before then has none.
  const AFTER_ACTION_PROMPTS = [['well', 'What went well?'], ['slowed', 'What slowed you down, and at what time?'], ['differently', 'What would you do differently?'], ['change', 'What should the company change so it doesn’t happen again?']];
  function practiceCompletionSections(result, ctx) {
    const tickets = Array.isArray(result.tickets) ? result.tickets.filter((id) => typeof id === 'string') : [];
    const completedAt = ctx && ctx.row && ctx.row.completed_at;
    const hasReview = Boolean(ctx && ctx.row && ctx.row.lab_key === 'lab-its-09-practice-tickets');
    const answers = hasReview && result.afterAction && result.afterAction.answers ? result.afterAction.answers : null;
    return [{
      id: 'practice-completion', title: 'Practice completion', required: false,
      instructorPrompt: hasReview
        ? 'Practice only, not graded. The student finished every required practice ticket. Read the after-action answers: each should name a time or a ticket. Nothing to grade here: use this module’s Prove It for review.'
        : 'Practice only, not graded. The student finished every required practice ticket; no score and no answers are saved. Nothing to grade here: use this module’s Prove It for review.',
      answer: [['Completed', completedAt ? new Date(completedAt).toLocaleString() : null], ['Tickets finished', tickets.length ? tickets.join(', ') : null], ['Graded', hasReview ? 'No: Practice It, no score' : 'No: Practice It, no score and no answers saved'],
        ...(hasReview ? [['After-action review', answers ? 'Saved' : 'Not started']] : [])],
      ...(answers ? { response: AFTER_ACTION_PROMPTS.map(([key, label]) => ({ label, text: text(answers[key]) })) } : {}),
    }];
  }

  function capstoneSections(result) {
    // The capstone shift from the simulator (since 20261130190000): everything
    // the student did is in the "Student's capstone shift" panel and the
    // server's recommendation is in the grading card, both on the review card.
    if (result && result.kind === 'hdesk-prove') {
      return [{
        id: 'capstone-shift', title: 'Capstone shift', required: false,
        instructorPrompt: 'The student\'s whole shift is in the Student\'s capstone shift panel on the review card: each ticket\'s writing and choices, the KB article and the after-action review. The server\'s recommendation is in the grading card; where it says "check this", read the writing. Your decision is final.',
        answer: [['Format', 'Simulator shift, scored by the server']],
      }];
    }
    // An attempt saved by the earlier capstone page (a worksheet of six
    // tickets, scored in the browser). The page no longer holds those tickets,
    // so each is shown with what the student wrote, untruncated, and nothing
    // is checked here. The new capstone is a simulator shift; its attempts
    // carry no ticketResponses.
    const responses = result.ticketResponses && typeof result.ticketResponses === 'object' ? result.ticketResponses : {};
    // The "older format" line shows only for an attempt that has worksheet
    // answers; a simulator attempt has none.
    const sections = Object.keys(responses).length ? [{
      id: 'capstone-older-format', title: 'Older capstone format', required: false,
      instructorPrompt: 'This attempt was made on the earlier capstone page. Its tickets are no longer part of the course, so nothing is checked here. Everything the student wrote is shown below.',
      answer: [['Format', 'Older capstone format']],
    }] : [];
    Object.keys(responses).forEach((id) => {
      const response = responses[id] && typeof responses[id] === 'object' ? responses[id] : {};
      sections.push({
        id: `capstone-${String(id).toLowerCase()}`, title: String(id), required: false, recordedSince: '2026-10-17',
        instructorPrompt: 'Read what the student wrote and decide whether it shows sound judgment.',
        answer: [['Priority rank', text(response.priority)], ['Category', text(response.category)], ['First diagnostic step', text(response.firstStep)], ['Decision', text(response.decision)]],
        response: [{ label: 'Student reasoning', text: text(response.reasoning) }],
      });
    });
    sections.push({
      id: 'knowledge-article', title: 'Knowledge base article', required: false, recordedSince: '2026-10-17',
      instructorPrompt: 'Help the learner make this reusable: symptom, cause, fix or workaround, result and owner.',
      response: [{ label: 'Student article', text: text(result.kbArticle) }],
    }, {
      id: 'after-action', title: 'After-action review', required: false, recordedSince: '2026-10-17',
      instructorPrompt: 'Invite a specific reflection: what worked, what they would change, and what they learned.',
      response: [{ label: 'Student reflection', text: text(result.afterAction) }],
    });
    return sections;
  }

  // Staff reference under the capstone sheet (added 2026-12-30): the A+
  // objectives the capstone rests on. Never part of the student's marked lab.
  function objectivesReference() {
    if (typeof HDESK_OBJECTIVES === 'undefined') return '';
    // Every string here is authored in this repository, so none is escaped.
    const checks = typeof ITS12_CORE1 === 'undefined' ? [] : [ITS12_CORE1, ITS12_CORE2];
    // No question number: each attempt shows the questions in its own order.
    const reviewedBy = (core) => (checks[core] ? checks[core].title : 'Module 12 readiness check');
    const table = (core, rows) => `<table><caption>Core ${core + 1}: ${rows.length} objectives</caption><thead><tr><th scope="col">Objective</th><th scope="col">Taught in</th><th scope="col">Performed in</th><th scope="col">Reviewed by</th></tr></thead><tbody>${rows.map(([code, taught, performed]) => `<tr><th scope="row">Core ${core + 1} ${code}</th><td>${taught}</td><td>${performed}</td><td>${reviewedBy(core)}</td></tr>`).join('')}</tbody></table>`;
    return `<details class="ass-reference" data-capstone-objectives><summary>A+ objectives: where each is taught, performed and reviewed</summary>${table(0, HDESK_OBJECTIVES.core1)}${table(1, HDESK_OBJECTIVES.core2)}</details>`;
  }

  const COACH_KEYS = Object.keys(TICKETS_BY_LAB).concat(PRIORITY_KEY);
  COACH_KEYS.forEach((key) => AdminSubmissionSheet.register(key, {
    title: TITLES[key],
    caseId: (result) => workTickets(result).map((ticket) => ticket.id).join(', ') || null,
    sections: coachSections,
  }));

  AdminSubmissionSheet.register('lab-its-01-lms-validation', { title: TITLES['lab-its-01-lms-validation'], sections: evidenceSections });

  // Module 4's VM labs: the student's practice VMs from the simulator
  // (checked, not graded), or an earlier attempt's evidence files.
  const VM_TARGET = { image: 'win11', memoryGb: 4, cores: 2, diskGb: 64, diskType: 'dynamic', network: 'NAT' };
  const VM_IMAGES = { win11: 'Windows 11', winsrv: 'Windows Server' };
  function vmSections(result, ctx) {
    const vms = result.work && result.work.vm && Array.isArray(result.work.vm.vms) ? result.work.vm.vms : [];
    const find = (name) => vms.find((vm) => vm && String(vm.name).toLowerCase() === name.toLowerCase()) || null;
    const describe = (vm) => `${VM_IMAGES[vm.image] || vm.image || 'no image'} · ${vm.memoryGb} GB · ${vm.cores} cores · ${vm.diskGb} GB ${vm.diskType === 'fixed' ? 'fixed' : 'dynamic'} disk · ${vm.network} · ${vm.installed ? 'installed' : 'not installed'}`;
    const pings = (vm) => (Array.isArray(vm.pings) ? vm.pings : []).map((p) => `${p.to} on ${p.mode || '?'}: ${p.ok ? 'replies' : 'timed out'}`);
    const client = find('NS-TEST-W11');
    // Lab 4.19 moves the client to Internal on purpose, so its network isn't checked there.
    const fields = Object.keys(VM_TARGET).filter((field) => ctx.row.lab_key === 'lab-its-02-vm-build' || field !== 'network');
    const checks = fields.map((field) => ({
      label: `NS-TEST-W11 ${field}`, expected: String(VM_TARGET[field]),
      test: () => (client ? client[field] === VM_TARGET[field] : null),
      given: () => (client ? String(client[field]) : 'No VM named NS-TEST-W11'),
      fix: `Set NS-TEST-W11's ${field} to ${VM_TARGET[field]}.`,
    }));
    const sections = [{
      id: 'practice-vms', title: 'Practice VMs (checked, not graded)', required: false,
      instructorPrompt: 'The VMs are simulated. Ask the learner why each setting matters: memory and cores come out of the host, the disk is a file on the host, and the network mode decides who the VM can reach.',
      answer: vms.length ? vms.map((vm) => [vm.name, `${describe(vm)}${Array.isArray(vm.snapshots) && vm.snapshots.length ? ` · snapshots: ${vm.snapshots.map((s) => s.name).join(', ')}` : ''}${vm.restored ? ` · restored ${vm.restored}×` : ''}`])
        .concat(vms.filter((vm) => Array.isArray(vm.pings) && vm.pings.length).map((vm) => [`Pings from ${vm.name}`, pings(vm)])) : [['VMs', null]],
      checks,
    }];
    return ctx.row.lab_key === 'lab-its-02-vm-snapshot-server' ? sections.concat(coachSections(result, ctx)) : sections;
  }
  ['lab-its-02-vm-build', 'lab-its-02-vm-snapshot-server'].forEach((key) => {
    AdminSubmissionSheet.register(key, {
      title: TITLES[key],
      caseId: (result) => (result && result.work && result.work.vm ? 'Practice VMs' : null),
      sections: (result, ctx) => (result && result.work && result.work.vm ? vmSections(result, ctx) : evidenceSections(result, ctx)),
    });
  });

  // Modules 1, 2, 3, 5, 6, 7, 8, 9, 10 and 11's practice tickets: a completion record only.
  ['lab-its-01-practice-tickets', 'lab-its-10-practice-tickets', 'lab-its-11-practice-tickets', 'lab-its-03-practice-tickets', 'lab-its-07-practice-tickets', 'lab-its-05-practice-tickets', 'lab-its-06-practice-tickets', 'lab-its-04-practice-tickets', 'lab-its-08-practice-tickets', 'lab-its-09-practice-tickets'].forEach((key) => {
    AdminSubmissionSheet.register(key, {
      title: TITLES[key],
      caseId: (result) => (Array.isArray(result.tickets) ? result.tickets.filter((id) => typeof id === 'string').join(', ') : '') || null,
      sections: practiceCompletionSections,
    });
  });
  // Module 4's Lab 4.21 (from 2026-11-23): a practice-set completion; an
  // earlier walkthrough attempt keeps its HD-2112 sheet.
  AdminSubmissionSheet.register('lab-its-02-print-spooler', {
    title: TITLES['lab-its-02-print-spooler'],
    caseId: (result) => (result && result.source === 'mnt-practice-complete' ? (Array.isArray(result.tickets) ? result.tickets.filter((id) => typeof id === 'string').join(', ') : '') : workTickets(result).map((ticket) => ticket.id).join(', ')) || null,
    sections: (result, ctx) => (result && result.source === 'mnt-practice-complete' ? practiceCompletionSections(result, ctx) : coachSections(result, ctx)),
  });

  AdminSubmissionSheet.register('lab-its-12-capstone', {
    title: TITLES['lab-its-12-capstone'],
    caseId: () => 'Northstar Help Desk · capstone shift',
    rubric: {
      labels: { ranking: 'Queue ranking', tickets: 'The tickets', kb: 'Knowledge base article', afterAction: 'After-action review' },
      max: { ranking: 10, tickets: 65, kb: 15, afterAction: 10 },
    },
    sections: capstoneSections,
    staffReference: objectivesReference,
  });
})();
