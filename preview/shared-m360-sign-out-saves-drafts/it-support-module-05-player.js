/* Module 7 (key its-05): the Learn It player's data for Lessons 7.1 to 7.12 (2026-12-30).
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
 * Prove It safety: before adding a question or part to Lessons 7.1 to 7.5,
 * check it against the Prove It. Some reading there is shown as written, with
 * no practice on it, on purpose.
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
  6: [
    {
      title: 'How a Lease Is Won', at: [0, 1, 2, 3, 4, 5], after: { 5: 'dora' },
      warm: {
        q: 'One slow server keeps taking the intranet down. Which appliance spreads the traffic across several servers?',
        answer: 0,
        options: [
          ['A load balancer', 'It shares the traffic, so one slow server does not stop the service.'],
          ['A spam gateway', 'That one filters email.'],
          ['A proxy server', 'That one goes to the web on a user’s behalf.'],
        ],
      },
      check: {
        q: 'The lobby’s guest network runs out of addresses every afternoon. Visitors stay about an hour, and each lease lasts eight days. What would the server team look at first?',
        answer: 0,
        options: [
          ['The lease time', 'A shorter lease gives addresses back soon after a visitor leaves.'],
          ['The DNS zone', 'Names are not what is running out.'],
          ['The print queue', 'Printing has nothing to do with addresses.'],
        ],
      },
      more: [
        {
          q: 'A new branch office sits behind a router. Its PCs get no addresses, and the DHCP server at head office is healthy. What is most likely missing?',
          answer: 1,
          options: [
            ['A reservation', 'That keeps one address for one device. It does not carry requests.'],
            ['A relay agent', 'The PCs’ broadcasts stop at the router unless something passes them on.'],
            ['An exclusion', 'That holds addresses back. It does not carry requests.'],
          ],
        },
      ],
    },
    {
      title: 'Roles in the Exam’s Words', at: [6, 7, 8, 9, 10, 11, 12, 13], swap: { 7: 'rolesUse', 8: 'rolesBehind', 9: 'rolesEdge' },
      check: {
        q: 'A firewall sends two syslog messages, one with severity 2 and one with severity 6. Which one does the network team read first?',
        answer: 0,
        options: [
          ['Severity 2', 'Critical comes long before Informational.'],
          ['Severity 6', 'That number marks general information.'],
          ['The longer one', 'Length is not how syslog ranks a message.'],
        ],
      },
      more: [
        {
          q: 'Wi-Fi sign-ins are checked against a server that speaks RADIUS. Which role is that server filling?',
          answer: 2,
          options: [
            ['Syslog', 'That role collects log messages.'],
            ['NTP', 'That role keeps clocks in step.'],
            ['AAA', 'It decides who you are, what you may do, and records what you did.'],
          ],
        },
        {
          q: 'Which of these is a fully qualified domain name?',
          answer: 1,
          options: [
            ['`files`', 'That is a short name with no domain.'],
            ['`files.northstar.example`', 'It gives the host and the whole domain.'],
            ['`\\\\NS-FILE01\\Finance`', 'That is a path to a shared folder.'],
          ],
        },
      ],
    },
  ],
  7: [
    {
      title: 'Whose Account Is It?', at: [0, 1, 2, 3], after: { 3: 'accountSort' },
      warm: {
        q: 'Every PC on one floor gets an address, and none can reach anything beyond that floor. Other floors are fine. What would the server team look at?',
        answer: 0,
        options: [
          ['The gateway in that scope’s options', 'One wrong option breaks every PC the same way.'],
          ['Each PC’s network card', 'They would not all fail at once.'],
          ['The syslog server', 'It collects messages. PCs work without it.'],
        ],
      },
      check: {
        q: 'A user asks to be added to Power Users so she can install software herself. What do you tell her?',
        answer: 1,
        options: [
          ['“Done. You can install anything now.”', 'That group does not give install rights on today’s Windows.'],
          ['“That group will not let you install software. Request the app in the Software Catalog.”', 'Installs go through the catalog.'],
          ['“I will make you an administrator instead.”', 'That gives far more than the task needs.'],
        ],
      },
      more: [
        {
          q: 'Why does a Server & Identity engineer read her email with a standard account?',
          answer: 0,
          options: [
            ['Least privilege', 'A mistake or a bad attachment can do far less with standard rights.'],
            ['Administrator accounts cannot open email', 'They can. It is a choice, not a limit.'],
            ['Standard accounts sign in faster', 'Speed is not the reason.'],
          ],
        },
        {
          q: 'You type `whoami` on a user’s laptop and see `NS-LT-0288\\setup`. What does that tell you?',
          answer: 2,
          options: [
            ['The laptop is in the wrong OU', 'The command shows the account, not where the computer object sits.'],
            ['The password has expired', 'An expired password would stop the sign-in.'],
            ['He is signed in with a local account', 'The laptop’s own name comes before the user name.'],
          ],
        },
      ],
    },
    {
      title: 'Sign-In Options', at: [4, 5, 6, 7, 8], after: { 8: 'signInCards' },
      check: {
        q: 'A laptop has no fingerprint reader and an ordinary webcam. Which Windows Hello option can its user set up?',
        answer: 1,
        options: [
          ['Fingerprint', 'That option needs a reader this laptop does not have.'],
          ['A PIN', 'It needs no extra hardware.'],
          ['Facial recognition', 'That option needs a camera built for it.'],
        ],
      },
      more: [
        {
          q: 'Someone watches a user type her Windows Hello PIN on the train. He does not have her laptop. Can he sign in as her from another PC?',
          answer: 0,
          options: [
            ['No', 'The PIN works only on the device where it was set up.'],
            ['Yes, on any company PC', 'The PIN is not her password, and other PCs do not know it.'],
            ['Yes, through the VPN', 'The VPN does not accept that PIN either.'],
          ],
        },
      ],
    },
    {
      title: 'UAC and Run as Administrator', at: [9, 10, 11, 12, 13], after: { 13: 'uacSort' },
      check: {
        q: 'A user says, “The pop-ups that ask permission stopped. Things just install now.” What do you check?',
        answer: 0,
        options: [
          ['The UAC level', 'It has been set to never notify, and it goes back to the default.'],
          ['The screen resolution', 'Display settings do not approve installs.'],
          ['The DHCP lease', 'An address has nothing to do with install prompts.'],
        ],
      },
      more: [
        {
          q: 'You type `sfc /scannow`, and Windows answers that you must be an administrator running a console session. What do you do?',
          answer: 2,
          options: [
            ['Restart the PC and try again', 'The same window would give the same answer.'],
            ['Add yourself to Power Users', 'That group does not give this right.'],
            ['Open Command Prompt with Run as administrator', 'The command needs an elevated window.'],
          ],
        },
      ],
    },
  ],
  8: [
    {
      title: 'Defender Antivirus', at: [0, 1, 2, 3, 4], after: { 4: 'protection' },
      warm: {
        q: 'A standard user starts an installer. What does the UAC prompt ask her for?',
        answer: 0,
        options: [
          ['An administrator’s user name and password', 'A standard user cannot approve the change herself.'],
          ['Only Yes or No', 'That is what an administrator sees.'],
          ['Her fingerprint', 'A fingerprint signs her in. It does not make her an administrator.'],
        ],
      },
      check: {
        q: 'A user says a free tool’s installer told him to switch off real-time protection, so he did. What do you do first?',
        answer: 1,
        options: [
          ['Add the tool’s folder to Exclusions', 'That tells Defender to stop looking exactly where it should look.'],
          ['Turn real-time protection back on', 'Then find out what he installed.'],
          ['Leave it off until the install finishes', 'No approved software needs protection off.'],
        ],
      },
      more: [
        {
          q: 'A laptop was switched off for twelve days. Its protection is on, but Windows Security says the definitions are out of date. What do you do?',
          answer: 0,
          options: [
            ['Check for updates under Protection updates, then run a Quick scan', 'New definitions first, then a scan that uses them.'],
            ['Reinstall Windows', 'Nothing is broken. The definitions are only old.'],
            ['Turn off Tamper Protection', 'That removes a safeguard and updates nothing.'],
          ],
        },
      ],
    },
    {
      title: 'Windows Defender Firewall', at: [5, 6, 7, 8], after: { 8: 'ruleSort' },
      check: {
        q: 'A sales rep connects her laptop to hotel Wi-Fi and chooses “No” when Windows asks whether the PC should be discoverable. Which profile is in use?',
        answer: 2,
        options: [
          ['Domain', 'That profile needs the company’s domain within reach.'],
          ['Private', 'That profile is for networks the user marked as trusted.'],
          ['Public', 'It is the profile for networks you do not trust.'],
        ],
      },
      more: [
        {
          q: 'An approved softphone works at the office and cannot receive calls at home. The firewall is on for every profile. What is the right fix?',
          answer: 0,
          options: [
            ['Allow the app on the Private profile', 'The opening follows the program, on the network he uses at home.'],
            ['Turn the Private profile off', 'That removes the protection for everything on the PC.'],
            ['Open the phone ports to every program', 'That opening would stay there for anything that listens.'],
          ],
        },
        {
          q: 'A coworker says, “Turn the firewall off for a minute and see if the app works.” What do you do?',
          answer: 2,
          options: [
            ['Turn it off on Public only', 'That is the profile that needs it most.'],
            ['Turn it off and write it in the ticket', 'A note does not put the protection back.'],
            ['Leave it on and read the app’s rules', 'The rules show what is blocked without removing protection.'],
          ],
        },
      ],
    },
    {
      title: 'BitLocker, BitLocker To Go and EFS', at: [9, 10, 11, 12], after: { 12: 'encryptSort' },
      check: {
        q: 'An auditor will carry client files on a USB stick. Which tool protects them if the stick is lost?',
        answer: 1,
        options: [
          ['EFS', 'That is tied to one user’s certificate on one PC’s files.'],
          ['BitLocker To Go', 'It encrypts the whole removable drive.'],
          ['The Read-only attribute', 'That stops changes. It hides nothing.'],
        ],
      },
      more: [
        {
          q: 'Three people share one PC, and NTFS permissions give all three Modify on a folder. One file in it opens for one person and gives the other two “access denied”. What is the most likely cause?',
          answer: 0,
          options: [
            ['That person encrypted the file with EFS', 'Only the certificate that encrypted it can open it.'],
            ['The file is marked Read-only', 'That stops changes. The file would still open.'],
            ['BitLocker is suspended', 'That is about a PC’s own drive at start-up.'],
          ],
        },
        {
          q: 'You are turning on BitLocker To Go for a user’s USB drive. Where must the recovery key not be saved?',
          answer: 2,
          options: [
            ['In Active Directory', 'That is where Northstar keeps recovery keys.'],
            ['On a printout locked in a drawer', 'A printout kept apart from the drive is a real backup.'],
            ['On the same USB drive', 'Whoever finds the drive would find the key with it.'],
          ],
        },
      ],
    },
  ],
  9: [
    {
      title: 'Attributes and Inheritance', at: [0, 1, 2, 3, 4, 5, 6], after: { 6: 'inherit' },
      warm: {
        q: 'Before a firmware update, Desktop Support pauses drive encryption so the laptop does not ask for its recovery key at the next start. What is that called?',
        answer: 0,
        options: [
          ['Suspending BitLocker', 'Protection pauses and the drive stays encrypted.'],
          ['Turning on EFS', 'That encrypts single files for one user.'],
          ['Formatting the drive', 'That erases it.'],
        ],
      },
      check: {
        q: 'A user has Modify on her own Documents folder, but one workbook will only “Save As”. What do you check first?',
        answer: 0,
        options: [
          ['The file’s Read-only attribute', 'It blocks changes even when the permissions allow them.'],
          ['The share permissions', 'Her own Documents folder is not reached through a share.'],
          ['The DHCP lease', 'An address does not stop a save.'],
        ],
      },
      more: [
        {
          q: 'Everyone in HR can open the HR share. One subfolder lists a single group, with black ticks, and the rest of HR is not on it. What happened to that subfolder?',
          answer: 1,
          options: [
            ['It was compressed', 'Compression saves space. It does not change who gets in.'],
            ['Its inheritance was disabled', 'It no longer takes the share’s permissions from above.'],
            ['It was hidden', 'A hidden folder would not be seen at all.'],
          ],
        },
        {
          q: 'A user is in one group that is allowed Modify on a folder, and another group that is denied Full control on the same folder. What can he do there?',
          answer: 2,
          options: [
            ['Modify', 'The Allow does not survive a Deny.'],
            ['Read only', 'A Deny is not a smaller Allow.'],
            ['Nothing', 'On the same folder, a Deny beats an Allow.'],
          ],
        },
      ],
    },
    {
      title: 'What an Account Carries', at: [7, 8, 9, 10, 11], after: { 11: 'profileTab' },
      check: {
        q: 'A new starter has no H: drive. Everyone else on her team has one. Where do you look?',
        answer: 1,
        options: [
          ['The DNS zone', 'Names resolve for her. Other drives open.'],
          ['The Profile tab of her account', 'The home folder is set there, and hers may be blank.'],
          ['The print server', 'Printing is not involved.'],
        ],
      },
      more: [
        {
          q: 'A department’s drive letters are mapped by a file that runs each time a person signs in. What is that file called on the account?',
          answer: 0,
          options: [
            ['The logon script', 'It runs at every sign-in.'],
            ['The home folder', 'That is a place for files, not something that runs.'],
            ['The Guest account', 'That is an account, not a setting.'],
          ],
        },
      ],
    },
    {
      title: 'Joining, Moving and Redirecting', at: [12, 13, 14, 15, 16, 17], after: { 17: 'firstSignIn' },
      check: {
        q: 'A new PC accepts its local account. It gives no way to sign in with a company account. Which set-up job was missed?',
        answer: 1,
        options: [
          ['Configuring folder redirection', 'That decides where Documents live, after sign-in.'],
          ['Joining the domain', 'Until then, the PC knows only its own accounts.'],
          ['Selecting security groups', 'Those grant access to folders, after sign-in.'],
        ],
      },
      more: [
        {
          q: 'On a replacement PC, a user’s Documents folder is empty, and its Location reads `C:\\Users\\…`. On her old PC it showed a server path. What did not reach the new PC?',
          answer: 2,
          options: [
            ['Her password', 'She signed in, so the password works.'],
            ['The DHCP reservation', 'That fixes an address, not a folder.'],
            ['The folder redirection policy', 'Without it, Documents stays on the PC.'],
          ],
        },
        {
          q: 'A policy was changed at head office twenty minutes ago. Left alone, how long can a PC take to pick it up?',
          answer: 0,
          options: [
            ['Up to about two hours', 'Policy refreshes in the background about every 90 minutes, give or take.'],
            ['It already has it', 'Nothing has asked for it yet.'],
            ['Never, until the PC is rebuilt', 'Policy refreshes by itself.'],
          ],
        },
      ],
    },
  ],
  10: [
    {
      title: 'Three Kinds of Change', at: [0, 1, 2, 3, 4], after: { 4: 'changeKinds' },
      warm: {
        q: 'Where on a user’s Active Directory record is the home folder set?',
        answer: 0,
        options: [
          ['The Profile tab', 'The home folder and the logon script are both there.'],
          ['The Member Of tab', 'That tab lists the user’s groups.'],
          ['The Account tab', 'That tab holds the user name, lockout and expiry.'],
        ],
      },
      check: {
        q: 'A change is low risk, is done every week from a template, and was approved ahead of time. Which type is it?',
        answer: 0,
        options: [
          ['Standard', 'Routine, low risk and already approved.'],
          ['Normal', 'That type waits for a review and the board.'],
          ['Emergency', 'Nothing here is urgent.'],
        ],
      },
      more: [
        {
          q: 'A manager wants a new shared folder created “right now, before my meeting”. Nothing is broken. What kind of change is it?',
          answer: 1,
          options: [
            ['Emergency', 'Nothing is down, and a deadline alone does not make an emergency.'],
            ['Normal', 'It needs review and approval like any change that is not routine.'],
            ['Standard', 'It is not on the list of routine changes approved ahead of time.'],
          ],
        },
        {
          q: 'Who approves a normal change before it is scheduled?',
          answer: 2,
          options: [
            ['The person who asked for it', 'Asking is not approving.'],
            ['The Tier 1 technician on shift', 'Tier 1 requests standard changes and approves none.'],
            ['The change board', 'It reviews the plan and the risk first.'],
          ],
        },
      ],
    },
    {
      title: 'The Request Form', at: [5, 6, 7, 8, 9, 10, 11, 12], after: { 12: 'lastNight' },
      check: {
        q: 'A change fails halfway through. Which part of the form says how to put things back?',
        answer: 1,
        options: [
          ['The purpose', 'That says why the change was wanted.'],
          ['The rollback plan', 'It lists the steps back to how things were.'],
          ['The scope', 'That says how much the change touches.'],
        ],
      },
      more: [
        {
          q: 'It is the second-to-last business day of the month. A requester wants a routine change made tonight. What happens to it?',
          answer: 0,
          options: [
            ['It moves to the next maintenance window after the freeze', 'Only emergencies go ahead during a freeze.'],
            ['It goes ahead tonight because it is routine', 'Routine changes wait out a freeze too.'],
            ['It is refused for good', 'It is delayed, not refused.'],
          ],
        },
        {
          q: 'Before a risky change, the server team tries it on a copy of the server that no user touches. What is that called?',
          answer: 2,
          options: [
            ['End-user acceptance', 'That happens after the change, with the people who use the system.'],
            ['A change freeze', 'That is a period with no changes.'],
            ['Sandbox testing', 'The change is tried where a failure hurts no one.'],
          ],
        },
      ],
    },
    {
      title: 'Review, Approval and Proof', at: [13, 14, 15, 16, 17, 18], after: { 18: 'changeFlow' },
      check: {
        q: 'An engineer updates the timesheet app. It opens on her own PC, so she closes the change. The next morning, the warehouse team finds that the new version has no button for night shifts. Which check was skipped?',
        answer: 1,
        options: [
          ['The maintenance window', 'The change ran at an allowed time.'],
          ['End-user acceptance', 'Nobody who uses the app tried it.'],
          ['The backup plan', 'A backup does not show whether the app works for the team.'],
        ],
      },
      more: [
        {
          q: 'During an approved change, the implementer notices a second setting that also looks wrong. It is not in the request. What should happen?',
          answer: 2,
          options: [
            ['Fix it now, while the window is open', 'Only what was approved may be done.'],
            ['Fix it and add it to the notes afterward', 'A note after the fact is not an approval.'],
            ['Raise a new request for it', 'A change outside the approved one needs its own approval.'],
          ],
        },
      ],
    },
  ],
  11: [
    {
      title: 'Four Kinds of Backup', at: [0, 1, 2, 3, 4, 5], after: { 5: 'restoreNeeds' },
      warm: {
        q: 'A broken service must be fixed tonight, outside any window. Which kind of change is that?',
        answer: 0,
        options: [
          ['An emergency change', 'It restores service now, with fast approval and a record.'],
          ['A standard change', 'Those are routine and approved ahead of time.'],
          ['A normal change', 'Those wait for review and a window.'],
        ],
      },
      check: {
        q: 'Full backup on Sunday, an incremental every night after. The server fails on Thursday morning. Which backups does the restore need?',
        answer: 2,
        options: [
          ['Sunday’s full only', 'That would lose three days of changes.'],
          ['Sunday’s full and Wednesday’s incremental', 'Wednesday’s holds only Wednesday’s changes.'],
          ['Sunday’s full and the incrementals from Monday, Tuesday and Wednesday', 'Each one holds only that day’s changes.'],
        ],
      },
      more: [
        {
          q: 'Which backup type grows larger each night until the next full backup?',
          answer: 0,
          options: [
            ['Differential', 'Each one holds everything changed since the last full.'],
            ['Incremental', 'Each one holds only what changed since the night before.'],
            ['Synthetic full', 'That one is built by the software from backups it already has.'],
          ],
        },
        {
          q: 'A company wants a fresh full backup every week without making its file server copy everything again. Which type does that?',
          answer: 1,
          options: [
            ['Differential', 'That still needs the last full to restore.'],
            ['Synthetic full', 'The software builds it from the last full and the changes.'],
            ['Incremental', 'That holds only changes, never a whole copy.'],
          ],
        },
      ],
    },
    {
      title: 'Putting It Back', at: [6, 7, 8, 9, 10, 11], after: { 11: 'restoreFlow' },
      check: {
        q: 'A user wants to see what her report looked like on Monday. She does not want to lose what she wrote today. Which recovery fits?',
        answer: 0,
        options: [
          ['Alternative location', 'Monday’s copy lands beside today’s, and she compares.'],
          ['In-place/overwrite', 'That would replace today’s work with Monday’s.'],
          ['A new full backup', 'That copies today’s file. It brings nothing back.'],
        ],
      },
      more: [
        {
          q: 'You restore yesterday’s copy of a shared workbook in place. Three coworkers edited it this morning. What happens to their edits?',
          answer: 1,
          options: [
            ['They are merged into the restored copy', 'A restore does not merge.'],
            ['They are lost', 'The old copy replaces the current one for everyone.'],
            ['They are kept in the Recycle Bin', 'An overwrite does not go through the Recycle Bin.'],
          ],
        },
      ],
    },
    {
      title: 'Proof, Frequency and Rotation', at: [12, 13, 14, 15], after: { 15: 'rotationSort' },
      check: {
        q: 'Every backup job has reported “Completed” for six months. What still has to happen before you can trust them?',
        answer: 1,
        options: [
          ['Nothing', 'A finished job is not the same as a usable copy.'],
          ['A test restore', 'Restoring a file is what proves the backup.'],
          ['A change freeze', 'That is about changes, not backups.'],
        ],
      },
      more: [
        {
          q: 'A small office keeps its files on a server, and a nightly copy on a drive that sits on top of that server. Which part of the 3-2-1 rule is missing?',
          answer: 2,
          options: [
            ['Two kinds of storage', 'The server and the drive are two.'],
            ['A backup of any kind', 'There is one every night.'],
            ['An off-site copy, and a third copy', 'One fire would take both.'],
          ],
        },
        {
          q: 'In a GFS rotation, which backups are kept the longest?',
          answer: 0,
          options: [
            ['The monthly ones', 'They are the grandfathers.'],
            ['The daily ones', 'Those are replaced soonest.'],
            ['The weekly ones', 'Those are kept longer than the dailies, but not the longest.'],
          ],
        },
      ],
    },
  ],
  12: [
    {
      title: 'Six File Types', at: [0, 1, 2, 3, 4, 5], after: { 5: 'runsIn' },
      warm: {
        q: 'What proves that a backup is good?',
        answer: 0,
        options: [
          ['Restoring a file from it', 'Only a restore shows the copy can be used.'],
          ['The job’s “Completed” line', 'A job can finish and still hold files that will not open.'],
          ['The size of the backup', 'Size says nothing about whether it restores.'],
        ],
      },
      check: {
        q: 'A KB article gives you a file named `Reset-PrintQueue.ps1`. Which program runs it?',
        answer: 0,
        options: [
          ['PowerShell', 'That extension belongs to PowerShell scripts.'],
          ['A web browser', 'Browsers run a different script type.'],
          ['A Linux shell', 'Shell scripts use a different extension.'],
        ],
      },
      more: [
        {
          q: 'A script file begins with the line `#!/bin/bash`. What kind of script is it?',
          answer: 2,
          options: [
            ['A Windows batch file', 'Batch files have no such first line.'],
            ['VBScript', 'That one runs in Windows’ script host.'],
            ['A shell script', 'The first line names the shell that runs it.'],
          ],
        },
        {
          q: 'A user forwards you an email with `fix-outlook.vbs` attached and asks you to run it on her PC. What do you do?',
          answer: 1,
          options: [
            ['Run it, because `.vbs` files are only text', 'A text file of commands can do anything those commands can do.'],
            ['Do not run it', 'Scripts are run only from a KB article or the company’s script share.'],
            ['Rename it to `.bat` and run it', 'A new name does not make it safe.'],
          ],
        },
      ],
    },
    {
      title: 'What Scripts Are For, and What Can Go Wrong', at: [6, 7, 8, 9, 10], after: { 10: 'riskSort' },
      check: {
        q: 'Thirty kiosk PCs need a restart after hours. Why is a script the right tool?',
        answer: 0,
        options: [
          ['It does the same step on every PC without anyone visiting each one', 'That is what automation is for.'],
          ['Scripts cannot make mistakes', 'A script repeats whatever is in it, mistakes included.'],
          ['Kiosk PCs cannot be restarted by hand', 'They can. It is only slow.'],
        ],
      },
      more: [
        {
          q: 'A new script will change a setting on every sales laptop. What should happen before it runs on all of them?',
          answer: 1,
          options: [
            ['Run it on all of them at night, so nobody notices', 'Night does not make a wrong line right.'],
            ['Test it on one spare PC or a virtual machine', 'A mistake shows up where it hurts no one.'],
            ['Email the sales team an apology in advance', 'That plans for the failure and does not prevent it.'],
          ],
        },
        {
          q: 'A script keeps opening new browser windows until the PC stops responding. Which of the exam’s risks is that?',
          answer: 2,
          options: [
            ['Unintentionally introducing malware', 'Nothing unknown was brought in.'],
            ['Inadvertently changing system settings', 'No setting was changed.'],
            ['A crash from mishandling resources', 'It used memory until none was left.'],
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

// Lines sorted one at a time, all with the same choices. lines: [text, right choice, why].
function its05Sort(key, heading, choices, lines) {
  return its05Kit().pickLines(key, heading, lines.map(([line, answer, why]) => [line, choices, answer, why]));
}

// Steps that show one at a time, on a button. The step a click reveals is
// announced (its own live region). The last one takes focus instead (data-k of
// the button it replaces), so focus stays beside it.
function its05Steps(key, heading, items) {
  const k = its05Kit();
  const shown = Math.min(items.length, Math.max(1, Number(k.ui(key, '1')) || 1));
  const newest = (i) => (i + 1 !== shown || shown === 1 ? '' : shown === items.length ? ` tabindex="-1" data-k="${key}-next"` : ` data-live="${key}" aria-live="polite"`);
  return `<div class="hdl-part"><p class="hdl-part-label">${k.text(heading)}</p>
    <ol class="hdl-lines">${items.slice(0, shown).map((item, i) => `<li${newest(i)}>${item}</li>`).join('')}</ol>
    <p class="hdl-count">${shown} of ${items.length} steps</p>
    ${shown < items.length ? `<button type="button" class="hdl-continue" data-hdl-set="${key}" data-value="${shown + 1}" data-k="${key}-next">Go to Step ${shown + 1}</button>` : ''}</div>`;
}

// 7.6 page 2: one group of the roles table, each role with one ticket. The AAA
// ticket is this lesson's own example; the others are Lesson 7.1's "You see it
// break as" cells. UTM has none.
const ITS05_ROLE_TICKETS = {
  Fileshare: 'A mapped drive is gone, or “access denied” on one folder',
  'Print servers': 'A floor’s printing stops at once',
  'Mail servers': 'Mail queues, or external mail bounces',
  'Web servers': 'A site is down for everyone',
  DNS: '“Can’t find the server”; one name fails while addresses work',
  Syslog: 'Evidence is missing when something is investigated',
  AAA: 'The VPN rejects everyone',
  NTP: 'Sign-ins fail with clock errors (taught in Module 10)',
};
function its05ExamRoles(key, table) {
  return its05Kit().explorer(key, {
    caption: table.caption,
    head: [...table.head, 'One ticket'],
    rows: table.rows.map((row) => [...row, ITS05_ROLE_TICKETS[row[0]] || '']),
  }, 'Click each role to see its detail.', 'roles');
}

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
  apply(blocks) {
    const k = its05Kit();
    const steps = [['See what applied', blocks[10].ul[0]], ['Apply again', blocks[10].ul[1]], ['Say what you found', blocks[11].p]];
    return its05Steps('apply', 'Try it: work through the steps in order.', steps.map(([name, line], i) => `<strong>Step ${i + 1} · ${name}</strong><br>${k.text(line)}`));
  },
  // A block another part on its page already shows.
  shown() {
    return '';
  },
  dora() {
    return its05Kit().order('dora', 'Try it: put the four messages in order.', ['Discover', 'Offer', 'Request', 'Acknowledge']);
  },
  rolesUse(blocks) {
    return its05ExamRoles('rolesUse', blocks[7].table);
  },
  rolesBehind(blocks) {
    return its05ExamRoles('rolesBehind', blocks[8].table);
  },
  rolesEdge(blocks) {
    return its05ExamRoles('rolesEdge', blocks[9].table);
  },
  accountSort() {
    return its05Sort('accountSort', 'Try it: local, Microsoft or domain?', ['Local', 'Microsoft', 'Domain'], [
      ['`whoami` shows `FRONTDESK-PC\\temp`', 'Local', 'The PC’s own name comes first.'],
      ['Signs in with a personal email address and gets the Microsoft Store', 'Microsoft', 'It is tied to an email address, not to a company.'],
      ['`whoami` shows `northstar\\gkim`', 'Domain', 'The domain’s name comes first.'],
      ['The account exists on one laptop and nowhere else', 'Local', 'A local account lives on one PC.'],
    ]);
  },
  // Each back is the row's "Know this" cell.
  signInCards(blocks) {
    const k = its05Kit();
    const { rows } = blocks[5].table;
    const fronts = [['PIN', 1], ['Fingerprint', 2], ['Facial recognition', 3], ['User name and password', 0], ['Single sign-on', 5]];
    return k.cards('signInCards', fronts.map(([name, row]) => ({ name, front: '', back: `<p>${k.text(rows[row][3])}</p>` })), 'Click to see what to know');
  },
  uacSort() {
    return its05Sort('uacSort', 'Try it: approve it, or stop?', ['Approve', 'Stop'], [
      ['You opened Disk Management, and the prompt shows Microsoft Windows as the verified publisher', 'Approve', 'You started it, and it is signed.'],
      ['A prompt appears while you are reading email, publisher Unknown', 'Stop', 'You did not start it, and nobody vouches for it.'],
      ['You chose Run as administrator on Command Prompt for `sfc`', 'Approve', 'You started it, and it is part of Windows.'],
      ['A download named `invoice.pdf.exe` asks to make changes', 'Stop', 'A document does not need to change Windows.'],
    ]);
  },
  protection() {
    const k = its05Kit();
    const steps = ['Open Virus & threat protection', 'Read Real-time protection (Off)', 'Turn it on', 'Open Protection updates', 'Check for updates', 'Read “Last update: today”', 'Run a Quick scan'];
    return its05Steps('protection', 'Try it: bring protection up to date.', steps.map((step, i) => `<strong>Step ${i + 1}</strong><br>${k.text(step)}`));
  },
  ruleSort() {
    return its05Sort('ruleSort', 'Try it: app rule or port rule?', ['App Rule', 'Port Rule'], [
      ['Let the softphone receive calls', 'App Rule', 'The opening follows one program.'],
      ['Open TCP 3389 to this PC', 'Port Rule', 'A numbered port, open to whatever listens on it.'],
      ['Let the approved meeting app share a screen on the home network', 'App Rule', 'One program, on one profile.'],
      ['Allow UDP 5060 from anywhere', 'Port Rule', 'A port, with no program named.'],
    ]);
  },
  encryptSort() {
    return its05Sort('encryptSort', 'Try it: which one fits?', ['BitLocker', 'BitLocker To Go', 'EFS'], [
      ['A laptop is stolen from a car', 'BitLocker', 'The whole drive is unreadable without the key.'],
      ['Client files travel on a USB stick', 'BitLocker To Go', 'It encrypts a removable drive.'],
      ['One spreadsheet, kept private from others who use the same PC', 'EFS', 'It encrypts single files for one user.'],
      ['The drive asks for a password when it is plugged in', 'BitLocker To Go', 'A removable drive unlocks with a password.'],
    ]);
  },
  // Gray or black is said in words; the faded tick only repeats it.
  inherit() {
    const k = its05Kit();
    const current = k.ui('inherit', 'on');
    const on = current === 'on';
    const groups = on ? ['GG-HR-Users', 'GG-HR-Readers', 'GG-HR-Contributors'] : ['GG-HR-Compensation'];
    return `<div class="hdl-part"><p class="hdl-part-label">Same folder. Who can open it now?</p>
      ${k.toggle('inherit', [['on', 'Inheritance On'], ['off', 'Inheritance Off']], current)}
      <div class="hdl-detail" data-live="inherit" aria-live="polite"><strong>Compensation</strong>
      <ul class="hdl-lines">${groups.map((group) => `<li><i class="ri-check-line${on ? ' its05-tick-gray' : ''}" aria-hidden="true"></i> ${group} · ${on ? 'gray tick' : 'black tick'}</li>`).join('')}</ul></div></div>`;
  },
  profileTab() {
    return its05Kit().explorer('profileTab', {
      caption: 'A sample user’s Profile tab', head: ['Setting', 'Shows', 'What it means'], rows: [
        ['Logon script', '`map-drives.bat`', 'runs at every sign-in'],
        ['Home folder', 'Connect H: to `\\\\NS-FILE01\\Home\\%username%`', 'private, and backed up with the server'],
      ],
    }, 'Click each setting.', 'settings');
  },
  // Each step shows its table row: page 3's jobs, and page 2's Logon script.
  firstSignIn(blocks) {
    const jobs = blocks[13].table;
    const settings = blocks[8].table;
    const row = (table, i) => table.head.slice(1).map((head, c) => `**${head}:** ${table.rows[i][c + 1]}`).join(' · ');
    return its05Kit().pipeline('firstSignIn', 'A new starter’s first sign-in.', [
      { name: 'The PC joins the domain', detail: row(jobs, 0) },
      { name: 'Its object is moved to the department OU', detail: row(jobs, 1) },
      { name: 'Policy applies', detail: row(jobs, 2) },
      { name: 'The logon script maps drives', detail: row(settings, 0) },
      { name: 'Documents are redirected to the server', detail: row(jobs, 4) },
    ]);
  },
  changeKinds() {
    return its05Sort('changeKinds', 'Try it: standard, normal or emergency?', ['Standard', 'Normal', 'Emergency'], [
      ['Reserve an address for a new label printer, from the catalog', 'Standard', 'Low risk, routine and approved ahead of time.'],
      ['Move the Finance share to a new server next month', 'Normal', 'It needs review, a risk rating and the board.'],
      ['Attackers are using a flaw in the firewall’s software. Install the fix today', 'Emergency', 'A serious hole has to be closed now.'],
      ['Add a second DNS server', 'Normal', 'Not routine, and not urgent.'],
    ]);
  },
  // CHG-7801 as the guided lab's change log records it. The risk level and
  // rollback plan match that record's plan in ui/helpdesk-data.js (2026-12-30).
  lastNight() {
    const k = its05Kit();
    const form = k.ticket('good', [
      ['Number', 'CHG-7801'],
      ['Change', 'Add DNS A record for timeclock-02'],
      ['When', 'Yesterday 22:40'],
      ['Who', 'J. Keller'],
      ['State', 'Completed'],
      ['Server', 'NS-DC01'],
      ['Details', 'Added the A record timeclock-02 (10.20.30.61) for the new warehouse time clock. Completed with no errors. Nothing else on the server was touched.'],
      ['Risk level', 'Low'],
      ['Rollback plan', 'Delete the timeclock-02 A record'],
    ]);
    const steps = [
      ['Find the purpose', 'For the new warehouse time clock.'],
      ['Find the scope', 'Add DNS A record for timeclock-02. Nothing else on the server was touched.'],
      ['Find the date and time (inside which window?)', 'Yesterday 22:40, inside a maintenance window: Tuesdays and Thursdays, 22:00 to 24:00.'],
      ['Find the risk level', 'Low'],
      ['Find the rollback plan', 'Delete the timeclock-02 A record.'],
      ['Find who implemented it', 'J. Keller'],
    ];
    return form + its05Steps('lastNight', 'Try it: read last night’s change.', steps.map(([name, found], i) => `<strong>Step ${i + 1} · ${name}</strong><br>${k.text(found)}`));
  },
  // Who does each step comes from page 3's table (block 14). The lesson names
  // nobody for the request form or risk analysis, so they show what it does say.
  changeFlow(blocks) {
    const { rows } = blocks[14].table;
    const who = (i) => `**Who:** ${rows[i][2]}`;
    return its05Kit().pipeline('changeFlow', 'A change from start to finish.', [
      { name: 'Request form', detail: 'Every change starts as a request form.' },
      { name: 'Peer review', detail: who(0) },
      { name: 'Risk analysis', detail: blocks[8].table.rows[0][1] },
      { name: 'Change board approval', detail: who(1) },
      { name: 'Implementation in the window', detail: who(2) },
      { name: 'End-user acceptance', detail: who(3) },
      { name: 'Closed', detail: blocks[17].p },
    ]);
  },
  // One box per plan, opened on a click.
  restoreNeeds() {
    const k = its05Kit();
    const rows = [
      ['Incremental plan', 'Sunday’s full, then Monday, Tuesday and Wednesday'],
      ['Differential plan', 'Sunday’s full, then Wednesday’s differential'],
      ['Synthetic full on Wednesday', 'Wednesday’s synthetic full alone'],
    ];
    const open = k.seen('restoreNeeds');
    return `<div class="hdl-part"><p class="hdl-part-label">What do you need to restore Thursday morning? Open each box.</p>
      <div class="its10-table-wrap" tabindex="0" role="region" aria-label="What do you need to restore Thursday morning?"><table class="its10-table"><thead><tr><th scope="col">Plan</th><th scope="col">To restore, you need</th></tr></thead>
      <tbody>${rows.map(([plan, need], i) => {
    const shown = open.includes(String(i));
    return `<tr><th scope="row">${plan}</th><td>${k.button('add', 'restoreNeeds', i, shown, 'hdl-find', shown ? `<i class="ri-check-line" aria-hidden="true"></i> ${need}` : `<i class="ri-eye-line" aria-hidden="true"></i> Show<span class="its01-sr-only"> ${plan}</span>`, 'aria-expanded')}</td></tr>`;
  }).join('')}</tbody></table></div>
      <p class="hdl-count" data-live="restoreNeeds" aria-live="polite">${open.length} of ${rows.length} boxes opened</p></div>`;
  },
  restoreFlow() {
    return its05Kit().verifyFlow('Where should the restore go?', [
      { title: 'Is the current file gone or ruined?', block: { ul: ['**No:** Restore to another location. The user compares.', '**Yes:** Has anyone else worked on it since the backup?'] } },
      { title: 'Has anyone else worked on it since the backup?', block: { ul: ['**Yes:** Another location, and tell the folder’s owner.', '**No:** Restore in place, with the owner’s yes.'] } },
    ]);
  },
  rotationSort() {
    return its05Sort('rotationSort', 'Try it: son, father or grandfather?', ['Son', 'Father', 'Grandfather'], [
      ['Last night’s backup, kept for a week', 'Son', 'Daily backups are the sons.'],
      ['The month-end backup, kept for a year', 'Grandfather', 'Monthly backups are kept longest.'],
      ['Friday’s weekly backup, kept for a month', 'Father', 'Weekly backups sit in the middle.'],
    ]);
  },
  runsIn() {
    return its05Sort('runsIn', 'Try it: where does it run?', ['Windows', 'Linux or macOS', 'A Web Browser'], [
      ['`map-drives.bat`', 'Windows', 'Batch files run in Command Prompt.'],
      ['`cleanup.sh`', 'Linux or macOS', 'Shell scripts run in a Linux or macOS shell.'],
      ['`Get-Inventory.ps1`', 'Windows', 'PowerShell scripts end in .ps1.'],
      ['`menu.js` on a web page', 'A Web Browser', 'JavaScript runs inside the browser.'],
    ]);
  },
  riskSort() {
    return its05Sort('riskSort', 'Try it: which risk is this?', ['Malware', 'Changed Settings', 'Crash'], [
      ['A script found on a forum also installs a “helper” program', 'Malware', 'Nobody checked what came with it.'],
      ['A script starts Notepad again and again until the PC freezes', 'Crash', 'It used up the PC’s memory.'],
      ['After the script ran, every PC’s time zone was wrong', 'Changed Settings', 'One wrong line, repeated everywhere.'],
    ]);
  },
};
