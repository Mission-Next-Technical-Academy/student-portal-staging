/* Module 2 (key its-10): the Learn It player's data for Lessons 2.1 to 2.3 (2026-12-15).
 *
 * The shared engine (it-support-learn-engine.js) draws the player: one page
 * at a time, each ending in one to three ungraded questions. Reading text is
 * never copied here: a page lists the positions of its blocks within its
 * reading (the blocks after that reading's "Reading N" heading in
 * ITS10_LESSONS). An h5 block named by `h` is the page's title. `parts` adds
 * Module 2's own interactive parts below: `swap` replaces a block, `after`
 * follows one. They draw with the engine's shared parts (its10Kit).
 *
 * Saved to the account: only the reading's done date (itsReadingSet), once every
 * question is right. An unfinished reading's page and picks are also kept in
 * this browser (Sign Out clears them); interactive state is page memory only. */

const ITS10_PLAYER = {
  1: [
    {
      title: 'What a Ticket Is', at: [0, 1, 2], after: { 2: 'convert' },
      check: {
        q: 'Why does it matter when a request is logged as an incident?',
        answer: 1,
        options: [
          ['It can’t be assigned to a team', 'Any open ticket can be assigned. The problem is somewhere else.'],
          ['It skips the approval and skews reports', 'A request needs its approval, and reports should count it as a request.'],
          ['Nothing: it’s the same ticket either way', 'Incidents and requests are tracked differently in ServiceNow.'],
        ],
      },
      more: [
        {
          q: 'Excel opened files fine yesterday. Today it crashes every time it opens one. How is it logged?',
          answer: 0,
          options: [
            ['An incident (INC)', 'Something that worked and now doesn’t is an incident.'],
            ['A requested item (RITM)', 'A requested item is for something new. Nothing new is being asked for.'],
            ['No ticket: just fix it', 'If it isn’t in the ticket, it didn’t happen.'],
          ],
        },
      ],
    },
    {
      h: 3, at: [4, 5], swap: { 5: 'fields' },
      check: {
        q: 'Which field is internal only and never seen by the caller?',
        answer: 0,
        options: [
          ['Work notes', 'Work notes are for IT staff: evidence, commands and handoff notes.'],
          ['Customer notes', 'Customer notes are sent to the caller.'],
          ['Short description', 'The short description is a one-line summary, not a private note.'],
        ],
      },
      more: [
        {
          q: 'Which field do you never type, because ServiceNow works it out?',
          answer: 1,
          options: [
            ['Urgency', 'You set Urgency yourself: how soon the business needs it fixed.'],
            ['Priority', 'Priority is calculated from Impact × Urgency. Re-check it whenever the facts change.'],
            ['Category', 'You pick the category, then correct it once you know the cause.'],
          ],
        },
        {
          q: 'You try to set a ticket to Resolved, and ServiceNow won’t let you. Which fields are you most likely missing?',
          answer: 2,
          options: [
            ['Contact type', 'Contact type records how the user reached you. It doesn’t block Resolved.'],
            ['Short description', 'A short description is needed, but it isn’t what Resolved checks for.'],
            ['Resolution code and resolution notes', 'They say why and how it was closed, and they’re required before Resolved.'],
          ],
        },
      ],
    },
    {
      h: 6, at: [7, 8, 9], after: { 9: 'states' },
      check: {
        q: 'A user opened the same ticket twice by mistake. Which state does the extra ticket get?',
        answer: 0,
        options: [
          ['Canceled', 'Canceled is for duplicates or tickets opened by mistake.'],
          ['Resolved', 'Resolved means the fix is done and confirmed, or the no-response policy has run its course.'],
          ['On Hold', 'On Hold means you’re waiting on someone.'],
        ],
      },
      more: [
        {
          q: 'In this course, when do you set a ticket to Resolved?',
          answer: 1,
          options: [
            ['As soon as you send the fix to the caller, even if nobody has confirmed it', 'Sending a fix isn’t enough on its own. Check what Resolved means in this course.'],
            ['When the fix is done and confirmed, or the no-response policy has run its course', 'Resolved means the fix is done and confirmed, or the caller never answered after the policy’s contact attempts.'],
            ['After 3 business days, whether or not anything was fixed', 'Three business days is when a Resolved ticket auto-closes.'],
          ],
        },
      ],
    },
    {
      title: 'Rules for Each State', at: [10, 11, 12], swap: { 10: 'rules' },
      check: {
        q: 'You hand a ticket to Network Operations. What state does real ServiceNow show?',
        answer: 0,
        options: [
          ['In Progress, under the new assignment group', 'Only the simulator shows Escalated. Real ServiceNow keeps it In Progress under the new group.'],
          ['Escalated', 'Escalated is how the simulator shows it, not real ServiceNow.'],
          ['Closed', 'Handing it to another team doesn’t close it. The work isn’t done.'],
        ],
      },
    },
  ],
  2: [
    {
      title: 'Impact, Urgency and Priority', at: [0, 1, 2, 3, 4], swap: { 3: 'traps' },
      check: {
        q: '“Hi, no rush at all, but my desk phone’s ringtone is very quiet. I can still hear it. Nobody else has this.” How urgent is it?',
        answer: 1,
        options: [
          ['High: the caller wrote to the desk', 'Writing to the desk doesn’t raise the urgency or the impact.'],
          ['Low: one person, a small problem, no deadline', 'Ask how many people are affected and how soon, then use the matrix.'],
          ['Medium: the caller sounds stressed', 'How the caller sounds never sets the urgency. Ask how soon the business needs it fixed.'],
        ],
      },
      more: [
        {
          q: 'What does a ticket’s impact measure?',
          answer: 2,
          options: [
            ['How soon the business needs it fixed', 'That’s urgency, not impact.'],
            ['How upset the caller sounds', 'Priority never comes from how loud the caller is.'],
            ['How much of the business is affected', 'Impact is how much of the business is affected: one person, a team, a site.'],
          ],
        },
      ],
    },
    {
      title: 'The Priority Matrix', at: [5, 14], swap: { 5: 'matrix' },
      check: {
        q: 'Impact 2 and Urgency 2. What priority does the matrix give?',
        answer: 1,
        options: [
          ['P2 High', 'P2 needs Impact 1 with Urgency 2, or Impact 2 with Urgency 1.'],
          ['P3 Moderate', 'Row 2, column 2 is P3 Moderate.'],
          ['P4 Low', 'P4 is Impact 2 with Urgency 3, or Impact 3 with Urgency 2.'],
        ],
      },
      more: [
        {
          q: 'Impact 2 and Urgency 1. What priority does the matrix give?',
          answer: 1,
          options: [
            ['P1 Critical', 'P1 needs Impact 1 with Urgency 1.'],
            ['P2 High', 'Row 2, column 1 is P2 High.'],
            ['P3 Moderate', 'Check the row and column again: row 2, column 1.'],
          ],
        },
      ],
    },
    {
      title: 'SLA Targets', at: [6, 7, 8, 9, 10], after: { 8: 'timer' },
      check: {
        q: 'Two P2 tickets are waiting. One has 6 hours of SLA left, the other has 25 minutes. Which do you work first?',
        answer: 0,
        options: [
          ['The one with 25 minutes left', 'Same priority, so the one with less SLA time left goes first.'],
          ['The one that arrived first', 'Arrival order never decides which ticket goes first.'],
          ['The one whose caller is louder', 'How loud a caller is never decides the order.'],
        ],
      },
      more: [
        {
          q: 'A P1 ticket was created at 09:00. By when must the desk respond?',
          answer: 0,
          options: [
            ['09:15', 'A P1 must get a response within 15 minutes.'],
            ['09:30', '30 minutes is a slower priority’s respond target.'],
            ['13:00', 'Four hours is P1’s resolve target, not its respond target.'],
          ],
        },
        {
          q: 'Your ticket is On Hold and the caller doesn’t answer. What does Northstar policy say?',
          answer: 1,
          options: [
            ['Close it the same day', 'Northstar gives the caller more than one day to answer.'],
            ['Three contact attempts over three business days, then resolve it', 'Then resolve it with the code “No response from caller” and tell them they can reopen it.'],
            ['Leave it On Hold until they reply', 'A ticket can’t wait forever. The policy sets a limit.'],
          ],
        },
      ],
    },
    {
      h: 11, at: [12, 13],
      check: {
        q: 'In the simulator, what does SLA due show before you triage a ticket?',
        answer: 0,
        options: [
          ['Not set', 'It’s timed from the Created time once you set Impact and Urgency.'],
          ['4 hours', 'That’s a resolve target. Think about what the simulator knows about a ticket before triage.'],
          ['15 minutes', 'That’s a respond target. Think about what the simulator knows about a ticket before triage.'],
        ],
      },
      more: [
        {
          q: 'In this module, does a request (RITM) show an SLA bar?',
          answer: 1,
          options: [
            ['Yes, with the same targets as an incident', 'Check which tickets the Northstar table covers.'],
            ['No', 'A request shows no SLA bar in this module. The Northstar table covers incidents.'],
            ['Yes, but only after it’s approved', 'Check which tickets the Northstar table covers.'],
          ],
        },
      ],
    },
    {
      h: 15, at: [16, 17],
      check: {
        q: 'Maren in Marketing can’t open a shared slide deck. She needs it for a meeting next week. Which reason would you write on the ticket?',
        answer: 0,
        options: [
          ['“Impact 3: only one person (Maren) is affected. Urgency 3: she needs it next week. Priority P5.”', 'One sentence gives the reason for each choice, so the next technician and your lead can check it.'],
          ['“P1: the user says it’s very important.”', 'Priority never comes from how loud the caller is, and this gives no reason for Impact or Urgency.'],
          ['“Impact 3, Urgency 3. Priority P5.”', 'The numbers are right, but there is no reason, so nobody can check your choice.'],
        ],
      },
    },
    {
      h: 18, at: [19],
      check: {
        q: 'Three tickets describe one outage. Which one becomes the parent?',
        answer: 1,
        options: [
          ['The one that arrived first', 'Arrival order doesn’t decide it.'],
          ['The clearest or widest report', 'The parent best describes the whole outage. The others become children.'],
          ['The one with the loudest caller', 'How loud a caller is never decides anything on a ticket.'],
        ],
      },
    },
    {
      h: 20, at: [21, 22, 23, 24, 25, 26, 27, 28, 29, 30], swap: { 23: 'weak', 27: 'eight' },
      check: {
        q: '“Tom Reyes (Legal, 3rd floor) can’t open contract PDFs in Adobe Acrobat since 10:30. Only Tom is affected. He has to send a contract by 14:00.” Which of the 8 parts is missing?',
        answer: 0,
        options: [
          ['What was already tried', 'It has who, where, what, since when, who else and business impact. Nothing says what was tried.'],
          ['Where (the location)', '“3rd floor” covers it.'],
          ['Business impact', '“A contract by 14:00” covers it.'],
        ],
      },
      more: [
        {
          q: 'Which short description follows the course rule?',
          answer: 1,
          options: [
            ['“Help!!”', 'A stranger scanning the queue can’t tell what’s wrong, who has it or where.'],
            ['“VPN won’t connect – 1 user – Marketing”', 'Symptom + who/what + where, in one line a stranger can scan.'],
            ['“Ticket for Callum”', 'It names a person but not the symptom or where.'],
          ],
        },
      ],
    },
  ],
  3: [
    {
      title: 'Work Notes and Customer Notes', at: [0, 1, 18], after: { 18: 'where' },
      check: {
        q: 'A caller asks why a customer note on their ticket mentions another user’s name. Which rule was broken?',
        answer: 2,
        options: [
          ['Customer notes must be short', 'Length isn’t the problem. Another user’s details never go in a customer note.'],
          ['Customer notes must list the commands you ran', 'Commands go in work notes, not customer notes.'],
          ['Never put other users’ details in a customer note', 'Customer notes go to the caller, so they never hold other users’ details, internal server names or anything security-sensitive.'],
        ],
      },
      more: [
        {
          q: 'Who reads work notes?',
          answer: 1,
          options: [
            ['The caller', 'The caller never sees work notes.'],
            ['IT staff, like the next technician', 'Work notes are internal: evidence and handoff details for the next technician.'],
            ['Everyone on the caller’s team', 'Work notes are internal only.'],
          ],
        },
      ],
    },
    {
      h: 2, at: [3, 4, 5, 6, 7], after: { 5: 'standard', 7: 'four' },
      check: {
        q: 'Which customer note follows the Northstar standard?',
        answer: 2,
        options: [
          ['“Re-pushed the policy on NS-SRV-04. Fixed.”', 'No greeting, no plain words, and it names an internal server.'],
          ['“Hi Keisha, all done.”', 'It doesn’t say what happened or what happens next.'],
          ['“Hi Keisha, your VPN access is working again. Please restart your laptop before you sign in. We’ll close this ticket tomorrow if everything still works.”', 'It greets Keisha, says what happened, says what to do and says what happens next.'],
        ],
      },
      more: [
        {
          q: 'Your ticket is going to Desktop Support. What must your work note add?',
          answer: 2,
          options: [
            ['A greeting', 'Greetings belong in customer notes, not work notes.'],
            ['Nothing extra', 'A ticket that goes to another team needs one more part.'],
            ['Next action: who does what next, and by when', 'When the ticket stays open or goes to another team, add Next action.'],
          ],
        },
        {
          q: 'Which part of a work note says what you checked and did, with evidence?',
          answer: 1,
          options: [
            ['Reported', 'Reported is what the user said, in their words.'],
            ['Tried', 'Tried is what you checked and did, with evidence.'],
            ['Result', 'Result is what happened and how you confirmed it.'],
          ],
        },
      ],
    },
    {
      h: 8, at: [9, 10], swap: { 10: 'groups' },
      check: {
        q: 'The badge readers at the main door stopped working. Which group owns it?',
        answer: 0,
        options: [
          ['Facilities', 'Facilities owns power, HVAC and building access.'],
          ['Network Operations', 'Network Operations owns switches, Wi-Fi, firewalls, VPN and ISP circuits.'],
          ['Service Desk (Tier 1)', 'The desk takes the call and routes it, but doesn’t own building access.'],
        ],
      },
      more: [
        {
          q: 'A whole team lost access to their SharePoint site. Which group owns SharePoint?',
          answer: 1,
          options: [
            ['Server & Identity', 'Server & Identity owns servers, AD design, Group Policy and DNS/DHCP servers.'],
            ['Messaging & Collaboration', 'Messaging & Collaboration owns Exchange Online, Teams, SharePoint and M365 licensing policy.'],
            ['Desktop Support (Tier 2)', 'Desktop Support owns hands-on hardware, imaging and endpoint issues.'],
          ],
        },
      ],
    },
    {
      h: 11, at: [12], after: { 12: 'sort' },
      check: {
        q: 'A user’s laptop keyboard stopped typing the letter E this morning. How is it logged?',
        answer: 1,
        options: [
          ['A request', 'A request asks for something new. Nothing new is being asked for.'],
          ['An incident', 'It used to work and now doesn’t.'],
          ['A problem record', 'A problem record looks for the cause behind repeated incidents. This is one keyboard, once.'],
        ],
      },
    },
    {
      h: 13, at: [14, 15, 16, 17], after: { 16: 'walk' },
      check: {
        q: 'A KB draft reads: “Symptom: Teams shows error 0xCAA70004 at sign-in. Cause: An old saved password. Fix or workaround: Clear the saved Teams sign-in, then sign in again. Owner: Messaging & Collaboration.” Which part is missing?',
        answer: 0,
        options: [
          ['Result', 'It never says whether the fix worked.'],
          ['Cause', '“An old saved password” is the cause.'],
          ['Owner', 'Messaging & Collaboration is the owner.'],
        ],
      },
      more: [
        {
          q: 'When do you search the KB?',
          answer: 0,
          options: [
            ['Before you start solving', 'Search the KB before you solve, using symptom words and exact error codes.'],
            ['After you’ve fixed it', 'By then you may have spent time on a problem that already has an article.'],
            ['Only when a lead asks you to', 'Searching the KB is your first move, not a special request.'],
          ],
        },
      ],
    },
  ],
};

