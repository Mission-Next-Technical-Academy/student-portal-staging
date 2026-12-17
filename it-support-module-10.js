/* Module 2 (key its-10) — IT Help Desk & Career Accelerator ('it-support').
 * Fictional org, tickets, and policy text; no real systems are involved.
 *
 * This file holds the Learn It content and the code that draws it:
 *   - Lesson 2.1: Reading 2.1, a ticket's fields and states, with the fields
 *     table, the states line and a diagram of the states.
 *   - Lesson 2.2: Reading 2.2 (Impact, Urgency, Priority and SLAs, with the
 *     matrix table, the SLA table and a diagram) and Reading 2.3 (writing for
 *     two audiences, assignment groups, the knowledge base, with a diagram).
 *   - The knowledge check: five questions with a "why" line for a right
 *     answer and an "if wrong" line for each wrong one. A program check, not
 *     an A+ objective; it is not graded.
 *
 * The readings are shown one page at a time by it-support-module-10-player.js.
 *
 * Block types (its10Blocks): h (sub-heading), h5 (a smaller heading under
 * it), p, ul, ol, note ({ title, text }), table ({ caption, head, rows }) and
 * diagram (a key of ITS10_DIAGRAMS). In p, ul and ol text, **...** is
 * emphasized. bin/its-curriculum-check.js reads each lesson's title and
 * minutes from this file: they must match portal/data.js.
 */

const ITS10_LESSONS = [
  {
    id: 'its-10-lesson-01', number: '2.1', icon: 'ri-file-list-2-line',
    title: 'Anatomy of a Ticket: Fields, Categories & Status', minutes: 90,
    learn: [
      'Fill in every field of an incident ticket and say what each field is for',
      'Tell an incident (something broken) from a request (something new)',
      'Name each ticket state, say whose move it is, and say when the SLA clock pauses',
    ],
    blocks: [
      { h: 'Reading 1 · A Ticket’s Life in ServiceNow' },
      { p: 'A ticket is the official record of one problem or request. If it isn’t in the ticket, it didn’t happen.' },
      { p: 'A broken thing is an **incident** (an INC number). A request for something new is a **requested item** (RITM) from the Service Catalog, and it often needs an approval.' },
      { p: 'Logging a request as an incident skips the approval and skews reports. If a request was logged as an incident, use **Convert to Request** to fix it.' },
      { h5: 'The Fields You Fill In' },
      { p: 'Every ticket you work has these fields. Fill in each one.' },
      { table: {
        caption: 'Incident Form Fields You Fill In on Every Ticket',
        head: ['Field', 'What it means', 'Rule in this course'],
        rows: [
          ['Number', 'Auto-generated ID, e.g. INC0010231', 'Quote it in every customer message'],
          ['Caller', 'The person reporting the issue', 'Confirm it matches the person you verified'],
          ['Category / Subcategory', 'What kind of problem it is (Hardware > Monitor)', 'Pick the symptom’s category, then correct it once you know the cause'],
          ['Configuration item (CI)', 'The device or service affected (NS-LT-0122, Outlook)', 'Always set it; it links the ticket to the asset'],
          ['Contact type', 'Phone, Email, Self-service, Walk-in, Chat', 'Match how the user reached you'],
          ['Impact', 'How much of the business is affected: 1 High, 2 Medium, 3 Low', 'See the Priority Matrix in Lesson 2.2'],
          ['Urgency', 'How soon the business needs it fixed: 1 High, 2 Medium, 3 Low', 'See the Priority Matrix in Lesson 2.2'],
          ['Priority', 'Calculated from Impact × Urgency (you don’t type it)', 'Re-check it whenever the facts change'],
          ['Assignment group / Assigned to', 'The team and person who own it now', 'Never leave an open ticket unowned'],
          ['Short description', 'One line a stranger can scan', 'Symptom + who/what + where: “Outlook can’t send – 1 user – Sales”'],
          ['Work notes', 'Internal only. Seen by IT staff, never by the caller', 'Technical detail, evidence, commands run, handoff notes'],
          ['Customer notes (Additional comments in ServiceNow)', 'External. Sent to the caller', 'Plain language, no jargon, no internal names or passwords'],
          ['Resolution code / Resolution notes', 'Why and how it was closed', 'Required before the state can be set to Resolved'],
        ],
      } },
      { h5: 'States: Whose Move Is It?' },
      { p: 'Every ticket moves through states, and each state says whose move it is. A ticket also has an SLA clock, a time limit for the ticket that Lesson 2.2 explains.' },
      { p: 'Incident states: New → In Progress → On Hold (reason: Awaiting Caller, Awaiting Change, Awaiting Problem or Awaiting Vendor) → Resolved → Closed.' },
      { ul: [
        '**Canceled** is for duplicates or tickets opened by mistake.',
        'In this course, **Resolved** means the fix is done and confirmed, or the no-response policy in Lesson 2.2 has run its course.',
        'The ticket auto-closes after 3 business days unless the caller reopens it.',
      ] },
      { ul: [
        'On Hold – Awaiting Caller means you’re waiting on the user, and the SLA clock pauses.',
        'In Progress with no update for two days means someone dropped it.',
        'An open ticket always has an owner (Assigned to).',
        'If the caller replies “still broken” to a Resolved ticket, it goes back to In Progress (reopened). You don’t open a new ticket.',
      ] },
      { note: { title: 'Escalated in the Simulator', text: 'The simulator shows Escalated for a ticket you hand to another group. In real ServiceNow the ticket stays In Progress under the new assignment group.' } },
      { diagram: 'states' },
    ],
    comingUp: 'Set the category, the configuration item and the contact type, and move tickets through their states in the guided queue shift (Lab 2.5).',
  },
  {
    id: 'its-10-lesson-02', number: '2.2', icon: 'ri-alarm-warning-line',
    title: 'Impact, Urgency, Priority & SLAs', minutes: 120,
    learn: [
      'Find a ticket’s priority from the Impact × Urgency matrix, and read its SLA targets',
      'Write a work note (Reported · Tried · Result) and a customer note for the right audience',
      'Choose the right assignment group, tell an incident from a request, and attach or draft a KB article',
    ],
    blocks: [
      { h: 'Reading 2 · Impact, Urgency, Priority and SLAs' },
      { ul: [
        'The **impact** of a ticket is how much of the business is affected: one person, a team, a site.',
        'The **urgency** is how soon the business needs it fixed: a deadline in an hour, or next week.',
        'ServiceNow works out the **priority** from the two, using the matrix on the next page.',
      ] },
      { p: 'Priority never comes from how loud the caller is.' },
      { p: 'Watch for two traps:' },
      { ul: [
        '**Understated urgency.** “Whenever you get a minute: none of the tills in the store can take card payments.” The words are calm. The business is still affected.',
        '**Overstated urgency.** “EMERGENCY!!! My desktop wallpaper changed by itself.” The words are loud. Loud words don’t raise the impact.',
      ] },
      { p: 'In both cases, ask how many people are affected and how soon, then use the matrix.' },
      { table: {
        caption: 'Priority Matrix (ServiceNow’s Default Impact × Urgency Lookup)',
        head: ['Impact ↓ / Urgency →', '1 – High', '2 – Medium', '3 – Low'],
        rows: [
          ['1 – High (a site, a department, or a critical service)', 'P1 Critical', 'P2 High', 'P3 Moderate'],
          ['2 – Medium (a team, or one VIP or critical role)', 'P2 High', 'P3 Moderate', 'P4 Low'],
          ['3 – Low (one person, workaround exists)', 'P3 Moderate', 'P4 Low', 'P5 Planning'],
        ],
      } },
      { p: 'An **SLA** (Service Level Agreement) sets how fast the desk must respond and resolve each priority. These are Northstar’s targets, used in every simulation.' },
      { table: {
        caption: 'Northstar SLA Targets',
        head: ['Priority', 'Respond within', 'Resolve within', 'Who must be told'],
        rows: [
          ['P1 Critical', '15 minutes', '4 hours', 'Service Desk lead immediately; Major Incident process'],
          ['P2 High', '30 minutes', '8 hours', 'Team lead if 50% of SLA used with no plan'],
          ['P3 Moderate', '4 business hours', '2 business days', '—'],
          ['P4 Low', '1 business day', '5 business days', '—'],
          ['P5 Planning', '2 business days', 'By agreement', '—'],
        ],
      } },
      { p: 'SLA timers pause while a ticket is On Hold – Awaiting Caller and keep running in every other open state.' },
      { p: 'Work the queue by priority, then by SLA time left, not by arrival order. When an SLA is at risk, tell your lead before it breaches.' },
      { p: 'If a caller doesn’t answer while the ticket is On Hold, Northstar policy is three contact attempts over three business days. Then resolve the ticket with the code **No response from caller** and tell them they can reopen it.' },
      { h5: 'SLA Rules for the Simulator' },
      { ul: [
        'Before triage, SLA due shows “Not set”. Once you set Impact and Urgency, the SLA is timed from the ticket’s Created time.',
        'The respond target is met when the desk takes the next move on the ticket: Assign to me, assignment to another group, Convert to Request, or linking it to a parent ticket.',
        'After that, the SLA bar counts down to the Resolve target. A linked ticket keeps a resolve clock of its own.',
        'Time spent in Resolved doesn’t count. A reopened ticket carries on from where its resolve clock stopped.',
        'A request (RITM) shows no SLA bar in this module. The Northstar table covers incidents.',
        'The clock in the guided lab and in the practice tickets is fixed. It moves only with “Next day”.',
        'In the practice tickets, “Next day” unlocks once the second contact attempt is logged on the caller who never answers, and the other two tickets are converted, resolved or escalated. Until then the control says what is still open today.',
      ] },
      { note: { title: 'Side Note', text: 'The matrix, SLA targets, pause rules and resolution codes are all set by each company, and the labels you see on the job may differ. Some of the simulator rules above are course simplifications.' } },
      { diagram: 'matrix' },
      { h5: 'Writing a Reason for a Priority' },
      { p: 'When you set Impact and Urgency, write one sentence that gives the reason for each. The next technician and your lead can then check your choice.' },
      { ul: [
        '**Example.** The booking screen for the training room shows a blank calendar, and a class of twelve starts in 20 minutes.',
        '**Reason.** “Impact 2: one team (the trainers) is affected, and nobody else is. Urgency 1: the class starts in 20 minutes. Priority P2.”',
      ] },
      { h5: 'Linking Related Tickets (Parent and Child)' },
      { ul: [
        'When two or more tickets describe one outage, link them so one team works the cause once.',
        'The **parent** is the ticket that best describes the whole outage: usually the clearest or widest report. Every other ticket about it becomes a **child**.',
        'To link: open the child, go to Related tickets, choose the parent and click Link.',
        'Linking doesn’t change a ticket’s priority. Set the child’s Impact and Urgency from the facts, the same way you set the parent’s.',
        'After you link it, rewrite the weak child ticket so anyone can act on it without calling the user back.',
      ] },
      { h5: 'Rewriting a Weak Ticket' },
      { p: 'A weak ticket leaves out who, what, where and since when. Ask the caller, then rewrite it so a stranger can act on it. A good rewrite answers 8 things:' },
      { ol: [
        '**Who:** the user’s name and department.',
        '**Where:** the location.',
        '**What:** the device or service, and the exact symptom or error.',
        '**Since when:** the time it started.',
        '**Who else is affected.**',
        '**Business impact:** what can’t get done, and any deadline.',
        '**What was already tried,** and the result.',
        '**The parent ticket’s number,** if it is linked.',
      ] },
      { ul: [
        '**Weak.** Short description: “email broken”. Description: “it won’t work”.',
        '**Rewritten.** Short description: “Outlook can’t send – 1 user – Sales”. Description: “Noor Aziz (Sales) can’t send email in Outlook since 09:10. Receiving works. Restarting Outlook didn’t help. Noor has a customer quote to send by noon.”',
      ] },
      { p: '**Worked example: a linked child ticket.** Two Finance tickets describe one shared-drive outage.' },
      { ul: [
        'Dana Whitlock’s report is the clearest, so INC0021846 is the parent: “Finance shared drive (F:) unavailable – whole Finance team – since 08:30”.',
        'Hana Voss’s ticket is the weak child.',
        '**Weak child.** Short description: “can’t open files”. Description: “files won’t open, please help”.',
      ] },
      { p: '**Rewritten child.** Short description: “Finance shared drive (F:) won’t open – Finance team – linked to INC0021846”. The description:' },
      { ul: [
        '“Hana Voss (Finance, 2nd floor) gets ‘The network path was not found’ when she opens the Finance shared drive (F:) on her laptop.”',
        '“It started at 08:30.”',
        '“Dana Whitlock and at least two other Finance colleagues see the same error.”',
        '“Finance can’t reach the month-end files, and the report is due to the controller at 15:00.”',
        '“Hana restarted her laptop and reconnected to the network, with no change. Her local files and email work.”',
        '“This ticket is linked to parent INC0021846.”',
      ] },
      { p: 'Check the rewrite against the 8 parts:' },
      { ul: [
        'Hana and Finance (who)',
        'the 2nd floor (where)',
        'the F: drive and its exact error (what)',
        '08:30 (since when)',
        'Dana and at least two colleagues (who else)',
        'the 15:00 report (business impact)',
        'the restart and reconnect (tried)',
        'INC0021846 (parent)',
      ] },
      { p: 'This example is for reading only: it is not a ticket in the simulator. Write all 8 every time.' },
      { h: 'Reading 3 · Writing for Two Audiences, and Using the Knowledge Base' },
      { ul: [
        '**Work notes** are internal. They contain evidence, commands, findings and handoff details for the next technician.',
        '**Customer notes** (Additional comments in ServiceNow) are external and are sent to the caller.',
      ] },
      { p: 'Never put internal server names, other users’ details or anything security-sensitive in a customer note.' },
      { h5: 'The Northstar Ticket Note Standard' },
      { p: 'Every work note has three parts:' },
      { ul: [
        '**Reported** (what the user said, in their words)',
        '**Tried** (what you checked and did, with evidence)',
        '**Result** (what happened and how you confirmed it)',
      ] },
      { p: 'When the ticket stays open or goes to another team, add **Next action** (who does what next, and by when). “Fixed it” is not a note.' },
      { p: 'Every customer note has four parts:' },
      { ol: [
        'Greet the customer by name.',
        'State what happened, in plain words.',
        'State what they need to do, if anything.',
        'Tell them what happens next.',
      ] },
      { h5: 'Who Owns What: Assignment Groups' },
      { p: 'The Assignment group field sends the ticket to the team that owns that kind of work.' },
      { table: {
        caption: 'Assignment Groups at Northstar',
        head: ['Group', 'Owns'],
        rows: [
          ['Service Desk (Tier 1)', 'Intake, triage, password/unlock, known fixes, user communication'],
          ['Desktop Support (Tier 2)', 'Hands-on hardware, imaging, device-wide software installs, complex endpoint issues'],
          ['Network Operations', 'Switches, Wi-Fi infrastructure, firewalls, VPN concentrators, ISP circuits'],
          ['Server & Identity', 'Servers, AD design, Group Policy, DNS/DHCP servers'],
          ['Messaging & Collaboration', 'Exchange Online, Teams, SharePoint, M365 licensing policy'],
          ['Security Operations (SOC)', 'Phishing, malware, suspicious sign-ins, any suspected compromise'],
          ['Facilities', 'Power, HVAC, building access'],
        ],
      } },
      { h5: 'Incident or Request?' },
      { ul: [
        'An incident is something that used to work and now doesn’t (Outlook won’t send).',
        'A request asks for something new (a new monitor, access to a shared mailbox).',
        'In the simulator, a request is opened as an RITM with a Requested for user and an Approval field.',
      ] },
      { h5: 'Using the Knowledge Base' },
      { ul: [
        'Search the KB before you solve, using symptom words and exact error codes.',
        'When an article helps, use Attach Knowledge on the incident.',
        'When you fix something new, submit a KB draft for review.',
      ] },
      { p: 'A KB draft has five parts:' },
      { ul: [
        '**Symptom** (what the user sees, with the exact error)',
        '**Cause** (what you found)',
        '**Fix or workaround** (what you did, or what works until it’s fixed)',
        '**Result** (whether it worked)',
        '**Owner** (who fixes it or keeps the article current)',
      ] },
      { p: 'Link related tickets, so a pattern is visible to everyone.' },
      { diagram: 'audiences' },
    ],
    comingUp: 'Work a practice queue in the IT Service Desk simulator (Lab 2.5, the guided queue shift): set Impact and Urgency, convert a request, write for both audiences, and attach and draft KB articles.',
  },
];

