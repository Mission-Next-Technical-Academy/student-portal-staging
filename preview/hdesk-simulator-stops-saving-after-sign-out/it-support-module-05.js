/* Module 7 (key its-05) — IT Help Desk & Career Accelerator ('it-support').
 * Fictional org, tickets, and policy text; no real systems are involved.
 *
 * This file holds the Learn It content and Module 7's labs:
 *   - Four filed lessons shown as twelve lessons (2026-12-30). Reading N is
 *     Lesson 7.N. its-05-lesson-01 holds Reading 1, its-05-lesson-02 holds
 *     Readings 2, 3, 6 and 8, its-05-lesson-03 holds Readings 4, 10, 11 and
 *     12, and its-05-lesson-04 holds Readings 5, 7 and 9. New readings go
 *     after the older ones, so the older readings' block positions never move.
 *   - Four checks, steps 7.13 to 7.16: the program check (six questions) and
 *     three A+ checks (twelve questions each), each with a "why" line for a
 *     right answer and an "if wrong" line for each wrong one.
 *
 * The shared engine (it-support-learn-engine.js) draws Module Home, the
 * lessons one page at a time (pages: it-support-module-05-player.js), the
 * Knowledge Check and the Prove It screens from this data.
 *
 * Block types (HdeskLearn's blocks): h (sub-heading), h5 (a smaller heading
 * under it), p, ul, ol, note ({ title, text }), table ({ caption, head, rows })
 * and diagram (a key of ITS05_DIAGRAMS). In p, ul, ol and table text, **...**
 * is emphasized and `...` is inline code. bin/its-curriculum-check.js reads
 * each filed lesson's title and minutes from this file: the title must
 * match portal/data.js, and the minutes are the filed lesson minutes plus that
 * lesson's share of the lab (180 / 180 / 120 / 240, the checker's mapping). A
 * lesson entry keeps its title and minutes on one line, and nothing else here
 * may put a minutes value right after a title.
 */

// The "Coming up" line for Readings 6 to 12: it names the labs and nothing in them.
const ITS05_NEXT_LABS = 'The guided lab (Lab 7.17) and the practice tickets (Lab 7.18).';

