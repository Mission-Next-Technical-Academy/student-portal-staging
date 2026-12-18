/* Module 7 (key its-05): the Learn It player's data for Lessons 7.1 to 7.5 (2026-12-17).
 *
 * The shared engine (it-support-learn-engine.js) draws the player: one page
 * at a time, each ending in one to three ungraded questions. Reading text is
 * never copied here: a page lists the positions of its blocks within its
 * reading (the blocks after that reading's "Reading N" heading in
 * ITS05_LESSONS, counting from 0). `title` is the page's title. `parts` adds
 * Module 7's own interactive parts below: `swap` replaces a block, `after`
 * follows one. They draw with the engine's shared parts (its05Kit), and each
 * shows all of the reading text it covers, after clicks.
 *
 * Prove It safety: no question or part here is about the Prove It ticket's
 * cause (a change to a share's permission layers). The reading text that
 * teaches the two layers shows as written, with no practice on it.
 *
 * Saved to the account: only the reading's done date (itsReadingSet), once every
 * question is right. An unfinished reading's page and picks are also kept in
 * this browser (Sign Out clears them); interactive state is page memory only. */

const ITS05_PLAYER = {
  1: [
    {
      title: 'Server Roles', at: [0, 1], swap: { 1: 'roles' },
      check: {
        q: 'A server can sign people in only after it is running one particular role. Which role makes a server a domain controller?',
        answer: 0,
        options: [
          ['AD DS', 'It stores users, computers and groups, and it checks sign-ins.'],
          ['DNS', 'That role does not check sign-ins.'],
          ['DHCP', 'That role does not check sign-ins either.'],
        ],
      },
      more: [
        {
          q: 'Which role shares printers and holds the jobs waiting for them?',
          answer: 0,
          options: [
            ['Print Services', 'It shares printers and holds their queues.'],
            ['File and Storage Services', 'That role does not hold print jobs.'],
            ['Web server', 'That role does not deal with printing.'],
          ],
        },
      ],
    },
    {
      title: 'The Role Table', at: [2], swap: { 2: 'roleTable' },
      check: {
        q: 'The intranet will not load for anyone, while email and shared folders work. Which role do you look at first?',
        answer: 2,
        options: [
          ['Database server', 'Its job is to store application data.'],
          ['Mail server', 'Email is working, and this role handles email.'],
          ['Web server', 'It serves the intranet and web applications.'],
        ],
      },
      more: [
        {
          q: 'Laptops in one meeting area all show addresses that start with 169.254. Which role do the laptops depend on for this?',
          answer: 0,
          options: [
            ['DHCP', 'A device that gets no address from a scope gives itself a 169.254 address.'],
            ['DNS', 'A naming problem does not change the address a device has.'],
            ['NTP', 'This role is about clocks, not addresses.'],
          ],
        },
      ],
    },
    {
      title: 'Roles You Meet by Name', at: [3, 4, 5, 6], swap: { 4: 'nameRoles', 6: 'edgeRoles' },
      check: {
        q: 'Which server matters most when sign-ins fail because a PC’s time is far off?',
        answer: 1,
        options: [
          ['A database server', 'Its job is application data.'],
          ['An NTP server', 'It keeps every machine’s clock in step.'],
          ['A web server', 'It serves sites and web applications.'],
        ],
      },
      more: [
        {
          q: 'In AAA, which of the three answers “what did you do”?',
          answer: 2,
          options: [
            ['Authentication', 'That one is about who you are.'],
            ['Authorization', 'That one is about what you may do.'],
            ['Accounting', 'It records what was done.'],
          ],
        },
      ],
    },
    {
      title: 'The Appliances', at: [7, 8, 9], swap: { 9: 'applianceTable' },
      check: {
        q: 'The company wants one box that does firewall, antivirus, web filtering and intrusion prevention. What is it called?',
        answer: 0,
        options: [
          ['A UTM appliance', 'Unified threat management combines those jobs in one box.'],
          ['A load balancer', 'Its job is to share traffic between servers.'],
          ['A spam gateway', 'It deals with email before the mail server does.'],
        ],
      },
      more: [
        {
          q: 'You learn that an old machine controller on the factory floor cannot be patched. What does the lesson say to do with systems like this?',
          answer: 1,
          options: [
            ['Test fixes on it until one works', 'These systems are not for experiments.'],
            ['Report it and leave it as it is', 'Legacy and embedded systems are reported, not experimented on.'],
            ['Restart it every week to be safe', 'A restart does not patch anything, and it is not yours to do.'],
          ],
        },
      ],
    },
    {
      title: 'Where Your Job Stops', at: [10, 11, 12], after: { 12: 'tierOne' },
      check: {
        q: 'Why does the lesson limit when you may start a stopped service on a shared server?',
        answer: 0,
        options: [
          ['It affects everyone using that server', 'A shared server’s services are not one person’s.'],
          ['It removes the role from the server', 'Starting a service does not add or remove roles.'],
          ['It erases the server’s shared folders', 'Starting a service does not delete files.'],
        ],
      },
    },
  ],
  2: [
    {
      title: 'Reaching a Share', at: [0, 1], after: { 1: 'path' },
      check: {
        q: 'You want to know whether a PC can reach a file server for shares. Which port do you test?',
        answer: 0,
        options: [
          ['TCP port 445', 'SMB, the protocol for shares, uses it.'],
          ['TCP port 25', 'That port belongs to email, not to file shares.'],
          ['TCP port 3389', 'That port is for remote desktop sessions.'],
        ],
      },
      more: [
        {
          q: 'Which of these is written as a UNC path?',
          answer: 1,
          options: [
            ['`S:\\Plans`', 'That is a drive letter on one computer.'],
            ['`\\\\NS-FILE01\\Projects`', 'Two backslashes, the server, then the share.'],
            ['`https://ns-file01/Projects`', 'That is a web address.'],
          ],
        },
      ],
    },
    {
      title: 'Two Permission Layers', at: [2, 3, 4, 5],
      check: {
        q: 'You have read both permission layers on a folder for a ticket. What is your part as Tier 1?',
        answer: 0,
        options: [
          ['Report what each layer says', 'A Tier 1 technician reads both and reports them.'],
          ['Change the layer that looks wrong', 'Tier 1 does not change permissions.'],
          ['Copy one layer over the other', 'That changes permissions, which Tier 1 does not do.'],
        ],
      },
    },
    {
      title: 'Groups Hold the Permissions', at: [6, 7, 8], swap: { 6: 'groupKind', 7: 'shown' },
      check: {
        q: 'You need to know who can edit a folder, and its permissions name a group. What do you open next?',
        answer: 1,
        options: [
          ['Each file in the folder', 'The files do not list the people in the group.'],
          ['The group’s list of members', 'The members are the people who have the access.'],
          ['Each user’s computer', 'A computer does not show who is in the group.'],
        ],
      },
      more: [
        {
          q: 'A manager asks for a list that emails the whole project team and gives no access to anything. Which kind of group fits?',
          answer: 1,
          options: [
            ['A security group', 'That kind exists to be given access to something.'],
            ['A distribution group', 'It is an email list and grants no access.'],
            ['A new OU', 'An OU is not an email list.'],
          ],
        },
      ],
    },
    {
      title: 'One Person, or Everyone?', at: [9, 10, 11], swap: { 9: 'triage', 10: 'shown' },
      check: {
        q: 'One laptop can’t find an intranet name, and the desks beside it can. Where do you look first?',
        answer: 0,
        options: [
          ['At that one laptop', 'One affected device points at that device or its user.'],
          ['At the whole DNS service', 'A failed service would affect the neighbors too.'],
          ['At the office network', 'The desks beside it show the network works.'],
        ],
      },
    },
  ],
  3: [
    {
      title: 'DNS Records', at: [0, 1, 2], swap: { 2: 'records' },
      check: {
        q: 'The name `handbook` should always lead wherever another host name leads. Which record type does that?',
        answer: 1,
        options: [
          ['AAAA', 'That record maps a name to an IPv6 address.'],
          ['CNAME', 'It points one name at another name.'],
          ['TXT', 'That record holds free text.'],
        ],
      },
      more: [
        {
          q: 'Which email check says what a receiving system should do when the other checks fail?',
          answer: 2,
          options: [
            ['SPF', 'It says which servers may send as the domain.'],
            ['DKIM', 'It adds a signature to the message.'],
            ['DMARC', 'It tells the receiver what to do with a failed message.'],
          ],
        },
      ],
    },
    {
      title: 'Scopes, Leases and Reservations', at: [3, 4], swap: { 4: 'leaseCards' },
      check: {
        q: 'What is a lease?',
        answer: 0,
        options: [
          ['An address handed to a device for a set time', 'That is what the word means.'],
          ['An address the server must never hand out', 'That describes a different DHCP word.'],
          ['The full range a server may give out', 'That range has its own name.'],
        ],
      },
      more: [
        {
          q: 'A device’s lease time is running out and the device is still connected. What normally happens?',
          answer: 1,
          options: [
            ['The scope shuts down', 'One lease ending does not stop a scope.'],
            ['The lease is renewed', 'A lease is held for a set time and then renewed.'],
            ['The address is excluded', 'An exclusion is set for addresses that are never handed out.'],
          ],
        },
      ],
    },
    {
      title: 'One Scope, One VLAN', at: [5, 6, 7], swap: { 7: 'dhcpWords' },
      check: {
        q: 'What is a VLAN?',
        answer: 1,
        options: [
          ['A second cable run to each desk', 'The wiring stays the same.'],
          ['A separate network on shared wiring', 'It divides one building into several networks.'],
          ['A list of addresses to hold back', 'That describes a different DHCP word.'],
        ],
      },
      more: [
        {
          q: 'A scope shows 100% used. What will a newly connected device on that network get?',
          answer: 0,
          options: [
            ['No address from the scope', 'There are no free addresses left.'],
            ['Another device’s lease', 'The server does not give one address to two devices.'],
            ['An address from another VLAN', 'One scope serves one VLAN.'],
          ],
        },
      ],
    },
    {
      title: 'What Goes Wrong', at: [8, 9, 10, 11],
      check: {
        q: 'One desktop shows a 169.254 address, and the desks around it work. What kind of problem is this?',
        answer: 2,
        options: [
          ['An escalation for the whole scope', 'The other desks are still getting addresses.'],
          ['A request for a fixed address', 'The device has no lease at all yet.'],
          ['A problem with that one client', 'One device with such an address has no lease.'],
        ],
      },
      more: [
        {
          q: 'Every phone in the training room has no address. What does the lesson say to suspect?',
          answer: 0,
          options: [
            ['A full scope or a stopped service', 'A whole area with no addresses points at the server side.'],
            ['A broken cable on one single phone', 'One phone cannot explain a whole room.'],
            ['A missing reservation for one phone', 'That causes a changing address, not a missing one.'],
          ],
        },
      ],
    },
  ],
  4: [
    {
      title: 'Services and Service Accounts', at: [0, 1, 2, 3], after: { 1: 'service' },
      check: {
        q: 'A service won’t start, and it signs in with an account made for that program. What is a likely cause you can recognize from the desk?',
        answer: 0,
        options: [
          ['The account’s password has expired', 'The service cannot sign in, so it does not start.'],
          ['A user has too many windows open', 'A user’s screen does not control a server service.'],
          ['The server is set to start services', 'That is normal and does not stop a service.'],
        ],
      },
      more: [
        {
          q: 'Which column on the Services screen tells you the account a service signs in as?',
          answer: 1,
          options: [
            ['Status', 'It shows whether the service is running.'],
            ['Log On As', 'It names the account the service uses.'],
            ['Startup type', 'It shows whether the service starts automatically.'],
          ],
        },
      ],
    },
    {
      title: 'The System Log', at: [4, 5, 6], swap: { 5: 'events' },
      check: {
        q: 'The System log shows event 7038 for a service. Where do you look?',
        answer: 1,
        options: [
          ['At how often Windows retried it', 'This event is not about recovery attempts.'],
          ['At the service’s sign-in account', '7038 means the account could not log on.'],
          ['At the free space on the volume', 'This event is not a disk warning.'],
        ],
      },
      more: [
        {
          q: 'You found the event that matches a stopped service. Which two details from it go in the ticket?',
          answer: 0,
          options: [
            ['Its ID and its time', 'They turn a symptom into evidence.'],
            ['Its color and its icon', 'These do not let anyone find or compare the event.'],
            ['The caller’s name and desk', 'Those describe the caller, not the event.'],
          ],
        },
      ],
    },
    {
      title: 'Read What Changed', at: [7, 8, 9, 10],
      check: {
        q: 'A printer driver update finished ten minutes before printing problems began. What do you write?',
        answer: 1,
        options: [
          ['“The printer driver update caused the printing problems.”', 'Matching times do not prove a cause.'],
          ['“The update finished just before the problem. Owner to confirm.”', 'You name it as evidence and leave the proof to its owner.'],
          ['“Printing problems began this morning. No other details.”', 'A change that lines up with a symptom belongs in the ticket.'],
        ],
      },
      more: [
        {
          q: 'The change log shows nothing changed overnight before a fault began. What do you do with that fact?',
          answer: 1,
          options: [
            ['Leave it out, since nothing happened', 'The next tier would have to run the same search.'],
            ['Put it in the ticket', 'It saves the next tier the same search.'],
            ['Close the ticket as expected behavior', 'An empty change window does not remove the fault.'],
          ],
        },
      ],
    },
    {
      title: 'Start Once, Then Escalate', at: [11, 12, 13], swap: { 11: 'escalate', 12: 'shown', 13: 'shown' },
      check: {
        q: 'A runbook lets you act on a stopped service on a shared server. Which action may it allow?',
        answer: 1,
        options: [
          ['Reboot the server once', 'A reboot affects everyone and destroys evidence.'],
          ['Start the named service once', 'Starting one named service, once, is the limit.'],
          ['Stop it, then start it twice', 'Tier 1 never stops a service on a shared server.'],
        ],
      },
    },
    {
      title: 'A Full Volume and the Boundary', at: [14, 15, 16], swap: { 16: 'mayNever' },
      check: {
        q: 'A server volume is filling fast. You notice a large folder of old videos on it. What do you do?',
        answer: 2,
        options: [
          ['Delete the videos to free space', 'The files are not yours and may be the only copy.'],
          ['Move the videos to your own PC', 'Moving someone’s files is also off limits.'],
          ['Report the size, free space and growth', 'Server & Identity decides, using your numbers.'],
        ],
      },
    },
  ],
  5: [
    {
      title: 'Domains and OUs', at: [0, 1],
      check: {
        q: 'What can an OU do that an ordinary folder can’t?',
        answer: 0,
        options: [
          ['Have Group Policy Objects linked to it', 'That is the OU’s special job.'],
          ['Hold more than one object inside it', 'Ordinary folders hold many things too.'],
          ['Have a name that people can read', 'Ordinary folders have names too.'],
        ],
      },
    },
    {
      title: 'Group Policy and What an OU Does Not Do', at: [2, 3, 4], swap: { 3: 'gpos' },
      check: {
        q: 'Every workstation must show the same company wallpaper. What carries that setting to them?',
        answer: 1,
        options: [
          ['A distribution group', 'It is an email list.'],
          ['A Group Policy Object', 'It applies central settings to the OU it is linked to.'],
          ['A DNS record', 'It works with names and addresses.'],
        ],
      },
      more: [
        {
          q: 'A user is moved from one OU to another. What changes?',
          answer: 1,
          options: [
            ['Which folders their groups can open', 'Moving between OUs does not change group membership.'],
            ['Which policies apply to them', 'Policies are linked to OUs.'],
            ['Which domain they belong to', 'Both OUs sit inside the same domain.'],
          ],
        },
      ],
    },
    {
      title: 'Computer Objects', at: [5, 6, 7, 8], swap: { 6: 'where', 7: 'shown', 8: 'shown' },
      check: {
        q: 'When is a computer object created in the directory?',
        answer: 0,
        options: [
          ['When the PC joins the domain', 'Joining creates the object.'],
          ['Each time a user signs in', 'Signing in uses objects that already exist.'],
          ['When the first policy applies', 'A policy needs the object to exist first.'],
        ],
      },
    },
    {
      title: 'Check What Applied', at: [9, 10, 11], swap: { 10: 'apply', 11: 'shown' },
      check: {
        q: 'You want to see which policies were denied on a PC, and why. Which command do you run?',
        answer: 1,
        options: [
          ['`gpupdate /force`', 'It applies policies again rather than reporting on them.'],
          ['`gpresult /r`', 'It lists applied and denied policies, with the reason.'],
          ['`ipconfig /all`', 'It shows network settings.'],
        ],
      },
      more: [
        {
          q: 'The cause of a missing policy has been fixed. Which command applies the policies again?',
          answer: 0,
          options: [
            ['`gpupdate /force`', 'It re-applies them, so you can check the fix.'],
            ['`gpresult /r`', 'It reports what applied and changes nothing.'],
            ['`Test-NetConnection`', 'It tests whether something can be reached.'],
          ],
        },
      ],
    },
  ],
};

