/* Module 3 (key its-11): the Learn It player's data for Lessons 3.1 to 3.5
 * (2026-12-17; 3.4 and 3.5 added 2026-12-28).
 *
 * The shared engine (it-support-learn-engine.js) draws the player: one page
 * at a time, each ending in one to three ungraded questions. Reading text is
 * never copied here: a page lists the positions of its blocks within its
 * reading (the blocks after that reading's "Reading N" heading in
 * ITS11_LESSONS). An h5 block named by `h` is the page's title. `swap` replaces
 * a block with a part and `after` follows one; `parts` adds a part to a
 * practice page that shows no block. Parts draw with the engine's shared parts
 * (its11Kit) and show every word of the blocks they cover.
 *
 * Prove It safety: no question or part here uses the Prove It ticket's people,
 * its ticket number, its device or its application. The promise check on
 * Lesson 3.1 page 2 stays (Megan, 2026-12-16).
 *
 * Saved to the account: only the reading's done date (itsReadingSet), once every
 * question is right. An unfinished reading's page and picks are also kept in
 * this browser (Sign Out clears them); interactive state is page memory only. */

const ITS11_PLAYER = {
  // Lesson 3.1: blocks after "Reading 1".
  1: [
    {
      title: 'Calm People, Plain Words (The CALM Method)', at: [0, 1, 2, 3, 4], swap: { 2: 'calm', 3: 'donts' },
      check: {
        q: 'A caller says, “My whole team can’t print before tomorrow’s review!” Which reply acknowledges the impact?',
        answer: 1,
        options: [
          ['“Please stay calm. I’m doing my best.”', 'That tells them their reaction is the problem.'],
          ['“Missing a review is stressful. I want to get your team printing again.”', 'It names what the problem is costing them.'],
          ['“Printers break all the time. It’s not a big deal.”', 'That shrinks their problem instead of hearing it.'],
        ],
      },
    },
    {
      title: 'Try the CALM Moves', at: [], parts: ['calmSorter'],
      check: {
        q: 'Which time commitment fits the CALM method?',
        answer: 2,
        options: [
          ['“I’ll have it fixed by three, I promise.”', 'You do not control when the fix lands.'],
          ['“Soon.”', 'It gives them nothing they can plan around.'],
          ['“I’ll update you by 3:00, even if the fix isn’t done.”', 'It is a promise you can keep, whatever happens.'],
        ],
      },
    },
    {
      h: 5, at: [6, 7, 8], swap: { 7: 'jargon' },
      check: {
        q: 'How would you say “The VPN session re-authenticated” in plain words?',
        answer: 0,
        options: [
          ['“Your secure link to work dropped for a moment and reconnected. It’s working now.”', 'It says what happened and that it works.'],
          ['“The VPN session was re-authenticated.”', 'That repeats the jargon in different words.'],
          ['“Nothing to worry about. That’s normal.”', 'It does not say what happened or what the user can do now.'],
        ],
      },
      more: [
        {
          q: 'Group Policy has not reached a user’s laptop yet. Which line tells them what they need to hear?',
          answer: 2,
          options: [
            ['“Group Policy is out of sync.”', 'The user never needs to know what Group Policy is.'],
            ['“Your laptop isn’t receiving its policies.”', 'It still talks about policies, which the user never needs to know about.'],
            ['“A set of company settings hasn’t reached your computer yet. I’ve sent them again.”', 'It says the effect and what you did, in everyday words.'],
          ],
        },
      ],
    },
  ],
  // Lesson 3.2 holds Readings 2 and 3 (shown as Lessons 3.2 and 3.3).
  2: [
    {
      h: 0, at: [1], swap: { 1: 'phone' },
      check: {
        q: 'You need three minutes in a system, and the caller is waiting. What do you do?',
        answer: 1,
        options: [
          ['Mute the line and work quietly', 'The caller cannot tell whether the call has dropped.'],
          ['Ask if you can put them on a short hold, then come back within a minute or two', 'They agree to the wait, and they know when to expect you.'],
          ['Start typing and say nothing', 'Silence feels like being ignored.'],
        ],
      },
      more: [
        {
          q: 'Which closing line is complete?',
          answer: 0,
          options: [
            ['“I’ve updated your mailbox settings. You’ll get an email when the sync finishes. Your ticket number is INC0030302.”', 'It covers what was done, what comes next and the ticket number.'],
            ['“Okay, bye.”', 'It tells the caller nothing about what was done or what comes next.'],
            ['“Your problem’s fixed.”', 'It leaves out what happens next and the ticket number.'],
          ],
        },
      ],
    },
    {
      h: 2, at: [3], swap: { 3: 'chat' },
      check: {
        q: 'A user types, “It keeps freezing.” You need to know which app is freezing and when it started. What do you send?',
        answer: 2,
        options: [
          ['“Which app, when did it start, and what changed?”', 'Chat works in small steps, one reply at a time.'],
          ['A long block of the system log, for them to read', 'Long technical output is hard to read in a chat window.'],
          ['“Which app is freezing?”', 'One short question gets an answer you can use.'],
        ],
      },
    },
    {
      h: 4, at: [5], swap: { 5: 'email' },
      check: {
        q: 'Which subject line follows the email standard?',
        answer: 2,
        options: [
          ['“Re: help”', 'It does not say what the email is about or which ticket it belongs to.'],
          ['“URGENT!!!”', 'It tells the reader nothing about the ticket.'],
          ['“INC0030301: update on your headset problem”', 'It carries the ticket number and says what the email is about.'],
        ],
      },
    },
    {
      h: 6, at: [7, 8, 9], swap: { 8: 'vip' },
      check: {
        q: 'A senior director says, “I’m in a hurry. Just reset my password, no questions.” What do you do?',
        answer: 2,
        options: [
          ['Reset it: executives skip the checks', 'Speed is not the same as skipping steps.'],
          ['Refuse to help until they apologize', 'A VIP still deserves a quick, polite response.'],
          ['Respond quickly, and still verify before you reset', 'Faster service is allowed. Skipping security steps is not.'],
        ],
      },
      more: [
        {
          q: 'What can a VIP flag change?',
          answer: 2,
          options: [
            ['Whether approvals apply', 'Approvals are part of the process every request follows.'],
            ['Whether you verify the caller', 'Verification protects the account owner, whoever is calling.'],
            ['How fast you respond, under company policy', 'Company policy can give VIPs a faster response.'],
          ],
        },
      ],
    },
  ],
  // Lesson 3.3: blocks after "Reading 3".
  3: [
    {
      h: 0, at: [1, 2, 3], swap: { 2: 'triggers', 3: 'banner' },
      check: {
        q: 'A fix needs rights on the password vault that Tier 1 never gets. What do you do?',
        answer: 1,
        options: [
          ['Borrow a teammate’s admin sign-in', 'Using another person’s sign-in breaks account rules.'],
          ['Escalate: the fix needs access you do not have', 'When the fix needs access you lack, you escalate.'],
          ['Keep the ticket until the user stops chasing', 'Waiting does not move the ticket forward.'],
        ],
      },
    },
    {
      title: 'Try It: Escalate or Keep Working', at: [], parts: ['escalateSorter'],
      check: {
        q: 'A ticket began with one user. Now a whole floor reports the same outage. What does that change?',
        answer: 2,
        options: [
          ['Nothing: it is still one ticket', 'More people affected is a change you cannot ignore.'],
          ['The caller’s flag changes to VIP', 'A VIP flag is about a person, not about how many people are affected.'],
          ['The impact has grown, so it may need escalating', 'Growing impact is one of the reasons to escalate.'],
        ],
      },
    },
    {
      h: 4, at: [5, 6, 7], swap: { 6: 'handoffChecklist' },
      check: {
        q: 'Which handoff note could a stranger act on?',
        answer: 1,
        options: [
          ['“Tried everything. Escalating.”', 'There is nothing in it a stranger could check or act on.'],
          ['“Reported: Odile (Billing) cannot open the shared tracker since 9:00; deadline 15:00. Tried: checked her access and found it disabled; changed nothing. Result: only Server & Identity can switch it back on. Next action: Server & Identity switches it on by 14:00; Odile knows she will hear by 14:30.”', 'It has the symptom, the evidence, why Tier 1 cannot finish, and the exact ask.'],
          ['“Odile’s tracker is broken. Please look.”', 'It does not say what you found or what you need done.'],
        ],
      },
    },
    {
      title: 'The Handoff Labels', at: [8, 9], swap: { 8: 'labels', 9: 'handoffFinder' },
      check: {
        q: 'Which part of a handoff note says why Tier 1 cannot finish the job?',
        answer: 2,
        options: [
          ['Reported', 'Reported holds the user’s symptom and the impact.'],
          ['Tried', 'Tried holds what you checked, changed and ruled out.'],
          ['Result', 'Result says where it stands and why it cannot be finished at Tier 1.'],
        ],
      },
    },
    {
      h: 10, at: [11], swap: { 11: 'keyFinding' },
      check: {
        q: 'Which is a key finding?',
        answer: 2,
        options: [
          ['“VPN not working, escalating.”', 'It does not say what you found or why it matters for the next step.'],
          ['“I rebooted, ran updates, tried two browsers and then the user got upset.”', 'It lists effort, not what matters for the next step.'],
          ['“The VPN logs show the account is disabled, so only Server & Identity can switch it back on.”', 'It says what you found and why it matters for the next step.'],
        ],
      },
    },
    {
      title: 'The KB Draft', at: [12, 13], swap: { 13: 'kbParts' },
      check: {
        q: 'Which KB draft part tells the next technician who keeps the article up to date?',
        answer: 1,
        options: [
          ['Cause', 'Cause holds what you found.'],
          ['Owner', 'Owner is who fixes it or keeps the article current.'],
          ['Result', 'Result says whether the fix worked.'],
        ],
      },
    },
    {
      h: 14, at: [15, 16, 17, 18], swap: { 16: 'noteBuilder', 17: 'shown' },
      check: {
        q: 'Which customer note follows the standard?',
        answer: 1,
        options: [
          ['“Escalated to Network Operations.”', 'It has no greeting, and its wording is internal.'],
          ['“Hi Imogen, your remote desktop link is not loading because it needs a fix from our network team. Please keep working offline for now. They will update us by 2:00, and I will message you then.”', 'It greets Imogen, says what happened, says what to do, and says what happens next.'],
          ['“Hi Imogen, we are on it.”', 'It does not say what happened or what comes next.'],
        ],
      },
      more: [
        {
          q: 'You escalate a ticket at 1:00. What does the user most need to hear?',
          answer: 2,
          options: [
            ['Nothing until the team has fixed it', 'Silence leaves the user guessing.'],
            ['That it is probably nothing serious', 'That is a guess, and the user cannot plan around it.'],
            ['Who has it now, what happens next, and when they will hear from you again', 'An honest update with a time builds more trust than silence.'],
          ],
        },
      ],
    },
    {
      h: 19, at: [20], swap: { 20: 'classes' },
      check: {
        q: 'A user asks for a standing desk. Which class is it?',
        answer: 2,
        options: [
          ['Incident', 'Nothing that used to work has stopped.'],
          ['Security incident', 'Nothing suggests an attack or a compromise.'],
          ['Service request', 'It is a request for something new.'],
        ],
      },
      more: [
        {
          q: 'After clicking an email link, a user’s screen shows a pop-up demanding gift cards. Which class is it?',
          answer: 1,
          options: [
            ['Service request', 'The user is not asking for anything new.'],
            ['Security incident', 'A possible attack or compromise goes to the SOC.'],
            ['Incident', 'Something more than a broken tool may be going on.'],
          ],
        },
      ],
    },
    {
      h: 21, at: [22, 23], swap: { 22: 'groups' },
      check: {
        q: 'The Wi-Fi access points on the third floor keep dropping. Which group owns that?',
        answer: 2,
        options: [
          ['Desktop Support (Tier 2)', 'Desktop Support handles hands-on hardware and device-wide installs.'],
          ['Facilities', 'Facilities owns power, HVAC and building access.'],
          ['Network Operations', 'Network Operations owns Wi-Fi infrastructure.'],
        ],
      },
      more: [
        {
          q: 'A Group Policy change is not reaching any laptop. Which group owns that?',
          answer: 0,
          options: [
            ['Server & Identity', 'Server & Identity owns Group Policy.'],
            ['Messaging & Collaboration', 'That group owns Exchange Online, Teams, SharePoint and licensing policy.'],
            ['Service Desk (Tier 1)', 'The desk takes the contact, but it does not own Group Policy.'],
          ],
        },
      ],
    },
  ],
  // Lesson 3.4: blocks after "Reading 4" (2026-12-28).
  4: [
    {
      title: 'Look and Sound Professional', at: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], parts: ['wordSorter'],
      warm: {
        q: 'Which label of a handoff note holds the exact ask: which team, what you need them to do, and by when?',
        answer: 0,
        options: [
          ['Next action', 'It names the team, the ask and the time.'],
          ['Tried', 'That label holds what you checked, changed and ruled out.'],
          ['Reported', 'That label holds the user’s symptom and the impact.'],
        ],
      },
      check: {
        q: 'The Service Desk’s dress code is business casual. Riley is asked to take a loaner to the boardroom, and the request says, “Board meeting today: formal dress on this floor.” What does Riley do?',
        answer: 0,
        options: [
          ['Dresses formally for the visit', 'Attire matches the place you are working in.'],
          ['Goes as is, because the work matters more than clothes', 'The customer judges the visit before the work starts.'],
          ['Asks the director to step out and meet in the hallway', 'That moves the customer to suit the technician.'],
        ],
      },
      more: [
        {
          q: 'A user asks, “Can you fix this?” Riley has never seen the error. Which reply is confident without promising?',
          answer: 2,
          options: [
            ['“No idea. This system is always breaking.”', 'It runs down the tools and gives the user nothing to hold on to.'],
            ['“Definitely. Ten minutes, tops.”', 'Nobody can know that yet.'],
            ['“This one is new to me. I know where to look, and I’ll tell you what I find.”', 'It is honest about the unknown and sure about the next step.'],
          ],
        },
        {
          q: 'Which chat reply uses proper language for a customer?',
          answer: 1,
          options: [
            ['“np, will ping u EOD”', 'Short forms and letters leave the customer guessing.'],
            ['“Thanks, Tamsin. I’ll update you by 3:00 this afternoon.”', 'Plain words, and a time.'],
            ['“Your SSO token’s TTL expired, so re-auth.”', 'Those are technical terms and letters the customer never needs.'],
          ],
        },
      ],
    },
    {
      title: 'Give the Customer Your Full Attention', at: [12, 13, 14, 15, 16, 17, 18, 19, 20], parts: ['distractionSorter'],
      check: {
        q: 'Riley promised to call a user back at 2:00. At 1:50, Riley’s current call is going to run another 20 minutes. What does Riley do?',
        answer: 1,
        options: [
          ['Calls at 2:20 and apologizes then', 'The user has already waited without knowing why.'],
          ['Sends the user a message before 2:00 with a new time', 'If you will be late, say so before the time passes.'],
          ['Skips the callback, because the user will call again if it matters', 'That breaks a promise Riley made.'],
        ],
      },
      more: [
        {
          q: 'A customer is explaining her problem at the Service Desk counter. Riley’s personal phone lights up with a text. What does Riley do?',
          answer: 0,
          options: [
            ['Leaves it, and keeps looking at the customer', 'She has Riley’s full attention.'],
            ['Glances at it and types a one-word reply', 'Texting while a customer talks tells her she comes second.'],
            ['Reads it without replying', 'Looking away is still a distraction, and she can see it.'],
          ],
        },
        {
          q: 'A caller is halfway through describing an error Riley recognizes. What does Riley do?',
          answer: 2,
          options: [
            ['Cuts in with the fix to save time', 'The rest of the story may change the answer.'],
            ['Puts the caller on hold and starts the fix', 'The caller hasn’t finished, and a hold needs their permission.'],
            ['Lets the caller finish, then confirms the details', 'Listening to the end catches what a guess would miss.'],
          ],
        },
      ],
    },
    {
      title: 'Respect the Person and Their Privacy', at: [21, 22, 23, 24, 25, 26, 27, 28, 29], swap: { 27: 'privacyFinder' },
      check: {
        q: 'A requester’s record reads “Dr. Mairead Halloran, Director of Research”. Riley has never spoken with her. How does Riley open the call?',
        answer: 1,
        options: [
          ['“Hey Mairead, it’s Riley from IT.”', 'A first name assumes a familiarity that isn’t there yet.'],
          ['“Good morning, Dr. Halloran. This is Riley from the Service Desk.”', 'Her title and last name, until she invites something else.'],
          ['“Good morning, Mrs. Halloran.”', 'That swaps the title she uses for a guess.'],
        ],
      },
      more: [
        {
          q: 'A user who works in English as a second language writes, “I do not understand your message.” Riley’s message was: “We’re out of the woods. I’ll touch base EOD.” What does Riley send?',
          answer: 2,
          options: [
            ['The same message again, in capital letters', 'Louder is not clearer.'],
            ['“Never mind, it’s all good.”', 'It still doesn’t tell the user what happened.'],
            ['“The problem is fixed. I will write to you again before 5:00 today.”', 'Plain words, with no sayings and no letters to decode.'],
          ],
        },
        {
          q: 'While clearing a stuck print queue, Riley finds a page in the tray headed “Severance Offer”. What does Riley do with it?',
          answer: 2,
          options: [
            ['Reads it to see whose it is', 'The page is private, and reading it isn’t needed.'],
            ['Drops it in the recycling bin', 'That destroys someone’s document, and anyone could pick it out.'],
            ['Turns it face down, asks who printed a page without saying what it is, and hands it over', 'The owner gets the page, and nobody else learns what it is.'],
          ],
        },
      ],
    },
  ],
  // Lesson 3.5: blocks after "Reading 5" (2026-12-28).
  5: [
    {
      title: 'Ask, Restate, Verify', at: [0, 1, 2, 3, 4, 5, 6, 7], parts: ['openClosedSorter'],
      warm: {
        q: 'Which message would a customer outside IT understand?',
        answer: 0,
        options: [
          ['“I’ll connect to your computer and check it before 5:00 today.”', 'Plain words, and a time.'],
          ['“I’ll RDP in by EOD.”', 'Those letters mean nothing to most customers.'],
          ['“Gimme a sec, I’ll take a peek.”', 'Casual slang sounds careless at work.'],
        ],
      },
      check: {
        q: 'A user says, “The shared drive is acting weird.” What is the best first question?',
        answer: 0,
        options: [
          ['“What happens when you open it?”', 'An open-ended question lets the user describe the problem.'],
          ['“Is it slow?”', 'That is a guess with a yes-or-no answer.'],
          ['“Did you change something on it?”', 'It points at the user before the facts are known.'],
        ],
      },
      more: [
        {
          q: 'After a long explanation from a user, which line restates the issue and verifies it?',
          answer: 2,
          options: [
            ['“Got it. I’ll take a look.”', 'It doesn’t show what was understood.'],
            ['“That’s a common one. It’s the cable.”', 'That jumps to a cause without checking the story.'],
            ['“So the label printer worked this morning, stopped after the paper was changed, and now prints blank labels. Do I have that right?”', 'It says the problem back and asks.'],
          ],
        },
        {
          q: 'Riley restates a problem, and the customer answers, “No. Not every file. Only the PDFs.” What just happened?',
          answer: 1,
          options: [
            ['The customer is being difficult', 'A correction is help, not trouble.'],
            ['The restatement caught a misunderstanding before Riley acted on it', 'That is what restating is for.'],
            ['Riley should not have restated the problem', 'Without it, Riley would have worked on the wrong thing.'],
          ],
        },
      ],
    },
    {
      title: 'When a Customer Is Difficult', at: [8, 9, 10, 11, 12, 13, 14], parts: ['trapSorter'],
      check: {
        q: 'A user says quietly, “I think I caused this. I unplugged something under my desk.” Which reply fits?',
        answer: 2,
        options: [
          ['“Please don’t touch the cables down there.”', 'It lectures the user for being honest.'],
          ['“You wouldn’t believe how often people do that.”', 'It makes the user one of a crowd of careless people.'],
          ['“Thanks for telling me. That helps me find it faster.”', 'It takes the fact and leaves the judgment out.'],
        ],
      },
      more: [
        {
          q: 'A user says, “This is the second laptop you people have given me that doesn’t work.” Riley set up neither one. Which reply fits?',
          answer: 0,
          options: [
            ['“Two laptops in a row is frustrating. Let’s see what this one is doing.”', 'It hears the problem and moves to the next step.'],
            ['“I didn’t set up either of them.”', 'It defends Riley and does nothing for the user.'],
            ['“The first one worked fine when it left here.”', 'It argues about the past.'],
          ],
        },
        {
          q: 'After a tense call, Riley thinks of a funny way to tell the story. Where can Riley tell it?',
          answer: 2,
          options: [
            ['In the team’s chat channel, with the name left out', 'Details can identify the person, and it mocks a customer.'],
            ['On a personal social media account, after work', 'What happens on the job stays on the job.'],
            ['Nowhere. If Riley needs advice, Riley talks to the lead in private', 'Discretion covers every customer, named or not.'],
          ],
        },
      ],
    },
    {
      title: 'Set Expectations and Close the Loop', at: [15, 16, 17, 18, 19, 20], parts: ['closingSteps'],
      check: {
        q: 'A laptop’s screen has a line of dead pixels. A repair takes five business days, with a loaner. A standard replacement laptop could be ready tomorrow. The user hasn’t said which she wants. What does Riley do?',
        answer: 2,
        options: [
          ['Books the repair, because it costs the company less', 'That makes the user’s choice for her.'],
          ['Sets up the replacement, because it is faster', 'Faster may not be what she wants.'],
          ['Lays out both, with how long each takes, and lets her choose', 'Options are offered, not decided.'],
        ],
      },
      more: [
        {
          q: 'Which closing customer note documents the service?',
          answer: 1,
          options: [
            ['“Resolved.”', 'It tells the customer nothing about what was done.'],
            ['“Hi Fenella, your monitor stand was replaced today, and the screen is back at the height you set. Nothing else on your PC changed. If it slips again, reply to this ticket (INC0030305).”', 'What was wrong, what was done, and what to do next.'],
            ['“Fixed the thing we talked about.”', 'Nobody reading it later would know what “the thing” was.'],
          ],
        },
        {
          q: 'Riley resolved a ticket on Tuesday. Which of these is a follow-up to verify satisfaction?',
          answer: 2,
          options: [
            ['The update Riley posted on Tuesday while working on it', 'That was a status update on an open ticket.'],
            ['The ticket closing by itself after five days', 'Nobody asked the customer anything.'],
            ['A short message on Thursday asking whether it is still working', 'It checks, after the fix, that the customer is satisfied.'],
          ],
        },
      ],
    },
  ],
};

