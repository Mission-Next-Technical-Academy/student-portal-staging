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
 * The shared engine (it-support-learn-engine.js) draws Module Home, the
 * lessons one page at a time (pages: it-support-module-10-player.js), the
 * Knowledge Check and the Prove It screens from this data.
 *
 * Block types (HdeskLearn's blocks): h (sub-heading), h5 (a smaller heading under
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
      { p: 'Every ticket you work has these fields. Fill in each one. When a ticket asks for a **Class** (Incident, Service request or Security incident), choose Security incident for phishing, malware, a suspicious sign-in or any suspected compromise.' },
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
    caption: 'Find the Impact level, then its Urgency level. That cell is the priority.',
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

// The engine draws the shapes and sizes the text (HdeskLearn.svg, HdeskLearn.DG);
// the three layouts below are Module 2's own.
const ITS10_DG = HdeskLearn.DG;
const { wrap: its10Wrap, boxHeight: its10BoxHeight, box: its10Box, arrow: its10Arrow, label: its10Label, markers: its10Markers } = HdeskLearn.svg;
function its10Svg(key, layout, width, height, body) {
  return HdeskLearn.svg.frame(ITS10_DIAGRAMS[key].title, `its10-dg-${key}-desc`, layout, width, height, body);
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
  // Characters per line in a given width, at the layout's text size (DG).
  const fit = (room) => Math.floor(room / (g.text * g.charW));
  const textLines = its10Wrap(hold.text, fit(w - 2 * g.pad));
  const titleY = y + g.pad + g.title;
  const chipH = g.lh + 12;
  const chipTop = titleY + g.lh + (textLines.length - 1) * g.lh + 14;
  const pauseLines = its10Wrap(hold.pause, fit(w - 24));
  const labelY = chipTop + chipH + g.llh;
  const restTop = labelY + (pauseLines.length - 1) * g.llh + 12;
  const bottom = restTop + 3 * (chipH + 6) - 6 + 12;
  body += `<rect class="its01-dg-box" x="${x}" y="${y}" width="${w}" height="${bottom - y}" rx="10"/>`;
  body += `<text class="its01-dg-title" x="${x + g.pad}" y="${titleY}">${esc(hold.title)}</text>`;
  body += textLines.map((line, i) => `<text class="its01-dg-text" x="${x + g.pad}" y="${titleY + (i + 1) * g.lh}">${esc(line)}</text>`).join('');
  hold.reasons.forEach((reason, i) => {
    const chipY = i === 0 ? chipTop : restTop + (i - 1) * (chipH + 6);
    body += `<rect class="its01-dg-box${i === 0 ? ' its01-dg-hl' : ''}" x="${x + 12}" y="${chipY}" width="${w - 24}" height="${chipH}" rx="8"/>`;
    body += `<text class="${i === 0 ? 'its01-dg-sub' : 'its01-dg-text'}" x="${cx}" y="${chipY + chipH / 2 + Math.round(g.text * 0.35)}" text-anchor="middle">${esc(reason)}</text>`;
  });
  body += its10Label(hold.pause, cx, labelY, 'middle', true, fit(w - 24), g);
  y = bottom;
  // Room between On Hold and Resolved for the reopen label, between the two edge arrows.
  const reopenLines = its10Wrap(d.reopen, fit(width - 56));
  body += its10Label(d.reopen, width / 2, y + g.llh + 4, 'middle', true, fit(width - 56), g);
  y += g.llh + 4 + (reopenLines.length - 1) * g.llh + 14;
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

  // Narrow: one block per impact row, its three cells one under another
  // (three across would not fit the text size).
  const width = 320, cw = 300, gap = 4, ch = g.lh + 14;
  const fit = (room) => Math.floor(room / (g.text * g.charW));
  const legendLines = its10Wrap(d.legend, fit(cw));
  body += its10Label(d.legend, width / 2, g.llh - 4, 'middle', false, fit(cw), g);
  let y = g.llh - 4 + (legendLines.length - 1) * g.llh + 16;
  d.rows.forEach((r, ri) => {
    const textLines = its10Wrap(r.text, fit(cw));
    const titleY = (ri ? 16 : 0) + g.title;
    body += `<text class="its01-dg-title" x="10" y="${y + titleY}">${esc(r.title)}</text>`;
    body += textLines.map((line, i) => `<text class="its01-dg-text" x="10" y="${y + titleY + (i + 1) * g.lh}">${esc(line)}</text>`).join('');
    const cellsTop = y + titleY + textLines.length * g.lh + 10;
    r.cells.forEach((cell, ci) => {
      body += its10Cell(cell, 10, cellsTop + ci * (ch + gap), cw, ch, [`Urgency ${ci + 1} · ${cell}`]);
    });
    y = cellsTop + 3 * (ch + gap) - gap;
  });
  y += 16;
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
const ITS10_OBJECTIVE = 'By the end of this module you can log, categorize, and prioritize any ticket with Impact × Urgency, keep it inside its SLA, and tell an incident from a request. You can move a ticket through its states correctly, write work notes and customer notes to the Northstar standard, and find, attach, and draft knowledge base articles.';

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

// Called by the engine on every draw (HdeskLearn: its page memory and the
// check's confirmed state follow the student signed in). options.onResult
// hears a resend of this browser's unconfirmed save (LabRuntime.loadCaseState).
function its10Load(user, options) {
  its10State = LabRuntime.loadCaseState(ITS10_STATE_ID, 'its-10', user, ITS10_DEFAULT_STATE, options);
  // The simulator's popup message is the only way a walkthrough is recorded;
  // a return by link only shows that it wasn't (see itsNoteCoachReturn).
  itsNoteCoachReturn(user, ITS10_COACH_ID, [ITS10_LAB1_KEY]);
  if (typeof markModuleContentOpened === 'function') markModuleContentOpened(user, 'it-support', 'its-10');
  return its10State;
}

// The same debounced case-state write as Module 1's check. With onResult, the
// caller hears whether the account saved it (the engine's check save).
function its10Save(onResult) {
  const user = its10Learn.user;
  if (user && its10State) LabRuntime.saveCaseState(ITS10_STATE_ID, 'its-10', user, its10State, onResult ? { onResult } : {});
}

/* ------------------------------------------------------- Knowledge check */

/* Step 2.4, a screen of its own (drawn by the engine). The student answers
 * all five questions with no right/wrong feedback, submits, then sees every
 * result at once. It's done when a submitted result is 70% or more (4 of 5):
 * only then is it saved to the account, with the answers. Not graded: no lab
 * attempt, no score saved, gates nothing. A lower retake saves nothing, so a
 * saved pass stays. */
const ITS10_CHECK_PASS_TENTHS = 7;

/* ------------------------------------------------------------- Sections */

// Lab 2.5: the hd-m10 coach on the practice queue in the IT Service Desk
// simulator (ui/helpdesk-coaches.js). Since 2026-11-20 Module 2 completes on
// its Prove It (course_module_labs, 20261120213000), so this lab is
// Practice It: not graded, no score.
function its10Lab1() {
  const button = itsWalkthroughButton(its10Learn.user, [ITS10_LAB1_KEY]);
  return `<section class="its01-section its01-lab-section" id="its10-lab-2-1" aria-labelledby="its10-lab-2-1-title">
    <div class="its01-section-heading"><span>1</span><div><p class="its01-kicker">Practice It · coached</p><h2 id="its10-lab-2-1-title">${esc(itsLabTitle(ITS10_LAB1_KEY))}</h2></div></div>
    <p class="its01-instruction">Work a six-ticket morning queue in the IT Service Desk simulator. Add the queue columns, set Impact and Urgency on every ticket, convert a request, link two tickets about one outage, put the queue in order, send a security ticket to the SOC, pause a ticket while you wait on the caller, attach a knowledge article, write a work note and a customer note, and resolve a ticket with a knowledge draft. Then, from an approved request, issue a new starter’s laptop, headset and app license and hand the setup to Desktop Support. A coach walks you through every step.</p>
    <p class="its01-instruction">Practice: not graded. Feedback only, no score.</p>
    <a class="itsw-evidence-button" data-its10-console-launch href="${esc(itsCoachLaunchHref(ITS10_COACH_ID, its10Learn.user))}" target="_blank" rel="opener">
      <i class="${button.icon}" aria-hidden="true"></i> ${{ redo: 'Redo the walkthrough', review: 'Review the walkthrough', start: ITS10_LAB1_START }[button.mode]}
    </a>
    ${itsWalkthroughNoticeHtml(its10Learn.user, ITS10_COACH_ID, [ITS10_LAB1_KEY], ITS10_LAB1_START)}
    ${itsLabStatusHtml(its10Learn.user, ITS10_LAB1_KEY, { label: 'Lab 2.5', prefix: 'its01', pendingText: 'Complete the guided walkthrough in the simulator to finish this lab.' })}
    ${itsRedoNoticeHtml(its10Learn.user, [{ key: ITS10_LAB1_KEY, action: 'Run the walkthrough again to resubmit this lab.' }])}
  </section>`;
}

// Lab 2.6, Module 2's unguided tickets (2-A to 2-G), not graded: the
// simulator opens just these tickets in their own saved shift
// (?practice=its-10, ui/helpdesk.js), with feedback but no score. Opened
// with an opener, so once all seven are done the simulator can report it
// (its10ReceivePracticeCompletion).
function its10PracticeTicketsHref(user) {
  const student = typeof LabRuntime !== 'undefined' ? LabRuntime.anonymousStudentId(user) : '';
  return `${SIM_ORIGIN}?practice=its-10&student=${encodeURIComponent(student)}#/helpdesk/tickets`;
}
function its10PracticeTickets() {
  return `<section class="its01-section its01-lab-section" id="its10-practice-tickets" aria-labelledby="its10-practice-tickets-title">
    <div class="its01-section-heading"><span>2</span><div><p class="its01-kicker">Practice It · on your own</p><h2 id="its10-practice-tickets-title">${esc(itsLabTitle(ITS10_PRACTICE_KEY))}</h2></div></div>
    <p class="its01-instruction">Seven tickets to work on your own. Three are waiting: Omar Haddad says his new assistant can’t use his calendar, Ines Calder writes back that the badge printer is still broken, and Marcus Lee hasn’t answered since Monday. Four more arrive on the next day: a dead dock, a leaver’s equipment, a copier that says call for service and an incident report. Decide what each ticket really is, follow the knowledge base and Northstar policy, and keep each SLA honest. Press Check my work on a ticket for feedback.</p>
    <p class="its01-instruction">Practice: not graded. Your answers aren’t sent. Finish all seven tickets. The simulator then tells this page, and your account records that you completed Lab 2.6.</p>
    <a class="itsw-evidence-button" data-its10-practice-launch href="${esc(its10PracticeTicketsHref(its10Learn.user))}" target="_blank" rel="opener">
      <i class="ri-play-list-line" aria-hidden="true"></i> Open the practice tickets
    </a>
    ${itsLabStatusHtml(its10Learn.user, ITS10_PRACTICE_KEY, { label: 'Lab 2.6', prefix: 'its01', pendingText: 'Finish all seven tickets.' })}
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
 * save nothing. The engine locks the Prove It until the labs are done or
 * submitted (2026-12-26).
 * No row shows minutes (2026-12-20): every Module Home shows the same
 * progress card, and only this module had step times. The filed minutes stay
 * in portal/data.js. */
const ITS10_STEPS = [
  { num: '2.1', section: 'learn', icon: 'ri-book-open-line', reading: 1, target: 'its10-reading-1', short: 'A Ticket’s Life', title: 'A Ticket’s Life in ServiceNow' },
  { num: '2.2', section: 'learn', icon: 'ri-book-open-line', reading: 2, target: 'its10-reading-2', short: 'Impact and SLAs', title: 'Impact, Urgency, Priority, and SLAs' },
  { num: '2.3', section: 'learn', icon: 'ri-book-open-line', reading: 3, target: 'its10-reading-3', short: 'Notes and KB', title: 'Writing for Two Audiences and Using the Knowledge Base' },
  { num: '2.4', section: 'learn', icon: 'ri-question-line', check: 'check', target: 'its10-checks', short: 'Knowledge Check', title: 'Knowledge Check' },
  { num: '2.5', section: 'practice', icon: 'ri-tools-line', labKey: ITS10_LAB1_KEY, target: 'its10-lab-2-1', short: 'Guided Lab', title: 'Guided Lab' },
  { num: '2.6', section: 'practice', icon: 'ri-tools-line', labKey: ITS10_PRACTICE_KEY, target: 'its10-practice-tickets', short: 'Practice Tickets', title: 'Practice Tickets' },
  { num: '2.7', section: 'prove', icon: 'ri-award-line', labKey: ITS10_PROVE_KEY, target: 'its10-prove-it', short: 'Assessment Lab', title: 'Assessment Lab' },
];
const ITS10_PROVE_SUMMARY = 'Work a new ticket queue on your own in the IT Service Desk simulator. Set Impact, Urgency, and Class on every ticket, link tickets about one outage, put the queue in work order, give your reasons, and rewrite one weak ticket. Plan on about 20 minutes.';

// Module Home and the screens are the engine's; below Home, Module 2's labs
// and Further Reading.
function viewItsModuleTen(user, program) {
  return its10Learn.view(user, program, {
    after: () => `${its10Lab1()}
      ${its10PracticeTickets()}

      <section class="its01-section" id="its10-sources" aria-labelledby="its10-sources-title"><div class="its01-section-heading"><span><i class="ri-book-open-line" aria-hidden="true"></i></span><div><p class="its01-kicker">Reference — not a graded step</p><h2 id="its10-sources-title">Sources &amp; Further Reading</h2></div></div>${its10Sources()}</section>`,
  });
}

// The engine wires the page; Module 2 adds its Lab 2.5 launch.
function wireItsModuleTenLab() {
  its10Learn.wire((event) => {
    const launch = event.target.closest('[data-its10-console-launch]');
    if (launch) {
      if (itsLaunchWalkthrough(event, launch, its10Learn.user, ITS10_COACH_ID)) {
        its10State.consoleStarted = true;
        its10Save();
      }
      itsRefreshWalkthroughNotice(its10Learn.user, ITS10_COACH_ID, [ITS10_LAB1_KEY], ITS10_LAB1_START);
    }
  });
}

/* ------------------------------------------- Lab 2.5 and Lab 2.6 saves */

// Lab 2.5's finished work, read from the cleaned snapshot (itsCleanCoachWork):
// Part A, the mouse ticket HD-2162 resolved with its knowledge draft in Review,
// and Part B (2026-12-28), the new starter request HD-2276 with every result
// recorded and the request still open. The coach shows Finish only after both,
// but a reopened ticket or an old tab could still send a message.
const ITS10_LAB1_LAST_TICKET = 'HD-2162';
const ITS10_LAB1_PART_B = 'HD-2276';
function its10PartBComplete(ticket) {
  const work = ticket && ticket.console;
  if (!work || ['Resolved', 'Closed', 'Canceled'].includes(ticket.status)) return false;
  const assets = work.assets || { records: [], stock: [], licenses: [] };
  const checklist = work.checklist || { ticked: [], notes: {} };
  const purchase = work.purchase || {};
  return [
    assets.records.some((row) => row.id === 'NS-LT-0468' && row.assignedTo === 'Jada Whitcomb'),
    Boolean(work.classification && work.classification.ci === 'NS-LT-0468'),
    assets.stock.some((row) => row.item === 'USB headset' && row.to - row.from === -1),
    purchase.catalog === 'Hardware purchase',
    assets.licenses.some((row) => row.name === 'Customer Service phone app' && row.assigned.includes('Jada Whitcomb')),
    (work.tasks || []).some((task) => task.group === 'Desktop Support (Tier 2)' && task.kb === 'KB-0125' && ['server', 'site', 'queue'].every((key) => task.fields[key])),
    checklist.ticked.includes('laptop') && Boolean(checklist.notes.accessories),
    Array.isArray(work.noteMissing) && !work.noteMissing.length && work.comments > 0,
  ].every(Boolean);
}
function its10Lab1Complete(work) {
  const find = (id) => (work && Array.isArray(work.tickets) ? work.tickets.find((entry) => entry.id === id) : null);
  const ticket = find(ITS10_LAB1_LAST_TICKET);
  const done = ticket && (ticket.status === 'Resolved' || ticket.status === 'Closed');
  return Boolean(done && ticket.console && ticket.console.kbDraft === 'Review') && its10PartBComplete(find(ITS10_LAB1_PART_B));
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
  const received = await itsSubmitWalkthroughLabs(user, 'its-10', [ITS10_LAB1_KEY], work, [ITS10_LAB1_LAST_TICKET, ITS10_LAB1_PART_B]);
  const stillSignedIn = await itsStillSignedIn(user);
  if (stillSignedIn) its10Learn.user = user;
  if (received) {
    const saved = LabRuntime.load(ITS10_STATE_ID, user, ITS10_DEFAULT_STATE);
    saved.consoleStarted = true;
    saved.consoleCompleted = true;
    LabRuntime.save(ITS10_STATE_ID, user, saved);
    if (stillSignedIn) its10State = saved;
    if (typeof markModuleLabComplete === 'function') markModuleLabComplete(user, 'it-support', 'its-10', ITS10_LAB1_KEY);
  }
  itsConfirmCoachReceipt(event, received);

  // Another student signed in meanwhile: their page is not redrawn or scrolled.
  if (!stillSignedIn || !document.querySelector('.its10-shell')) return;
  its10Learn.rerender();
  const section = document.getElementById('its10-lab-2-1');
  if (section) section.scrollIntoView({ block: 'start' });
}

// Lab 2.6's completion: the simulator's practice set says its seven tickets
// are done (ui/helpdesk.js hdPracticeReport; the set's `complete` list in
// ui/helpdesk-data.js). Saved once, as a lab attempt with no score and no
// answers: completion, its time and the ticket ids. Every message gets an
// answer, so the simulator can say whether it was saved.
const ITS10_PRACTICE_TICKETS = ['HD-2155', 'HD-2156', 'HD-2157', 'HD-2277', 'HD-2278', 'HD-2279', 'HD-2280'];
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
        state: 'complete', result: { source: 'mnt-practice-complete', practiceSet: 'its-10', tickets: ITS10_PRACTICE_TICKETS.slice(), parts: ITS10_PRACTICE_TICKETS.slice() },
      });
    }
  } finally {
    its10StorageRemove(lock);
  }
  if (saved && typeof markModuleLabComplete === 'function') markModuleLabComplete(user, 'it-support', 'its-10', ITS10_PRACTICE_KEY);
  reply(saved, saved ? '' : 'save-failed');
  // Another student signed in meanwhile: their page is not redrawn.
  if (!(await itsStillSignedIn(user))) return;
  its10Learn.user = user;
  if (document.querySelector('.its10-shell')) its10Learn.rerender();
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
  if (document.querySelector('.its10-shell')) its10Learn.rerender();
}

function its10OnMessage(event) {
  itsProveReceiveMessage(event, { moduleKey: 'its-10', labKey: ITS10_PROVE_KEY, onChange: its10ProveChanged });
  return Promise.all([its10ReceivePracticeCompletion(event), its10ReceiveCoachCompletion(event)]);
}

const its10Learn = HdeskLearn.register({
  moduleKey: 'its-10', moduleNumber: 2, program: 'it-support',
  keepPrefix: 'its10-player-',
  // Lesson 2.3's answer options moved on 2026-12-16: older saved picks are dropped.
  placeVersions: { 3: 2 },
  lessons: ITS10_LESSONS,
  player: ITS10_PLAYER,
  parts: ITS10_PARTS,
  diagrams: { data: ITS10_DIAGRAMS, draw: ITS10_DIAGRAM_DRAW, words: its10DiagramWords },
  steps: ITS10_STEPS,
  objective: ITS10_OBJECTIVE,
  checks: { check: { data: ITS10_CHECK, saved: ['checkCompleted', 'checkCompletedAt', 'checkPicks'], passTenths: ITS10_CHECK_PASS_TENTHS } },
  prove: { labKey: ITS10_PROVE_KEY, prepLabKey: ITS10_LAB1_KEY, prepLabName: 'Lab 2.5', summary: ITS10_PROVE_SUMMARY, nextModule: 3 },
  state: { id: ITS10_STATE_ID, load: its10Load, save: its10Save, get: () => its10State },
});
// A saved "done" from elsewhere (itsReadingSet) redraws Module Home.
itsReadingsRegister('its-10', () => its10Learn.user, () => its10Learn.refreshHome());

registerModuleLab({
  program: 'it-support', moduleNumber: 2, moduleKey: 'its-10',
  view: viewItsModuleTen, wire: wireItsModuleTenLab, onMessage: its10OnMessage,
});
