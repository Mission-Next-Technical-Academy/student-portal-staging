/* Module 1 (key its-01): the Learn It player's data (2026-12-17).
 *
 * The shared engine (it-support-learn-engine.js) draws the player: one page at
 * a time. Reading text is never copied here: a page lists the positions of its
 * blocks, and a part draws a block's own text. Start Here is built from the
 * whole filed lesson ITS01_LESSONS[0] (blocks 0 to 27), so `at` indexes that
 * lesson's blocks. Blocks 5 and 7 are the titles of pages 3 and 6, so no page
 * lists them: the title is the block.
 *
 * Lessons 1.1 to 1.3 (readings 1 to 3 of ITS01_LESSONS[1]) are plain pages for
 * now, with no checks and no interactive parts: each page lists its blocks as
 * the lesson files them. `at` counts from the block after the "Reading N"
 * heading.
 *
 * Start Here's AUP part (`aup`) and orientation check (`orientation`) need this
 * module's saved state, so they live in it-support-module-01.js. Part memory
 * (ticks, opened parts) is in the page only: a reload starts those over.
 *
 * Saved to the account: only Start Here's AUP acknowledgement and orientation
 * check (its01-lms-validation-v1) and a reading's done date (itsReadingSet). */

const ITS01_PLAYER = {
  start: [
    {
      title: 'How This Program Runs', at: [0, 1], swap: { 1: 'how' },
      check: {
        q: 'Which of these do you need to finish the program?',
        answer: 1,
        options: [
          ['Pass a certification exam at the end', 'Look again at what it takes to finish. Exams come up on this page.'],
          ['Attend at least 80% of live sessions', 'Attendance is one of the four things you need to finish.'],
          ['Attend at least half of live sessions', 'That is not the school’s rule. Read what it takes to finish again.'],
        ],
      },
    },
    {
      title: 'Find Your Way Around the LMS', at: [2, 3, 4], swap: { 4: 'find' },
      check: {
        q: 'Where do your lab score and your instructor’s feedback show up?',
        answer: 1,
        options: [
          ['In an email after every lab you submit', 'Email is not where the school posts your results.'],
          ['On the module’s card, once they’re finalized', 'Open See your marked lab on the module’s card.'],
          ['On the practice ticket screen, right away', 'Practice tickets are not graded, so no score appears there.'],
        ],
      },
    },
    {
      title: 'Technology Setup', at: [6], after: { 6: 'tech' },
      check: {
        q: 'How much memory (RAM) does your laptop need for this course?',
        answer: 1,
        options: [
          ['At least 4 GB', 'That is not the number the School Catalog gives.'],
          ['At least 8 GB', '8 GB is the minimum.'],
          ['At least 32 GB', 'That is not the number the School Catalog gives.'],
        ],
      },
      more: [
        {
          q: 'Where does every lab in this course run?',
          answer: 1,
          options: [
            ['In an app you install on your laptop', 'You don’t install anything for labs.'],
            ['In the browser-based simulator', 'Every lab runs in the IT Service Desk simulator in your browser.'],
            ['In a remote desktop the school mails you', 'Nothing is mailed to you. Check the page again.'],
          ],
        },
      ],
    },
    {
      title: 'Getting Help', at: [9, 10], swap: { 10: 'help' },
      check: {
        q: 'What should your email to technical support include?',
        answer: 1,
        options: [
          ['Your password, so they can test your account', 'Never send a password to anyone, including support.'],
          ['What you were doing, what you saw and when', 'Add a screenshot if you can. It’s the same habit you’ll use on tickets.'],
          ['Only your name and the word “urgent”', 'A name and a rush word tell support nothing about the problem.'],
        ],
      },
      more: [
        {
          q: 'How soon does your instructor answer an academic question you send on a Tuesday?',
          answer: 0,
          options: [
            ['Within 24 hours', 'Weekends and holidays don’t count toward the 24 hours.'],
            ['Within 1 hour', 'That is not the promised time. Check the instructional support card.'],
            ['Within 5 business days', 'That is not the promised time. Check the instructional support card.'],
          ],
        },
      ],
    },
    {
      title: 'Chain of Command', at: [11, 12], swap: { 12: 'chain' },
      check: {
        q: 'Your concern is still not resolved after the Program Director reviews it. Who is next?',
        answer: 1,
        options: [
          ['Your instructor, a second time', 'Your instructor was the first step. The chain moves up from there.'],
          ['The On-Site Administrator', 'The Cofounder & President is the next step.'],
          ['The other students in your cohort', 'Classmates aren’t part of the chain of command.'],
        ],
      },
    },
    // Blocks 7 and 8 come after blocks 9 to 12 here. No check: the AUP is the gate.
    { title: 'Acceptable Use Policy', at: [8], after: { 8: 'aup' } },
    {
      title: 'Attendance, Integrity and AI Tools', at: [13, 14, 15, 16, 17, 18, 19],
      swap: { 15: 'policy', 16: 'shown', 17: 'shown', 18: 'shown', 19: 'aiRule' }, after: { 19: 'ai' },
      check: {
        q: 'What can happen to a student who plagiarizes or cheats?',
        answer: 0,
        options: [
          ['They can be dismissed from the program', 'It’s grounds for dismissal under the Student Conduct & Dismissal Policy.'],
          ['They get a reminder email, nothing more', 'The policy says something else. Check the Academic Integrity card.'],
          ['They lose 5 points on that one lab', 'The policy says something else. Check the Academic Integrity card.'],
        ],
      },
    },
    {
      title: 'Grades, Records and Your Calendar', at: [20, 21, 22, 23, 24, 25, 26, 27],
      swap: { 21: 'grades', 22: 'more', 23: 'shown', 24: 'shown', 25: 'shown', 26: 'shown', 27: 'shown' },
      check: {
        q: 'Your cumulative grade drops to 68%. What happens?',
        answer: 1,
        options: [
          ['You’re dismissed from the program that day', 'That is not what the school does at this point. Read the paragraph under the grade scale.'],
          ['You’re on academic probation for one week', 'If it doesn’t improve, you may be dismissed.'],
          ['Nothing happens until the final week', 'The 70% line applies the whole time, not just at the end.'],
        ],
      },
      more: [
        {
          q: 'You fail a Prove It a second time. What happens before your next try?',
          answer: 0,
          options: [
            ['You meet with your instructor first', 'You have 3 attempts, and the meeting comes before the third.'],
            ['You restart the whole module first', 'You don’t restart the module. Check the paragraph under the grade scale.'],
            ['You wait one full week first', 'There’s no waiting period. Check the paragraph under the grade scale.'],
          ],
        },
      ],
    },
    // No blocks, no Check Your Understanding box: the orientation check is the page.
    { title: 'Orientation Check', at: [], parts: ['orientation'] },
  ],
  // Lessons 1.1 to 1.3. `at` counts from the block after the lesson's "Reading N" heading.
  1: [
    {
      title: 'What the Company Runs On', at: [0, 1, 2], swap: { 1: 'stack', 2: 'assetTag' },
      check: {
        q: 'Which of these is an endpoint?',
        answer: 1,
        options: [
          ['The office Wi-Fi', 'Wi-Fi is part of what links devices to each other and to the internet.'],
          ['A conference-room tablet', 'It is a device that people use.'],
          ['The company’s shared storage', 'Something that does one job for everyone is not a device a person uses.'],
        ],
      },
      more: [
        {
          q: 'Two laptops in a department look exactly alike. Which detail tells the desk precisely which one has the problem?',
          answer: 2,
          options: [
            ['The user’s name', 'A person can use more than one device, so a name does not point to a single one.'],
            ['The department', 'Many devices share a department.'],
            ['The asset tag', 'The tag’s ID links the device to its record, so there is no guessing.'],
          ],
        },
      ],
    },
    {
      title: 'Support Tiers', at: [3, 4, 5, 6], swap: { 4: 'tiers', 5: 'callout' }, after: { 4: 'tierSort' },
      check: {
        q: 'A caller’s Wi-Fi icon shows “no internet” on one laptop. Who takes the first look?',
        answer: 2,
        options: [
          ['Tier 3, because it is a network problem', 'Tier 3 owns the systems underneath, such as network design. This is one laptop.'],
          ['Tier 2, because it needs hands-on work', 'Tier 2 handles deeper work, such as reimaging and complex software.'],
          ['Tier 1', 'Tier 1 takes every new contact and handles basic connectivity.'],
        ],
      },
    },
  ],
  2: [
    {
      title: 'The Method, Step by Step', at: [0, 1, 2, 3, 4], swap: { 1: 'method', 4: 'shown' },
      check: {
        q: 'A user says their phone keeps dropping Wi-Fi. Which question helps you identify the problem?',
        answer: 1,
        options: [
          ['“Have you tried turning it off and on?”', 'That is a fix to try. At this point you are still finding out what is wrong.'],
          ['“What changed before it started?”', 'What changed is often the quickest route to the cause.'],
          ['“Shall I just replace it?”', 'Replacing parts before you know the cause wastes time and can lose data.'],
        ],
      },
    },
    {
      title: 'Same Method, Different Ticket', at: [5], swap: { 5: 'callout' },
      check: {
        q: 'You will clear a setting that several teams share. Which question belongs in your plan before you do it?',
        answer: 0,
        options: [
          ['“Who else will this change affect?”', 'Step 4 is to plan the fix and ask who else it touches.'],
          ['“Can I skip the write-up this time?”', 'Writing it down always happens. It just comes at the end.'],
          ['“Whose ticket has waited the longest?”', 'Ticket age says nothing about this fix.'],
        ],
      },
    },
    {
      title: 'How to Write It Down', at: [6, 7, 8, 9, 10], swap: { 7: 'noteToggle', 9: 'shown', 10: 'shown' },
      check: {
        q: 'A ticket must go to another team before it is fixed. Which line must your work note add?',
        answer: 2,
        options: [
          ['A second “Reported” line in the user’s own words', 'Reported records what the user said, and you already have that.'],
          ['A closing line that says the ticket is now done', 'The ticket stays open, so nothing closes yet.'],
          ['“Next action” with who does what, and by when', 'The next technician needs to know exactly what to do and by when.'],
        ],
      },
    },
  ],
  3: [
    {
      title: 'Verify Before You Act', at: [0, 1, 2, 3], swap: { 0: 'verifyFirst', 1: 'shown', 2: 'shown', 3: 'shown' },
      check: {
        q: 'A caller offers a mobile number “where I can always be reached” for the verification call. What do you do?',
        answer: 1,
        options: [
          ['Call it: they gave it to you', 'Never use a number the caller gives you.'],
          ['Call the number in the directory', 'The directory number belongs to the real employee, so a caller cannot choose it.'],
          ['Skip the callback if they sound calm', 'A calm voice is not verification.'],
        ],
      },
    },
    {
      title: 'Confidentiality and Tone', at: [4, 5],
      check: {
        q: 'A user reads their password aloud and says, “Put it in the ticket so IT can try it.” What do you do?',
        answer: 2,
        options: [
          ['Write it in the work notes, for staff only', 'Other staff can read work notes, so the password would still be recorded.'],
          ['Write it in the customer note, then delete it', 'The caller’s ticket history would hold the password.'],
          ['Do not write it down, and do not ask for it', 'Passwords are never asked for, typed or recorded.'],
        ],
      },
    },
    {
      title: 'The Knowledge Base', at: [6, 7, 8, 9], swap: { 7: 'kbCards', 9: 'chips' },
      check: {
        q: 'A search for “printer” in the knowledge base returns dozens of articles. What narrows it best?',
        answer: 1,
        options: [
          ['Opening the first result and following its steps from the top', 'The first result is not always the one that fits.'],
          ['Adding the symptom words or the exact error text you were given', 'Specific words match the article that covers that problem.'],
          ['Searching the user’s name to find what they reported before', 'Articles are not filed by who reported them.'],
        ],
      },
    },
    {
      title: 'When You Can’t Verify the Caller', at: [10, 11, 12, 13], swap: { 10: 'verifyNot', 11: 'shown', 12: 'shown' },
      check: {
        q: 'You log an unverified caller’s request for the SOC. Besides their exact words, what goes with it?',
        answer: 0,
        options: [
          ['Their number and the time', 'Those two let the SOC trace the call.'],
          ['Their asset tag and model', 'Asset details describe a device, and no device fault was reported.'],
          ['Their department and office', 'These describe the real employee, who may not be the person calling.'],
        ],
      },
    },
    {
      title: 'Ticket States and Triage', at: [14, 15, 16, 17, 18, 19], swap: { 16: 'states', 19: 'router' },
      check: {
        q: 'You fixed the problem and the user confirmed they can work. Which Module 1 state do you set?',
        answer: 2,
        options: [
          ['Closed', 'Check who moves a ticket to Closed, and when.'],
          ['Escalated', 'Escalated means handing the ticket to another team, and nothing was handed over.'],
          ['Resolved', 'Resolved means fixed and confirmed with the user.'],
        ],
      },
    },
  ],
};