/* ------------------------------------------------------------ Diagrams */

/* Each diagram is drawn as inline SVG from the data below: a wide layout and
 * a narrow (phone) one, switched by a container query in the stylesheet. The
 * shared look comes from the its01-dg-* classes; the priority colours of the
 * matrix come from the its10-dg-* classes. Colours follow the page's theme
 * variables. */
const ITS10_DIAGRAMS = {
  states: {
    title: 'A Ticket’s States: Each One Says Whose Move It Is',
    caption: 'Read the state to see whose move it is. The SLA clock pauses only in On Hold – Awaiting Caller.',
    boxes: [
      { title: 'New', text: 'Nobody owns it yet' },
      { title: 'In Progress', text: 'You own it and you’re working it' },
      { title: 'Resolved', text: 'Fixed and confirmed, or the no-response policy ran its course' },
      { title: 'Closed', text: 'Closes by itself after 3 business days with no reply' },
    ],
    hold: {
      title: 'On Hold',
      text: 'Waiting on someone else. Always pick a reason',
      reasons: ['Awaiting Caller', 'Awaiting Change', 'Awaiting Problem', 'Awaiting Vendor'],
      pause: 'The SLA clock pauses only here',
    },
    reopen: 'Caller replies “still broken”: reopen it, don’t open a new ticket',
  },
  matrix: {
    title: 'Priority Comes From Impact × Urgency, Never From How Loud the Caller Is',
    caption: 'Find the row for Impact and the column for Urgency. The cell is the priority.',
    corner: 'Impact ↓ / Urgency →',
    legend: 'Urgency: 1 High · 2 Medium · 3 Low',
    cols: ['Urgency 1 · High', 'Urgency 2 · Medium', 'Urgency 3 · Low'],
    rows: [
      { title: 'Impact 1 · High', text: 'a site, a department or a critical service', cells: ['P1 Critical', 'P2 High', 'P3 Moderate'] },
      { title: 'Impact 2 · Medium', text: 'a team, or one VIP or critical role', cells: ['P2 High', 'P3 Moderate', 'P4 Low'] },
      { title: 'Impact 3 · Low', text: 'one person, a workaround exists', cells: ['P3 Moderate', 'P4 Low', 'P5 Planning'] },
    ],
    strip: [
      'P1 · respond 15 min · resolve 4 h',
      'P2 · 30 min · 8 h',
      'P3 · 4 business hours · 2 business days',
      'P4 · 1 business day · 5 business days',
      'P5 · 2 business days · by agreement',
    ],
  },
  audiences: {
    title: 'One Ticket, Two Audiences',
    caption: 'The work note is for the next technician. The customer note is for the user. Both belong on the same ticket.',
    cards: [
      { title: 'Work notes', sub: 'Internal: IT staff only', lines: ['Reported · Tried · Result (+ Next action)', 'Evidence, exact errors, device names, what you ruled out'] },
      { title: 'Customer notes', sub: 'External: sent to the caller', lines: ['Greet the customer by name. Plain words: what happened, what they need to do, what happens next', 'No internal server names, other users’ details or security detail'] },
    ],
    steps: [
      { title: 'Search the KB first' },
      { title: 'Attach Knowledge when an article helps' },
      { title: 'Fixed something new? Create a KB draft for review' },
    ],
  },
};

// Every word a diagram shows, in reading order: the screen-reader description.
function its10DiagramWords(key) {
  const d = ITS10_DIAGRAMS[key];
  if (key === 'states') {
    const [a, b, c, e] = d.boxes.map((x) => `${x.title}: ${x.text}`);
    return `${a}. Then ${b}. Then ${c}. Then ${e}. Under In Progress, joined by a two-way arrow: ${d.hold.title}: ${d.hold.text}. ${d.hold.reasons.join(' · ')}. Awaiting Caller is highlighted: ${d.hold.pause}. A curved arrow from Resolved back to In Progress: ${d.reopen}.`;
  }
  if (key === 'matrix') {
    const rows = d.rows.map((r) => `${r.title} (${r.text}): ${r.cells.map((cell, i) => `${d.cols[i]} gives ${cell}`).join('; ')}`).join('. ');
    return `${d.corner}. ${rows}. Targets under the grid: ${d.strip.join('; ')}.`;
  }
  const cards = d.cards.map((c) => `${c.title}, ${c.sub}: ${c.lines.join('; ')}`).join('. ');
  return `${cards}. Under both: ${d.steps.map((s) => s.title).join(', then ')}.`;
}

// Splits text into lines of at most max characters, at word breaks.
function its10Wrap(text, max) {
  const lines = [];
  let line = '';
  String(text).split(/\s+/).forEach((word) => {
    if (line && (line.length + 1 + word.length) > max) { lines.push(line); line = word; } else line = line ? `${line} ${word}` : word;
  });
  if (line) lines.push(line);
  return lines;
}

// Text sizes in diagram units, by layout. The wide layout draws about 1:1 at
// 1,280 px and wider, so its text is 16 px or more there (the CSS matches);
// the narrow (phone) layout keeps its smaller sizes.
const ITS10_DG = {
  wide: { pad: 12, title: 17, text: 16, lh: 22, llh: 20, charW: 0.56 },
  narrow: { pad: 12, title: 15, text: 13, lh: 18, llh: 16, charW: 0.56 },
};

// One box's wrapped lines: [{ text, cls }], laid out for width w.
function its10BoxLines(box, w, g) {
  const inner = w - g.pad * 2;
  const titleMax = Math.max(8, Math.floor(inner / (g.title * g.charW)));
  const textMax = Math.max(8, Math.floor(inner / (g.text * g.charW)));
  const out = [];
  its10Wrap(box.title, titleMax).forEach((text) => out.push({ text, cls: 'its01-dg-title' }));
  if (box.sub) its10Wrap(box.sub, textMax).forEach((text) => out.push({ text, cls: 'its01-dg-sub' }));
  (box.lines || []).forEach((item) => {
    its10Wrap(item, textMax).forEach((text) => out.push({ text, cls: 'its01-dg-text' }));
  });
  if (box.text) its10Wrap(box.text, textMax).forEach((text) => out.push({ text, cls: 'its01-dg-text' }));
  return out;
}
function its10BoxHeight(box, w, g) {
  return g.pad * 2 + its10BoxLines(box, w, g).length * g.lh + 4;
}
function its10Box(box, x, y, w, h, g) {
  const text = its10BoxLines(box, w, g).map((line, i) => `<text class="${line.cls}" x="${x + g.pad}" y="${y + g.pad + g.title - 1 + i * g.lh}">${esc(line.text)}</text>`).join('');
  return `<rect class="its01-dg-box${box.hl ? ' its01-dg-hl' : ''}" x="${x}" y="${y}" width="${w}" height="${h}" rx="10"/>${text}`;
}
function its10Arrow(x1, y1, x2, y2, id, hl, both) {
  const ref = `url(#${id}${hl ? '-hl' : ''})`;
  return `<line class="its01-dg-line${hl ? ' its01-dg-line-hl' : ''}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-end="${ref}"${both ? ` marker-start="${ref}"` : ''}/>`;
}
function its10Label(text, x, y, anchor, hl, max, g) {
  return its10Wrap(text, max).map((line, i) => `<text class="its01-dg-label${hl ? ' its01-dg-label-hl' : ''}" x="${x}" y="${y + i * g.llh}" text-anchor="${anchor}">${esc(line)}</text>`).join('');
}
function its10Markers(id) {
  const marker = (suffix, cls) => `<marker id="${id}${suffix}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="${cls}" d="M0,0 L10,5 L0,10 z"/></marker>`;
  return `<defs>${marker('', 'its01-dg-head')}${marker('-hl', 'its01-dg-head its01-dg-head-hl')}</defs>`;
}
function its10Svg(key, layout, width, height, body) {
  const d = ITS10_DIAGRAMS[key];
  return `<svg class="its01-dg-${layout}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(d.title)}" aria-describedby="its10-dg-${key}-desc" focusable="false">${body}</svg>`;
}

