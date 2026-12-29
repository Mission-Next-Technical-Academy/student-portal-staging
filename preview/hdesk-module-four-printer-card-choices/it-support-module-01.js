/* Module 01 — IT Help Desk & Career Accelerator ('it-support').
 * Fictional org, tickets, and policy text; no real systems are involved.
 *
 * Module Home and the lesson player are the shared Help Desk Learn It engine's
 * (it-support-learn-engine.js, registered at the end of this file). The steps,
 * in order (ITS01_STEPS):
 *   - Start Here (ITHD-101.1, the filed lesson its-01-lesson-01): how the
 *     program runs, the LMS, technology setup, getting help and the chain of
 *     command, the Acceptable Use Policy, policies and the course calendar, in
 *     nine pages (it-support-module-01-player.js). It ends with two tasks:
 *     acknowledge the policy and pass the orientation check, both saved to the
 *     student's account. Not graded, not a lab, no lab key. Until both are
 *     done, every later step is locked (a page-flow lock, not a permission).
 *   - Learn It: Lessons 1.1 to 1.5 (the five readings of its-01-lesson-02),
 *     then the Knowledge Check 1.6 and the A+ Check 1.7 (not graded; only
 *     "complete" and its date are saved, at 70% of first picks). (2026-12-27)
 *   - Practice It, never reviewed: Lab 1.8, the guided lab (key
 *     lab-its-01-ticket-triage, the real 'hd-m01' coach in the IT Service
 *     Desk simulator, ui/helpdesk.js + ui/coach.js), then Lab 1.9, the
 *     practice tickets HD-2151, HD-2152, SEC-2153 and HD-2154 (key
 *     lab-its-01-practice-tickets, not graded). Students see these numbers;
 *     the keys are older than the numbering.
 *   - Prove It (HD-2125), reviewed by the instructor.
 *
 * The retired LMS & Environment Validation lab (lab-its-01-lms-validation)
 * is retired: no longer on this page or in the lab lists. Its lab record,
 * past attempts and instructor sheet are kept; it never gated completion.
 */

const ITS01_SOURCES = [
  { title: 'School Catalog v1.2 (effective 2026-08-25)', org: 'Mission Next Technical Academy', url: 'https://mntacademy.com/catalog/Mission-Next-School-Catalog.pdf', note: 'Policies, grading, attendance, grievances, records, withdrawal and refunds.' },
  { title: 'CompTIA A+ Certification', org: 'CompTIA', url: 'https://www.comptia.org/certifications/a', note: 'A public reference for the certification this course’s content lines up with. No certification exam is required to finish the program.' },
];

/* Lesson text. Block types (the engine's blocks): h (sub-heading), h5 (a
 * smaller heading under it), p, ul, ol, find (the "Find it in the LMS" list,
 * drawn by Start Here's `find` part), diagram (a key of ITS01_DIAGRAMS), note
 * ({ title, text }). In p, ul, ol and find text, [label](https: or mailto:
 * address) is a link, [label](jump:id) is a button that closes the lesson and
 * scrolls Module Home to that section (HdeskLearn.text), and **...** is
 * emphasized.
 * bin/its-curriculum-check.js reads each lesson's title and minutes from this
 * file: they must match portal/data.js. */
