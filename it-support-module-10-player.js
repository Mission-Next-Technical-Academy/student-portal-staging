/* Module 2 (key its-10): the Learn It player for Readings 2.1 to 2.3 (2026-12-15).
 *
 * One page at a time, each ending in one to three ungraded questions. Reading text is never
 * copied here: a page lists the positions of its blocks within its reading
 * (the blocks after that reading's "Reading N" heading in ITS10_LESSONS). An
 * h5 block named by `h` is the page's title. `parts` adds the interactive parts
 * below: `swap` replaces a block, `after` follows one.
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
        answer: 0,
        options: [
          ['Never put other users’ details in a customer note', 'Customer notes go to the caller, so they never hold other users’ details, internal server names or anything security-sensitive.'],
          ['Customer notes must be short', 'Length isn’t the problem. Another user’s details never go in a customer note.'],
          ['Customer notes must list the commands you ran', 'Commands go in work notes, not customer notes.'],
        ],
      },
      more: [
        {
          q: 'Who reads work notes?',
          answer: 0,
          options: [
            ['IT staff, like the next technician', 'Work notes are internal: evidence and handoff details for the next technician.'],
            ['The caller', 'The caller never sees work notes.'],
            ['Everyone on the caller’s team', 'Work notes are internal only.'],
          ],
        },
      ],
    },
    {
      h: 2, at: [3, 4, 5, 6, 7], after: { 5: 'standard', 7: 'four' },
      check: {
        q: 'Which customer note follows the Northstar standard?',
        answer: 0,
        options: [
          ['“Hi Keisha, your VPN access is working again. Please restart your laptop before you sign in. We’ll close this ticket tomorrow if everything still works.”', 'It greets Keisha, says what happened, says what to do and says what happens next.'],
          ['“Re-pushed the policy on NS-SRV-04. Fixed.”', 'No greeting, no plain words, and it names an internal server.'],
          ['“Hi Keisha, all done.”', 'It doesn’t say what happened or what happens next.'],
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

/* ---------------------------------------------------------- Page memory */

let its10Player = null; // { reading, page } while a reading is open
let its10PlayerPicks = {}; // '<reading>.<page>.<question>' -> every pick, in order
let its10PlayerUi = {}; // interactive part -> its current choice(s)
let its10PlayerSaves = {}; // reading -> 'saving' | 'failed'

function its10PlayerReset() {
  its10Player = null;
  its10PlayerPicks = {};
  its10PlayerUi = {};
  its10PlayerSaves = {};
}

function its10PlayerReading(reading) {
  for (const lesson of ITS10_LESSONS) {
    let start = -1;
    for (let i = 0; i <= lesson.blocks.length; i += 1) {
      const number = i < lesson.blocks.length ? itsReadingNumberOf(lesson.blocks[i]) : -1;
      if (start >= 0 && number) return { lesson, blocks: lesson.blocks.slice(start, i), first: start === 1 };
      if (number === reading) start = i + 1;
    }
  }
  return null;
}

const its10PageQuestions = (reading, page) => [ITS10_PLAYER[reading][page].check, ...(ITS10_PLAYER[reading][page].more || [])];

// A page counts only when every question on it is right.
function its10PageRight(reading, page) {
  return its10PageQuestions(reading, page).every((check, q) => (its10PlayerPicks[`${reading}.${page}.${q}`] || []).includes(check.answer));
}

// Every page is open once the reading has a saved date; otherwise pages open
// up to the first one whose check isn't right yet.
function its10PageOpen(reading) {
  const pages = ITS10_PLAYER[reading];
  if (itsReadingDate(its10User, 'its-10', reading)) return pages.length - 1;
  const first = pages.findIndex((_, i) => !its10PageRight(reading, i));
  return first < 0 ? pages.length - 1 : first;
}

/* ----------------------------------------------- The student's place */

// Under LabRuntime's prefix, so Sign Out already removes it.
const ITS10_KEEP = 'its10-player-';
const its10KeepKey = (reading) => LabRuntime.storageKey(ITS10_KEEP + reading, its10User);

function its10Keep(reading) {
  if (!its10User) return;
  try {
    if (itsReadingDate(its10User, 'its-10', reading)) { localStorage.removeItem(its10KeepKey(reading)); return; }
    const picks = Object.fromEntries(Object.entries(its10PlayerPicks).filter(([key]) => key.startsWith(`${reading}.`)));
    const page = its10Player && its10Player.reading === reading ? its10Player.page : 0;
    LabRuntime.save(ITS10_KEEP + reading, its10User, { labId: ITS10_KEEP + reading, anonymousStudentId: LabRuntime.anonymousStudentId(its10User), page, picks, savedAt: new Date().toISOString() });
    // savedAt is what makes Sign Out remove it (LabRuntime.clearStudentLocalState).
  } catch (_) { /* storage blocked or full: the place lasts until reload */ }
}

