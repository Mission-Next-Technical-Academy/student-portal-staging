/* Module 3 (key its-11) — IT Help Desk & Career Accelerator ('it-support').
 * Fictional org, tickets, and policy text; no real systems are involved.
 *
 * This file holds the Learn It content and Module 3's labs:
 *   - Lesson 3.1: Reading 1, calm people and plain words (the CALM method),
 *     with a diagram of the four moves and the plain-words table.
 *   - The filed lesson its-11-lesson-02 holds Reading 2 (phone, chat and email
 *     etiquette, with a diagram), shown as Lesson 3.2, and Reading 3 (escalating
 *     well and keeping users informed, with the handoff note table, a diagram,
 *     the key finding and KB draft, the ticket class table and the assignment
 *     groups table), shown as Lesson 3.3. It also holds Reading 4
 *     (professional habits, Lesson 3.4) and Reading 5 (clarifying, difficult
 *     customers and follow-up, Lesson 3.5), both 2026-12-28.
 *   - The Knowledge Check (3.6): four questions with a "why" line for a right
 *     answer and an "if wrong" line for each wrong one. A program check, not
 *     an A+ objective.
 *   - The A+ Check (3.7): twelve questions on Core 2 4.7.
 *
 * The shared engine (it-support-learn-engine.js) draws Module Home, the
 * lessons one page at a time (pages: it-support-module-11-player.js), the
 * Knowledge Check and the Prove It screens from this data.
 *
 * Block types (HdeskLearn's blocks): h (sub-heading), h5 (a smaller heading
 * under it), p, ul, ol, note ({ title, text }), table ({ caption, head, rows })
 * and diagram (a key of ITS11_DIAGRAMS). In p, ul, ol and table text, **...**
 * is emphasized and `...` is inline code. bin/its-curriculum-check.js reads
 * each lesson's title and minutes from this file: they must match
 * portal/data.js.
 */