const ITS01_LESSONS = [
  {
    id: 'its-01-lesson-01', number: '1.1', icon: 'ri-compass-3-line',
    title: 'Program Orientation, LMS Navigation & Professional Conduct', minutes: 90,
    learn: [
      'How this program runs and what you need to finish it',
      'Where to find everything in the LMS',
      'What your computer needs for this course',
      'The Acceptable Use Policy, who to ask for help, and the policies you need to know',
    ],
    blocks: [
      { h: 'Program Orientation: How This Program Runs' },
      { ul: [
        'Mission Next is a clock-hour program licensed by the Florida Commission for Independent Education (CIE). The time you spend in lessons, labs and live sessions is part of your official record.',
        'The course runs for 6 weeks, two modules a week, with live sessions and self-paced work in the LMS.',
        'Every module follows the same rhythm: Learn It (short lessons), Practice It (a coached lab, then practice tickets that aren’t graded) and Prove It (one graded ticket that your instructor reviews).',
        'To finish the program, you complete all required assignments and projects, score at least 70% overall, attend at least 80% of live sessions, and pay all tuition and fees in full.',
        'Your instructor grades self-paced lab work and answers questions within 24 hours, not counting weekends and holidays. If you’re falling behind, tell your instructor early rather than letting it slide.',
        'No certification exam is required to finish the program.',
      ] },
      { h: 'LMS Navigation' },
      { ul: ['Modules hold your lessons and labs. Your score and your instructor’s feedback appear on the module’s card once your instructor has finalized them: open See your marked lab.'] },
      { find: [
        'The link to Module 2.',
        'The Acceptable Use Policy.',
        'How to contact your instructor.',
        'Where your grades appear.',
        'Where your live session links come from (if you can’t find them, send your instructor a message).',
        'Where you open the IT Service Desk simulator.',
      ] },
      { h: 'Technology Setup' },
      { ul: [
        'You need a Windows or macOS laptop with at least 8 GB of RAM, an updated browser, a webcam, a headset and reliable broadband internet (School Catalog).',
        'Every lab runs in the browser-based IT Service Desk simulator.',
        'Before your first live session, check that your webcam and headset work in the meeting tool.',
      ] },
      { h: 'Acceptable Use Policy' },
      { p: 'Read the full policy below, then acknowledge it in the LMS.' },
      { h: 'Getting Help and the Chain of Command' },
      { ul: [
        'Instructional support (course content, labs, tickets, grades): your instructor, through the LMS or a live session. Faculty respond to academic questions and grade self-paced lab work within 24 hours, not counting weekends and holidays.',
        'Technical support (you can’t sign in, a page or the simulator won’t load, something looks broken): email [techsupport@mntacademy.com](mailto:techsupport@mntacademy.com). Tell them what you were doing, what you saw (the exact error) and when it happened, with a screenshot if you can. That’s the same habit you’ll use on tickets.',
        'Administrative support (enrollment documents, tuition and billing, student records, general program information, disability accommodations under the ADA): the Office of Student Services, led by the Director, Administrative & Student Services. Main line (850) 974-5763 · info@mntacademy.com.',
      ] },
      { p: 'Chain of command for a concern or complaint (Student Rights and Grievance Procedure):' },
      { ol: [
        'Put it in writing to your instructor.',
        'If it isn’t resolved, the Program Director reviews it.',
        'If it’s still not resolved, escalate to the On-Site Administrator (Cofounder & President).',
        'If it’s still not resolved, you may file a complaint with the Florida Commission for Independent Education, 325 West Gaines Street, Suite 1414, Tallahassee, FL 32399-0400, toll-free (888) 224-6684.',
      ] },
      { h: 'Policies You Need to Know' },
      { p: 'All policies and procedures are detailed in the School Catalog. See the [Sources & Further Reading](jump:its01-sources) section to access the catalog.' },
      { h5: 'Attendance and Identity' },
      { p: 'Attend at least 80% of live sessions, with your video on during live sessions. Your LMS login is how the school verifies it’s you, so it’s yours alone.' },
      { h5: 'Academic Integrity' },
      { p: 'Your work must be your own. Plagiarism and cheating are grounds for dismissal under the Student Conduct & Dismissal Policy.' },
      { p: '**AI tools.** Never copy, paste, upload or screenshot course content into an AI tool. That includes lessons, tickets, lab steps, check questions, your own work and any personal information. Knowledge Checks, A+ checks and Prove It labs are **no AI**: they show what you can do. When you study, you may ask an AI tool a general question typed in your own words, such as what DNS does. If AI ideas end up in anything you submit, say so. Not sure? Ask your instructor first.' },
      { h5: 'Grades and Progress' },
      { p: 'A 90–100, B 80–89, C 70–79 (the minimum passing grade), F below 70. Keep a cumulative grade of 70% or more to stay in good standing. Below 70% you’re on academic probation for one week, and you may be dismissed if it doesn’t improve. Each Prove It allows 3 attempts; after a second fail, you meet with your instructor before trying again.' },
      { h5: 'Records, Privacy, Withdrawal and Refunds' },
      { p: 'See the School Catalog’s Student Records & Privacy section and its refund and withdrawal policy.' },
      { h5: 'Career Readiness Core (M360-101)' },
      { p: 'A separate 12-hour course that runs alongside this one, with its own lessons and grades.' },
      { h: 'Course Calendar' },
      { p: 'Your instructor gives you the cohort start and end dates, live session days and times, and weekly due dates. If you don’t have them, send your instructor a message.' },
    ],
  },
  {
    id: 'its-01-lesson-02', number: '1.2', icon: 'ri-route-line',
    title: 'The Help Desk Role: Workflow & the Troubleshooting Mindset', minutes: 90,
    learn: [
      'What a Tier 1 technician does and doesn’t do',
      'The troubleshooting method, and how to write down your work',
      'How to find and follow a knowledge-base article',
      'How to verify a caller before you touch their account',
    ],
    blocks: [
      { h: 'Reading 1 · The Help Desk Role and Support Tiers' },
      { p: 'Companies run on four things you will hear about every day:' },
      { ul: [
        '**Endpoints** are the devices people use: laptops, desktops, phones, printers.',
        '**The operating system (OS)**, such as Windows 11, is the software that runs the device.',
        '**The network** is what connects devices to each other and to the internet.',
        '**Servers** are computers that do one job for everyone, such as storing shared files or checking passwords.',
      ] },
      { p: 'Every company device has an asset tag: a label with its ID (for example NS-LT-0215) that links the device to its record, so everyone knows exactly which one it is.' },
      { p: 'Support is split into tiers:' },
      { ul: [
        '**Tier 1 (you)** takes every new contact, fixes known problems (password resets, unlocks, printer queues, basic connectivity), and documents everything.',
        '**Tier 2** goes deeper: hands-on hardware, reimaging, complex software.',
        '**Tier 3** owns the systems underneath: servers, network design, security engineering.',
      ] },
      { p: 'Escalating an issue is not failing. It is how the system is designed to work when a problem needs access or skills Tier 1 doesn’t have.' },
      { diagram: 'tiers' },
      { h: 'Reading 2 · The Troubleshooting Method and Writing It Down' },
      { p: 'You cannot memorize a fix for every problem. You can follow the same method every time (the troubleshooting methodology the A+ exams test):' },
      { ol: [
        'Identify the problem. Ask what they see, when it started, and what changed. Back up data before changing anything.',
        'Establish a theory of probable cause. Start with the simple and likely. Check the knowledge base (KB).',
        'Test the theory. If it’s confirmed, plan the fix. If not, form a new theory or escalate.',
        'Plan the fix and ask who else it affects.',
        'Implement or escalate.',
        'Verify it works from the user’s side, and prevent a repeat if you can.',
        'Document what you found, did and confirmed.',
      ] },
      { diagram: 'method' },
      { p: 'Example, step by step: “I can’t print and I have a deadline in an hour.”' },
      { ul: [
        'Identify: ask which printer, what the screen says, and whether it’s only this document. (One printer; the job shows Error; only her report.)',
        'Theory: start simple. A job stuck in the print queue is the likely cause, and the KB has an article for it.',
        'Test: open the print queue. The job is stuck, so the theory is confirmed.',
        'Plan: clear that one job. It affects only her job, nobody else’s.',
        'Implement: clear the stuck job and send the report again.',
        'Verify: ask her to check the printer. The report printed.',
        'Document: write the work note (see “How to write it down” below).',
      ] },
      { p: 'Now compare “Our file server won’t boot after last night’s update.” The method is the same, but at step 4 the plan is to escalate fast: servers are Tier 3, and poking at one can make it worse.' },
      { p: '**How to write it down.** Every work note has three parts the next technician can use:' },
      { ul: [
        '**Reported:** what the user said, in their words.',
        '**Tried:** what you checked and did, with evidence.',
        '**Result:** what happened and how you confirmed it.',
      ] },
      { p: 'If the ticket stays open or goes to another team, add **Next action:** who does what next, and by when. This is the method’s last step: document findings, actions and outcomes.' },
      { p: '**Example note for the printer ticket**' },
      { ul: [
        '**Reported:** user can’t print her report; deadline in 1 hour.',
        '**Tried:** confirmed one printer and one document affected; opened the print queue and found the job stuck in Error; cleared it and resent the report.',
        '**Result:** the report printed; the user confirmed it at the printer.',
      ] },
      { h: 'Reading 3 · Verifying Callers and Using the Knowledge Base' },
      { p: '**Verify before you act.** Before any account action (reset, unlock, access change), and before you hand over or swap a device such as a loaner, confirm the caller is who they say they are, using your company’s procedure.' },
      { p: 'At Northstar that is KB-0024:' },
      { ul: [
        'Call back on the number in the directory (never a number the caller gives you).',
        'Confirm the employee ID.',
      ] },
      { p: 'A name and department alone are not verification. **Never ask for, type or write down a user’s password.**' },
      { p: '**Confidentiality and tone.**' },
      { ul: [
        'Treat lab data as real personal data.',
        'Keep one user’s problem private from another.',
        'Use plain words: “Your account was locked after too many wrong passwords. I’ve unlocked it,” not “badPwdCount hit threshold.”',
      ] },
      { p: '**The knowledge base (KB)** is the help desk’s shared library of approved fixes and policies. Each article has an ID (KB-0024), an audience (Tier 1 or Tier 2) and steps.' },
      { ul: [
        'Search it by symptom words (“locked out repeated”), not vague phrases.',
        'If the user gives you an error code, search with the exact code (“0x80070005”).',
        'If a KB article says “Tier 2 only”, you escalate instead of improvising.',
        'Some articles give steps you do on the user’s computer, such as adding a printer from Settings.',
      ] },
      { p: 'Articles you’ll use this week:' },
      { ul: [
        '**KB-0024** (verifying callers, passwords and unlocks)',
        '**KB-0071** (damaged devices)',
        '**KB-0059** (adding a department printer)',
        '**KB-0058** (local administrator rights are never granted to users)',
      ] },
      { p: 'When you can’t verify the caller (KB-0024, last step):' },
      { ul: [
        'Make no account change.',
        'Log the ticket with Category Security › Suspicious request.',
        'Set Caller to Unverified.',
        'Assign it to Security Operations (SOC) with the caller’s exact words, number and time.',
      ] },
      { p: 'That is the whole route; you’ll learn more about social engineering in Module 11.' },
      { diagram: 'verify' },
      { note: { title: 'About priority in Module 1', text: 'The simulator pre-sets each ticket’s Priority, and the coach says why in one line. You’ll learn to set it yourself from Impact × Urgency in Module 2.' } },
      { p: '**Ticket states in Module 1**' },
      { ul: [
        '**New:** nobody owns it yet.',
        '**In Progress:** you own it and are working it; Assign to me sets this.',
        '**Resolved:** fixed and confirmed with the user.',
        '**Escalated:** handed to another team (Desktop Support, Security Operations) with your notes.',
        '**Closed:** finished; the system closes resolved tickets later.',
      ] },
      { p: 'Module 1 tickets close through one control (Resolve, or Who owns this ticket?). You’ll meet On Hold (waiting on the user or a vendor) and the rest of the ServiceNow states in Module 2.' },
      { p: '**Triage in Module 1.** Category and Priority are pre-set and are not scored until Module 2 teaches them. Triage points score who should own the ticket:' },
      { ul: [
        'Resolve it at Tier 1.',
        'Escalate to Tier 2 when the KB says so.',
        'Route it to Security Operations (SOC) when the caller can’t be verified (Lesson 1.3).',
      ] },
      /* Readings 4 and 5 (2026-12-27): A+ Core 2 4.6 and 4.10. Their pages are in
       * it-support-module-01-player.js, and `at` there counts from the block
       * after each heading. */
      { h: 'Reading 4 · Policies, Licenses and Regulated Data', learn: [
        'Explain what an acceptable use policy, an NDA and a splash screen are for',
        'Tell the license types apart, and say when software may be installed',
        'Spot regulated data in a ticket and keep it out of your notes',
        'Say what to do first when you find something that breaks policy',
      ] },
      { p: 'You acknowledged an Acceptable Use Policy in Start Here. Every employer has one. A help desk technician sees more screens, files and accounts than almost anyone in the company, so the rules about that access matter most for you.' },
      { table: { caption: 'Four documents and what each one does', head: ['Document', 'What it is', 'Where you meet it'], rows: [
        ['Acceptable use policy (AUP)', 'The rules for using the company’s computers, network, email and internet. Each person acknowledges it', '“Can I install this?” “Can I use work email for my side business?” The AUP has the answer'],
        ['Non-disclosure agreement (NDA)', 'A legal promise not to share confidential information. One side shares, and the other keeps it secret', 'New employees and contractors sign one. So do you: what you see on a user’s screen stays there'],
        ['Mutual non-disclosure agreement (MNDA)', 'An NDA that binds both sides. Each side shares, and each must keep the other’s information secret', 'Two companies that work together, such as Northstar and a vendor'],
        ['Splash screen', 'A notice shown before sign-in, or before joining a network. The person accepts it to continue', 'An “authorized use only” notice on a PC, or the page a guest Wi-Fi network shows first'],
      ] } },
      { h5: 'Compliance' },
      { p: '**Compliance** means following the rules that apply to the company. There are two kinds.' },
      { ul: [
        '**Regulatory compliance:** rules from outside the company, such as laws and industry standards.',
        '**Business compliance:** the company’s own policies, such as the rule that software comes only from the approved list.',
      ] },
      { p: 'A policy belongs to the company, not to one manager. If a manager says “skip it this once,” the policy still applies. Only the company’s exception process can change it. Breaking these rules can cost the company fines and contracts, and it can cost a technician the job.' },
      { p: 'A splash screen is a compliance tool. A typical one reads: “This system is for authorized use only. Activity may be monitored.” It reminds people of the rules every time, and it shows they were told.' },
      { h5: 'When You Find Something That Breaks Policy' },
      { p: '**Prohibited content** is material that policy or law does not allow on company systems: copied movies, music or software with no license, adult content, content that promotes violence or hate. **Prohibited activity** is an action policy does not allow, such as using someone else’s login or running a personal business on company systems.' },
      { p: 'You were not looking for it, but you found it. Your first moves:' },
      { ol: [
        'Stop. Don’t open more, copy, delete or forward anything.',
        'Don’t question the user, and don’t talk about it with coworkers.',
        'Report it the way policy says: to your lead or to Security Operations (SOC).',
        'Write down what you saw, where and when.',
      ] },
      { p: 'What happens after your report, including how evidence is kept, is in Module 11.' },
      { h5: 'Why You Will See Two Names' },
      { p: 'The A+ exam sometimes uses a different name from the one on your screen or in your workplace. Products and workplaces rename things faster than exams are rewritten. When the names differ, this course shows the everyday name first, then the exam’s name in an **On the Exam** line. Learn both: one gets the job done, the other gets the question right.' },
      { note: { title: 'On the Exam', text: 'CompTIA writes “splash screens”. On a Windows PC, administrators call the same notice a logon banner or a legal notice. CompTIA writes “prohibited content/activity” as one item.' } },
      { p: '“Can you install this for me?” is one of the most common requests a help desk gets. Before “will it install?” comes “is the company allowed to use it?” When you buy software, you do not own it. You buy a **license**: permission to use it under the maker’s conditions.' },
      { table: { caption: 'License words and what they mean for a ticket', head: ['Term', 'What it means', 'At the help desk'], rows: [
        ['License', 'Permission to use software under the maker’s conditions', 'No license, no install'],
        ['EULA (end-user license agreement)', 'The conditions themselves: the text you accept when you install', 'It says who may use the software, on how many devices and for what'],
        ['Valid license', 'A license that is genuine, current and not already used up', 'A key from an unknown website, or one already used on another PC, is not valid'],
        ['Perpetual license', 'Pay once and use that version with no end date', 'Updates and support may cost extra later. The other common model is a subscription: pay each month or year, and it stops when you stop paying'],
        ['Personal-use license', 'For one person’s own use, not for work. Often free or low cost', 'It does not cover work, even on that person’s work laptop'],
        ['Corporate-use license', 'Bought by the company, for its people, for work', 'The apps the company has approved have one'],
        ['Open-source license', 'The source code is public. Anyone may use, change and share it under the license’s conditions', 'Usually free, but it still has conditions, and it still needs approval before it goes on a company PC'],
      ] } },
      { h5: 'Digital Rights Management' },
      { p: '**Digital rights management (DRM)** is technology that enforces a license. It controls who can open, copy or share a file or an app. An e-book that opens only in the account that bought it is DRM. So is a video that will not play on a second device, and software that must be activated.' },
      { p: 'The ticket sounds like this: “I paid for it, but it won’t open on my new PC.” Tier 1 never looks for a way around DRM. Going around it breaks the license.' },
      { h5: 'Why the Help Desk Cares' },
      { ul: [
        'Software with no valid license can mean fines for the company when it is audited.',
        'Unlicensed copies get no updates, so they are a security risk.',
        'This is why users cannot install whatever they like, and why “I already own it” is not the end of the question.',
      ] },
      { note: { title: 'On the Exam', text: 'CompTIA writes “personal-use license vs. corporate-use license”. Software makers usually say “home” or “non-commercial” for personal use, and “commercial”, “business” or “volume” for corporate use. CompTIA lists licensing, DRM and the EULA together on one line.' } },
      { p: 'Tickets are full of other people’s information: names, employee IDs, screenshots of whatever was on the screen. Some kinds of information are protected by law or by contract. That is **regulated data**. A technician who pastes it into a work note has put it where it does not belong.' },
      { table: { caption: 'Four kinds of regulated data', head: ['Kind', 'Examples', 'Rules you will hear named', 'In a ticket'], rows: [
        ['PII (personally identifiable information)', 'A name with a home address, a date of birth, a personal phone number. Anything that identifies a person, alone or combined with other details', 'Privacy laws. GDPR for people in the European Union', 'Record the employee ID, not personal details'],
        ['Personal government-issued information', 'Social Security number, driver’s license, passport, taxpayer ID', 'Privacy and identity-theft laws', 'Never ask for one to verify a caller. Never type one into a ticket'],
        ['Credit card payment information', 'Card number, expiry date, security code', 'PCI DSS, the card industry’s security standard. The card brands and banks enforce it through contracts', 'If a user sends a card number, keep it out of your notes and tell your lead'],
        ['Healthcare data', 'A diagnosis, a treatment or an insurance record tied to a person. Called PHI, protected health information', 'HIPAA, a United States law for health care providers, health plans and the companies that work for them. Other employers protect health details through policy and other laws', 'The reason for someone’s sick leave has no place in a work note'],
      ] } },
      { p: 'KB-0024 verifies a caller with a callback and the employee ID. The desk needs nothing more: never a government ID, a birth date or a home address.' },
      { h5: 'Three Habits' },
      { ol: [
        '**Need to know.** Open only what the ticket needs.',
        '**Keep it out of notes, screenshots and chat.** Crop a screenshot before you attach it. Write “card number visible in the user’s screenshot; not attached.”',
        '**Report data in the wrong place.** If regulated data arrives in an email to the desk, or sits in a folder everyone can open, tell your lead or Security Operations. Don’t fix it by deleting it.',
      ] },
      { h5: 'Data Retention' },
      { p: 'A **data retention requirement** says how long a kind of record must be kept, and when it must be deleted. Some come from law: financial and tax records are kept for years. Some come from company policy: tickets, email, camera footage.' },
      { p: 'Both mistakes cause trouble. Delete too early, and the company cannot produce a record it is required to have. Keep too long, and there is more to leak and more to hand over in a lawsuit. So when someone asks you to delete old mail “to free up space,” or to bring back a file from years ago, check the retention policy or ask your lead first.' },
      { note: { title: 'On the Exam', text: 'CompTIA writes “personal government-issued information” and “healthcare data”. Workplaces and laws usually say “government ID” and “PHI”.' } },
      { h: 'Reading 5 · AI at the Help Desk', learn: [
        'Say where AI shows up inside everyday work apps',
        'Name three limits of AI: hallucinations, accuracy and bias',
        'Tell a public AI tool from a private one, and say what never goes into a public one',
        'Follow an AI policy: appropriate use, and giving credit',
      ] },
      { p: 'Users will tell you, “The AI told me to do it.” Some of your own tools will have AI built in. You need to know what it is good for and where it goes wrong.' },
      { p: '**AI** (artificial intelligence) here means software that writes answers, summaries, text or pictures after learning patterns from a very large number of examples. The kind people chat with is called **generative AI**. It predicts words that are likely to come next. By itself, it does not look facts up, and it does not understand them the way a person does. Some AI tools can also search the web or a company’s files, and they can still get it wrong. So AI can sound sure and be wrong.' },
      { h5: 'AI Built Into Apps' },
      { p: '**Application integration** means AI built into an app people already use, not a separate website. A meeting app that writes a summary. Email that drafts a reply. A ticket system that suggests a category or a KB article. A chat helper on a support page.' },
      { p: 'The tickets sound like this: “Where did this summary come from?” “A reply went out that I didn’t write.” An AI built into an app can see what the app can see, so the app’s settings and permissions matter.' },
      { table: { caption: 'Three limits of AI', head: ['Limit', 'What it means', 'What it looks like', 'Your move'], rows: [
        ['Hallucination', 'The AI states something false as if it were fact', 'A command that does not exist. A KB article number that is not real. A policy nobody wrote', 'Check it against the KB or the maker’s documentation before you act'],
        ['Accuracy', 'Even when nothing is invented, the answer can be wrong, out of date or wrong for this company', 'Steps for an older version of Windows. Advice that is fine at home and against company policy', 'The KB and company policy win over an AI answer'],
        ['Bias', 'The answers lean unfairly, because the examples it learned from did', 'A tool that ranks job applicants lower for no job-related reason', 'A person reviews anything that affects people. AI does not judge a person'],
      ] } },
      { p: 'AI learned from data that has gaps, mistakes and old information, and it cannot tell you which parts it is unsure of. So the rule is short: **AI drafts. You check. You are responsible** for what you type, run or send.' },
      { note: { title: 'On the Exam', text: 'CompTIA says “application integration”. Apps rarely use those words. Look for “assistant” or “AI features” in an app’s menus.' } },
      { p: 'Where an AI tool runs decides what you may type into it.' },
      { table: { caption: 'Public and private AI tools', head: ['', 'Public AI tool', 'Private AI tool'], rows: [
        ['What it is', 'Open to anyone on the internet, free or paid for by one person', 'Set up or bought by the company for its people, under a contract'],
        ['Data security: who can reach what you type', 'It leaves the company. The provider stores it, and you cannot take it back', 'It stays under the company’s control, behind the company’s sign-in'],
        ['Data source: what its answers are built from', 'The public internet and whatever else it learned from. It knows nothing about your company’s systems', 'It can also use the company’s own documents, such as its KB, so answers fit the company'],
        ['Data privacy: what happens to personal data', 'It may be kept and used to improve the tool. Personal or regulated data typed in is exposed', 'The company’s privacy rules and the contract cover it'],
        ['May company or customer data go in?', 'Never', 'Only what the AI policy allows'],
      ] } },
      { h5: 'An AI Policy' },
      { p: 'A company’s AI policy says which tools are approved and what they may be used for. Two ideas are in every one.' },
      { ul: [
        '**Appropriate use:** approved tools only. No confidential, customer or regulated data in a public tool. A person checks the output. AI does not make decisions about people.',
        '**Plagiarism:** presenting work you did not create as your own. Handing in AI-written text as if you wrote it is plagiarism. AI can also repeat someone else’s words. Say when you used AI, and where the rules ask for your own work, do your own work.',
      ] },
      { p: 'At Northstar the rule is simple: no AI tool is approved for company data. Nothing from a ticket, a customer or a company system goes into one.' },
      { h5: 'Your Course Has an AI Rule Too' },
      { p: 'In Start Here you read this course’s AI rule. It is an AI policy, and it has both ideas.' },
      { ul: [
        'Never copy, paste, upload or screenshot course content into an AI tool. That includes lessons, tickets, lab steps, check questions, your own work and any personal information.',
        'Knowledge Checks, A+ checks and Prove It labs are no AI. They show what you can do.',
        'When you study, you may ask an AI tool a general question typed in your own words (appropriate use).',
        'If AI ideas end up in anything you submit, say so (the answer to plagiarism).',
      ] },
      { note: { title: 'On the Exam', text: 'CompTIA writes “private vs. public”. Vendors usually say “enterprise” or “business” for private tools, and “consumer” or “free” for public ones.' } },
    ],
    comingUp: 'Work Sam Rivera’s account-lockout ticket end to end in the IT Service Desk simulator (Lab 1.8, the guided lab), applying everything from these lessons.',
  },
];