const ITS05_LESSONS = [
  {
    id: 'its-05-lesson-01', number: '7.1', icon: 'ri-server-line',
    title: 'Windows Server Roles & Server Manager', minutes: 180,
    learn: [
      'Say what each server role does, and what breaks for users when it stops',
      'Recognize the appliances and edge servers you meet by name',
      'Say what a Tier 1 technician may and may not do on a server',
    ],
    blocks: [
      { h: 'Reading 1 · What Servers Do, and Where Your Job Stops', comingUp: 'Read the servers in Server Manager in the guided lab (Lab 7.17).' },
      { p: 'A server does jobs for everyone. Each job is called a **role**.' },
      { ul: [
        '**AD DS** (Active Directory Domain Services) stores every user, computer and group and checks sign-ins; a server running it is a **domain controller**.',
        '**DNS** turns names into IP addresses, and Active Directory cannot work without it.',
        '**DHCP** hands out IP addresses automatically.',
        '**File and Storage Services** shares folders.',
        '**Print Services** shares printers and holds their queues.',
      ] },
      { table: {
        caption: 'Server roles at Northstar, and what each one does',
        head: ['Role', 'What it does', 'You see it break as'],
        rows: [
          ['AD DS (Active Directory Domain Services)', 'Stores every user, computer and group, and checks sign-ins. A server running it is a domain controller', 'Nobody can sign in; “no logon servers available”'],
          ['DNS', 'Turns names into IP addresses. Active Directory cannot work without it', '“Can’t find the server”; one name fails while addresses work'],
          ['DHCP', 'Hands out IP addresses automatically, from a scope', 'A device has a 169.254 address, or a whole area has none'],
          ['File and Storage Services', 'Shares folders over the network', 'A mapped drive is gone, or “access denied” on one folder'],
          ['Print Services', 'Shares printers and holds their queues', 'A floor’s printing stops at once'],
          ['Mail server', 'Sends and receives email for the company', 'Mail queues, or external mail bounces'],
          ['Web server', 'Serves the intranet and web applications', 'A site is down for everyone'],
          ['Syslog server', 'Collects logs from many devices in one place', 'Evidence is missing when something is investigated'],
          ['AAA / authentication server', 'Authentication, authorization and accounting: who you are, what you may do, what you did', 'VPN or Wi-Fi sign-ins fail for everyone'],
          ['Database server', 'Stores the data an application works with', 'An app opens but shows no data'],
          ['NTP (Network Time Protocol)', 'Keeps every machine’s clock in step', 'Sign-ins fail with clock errors (taught in Module 10)'],
        ],
      } },
      { p: 'Four more roles you will meet by name rather than by hand.' },
      { ul: [
        'A **mail server** sends and receives the company’s email.',
        'A **web server** serves the intranet and web applications.',
        'A **database server** stores the data an application works with, which is why an app can open perfectly and still show you nothing.',
        'An **NTP server** (Network Time Protocol) keeps every machine’s clock in step, which matters more than it sounds: sign-ins fail when a clock drifts too far.',
      ] },
      { p: 'Two more that sit at the edge of the network.' },
      { ul: [
        'A **syslog server** collects logs from many devices in one place, so the evidence outlives the device.',
        'An **AAA** or authentication server answers three questions — authentication (who are you), authorization (what may you do) and accounting (what did you do) — and it is usually what Wi-Fi and VPN sign-ins check against.',
      ] },
      { p: 'Then the appliances.' },
      { ul: [
        'A **spam gateway** filters junk and malicious email before it reaches the mail server.',
        'A **UTM** (unified threat management) box does firewall, antivirus, filtering and intrusion prevention in one.',
        'A **load balancer** spreads traffic across several servers, so one slow server doesn’t take a whole service down.',
        'A **proxy server** goes to the web on a user’s behalf, which is what lets it filter and cache.',
        'Every company has some **legacy or embedded systems** — old machines, industrial controllers (**SCADA**) and smart devices (**IoT**) — that often can’t be patched at all. You report those; you don’t experiment on them.',
      ] },
      { table: {
        caption: 'Internet appliances and the odd ones out',
        head: ['Appliance', 'What it does'],
        rows: [
          ['Spam gateway', 'Filters junk and malicious email before it reaches the mail server'],
          ['UTM (unified threat management)', 'One box doing firewall, antivirus, filtering and intrusion prevention'],
          ['Load balancer', 'Spreads traffic across several servers so one slow server doesn’t take a service down'],
          ['Proxy server', 'Goes to the web on a user’s behalf, filters it and caches it'],
          ['Legacy and embedded systems, SCADA, IoT', 'Old machines, industrial controllers and smart devices that often can’t be patched. You report them, you don’t experiment on them'],
        ],
      } },
      { p: '**Server Manager** shows which roles are installed and flags a service that isn’t running. As a Tier 1 technician you observe, check and document. You do not reconfigure servers, and you do not add or remove roles.' },
      { p: 'Restarting a service on a shared server affects everyone using it, so you start a stopped one only when a runbook (a KB article) allows it, after reading the logs, and with a note saying what you did. Otherwise you escalate, with evidence.' },
      { diagram: 'servers' },
    ],
  },
  {
    id: 'its-05-lesson-02', number: '7.2', icon: 'ri-folder-shared-line',
    title: 'File Sharing, Permissions & DNS/DHCP Role Awareness', minutes: 180,
    learn: [
      'Read a share’s two permission layers and say what a named person can actually do',
      'Say why permissions are given to security groups, never to one person',
      'Decide whether a missing share is one person’s problem or everyone’s',
      'Read the five DNS record types you will meet',
      'Say what a scope, lease, reservation, exclusion and VLAN are on the DHCP screen',
      'Tell a device’s address problem from a server’s',
    ],
    blocks: [
      { h: 'Reading 2 · File Shares, and the Shape of an “access denied”' },
      { p: 'A shared folder is reached by its **UNC Path**, `\\\\SERVER\\Share`, over a protocol called **SMB**, which uses **TCP port 445**.' },
      { p: 'If you can’t tell whether a share is broken or a server is unreachable, that port is the answer: `Test-NetConnection NS-FILE01 -Port 445`.' },
      { p: 'Two layers of permission apply to every share, and they are set in two different places.' },
      { ul: [
        '**Share permissions** apply to anyone reaching the folder over the network.',
        '**NTFS permissions** apply to the folder itself, whether you reach it over the network or sit at the machine.',
        '**The user gets the more restrictive of the two.** A share that says Change and a folder that says Read gives the user Read, and nothing about that is broken — it is how a read-only share is built.',
      ] },
      { table: {
        caption: 'The two permission layers on a share',
        head: ['', 'Share permissions', 'NTFS permissions'],
        rows: [
          ['Where they are set', 'On the share, for network access', 'On the folder itself'],
          ['Who they apply to', 'Anyone reaching it over the network', 'Everyone, on the network or signed in at the machine'],
          ['How they combine', '**The user gets the more restrictive of the two**', 'Same rule'],
          ['Who they are given to', 'Security groups, never individuals', 'Security groups, never individuals'],
          ['What a Tier 1 technician does', 'Reads both and reports what they say', 'Reads both and reports what they say'],
        ],
      } },
      { diagram: 'permissions' },
      { p: 'Permissions are given to **security groups**, never to one person. A security group is a named list of accounts that exists to be given access to something; you’ll see Northstar’s as `GG-Finance-Contributors`, `GG-HR-Readers`, `GG-Operations-Drive`.' },
      { p: 'There is a second kind, a **distribution group**, which is only an email list and grants no access at all.' },
      { p: 'When you want to answer “who can edit this?”, you open the group’s members, not the folder.' },
      { p: 'Now the triage question, which is the same one every time.' },
      { ul: [
        '**One person** can reach the server but gets “access denied” on one folder: that is a permission or group problem, and Module 8 is where you fix it.',
        '**Everyone** has lost the share: that is the server, the service or the network, and it is an escalation.',
      ] },
      { p: 'The same question answers a missing drive, a name that won’t resolve, and a device with no address.' },
      { h: 'Reading 3 · DNS and DHCP, as Roles', comingUp: 'Read a file share’s two permission layers in the guided lab (Lab 7.17), then work the Finance drive ticket in Lab 7.18. Read the DNS and DHCP screens in the guided lab (Lab 7.17), and work the time clock ticket in Lab 7.18.' },
      { p: '**DNS** turns names into addresses, and the zone is the list it reads from. You will read five record types.' },
      { ul: [
        'An **A** record maps a name to an IPv4 address (`files` → 10.20.0.30).',
        'An **AAAA** record does the same for IPv6.',
        'A **CNAME** points one name at another name, so `purchasing` can follow `ns-app01` wherever it moves.',
        'An **MX** record (mail exchanger) tells other companies’ mail systems where to deliver email for the domain.',
        'A **TXT** record holds free text, and email checks live there: **SPF** says which servers may send as the domain, **DKIM** adds a signature, and **DMARC** says what a receiving system should do when those checks fail.',
      ] },
      { table: {
        caption: 'DNS record types a Tier 1 technician meets',
        head: ['Record', 'What it maps', 'Example at Northstar'],
        rows: [
          ['A', 'A name to an IPv4 address', '`files` → 10.20.0.30'],
          ['AAAA', 'A name to an IPv6 address', 'The same host, written the long way'],
          ['CNAME', 'A name to another name (an alias)', '`purchasing` → `ns-app01.northstar.example`'],
          ['MX (mail exchanger)', 'Where a domain’s email is delivered', '`northstar.example` → `mail.northstar.example`'],
          ['TXT', 'Free text, used for email checks: SPF (who may send), DKIM (a signature), DMARC (what to do when a check fails)', '`v=spf1 include:...`'],
        ],
      } },
      { p: '**DHCP** hands out addresses from a **scope**: the range of addresses it may give out on one network.' },
      { ul: [
        'Each address it hands out is a **lease**, held for a set time and then renewed.',
        'A **reservation** keeps one address for one device, matched by that device’s hardware address — printers, scanners and time clocks need one, because other systems connect to them by address.',
        'An **exclusion** is the opposite: addresses inside the scope that the server must never hand out, usually because servers or switches already use them.',
      ] },
      { p: 'A scope serves one network (a subnet). A **VLAN** is a separate network running over the same physical wiring, which is how the warehouse, the guest Wi-Fi and the office can share a building without sharing a network. At Northstar each VLAN is its own subnet, so one scope serves one VLAN.' },
      { p: 'A device plugged into a port on a different VLAN gets its address from that VLAN’s scope, not this one — so “it gets no address here” can mean the device is somewhere else entirely.' },
      { table: {
        caption: 'DHCP words, and what each one means on the screen',
        head: ['Word', 'What it means', 'Why it matters'],
        rows: [
          ['Scope', 'The range of addresses a server may hand out on one network', 'One scope serves one VLAN'],
          ['Lease', 'One address, handed to one device, for a set time', 'A lease list shows who has what, and when it expires'],
          ['Reservation', 'An address kept for one device, by its hardware address', 'Printers, time clocks and scanners need the same address every time'],
          ['Exclusion', 'Addresses inside the scope the server must not hand out', 'Servers and switches have fixed addresses in that range'],
          ['VLAN', 'A separate network on the same physical wiring', 'A device on the wrong VLAN gets no address from this scope'],
          ['Scope at 100%', 'No free addresses left', 'New devices get nothing, which looks to a user like “no internet”'],
        ],
      } },
      { p: 'What goes wrong, and what it looks like from the desk:' },
      { ol: [
        'One device with a `169.254.x.x` address has no lease at all.',
        'A whole area with no addresses means the scope is full or the service is down.',
        'A device that keeps changing address has no reservation.',
      ] },
      { p: 'The first is a client problem, the second is an escalation, and the third is a request.' },
      { diagram: 'scope' },

      { h: 'Reading 6 · Servers, DNS and DHCP in the Exam’s Words', comingUp: ITS05_NEXT_LABS, learn: [
        'Put the four DHCP messages in order, and say what a lease carries',
        'Say when a lease renews, and why a relay agent exists',
        'Match each server role to the detail the exam asks about',
        'Read a syslog severity number',
      ] },
      { p: 'Lesson 7.3 taught the DHCP screen: scope, lease, reservation, exclusion. This page is what happens on the wire. It explains two tickets you will meet: “the lobby runs out of addresses every afternoon” and “the new branch office gets no addresses at all.”' },
      { table: {
        caption: 'DHCP in the exam’s words: The Four Messages',
        head: ['Term', 'What it means', 'Why it matters at the desk'],
        rows: [
          ['Discover', 'The device shouts to the whole network: “Is there a DHCP server?” It is a broadcast', 'A broadcast does not cross a router'],
          ['Offer', 'A server answers with an address it can lend', 'Two servers can both answer'],
          ['Request', 'The device asks for the address it was offered', 'This is also a broadcast, so every server hears which offer won'],
          ['Acknowledge', 'The server confirms. The lease starts', 'No acknowledgment means no address'],
        ],
      } },
      { table: {
        caption: 'DHCP in the exam’s words: What the Server Is Set Up With',
        head: ['Term', 'What it means', 'Why it matters at the desk'],
        rows: [
          ['Address pool', 'The range the server may lend from', 'An empty pool gives new devices nothing'],
          ['Scope options', 'What comes with the address: subnet mask, default gateway and DNS server', 'A wrong option breaks every device on that network in the same way'],
          ['Lease time', 'How long a device may keep the address', 'Many short visits need a short lease, or the pool runs dry'],
          ['Renewal', 'Halfway through the lease, the device asks its server to extend it', 'A healthy device keeps its address for months'],
          ['Relay agent', 'A helper on a network with no DHCP server. It passes requests to the server', 'Without it, a network behind a router gets no addresses'],
        ],
      } },
      { p: 'The four messages are remembered by their first letters: **DORA**.' },
      { p: 'Tier 1 reads all of this and changes none of it. The Guest Wi-Fi scope you found at 95% in the guided lab is a lease time question, and that is why HD-2190 went to Server & Identity.' },
      { note: { title: 'On the Exam', text: 'CompTIA’s list says “Leases”, “Reservations”, “Scope” and “Exclusions”. Questions about how an address is handed out use the four message names.' } },
      { p: 'Lesson 7.1 said what each server does. The exam also asks for one detail about each. Module 9 teaches the port numbers as a set. They are shown here once, so the name and the number meet.' },
      { table: {
        caption: 'Roles in the exam’s words: Servers You Use',
        head: ['On the exam', 'The detail to know', 'At Northstar'],
        rows: [
          ['Fileshare', 'Shared folders, reached over SMB on port 445', 'NS-FILE01'],
          ['Print servers', 'They hold the queue and the drivers for shared printers', 'NS-PRINT01'],
          ['Mail servers', 'SMTP sends mail. IMAP and POP3 are how an app collects it', '`mail.northstar.example`'],
          ['Web servers', 'They answer on HTTPS, port 443 (and HTTP, port 80)', 'The intranet on NS-APP01'],
        ],
      } },
      { table: {
        caption: 'Roles in the exam’s words: Servers Behind the Scenes',
        head: ['On the exam', 'The detail to know', 'At Northstar'],
        rows: [
          ['DNS', 'A fully qualified domain name (FQDN) is the whole name, such as `files.northstar.example`. A lookup walks from the root, to the top-level domain, to the domain’s own server', 'NS-DC01 and NS-DC02'],
          ['Syslog', 'Messages carry a severity from 0 to 7, and they are sent on UDP port 514', 'The network team’s log server'],
          ['AAA', 'RADIUS and TACACS+ do all three A’s. Kerberos proves who you are (authentication), and Active Directory uses it', 'Wi-Fi and VPN sign-ins'],
          ['NTP', 'Time, on UDP port 123', 'The domain controllers'],
        ],
      } },
      { table: {
        caption: 'Roles in the exam’s words: At the Edge',
        head: ['On the exam', 'The detail to know', 'At Northstar'],
        rows: [
          ['UTM', 'It can hold an IDS, which detects and alerts, and an IPS, which blocks', '`nsfw01`'],
        ],
      } },
      { p: 'Syslog’s eight severities, most urgent first: 0 Emergency · 1 Alert · 2 Critical · 3 Error · 4 Warning · 5 Notice · 6 Informational · 7 Debug.' },
      { h5: 'Why You Will See Two Names' },
      { p: 'The exam sometimes uses a different name from the one on your screen. Windows calls its file role “File and Storage Services”, and CompTIA writes “Fileshare”. When the names differ, this course shows the name on your screen first, then the exam’s name in an **On the Exam** line. Learn both: one gets the job done, the other gets the question right.' },
      { note: { title: 'On the Exam', text: 'CompTIA writes “Fileshare”, “Print servers” and “Authentication, authorization, and accounting (AAA)”. Server Manager shows “File and Storage Services” and “Print Services”.' } },

      { h: 'Reading 8 · Defender, Firewall and Encryption', comingUp: ITS05_NEXT_LABS, learn: [
        'Turn Defender’s protection back on and update its definitions',
        'Name the three firewall profiles, and tell an app rule from a port rule',
        'Choose among BitLocker, BitLocker To Go and EFS',
        'Say what Tier 1 never switches off',
      ] },
      { p: 'Windows protects itself out of the box. Open Settings › Privacy & security › Windows Security › Virus & threat protection. Module 6 taught the scans and the malware. This page is the two settings behind the tickets “Windows Security shows a red X” and “it says my protection is out of date.”' },
      { table: {
        caption: 'Defender settings a Tier 1 technician meets',
        head: ['Setting', 'What it does', 'Tier 1 move'],
        rows: [
          ['Real-time protection', 'Checks every file as it is opened or saved. It can be switched off, and Windows switches it back on after a while', 'Turn it on. Never turn it off, and never for an installer'],
          ['Protection updates', 'Downloads the newest definitions: the list of what known malware looks like. Windows calls them security intelligence', 'Check for updates, then run a Quick scan'],
          ['Tamper Protection', 'Stops other programs from changing Defender’s settings', 'Leave it on'],
          ['Exclusions', 'Folders Defender is told to skip', 'Never add one. That is Security Operations’ call'],
          ['“This setting is managed by your administrator”', 'A company policy holds the setting', 'Leave it. The policy is doing its job'],
        ],
      } },
      { p: 'A scanner is only as good as its newest definitions. A laptop that sat in a drawer for two weeks is two weeks behind.' },
      { p: 'An installer that says “turn off your antivirus first” is a warning sign. Approved software from the Software Catalog never needs it.' },
      { note: { title: 'On the Exam', text: 'CompTIA says “Defender Antivirus: Activate/deactivate” and “Update definitions”. The screen says “Real-time protection” and “Protection updates”.' } },
      { p: 'A firewall decides which network traffic may reach the PC. Windows Defender Firewall is on by default. It blocks connections coming in unless a rule allows them, and it lets connections going out through. Open Windows Security › Firewall & network protection.' },
      { table: {
        caption: 'Profiles and rules',
        head: ['Term', 'What it means', 'At Northstar'],
        rows: [
          ['Domain profile', 'Used when the PC can reach the company’s domain', 'On, set by policy'],
          ['Private profile', 'Used on a network the user marked as trusted, such as home', 'On'],
          ['Public profile', 'Used everywhere else: hotels, airports, coffee shops. The strictest', 'On, always'],
          ['App rule (“Allow an app through firewall”)', 'Lets one program receive connections. The opening exists only for that program', 'Tier 1 may allow an app that is in the Software Catalog, on Domain and Private, when KB-0150 says so'],
          ['Port rule (an inbound rule for a TCP or UDP port)', 'Opens a numbered port for any program that listens on it', 'Network Operations only. Tier 1 reads port rules and never makes one'],
        ],
      } },
      { p: 'Each profile has its own on and off switch. Switching one off “just to test” removes the protection for everything on the PC, so it is not a Tier 1 step. If you believe the firewall is blocking an approved app, look at its rules.' },
      { note: { title: 'On the Exam', text: 'CompTIA says “Firewall: Activate/deactivate, Port security, Application security”. The screen says “Firewall & network protection”, “Allow an app through firewall” and, under Advanced settings, “Inbound Rules”.' } },
      { p: 'Lesson 5.3 taught BitLocker recovery: the 48-digit key, the Key ID and the caller check. This page is the rest of the family. All three scramble data so that it is unreadable without the key. What differs is what they cover.' },
      { table: {
        caption: 'Three ways Windows encrypts',
        head: ['Tool', 'What it encrypts', 'Unlocked by', 'Know this'],
        rows: [
          ['BitLocker', 'A whole drive inside the PC, Windows included', 'The TPM chip at start-up. The recovery key when something changed', 'Only an administrator turns it on. Northstar’s laptops have it on, with the key stored in Active Directory'],
          ['BitLocker To Go', 'A whole removable drive: a USB stick or an external disk', 'A password the user types when it is plugged in', 'It has a recovery key of its own. Never save that key on the same drive'],
          ['Encrypting File System (EFS)', 'One file or one folder', 'The certificate of the user who encrypted it, kept in that user’s profile', 'Any user can turn it on, on Pro, Enterprise and Education. Windows Home has no EFS. Other people get “access denied”, even with full permissions'],
        ],
      } },
      { ul: [
        '**Suspending BitLocker** pauses protection for a firmware update, so the laptop does not ask for the recovery key at the next start. Desktop Support does it and resumes it afterward.',
        '**EFS is set** in a file’s Properties › Advanced › “Encrypt contents to secure data”. If the user’s profile is lost and no recovery agent was set up, the file is lost with it. Northstar does not use EFS on shared folders.',
        '**An encrypted USB drive** opens on another Windows PC with its password. A Mac cannot open it without extra software.',
      ] },
      { note: { title: 'On the Exam', text: 'CompTIA writes “BitLocker-To-Go”. Microsoft writes “BitLocker To Go”.' } },
    ],
  },
  {
    id: 'its-05-lesson-03', number: '7.3', icon: 'ri-file-list-3-line',
    title: 'Logs, Services & Change Discipline', minutes: 120,
    learn: [
      'Read a service’s status and the account it logs on as',
      'Recognize System events 7031, 7034 and 7038, and put them in a ticket',
      'Read the change log before you build a theory',
      'Say when to start a service once, and when to escalate',
    ],
    blocks: [
      { h: 'Reading 4 · Logs, Services and Change Discipline', comingUp: 'Read a server’s services, its System log and the change log in the guided lab (Lab 7.17), and work the Print Spooler ticket in Lab 7.18.' },
      { p: 'Every role runs as one or more **services**: background programs that start with the server and keep running with nobody signed in.' },
      { p: 'On the Services screen you read a service’s name, whether it is Running, whether it starts automatically, and the column that matters most on a server — **Log On As**.' },
      { p: 'Most services sign in as the machine itself. Some sign in as a **service account**: an account created for a program rather than a person, with a password nobody types.' },
      { p: 'When that account’s password expires, or it gets locked out, the service simply won’t start, and nothing about the application will tell you that. It is one of the few server faults you can recognize from the desk in seconds, once you know where to look.' },
      { p: 'Where to look is the server’s **System log**. Three event IDs are worth knowing by sight.' },
      { ul: [
        '**7031** and **7034** both mean a service stopped unexpectedly — 7031 when Windows tried to recover it, 7034 when it didn’t.',
        '**7038** means the account a service signs in as could not log on, which points at the service account, not the service.',
      ] },
      { p: 'Read the event, note its ID and its time, and put both in the ticket. “The spooler stopped” is a symptom; “System 7034 at 08:12, first in 30 days” is evidence.' },
      { p: 'Then read the **change log** before you build a theory. It lists what the company changed and when: a number, a time, what was done, who did it, and whether it finished.' },
      { p: 'A change that lines up with the start of a symptom is the fastest evidence you will ever find — and it is evidence, not proof, so you name it in the ticket and let the change’s owner confirm it.' },
      { p: 'A change window with nothing in it is worth saying too: “no change in the six hours before it started” saves the next tier the same search.' },
      { diagram: 'timeline' },
      { p: 'Finally, the boundary. The Service Desk may **start** one named service, once, when a runbook allows it (KB-0100).' },
      { p: 'It may never stop a service, restart one in place, or reboot a server — those affect everyone using that server, and they destroy the evidence of why it happened.' },
      { p: 'If the same service stops twice, that is not a second restart; that is an escalation with both events attached.' },
      { p: 'A server volume filling up is the same kind of boundary. Read the volume’s size and free space on the server’s volume list, work out how fast it is growing, and put the numbers and the rate in the ticket.' },
      { p: '**Delete nothing and move nothing**: the files are not yours, and they may be someone’s only copy. Escalate to Server & Identity with the numbers (KB-0101).' },
      { table: {
        caption: 'What a Tier 1 technician may do on a server, and what to escalate',
        head: ['You may', 'You never'],
        rows: [
          ['Open Server Manager, Services, the event logs, the file server, DNS, DHCP and the change log, and read them', 'Add, remove or reconfigure a role'],
          ['Run a read-only check (`Get-Service`, `Test-NetConnection`)', 'Change a share or NTFS permission'],
          ['Start one named stopped service, once, when a runbook (KB) allows it, after reading the logs, and write a note', 'Restart a server, or start a service a second time'],
          ['Read a change-log entry and name it in a ticket', 'Delete or move anyone’s files on a server'],
          ['Escalate to Server & Identity with evidence', 'Add a user to a group to “make it work”'],
        ],
      } },

      { h: 'Reading 10 · Change Management', comingUp: ITS05_NEXT_LABS, learn: [
        'Sort a change into standard, normal or emergency',
        'Fill in a change request: purpose, scope, timing, risk and the way back',
        'Say what a maintenance window and a change freeze are',
        'Name the three checks around a change: peer review, approval and end-user acceptance',
      ] },
      { p: 'Lesson 7.4 taught you to read the change log before you build a theory. This lesson is how a change gets into that log. **Change management** is the set of steps a company uses so that a change to a shared system is planned, approved and recorded.' },
      { table: {
        caption: 'Change types',
        head: ['Type', 'What it is', 'Approval', 'At Northstar'],
        rows: [
          ['Standard change', 'Low risk, done often, done the same way every time', 'Approved ahead of time. No meeting', 'A catalog item, such as “Network device reservation”'],
          ['Normal change', 'Everything that is neither standard nor an emergency', 'Reviewed, risk-rated and approved by the change board before it is scheduled', 'A new share, a new printer on the print server, a policy change'],
          ['Emergency change', 'It must happen now, to restore a service or close a serious hole', 'Approved fast, by fewer people. Still recorded, and reviewed afterward', 'Putting back what a failed change broke'],
        ],
      } },
      { p: 'The type decides the timetable. A standard change can be booked today. A normal change waits for the board. An emergency change does not wait, and it is never a way around the wait: “the meeting is at three” makes a request urgent, not an emergency.' },
      { p: 'Tier 1’s part: read changes, request standard ones, and hand everything else to the team that owns the system. Tier 1 never makes a change on a shared system because someone asked nicely or loudly.' },
      { note: { title: 'On the Exam', text: 'CompTIA says “Change board approvals”. The board’s full name is the change advisory board (CAB).' } },
      { p: 'Every change starts as a request form. Its fields are the exam’s list, and each one answers a question someone will ask if the change goes wrong.' },
      { table: {
        caption: 'The change request form: What and Why',
        head: ['Field', 'The question it answers', 'Example: a reservation for a new printer'],
        rows: [
          ['Purpose of the change', 'Why are we doing this?', 'The shipping system prints to this printer by address'],
          ['Scope of the change', 'How much is touched, and how many people?', 'One device, on the Warehouse network'],
          ['Affected systems/impact', 'Which systems, and what will users notice?', 'NS-DHCP01 and the DNS zone. No outage'],
        ],
      } },
      { table: {
        caption: 'The change request form: When',
        head: ['Field', 'The question it answers', 'Example: a reservation for a new printer'],
        rows: [
          ['Date and time of change', 'When, and for how long?', 'Thursday, 22:00, ten minutes'],
          ['Maintenance window', 'A set time for changes, when few people are working', 'Tuesdays and Thursdays, 22:00 to 24:00'],
          ['Change freeze', 'A period when no changes are allowed, except emergencies', 'The last three business days of each month'],
        ],
      } },
      { table: {
        caption: 'The change request form: If It Goes Wrong',
        head: ['Field', 'The question it answers', 'Example: a reservation for a new printer'],
        rows: [
          ['Risk analysis and risk level', 'What could go wrong, and how bad would it be? Low, moderate or high', 'Low: easy to undo, not a critical service'],
          ['Rollback plan', 'The steps that put things back if the change fails', 'Remove the reservation and the record'],
          ['Backup plan', 'The copy made before the change, so there is something to go back to', 'The scope is exported first'],
          ['Sandbox testing', 'Trying the change in a safe copy before the real system', 'The template was tested when it was approved'],
        ],
      } },
      { table: {
        caption: 'The change request form: Who',
        head: ['Field', 'The question it answers', 'Example: a reservation for a new printer'],
        rows: [
          ['Responsible staff members', 'Who asked, who does it, who answers questions', 'Facilities, Server & Identity, the Service Desk'],
          ['Documented business processes', 'The written description of how the work is done today, so everyone can see what the change touches', 'KB-0149, and the dock’s printing steps'],
        ],
      } },
      { p: 'The rollback plan and the backup plan work as a pair: the plan says how to go back, and the backup is what you go back to. The rollback plan is also called the backout plan.' },
      { p: 'A change asked for inside a freeze is moved to the next window. Only an emergency change goes ahead during a freeze.' },
      { note: { title: 'On the Exam', text: 'CompTIA lists the rollback plan, backup plan, sandbox testing and responsible staff members under “Documented business processes”, and the rest under “Change management”.' } },
      { p: 'Three checks surround a change. Skipping any one of them is how a “completed” change turns into nine phone calls the next morning.' },
      { table: {
        caption: 'The checks around a change',
        head: ['Check', 'When', 'Who', 'What it catches'],
        rows: [
          ['Peer review', 'Before the form is submitted', 'Another technician, ideally from a team the change touches', 'What the author could not see from where they sit'],
          ['Change board approvals', 'Before it is scheduled', 'The change board', 'Clashes with other changes, and risk to the business'],
          ['Implementation', 'In the window', 'The implementer', 'It follows the approved steps, and what was done is written down'],
          ['End-user acceptance', 'Right after', 'The people who use the system', 'Whether it works **for them**'],
        ],
      } },
      { p: 'Only what was approved may be done. If the implementer finds something else that needs changing, that is a new request.' },
      { p: 'End-user acceptance is the check most often skipped. An engineer signed in as an administrator can open almost anything, so “it works for me” proves little. The test that counts is a real user, with their own account, doing their own work.' },
      { p: 'Tier 1’s part comes at both ends: you request standard changes, and you are often the one who asks the user, “Does it work for you now?” and records the answer.' },
      { note: { title: 'On the Exam', text: 'CompTIA says “End-user acceptance”. You will also hear “user acceptance testing”.' } },

      { h: 'Reading 11 · Backup and Recovery', comingUp: ITS05_NEXT_LABS, learn: [
        'Say what each of the four backup types copies, and what a restore needs',
        'Choose between restoring in place and restoring to another location',
        'Say why a backup is not proved until a restore is tested',
        'Explain GFS rotation and the 3-2-1 rule',
      ] },
      { p: '“Can you get my file back?” is one of the oldest tickets there is. The answer depends on which backups exist. Windows marks each file that has changed since its last backup with the **Archive** attribute, and backup tools use that mark.' },
      { table: {
        caption: 'Backup types',
        head: ['Type', 'What it copies', 'Time and size', 'To restore, you need'],
        rows: [
          ['Full', 'Everything, every time', 'Slowest and largest', 'The full backup alone'],
          ['Incremental', 'What changed since the **last backup of any kind**', 'Fastest and smallest', 'The last full, plus **every** incremental since, in order'],
          ['Differential', 'What changed since the **last full**', 'Grows each day until the next full', 'The last full, plus the **latest** differential'],
          ['Synthetic full', 'A full backup that the backup software builds from the last full and the changes since. The PC or server does no extra work', 'Fast to make', 'The synthetic full alone'],
        ],
      } },
      { h5: 'A Week, Two Ways' },
      { p: 'A full backup runs on Sunday night. A file is lost on Thursday morning.' },
      { ul: [
        'With incrementals on Monday, Tuesday and Wednesday: restore Sunday’s full, then Monday’s, Tuesday’s and Wednesday’s. Four sets. If Tuesday’s is damaged, Wednesday’s changes cannot be trusted.',
        'With differentials: restore Sunday’s full, then Wednesday’s differential. Two sets.',
      ] },
      { p: 'That is the trade: incrementals are quick to make and slow to restore, and differentials are the other way around.' },
      { p: 'Having a backup is half the job. The other half is deciding where the restored copy goes.' },
      { table: {
        caption: 'Two ways to restore',
        head: ['Recovery', 'What happens', 'Use it when', 'The risk'],
        rows: [
          ['In-place/overwrite', 'The old copy goes back where it was and replaces what is there now', 'The current file is gone or ruined, and its owner agrees', 'Everything done since that backup is lost, for everyone who uses the file'],
          ['Alternative location', 'The old copy is put somewhere else, such as a folder named `Restored-Tuesday`', 'The user wants to compare, or other people have worked on the file since', 'Two copies exist. Label the restored one, so nobody works in the wrong file'],
        ],
      } },
      { h5: 'Where Tier 1 Restores From' },
      { ul: [
        '**File History** (Control Panel › File History) backs up a person’s own folders from a PC to another drive or a network location. “Restore personal files” shows each saved version by date. Restore puts it back in place. “Restore to” chooses another location.',
        '**Previous Versions** (a file’s or folder’s Properties › Previous Versions tab) shows the snapshots a file server keeps of a shared folder. Open looks at one. Copy puts it somewhere else. Restore overwrites.',
      ] },
      { p: 'Northstar’s rule (KB-0151): restore to another location first, let the user compare, and let the user replace their own file. An in-place restore on a shared folder needs the folder owner’s yes. A restore from the server’s backup tapes or cloud copy is Server & Identity’s.' },
      { note: { title: 'On the Exam', text: 'CompTIA says “In-place/overwrite” and “Alternative location”. Windows says “Restore” and “Restore to” (or “Copy”).' } },
      { table: {
        caption: 'Keeping backups you can trust',
        head: ['Term', 'What it means', 'Why it matters'],
        rows: [
          ['Backup testing', 'Restoring from a backup on a schedule, to prove it works', 'A job can report “Completed” for months and still hold files that will not open'],
          ['Frequency', 'How often a backup runs', 'It sets how much work can be lost: a nightly backup can lose a day'],
          ['On-site vs. off-site', 'A copy in the same building is quick to restore. A copy somewhere else survives a fire, a flood or a theft', 'You want both'],
          ['Grandfather-father-son (GFS)', 'A rotation: daily backups (sons), weekly ones (fathers) and monthly ones (grandfathers). The older the backup, the longer it is kept', 'You can go back a day, a week or a year without keeping every backup forever'],
          ['3-2-1 backup rule', '**3** copies of the data, on **2** kinds of storage, with **1** copy off-site', 'No single failure takes every copy'],
        ],
      } },
      { h5: 'Counting to 3-2-1' },
      { p: 'A user’s report is on her laptop (copy 1). File History saves it to the file server every hour (copy 2, a second kind of storage, on-site). OneDrive keeps it in the cloud (copy 3, off-site). That is 3-2-1.' },
      { p: 'A file that lives only on a laptop’s Desktop is a 1-1-0. Say so, kindly, before the laptop is lost.' },

      { h: 'Reading 12 · Scripting Basics', comingUp: ITS05_NEXT_LABS, learn: [
        'Name the six script file types and where each one runs',
        'Give seven jobs that scripts are used for',
        'Name three ways a script can do harm, and how each is avoided',
        'Say what Tier 1 does before it runs a script',
      ] },
      { p: 'A **script** is a text file of commands that the computer runs from top to bottom. Every command you have typed in this course could be a line in one. Scripts are read and run as they are (interpreted); they are not built into a program first (compiled). You can open any script in Notepad and read what it will do.' },
      { table: {
        caption: 'Script file types',
        head: ['Extension', 'Language', 'Runs in', 'You meet it as'],
        rows: [
          ['`.bat`', 'Windows batch file (`.cmd` works the same way)', 'Command Prompt', 'Logon scripts that map drives'],
          ['`.ps1`', 'PowerShell', 'PowerShell. A setting called the execution policy decides whether scripts may run at all', 'Most Windows admin work today'],
          ['`.vbs`', 'VBScript', 'Windows’ script host (`wscript` or `cscript`)', 'Older logon scripts. Microsoft is phasing it out'],
          ['`.sh`', 'Shell script', 'A Linux or macOS shell. Its first line names the shell: `#!/bin/bash`', 'Jobs on Linux servers and Macs'],
          ['`.js`', 'JavaScript', 'Web browsers, and on a PC or server with Node.js', 'The code behind web pages'],
          ['`.py`', 'Python', 'The Python interpreter, which must be installed', 'Reports, data clean-up, automation on any system'],
        ],
      } },
      { h5: 'A Logon Script You Can Already Read' },
      { ul: [['`@echo off`', '`net use O: \\\\NS-FILE01\\Operations`', '`net use H: \\\\NS-FILE01\\Home\\%username%`']] },
      { p: 'Three lines: do not show the commands as they run, map the Operations drive, map this person’s home folder. You typed `net use` in Module 5. A script only saves you from typing it for 400 people.' },
      { p: '**Tier 1’s rule:** read it before you run it. Run a script only when it comes from a KB article or the company’s script share. Never run one from an email, a chat or a website.' },
      { table: {
        caption: 'Use cases for scripting',
        head: ['Group', 'Use', 'Example'],
        rows: [
          ['Everyday Jobs', 'Basic automation', 'One file that does five steps you would otherwise type'],
          ['Everyday Jobs', 'Remapping network drives', 'The logon script on page 1'],
          ['Everyday Jobs', 'Gathering of information/data', 'List every PC’s free disk space into one file'],
          ['Jobs Across Many PCs', 'Restarting machines', 'Restart thirty kiosk PCs after hours'],
          ['Jobs Across Many PCs', 'Installation of applications', 'Install an approved app on a whole department'],
          ['Jobs Across Many PCs', 'Automated backups', 'Copy a folder to the server every night'],
          ['Jobs Across Many PCs', 'Initiating updates', 'Tell every PC to check for updates now'],
        ],
      } },
      { p: 'A script does to 400 PCs exactly what it does to one. That is its value, and it is also why a mistake in a script is 400 mistakes.' },
      { table: {
        caption: 'Three ways a script can hurt',
        head: ['Risk', 'How it happens', 'How it is avoided'],
        rows: [
          ['Unintentionally introducing malware', 'The script comes from an unknown source, or it downloads a tool or add-on nobody checked', 'Use only reviewed scripts from the company’s share. Never paste one from the web'],
          ['Inadvertently changing system settings', 'One wrong line changes a setting on every PC it reaches', 'Test on one spare PC or a virtual machine first. Have a way back'],
          ['Browser or system crashes due to mishandling of resources', 'A loop that never ends, or a script that opens program after program until memory runs out', 'Test it, and watch the first real run'],
        ],
      } },
      { p: 'At Northstar, Tier 1 runs approved scripts and does not write or change them. A change to a script that runs on shared systems is a change, so it goes through Lesson 7.10’s steps.' },
      { note: { title: 'On the Exam', text: 'CompTIA calls the risks “Other considerations when using scripts”.' } },
    ],
  },
  {
    id: 'its-05-lesson-04', number: '7.4', icon: 'ri-organization-chart',
    title: 'Active Directory Structure: Domains, OUs, Users, Groups & Computer Objects', minutes: 240,
    learn: [
      'Say what a domain, an OU, a Group Policy Object and a computer object are',
      'Say why an OU does not grant access, and a security group does',
      'Run gpresult /r and gpupdate /force, and say what they show',
    ],
    blocks: [
      { h: 'Reading 5 · How Active Directory Is Organized', comingUp: 'Read Active Directory and Group Policy, and run gpresult /r and gpupdate /force, in the guided lab (Lab 7.17).' },
      { p: '`northstar.example` is the **domain**: the whole managed environment of users, computers and groups. Inside it, objects are organized into **organizational units** (OUs), which look like folders and do one job folders don’t: an OU is where **Group Policy Objects** are linked.' },
      { diagram: 'tree' },
      { p: 'A **Group Policy Object** (GPO) is a set of central settings — a drive mapping, a password rule, a security baseline — applied to everything in the OU it is linked to. Northstar has two you will meet:' },
      { ul: [
        'Northstar’s `Operations Drive Mapping` GPO is what puts the O: drive on an Operations user’s desktop.',
        'Northstar’s `Workstation Security Baseline` GPO is what sets the firewall, Defender and the lock screen on every workstation.',
      ] },
      { p: 'An OU does **not** grant access to anything. Security groups do that (Lesson 7.2). Putting someone in a different OU changes which policies apply to them; it does not change what they can open. Mixing those two up is the most common wrong diagnosis in this whole module.' },
      { p: 'A **computer object** is created in the directory when a PC joins the domain. Where it lands decides which policies reach it.' },
      { p: 'If it ends up in the default `CN=Computers` container instead of its department’s OU — which is exactly what happens when a laptop is rebuilt or replaced — the policies linked to that OU don’t apply to it.' },
      { p: 'Policies linked to the whole domain, such as the Default Domain Policy, still do.' },
      { p: 'The user can still sign in, everything looks normal, and one specific thing silently doesn’t happen.' },
      { p: 'Two commands answer this, and you will type both.' },
      { ul: [
        '`gpresult /r` lists which policies applied to a machine and which were denied, with the reason.',
        '`gpupdate /force` re-applies them and is how you check a fix worked.',
      ] },
      { p: 'Reading a `gpresult` result and saying “the drive-mapping policy never reached this machine, and here’s why” is, on its own, a good Tier 1 escalation.' },

      { h: 'Reading 7 · Windows Accounts and Sign-In', comingUp: ITS05_NEXT_LABS, learn: [
        'Tell a local account from a domain account, and say what each can open',
        'Say what Administrator, standard, Guest and Power User accounts may do',
        'Match each sign-in option to what it needs',
        'Read a UAC prompt and decide whether to approve it',
      ] },
      { p: 'Every ticket about access starts with one question: which account is this person signed in with? The answer explains “every drive asks me for a password” in seconds.' },
      { table: {
        caption: 'Account types',
        head: ['Account', 'What it is', 'At Northstar'],
        rows: [
          ['Local account', 'It exists on one PC only. `whoami` shows the PC’s name first: `NS-LT-0310\\temp`', 'Only the hidden support account. A user signed in with one gets no mapped drives and no user policies. Computer policies still apply to the PC'],
          ['Microsoft account', 'A personal account made with an email address. It syncs settings and signs you in to the Microsoft Store', 'Not used on company PCs'],
          ['Domain account', 'It lives in Active Directory. `whoami` shows `northstar\\name`. One sign-in opens every share the user’s groups allow', 'Every employee'],
          ['Administrator', 'A member of the Administrators group. The power comes from the group, not the name', 'Service Desk and Server & Identity accounts'],
          ['Standard account', 'A member of Users. It can change its own profile, not Windows', 'Every employee, every day'],
          ['Guest user', 'A built-in account for a visitor, with almost no rights', 'Disabled, and it stays disabled'],
          ['Power user', 'A member of the Power Users group. Windows keeps the group so old programs still run. By default, on today’s Windows, it gives nothing a standard account lacks', 'Empty. Nobody is added to it'],
        ],
      } },
      { p: '**Least privilege** means each person gets only the rights the work needs. That is why even administrators do daily work as standard users and step up only for the task.' },
      { note: { title: 'On the Exam', text: 'CompTIA says “Local vs. Microsoft account”. At work you will also meet the third kind, the domain account.' } },
      { p: 'Windows can sign a person in several ways. They are in Settings › Accounts › Sign-in options. The user sets up their own: you guide, and they type or touch.' },
      { table: {
        caption: 'Sign-in options',
        head: ['Option', 'It is something you…', 'It needs', 'Know this'],
        rows: [
          ['User name and password', 'Know', 'Nothing extra', 'Works on any PC in the domain'],
          ['PIN', 'Know', 'Nothing extra', 'It works **on that one device only**. A stolen PIN is useless without the laptop'],
          ['Fingerprint', 'Are', 'A fingerprint reader', 'The user enrolls a finger. A PIN is set first as the fallback'],
          ['Facial recognition', 'Are', 'A camera built for it', 'An ordinary webcam is not enough'],
          ['Windows Hello', '(the feature that holds all three)', 'A PIN, a fingerprint or a face', 'It unlocks the saved sign-in with something quicker than a password'],
          ['Single sign-on (SSO)', '(sign in once)', 'An account the other systems trust', 'After the Windows sign-in, shares, mail and apps open without asking again'],
        ],
      } },
      { p: 'A PIN or a fingerprint together with the device itself counts as two factors: something you know or are, and something you have.' },
      { p: 'When one app keeps asking for a password while everything else opens, think SSO: either the person is signed in with the wrong kind of account, or that app was never set up to trust the sign-in.' },
      { note: { title: 'On the Exam', text: 'CompTIA says “Log-in OS options” and “Passwordless/Windows Hello”. The screen says “Sign-in options”, and each choice ends in “(Windows Hello)”.' } },
      { p: '**User Account Control (UAC)** is the prompt that dims the screen when something wants to change Windows. It is why a signed-in administrator still works with standard rights until the moment they approve a change.' },
      { table: {
        caption: 'What the prompt means',
        head: ['You see', 'It means', 'Your move'],
        rows: [
          ['A prompt asking Yes or No', 'You are an administrator. Windows wants your consent', 'Read the program’s name and publisher first'],
          ['A prompt asking for a user name and password', 'The signed-in person is a standard user', 'The user cannot approve it. A technician signs in or connects'],
          ['“Verified publisher: Microsoft Windows”', 'The program is signed, and Windows checked the signature', 'Approve it if you started it'],
          ['“Publisher: Unknown”', 'Nobody vouches for the program', 'Stop. Find out what it is'],
          ['A prompt you did not cause', 'Something else asked for the change', 'Choose No, and find out what asked'],
        ],
      } },
      { p: '**Run as administrator** starts one program with full rights: right-click it and choose Run as administrator. Some repairs need it. `sfc /scannow` in an ordinary window answers that you must be an administrator running a console session (Lesson 5.2).' },
      { p: 'UAC has a slider with four levels, from “Always notify” to “Never notify”. The default tells you when an app tries to change Windows. Tier 1 never lowers it, and never tells a user how to.' },
      { note: { title: 'On the Exam', text: 'CompTIA lists “Run as administrator vs. standard user” and “User Account Control (UAC)” as two items. On the PC they meet in one prompt.' } },

      { h: 'Reading 9 · Permissions and Active Directory Settings', comingUp: ITS05_NEXT_LABS, learn: [
        'Tell an attribute from a permission, and an inherited permission from an explicit one',
        'Read the Profile tab of a user’s account',
        'Say what joining, moving and redirecting each change for a user',
        'Say how long a policy or a group change takes to reach a PC',
      ] },
      { p: 'Lesson 7.2 gave you the two layers on a share. Two more things decide what a person can do with a file, and each has its own ticket.' },
      { table: {
        caption: 'What else decides access',
        head: ['Term', 'What it is', 'The ticket it explains'],
        rows: [
          ['Read-only attribute', 'A tick box on the file’s Properties › General tab. It blocks changes whatever the permissions say', '“It will only let me Save As”'],
          ['Hidden attribute', 'A tick box that keeps a file or folder out of the normal view', '“My folder vanished”'],
          ['Inherited permission', 'A subfolder takes the permissions of the folder above it. The ticks show gray', '“Why can I open every folder in here?”'],
          ['Explicit permission', 'An entry set on this folder itself. The ticks show black', '“Why is this one folder different?”'],
          ['Inheritance disabled', 'The link to the folder above is cut. Only the entries listed here apply', '“My team can open the share but not this folder”'],
          ['Deny', 'An entry that forbids. On the same folder, it beats an Allow', '“I am in the right group and still blocked”'],
        ],
      } },
      { p: 'NTFS permissions come in levels: Full control, Modify, Read & execute, List folder contents, Read and Write. Share permissions have three: Full control, Change and Read. A person in several groups gets all their Allows added together, unless one group is denied.' },
      { p: 'Two more attributes sit behind the Advanced button: **Compress**, and **Encrypt**, which is EFS from Lesson 7.8.' },
      { p: 'Copying and moving differ. A **copy** takes the permissions of the folder it lands in. A file **moved** within the same drive keeps the ones it had.' },
      { p: 'On a server, Tier 1 reads all of this on the folder’s Security tab and its Advanced button, and changes none of it. On a user’s own file, clearing the Read-only tick is yours to do.' },
      { note: { title: 'On the Exam', text: 'CompTIA lists “File and folder attributes” and “Inheritance” under “NTFS vs. share permissions”.' } },
      { p: 'Open any user in Active Directory and you will find tabs. Lesson 7.5 used Account and Member Of. The **Profile** tab holds two settings that decide what a person sees at sign-in.' },
      { table: {
        caption: 'Settings on a user’s account',
        head: ['Setting', 'Tab', 'What it does', 'What the user notices when it is wrong'],
        rows: [
          ['Logon script', 'Profile', 'A script file that runs at every sign-in. It usually maps drives and printers', '“My drive letters are gone”, for a whole team at once'],
          ['Home folder', 'Profile', 'A private folder on a file server, connected as a drive letter (H: at Northstar)', '“Everyone else has an H: drive”'],
          ['Security groups', 'Member Of', 'What the person can open (Lesson 7.2)', '“Access denied” on one share'],
          ['Logon hours, lockout and expiry', 'Account', 'When and whether the account may sign in (Module 6 named these; Module 8 acts on them)', '“It will not let me sign in”'],
        ],
      } },
      { p: 'A home folder kept on a server is backed up with the server. Files kept only on a laptop are not.' },
      { p: 'At Northstar, Tier 1 reads these tabs and reports what they say. Server & Identity sets them.' },
      { note: { title: 'On the Exam', text: 'CompTIA says “Assigning log-in script” and “Assigning home folders”. The tab says “Logon script” and “Home folder”.' } },
      { p: 'Five set-up jobs decide what a new starter’s first morning looks like. Server & Identity owns two of them. You check all five.' },
      { table: {
        caption: 'Active Directory jobs in the exam’s words',
        head: ['On the exam', 'What it does', 'Who does it at Northstar', 'How you check it'],
        rows: [
          ['Joining domain', 'Makes the PC a member of the domain. A computer object is created', 'The Service Desk, with the provisioning account (Module 9)', 'Active Directory › Computers'],
          ['Moving objects within organizational units', 'Puts a user or computer in the right OU, so that OU’s policies apply', 'Server & Identity', 'The object’s OU, then `gpresult /r`'],
          ['Applying Group Policy', 'The PC collects its policies: at start-up, at sign-in, and in the background about every 90 minutes, give or take up to 30', 'Automatic. `gpupdate /force` asks now', '`gpresult /r`'],
          ['Selecting security groups', 'Adds the person to the groups that grant access', 'Module 8, with approval', 'Member Of. A new group counts from the next sign-in'],
          ['Configuring folder redirection', 'A policy that keeps Documents or Desktop on a file server instead of on the PC', 'Server & Identity', 'The folder’s Location shows a server path'],
        ],
      } },
      { p: 'Two timing facts solve many tickets:' },
      { ul: [
        'A new group membership is read **at sign-in**. “I was added ten minutes ago and it still says no” is cured by signing out and back in.',
        'Folder redirection and logon scripts apply **at sign-in** too. `gpupdate /force` fetches the policy, and the next sign-in puts it to work.',
      ] },
      { p: 'With folder redirection, a person’s Documents follow them to any PC and are backed up with the server. Without it, a replaced laptop takes the files with it.' },
      { note: { title: 'On the Exam', text: 'CompTIA says “Configuring folder redirection”. The setting is named “Folder Redirection” inside a Group Policy Object.' } },
    ],
  },
];