/* ---------------------------------------------------- Interactive parts */

// The engine's shared parts and page memory for Module 7.
const its05Kit = () => HdeskLearn.get('its-05').kit;

// A spoke or card names, by the list item they show (positions in the item list).
const ITS05_ROLE_SPOKES = ['AD DS', 'DNS', 'DHCP', 'File and Storage Services', 'Print Services'];
// Where each spoke sits on the hub's three-column grid ([row, column]); the hub is row 2, column 2.
const ITS05_SPOKE_SPOTS = [[1, 1], [1, 3], [2, 1], [2, 3], [3, 2]];
const ITS05_NAME_FRONTS = ['Mail server', 'Web server', 'Database server', 'NTP server'];
const ITS05_EDGE_FRONTS = ['Syslog server', 'AAA server'];
const ITS05_LEASE_FRONTS = ['Lease', 'Reservation', 'Exclusion'];
const ITS05_EVENT_FRONTS = ['7031 and 7034', '7038'];
const ITS05_GPO_FRONTS = ['Operations Drive Mapping', 'Workstation Security Baseline'];
const ITS05_TIER_LINE = 'As a Tier 1 technician you observe, check and document.';
const ITS05_TIER_NEVER = 'You do not reconfigure servers, and you do not add or remove roles.';
// The ten lines of 7.4's table are drawn in this mixed order: [table row, column].
const ITS05_MAY_NEVER_ORDER = [[1, 1], [0, 0], [3, 0], [2, 1], [4, 0], [0, 1], [2, 0], [4, 1], [1, 0], [3, 1]];

