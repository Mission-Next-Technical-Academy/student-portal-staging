/* Module 1 (key its-01): the flashcard deck, 11 sets and 93 cards (2026-12-27).
 *
 * The shared viewer in it-support-learn-engine.js draws it; how a module
 * registers a deck is in docs/HDESK_LEARN_ENGINE.md, "Flashcards". Cards are
 * optional study: not graded, and nothing is saved on the server.
 *
 * A card's id is its set and number (s07-3). Ids are never changed or reused:
 * the student's Got It marks are kept under them. `lesson` is the step number
 * the student sees. `exam` is CompTIA's name, where it differs from `front`.
 * When a lesson fact changes, its card changes in the same pull request. */

const ITS01_CARDS = (() => {
  // [id, title, lesson, cards: [front, back, exam]]
  const sets = [
    ['s01', 'The Company and the Tiers', '1.1', [
      ['Endpoint', 'A device people use: a laptop, desktop, phone or printer.'],
      ['Operating system (OS)', 'The software that runs the device, such as Windows 11.'],
      ['Network', 'What connects devices to each other and to the internet.'],
      ['Server', 'A computer that does one job for everyone, such as storing shared files or checking passwords.'],
      ['Asset tag', 'A label with the device’s ID (for example NS-LT-0215) that links the device to its record.'],
      ['Tier 1', 'Takes every new contact, fixes known problems and documents everything.'],
      ['Tier 2', 'Goes deeper: hands-on hardware, reimaging, complex software.'],
      ['Tier 3', 'Owns the systems underneath: servers, network design, security engineering.'],
      ['Escalating', 'Not failing. It is how the system works when a problem needs access or skills Tier 1 doesn’t have.'],
    ]],
    ['s02', 'The Troubleshooting Method', '1.2', [
      ['Step 1 of the troubleshooting method', 'Identify the problem. Ask what they see, when it started and what changed. Back up data before changing anything.'],
      ['Step 2 of the troubleshooting method', 'Establish a theory of probable cause. Start with the simple and likely. Check the KB.'],
      ['Step 3 of the troubleshooting method', 'Test the theory. If it’s confirmed, plan the fix. If not, form a new theory or escalate.'],
      ['Step 4 of the troubleshooting method', 'Plan the fix and ask who else it affects.'],
      ['Step 5 of the troubleshooting method', 'Implement or escalate.'],
      ['Step 6 of the troubleshooting method', 'Verify it works from the user’s side, and prevent a repeat if you can.'],
      ['Step 7 of the troubleshooting method', 'Document what you found, did and confirmed.'],
      ['“Our file server won’t boot after last night’s update”', 'The same method, but the plan is to escalate fast: servers are Tier 3.'],
    ]],
    ['s03', 'Work Notes', '1.2', [
      ['Reported', 'What the user said, in their words.'],
      ['Tried', 'What you checked and did, with evidence.'],
      ['Result', 'What happened and how you confirmed it.'],
      ['Next action', 'Who does what next, and by when. Added when the ticket stays open or goes to another team.'],
      ['Who a work note is for', 'The next technician. Every note has three parts they can use.'],
    ]],
    ['s04', 'Verifying Callers', '1.3', [
      ['Verify before you act', 'Before any account action, and before you hand over or swap a device, confirm the caller is who they say they are.'],
      ['KB-0024: the two checks', 'Call back on the number in the directory. Confirm the employee ID.'],
      ['A phone number the caller gives you', 'Never call back on it. Use the number in the directory.'],
      ['A name and department alone', 'Not verification.'],
      ['A user’s password', 'Never ask for it, type it or write it down.'],
      ['You can’t verify the caller', 'Make no account change. Log it as Security › Suspicious request, set Caller to Unverified, and assign it to Security Operations (SOC).'],
      ['What goes with a ticket sent to the SOC', 'The caller’s exact words, number and time.'],
    ]],
    ['s05', 'The Knowledge Base and Tone', '1.3', [
      ['Knowledge base (KB)', 'The help desk’s shared library of approved fixes and policies.'],
      ['What every KB article has', 'An ID (KB-0024), an audience (Tier 1 or Tier 2) and steps.'],
      ['How to search the KB', 'By symptom words (“locked out repeated”), not vague phrases.'],
      ['The user gives you an error code', 'Search with the exact code (“0x80070005”).'],
      ['A KB article says “Tier 2 only”', 'Escalate instead of improvising.'],
      ['KB-0071', 'Damaged devices.'],
      ['KB-0059', 'Adding a department printer.'],
      ['KB-0058', 'Local administrator rights are never granted to users.'],
      ['Plain words', '“Your account was locked after too many wrong passwords. I’ve unlocked it,” not “badPwdCount hit threshold.”'],
      ['Confidentiality', 'Treat lab data as real personal data. Keep one user’s problem private from another.'],
    ]],
    ['s06', 'Ticket States and Triage', '1.3', [
      ['New', 'Nobody owns it yet.'],
      ['In Progress', 'You own it and are working it. Assign to me sets this.'],
      ['Resolved', 'Fixed and confirmed with the user.'],
      ['Escalated', 'Handed to another team with your notes.'],
      ['Closed', 'Finished. The system closes resolved tickets later.'],
      ['Triage in Module 1', 'Who should own the ticket: resolve it at Tier 1, escalate to Tier 2 when the KB says so, or route it to the SOC when the caller can’t be verified.'],
    ]],
    ['s07', 'The Rules You Work Under', '1.4', [
      ['Acceptable use policy (AUP)', 'The rules for using the company’s computers, network, email and internet. Each person acknowledges it.'],
      ['Non-disclosure agreement (NDA)', 'A legal promise not to share confidential information. One side shares, and the other keeps it secret.'],
      ['Mutual non-disclosure agreement (MNDA)', 'An NDA that binds both sides. Each must keep the other’s information secret.'],
      ['Logon banner or legal notice', 'A notice shown before sign-in, or before joining a network. The person accepts it to continue.', 'Splash screen'],
      ['Compliance', 'Following the rules that apply to the company.'],
      ['Regulatory compliance', 'Rules from outside the company, such as laws and industry standards.'],
      ['Business compliance', 'The company’s own policies.'],
      ['A manager says, “Skip the policy this once”', 'The policy still applies. Only the company’s exception process can change it.'],
      ['Prohibited content or activity', 'Material or actions that policy or law does not allow on company systems, such as unlicensed copies or using someone else’s login.'],
      ['You find prohibited content: your first moves', 'Stop. Don’t question the user. Report it to your lead or the SOC. Write down what you saw, where and when.'],
    ]],
    ['s08', 'Software Licenses', '1.4', [
      ['License', 'Permission to use software under the maker’s conditions. No license, no install.'],
      ['EULA', 'End-user license agreement: the conditions you accept when you install.'],
      ['Valid license', 'Genuine, current and not already used up.'],
      ['Perpetual license', 'Pay once and use that version with no end date.'],
      ['Subscription', 'Pay each month or year. It stops when you stop paying.'],
      ['Home or non-commercial license', 'For one person’s own use, not for work, even on that person’s work laptop.', 'Personal-use license'],
      ['Commercial, business or volume license', 'Bought by the company, for its people, for work.', 'Corporate-use license'],
      ['Open-source license', 'The source code is public. Anyone may use, change and share it under the license’s conditions.'],
      ['DRM', 'Digital rights management: technology that enforces a license by controlling who can open, copy or share a file or an app.'],
      ['“I paid for it, but it won’t open on my new PC”', 'Likely DRM. Tier 1 never looks for a way around it.'],
    ]],
    ['s09', 'Regulated Data', '1.4', [
      ['Regulated data', 'Information protected by law or by contract.'],
      ['PII', 'Personally identifiable information: anything that identifies a person, alone or combined with other details.'],
      ['Government ID', 'Social Security number, driver’s license, passport, taxpayer ID. Never ask for one to verify a caller.', 'Personal government-issued information'],
      ['Credit card payment information', 'Card number, expiry date, security code. Keep it out of your notes and tell your lead.'],
      ['PCI DSS', 'The card industry’s security standard. The card brands and banks enforce it through contracts.'],
      ['PHI', 'Protected health information: a diagnosis, a treatment or an insurance record tied to a person.', 'Healthcare data'],
      ['HIPAA', 'A United States law. Health care providers, health plans and the companies that work for them must protect health information.'],
      ['Need to know', 'Open only what the ticket needs.'],
      ['Data retention requirement', 'How long a kind of record must be kept, and when it must be deleted.'],
      ['“Delete the old mail to free up space”', 'Check the retention policy or ask your lead first.'],
    ]],
    ['s10', 'What AI Does, and Where It Fails', '1.5', [
      ['AI (artificial intelligence)', 'Software that writes answers, summaries, text or pictures after learning patterns from a very large number of examples.'],
      ['Generative AI', 'The kind people chat with. It predicts words that are likely to come next.'],
      ['AI built into an app', 'AI inside an app people already use, such as a meeting app that writes a summary.', 'Application integration'],
      ['Hallucination', 'The AI states something false as if it were fact.'],
      ['Accuracy', 'Even when nothing is invented, the answer can be wrong, out of date or wrong for this company.'],
      ['Bias', 'The answers lean unfairly, because the examples it learned from did.'],
      ['An AI answer and the KB disagree', 'The KB and company policy win.'],
      ['AI drafts. You check.', 'You are responsible for what you type, run or send.'],
    ]],
    ['s11', 'Public or Private, and the Policy', '1.5', [
      ['Consumer or free AI tool', 'Open to anyone on the internet. What you type leaves the company.', 'Public'],
      ['Enterprise or business AI tool', 'Set up or bought by the company for its people, under a contract.', 'Private'],
      ['Data security', 'Who can reach what you type.'],
      ['Data source', 'What a tool’s answers are built from. A private tool can also use the company’s own documents.'],
      ['Data privacy', 'What happens to personal data that is typed in.'],
      ['Company or customer data in a public AI tool', 'Never.'],
      ['AI policy: appropriate use', 'Approved tools only, no private data in a public tool, a person checks the output, and AI does not make decisions about people.'],
      ['Plagiarism', 'Presenting work you did not create as your own, including AI-written text.'],
      ['Northstar’s AI rule', 'No AI tool is approved for company data.'],
      ['This course’s AI rule', 'Never put course content into an AI tool. Knowledge Checks, A+ checks and Prove It labs are no AI.'],
    ]],
  ];
  return {
    sets: sets.map(([id, title, lesson]) => ({ id, title, lesson })),
    cards: sets.flatMap(([set, , lesson, list]) => list.map(([front, back, exam], i) => Object.assign({ id: `${set}-${i + 1}`, set, lesson, front, back }, exam ? { exam } : {}))),
  };
})();