/* ------------------------------------------------------------ Diagrams */

/* Each diagram is drawn as inline SVG from the data below: a wide layout and
 * a narrow (phone) one, switched by a container query in the stylesheet. The
 * look comes from the its01-dg-* classes and follows the page's theme
 * variables. Text is laid out at the engine's sizes (HdeskLearn.DG), which its
 * stylesheet sets: 16 px at 1,280 px wide, and 16 px or more on a phone. The
 * engine draws each diagram's heading and caption. */
const ITS05_DIAGRAMS = {
  servers: {
    title: 'One office, its servers, and what each one is responsible for',
    caption: 'Each server role fails in its own way for users.',
    boxes: [
      { title: 'NS-DC01 and NS-DC02', sub: 'AD DS · DNS', lines: ['Nobody signs in, and no name resolves'] },
      { title: 'NS-DHCP01', sub: 'DHCP', lines: ['New devices get no address'] },
      { title: 'NS-FILE01', sub: 'File and Storage Services', lines: ['Shared folders disappear'] },
      { title: 'NS-PRINT01', sub: 'Print Services', lines: ['A floor stops printing'] },
      { title: 'NS-APP01', sub: 'Web and database', lines: ['One application is down'] },
    ],
    strip: 'You read these servers. You do not reconfigure them. One restart on a shared server affects everyone using it.',
  },
  permissions: {
    title: 'Two permission layers, and the one that wins',
    caption: 'The user gets the more restrictive of the two. Permissions are given to groups, never to one person.',
    arrow: 'over the network (SMB, port 445)',
    share: 'Share permissions: Change',
    ntfs: 'NTFS permissions: Read',
    result: 'Effective access: Read',
  },
  scope: {
    title: 'One person, or everyone?',
    caption: 'Count who is affected before you choose who works it.',
    decision: 'Who is affected?',
    left: { label: 'One person', text: 'Their access, their device or their policy. Work it at Tier 1.' },
    right: { label: 'Everyone, or a whole department', text: 'The service, the server or the network. Gather evidence and escalate.' },
    strip: 'The same question answers a missing drive, a name that won’t resolve and a device with no address.',
  },
  timeline: {
    title: 'Before you theorize, read what changed',
    caption: 'Compare the time of a change with the time the symptom started.',
    marks: ['22:40 last night · CHG-7801 completed', '08:05 · first ticket arrives', '08:12 · service stopped'],
    notes: ['A change that lines up with the symptom is evidence, not proof. Name it in the ticket and let the change’s owner confirm it.', 'No change in the window? Say that too. It is just as useful to the next tier.'],
  },
  tree: {
    title: 'How Active Directory is organized',
    caption: 'An OU is where policy is linked. A security group is what grants access. They are not the same thing.',
    // parent: the index of the node this one hangs from.
    nodes: [
      { depth: 0, title: 'northstar.example', sub: 'DOMAIN' },
      { depth: 1, parent: 0, title: 'OU=Northstar Users', sub: 'ORGANIZATIONAL UNITS: where policies are linked' },
      { depth: 2, parent: 1, title: 'OU=Finance', lines: ['jbell · GG-Finance-Users'] },
      { depth: 2, parent: 1, title: 'OU=Sales', lines: ['nwilliams'] },
      { depth: 1, parent: 0, title: 'OU=Northstar Computers' },
      { depth: 2, parent: 4, title: 'OU=Workstations', lines: ['NS-LT-0215 · GPO ‘Workstation Security Baseline’ linked here'] },
      { depth: 1, parent: 0, title: 'CN=Computers', sub: 'default container: no OU policies apply here', warn: true },
    ],
  },
};

