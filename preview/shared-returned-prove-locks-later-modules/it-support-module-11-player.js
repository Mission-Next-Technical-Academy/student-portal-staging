/* Module 3 (key its-11): the Learn It player's data for Lessons 3.1 to 3.3 (2026-12-17).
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
};