// Puts an unfinished reading's stored picks back and returns its stored page.
// What is stored is checked: anything that doesn't fit the questions is dropped.
function its10Recall(reading) {
  if (itsReadingDate(its10User, 'its-10', reading)) return 0;
  const saved = LabRuntime.load(ITS10_KEEP + reading, its10User);
  // Answers still in memory are at least as new as the stored ones, which may have failed to save.
  const inMemory = Object.keys(its10PlayerPicks).some((key) => key.startsWith(`${reading}.`));
  ITS10_PLAYER[reading].forEach((_, page) => its10PageQuestions(reading, page).forEach((check, q) => {
    const key = `${reading}.${page}.${q}`;
    const list = saved.picks && saved.picks[key];
    if (!inMemory && Array.isArray(list) && list.every((c) => Number.isInteger(c) && c >= 0 && c < check.options.length)) its10PlayerPicks[key] = [...new Set(list)];
  }));
  return Number.isInteger(saved.page) && saved.page > 0 ? Math.min(saved.page, its10PageOpen(reading)) : 0;
}

// Another student signed in on this browser: their places are removed.
function its10ForgetOthers() {
  const mine = `.${LabRuntime.anonymousStudentId(its10User)}`;
  const keys = [];
  for (let i = 0; i < localStorage.length; i += 1) keys.push(localStorage.key(i));
  keys.filter((key) => key && key.includes(`.${ITS10_KEEP}`) && !key.endsWith(mine)).forEach((key) => localStorage.removeItem(key));
}

/* ------------------------------------------------------- Browser history */

// One entry per page, so Back goes to the page before and then to Module Home.
// The entries keep the page's own address: the portal's router isn't involved.
let its10Unwinding = false;
let its10At = 0; // the number of the lesson entry last shown: a higher one is Forward

function its10Entry(state = typeof history === 'undefined' ? null : history.state) {
  const entry = state && state.its10;
  return entry && its10User && entry.who === LabRuntime.anonymousStudentId(its10User) && ITS10_PLAYER[entry.reading] ? entry : null;
}

function its10Push(reading, from, to) {
  if (typeof history === 'undefined' || !history.pushState) return;
  const who = LabRuntime.anonymousStudentId(its10User);
  // Otherwise the browser puts Back where the student had scrolled, below the shorter page.
  history.scrollRestoration = 'manual';
  const last = its10Entry();
  its10At = last ? last.n : 0;
  for (let page = from; page <= to; page += 1) history.pushState({ its10: { who, reading, page, n: ++its10At } }, '');
}

// After a reload, the entry the browser is on says which page was open.
function its10Resume() {
  [1, 2, 3].forEach((reading) => its10Recall(reading));
  const entry = its10Entry();
  if (entry) its10At = entry.n;
  if (entry) its10Player = { reading: entry.reading, page: Math.max(0, Math.min(entry.page, its10PageOpen(entry.reading))) };
}

// Signed out: drop the lesson held in memory, so Back stores nothing and the
// next sign-in starts on Module Home.
function its10PlayerForget() {
  its10PlayerReset();
  its10User = null;
  its10CheckAnswersUser = null;
}

async function its10PlayerPop(event) {
  if (window.location.hash !== '#/program/it-support/module/2' || !its10User) return;
  const entry = its10Entry(event.state);
  if (its10Unwinding) {
    if (entry) history.go(-(entry.page + 1));
    else its10Unwinding = false;
    return;
  }
  const forward = entry && entry.n > its10At;
  if (entry) its10At = entry.n;
  if (entry && its10Player && its10Player.reading === entry.reading) {
    its10Player.page = Math.max(0, Math.min(entry.page, its10PageOpen(entry.reading)));
    its10Keep(entry.reading);
    its10PlayerDraw();
    its10PlayerFocusTitle();
    return;
  }
  if (entry && (!its10Player || forward)) {
    its10Player = { reading: entry.reading, page: Math.max(0, Math.min(entry.page, its10PageOpen(entry.reading))) };
    await its10Rerender();
    its10PlayerFocusTitle();
    return;
  }
  if (!its10Player) return;
  // Back from a lesson's first page. A lesson opened before this one is skipped over.
  its10Player = null;
  if (entry) { its10Unwinding = true; history.go(-(entry.page + 1)); }
  await its10Rerender();
  if (typeof window.scrollTo === 'function') window.scrollTo(0, 0);
}

/* ---------------------------------------------------- Interactive parts */

const its10Ui = (key, fallback) => (its10PlayerUi[key] === undefined ? fallback : its10PlayerUi[key]);
const its10Seen = (key) => its10Ui(key, []);

// A button that records a choice: data-its10-set is one value, data-its10-add
// collects them.
function its10PartButton(mode, key, value, pressed, cls, inner, attr = 'aria-pressed', locked = false) {
  return `<button type="button" class="${cls}" data-its10-${mode}="${key}" data-value="${esc(value)}" data-k="${key}:${esc(value)}" ${attr}="${pressed}"${locked ? ' aria-disabled="true"' : ''}>${inner}</button>`;
}

function its10Switch(key, options, current) {
  return `<div class="its10-switch" role="group">${options.map(([value, label]) => its10PartButton('set', key, value, current === value, 'its10-switch-option', esc(label))).join('')}</div>`;
}