// Every word a diagram shows, in reading order: the screen-reader description.
function its05DiagramWords(key) {
  const d = ITS05_DIAGRAMS[key];
  if (key === 'servers') {
    const boxes = d.boxes.map((b) => `${b.title}, ${b.sub}: ${b.lines.join('; ')}`).join('. ');
    return `Five boxes. ${boxes}. Under them, in a red outline: ${d.strip}`;
  }
  if (key === 'permissions') {
    return `From left to right. A person icon: the user. An arrow labeled ${d.arrow} into a box: ${d.share}. An arrow into a second box: ${d.ntfs}. An arrow into a result box with a red outline: ${d.result}.`;
  }
  if (key === 'scope') {
    return `At the top, a question: ${d.decision}. Two branches. ${d.left.label}: ${d.left.text} ${d.right.label}: ${d.right.text} Under both: ${d.strip}`;
  }
  if (key === 'timeline') {
    return `A timeline running from left to right, with three marks. ${d.marks.join('. ')}. Under the timeline, two boxes. ${d.notes.join(' ')}`;
  }
  const nodes = d.nodes.map((n) => `${n.title}${n.sub ? `, labeled ${n.sub}` : ''}${n.lines ? `, with ${n.lines.join('; ')}` : ''}${n.parent !== undefined ? `, inside ${d.nodes[n.parent].title}` : ''}`).join('. ');
  return `A tree drawn as boxes joined by lines. ${nodes}. The CN=Computers box has a red outline.`;
}

// The engine's text sizes, by layout (HdeskLearn.DG), and its line wrap.
const ITS05_DG = HdeskLearn.DG;
const its05Wrap = HdeskLearn.svg.wrap;