/* ---------------------------------------------------- Interactive parts */

// The engine's shared parts and page memory for Module 3.
const its11Kit = () => HdeskLearn.get('its-11').kit;

// A list of a block's own items, in a styled list: infographics that add and drop no words.
const its11Items = (k, cls, items) => `<ul class="its11-info ${cls}">${items.map((item) => `<li>${k.text(item)}</li>`).join('')}</ul>`;

// Where each assignment group sits around the Service Desk hub (row, column).
const ITS11_HUB = {
  'Service Desk (Tier 1)': { row: 2, col: 2, hub: true },
  'Desktop Support (Tier 2)': { row: 2, col: 1 },
  'Network Operations': { row: 1, col: 1 },
  'Server & Identity': { row: 1, col: 2 },
  'Messaging & Collaboration': { row: 1, col: 3 },
  'Security Operations (SOC)': { row: 2, col: 3 },
  Facilities: { row: 3, col: 2 },
};

// Each takes the reading's blocks, so the text on screen is the reading's own.
const ITS11_PARTS = {
  // The four moves of block 2, in order.
  calm(blocks) {
    const k = its11Kit();
    return k.verifyFlow('The four CALM moves, in order', blocks[2].ol.map((item, i) => ({ title: `Move ${i + 1}`, text: item })));
  },
  // Block 3's three “Don’t” sentences as three chips.
  donts(blocks) {
    const k = its11Kit();
    return `<ul class="its11-chips">${blocks[3].p.split(/\s+(?=Don’t)/).map((line) => `<li>${k.text(line)}</li>`).join('')}</ul>`;
  },
  calmSorter() {
    const k = its11Kit();
    const lines = [
      ['“Take your time. I’m listening.”', 'CALM move', 'You stay steady and let them finish.'],
      ['“That wasn’t my team’s fault.”', 'Not CALM', 'That blames someone else, and CALM never blames.'],
      ['“You should have called us sooner.”', 'Not CALM', 'That blames the user, and CALM never blames.'],
      ['“I’ll tell you each step as I do it.”', 'CALM move', 'It lays out what you will do next, in plain words.'],
    ];
    return k.sorter('calm', 'Try it: is each line a CALM move? Pick one for each.', lines, [['CALM move', 'CALM move'], ['Not CALM', 'Not CALM']]);
  },
  jargon(blocks) {
    return its11Kit().explorer('jargon', blocks[7].table, 'Click each line the technician says.', 'lines');
  },
  phone(blocks) { return its11Items(its11Kit(), 'its11-phone', blocks[1].ul); },
  chat(blocks) { return its11Items(its11Kit(), 'its11-chat', blocks[3].ul); },
  email(blocks) { return its11Items(its11Kit(), 'its11-email', blocks[5].ul); },
  // Block 7 leads in; block 8 is the card's list.
  vip(blocks) { return `<div class="its11-vip">${its11Items(its11Kit(), 'its11-vip-list', blocks[8].ul)}</div>`; },
  triggers(blocks) { return its11Items(its11Kit(), 'its11-triggers', blocks[2].ul); },
  banner(blocks) { return `<p class="its11-banner">${its11Kit().text(blocks[3].p)}</p>`; },
  escalateSorter() {
    const k = its11Kit();
    const lines = [
      ['The sign-in alert shows a login from another country.', 'Escalate', 'Anything that touches security goes up.'],
      ['The KB article has one more step you have not tried.', 'Keep working', 'The approved path is not used up yet.'],
      ['The user says it is urgent, but the approved path still has steps left.', 'Keep working', 'How urgent it feels does not use up the path.'],
    ];
    return k.sorter('escalate', 'Try it: escalate now, or keep working it? Pick one for each line.', lines, [['Escalate', 'Escalate'], ['Keep working', 'Keep working']]);
  },
  handoffChecklist(blocks) {
    return its11Kit().checklist('handoff', 'Tick each thing a good handoff holds.', blocks[6].ul);
  },
  labels(blocks) {
    return its11Kit().explorer('labels', blocks[8].table, 'Click each label.', 'labels');
  },
  // Block 9's two sentences, one for each kind of ticket.
  handoffFinder(blocks) {
    const k = its11Kit();
    const sentences = blocks[9].p.split(/(?<=\.)\s+/);
    const answers = ['Warm handoff.', 'Plain reassignment.'];
    return `<div class="hdl-part"><p class="hdl-part-label">Try it: which handoff fits which ticket?</p>${k.finder('fits', ['An urgent or security ticket', 'A routine ticket'], sentences, (i) => i, (i) => answers[i])}</div>`;
  },
  keyFinding(blocks) { return `<div class="its11-callout">${its11Kit().text(blocks[11].p)}</div>`; },
  kbParts(blocks) {
    return its11Kit().explorer('kb', blocks[13].table, 'Click each Part.', 'parts');
  },
  // Block 16 leads in; block 17's four parts are the four steps.
  noteBuilder(blocks) {
    const k = its11Kit();
    return k.verifyFlow(blocks[16].p, blocks[17].ol.map((item, i) => ({ title: `Part ${i + 1}`, text: item })));
  },
  classes(blocks) {
    return its11Kit().explorer('classes', blocks[20].table, 'Click each class.', 'classes');
  },
  groups(blocks) {
    const table = blocks[22].table;
    return its11Kit().hub('groups', table.caption, table.rows.map(([name, owns]) => ({ name, owns, ...ITS11_HUB[name] })));
  },
  // A block another part on its page already shows.
  shown() {
    return '';
  },
  wordSorter() {
    const lines = [
      ['“Your mailbox hit its quota.”', 'Jargon', 'Quota is a technical term. Say the mailbox is full.'],
      ['“ETA is EOD, FYI.”', 'Acronym', 'Three sets of letters for the customer to decode.'],
      ['“No worries, I’ll sort it in a jiffy.”', 'Slang', 'Casual words sound careless at work.'],
      ['“It needs a firmware flash.”', 'Jargon', 'Say the device needs an update to its built-in software.'],
      ['“BRB.”', 'Acronym', 'Use the words: I’ll be right back.'],
    ];
    return its11Kit().sorter('words', 'Try it: which kind of word is it?', lines, [['Jargon', 'Jargon'], ['Acronym', 'Acronym'], ['Slang', 'Slang']]);
  },
  distractionSorter() {
    const lines = [
      ['Your personal phone buzzes with a group chat.', 'Distraction', 'It can wait until the customer is done.'],
      ['You type the customer’s words into the ticket while they talk.', 'Part of the Job', 'Notes are listening. Say that you are taking them.'],
      ['A coworker leans in to ask about lunch.', 'Distraction', 'That is a personal interruption.'],
      ['You scroll a social media site while a scan runs on the customer’s PC.', 'Distraction', 'You are still with the customer.'],
      ['You open the KB article for the next step.', 'Part of the Job', 'It is work on their problem. Tell them what you are doing.'],
    ];
    return its11Kit().sorter('distraction', 'Try it: distraction, or part of the job?', lines, [['Distraction', 'Distraction'], ['Part of the Job', 'Part of the Job']]);
  },
  // Block 27 is the table; each button lights the row it belongs to.
  privacyFinder(blocks) {
    return its11Kit().rowFinder(blocks, [27], 'private', 'Where is it, and what is your move?', [
      ['A salary spreadsheet is open on the screen.', 'On a computer'],
      ['A pay stub is sitting in the printer tray.', 'At a printer'],
      ['A doctor’s letter lies next to the keyboard.', 'On a desk'],
      ['The last person left tax forms in a loaner’s Downloads folder.', 'On a loaner or shared PC'],
    ]);
  },
  openClosedSorter() {
    const lines = [
      ['“What happens when you try to print?”', 'Open', 'The customer has to describe it.'],
      ['“Is the printer’s light green?”', 'Closed', 'It has a short, fixed answer.'],
      ['“Tell me what you were doing when it stopped.”', 'Open', 'It asks for the story.'],
      ['“Did it work yesterday?”', 'Closed', 'Yes or no.'],
    ];
    return its11Kit().sorter('openclosed', 'Try it: open or closed?', lines, [['Open', 'Open'], ['Closed', 'Closed']]);
  },
  trapSorter() {
    const lines = [
      ['“That’s not what happened. Our logs say otherwise.”', 'Arguing or Defensive', 'It fights the customer over who is right.'],
      ['“Everyone gets that error. It’s nothing.”', 'Dismissing', 'It shrinks a problem that matters to them.'],
      ['“You really should know not to click links like that.”', 'Judgmental', 'It lectures the person.'],
      ['“Well, nobody told us about it.”', 'Arguing or Defensive', 'It protects the desk and helps nobody.'],
    ];
    return its11Kit().sorter('traps', 'Try it: which trap is this reply?', lines, [['Arguing or Defensive', 'Arguing or Defensive'], ['Dismissing', 'Dismissing'], ['Judgmental', 'Judgmental']]);
  },
  // Each step shows its row of block 17's table.
  closingSteps(blocks) {
    const table = blocks[17].table;
    const step = (name, habit) => {
      const row = table.rows.find((cells) => cells[0] === habit);
      return { name, detail: `**${row[0]}:** ${row[1]}. Sounds like: ${row[2]}` };
    };
    return its11Kit().pipeline('closing', 'The last five minutes of a ticket', [
      step('Offer the Options', 'Offer repair or replacement options'),
      step('Agree on a Timeline', 'Set expectations and a timeline'),
      step('Do the Work or Hand It Off', 'Meet them'),
      step('Document the Service', 'Document the service'),
      step('Follow Up Later', 'Follow up later'),
    ]);
  },
};