/* ------------------------------------------------------------- Diagrams */

/* Three diagrams, with the wording of the Week 1 plan. Each is drawn twice
 * from the same data: a wide layout and a narrow (phone) one, switched by a
 * container query in it-support-module-01.css. Colours come from CSS classes
 * (its01-dg-*) so they follow the page's theme variables. */
const ITS01_DIAGRAMS = {
  tiers: {
    title: 'Escalating hands the ticket to the tier with the right access',
    caption: 'The ticket and its notes move with every escalation, so the next tier starts where you stopped.',
    boxes: [
      { title: 'User', sub: 'reports it' },
      { title: 'Tier 1 (you)', sub: 'Service Desk', lines: ['Takes every new contact', 'Fixes known problems', 'Documents everything'], hl: true },
      { title: 'Tier 2', sub: 'Desktop Support', lines: ['Hands-on hardware', 'Reimaging', 'Complex software'] },
      { title: 'Tier 3', sub: 'Systems teams', lines: ['Servers', 'Network design', 'Security engineering'] },
    ],
    arrows: ['', 'escalates', 'escalates'],
    band: 'The ticket and its notes travel with it, so the user never re-explains',
  },
  method: {
    title: 'One method for every problem: if a theory fails, loop back',
    caption: 'Step 3 is the only place the method loops: a theory that doesn’t hold sends you back to step 2, or up to the next tier.',
    steps: [
      { title: 'Identify the problem', text: 'Ask what they see, when it started and what changed. Back up first.' },
      { title: 'Establish a theory of probable cause', text: 'Start with the simple and likely. Check the knowledge base (KB).' },
      { title: 'Test the theory', text: 'Confirmed: go on to plan the fix. Not confirmed: loop back.' },
      { title: 'Plan the fix', text: 'Ask who else it affects before you change anything.' },
      { title: 'Implement or escalate', text: 'Make the fix, or hand it to the tier that can, with your notes.' },
      { title: 'Verify', text: 'Confirm it works from the user’s side; prevent a repeat if you can.' },
      { title: 'Document', text: 'Write down what you found, did and confirmed.' },
    ],
    loop: 'Not confirmed: form a new theory or escalate',
  },
  verify: {
    title: 'No verification, no account change',
    caption: 'Both branches come from KB-0024, and the callback comes before every account action.',
    ask: { title: 'Caller asks for an account action', lines: ['A reset, an unlock or an access change'] },
    check: { title: 'Verify the caller (KB-0024)', lines: ['Call back on the directory number, never a number the caller gives you', 'Confirm the employee ID', 'A name and department are not enough'], bullets: true },
    decision: 'Verified?',
    yes: { title: 'Verified: follow the KB article', lines: ['Unlock the account, or guide them through the self-service password reset', 'You never ask for or see a password'], bullets: true },
    no: { title: 'Not verified: make no change', lines: ['Category: Security › Suspicious request', 'Caller: Unverified', 'Assign to Security Operations (SOC)', 'Log their exact words, number and time'], bullets: true, hl: true },
  },
};

// Every word a diagram shows, in reading order: the screen-reader description.
function its01DiagramWords(key) {
  const d = ITS01_DIAGRAMS[key];
  const box = (b) => `${b.title}${b.sub ? `, ${b.sub}` : ''}${b.lines && b.lines.length ? `: ${b.lines.join('; ')}` : ''}`;
  if (key === 'tiers') {
    return `${d.boxes.map((b, i) => `${i ? `${d.arrows[i - 1] || 'then'}: ` : ''}${box(b)}`).join('. ')}. ${d.band}.`;
  }
  if (key === 'method') {
    return `${d.steps.map((s, i) => `${i + 1}. ${s.title}: ${s.text}`).join(' ')} A loop from step 3 back to step 2: ${d.loop}.`;
  }
  return `${box(d.ask)}. Then: ${box(d.check)}. ${d.decision} Yes: ${box(d.yes)}. No: ${box(d.no)}.`;
}

// Splits text into lines of at most max characters, at word breaks.
function its01Wrap(text, max) {
  const lines = [];
  let line = '';
  String(text).split(/\s+/).forEach((word) => {
    if (line && (line.length + 1 + word.length) > max) { lines.push(line); line = word; } else line = line ? `${line} ${word}` : word;
  });
  if (line) lines.push(line);
  return lines;
}

const ITS01_DG = { pad: 12, title: 15, text: 13, lh: 18, charW: 0.56 };

// One box's wrapped lines: [{ text, cls }], laid out for width w.
function its01BoxLines(box, w) {
  const inner = w - ITS01_DG.pad * 2 - (box.num ? 34 : 0);
  const titleMax = Math.max(8, Math.floor(inner / (ITS01_DG.title * ITS01_DG.charW)));
  const textMax = Math.max(8, Math.floor(inner / (ITS01_DG.text * ITS01_DG.charW)));
  const out = [];
  its01Wrap(box.title, titleMax).forEach((text) => out.push({ text, cls: 'its01-dg-title' }));
  if (box.sub) its01Wrap(box.sub, textMax).forEach((text) => out.push({ text, cls: 'its01-dg-sub' }));
  (box.lines || []).forEach((item) => {
    its01Wrap(box.bullets ? `• ${item}` : item, textMax).forEach((text, i) => out.push({ text: box.bullets && i ? `  ${text}` : text, cls: 'its01-dg-text', gap: i === 0 }));
  });
  if (box.text) its01Wrap(box.text, textMax).forEach((text) => out.push({ text, cls: 'its01-dg-text' }));
  return out;
}
function its01BoxHeight(box, w) {
  return ITS01_DG.pad * 2 + its01BoxLines(box, w).length * ITS01_DG.lh + 4;
}
function its01Box(box, x, y, w, h) {
  const lines = its01BoxLines(box, w);
  const textX = x + ITS01_DG.pad + (box.num ? 34 : 0);
  const num = box.num ? `<circle class="its01-dg-num" cx="${x + ITS01_DG.pad + 13}" cy="${y + ITS01_DG.pad + 12}" r="13"/><text class="its01-dg-num-text" x="${x + ITS01_DG.pad + 13}" y="${y + ITS01_DG.pad + 17}" text-anchor="middle">${box.num}</text>` : '';
  const text = lines.map((line, i) => `<text class="${line.cls}" x="${textX}" y="${y + ITS01_DG.pad + 14 + i * ITS01_DG.lh}">${esc(line.text)}</text>`).join('');
  return `<rect class="its01-dg-box${box.hl ? ' its01-dg-hl' : ''}" x="${x}" y="${y}" width="${w}" height="${h}" rx="10"/>${num}${text}`;
}
function its01Arrow(x1, y1, x2, y2, id, hl) {
  return `<line class="its01-dg-line${hl ? ' its01-dg-line-hl' : ''}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-end="url(#${id}${hl ? '-hl' : ''})"/>`;
}
function its01Label(text, x, y, anchor = 'middle', hl = false, max = 40) {
  return its01Wrap(text, max).map((line, i) => `<text class="its01-dg-label${hl ? ' its01-dg-label-hl' : ''}" x="${x}" y="${y + i * 16}" text-anchor="${anchor}">${esc(line)}</text>`).join('');
}
function its01Markers(id) {
  const marker = (suffix, cls) => `<marker id="${id}${suffix}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="${cls}" d="M0,0 L10,5 L0,10 z"/></marker>`;
  return `<defs>${marker('', 'its01-dg-head')}${marker('-hl', 'its01-dg-head its01-dg-head-hl')}</defs>`;
}
function its01Svg(key, layout, width, height, body) {
  const d = ITS01_DIAGRAMS[key];
  return `<svg class="its01-dg-${layout}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(d.title)}" aria-describedby="its01-dg-${key}-desc" focusable="false">${body}</svg>`;
}

function its01TiersSvg(layout) {
  const d = ITS01_DIAGRAMS.tiers;
  const id = `its01-dg-tiers-${layout}-arrow`;
  if (layout === 'wide') {
    const w = 144, gap = 66, width = 4 * w + 3 * gap;
    const h = Math.max(...d.boxes.map((b) => its01BoxHeight(b, w)));
    const top = 4;
    let body = its01Markers(id);
    d.boxes.forEach((b, i) => {
      const x = i * (w + gap);
      body += its01Box(b, x, top, w, h);
      if (i) {
        body += its01Arrow(x - gap + 4, top + 34, x - 4, top + 34, id);
        if (d.arrows[i - 1]) body += its01Label(d.arrows[i - 1], x - gap / 2, top + 26);
      }
    });
    const bandX = w + gap, bandW = width - bandX, bandY = top + h + 18;
    const band = its01Wrap(d.band, Math.floor((bandW - 24) / (ITS01_DG.text * ITS01_DG.charW)));
    const bandH = 20 + band.length * ITS01_DG.lh;
    body += `<rect class="its01-dg-band" x="${bandX}" y="${bandY}" width="${bandW}" height="${bandH}" rx="8"/>`;
    body += band.map((line, i) => `<text class="its01-dg-text" x="${bandX + bandW / 2}" y="${bandY + 23 + i * ITS01_DG.lh}" text-anchor="middle">${esc(line)}</text>`).join('');
    return its01Svg('tiers', layout, width, bandY + bandH + 4, body);
  }
  const width = 320, x = 10, w = 300, gap = 46;
  let y = 4;
  let body = its01Markers(id);
  d.boxes.forEach((b, i) => {
    if (i) {
      body += its01Arrow(x + w / 2, y + 4, x + w / 2, y + gap - 4, id);
      if (d.arrows[i - 1]) body += its01Label(d.arrows[i - 1], x + w / 2 + 12, y + gap / 2 + 5, 'start');
      y += gap;
    }
    const h = its01BoxHeight(b, w);
    body += its01Box(b, x, y, w, h);
    y += h;
  });
  y += 16;
  const band = its01Wrap(d.band, Math.floor((w - 24) / (ITS01_DG.text * ITS01_DG.charW)));
  const bandH = 20 + band.length * ITS01_DG.lh;
  body += `<rect class="its01-dg-band" x="${x}" y="${y}" width="${w}" height="${bandH}" rx="8"/>`;
  body += band.map((line, i) => `<text class="its01-dg-text" x="${x + w / 2}" y="${y + 23 + i * ITS01_DG.lh}" text-anchor="middle">${esc(line)}</text>`).join('');
  return its01Svg('tiers', layout, width, y + bandH + 4, body);
}

