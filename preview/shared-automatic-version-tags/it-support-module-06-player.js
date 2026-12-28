/* Module 8 (key its-06): the Learn It player's data for Lessons 8.1 to 8.4 (2026-12-17).
 *
 * The shared engine (it-support-learn-engine.js) draws the player: one page
 * at a time, each ending in one to three ungraded questions. Reading text is
 * never copied here: a page lists the positions of its blocks within its
 * reading (the blocks after that reading's "Reading N" heading in
 * ITS06_ENGINE_LESSONS). `title` names the page. `parts` adds Module 8's own
 * interactive parts below: `swap` replaces a block, `after` follows one. They
 * draw with the engine's shared parts (its06Kit).
 *
 * Prove It safety: Table 1, the account-status diagram and the expired-account
 * text show as written. No question or part here is about an expired account
 * (its end date, its sponsor, or extending it); the card sort is the lesson's
 * own, kept as it was.
 *
 * Saved to the account: only the reading's done date (itsReadingSet), once every
 * question is right. An unfinished reading's page and picks are also kept in
 * this browser (Sign Out clears them); interactive state is page memory only.
 * The card sort keeps its own saved "complete" (cardSortCompleted). */

const ITS06_PLAYER = {
  1: [
    {
      title: 'Four States That Look Alike', at: [0, 1, 2],
      check: {
        q: 'Nadine signs in to one PC with an account that exists only on that machine. What kind of account is it?',
        answer: 0,
        options: [
          ['A local account', 'It lives on that one machine, not in Active Directory.'],
          ['A domain account', 'Think about which computers that kind of account works on.'],
          ['A shared mailbox', 'A mailbox holds email. The question is about signing in to a PC.'],
        ],
      },
    },
    {
      title: 'Locked Out and Disabled', at: [3, 4, 5], swap: { 4: 'lockout' },
      check: {
        q: 'Lockout details point to a scheduled task on a server as the source of a repeat lockout. What do you do?',
        answer: 1,
        options: [
          ['Edit the task so it uses the new password', 'Changing something that runs on a server is outside what Tier 1 fixes here.'],
          ['Escalate to Tier 2 with what you found', 'A server, service or scheduled task is Tier 2’s to fix.'],
          ['Unlock the account every time it locks', 'The old password keeps arriving, so it locks again.'],
        ],
      },
      more: [
        {
          q: 'An account is disabled. The history shows a leave of absence and HR’s record that the person is back today. What does that allow?',
          answer: 2,
          options: [
            ['Nothing, because a disabled account stays off', 'Some disabled accounts can come back. Read what the history and HR say.'],
            ['Unlocking it, then asking HR afterwards', 'Unlocking deals with wrong passwords, not with an account someone turned off.'],
            ['Enabling it against that HR record', 'A return-to-work record from HR supports the enable.'],
          ],
        },
      ],
    },
    {
      title: 'Account Expired and Password Expired', at: [6, 7, 8, 9, 10], swap: { 9: 'password' },
      check: {
        q: 'A user’s password expired, they forgot the old one, and they never set up self-service reset. After you verify them, what applies?',
        answer: 1,
        options: [
          ['Email them a temporary password to use', 'A password is never typed or sent anywhere.'],
          ['Reset it under KB-0104, with a change at next logon', 'The one-time password is read on the call, and the user then chooses their own.'],
          ['Tell them to keep trying at the sign-in screen', 'The prompt asks for the old password, which they don’t have.'],
        ],
      },
    },
    {
      title: 'The Habit and How Strong the Check Must Be', at: [11, 12, 13], swap: { 12: 'habit' },
      check: {
        q: 'You have verified the caller and confirmed the request is approved. You notice another setting you could tidy on their account. What does the habit say?',
        answer: 2,
        options: [
          ['Change it now while the account is open', 'The approval covers one request.'],
          ['Change it and leave it out of the notes', 'Every action is written down, and this one wasn’t asked for.'],
          ['Do only what was asked', 'Then check it worked and write it down.'],
        ],
      },
      more: [
        {
          q: 'What does the check for a simple unlock use?',
          answer: 0,
          options: [
            ['A callback to the directory number and the employee ID', 'Both are needed, and the number comes from the directory.'],
            ['The caller’s name, department and manager’s name', 'Anyone can learn these.'],
            ['A reply from whatever number the caller gives you', 'A number the caller supplies proves nothing about who they are.'],
          ],
        },
      ],
    },
    {
      // The card sort is the lesson's own, kept as it was. It does not lock Next.
      title: 'Read, Then Act', at: [14, 15], swap: { 15: 'cardsort' },
      check: {
        q: 'Following the diagram, what comes between verifying the person and choosing a branch?',
        answer: 1,
        options: [
          ['Reset the account’s password', 'That is one possible action, and you don’t yet know which applies.'],
          ['Read the account’s status', 'The status decides which branch you take.'],
          ['Write up the whole ticket', 'The write-up records what was done, so it comes later.'],
        ],
      },
    },
  ],
  2: [
    {
      title: 'Groups Grant Access', at: [0, 1, 2], after: { 0: 'groups' },
      check: {
        q: 'Nikhil was added to a group an hour ago and has stayed signed in all day. What should he do to get the new access?',
        answer: 2,
        options: [
          ['Restart the app that opens the folder', 'The app keeps using the groups from his current sign-in.'],
          ['Wait for Entra Connect to run again', 'That copies accounts to the cloud. It doesn’t refresh a Windows sign-in.'],
          ['Sign out of Windows and sign back in', 'Windows reads his groups at sign-in.'],
        ],
      },
      more: [
        {
          q: 'Whose approval does a change to a group need?',
          answer: 0,
          options: [
            ['The resource owner’s', 'The person responsible for what the group opens decides who gets in.'],
            ['The user’s own', 'The person asking can’t approve their own access.'],
            ['A teammate who already has access', 'Having access doesn’t give someone the right to grant it.'],
          ],
        },
      ],
    },
    {
      title: 'Joiners, Movers and Leavers', at: [3, 4, 5], swap: { 5: 'events' },
      check: {
        q: 'Mireille joins Northstar on Monday. Which access does she get?',
        answer: 1,
        options: [
          ['A copy of a long-serving teammate’s groups', 'A teammate may hold extra access from earlier work.'],
          ['The groups for her role', 'Least privilege: only what the job needs.'],
          ['Every group in her department', 'Some of those serve jobs she doesn’t do.'],
        ],
      },
      more: [
        {
          q: 'Who decides what happens to a leaver’s account?',
          answer: 2,
          options: [
            ['The leaver’s closest teammate', 'A teammate has no authority over an account.'],
            ['Tier 1, when the calls stop', 'Silence doesn’t tell you someone has left.'],
            ['HR', 'Disabling is a decision, and it is not reversed without HR.'],
          ],
        },
      ],
    },
    {
      title: 'The License Group and Distribution Lists', at: [6, 7, 8, 9],
      check: {
        q: 'Norbert moves from Sales to Finance, and a cleanup removes him from GG-M365-E3-License. What will he notice?',
        answer: 0,
        options: [
          ['Outlook and Teams stop working', 'The group gives him the license, so losing it stops them.'],
          ['Only the old Sales folders close', 'This group isn’t tied to a department’s folders.'],
          ['Nothing until his password expires', 'License changes don’t wait for a password change.'],
        ],
      },
    },
  ],
  3: [
    {
      title: 'One Identity, Two Places', at: [0, 1, 2, 3],
      check: {
        q: 'An on-site password change was made a few minutes ago. About how long does it take to reach the cloud?',
        answer: 1,
        options: [
          ['About 30 minutes', 'That is the timing for something else that Entra Connect copies.'],
          ['About 2 minutes', 'Password changes travel faster than the regular copy.'],
          ['Not until the next sign-in on site', 'Entra Connect sends it without waiting for a sign-in.'],
        ],
      },
    },
    {
      title: 'Two Consoles, Licenses and Service Health', at: [4, 5, 6, 7], after: { 5: 'consoles' },
      check: {
        q: 'Teams fails for several people, and Service health shows a Microsoft advisory for Teams. What do you do?',
        answer: 2,
        options: [
          ['Reinstall Teams on each person’s PC', 'A local change can’t fix a problem at Microsoft’s end.'],
          ['Remove and re-add each person’s license', 'Their accounts are not the cause.'],
          ['Tell the users and leave their accounts alone', 'The advisory means the fault is with the service.'],
        ],
      },
      more: [
        {
          q: 'What turns on Outlook, Teams and the Office apps for a user?',
          answer: 0,
          options: [
            ['A Microsoft 365 license', 'Without it, an app can report that there is no license or fail to load.'],
            ['An MFA registration', 'That protects the sign-in. It turns no apps on.'],
            ['A distribution list', 'A list copies mail to its members and nothing more.'],
          ],
        },
      ],
    },
    {
      title: 'MFA and a Replaced Phone', at: [8, 9, 10, 11, 12], swap: { 10: 'mfa' },
      check: {
        q: 'A sign-in log says “user did not respond to notification”. What does this tell you?',
        answer: 1,
        options: [
          ['The method is gone and must be registered again', 'The prompt was sent to something. Think about who didn’t see it.'],
          ['Prompts reach the app but aren’t being seen', 'So there is nothing to reset yet.'],
          ['The password is wrong', 'This message is about the second check, not the password.'],
        ],
      },
    },
    {
      title: 'Sign-in Logs and Shared Mailboxes', at: [13, 14, 15, 16], after: { 13: 'signin' },
      check: {
        q: 'A colleague asks you to add them to a shared mailbox. What must you have before you change it?',
        answer: 0,
        options: [
          ['The mailbox owner’s approval', 'Mailbox and list changes need the owner to agree.'],
          ['The colleague’s own request', 'The person asking can’t approve their own access.'],
          ['A spare Microsoft 365 license', 'A shared mailbox needs no license of its own.'],
        ],
      },
      more: [
        {
          q: 'You add someone to a shared mailbox, and it isn’t in their Outlook ten minutes later. What is the best next step?',
          answer: 2,
          options: [
            ['Give them the password of the mailbox’s owner to use', 'Nobody is given another person’s password to reach a mailbox.'],
            ['Remove them and add them again right away', 'Starting over restarts the wait.'],
            ['Explain it can take up to an hour, then check again', 'Mailbox changes are not instant.'],
          ],
        },
      ],
    },
    {
      title: 'Four Objects That Sound Alike', at: [17], swap: { 17: 'objects' },
      check: {
        q: 'The Finance team wants one place with a shared inbox, calendar, files and a team. Which object fits?',
        answer: 1,
        options: [
          ['Distribution list', 'It only copies mail to inboxes.'],
          ['Microsoft 365 group', 'It brings all four together.'],
          ['Security group', 'It grants access and holds no inbox or calendar.'],
        ],
      },
    },
  ],
  4: [
    {
      title: 'How a Phone Connects', at: [0, 1], swap: { 1: 'connections' },
      check: {
        q: 'A user turns on airplane mode. What happens to the phone’s connections listed in this lesson?',
        answer: 1,
        options: [
          ['Only cellular data turns off', 'This setting covers more than the carrier connection.'],
          ['They all turn off', 'Airplane mode switches off the lot.'],
          ['Only Wi-Fi turns off', 'This setting covers more than the local network.'],
        ],
      },
      more: [
        {
          q: 'A user’s laptop has no network at a client site, and their phone has a good cellular signal. What can help?',
          answer: 0,
          options: [
            ['Turning on the phone’s hotspot', 'It shares the phone’s cellular data with the laptop.'],
            ['Turning on location services', 'That finds where the phone is. It gives the laptop no connection.'],
            ['Moving the eSIM to another phone', 'That changes which phone has the plan, not the laptop’s connection.'],
          ],
        },
      ],
    },
    {
      title: 'Company Phone or Personal Phone', at: [2, 3], swap: { 3: 'managed' },
      check: {
        q: 'Which statement about a personal phone used for work is right?',
        answer: 2,
        options: [
          ['A wipe removes everything on it', 'The company’s reach on a personal phone is narrower.'],
          ['It is enrolled in Intune like any company phone', 'Personal phones are handled a different way.'],
          ['Only the work apps are managed', 'App protection leaves the rest of the phone to its owner.'],
        ],
      },
    },
    {
      title: 'Compliance, Sync and Data Caps', at: [4, 5, 6],
      check: {
        q: 'A company phone has just become not compliant. Where is the fix made?',
        answer: 0,
        options: [
          ['On the phone itself', 'Install what is missing, then check status in Company Portal.'],
          ['In the policy, by taking the user out', 'A user is never removed from the policy to get them working.'],
          ['On the user’s laptop', 'The rule is failed by the phone, not the laptop.'],
        ],
      },
      more: [
        {
          q: 'Why would a large upload be set to Wi-Fi only?',
          answer: 1,
          options: [
            ['Uploads over cellular skip the compliance check', 'Compliance is about the phone’s state, not how files travel.'],
            ['The plan limits cellular data each month', 'A data cap is used up quickly by big files.'],
            ['OneDrive can’t sync without Wi-Fi', 'Sync can use cellular data too. That is the concern.'],
          ],
        },
      ],
    },
    {
      title: 'Side by Side', at: [7, 8], swap: { 7: 'sides' },
      check: {
        q: 'A company phone is lost, and the company wipes it. What is erased?',
        answer: 2,
        options: [
          ['Only the work apps’ data', 'Think about who manages this kind of phone, and how much of it.'],
          ['Only the saved Wi-Fi profiles', 'A wipe of this kind goes further than settings.'],
          ['The whole phone', 'The company manages the whole device.'],
        ],
      },
    },
    {
      title: 'Phone Connections and Missing Work Mail', at: [9, 10], swap: { 10: 'order' },
      check: {
        q: 'A phone’s location is rough inside a large building. Which kind of location uses nearby towers?',
        answer: 0,
        options: [
          ['Cellular location', 'It uses towers, is rougher, and works indoors.'],
          ['GPS positioning', 'It uses a different source. Look at what sits overhead.'],
          ['Bluetooth pairing', 'It pairs devices such as headsets and car kits.'],
        ],
      },
    },
  ],
};