function its10Cards(key, cards, prompt) {
  const open = its10Seen(key);
  return `<ul class="its10-cards">${cards.map((card, i) => {
    const shown = open.includes(String(i));
    return `<li>${its10PartButton('add', key, i, shown, 'its10-flip', `<strong>${esc(card.name)}</strong><span>${its10Text(card.front)}</span>${shown ? '' : `<em>${esc(prompt)} →</em>`}`, 'aria-expanded')}
      <div class="its10-flip-back" data-live="${key}" aria-live="polite">${shown ? card.back : ''}</div></li>`;
  }).join('')}</ul>`;
}

// A table as a set of buttons, one per row; the detail shows the other cells.
function its10Explorer(key, table, hint, noun, samples) {
  const seen = its10Seen(key);
  const current = its10Ui(`${key}-current`);
  const row = current === undefined ? null : table.rows[Number(current)];
  return `<div class="its10-part"><p class="its10-part-label">${esc(table.caption)}. ${esc(hint)}</p>
    <div class="its10-explore">${table.rows.map((cells, i) => its10PartButton('add', key, i, current === String(i), `its10-explore-item${seen.includes(String(i)) ? ' is-seen' : ''}`,
    `<strong>${seen.includes(String(i)) ? '<i class="ri-check-line" aria-hidden="true"></i> ' : ''}${esc(cells[0])}</strong>${samples ? `<span>${esc(samples[i])}</span>` : ''}`)).join('')}</div>
    <div class="its10-detail" data-live="${key}" aria-live="polite">${row ? `<strong>${esc(row[0])}</strong>${row.slice(1).map((cell, i) => `<p><b>${esc(table.head[i + 1])}:</b> ${esc(cell)}</p>`).join('')}` : ''}</div>
    <p class="its10-count">${seen.length} of ${table.rows.length} ${noun} explored</p></div>`;
}

const ITS10_FIELD_SAMPLES = ['INC0010231', 'Noor Aziz', 'Software > Email', 'Outlook', 'Phone', '3 – Low', '2 – Medium', '4 – Low', 'Service Desk (Tier 1)', 'Outlook can’t send – 1 user – Sales', 'Internal', 'Sent to caller', 'Empty until resolved'];
const ITS10_STATE_STEPS = [['New', 'Step 1'], ['In Progress', 'Step 2'], ['On Hold', 'Step 3'], ['Resolved', 'Step 4'], ['Closed', 'Step 5'], ['Canceled', 'Side exit']];
const ITS10_EIGHT = ['Who', 'Where', 'What', 'Since when', 'Who else', 'Business impact', 'Tried', 'Parent'];
const ITS10_EIGHT_LINE = [0, 0, 0, 1, 2, 3, 4, 5];
const ITS10_FOUR_LINES = ['Hi Yusuf,', 'your calendar is showing your meetings again.', 'You don’t need to do anything.', 'We’ll check in with you tomorrow morning, then close this ticket.'];
const ITS10_FOUR = ['Greet by name', 'What happened', 'What to do', 'What happens next'];

// Buttons that each highlight one line and show their list item.
function its10Finder(key, names, lines, lineOf, itemText) {
  const found = its10Seen(key);
  const current = its10Ui(`${key}-current`);
  const lit = current === undefined ? -1 : lineOf(Number(current));
  return `<ul class="its10-lines">${lines.map((line, i) => `<li class="${i === lit ? 'is-lit' : ''}">${its10Text(line)}</li>`).join('')}</ul>
    <div class="its10-finds">${names.map((name, i) => its10PartButton('add', key, i, current === String(i), `its10-find${found.includes(String(i)) ? ' is-seen' : ''}`, `${found.includes(String(i)) ? '<i class="ri-check-line" aria-hidden="true"></i> ' : ''}${esc(name)}`)).join('')}</div>
    <div class="its10-detail" data-live="${key}" aria-live="polite">${current === undefined ? '' : `<p>${its10Text(itemText(Number(current)))}</p>`}</div>
    <p class="its10-count">${found.length} of ${names.length} found</p>`;
}

function its10Ticket(tone, rows, foot = '') {
  return `<div class="its10-ticket is-${tone}" data-live="ticket" aria-live="polite"><dl>${rows.map(([name, value]) => `<dt>${esc(name)}</dt><dd>${esc(value)}</dd>`).join('')}</dl>${foot}</div>`;
}