// A line of text, clickable in parts: segments [[text, label]], each a button
// that shows its label, so the labeled anatomy of a path or a screen row shows
// every label after the clicks.
function its05Anatomy(key, heading, segments) {
  const k = its05Kit();
  const found = k.seen(key);
  const current = k.ui(`${key}-current`);
  return `<div class="hdl-part"><p class="hdl-part-label">${k.text(heading)}</p>
    <div class="hdl-finds">${segments.map(([name], i) => k.button('add', key, i, current === String(i), `hdl-find${found.includes(String(i)) ? ' is-seen' : ''}`,
    `${found.includes(String(i)) ? '<i class="ri-check-line" aria-hidden="true"></i> ' : ''}<code class="hdl-code">${its05Esc(name)}</code>`)).join('')}</div>
    <div class="hdl-detail" data-live="${key}" aria-live="polite">${current === undefined ? '' : `<p>${k.text(segments[Number(current)][1])}</p>`}</div>
    <p class="hdl-count">${found.length} of ${segments.length} parts found</p></div>`;
}
const its05Esc = (value) => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Each takes the reading's blocks, so the text on screen is the reading's own.
const ITS05_PARTS = {
  // 7.1 page 1: a hub of the five roles; a click shows the whole list item.
  roles(blocks) {
    const k = its05Kit();
    const items = blocks[1].ul;
    const found = k.seen('roles');
    const current = k.ui('roles-current');
    const cell = ([row, col], inner, cls = '') => `<div class="hdl-hub-cell${cls}" style="--hdl-row:${row};--hdl-col:${col}">${inner}</div>`;
    const spokes = items.map((_, i) => cell(ITS05_SPOKE_SPOTS[i], k.button('add', 'roles', i, current === String(i), `hdl-hub-item${found.includes(String(i)) ? ' is-seen' : ''}`,
      `<strong>${found.includes(String(i)) ? '<i class="ri-check-line" aria-hidden="true"></i> ' : ''}${ITS05_ROLE_SPOKES[i]}</strong>`))).join('');
    const hub = cell([2, 2], '<div class="hdl-hub-item"><strong>Server Roles</strong></div>', ' is-hub');
    return `<div class="hdl-part"><p class="hdl-part-label">Click each role to read what it does.</p>
      <div class="hdl-hub">${hub}${spokes}</div>
      <div class="hdl-detail" data-live="roles" aria-live="polite">${current === undefined ? '' : `<p>${k.text(items[Number(current)])}</p>`}</div>
      <p class="hdl-count">${found.length} of ${items.length} roles explored</p></div>`;
  },
  roleTable(blocks) {
    return its05Kit().explorer('roleTable', blocks[2].table, 'Click each role to see what it does.', 'roles');
  },
  nameRoles(blocks) {
    const k = its05Kit();
    return k.cards('nameRoles', blocks[4].ul.map((item, i) => ({ name: ITS05_NAME_FRONTS[i], front: '', back: `<p>${k.text(item)}</p>` })), 'Click to see what it does');
  },
  edgeRoles(blocks) {
    const k = its05Kit();
    return k.cards('edgeRoles', blocks[6].ul.map((item, i) => ({ name: ITS05_EDGE_FRONTS[i], front: '', back: `<p>${k.text(item)}</p>` })), 'Click to see what it does');
  },
  applianceTable(blocks) {
    return its05Kit().explorer('applianceTable', blocks[9].table, 'Click each one to see what it does.', 'appliances');
  },
  // Blocks 10 and 11 of the page (the two Tier 1 lines) stay as text above this.
  tierOne() {
    const k = its05Kit();
    const lines = [
      ['Look at which roles are installed', 'job', ITS05_TIER_LINE],
      ['Write down what you saw', 'job', ITS05_TIER_LINE],
      ['Remove a role nobody seems to use', 'not', ITS05_TIER_NEVER],
      ['Change a server’s settings to test an idea', 'not', ITS05_TIER_NEVER],
    ];
    return k.sorter('tierOne', 'Try it: is this a Tier 1 technician’s job on a server?', lines, [['job', 'Tier 1 Job'], ['not', 'Not Tier 1']]);
  },
  // 7.2 page 1: the path shows after the two blocks about it.
  path() {
    return its05Anatomy('path', 'Click each part of the path.', [
      ['\\\\', 'Two backslashes: a network path'],
      ['SERVER', 'SERVER: the computer that holds the folder'],
      ['\\Share', 'Share: the shared folder'],
    ]);
  },
  // Blocks 6 and 7 (the two kinds of group) show one at a time.
  groupKind(blocks) {
    const k = its05Kit();
    const current = k.ui('groupKind');
    const shown = current === 'security' ? blocks[6].p : (current === 'distribution' ? blocks[7].p : null);
    return `<div class="hdl-part"><p class="hdl-part-label">Pick a kind of group.</p>
      ${k.toggle('groupKind', [['security', 'Security Group'], ['distribution', 'Distribution Group']], current)}
      <div class="hdl-detail" data-live="groupKind" aria-live="polite">${shown ? `<p>${k.text(shown)}</p>` : ''}</div></div>`;
  },
  // Block 9 leads in; block 10's two items are the branches of "Who is affected?".
  triage(blocks) {
    const k = its05Kit();
    const [one, everyone] = blocks[10].ul;
    return k.verifyFlow(blocks[9].p, [
      { title: 'Who is affected?', text: 'Is it one person, or everyone?' },
      { title: 'If it is one person', block: { ul: [one] } },
      { title: 'If it is everyone', block: { ul: [everyone] } },
    ]);
  },
  records(blocks) {
    return its05Kit().explorer('records', blocks[2].table, 'Click each record to see what it maps.', 'records');
  },
  leaseCards(blocks) {
    const k = its05Kit();
    return k.cards('leaseCards', blocks[4].ul.map((item, i) => ({ name: ITS05_LEASE_FRONTS[i], front: '', back: `<p>${k.text(item)}</p>` })), 'Click to see what it means');
  },
  dhcpWords(blocks) {
    return its05Kit().explorer('dhcpWords', blocks[7].table, 'Click each word to see what it means.', 'words');
  },
  // 7.4 page 1: a sample row of the Services screen, drawn after block 3.
  service() {
    return its05Anatomy('service', 'A sample row on the Services screen. Click each part.', [
      ['Northstar Sample Service', 'The service’s name'],
      ['Running', 'Running: it is on now'],
      ['Automatic', 'Automatic: it starts by itself with the server'],
      ['NORTHSTAR\\svc-sample', 'Log On As: the account the service signs in as'],
    ]);
  },
  events(blocks) {
    const k = its05Kit();
    return k.cards('events', blocks[5].ul.map((item, i) => ({ name: ITS05_EVENT_FRONTS[i], front: '', back: `<p>${k.text(item)}</p>` })), 'Click to see what it means');
  },
  // Block 11 starts the flow; block 12 is the "Never" box; block 13 is the Yes branch.
  escalate(blocks) {
    const k = its05Kit();
    return k.verifyFlow('Follow the path from the start.', [
      { title: 'Start', block: blocks[11] },
      { title: 'Never', block: blocks[12], tone: 'stop' },
      { title: 'Did the same service stop again?', text: 'Yes or no?' },
      { title: 'If yes', block: blocks[13], tone: 'go' },
    ]);
  },
  // Ten lines, one per cell of the table, in mixed order; the table shows once all ten are right.
  mayNever(blocks) {
    const k = its05Kit();
    const data = blocks[16].table;
    const lines = ITS05_MAY_NEVER_ORDER.map(([row, col]) => [data.rows[row][col], col === 0 ? 'may' : 'never']);
    const picks = lines.map((_, i) => k.ui(`mayNever${i}`));
    const right = lines.filter(([, answer], i) => picks[i] === answer).length;
    const sorted = lines.map(([line, answer], i) => {
      const picked = picks[i];
      return `<div class="hdl-sortline"><p>${k.text(line)}</p>${k.toggle(`mayNever${i}`, [['may', 'You May'], ['never', 'You Never']], picked)}
        <p class="hdl-verdict" data-live="mayNever${i}" aria-live="polite">${picked === undefined ? '' : (picked === answer ? '<strong>Right.</strong>' : '<strong>Not quite.</strong> Read the earlier pages of this lesson again.')}</p></div>`;
    }).join('');
    return `<div class="hdl-part"><p class="hdl-part-label">${its05Esc(data.caption)}</p>${sorted}
      <p class="hdl-count" aria-live="polite">${right} of ${lines.length} right</p></div>${right === lines.length ? k.table(data) : ''}`;
  },
  gpos(blocks) {
    const k = its05Kit();
    return k.cards('gpos', blocks[3].ul.map((item, i) => ({ name: ITS05_GPO_FRONTS[i], front: '', back: `<p>${k.text(item)}</p>` })), 'Click to see what it does');
  },
  // Block 5 stays as text above. The switch starts on the second state.
  where(blocks) {
    const k = its05Kit();
    const current = k.ui('where', 'computers');
    return `<div class="hdl-part"><p class="hdl-part-label">Where does the computer object sit?</p>
      ${k.toggle('where', [['ou', 'In Its Department’s OU'], ['computers', 'In CN=Computers']], current)}
      <div class="hdl-detail" data-live="where" aria-live="polite">${current === 'ou' ? '<p>It is in scope for the policies linked to that OU.</p>' : k.blocks([blocks[6], blocks[7], blocks[8]])}</div></div>`;
  },
  // Block 9 leads in. Three steps show one at a time: list item 1, list item 2, then block 11.
  // The step a click reveals is announced (its own live region). The last one
  // takes focus instead (data-k of the button it replaces), so focus stays beside it.
  apply(blocks) {
    const k = its05Kit();
    const steps = [['See what applied', blocks[10].ul[0]], ['Apply again', blocks[10].ul[1]], ['Say what you found', blocks[11].p]];
    const shown = Math.min(steps.length, Math.max(1, Number(k.ui('apply', '1')) || 1));
    const newest = (i) => (i + 1 !== shown || shown === 1 ? '' : shown === steps.length ? ' tabindex="-1" data-k="apply-next"' : ' data-live="apply" aria-live="polite"');
    return `<div class="hdl-part"><p class="hdl-part-label">Try it: work through the steps in order.</p>
      <ol class="hdl-lines">${steps.slice(0, shown).map(([name, line], i) => `<li${newest(i)}><strong>Step ${i + 1} · ${name}</strong><br>${k.text(line)}</li>`).join('')}</ol>
      <p class="hdl-count">${shown} of ${steps.length} steps</p>
      ${shown < steps.length ? `<button type="button" class="hdl-continue" data-hdl-set="apply" data-value="${shown + 1}" data-k="apply-next">Go to Step ${shown + 1}</button>` : ''}</div>`;
  },
  // A block another part on its page already shows.
  shown() {
    return '';
  },
};