const ITS11_LESSONS = [
  {
    id: 'its-11-lesson-01', number: '3.1', icon: 'ri-quill-pen-line',
    title: 'Writing Notes the Next Technician Can Actually Use', minutes: 90,
    learn: [
      'Use the four CALM moves to settle a stressed caller',
      'Rewrite technical jargon as what the user needs to hear',
      'Choose words that never argue, blame anyone or promise a fix time you don’t control',
    ],
    blocks: [
      { h: 'Reading 1 · Calm People, Plain Words (The CALM Method)' },
      { p: 'People call the help desk when work has stopped, so many callers are stressed. That’s about the situation, not about you.' },
      { p: 'CALM gives you four moves, in this order:' },
      { ol: [
        '**C**alm your own voice and let them finish.',
        '**A**cknowledge the impact (“You’ve got a client waiting; that’s stressful”).',
        '**L**ay out what you’ll do next in plain words.',
        '**M**ake a time commitment you can keep, then keep it.',
      ] },
      { p: 'Don’t argue. Don’t blame anyone: the user, another team or “IT”. Don’t promise a fix time you don’t control.' },
      { diagram: 'calm' },
      { h5: 'Translate Jargon' },
      { p: 'The user hears the effect, not the cause:' },
      { table: {
        caption: 'What the technician says, and what the user hears',
        head: ['Technician says', 'User hears'],
        rows: [
          ['“Your DHCP lease failed and you got an APIPA address.”', '“Your computer didn’t get its network address, so it couldn’t reach anything. I’ve fixed that.”'],
          ['“The print spooler hung.”', '“The part of Windows that sends jobs to the printer got stuck. I’ve restarted it.”'],
          ['“Your account hit the lockout threshold.”', '“Too many wrong passwords locked your account for safety. It’s unlocked now.”'],
          ['“I’m escalating to Tier 2.”', '“I’m bringing in our specialist team, who can do the next step.”'],
        ],
      } },
      { p: 'You don’t need to know what DHCP or a spooler is yet. The point is that the user never needs to.' },
    ],
    comingUp: 'Answer a frustrated caller with CALM and plain words in the guided call (Lab 3.8).',
  },
  {
    id: 'its-11-lesson-02', number: '3.2', icon: 'ri-chat-check-line',
    title: 'Escalation Triggers, User Updates & Expectation Setting', minutes: 120,
    learn: [
      'Run a phone, chat or email conversation to the desk’s standard',
      'Name the triggers that mean a ticket should be escalated',
      'Write a handoff note a stranger can act on, and tell the user what happens next',
    ],
    blocks: [
      { h: 'Reading 2 · Phone, Chat and Email Etiquette' },
      { h5: 'Phone' },
      { ul: [
        'Greet with your name and the desk (“Northstar Service Desk, this is Riley”).',
        'Get the caller’s name and callback number first.',
        'Ask before putting them on hold (“May I put you on a short hold while I check?”). Come back within a minute or two.',
        'Summarize before you hang up: what was done, what happens next, and the ticket number.',
      ] },
      { h5: 'Chat' },
      { ul: [
        'Reply quickly, even if only “Checking now”.',
        'Ask one question per message.',
        'Don’t paste long technical output.',
      ] },
      { h5: 'Email' },
      { ul: [
        'Write a clear subject with the ticket number.',
        'Start with a greeting, then use short paragraphs.',
        'Give the next step and when you’ll update.',
      ] },
      { h5: 'VIP Users' },
      { p: 'VIP users (executives and people in critical roles) often get a faster response under company policy, but the same process:' },
      { ul: [
        'Verification, consent and approvals still apply.',
        'A VIP flag never means skipping security steps, as you practiced in Lab 1.9 with the caller from the CFO’s office.',
      ] },
      { diagram: 'channels' },
      { h: 'Reading 3 · Escalating Well and Keeping Users Informed' },
      { h5: 'When to Escalate' },
      { p: 'Escalate when:' },
      { ul: [
        'The fix needs access or authority you don’t have.',
        'The approved troubleshooting path is exhausted.',
        'The issue touches security or a high-risk system.',
        'The impact has grown (more users, or a critical service).',
        'The SLA is at real risk and someone else can meet it.',
      ] },
      { p: 'Escalating isn’t failing. Holding a ticket you can’t move **is**.' },
      { h5: 'A Good Handoff' },
      { p: 'A good handoff is a work note a stranger can act on. It holds:' },
      { ul: [
        'The symptom, in the user’s words.',
        'What you checked and found, with evidence.',
        'What you changed.',
        'What you ruled out.',
        'The impact.',
        'The exact ask.',
      ] },
      { p: 'It’s the same Northstar note you already write, with its four labels. In a handoff, each label holds this:' },
      { table: {
        caption: 'The handoff note',
        head: ['Label', 'In a handoff, it holds'],
        rows: [
          ['Reported', 'The symptom in the user’s words, and the impact: who is affected and any deadline'],
          ['Tried', 'What you checked and found, with evidence. What you changed. What you ruled out'],
          ['Result', 'Where it stands now, and why it can’t be finished at Tier 1'],
          ['Next action', 'The exact ask: which team, what you need them to do, by when, and when you told the user they’ll hear back'],
        ],
      } },
      { p: 'A warm handoff (a call or chat to the next team, plus the note) is used for urgent and security tickets. A plain reassignment is for routine ones.' },
      { h5: 'The Key Finding and the KB Draft' },
      { p: 'A **key finding** is one or two sentences: what you found and why it matters for the next step. For example: “The shared printer’s queue is full of stuck jobs. Clearing it needs rights on the print server, so it goes to Server & Identity.”' },
      { p: 'A **KB draft** records what you learned, so the next technician doesn’t start over. It has the five parts from Module 2:' },
      { table: {
        caption: 'The parts of a KB draft',
        head: ['Part', 'It holds'],
        rows: [
          ['Symptom', 'What the user sees, with the exact error'],
          ['Cause', 'What you found'],
          ['Fix or workaround', 'What you did, or what works until it’s fixed'],
          ['Result', 'Whether it worked. Escalated before it’s fixed? Say so'],
          ['Owner', 'Who fixes it or keeps the article current'],
        ],
      } },
      { h5: 'Keep the User Informed' },
      { p: 'Update the user when you escalate: who has it, what happens next, and when they’ll hear again. An honest “still working on it; next update by 3:00” builds more trust than silence.' },
      { p: 'Every customer note (Additional comments in ServiceNow) has four parts:' },
      { ol: [
        'Greet the customer by name.',
        'State what happened, in plain words.',
        'State what they need to do, if anything.',
        'Tell them what happens next.',
      ] },
      { diagram: 'escalate' },
      { h5: 'Ticket Class' },
      { table: {
        caption: 'Ticket classes',
        head: ['Class', 'When to use it'],
        rows: [
          ['Incident', 'Something that used to work and now doesn’t (Outlook won’t send)'],
          ['Service request', 'A request for something new (a new monitor, access to a shared mailbox)'],
          ['Security incident', 'A possible attack or compromise (phishing, malware, a suspicious sign-in). It goes to the SOC'],
        ],
      } },
      { h5: 'Who Owns What: Assignment Groups' },
      { table: {
        caption: 'Assignment groups at Northstar',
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
      { p: 'Need the priority matrix or the SLA table? They’re in Module 2, Lesson 2.2.' },

      { h: 'Reading 4 · Professional Habits', learn: [
        'Match what you wear to the place you are working in',
        'Choose words a customer understands: no jargon, acronyms or slang',
        'Give a customer your full attention, and be on time or say so',
        'Respect a person’s name, title and private materials',
      ] },
      // Page 1: Look and Sound Professional
      { p: 'Most of your day is phone, chat and email. Some of it is face to face: a walk-in at the Service Desk counter, or a loaner carried to someone’s office. Either way, the customer decides whether to trust you in the first minute, before you have fixed anything.' },
      { h5: 'Dress for the place you are working in' },
      { table: {
        caption: 'Dress standards',
        head: ['Standard', 'What it looks like', 'Where you meet it'],
        rows: [
          ['Business casual', 'Neat and clean, with no suit: a collared shirt or blouse, trousers or a skirt, closed shoes. No ripped jeans, gym wear or shirts with slogans', 'Most offices and most service desks. It is the Northstar Service Desk’s dress code'],
          ['Formal', 'A suit, or a jacket with dress trousers or a skirt, and dress shoes', 'A boardroom, a law or finance office, a client’s site, an event with outside guests'],
          ['What the site requires', 'A visible ID badge. Safety shoes, a vest or a hairnet where the site’s rules say so', 'Warehouses, labs and production floors'],
        ],
      } },
      { p: 'The rule is to **match the environment**. If you don’t know what a place expects, ask before you go. If you can’t ask, dress one step up.' },
      { h5: 'Words That Lose a Customer' },
      { table: {
        caption: 'Three kinds of word',
        head: ['Kind of word', 'Example', 'Say instead'],
        rows: [
          ['Jargon: a technical term (Lesson 3.1)', '“Your profile is corrupted.”', '“Windows can’t load your settings. I can fix that.”'],
          ['Acronym: letters that stand for words', '“I’ll RDP in and check your VPN by EOD.”', '“I’ll connect to your computer and check your secure link to work before 5:00 today.”'],
          ['Slang: casual words', '“My bad. Gimme a sec, it’s being wonky.”', '“I’m sorry about that. Please give me a moment. It isn’t working the way it should.”'],
        ],
      } },
      { p: 'With another technician, technical terms save time, and a handoff note should use them. With a customer, use plain words.' },
      { h5: 'Positive and Confident' },
      { ul: [
        '**Positive** means you talk about what you can do: “Here is what I can do right now.” Never run down the company, its tools or a coworker.',
        '**Confident** does not mean you are sure of the fix. It means you are sure of your next step: “I haven’t seen this error before. I know where to look, and I’ll tell you what I find.”',
        'Never fake it. A guess stated as a fact, or a fix time you don’t control, costs more trust than “I don’t know yet.”',
      ] },
      { h5: 'Why You Will See Two Names' },
      { p: 'This course teaches CALM and Northstar’s note standard. The A+ exam describes the same habits in its own words. When the words differ, an **On the Exam** line shows the exam’s. Learn both: one gets the job done, the other gets the question right.' },
      { note: { title: 'On the Exam', text: 'CompTIA says to avoid jargon, acronyms and slang “when applicable”. That means with customers, not with other technicians. It also joins two ideas in one line: “Maintain a positive attitude/project confidence.”' } },
      // Page 2: Give the Customer Your Full Attention
      { p: 'Lesson 3.1 said to let a caller finish. That is the start of **active listening**: showing the customer you are following, not only staying quiet.' },
      { h5: 'Active listening: four habits' },
      { table: {
        caption: 'Active listening',
        head: ['Habit', 'What you do', 'Why'],
        rows: [
          ['Let them finish', 'Hold your answer until they stop, even when you already know it', 'An interrupted customer starts over, or stops telling you things'],
          ['Show you are following', '“I see.” “Go on.” Face to face, a nod', 'Silence on a call sounds like you left'],
          ['Take notes', 'Write their words into the ticket, and say so: “I’m writing this down so I get it right.”', 'Typing with no explanation sounds like you are doing something else'],
          ['Listen for the impact', 'What is this stopping them from doing, and by when?', 'That is what sets the urgency (Module 2)'],
        ],
      } },
      { h5: 'Be On Time' },
      { ul: [
        'An appointment, a promised callback and a promised update are all times you set. Keep them.',
        'If you will be late, contact the customer **before** the time. Give a new time. Apologize once.',
        'Arriving late with no word tells the customer their problem doesn’t matter.',
      ] },
      { h5: 'Three kinds of distraction' },
      { table: {
        caption: 'Distractions',
        head: ['Distraction', 'Looks like', 'Your move'],
        rows: [
          ['Personal calls', 'Your phone rings during a call or a visit', 'Silent and out of sight before you start. Let it go to voicemail'],
          ['Texting and social media sites', 'A quick reply, or a scroll while a scan runs', 'Not while you are with a customer, even while you both wait on a progress bar'],
          ['Personal interruptions', 'A coworker’s chat about lunch, a side conversation, eating at your desk during a call', '“I’m with a customer. I’ll find you after.”'],
        ],
      } },
      { p: 'A real emergency is different. Excuse yourself, say how long you need, and come back when you said.' },
      { note: { title: 'On the Exam', text: 'CompTIA writes “Be on time (if late, contact the customer)”. It names three distractions: personal calls, texting and social media sites, and personal interruptions. Its listening line pairs active listening with not interrupting.' } },
      // Page 3: Respect the Person and Their Privacy
      { p: 'Northstar’s people come from many places and hold many roles, and your work takes you onto their screens and desks. Two kinds of respect matter: for who the person is, and for what you see.' },
      { h5: 'Being culturally sensitive' },
      { table: {
        caption: 'Cultural sensitivity',
        head: ['Situation', 'Do', 'Don’t'],
        rows: [
          ['A name you have not said before', 'Ask: “Am I saying your name right?” Spell it the way they do', 'Guess, shorten it or give them a nickname'],
          ['A title or designation on their record', 'Use the title and last name until they invite you to do otherwise', 'Switch to a first name, or guess Mr., Mrs. or Miss'],
          ['English is their second language', 'Short sentences and plain words. Slow down a little. Offer to put the steps in writing', 'Speak louder. Use slang or sayings such as “touch base” or “ballpark”'],
          ['A different calendar or clock: a holiday, a day of rest, a prayer or fasting time, another time zone', 'Offer another time, with no comment', 'Ask them to explain it, or treat it as a problem'],
          ['A different way of talking: very direct, very formal or very quiet', 'Take it as their normal. Check your understanding with a question', 'Read it as rude, cold or unsure'],
        ],
      } },
      { p: 'A **title** goes before a name: Dr., Professor, Judge, Captain. A **designation** is a set of letters after a name that shows a degree or a professional qualification: PhD, MD, CPA.' },
      { p: 'Being culturally sensitive is not guessing what a group of people is like. It is asking the person in front of you, and following their lead. Never joke about, imitate or comment on an accent, a name, a religion, an age or where someone is from.' },
      { h5: 'Private things you will see' },
      { table: {
        caption: 'Private things, by where you see them',
        head: ['Where', 'Examples', 'Your move'],
        rows: [
          ['On a computer', 'An open document or email, browser tabs, file names, a password being typed', 'Ask the customer to close or save what is open before you start. Open only what the ticket needs. Look away while they type a password. Never copy, photograph or forward anything'],
          ['On a desk', 'Papers, mail, a notebook', 'Don’t read them or move them. Ask the customer to clear the space you need'],
          ['At a printer', 'Pages in the tray, job names in the queue', 'Don’t read them. Turn them face down, ask who printed a page without saying what it is, and hand it over. The queue may not tell you: a finished job usually leaves it. When you clear a queue, cancel jobs without opening them'],
          ['On a loaner or shared PC', 'Files a customer saved on it', 'Tell the customer to save work to their network or cloud folder, not to the loaner. Loaners are wiped when they come back'],
        ],
      } },
      { p: 'See only what the job needs. What you see anyway, you keep to yourself (Lesson 3.5).' },
      { note: { title: 'On the Exam', text: 'CompTIA says to use professional titles and designations “when applicable”. It says private materials may be “on a computer, desktop, printer”. “Desktop” can mean the top of a desk or the Windows desktop. Treat both the same way.' } },

      { h: 'Reading 5 · Clarify, Stay Fair and Follow Through', learn: [
        'Ask open-ended questions, then restate the issue and verify you understood',
        'Answer a difficult customer without arguing, dismissing or judging',
        'Keep what you see and hear at work to yourself',
        'Offer options, document the service and follow up after the fix',
      ] },
      // Page 1: Ask, Restate, Verify
      { p: '“It’s broken” is where most tickets start. Module 1’s method begins with identifying the problem. These moves are how you do that with a person.' },
      { h5: 'Clarifying moves' },
      { table: {
        caption: 'Clarifying moves',
        head: ['Move', 'What it is', 'Sounds like'],
        rows: [
          ['Open-ended question', 'A question that can’t be answered with yes or no. The customer tells the story in their words', '“What happens when you try to print?” “Tell me what you were doing when it stopped.”'],
          ['Closed question', 'A question with a short, fixed answer. It pins down one fact', '“Did it work yesterday?” “Is the light green or amber?”'],
          ['Restate the issue', 'Say the problem back in your words', '“So the scanner worked Monday, stopped after lunch today, and now shows a red light.”'],
          ['Question to verify understanding', 'Ask whether your version is right, and wait for the answer', '“Do I have that right?” “Did I miss anything?”'],
        ],
      } },
      { h5: 'The Order' },
      { ol: [
        'Start open. Let the customer describe it.',
        'Narrow it down: a more focused open question first (“What happens when you print from another program?”), then closed questions for single facts.',
        'Restate the issue.',
        'Verify.',
      ] },
      { p: 'Starting with closed questions turns the call into a guessing game. When the customer corrects your restatement, the move worked: you found the misunderstanding before you acted on it.' },
      { p: 'Two kinds of question to avoid: a leading one (“You didn’t restart it, did you?”) and a blaming one (“What did you do to it?”). In chat, it is still one question per message (Lesson 3.2).' },
      { note: { title: 'On the Exam', text: 'CompTIA puts these under one line, clarifying customer statements. It names three ways: open-ended questions that narrow the scope of the issue, restating the issue, and questioning to verify understanding. If a question asks which kind of question narrows the scope, the exam’s answer is an open-ended one.' } },
      // Page 2: When a Customer Is Difficult
      { p: 'CALM (Lesson 3.1) is how you handle a hard conversation. The exam names the things that wreck one. Not every difficult customer is loud, so the right reply changes with the person.' },
      { h5: 'Four traps, and what to say instead' },
      { table: {
        caption: 'Four traps',
        head: ['The customer', 'The trap', 'The exam’s name', 'Say instead'],
        rows: [
          ['Is angry and blames IT: “You people broke it again.”', '“We didn’t break anything. You must have changed a setting.”', 'Arguing, being defensive', '“I can hear how much trouble this has caused. Let’s find out what happened.”'],
          ['Is upset over something that looks small to you', '“That’s nothing. It happens all the time.”', 'Dismissing the issue', '“I can see why that’s stopping you. Let’s fix it.”'],
          ['Caused the problem, and is embarrassed', '“You really shouldn’t have done that.”', 'Being judgmental', '“Thanks for telling me. That helps me fix it faster.”'],
          ['Is quiet and let down: an update never came', '“That wasn’t me.” Or a cheerful new promise', 'Being defensive, or dismissing the issue', '“You should have had that update, and I’m sorry you didn’t. Here is what I know right now, and here is when you’ll hear from me.”'],
        ],
      } },
      { p: 'A loud customer needs to be heard first. A quiet, let-down customer needs facts and one promise you will keep. Both get the same respect.' },
      { h5: 'Discretion' },
      { ul: [
        'What you see and hear on the job stays on the job.',
        'No stories about customers in team chat, at lunch or on social media sites, with or without a name. Details identify people.',
        'If you need help with a hard customer, talk to your lead, in private, about the facts.',
        'A work note holds what happened and what you did. It never holds your opinion of the person.',
      ] },
      { note: { title: 'On the Exam', text: 'Under difficult customers or situations, CompTIA lists: don’t argue or be defensive, don’t dismiss the customer’s issue, don’t be judgmental, clarify what the customer said (page 1), and use discretion when you talk about your experiences and encounters.' } },
      // Page 3: Set Expectations and Close the Loop
      { p: 'Lesson 3.3 taught you to tell a user who has the ticket, what happens next and when they will hear again. The exam calls that setting and meeting expectations. Three more habits finish the job: options, documentation and a later follow-up.' },
      { h5: 'Habits that finish the job' },
      { table: {
        caption: 'Habits that finish the job',
        head: ['Habit', 'What you do', 'Sounds like'],
        rows: [
          ['Set expectations and a timeline', 'Say what happens next, who does it and when the customer hears from you. Promise a time you control', '“Our desktop team has it. I’ll update you by 3:00.”'],
          ['Meet them', 'Do it by the time you gave. If it will slip, say so before the time', '“I said 3:00. I need until 4:00, and here is why.”'],
          ['Communicate status', 'Update on time, even with no news', '“No change yet. Next update by 1:00.”'],
          ['Offer repair or replacement options', 'When there is more than one way forward, lay out each one: how long it takes, what the customer keeps or loses, and what needs approval. The customer chooses, inside policy', '“We can send yours for repair, about a week, with a loaner. Or you can have a standard one today.”'],
          ['Document the service', 'Leave a record the customer can read: what was wrong, what you did, what changed for them, and what to do if it comes back', 'The closing customer note (Additional comments in ServiceNow)'],
          ['Follow up later', 'A day or two after the fix, ask whether it is still working', '“Checking in on Tuesday’s fix. Is everything still working?”'],
        ],
      } },
      { p: 'An **update** happens while the ticket is open. A **follow-up** happens after the work is done. It is how you find out the fix held, and it is the part customers remember. If the answer is “no”, thank them and reopen the ticket.' },
      { p: 'Two rules for options: never choose for the customer to save yourself time, and never offer what needs an approval you don’t have. Say “once it’s approved”.' },
      { note: { title: 'On the Exam', text: 'Under setting and meeting expectations, CompTIA lists three points: offer repair or replacement options as needed, provide documentation on the services provided, and follow up at a later date to verify satisfaction.' } },
    ],
    comingUp: 'Escalate with a handoff note and tell the caller what happens next in the guided call (Lab 3.8), then work the practice tickets (Lab 3.9).',
  },
];

/* ------------------------------------------------------------ Diagrams */

/* Each diagram is drawn as inline SVG from the data below: a wide layout and
 * a narrow (phone) one, switched by a container query in the stylesheet. The
 * look comes from the its01-dg-* classes and follows the page's theme
 * variables. Text is laid out at the engine's sizes (HdeskLearn.DG), which its
 * stylesheet sets: 16 px at 1,280 px wide, and 16 px or more on a phone. */
const ITS11_DIAGRAMS = {
  calm: {
    title: 'CALM: four moves when a caller is stressed',
    caption: 'Work through the four moves in order, and never argue, blame or promise a time you don’t control.',
    steps: [
      { letter: 'C', title: 'Calm your own voice', text: 'Let them finish' },
      { letter: 'A', title: 'Acknowledge the impact', text: '‘You’ve got a client waiting; that’s stressful’' },
      { letter: 'L', title: 'Lay out what you’ll do next', text: 'Plain words, no jargon' },
      { letter: 'M', title: 'Make a time commitment you can keep', text: 'Then keep it' },
    ],
    strip: 'Never: argue · blame the user, another team or ‘IT’ · promise a fix time you don’t control',
  },
  channels: {
    title: 'Three ways users reach you, one standard',
    caption: 'Phone, chat and email each have their own habits, and all three end with the next step and when you’ll update.',
    cards: [
      { title: 'Phone', lines: ['Greet with your name and the desk', 'Name and callback number first', 'Ask before a hold; back in a minute or two', 'Summarize, then give the ticket number'] },
      { title: 'Chat', lines: ['Reply fast, even ‘Checking now’', 'One question per message', 'No long technical output'] },
      { title: 'Email', lines: ['Subject with the ticket number', 'Greeting and short paragraphs', 'The next step and when you’ll update'] },
    ],
    strip: 'VIP: a faster response, the same process. Verification, consent and approvals still apply.',
  },
  escalate: {
    title: 'Escalating well: decide, hand off, tell the user',
    caption: 'Decide that it should escalate, write the handoff, hand it over the right way, then tell the user.',
    columns: [
      { title: 'Escalate when', lines: ['The fix needs access or authority you don’t have', 'The approved path is exhausted', 'It touches security or a high-risk system', 'The impact has grown', 'The SLA is at real risk and someone else can meet it'] },
      { title: 'Write the handoff', lines: ['Reported · Tried · Result · Next action', 'A stranger can act on it without calling the user'] },
      { title: 'Hand it over', branches: ['Urgent or security: warm handoff (call or chat the team, plus the note)', 'Routine: reassign with the note'] },
    ],
    strip: 'Tell the user: who has it · what happens next · when they’ll hear again',
  },
};

// Every word a diagram shows, in reading order: the screen-reader description.
function its11DiagramWords(key) {
  const d = ITS11_DIAGRAMS[key];
  if (key === 'calm') {
    const steps = d.steps.map((s) => `${s.letter}: ${s.title}. ${s.text}`).join('. Then ');
    return `Four boxes with arrows between them. ${steps}. Under all four: ${d.strip}.`;
  }
  if (key === 'channels') {
    const cards = d.cards.map((c) => `${c.title}: ${c.lines.join('; ')}`).join('. ');
    return `Three cards side by side. ${cards}. Under all three: ${d.strip}`;
  }
  const [a, b, c] = d.columns;
  return `Three columns with arrows between them. ${a.title}: ${a.lines.join('; ')}. Then ${b.title}: ${b.lines.join('; ')}. Then ${c.title}, in two branches: ${c.branches.join('; ')}. Under all three: ${d.strip}`;
}

// The engine's text sizes, by layout (HdeskLearn.DG), and its line wrap.
const ITS11_DG = HdeskLearn.DG;
const its11Wrap = HdeskLearn.svg.wrap;

// One box's wrapped lines: [{ text, cls, dx, dy }], laid out for width w at
// the layout's sizes g. With box.bullets, each item in box.lines starts with a
// bullet and gets a little space above it.
function its11BoxLines(box, w, g) {
  const inner = w - g.pad * 2;
  const titleMax = Math.max(8, Math.floor(inner / (g.title * g.charW)));
  const textMax = Math.max(8, Math.floor(inner / (g.text * g.charW)));
  const indent = Math.round(2 * g.text * g.charW);
  const out = [];
  let dy = 0;
  const push = (text, cls, dx = 0) => { out.push({ text, cls, dx, dy }); dy += g.lh; };
  its11Wrap(box.title || '', titleMax).forEach((text) => push(text, 'its01-dg-title'));
  if (box.sub) its11Wrap(box.sub, textMax).forEach((text) => push(text, 'its01-dg-sub'));
  (box.lines || []).forEach((item, i) => {
    if (box.bullets) {
      if (i || out.length) dy += 6;
      its11Wrap(item, textMax - 3).forEach((text, j) => push(j ? text : `• ${text}`, 'its01-dg-text', j ? indent : 0));
    } else {
      its11Wrap(item, textMax).forEach((text) => push(text, 'its01-dg-text'));
    }
  });
  if (box.text) its11Wrap(box.text, textMax).forEach((text) => push(text, 'its01-dg-text'));
  return out;
}
function its11BoxHeight(box, w, g) {
  const lines = its11BoxLines(box, w, g);
  const used = lines.length ? lines[lines.length - 1].dy + g.lh : 0;
  return g.pad * 2 + used + 4;
}
function its11Box(box, x, y, w, h, g) {
  const text = its11BoxLines(box, w, g).map((line) => `<text class="${line.cls}" x="${x + g.pad + line.dx}" y="${y + g.pad + g.title - 1 + line.dy}">${esc(line.text)}</text>`).join('');
  return `<rect class="its01-dg-box${box.hl ? ' its01-dg-hl' : ''}" x="${x}" y="${y}" width="${w}" height="${h}" rx="10"/>${text}`;
}
const its11Arrow = HdeskLearn.svg.arrow;
const its11Markers = HdeskLearn.svg.markers;
function its11Svg(key, layout, width, height, body) {
  return HdeskLearn.svg.frame(ITS11_DIAGRAMS[key].title, `its11-dg-${key}-desc`, layout, width, height, body);
}
// A numbered circle (the CALM letters), centred on cx, cy.
function its11Badge(letter, cx, cy) {
  return `<circle class="its01-dg-num" cx="${cx}" cy="${cy}" r="14"/><text class="its01-dg-num-text" x="${cx}" y="${cy + 5}" text-anchor="middle">${esc(letter)}</text>`;
}
// The strip under a diagram: one full-width highlighted box.
function its11Strip(text, y, width, g) {
  const box = { text, hl: true };
  const h = its11BoxHeight(box, width, g);
  return { svg: its11Box(box, 0, y, width, h, g), h };
}

function its11CalmSvg(layout) {
  const d = ITS11_DIAGRAMS.calm;
  const g = ITS11_DG[layout];
  const id = `its11-dg-calm-${layout}-arrow`;
  let body = its11Markers(id);

  if (layout === 'wide') {
    const w = 168, gap = 32, width = 4 * w + 3 * gap;
    const top = 34;
    const h = Math.max(...d.steps.map((s) => its11BoxHeight(s, w, g)));
    d.steps.forEach((s, i) => {
      const x = i * (w + gap);
      body += its11Badge(s.letter, x + w / 2, 15);
      body += its11Box(s, x, top, w, h, g);
      if (i) body += its11Arrow(x - gap + 4, top + h / 2, x - 4, top + h / 2, id);
    });
    const strip = its11Strip(d.strip, top + h + 18, width, g);
    body += strip.svg;
    return its11Svg('calm', layout, width, top + h + 18 + strip.h + 4, body);
  }

  const width = 320, x = 10, w = 300, gap = 28;
  let y = 4;
  d.steps.forEach((s, i) => {
    if (i) { body += its11Arrow(x + w / 2, y + 3, x + w / 2, y + gap - 3, id); y += gap; }
    body += its11Badge(s.letter, x + w / 2, y + 15);
    y += 34;
    const h = its11BoxHeight(s, w, g);
    body += its11Box(s, x, y, w, h, g);
    y += h;
  });
  y += 18;
  const strip = its11Strip(d.strip, y, w, g);
  body += `<g transform="translate(${x} 0)">${strip.svg}</g>`;
  return its11Svg('calm', layout, width, y + strip.h + 4, body);
}

function its11ChannelsSvg(layout) {
  const d = ITS11_DIAGRAMS.channels;
  const g = ITS11_DG[layout];
  let body = '';
  const cards = d.cards.map((c) => ({ ...c, bullets: true }));

  if (layout === 'wide') {
    const cw = 240, gap = 24, width = 3 * cw + 2 * gap;
    const h = Math.max(...cards.map((c) => its11BoxHeight(c, cw, g)));
    cards.forEach((c, i) => { body += its11Box(c, i * (cw + gap), 4, cw, h, g); });
    const strip = its11Strip(d.strip, 4 + h + 18, width, g);
    body += strip.svg;
    return its11Svg('channels', layout, width, 4 + h + 18 + strip.h + 4, body);
  }

  const width = 320, x = 10, w = 300;
  let y = 4;
  cards.forEach((c) => {
    const h = its11BoxHeight(c, w, g);
    body += its11Box(c, x, y, w, h, g);
    y += h + 14;
  });
  y += 4;
  const strip = its11Strip(d.strip, y, w, g);
  body += `<g transform="translate(${x} 0)">${strip.svg}</g>`;
  return its11Svg('channels', layout, width, y + strip.h + 4, body);
}

function its11EscalateSvg(layout) {
  const d = ITS11_DIAGRAMS.escalate;
  const g = ITS11_DG[layout];
  const id = `its11-dg-escalate-${layout}-arrow`;
  const [c1, c2, c3] = d.columns;
  const box1 = { lines: c1.lines, bullets: true };
  const box2 = { lines: c2.lines, bullets: true };
  const branches = c3.branches.map((text) => ({ text }));
  let body = its11Markers(id);

  if (layout === 'wide') {
    const ws = [250, 220, 250], gap = 24, width = 768;
    const xs = [0, ws[0] + gap, ws[0] + ws[1] + 2 * gap];
    const headY = g.title + 2, top = g.title + 16, bgap = 10;
    const hA = its11BoxHeight(branches[0], ws[2], g);
    const hB = its11BoxHeight(branches[1], ws[2], g);
    const h = Math.max(its11BoxHeight(box1, ws[0], g), its11BoxHeight(box2, ws[1], g), hA + hB + bgap);
    const extra = (h - (hA + hB + bgap)) / 2;
    d.columns.forEach((c, i) => { body += `<text class="its01-dg-title" x="${xs[i] + g.pad}" y="${headY}">${esc(c.title)}</text>`; });
    body += its11Box(box1, xs[0], top, ws[0], h, g);
    body += its11Box(box2, xs[1], top, ws[1], h, g);
    body += its11Box(branches[0], xs[2], top, ws[2], hA + extra, g);
    body += its11Box(branches[1], xs[2], top + hA + extra + bgap, ws[2], hB + extra, g);
    body += its11Arrow(ws[0] + 4, top + h / 2, xs[1] - 4, top + h / 2, id);
    body += its11Arrow(xs[1] + ws[1] + 4, top + h / 2, xs[2] - 4, top + h / 2, id);
    const strip = its11Strip(d.strip, top + h + 18, width, g);
    body += strip.svg;
    return its11Svg('escalate', layout, width, top + h + 18 + strip.h + 4, body);
  }

  const width = 320, x = 10, w = 300;
  let y = 4;
  const heading = (text) => {
    body += `<text class="its01-dg-title" x="${x + g.pad}" y="${y + g.title}">${esc(text)}</text>`;
    y += g.llh + 8;
  };
  const arrow = () => {
    body += its11Arrow(x + w / 2, y + 3, x + w / 2, y + 22, id);
    y += 28;
  };
  heading(c1.title);
  const h1 = its11BoxHeight(box1, w, g);
  body += its11Box(box1, x, y, w, h1, g);
  y += h1;
  arrow();
  heading(c2.title);
  const h2 = its11BoxHeight(box2, w, g);
  body += its11Box(box2, x, y, w, h2, g);
  y += h2;
  arrow();
  heading(c3.title);
  branches.forEach((b) => {
    const h = its11BoxHeight(b, w, g);
    body += its11Box(b, x, y, w, h, g);
    y += h + 10;
  });
  y += 8;
  const strip = its11Strip(d.strip, y, w, g);
  body += `<g transform="translate(${x} 0)">${strip.svg}</g>`;
  return its11Svg('escalate', layout, width, y + strip.h + 4, body);
}

const ITS11_DIAGRAM_DRAW = { calm: its11CalmSvg, channels: its11ChannelsSvg, escalate: its11EscalateSvg };

/* ------------------------------------------------------ Knowledge check */

/* Step 3.6, a screen of its own (drawn by the engine). A program check, not an
 * A+ objective. The student answers all four with no right/wrong feedback,
 * submits, then sees every result at once: a right answer shows its why line,
 * a wrong answer its ifWrong line, which never names or hints at the right
 * answer. ifWrong has null on the right answer. Picks are saved by position,
 * so a new question only ever goes at the end. */
const ITS11_CHECK = {
  title: 'Knowledge Check',
  questions: [
    { q: 'A caller is shouting about a missed deadline. What should you do first?',
      choices: ['Tell them to calm down', 'Let them finish, then acknowledge the impact', 'Put them on hold', 'Transfer to a supervisor'], answer: 1,
      why: 'CALM starts with your own calm and letting them finish, then naming the impact. People settle once they know they’ve been heard (Lesson 3.1).',
      ifWrong: ['Telling a stressed person to calm down says their reaction is the problem, and it makes things worse.', null, 'A hold right now feels like being cut off, and you always ask before a hold.', 'A stressed caller isn’t a reason to escalate. This call is yours to handle.'] },
    { q: 'Which is the best plain-language version of “Your DHCP lease expired”?',
      choices: ['“The DHCP server is down”', '“Your computer lost its network address for a moment; I’ve fixed it”', '“It’s a layer-3 issue”', '“It’s your router.”'], answer: 1,
      why: 'The user needs the effect and to hear that it’s fixed, in words they already use (Lesson 3.1’s table).',
      ifWrong: ['This keeps the jargon and changes the facts.', null, 'This is more jargon, not less.', 'This is plain, but it blames their equipment and isn’t what happened.'] },
    { q: 'When is a warm handoff expected?',
      choices: ['Every ticket', 'Urgent and security tickets', 'Only requests', 'Never'], answer: 1,
      why: 'A call or chat to the next team, plus the note, makes sure an urgent or security ticket is picked up now and not when someone next checks the queue (Lesson 3.3).',
      ifWrong: ['Calling the next team for each ticket slows both teams.', null, 'The kind of record doesn’t decide it.', 'There are times when a warm handoff is expected.'] },
    { q: 'A ticket you escalated has had no update for two days and the user is chasing. What do you do?',
      choices: ['Open a new ticket', 'Tell the user the other team is slow', 'Chase the owning team, then give the user a specific update and follow up yourself', 'Close the ticket'], answer: 2,
      why: 'You still own the user’s experience after you escalate. Chase the team that has it, give the user a specific update, and check that it happened (Lesson 3.3).',
      ifWrong: ['A new ticket splits the history and restarts the clock, and the first ticket is still open.', 'This blames colleagues and gives the user nothing to act on.', null, 'Closing the ticket is wrong because the problem isn’t fixed.'] },
  ],
};

/* Step 3.7, the A+ Check (Core 2 4.7, 2026-12-28): exam-style, drawn by the
 * same engine screen as the Knowledge Check. Twelve questions, pass at 9. */
const ITS11_APLUS_CHECK = {
  title: 'A+ Check',
  questions: [
    { q: 'A technician starts work at a company whose handbook says the dress code is business casual. Which outfit matches?',
      choices: ['A suit and tie', 'Gym shorts and a T-shirt', 'A collared shirt, trousers and closed shoes', 'Ripped jeans and a shirt with a slogan'], answer: 2,
      why: 'Neat, with no suit, is what business casual means.',
      ifWrong: ['That is formal attire, a different standard from the one the handbook names.', 'That is below any office standard.', null, 'Those are named in most dress codes as not allowed.'] },
    { q: 'A technician emails a sales manager about her laptop. Which sentence uses proper language for this customer?',
      choices: ['“Your laptop needs a new battery. I’ve ordered one, and I’ll write to you when it arrives.”', '“The BMS reports degraded cell capacity, so the pack needs an RMA.”', '“FYI, ETA on the part is TBD.”', '“Your battery’s toast, but no worries, we’ll sort it.”'], answer: 0,
      why: 'Plain words say what is wrong and what happens next.',
      ifWrong: [null, 'Technical terms mean nothing to someone outside IT.', 'The customer has to decode three sets of letters.', 'Casual slang sounds careless in a work email.'] },
    { q: 'A team’s shared printer fails an hour before a deadline. The team lead asks the technician, “Is this going to be a disaster?” Which reply keeps a positive attitude and projects confidence?',
      choices: ['“Honestly, it doesn’t look good. These printers are junk.”', '“No problem at all. It will be printing in five minutes.”', '“I can’t say. You would have to ask someone senior.”', '“I can see why you’re worried. I’ll start with the checks that fix this most often, and I’ll tell you what I find in fifteen minutes.”'], answer: 3,
      why: 'It is calm, honest and sure about the next step.',
      ifWrong: ['It runs down the equipment and adds to the worry.', 'That promises a result nobody can know yet.', 'It hands the worry back with nothing done.', null] },
    { q: 'A user explains a problem slowly, with long pauses. The technician is behind on other tickets. What does active listening call for?',
      choices: ['Suggest the user put it in an email, and end the call', 'Stay quiet through the pauses, note the details, and confirm them when the user finishes', 'Fill each pause with a likely ending, to move things along', 'Work on another ticket and ask the user to repeat the important part'], answer: 1,
      why: 'The user gets to finish, and nothing is missed.',
      ifWrong: ['It ends the conversation to suit the technician.', null, 'That is interrupting.', 'Divided attention misses details.'] },
    { q: 'A technician offers a user a callback on Friday afternoon. The user says she is not available then because of a religious observance. What is the culturally sensitive response?',
      choices: ['Offer another time, with no comment', 'Ask her to explain the observance, so it can go on the ticket', 'Tell her Friday afternoon is the only time available', 'Say that most people make an exception for IT'], answer: 0,
      why: 'Her calendar is respected, and the work goes on.',
      ifWrong: [null, 'She doesn’t owe an explanation.', 'That treats her calendar as the problem.', 'That presses her to give something up.'] },
    { q: 'A technician arrives 25 minutes late for a scheduled desk visit and apologizes at the door. The earlier job ran long. What should the technician have done?',
      choices: ['Nothing more: the apology at the door covers it', 'Left the earlier job half done, to arrive at the agreed time', 'Contacted the user before the agreed time, with a new time', 'Asked the user to open a new ticket for a later visit'], answer: 2,
      why: 'When you will be late, the customer hears it before the time passes.',
      ifWrong: ['The user had already waited without knowing why.', 'That breaks one customer’s work to protect another’s.', null, 'The lateness is the technician’s to manage.'] },
    { q: 'A technician is at a user’s desk, replacing a mouse, when a coworker stops to talk about weekend plans. What is the professional response?',
      choices: ['Chat for a minute, since the job is a simple one', 'Ask the user to wait while the two of them finish talking', 'Step into the hallway to finish the chat, then come back', 'Tell the coworker, “I’m with a customer. I’ll find you after.”'], answer: 3,
      why: 'The personal interruption ends, and the customer keeps the technician’s attention.',
      ifWrong: ['The user is still waiting, however simple the job.', 'That puts a personal chat ahead of the customer.', 'Leaving the customer for a personal chat is still a distraction.', null] },
    { q: 'A user admits he ignored the update reminders for a month, and now his laptop won’t start. Which reply avoids being judgmental?',
      choices: ['“That’s what happens when you ignore updates.”', '“Thanks for telling me. Knowing about the updates helps me work out what happened.”', '“I’ll have to write down that you ignored the reminders.”', '“Everybody skips those. It was bound to happen to someone.”'], answer: 1,
      why: 'It takes the fact and leaves the judgment out.',
      ifWrong: ['It lectures him for being honest.', null, 'It turns an honest answer into a threat.', 'It makes light of the problem he now has.'] },
    { q: 'After a user describes a problem, the technician says, “So the report opens, but the totals have been blank since this morning’s update. Is that right?” What is the technician doing?',
      choices: ['Asking an open-ended question', 'Offering repair or replacement options', 'Restating the issue and verifying understanding', 'Setting a timeline'], answer: 2,
      why: 'The problem is said back, and the user is asked to confirm it.',
      ifWrong: ['An open-ended question asks the user to describe something new.', 'No way forward has been offered yet.', null, 'No time has been given.'] },
    { q: 'After a visit to an executive’s office, a coworker asks the technician, “What was on her screen? I heard layoffs are coming.” What should the technician say?',
      choices: ['“I don’t talk about what I see at a customer’s desk.”', '“I only saw a little, but it looked like a list of names.”', '“I can’t say here. Message me later.”', '“Ask her assistant. She’ll know.”'], answer: 0,
      why: 'What a technician sees on the job stays private.',
      ifWrong: [null, 'That shares confidential information.', 'Moving the talk somewhere else is still sharing.', 'That spreads the question and the rumor.'] },
    { q: 'A technician is asked to fix an email problem on a manager’s PC. Another employee’s performance review is open on the screen. What should the technician do first?',
      choices: ['Minimize the window and start work', 'Read it quickly, to make sure it isn’t related to the email problem', 'Close it without saving, so nobody else sees it', 'Ask the manager to save and close it before the work starts'], answer: 3,
      why: 'The manager decides what the technician sees.',
      ifWrong: ['The technician has handled a private document that isn’t part of the job.', 'Nothing about the fault needs it read.', 'That could lose the manager’s work.', null] },
    { q: 'A user’s headset microphone has failed. A warranty repair takes about a week, and a standard replacement is in stock. Without asking, the technician swaps in the replacement and sends the old headset for recycling. What should have happened?',
      choices: ['The repair should have been booked, because it costs the company less', 'Both options should have been explained, and the user asked to choose', 'The user’s manager should have been asked to choose', 'Nothing: the fastest fix is always the right one'], answer: 1,
      why: 'The customer decides between repair and replacement.',
      ifWrong: ['That also makes the user’s choice for her.', null, 'The headset is the user’s to decide about, inside policy.', 'Faster may not be what she wants.'] },
  ],
};

/* ------------------------------------------------------- Objective, sources */

// The weekly objective, shown in the header card.
const ITS11_OBJECTIVE = 'By the end of this module you can calm a frustrated or panicked user, explain a technical problem without jargon, and run a phone, chat, or email conversation professionally. You can recognize when to escalate, hand off a ticket so nobody repeats work, and update users honestly without overpromising. A+ Core 2: 4.7 Communication and professionalism.';

const ITS11_SOURCES = [
  { title: 'CompTIA A+ Certification', org: 'CompTIA', url: 'https://www.comptia.org/certifications/a', note: 'A public reference for the certification this course’s content lines up with. No certification exam is required to finish the program.' },
];

/* ----------------------------------------------------------- Page state */

// Saved to the student's account (module_progress.case_state): each check's
// "complete" and its time, the student's own picks on it (so a reload shows
// them again), and whether the walkthrough was started. Never a score: the
// checks are not graded.
const ITS11_STATE_ID = 'its11-page-v1';
// Students see the guided lab as Lab 3.8; its key is older than that
// numbering. Since 2026-11-22 Module 3 completes on its Prove It
// (course_module_labs, the its11 Prove It migration); Lab 3.8 is Practice It.
const ITS11_LAB1_KEY = 'lab-its-11-handoff-documentation';
const ITS11_PRACTICE_KEY = 'lab-its-11-practice-tickets';
const ITS11_PROVE_KEY = 'lab-its-11-prove-it';
const ITS11_COACH_ID = 'hd-m11';
const ITS11_LAB1_START = 'Start Lab 3.8 walkthrough';
// Lab 3.8's tickets stay open with the next team, so this page doesn't use
// the shared "resolve it" wording.
const ITS11_LAB1_INCOMPLETE = 'Your walkthrough wasn’t saved: the call and the desk visit aren’t both finished yet. Your work is still in the simulator. Finish every step there, including each update at its follow-up time, then press Finish again. If the simulator has no desk visit, open the lab again from this page first.';

const ITS11_DEFAULT_STATE = {
  checkCompleted: false, checkCompletedAt: null, checkPicks: null,
  aplusCore2CheckCompleted: false, aplusCore2CheckCompletedAt: null, aplusCore2CheckPicks: null,
  consoleStarted: false, consoleCompleted: false,
};

let its11State = null;

// Called by the engine on every draw (HdeskLearn: its page memory and the
// check's confirmed state follow the student signed in). options.onResult
// hears a resend of this browser's unconfirmed save (LabRuntime.loadCaseState).
function its11Load(user, options) {
  its11State = LabRuntime.loadCaseState(ITS11_STATE_ID, 'its-11', user, ITS11_DEFAULT_STATE, options);
  // The simulator's popup message is the only way a walkthrough is recorded;
  // a return by link only shows that it wasn't (see itsNoteCoachReturn).
  itsNoteCoachReturn(user, ITS11_COACH_ID, [ITS11_LAB1_KEY]);
  if (typeof markModuleContentOpened === 'function') markModuleContentOpened(user, 'it-support', 'its-11');
  return its11State;
}

// With onResult, the caller hears whether the account saved it (the engine's check save).
function its11Save(onResult) {
  const user = its11Learn.user;
  if (user && its11State) LabRuntime.saveCaseState(ITS11_STATE_ID, 'its-11', user, its11State, onResult ? { onResult } : {});
}

// Done when a submitted result is 70% or more (3 of 4; 9 of 12 on the A+
// Check): only then is it saved to the account, with the answers. Not graded:
// no lab attempt, no score saved, gates nothing. A lower retake saves nothing, so a saved pass stays.
// An older pass (3 of 4 first picks, no picks saved) still counts as done.
const ITS11_CHECK_PASS_TENTHS = 7;

/* ------------------------------------------------------------- Sections */

// parts=2 opens the lab's desk visit and the set's fourth and fifth tickets
// (HD_PARTS, ui/helpdesk.js).
const its11PartsHref = (href) => href.replace('#', '&parts=2#');

// Lab 3.8: the hd-m11 coach on a phone call and a desk visit in the IT Service
// Desk simulator (ui/helpdesk-coaches.js). Feedback only: no score.
function its11Lab1() {
  const user = its11Learn.user;
  const button = itsWalkthroughButton(user, [ITS11_LAB1_KEY]);
  return `<section class="its01-section its01-lab-section" id="its11-lab-3-1" aria-labelledby="its11-lab-3-1-title">
    <div class="its01-section-heading"><span>1</span><div><p class="its01-kicker">Practice It · coached</p><h2 id="its11-lab-3-1-title">${esc(itsLabTitle(ITS11_LAB1_KEY))}</h2></div></div>
    <p class="its01-instruction"><strong>Part A.</strong> Take a call from Wes Turner, whose laptop has been slow for days and who has a deadline today. In the IT Service Desk simulator you greet him, let him finish, ask your questions, set the priority from the facts, put him on a short hold, explain the next step in plain words, hand the ticket to the desktop team with a note they can act on, and keep the update time you promised.</p>
    <p class="its01-instruction"><strong>Part B.</strong> Dr. Siobhan Kerrigan, in the Executive Office, says several keys on her keyboard have stopped working. You get ready for a desk visit, greet her, respect what is private, find out what is wrong, test with a loaner, offer her the choice, hand the repair on and follow up.</p>
    <p class="its01-instruction">A coach guides each step of both parts. In Part A, a mood meter shows how the customer feels. The lab is complete when both parts are done. Practice: not graded. Feedback only, no score.</p>
    <a class="itsw-evidence-button" data-its11-console-launch href="${esc(its11PartsHref(itsCoachLaunchHref(ITS11_COACH_ID, user)))}" target="_blank" rel="opener">
      <i class="${button.icon}" aria-hidden="true"></i> ${{ redo: 'Redo the walkthrough', review: 'Review the walkthrough', start: ITS11_LAB1_START }[button.mode]}
    </a>
    ${itsWalkthroughNoticeHtml(user, ITS11_COACH_ID, [ITS11_LAB1_KEY], ITS11_LAB1_START, ITS11_LAB1_INCOMPLETE)}
    ${itsLabStatusHtml(user, ITS11_LAB1_KEY, { label: 'Lab 3.8', prefix: 'its01', pendingText: 'Complete both parts of the guided walkthrough in the simulator to finish this lab.' })}
    ${itsRedoNoticeHtml(user, [{ key: ITS11_LAB1_KEY, action: 'Run the walkthrough again to resubmit this lab.' }])}
  </section>`;
}

// Lab 3.9, Module 3's five unguided tickets, not graded: the simulator opens
// just these tickets in their own saved shift (?practice=its-11&parts=2,
// ui/helpdesk.js), with feedback but no score. Opened with an opener, so once
// all five are done the simulator can report it
// (its11ReceivePracticeCompletion).
function its11PracticeTicketsHref(user) {
  const student = typeof LabRuntime !== 'undefined' ? LabRuntime.anonymousStudentId(user) : '';
  return its11PartsHref(`${SIM_ORIGIN}?practice=its-11&student=${encodeURIComponent(student)}#/helpdesk/tickets`);
}
function its11PracticeTickets() {
  const user = its11Learn.user;
  return `<section class="its01-section its01-lab-section" id="its11-practice-tickets" aria-labelledby="its11-practice-tickets-title">
    <div class="its01-section-heading"><span>2</span><div><p class="its01-kicker">Practice It · on your own</p><h2 id="its11-practice-tickets-title">${esc(itsLabTitle(ITS11_PRACTICE_KEY))}</h2></div></div>
    <p class="its01-instruction">Five tickets to work on your own: Priya Nair’s email won’t send and her client is waiting, Karen Holt wants a new laptop for the CFO by tomorrow morning, Sofia Martin says nobody has called her back, Renata Teixeira’s badge does not open the east warehouse door, and Wendell Fairweather has left his laptop charger in a hotel. Use CALM, search the knowledge base, and only promise a time you control, or one the owning team gave you. Press Check my work on a ticket for feedback.</p>
    <p class="its01-instruction">If a ticket has a Message another team card, you’ll find it just above Work notes; use it when another team owns the next step and you need their answer or a time.</p>
    <p class="its01-instruction">Practice: not graded. Your answers aren’t sent. Finish all five tickets: resolve the ones you can fix. For the others, make sure the right team has the ticket, tell the user when they’ll hear next, and set a Follow-up. On the badge ticket, also go to the Follow-up time and post her an update. A ticket counts only when nothing it needs is missing, such as a request, a message to the team that owns it, or a handoff note: Check my work shows what is still missing. The simulator then tells this page, and your account records that you completed Lab 3.9.</p>
    <a class="itsw-evidence-button" data-its11-practice-launch href="${esc(its11PracticeTicketsHref(user))}" target="_blank" rel="opener">
      <i class="ri-play-list-line" aria-hidden="true"></i> Open the practice tickets
    </a>
    ${itsLabStatusHtml(user, ITS11_PRACTICE_KEY, { label: 'Lab 3.9', prefix: 'its01', pendingText: 'Finish all five tickets: resolve each one, or hand it on and set a Follow-up.' })}
  </section>`;
}

// A Prove It message changed the attempt: show it if this page is open.
function its11ProveChanged() {
  if (document.querySelector('.its11-shell')) its11Learn.rerender();
}

function its11Sources() {
  return `<div class="msources-block">
    <h3 class="msources-title">Further Reading</h3>
    <ul class="msources-list">
      ${ITS11_SOURCES.map((source) => `<li class="msources-item">
        <a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer" class="msources-link"><span class="msources-title-text">${esc(source.title)}</span><span class="msources-org">${esc(source.org)}</span></a>
        ${source.note ? `<p class="msources-note">${esc(source.note)}</p>` : ''}
      </li>`).join('')}
    </ul>
  </div>`;
}

/* ------------------------------------------------------ Module 3 home */

/* Module Home's rows, in order (the engine draws the header card, path,
 * progress card and step groups; they replaced the left rail). Readings 2 and
 * 3, 4 and 5 live in the filed lesson its-11-lesson-02, but students see five lessons.
 * No row shows minutes (no "about"): the filed minutes stay in the lessons and
 * portal/data.js. Lab numbers match their step: the guided lab is Lab 3.8 and
 * the practice tickets Lab 3.9 (their keys never change). The lesson titles
 * here name what each lesson teaches; the filed lesson titles stay as filed. */
const ITS11_STEPS = [
  { num: '3.1', section: 'learn', icon: 'ri-book-open-line', reading: 1, target: 'its11-reading-1', short: 'CALM and Plain Words', title: 'Calm People, Plain Words (The CALM Method)' },
  { num: '3.2', section: 'learn', icon: 'ri-book-open-line', reading: 2, target: 'its11-reading-2', short: 'Phone, Chat, and Email', title: 'Phone, Chat, and Email Etiquette' },
  { num: '3.3', section: 'learn', icon: 'ri-book-open-line', reading: 3, target: 'its11-reading-3', short: 'Escalating Well', title: 'Escalating Well and Keeping Users Informed' },
  { num: '3.4', section: 'learn', icon: 'ri-book-open-line', reading: 4, target: 'its11-reading-4', short: 'Professional Habits', title: 'Professional Habits' },
  { num: '3.5', section: 'learn', icon: 'ri-book-open-line', reading: 5, target: 'its11-reading-5', short: 'Clarify and Follow Through', title: 'Clarify, Stay Fair and Follow Through' },
  { num: '3.6', section: 'learn', icon: 'ri-question-line', check: 'check', target: 'its11-checks', short: 'Knowledge Check', title: 'Knowledge Check' },
  { num: '3.7', section: 'learn', icon: 'ri-question-line', check: 'aplus', target: 'its11-aplus', short: 'A+ Check', title: 'A+ Check' },
  { num: '3.8', section: 'practice', icon: 'ri-tools-line', labKey: ITS11_LAB1_KEY, target: 'its11-lab-3-1', short: 'Guided Lab', title: 'Guided Lab' },
  { num: '3.9', section: 'practice', icon: 'ri-tools-line', labKey: ITS11_PRACTICE_KEY, target: 'its11-practice-tickets', short: 'Practice Tickets', title: 'Practice Tickets' },
  { num: '3.10', section: 'prove', icon: 'ri-award-line', labKey: ITS11_PROVE_KEY, target: 'its11-prove-it', short: 'Assessment Lab', title: 'Assessment Lab' },
];
// The Prove It card's sentences before this page moved to the engine, word for word.
const ITS11_PROVE_SUMMARY = 'Work a new ticket on your own in the IT Service Desk simulator: no coach, no hints, and no feedback before you submit. Read what is already on the ticket, open the evidence you need, set the ticket fields, decide what happens next, and write for the next team and for the user. Plan on about 30 minutes. Your instructor reviews your work.';

// Module Home and the screens are the engine's; below Home, Module 3's labs
// and Further Reading.
function viewItsModuleThreePage(user, program) {
  return its11Learn.view(user, program, {
    after: () => `${its11Lab1()}
      ${its11PracticeTickets()}

      ${its11Learn.flashcards()}
      <section class="its01-section" id="its11-sources" aria-labelledby="its11-sources-title"><div class="its01-section-heading"><span><i class="ri-book-open-line" aria-hidden="true"></i></span><div><p class="its01-kicker">Reference — not a graded step</p><h2 id="its11-sources-title">Sources &amp; Further Reading</h2></div></div>${its11Sources()}</section>`,
  });
}

// The engine wires the page; Module 3 adds its Lab 3.8 launch.
function wireItsModuleThreePage() {
  its11Learn.wire((event) => {
    const launch = event.target.closest('[data-its11-console-launch]');
    if (launch) {
      if (itsLaunchWalkthrough(event, launch, its11Learn.user, ITS11_COACH_ID)) {
        its11State.consoleStarted = true;
        its11Save();
      }
      itsRefreshWalkthroughNotice(its11Learn.user, ITS11_COACH_ID, [ITS11_LAB1_KEY], ITS11_LAB1_START, ITS11_LAB1_INCOMPLETE);
    }
  });
}

/* ------------------------------------------- Lab 3.8 and Lab 3.9 saves */

// Lab 3.8's finished work: the coach's last work step of each part, read from
// the cleaned snapshot (itsCleanCoachWork): the call ticket HD-2164 and the
// desk visit HD-2288, each with its update posted at its follow-up time
// (updated, or kept when a second follow-up was set afterwards). Both tickets
// stay open with the next team. The coach shows Finish only after that, but an
// old tab could still send a message.
const ITS11_LAB1_TICKETS = ['HD-2164', 'HD-2288'];
function its11Lab1Complete(work) {
  const tickets = work && Array.isArray(work.tickets) ? work.tickets : [];
  return ITS11_LAB1_TICKETS.every((id) => {
    const ticket = tickets.find((entry) => entry.id === id);
    const follow = ticket && ticket.console && ticket.console.followUp;
    return Boolean(follow && (follow.updated === true || follow.kept === true));
  });
}

async function its11ReceiveCoachCompletion(event) {
  if (!event.data || event.data.type !== 'mnt-coach-complete' || event.data.id !== ITS11_COACH_ID) return;
  if (event.origin !== new URL(SIM_ORIGIN).origin) return;
  const user = await currentUser();
  if (!user) { itsConfirmCoachReceipt(event, false); return; }
  const wrongStudent = itsCoachStudentMismatch(event, user);
  if (wrongStudent) { itsConfirmCoachReceipt(event, false, wrongStudent); return; }

  const work = itsCleanCoachWork(event.data.work);
  const coachKey = `${user.userId}|${ITS11_COACH_ID}`;
  if (!its11Lab1Complete(work)) {
    itsIncompleteWalkthroughs.add(coachKey);
    itsRefreshWalkthroughNotice(user, ITS11_COACH_ID, [ITS11_LAB1_KEY], ITS11_LAB1_START, ITS11_LAB1_INCOMPLETE);
    itsConfirmCoachReceipt(event, false, 'incomplete');
    return;
  }
  itsIncompleteWalkthroughs.delete(coachKey);

  // Submit first: Lab 3.8 counts as complete only once the portal has its
  // attempt (saved now, or already waiting or approved).
  const received = await itsSubmitWalkthroughLabs(user, 'its-11', [ITS11_LAB1_KEY], work, ITS11_LAB1_TICKETS.slice());
  const stillSignedIn = await itsStillSignedIn(user);
  if (stillSignedIn) its11Learn.user = user;
  if (received) {
    const saved = LabRuntime.load(ITS11_STATE_ID, user, ITS11_DEFAULT_STATE);
    saved.consoleStarted = true;
    saved.consoleCompleted = true;
    LabRuntime.save(ITS11_STATE_ID, user, saved);
    if (stillSignedIn) its11State = saved;
    if (typeof markModuleLabComplete === 'function') markModuleLabComplete(user, 'it-support', 'its-11', ITS11_LAB1_KEY);
  }
  itsConfirmCoachReceipt(event, received);

  // Another student signed in meanwhile: their page is not redrawn or scrolled.
  if (!stillSignedIn || !document.querySelector('.its11-shell')) return;
  its11Learn.rerender();
  const section = document.getElementById('its11-lab-3-1');
  if (section) section.scrollIntoView({ block: 'start' });
}

// Lab 3.9's completion: the simulator's practice set says its five tickets
// are done (ui/helpdesk.js hdPracticeReport; the set's `complete` and `done`
// rules in ui/helpdesk-data.js). Saved once, as a lab attempt with no score
// and no answers: completion, its time and the ticket ids. Every message gets
// an answer, so the simulator can say whether it was saved.
const ITS11_PRACTICE_TICKETS = ['HD-2165', 'HD-2166', 'HD-2167', 'HD-2289', 'HD-2290'];
const ITS11_PRACTICE_LOCK_MS = 15000;
function its11StorageGet(key) { try { return localStorage.getItem(key); } catch (_) { return null; } }
function its11StorageSet(key, value) { try { localStorage.setItem(key, value); } catch (_) { /* storage blocked: no lock */ } }
function its11StorageRemove(key) { try { localStorage.removeItem(key); } catch (_) { /* storage blocked */ } }

async function its11ReceivePracticeCompletion(event) {
  const data = event.data;
  if (!data || data.type !== 'mnt-practice-complete' || data.id !== 'its-11') return;
  if (event.origin !== new URL(SIM_ORIGIN).origin) return;
  const reply = (saved, reason) => {
    if (!event.source || typeof event.source.postMessage !== 'function') return;
    event.source.postMessage({ type: 'mnt-practice-received', id: 'its-11', nonce: data.nonce, saved: saved === true, ...(reason ? { reason } : {}) }, event.origin);
  };
  const user = await currentUser();
  if (!user) { reply(false, 'signed-out'); return; }
  const wrongStudent = itsCoachStudentMismatch(event, user);
  if (wrongStudent) { reply(false, wrongStudent); return; }
  const tickets = Array.isArray(data.tickets) ? data.tickets : [];
  if (tickets.length !== ITS11_PRACTICE_TICKETS.length || !ITS11_PRACTICE_TICKETS.every((id) => tickets.includes(id))) { reply(false, 'incomplete'); return; }
  // Already recorded (as loaded at sign-in, or saved on this page).
  if (itsLabSubmitted(user, ITS11_PRACTICE_KEY)) { reply(true); return; }
  if (itsLabSubmitting(user, ITS11_PRACTICE_KEY)) { reply(false, 'busy'); return; }
  // lab_attempts allows many rows per lab and this lab has no
  // course_module_labs row, so the database won't refuse a second record.
  // Another course page tab in this browser may be saving right now (the
  // lock), or may already have saved (the database read): either way, no
  // second record.
  const lock = `mnt.practice-save.${user.userId}.${ITS11_PRACTICE_KEY}`;
  const held = Number(its11StorageGet(lock)) || 0;
  if (Date.now() - held < ITS11_PRACTICE_LOCK_MS) { reply(false, 'busy'); return; }
  its11StorageSet(lock, String(Date.now()));
  let saved = false;
  try {
    const existing = await its11SavedPracticeAttempt(user);
    if (existing === null) { reply(false, 'save-failed'); return; }
    if (existing) {
      user.latestLabAttemptByKey = { ...(user.latestLabAttemptByKey || {}), [ITS11_PRACTICE_KEY]: existing };
      saved = true;
    } else {
      saved = await itsSubmitLabAttempt(user, 'its-11', ITS11_PRACTICE_KEY, {
        state: 'complete', result: { source: 'mnt-practice-complete', practiceSet: 'its-11', tickets: ITS11_PRACTICE_TICKETS.slice(), parts: ITS11_PRACTICE_TICKETS.slice() },
      });
    }
  } finally {
    its11StorageRemove(lock);
  }
  if (saved && typeof markModuleLabComplete === 'function') markModuleLabComplete(user, 'it-support', 'its-11', ITS11_PRACTICE_KEY);
  reply(saved, saved ? '' : 'save-failed');
  // Another student signed in meanwhile: their page is not redrawn.
  if (!(await itsStillSignedIn(user))) return;
  its11Learn.user = user;
  if (document.querySelector('.its11-shell')) its11Learn.rerender();
}

// The student's saved Lab 3.9 record, read from the database: the attempt
// (in the shape latestLabAttemptByKey holds), false when there is none, or
// null when the read failed. A superseded or returned record doesn't count.
async function its11SavedPracticeAttempt(user) {
  if (typeof mntSupabase === 'undefined') return null;
  try {
    const { data, error } = await mntSupabase.from('lab_attempts')
      .select('completed_at, reviewed_at, redo_requested, superseded_at')
      .eq('user_id', user.userId).eq('lab_key', ITS11_PRACTICE_KEY)
      .not('completed_at', 'is', null)
      .order('completed_at', { ascending: false });
    if (error) { console.error('Lab 3.9 completion read failed', error); return null; }
    const row = Array.isArray(data) ? data.find((entry) => entry && !entry.superseded_at && entry.redo_requested !== true) : null;
    return row ? { completedAt: row.completed_at, reviewedAt: row.reviewed_at || null, redoRequested: row.redo_requested === true, supersededAt: row.superseded_at || null } : false;
  } catch (error) {
    console.error('Lab 3.9 completion read threw', error);
    return null;
  }
}

function its11OnMessage(event) {
  itsProveReceiveMessage(event, { moduleKey: 'its-11', labKey: ITS11_PROVE_KEY, onChange: its11ProveChanged });
  return Promise.all([its11ReceivePracticeCompletion(event), its11ReceiveCoachCompletion(event)]);
}

const its11Learn = HdeskLearn.register({
  moduleKey: 'its-11', moduleNumber: 3, program: 'it-support',
  keepPrefix: 'its11-player-',
  lessons: ITS11_LESSONS,
  player: ITS11_PLAYER,
  parts: ITS11_PARTS,
  flashcards: ITS11_CARDS,
  diagrams: { data: ITS11_DIAGRAMS, draw: ITS11_DIAGRAM_DRAW, words: its11DiagramWords },
  steps: ITS11_STEPS,
  objective: ITS11_OBJECTIVE,
  // Reading 5 ends the filed lesson its-11-lesson-02: its "Coming up" shows on 3.5's Done card only.
  comingUpOnLast: true,
  checks: {
    check: { data: ITS11_CHECK, saved: ['checkCompleted', 'checkCompletedAt', 'checkPicks'], passTenths: ITS11_CHECK_PASS_TENTHS },
    aplus: { data: ITS11_APLUS_CHECK, saved: ['aplusCore2CheckCompleted', 'aplusCore2CheckCompletedAt', 'aplusCore2CheckPicks'], passTenths: ITS11_CHECK_PASS_TENTHS },
  },
  prove: { labKey: ITS11_PROVE_KEY, prepLabKey: ITS11_LAB1_KEY, prepLabName: 'Lab 3.8', summary: ITS11_PROVE_SUMMARY, nextModule: 4, pendingText: 'Press Submit in the simulator when you finish the ticket.' },
  state: { id: ITS11_STATE_ID, load: its11Load, save: its11Save, get: () => its11State },
});
// A saved "done" from elsewhere (itsReadingSet) redraws Module Home.
itsReadingsRegister('its-11', () => its11Learn.user, () => its11Learn.refreshHome());

registerModuleLab({
  program: 'it-support', moduleNumber: 3, moduleKey: 'its-11',
  view: viewItsModuleThreePage, wire: wireItsModuleThreePage, onMessage: its11OnMessage,
});