/* ---------------------------------------------------- Interactive parts */

// The engine's shared parts and page memory for Module 8.
const its06Kit = () => HdeskLearn.get('its-06').kit;
// A table cell with its **bold** marks removed, for the parts that draw a cell as plain text.
const its06Plain = (cell) => String(cell).replace(/\*\*/g, '');

// Each takes the reading's blocks, so the text on screen is the reading's own.
const ITS06_PARTS = {
  // Lesson 8.1, page 2: the lockout bullets open in order, one per click.
  lockout(blocks) {
    const k = its06Kit();
    const items = blocks[4].ul;
    const shown = Math.min(items.length, Math.max(1, Number(k.ui('lockout', '1')) || 1));
    const more = shown < items.length;
    return `<div class="hdl-part"><p class="hdl-part-label">Step through a lockout.</p>
      <ol class="hdl-lines">${items.slice(0, shown).map((item) => `<li>${k.text(item)}</li>`).join('')}</ol>
      <p class="hdl-count" data-live="lockout" aria-live="polite">${shown} of ${items.length}</p>
      ${more ? `<button type="button" class="hdl-continue" data-hdl-set="lockout" data-value="${shown + 1}" data-k="lockout-next">Show Step ${shown + 1}</button>` : ''}</div>`;
  },
  // Lesson 8.1, page 3: the four ways a password expiry is fixed, in order.
  password(blocks) {
    const k = its06Kit();
    const names = ['Change it at sign-in', 'Self-service reset', 'Reset under KB-0104', 'Register for self-service'];
    return k.pipeline('password', 'Fix an expired password, in order.', blocks[9].ul.map((item, i) => ({ name: names[i], detail: item })));
  },
  // Lesson 8.1, page 4: the five steps of the habit, in order.
  habit(blocks) {
    const k = its06Kit();
    const names = ['Verify', 'Approved?', 'Do only what was asked', 'Check it worked', 'Write it down'];
    return k.pipeline('habit', 'The same habit, every time.', blocks[12].ol.map((item, i) => ({ name: names[i], detail: item })));
  },
  // Lesson 8.1, page 5: the account-status card sort, as it was (its own save).
  cardsort() {
    return its06CardSort();
  },
  // Lesson 8.2, page 1: block 2's sentence stays above; the four things groups give sit around "Groups".
  groups() {
    const k = its06Kit();
    return k.hub('groups', 'Groups sit at the center. Pick a spoke.', [
      { name: 'Folders', owns: 'Access to folders comes through groups, not through settings on the account.', row: 1, col: 2 },
      { name: 'Apps', owns: 'Access to apps comes through groups, not through settings on the account.', row: 2, col: 1 },
      { name: 'Groups', owns: 'Folders, apps, mailboxes and the Microsoft 365 license.', row: 2, col: 2, hub: true },
      { name: 'Mailboxes', owns: 'Access to mailboxes comes through groups, not through settings on the account.', row: 2, col: 3 },
      { name: 'Microsoft 365 license', owns: 'The license comes through a group too (see page 3).', row: 3, col: 2 },
    ]);
  },
  // Lesson 8.2, page 2: Table 3 as a picker, one event at a time.
  events(blocks) {
    const k = its06Kit();
    const table = blocks[5].table;
    const current = k.ui('events');
    const row = current === undefined ? null : table.rows[Number(current)];
    const options = table.rows.map((cells, i) => [String(i), its06Plain(cells[0])]);
    return `<div class="hdl-part"><p class="hdl-part-label">${esc(table.caption)}. Pick an event.</p>
      ${k.toggle('events', options, current)}
      <div class="hdl-detail" data-live="events" aria-live="polite">${row ? `<strong>${esc(its06Plain(row[0]))}</strong>${row.slice(1).map((cell, i) => `<p><b>${esc(table.head[i + 1])}:</b> ${k.text(cell)}</p>`).join('')}` : ''}</div></div>`;
  },
  // Lesson 8.3, page 2: which admin center? (block 7's two bullets stay above)
  consoles() {
    const k = its06Kit();
    const lines = [
      ['Add a license to a user', 'm365', 'The Microsoft 365 admin center has users and their licenses.'],
      ['Read a user’s sign-in log', 'entra', 'The Entra admin center has sign-in logs.'],
      ['Look for an outage notice from Microsoft', 'm365', 'Service health is in the Microsoft 365 admin center.'],
      ['Check a user’s self-service reset registration', 'entra', 'The Entra admin center has that registration.'],
      ['Change a distribution list', 'm365', 'Distribution lists are in the Microsoft 365 admin center.'],
    ];
    const choices = [['m365', 'Microsoft 365'], ['entra', 'Entra']];
    return `<div class="hdl-part"><p class="hdl-part-label">Try it: which admin center?</p>${lines.map(([line, answer, right], i) => {
      const picked = k.ui(`consoles${i}`);
      const verdict = picked === undefined ? '' : picked === answer ? `<strong>Right.</strong> ${esc(right)}` : '<strong>Not quite.</strong> Read the two bullets above again.';
      return `<div class="hdl-sortline"><p>${esc(line)}</p>${k.toggle(`consoles${i}`, choices, picked)}
        <p class="hdl-verdict" data-live="consoles${i}" aria-live="polite">${verdict}</p></div>`;
    }).join('')}</div>`;
  },
  // Lesson 8.3, page 3: the two steps of a re-registration. Step 1 is its menu path, one chip a stop.
  mfa(blocks) {
    const k = its06Kit();
    const [first, second] = blocks[10].ol;
    const current = k.ui('mfa-current');
    const found = k.seen('mfa');
    const steps = [['Find the setting', first], ['On the new phone', second]];
    const detail = current === undefined ? ''
      : current === '0'
        ? `<strong>${esc(steps[0][0])}</strong><p class="its06-path">${first.split(' › ').map((stop) => `<span class="its06-chip">${k.text(stop)}</span>`).join('<span aria-hidden="true"> › </span>')}</p>`
        : `<strong>${esc(steps[1][0])}</strong><p>${k.text(second)}</p>`;
    return `<div class="hdl-part"><p class="hdl-part-label">Re-register the MFA, in two steps.</p>
      <ol class="hdl-pipeline">${steps.map(([name], i) => `<li>${k.button('add', 'mfa', i, current === String(i), `hdl-pipe${found.includes(String(i)) ? ' is-seen' : ''}`, `<span class="hdl-pipe-num" aria-hidden="true">${found.includes(String(i)) ? '<i class="ri-check-line"></i>' : i + 1}</span><span>${esc(name)}</span>`)}</li>`).join('')}</ol>
      <div class="hdl-detail" data-live="mfa" aria-live="polite">${detail}</div>
      <p class="hdl-count">${found.length} of ${steps.length} steps explored</p></div>`;
  },
  // Lesson 8.3, page 4: one sign-in row, and the four things it tells you.
  signin() {
    const k = its06Kit();
    const parts = [['09:14', 'when'], ['Outlook', 'which app'], ['Office network', 'where from'], ['Failure: wrong password', 'whether it worked or why it didn’t']];
    const current = k.ui('signin');
    const lit = current === undefined ? -1 : Number(current);
    return `<div class="hdl-part"><p class="hdl-part-label">Try it: what does each part of a sign-in row tell you?</p>
      <p class="its06-sample">${parts.map(([value], i) => `<span class="its06-sample-part${i === lit ? ' is-lit' : ''}">${esc(value)}</span>`).join('<span aria-hidden="true"> · </span>')}</p>
      ${k.toggle('signin', parts.map(([, label], i) => [String(i), label]), current)}
      <p class="hdl-verdict" data-live="signin" aria-live="polite">${lit < 0 ? '' : `<strong>${esc(parts[lit][0])}</strong> shows ${esc(parts[lit][1])}.`}</p></div>`;
  },
  // Lesson 8.3, page 5: Table 4, one object at a time.
  objects(blocks) {
    const k = its06Kit();
    const table = blocks[17].table;
    return k.explorer('objects', { ...table, rows: table.rows.map((row) => row.map(its06Plain)) }, 'Pick an object.', 'objects');
  },
  // Lesson 8.4, page 1: four cards, each backed by one bullet, word for word.
  connections(blocks) {
    const k = its06Kit();
    const fronts = ['Hotspot', 'SIM and eSIM', 'Bluetooth', 'Location'];
    return k.cards('connections', blocks[1].ul.map((item, i) => ({ name: fronts[i], front: '', back: `<p>${k.text(item)}</p>` })), 'Click to see more');
  },
  // Lesson 8.4, page 2: bullets 1 and 2 for a company phone, 3 and 4 for a personal one.
  managed(blocks) {
    const k = its06Kit();
    const items = blocks[3].ul;
    const current = k.ui('managed', 'company');
    const shown = current === 'personal' ? items.slice(2) : items.slice(0, 2);
    return `<div class="hdl-part"><p class="hdl-part-label">Switch between the two kinds of phone.</p>
      ${k.toggle('managed', [['company', 'Company phone'], ['personal', 'Personal phone']], current)}
      <ul class="hdl-lines" data-live="managed" aria-live="polite">${shown.map((item) => `<li>${k.text(item)}</li>`).join('')}</ul></div>`;
  },
  // Lesson 8.4, page 4: Table 5 for one kind of phone, all five rows with their labels.
  sides(blocks) {
    const k = its06Kit();
    const table = blocks[7].table;
    const current = k.ui('sides');
    const column = current === undefined ? 0 : Number(current) + 1;
    const options = [['0', 'Company phone (corporate)'], ['1', 'Personal phone (BYOD)']];
    return `<div class="hdl-part"><p class="hdl-part-label">${esc(table.caption)}. Pick a kind of phone.</p>
      ${k.toggle('sides', options, current)}
      <dl class="hdl-detail its06-sides" data-live="sides" aria-live="polite">${current === undefined ? '' : table.rows.map((row) => `<div><dt>${esc(row[0])}</dt><dd>${k.text(row[column])}</dd></div>`).join('')}</dl></div>`;
  },
  // Lesson 8.4, page 5: block 12's order, one step at a time; the sentence's lead-in sits above.
  order() {
    const k = its06Kit();
    return k.pipeline('order', 'When work mail stops on a phone but works on the laptop, check in this order:', [
      { name: 'Service health', detail: 'Is there a Microsoft advisory for that service? If so, tell the user and leave their account alone.' },
      { name: 'the phone’s compliance in Intune', detail: 'The Intune admin center shows each company phone and whether it is compliant, with the rule it fails. The fix is on the phone (KB-0105).' },
      { name: 'the sign-in log', detail: 'A sign-in log row shows when, which app, where from, and whether it worked or why it didn’t.' },
      { name: 'the app’s account on the phone', detail: 'Check the work account in the app on the phone.' },
    ]);
  },
};