function its01MethodSvg(layout) {
  const d = ITS01_DIAGRAMS.method;
  const id = `its01-dg-method-${layout}-arrow`;
  const wide = layout === 'wide';
  const width = wide ? 700 : 320;
  const w = wide ? 470 : 212;
  const channel = w + (wide ? 50 : 22);
  const gap = 30;
  let y = 4;
  const tops = [];
  const heights = [];
  let body = its01Markers(id);
  d.steps.forEach((step, i) => {
    if (i) {
      body += its01Arrow(w / 2, y + 3, w / 2, y + gap - 3, id);
      y += gap;
    }
    const box = { ...step, num: i + 1 };
    const h = its01BoxHeight(box, w);
    tops.push(y); heights.push(h);
    body += its01Box(box, 0, y, w, h);
    y += h;
  });
  // The loop: from step 3's right edge out, up, and back into step 2.
  const from = tops[2] + heights[2] / 2;
  const to = tops[1] + heights[1] / 2;
  body += `<path class="its01-dg-line its01-dg-line-hl" d="M${w + 3},${from} H${channel} V${to} H${w + 5}" marker-end="url(#${id}-hl)"/>`;
  const labelMax = wide ? 21 : 10;
  const labelLines = its01Wrap(d.loop, labelMax).length;
  body += its01Label(d.loop, channel + 10, (from + to) / 2 - ((labelLines - 1) * 16) / 2 + 4, 'start', true, labelMax);
  return its01Svg('method', layout, width, y + 4, body);
}

function its01VerifySvg(layout) {
  const d = ITS01_DIAGRAMS.verify;
  const id = `its01-dg-verify-${layout}-arrow`;
  const wide = layout === 'wide';
  const width = wide ? 760 : 320;
  const gap = 34;
  let body = its01Markers(id);
  const cw = wide ? 440 : 300;
  const cx = width / 2;
  let y = 4;
  [d.ask, d.check].forEach((box, i) => {
    if (i) { body += its01Arrow(cx, y + 3, cx, y + gap - 3, id); y += gap; }
    const h = its01BoxHeight(box, cw);
    body += its01Box(box, cx - cw / 2, y, cw, h);
    y += h;
  });
  body += its01Arrow(cx, y + 3, cx, y + gap - 3, id);
  y += gap;
  const dw = wide ? 200 : 150, dh = wide ? 84 : 76;
  body += `<polygon class="its01-dg-box" points="${cx},${y} ${cx + dw / 2},${y + dh / 2} ${cx},${y + dh} ${cx - dw / 2},${y + dh / 2}"/>`;
  body += `<text class="its01-dg-title" x="${cx}" y="${y + dh / 2 + 5}" text-anchor="middle">${esc(d.decision)}</text>`;
  const mid = y + dh / 2;
  if (wide) {
    const bw = 360, by = y + dh + 30;
    const hy = Math.max(its01BoxHeight(d.yes, bw), its01BoxHeight(d.no, bw));
    const yesX = 0, noX = width - bw;
    body += `<path class="its01-dg-line" d="M${cx - dw / 2},${mid} H${yesX + bw / 2} V${by - 3}" marker-end="url(#${id})"/>`;
    body += its01Label('Yes', cx - dw / 2 - 14, mid - 8, 'end');
    body += `<path class="its01-dg-line its01-dg-line-hl" d="M${cx + dw / 2},${mid} H${noX + bw / 2} V${by - 3}" marker-end="url(#${id}-hl)"/>`;
    body += its01Label('No', cx + dw / 2 + 14, mid - 8, 'start', true);
    body += its01Box(d.yes, yesX, by, bw, hy);
    body += its01Box(d.no, noX, by, bw, hy);
    return its01Svg('verify', layout, width, by + hy + 4, body);
  }
  const bw = 276, bx = 10;
  let by = y + dh + gap;
  body += its01Arrow(cx, y + dh + 3, cx, by - 3, id);
  body += its01Label('Yes', cx + 10, y + dh + gap / 2 + 5, 'start');
  const yh = its01BoxHeight(d.yes, bw);
  body += its01Box(d.yes, bx, by, bw, yh);
  const noY = by + yh + gap;
  const rail = width - 10;
  body += `<path class="its01-dg-line its01-dg-line-hl" d="M${cx + dw / 2},${mid} H${rail} V${noY + 24} H${bx + bw + 3}" marker-end="url(#${id}-hl)"/>`;
  body += its01Label('No', cx + dw / 2 + 12, mid - 8, 'start', true);
  const nh = its01BoxHeight(d.no, bw);
  body += its01Box(d.no, bx, noY, bw, nh);
  return its01Svg('verify', layout, width, noY + nh + 4, body);
}

const ITS01_DIAGRAM_DRAW = { tiers: its01TiersSvg, method: its01MethodSvg, verify: its01VerifySvg };

/* ------------------------------------------------ Acceptable Use Policy */

/* An orientation task, not a lab: the acknowledgement is saved to the
 * student's account (module_progress.case_state) under the id the retired validation lab used,
 * so acknowledgements already given are still found. The policy text last
 * changed on 2026-11-15 (the confidentiality wording), so an acknowledgement
 * of an earlier version asks the student to acknowledge again. */
const ITS01_AUP_VERSION = '2026-11-15';
const ITS01_AUP_VERSION_DAY = 'Nov 15, 2026';
const ITS01_AUP_PARAGRAPHS = [
  'Use the simulator and course materials only for coursework. Don’t try to reach any system outside an assigned lab.',
  'Credentials: keep your LMS login to yourself. Don’t share it with anyone, including other students. The simulator never needs a real password, so never type one into it.',
  'Confidentiality: the people, company and data in the labs are fictional. Treat them as real personal data anyway: never share, post or screenshot them for use outside this course.',
];

// The case-state id the retired validation lab used; kept so earlier acknowledgements carry over.
const ITS01_STATE_ID = 'its01-lms-validation-v1';
// Students see the guided lab as Lab 1.8 and the practice tickets as Lab 1.9;
// the keys are older than that numbering.
const ITS01_LAB2_KEY = 'lab-its-01-ticket-triage';
const ITS01_PRACTICE_KEY = 'lab-its-01-practice-tickets';
const ITS01_PROVE_KEY = 'lab-its-01-prove-it';

const ITS01_LAB_KEYS = [ITS01_LAB2_KEY, ITS01_PRACTICE_KEY, ITS01_PROVE_KEY];
const ITS01_LAB2_START = 'Start Lab 1.8 walkthrough';

const ITS01_DEFAULT_STATE = {
  aupReadVersion: null, aupAcknowledged: false, aupVersion: null, aupAcknowledgedAt: null,
  orientationCheckCompleted: false, orientationCheckCompletedAt: null,
  learnCheckCompleted: false, learnCheckCompletedAt: null,
  aplusCheckCompleted: false, aplusCheckCompletedAt: null,
  aplusCore2CheckCompleted: false, aplusCore2CheckCompletedAt: null,
  consoleStarted: false, consoleCompleted: false,
};

let its01State = null;

// What the lock says (Module Home, a direct link, Back).
const ITS01_LOCK_MESSAGE = 'Finish Start Here first: acknowledge the Acceptable Use Policy (AUP) and pass the orientation check.';

// The acknowledgement's save, in page memory: while it is on its way the lock
// stays shut, and after it fails the box is unticked and says so.
const its01AupSave = { saving: false, failed: false, userId: null };

// The orientation check's lock reads saved state. When the progress read at
// sign-in failed, that state is empty, and the lock would tell a student who
// already acknowledged to do it again. So before the lock message shows, this
// page reads the account's saved copy once (idle, loading, ok or failed). A
// failed read shows a retry; only the account's own "acknowledged" unlocks.
const its01Progress = { userId: null, status: 'idle' };

const ITS01_PROGRESS_TIMEOUT_MS = 12000;

async function its01ReadProgress(user) {
  const userId = user.userId;
  Object.assign(its01Progress, { userId, status: 'loading' });
  let status = 'failed';
  let timer;
  try {
    // A read that never answers counts as failed, so Try Again shows.
    const timeout = new Promise((_, reject) => { timer = setTimeout(() => reject(new Error('timed out')), ITS01_PROGRESS_TIMEOUT_MS); });
    const query = typeof mntSupabase === 'undefined' ? Promise.resolve({ error: true }) : mntSupabase.from('module_progress')
      .select('case_state').eq('user_id', userId).eq('track_code', user.trackCode).eq('module_key', 'its-01');
    const { data, error } = await Promise.race([query, timeout]);
    if (error) console.error('Module 1 progress read failed', error);
    else {
      status = 'ok';
      const saved = Array.isArray(data) && data[0] ? data[0].case_state : null;
      // The next draw loads this copy, as it does the one read at sign-in. What
      // this session already saved stays on top, as in the profile's own merge.
      if (saved && typeof saved === 'object') {
        const live = user.remoteCaseState && user.remoteCaseState['its-01'];
        user.remoteCaseState = { ...(user.remoteCaseState || {}), 'its-01': { ...saved, ...(live && typeof live === 'object' && !live.labId ? live : {}) } };
      }
    }
  } catch (error) {
    console.error('Module 1 progress read failed', error);
  } finally {
    clearTimeout(timer);
  }
  // Another student may have signed in on this tab while the read ran: theirs is the status now.
  if (its01Progress.userId !== userId) return;
  its01Progress.status = status;
  // Signed out, or on another student, or left Module 1: nothing to redraw.
  if (!its01Learn.user || its01Learn.user.userId !== userId) return;
  // The engine's redraws don't load saved state (only a full view does), so take the account's copy in here.
  if (status === 'ok' && !its01AupSave.saving) its01Load(user);
  if (!document.querySelector('.its01-shell')) return;
  its01Learn.refresh();
  its01Learn.refreshHome();
}

// Called by the engine on every draw. options.onResult hears a resend of this
// browser's unconfirmed save (LabRuntime.loadCaseState).
function its01Load(user, options) {
  const userId = user && user.userId;
  if (userId !== its01AupSave.userId) Object.assign(its01AupSave, { saving: false, failed: false, userId });
  // Saved to the student's account (module_progress.case_state), so the
  // policy acknowledgement and the orientation check come back in any
  // browser after sign-in.
  its01State = LabRuntime.loadCaseState(ITS01_STATE_ID, 'its-01', user, ITS01_DEFAULT_STATE, options);
  // The simulator's popup message is the only way a walkthrough is recorded;
  // a return by link only shows that it wasn't (see itsNoteCoachReturn).
  itsNoteCoachReturn(user, 'hd-m01', [ITS01_LAB2_KEY]);
  if (typeof markModuleContentOpened === 'function') markModuleContentOpened(user, 'it-support', 'its-01');
  return its01State;
}

// With onResult, the caller hears whether the account saved it.
function its01Save(onResult) {
  const user = its01Learn.user;
  if (user && its01State) LabRuntime.saveCaseState(ITS01_STATE_ID, 'its-01', user, its01State, onResult ? { onResult } : {});
}

function its01AupCurrent() {
  return Boolean(its01State && its01State.aupAcknowledged === true && its01State.aupVersion === ITS01_AUP_VERSION);
}
function its01AupRead() {
  return Boolean(its01State && its01State.aupReadVersion === ITS01_AUP_VERSION);
}
// The current version is acknowledged and the account has it (not while its save is on its way).
function its01AupConfirmed() {
  return its01AupCurrent() && !its01AupSave.saving;
}
// Start Here is done, from saved state: the current AUP acknowledged and the
// orientation check complete. The lock, the last page's gate and Module Home
// read this.
// saved: another copy of the saved state, read only (the Your Modules list on
// another module's page, 2026-12-26), when this page's state isn't loaded.
function its01StartDone(saved) {
  if (saved && saved !== its01State) return saved.aupAcknowledged === true && saved.aupVersion === ITS01_AUP_VERSION && saved.orientationCheckCompleted === true;
  return its01AupConfirmed() && its01Learn.checkCompleted('orientation');
}
function its01Day(iso) {
  const date = iso ? new Date(iso) : null;
  return date && !Number.isNaN(date.getTime()) ? date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) : '';
}

// Page 6. The three parts are opened one at a time; opening all three marks the
// policy read (saved), and only then does the checkbox unlock. Ticking it saves
// the acknowledgement: the page says "Acknowledged" and unlocks the check only
// after the account confirms it. A failed save puts the earlier values back.
const ITS01_AUP_NAMES = ['Use', 'Credentials', 'Confidentiality'];