function its10StatesSvg(layout) {
  const d = ITS10_DIAGRAMS.states;
  const hold = d.hold;
  const id = `its10-dg-states-${layout}-arrow`;
  let body = its10Markers(id);
  const g = ITS10_DG[layout];

  if (layout === 'wide') {
    const w = 172, gap = 24, width = 4 * w + 3 * gap;
    const h = Math.max(...d.boxes.map((b) => its10BoxHeight(b, w, g)));
    const labelMax = 44;
    const labelLines = its10Wrap(d.reopen, labelMax).length;
    const top = 16 + labelLines * g.llh + 8 + 42;
    const c = (i) => i * (w + gap) + w / 2;
    d.boxes.forEach((b, i) => {
      const x = i * (w + gap);
      body += its10Box(b, x, top, w, h, g);
      if (i) body += its10Arrow(x - gap + 4, top + h / 2, x - 4, top + h / 2, id);
    });
    // The reopen loop: from Resolved's top, over, and down into In Progress.
    body += `<path class="its01-dg-line its01-dg-line-hl" d="M${c(2)},${top - 3} C${c(2)},${top - 56} ${c(1)},${top - 56} ${c(1)},${top - 5}" marker-end="url(#${id}-hl)"/>`;
    body += its10Label(d.reopen, (c(1) + c(2)) / 2, 16, 'middle', true, labelMax, g);
    // On Hold, under In Progress, joined by a two-way arrow.
    const hy = top + h + 46;
    body += its10Arrow(c(1), top + h + 3, c(1), hy - 3, id, false, true);
    const textLines = its10Wrap(hold.text, 75);
    const chipTop = hy + 50 + (textLines.length - 1) * g.lh + 14;
    const chipH = 34;
    const labelY = chipTop + chipH + 22;
    const bh = labelY + 12 - hy;
    body += `<rect class="its01-dg-box" x="0" y="${hy}" width="${width}" height="${bh}" rx="10"/>`;
    body += `<text class="its01-dg-title" x="${g.pad}" y="${hy + 28}">${esc(hold.title)}</text>`;
    body += textLines.map((line, i) => `<text class="its01-dg-text" x="${g.pad}" y="${hy + 50 + i * g.lh}">${esc(line)}</text>`).join('');
    hold.reasons.forEach((reason, i) => {
      const cx = 12 + i * 184;
      body += `<rect class="its01-dg-box${i === 0 ? ' its01-dg-hl' : ''}" x="${cx}" y="${chipTop}" width="176" height="${chipH}" rx="8"/>`;
      body += `<text class="${i === 0 ? 'its01-dg-sub' : 'its01-dg-text'}" x="${cx + 88}" y="${chipTop + 23}" text-anchor="middle">${esc(reason)}</text>`;
    });
    body += its10Label(hold.pause, 12, labelY, 'start', true, 60, g);
    return its10Svg('states', layout, width, hy + bh + 4, body);
  }

  // Narrow: one column. The reopen loop runs down the left edge, and the
  // In Progress to Resolved arrow down the right edge, past the On Hold box.
  const width = 320, x = 24, w = 272, gap = 30;
  const cx = x + w / 2;
  let y = 4;
  const tops = [], heights = [];
  [0, 1].forEach((i) => {
    if (i) { body += its10Arrow(cx, y + 3, cx, y + gap - 3, id); y += gap; }
    const h = its10BoxHeight(d.boxes[i], w, g);
    tops[i] = y; heights[i] = h;
    body += its10Box(d.boxes[i], x, y, w, h, g);
    y += h;
  });
  body += its10Arrow(cx, y + 3, cx, y + gap - 3, id, false, true);
  y += gap;
  const textLines = its10Wrap(hold.text, 34);
  const chipTop = y + 46 + (textLines.length - 1) * 18 + 14;
  const chipH = 26;
  const labelY = chipTop + chipH + 16;
  const restTop = labelY + 10;
  const bottom = restTop + 3 * (chipH + 6) - 6 + 12;
  body += `<rect class="its01-dg-box" x="${x}" y="${y}" width="${w}" height="${bottom - y}" rx="10"/>`;
  body += `<text class="its01-dg-title" x="${x + g.pad}" y="${y + 26}">${esc(hold.title)}</text>`;
  body += textLines.map((line, i) => `<text class="its01-dg-text" x="${x + g.pad}" y="${y + 46 + i * 18}">${esc(line)}</text>`).join('');
  hold.reasons.forEach((reason, i) => {
    const chipY = i === 0 ? chipTop : restTop + (i - 1) * (chipH + 6);
    body += `<rect class="its01-dg-box${i === 0 ? ' its01-dg-hl' : ''}" x="${x + 12}" y="${chipY}" width="${w - 24}" height="${chipH}" rx="8"/>`;
    body += `<text class="${i === 0 ? 'its01-dg-sub' : 'its01-dg-text'}" x="${cx}" y="${chipY + 18}" text-anchor="middle">${esc(reason)}</text>`;
  });
  body += its10Label(hold.pause, cx, labelY, 'middle', true, 40, g);
  y = bottom;
  // Room between On Hold and Resolved for the reopen label.
  const reopenLines = its10Wrap(d.reopen, 30);
  body += its10Label(d.reopen, 160, y + 24, 'middle', true, 30, g);
  y += 24 + reopenLines.length * g.llh + 6;
  const resolvedH = its10BoxHeight(d.boxes[2], w, g);
  tops[2] = y; heights[2] = resolvedH;
  body += its10Box(d.boxes[2], x, y, w, resolvedH, g);
  y += resolvedH;
  body += its10Arrow(cx, y + 3, cx, y + gap - 3, id);
  y += gap;
  const closedH = its10BoxHeight(d.boxes[3], w, g);
  body += its10Box(d.boxes[3], x, y, w, closedH, g);
  y += closedH;
  const ipMid = tops[1] + heights[1] / 2;
  const resMid = tops[2] + heights[2] / 2;
  body += `<path class="its01-dg-line" d="M${x + w},${ipMid} H310 V${resMid} H${x + w + 4}" marker-end="url(#${id})"/>`;
  body += `<path class="its01-dg-line its01-dg-line-hl" d="M${x},${resMid} H10 V${ipMid} H${x - 4}" marker-end="url(#${id}-hl)"/>`;
  return its10Svg('states', layout, width, y + 4, body);
}

// 'P3 Moderate' -> 'p3'. Priority colours: its10-dg-p1 (darkest) to its10-dg-p5.
function its10PClass(cell) {
  const match = /P(\d)/.exec(cell);
  return match ? `p${match[1]}` : 'p5';
}
function its10Cell(cell, x, y, w, h, textLines) {
  const cls = its10PClass(cell);
  const light = cls === 'p1' || cls === 'p2';
  const textCls = light ? 'its10-dg-cell-text-light' : 'its10-dg-cell-text';
  const lines = textLines || [cell];
  const first = y + h / 2 + 5 - ((lines.length - 1) * 9);
  return `<rect class="its10-dg-${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>`
    + lines.map((line, i) => `<text class="${textCls}" x="${x + w / 2}" y="${first + i * 18}" text-anchor="middle">${esc(line)}</text>`).join('');
}

function its10MatrixSvg(layout) {
  const d = ITS10_DIAGRAMS.matrix;
  const g = ITS10_DG[layout];
  let body = '';

  if (layout === 'wide') {
    const rowW = 200, cw = 176, gap = 4, headH = 40;
    const x0 = rowW + gap;
    const width = x0 + 3 * cw + 2 * gap;
    body += its10Label(d.corner, 0, headH - 12, 'start', false, 40, g);
    d.cols.forEach((col, i) => {
      body += `<text class="its01-dg-title" x="${x0 + i * (cw + gap) + cw / 2}" y="${headH - 12}" text-anchor="middle">${esc(col)}</text>`;
    });
    const h = Math.max(...d.rows.map((r) => its10BoxHeight({ title: r.title, text: r.text }, rowW, g)));
    d.rows.forEach((r, ri) => {
      const y = headH + ri * (h + gap);
      body += its10Box({ title: r.title, text: r.text }, 0, y, rowW, h, g);
      r.cells.forEach((cell, ci) => { body += its10Cell(cell, x0 + ci * (cw + gap), y, cw, h); });
    });
    // The strip of targets under the grid: one cell per priority.
    const stripY = headH + 3 * (h + gap) + 14;
    const sw = (width - 4 * 6) / 5;
    const parts = d.strip.map((s) => s.split(' · '));
    const boxes = parts.map((p) => ({ title: p[0], lines: p.slice(1) }));
    const sh = Math.max(...boxes.map((b) => its10BoxHeight(b, sw, g)));
    boxes.forEach((b, i) => { body += its10Box(b, i * (sw + 6), stripY, sw, sh, g); });
    return its10Svg('matrix', layout, width, stripY + sh + 4, body);
  }

  // Narrow: the urgency names once at the top, then one block per impact row.
  const width = 320, cw = 98, gap = 3;
  let y = 14;
  body += its10Label(d.legend, width / 2, y, 'middle', false, 40, g);
  y += 14;
  d.rows.forEach((r) => {
    const textLines = its10Wrap(r.text, 40);
    body += `<text class="its01-dg-title" x="10" y="${y + 14}">${esc(r.title)}</text>`;
    body += textLines.map((line, i) => `<text class="its01-dg-text" x="10" y="${y + 14 + (i + 1) * 18}">${esc(line)}</text>`).join('');
    const cellsTop = y + 14 + textLines.length * 18 + 10;
    r.cells.forEach((cell, ci) => {
      body += its10Cell(cell, 10 + ci * (cw + gap), cellsTop, cw, 46, [`Urgency ${ci + 1}`, cell]);
    });
    y = cellsTop + 46 + 16;
  });
  const sw = 300;
  d.strip.forEach((s) => {
    const p = s.split(' · ');
    const box = { title: p[0], text: p.slice(1).join(' · ') };
    const sh = its10BoxHeight(box, sw, g);
    body += its10Box(box, 10, y, sw, sh, g);
    y += sh + 6;
  });
  return its10Svg('matrix', layout, width, y, body);
}

function its10AudiencesSvg(layout) {
  const d = ITS10_DIAGRAMS.audiences;
  const id = `its10-dg-audiences-${layout}-arrow`;
  const g = ITS10_DG[layout];
  let body = its10Markers(id);

  if (layout === 'wide') {
    const cw = 345, gap = 30, width = 2 * cw + gap;
    const ch = Math.max(...d.cards.map((c) => its10BoxHeight(c, cw, g)));
    d.cards.forEach((c, i) => { body += its10Box(c, i * (cw + gap), 4, cw, ch, g); });
    const sw = 200, sgap = 60;
    const sy = 4 + ch + 30;
    const sh = Math.max(...d.steps.map((s) => its10BoxHeight(s, sw, g)));
    d.steps.forEach((s, i) => {
      const x = i * (sw + sgap);
      body += its10Box(s, x, sy, sw, sh, g);
      if (i) body += its10Arrow(x - sgap + 4, sy + sh / 2, x - 4, sy + sh / 2, id);
    });
    return its10Svg('audiences', layout, width, sy + sh + 4, body);
  }

  const width = 320, x = 10, w = 300, gap = 30;
  let y = 4;
  d.cards.forEach((c) => {
    const h = its10BoxHeight(c, w, g);
    body += its10Box(c, x, y, w, h, g);
    y += h + 14;
  });
  y += 8;
  d.steps.forEach((s, i) => {
    if (i) { body += its10Arrow(x + w / 2, y + 3, x + w / 2, y + gap - 3, id); y += gap; }
    const h = its10BoxHeight(s, w, g);
    body += its10Box(s, x, y, w, h, g);
    y += h;
  });
  return its10Svg('audiences', layout, width, y + 4, body);
}

const ITS10_DIAGRAM_DRAW = { states: its10StatesSvg, matrix: its10MatrixSvg, audiences: its10AudiencesSvg };

function its10Diagram(key) {
  const d = ITS10_DIAGRAMS[key];
  const draw = ITS10_DIAGRAM_DRAW[key];
  if (!d || !draw) return '';
  return `<figure class="its01-dg" data-its10-diagram="${esc(key)}">
    <p class="its01-dg-heading">${esc(d.title)}</p>
    ${draw('wide')}
    ${draw('narrow')}
    <p class="its01-sr-only" id="its10-dg-${esc(key)}-desc">${esc(its10DiagramWords(key))}</p>
    <figcaption>${esc(d.caption)}</figcaption>
  </figure>`;
}

/* ------------------------------------------------------------- Lessons */

// Escaped text; **...** becomes emphasized text. It runs on the escaped
// text, so no markup gets in.
function its10Text(text) {
  return esc(text).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
}