// One box's wrapped lines: [{ text, cls, dy }], laid out for width w at the layout's sizes g.
function its05BoxLines(box, w, g) {
  const inner = w - g.pad * 2;
  const titleMax = Math.max(8, Math.floor(inner / (g.title * g.charW)));
  const textMax = Math.max(8, Math.floor(inner / (g.text * g.charW)));
  const out = [];
  const push = (text, cls) => out.push({ text, cls, dy: out.length * g.lh });
  its05Wrap(box.title || '', titleMax).forEach((text) => push(text, 'its01-dg-title'));
  if (box.sub) its05Wrap(box.sub, textMax).forEach((text) => push(text, 'its01-dg-sub'));
  (box.lines || []).forEach((item) => its05Wrap(item, textMax).forEach((text) => push(text, 'its01-dg-text')));
  if (box.text) its05Wrap(box.text, textMax).forEach((text) => push(text, 'its01-dg-text'));
  return out;
}
function its05BoxHeight(box, w, g) {
  return g.pad * 2 + its05BoxLines(box, w, g).length * g.lh + 4;
}
function its05Box(box, x, y, w, h, g) {
  // warn = the red outline; hl = the highlighted decision box.
  const cls = box.warn ? ' its05-dg-warn' : (box.hl ? ' its01-dg-hl' : '');
  const text = its05BoxLines(box, w, g).map((line) => `<text class="${line.cls}" x="${x + g.pad}" y="${y + g.pad + g.title - 1 + line.dy}">${esc(line.text)}</text>`).join('');
  return `<rect class="its01-dg-box${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="10"/>${text}`;
}
const its05Arrow = HdeskLearn.svg.arrow;
const its05Markers = HdeskLearn.svg.markers;
// A plain line, no arrow head: it only joins two boxes.
function its05Line(x1, y1, x2, y2) {
  return `<line class="its01-dg-line" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
}
function its05Svg(key, layout, width, height, body) {
  return HdeskLearn.svg.frame(ITS05_DIAGRAMS[key].title, `its05-dg-${key}-desc`, layout, width, height, body);
}
// Plain text lines, one per wrapped line, starting at y.
function its05TextLines(value, max, x, y, anchor, g) {
  return its05Wrap(value, max).map((line, i) => `<text class="its01-dg-text" x="${x}" y="${y + i * g.lh}"${anchor ? ` text-anchor="${anchor}"` : ''}>${esc(line)}</text>`).join('');
}
// The strip under a diagram: one full-width highlighted box (warn: red outline).
function its05Strip(text, y, width, warn, g) {
  const box = warn ? { text, warn: true } : { text, hl: true };
  const h = its05BoxHeight(box, width, g);
  return { svg: its05Box(box, 0, y, width, h, g), h };
}

// Wide: three boxes, then two. Narrow: one column.
function its05ServersSvg(layout) {
  const d = ITS05_DIAGRAMS.servers;
  const g = ITS05_DG[layout];
  let body = '';

  if (layout === 'wide') {
    const gap = 24, width = 768, w = (width - 2 * gap) / 3;
    let y = 4;
    [d.boxes.slice(0, 3), d.boxes.slice(3)].forEach((row) => {
      const h = Math.max(...row.map((b) => its05BoxHeight(b, w, g)));
      row.forEach((b, i) => { body += its05Box(b, i * (w + gap), y, w, h, g); });
      y += h + 14;
    });
    const strip = its05Strip(d.strip, y + 4, width, true, g);
    body += strip.svg;
    return its05Svg('servers', layout, width, y + 4 + strip.h + 4, body);
  }

  const width = 320, x = 10, w = 300;
  let y = 4;
  d.boxes.forEach((b) => {
    const h = its05BoxHeight(b, w, g);
    body += its05Box(b, x, y, w, h, g);
    y += h + 12;
  });
  y += 6;
  const strip = its05Strip(d.strip, y, w, true, g);
  body += `<g transform="translate(${x} 0)">${strip.svg}</g>`;
  return its05Svg('servers', layout, width, y + strip.h + 4, body);
}

// A simple person: a head and shoulders, drawn at centre x, top y.
function its05UserIcon(cx, top) {
  return `<circle class="its05-dg-icon" cx="${cx}" cy="${top + 9}" r="9"/><path class="its05-dg-icon" d="M${cx - 16} ${top + 40} Q${cx - 16} ${top + 22} ${cx} ${top + 22} Q${cx + 16} ${top + 22} ${cx + 16} ${top + 40} Z"/>`;
}

function its05PermissionsSvg(layout) {
  const d = ITS05_DIAGRAMS.permissions;
  const g = ITS05_DG[layout];
  const id = `its05-dg-permissions-${layout}-arrow`;
  const boxes = [{ title: d.share }, { title: d.ntfs }, { title: d.result, warn: true }];
  let body = its05Markers(id);

  if (layout === 'wide') {
    const width = 768, bw = 140, top = 4;
    const h = Math.max(...boxes.map((b) => its05BoxHeight(b, bw, g)), 48);
    const midY = top + h / 2;
    body += its05UserIcon(22, midY - 20);
    body += its05Arrow(52, midY, 220, midY, id);
    body += HdeskLearn.svg.label(d.arrow, 136, midY + 22, 'middle', false, 18, g);
    const xs = [232, 412, 592];
    boxes.forEach((b, i) => {
      body += its05Box(b, xs[i], top, bw, h, g);
      if (i) body += its05Arrow(xs[i - 1] + bw + 2, midY, xs[i] - 2, midY, id);
    });
    return its05Svg('permissions', layout, width, top + h + 4, body);
  }

  const width = 320, x = 10, w = 300, cx = 160;
  let y = 4;
  body += its05UserIcon(cx, y);
  y += 44;
  body += its05Arrow(cx, y, cx, y + 54, id);
  // 13 characters a line: the room beside the arrow is about 146 units.
  body += HdeskLearn.svg.label(d.arrow, cx + 14, y + 22, 'start', false, 13, g);
  y += 56 + g.llh;
  boxes.forEach((b, i) => {
    const h = its05BoxHeight(b, w, g);
    body += its05Box(b, x, y, w, h, g);
    y += h;
    if (i < boxes.length - 1) { body += its05Arrow(cx, y + 2, cx, y + 26, id); y += 28; }
  });
  return its05Svg('permissions', layout, width, y + 4, body);
}

function its05ScopeSvg(layout) {
  const d = ITS05_DIAGRAMS.scope;
  const g = ITS05_DG[layout];
  const id = `its05-dg-scope-${layout}-arrow`;
  const decision = { title: d.decision, hl: true };
  let body = its05Markers(id);

  if (layout === 'wide') {
    const width = 768, bw = 300, dx = (width - bw) / 2, colW = 372, rightX = width - colW;
    const leftCx = colW / 2, rightCx = rightX + colW / 2;
    const top = 4, decH = its05BoxHeight(decision, bw, g);
    body += its05Box(decision, dx, top, bw, decH, g);
    const midY = top + decH + 44, boxTop = midY + 30;
    body += its05Line(width / 2, top + decH, width / 2, midY);
    body += its05Line(leftCx, midY, rightCx, midY);
    body += its05Arrow(leftCx, midY, leftCx, boxTop - 2, id) + its05Arrow(rightCx, midY, rightCx, boxTop - 2, id);
    body += HdeskLearn.svg.label(d.left.label, leftCx, midY - 8, 'middle', false, 40, g) + HdeskLearn.svg.label(d.right.label, rightCx, midY - 8, 'middle', false, 40, g);
    const h = Math.max(its05BoxHeight({ text: d.left.text }, colW, g), its05BoxHeight({ text: d.right.text }, colW, g));
    body += its05Box({ text: d.left.text }, 0, boxTop, colW, h, g) + its05Box({ text: d.right.text }, rightX, boxTop, colW, h, g);
    const strip = its05Strip(d.strip, boxTop + h + 18, width, false, g);
    body += strip.svg;
    return its05Svg('scope', layout, width, boxTop + h + 18 + strip.h + 4, body);
  }

  const width = 320, x = 10, w = 300, cx = 160;
  let y = 4;
  const decH = its05BoxHeight(decision, w, g);
  body += its05Box(decision, x, y, w, decH, g);
  y += decH;
  body += its05Line(cx, y, cx, y + 14);
  y += 14;
  [d.left, d.right].forEach((branch) => {
    // Wrapped at 22 characters: the whole label is wider than the diagram.
    const labelLines = HdeskLearn.svg.wrap(branch.label, 22);
    labelLines.forEach((line, i) => { body += `<text class="its01-dg-title" x="${x + g.pad}" y="${y + g.title + i * g.lh}">${esc(line)}</text>`; });
    y += labelLines.length * g.lh + 6;
    body += its05Arrow(cx, y, cx, y + 18, id);
    y += 20;
    const h = its05BoxHeight({ text: branch.text }, w, g);
    body += its05Box({ text: branch.text }, x, y, w, h, g);
    y += h + 16;
  });
  const strip = its05Strip(d.strip, y, w, false, g);
  body += `<g transform="translate(${x} 0)">${strip.svg}</g>`;
  return its05Svg('scope', layout, width, y + strip.h + 4, body);
}

function its05TimelineSvg(layout) {
  const d = ITS05_DIAGRAMS.timeline;
  const g = ITS05_DG[layout];
  const id = `its05-dg-timeline-${layout}-arrow`;
  let body = its05Markers(id);

  if (layout === 'wide') {
    const width = 768, lineY = 14, xs = [110, 384, 658], textTop = 48, max = 24;
    body += its05Arrow(0, lineY, width - 4, lineY, id);
    let labelsBottom = textTop;
    d.marks.forEach((mark, i) => {
      body += `<circle class="its05-dg-mark" cx="${xs[i]}" cy="${lineY}" r="7"/>`;
      body += its05TextLines(mark, max, xs[i], textTop, 'middle', g);
      labelsBottom = Math.max(labelsBottom, textTop + its05Wrap(mark, max).length * g.lh);
    });
    const gap = 24, w = (width - gap) / 2, boxTop = labelsBottom + 14;
    const h = Math.max(...d.notes.map((text) => its05BoxHeight({ text }, w, g)));
    d.notes.forEach((text, i) => { body += its05Box({ text }, i * (w + gap), boxTop, w, h, g); });
    return its05Svg('timeline', layout, width, boxTop + h + 4, body);
  }

  const width = 320, lineX = 24, w = 300, max = 22;
  let y = 4;
  const marks = d.marks.map((mark) => {
    const lines = its05Wrap(mark, max);
    const block = { y, lines };
    y += lines.length * g.lh + 16;
    return block;
  });
  body += its05Arrow(lineX, 4, lineX, y - 6, id);
  marks.forEach((block, i) => {
    body += `<circle class="its05-dg-mark" cx="${lineX}" cy="${block.y + 8}" r="7"/>`;
    body += its05TextLines(d.marks[i], max, lineX + 20, block.y + 13, null, g);
  });
  y += 4;
  d.notes.forEach((text) => {
    const h = its05BoxHeight({ text }, w, g);
    body += its05Box({ text }, 10, y, w, h, g);
    y += h + 12;
  });
  return its05Svg('timeline', layout, width, y - 8 + 4, body);
}

function its05TreeSvg(layout) {
  const d = ITS05_DIAGRAMS.tree;
  const g = ITS05_DG[layout];
  const wide = layout === 'wide';
  const width = wide ? 768 : 320;
  const indent = wide ? 44 : 18;
  const rowGap = wide ? 20 : 16;
  let body = '';
  let y = 4;
  // Wide boxes keep one width and step right; narrow boxes keep their right
  // edge and shrink, so the deepest still fit the phone.
  const placed = d.nodes.map((node) => {
    const x = (wide ? 0 : 10) + node.depth * indent;
    const w = wide ? 640 : 300 - node.depth * indent;
    const box = { title: node.title, sub: node.sub, lines: node.lines, warn: node.warn };
    const h = its05BoxHeight(box, w, g);
    const spot = { box, x, y, w, h };
    y += h + rowGap;
    return spot;
  });
  // Joining lines first, so the boxes sit on top of them.
  placed.forEach((spot, i) => {
    const parent = d.nodes[i].parent;
    if (parent === undefined) return;
    const p = placed[parent];
    const trunk = p.x + (wide ? 20 : 10);
    const mid = spot.y + spot.h / 2;
    body += its05Line(trunk, p.y + p.h, trunk, mid) + its05Line(trunk, mid, spot.x, mid);
  });
  placed.forEach((spot) => { body += its05Box(spot.box, spot.x, spot.y, spot.w, spot.h, g); });
  return its05Svg('tree', layout, width, y - rowGap + 4, body);
}

const ITS05_DIAGRAM_DRAW = { servers: its05ServersSvg, permissions: its05PermissionsSvg, scope: its05ScopeSvg, timeline: its05TimelineSvg, tree: its05TreeSvg };

/* ------------------------------------------------------- Knowledge checks */

/* Steps 7.13 to 7.16, screens of their own (drawn by the engine). The student
 * answers every question with no right/wrong feedback, submits, then sees
 * every result at once: a right answer shows its why line, a wrong answer its
 * ifWrong line, which never names or hints at the right answer. ifWrong has
 * null on the right answer. Questions and choices are shown in a random order
 * on every attempt; saves keep these written numbers. (2026-12-30)
 *   - learn (7.13): six program questions. Complete at 5 of 6.
 *   - aplus (7.14): twelve questions on A+ Core 1 objectives 2.3 and 2.4.
 *   - aplusSecurity (7.15): twelve on A+ Core 2 objective 2.2.
 *   - aplusChange (7.16): twelve on A+ Core 2 objectives 4.2, 4.3 and 4.8.
 *     Each A+ check is complete at 9 of 12. */
const ITS05_CHECKS = {
  learn: {
    title: 'Knowledge Check',
    questions: [
      { q: 'An OU and a security group both hold users. Which one grants access to a shared folder?',
        choices: ['The OU', 'The security group', 'Both', 'Neither'], answer: 1,
        why: 'An OU is where policy is linked. A security group is what permissions are given to.',
        ifWrong: ['Moving someone to a different OU changes which policies apply to them, not what they can open.', null, 'Check what each one is used for before you count both.', 'Think about what permissions on a folder are given to.'] },
      { q: 'A share’s permissions give a group Change. The folder’s NTFS permissions give the same group Read. What can the user do over the network?',
        choices: ['Change', 'Read', 'Nothing', 'Full control'], answer: 1,
        why: 'The user gets the more restrictive of the two layers, every time.',
        ifWrong: ['Reading only one layer is how a ticket gets escalated with the wrong evidence. Read both and say what each one says.', null, 'Neither layer takes the group’s access away, so the user isn’t locked out.', 'Neither layer gives full control, so the user can’t have it.'] },
      { q: 'A replaced laptop’s computer object sits in `CN=Computers` instead of its department OU. What is the effect?',
        choices: ['The user can’t sign in to the laptop at all', 'The company policies linked to that OU don’t apply to it', 'The laptop loses its name and its domain membership', 'Nothing'], answer: 1,
        why: 'Policies are linked to OUs, and no OU’s policies are linked to the default Computers container. Only the policies linked to the whole domain still reach it.',
        ifWrong: ['The user can sign in. Think about what depends on where the computer object sits.', null, 'The laptop keeps its name. Only its place in the directory is different.', 'Where a computer object sits does matter. Think about what is linked to an OU.'] },
      { q: 'A new screen-lock rule must reach the HR department’s computers and no others. Where is its policy linked?',
        choices: ['The whole `northstar.example` domain', 'The OU that holds the HR computers', 'The default `CN=Computers` container', 'A distribution group of HR staff'], answer: 1,
        why: 'Linking the policy to the HR computers’ OU puts those computers in its scope, and no other department’s.',
        ifWrong: ['A link there puts every computer in the domain in scope, not only one department’s.', null, 'Department policies do not apply to computers in that container.', 'That kind of group is an email list. It does not carry policy.'] },
      { q: 'A runbook let you start a stopped service on a shared server once. Twenty minutes later it stops again. What do you do?',
        choices: ['Start it again', 'Restart the server', 'Escalate with both events and don’t start it again', 'Set the service’s startup type to Automatic'], answer: 2,
        why: 'The same service stopping twice is a cause the Service Desk can’t see. Two restarts hide the evidence the next tier needs.',
        ifWrong: ['A second start hides evidence, and the runbook allows only one.', 'Restarting the server takes down every other role on it, for everyone.', null, 'Changing how a service is configured isn’t Tier 1 work, and it doesn’t explain why the service stopped.'] },
      { q: 'The Warehouse scope serves VLAN 30. A laptop plugged into a port on VLAN 10 gets no address from it. Why?',
        choices: ['The scope is full', 'One scope serves one VLAN', 'The laptop needs a reservation', 'DHCP is down'], answer: 1,
        why: 'A VLAN is a separate network, and a scope hands addresses to devices on its own VLAN.',
        ifWrong: ['Check the scope’s free count before you call it full: other devices on that VLAN would still be getting addresses.', null, 'A reservation decides which address a device gets, not whether one arrives.', 'If DHCP were down, other devices would have no address either, not just this laptop.'] },
    ],
  },
  aplus: {
    title: 'A+ Check: Servers, DNS and DHCP',
    questions: [
      { q: 'Which server role automatically gives client computers IP addresses?',
        choices: ['DNS', 'DHCP', 'AD DS', 'Proxy'], answer: 1,
        why: 'DHCP’s whole job is handing out addresses from a scope, with a lease time.',
        ifWrong: ['DNS turns names into addresses; it doesn’t give them out.', null, 'AD DS stores accounts and checks sign-ins.', 'A proxy fetches web pages on a user’s behalf.'] },
      { q: 'Which DNS record type maps a host name to an IPv4 address?',
        choices: ['MX', 'CNAME', 'A', 'AAAA'], answer: 2,
        why: 'A is the plain name-to-IPv4 record, the one you read most often on the DNS screen.',
        ifWrong: ['An MX record says where email is delivered.', 'A CNAME points one name at another name.', null, 'An AAAA record holds an IPv6 address.'] },
      { q: 'A company wants every device’s logs sent to one central server for review. Which service does this?',
        choices: ['Syslog', 'DHCP', 'Proxy', 'Load balancer'], answer: 0,
        why: 'Syslog collects logs from many devices in one place, so evidence survives the device.',
        ifWrong: [null, 'DHCP hands out addresses.', 'A proxy filters web traffic.', 'A load balancer spreads traffic across servers.'] },
      { q: 'A printer must always receive the same IP address from DHCP. What should be configured?',
        choices: ['An exclusion', 'A reservation', 'A larger scope', 'A new lease time'], answer: 1,
        why: 'A reservation ties one address to one device’s hardware address, so it gets the same one every time.',
        ifWrong: ['An exclusion stops addresses being handed out at all.', null, 'A larger scope changes how many addresses there are, not which one a device gets.', 'A different lease time changes how long an address is held, not which one.'] },
      { q: 'Which server sits between users and the internet to filter and cache web requests?',
        choices: ['Proxy server', 'Mail server', 'DNS server', 'Authentication server'], answer: 0,
        why: 'A proxy goes to the web on the user’s behalf, which is what lets it filter and cache.',
        ifWrong: [null, 'A mail server handles email.', 'DNS resolves names.', 'An authentication server decides who you are and what you may do.'] },
      { q: 'An application opens for everyone but shows no data at all. Which server role would you expect to be involved?',
        choices: ['Print server', 'Database server', 'Spam gateway', 'NTP server'], answer: 1,
        why: 'An application’s data lives on a database server, so the app can start and still have nothing to show.',
        ifWrong: ['A print server holds queues.', null, 'A spam gateway filters email.', 'An NTP server keeps clocks in step.'] },
      { q: 'Other companies’ mail systems need to know where to deliver email addressed to `northstar.example`. Which DNS record tells them?',
        choices: ['TXT', 'MX', 'CNAME', 'A'], answer: 1,
        why: 'MX stands for mail exchanger, and it names the host that accepts a domain’s mail.',
        ifWrong: ['TXT records carry the email checks SPF, DKIM and DMARC, which say who may send and what to do when a check fails, not where to deliver.', null, 'A CNAME is an alias for another name.', 'An A record maps a name to an address.'] },
      { q: 'A scope covers 10.20.30.50 to 10.20.30.220. Three switches already use 10.20.30.70, .71 and .72 as fixed addresses. What stops DHCP from handing those three out to laptops?',
        choices: ['A reservation', 'An exclusion', 'A shorter lease', 'A second VLAN'], answer: 1,
        why: 'An exclusion removes addresses from the pool entirely. Nothing gets them from DHCP.',
        ifWrong: ['A reservation keeps an address for a named device, which isn’t what a switch with a fixed address needs.', null, 'A shorter lease changes how long an address is held, not which addresses are handed out.', 'A VLAN is a separate network, and one scope serves one VLAN, so a second one doesn’t protect these addresses.'] },
      { q: 'A laptop is switched on and has no address yet. Which DHCP message does it send first?',
        choices: ['Offer', 'Acknowledge', 'Discover', 'Request'], answer: 2,
        why: 'The laptop asks the whole network for a DHCP server.',
        ifWrong: ['That one comes from a server.', 'That one ends the exchange.', null, 'That one asks for an address already offered.'] },
      { q: 'A laptop with no reservation has kept the same leased address for three months. What explains it?',
        choices: ['It renews its lease about halfway through, every time', 'An exclusion keeps that address set aside for it', 'The scope is full', 'DNS hands it the same address each morning'], answer: 0,
        why: 'A device that stays connected keeps extending the same lease.',
        ifWrong: [null, 'An exclusion keeps addresses out of use.', 'A full scope stops new leases. It does not keep old ones.', 'DNS matches names to addresses. It hands none out.'] },
      { q: 'Which authentication protocol does Active Directory use when a user signs in to the domain?',
        choices: ['RADIUS', 'TACACS+', 'SMTP', 'Kerberos'], answer: 3,
        why: 'Domain sign-ins use it.',
        ifWrong: ['That one is common for Wi-Fi and VPN sign-ins.', 'That one is common for signing in to network equipment.', 'That one sends email.', null] },
      { q: 'A UTM appliance spots an attack. One of its parts only raises an alert. Another part stops the traffic. Which part stops it?',
        choices: ['The IDS', 'The IPS', 'The load balancer', 'The spam gateway'], answer: 1,
        why: 'It blocks what it detects.',
        ifWrong: ['It detects and alerts.', null, 'It spreads traffic across servers.', 'It filters email.'] },
    ],
  },
  aplusSecurity: {
    title: 'A+ Check: Windows Security',
    questions: [
      { q: 'Malware often tries to switch antivirus protection off. Which Defender setting stops other programs from changing Defender’s settings?',
        choices: ['Exclusions', 'Tamper Protection', 'A Quick scan', 'Protection updates'], answer: 1,
        why: 'It blocks changes to Defender’s own settings.',
        ifWrong: ['Those tell Defender what to skip.', null, 'That looks for threats. It protects no settings.', 'Those bring new definitions.'] },
      { q: 'A server team needs TCP port 8443 open on one PC for any program that listens there. Which kind of firewall rule does that?',
        choices: ['An app rule', 'Turning the Domain profile off', 'An inbound port rule', 'An outbound rule'], answer: 2,
        why: 'It opens a numbered port.',
        ifWrong: ['That opens the way for one named program.', 'That removes the firewall instead of opening one port.', null, 'That is about traffic leaving the PC.'] },
      { q: 'A company wants a lost laptop’s whole drive to be unreadable, with the key held by a chip on the motherboard. Which pair is that?',
        choices: ['BitLocker and the TPM', 'EFS and a certificate', 'BitLocker To Go and a password', 'NTFS permissions and a security group'], answer: 0,
        why: 'The whole drive is encrypted, and the chip holds the key.',
        ifWrong: [null, 'That protects single files, not the drive.', 'That is for removable drives.', 'Permissions do not survive the drive being read in another PC.'] },
      { q: 'Which built-in Windows account exists for a visitor, has almost no rights, and is disabled by default?',
        choices: ['Administrator', 'Power user', 'Standard account', 'Guest'], answer: 3,
        why: 'It is meant for a visitor and starts disabled.',
        ifWrong: ['That one has every right.', 'That is a group kept for old programs.', 'That is what employees use every day.', null] },
      { q: 'At home, a new Windows PC asks its owner to sign in with an email address, so that settings sync and the Store works. Which account type is that?',
        choices: ['A local account', 'A Microsoft account', 'A domain account', 'The Guest account'], answer: 1,
        why: 'It is tied to an email address.',
        ifWrong: ['That exists on one PC and syncs nothing.', null, 'That comes from a company’s Active Directory.', 'That is a built-in account with almost no rights.'] },
      { q: 'A user unlocks her laptop by looking at it. Which sign-in option is she using?',
        choices: ['A PIN', 'Fingerprint', 'Facial recognition', 'Single sign-on'], answer: 2,
        why: 'A camera built for it recognizes her face.',
        ifWrong: ['That is typed.', 'That needs a touch on a reader.', null, 'That is about not signing in twice. It is not a way to unlock.'] },
      { q: 'After signing in to Windows once, a user opens the HR portal, her mail and the file shares without typing a password again. What is that called?',
        choices: ['Single sign-on', 'Passwordless sign-in', 'User Account Control', 'Folder redirection'], answer: 0,
        why: 'One sign-in is trusted by the other systems.',
        ifWrong: [null, 'That is about how she unlocked Windows.', 'That asks before Windows is changed.', 'That moves where folders are kept.'] },
      { q: 'An administrator opens Registry Editor. The screen dims and a box asks, “Do you want to allow this app to make changes to your device?” Which feature is this?',
        choices: ['Windows Defender Firewall', 'BitLocker', 'Tamper Protection', 'User Account Control'], answer: 3,
        why: 'It asks for consent before a change to Windows.',
        ifWrong: ['That filters network traffic.', 'That encrypts drives.', 'That guards Defender’s settings.', null] },
      { q: 'A subfolder’s permissions all show gray ticks. A technician on the server team must remove one group from that subfolder only. What must she do first?',
        choices: ['Add a Deny for Everyone', 'Disable inheritance on the subfolder', 'Compress the subfolder', 'Set the Hidden attribute'], answer: 1,
        why: 'Inherited entries cannot be removed until the link is cut.',
        ifWrong: ['That would lock out the people who should get in.', null, 'Compression changes size, not access.', 'That changes what is shown, not who is allowed.'] },
      { q: 'A file is copied from a restricted folder into a public folder. Which permissions does the copy have?',
        choices: ['The restricted folder’s', 'None at all', 'Both sets, added together', 'The public folder’s'], answer: 3,
        why: 'A copy takes the permissions of where it lands.',
        ifWrong: ['The copy is a new file in a new place.', 'A new file always gets permissions from somewhere.', 'Permissions are not merged on a copy.', null] },
      { q: 'Two people share one PC. One wants a folder of notes that the other cannot read, and she is not an administrator. Which feature can she turn on herself?',
        choices: ['EFS', 'BitLocker', 'The Read-only attribute', 'A firewall rule'], answer: 0,
        why: 'Any user can encrypt their own files with it, except on Windows Home.',
        ifWrong: [null, 'Only an administrator turns that on, and it covers the whole drive.', 'That stops changes. It does not stop reading.', 'That is about network traffic.'] },
      { q: 'An administrator wants every user’s Documents folder kept on a file server, so it is backed up and follows the user to any PC. Which feature does that?',
        choices: ['A logon script', 'A security group', 'Folder redirection', 'BitLocker To Go'], answer: 2,
        why: 'A policy points the folder at a server path.',
        ifWrong: ['That runs commands at sign-in.', 'That grants access to things.', null, 'That encrypts removable drives.'] },
    ],
  },
  aplusChange: {
    title: 'A+ Check: Change, Backup and Scripting',
    questions: [
      { q: 'Why are planned changes made inside a maintenance window?',
        choices: ['Few people are using the system, so a problem affects fewer of them', 'Changes made at night need no approval', 'A window makes every change an emergency change', 'No rollback plan is needed inside a window'], answer: 0,
        why: 'That is what the window is chosen for.',
        ifWrong: [null, 'Approval does not depend on the hour.', 'The window is for planned work.', 'A way back is needed at any hour.'] },
      { q: 'Which part of a change request explains why the change is needed?',
        choices: ['The scope', 'The rollback plan', 'The purpose', 'The risk level'], answer: 2,
        why: 'It gives the reason for the change.',
        ifWrong: ['That says how much is touched.', 'That says how to go back.', null, 'That rates how bad a failure would be.'] },
      { q: 'Before a database upgrade, the team makes a copy of the database so there is something to go back to if the upgrade ruins it. Which part of the plan is that copy?',
        choices: ['The rollback plan', 'The backup plan', 'Sandbox testing', 'Peer review'], answer: 1,
        why: 'It is the copy the rollback would use.',
        ifWrong: ['That is the list of steps for going back.', null, 'That tries the change on a safe copy first.', 'That is another technician reading the plan.'] },
      { q: 'A network engineer asks a colleague on the server team to read her change request before she submits it. What is that step?',
        choices: ['Change board approval', 'End-user acceptance', 'Risk analysis', 'Peer review'], answer: 3,
        why: 'A colleague checks the plan for what the author missed.',
        ifWrong: ['That comes later, from the board.', 'That is users confirming it works afterward.', 'That rates what could go wrong.', null] },
      { q: 'Which backup type copies only the files changed since the last backup of any type?',
        choices: ['Full', 'Differential', 'Incremental', 'Synthetic full'], answer: 2,
        why: 'Each one holds only what changed since the backup before it.',
        ifWrong: ['That copies everything.', 'That copies everything changed since the last full.', null, 'That is built from backups already made.'] },
      { q: 'A company can’t run a full backup every weeknight. It wants a restore that never needs more than two backup sets. Which type runs on weeknights, after Sunday’s full backup?',
        choices: ['Differential', 'Incremental', 'Full', 'Archive attribute'], answer: 0,
        why: 'A restore needs the full and the latest differential. That is two sets.',
        ifWrong: [null, 'By Friday, a restore could need the full and four more sets.', 'That is the backup it can’t run every night.', 'That is a marker on a file. Backups read it.'] },
      { q: 'A company keeps daily backups for a week, weekly backups for a month and monthly backups for a year. What is this rotation called?',
        choices: ['The 3-2-1 rule', 'Synthetic full', 'In-place recovery', 'Grandfather-father-son'], answer: 3,
        why: 'Monthly, weekly and daily backups, kept for different lengths of time.',
        ifWrong: ['That counts copies and places.', 'That is a kind of backup.', 'That is a way to restore.', null] },
      { q: 'A photographer keeps her photos on her PC, on an external drive beside it, and in a cloud service. Which rule does that follow?',
        choices: ['Grandfather-father-son', 'The 3-2-1 backup rule', 'A change freeze', 'Alternative location recovery'], answer: 1,
        why: 'Three copies, two kinds of storage, one off-site.',
        ifWrong: ['That is about how long backups are kept.', null, 'That is about changes.', 'That is where a restore is put.'] },
      { q: 'A data analyst sends you a script that ends in `.py`. It will not run until an interpreter is installed. Which language is it?',
        choices: ['PowerShell', 'JavaScript', 'VBScript', 'Python'], answer: 3,
        why: 'It needs the Python interpreter installed.',
        ifWrong: ['Its scripts end in a different extension, and PowerShell is part of Windows.', 'Its files end in a different extension.', 'Its files end in a different extension, and Windows runs them itself.', null] },
      { q: 'Which file is a Windows batch file that Command Prompt runs?',
        choices: ['`cleanup.bat`', '`cleanup.ps1`', '`cleanup.sh`', '`cleanup.js`'], answer: 0,
        why: 'Batch files end in .bat.',
        ifWrong: [null, 'That one is for PowerShell.', 'That one is for a Linux or macOS shell.', 'That one is JavaScript.'] },
      { q: 'An administrator wants every PC in one department to check for patches and install them tonight, without visiting each one. Which use of scripting is that?',
        choices: ['Remapping network drives', 'Gathering of information', 'Initiating updates', 'Automated backups'], answer: 2,
        why: 'The script tells each PC to update now.',
        ifWrong: ['That connects drive letters.', 'That collects data. It installs nothing.', null, 'That copies data.'] },
      { q: 'After a logon script was edited, every user’s default printer changed to one on the wrong floor. Which risk of scripting is that?',
        choices: ['Unintentionally introducing malware', 'Inadvertently changing system settings', 'A crash from mishandling resources', 'A change freeze'], answer: 1,
        why: 'One wrong line changed a setting everywhere.',
        ifWrong: ['Nothing unknown was installed.', null, 'Nothing ran out of memory.', 'That is a period with no changes, not a risk of scripts.'] },
    ],
  },
};

/* ------------------------------------------------------- Objective, sources */

// The weekly objective, shown in the header card.
const ITS05_OBJECTIVE = 'By the end of this module you can say what each server role in the northstar.example domain does and what breaks for users when it stops. You can read share permissions, gpresult /r, services, and logs to say what a person can do and which policies reached a machine. You can tell one person’s problem from everyone’s, and fix what the Service Desk may fix or escalate it with what you found. A+ Core 1: 2.3 services provided by networked hosts · 2.4 common network configuration concepts (DNS, DHCP, VLAN). A+ Core 2 (220-1202): 2.2, 4.2, 4.3, 4.8.';

const ITS05_SOURCES = [
  { title: 'Active Directory Domain Services overview', org: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/ad-ds-getting-started', note: 'Official reference for the directory structure this module introduces.' },
  { title: 'Windows Server documentation', org: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/windows-server/', note: 'Broader Server Manager and Group Policy reference.' },
  { title: 'Dynamic Host Configuration Protocol (DHCP) overview', org: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/windows-server/networking/technologies/dhcp/dhcp-top', note: 'Scopes, leases, reservations and exclusions.' },
  { title: 'Domain Name System (DNS) overview', org: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/windows-server/networking/dns/dns-top', note: 'Zones and the record types a DNS server holds.' },
  { title: 'gpresult', org: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/gpresult', note: 'What gpresult /r shows about the policies applied to a machine.' },
];

/* ----------------------------------------------------------- Page state */

// Saved to the student's account (module_progress.case_state): each check's
// "complete" and its time, and whether the walkthrough was started. The two
// checks added on 2026-12-30 also keep the picks. Never a score.
const ITS05_STATE_ID = 'its05-page-v1';
// Students see the guided lab as Lab 7.17 and the practice tickets as Lab 7.18
// (their steps on Module Home); the keys are older than that numbering. Since
// 2026-11-25 Module 7's Prove It gates completion (the its05 Prove It
// migration) and Lab 7.17 is Practice It. It keeps its course_module_labs
// row, so its walkthrough record still saves. The practice tickets lab has
// its own lab key, and so has the Prove It.
const ITS05_LAB1_KEY = 'lab-its-05-server-ad';
const ITS05_PRACTICE_KEY = 'lab-its-05-practice-tickets';
const ITS05_PROVE_KEY = 'lab-its-05-prove-it';
const ITS05_LAB_KEYS = [ITS05_LAB1_KEY, ITS05_PRACTICE_KEY, ITS05_PROVE_KEY];
const ITS05_COACH_ID = 'hd-m05';
const ITS05_LAB1_START = 'Start Lab 7.17 walkthrough';
// parts=2 opens Parts B, C and D and the six newer tickets (ui/helpdesk.js HD_PARTS).
const its05PartsHref = (href) => href.replace('#', '&parts=2#');

const ITS05_DEFAULT_STATE = {
  consoleStarted: false, consoleCompleted: false,
  learnCheckCompleted: false, learnCheckCompletedAt: null,
  aplusCheckCompleted: false, aplusCheckCompletedAt: null,
  aplusSecurityCheckCompleted: false, aplusSecurityCheckCompletedAt: null, aplusSecurityCheckPicks: null,
  aplusChangeCheckCompleted: false, aplusChangeCheckCompletedAt: null, aplusChangeCheckPicks: null,
};

let its05State = null;

// Called by the engine on every draw (HdeskLearn: its page memory and the
// checks' confirmed state follow the student signed in). options.onResult
// hears a resend of this browser's unconfirmed save (LabRuntime.loadCaseState).
function its05Load(user, options) {
  its05State = LabRuntime.loadCaseState(ITS05_STATE_ID, 'its-05', user, ITS05_DEFAULT_STATE, options);
  // The simulator's popup message is the only way a walkthrough is recorded;
  // a return by link only shows that it wasn't (see itsNoteCoachReturn).
  itsNoteCoachReturn(user, ITS05_COACH_ID, [ITS05_LAB1_KEY]);
  if (typeof markModuleContentOpened === 'function') markModuleContentOpened(user, 'it-support', 'its-05');
  return its05State;
}

// With onResult, the caller hears whether the account saved it (the engine's check save).
function its05Save(onResult) {
  const user = its05Learn.user;
  if (user && its05State) LabRuntime.saveCaseState(ITS05_STATE_ID, 'its-05', user, its05State, onResult ? { onResult } : {});
}

// A check is done when a submitted result is 70% or more (5 of 6, 9 of 12):
// only then is it saved to the account (complete and its time). Not graded: no
// lab attempt, no score saved, gates nothing. A lower retake saves nothing, so
// a saved pass stays.
const ITS05_CHECK_PASS_TENTHS = 7;

/* ------------------------------------------------------------- Sections */

// Lab 7.17: the hd-m05 coach in the IT Service Desk simulator
// (ui/helpdesk-coaches.js): the morning server check (HD-2189), the travel
// laptop (HD-2324), the change request (HD-2325) and the Training Domain, which
// has no ticket. Feedback only: no score. parts=2 opens all four.
function its05Lab1() {
  const user = its05Learn.user;
  const button = itsWalkthroughButton(user, [ITS05_LAB1_KEY]);
  return `<section class="its01-section its01-lab-section" id="its05-lab-7-8" aria-labelledby="its05-lab-7-8-title">
    <div class="its01-section-heading"><span>1</span><div><p class="its01-kicker">Practice It · coached</p><h2 id="its05-lab-7-8-title">${esc(itsLabTitle(ITS05_LAB1_KEY))}</h2></div></div>
    <p class="its01-instruction"><strong>Part A.</strong> It is Wednesday, 08:00, and the morning server check (HD-2189) is yours. In the IT Service Desk simulator you triage the check, then read the servers in Server Manager, a server’s services and System log, the change log, a file share’s two permission layers, Active Directory, Group Policy, DNS, and DHCP, and run four typed checks. You change nothing on a server. When you find something another team owns, you raise a ticket for it yourself (HD-2190) and hand it on, then resolve the check with a note.</p>
    <p class="its01-instruction"><strong>Part B.</strong> Marguerite Oyelaran, an internal auditor, leaves Monday for two weeks with sensitive files. You get her laptop ready for travel: her account and sign-in options, encryption, Windows Security and the firewall, and her files and their backups.</p>
    <p class="its01-instruction"><strong>Part C.</strong> Ben Ortiz is adding a second label printer on the loading dock, and it needs a fixed address. You fill in the change request, send it for peer review, then check the result and confirm it with him.</p>
    <p class="its01-instruction"><strong>Part D.</strong> In the Training Domain, a practice domain, you set up a practice PC and user: join the domain, move the computer, set a logon script, a home folder and folder redirection, and make local accounts and a port rule. On tickets, this work goes to Server &amp; Identity.</p>
    <p class="its01-instruction">A coach guides each step of all four parts. It names the goal of each typed step; open Show me the command if you need it. The lab is complete when all four parts are done. Practice: not graded. Feedback only, no score.</p>
    <a class="itsw-evidence-button" data-its05-console-launch href="${esc(its05PartsHref(itsCoachLaunchHref(ITS05_COACH_ID, user)))}" target="_blank" rel="opener">
      <i class="${button.icon}" aria-hidden="true"></i> ${{ redo: 'Redo the walkthrough', review: 'Review the walkthrough', start: ITS05_LAB1_START }[button.mode]}
    </a>
    ${itsWalkthroughNoticeHtml(user, ITS05_COACH_ID, [ITS05_LAB1_KEY], ITS05_LAB1_START, ITS05_LAB1_INCOMPLETE)}
    ${itsLabStatusHtml(user, ITS05_LAB1_KEY, { label: 'Lab 7.17', prefix: 'its01', pendingText: 'Complete all four parts of the guided walkthrough in the simulator to finish this lab.' })}
    ${itsRedoNoticeHtml(user, [{ key: ITS05_LAB1_KEY, action: 'Run the walkthrough again to resubmit this lab.' }])}
  </section>`;
}

// Lab 7.18, Module 7's ten unguided tickets, not graded: the simulator opens
// just these tickets in their own saved shift (?practice=its-05&parts=2,
// ui/helpdesk.js), with feedback but no score. Opened with an opener, so once
// all ten are done the simulator can report it (its05ReceivePracticeCompletion).
function its05PracticeTicketsHref(user) {
  const student = typeof LabRuntime !== 'undefined' ? LabRuntime.anonymousStudentId(user) : '';
  return its05PartsHref(`${SIM_ORIGIN}?practice=its-05&student=${encodeURIComponent(student)}#/helpdesk/tickets`);
}
function its05PracticeTickets() {
  const user = its05Learn.user;
  return `<section class="its01-section its01-lab-section" id="its05-lab-7-9" aria-labelledby="its05-lab-7-9-title">
    <div class="its01-section-heading"><span>2</span><div><p class="its01-kicker">Practice It · on your own</p><h2 id="its05-lab-7-9-title">${esc(itsLabTitle(ITS05_PRACTICE_KEY))}</h2></div></div>
    <p class="its01-instruction">Ten tickets to work on your own, each a different problem. On each one, set the Category, CI, Impact, and Urgency yourself, use the tool screens and the knowledge base, and press Check my work for feedback.</p>
    <ul class="its01-instruction">
      <li>7-A, 7-B, 7-D and 7-E: a laptop is missing its O: drive after a rebuild, the Print Spooler stopped on the print server, the Finance drive is gone for a whole team, and a warehouse time clock changed address.</li>
      <li>7-F to 7-H: Anneliese Brandt can’t open the Compensation folder, Maya Chen gets access denied on a file a coworker can open, and Gabriel Moss’s softphone is silent at home.</li>
      <li>7-I to 7-K: Victor Hale saved over the dock schedule, Naomi Fischer wants a printer added before a board meeting, and every drive asks Desmond Achterberg for a password.</li>
    </ul>
    <p class="its01-instruction">Practice: not graded. Your answers aren’t sent. Finish all ten tickets: each one ends resolved, assigned to the team that owns it, or converted to its request, and each one gets your work note. Check my work shows what is still missing. The simulator then tells this page, and your account records that you completed Lab 7.18.</p>
    <a class="itsw-evidence-button" data-its05-practice-launch href="${esc(its05PracticeTicketsHref(user))}" target="_blank" rel="opener">
      <i class="ri-play-list-line" aria-hidden="true"></i> Open the practice tickets
    </a>
    ${itsLabStatusHtml(user, ITS05_PRACTICE_KEY, { label: 'Lab 7.18', prefix: 'its01', pendingText: 'Finish all ten tickets: resolve each one, assign it to the team that owns it, or convert it to its request.' })}
  </section>`;
}