/* ---------------------------------------------------- Interactive parts */

const ITS10_FIELD_SAMPLES = ['INC0010231', 'Noor Aziz', 'Software > Email', 'Outlook', 'Phone', '3 – Low', '2 – Medium', '4 – Low', 'Service Desk (Tier 1)', 'Outlook can’t send – 1 user – Sales', 'Internal', 'Sent to caller', 'Empty until resolved'];
const ITS10_STATE_STEPS = [['New', 'Step 1'], ['In Progress', 'Step 2'], ['On Hold', 'Step 3'], ['Resolved', 'Step 4'], ['Closed', 'Step 5'], ['Canceled', 'Side exit']];
const ITS10_EIGHT = ['Who', 'Where', 'What', 'Since when', 'Who else', 'Business impact', 'Tried', 'Parent'];
const ITS10_EIGHT_LINE = [0, 0, 0, 1, 2, 3, 4, 5];
const ITS10_FOUR_LINES = ['Hi Yusuf,', 'your calendar is showing your meetings again.', 'You don’t need to do anything.', 'We’ll check in with you tomorrow morning, then close this ticket.'];
const ITS10_FOUR = ['Greet by name', 'What happened', 'What to do', 'What happens next'];
// The engine's shared parts and page memory for Module 2.
const its10Kit = () => HdeskLearn.get('its-10').kit;