/* ---------------------------------------------------- Interactive parts */

const its01Kit = () => HdeskLearn.get('its-01').kit;

// Labels only (not reading text): the strip under Start Here's rhythm item and the four finish tiles.
const ITS01_RHYTHM = [['1 · Learn It', 'Three short lessons'], ['2 · Practice It', 'A coached lab, then practice tickets that aren’t graded'], ['3 · Prove It', 'One graded ticket that your instructor reviews']];
const ITS01_FINISH = [['ri-file-list-3-line', 'All assignments and projects'], ['ri-line-chart-line', '70% or more overall'], ['ri-video-line', '80% of live sessions'], ['ri-bank-card-line', 'Tuition and fees paid']];
const ITS01_HELP_NAMES = ['Instructional support (Course content, labs, tickets, grades)', 'Technical support (Sign-in, pages, the simulator)', 'Administrative support (Enrollment, billing, records, ADA)'];
const ITS01_CHAIN_NAMES = ['Your instructor (Step 1)', 'Program Director (Step 2)', 'On-Site Administrator (Step 3)', 'Florida CIE (Step 4)'];
const ITS01_GRADE_NAMES = ['A (90–100)', 'B (80–89)', 'C (70–79)', 'F (Below 70)'];
// Each line: the choice that is right, and why (spoken after any pick).
const ITS01_AI_LINES = [
  ['Asking an AI tool what DNS does, typed in your own words, while you study', 'Allowed', 'A general question in your own words is allowed when you study.'],
  ['Pasting a check question into an AI tool', 'Not allowed', 'Check questions are course content. Never put course content into an AI tool.'],
  ['Uploading a screenshot of a lab ticket to an AI tool', 'Not allowed', 'Screenshots of course content count too. Never upload them.'],
  ['Using an AI tool during a Prove It lab', 'Not allowed', 'Prove It labs are no AI: they show what you can do.'],
  ['Saying so when AI ideas end up in work you submit', 'Allowed', 'If AI ideas end up in anything you submit, you say so.'],
];
// The three policy and three more cards: front question per card.
const ITS01_POLICY_FRONTS = ['What do live sessions ask of you?', 'Whose work do you hand in?'];
const ITS01_MORE_FRONTS = ['Where are these policies?', 'What is M360-101?', 'Where do your dates come from?'];