function its01AupPart() {
  const k = its01Kit();
  const open = k.seen('aup-open');
  const seen = k.seen('aup');
  const read = its01AupRead();
  const acked = its01AupCurrent();
  const earlier = its01State.aupAcknowledged === true && !acked;
  const parts = ITS01_AUP_NAMES.map((name, i) => {
    const isOpen = open.includes(String(i));
    return `<div class="its01-aup-part${seen.includes(String(i)) ? ' is-seen' : ''}">
      <div class="its01-aup-head"><button type="button" class="its01-aup-toggle" data-its01-aup-part="${i}" data-k="aup-part:${i}" aria-expanded="${isOpen}" aria-controls="its01-aup-part-${i}"><span>${seen.includes(String(i)) ? '<i class="ri-check-line" aria-hidden="true"></i> ' : ''}${esc(name)}</span><i class="ri-arrow-down-s-line its01-aup-chevron" aria-hidden="true"></i></button></div>
      <div id="its01-aup-part-${i}" class="its01-aup-text"${isOpen ? '' : ' hidden'}><p>${esc(ITS01_AUP_PARAGRAPHS[i])}</p></div>
    </div>`;
  }).join('');
  const day = its01Day(its01State.aupAcknowledgedAt);
  let status = '';
  if (its01AupSave.saving) status = '<p class="its01-aup-status" role="status" data-live="aup-ack">Saving…</p>';
  else if (its01AupSave.failed) status = '<p class="its01-aup-status is-failed" role="alert" data-live="aup-ack">That didn’t save. Try again.</p>';
  else if (acked) status = `<p class="its01-aup-status is-done" role="status" data-live="aup-ack"><i class="ri-check-line" aria-hidden="true"></i> Acknowledged${day ? ` on ${esc(day)}` : ''}. The orientation check is now unlocked.</p>`;
  else if (!read) status = `<p class="its01-aup-status" data-live="aup-ack">Open all three parts first (${seen.length} of 3 read).</p>`;
  // aria-disabled, not disabled: the box keeps keyboard focus while it saves and after.
  const off = acked || its01AupSave.saving || !read;
  return `<div class="its01-aup" id="its01-aup">
    <div class="its01-aup-top"><strong class="its01-aup-title">Acceptable Use Policy</strong><span class="its01-pill">Updated ${esc(ITS01_AUP_VERSION_DAY)}</span></div>
    <p>Open all three parts to read the policy. The checkbox unlocks after you’ve read them.</p>
    ${earlier ? `<p class="its01-aup-changed" role="status">The Acceptable Use Policy changed on ${ITS01_AUP_VERSION_DAY}. Read it again and acknowledge the new version.</p>` : ''}
    ${parts}
    <div class="its01-aup-ack"><input type="checkbox" id="its01-aup-checkbox" data-its01-aup-ack data-k="aup-ack"${acked || its01AupSave.saving ? ' checked' : ''}${off ? ' aria-disabled="true"' : ''} /><label for="its01-aup-checkbox">I have read and acknowledge the Acceptable Use Policy.</label></div>
    ${status}
  </div>`;
}

// One part opened or closed. Opening the third part marks the policy read.
function its01AupToggle(index) {
  const learn = its01Learn;
  const key = String(index);
  const open = learn.ui['aup-open'] || [];
  const seen = learn.ui.aup || [];
  learn.ui['aup-open'] = open.includes(key) ? open.filter((value) => value !== key) : [...open, key];
  learn.ui.aup = [...new Set([...seen, key])];
  if (learn.ui.aup.length === ITS01_AUP_NAMES.length && !its01AupRead()) {
    its01State.aupReadVersion = ITS01_AUP_VERSION;
    its01Save();
  }
  learn.draw(`aup-part:${index}`);
}

function its01Acknowledge() {
  const learn = its01Learn;
  if (!its01State || !its01AupRead() || its01AupCurrent() || its01AupSave.saving) return;
  const userId = learn.user.userId;
  const before = { aupAcknowledged: its01State.aupAcknowledged, aupVersion: its01State.aupVersion, aupAcknowledgedAt: its01State.aupAcknowledgedAt };
  its01State.aupAcknowledged = true;
  its01State.aupVersion = ITS01_AUP_VERSION;
  its01State.aupAcknowledgedAt = new Date().toISOString();
  Object.assign(its01AupSave, { saving: true, failed: false });
  learn.draw('aup-ack', 'aup-ack');
  its01Save((ok) => {
    // Another student may have signed in on this tab while the save ran.
    if (!learn.user || learn.user.userId !== userId) return;
    its01AupSave.saving = false;
    // Only an explicit false is a failed save. An earlier acknowledgement stays as it was.
    if (ok === false && its01State) {
      Object.assign(its01State, before);
      its01Save();
      its01AupSave.failed = true;
    }
    learn.refresh();
    learn.refreshHome();
  });
}

/* ------------------------------------------------------------- Checks */

/* The checks, in the engine's format ({ title, questions: [{ q, choices, answer,
 * why, ifWrong }] }). A wrong pick's ifWrong line says why it is wrong and never
 * names the right answer; `ifWrong` has null on the right choice.
 *   - orientation: Start Here's last page (not a step of its own). Six
 *     questions, all answered, then Submit. Complete when all six answers of the
 *     submitted pass are right; a retake with all six right completes it. Only
 *     "complete" and its time are saved (orientationCheckCompleted and
 *     orientationCheckCompletedAt), never the answers. The questions and choices
 *     show in a new random order on every attempt. No `why` lines: the results
 *     show only Right. or Not quite. and the wrong pick's ifWrong line.
 *   - learn, aplus: Knowledge Check 1.6 asks both, in this order (the 8 learn
 *     questions, then the 4 A+ questions). A pass (9 of 12) saves both old
 *     checks' fields. Complete when both fields are true.
 * No check records a lab attempt or a lab key. The completion is worked out
 * in the browser, like the policy acknowledgement. */
const ITS01_CHECKS = {
  orientation: {
    title: 'Orientation Check',
    questions: [
      { q: 'Your simulator won’t load before a lab. Who do you contact first?', choices: ['Your instructor', 'Technical support', 'The Office of Student Services', 'Another student'], answer: 1, why: '',
        ifWrong: ['Your instructor helps with course content, labs and grades, not with a page that won’t load.', null, 'Student Services handles enrollment, billing and records. A page that won’t load is none of those.', 'Another student can’t fix the system, and you lose time. Use the route the school set up.'] },
      { q: 'You’re stuck on a Practice It ticket. Who do you ask?', choices: ['Technical support', 'The Office of Student Services', 'Your instructor', 'The Commission for Independent Education'], answer: 2, why: '',
        ifWrong: ['Technical support fixes things that are broken, and nothing here is broken.', 'Student Services handles enrollment, billing and records, not coursework.', null, 'The Commission is the last step of a complaint, not a place for coursework questions.'] },
      { q: 'You need a copy of your enrollment documents. Who handles it?', choices: ['The instructor for your course', 'The technical support team', 'The Office of Student Services', 'The school’s Program Director'], answer: 2, why: '',
        ifWrong: ['Your instructor handles coursework, not enrollment records.', 'Technical support handles sign-in and broken pages, not records.', null, 'The Program Director reviews concerns that weren’t resolved, not record requests.'] },
      { q: 'You raised a concern in writing with your instructor and it wasn’t resolved. What’s the next step?', choices: ['File with the Commission for Independent Education', 'The Program Director reviews it', 'Post about it in the course chat', 'Stop attending'], answer: 1, why: '',
        ifWrong: ['The Commission comes last, after the school’s own steps.', null, 'Posting in the chat skips the chain of command and doesn’t get the concern resolved.', 'Missing sessions hurts your attendance record and resolves nothing.'] },
      { q: 'A classmate asks to borrow your LMS login for one night. What do you do?', choices: ['Share it, but only for that one night', 'Share it, then change your password after', 'Don’t share it: your login is yours alone', 'Ask your instructor to lend them a login'], answer: 2, why: '',
        ifWrong: ['Your login is how the school verifies it’s you, for one night as much as any other.', 'Changing it afterwards doesn’t undo the sharing; anything done in that time is recorded as you.', null, 'Asking your instructor for a login gets your classmate someone else’s access.'] },
      { q: 'You want to show a friend a lab ticket that includes a fictional user’s details. What does the Acceptable Use Policy say?', choices: ['It’s fine to show it, since the data is fictional', 'It’s fine to show it if you blur the name first', 'Treat it as real personal data and don’t show it', 'Ask the person named in the ticket for permission'], answer: 2, why: '',
        ifWrong: ['“Fictional” is not an exception in the Acceptable Use Policy.', 'Blurring the name still shares the rest of the record.', null, 'The user in the ticket is fictional, so nobody there can give permission.'] },
    ],
  },
  learn: {
    title: 'Learn It knowledge check',
    intro: 'Eight questions in all, after the lessons they cover. It’s complete when 6 of your first answers are right.',
    questions: [
      { reading: 1, q: 'A user calls with a problem Tier 1 can’t fix because it needs server access. What does escalating mean here?', choices: ['The technician failed to solve it, so the problem now counts against them', 'The problem goes to the tier with the right access, with the notes attached', 'The user must hang up and call back later, when someone else is free to help', 'The ticket is closed, and the user is told to open a new one with that team'], answer: 1,
        why: 'Escalating isn’t failing: the ticket goes to the tier with the access or skills the problem needs, and your notes travel with it so the user never re-explains (Lesson 1.1).',
        ifWrong: ['Nothing went wrong on the technician’s part.', null, 'Asking the user to call back leaves the problem with nobody.', 'Closing it leaves the problem unfixed.'] },
      { reading: 3, q: 'A caller gives their name and department and asks for an unlock. Is that enough?', choices: ['Yes, if they sound sure and can tell you which team they work with', 'Yes, if the person says they are an executive who needs it quickly', 'No: call back on the directory number and confirm the employee ID', 'No: ask them to read you their current password so you can match it'], answer: 2,
        why: 'A name and department alone are not verification. Always call back on the number in the directory, never one the caller gives you, and confirm the employee ID. Never ask for a password (Lesson 1.3).',
        ifWrong: ['Sounding sure proves nothing; anyone can learn a name and a department.', 'A senior title proves nothing, and executives are the most common target.', null, 'Never ask for a password, for any reason.'] },
      { reading: 3, q: 'The caller is a senior executive who says they are in a hurry and asks for a password reset. What do you do?', choices: ['Skip the check, since a senior executive is trusted already', 'Reset the password now and check who they are afterwards', 'Verify their identity first, exactly as you would for anyone', 'Ask a teammate whether this caller may skip the check'], answer: 2,
        why: 'Identity is always verified, whoever is calling and however urgent it sounds. Executives are the most common target, so the check stays the same (Lesson 1.3).',
        ifWrong: ['Seniority and hurry are the pressure an impersonator relies on.', 'Once the password changes, whoever is on the line has the account.', null, 'A teammate has no authority to grant an exception.'] },
      { reading: 3, q: 'You recognize the caller’s voice and have helped them twice this week. They ask you to unlock their account. What do you do?', choices: ['Unlock it: you know who it is', 'Verify their identity again, as every time', 'Unlock it if they know their manager’s name', 'Ask them to email you instead'], answer: 1,
        why: 'Verification happens every time, no matter how well you know the caller. A familiar voice can be copied, and the rule never has an exception (Lesson 1.3).',
        ifWrong: ['A voice can be copied, so knowing it proves nothing.', null, 'A manager’s name is easy for a stranger to learn.', 'An email address can be faked too.'] },
      { reading: 3, q: 'Which customer message is written correctly?', choices: ['“badPwdCount hit the lockout threshold on the DC; counter cleared and flag reset.”', '“Your account was locked after too many wrong passwords. I’ve unlocked it.”', '“Fixed. I’m closing your ticket now. Thank you for contacting the Service Desk.”', '“Per KB-0024 step 3, unlock applied. Step 4 noted. No further action required.”'], answer: 1,
        why: 'Use plain words that tell the user what happened and what you did. Codes, jargon and one-word replies don’t (Lesson 1.3).',
        ifWrong: ['badPwdCount is internal jargon the user won’t understand.', null, 'It doesn’t say what happened.', 'KB step numbers mean nothing to the user.'] },
      { reading: 3, q: 'A caller can’t be verified and refuses a callback, but insists on a reset. What do you do?', choices: ['Reset the password this once, so the caller does not file a complaint about the desk', 'Make no change; log it as Security › Suspicious request and assign it to the SOC', 'Hang up on the caller and do nothing else, since no account was changed in the end', 'Email a new password to the account owner and let them decide whether to use it'], answer: 1,
        why: 'No verification, no account change. Always: log it as Security › Suspicious request, set Caller to Unverified, and assign it to Security Operations (SOC) with the caller’s exact words, number and time (Lesson 1.3).',
        ifWrong: ['A threatened complaint doesn’t prove who is calling; that pressure is a red flag.', null, 'Nothing is left for anyone to follow up.', 'A new password is still a change to the account, and nobody has shown who asked for it.'] },
      { reading: 2, q: 'Your first theory is confirmed. What comes next in the method?', choices: ['Document your findings and outcome, then wait for the user', 'Establish a plan of action and identify who else is affected', 'Escalate the ticket to Tier 2 and let them take it from here', 'Close the ticket, because the cause has now been confirmed'], answer: 1,
        why: 'After a confirmed theory comes step 4: plan the fix and ask who else it affects before you change anything (Lesson 1.2).',
        ifWrong: ['Documenting comes last, after the fix is done and verified.', null, 'Confirming a theory doesn’t show that the fix is beyond Tier 1.', 'Knowing the cause doesn’t solve anything yet; the user still has the problem.'] },
      { reading: 2, q: 'Which part of a work note records what happened and how you confirmed it?', choices: ['Reported', 'Tried', 'Next action', 'Result'], answer: 3,
        why: 'Result is what happened and how you confirmed it. Reported is what the user said, Tried is what you checked and did, and Next action is who does what next (Lesson 1.2).',
        ifWrong: ['Reported is what the user said, in their words.', 'Tried is what you checked and did.', 'Next action is who does what next, when the ticket stays open.', null] },
    ],
  },
  aplus: {
    title: 'A+ check',
    intro: 'Four questions in the style of the A+ exams. It’s complete when 3 of your first answers are right.',
    questions: [
      { q: 'A user says their laptop won’t connect to Wi-Fi. What should a technician do first?', choices: ['Replace the laptop’s wireless card with a new one', 'Question the user and identify any recent changes', 'Reinstall the wireless driver and restart the laptop', 'Escalate to Tier 2 and ask them to take a look at it'], answer: 1,
        why: 'Step 1 is identify the problem: question the user and find out what changed.',
        ifWrong: ['Nothing yet shows the card is the cause.', null, 'Nothing yet points to the driver.', 'Nothing yet shows the problem is beyond Tier 1.'] },
      { q: 'A technician’s first theory is not confirmed by testing. What is the next step?', choices: ['Document findings', 'Implement the solution anyway', 'Establish a new theory or escalate', 'Verify full system functionality'], answer: 2,
        why: 'When testing doesn’t confirm the theory, the method loops back: establish a new theory, or escalate. It’s the only place the method loops (step 3).',
        ifWrong: ['Documenting comes at the end, once the problem is solved.', 'An untested fix can make things worse.', null, 'There’s nothing to verify yet: the theory didn’t hold.'] },
      { q: 'After fixing a problem and confirming the user can work, what remains?', choices: ['Establish a theory of the probable cause', 'Document findings, actions and outcomes', 'Question the obvious and check it again', 'Back up the user’s data before you finish'], answer: 1,
        why: 'Documentation is the final step.',
        ifWrong: ['You form a theory before the fix, not after it.', null, 'Questioning the obvious is part of forming a theory.', 'Backups come before you make changes.'] },
      { q: 'Before replacing a user’s hard drive, which step protects the user?', choices: ['Test the theory', 'Perform a backup', 'Implement preventive measures', 'Escalate'], answer: 1,
        why: 'Back up data before making changes (part of identify the problem).',
        ifWrong: ['Testing tells you about the cause, and nothing more.', null, 'Preventive measures come after the fix.', 'Escalating changes who works the ticket, and nothing else.'] },
    ],
  },
};
// Knowledge Check 1.6: the 8 learn questions, then the 4 A+ questions. A pass
// writes both old checks' fields in one save; it is done when both are true.
const ITS01_CHECK_PASS_TENTHS = 7;
const ITS01_KNOWLEDGE_CHECK = { title: 'Knowledge Check', questions: [...ITS01_CHECKS.learn.questions, ...ITS01_CHECKS.aplus.questions] };