function its10Table(table) {
  const caption = esc(table.caption);
  const head = table.head.map((cell) => `<th scope="col">${esc(cell)}</th>`).join('');
  const rows = table.rows.map((row) => `<tr>${row.map((cell) => `<td>${esc(cell)}</td>`).join('')}</tr>`).join('');
  return `<div class="its10-table-wrap" tabindex="0" role="region" aria-label="${caption}"><table class="its10-table"><caption>${caption}</caption><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>`;
}

function its10Blocks(blocks) {
  return blocks.map((block) => {
    if (block.h) {
      const reading = itsReadingNumberOf(block);
      // Students see the step numbers (Lesson 2.1 to 2.3). The data keeps
      // 'Reading 1', which names the saved done mark.
      const heading = reading ? block.h.replace(/^Reading /, 'Lesson 2.') : block.h;
      return `<h4${reading ? ` id="its10-reading-${reading}"` : ''}>${esc(heading)}</h4>`;
    }
    if (block.h5) return `<h5>${esc(block.h5)}</h5>`;
    if (block.p) return `<p>${its10Text(block.p)}</p>`;
    if (block.ul) return `<ul>${block.ul.map((item) => `<li>${its10Text(item)}</li>`).join('')}</ul>`;
    if (block.ol) return `<ol>${block.ol.map((item) => `<li>${its10Text(item)}</li>`).join('')}</ol>`;
    if (block.table) return its10Table(block.table);
    if (block.diagram) return its10Diagram(block.diagram);
    if (block.note) return `<div class="its01-note"><strong>${esc(block.note.title)}</strong><p>${esc(block.note.text)}</p></div>`;
    return '';
  }).join('');
}

/* ------------------------------------------------------ Knowledge check */

/* A program check, not an A+ objective and not graded. Same shape as one
 * entry of Module 1's checks. In the results, a right answer shows its why
 * line and a wrong answer its ifWrong line, which never names or hints at the
 * right answer. ifWrong has null on the right answer. */
const ITS10_CHECK = {
  title: 'Knowledge Check',
  questions: [
    { q: 'A technician closes a ticket with the note “fixed.” What is missing?',
      choices: ['An asset tag', 'What was reported, what was tried and the result', 'A change approval', 'The caller’s manager'], answer: 1,
      why: 'Every work note covers Reported, Tried and Result, so the next technician never starts from zero. “Fixed” tells them nothing (Lesson 2.3).',
      ifWrong: ['An asset tag says which device it is. It belongs in the Configuration item field.', null, 'Most tickets need no change approval, so that isn’t what’s missing.', 'A manager only appears in a note when an approval was needed.'] },
    { q: 'Which field routes work to the right team?',
      choices: ['Short description', 'Assignment group', 'Contact type', 'Resolution code'], answer: 1,
      why: 'Assignment group is the team that owns the ticket now; Assigned to is the person in that team (fields table, Lesson 2.1).',
      ifWrong: ['The short description is the one-line summary a reader scans to see what the ticket is about.', null, 'Contact type records how the user reached you: phone, email, chat.', 'The resolution code is chosen at the end, to say how the ticket was closed.'] },
    { q: 'A user asks for new software. How should it be logged?',
      choices: ['Incident', 'Problem', 'Requested item from the catalog', 'Change failure'], answer: 2,
      why: 'Asking for something new is a request, logged as a Requested Item (RITM) from the Service Catalog, so it gets its approval and tracking (Lesson 2.1).',
      ifWrong: ['An incident is something that used to work and now doesn’t; nothing is broken here.', 'A problem record is a separate record used to find the cause behind repeated incidents. Nothing here repeats.', null, 'Nothing was changed and nothing failed.'] },
    { q: 'A ticket is waiting on the user’s reply. Which state pauses the SLA?',
      choices: ['In Progress', 'On Hold – Awaiting Caller', 'On Hold – Awaiting Vendor', 'Resolved'], answer: 1,
      why: 'The clock pauses only while you’re waiting on the user, in On Hold – Awaiting Caller. Every other open state keeps it running (Lesson 2.1 and the SLA table).',
      ifWrong: ['In Progress means it’s your move, so the clock runs.', null, 'Waiting on a vendor doesn’t pause Northstar’s clock.', 'Resolved isn’t a waiting state: the fix is done and confirmed, or the no-response policy has run its course.'] },
    { q: 'One user has a deadline in an hour, and a workaround is available. Which priority does the matrix give for Impact 3 × Urgency 1?',
      choices: ['P1', 'P2', 'P3', 'P4'], answer: 2,
      why: 'Find the row for Impact 3 (one person, a workaround exists) and the column for Urgency 1 (high): P3 Moderate. A deadline can’t make one person’s ticket a P1 (Lesson 2.2).',
      ifWrong: ['P1 and P2 need wider impact: a site, a department, a team or a critical role.', 'P1 and P2 need wider impact: a site, a department, a team or a critical role.', null, 'P4 would need a lower urgency than a deadline in an hour.'] },
  ],
};

/* ------------------------------------------------------- Objective, sources */

// The weekly objective, shown in the header card.
const ITS10_OBJECTIVE = 'By the end of this module you can log, categorize and prioritize any ticket with Impact × Urgency, keep it inside its SLA, and tell an incident from a request. You can move a ticket through its states correctly, write work notes and customer notes to the Northstar standard, and find, attach and draft knowledge base articles.';

const ITS10_SOURCES = [
  { title: 'CompTIA A+ Certification', org: 'CompTIA', url: 'https://www.comptia.org/certifications/a', note: 'A public reference for the certification this course’s content lines up with. This module’s check is a program check, not an A+ objective. No certification exam is required to finish the program.' },
];

/* ----------------------------------------------------------- Page state */

// Saved to the student's account (module_progress.case_state): the
// knowledge check's "complete" and its time, the student's own picks on that
// check (so a reload shows them again), and whether the walkthrough was
// started. Never a score: the check is not graded and gates only its step's tick.
// The capstone gate reads checkCompleted, so its name and meaning stay as they are.
const ITS10_STATE_ID = 'its10-page-v1';
// Students see the guided lab as Lab 2.5; its key is older than that
// numbering. Module 2 completes on its Prove It; Lab 2.5 is Practice It.
const ITS10_LAB1_KEY = 'lab-its-10-priority-queue';
const ITS10_PRACTICE_KEY = 'lab-its-10-practice-tickets';
const ITS10_PROVE_KEY = 'lab-its-10-prove-it';
const ITS10_COACH_ID = 'hd-m10';
const ITS10_LAB1_START = 'Start Lab 2.5 walkthrough';

const ITS10_DEFAULT_STATE = {
  checkCompleted: false, checkCompletedAt: null, checkPicks: null,
  consoleStarted: false, consoleCompleted: false,
};

let its10State = null;
// The readings' "Mark as done" keys are its-10-reading-<n> (itsReadingKey).
const ITS10_READING_NUMBERS = itsReadingNumbersIn(ITS10_LESSONS.flatMap((lesson) => lesson.blocks));
let its10User = null;
itsReadingsRegister('its-10', () => its10User, () => its10RefreshHome());

function its10Load(user) {
  // Check answers live in page memory while the page is open: a different
  // student signing in without a reload starts the check fresh. A completed
  // check's saved answers come back into memory once, here, so a render in the
  // middle of a retake never overwrites that retake.
  const userId = user && user.userId;
  const userChanged = userId !== its10CheckAnswersUser;
  if (userChanged) {
    its10CheckAnswersUser = userId;
    its10CheckAnswers = {};
    its10CheckAt = 'intro';
    its10Screen = null;
    its10CheckSaving = false;
    its10CheckSaveFailed = false;
    its10CheckSaveSeq += 1;
    its10PlayerReset();
  }
  its10User = user;
  its10State = LabRuntime.loadCaseState(ITS10_STATE_ID, 'its-10', user, ITS10_DEFAULT_STATE);
  // After a reload, the history entry says which lesson or screen was open.
  if (userChanged) { its10ForgetOthers(); its10Resume(); its10Screen = its10Player ? null : its10ScreenEntry(); }
  if (userChanged) its10CheckConfirmed = { done: its10State.checkCompleted === true, at: its10State.checkCompletedAt || null, picks: its10State.checkPicks || null };
  if (userChanged && its10State.checkCompleted === true) {
    const saved = its10ReadSavedPicks(its10State);
    // A saved pass opens on its results.
    if (saved) { its10CheckAnswers = saved.answers; its10CheckAt = 'results'; }
  }
  // The simulator's popup message is the only way a walkthrough is recorded;
  // a return by link only shows that it wasn't (see itsNoteCoachReturn).
  itsNoteCoachReturn(user, ITS10_COACH_ID, [ITS10_LAB1_KEY]);
  if (typeof markModuleContentOpened === 'function') markModuleContentOpened(user, 'it-support', 'its-10');
  return its10State;
}

// The same debounced case-state write as Module 1's check. With onResult, the
// caller hears whether the account saved it (see its10SaveCheck).
function its10Save(onResult) {
  if (its10User && its10State) LabRuntime.saveCaseState(ITS10_STATE_ID, 'its-10', its10User, its10State, onResult ? { onResult } : {});
}

function its10Day(iso) {
  const date = iso ? new Date(iso) : null;
  return date && !Number.isNaN(date.getTime()) ? date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) : '';
}

/* ------------------------------------------------------- Knowledge check */

/* Step 2.4, a screen of its own. The student answers all five questions with
 * no right/wrong feedback, submits, then sees every result at once. It's done
 * when a submitted result is 70% or more (4 of 5): only then is it saved to
 * the account, with the answers. Not graded: no lab attempt, no score saved,
 * gates nothing. A lower retake saves nothing, so a saved pass stays. */
const ITS10_LETTERS = ['A', 'B', 'C', 'D'];
const ITS10_CHECK_PASS_TENTHS = 7;

// Page memory, reset when another student signs in:
//   its10CheckAnswers: { questionIndex: the chosen choice }.
//   its10CheckAt: the screen showing: 'intro', a question index or 'results'.
let its10CheckAnswers = {};
let its10CheckAt = 'intro';
let its10CheckAnswersUser = null;
// A check save in flight, and a check save that failed.
let its10CheckSaving = false;
let its10CheckSaveFailed = false;
// The last check state the account confirmed (or loaded), and a counter so only
// the newest save may undo itself. A failed save goes back to the confirmed
// state, never to an earlier unconfirmed one.
let its10CheckConfirmed = { done: false, at: null, picks: null };
let its10CheckSaveSeq = 0;

// The saved answers, back into page memory, only when they are a whole passing
// check. Saved picks are { questionIndex: [choice, ...] }: older saves can hold
// more than one pick on a question, and the first one is the answer. Anything
// else (an older save with no picks, or a damaged one) returns null and the
// student sees a fresh check.
function its10ReadSavedPicks(state) {
  const saved = state && state.checkPicks;
  if (!saved || typeof saved !== 'object') return null;
  const answers = {};
  for (let i = 0; i < ITS10_CHECK.questions.length; i += 1) {
    const question = ITS10_CHECK.questions[i];
    const list = saved[i];
    if (!Array.isArray(list) || !list.length) return null;
    if (!list.every((choice) => Number.isInteger(choice) && choice >= 0 && choice < question.choices.length) || new Set(list).size !== list.length) return null;
    answers[i] = list[0];
  }
  return its10CheckRight(answers) * 10 >= ITS10_CHECK.questions.length * ITS10_CHECK_PASS_TENTHS ? { answers } : null;
}

function its10CheckRight(answers = its10CheckAnswers) {
  return ITS10_CHECK.questions.filter((question, i) => answers[i] === question.answer).length;
}
function its10CheckDone() {
  return ITS10_CHECK.questions.every((_, i) => Object.prototype.hasOwnProperty.call(its10CheckAnswers, i));
}
// Whole numbers only, so 3.5 of 5 can never round to a pass.
function its10CheckPassed() {
  return its10CheckRight() * 10 >= ITS10_CHECK.questions.length * ITS10_CHECK_PASS_TENTHS;
}
// Done on Module Home only once the account has the pass: not while a first
// pass is still saving.
function its10CheckCompleted() {
  return Boolean(its10State && its10State.checkCompleted === true && !(its10CheckSaving && !its10CheckConfirmed.done));
}
// What a pass saves: { questionIndex: [the answer] }.
function its10CheckPicksToSave() {
  return Object.fromEntries(ITS10_CHECK.questions.map((_, i) => [i, [its10CheckAnswers[i]]]));
}

