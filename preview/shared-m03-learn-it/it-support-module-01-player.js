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
      swap: { 15: 'policy', 16: 'shown', 17: 'shown', 18: 'shown' }, after: { 19: 'ai' },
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
  // Lessons 1.1 to 1.3: plain pages for now.
  1: [
    { title: 'What the Company Runs On', at: [0, 1, 2] },
    { title: 'Support Tiers', at: [3, 4, 5, 6] },
  ],
  2: [
    { title: 'The Method, Step by Step', at: [0, 1, 2, 3, 4] },
    { title: 'Same Method, Different Ticket', at: [5] },
    { title: 'How to Write It Down', at: [6, 7, 8, 9, 10] },
  ],
  3: [
    { title: 'Verify Before You Act', at: [0, 1, 2, 3] },
    { title: 'Confidentiality and Tone', at: [4, 5] },
    { title: 'The Knowledge Base', at: [6, 7, 8, 9] },
    { title: 'When You Can’t Verify the Caller', at: [10, 11, 12, 13] },
    { title: 'Ticket States and Triage', at: [14, 15, 16, 17, 18, 19] },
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
    return `<div class="hdl-part"><p class="hdl-part-label">Try it: click each grade to see what it means for you.</p>
      ${k.finder('grades', ITS01_GRADE_NAMES, lines, (i) => i, (i) => lines[i])}</div>
      ${rest ? `<p>${k.text(rest)}</p>` : ''}`;
  },
  // Blocks 22 to 27: three cards. The name is the block's heading; the back is its text.
  more(blocks) {
    const k = its01Kit();
    return k.cards('more', [22, 24, 26].map((at, i) => ({ name: blocks[at].h5 || blocks[at].h, front: ITS01_MORE_FRONTS[i], back: `<p>${k.text(blocks[at + 1].p)}</p>` })), 'Click to see the policy');
  },
  // A block another part on its page already shows.
  shown() {
    return '';
  },
};
