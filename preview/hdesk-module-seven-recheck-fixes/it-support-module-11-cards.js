/* Module 3 (key its-11): the flashcard deck, 13 sets and 98 cards (2026-12-28).
 *
 * The shared viewer in it-support-learn-engine.js draws it; how a module
 * registers a deck is in docs/HDESK_LEARN_ENGINE.md, "Flashcards". Cards are
 * optional study: not graded, and nothing is saved on the server.
 *
 * A card's id is its set and number (s07-3). Ids are never changed or reused:
 * the student's Got It marks are kept under them. `lesson` is the step number
 * the student sees. `exam` is CompTIA's name, where it differs from `front`.
 * When a lesson fact changes, its card changes in the same pull request. */

const ITS11_CARDS = (() => {
  // [id, title, lesson, cards: [front, back, exam]]
  const sets = [
    ['s01', 'The CALM Method', '3.1', [
      ['CALM', 'Four moves for a stressed caller: calm your voice, acknowledge the impact, lay out what’s next, make a time commitment you can keep.'],
      ['C', 'Calm your own voice and let them finish.'],
      ['A', 'Acknowledge the impact: “You’ve got a client waiting; that’s stressful.”'],
      ['L', 'Lay out what you’ll do next in plain words.'],
      ['M', 'Make a time commitment you can keep, then keep it.'],
      ['Three things CALM never does', 'Argue. Blame anyone. Promise a fix time you don’t control.'],
    ]],
    ['s02', 'Plain Words', '3.1', [
      ['Translate jargon', 'The user hears the effect, not the cause.'],
      ['“Your DHCP lease failed and you got an APIPA address.”', '“Your computer didn’t get its network address, so it couldn’t reach anything. I’ve fixed that.”'],
      ['“The print spooler hung.”', '“The part of Windows that sends jobs to the printer got stuck. I’ve restarted it.”'],
      ['“Your account hit the lockout threshold.”', '“Too many wrong passwords locked your account for safety. It’s unlocked now.”'],
      ['“I’m escalating to Tier 2.”', '“I’m bringing in our specialist team, who can do the next step.”'],
    ]],
    ['s03', 'Phone, Chat and Email', '3.2', [
      ['Phone greeting', 'Your name and the desk: “Northstar Service Desk, this is Riley.”'],
      ['The first thing to get on a call', 'The caller’s name and callback number.'],
      ['Before a hold', 'Ask first. Come back within a minute or two.'],
      ['Before you hang up', 'Summarize: what was done, what happens next, and the ticket number.'],
      ['Chat: the first reply', 'Reply quickly, even if only “Checking now”.'],
      ['Chat: questions and output', 'One question per message. Don’t paste long technical output.'],
      ['Email subject', 'Clear, with the ticket number.'],
      ['Email body', 'A greeting, short paragraphs, the next step and when you’ll update.'],
      ['VIP flag', 'A faster response, the same process. Verification, consent and approvals still apply.'],
    ]],
    ['s04', 'When to Escalate', '3.3', [
      ['Escalate: access', 'The fix needs access or authority you don’t have.'],
      ['Escalate: the path', 'The approved troubleshooting path is exhausted.'],
      ['Escalate: security', 'The issue touches security or a high-risk system.'],
      ['Escalate: impact', 'The impact has grown: more users, or a critical service.'],
      ['Escalate: the SLA', 'The SLA is at real risk and someone else can meet it.'],
      ['Escalating and failing', 'Escalating isn’t failing. Holding a ticket you can’t move is.'],
    ]],
    ['s05', 'The Handoff', '3.3', [
      ['A good handoff', 'A work note a stranger can act on.'],
      ['Reported (in a handoff)', 'The symptom in the user’s words, and the impact: who is affected and any deadline.'],
      ['Tried (in a handoff)', 'What you checked and found, with evidence. What you changed. What you ruled out.'],
      ['Result (in a handoff)', 'Where it stands now, and why it can’t be finished at Tier 1.'],
      ['Next action (in a handoff)', 'The exact ask: which team, what you need them to do, by when, and when the user will hear back.'],
      ['Warm handoff', 'A call or chat to the next team, plus the note. For urgent and security tickets.'],
      ['Plain reassignment', 'For routine tickets: reassign with the note.'],
      ['Key finding', 'One or two sentences: what you found and why it matters for the next step.'],
    ]],
    ['s06', 'KB Drafts, Customer Notes and Ticket Classes', '3.3', [
      ['KB draft: the five parts', 'Symptom, cause, fix or workaround, result, owner.'],
      ['KB draft: Owner', 'Who fixes it or keeps the article current.'],
      ['Customer note: the four parts', 'Greet the customer by name. State what happened, in plain words. State what they need to do, if anything. Tell them what happens next.', 'documentation on the services provided'],
      ['When you escalate, tell the user', 'Who has it, what happens next, and when they’ll hear again.'],
      ['An honest update', '“Still working on it; next update by 3:00” builds more trust than silence.'],
      ['Incident', 'Something that used to work and now doesn’t.'],
      ['Service request', 'A request for something new.'],
      ['Security incident', 'A possible attack or compromise. It goes to the SOC.'],
    ]],
    ['s07', 'Who Owns What', '3.3', [
      ['Service Desk (Tier 1)', 'Intake, triage, password/unlock, known fixes, user communication.'],
      ['Desktop Support (Tier 2)', 'Hands-on hardware, imaging, device-wide software installs, complex endpoint issues.'],
      ['Network Operations', 'Switches, Wi-Fi infrastructure, firewalls, VPN concentrators, ISP circuits.'],
      ['Server & Identity', 'Servers, AD design, Group Policy, DNS/DHCP servers.'],
      ['Messaging & Collaboration', 'Exchange Online, Teams, SharePoint, M365 licensing policy.'],
      ['Security Operations (SOC)', 'Phishing, malware, suspicious sign-ins, any suspected compromise.'],
      ['Facilities', 'Power, HVAC, building access.'],
    ]],
    ['s08', 'Look and Sound Professional', '3.4', [
      ['Business casual', 'Neat and clean, with no suit. It is the Northstar Service Desk’s dress code.'],
      ['Formal', 'A suit, or a jacket with dress trousers or a skirt, and dress shoes.'],
      ['Which attire to wear', 'Match the environment. If you can’t ask, dress one step up.'],
      ['Jargon', 'A technical term. With a customer, use plain words.'],
      ['Acronym', 'Letters that stand for words. Use the words.'],
      ['Slang', 'Casual words, such as “my bad” or “gimme a sec”.'],
      ['“When applicable”', 'Plain words with customers. With another technician, technical terms save time.'],
      ['Positive attitude', 'Talk about what you can do. Never run down the company, its tools or a coworker.'],
      ['Project confidence', 'Be sure of your next step, not of the fix: “I know where to look, and I’ll tell you what I find.”'],
    ]],
    ['s09', 'Full Attention', '3.4', [
      ['Active listening', 'Showing the customer you are following, not only staying quiet.'],
      ['Let them finish', 'Hold your answer until they stop, even when you already know it.', 'avoid interrupting the customer'],
      ['Taking notes while a customer talks', 'Write their words into the ticket, and say that you are doing it.'],
      ['Be on time', 'An appointment, a promised callback and a promised update are all times you set. Keep them.'],
      ['If you will be late', 'Contact the customer before the time. Give a new time. Apologize once.'],
      ['Personal calls', 'Phone silent and out of sight before you start. Let it go to voicemail.'],
      ['Texting and social media sites', 'Not while you are with a customer, even while you both wait on a progress bar.'],
      ['Personal interruptions', 'A coworker’s chat or a side conversation: “I’m with a customer. I’ll find you after.”'],
    ]],
    ['s10', 'Respect and Privacy', '3.4', [
      ['Being culturally sensitive', 'Ask the person in front of you, and follow their lead. Never guess what a group of people is like.'],
      ['A name you have not said before', 'Ask: “Am I saying your name right?” Spell it the way they do.'],
      ['Title', 'It goes before a name: Dr., Professor, Judge, Captain. Use it with the last name until they invite you to do otherwise.'],
      ['Designation', 'Letters after a name that show a degree or a professional qualification: PhD, MD, CPA.'],
      ['English is their second language', 'Short sentences and plain words. Slow down a little. Never louder, and no slang or sayings.'],
      ['A holiday, a day of rest, a prayer or fasting time', 'Offer another time, with no comment.'],
      ['Private things on a computer', 'Ask the customer to close or save what is open. Open only what the ticket needs.'],
      ['Private things on a desk', 'Don’t read them or move them. Ask the customer to clear the space you need.', 'desktop'],
      ['A private page at a printer', 'Don’t read it. Turn it face down, ask who printed a page without saying what it is, and hand it over.'],
      ['Files on a loaner or shared PC', 'Save work to a network or cloud folder, not to the loaner. Loaners are wiped when they come back.'],
    ]],
    ['s11', 'Ask, Restate, Verify', '3.5', [
      ['Open-ended question', 'It can’t be answered with yes or no. The customer tells the story in their words.'],
      ['Closed question', 'A short, fixed answer. It pins down one fact.'],
      ['Restate the issue', 'Say the problem back in your words.'],
      ['Question to verify understanding', '“Do I have that right?” Then wait for the answer.'],
      ['The order of the clarifying moves', 'Start open, narrow with focused questions, restate, verify.'],
      ['The customer corrects your restatement', 'The move worked: you found the misunderstanding before you acted on it.'],
      ['Two kinds of question to avoid', 'Leading (“You didn’t restart it, did you?”) and blaming (“What did you do to it?”).'],
    ]],
    ['s12', 'Difficult Customers and Discretion', '3.5', [
      ['Arguing or being defensive', '“We didn’t break anything.” Say instead: “Let’s find out what happened.”'],
      ['Dismissing the issue', '“That’s nothing. It happens all the time.” Say instead: “I can see why that’s stopping you.”'],
      ['Being judgmental', '“You really shouldn’t have done that.” Say instead: “Thanks for telling me.”'],
      ['A loud customer needs', 'To be heard first.'],
      ['A quiet, let-down customer needs', 'Facts, and one promise you will keep.'],
      ['Discretion', 'What you see and hear on the job stays on the job: not in team chat, at lunch or on social media sites.'],
      ['A work note never holds', 'Your opinion of the person. It holds what happened and what you did.'],
    ]],
    ['s13', 'Finish the Job', '3.5', [
      ['Set expectations and a timeline', 'Say what happens next, who does it and when the customer hears from you.'],
      ['Meet expectations', 'Do it by the time you gave. If it will slip, say so before the time.'],
      ['Communicate status', 'Update on time, even with no news.'],
      ['Offer repair or replacement options', 'Lay out each way forward: how long it takes, what the customer keeps or loses, what needs approval. The customer chooses.'],
      ['Two rules for options', 'Never choose for the customer to save yourself time. Never offer what needs an approval you don’t have.'],
      ['Document the service', 'A record the customer can read: what was wrong, what you did, what changed, and what to do if it comes back.'],
      ['Follow up later', 'A day or two after the fix, ask whether it is still working.', 'follow up at a later date to verify satisfaction'],
      ['Update or follow-up?', 'An update happens while the ticket is open. A follow-up happens after the work is done.'],
    ]],
  ];
  return {
    sets: sets.map(([id, title, lesson]) => ({ id, title, lesson })),
    cards: sets.flatMap(([set, , lesson, list]) => list.map(([front, back, exam], i) => Object.assign({ id: `${set}-${i + 1}`, set, lesson, front, back }, exam ? { exam } : {}))),
  };
})();