// The breadcrumb on the 2.4 and 2.7 screens.
function its10ScreenCrumbs(program, num) {
  return `<nav class="its10-crumbs" aria-label="Breadcrumb"><ol>
      <li><a href="#/portal">My Programs</a></li>
      <li><a href="#/program/${esc(program.slug)}">IT Help Desk</a></li>
      <li><a href="#/program/${esc(program.slug)}/module/2">Module 2</a></li>
      <li><span aria-current="page">${num}</span></li>
    </ol></nav>`;
}

function its10CheckIntro() {
  return `<div class="its10-ai-box"><i class="ri-robot-2-line" aria-hidden="true"></i><p>Answer without the assistance of AI. No AI tools for knowledge checks.</p></div>
    <div class="its10-quiz-actions"><button type="button" class="its10-continue" data-its10-quiz="start" data-k="start">Start</button></div>`;
}

// One question. A pick is only "selected": nothing says whether it is right.
function its10CheckQuestion(index) {
  const question = ITS10_CHECK.questions[index];
  const total = ITS10_CHECK.questions.length;
  const picked = its10CheckAnswers[index];
  const has = picked !== undefined;
  // Roving tabindex: the picked choice, or the first one, takes Tab.
  const options = question.choices.map((choice, c) => `<button type="button" role="radio" class="its10-option" aria-checked="${picked === c}" tabindex="${(has ? picked === c : c === 0) ? 0 : -1}" data-its10-choice="${c}" data-k="choice:${c}"><span class="its10-option-letter" aria-hidden="true">${ITS10_LETTERS[c]}</span><span>${esc(choice)}</span></button>`).join('');
  const last = index === total - 1;
  return `<p class="its10-page-eyebrow">Question ${index + 1} of ${total}</p>
    <h2 id="its10-quiz-q" tabindex="-1" data-its10-quiz-focus>${esc(question.q)}</h2>
    <div class="its10-options" role="radiogroup" aria-labelledby="its10-quiz-q">${options}</div>
    <div class="its10-pager">
      <button type="button" class="its10-back" data-its10-quiz="back" data-k="back"${index ? '' : ' disabled'}>Back</button>
      ${has ? '' : '<p>Choose an answer to go on.</p>'}
      <button type="button" class="its10-continue" data-its10-quiz="${last ? 'submit' : 'next'}" data-k="forward"${has ? '' : ' disabled'}>${last ? 'Submit' : 'Next'}</button>
    </div>`;
}

// The save line under a passing result: "Done" only once the account has it.
function its10CheckSaveLine() {
  if (its10CheckSaving) return '<p class="its10-quiz-save" role="status">Saving…</p>';
  if (its10CheckSaveFailed) {
    return `<p class="its10-quiz-save is-failed" role="alert">${its10CheckConfirmed.done ? 'This result didn’t save. Your earlier pass still counts on Module 2 Home.' : 'Your result didn’t save, so 2.4 is not marked done yet.'} Try again.</p>
      <button type="button" class="its10-continue" data-its10-quiz="retry" data-k="retry">Try Again</button>`;
  }
  if (its10CheckCompleted() && !its10PicksDiffer()) {
    const day = its10Day(its10State.checkCompletedAt);
    return `<p class="its10-quiz-save is-done" role="status"><i class="ri-check-line" aria-hidden="true"></i> Saved. 2.4 counts as done on Module 2 Home${day ? ` (passed ${esc(day)})` : ''}.</p>`;
  }
  return '';
}

function its10CheckResults() {
  const total = ITS10_CHECK.questions.length;
  const right = its10CheckRight();
  const passed = its10CheckPassed();
  const percent = Math.round((right / total) * 100);
  const cards = ITS10_CHECK.questions.map((question, i) => {
    const answer = its10CheckAnswers[i];
    const ok = answer === question.answer;
    // A wrong answer shows only why that choice is wrong, never the right one.
    const why = ok ? question.why : question.ifWrong[answer];
    return `<li class="its10-result ${ok ? 'is-right' : 'is-wrong'}">
      <p class="its10-page-eyebrow">Question ${i + 1}</p>
      <p class="its10-result-q">${esc(question.q)}</p>
      <p class="its10-result-answer"><span>Your answer: <strong>${esc(question.choices[answer])}</strong></span> <span class="its10-result-chip">${ok ? '<i class="ri-check-line" aria-hidden="true"></i> Correct' : '<i class="ri-close-line" aria-hidden="true"></i> Incorrect'}</span></p>
      <p class="its10-result-why">${esc(why)}</p>
    </li>`;
  }).join('');
  const lab = ITS10_STEPS.find((step) => step.num === '2.5');
  const buttons = [
    right < total ? `<button type="button" class="its10-back" data-its10-quiz="retake" data-k="retake"${its10CheckSaving ? ' disabled' : ''}><i class="ri-restart-line" aria-hidden="true"></i> Retake the Check</button>` : '',
    passed ? '' : '<a class="its10-continue" href="#/program/it-support/module/2" data-k="review">Review Lessons</a>',
    passed && !its10CheckSaving && !its10CheckSaveFailed ? `<button type="button" class="its10-continue" data-its10-quiz="next-step" data-k="next-step">Next: ${lab.num} · ${esc(lab.title)}</button>` : '',
  ].filter(Boolean).join('');
  return `<div class="its10-quiz-score ${passed ? 'is-pass' : 'is-fail'}">
      <p class="its10-quiz-percent">${percent}%</p>
      <p class="its10-quiz-count">${right} of ${total} correct</p>
    </div>
    <h2 id="its10-quiz-result" tabindex="-1" data-its10-quiz-focus class="its10-quiz-verdict">${passed ? 'CONGRATULATIONS!' : 'You need 70%. Review the lessons, then retake it.'}</h2>
    ${passed ? its10CheckSaveLine() : (its10CheckCompleted() ? '<p class="its10-quiz-save">Your earlier pass still counts on Module 2 Home.</p>' : '')}
    <ol class="its10-results">${cards}</ol>
    ${buttons ? `<div class="its10-quiz-actions">${buttons}</div>` : ''}`;
}

function its10CheckScreen(program) {
  const at = its10CheckAt;
  const body = at === 'results' && its10CheckDone() ? its10CheckResults() : typeof at === 'number' ? its10CheckQuestion(at) : its10CheckIntro();
  return `${its10ScreenCrumbs(program, '2.4')}
    <section class="its10-card its10-quiz" id="its10-checks" aria-labelledby="its10-quiz-title" data-its10-check>
      <h1 id="its10-quiz-title" class="its10-quiz-title"${at === 'intro' ? ' tabindex="-1" data-its10-quiz-focus' : ''}>2.4 · Knowledge Check</h1>
      ${body}
    </section>`;
}

/* ------------------------------------------------------------- Sections */

// Lab 2.5: the hd-m10 coach on the practice queue in the IT Service Desk
// simulator (ui/helpdesk-coaches.js). Since 2026-11-20 Module 2 completes on
// its Prove It (course_module_labs, 20261120213000), so this lab is
// Practice It: not graded, no score.
function its10Lab1() {
  const button = itsWalkthroughButton(its10User, [ITS10_LAB1_KEY]);
  return `<section class="its01-section its01-lab-section" id="its10-lab-2-1" aria-labelledby="its10-lab-2-1-title">
    <div class="its01-section-heading"><span>1</span><div><p class="its01-kicker">Practice It · coached</p><h2 id="its10-lab-2-1-title">${esc(itsLabTitle(ITS10_LAB1_KEY))}</h2></div></div>
    <p class="its01-instruction">Work a six-ticket morning queue in the IT Service Desk simulator. Add the queue columns, set Impact and Urgency on every ticket, convert a request, link two tickets about one outage, put the queue in order, send a security ticket to the SOC, pause a ticket while you wait on the caller, attach a knowledge article, write a work note and a customer note, and resolve a ticket with a knowledge draft. A coach walks you through every step.</p>
    <p class="its01-instruction">Practice: not graded. Feedback only, no score.</p>
    <a class="itsw-evidence-button" data-its10-console-launch href="${esc(itsCoachLaunchHref(ITS10_COACH_ID, its10User))}" target="_blank" rel="opener">
      <i class="${button.icon}" aria-hidden="true"></i> ${{ redo: 'Redo the walkthrough', review: 'Review the walkthrough', start: ITS10_LAB1_START }[button.mode]}
    </a>
    ${itsWalkthroughNoticeHtml(its10User, ITS10_COACH_ID, [ITS10_LAB1_KEY], ITS10_LAB1_START)}
    ${itsLabStatusHtml(its10User, ITS10_LAB1_KEY, { label: 'Lab 2.5', prefix: 'its01', pendingText: 'Complete the guided walkthrough in the simulator to finish this lab.' })}
    ${itsRedoNoticeHtml(its10User, [{ key: ITS10_LAB1_KEY, action: 'Run the walkthrough again to resubmit this lab.' }])}
  </section>`;
}

// Lab 2.6, Module 2's unguided tickets (2-A to 2-C), not graded: the
// simulator opens just these tickets in their own saved shift
// (?practice=its-10, ui/helpdesk.js), with feedback but no score. Opened
// with an opener, so once all three are closed the simulator can report it
// (its10ReceivePracticeCompletion).
function its10PracticeTicketsHref(user) {
  const student = typeof LabRuntime !== 'undefined' ? LabRuntime.anonymousStudentId(user) : '';
  return `${SIM_ORIGIN}?practice=its-10&student=${encodeURIComponent(student)}#/helpdesk/tickets`;
}
function its10PracticeTickets() {
  return `<section class="its01-section its01-lab-section" id="its10-practice-tickets" aria-labelledby="its10-practice-tickets-title">
    <div class="its01-section-heading"><span>2</span><div><p class="its01-kicker">Practice It · on your own</p><h2 id="its10-practice-tickets-title">${esc(itsLabTitle(ITS10_PRACTICE_KEY))}</h2></div></div>
    <p class="its01-instruction">Three tickets to work on your own: Omar Haddad says his new assistant can’t use his calendar, Ines Calder writes back that the badge printer is still broken, and Marcus Lee hasn’t answered since Monday. Decide what each ticket really is, follow the knowledge base and Northstar policy, and keep each SLA honest. Press Check my work on a ticket for feedback.</p>
    <p class="its01-instruction">Practice: not graded. Your answers aren’t sent. Finish all three tickets: resolve or escalate each one. The simulator then tells this page, and your account records that you completed Lab 2.6.</p>
    <a class="itsw-evidence-button" data-its10-practice-launch href="${esc(its10PracticeTicketsHref(its10User))}" target="_blank" rel="opener">
      <i class="ri-play-list-line" aria-hidden="true"></i> Open the practice tickets
    </a>
    ${itsLabStatusHtml(its10User, ITS10_PRACTICE_KEY, { label: 'Lab 2.6', prefix: 'its01', pendingText: 'Finish all three tickets: resolve or escalate each one.' })}
  </section>`;
}

