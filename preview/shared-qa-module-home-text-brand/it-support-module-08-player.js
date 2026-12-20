/* Module 10 (key its-08): the Learn It player's data for Lessons 10.1 to 10.3 (2026-12-17).
 *
 * The shared engine (it-support-learn-engine.js) draws the player: one page
 * at a time, each ending in one to three ungraded questions. Reading text is
 * never copied here: a page lists the positions of its blocks within its
 * reading (the blocks after that reading's "Reading N" heading in
 * ITS08_LESSONS, counted from 0). Every page title is new display text, so
 * each page has a `title`. `swap` replaces a block with one of Module 10's
 * interactive parts below; `after` follows one. They draw with the engine's
 * shared parts (its08Kit).
 *
 * Prove It safety: no question or part here uses the clock, the CMOS battery,
 * a time or date message, a certificate warning or a broken domain trust.
 * Tables 4 and 7 and the reading text about them show as written, with no
 * practice on them.
 *
 * Saved to the account: only the reading's done date (itsReadingSet), once every
 * question is right. An unfinished reading's page and picks are also kept in
 * this browser (Sign Out clears them); interactive state is page memory only. */

const ITS08_PLAYER = {
  1: [
    {
      title: 'A Guest on Their Screen', at: [0, 1, 2],
      check: {
        q: 'A user watches nervously as you start working on her screen. Which view of remote support fits this lesson?',
        answer: 1,
        options: [
          ['The PC belongs to the company, so anything on it is open', 'Think about what else is on that screen besides the fault.'],
          ['You are a guest there, and her own things are close by', 'Remote support is a privilege, often with email and files a click away.'],
          ['Once the session starts, she no longer needs to watch it', 'Remote support is meant to be seen by the person you help.'],
        ],
      },
    },
    {
      title: 'Quick Assist and Remote Support', at: [3, 4, 5, 6], swap: { 3: 'remoteCards', 4: 'shown', 5: 'shown', 6: 'shown' },
      check: {
        q: 'A lead asks who was on a user’s PC through Remote Support last week. Where do you look?',
        answer: 1,
        options: [
          ['In the user’s own list of recent files', 'That list shows their documents, not who connected.'],
          ['In the session log the tool keeps', 'It records who connected, to what, when and who allowed it.'],
          ['In the command console’s blank window', 'The console runs commands on the remote PC.'],
        ],
      },
      more: [
        {
          q: 'When may Northstar’s Remote Support connect without asking anyone first?',
          answer: 2,
          options: [
            ['To a person’s laptop, when the ticket is marked urgent', 'Urgency never replaces a person’s permission.'],
            ['To any company PC, when the user is away at lunch', 'Being away does not give permission for a person’s computer.'],
            ['To a server, kiosk or room PC, with the owner’s approval', 'Unattended access is kept for machines like these.'],
          ],
        },
      ],
    },
    {
      title: 'The Other Remote Tools', at: [7, 8, 9, 10], swap: { 10: 'toolsTable' },
      check: {
        q: 'A colleague wants to open Remote Desktop on a server to the internet so he can work from home. What do you tell him?',
        answer: 0,
        options: [
          ['RDP should never be open to the internet', 'RDP is for admins and must stay off the open internet.'],
          ['It is fine if he changes his password often', 'A password habit does not make this exposure acceptable.'],
          ['It is fine, because the server’s user can watch him', 'RDP opens a session of its own, so think about who would see it.'],
        ],
      },
      more: [
        {
          q: 'You only need a quick look at an error on a user’s screen during a Teams call. What is true of Teams screen sharing?',
          answer: 1,
          options: [
            ['It lets you take over the PC as soon as the call starts', 'Joining a call gives you no control of the PC.'],
            ['You see the screen, and have no control unless they give it', 'Sharing shows you the screen; control is the user’s choice.'],
            ['It reaches the PC even when no user is signed in to it', 'A shared screen needs a person in the call to share it.'],
          ],
        },
      ],
    },
    {
      title: 'Which Tool?', at: [11, 12, 13], swap: { 12: 'pcState' },
      check: {
        q: 'A user’s desktop shows nothing at all and will not start Windows. What do you do?',
        answer: 2,
        options: [
          ['Send a Quick Assist code and wait for them to type it', 'Think about whether that PC can accept a code.'],
          ['Send a Remote Support request to the sign-in screen', 'That screen exists only after Windows has started.'],
          ['Ask questions by phone, then send someone to the desk', 'No remote tool reaches a PC that is off or not starting.'],
        ],
      },
    },
    {
      title: 'The Four Habits, Every Session', at: [14, 15, 16, 17, 18], swap: { 15: 'habits' },
      check: {
        q: 'Halfway through a session, the fix needs the user to sign in to an app. What do you do?',
        answer: 1,
        options: [
          ['Ask them to read you the password so you can type it', 'A password is never shared with the desk.'],
          ['Ask them to type it themselves while you wait', 'The user types any sign-in that a session needs.'],
          ['Ask them to send it in the ticket chat for later', 'A password written down is still a shared password.'],
        ],
      },
      more: [
        {
          q: 'The fix works and you are ready to leave the session. What belongs in closing cleanly?',
          answer: 2,
          options: [
            ['Close the window quietly so the user can get back to work', 'The user should know what happened and when you left.'],
            ['Stay connected for an hour in case the fault comes back', 'A session stays open only while the work needs it.'],
            ['Confirm the fix, say you are leaving, end and log the times', 'That gives the user and the record a clear end.'],
          ],
        },
        {
          q: 'Why tell the user what you are opening as you work?',
          answer: 0,
          options: [
            ['It builds trust and can draw out a useful clue', 'People often add what you need when they hear what you check.'],
            ['It replaces the need to ask before connecting', 'Talking during a session does not give you permission for it.'],
            ['It lets you leave the times out of your note', 'The note still needs its record of the session.'],
          ],
        },
      ],
    },
  ],
  2: [
    {
      title: 'A Problem You’ve Never Seen', at: [0, 1, 2, 3],
      check: {
        q: 'A user reports a fault you have never seen. Which record of the start of the problem helps most?',
        answer: 0,
        options: [
          ['When it began and what changed just before', 'Timing and changes point you at a theory.'],
          ['How upset the user was when they called', 'Mood says nothing about the cause.'],
          ['Which fix worked on your last ticket', 'That was a different problem.'],
        ],
      },
    },
    {
      title: 'One Hypothesis at a Time', at: [4, 5, 6, 7, 8],
      check: {
        q: 'Your one test shows that your first idea was wrong. What comes next?',
        answer: 1,
        options: [
          ['Run the same test again until it gives a different result', 'A repeated test with no change adds nothing.'],
          ['Note the result, then pick the next most likely theory', 'The loop goes back to picking, with one idea ruled out.'],
          ['Hand the ticket on at once, because the theory failed', 'One failed idea does not use up the approved path.'],
        ],
      },
      more: [
        {
          q: 'You tried two checks and neither found the cause. What should the Tried line of your work note hold?',
          answer: 2,
          options: [
            ['Only the check that you expect to matter most', 'The next technician would repeat what you left out.'],
            ['A short line that says the usual steps were done', '“Usual steps” tells a reader nothing they can rely on.'],
            ['Each check and its result, in the order you did them', 'The list shows what is already ruled out.'],
          ],
        },
      ],
    },
    {
      title: 'When to Stop', at: [9], swap: { 9: 'stopTable' },
      check: {
        q: 'The next repair step would rebuild a folder that holds the only copy of a user’s files. What do you do?',
        answer: 1,
        options: [
          ['Run it now and tell the user about the risk afterward', 'Think about what the user loses if the step fails.'],
          ['Stop, and hand off with what is at risk', 'Carrying on would risk data, which is a reason to stop.'],
          ['Close the ticket and suggest they try it themselves', 'That leaves the same risk with someone less prepared.'],
        ],
      },
    },
    {
      title: 'Where Does the Clue Point?', at: [10, 11, 12, 13, 14],
      check: {
        q: 'A PC shows a message that the user’s password has expired. What do you rule in or out first?',
        answer: 1,
        options: [
          ['The network cabling', 'The message is not about reaching anything.'],
          ['The user’s account', 'An expired password is an account message.'],
          ['The display settings', 'A screen setting does not expire a password.'],
        ],
      },
    },
    {
      title: 'Something About the Domain', at: [15, 16],
      check: {
        q: 'On one PC, no internal name can be looked up and the domain controller does not answer a ping. Where does this point?',
        answer: 0,
        options: [
          ['At the network or DNS', 'The PC cannot reach or find the server.'],
          ['At a locked account', 'A locked account does not stop a ping.'],
          ['At a failing monitor', 'A display fault cannot block the network.'],
        ],
      },
    },
    {
      title: 'Stop, Escalate and Hand Off', at: [17, 18, 19],
      check: {
        q: 'The fix needs access you do not have, so you escalate. Which note hands it off well?',
        answer: 1,
        options: [
          ['“User still cannot work, please take this over from me”', 'It carries no evidence for the next team to use.'],
          ['“Checked A and B, both passed. Did not try C: no access”', 'The next team starts where you stopped.'],
          ['“Tried several things, none of them helped, escalating”', 'Nobody can tell which things were tried.'],
        ],
      },
    },
    {
      title: 'Commands in This Module', at: [20],
      check: {
        q: 'You want to know whether a PC can reach a server for one service. Which command fits?',
        answer: 1,
        options: [
          ['`nslookup northstar.example`', 'It looks up a name and does not try the service.'],
          ['`Test-NetConnection <host> -Port <n>`', 'It tries a connection to that one service.'],
          ['`Get-ADUser <user> -Properties …`', 'It reads an account and does not test a connection.'],
        ],
      },
    },
  ],
  3: [
    {
      title: 'Symptoms, Safety and Power', at: [0, 1, 2],
      check: {
        q: 'A user reports a hardware fault on a desktop. What is Tier 1’s part?',
        answer: 1,
        options: [
          ['Open the case and reseat the parts inside', 'Think about who is allowed inside the case.'],
          ['Make safe checks and route it with evidence', 'That gets the right team there prepared.'],
          ['Order a replacement part before looking further', 'Nothing has been confirmed yet.'],
        ],
      },
      more: [
        {
          q: 'A maker’s own diagnostic screen appears on a user’s desktop. What do you do with it?',
          answer: 0,
          options: [
            ['Get a photo of it for Desktop Support', 'The screen is evidence for the team that repairs it.'],
            ['Restart at once so the user can work', 'The screen and its code could be lost.'],
            ['Open the case to find the named part', 'Tier 1 does not go inside the case.'],
          ],
        },
      ],
    },
    {
      title: 'Power, Heat and the Board', at: [3],
      check: {
        q: 'A desktop’s fans are loud and it shuts down during heavy work. What does Tier 1 check?',
        answer: 1,
        options: [
          ['The parts inside, with the side panel taken off', 'Tier 1 does not open the case.'],
          ['Where it sits, its vents and the fan’s noise', 'These outside checks fit a heat problem.'],
          ['The display resolution and the sound output', 'Those settings do not shut a PC down.'],
        ],
      },
      more: [
        {
          q: 'Several different apps keep crashing on one PC. Where does Tier 1 look first?',
          answer: 0,
          options: [
            ['Reliability Monitor, to see the pattern', 'The evidence decides who owns the fix.'],
            ['A new power strip, to rule out the wall', 'The PC stays on, so start with its records.'],
            ['The projector’s filter and its vents', 'Those belong to a different device.'],
          ],
        },
      ],
    },
    {
      title: 'Displays and Projectors', at: [4, 5, 6, 7], swap: { 5: 'displayCards' },
      check: {
        q: 'A meeting-room projector needs its filter cleaned. Which team owns that work?',
        answer: 1,
        options: [
          ['Desktop Support', 'This is room equipment, and the page names its owner.'],
          ['The AV team', 'Projector lamps, filters and vents are theirs.'],
          ['Facilities', 'A projector’s parts are not building services.'],
        ],
      },
    },
    {
      title: 'Display Checks at a Glance', at: [8], swap: { 8: 'symptomsTable' },
      check: {
        q: 'A room display gives only a dim picture. What does Tier 1 check first?',
        answer: 1,
        options: [
          ['The laptop’s sound output device', 'Sound settings do not change brightness.'],
          ['Brightness, eco mode and lamp hours', 'These are the usual reasons for a dim picture.'],
          ['The dead-pixel test on every corner', 'Pixels that fail do not dim the whole picture.'],
        ],
      },
      more: [
        {
          q: 'A laptop sends no sound to a user’s headset, though the picture is fine. What do you check?',
          answer: 0,
          options: [
            ['Which output Windows is using', 'Sound can be going to another device.'],
            ['Which input the display is on', 'The picture is already showing.'],
            ['Which resolution is selected', 'Resolution changes the picture only.'],
          ],
        },
      ],
    },
  ],
};