// Each takes the lesson's blocks, so the text on screen is the lesson's own.
const ITS01_PARTS = {
  // Block 1 (six items): items 0 to 3 as paragraphs with the rhythm strip after item 2 and
  // the four finish tiles after item 3; items 4 and 5 are the backs of two flip cards.
  how(blocks) {
    const k = its01Kit();
    const items = blocks[1].ul;
    const line = (i) => `<p>${k.text(items[i])}</p>`;
    const strip = `<ol class="its01-rhythm" aria-label="Every module follows the same rhythm">${ITS01_RHYTHM.map(([name, sub], i) => `<li class="is-${['learn', 'practice', 'prove'][i]}"><strong>${name}</strong><span>${sub}</span></li>`).join('')}</ol>`;
    const tiles = `<ul class="its01-finish" aria-label="Four things you need to finish">${ITS01_FINISH.map(([icon, name]) => `<li><i class="${icon}" aria-hidden="true"></i><strong>${name}</strong></li>`).join('')}</ul>`;
    const cards = k.cards('how', [
      { name: 'Your instructor', front: 'How fast will your instructor get back to you?', back: line(4) },
      { name: 'Exams', front: 'Do you need a certification exam to finish?', back: line(5) },
    ], 'Click to see the answer');
    return `${line(0)}${line(1)}${line(2)}${strip}${line(3)}${tiles}${cards}`;
  },
  // Block 4's six items, ticked off by the student. Page 2's gate waits for all six.
  find(blocks) {
    return its01Kit().checklist('find', 'Find it in the LMS: tick each one when you’ve found it', blocks[4].find);
  },
  tech() {
    return its01Kit().checklist('tech', 'Try it: tick each one once you’ve tested it in the meeting tool', ['Webcam', 'Headset']);
  },
  // Block 10's three items are the lines; a click lights one and shows it in full.
  help(blocks) {
    const k = its01Kit();
    const items = blocks[10].ul;
    const contacts = k.text('Technical support: [techsupport@mntacademy.com](mailto:techsupport@mntacademy.com) · Office of Student Services: (850) 974-5763 · info@mntacademy.com');
    return `<div class="hdl-part"><p class="hdl-part-label">Try it: click each kind of support to see what it covers and how to reach it.</p>
      ${k.finder('help', ITS01_HELP_NAMES, items, (i) => i, (i) => items[i])}</div>
      <div class="its01-note"><strong>Contacts</strong><p>${contacts}</p></div>`;
  },
  chain(blocks) {
    const k = its01Kit();
    const steps = blocks[12].ol;
    return `<div class="hdl-part"><p class="hdl-part-label">Try it: click each step, in order.</p>
      ${k.finder('chain', ITS01_CHAIN_NAMES, steps, (i) => i, (i) => steps[i])}</div>`;
  },
  // Blocks 15 to 18: two cards. Each back is the block's own text; blocks 16 to 18 show nothing else.
  policy(blocks) {
    const k = its01Kit();
    return k.cards('policy', [15, 17].map((at, i) => ({ name: blocks[at].h5, front: ITS01_POLICY_FRONTS[i], back: `<p>${k.text(blocks[at + 1].p)}</p>` })), 'Click to see the policy');
  },
  ai() {
    return its01Kit().sorter('ai', 'Try it: sort each one. Is it allowed, or not allowed?', ITS01_AI_LINES, [['Allowed', 'Allowed'], ['Not allowed', 'Not allowed']]);
  },
  // Block 21: its first sentence (the four grades) is the explorer; the rest shows below it.
  grades(blocks) {
    const k = its01Kit();
    const full = blocks[21].p;
    const cut = full.indexOf('. Keep');
    const sentence = cut < 0 ? full : full.slice(0, cut + 1);
    const rest = cut < 0 ? '' : full.slice(cut + 2);
    const lines = sentence.split(/,\s+(?=[ABCF] )/);
    // The rest in two short paragraphs: good standing, then Prove It attempts.
    const attempts = rest.indexOf(' Each Prove It');
    const restParts = attempts < 0 ? [rest] : [rest.slice(0, attempts), rest.slice(attempts + 1)];
    return `<div class="hdl-part"><p class="hdl-part-label">Try it: click each grade to see what it means for you.</p>
      ${k.finder('grades', ITS01_GRADE_NAMES, lines, (i) => i, (i) => lines[i])}</div>
      ${rest ? restParts.map((part) => `<p>${k.text(part)}</p>`).join('') : ''}`;
  },
  // Block 19: the AI tools rule, every word, in four short paragraphs (the
  // rule, the no-AI checks, studying, asking). Any other shape shows it whole.
  aiRule(blocks) {
    const k = its01Kit();
    const full = blocks[19].p;
    const s = full.split(/(?<=[.?!])\s+(?=[A-Z])/);
    const parts = s.length === 7 ? [`${s[0]} ${s[1]}`, s[2], `${s[3]} ${s[4]}`, `${s[5]} ${s[6]}`] : [full];
    return parts.map((part) => `<p>${k.text(part)}</p>`).join('');
  },
  // Blocks 22 to 27: three cards. The name is the block's heading; the back is its text.
  more(blocks) {
    const k = its01Kit();
    return k.cards('more', [22, 24, 26].map((at, i) => ({ name: blocks[at].h5 || blocks[at].h, front: ITS01_MORE_FRONTS[i], back: `<p>${k.text(blocks[at + 1].p)}</p>` })), 'Click to see the policy');
  },
  /* ---- Lessons 1.1 to 1.3. Every part shows its blocks' own words. ---- */
  // Block 1 (1.1 slide 1): four layers, one per list item.
  stack(blocks) {
    const k = its01Kit();
    return `<ol class="its01-stack" aria-label="What the company runs on">${blocks[1].ul.map((item) => `<li>${k.text(item)}</li>`).join('')}</ol>`;
  },
  // Block 2: the paragraph beside a tag card that shows its example ID.
  assetTag(blocks) {
    const k = its01Kit();
    const id = /\(for example ([^)]+)\)/.exec(blocks[2].p);
    return `<div class="its01-tagrow"><p>${k.text(blocks[2].p)}</p>${id ? `<div class="its01-tag" aria-hidden="true"><i class="ri-price-tag-3-line"></i><span>Asset tag</span><strong>${esc(id[1])}</strong></div>` : ''}</div>`;
  },
  // Block 4's three tiers as rungs; the ticket token climbs to the one clicked.
  tiers(blocks) {
    const k = its01Kit();
    const at = Number(k.ui('tiers', 0));
    return `<div class="hdl-part"><p class="hdl-part-label">Try it: click a tier to send the ticket up the ladder.</p>
      <ol class="its01-tiers" reversed>${blocks[4].ul.map((item, i) => `<li value="${i + 1}">${k.button('set', 'tiers', i, at === i, `its01-rung${i === at ? ' is-here' : ''}`, `<span class="its01-token" aria-hidden="true">${i === at ? '<i class="ri-ticket-2-line"></i>' : ''}</span><span>${k.text(item)}</span>`)}</li>`).reverse().join('')}</ol>
      <p class="hdl-count" data-live="tiers" aria-live="polite">The ticket is with Tier ${at + 1}.</p></div>`;
  },
  tierSort() {
    return its01Kit().sorter('tiersort', 'Try it: does Tier 1 take it, or does it go up? Pick one for each line.', [
      ['Clear a stuck print queue', 'Tier 1', 'Printer queues are on the Tier 1 list.'],
      ['Reimage a laptop', 'Escalate', 'Reimaging is Tier 2 work: hands-on and deeper.'],
      ['Redesign how the office network is built', 'Escalate', 'Network design sits with Tier 3, the tier that owns the systems underneath.'],
    ], [['Tier 1', 'Tier 1'], ['Escalate', 'Escalate']]);
  },
  // Block 5 of lessons 1.1 and 1.2: the paragraph the lesson wants noticed.
  callout(blocks) {
    return `<div class="its01-callout">${its01Kit().text(blocks[5].p)}</div>`;
  },
  // Block 1's seven steps; a click shows the matching line of block 4's example.
  method(blocks) {
    // Each step needs its example line; if the lists ever differ, show the filed blocks as they are.
    if (blocks[1].ol.length !== blocks[4].ul.length) return its01Kit().blocks([blocks[1], blocks[4]]);
    const steps = blocks[1].ol.map((name, i) => ({ name, detail: blocks[4].ul[i] }));
    return its01Kit().pipeline('method', 'Click a step to see it in the example', steps, { from: 2, label: 'Not confirmed? Loop back: form a new theory (step 2) or escalate.' });
  },
  // Blocks 7 and 9 to 10: the three parts, or the example note under its caption.
  noteToggle(blocks) {
    const k = its01Kit();
    const which = k.ui('note', 'parts');
    const body = which === 'parts' ? k.blocks([blocks[7]]) : `<p class="its01-caption">${k.text(blocks[9].p)}</p>${k.blocks([blocks[10]])}`;
    return `<div class="hdl-part">${k.toggle('note', [['parts', 'The three parts'], ['example', 'Example note']], which)}
      <div class="its01-notebox" data-live="note" aria-live="polite">${body}</div></div>`;
  },
  verifyFirst(blocks) {
    return its01Kit().verifyFlow('Follow the steps from top to bottom', [
      { title: 'Stop first', block: blocks[0] },
      { title: 'Use the procedure', block: blocks[1] },
      { title: 'Call back and confirm', block: blocks[2], tone: 'go' },
      { title: 'Not enough on its own', block: blocks[3], tone: 'stop' },
    ]);
  },
  verifyNot(blocks) {
    return its01Kit().verifyFlow('If the caller can’t be verified', [
      { title: 'Can’t verify', block: blocks[10], tone: 'stop' },
      { title: 'The route', block: blocks[11] },
      { title: 'Where it ends', block: blocks[12], tone: 'go' },
    ]);
  },
  // Block 7's four items are the backs; the fronts are questions.
  kbCards(blocks) {
    const k = its01Kit();
    const cards = [
      ['Searching', 'What do you type into the KB search box?'],
      ['Error codes', 'The user reads you the error on their screen. What do you search with?'],
      ['Audience', 'An article is marked for a higher tier. What do you do?'],
      ['Where steps happen', 'Where does the work happen in some articles?'],
    ];
    if (blocks[7].ul.length !== cards.length) return k.blocks([blocks[7]]);
    return k.cards('kb', blocks[7].ul.map((item, i) => ({ name: cards[i][0], front: cards[i][1], back: `<p>${k.text(item)}</p>` })), 'Click to see the answer');
  },
  chips(blocks) {
    const k = its01Kit();
    return `<ul class="its01-chips" aria-label="Articles you’ll use this week">${blocks[9].ul.map((item) => `<li>${k.text(item)}</li>`).join('')}</ul>`;
  },
  // Block 16's five states, one button each; the detail is the state's own line.
  states(blocks) {
    const k = its01Kit();
    const items = blocks[16].ul;
    const names = items.map((item) => /^\*\*([^*:]+):\*\*/.exec(item));
    if (!names.every(Boolean)) return k.blocks([blocks[16]]);
    const seen = k.seen('states');
    const current = k.ui('states-current');
    return `<div class="hdl-part"><p class="hdl-part-label">Click each state to see what it means.</p>
      <div class="hdl-finds">${names.map((m, i) => k.button('add', 'states', i, current === String(i), `hdl-find${seen.includes(String(i)) ? ' is-seen' : ''}`, `${seen.includes(String(i)) ? '<i class="ri-check-line" aria-hidden="true"></i> ' : ''}${esc(m[1])}`)).join('')}</div>
      <div class="hdl-detail its01-notebox" data-live="states" aria-live="polite">${current === undefined ? '' : `<p>${k.text(items[Number(current)])}</p>`}</div>
      <p class="hdl-count">${seen.length} of ${items.length} states explored</p></div>`;
  },
  // Block 19's three routes, drawn from one ticket.
  router(blocks) {
    const k = its01Kit();
    const tags = [['ri-user-follow-line', 'Tier 1'], ['ri-arrow-up-circle-line', 'Tier 2'], ['ri-shield-user-line', 'SOC']];
    if (blocks[19].ul.length !== tags.length) return k.blocks([blocks[19]]);
    return `<div class="its01-router" role="group" aria-label="Where a ticket goes"><div class="its01-router-ticket"><i class="ri-ticket-2-line" aria-hidden="true"></i><strong>New ticket</strong></div>
      <ul class="its01-router-paths">${blocks[19].ul.map((item, i) => `<li><span class="its01-router-tag"><i class="${tags[i][0]}" aria-hidden="true"></i>${tags[i][1]}</span><p>${k.text(item)}</p></li>`).join('')}</ul></div>`;
  },
  // A block another part on its page already shows.
  shown() {
    return '';
  },
};