// Step 2.7, the Prove It instructions screen. Start opens the queue shift in the
// simulator (?prove=its-10) as before; the instructor reviews it. Practice It
// is recommended first, never required. A submitted attempt has nothing left
// to open. What it shows comes from the server's attempt (itsLabStatus); the
// simulator reports back by message (itsProveReceiveMessage).
// The pass mark is the database's (public.lab_pass_mark(), 70), and a
// submitted Prove It opens Module 3 (helpDeskSubmitted in portal/app.js).
function its10ProveScreen(program) {
  const user = its10User;
  const returned = itsLabReturned(user, ITS10_PROVE_KEY);
  const submitted = itsLabSubmitted(user, ITS10_PROVE_KEY);
  const step = ITS10_STEPS.find((entry) => entry.labKey === ITS10_PROVE_KEY);
  // The ticket count is the rubric's, which matches ui/helpdesk-data.js (a unit test checks it).
  const tickets = (typeof HDESK_PROVE_RUBRICS !== 'undefined' && HDESK_PROVE_RUBRICS[ITS10_PROVE_KEY] || {}).ticketCount;
  const facts = [`About ${step.about} minutes`, Number.isInteger(tickets) ? `${tickets} tickets` : '', 'No coach'].filter(Boolean);
  const before = submitted ? '' : `<h2 id="its10-prove-before">Before You Start</h2>
      <ul class="its10-prove-list">
        <li>Work alone. Don’t put any course content into an AI tool.</li>
        <li>There are no hints and no right/wrong feedback while you work.</li>
        <li>Your instructor reviews your work and sets your grade.</li>
        <li>Once you submit, Module 3 opens, even before it’s graded.</li>
        <li>If your result is under 70%, your instructor will ask you to review and redo it.</li>
      </ul>
      ${itsLabRail(user, [ITS10_LAB1_KEY]).isComplete ? '' : '<p class="its10-prove-note">Work Lab 2.5, the guided lab, first: it prepares you for this.</p>'}
      <div class="its10-quiz-actions">
        <a class="its10-continue" data-its10-prove-launch href="${esc(itsProveLaunchHref('its-10', user))}" target="_blank" rel="opener"><i class="${returned ? 'ri-restart-line' : 'ri-play-fill'}" aria-hidden="true"></i> ${returned ? 'Reopen the Prove It' : 'Start Prove It'}</a>
        <a class="its10-back" href="#/program/it-support/module/2">Not Yet</a>
      </div>`;
  return `${its10ScreenCrumbs(program, '2.7')}
    <section class="its10-card its10-prove" id="its10-prove-it" aria-labelledby="its10-prove-it-title">
      <p class="its10-page-eyebrow">Prove It · Graded by Your Instructor</p>
      <h1 id="its10-prove-it-title" tabindex="-1" data-its10-quiz-focus>${esc(itsLabTitle(ITS10_PROVE_KEY))}</h1>
      <p class="its10-prove-summary">Work a new ticket queue on your own in the IT Service Desk simulator. Set Impact, Urgency and Class on every ticket, link tickets about one outage, put the queue in work order, give your reasons and rewrite one weak ticket.</p>
      <ul class="its10-prove-facts">${facts.map((fact) => `<li>${esc(fact)}</li>`).join('')}</ul>
      ${before}
      ${itsLabStatusHtml(user, ITS10_PROVE_KEY, { label: 'Prove It', prefix: 'its01', pendingText: 'Press Submit in the simulator when you finish the queue.' })}
      ${itsLabStatus(user, ITS10_PROVE_KEY) === 'passed' && typeof markedLabLinkHtml === 'function' ? `<p>${markedLabLinkHtml(ITS10_PROVE_KEY, 'See your score and feedback')}</p>` : ''}
      ${itsRedoNoticeHtml(user, [{ key: ITS10_PROVE_KEY, action: 'Reopen the Prove It, make your changes, then press Resubmit in the simulator. You can resubmit once for each return.' }])}
    </section>`;
}

function its10Sources() {
  return `<div class="msources-block">
    <h3 class="msources-title">Further Reading</h3>
    <ul class="msources-list">
      ${ITS10_SOURCES.map((source) => `<li class="msources-item">
        <a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer" class="msources-link"><span class="msources-title-text">${esc(source.title)}</span><span class="msources-org">${esc(source.org)}</span></a>
        ${source.note ? `<p class="msources-note">${esc(source.note)}</p>` : ''}
      </li>`).join('')}
    </ul>
  </div>`;
}

/* ------------------------------------------------------ Module 2 home */

/* Header card, path, progress card and step groups. They replaced the left
 * rail on this page only (2026-12-12). Display only: they read saved work and
 * save nothing, and nothing here locks a step.
 * "about" is the page's time estimate in minutes (not the key "minutes",
 * which bin/its-curriculum-check.js reads as a lesson). They add up to the
 * module's filed 210: Reading 2.1 60, Readings 2.2 and 2.3 with the check 75,
 * the labs 75. */
const ITS10_SECTIONS = [
  { id: 'learn', title: 'Learn It', icon: 'ri-book-open-line', verb: 'Done' },
  { id: 'practice', title: 'Practice It', icon: 'ri-tools-line', verb: 'Done' },
  { id: 'prove', title: 'Prove It', icon: 'ri-award-line', verb: 'Passed' },
];
const ITS10_STEPS = [
  { num: '2.1', section: 'learn', icon: 'ri-book-open-line', reading: 1, target: 'its10-reading-1', short: 'A Ticket’s Life', title: 'A Ticket’s Life in ServiceNow', about: 60 },
  { num: '2.2', section: 'learn', icon: 'ri-book-open-line', reading: 2, target: 'its10-reading-2', short: 'Impact and SLAs', title: 'Impact, Urgency, Priority and SLAs', about: 30 },
  { num: '2.3', section: 'learn', icon: 'ri-book-open-line', reading: 3, target: 'its10-reading-3', short: 'Notes and KB', title: 'Writing for Two Audiences and Using the Knowledge Base', about: 30 },
  { num: '2.4', section: 'learn', icon: 'ri-question-line', target: 'its10-checks', short: 'Knowledge Check', title: 'Knowledge Check', about: 15 },
  { num: '2.5', section: 'practice', icon: 'ri-tools-line', labKey: ITS10_LAB1_KEY, target: 'its10-lab-2-1', short: 'Guided Lab', title: 'Guided Lab', about: 35 },
  { num: '2.6', section: 'practice', icon: 'ri-tools-line', labKey: ITS10_PRACTICE_KEY, target: 'its10-practice-tickets', short: 'Practice Tickets', title: 'Practice Tickets', about: 20 },
  { num: '2.7', section: 'prove', icon: 'ri-award-line', labKey: ITS10_PROVE_KEY, target: 'its10-prove-it', short: 'Queue Shift', title: 'Assessment Lab', about: 20 },
];
const ITS10_STATUS_LABELS = { done: 'Done', next: 'Up Next', todo: 'Not Started', review: 'In Review', returned: 'Returned' };

// Which groups the student opened or closed, until another student signs in.
let its10Open = {};
let its10OpenUser = null;

// 'done', 'review' (submitted, waiting for the instructor), 'returned' or 'todo'.
function its10StepState(user, step) {
  if (step.reading) return itsReadingDate(user, 'its-10', step.reading) ? 'done' : 'todo';
  if (!step.labKey) return its10CheckCompleted() ? 'done' : 'todo';
  const status = itsLabStatus(user, step.labKey);
  // An approval below the pass mark is not a pass.
  if (status === 'passed' && (itsLabAttempt(user, step.labKey) || {}).belowPass) return 'review';
  if (status === 'passed' || status === 'practice') return 'done';
  return status === 'waiting' ? 'review' : status === 'returned' ? 'returned' : 'todo';
}

// The seven steps with their state. The first one not started or returned is
// marked next; "next" is separate from the state, so a returned lab still
// reads Returned.
function its10Steps(user) {
  const steps = ITS10_STEPS.map((step) => ({ ...step, state: its10StepState(user, step) }));
  const next = steps.find((step) => step.state === 'returned') || steps.find((step) => step.state === 'todo');
  steps.forEach((step) => {
    step.isNext = step === next;
    step.label = ITS10_STATUS_LABELS[step.isNext && step.state === 'todo' ? 'next' : step.state];
    step.look = step.state === 'done' ? 'done' : step.isNext || step.state === 'returned' ? 'next' : step.state === 'review' ? 'review' : 'todo';
  });
  return steps;
}

function its10StepLink(step, className, inner, label) {
  return `<a class="${className}" href="#/program/it-support/module/2" data-its10-go="${step.target}"${label ? ` aria-label="${esc(label)}"` : ''}>${inner}</a>`;
}

const its10Title = (title) => String(title).replace(/ & /g, ' and ');

function its10Boxes(steps) {
  return ITS10_SECTIONS.map((section) => {
    const own = steps.filter((step) => step.section === section.id);
    const done = own.filter((step) => step.state === 'done').length;
    return `<div class="its10-box"><span class="its10-box-name">${section.title}</span><strong>${done}/${own.length} ${section.verb}</strong><span class="its10-bar" aria-hidden="true"><span style="width:${Math.round((done / own.length) * 100)}%"></span></span></div>`;
  }).join('');
}

function its10Path(steps) {
  const heads = ITS10_SECTIONS.map((section) => {
    const own = steps.filter((step) => step.section === section.id);
    const done = own.every((step) => step.state === 'done');
    return `<span class="its10-path-head is-${section.id}${done ? ' is-done' : ''}" aria-hidden="true">${section.title}</span>`;
  }).join('');
  const nodes = steps.map((step, i) => {
    const section = ITS10_SECTIONS.find((entry) => entry.id === step.section);
    const first = i > 0 && steps[i - 1].section !== step.section;
    const inner = `<span class="its10-circle" aria-hidden="true">${step.state === 'done' ? '<i class="ri-check-line"></i>' : step.num}</span><span class="its10-node-label" aria-hidden="true">${esc(step.short)}</span>`;
    return `<li class="its10-node is-${step.look}${first ? ' is-first' : ''}">${its10StepLink(step, 'its10-node-link', inner, `Step ${step.num}, ${section.title}: ${step.short}, ${step.label}`)}</li>`;
  }).join('');
  return `<div class="its10-path-heads">${heads}</div><ol class="its10-nodes">${nodes}</ol>`;
}

function its10TimeLeft(total) {
  const hours = Math.floor(total / 60);
  const minutes = total % 60;
  return `about ${[hours ? `${hours} hour${hours === 1 ? '' : 's'}` : '', minutes ? `${minutes} minutes` : ''].filter(Boolean).join(' ')} left`;
}

function its10UpNext(steps) {
  const next = steps.find((step) => step.isNext);
  const message = '<button type="button" class="its10-stuck" data-its10-message><i class="ri-message-3-line" aria-hidden="true"></i> Stuck? Message Instructor</button>';
  if (next) {
    return `<div class="its10-next">
      <div><span class="its10-pill"><i class="ri-play-fill" aria-hidden="true"></i> Up Next</span>
        <h3>${next.num} · ${esc(next.title)}</h3>
        <p>${next.state === 'returned' ? 'Returned by your instructor. ' : ''}about ${next.about} minutes</p></div>
      <div class="its10-next-actions">${its10StepLink(next, 'its10-continue', 'Continue <i class="ri-arrow-right-line" aria-hidden="true"></i>')}${message}</div>
    </div>`;
  }
  const waiting = steps.find((step) => step.state === 'review');
  return `<div class="its10-next is-waiting">
    <div><h3>${waiting ? 'Waiting for Your Instructor' : 'All Steps Done'}</h3>
      <p>${waiting ? `${waiting.num} · ${esc(waiting.title)} is submitted.` : 'You finished every step in Module 2.'}</p></div>
    <div class="its10-next-actions">${message}</div>
  </div>`;
}

function its10Progress(steps) {
  const done = steps.filter((step) => step.state === 'done').length;
  const percent = Math.round((done / steps.length) * 100);
  const all = done === steps.length;
  const left = steps.filter((step) => step.state === 'todo' || step.state === 'returned').reduce((sum, step) => sum + step.about, 0);
  return `<div class="its10-progress-row">
      <div class="its10-ring${all ? ' is-done' : ''}" role="img" aria-label="Module 2 progress: ${percent} percent">
        <svg viewBox="0 0 150 150" aria-hidden="true"><circle class="its10-ring-track" cx="75" cy="75" r="60"></circle>${done ? `<circle class="its10-ring-arc" cx="75" cy="75" r="60" pathLength="100" stroke-dasharray="${percent} 100" transform="rotate(-90 75 75)"></circle>` : ''}</svg>
        <span aria-hidden="true">${all ? '<i class="ri-check-line"></i>' : `${percent}%`}</span>
      </div>
      <div><h2 id="its10-progress-title">Your Progress</h2><p>${done} of ${steps.length} steps done${left ? ` · ${its10TimeLeft(left)}` : ''}</p></div>
    </div>
    ${Object.values(its10PlayerSaves).includes('failed') ? '<p class="its10-save-failed" role="alert">A lesson didn’t save, so it is not marked done yet. Open it and go to its last page to try again.</p>' : ''}
    ${its10UpNext(steps)}`;
}

function its10Groups(steps) {
  return ITS10_SECTIONS.map((section) => {
    const own = steps.filter((step) => step.section === section.id);
    const done = own.filter((step) => step.state === 'done').length;
    const has = (value) => own.some((step) => step.state === value);
    const active = own.some((step) => step.isNext) || has('returned');
    const state = done === own.length ? 'done' : active ? 'next' : has('review') ? 'review' : done ? 'next' : 'todo';
    const label = has('returned') ? 'Returned' : { done: 'Done', next: 'In Progress', review: 'In Review', todo: 'Not Started' }[state];
    const open = its10Open[section.id] ?? own.some((step) => step.isNext);
    const rows = own.map((step) => `<li>${its10StepLink(step, `its10-row is-${step.look}`, `<span class="its10-row-icon" aria-hidden="true"><i class="${step.icon}"></i></span><span class="its10-row-title">${step.num} · ${esc(step.title)}</span><span class="its10-chip">${step.label}</span>`)}</li>`).join('');
    return `<div class="its10-group is-${state}">
      <h2><button type="button" class="its10-group-head" data-its10-group="${section.id}" aria-expanded="${open}" aria-controls="its10-group-${section.id}">
        <i class="${section.icon}" aria-hidden="true"></i><span class="its10-group-name">${section.title}</span>
        <span class="its10-group-count">${done} of ${own.length} done</span>
        <span class="its10-chip">${label}</span>
        <span class="its10-chevron" aria-hidden="true"><i class="ri-arrow-down-s-line"></i></span>
      </button></h2>
      <div id="its10-group-${section.id}"${open ? '' : ' hidden'}><ul class="its10-rows">${rows}</ul></div>
    </div>`;
  }).join('');
}