// A Prove It message changed the attempt: show it if this page is open.
function its05ProveChanged() {
  if (document.querySelector('.its05-shell')) its05Learn.rerender();
}

function its05Sources() {
  return `<div class="msources-block">
    <h3 class="msources-title">Further Reading</h3>
    <ul class="msources-list">
      ${ITS05_SOURCES.map((source) => `<li class="msources-item">
        <a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer" class="msources-link"><span class="msources-title-text">${esc(source.title)}</span><span class="msources-org">${esc(source.org)}</span></a>
        ${source.note ? `<p class="msources-note">${esc(source.note)}</p>` : ''}
      </li>`).join('')}
    </ul>
  </div>`;
}

/* ------------------------------------------------------ Module 7 home */

/* Module Home's rows, in order (the engine draws the header card, path,
 * progress card and step groups; they replaced the left rail). Several readings
 * share a filed lesson, but students see twelve lessons. No row shows minutes
 * (no "about"): the filed minutes stay in the lessons and portal/data.js. Lab
 * numbers match their step: the guided lab is Lab 7.17 and the practice tickets
 * Lab 7.18 (their keys and element ids never change). (2026-12-30) */
const ITS05_STEPS = [
  { num: '7.1', section: 'learn', icon: 'ri-server-line', reading: 1, target: 'its05-reading-1', short: 'Server Roles', title: 'What Servers Do, and Where Your Job Stops' },
  { num: '7.2', section: 'learn', icon: 'ri-folder-shared-line', reading: 2, target: 'its05-reading-2', short: 'File Shares', title: 'File Shares, and the Shape of an “access denied”' },
  { num: '7.3', section: 'learn', icon: 'ri-router-line', reading: 3, target: 'its05-reading-3', short: 'DNS and DHCP', title: 'DNS and DHCP, as Roles' },
  { num: '7.4', section: 'learn', icon: 'ri-file-list-3-line', reading: 4, target: 'its05-reading-4', short: 'Logs and Services', title: 'Logs, Services, and Change Discipline' },
  { num: '7.5', section: 'learn', icon: 'ri-organization-chart', reading: 5, target: 'its05-reading-5', short: 'Active Directory', title: 'How Active Directory Is Organized' },
  { num: '7.6', section: 'learn', icon: 'ri-server-line', reading: 6, target: 'its05-reading-6', short: 'Exam Words', title: 'Servers, DNS and DHCP in the Exam’s Words' },
  { num: '7.7', section: 'learn', icon: 'ri-user-line', reading: 7, target: 'its05-reading-7', short: 'Accounts', title: 'Windows Accounts and Sign-In' },
  { num: '7.8', section: 'learn', icon: 'ri-shield-check-line', reading: 8, target: 'its05-reading-8', short: 'Windows Security', title: 'Defender, Firewall and Encryption' },
  { num: '7.9', section: 'learn', icon: 'ri-folder-settings-line', reading: 9, target: 'its05-reading-9', short: 'Permissions', title: 'Permissions and Active Directory Settings' },
  { num: '7.10', section: 'learn', icon: 'ri-git-pull-request-line', reading: 10, target: 'its05-reading-10', short: 'Change', title: 'Change Management' },
  { num: '7.11', section: 'learn', icon: 'ri-hard-drive-2-line', reading: 11, target: 'its05-reading-11', short: 'Backup', title: 'Backup and Recovery' },
  { num: '7.12', section: 'learn', icon: 'ri-code-s-slash-line', reading: 12, target: 'its05-reading-12', short: 'Scripting', title: 'Scripting Basics' },
  { num: '7.13', section: 'learn', icon: 'ri-question-line', check: 'learn', target: 'its05-check-learn', short: 'Knowledge Check', title: 'Knowledge Check' },
  { num: '7.14', section: 'learn', icon: 'ri-question-line', check: 'aplus', target: 'its05-check-aplus', short: 'A+ Servers', title: 'A+ Check: Servers, DNS and DHCP' },
  { num: '7.15', section: 'learn', icon: 'ri-question-line', check: 'aplusSecurity', target: 'its05-check-aplusSecurity', short: 'A+ Security', title: 'A+ Check: Windows Security' },
  { num: '7.16', section: 'learn', icon: 'ri-question-line', check: 'aplusChange', target: 'its05-check-aplusChange', short: 'A+ Change', title: 'A+ Check: Change, Backup and Scripting' },
  { num: '7.17', section: 'practice', icon: 'ri-tools-line', labKey: ITS05_LAB1_KEY, target: 'its05-lab-7-8', short: 'Guided Lab', title: 'Guided Lab' },
  { num: '7.18', section: 'practice', icon: 'ri-tools-line', labKey: ITS05_PRACTICE_KEY, target: 'its05-lab-7-9', short: 'Practice Tickets', title: 'Practice Tickets' },
  { num: '7.19', section: 'prove', icon: 'ri-award-line', labKey: ITS05_PROVE_KEY, target: 'its05-prove-it', short: 'Assessment Lab', title: 'Assessment Lab' },
];
// The Prove It card's sentences before this page moved to the engine, word for word.
const ITS05_PROVE_SUMMARY = 'Work a new ticket on your own in the IT Service Desk simulator: no coach, no hints, and no feedback before you submit. Set the ticket fields, ask the caller the one question you need most, check the evidence you need on the tool screens, decide what happens next, and write a key finding, a work note, and a reply to the user. You don’t need to type any command. Plan on about 45 minutes. Your instructor reviews your work.';