// Each takes the reading's blocks, so the text on screen is the reading's own.
const ITS10_PARTS = {
  convert() {
    const k = its10Kit();
    const fixed = k.ui('convert', 'incident') === 'request';
    return `<div class="hdl-part"><p class="hdl-part-label">Try it: this request was logged as an incident. Convert it.</p>
      ${k.toggle('convert', [['incident', 'Logged as Incident'], ['request', 'Converted to Request']], fixed ? 'request' : 'incident')}
      ${k.ticket(fixed ? 'good' : 'bad', [['Number', fixed ? 'RITM0019312' : 'INC0019307'], ['Type', fixed ? 'Requested item (Service Catalog)' : 'Incident'], ['Short description', 'New docking station for my desk – 1 user – Finance'], ['Approval', fixed ? 'Requested' : 'None (skipped)']], fixed ? '<p>✓ Converted. The request now goes through its approval.</p>' : '')}</div>`;
  },
  fields(blocks) {
    const k = its10Kit();
    return k.explorer('fields', blocks[5].table, 'Click each field to see what it means and the rule in this course.', 'fields', ITS10_FIELD_SAMPLES);
  },
  states(blocks) {
    const k = its10Kit();
    const bullet = (i) => blocks[9].ul[i];
    const text = { New: blocks[7].p.split('. ')[0] + '.', 'In Progress': blocks[10].ul[2], 'On Hold': 'Reason: Awaiting Caller, Awaiting Change, Awaiting Problem or Awaiting Vendor.', Resolved: bullet(1), Closed: bullet(2), Canceled: bullet(0) };
    const seen = k.seen('states');
    const current = k.ui('states-current');
    return `<div class="hdl-part"><p class="hdl-part-label">Try it: walk a ticket through its states. Click each state.</p>
      <div class="hdl-finds">${ITS10_STATE_STEPS.map(([name, step]) => k.button('add', 'states', name, current === name, `hdl-find${seen.includes(name) ? ' is-seen' : ''}`, `${seen.includes(name) ? '<i class="ri-check-line" aria-hidden="true"></i> ' : ''}${esc(name)} <small>${step}</small>`)).join('')}</div>
      <div class="hdl-detail" data-live="states" aria-live="polite">${current === undefined ? '' : `<p>${k.text(text[current])}</p>`}</div>
      <p class="hdl-count">${seen.length} of ${ITS10_STATE_STEPS.length} states explored</p></div>`;
  },
  rules(blocks) {
    const k = its10Kit();
    const fronts = [['Waiting on the user', 'What does On Hold – Awaiting Caller do?'], ['A quiet ticket', 'An In Progress ticket has had no update for two days.'], ['Ownership', 'Who owns an open ticket?'], ['Still broken', 'The caller replies “still broken” to a Resolved ticket.']];
    return k.cards('rules', blocks[10].ul.map((item, i) => ({ name: fronts[i][0], front: fronts[i][1], back: `<p>${k.text(item)}</p>` })), 'Click to see the rule');
  },
  traps(blocks) {
    const k = its10Kit();
    const cards = blocks[3].ul.map((item) => /^\*\*(.+?)\*\* (“[^”]*”) (.+)$/.exec(item));
    if (!cards.every(Boolean)) return k.blocks([blocks[3]]);
    return k.cards('traps', cards.map((m, i) => ({ name: `Caller ${i + 1}`, front: m[2], back: `<p><strong>${esc(m[1])}</strong> ${esc(m[3])}</p>` })), 'Click to spot the trap');
  },
  matrix(blocks) {
    const k = its10Kit();
    const table = blocks[5].table;
    const sla = blocks[7].table;
    const picked = k.ui('matrix');
    const [r, c] = picked === undefined ? [] : picked.split('.').map(Number);
    const row = picked === undefined ? null : sla.rows.find((cells) => cells[0] === table.rows[r][c]);
    return `<div class="hdl-part"><p class="hdl-part-label">${esc(table.caption)}</p>
      <p>Find the row for Impact and the column for Urgency. The cell is the priority. Click any cell to see its SLA targets.</p>
      <div class="its10-table-wrap" tabindex="0" role="region" aria-label="${esc(table.caption)}"><table class="its10-table hdl-matrix"><thead><tr>${table.head.map((cell) => `<th scope="col">${esc(cell)}</th>`).join('')}</tr></thead>
      <tbody>${table.rows.map((cells, y) => `<tr><th scope="row">${esc(cells[0])}</th>${cells.slice(1).map((cell, x) => `<td>${k.button('set', 'matrix', `${y}.${x + 1}`, picked === `${y}.${x + 1}`, `hdl-p hdl-p-${cell.slice(1, 2)}`, esc(cell))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
      <div class="hdl-detail" data-live="matrix" aria-live="polite">${row ? `<strong>${esc(row[0])}</strong>${row.slice(1).map((cell, i) => `<p><b>${esc(sla.head[i + 1])}:</b> ${esc(cell)}</p>`).join('')}` : '<p>Pick a cell. Its respond and resolve targets show here.</p>'}</div></div>`;
  },
  timer() {
    const k = its10Kit();
    const state = k.ui('timer', 'In Progress');
    const paused = state === 'On Hold – Awaiting Caller';
    return `<div class="hdl-part"><p class="hdl-part-label">Try it: pick a ticket state.</p>
      ${k.toggle('timer', ['New', 'In Progress', 'On Hold – Awaiting Caller'].map((name) => [name, name]), state)}
      <p class="hdl-timer${paused ? ' is-paused' : ''}" data-live="timer" aria-live="polite"><i class="${paused ? 'ri-pause-fill' : 'ri-play-fill'}" aria-hidden="true"></i> SLA timer is ${paused ? 'paused' : 'running'}.</p></div>`;
  },
  weak(blocks) {
    const k = its10Kit();
    const which = k.ui('weak', 'Rewritten');
    const item = blocks[23].ul[which === 'Weak' ? 0 : 1];
    const match = /Short description: “(.*?)”\. Description: “(.*)”\.?$/.exec(item);
    if (!match) return k.blocks([blocks[23]]);
    return `<div class="hdl-part">${k.toggle('weak', [['Weak', 'Weak'], ['Rewritten', 'Rewritten']], which)}
      ${k.ticket(which === 'Weak' ? 'bad' : 'good', [['Short description', match[1]], ['Description', match[2]]])}</div>`;
  },
  eight(blocks) {
    const k = its10Kit();
    const items = blocks[29].ul.map((item) => item.replace(/ \([^()]*\)$/, ''));
    return `<div class="hdl-part">${k.finder('eight', ITS10_EIGHT, blocks[27].ul, (i) => ITS10_EIGHT_LINE[i], (i) => items[i])}</div>`;
  },
  where() {
    const k = its10Kit();
    const lines = [
      ['The command you ran and what it returned', 'Work note', 'Work notes contain evidence, commands, findings and handoff details.'],
      ['What the caller needs to do next, in plain words', 'Customer note', 'Customer notes are sent to the caller.'],
      ['The name of the server you restarted', 'Work note', 'Never put internal server names in a customer note.'],
    ];
    return k.sorter('where', 'Where Does It Go?', lines, [['Work note', 'Work note'], ['Customer note', 'Customer note']]);
  },
  standard() {
    const k = its10Kit();
    const meets = k.ui('standard', 'meets') === 'meets';
    const rows = meets
      ? [['Reported', 'Yusuf says his Outlook calendar shows no meetings since 08:00.'], ['Tried', 'Checked his mailbox in the admin center: calendar sync was stuck. Restarted the sync.'], ['Result', 'Meetings show again in Outlook and Teams. Yusuf confirmed by phone.'], ['Next action', 'Resolve tomorrow morning after a follow-up check.']]
      : [['Work note', 'Fixed it.'], ['Reported', '—'], ['Tried', '—'], ['Result', '—']];
    return `<div class="hdl-part">${k.toggle('standard', [['weak', 'Weak'], ['meets', 'Meets the Standard']], meets ? 'meets' : 'weak')}${k.ticket(meets ? 'good' : 'bad', rows)}</div>`;
  },
  four(blocks) {
    const k = its10Kit();
    return `<div class="hdl-part">${k.finder('four', ITS10_FOUR, ITS10_FOUR_LINES, (i) => i, (i) => blocks[7].ol[i])}</div>`;
  },
  groups(blocks) {
    const k = its10Kit();
    return k.explorer('groups', blocks[10].table, 'Click each group to see what it owns.', 'groups');
  },
  sort() {
    const k = its10Kit();
    const items = [
      ['Outlook won’t send', 'Incident', 'An incident is something that used to work and now doesn’t.'],
      ['A new monitor', 'Request', 'A request asks for something new.'],
      ['Access to a shared mailbox', 'Request', 'A request asks for something new. In the simulator it opens as an RITM with a Requested for user and an Approval field.'],
    ];
    return k.sorter('sort', 'Try it: sort the examples from this page.', items, [['Incident', 'Incident'], ['Request', 'Request']]);
  },
  walk() {
    const k = its10Kit();
    const steps = [
      {
        name: 'Step 1 · Search', ticket: 'INC0019518 “Outlook can’t send – 1 user – Sales”', story: 'Anika Brandt gets error 0x800CCC0E every time they click Send.', q: 'What do you search the KB for?', answer: 2,
        options: [['email broken', 'Too vague: it finds nothing useful. Search with symptom words and the exact error code.'], ['Anika Brandt Outlook', 'A person’s name isn’t a symptom. Search with symptom words and the exact error code.'], ['0x800CCC0E Outlook can’t send', 'Symptom words plus the exact error code. One article matches.']],
      },
      {
        name: 'Step 2 · Attach', story: '1 result: KB0019452 · Outlook can’t send: error 0x800CCC0E. You follow its steps, and Anika’s email sends.', q: 'The article fixed it. What do you do on the incident?', answer: 1,
        options: [['Submit a KB draft', 'An article already covers this. A draft is for something new.'], ['Attach Knowledge', 'Attached. The next technician sees which article fixed it.'], ['Resolve it with nothing linked', 'Link the article that helped, so a pattern is visible.']],
      },
      {
        name: 'Step 3 · A new problem', ticket: 'INC0019533 “OneDrive stuck on “Sync pending” – 1 user – HR”', story: 'You searched “OneDrive Sync pending” and “OneDrive storage full”: 0 results. You found the cause (storage full), freed up space, and sync finished.', q: 'Nothing in the KB covers this. What do you do?', answer: 2,
        options: [['Attach Knowledge', 'There’s no article to attach.'], ['Nothing: it’s fixed', 'The next person with this problem would start from zero.'], ['Submit a KB draft for review', 'Here’s the draft you send, with all five parts.']],
      },
    ];
    return k.walk('walk', 'Try it: work two tickets the KB-first way.', steps, [['KB draft', 'Sent for review'], ['Symptom', 'OneDrive shows “Sync pending” and never finishes.'], ['Cause', 'The user’s OneDrive storage is full.'], ['Fix or workaround', 'Move old files to the team site to free up space.'], ['Result', 'Sync finished in a few minutes.'], ['Owner', 'Messaging & Collaboration keeps this article current.']]);
  },
};