/* ---------------------------------------------------- Interactive parts */

// The engine's shared parts and page memory for Module 10.
const its08Kit = () => HdeskLearn.get('its-08').kit;
const ITS08_STATES = ['Signed in', 'Stuck at sign-in', 'Off or not starting'];
const ITS08_DISPLAY_FRONTS = ['No signal', 'Cabling', 'Fuzzy picture', 'No sound', 'Colors and flicker', 'Dim image', 'Burned-out bulb', 'Shuts itself off', 'Dead pixels and burn-in'];

// Each takes the reading's blocks, so the text on screen is the reading's own.
const ITS08_PARTS = {
  // Blocks 3 to 6 of Lesson 10.1's reading: a lead-in and its list, twice.
  remoteCards(blocks) {
    const k = its08Kit();
    const card = (name, lead, list) => ({ name, front: '', back: `<p>${k.text(lead.p)}</p><ul>${list.ul.map((item) => `<li>${k.text(item)}</li>`).join('')}</ul>` });
    return k.cards('remote', [card('Quick Assist', blocks[3], blocks[4]), card('Remote Support', blocks[5], blocks[6])], 'Click to see how it works');
  },
  // Table 1: one button per tool.
  toolsTable(blocks) {
    return its08Kit().explorer('tools', blocks[10].table, 'Click each tool to see what it does and when Northstar uses it.', 'tools');
  },
  // The three bullets under "Which tool?": one button per state of the PC.
  pcState(blocks) {
    const k = its08Kit();
    const current = k.ui('pcState');
    const items = blocks[12].ul;
    return `<div class="hdl-part"><p class="hdl-part-label">Try it: what state is the PC in?</p>
      ${k.toggle('pcState', ITS08_STATES.map((name, i) => [String(i), name]), current)}
      <div class="hdl-detail" data-live="pcState" aria-live="polite">${current === undefined ? '' : `<p>${k.text(items[Number(current)])}</p>`}</div></div>`;
  },
  // The four habits, one at a time: each click shows the next whole list item.
  habits(blocks) {
    const k = its08Kit();
    const items = blocks[15].ol;
    const shown = Math.min(items.length, Math.max(1, Number(k.ui('habits', '1')) || 1));
    const more = shown < items.length;
    return `<div class="hdl-part"><p class="hdl-part-label">Walk through one session, one habit at a time.</p>
      ${items.slice(0, shown).map((item, i) => `<div class="hdl-walkstep is-right"><h3>Habit ${i + 1}</h3><p>${k.text(item)}</p></div>`).join('')}
      <p class="hdl-count" data-live="habits" aria-live="polite">${shown} of ${items.length} steps</p>
      ${more ? `<button type="button" class="hdl-continue" data-hdl-set="habits" data-value="${shown + 1}" data-k="habits-next">Habit ${shown + 1}</button>` : ''}</div>`;
  },
  // Table 3: one button per reason to stop.
  stopTable(blocks) {
    return its08Kit().explorer('stop', blocks[9].table, 'Click each reason to stop.', '');
  },
  // The nine bullets under "Displays and projectors": one card each.
  displayCards(blocks) {
    const k = its08Kit();
    return k.cards('display', blocks[5].ul.map((item, i) => ({ name: ITS08_DISPLAY_FRONTS[i], front: '', back: `<p>${k.text(item)}</p>` })), 'Click to see what to do');
  },
  // Table 6: one button per symptom.
  symptomsTable(blocks) {
    return its08Kit().explorer('symptoms', blocks[8].table, 'Click each symptom to see the likely cause and your checks.', 'symptoms');
  },
  // A block another part on its page already shows.
  shown() {
    return '';
  },
};