/* Step 1.7, the A+ Check (2026-12-27): 12 exam-style questions on Lessons 1.4
 * and 1.5 (A+ Core 2 4.6 and 4.10). Its own saved flag, so a student who passed
 * the Knowledge Check before this step existed still has it to do. */
const ITS01_APLUS_CHECK = {
  title: 'A+ Check',
  questions: [
    { q: 'A developer needs a tool whose source code anyone may read, change and share, as long as they follow the license’s conditions. Which license type is that?', choices: ['Open-source license', 'Perpetual license', 'Personal-use license', 'Corporate-use license'], answer: 0,
      why: 'The code is public, and the license sets the conditions.',
      ifWrong: [null, 'That is about how long a license lasts.', 'That limits the software to one person’s own use.', 'That is bought by a company for work, and it does not open the code.'] },
    { q: 'A technician finds an activation key for a paid app on a public forum. The app accepts the key. Is the install licensed?', choices: ['Yes, because the app activated', 'No, the key is not a valid license', 'Yes, if the app is removed within 30 days', 'Only if the user accepts the AUP'], answer: 1,
      why: 'A valid license is genuine and comes from the maker or a reseller.',
      ifWrong: ['Activation shows the key worked, not that it was bought.', null, 'The length of use does not make a license valid.', 'The AUP is the company’s policy, not the maker’s license.'] },
    { q: 'During setup, an app shows terms the user must accept, including “for non-commercial use only.” What is that text?', choices: ['A splash screen', 'DRM', 'The EULA', 'An NDA'], answer: 2,
      why: 'It is the agreement between the software maker and the person using it.',
      ifWrong: ['That is a notice before sign-in or network access.', 'That is technology that enforces the terms, not the terms themselves.', null, 'That is a promise to keep information secret.'] },
    { q: 'A hospital wants every staff member reminded of the patient-privacy rules at each sign-in, and to accept them before going on. What does it set up?', choices: ['A perpetual license', 'A mutual NDA', 'A data retention schedule', 'A splash screen'], answer: 3,
      why: 'It shows the notice before access and records that it was accepted.',
      ifWrong: ['That is a way to pay for software.', 'That is an agreement between two parties who share secrets.', 'That says how long records are kept.', null] },
    { q: 'A shop keeps customers’ card numbers so repeat orders are faster. Which rules apply to that data?', choices: ['PCI DSS', 'HIPAA', 'The shop’s EULA', 'An open-source license'], answer: 0,
      why: 'It is the card industry’s standard for handling card data.',
      ifWrong: [null, 'That law covers health information.', 'A license covers software use, not customers’ data.', 'That covers source code.'] },
    { q: 'A ticket’s attachment is a doctor’s note that names an employee and a diagnosis. Which kind of regulated data is in that note?', choices: ['Credit card payment information', 'Personal government-issued information', 'Healthcare data', 'Public data'], answer: 2,
      why: 'It ties a medical condition to a named person.',
      ifWrong: ['Nothing about a payment card is in the note.', 'No government ID number is in the note.', null, 'Nothing about a person’s health is public.'] },
    { q: 'A contractor will see Northstar’s unreleased prices while repairing a database. Northstar shares information, and the contractor shares none. Which document protects Northstar?', choices: ['A mutual NDA', 'An NDA', 'A EULA', 'An acceptable use policy'], answer: 1,
      why: 'The contractor promises to keep what they see secret.',
      ifWrong: ['That binds both sides, and only one side is sharing here.', null, 'That covers the use of software.', 'That covers how people use company systems.'] },
    { q: 'A company wants an AI assistant that answers from its own policy documents and keeps every question inside the company. Which kind of tool is that?', choices: ['A public AI tool', 'A private AI tool', 'A search engine', 'A splash screen'], answer: 1,
      why: 'The company controls it, and it can use the company’s documents.',
      ifWrong: ['What is typed into one leaves the company.', null, 'That finds pages. It does not answer from the company’s documents.', 'That is a notice before access.'] },
    { q: 'An AI chatbot gives a user a link to a vendor’s support article. The page has never existed. What is this called?', choices: ['Bias', 'Plagiarism', 'A hallucination', 'Application integration'], answer: 2,
      why: 'The AI invented something and stated it as fact.',
      ifWrong: ['That is an unfair lean in the answers.', 'That is presenting someone else’s work as your own.', null, 'That is AI built into an app.'] },
    { q: 'An AI answer was correct two years ago, but the product has changed since. Nothing in it was invented. Which limit does this show?', choices: ['Accuracy', 'Bias', 'Data privacy', 'Plagiarism'], answer: 0,
      why: 'An answer can be out of date without being made up.',
      ifWrong: [null, 'That is about unfairness toward people or groups.', 'That is about what happens to personal data.', 'That is about credit for work.'] },
    { q: 'An AI picture tool is asked for “a help desk technician” many times and always shows the same kind of person. Which limit is this?', choices: ['A hallucination', 'Accuracy', 'Data security', 'Bias'], answer: 3,
      why: 'The tool learned a lopsided pattern from its examples.',
      ifWrong: ['The pictures show what was asked for; nothing false is stated as fact.', 'The pictures are not out of date or wrong for one company.', 'That is about who can reach what is typed in.', null] },
    { q: 'Which use of AI fits a typical company AI policy?', choices: ['Pasting a customer list into a free chatbot to sort it', 'Letting an AI tool decide which employee gets a warning', 'Asking the approved assistant to tidy the wording of a draft, then checking it yourself', 'Sending an AI-written reply to a customer without reading it'], answer: 2,
      why: 'An approved tool, no private data, and a person checks the result.',
      ifWrong: ['Customer data never goes into a public tool.', 'AI does not make decisions about people.', null, 'A person is responsible for what is sent.'] },
  ],
};

/* ----------------------------------------------------- Orientation check */

// Page 9, drawn by the engine's check ('orientation'): the answers, the
// shuffle, the save and Try Again are the engine's (HdeskLearn); this draws
// them in the page, all six questions at once and every result after Submit.
// No feedback before Submit. The pass result and Done show only after the
// account confirms the save (checkCompleted).
const ITS01_OC = 'orientation';

function its01OrientationPart() {
  const learn = its01Learn;
  const c = learn.checks[ITS01_OC];
  const questions = ITS01_CHECKS.orientation.questions;
  const completed = learn.checkCompleted(ITS01_OC);
  const day = its01Day(its01State.orientationCheckCompletedAt);
  const intro = '<p>Six questions on getting help and the Acceptable Use Policy. Answer all six, then press Submit. It’s complete when all six of your first answers are right. Retake it as often as you like.</p><p class="its01-oc-ai"><i class="ri-robot-2-line" aria-hidden="true"></i> Answer without the assistance of AI. No AI tools for this check.</p>';
  // A saved completion stays saved, also when the policy has changed since.
  if (completed && c.at === 'intro') {
    return `${intro}<div class="its01-oc-result is-pass" role="status"><h3>Orientation check complete${day ? ` (${esc(day)})` : ''}.</h3></div>
      <div class="its01-oc-actions"><button type="button" class="hdl-back" data-its01-oc="retake" data-k="oc-retake"><i class="ri-restart-line" aria-hidden="true"></i> Retake</button></div>`;
  }
  if (!completed && !its01AupConfirmed()) {
    if (its01Progress.userId !== learn.user.userId) Object.assign(its01Progress, { userId: learn.user.userId, status: 'idle' });
    if (its01Progress.status === 'idle') its01ReadProgress(learn.user);
    if (its01Progress.status === 'loading') return `${intro}<div class="its01-oc-lock" role="status"><i class="ri-loader-4-line" aria-hidden="true"></i> Checking your saved progress…</div>`;
    if (its01Progress.status === 'failed') return `${intro}<div class="its01-oc-lock" role="alert"><i class="ri-error-warning-line" aria-hidden="true"></i> We couldn’t load your progress. Try again.</div>
      <div class="its01-oc-actions"><button type="button" class="hdl-back" data-its01-oc="reload" data-k="oc-reload"><i class="ri-restart-line" aria-hidden="true"></i> Try Again</button></div>`;
    return `${intro}<div class="its01-oc-lock" role="status"><i class="ri-lock-line" aria-hidden="true"></i> Acknowledge the AUP to unlock this check (page 6).</div>`;
  }
  learn.checkBegin(ITS01_OC);
  const order = learn.checkOrder(ITS01_OC);
  const submitted = c.at === 'results';
  const total = questions.length;
  const right = learn.checkRight(ITS01_OC);
  const all = right === total;
  const list = order.q.map((q, shown) => {
    const question = questions[q];
    const picked = c.answers[q];
    const ok = submitted && picked === question.answer;
    const choices = order.c[q].map((choice, spot) => `<button type="button" class="its01-choice${submitted && picked === choice ? (ok ? ' is-answer' : ' is-wrong') : ''}" data-its01-oc="pick" data-q="${q}" data-c="${choice}" data-k="oc:${q}.${choice}" aria-pressed="${picked === choice}"${submitted ? ' aria-disabled="true"' : ''}><span>${HdeskLearn.LETTERS[spot]}</span> ${esc(question.choices[choice])}</button>`).join('');
    // A wrong pick says why it is wrong and never names the right answer.
    const feedback = !submitted ? '' : ok
      ? '<p class="its01-check-result is-right"><i class="ri-check-line" aria-hidden="true"></i> <strong>Right.</strong></p>'
      : `<p class="its01-check-result is-wrong"><i class="ri-close-line" aria-hidden="true"></i> <strong>Not quite.</strong> ${esc(question.ifWrong[picked])}</p>`;
    return `<li class="hdl-question">
      <p class="hdl-question-num">Question ${shown + 1} of ${total}</p>
      <p class="its01-check-prompt" id="its01-oc-q${q}">${esc(question.q)}</p>
      <div class="its01-choices" role="group" aria-labelledby="its01-oc-q${q}">${choices}</div>
      <div data-live="oc${q}" aria-live="polite">${feedback}</div>
    </li>`;
  }).join('');
  let result = '';
  let actions;
  if (!submitted) {
    const answered = questions.every((_, q) => c.answers[q] !== undefined);
    actions = `<button type="button" class="hdl-continue" data-its01-oc="submit" data-k="oc-submit"${answered ? '' : ' disabled'}>Submit</button>${answered ? '' : '<p class="its01-oc-hint">Answer all six to submit.</p>'}`;
  } else if (!all) {
    result = `<div class="its01-oc-result is-fail" role="status" tabindex="-1" data-k="oc-result" data-live="oc-result"><h3>${right} of ${total} right</h3><p>You need all six right. Review the orientation pages, then retake it.</p></div>`;
    actions = '<button type="button" class="hdl-back" data-its01-oc="retake" data-k="oc-retake"><i class="ri-restart-line" aria-hidden="true"></i> Retake</button>';
  } else if (c.failed) {
    result = '<div class="its01-oc-result is-fail" role="alert" tabindex="-1" data-k="oc-result"><h3>Your result didn’t save</h3><p>Your answers are all right, but orientation is not marked complete yet. Try again.</p></div>';
    actions = '<button type="button" class="hdl-continue" data-its01-oc="retry" data-k="retry">Try Again</button>';
  } else if (completed) {
    result = `<div class="its01-oc-result is-pass" role="status" tabindex="-1" data-k="oc-result" data-live="oc-result"><h3>CONGRATULATIONS! Orientation complete.</h3><p>${its01StartDone() ? 'All six of your first answers are right. Lesson 1.1 is now unlocked.' : 'All six of your first answers are right. Acknowledge the AUP (page 6) to unlock Lesson 1.1.'}</p></div>`;
    actions = '';
  } else {
    result = '<div class="its01-oc-result" role="status" tabindex="-1" data-k="oc-result" data-live="oc-result"><p>Saving…</p></div>';
    actions = '';
  }
  return `${intro}<ol class="its01-oc-list">${list}</ol>${result}${actions ? `<div class="its01-oc-actions">${actions}</div>` : ''}`;
}