// Module Home and the screens are the engine's; below Home, Module 7's labs
// and Further Reading.
function viewItsModuleSevenPage(user, program) {
  return its05Learn.view(user, program, {
    after: () => `${its05Lab1()}
      ${its05PracticeTickets()}
      ${its05Learn.flashcards()}
      <section class="its01-section" id="its05-sources" aria-labelledby="its05-sources-title"><div class="its01-section-heading"><span><i class="ri-book-open-line" aria-hidden="true"></i></span><div><p class="its01-kicker">Reference — not a graded step</p><h2 id="its05-sources-title">Sources &amp; Further Reading</h2></div></div>${its05Sources()}</section>`,
  });
}

// The engine wires the page; Module 7 adds its Lab 7.17 launch.
function wireItsModuleSevenPage() {
  its05Learn.wire((event) => {
    const launch = event.target.closest('[data-its05-console-launch]');
    if (launch) {
      if (itsLaunchWalkthrough(event, launch, its05Learn.user, ITS05_COACH_ID)) {
        its05State.consoleStarted = true;
        its05Save();
      }
      itsRefreshWalkthroughNotice(its05Learn.user, ITS05_COACH_ID, [ITS05_LAB1_KEY], ITS05_LAB1_START, ITS05_LAB1_INCOMPLETE);
    }
  });
}