// "Your Modules": all 12 in display order, with the real pass and unlock rules.
function its10ModuleList(user, program) {
  const keys = (program.weekGroups || []).flatMap((week) => week.modules || []);
  const passed = (key) => moduleCompletion(program, key, user).complete;
  // The curriculum page's words: Help Desk overrides some of the shared ones.
  const stateLabel = (state) => (program.stateLabels || {})[state] || STATE_STYLES[state].label;
  const items = keys.map((key) => {
    const module = program.modules[key];
    const done = passed(key);
    const current = key === 'its-10';
    const open = current || (module.status !== 'draft' && hasModuleAccess(user, program.slug, key));
    let status = done ? 'Passed <span aria-hidden="true">✓</span>' : '';
    if (!status && current) {
      const { state } = moduleCardState(program, key, user, true);
      status = state === 'awaiting_approval' || state === 'needs_redo' ? stateLabel(state) : 'In Progress';
    }
    if (!status && !open) {
      // A submitted Prove It no longer holds the next module back.
      const unmet = keys.filter((other) => program.modules[other].number < module.number && !passed(other) && !helpDeskSubmitted(program, other, user));
      status = unmet.length === 1 && unmet[0] === 'its-10' && !module.isCapstone && isModuleEntitled(user, program.slug, key) ? 'Opens after Module 2 Prove It' : 'Locked';
    }
    if (!status) status = stateLabel(moduleCardState(program, key, user, true).state);
    const inner = `<span class="its10-mod-num">${module.number}</span><span><span class="its10-mod-title">${esc(its10Title(module.title))}</span><span class="its10-mod-status">${status}</span></span>`;
    const cls = `its10-mod${done ? ' is-passed' : ''}${current ? ' is-current' : ''}`;
    return `<li>${open ? `<a class="${cls}" href="#/program/${esc(program.slug)}/module/${module.number}"${current ? ' aria-current="page"' : ''}>${inner}</a>` : `<span class="${cls}">${inner}</span>`}</li>`;
  }).join('');
  return `<div class="its10-modlist-head"><strong>Your Modules</strong><span>${keys.filter(passed).length} of ${keys.length} passed</span></div><ul>${items}</ul>`;
}

function its10Home(user, program) {
  if (its10OpenUser !== user.userId) { its10OpenUser = user.userId; its10Open = {}; }
  const module = program.modules['its-10'];
  const steps = its10Steps(user);
  return `<nav class="its10-crumbs" aria-label="Breadcrumb"><ol>
        <li><a href="#/portal">My Programs</a></li>
        <li><a href="#/program/${esc(program.slug)}">IT Help Desk</a></li>
        <li><span aria-current="page">Module 2</span></li>
      </ol></nav>

      <section class="its10-header" aria-labelledby="its10-title">
        <div class="its10-header-top">
          <p class="its10-eyebrow">Module 2 · ${formatInstructionalMinutes(module.durationMinutes)} · Week 1</p>
          <h1 id="its10-title">${esc(its10Title(module.title))}</h1>
          <p class="its10-lede">${esc(ITS10_OBJECTIVE)}</p>
          <div class="its10-header-row">
            <div class="its10-boxes" data-its10-boxes>${its10Boxes(steps)}</div>
            <div class="its10-modules">
              <button type="button" class="its10-modules-button" data-menu-toggle aria-expanded="false" aria-controls="its10-modlist"><i class="ri-menu-2-line" aria-hidden="true"></i> Your Modules <i class="ri-arrow-down-s-line" aria-hidden="true"></i></button>
              <div id="its10-modlist" data-menu-panel role="region" aria-label="Your modules" class="hidden its10-modlist">
                ${its10ModuleList(user, program)}
                <button type="button" class="its10-modlist-close">Close</button>
              </div>
            </div>
          </div>
        </div>
        <nav class="its10-path" aria-label="Module 2 path" data-its10-path>${its10Path(steps)}</nav>
      </section>

      <section class="its10-card its10-progress" aria-labelledby="its10-progress-title" data-its10-progress>${its10Progress(steps)}</section>

      <section class="its10-groups" aria-label="Module steps" data-its10-groups>${its10Groups(steps)}</section>`;
}

// The steps that open as a screen in this page: 2.4 and 2.7. Which one is
// open lives in page memory, and in the browser's history entry for it.
const ITS10_SCREENS = { 'its10-checks': 'check', 'its10-prove-it': 'prove' };
let its10Screen = null;

function viewItsModuleTen(user, program) {
  its10Load(user);
  const topbar = moduleTopbar(user, program, { variant: 'hdesk-v2', moduleNumber: 2 });
  // An open reading (it-support-module-10-player.js), the Knowledge Check or
  // the Prove It instructions take the whole page.
  const screen = its10Player ? its10PlayerHtml(program)
    : its10Screen === 'check' ? its10CheckScreen(program)
      : its10Screen === 'prove' ? its10ProveScreen(program) : '';
  if (screen) {
    return `<div class="its10-shell">
    ${topbar}
    <main class="its01-main" data-its10-main>${screen}</main>
  </div>`;
  }
  return `<div class="its10-shell">
    ${topbar}
    <main class="its01-main">
      ${its10Home(user, program)}

      ${its10Lab1()}
      ${its10PracticeTickets()}

      <section class="its01-section" id="its10-sources" aria-labelledby="its10-sources-title"><div class="its01-section-heading"><span><i class="ri-book-open-line" aria-hidden="true"></i></span><div><p class="its01-kicker">Reference — not a graded step</p><h2 id="its10-sources-title">Sources &amp; Further Reading</h2></div></div>${its10Sources()}</section>
    </main>
  </div>`;
}

/* ----------------------------------------------------------- Re-renders */

// A full redraw after a lab save, keeping scroll and open lessons. The shared
// scroll restore needs the left rail, which this page doesn't have.
function its10Rerender() {
  return render({ silent: true, preserveView: true });
}

// Redraws the parts of the Module 2 home that follow saved work, in place:
// open lessons, the module list's button and focus elsewhere stay as they are.
function its10RefreshHome() {
  const boxes = document.querySelector('.its10-shell [data-its10-boxes]');
  if (!boxes || !its10User) return;
  const steps = its10Steps(its10User);
  boxes.innerHTML = its10Boxes(steps);
  document.querySelector('.its10-shell [data-its10-path]').innerHTML = its10Path(steps);
  document.querySelector('.its10-shell [data-its10-progress]').innerHTML = its10Progress(steps);
  document.querySelector('.its10-shell [data-its10-groups]').innerHTML = its10Groups(steps);
}

// Redraws an open 2.4 or 2.7 screen in place. Focus goes to the control named
// by focusKey, or else to the screen's heading.
function its10ScreenDraw(focusKey) {
  const main = document.querySelector('.its10-shell [data-its10-main]');
  if (!main || !its10Screen || its10Player || !its10User) return;
  const program = PROGRAMS.find((entry) => entry.slug === 'it-support');
  main.innerHTML = its10Screen === 'check' ? its10CheckScreen(program) : its10ProveScreen(program);
  const target = (focusKey && main.querySelector(`[data-k="${focusKey}"]`)) || main.querySelector('[data-its10-quiz-focus]');
  if (target && typeof target.focus === 'function') target.focus({ preventScroll: Boolean(focusKey) });
}

/* ------------------------------------------------------------- Screens */

// The screen a history entry names, for the student signed in.
function its10ScreenEntry(state = typeof history === 'undefined' ? null : history.state) {
  return state && state.its10screen && its10User && state.who === LabRuntime.anonymousStudentId(its10User) ? state.its10screen : null;
}

// Opens 2.4 or 2.7 in the page, or (null) goes back to Module 2 Home. The
// screen gets one history entry, so Back returns to Module Home.
async function its10ScreenShow(screen, tries = 0) {
  // Leaving a lesson unwinds its history entries first (its10PlayerShow(null)).
  if (its10Unwinding && tries < 40) return new Promise((resolve) => { setTimeout(() => resolve(its10ScreenShow(screen, tries + 1)), 50); });
  // The student may have left Module 2 meanwhile: then there is nothing to open.
  if (screen && window.location.hash !== '#/program/it-support/module/2') return;
  const entry = its10ScreenEntry();
  its10Screen = screen;
  if (typeof history !== 'undefined' && history.pushState) {
    if (screen) history[entry ? 'replaceState' : 'pushState']({ its10screen: screen, who: LabRuntime.anonymousStudentId(its10User) }, '');
    else if (entry) history.back();
  }
  await its10Rerender();
  if (typeof window.scrollTo === 'function') window.scrollTo(0, 0);
  const heading = screen && document.querySelector('.its10-shell [data-its10-quiz-focus]');
  if (heading) heading.focus({ preventScroll: true });
}

// Back and Forward between Module Home and an open screen.
function its10ScreenPop(event) {
  if (window.location.hash !== '#/program/it-support/module/2' || !its10User || its10Unwinding || its10Player) return;
  const screen = its10ScreenEntry(event.state);
  if (screen === its10Screen) return;
  its10Screen = screen;
  its10Rerender();
}

// Closes the screen, then moves to a section on Module Home.
async function its10ShowOnHome(id) {
  await its10ScreenShow(null);
  const target = document.getElementById(id);
  if (!target) return;
  target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true });
  target.scrollIntoView();
}

/* -------------------------------------------------------------- Actions */

// True when the account's saved check isn't these answers: not complete, or a
// different first pick on some question.
function its10PicksDiffer() {
  const saved = its10State.checkPicks;
  return its10State.checkCompleted !== true || !saved || ITS10_CHECK.questions.some((_, i) => !Array.isArray(saved[i]) || saved[i][0] !== its10CheckAnswers[i]);
}

// Saves a passing result, with its answers. "Done" shows only once the account
// confirms it (its10CheckCompleted); while it saves, the results say Saving….
// If the account reports the save failed, the saved state goes back to the
// last one the account confirmed (a first pass loses its tick, a passing
// retake keeps the old pass), the results stay on screen and Try Again shows.
// An unknown result counts as saved, as before. Only the newest save may undo
// itself, and a result for another student who has since signed in is ignored.
function its10SaveCheck() {
  const userId = its10User && its10User.userId;
  const picks = its10CheckPicksToSave();
  its10State.checkCompleted = true;
  if (!its10State.checkCompletedAt) its10State.checkCompletedAt = new Date().toISOString();
  its10State.checkPicks = picks;
  const written = { done: true, at: its10State.checkCompletedAt, picks: JSON.parse(JSON.stringify(picks)) };
  const seq = ++its10CheckSaveSeq;
  its10CheckSaveFailed = false;
  its10CheckSaving = true;
  its10Save((ok) => {
    // Another student is on the page now: this result is not theirs.
    if (its10User && its10User.userId !== userId) return;
    if (ok === true) its10CheckConfirmed = written;
    // A newer save owns the page state and the lock now.
    if (seq !== its10CheckSaveSeq) return;
    its10CheckSaving = false;
    const state = its10State;
    if (ok === false && state && its10User) {
      state.checkCompleted = its10CheckConfirmed.done;
      state.checkCompletedAt = its10CheckConfirmed.at;
      state.checkPicks = its10CheckConfirmed.picks;
      its10CheckSaveFailed = true;
      its10Save();
    }
    its10ScreenDraw(ok === false ? 'retry' : 'next-step');
    its10RefreshHome();
  });
}

// One choice on the open question. Nothing says whether it is right.
function its10CheckChoose(choice) {
  const index = its10CheckAt;
  const question = ITS10_CHECK.questions[index];
  if (typeof index !== 'number' || !question || !Number.isInteger(choice) || choice < 0 || choice >= question.choices.length) return;
  its10CheckAnswers[index] = choice;
  its10ScreenDraw(`choice:${choice}`);
}

