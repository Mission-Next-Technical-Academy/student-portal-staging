/* Module 1 (key its-01): the Learn It player's data (2026-12-17).
 *
 * The shared engine (it-support-learn-engine.js) draws the player: one page at
 * a time. Reading text is never copied here: a page lists the positions of its
 * blocks, and a part draws a block's own text. Start Here is built from the
 * whole filed lesson ITS01_LESSONS[0] (blocks 0 to 27), so `at` indexes that
 * lesson's blocks. Blocks 5 and 7 are the titles of pages 3 and 6, so no page
 * lists them: the title is the block.
 *
 * Lessons 1.1 to 1.5 (readings 1 to 5 of ITS01_LESSONS[1]): each page lists its
 * blocks as the lesson files them, with its checks and interactive parts. `at`
 * counts from the block after the "Reading N" heading. (Updated 2026-12-27.)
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
  // Lessons 1.4 and 1.5 (2026-12-27). `warm` is one question from an earlier
  // lesson, above the page; Next waits for it too.
  4: [
    {
      title: 'The Rules You Work Under', at: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14], parts: ['coverSort'],
      warm: {
        q: 'Someone comes to the desk and asks for a loaner laptop “for Dana in Sales, she sent me.” What comes before you hand anything over?',
        answer: 0,
        options: [
          ['Confirm who the device is for, using the company’s procedure', 'Verification comes before a device is handed over, as it does before an account change.'],
          ['Write down the laptop’s asset tag', 'Recording the tag is useful, but it does not tell you who should have the laptop.'],
          ['Ask which department will pay for it', 'Billing is not what protects the device or the person.'],
        ],
      },
      check: {
        q: 'While fixing a laptop, Riley notices a folder of movies that look copied with no license. What does Riley do first?',
        answer: 1,
        options: [
          ['Delete the folder so the laptop is clean', 'Deleting it destroys what the company may need to see.'],
          ['Stop, leave it untouched and report it the way policy says', 'The report goes to the lead or to Security Operations.'],
          ['Ask the user where the movies came from', 'Questioning the user is not Tier 1’s job, and it can warn them.'],
        ],
      },
      more: [
        {
          q: 'Northstar and a shipping vendor will each show the other a private price list. Which agreement fits?',
          answer: 2,
          options: [
            ['An acceptable use policy', 'That sets rules for using company systems.'],
            ['A one-way NDA', 'That protects only one company’s information.'],
            ['A mutual NDA', 'Both sides share, and both must keep it secret.'],
          ],
        },
        {
          q: 'A manager tells a technician, “Skip the software request process this once. I approve it.” What is true?',
          answer: 0,
          options: [
            ['The policy still applies', 'It belongs to the company, and only the exception process can change it.'],
            ['A manager’s approval replaces the policy', 'A manager runs a team, not the company’s rules.'],
            ['It is fine if the approval is written in the ticket', 'A note records the request. It does not make it allowed.'],
          ],
        },
      ],
    },
    {
      title: 'Software Licenses', at: [15, 16, 17, 18, 19, 20, 21, 22], swap: { 16: 'licenses' },
      check: {
        q: 'A user wants the photo editor she pays for at home put on her work laptop. “I already have a license,” she says. What is the problem?',
        answer: 0,
        options: [
          ['Her license is for personal use', 'It does not cover work, even on her work laptop.'],
          ['The laptop is too slow for it', 'Speed has nothing to do with whether it is allowed.'],
          ['Open-source apps are not allowed', 'Nothing says this app is open source.'],
        ],
      },
      more: [
        {
          q: 'A design app was bought with a perpetual license three years ago. What does “perpetual” tell you?',
          answer: 2,
          options: [
            ['It renews each year', 'That describes paying on a schedule.'],
            ['It may go on any number of PCs', 'Perpetual is about time, not the number of devices.'],
            ['That version can be used with no end date', 'Pay once and keep using it.'],
          ],
        },
        {
          q: 'A user bought a training video. It will not play after she copied it to a second laptop. What is most likely stopping it?',
          answer: 1,
          options: [
            ['A failing drive', 'A failing drive would cause errors with other files too.'],
            ['DRM', 'It ties the file to the account or device that bought it.'],
            ['The acceptable use policy', 'A policy is a document. It cannot stop a file from playing.'],
          ],
        },
      ],
    },
    {
      title: 'Regulated Data', at: [23, 24, 25, 26, 27, 28, 29, 30, 31], swap: { 24: 'regulated' },
      check: {
        q: 'A user emails the desk a screenshot of an error. Behind the error window, a customer’s card number can be read. What do you do with the screenshot?',
        answer: 1,
        options: [
          ['Attach it to the ticket as evidence', 'That copies the card number into the ticket system.'],
          ['Keep the card number out of the ticket and tell your lead', 'Crop it or describe the error in words.'],
          ['Post it in the team chat to ask for advice', 'That shows the card number to more people.'],
        ],
      },
      more: [
        {
          q: 'To verify a caller, a new technician asks for the caller’s Social Security number. Why is that wrong?',
          answer: 2,
          options: [
            ['It takes too long', 'Time is not the problem.'],
            ['Most callers do not know it', 'Most people know theirs, and that is not the problem.'],
            ['It is government-issued information the desk does not need', 'KB-0024 verifies with a callback and the employee ID.'],
          ],
        },
        {
          q: 'A manager asks you to permanently delete a former employee’s mailbox today, “to save space.” What do you check first?',
          answer: 0,
          options: [
            ['The data retention policy', 'Some records must be kept for a set time.'],
            ['How much disk space is free', 'Free space does not decide what may be deleted.'],
            ['The mail app’s EULA', 'A license covers using the software, not how long records are kept.'],
          ],
        },
      ],
    },
  ],
  5: [
    {
      title: 'What AI Does, and Where It Fails', at: [0, 1, 2, 3, 4, 5, 6, 7], parts: ['limitSort'],
      warm: {
        q: 'Which of these never belongs in a work note?',
        answer: 0,
        options: [
          ['A caller’s Social Security number', 'It is government-issued information the desk does not need.'],
          ['The asset tag NS-LT-0215', 'An asset tag identifies a device, and the note needs it.'],
          ['The KB article number you followed', 'That tells the next technician what you did.'],
        ],
      },
      check: {
        q: 'An AI assistant gives Riley five steps for a printer problem. Northstar’s KB article gives different steps. Which does Riley follow?',
        answer: 1,
        options: [
          ['The AI’s steps, because they are newer', 'Nothing shows they are newer, or written for Northstar.'],
          ['The KB article', 'It is the approved fix for Northstar’s systems.'],
          ['Whichever is shorter', 'Length says nothing about which is right.'],
        ],
      },
      more: [
        {
          q: 'A meeting app now adds a written summary to every meeting by itself. Which term describes AI built into an app like that?',
          answer: 1,
          options: [
            ['Hallucination', 'That is one way AI fails, not where it is built in.'],
            ['Application integration', 'The AI is part of an app people already use.'],
            ['Data retention', 'That is about how long records are kept.'],
          ],
        },
        {
          q: 'A tool that sorts job applications keeps ranking one group lower, though their qualifications match the others. Which limit is this?',
          answer: 0,
          options: [
            ['Bias', 'The tool learned an unfair pattern from its examples.'],
            ['Hallucination', 'That is when AI invents something. Nothing here was invented.'],
            ['Application integration', 'That is where AI is built in, not a way it fails.'],
          ],
        },
      ],
    },
    {
      title: 'Public or Private, and the Policy', at: [8, 9, 10, 11, 12, 13, 14, 15, 16, 17], parts: ['publicSort'],
      check: {
        q: 'To save time, a coworker pastes a customer’s whole ticket, with the name and home address, into a free AI chatbot and asks for a summary. What went wrong?',
        answer: 1,
        options: [
          ['Nothing, because the summary stays private', 'What is typed into a public tool leaves the company.'],
          ['Personal data left the company’s control', 'A public tool stores what is typed into it.'],
          ['The summary may be biased', 'Bias is a real limit, but it is not what went wrong here.'],
        ],
      },
      more: [
        {
          q: 'A technician pastes an AI-written article into the KB under their own name, with no note that AI wrote it. Which policy idea does that break?',
          answer: 1,
          options: [
            ['Data source', 'That is about what a tool’s answers are built from.'],
            ['Plagiarism', 'It presents work the technician did not create as their own.'],
            ['Application integration', 'That is about AI built into apps.'],
          ],
        },
        {
          q: 'Why can a private AI tool give answers that fit your company better than a public one?',
          answer: 2,
          options: [
            ['It is never wrong', 'Every AI tool can be wrong, private ones too.'],
            ['It answers faster', 'Speed is not the difference.'],
            ['Its data source can include the company’s own documents', 'It can draw on the company’s KB and policies.'],
          ],
        },
      ],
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
// Lessons 1.4 and 1.5: the activity lines ([line, the right choice, why]).
const ITS01_COVER_LINES = [
  ['“A contractor must not share Northstar’s customer list.”', 'NDA', 'An NDA is a promise to keep confidential information secret.'],
  ['“No personal file-sharing apps on work laptops.”', 'AUP', 'The AUP sets the rules for using company systems.'],
  ['“A notice at sign-in: Authorized use only. Activity may be monitored.”', 'Splash Screen', 'It is shown before access, and the person accepts it.'],
  ['“Work email is not for a side business.”', 'AUP', 'That is a rule about using a company system.'],
];
// One ticket per license row, in the table's order. The first row (License) has none.
const ITS01_LICENSE_TICKETS = [
  '',
  '“The setup screen says: free for home use only.”',
  '“I found a product key online for five dollars.”',
  '“We paid for this in 2023. Why does it want money for the new version?”',
  '“I already pay for it at home. Just put it on my work laptop.”',
  '“Our whole team needs this app.”',
  '“It’s free and open, so I can just install it, right?”',
];
// Each button's line, and the row of the regulated data table it belongs to.
const ITS01_REGULATED_FINDS = [
  ['A passport number', 1],
  ['A full name next to a home address', 0],
  ['The 16 digits and expiry date on a card', 2],
  ['A doctor’s note that names a condition', 3],
];
const ITS01_LIMIT_LINES = [
  ['“An AI answer cites KB-9999, which does not exist.”', 'Hallucination', 'The AI states something false as if it were fact.'],
  ['“The steps were right for Windows 10, and this PC runs Windows 11.”', 'Accuracy', 'Even when nothing is invented, the answer can be wrong, out of date or wrong for this company.'],
  ['“An AI picture tool asked for ‘a manager’ shows the same kind of person every time.”', 'Bias', 'The answers lean unfairly, because the examples it learned from did.'],
  ['“The AI gives a command with a switch that command has never had.”', 'Hallucination', 'The AI states something false as if it were fact.'],
];
const ITS01_PUBLIC_LINES = [
  ['“What does DNS do?”', 'OK to Ask', 'A general question in your own words shares nothing private.'],
  ['“A customer’s name, address and order history”', 'Never', 'That is PII.'],
  ['“How does a print queue work?”', 'OK to Ask', 'It is general knowledge, and nothing in it belongs to the company.'],
  ['“A screenshot of a ticket”', 'Never', 'A ticket’s contents are company data.'],
  ['“Northstar’s price list for next year”', 'Never', 'That is confidential company information.'],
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
  /* ---- Lessons 1.4 and 1.5. */
  coverSort() {
    return its01Kit().sorter('cover', 'Try it: which document covers it?', ITS01_COVER_LINES, [['AUP', 'AUP'], ['NDA', 'NDA'], ['Splash Screen', 'Splash Screen']]);
  },
  // Block 16's license table, one button per term, with the ticket each explains.
  licenses(blocks) {
    const t = blocks[16].table;
    return its01Kit().explorer('license', { caption: t.caption, head: t.head.concat('A ticket it explains'), rows: t.rows.map((row, i) => row.concat(ITS01_LICENSE_TICKETS[i] || '')) }, 'Click a term to see its meaning and, for most terms, a ticket it explains.', 'terms');
  },
  // Block 24's table, with a button per line that highlights its row.
  regulated(blocks) {
    const k = its01Kit();
    const t = blocks[24].table;
    const current = k.ui('regulated-current');
    const lit = current === undefined ? -1 : ITS01_REGULATED_FINDS[Number(current)][1];
    const found = k.seen('regulated');
    const cells = (row, tag) => row.map((cell) => `<${tag}${tag === 'th' ? ' scope="col"' : ''}>${k.text(cell)}</${tag}>`).join('');
    return `<div class="its10-table-wrap" tabindex="0" role="region" aria-label="${esc(t.caption)}"><table class="its10-table"><caption>${esc(t.caption)}</caption><thead><tr>${cells(t.head, 'th')}</tr></thead><tbody>${t.rows.map((row, i) => `<tr${i === lit ? ' class="is-lit"' : ''}>${cells(row, 'td')}</tr>`).join('')}</tbody></table></div>
      <div class="hdl-part"><p class="hdl-part-label">Which kind is it? Each button highlights the matching table row.</p>
      <div class="hdl-finds">${ITS01_REGULATED_FINDS.map(([name], i) => k.button('add', 'regulated', i, current === String(i), `hdl-find${found.includes(String(i)) ? ' is-seen' : ''}`, `${found.includes(String(i)) ? '<i class="ri-check-line" aria-hidden="true"></i> ' : ''}${esc(name)}`)).join('')}</div>
      <p class="hdl-count" data-live="regulated" aria-live="polite">${lit < 0 ? '' : `${esc(ITS01_REGULATED_FINDS[Number(current)][0])}: ${k.text(t.rows[lit][0])}`}</p></div>`;
  },
  limitSort() {
    return its01Kit().sorter('limit', 'Pick the Limit: which limit does each line show?', ITS01_LIMIT_LINES, [['Hallucination', 'Hallucination'], ['Accuracy', 'Accuracy'], ['Bias', 'Bias']]);
  },
  publicSort() {
    return its01Kit().sorter('public', 'Try it: may it go into a public AI tool?', ITS01_PUBLIC_LINES, [['OK to Ask', 'OK to Ask'], ['Never', 'Never']]);
  },
  // A block another part on its page already shows.
  shown() {
    return '';
  },
};