/* ----------------------------------------- Lab 7.17 and Lab 7.18 saves */

// Lab 7.17's finished work, read from the cleaned snapshot (itsCleanCoachWork):
// the morning server check HD-2189 resolved, the ticket the student raised for
// the finding, HD-2190, raised from HD-2189, the tickets of Parts B and C, and
// the letters of the parts the coach saw finished (hdFinishPart). Part C's
// ticket ends converted and closed, so the letter is the check, not a status.
// The saved work keeps no step list, so the page checks the end. An old tab
// could still send an early message, or a walkthrough without Parts B to D.
const ITS05_LAB1_TICKET = 'HD-2189';
const ITS05_LAB1_RAISED = 'HD-2190';
const ITS05_LAB1_TICKETS = [ITS05_LAB1_TICKET, ITS05_LAB1_RAISED, 'HD-2324', 'HD-2325'];
const ITS05_LAB1_LETTERS = ['B', 'C', 'D'];
const ITS05_LAB1_INCOMPLETE = 'Your walkthrough wasn’t saved: all four parts have to be finished. Close the simulator tab, open the walkthrough again from this page, and finish the parts that are left. Your work is still there.';
function its05Lab1Complete(work) {
  const tickets = work && Array.isArray(work.tickets) ? work.tickets : [];
  const parts = work && Array.isArray(work.parts) ? work.parts : [];
  const check = tickets.find((entry) => entry.id === ITS05_LAB1_TICKET);
  const raised = tickets.find((entry) => entry.id === ITS05_LAB1_RAISED);
  return Boolean(check) && check.status === 'Resolved' && Boolean(raised) && raised.raisedFrom === ITS05_LAB1_TICKET
    && ITS05_LAB1_TICKETS.every((id) => tickets.some((entry) => entry.id === id))
    && ITS05_LAB1_LETTERS.every((letter) => parts.includes(letter));
}

async function its05ReceiveCoachCompletion(event) {
  if (!event.data || event.data.type !== 'mnt-coach-complete' || event.data.id !== ITS05_COACH_ID) return;
  if (event.origin !== new URL(SIM_ORIGIN).origin) return;
  const user = await currentUser();
  if (!user) { itsConfirmCoachReceipt(event, false); return; }
  const wrongStudent = itsCoachStudentMismatch(event, user);
  if (wrongStudent) { itsConfirmCoachReceipt(event, false, wrongStudent); return; }

  const work = itsCleanCoachWork(event.data.work);
  const coachKey = `${user.userId}|${ITS05_COACH_ID}`;
  if (!its05Lab1Complete(work)) {
    itsIncompleteWalkthroughs.add(coachKey);
    itsRefreshWalkthroughNotice(user, ITS05_COACH_ID, [ITS05_LAB1_KEY], ITS05_LAB1_START, ITS05_LAB1_INCOMPLETE);
    itsConfirmCoachReceipt(event, false, 'incomplete');
    return;
  }
  itsIncompleteWalkthroughs.delete(coachKey);

  // Submit first: Lab 7.17 counts as complete only once the portal has its
  // attempt (saved now, or already waiting or approved). Part D has no ticket,
  // so it is saved as part-D beside the ticket ids.
  const received = await itsSubmitWalkthroughLabs(user, 'its-05', [ITS05_LAB1_KEY], work, itsPartIds(ITS05_LAB1_TICKETS, work.parts, ['D']));
  its05Learn.user = user;
  if (received) {
    const saved = LabRuntime.load(ITS05_STATE_ID, user, ITS05_DEFAULT_STATE);
    saved.consoleStarted = true;
    saved.consoleCompleted = true;
    LabRuntime.save(ITS05_STATE_ID, user, saved);
    its05State = saved;
    if (typeof markModuleLabComplete === 'function') markModuleLabComplete(user, 'it-support', 'its-05', ITS05_LAB1_KEY);
  }
  itsConfirmCoachReceipt(event, received);

  if (!document.querySelector('.its05-shell')) return;
  its05Learn.rerender();
  const section = document.getElementById('its05-lab-7-8');
  if (section) section.scrollIntoView({ block: 'start' });
}

// Lab 7.18's completion: the simulator's practice set says its ten tickets
// are done (ui/helpdesk.js hdPracticeReport; the set's `complete` and `done`
// rules in ui/helpdesk-data.js). Saved once, as a lab attempt with no score
// and no answers: completion, its time and the ticket ids. Every message gets
// an answer, so the simulator can say whether it was saved.
const ITS05_PRACTICE_TICKETS = ['HD-2191', 'HD-2192', 'HD-2194', 'HD-2195', 'HD-2326', 'HD-2327', 'HD-2328', 'HD-2329', 'HD-2330', 'HD-2331'];
const ITS05_PRACTICE_LOCK_MS = 15000;
function its05StorageGet(key) { try { return localStorage.getItem(key); } catch (_) { return null; } }
function its05StorageSet(key, value) { try { localStorage.setItem(key, value); } catch (_) { /* storage blocked: no lock */ } }
function its05StorageRemove(key) { try { localStorage.removeItem(key); } catch (_) { /* storage blocked */ } }

async function its05ReceivePracticeCompletion(event) {
  const data = event.data;
  if (!data || data.type !== 'mnt-practice-complete' || data.id !== 'its-05') return;
  if (event.origin !== new URL(SIM_ORIGIN).origin) return;
  const reply = (saved, reason) => {
    if (!event.source || typeof event.source.postMessage !== 'function') return;
    event.source.postMessage({ type: 'mnt-practice-received', id: 'its-05', nonce: data.nonce, saved: saved === true, ...(reason ? { reason } : {}) }, event.origin);
  };
  const user = await currentUser();
  if (!user) { reply(false, 'signed-out'); return; }
  const wrongStudent = itsCoachStudentMismatch(event, user);
  if (wrongStudent) { reply(false, wrongStudent); return; }
  const tickets = Array.isArray(data.tickets) ? data.tickets : [];
  if (tickets.length !== ITS05_PRACTICE_TICKETS.length || !ITS05_PRACTICE_TICKETS.every((id) => tickets.includes(id))) { reply(false, 'incomplete'); return; }
  // Already recorded (as loaded at sign-in, or saved on this page).
  if (itsLabSubmitted(user, ITS05_PRACTICE_KEY)) { reply(true); return; }
  if (itsLabSubmitting(user, ITS05_PRACTICE_KEY)) { reply(false, 'busy'); return; }
  // lab_attempts allows many rows per lab and this lab has no
  // course_module_labs row, so the database won't refuse a second record.
  // Another course page tab in this browser may be saving right now (the
  // lock), or may already have saved (the database read): either way, no
  // second record.
  const lock = `mnt.practice-save.${user.userId}.${ITS05_PRACTICE_KEY}`;
  const held = Number(its05StorageGet(lock)) || 0;
  if (Date.now() - held < ITS05_PRACTICE_LOCK_MS) { reply(false, 'busy'); return; }
  its05StorageSet(lock, String(Date.now()));
  let saved = false;
  try {
    const existing = await its05SavedPracticeAttempt(user);
    if (existing === null) { reply(false, 'save-failed'); return; }
    if (existing) {
      user.latestLabAttemptByKey = { ...(user.latestLabAttemptByKey || {}), [ITS05_PRACTICE_KEY]: existing };
      saved = true;
    } else {
      saved = await itsSubmitLabAttempt(user, 'its-05', ITS05_PRACTICE_KEY, {
        state: 'complete', result: { source: 'mnt-practice-complete', practiceSet: 'its-05', tickets: ITS05_PRACTICE_TICKETS.slice(), parts: ITS05_PRACTICE_TICKETS.slice() },
      });
    }
  } finally {
    its05StorageRemove(lock);
  }
  if (saved && typeof markModuleLabComplete === 'function') markModuleLabComplete(user, 'it-support', 'its-05', ITS05_PRACTICE_KEY);
  reply(saved, saved ? '' : 'save-failed');
  its05Learn.user = user;
  if (document.querySelector('.its05-shell')) its05Learn.rerender();
}

// The student's saved Lab 7.18 record, read from the database: the attempt
// (in the shape latestLabAttemptByKey holds), false when there is none, or
// null when the read failed. A superseded or returned record doesn't count.
async function its05SavedPracticeAttempt(user) {
  if (typeof mntSupabase === 'undefined') return null;
  try {
    const { data, error } = await mntSupabase.from('lab_attempts')
      .select('completed_at, reviewed_at, redo_requested, superseded_at')
      .eq('user_id', user.userId).eq('lab_key', ITS05_PRACTICE_KEY)
      .not('completed_at', 'is', null)
      .order('completed_at', { ascending: false });
    if (error) { console.error('Lab 7.18 completion read failed', error); return null; }
    const row = Array.isArray(data) ? data.find((entry) => entry && !entry.superseded_at && entry.redo_requested !== true) : null;
    return row ? { completedAt: row.completed_at, reviewedAt: row.reviewed_at || null, redoRequested: row.redo_requested === true, supersededAt: row.superseded_at || null } : false;
  } catch (error) {
    console.error('Lab 7.18 completion read threw', error);
    return null;
  }
}

function its05OnMessage(event) {
  itsProveReceiveMessage(event, { moduleKey: 'its-05', labKey: ITS05_PROVE_KEY, onChange: its05ProveChanged });
  return Promise.all([its05ReceivePracticeCompletion(event), its05ReceiveCoachCompletion(event)]);
}

const its05Learn = HdeskLearn.register({
  moduleKey: 'its-05', moduleNumber: 7, program: 'it-support',
  keepPrefix: 'its05-player-',
  lessons: ITS05_LESSONS,
  player: ITS05_PLAYER,
  parts: ITS05_PARTS,
  diagrams: { data: ITS05_DIAGRAMS, draw: ITS05_DIAGRAM_DRAW, words: its05DiagramWords },
  flashcards: ITS05_CARDS,
  steps: ITS05_STEPS,
  objective: ITS05_OBJECTIVE,
  checks: {
    learn: { data: ITS05_CHECKS.learn, saved: ['learnCheckCompleted', 'learnCheckCompletedAt'], passTenths: ITS05_CHECK_PASS_TENTHS },
    aplus: { data: ITS05_CHECKS.aplus, saved: ['aplusCheckCompleted', 'aplusCheckCompletedAt'], passTenths: ITS05_CHECK_PASS_TENTHS },
    aplusSecurity: { data: ITS05_CHECKS.aplusSecurity, saved: ['aplusSecurityCheckCompleted', 'aplusSecurityCheckCompletedAt', 'aplusSecurityCheckPicks'], passTenths: ITS05_CHECK_PASS_TENTHS },
    aplusChange: { data: ITS05_CHECKS.aplusChange, saved: ['aplusChangeCheckCompleted', 'aplusChangeCheckCompletedAt', 'aplusChangeCheckPicks'], passTenths: ITS05_CHECK_PASS_TENTHS },
  },
  // The engine locks the Prove It until every Practice It lab is done or submitted (2026-12-26).
  prove: { labKey: ITS05_PROVE_KEY, prepLabKey: ITS05_LAB1_KEY, prepLabName: 'Lab 7.17', summary: ITS05_PROVE_SUMMARY, nextModule: 8, pendingText: 'Press Submit in the simulator when you finish the ticket.' },
  state: { id: ITS05_STATE_ID, load: its05Load, save: its05Save, get: () => its05State },
});
// A saved "done" from elsewhere (itsReadingSet) redraws Module Home.
itsReadingsRegister('its-05', () => its05Learn.user, () => its05Learn.refreshHome());

registerModuleLab({
  program: 'it-support', moduleNumber: 7, moduleKey: 'its-05',
  view: viewItsModuleSevenPage, wire: wireItsModuleSevenPage, onMessage: its05OnMessage,
});