// One click on the page's own controls: the AUP parts and box, the orientation check.
function its01PageClick(event) {
  const learn = its01Learn;
  const part = event.target.closest('[data-its01-aup-part]');
  if (part) { its01AupToggle(Number(part.dataset.its01AupPart)); return; }
  const box = event.target.closest('[data-its01-aup-ack]');
  if (box) {
    // A locked or saved box stays as it is: the click would tick or untick it.
    if (box.getAttribute('aria-disabled') === 'true') { event.preventDefault(); return; }
    its01Acknowledge();
    return;
  }
  const oc = event.target.closest('[data-its01-oc]');
  if (!oc || oc.disabled) return;
  const action = oc.dataset.its01Oc;
  if (action === 'reload') {
    // Read again; the draw below shows "Checking…" until the account answers.
    its01Progress.status = 'idle';
    learn.draw(oc.dataset.k);
  } else if (action === 'pick') {
    if (oc.getAttribute('aria-disabled') === 'true') return;
    learn.checkSet(ITS01_OC, Number(oc.dataset.q), Number(oc.dataset.c));
    learn.draw(oc.dataset.k);
  } else if (action === 'submit') {
    learn.checkAction('submit', ITS01_OC);
    learn.draw('oc-result', 'oc-result');
  } else if (action === 'retake' || action === 'retry') {
    learn.checkAction(action, ITS01_OC);
    learn.draw(action === 'retry' ? 'retry' : undefined);
  }
}

/* ------------------------------------------------------------- Sections */

// Lab 1.8, the guided lab: INC0010150, Sam Rivera's account lockout, with the
// 'hd-m01' coach. Feedback only: no score. While Start Here is not done the
// section shows the lock message instead of its launch link (the engine's
// lock closes the engine's own steps only).
function its01Lab2Status() {
  return itsLabStatusHtml(its01Learn.user, ITS01_LAB2_KEY, { label: 'Lab 1.8', prefix: 'its01', pendingText: 'Complete the guided walkthrough in the simulator to finish this lab.' });
}

function its01LockedNote() {
  return `<p class="its01-instruction its01-locked-note"><i class="ri-lock-line" aria-hidden="true"></i> ${esc(ITS01_LOCK_MESSAGE)}</p>`;
}

function its01Lab2() {
  const user = its01Learn.user;
  const locked = its01Learn.locked(ITS01_STEPS.find((step) => step.labKey === ITS01_LAB2_KEY));
  const button = itsWalkthroughButton(user, [ITS01_LAB2_KEY]);
  return `<section class="its01-section its01-lab-section" id="its01-lab-1-2" aria-labelledby="its01-lab-1-2-title">
    <div class="its01-section-heading"><span>1</span><div><p class="its01-kicker">Practice It · coached</p><h2 id="its01-lab-1-2-title">${esc(itsLabTitle(ITS01_LAB2_KEY))}</h2></div></div>
    <p class="its01-instruction">Practice: not graded. Work your first ticket end to end in the IT Service Desk simulator: INC0010150, Sam Rivera’s account lockout.</p>
    <p class="its01-instruction">Take the ticket, verify Sam the way KB-0024 says, find out what changed, unlock the account, confirm Sam can sign in, tell Sam what to do if it happens again, and write the work note.</p>
    <p class="its01-instruction">A coach walks you through every step. No commands needed.</p>
    ${locked ? its01LockedNote() : `<a class="itsw-evidence-button" data-its01-console-launch href="${esc(itsCoachLaunchHref('hd-m01', user))}" target="_blank" rel="opener">
      <i class="${button.icon}" aria-hidden="true"></i> ${{ redo: 'Redo the walkthrough', review: 'Review the walkthrough', start: ITS01_LAB2_START }[button.mode]}
    </a>
    ${itsWalkthroughNoticeHtml(user, 'hd-m01', [ITS01_LAB2_KEY], ITS01_LAB2_START)}
    ${its01Lab2Status()}
    ${itsRedoNoticeHtml(user, [{ key: ITS01_LAB2_KEY, action: 'Run the walkthrough again to resubmit this lab.' }])}`}
  </section>`;
}

// Lab 1.9, Module 1's unguided tickets (1-A to 1-D), not graded: the
// simulator opens just these tickets in their own saved shift
// (?practice=its-01, ui/helpdesk.js), with feedback but no score. Opened
// with an opener, so once all four are closed the simulator can report it
// (its01ReceivePracticeCompletion).
function its01PracticeTicketsHref(user) {
  const student = typeof LabRuntime !== 'undefined' ? LabRuntime.anonymousStudentId(user) : '';
  return `${SIM_ORIGIN}?practice=its-01&student=${encodeURIComponent(student)}#/helpdesk/tickets`;
}
function its01PracticeTickets() {
  const user = its01Learn.user;
  const locked = its01Learn.locked(ITS01_STEPS.find((step) => step.labKey === ITS01_PRACTICE_KEY));
  return `<section class="its01-section its01-lab-section" id="its01-practice-tickets" aria-labelledby="its01-practice-tickets-title">
    <div class="its01-section-heading"><span>2</span><div><p class="its01-kicker">Practice It · on your own</p><h2 id="its01-practice-tickets-title">${esc(itsLabTitle(ITS01_PRACTICE_KEY))}</h2></div></div>
    <p class="its01-instruction">Four more tickets to work on your own: Leah Brooks has forgotten her password, Ravi Shah has cracked his laptop screen, a caller wants an executive’s password reset in a hurry, and Hana Okafor needs her team printer added to her laptop.</p>
    <p class="its01-instruction">Use the method, search the knowledge base, and verify callers with KB-0024. Press Check my work on a ticket for feedback.</p>
    <p class="its01-instruction">Practice: not graded. Your answers aren’t sent. Finish all four tickets: resolve, escalate, or route each one. The simulator then tells this page, and your account records that you completed Lab 1.9.</p>
    ${locked ? its01LockedNote() : `<a class="itsw-evidence-button" data-its01-practice-launch href="${esc(its01PracticeTicketsHref(user))}" target="_blank" rel="opener">
      <i class="ri-play-list-line" aria-hidden="true"></i> Open the practice tickets
    </a>
    ${itsLabStatusHtml(user, ITS01_PRACTICE_KEY, { label: 'Lab 1.9', prefix: 'its01', pendingText: 'Finish all four tickets: resolve, escalate, or route each one.' })}`}
  </section>`;
}

function its01Sources() {
  return `<div class="msources-block">
    <h3 class="msources-title">Further Reading</h3>
    <ul class="msources-list">
      ${ITS01_SOURCES.map((source) => `<li class="msources-item">
        <a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer" class="msources-link"><span class="msources-title-text">${esc(source.title)}</span><span class="msources-org">${esc(source.org)}</span></a>
        ${source.note ? `<p class="msources-note">${esc(source.note)}</p>` : ''}
      </li>`).join('')}
    </ul>
  </div>`;
}

/* Module Home's rows, in order (the engine draws the header card, path,
 * progress card and step groups). Start Here comes first and is not a numbered
 * lesson; until it is done, every other row is locked (the engine's lock).
 * Lab numbers match their step: the guided lab is Lab 1.8 and the practice
 * tickets Lab 1.9 (their keys never change). */
const ITS01_STEPS = [
  { num: 'Start Here', section: 'learn', icon: 'ri-compass-3-line', circle: 'ri-flag-line', start: 'start', target: 'its01-start', short: 'Program Orientation', title: 'Program Orientation' },
  { num: '1.1', section: 'learn', icon: 'ri-book-open-line', reading: 1, target: 'its01-reading-1', short: 'Help Desk Role', title: 'The Help Desk Role and Support Tiers' },
  { num: '1.2', section: 'learn', icon: 'ri-book-open-line', reading: 2, target: 'its01-reading-2', short: 'The Troubleshooting Method', title: 'The Troubleshooting Method and Writing It Down' },
  { num: '1.3', section: 'learn', icon: 'ri-book-open-line', reading: 3, target: 'its01-reading-3', short: 'Verifying Callers', title: 'Verifying Callers and Using the Knowledge Base' },
  { num: '1.4', section: 'learn', icon: 'ri-book-open-line', reading: 4, target: 'its01-reading-4', short: 'Policies and Licenses', title: 'Policies, Licenses and Regulated Data' },
  { num: '1.5', section: 'learn', icon: 'ri-book-open-line', reading: 5, target: 'its01-reading-5', short: 'AI at the Help Desk', title: 'AI at the Help Desk' },
  { num: '1.6', section: 'learn', icon: 'ri-question-line', check: 'check', target: 'its01-checks', short: 'Knowledge Check', title: 'Knowledge Check' },
  { num: '1.7', section: 'learn', icon: 'ri-question-line', check: 'aplus', target: 'its01-aplus-check', short: 'A+ Check', title: 'A+ Check' },
  { num: '1.8', section: 'practice', icon: 'ri-tools-line', labKey: ITS01_LAB2_KEY, target: 'its01-lab-1-2', short: 'Guided Lab', title: 'Guided Lab' },
  { num: '1.9', section: 'practice', icon: 'ri-tools-line', labKey: ITS01_PRACTICE_KEY, target: 'its01-practice-tickets', short: 'Practice Tickets', title: 'Practice Tickets' },
  { num: '1.10', section: 'prove', icon: 'ri-award-line', labKey: ITS01_PROVE_KEY, target: 'its01-prove-it', short: 'Assessment Lab', title: 'Assessment Lab' },
];
const ITS01_PROVE_SUMMARY = 'Work one new ticket on your own in the IT Service Desk simulator: no coach, no hints, and no feedback before you submit. Your instructor reviews your work.';
const ITS01_OBJECTIVE = 'By the end of this module you can explain what a Tier 1 technician does, use the troubleshooting method, verify a caller, and work your first tickets in the IT Service Desk simulator. You start with the program orientation. A+ Core 2 4.6 and 4.10.';