// Each takes the reading's blocks, so the text on screen is the reading's own.
const ITS10_PARTS = {
  convert() {
    const fixed = its10Ui('convert', 'incident') === 'request';
    return `<div class="its10-part"><p class="its10-part-label">Try it: this request was logged as an incident. Convert it.</p>
      ${its10Switch('convert', [['incident', 'Logged as Incident'], ['request', 'Converted to Request']], fixed ? 'request' : 'incident')}
      ${its10Ticket(fixed ? 'good' : 'bad', [['Number', fixed ? 'RITM0019312' : 'INC0019307'], ['Type', fixed ? 'Requested item (Service Catalog)' : 'Incident'], ['Short description', 'New docking station for my desk – 1 user – Finance'], ['Approval', fixed ? 'Requested' : 'None (skipped)']], fixed ? '<p>✓ Converted. The request now goes through its approval.</p>' : '')}</div>`;
  },
  fields(blocks) {
    return its10Explorer('fields', blocks[5].table, 'Click each field to see what it means and the rule in this course.', 'fields', ITS10_FIELD_SAMPLES);
  },
  states(blocks) {
    const bullet = (i) => blocks[9].ul[i];
    const text = { New: blocks[7].p.split('. ')[0] + '.', 'In Progress': blocks[10].ul[2], 'On Hold': 'Reason: Awaiting Caller, Awaiting Change, Awaiting Problem or Awaiting Vendor.', Resolved: bullet(1), Closed: bullet(2), Canceled: bullet(0) };
    const seen = its10Seen('states');
    const current = its10Ui('states-current');
    return `<div class="its10-part"><p class="its10-part-label">Try it: walk a ticket through its states. Click each state.</p>
      <div class="its10-finds">${ITS10_STATE_STEPS.map(([name, step]) => its10PartButton('add', 'states', name, current === name, `its10-find${seen.includes(name) ? ' is-seen' : ''}`, `${seen.includes(name) ? '<i class="ri-check-line" aria-hidden="true"></i> ' : ''}${esc(name)} <small>${step}</small>`)).join('')}</div>
      <div class="its10-detail" data-live="states" aria-live="polite">${current === undefined ? '' : `<p>${its10Text(text[current])}</p>`}</div>
      <p class="its10-count">${seen.length} of ${ITS10_STATE_STEPS.length} states explored</p></div>`;
  },
  rules(blocks) {
    const fronts = [['Waiting on the user', 'What does On Hold – Awaiting Caller do?'], ['A quiet ticket', 'An In Progress ticket has had no update for two days.'], ['Ownership', 'Who owns an open ticket?'], ['Still broken', 'The caller replies “still broken” to a Resolved ticket.']];
    return its10Cards('rules', blocks[10].ul.map((item, i) => ({ name: fronts[i][0], front: fronts[i][1], back: `<p>${its10Text(item)}</p>` })), 'Click to see the rule');
  },
  traps(blocks) {
    const cards = blocks[3].ul.map((item) => /^\*\*(.+?)\*\* (“[^”]*”) (.+)$/.exec(item));
    if (!cards.every(Boolean)) return its10Blocks([blocks[3]]);
    return its10Cards('traps', cards.map((m, i) => ({ name: `Caller ${i + 1}`, front: m[2], back: `<p><strong>${esc(m[1])}</strong> ${esc(m[3])}</p>` })), 'Click to spot the trap');
  },
  matrix(blocks) {
    const table = blocks[5].table;
    const sla = blocks[7].table;
    const picked = its10Ui('matrix');
    const [r, c] = picked === undefined ? [] : picked.split('.').map(Number);
    const row = picked === undefined ? null : sla.rows.find((cells) => cells[0] === table.rows[r][c]);
    return `<div class="its10-part"><p class="its10-part-label">${esc(table.caption)}</p>
      <p>Find the row for Impact and the column for Urgency. The cell is the priority. Click any cell to see its SLA targets.</p>
      <div class="its10-table-wrap" tabindex="0" role="region" aria-label="${esc(table.caption)}"><table class="its10-table its10-matrix"><thead><tr>${table.head.map((cell) => `<th scope="col">${esc(cell)}</th>`).join('')}</tr></thead>
      <tbody>${table.rows.map((cells, y) => `<tr><th scope="row">${esc(cells[0])}</th>${cells.slice(1).map((cell, x) => `<td>${its10PartButton('set', 'matrix', `${y}.${x + 1}`, picked === `${y}.${x + 1}`, `its10-p its10-p-${cell.slice(1, 2)}`, esc(cell))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
      <div class="its10-detail" data-live="matrix" aria-live="polite">${row ? `<strong>${esc(row[0])}</strong>${row.slice(1).map((cell, i) => `<p><b>${esc(sla.head[i + 1])}:</b> ${esc(cell)}</p>`).join('')}` : '<p>Pick a cell. Its respond and resolve targets show here.</p>'}</div></div>`;
  },
  timer() {
    const state = its10Ui('timer', 'In Progress');
    const paused = state === 'On Hold – Awaiting Caller';
    return `<div class="its10-part"><p class="its10-part-label">Try it: pick a ticket state.</p>
      ${its10Switch('timer', ['New', 'In Progress', 'On Hold – Awaiting Caller'].map((name) => [name, name]), state)}
      <p class="its10-timer${paused ? ' is-paused' : ''}" data-live="timer" aria-live="polite"><i class="${paused ? 'ri-pause-fill' : 'ri-play-fill'}" aria-hidden="true"></i> SLA timer is ${paused ? 'paused' : 'running'}.</p></div>`;
  },
  weak(blocks) {
    const which = its10Ui('weak', 'Rewritten');
    const item = blocks[23].ul[which === 'Weak' ? 0 : 1];
    const match = /Short description: “(.*?)”\. Description: “(.*)”\.?$/.exec(item);
    if (!match) return its10Blocks([blocks[23]]);
    return `<div class="its10-part">${its10Switch('weak', [['Weak', 'Weak'], ['Rewritten', 'Rewritten']], which)}
      ${its10Ticket(which === 'Weak' ? 'bad' : 'good', [['Short description', match[1]], ['Description', match[2]]])}</div>`;
  },
  eight(blocks) {
    const items = blocks[29].ul.map((item) => item.replace(/ \([^()]*\)$/, ''));
    return `<div class="its10-part">${its10Finder('eight', ITS10_EIGHT, blocks[27].ul, (i) => ITS10_EIGHT_LINE[i], (i) => items[i])}</div>`;
  },
  where() {
    const lines = [
      ['The command you ran and what it returned', 'Work note', 'Work notes contain evidence, commands, findings and handoff details.'],
      ['What the caller needs to do next, in plain words', 'Customer note', 'Customer notes are sent to the caller.'],
      ['The name of the server you restarted', 'Work note', 'Never put internal server names in a customer note.'],
    ];
    return `<div class="its10-part"><p class="its10-part-label">Where Does It Go?</p>${lines.map(([text, answer, why], i) => {
      const picked = its10Ui(`where${i}`);
      return `<div class="its10-sortline"><p>${esc(text)}</p>${its10Switch(`where${i}`, [['Work note', 'Work note'], ['Customer note', 'Customer note']], picked)}
        <p class="its10-verdict" data-live="where${i}" aria-live="polite">${picked === undefined ? '' : `<strong>${picked === answer ? 'Right.' : 'Not quite.'}</strong> ${esc(why)}`}</p></div>`;
    }).join('')}</div>`;
  },
  standard() {
    const meets = its10Ui('standard', 'meets') === 'meets';
    const rows = meets
      ? [['Reported', 'Yusuf says his Outlook calendar shows no meetings since 08:00.'], ['Tried', 'Checked his mailbox in the admin center: calendar sync was stuck. Restarted the sync.'], ['Result', 'Meetings show again in Outlook and Teams. Yusuf confirmed by phone.'], ['Next action', 'Resolve tomorrow morning after a follow-up check.']]
      : [['Work note', 'Fixed it.'], ['Reported', '—'], ['Tried', '—'], ['Result', '—']];
    return `<div class="its10-part">${its10Switch('standard', [['weak', 'Weak'], ['meets', 'Meets the Standard']], meets ? 'meets' : 'weak')}${its10Ticket(meets ? 'good' : 'bad', rows)}</div>`;
  },
  four(blocks) {
    return `<div class="its10-part">${its10Finder('four', ITS10_FOUR, ITS10_FOUR_LINES, (i) => i, (i) => blocks[7].ol[i])}</div>`;
  },
  groups(blocks) {
    return its10Explorer('groups', blocks[10].table, 'Click each group to see what it owns.', 'groups');
  },
  sort() {
    const items = [
      ['Outlook won’t send', 'Incident', 'An incident is something that used to work and now doesn’t.'],
      ['A new monitor', 'Request', 'A request asks for something new.'],
      ['Access to a shared mailbox', 'Request', 'A request asks for something new. In the simulator it opens as an RITM with a Requested for user and an Approval field.'],
    ];
    return `<div class="its10-part"><p class="its10-part-label">Try it: sort the examples from this page.</p>${items.map(([text, answer, why], i) => {
      const picked = its10Ui(`sort${i}`);
      return `<div class="its10-sortline"><p>${esc(text)}</p>${its10Switch(`sort${i}`, [['Incident', 'Incident'], ['Request', 'Request']], picked)}
        <p class="its10-verdict" data-live="sort${i}" aria-live="polite">${picked === undefined ? '' : `<strong>${picked === answer ? 'Right.' : 'Not quite.'}</strong> ${esc(why)}`}</p></div>`;
    }).join('')}</div>`;
  },
  walk() {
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
    const right = steps.map((step, i) => its10Ui(`walk${i}`) === String(step.answer));
    const stop = right.indexOf(false);
    const shown = stop < 0 ? steps : steps.slice(0, stop + 1);
    return `<div class="its10-part"><p class="its10-part-label">Try it: work two tickets the KB-first way.</p>
      <p class="its10-count">${stop < 0 ? steps.length : stop} of ${steps.length} steps done</p>
      ${shown.map((step, i) => {
    const picked = its10Ui(`walk${i}`);
    return `<div class="its10-walkstep${right[i] ? ' is-right' : ''}"><h3>${esc(step.name)}</h3>${step.ticket ? `<p><b>Ticket ${esc(step.ticket)}</b></p>` : ''}<p>${esc(step.story)}</p><p><b>${esc(step.q)}</b></p>
          <div class="its10-finds">${step.options.map(([label], c) => its10PartButton('set', `walk${i}`, c, picked === String(c), 'its10-find', esc(label), 'aria-pressed', right[i])).join('')}</div>
          <p class="its10-verdict" data-live="walk${i}" aria-live="polite">${picked === undefined ? '' : `<strong>${right[i] ? 'Right.' : 'Not quite.'}</strong> ${esc(step.options[Number(picked)][1])}`}</p></div>`;
  }).join('')}
      ${stop < 0 ? its10Ticket('good', [['KB draft', 'Sent for review'], ['Symptom', 'OneDrive shows “Sync pending” and never finishes.'], ['Cause', 'The user’s OneDrive storage is full.'], ['Fix or workaround', 'Move old files to the team site to free up space.'], ['Result', 'Sync finished in a few minutes.'], ['Owner', 'Messaging & Collaboration keeps this article current.']]) : ''}</div>`;
  },
};

/* -------------------------------------------------------------- Screen */

function its10PageBlocks(page, blocks) {
  return page.at.map((i) => {
    const swap = page.swap && page.swap[i];
    const after = page.after && page.after[i];
    return `${swap ? ITS10_PARTS[swap](blocks) : its10Blocks([blocks[i]])}${after ? ITS10_PARTS[after](blocks) : ''}`;
  }).join('');
}

// A wrong pick says why (never the right answer) and the student tries again. Not graded and not saved.
function its10PageCheck(reading, index) {
  const questions = its10PageQuestions(reading, index);
  const body = questions.map((check, q) => {
    const picks = its10PlayerPicks[`${reading}.${index}.${q}`] || [];
    const settled = picks.includes(check.answer);
    const last = picks[picks.length - 1];
    const options = check.options.map(([label], c) => {
      const picked = picks.includes(c);
      return `<button type="button" class="its01-choice${picked ? (c === check.answer ? ' is-answer' : ' is-wrong') : ''}" data-its10-pick="${q}.${c}" data-k="pick:${q}.${c}" aria-pressed="${picked}"${settled || picked ? ' aria-disabled="true"' : ''}><span>${ITS10_LETTERS[c]}</span> ${esc(label)}</button>`;
    }).join('');
    const feedback = last === undefined ? '' : `<p class="its01-check-result ${settled ? 'is-right' : 'is-wrong'}"><i class="${settled ? 'ri-check-line' : 'ri-close-line'}" aria-hidden="true"></i> <strong>${settled ? 'Correct.' : 'Not quite.'}</strong> ${esc(check.options[last][1])}</p>`;
    return `<div class="its10-question">
      ${questions.length > 1 ? `<p class="its10-question-num">Question ${q + 1} of ${questions.length}</p>` : ''}
      <p class="its01-check-prompt" id="its10-page-q${q}">${esc(check.q)}</p>
      <div class="its01-choices" role="group" aria-labelledby="its10-page-q${q}">${options}</div>
      <div data-live="pick${q}" aria-live="polite">${feedback}</div>
    </div>`;
  }).join('');
  return `<section class="its10-understand" aria-labelledby="its10-understand-title">
    <h3 id="its10-understand-title">Check Your Understanding</h3>
    ${body}
  </section>`;
}

function its10PlayerDone(reading, lesson) {
  const pages = ITS10_PLAYER[reading];
  const save = its10PlayerSaves[reading];
  const unsaved = !itsReadingDate(its10User, 'its-10', reading) && pages.every((_, i) => its10PageRight(reading, i));
  if (save === 'saving') return '<div class="its10-card its10-done" role="status" tabindex="-1" data-its10-done><p>Saving…</p></div>';
  if (save === 'failed' || unsaved) {
    return `<div class="its10-card its10-done" role="alert" tabindex="-1" data-its10-done><p>That didn’t save, so this lesson is not marked done yet. Try again.</p>
      <button type="button" class="its10-continue" data-its10-save-retry data-k="retry">Try Again</button></div>`;
  }
  // The last check must be right on this visit too: a revisit of a done reading shows no card until then.
  if (!itsReadingDate(its10User, 'its-10', reading) || !its10PageRight(reading, pages.length - 1)) return '';
  const next = ITS10_STEPS.find((step) => step.num === `2.${reading + 1}`);
  const all = pages.every((_, i) => its10PageRight(reading, i));
  const total = pages.reduce((sum, _, i) => sum + its10PageQuestions(reading, i).length, 0);
  return `<div class="its10-card its10-done" role="status" tabindex="-1" data-its10-done data-live="done">
    <span class="its10-done-pill">2.${reading} · Done</span>
    <h2>You Finished the Lesson</h2>
    <p>${all ? `All ${total} checks answered. ` : ''}This lesson now counts as done on Module 2 Home.</p>
    ${lesson.comingUp ? `<div class="its01-preview"><i class="ri-arrow-right-circle-line" aria-hidden="true"></i><span><strong>Coming up in your lab:</strong> ${esc(lesson.comingUp)}</span></div>` : ''}
    <button type="button" class="its10-continue" data-its10-next="${next.num}" data-k="next-step">Next: ${next.num} · ${esc(next.title)}</button>
  </div>`;
}

function its10PlayerHtml(program) {
  const { reading, page: index } = its10Player;
  const pages = ITS10_PLAYER[reading];
  const page = pages[index];
  const { lesson, blocks, first } = its10PlayerReading(reading);
  const step = ITS10_STEPS.find((entry) => entry.reading === reading);
  const done = Boolean(itsReadingDate(its10User, 'its-10', reading));
  const open = its10PageOpen(reading);
  const right = done ? pages.length : pages.filter((_, i) => its10PageRight(reading, i)).length;
  const title = (p) => p.title || its10PlayerReading(reading).blocks[p.h].h5;
  const last = index === pages.length - 1;
  const canGo = !last && (done || its10PageRight(reading, index));
  const rows = pages.map((p, i) => {
    const ticked = done || its10PageRight(reading, i);
    return `<li><button type="button" class="its10-toc-row${ticked ? ' is-done' : ''}" data-its10-page="${i}" data-k="page:${i}"${i === index ? ' aria-current="step"' : ''}${i > open ? ' disabled' : ''}><span class="its10-toc-mark" aria-hidden="true">${ticked ? '<i class="ri-check-line"></i>' : i + 1}</span><span>${esc(title(p))}</span>${ticked ? '<span class="its01-sr-only">, done</span>' : ''}</button></li>`;
  }).join('');
  return `<nav class="its10-crumbs" aria-label="Breadcrumb"><ol>
      <li><a href="#/portal">My Programs</a></li>
      <li><a href="#/program/${esc(program.slug)}">IT Help Desk</a></li>
      <li><a href="#/program/${esc(program.slug)}/module/2">Module 2</a></li>
      <li><span aria-current="page">${step.num}</span></li>
    </ol></nav>
    <section class="its10-header" aria-labelledby="its10-title"><div class="its10-header-top">
      <p class="its10-eyebrow">Learn It · Lesson ${step.num}</p>
      <h1 id="its10-title">${step.num} · ${esc(step.title)}</h1>
      <p class="its10-lede">${right} of ${pages.length} Complete</p>
    </div></section>
    <div class="its10-player">
      <nav class="its10-card its10-toc" aria-labelledby="its10-toc-title">
        <h2 id="its10-toc-title">In This Lesson</h2>
        <span class="its10-bar" aria-hidden="true"><span style="width:${Math.round((right / pages.length) * 100)}%"></span></span>
        <ol>${rows}</ol>
      </nav>
      <div class="its10-player-main">
        <article class="its10-card its10-page its01-lesson-body">
          <p class="its10-page-eyebrow">Page ${index + 1} of ${pages.length}</p>
          <h2 tabindex="-1" data-its10-page-title>${esc(title(page))}</h2>
          ${index === 0 && first ? `<h4>What You’ll Learn</h4><ul>${lesson.learn.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>` : ''}
          ${its10PageBlocks(page, blocks)}
          ${its10PageCheck(reading, index)}
        </article>
        <div class="its10-pager">
          <button type="button" class="its10-back" data-its10-page="${index - 1}" data-k="back"${index ? '' : ' disabled'}>Back</button>
          ${!last && !canGo ? '<p>Answer the check at the end of this page to go on.</p>' : ''}
          <button type="button" class="its10-continue" data-its10-page="${index + 1}" data-k="forward"${canGo ? '' : ' disabled'}>${last ? 'Last Page' : 'Next Page'}</button>
        </div>
        ${last ? its10PlayerDone(reading, lesson) : ''}
      </div>
    </div>`;
}

/* ------------------------------------------------------------- Actions */

// Redraws the player in place. Focus stays on the control that was used, and
// the part's live region is refilled so it is announced.
function its10PlayerDraw(focusKey, livePart) {
  const main = document.querySelector('.its10-shell [data-its10-main]');
  if (!main || !its10Player || !its10User) return;
  // A redraw nobody clicked for (the save finishing) keeps focus where it was.
  const held = main.contains(document.activeElement);
  const key = focusKey || (held && (document.activeElement.dataset || {}).k);
  main.innerHTML = its10PlayerHtml(PROGRAMS.find((program) => program.slug === 'it-support'));
  const control = (key && main.querySelector(`[data-k="${key}"]`))
    || ((key || held) && (main.querySelector('[data-its10-done]') || main.querySelector('[data-its10-page-title]')));
  if (control) control.focus({ preventScroll: true });
  if (!livePart) return;
  main.querySelectorAll(`[data-live="${livePart}"]`).forEach((live) => {
    const html = live.innerHTML;
    live.innerHTML = '';
    setTimeout(() => { live.innerHTML = html; }, 100);
  });
}

function its10PlayerFocusTitle() {
  const title = document.querySelector('.its10-shell [data-its10-page-title]');
  if (!title) return;
  // The redraw may have focused it without scrolling, and focusing it again does nothing.
  title.blur();
  title.focus({ preventScroll: false });
}

// Opens a reading at its first page, or (null) goes back to Module 2 Home.
async function its10PlayerShow(reading) {
  if (reading) {
    const page = its10Recall(reading);
    its10Player = { reading, page };
    its10PlayerUi = {};
    its10Push(reading, 0, page);
  } else {
    const entry = its10Entry();
    its10Player = null;
    // Leave the lesson's history entries too, so Back doesn't reopen it.
    if (entry && history.go) { its10Unwinding = true; history.go(-(entry.page + 1)); }
  }
  await its10Rerender();
  if (typeof window.scrollTo === 'function') window.scrollTo(0, 0);
  if (reading) its10PlayerFocusTitle();
}

function its10PlayerSave(reading) {
  const user = its10User;
  if (!user || its10PlayerSaves[reading] === 'saving' || itsReadingDate(user, 'its-10', reading)) return;
  if (!ITS10_PLAYER[reading].every((_, i) => its10PageRight(reading, i))) return;
  its10PlayerSaves[reading] = 'saving';
  itsReadingSet(user, 'its-10', reading, true, (ok) => {
    // Another student may have signed in on this tab while the save ran.
    if (!its10User || its10User.userId !== user.userId) return;
    if (ok) { delete its10PlayerSaves[reading]; its10Keep(reading); }
    else its10PlayerSaves[reading] = 'failed';
    // Another reading may be open by now: leave it alone.
    if (!its10Player) its10RefreshHome();
    else if (its10Player.reading === reading) its10PlayerDraw(undefined, 'done');
  });
}

function its10PlayerPick(question, choice) {
  const { reading, page } = its10Player;
  const check = its10PageQuestions(reading, page)[question];
  const key = `${reading}.${page}.${question}`;
  const picks = its10PlayerPicks[key] || [];
  if (picks.includes(check.answer) || picks.includes(choice)) return;
  its10PlayerPicks[key] = picks.concat(choice);
  its10Keep(reading);
  if (page === ITS10_PLAYER[reading].length - 1) its10PlayerSave(reading);
  its10PlayerDraw(`pick:${question}.${choice}`, `pick${question}`);
}

function its10PlayerGo(page) {
  const { reading, page: from } = its10Player;
  // An earlier page is already in the browser's history: go back to it.
  const entry = its10Entry();
  if (page < from && entry && entry.reading === reading && entry.page === from && history.go) { history.go(page - from); return; }
  if (page > from) its10Push(reading, from + 1, page);
  its10Player.page = page;
  its10Keep(reading);
  its10PlayerDraw();
  its10PlayerFocusTitle();
}

// The player's clicks. True when the click was one of them.
function its10PlayerClick(event) {
  if (!its10Player) return false;
  const hit = (selector) => event.target.closest(selector);
  // Module Home and the breadcrumb's Module 2 point at the page already open.
  if (hit('a[href="#/program/it-support/module/2"]:not([data-its10-go])')) {
    event.preventDefault();
    its10PlayerShow(null);
    return true;
  }
  const next = hit('[data-its10-next]');
  if (next) {
    const step = ITS10_STEPS.find((entry) => entry.num === next.dataset.its10Next);
    if (step.reading) its10PlayerShow(step.reading);
    else if (ITS10_SCREENS[step.target]) its10PlayerShow(null).then(() => its10ScreenShow(ITS10_SCREENS[step.target]));
    else {
      its10PlayerShow(null).then(() => {
        const target = document.getElementById(step.target);
        if (!target) return;
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
        target.scrollIntoView();
      });
    }
    return true;
  }
  const move = hit('[data-its10-page]');
  if (move) {
    const page = Number(move.dataset.its10Page);
    if (!move.disabled && page >= 0 && page < ITS10_PLAYER[its10Player.reading].length) its10PlayerGo(page);
    return true;
  }
  const pick = hit('[data-its10-pick]');
  if (pick) {
    its10PlayerPick(...pick.dataset.its10Pick.split('.').map(Number));
    return true;
  }
  if (hit('[data-its10-save-retry]')) {
    delete its10PlayerSaves[its10Player.reading];
    its10PlayerSave(its10Player.reading);
    its10PlayerDraw('retry');
    return true;
  }
  const part = hit('[data-its10-set], [data-its10-add]');
  if (part) {
    // A step already answered right stays answered.
    if (part.closest('.its10-walkstep.is-right')) return true;
    const key = part.dataset.its10Set || part.dataset.its10Add;
    const { value } = part.dataset;
    if (part.dataset.its10Set) its10PlayerUi[key] = value;
    else {
      its10PlayerUi[key] = [...new Set([...its10Seen(key), value])];
      its10PlayerUi[`${key}-current`] = value;
    }
    // The three ticket-card switches announce the card itself.
    its10PlayerDraw(part.dataset.k, ['convert', 'weak', 'standard'].includes(key) ? 'ticket' : key);
    return true;
  }
  return false;
}

if (typeof window !== 'undefined' && window.addEventListener) {
  // Sign Out, the idle timeout and an expired login all end in SIGNED_OUT.
  if (typeof mntSupabase !== 'undefined' && mntSupabase.auth && typeof mntSupabase.auth.onAuthStateChange === 'function') {
    mntSupabase.auth.onAuthStateChange((event) => { if (event === 'SIGNED_OUT') its10PlayerForget(); });
  }
  window.addEventListener('popstate', its10PlayerPop);
  // Leaving the module closes the reading, so coming back starts on Home.
  window.addEventListener('hashchange', () => {
    if (window.location.hash !== '#/program/it-support/module/2') its10Player = null;
  });
}