// Start, Back, Next, Submit, Retake, Try Again and Next: 2.5 on the 2.4 screen.
function its10CheckAction(action) {
  const at = its10CheckAt;
  const answered = typeof at === 'number' && its10CheckAnswers[at] !== undefined;
  if ((action === 'start' || action === 'retake') && !its10CheckSaving) {
    its10CheckAnswers = {};
    its10CheckSaveFailed = false;
    its10CheckAt = 0;
  } else if (action === 'back' && typeof at === 'number' && at > 0) its10CheckAt = at - 1;
  else if (action === 'next' && answered && at < ITS10_CHECK.questions.length - 1) its10CheckAt = at + 1;
  else if (action === 'submit' && its10CheckDone()) {
    its10CheckAt = 'results';
    if (its10State && its10CheckPassed() && its10PicksDiffer()) its10SaveCheck();
  } else if (action === 'retry' && its10CheckSaveFailed && its10CheckDone() && its10CheckPassed()) {
    its10SaveCheck();
    its10ScreenDraw();
    return;
  } else if (action === 'next-step') {
    its10ShowOnHome('its10-lab-2-1');
    return;
  } else return;
  its10ScreenDraw();
}

function wireItsModuleTenLab() {
  const shell = document.querySelector('.its10-shell');
  if (!shell || !its10State) return;
  shell.addEventListener('click', (event) => {
    if (its10PlayerClick(event)) return;
    // Module Home, the breadcrumb's Module 2, Not Yet and Review Lessons point
    // at the page already open: they close the screen.
    if (its10Screen && event.target.closest('a[href="#/program/it-support/module/2"]:not([data-its10-go])')) {
      event.preventDefault();
      its10ScreenShow(null);
      return;
    }
    const go = event.target.closest('[data-its10-go]');
    if (go) {
      event.preventDefault();
      const reading = /^its10-reading-(\d)$/.exec(go.dataset.its10Go);
      if (reading) { its10PlayerShow(Number(reading[1])); return; }
      if (ITS10_SCREENS[go.dataset.its10Go]) { its10ScreenShow(ITS10_SCREENS[go.dataset.its10Go]); return; }
      const target = document.getElementById(go.dataset.its10Go);
      if (!target) return;
      revealCourseCardTarget(target);
      const smooth = !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
      target.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto' });
      return;
    }
    const group = event.target.closest('[data-its10-group]');
    if (group) {
      const open = group.getAttribute('aria-expanded') !== 'true';
      its10Open[group.dataset.its10Group] = open;
      group.setAttribute('aria-expanded', String(open));
      document.getElementById(group.getAttribute('aria-controls')).hidden = !open;
      return;
    }
    const message = event.target.closest('[data-its10-message]');
    if (message) {
      openInstructorMessagePane(message);
      return;
    }
    const choice = event.target.closest('[data-its10-choice]');
    if (choice) {
      its10CheckChoose(Number(choice.dataset.its10Choice));
      return;
    }
    const quiz = event.target.closest('[data-its10-quiz]');
    if (quiz) {
      if (!quiz.disabled) its10CheckAction(quiz.dataset.its10Quiz);
      return;
    }
    const launch = event.target.closest('[data-its10-console-launch]');
    if (launch) {
      if (itsLaunchWalkthrough(event, launch, its10User, ITS10_COACH_ID)) {
        its10State.consoleStarted = true;
        its10Save();
      }
      itsRefreshWalkthroughNotice(its10User, ITS10_COACH_ID, [ITS10_LAB1_KEY], ITS10_LAB1_START);
    }
  });
  // The choices are one radio group: the arrow keys move the choice.
  shell.addEventListener('keydown', (event) => {
    const radio = event.target.closest && event.target.closest('[data-its10-choice]');
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
    if (!radio || !step || typeof its10CheckAt !== 'number') return;
    event.preventDefault();
    const count = ITS10_CHECK.questions[its10CheckAt].choices.length;
    its10CheckChoose((Number(radio.dataset.its10Choice) + step + count) % count);
  });
}

if (typeof window !== 'undefined' && window.addEventListener) {
  window.addEventListener('popstate', its10ScreenPop);
  // Leaving the module closes the screen, so coming back starts on Home.
  window.addEventListener('hashchange', () => {
    if (window.location.hash !== '#/program/it-support/module/2') its10Screen = null;
  });
}

/* ------------------------------------------- Lab 2.5 and Lab 2.6 saves */

// Lab 2.5's finished work: the coach's last work step, read from the cleaned
// snapshot (itsCleanCoachWork): the mouse ticket HD-2162 resolved, with its
// knowledge draft in Review. The coach shows Finish only after that step, but
// a reopened ticket or an old tab could still send a message.
const ITS10_LAB1_LAST_TICKET = 'HD-2162';
function its10Lab1Complete(work) {
  const ticket = work && Array.isArray(work.tickets) ? work.tickets.find((entry) => entry.id === ITS10_LAB1_LAST_TICKET) : null;
  const done = ticket && (ticket.status === 'Resolved' || ticket.status === 'Closed');
  return Boolean(done && ticket.console && ticket.console.kbDraft === 'Review');
}

async function its10ReceiveCoachCompletion(event) {
  if (!event.data || event.data.type !== 'mnt-coach-complete' || event.data.id !== ITS10_COACH_ID) return;
  if (event.origin !== new URL(SIM_ORIGIN).origin) return;
  const user = await currentUser();
  if (!user) { itsConfirmCoachReceipt(event, false); return; }
  const wrongStudent = itsCoachStudentMismatch(event, user);
  if (wrongStudent) { itsConfirmCoachReceipt(event, false, wrongStudent); return; }

  const work = itsCleanCoachWork(event.data.work);
  const coachKey = `${user.userId}|${ITS10_COACH_ID}`;
  if (!its10Lab1Complete(work)) {
    itsIncompleteWalkthroughs.add(coachKey);
    itsRefreshWalkthroughNotice(user, ITS10_COACH_ID, [ITS10_LAB1_KEY], ITS10_LAB1_START);
    itsConfirmCoachReceipt(event, false, 'incomplete');
    return;
  }
  itsIncompleteWalkthroughs.delete(coachKey);

  // Submit first: Lab 2.5 counts as complete only once the portal has its
  // attempt (saved now, or already waiting or approved).
  const received = await itsSubmitWalkthroughLabs(user, 'its-10', [ITS10_LAB1_KEY], work);
  its10User = user;
  if (received) {
    const saved = LabRuntime.load(ITS10_STATE_ID, user, ITS10_DEFAULT_STATE);
    saved.consoleStarted = true;
    saved.consoleCompleted = true;
    LabRuntime.save(ITS10_STATE_ID, user, saved);
    its10State = saved;
    if (typeof markModuleLabComplete === 'function') markModuleLabComplete(user, 'it-support', 'its-10', ITS10_LAB1_KEY);
  }
  itsConfirmCoachReceipt(event, received);

  if (!document.querySelector('.its10-shell')) return;
  its10Rerender();
  const section = document.getElementById('its10-lab-2-1');
  if (section) section.scrollIntoView({ block: 'start' });
}

// Lab 2.6's completion: the simulator's practice set says its three tickets
// are closed (ui/helpdesk.js hdPracticeReport; the set's `complete` list in
// ui/helpdesk-data.js). Saved once, as a lab attempt with no score and no
// answers: completion, its time and the ticket ids. Every message gets an
// answer, so the simulator can say whether it was saved.
const ITS10_PRACTICE_TICKETS = ['HD-2155', 'HD-2156', 'HD-2157'];
const ITS10_PRACTICE_LOCK_MS = 15000;
function its10StorageGet(key) { try { return localStorage.getItem(key); } catch (_) { return null; } }
function its10StorageSet(key, value) { try { localStorage.setItem(key, value); } catch (_) { /* storage blocked: no lock */ } }
function its10StorageRemove(key) { try { localStorage.removeItem(key); } catch (_) { /* storage blocked */ } }

async function its10ReceivePracticeCompletion(event) {
  const data = event.data;
  if (!data || data.type !== 'mnt-practice-complete' || data.id !== 'its-10') return;
  if (event.origin !== new URL(SIM_ORIGIN).origin) return;
  const reply = (saved, reason) => {
    if (!event.source || typeof event.source.postMessage !== 'function') return;
    event.source.postMessage({ type: 'mnt-practice-received', id: 'its-10', nonce: data.nonce, saved: saved === true, ...(reason ? { reason } : {}) }, event.origin);
  };
  const user = await currentUser();
  if (!user) { reply(false, 'signed-out'); return; }
  const wrongStudent = itsCoachStudentMismatch(event, user);
  if (wrongStudent) { reply(false, wrongStudent); return; }
  const tickets = Array.isArray(data.tickets) ? data.tickets : [];
  if (tickets.length !== ITS10_PRACTICE_TICKETS.length || !ITS10_PRACTICE_TICKETS.every((id) => tickets.includes(id))) { reply(false, 'incomplete'); return; }
  // Already recorded (as loaded at sign-in, or saved on this page).
  if (itsLabSubmitted(user, ITS10_PRACTICE_KEY)) { reply(true); return; }
  if (itsLabSubmitting(user, ITS10_PRACTICE_KEY)) { reply(false, 'busy'); return; }
  // lab_attempts allows many rows per lab and this lab has no
  // course_module_labs row, so the database won't refuse a second record.
  // Another course page tab in this browser may be saving right now (the
  // lock), or may already have saved (the database read): either way, no
  // second record.
  const lock = `mnt.practice-save.${user.userId}.${ITS10_PRACTICE_KEY}`;
  const held = Number(its10StorageGet(lock)) || 0;
  if (Date.now() - held < ITS10_PRACTICE_LOCK_MS) { reply(false, 'busy'); return; }
  its10StorageSet(lock, String(Date.now()));
  let saved = false;
  try {
    const existing = await its10SavedPracticeAttempt(user);
    if (existing === null) { reply(false, 'save-failed'); return; }
    if (existing) {
      user.latestLabAttemptByKey = { ...(user.latestLabAttemptByKey || {}), [ITS10_PRACTICE_KEY]: existing };
      saved = true;
    } else {
      saved = await itsSubmitLabAttempt(user, 'its-10', ITS10_PRACTICE_KEY, {
        state: 'complete', result: { source: 'mnt-practice-complete', practiceSet: 'its-10', tickets: ITS10_PRACTICE_TICKETS.slice() },
      });
    }
  } finally {
    its10StorageRemove(lock);
  }
  if (saved && typeof markModuleLabComplete === 'function') markModuleLabComplete(user, 'it-support', 'its-10', ITS10_PRACTICE_KEY);
  reply(saved, saved ? '' : 'save-failed');
  its10User = user;
  if (document.querySelector('.its10-shell')) its10Rerender();
}

// The student's saved Lab 2.6 record, read from the database: the attempt
// (in the shape latestLabAttemptByKey holds), false when there is none, or
// null when the read failed. A superseded or returned record doesn't count.
async function its10SavedPracticeAttempt(user) {
  if (typeof mntSupabase === 'undefined') return null;
  try {
    const { data, error } = await mntSupabase.from('lab_attempts')
      .select('completed_at, reviewed_at, redo_requested, superseded_at')
      .eq('user_id', user.userId).eq('lab_key', ITS10_PRACTICE_KEY)
      .not('completed_at', 'is', null)
      .order('completed_at', { ascending: false });
    if (error) { console.error('Lab 2.6 completion read failed', error); return null; }
    const row = Array.isArray(data) ? data.find((entry) => entry && !entry.superseded_at && entry.redo_requested !== true) : null;
    return row ? { completedAt: row.completed_at, reviewedAt: row.reviewed_at || null, redoRequested: row.redo_requested === true, supersededAt: row.superseded_at || null } : false;
  } catch (error) {
    console.error('Lab 2.6 completion read threw', error);
    return null;
  }
}

// A Prove It message changed the attempt: show it if this page is open.
function its10ProveChanged() {
  if (document.querySelector('.its10-shell')) its10Rerender();
}

function its10OnMessage(event) {
  itsProveReceiveMessage(event, { moduleKey: 'its-10', labKey: ITS10_PROVE_KEY, onChange: its10ProveChanged });
  return Promise.all([its10ReceivePracticeCompletion(event), its10ReceiveCoachCompletion(event)]);
}

registerModuleLab({
  program: 'it-support', moduleNumber: 2, moduleKey: 'its-10',
  view: viewItsModuleTen, wire: wireItsModuleTenLab, onMessage: its10OnMessage,
});