// Module Home and the screens are the engine's; below Home, Module 1's labs
// and Further Reading.
function viewItsModuleOne(user, program) {
  return its01Learn.view(user, program, {
    after: () => `${its01Lab2()}
      ${its01PracticeTickets()}

      ${its01Learn.flashcards()}

      <section class="its01-section" id="its01-sources" aria-labelledby="its01-sources-title"><div class="its01-section-heading"><span><i class="ri-book-open-line" aria-hidden="true"></i></span><div><p class="its01-kicker">Reference — not a graded step</p><h2 id="its01-sources-title" tabindex="-1">Sources &amp; Further Reading</h2></div></div>${its01Sources()}</section>`,
  });
}

// The engine wires the page; Module 1 adds Start Here's parts and its Lab 1.8 launch.
function wireItsModuleOneLab() {
  its01Learn.wire((event) => {
    its01PageClick(event);
    const launch = event.target.closest('[data-its01-console-launch]');
    if (launch) {
      if (itsLaunchWalkthrough(event, launch, its01Learn.user, 'hd-m01')) {
        its01State.consoleStarted = true;
        its01Save();
      }
      itsRefreshWalkthroughNotice(its01Learn.user, 'hd-m01', [ITS01_LAB2_KEY], ITS01_LAB2_START);
    }
  });
}

// Lab 1.8's finished work: INC0010150 (HD-2150) resolved, with every outcome
// the simulator recorded for it (ui/helpdesk.js hdConsoleOutcomes): caller
// verified, account unlocked, sign-in confirmed, the "if it happens again"
// comment, a complete note and a resolution code. A critical verification
// choice is shown to the instructor but never blocks the save.
const ITS01_PRACTICE_TICKET = 'HD-2150';
function its01PracticeComplete(work) {
  const ticket = work && Array.isArray(work.tickets) ? work.tickets.find((entry) => entry.id === ITS01_PRACTICE_TICKET) : null;
  const outcomes = ticket && ticket.console && ticket.console.outcomes;
  return Boolean(ticket && ticket.status === 'Resolved' && outcomes && ITS_CONSOLE_OUTCOMES.every((key) => outcomes[key] === true));
}

async function its01ReceiveCoachCompletion(event) {
  if (!event.data || event.data.type !== 'mnt-coach-complete' || event.data.id !== 'hd-m01') return;
  if (event.origin !== new URL(SIM_ORIGIN).origin) return;
  const user = await currentUser();
  if (!user) { itsConfirmCoachReceipt(event, false); return; }
  const wrongStudent = itsCoachStudentMismatch(event, user);
  if (wrongStudent) { itsConfirmCoachReceipt(event, false, wrongStudent); return; }

  // Lab 1.8 saves only finished work: HD-2150 resolved with every outcome
  // met. The coach shows Finish only after the ticket is resolved, but a
  // reopened ticket or an old tab could still send one.
  const work = itsCleanCoachWork(event.data.work);
  const coachKey = `${user.userId}|hd-m01`;
  if (!its01PracticeComplete(work)) {
    itsIncompleteWalkthroughs.add(coachKey);
    itsRefreshWalkthroughNotice(user, 'hd-m01', [ITS01_LAB2_KEY], ITS01_LAB2_START);
    itsConfirmCoachReceipt(event, false, 'incomplete');
    return;
  }
  itsIncompleteWalkthroughs.delete(coachKey);

  // Submit first: Lab 1.8 counts as complete only once the portal has its
  // attempt (saved now, or already waiting or approved).
  const received = await itsSubmitWalkthroughLabs(user, 'its-01', [ITS01_LAB2_KEY], work);
  const stillSignedIn = await itsStillSignedIn(user);
  if (stillSignedIn) its01Learn.user = user;
  if (received) {
    const saved = LabRuntime.load(ITS01_STATE_ID, user, ITS01_DEFAULT_STATE);
    saved.consoleStarted = true;
    saved.consoleCompleted = true;
    LabRuntime.save(ITS01_STATE_ID, user, saved);
    if (stillSignedIn) its01State = saved;
    if (typeof markModuleLabComplete === 'function') markModuleLabComplete(user, 'it-support', 'its-01', ITS01_LAB2_KEY);
  }
  itsConfirmCoachReceipt(event, received);

  // Another student signed in meanwhile: their page is not redrawn or scrolled.
  if (!stillSignedIn || !document.querySelector('.its01-shell')) return;
  its01Learn.rerender();
  const section = document.getElementById('its01-lab-1-2');
  if (section) section.scrollIntoView({ block: 'start' });
}

// Lab 1.9's completion: the simulator's practice set says all four tickets
// are closed (ui/helpdesk.js hdPracticeReport). Saved once, as a lab attempt
// with no score and no answers: completion, its time and the ticket ids.
// Every message gets an answer, so the simulator can say whether it was
// saved: signed out, another student, not every ticket, or a failed save.
const ITS01_PRACTICE_TICKETS = ['HD-2151', 'HD-2152', 'SEC-2153', 'HD-2154'];
async function its01ReceivePracticeCompletion(event) {
  const data = event.data;
  if (!data || data.type !== 'mnt-practice-complete' || data.id !== 'its-01') return;
  if (event.origin !== new URL(SIM_ORIGIN).origin) return;
  const reply = (saved, reason) => {
    if (!event.source || typeof event.source.postMessage !== 'function') return;
    event.source.postMessage({ type: 'mnt-practice-received', id: 'its-01', nonce: data.nonce, saved: saved === true, ...(reason ? { reason } : {}) }, event.origin);
  };
  const user = await currentUser();
  if (!user) { reply(false, 'signed-out'); return; }
  const wrongStudent = itsCoachStudentMismatch(event, user);
  if (wrongStudent) { reply(false, wrongStudent); return; }
  const tickets = Array.isArray(data.tickets) ? data.tickets : [];
  if (tickets.length !== ITS01_PRACTICE_TICKETS.length || !ITS01_PRACTICE_TICKETS.every((id) => tickets.includes(id))) { reply(false, 'incomplete'); return; }
  // Already recorded (as loaded at sign-in, or saved on this page).
  if (itsLabSubmitted(user, ITS01_PRACTICE_KEY)) { reply(true); return; }
  if (itsLabSubmitting(user, ITS01_PRACTICE_KEY)) { reply(false, 'busy'); return; }
  // lab_attempts allows many rows per lab and this lab has no
  // course_module_labs row, so the database won't refuse a second record.
  // Another course page tab in this browser may be saving right now (the
  // lock), or may already have saved (the database read): either way, no
  // second record.
  const lock = `mnt.practice-save.${user.userId}.${ITS01_PRACTICE_KEY}`;
  const held = Number(its01StorageGet(lock)) || 0;
  if (Date.now() - held < ITS01_PRACTICE_LOCK_MS) { reply(false, 'busy'); return; }
  its01StorageSet(lock, String(Date.now()));
  let saved = false;
  try {
    const existing = await its01SavedPracticeAttempt(user);
    if (existing === null) { reply(false, 'save-failed'); return; }
    if (existing) {
      user.latestLabAttemptByKey = { ...(user.latestLabAttemptByKey || {}), [ITS01_PRACTICE_KEY]: existing };
      saved = true;
    } else {
      saved = await itsSubmitLabAttempt(user, 'its-01', ITS01_PRACTICE_KEY, {
        state: 'complete', result: { source: 'mnt-practice-complete', practiceSet: 'its-01', tickets: ITS01_PRACTICE_TICKETS.slice() },
      });
    }
  } finally {
    its01StorageRemove(lock);
  }
  if (saved && typeof markModuleLabComplete === 'function') markModuleLabComplete(user, 'it-support', 'its-01', ITS01_PRACTICE_KEY);
  reply(saved, saved ? '' : 'save-failed');
  // Another student signed in meanwhile: their page is not redrawn.
  if (!(await itsStillSignedIn(user))) return;
  its01Learn.user = user;
  if (document.querySelector('.its01-shell')) its01Learn.rerender();
}

// How long another tab's save holds the lock (a save that never finished
// stops holding it after this).
const ITS01_PRACTICE_LOCK_MS = 15000;
function its01StorageGet(key) { try { return localStorage.getItem(key); } catch (_) { return null; } }
function its01StorageSet(key, value) { try { localStorage.setItem(key, value); } catch (_) { /* storage blocked: not remembered */ } }
function its01StorageRemove(key) { try { localStorage.removeItem(key); } catch (_) { /* storage blocked */ } }

// The student's saved Lab 1.9 record, read from the database: the attempt
// (in the shape latestLabAttemptByKey holds), false when there is none, or
// null when the read failed. A superseded record (the academy set it aside,
// e.g. a progress reset) doesn't count: the new work gets its own record.
async function its01SavedPracticeAttempt(user) {
  if (typeof mntSupabase === 'undefined') return null;
  try {
    const { data, error } = await mntSupabase.from('lab_attempts')
      .select('completed_at, reviewed_at, redo_requested, superseded_at')
      .eq('user_id', user.userId).eq('lab_key', ITS01_PRACTICE_KEY)
      .not('completed_at', 'is', null)
      .order('completed_at', { ascending: false });
    if (error) { console.error('Lab 1.9 completion read failed', error); return null; }
    const row = Array.isArray(data) ? data.find((entry) => entry && !entry.superseded_at && entry.redo_requested !== true) : null;
    return row ? { completedAt: row.completed_at, reviewedAt: row.reviewed_at || null, redoRequested: row.redo_requested === true, supersededAt: row.superseded_at || null } : false;
  } catch (error) {
    console.error('Lab 1.9 completion read threw', error);
    return null;
  }
}

// A Prove It message changed the attempt: show it if this page is open.
function its01ProveChanged() {
  if (document.querySelector('.its01-shell')) its01Learn.rerender();
}

function its01OnMessage(event) {
  itsProveReceiveMessage(event, { moduleKey: 'its-01', labKey: ITS01_PROVE_KEY, onChange: its01ProveChanged });
  return Promise.all([its01ReceivePracticeCompletion(event), its01ReceiveCoachCompletion(event)]);
}

const its01Learn = HdeskLearn.register({
  moduleKey: 'its-01', moduleNumber: 1, program: 'it-support',
  keepPrefix: 'its01-player-',
  lessons: ITS01_LESSONS,
  player: ITS01_PLAYER,
  parts: { ...ITS01_PARTS, aup: its01AupPart, orientation: its01OrientationPart },
  diagrams: { data: ITS01_DIAGRAMS, draw: ITS01_DIAGRAM_DRAW, words: its01DiagramWords },
  steps: ITS01_STEPS,
  objective: ITS01_OBJECTIVE,
  // Start Here is the filed lesson 0, drawn whole as one lesson (its blocks, 9 pages).
  sources: {
    start: {
      lesson: 0, isDone: (saved) => its01StartDone(saved),
      doneTitle: 'You Finished Orientation',
      doneText: 'Policy acknowledged and orientation check complete. Start Here now counts as done on Module 1 Home.',
      eyebrow: 'Module 1 · Start Here', heading: 'Start Here · Program Orientation', crumb: 'Start Here', noCount: true,
    },
  },
  // Until the policy is acknowledged and the orientation check passed, only Start Here opens.
  lock: { isOpen: () => its01StartDone(), message: ITS01_LOCK_MESSAGE, startStep: 'Start Here' },
  gates: {
    // An acknowledged AUP means the student already passed this page, so a reload doesn't send them back to re-tick.
    'start.1': (state, user, mod) => its01AupCurrent() || ((mod.ui && mod.ui.find) || []).length === 6,
    'start.5': () => its01AupConfirmed(),
    'start.8': () => its01StartDone(),
  },
  comingUpOnLast: true,
  flashcards: ITS01_CARDS,
  checks: {
    orientation: { data: ITS01_CHECKS.orientation, saved: ['orientationCheckCompleted', 'orientationCheckCompletedAt'], passTenths: 10 },
    check: { data: ITS01_KNOWLEDGE_CHECK, saved: [['learnCheckCompleted', 'learnCheckCompletedAt'], ['aplusCheckCompleted', 'aplusCheckCompletedAt']], passTenths: ITS01_CHECK_PASS_TENTHS },
    aplus: { data: ITS01_APLUS_CHECK, saved: ['aplusCore2CheckCompleted', 'aplusCore2CheckCompletedAt'], passTenths: ITS01_CHECK_PASS_TENTHS },
  },
  prove: { labKey: ITS01_PROVE_KEY, prepLabKey: ITS01_LAB2_KEY, prepLabName: 'Lab 1.8', summary: ITS01_PROVE_SUMMARY, nextModule: 2, pendingText: 'Press Submit in the simulator when you finish the ticket.' },
  state: { id: ITS01_STATE_ID, load: its01Load, save: its01Save, get: () => its01State },
});
// A saved "done" from elsewhere (itsReadingSet) redraws Module Home.
itsReadingsRegister('its-01', () => its01Learn.user, () => its01Learn.refreshHome());

registerModuleLab({
  program: 'it-support', moduleNumber: 1, moduleKey: 'its-01',
  view: viewItsModuleOne, wire: wireItsModuleOneLab, onMessage: its01OnMessage,
});
