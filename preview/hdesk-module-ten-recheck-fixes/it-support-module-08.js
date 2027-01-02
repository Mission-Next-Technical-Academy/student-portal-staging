/* Module 10 (key its-08) — IT Help Desk & Career Accelerator ('it-support').
 * Fictional org, tickets, and policy text; no real systems are involved.
 *
 * This file holds the Learn It content and Module 10's labs:
 *   - Two filed lessons shown as six lessons (10.1 to 10.6). Lessons 10.1 and
 *     10.4 are Readings 1 and 4 (its-08-lesson-01). Lessons 10.2, 10.3, 10.5
 *     and 10.6 are Readings 2, 3, 5 and 6 (its-08-lesson-02). A reading that
 *     shares its filed lesson carries its own `learn` and `comingUp` on its
 *     heading block.
 *   - One Knowledge Check (10.7, six program questions, 5 of 6 to pass) and two
 *     A+ Checks (10.8 and 10.9, twelve exam-style questions each, 9 of 12 to
 *     pass), each with a "why" line for a right answer and an "if wrong" line
 *     for each wrong one.
 *   - The guided lab (Lab 10.10, coach hd-m08), the practice tickets
 *     (Lab 10.11) and the Prove It (10.12).
 *   - One flashcard deck (it-support-module-08-cards.js).
 *
 * The shared engine (it-support-learn-engine.js) draws Module Home, the
 * lessons one page at a time (pages: it-support-module-08-player.js), the
 * Knowledge Check and the Prove It screens from this data.
 *
 * Block types (HdeskLearn's blocks): h (sub-heading), h5 (a smaller heading
 * under it), p, ul, ol, note ({ title, text }), table ({ caption, head, rows })
 * and diagram (a key of ITS08_DIAGRAMS). In p, ul, ol and table text, **...**
 * is emphasized and `...` is inline code.
 * bin/its-curriculum-check.js reads each filed lesson's title and minutes from
 * this file: the title must match portal/data.js, and the minutes are the
 * filed lesson minutes plus that lesson's share of the lab (the checker's
 * mapping). A lesson entry keeps its title and its minutes on one line, and
 * nothing else here may put a minutes value right after a title.
 */

const ITS08_LESSONS = [
  {
    id: 'its-08-lesson-01', number: '10.1', icon: 'ri-remote-control-2-line',
    title: 'Remote Support Etiquette & Tools', minutes: 60,
    learn: [
      'Choose the right remote tool: Quick Assist, Remote Support, or none (diagram 2 on page 4 of this lesson)',
      'Name RDP (3389), SSH (22) and Telnet (23), and say who uses each (Table 1 on page 3 of this lesson)',
      'Say what a virtual desktop is, and how it differs from remote support (Table 1 on page 3 of this lesson)',
      'Run the four habits in every remote session (Table 2 on page 5 of this lesson)',
    ],
    blocks: [
      { h: 'Reading 1 · Remote Support: The Right Tool, and Four Habits' },
      { p: 'Most of your fixes will happen on a computer you can’t touch. Remote support lets you see the user’s screen and work on it while they watch.' },
      { p: 'It’s a privilege: you’re a guest on someone’s computer, often with their email and files a click away.' },
      { diagram: 'session' },
      { p: '**The tools.** **Quick Assist** is built into Windows:' },
      { ul: [
        'The user presses **Win + Ctrl + Q**, types the short code you read them (it expires in 10 minutes), and chooses **Allow**.',
        'They see everything you do, and they can stop the session at any time.',
        'It only works when the user is signed in to Windows.',
      ] },
      { p: '**Remote Support** is Northstar’s company tool, like ConnectWise ScreenConnect at other companies:' },
      { ul: [
        'Its agent runs on every company PC before anyone signs in, so it can reach a PC that is stuck at the sign-in screen.',
        'On a person’s computer it always sends a **request** they allow.',
        'It can also connect without asking (unattended access), which is only for servers, kiosks and room PCs, with the owner’s approval.',
        'It keeps a **session log** (who connected, to what, when, and who allowed it) and has a **command console** that runs PowerShell on the remote PC.',
      ] },
      { p: 'You’ll also hear about:' },
      { ul: [
        '**Remote Desktop (RDP, TCP 3389)**, which signs an admin in to a computer as a session of its own, mainly for servers, and should never be open to the internet.',
        '**SSH (TCP 22)**, the encrypted text console Network Operations uses on switches and routers.',
        '**Telnet (TCP 23)**, its old unencrypted cousin, which sends passwords in plain text and shouldn’t be used.',
      ] },
      { p: 'A **virtual desktop** (Module 4) is different again: the whole desktop runs in the data center, and nothing is on the user’s own device (Table 1).' },
      { table: {
        caption: 'Table 1 · The remote tools you’ll meet',
        head: ['Tool', 'What it does', 'When Northstar uses it', 'Port or need'],
        rows: [
          ['**Quick Assist**', 'Built into Windows. The user shares their screen with you and can give you control. They see everything you do', 'A user who is **signed in** and on the phone or chat with you', 'The user presses Win + Ctrl + Q and types your 6-character code (it expires in 10 minutes)'],
          ['**Remote Support** (Northstar’s company tool, like ConnectWise ScreenConnect)', 'An agent on every company PC. Reaches the PC even at the **sign-in screen**; keeps a session log; has a command console', 'Any company PC whose agent is online. A person’s PC always gets a request they **Allow**', 'Company network or VPN; the agent shows “Online”'],
          ['**Remote Desktop (RDP)**', 'Signs in to a computer as a session of its own, as if you sat at it. The user doesn’t see it', 'Admins on servers. **Never open to the internet**', 'TCP **3389**'],
          ['**SSH**', 'An encrypted text console for network devices and Linux servers', 'Network Operations on switches and routers', 'TCP **22**'],
          ['**Telnet**', 'The old, **unencrypted** text console: passwords cross the network in plain text', 'Never. If you see it, say so', 'TCP 23'],
          ['**A virtual desktop (VDI)**', 'A whole Windows desktop that runs in the data center; the user opens it from any device and nothing is stored locally (Module 4)', 'Claims staff and contractors', 'The virtual desktop client'],
          ['**Teams screen sharing**', 'The user shows you their screen in a call; you can’t take control unless they give it', 'Quick looks, when no session is needed', 'A Teams call'],
        ],
      } },
      { p: '**Which tool?** (diagram 2)' },
      { ul: [
        'Is the user signed in? Quick Assist.',
        'Stuck at the sign-in screen? Remote Support, with a request they allow.',
        'Is the PC off, or not starting Windows at all? No remote tool can reach it: ask questions on the phone, then send someone to the desk.',
      ] },
      { diagram: 'tool' },
      { p: '**The four habits, every session** (Table 2).' },
      { ol: [
        '**Verify, then ask.** Verify the caller first (KB-0024), then ask: “May I connect to your computer to look at this? You’ll see everything I do.” A ticket is not consent.',
        '**Respect privacy.** Ask them to close anything personal, such as email, banking or chats, and open only what the problem needs.',
        '**Narrate.** “I’m opening your sound settings now to see where Windows is sending the audio.” It builds trust, and people often add the clue you need when they hear what you’re checking.',
        '**Close cleanly.** Confirm the fix with them, say you’re disconnecting, choose End Session, and write the start and end times in your work note.',
      ] },
      { p: 'Never ask anyone for a password during a session; if a sign-in is needed, the user types it.' },
      { table: {
        caption: 'Table 2 · The four habits, every session',
        head: ['Habit', 'Say or do', 'Why'],
        rows: [
          ['1 Verify, then ask', 'Verify the caller (KB-0024). “May I connect to your computer to look at this? You’ll see everything I do.”', 'A ticket is not consent. A session nobody asked for is a security incident (Module 11)'],
          ['2 Respect privacy', '“Before I connect, please close anything personal: email, banking, chats.” Open only what the problem needs', 'You’re a guest on someone’s screen'],
          ['3 Narrate', '“I’m opening the sound settings now to check where Windows sends the audio.”', 'It builds trust, and users often add a clue when they hear what you’re checking'],
          ['4 Close cleanly', 'Confirm the fix with them, say you’re disconnecting, **End Session**, and write the start and end times in the work note', 'The session log and your note are the record of what you did on their PC'],
        ],
      } },
      { p: 'A session the user didn’t ask for, or a connection request they weren’t expecting, is a security incident (Module 11). If anyone ever says “someone from IT is on my screen and I didn’t call”, stop and report it.' },
      // Lesson 10.4 is filed with Lesson 10.1, so it carries its own list and preview.
      { h: 'Reading 4 · Remote Access Methods and Their Risks',
        learn: [
          'Choose the remote access method that fits a task',
          'Tell a screen tool from a command tool, and a road from a destination',
          'Say what an RMM agent does, and why attackers want it',
          'Name the main security risk of each method, and what lowers it',
        ],
        comingUp: 'You’ll open RDP, SSH, VNC, SPICE and WinRM on practice computers in the guided lab (Lab 10.10, Part C).' },
      { p: 'Quick Assist and Remote Support are your everyday tools. But tickets mention others: “the server team is in over RDP” or “the kiosk uses VNC”. You don’t need to run them on Northstar’s tickets. You do need to know what they are, and the exam asks you to choose between them.' },
      { p: 'These three all do the same basic thing: they put another computer’s **screen** in a window on yours.' },
      { table: {
        caption: 'Three tools that show a screen',
        head: ['Tool', 'What you get', 'Where you meet it', 'Good to know'],
        rows: [
          ['RDP (Remote Desktop Protocol)', 'Your **own** Windows session on that computer. On a Windows PC, the person sitting there is locked out while you work', 'Admins on Windows servers', 'TCP 3389. The app is Remote Desktop Connection: type `mstsc`'],
          ['VNC', 'The **same** screen the person there sees. You both watch one desktop', 'Kiosks, Linux PCs, mixed offices. It works on almost any system', 'TCP 5900. Many versions send everything with no encryption'],
          ['SPICE', 'The screen, sound and USB devices of a **virtual machine**', 'Virtual desktops, mostly on Linux hosts', 'Made for virtual machines, not for the PC on someone’s desk'],
        ],
      } },
      { h5: 'Why You Will See Two Names' },
      { p: 'The exam and your workplace do not always use the same word. When they differ, this course shows both, with an **On the Exam** line. Learn both: one gets the job done, the other gets the question right.' },
      { note: { title: 'On the Exam', text: 'CompTIA writes “Virtual network computer (VNC)”. Most people say “virtual network computing”, or just VNC. SPICE is short for Simple Protocol for Independent Computing Environments.' } },
      { p: '“I’m on the VPN, so why can’t you see my screen?” A VPN is a **road**, not a tool. It gets a computer onto the company network. You still need something at the end of the road.' },
      { p: 'The other two on this page show no picture at all. You type, and the other computer answers.' },
      { table: {
        caption: 'One road and two text tools',
        head: ['Method', 'What it does', 'Where you meet it', 'Good to know'],
        rows: [
          ['VPN (virtual private network)', 'An encrypted tunnel over the internet to the company network', '“I work from home and need the shared drive”', 'It opens the way to everything inside. It does not control a PC'],
          ['SSH (Secure Shell)', 'An encrypted command line on another computer or device', 'Switches, routers, Linux servers. Also moves files: `scp`', 'TCP 22. It can sign in with a **key pair** instead of a password'],
          ['WinRM (Windows Remote Management)', 'Lets PowerShell run commands on other Windows computers', '“The server team ran one command on 200 PCs”', 'TCP 5985, or 5986 with HTTPS. `Test-WSMan <computer>` checks that it answers. `Enter-PSSession` opens a session; `Exit-PSSession` leaves it'],
        ],
      } },
      { h5: 'The First Time You Connect With SSH' },
      { p: 'SSH shows a **fingerprint**: a short code that identifies the other computer. It asks “Are you sure you want to continue?” Compare the code with the one your team keeps. If they match, answer yes. If they don’t, stop: you may be talking to a different computer.' },
      { h5: 'Two Kinds of VPN' },
      { ul: [
        '**Client-to-site:** one person’s laptop joins the company network. This is the one your users have.',
        '**Site-to-site:** two offices are joined all the time. Nobody clicks Connect.',
      ] },
      { note: { title: 'On the Exam', text: 'WinRM is Microsoft’s version of a standard called WS-Management. Some study material gives ports 80 and 443. Those were the old defaults. Today’s are 5985 and 5986.' } },
      { p: 'One technician, 400 PCs. Nobody can remote into each one to check its updates. **Remote monitoring and management (RMM)** solves that. A small program, the **agent**, sits on every PC and reports to one screen.' },
      { ul: [
        '**Monitoring:** Is it online? Are updates missing? Is the drive nearly full? Did it restart by itself?',
        '**Management:** connect to it, install a patch, run a script.',
      ] },
      { p: 'Companies that look after other companies’ PCs live in an RMM all day. They are called **managed service providers (MSPs)**. Northstar’s Remote Support agent does part of this job: it shows who is online and sends alerts.' },
      { table: {
        caption: 'Third-party tools',
        head: ['Kind', 'What it does', 'You already use', 'Watch for'],
        rows: [
          ['Screen-sharing software', 'Shows or controls a screen after a code or an Allow', 'Quick Assist, Remote Support', 'A code read out to a stranger'],
          ['Videoconferencing software', 'Meetings with video, voice and a shared screen', 'Teams', 'People who were not invited, and what is visible behind the speaker'],
          ['File transfer software', 'Moves files between people or computers', 'OneDrive links, `scp`', 'A link open to “anyone”'],
          ['Desktop management software', 'Installs, updates and controls many PCs from one place', 'Intune, the Remote Support agent', 'Whoever gets in controls every PC'],
        ],
      } },
      { h5: 'When a Video Call Is the Best Tool' },
      { p: 'You can’t remote into a projector, a printer light or a cable. Ask the user to turn the camera toward it. Before that, ask what else is in the room: a whiteboard or another person may not belong on your screen.' },
      { note: { title: 'On the Exam', text: 'CompTIA lists these four under “Third-party tools”. “Third party” means the tool comes from a company other than the one that made your operating system. Quick Assist is Microsoft’s own, so it is only an example of the **kind**.' } },
      { p: '“Someone from IT is on my screen, and I didn’t call.” Every remote tool is a door into a computer. The people who built it wanted **you** to use that door. So does an attacker.' },
      // The risk table has nine rows, so it shows in three named groups.
      { table: {
        caption: 'The risk in each method: You See a Screen',
        head: ['Method', 'Main risk', 'What lowers it'],
        rows: [
          ['RDP', 'Attackers search the internet for port 3389 and guess passwords', 'Never open it to the internet. Use a VPN, MFA and Network Level Authentication (NLA)'],
          ['VNC', 'Often no encryption, and one short shared password', 'Send it through an SSH tunnel or a VPN'],
          ['SPICE', 'The connection can run without encryption if it is set up that way', 'Turn on TLS, the same protection secure websites use'],
          ['Screen sharing and video calls', 'A stranger talks a person into sharing', 'You start the contact. Meetings need a lobby or a password'],
        ],
      } },
      { table: {
        caption: 'The risk in each method: You Type Commands',
        head: ['Method', 'Main risk', 'What lowers it'],
        rows: [
          ['SSH', 'A stolen password or key gives a full command line', 'Keys with a passphrase, no shared accounts, check the fingerprint'],
          ['WinRM', 'One admin account can command many PCs at once', 'Admins only, on the inside network only'],
        ],
      } },
      { table: {
        caption: 'The risk in each method: You Reach a Lot at Once',
        head: ['Method', 'Main risk', 'What lowers it'],
        rows: [
          ['VPN', 'One stolen sign-in reaches the whole network', 'MFA, and only healthy company PCs'],
          ['RMM', 'Whoever takes over the console controls **every** PC, and it looks like normal IT work', 'MFA, few accounts, and only the approved tool. Report any other'],
          ['File transfer', 'A file reaches the wrong person, or carries malware', 'Links for named people, an end date, a scan'],
        ],
      } },
      { h5: 'Four Questions That Work for Any Method' },
      { ol: [
        'Is it encrypted?',
        'Is it closed to the open internet?',
        'Does it need MFA?',
        'Is there a record of who connected?',
      ] },
      { p: 'One “no” is worth a question to the team that owns it.' },
      { p: '**What You Do at the Desk.** An unknown remote tool on a user’s PC is not a clean-up job. Leave it, and hand the ticket to Security Operations (KB-0050).' },
      { note: { title: 'On the Exam', text: 'If a question asks how to make an **unencrypted** tool safe, the answer is usually to put it **inside** something encrypted: an SSH tunnel or a VPN.' } },
    ],
    comingUp: 'You’ll run a Quick Assist session and a Remote Support session in the guided lab (Lab 10.10).',
  },
  {
    id: 'its-08-lesson-02', number: '10.2', icon: 'ri-flow-chart',
    title: 'Structured Troubleshooting & Stop-and-Escalate Judgment', minutes: 60,
    learn: [
      'Work a problem you’ve never seen: evidence first, one hypothesis at a time (diagram 3 on page 2 of this lesson)',
      'Say when to stop and escalate, and what to hand off (Table 3 on page 3 of this lesson)',
      'Tell what a “something about the domain” message points at (Table 4 and diagram 4 on page 5 of this lesson)',
      'Read the three new commands: `w32tm /query /status`, `w32tm /resync` and `Test-ComputerSecureChannel` (Table 7 on page 7 of this lesson)',
    ],
    blocks: [
      { h: 'Reading 2 · The Method on a Problem You’ve Never Seen' },
      { p: 'You can’t memorize a fix for everything, but the method from Module 1 works on anything: identify the problem, form a theory, test it, plan, fix or escalate, verify, and document.' },
      { p: 'On a problem that’s new to you, two habits matter most.' },
      { p: '**Evidence before action.** Write down the exact words of the error, and ask three questions: when did it start, what changed just before, and does it happen to anyone else?' },
      { p: 'Then gather what the tools show: the Event log, Reliability Monitor, the KB searched with the exact error text. Copying the exact words matters because two errors that sound alike can mean very different things.' },
      { p: '**One hypothesis at a time.** Pick the most likely theory, test it with one check or one change, and write the result down before you move on.' },
      { p: 'If you change three things and it works, nobody knows which one mattered, and the other two may cause the next problem.' },
      { p: 'Your work note’s **Tried** line is that list: each check and what it showed, in the order you did them (diagram 3).' },
      { p: 'When Outlook search comes up empty, check Outlook’s Indexing Status and **Settings › Privacy & security › Searching Windows**. Then search the same mailbox in Outlook on the web: if the web search works, the problem is the PC’s search index, not the mailbox. If Searching Windows says the search service isn’t running, start the **Windows Search** service. Don’t rebuild the index for that: a rebuild empties search for hours.' },
      { diagram: 'loop' },
      { table: {
        caption: 'Table 3 · When to stop and escalate',
        head: ['Stop when…', 'Example', 'Hand off with'],
        rows: [
          ['The approved path is used up', 'The KB’s steps are done and it still fails', 'What you tried, in order, with each result'],
          ['The fix needs rights you don’t have', 'Repairing a domain trust, opening a PC’s case', 'The evidence, and what you didn’t try and why'],
          ['It touches security or a high-risk system', 'A session nobody asked for; a payroll server', 'The facts, untouched (Module 11)'],
          ['Carrying on risks data or a longer outage', 'Rebuilding an index the night before a deadline', 'The workaround you gave, and the deadline'],
          ['The KB says it isn’t Tier 1’s', 'The article’s **Audience** field says Desktop Support', 'The KB number and the evidence it asks for'],
        ],
      } },
      { p: '**Where does the clue point?** Some messages sound alike but point at different things (Table 4 and diagram 4 on page 5 of this lesson).' },
      { p: '“The trust relationship between this workstation and the primary domain failed” means the computer’s own account no longer matches the domain, often after it was restored from an old image; `Test-ComputerSecureChannel` returns False, and Desktop Support repairs it.' },
      { p: 'A message about a **time and/or date difference**, or every website suddenly warning that its certificate’s date is wrong, points at the PC’s **clock**:' },
      { ul: [
        'Kerberos, the system that checks domain sign-ins, refuses a computer whose clock is more than **5 minutes** away from the domain’s, and websites check dates too.',
        'Look at the clock and `w32tm /query /status`, and `w32tm /resync` puts it right.',
        'A clock that is wrong after a PC was unplugged for a long time or worked on inside points at the small battery on the motherboard that keeps the clock (the CMOS battery), and if it goes wrong again, that’s a hardware ticket.',
      ] },
      { p: 'A locked, disabled or expired account (Module 8) and a PC that can’t reach the network (Module 9) give their own messages. Read the words, then rule each one in or out.' },
      { table: {
        caption: 'Table 4 · “Something about the domain”: where the clue points',
        head: ['The clue', 'Points at', 'Tier 1 checks', 'Tier 1 does'],
        rows: [
          ['“The trust relationship between this workstation and the primary domain failed”', 'The PC’s machine account no longer matches the domain (often after a PC is restored from an old image or snapshot)', '`Test-ComputerSecureChannel` (False); Event log: NETLOGON 3210; Active Directory › Computers: is the object there and enabled?', 'Escalate to Desktop Support with the evidence (KB-0095). Never remove and rejoin'],
          ['“There is a time and/or date difference between the client and server”, and every HTTPS site warns that the date is wrong', 'The PC’s **clock**. Kerberos, the domain’s sign-in system, refuses a PC whose clock is more than **5 minutes** from the domain’s; websites’ certificates look expired or not yet valid', 'The clock (the session’s System info, or `Get-Date`); `w32tm /query /status`', '`w32tm /resync`, then try again. A clock that is wrong after the PC was unplugged for a long time or worked on inside points at the small battery that keeps the clock (the CMOS battery): if it goes wrong again, a hardware ticket to Desktop Support'],
          ['“Your account has been locked out”, “disabled” or “Your password has expired”', 'The **account** (Module 8)', '`Get-ADUser <user> -Properties LockedOut, Enabled, PasswordExpired`', 'Module 8’s steps, behind verification'],
          ['“There are currently no logon servers available”, and the PC can’t reach anything', 'The **network** or **DNS** (Module 9)', '`ping` the domain controller; `nslookup northstar.example`', 'Module 9’s checklist'],
        ],
      } },
      { diagram: 'domain' },
      { p: '**Stop and escalate when** (Table 3 on page 3 of this lesson):' },
      { ul: [
        'The approved path is used up.',
        'The fix needs rights or access you don’t have.',
        'It touches security or a high-risk system.',
        'Carrying on risks data or a longer outage.',
        'The KB’s **Audience** says another team.',
      ] },
      { p: 'Good technicians aren’t the ones who never escalate; they’re the ones who recognize the moment, and hand off with the evidence, including what they didn’t try and why (Module 3).' },
      { table: {
        caption: 'Table 7 · Commands in Module 10',
        head: ['Typed (taught here)', 'What it tells you'],
        rows: [
          ['`w32tm /query /status`', 'Where the PC gets its time and when it last synced. “Source: Local CMOS Clock” means it isn’t syncing'],
          ['`w32tm /resync`', 'Asks the time source for the time now'],
          ['`Test-ComputerSecureChannel`', 'True: the PC’s trust with the domain is fine. False: it’s broken (a Desktop Support repair)'],
          ['Back from earlier modules', '`ping` and `nslookup` (Module 9) · `Test-NetConnection <host> -Port <n>` (Modules 4, 7, 9) · `Get-ADUser <user> -Properties …` (Module 8)'],
          ['On a screen (the command is optional and earns the same credit)', '`Get-Date` (System info) · `Get-WinEvent -LogName System -MaxEvents 20` (Event log) · `Get-Service WSearch`, `Start-Service WSearch` (Services: if Windows Search is stopped, start it; don’t rebuild the index) · Sound and Display settings'],
          ['**Never at Tier 1**', '`Remove-Computer`, `Add-Computer` to rejoin, `Test-ComputerSecureChannel -Repair`, `Reset-ComputerMachinePassword`: Desktop Support’s (KB-0095)'],
        ],
      } },
      // Lesson 10.3 shares this filed lesson, so it carries its own list and preview.
      { h: 'Reading 3 · Power, Heat and Displays at Tier 1',
        learn: [
          'Make the safe Tier 1 checks for power, heat and board symptoms, and say what Tier 1 never does (Table 5 on page 2 of this lesson)',
          'Say what to do about a burning smell, smoke or sparks',
          'Make the Tier 1 checks for display and projector symptoms (Table 6 on page 4 of this lesson, diagram 5 on page 3 of this lesson)',
          'Tell which problems go to Desktop Support and which to the AV team',
        ],
        comingUp: 'You’ll work a fuzzy projector picture and a PC that beeps and stays black in the practice tickets (Lab 10.11).' },
      { p: 'Hardware faults reach the Service Desk as symptoms. Your job is to recognize the symptom, make the safe checks a user can do, and get the right team there with good evidence. **Tier 1 never opens a computer’s case.**' },
      { p: '**Power and the board** (Table 5 on page 2 of this lesson).' },
      { ul: [
        '**No power at all:** the outlet, the power strip’s switch, a known-good cable.',
        '**Beeps at power-on and a black screen:** before Windows starts, the PC runs a hardware self-test (POST); beeps mean it found a fault, and the pattern says which part. Write the pattern down exactly (“one long, two short”), check the maker’s page, and check the monitor first, because “black screen” is sometimes just the display.',
        'A maker’s own crash or diagnostic screen gets photographed for Desktop Support.',
        '**Slowness** and **overheating** you met in Module 5: shutdowns under load and a loud fan point at heat; Event ID 41 only shows that the PC shut down uncleanly, not why.',
        'A **grinding noise** is usually a failing fan or an old spinning drive.',
        '**Swollen capacitors** on the board are something only Desktop Support sees, inside the case.',
        '**A burning smell, smoke or sparks: keep people away, switch off and unplug only if that is safe, then escalate.** If there is smoke or fire, also follow the site’s emergency procedure.',
        'An **inaccurate date and time** means the clock lost its time, which is the CMOS battery’s job (Table 4 in Lesson 10.2).',
      ] },
      { table: {
        caption: 'Table 5 · Power, heat and the board: Tier 1 checks (A+ Core 1 5.1)',
        head: ['Symptom', 'Most likely', 'Tier 1 checks and does', 'Owner of the fix'],
        rows: [
          ['**No power** (no lights, no fans)', 'The outlet, the power strip, the cable, the power supply', 'Is the strip on and lit? Try another outlet and a known-good cable', 'Desktop Support if still dead (power supply)'],
          ['**POST beeps** (beeps at power-on, before Windows)', 'The PC’s self-test found a hardware fault; the pattern says which', 'Write down the pattern (for example 1 long, 2 short); check the maker’s page; check the monitor first', 'Desktop Support. **Tier 1 never opens the case**'],
          ['**Black screen** with fans running', 'No picture (monitor, cable, input) or a failed self-test', 'Monitor power and input (Module 4); then the beeps', 'Desktop Support if it isn’t the display'],
          ['**Proprietary crash screens** (a maker’s diagnostic screen, or a blue screen)', 'A hardware or driver fault', 'Photograph the code; the maker’s diagnostics; Module 5’s blue-screen steps', 'Desktop Support for hardware'],
          ['**Sluggish performance**', 'Disk, memory, startup apps, heat', 'Module 5’s slow-PC order', 'Tier 1 first'],
          ['**Overheating**, **intermittent shutdown** under load', 'Blocked vents, dust, a failing fan or power supply', 'Where the PC sits, blocked vents, the fan’s noise (Module 5); Event ID 41 (Kernel-Power) shows the unclean shutdown, not its cause', 'Desktop Support cleans and checks the fan'],
          ['**Burning smell**, smoke or sparks', 'A failing power supply or board', '**Keep people away; switch off and unplug only if it’s safe**, report it. If there is smoke or fire, also follow the site’s emergency procedure.', 'Desktop Support; Facilities if there’s smoke'],
          ['**Grinding noise**', 'A failing fan or an old spinning drive', 'Where it comes from; back up first if it’s the drive (Module 5)', 'Desktop Support'],
          ['**Capacitor swelling** (bulging tops on the board)', 'A failing board', 'Only Desktop Support sees this: inside the case', 'Desktop Support replaces the board'],
          ['**Application crashes** across several apps', 'Memory, heat or the OS', 'Reliability Monitor (Module 5)', 'Depends on the evidence'],
          ['**Inaccurate date and time**', 'The clock lost its time: a flat or newly replaced **CMOS battery**, or no time sync', 'The clock and `w32tm /query /status`; `w32tm /resync`', 'Tier 1 resyncs; Desktop Support replaces a battery that keeps failing'],
        ],
      } },
      { p: '**Displays and projectors** (Table 6 on page 4 of this lesson, diagram 5).' },
      { ul: [
        '**No signal** usually means the wrong input: the Source button, then Win + P (Module 4).',
        '**Physical cabling:** reseat both ends and try the spare; not every USB-C port carries video.',
        'A **fuzzy picture with the edges cut off** means the laptop is sending a resolution the display doesn’t use: choose the display’s **(Recommended)** resolution; most room projectors are 1920 × 1080.',
        '**No sound** in a room or a headset means Windows is sending audio somewhere else: Settings › System › Sound › Output.',
        '**Wrong colors** or **flicker** usually mean a loose or damaged cable, or a refresh rate the display doesn’t like.',
        'A **dim image** can be eco mode or an old lamp.',
        'A **burned-out bulb** gives no picture at all.',
        'A projector that **switches itself off** mid-meeting is usually overheating, with a filter warning.',
        '**Dead pixels** and **burn-in** are the panel itself: test with another display, then escalate.',
      ] },
      { p: 'Projector lamps, filters and vents are the AV team’s (KB-0111).' },
      { diagram: 'screen' },
      { table: {
        caption: 'Table 6 · Displays and projectors: Tier 1 checks (A+ Core 1 5.3)',
        head: ['Symptom', 'Most likely', 'Tier 1 checks and does'],
        rows: [
          ['**No signal** (incorrect data source)', 'The display is looking at another input', 'The Input or Source button; Win + P (Module 4)'],
          ['**Physical cabling issues**', 'A loose cable, the wrong port (not every USB-C port carries video), a bent pin', 'Reseat both ends; the spare cable; another port'],
          ['**Fuzzy image**, edges cut off', 'The laptop sends a resolution the display doesn’t use natively', 'Settings › Display (the **Dock & displays** button in a remote session) › resolution: choose the display’s **(Recommended)** one (a projector is usually 1920 × 1080)'],
          ['**Incorrect color display**', 'A loose or damaged cable, or a color setting', 'Reseat or swap the cable; then the display’s own color reset'],
          ['**Audio issues** (no sound from the room or the headset)', 'Windows sends sound to another output', 'Settings › System › Sound › Output'],
          ['**Flashing screen** (flicker)', 'A loose cable, a refresh rate the display doesn’t like, or failing hardware', 'The cable; the refresh rate in Advanced display; an external display test'],
          ['**Dim image**', 'Brightness or eco mode; on a projector, an old lamp', 'Brightness and eco mode; the projector’s lamp hours'],
          ['**Burned-out bulb**', 'A projector lamp at the end of its life', 'Lamp hours and the lamp warning light; move the meeting; the AV team replaces it'],
          ['**Intermittent projector shutdown**', 'The projector is overheating: a blocked vent or a dirty filter', 'The filter warning and the vents; the AV team cleans it'],
          ['**Dead pixels**, **display burn-in**', 'The panel itself', 'An external display test, then escalate: hardware'],
        ],
      } },
      { h: 'Reading 5 · Power, Air and Waste',
        learn: [
          'Tell a surge, a brownout and a blackout apart, and match each to its protection',
          'Say where a PC should and should not stand',
          'Say where a used battery, a toner cartridge and an old PC go',
          'Find the safety facts about a product before anyone touches it',
        ],
        comingUp: 'You’ll handle a power problem that hits two PCs at once in the practice tickets (Lab 10.11).' },
      { p: '“All our PCs went off, and then they came back.” That is not a Windows problem. When several devices act up in the same second, look at what they **share**. Often that is the power.' },
      { table: {
        caption: 'Power problems and protection',
        head: ['Term', 'What it is', 'What you hear or do'],
        rows: [
          ['Power surge', 'A short jump **above** normal voltage: lightning, or power coming back', '“It died in the storm.” The damage can be permanent'],
          ['Brownout', 'The voltage drops **below** normal for a while. The power is still on, but weak', '“The lights went dim and my PC restarted”'],
          ['Blackout', 'No power at all', '“Everything is off.” Ask how many desks'],
          ['Surge suppressor', 'A strip that takes the hit from a surge. It has **no battery**', 'It wears out. Replace it after a big surge, or when its light is out'],
          ['Uninterruptible power supply (UPS)', 'A box with a **battery**. It carries the PC through a dip, and gives a few minutes to save and shut down', 'It beeps when it runs on battery, or when the battery is worn out'],
        ],
      } },
      { h5: 'A Power Strip Is Not a Surge Suppressor' },
      { p: 'They look the same. A plain strip only gives you more outlets. Look for the words “surge protection” and a joule rating on the label.' },
      { h5: 'Three Things About a UPS' },
      { ul: [
        'It is for **minutes**, not for the afternoon. Save, then shut down.',
        'Its battery lasts about 3 to 5 years. After that it can’t help, even though the light may still be on.',
        'Laser printers stay off it. They pull too much power when they heat up.',
      ] },
      { p: '**Your part.** Ask who else saw it, and whether the lights changed. Write down the times. Power in the walls belongs to Facilities. A worn-out UPS belongs to Desktop Support.' },
      { note: { title: 'On the Exam', text: 'CompTIA says “surge suppressor”. The box in the store says “surge protector”. It is the same thing. A short dip is also called a **sag**.' } },
      { p: 'A user keeps her PC in a closed cabinet “so it looks tidy”. It shuts down every afternoon. The PC is fine. Its **place** is the problem. A PC makes heat, and moving air carries that heat away.' },
      { table: {
        caption: 'What a PC needs around it',
        head: ['Condition', 'What goes wrong', 'What you say or do'],
        rows: [
          ['Temperature', 'Too hot: it slows down, then shuts off', 'Move it out of the sun and away from heaters. Server rooms are cooled, often to 64 to 81°F at the front of the rack'],
          ['Humidity', 'Too **dry**: static builds up. Too **damp**: water can form on parts', '“The server room’s humidity alarm is on” goes to Facilities, today'],
          ['Ventilation', 'Blocked vents trap hot air', 'Leave space on every side with a vent. Nothing on top'],
          ['Location and placement', 'A closed cabinet, a carpet, or under a leaking pipe', 'A hard, flat surface with air around it'],
          ['Dust cleanup', 'Dust covers fans and holds heat in', 'Ask where the dust comes from. A PC in a warehouse needs cleaning more often'],
          ['Compressed air', 'Blows dust out. Held upside down, the can sprays freezing liquid', 'PC off and unplugged, outdoors or in moving air, goggles and mask on, short bursts, fan blades held still'],
          ['Vacuums', 'An ordinary vacuum makes static that can damage parts', 'Only a vacuum made for electronics'],
        ],
      } },
      { p: '**Your part.** You fix the **place** by phone: “Can you pull it out of the cabinet?” Desktop Support opens the case and cleans it. You never talk a user through opening one.' },
      { note: { title: 'On the Exam', text: 'Dry air means **static**. Damp air means **condensation**. If a question names one, the answer usually names the other.' } },
      { p: '“There’s an old battery in my drawer. Can I just throw it out?” The answer is almost never the trash. Batteries can start fires in a garbage truck, and electronics hold metals that don’t belong in the ground.' },
      { table: {
        caption: 'Where it goes at Northstar',
        head: ['Item', 'Danger', 'Where it goes'],
        rows: [
          ['Lithium-ion battery (laptops, phones)', 'Can catch fire if it is crushed or its ends touch metal', 'Tape over the contacts, or a bag of its own. Then the battery box'],
          ['Coin-size lithium battery (watches, PC clocks)', 'The same, and dangerous if a child swallows it', 'Its own small bag, then the battery box'],
          ['Lead-acid battery (inside a UPS)', 'Lead and acid. Heavy', 'Leave the UPS upright and unplugged. Facilities collects it'],
          ['AA and AAA batteries', 'Low, but not zero', 'The battery box, with the others'],
          ['Toner cartridge', 'Fine powder that gets everywhere', 'Back in its bag and box, then the maker’s return program'],
          ['Spilled toner', 'An ordinary vacuum blows it into the air, and its motor can set the dust off', 'Don’t touch it. Facilities has a special vacuum. On skin: **cold** water'],
          ['Old PCs, phones and monitors', 'Harmful metals, and somebody’s data', 'Check it in. It is wiped (Module 11), then recycled'],
        ],
      } },
      { p: 'A battery that is **swollen or leaking** is different: don’t press it, bag it or carry it around. Desktop Support comes to it (Module 8).' },
      { p: 'Whatever you take out of service, write down in the ticket what it was and where it went: the battery box, Facilities, or checked in for wiping. The next person may need to find it, and the record shows it was handled safely.' },
      { h5: 'Where the Facts Come From: The Safety Data Sheet' },
      { p: 'Every hazardous product has a **safety data sheet (SDS)**: what it is, how to handle it, first aid, what to do after a spill and how to dispose of it. The maker writes it, and your workplace must keep it where employees can reach it. Not sure what a cleaner does to skin? Read the SDS **before** you open the bottle.' },
      { note: { title: 'On the Exam', text: 'CompTIA still writes “material safety data sheet (MSDS)”. Since 2012 the official name is safety data sheet (SDS), always with the same 16 sections. It is the same idea.' } },
      { h: 'Reading 6 · Hardware and Display Signs in the Exam’s Words',
        learn: [
          'Match the exam’s names for hardware signs to what users really say',
          'Ask the one question that separates two similar signs',
          'Tell a picture that is the wrong **shape** from one that is the wrong **size**',
          'Say which signs are safety signs and which go straight to Desktop Support',
        ],
        comingUp: 'You’ll fix a projector picture that is wider at the top in the practice tickets (Lab 10.11).' },
      { p: 'Lesson 10.3 gave you Tier 1’s checks for each sign. This lesson adds two things: the name the exam uses, and the **one question** that tells it apart from its neighbor.' },
      { table: {
        caption: 'Signs before Windows starts',
        head: ['On the exam', 'What the user says', 'The one question', 'What it tells you'],
        rows: [
          ['No power', '“Nothing happens. No light, no fan”', 'Does anything else work in that outlet?', 'No: it’s the outlet or the strip. Yes: the cable, then the power supply'],
          ['POST beeps', '“It beeps at me”', 'How many, and long or short?', '**One short beep and a normal start is good news.** A pattern names the failed part'],
          ['Blank screen', '“The screen is black, but it’s humming”', 'Is the monitor’s own light on?', 'No signal: cable, input, or the PC never got that far'],
          ['Proprietary crash screens', '“It stopped on a blue screen, or the maker’s test screen, with a code”', 'What is the exact code?', 'Hardware or a driver has a fault. A photo saves an hour'],
          ['Capacitor swelling', 'The user can’t see this', '(Desktop Support looks)', 'Domed tops, or a brown crust, on small metal cans on the board. The board is replaced. **Nobody touches the crust**'],
          ['Inaccurate system date/time', '“It thinks it’s three years ago”', 'Does it come back after you fix it?', 'Yes: the small battery on the board. No: it only needed a sync'],
        ],
      } },
      { h5: 'No Beep Doesn’t Mean No Fault' },
      { p: 'Many new PCs have no speaker. They **blink** a light in a pattern, or show a number on the board. Ask, “Is any light blinking? Can you count it?” Each maker has its own codes, so the maker’s page is always the last word.' },
      { note: { title: 'On the Exam', text: 'Lesson 10.3 says “black screen”. CompTIA says **blank screen**. A Mac’s version of a crash screen is a **pinwheel** or a restart message. A Windows one is the blue screen of death (BSOD).' } },
      { p: '“It just turns itself off.” That one sentence can mean heat, bad power, bad memory or a dip in the wall. Your job is to collect the clue that separates them.' },
      { table: {
        caption: 'Signs while it is running',
        head: ['On the exam', 'Goes with', 'The one question', 'What points where'],
        rows: [
          ['Random shutdown', 'Heat, power supply, brownouts', 'Did anything **else** go off at the same moment?', 'Yes: the building’s power. No: this PC'],
          ['Overheating', 'Dust, a dead fan, a bad place', 'Is it worse when it works hard?', 'Yes: heat. It cools down, and then it works again'],
          ['Sluggish performance', 'A full drive, little memory, heat', 'Is it slow all the time, or after a while?', 'After a while: heat makes a processor slow itself down'],
          ['Application crashes', 'One bad app, or bad memory', 'Is it one app, or many?', 'One: that app. Many, with a different error each time: memory'],
          ['Unusual noise', 'Anything that **moves**: fans and spinning drives', 'Where does it come from?', 'With only an SSD, suspect a fan. A hard drive can click or grind too'],
          ['Burning smell', 'Power supply, board', 'Is there smoke?', 'A safety call first. Then a ticket'],
        ],
      } },
      { h5: 'Why Heat and Power Get Confused' },
      { p: 'Both end in a sudden stop, and both leave **Event ID 41** in the log. The log says only “it was not shut down properly”. Heat hits **one** PC, usually when it is busy. A dip hits **everything** in that room, busy or not, except laptops: they carry their own battery.' },
      { p: '**Memory in One Minute.** Windows has a tester. Search for **Windows Memory Diagnostic**. It restarts the PC, so ask the user to save first. Errors found? Desktop Support changes the memory.' },
      { note: { title: 'On the Exam', text: 'Lesson 10.3 says “intermittent shutdown” and “grinding noise”. CompTIA says **random shutdown** and **unusual noise**. “Unusual” also covers rattling, clicking and a fan that roars.' } },
      { p: '“The picture looks wrong” can mean ten things. Ask first: **is it the wrong shape, the wrong size, or the wrong color?** Each has its own fix.' },
      { table: {
        caption: 'Signs on the screen',
        head: ['On the exam', 'What you see', 'Cause', 'First move'],
        rows: [
          ['Distorted image', 'The shape is wrong: wider at the top than the bottom, or everyone looks short and wide', 'A tilted projector, or the wrong aspect ratio', 'Straighten the projector. On a monitor: the (Recommended) resolution'],
          ['Sizing issues', 'The shape is right, but the picture is too big or too small for the screen', 'Projector distance or zoom, resolution, scaling', 'Move or zoom the projector. On a PC: resolution, then Scale'],
          ['Display burn-in', 'A faint shadow of an old picture that never moves', 'The same image was on screen for months. OLED screens are at most risk', 'It can’t be repaired. Letting the screen turn off when it isn’t used prevents it'],
          ['Dead pixels', 'One tiny dot: black means dead, bright red, green or blue means stuck', 'One dot of the panel failed', 'Check the warranty. Many makers replace a screen only after a set number'],
          ['Flashing screen', 'It flickers', 'Loose cable, or a refresh rate the screen can’t use', 'Cable, then Advanced display'],
          ['Audio issues', 'A picture but no sound', 'The cable, or the wrong output', 'HDMI and DisplayPort carry sound. **DVI and VGA don’t**'],
        ],
      } },
      { h5: 'Shape Before Size' },
      { p: 'A projector has to point straight at the screen. If it leans back, the top of the picture has farther to travel, so it spreads: narrow at the bottom, wide at the top. That shape is called **keystone**.' },
      { ol: [
        'Put the projector level, in front of the middle of the screen.',
        'Set the size with **Zoom**, or by moving it closer or farther.',
        'Only then use the **Keystone** button for what is left. It squeezes the picture, so it gets a little softer.',
      ] },
      { h5: 'Aspect Ratio in One Line' },
      { p: 'It is width compared with height. Most screens are 16:9. Some laptops are 16:10. Old ones were 4:3. A 4:3 picture on a 16:9 screen gets stretched, or gets black bars at the sides.' },
      { note: { title: 'On the Exam', text: 'CompTIA writes “incorrect data source” for the wrong input, and “burnt-out bulb” for a dead projector lamp. “Fuzzy” is a sharpness problem. “Distorted” is a **shape** problem.' } },
    ],
    comingUp: 'You’ll rule out one cause at a time on a laptop that won’t sign in, and hand it to Desktop Support, in the guided lab (Lab 10.10, Part B).',
  },
];

/* ------------------------------------------------------------ Diagrams */

/* Each diagram is drawn as inline SVG from the data below: a wide layout and
 * a narrow (phone) one, switched by a container query in the stylesheet. The
 * look comes from the its01-dg-* classes and follows the page's theme
 * variables. Text is laid out at the engine's sizes (HdeskLearn.DG), which its
 * stylesheet sets: 16 px at 1,280 px wide, and 16 px or more on a phone. The
 * readings point at their diagrams by number ("diagram 3"), so each figure's
 * visible heading carries its number. */
const ITS08_DIAGRAMS = {
  session: {
    title: 'Diagram 1 · A remote session, start to finish',
    steps: [
      { title: 'Verify', text: 'callback, KB-0024' },
      { title: 'Ask', text: 'May I connect? You’ll see everything' },
      { title: 'Privacy', text: 'close anything personal' },
      { title: 'Narrate', text: 'say what you open and why' },
      { title: 'Check with them', text: 'does it work for you?' },
      { title: 'End and log', text: 'End Session; start and end times in the note' },
    ],
    note: 'No Allow, no session.',
  },
  tool: {
    title: 'Diagram 2 · Which tool?',
    signedIn: 'Is the user signed in to Windows?',
    quick: { title: 'Quick Assist', text: '(their code, their Allow)' },
    agent: 'Is the PC’s Remote Support agent online?',
    remote: { title: 'Remote Support', text: 'request; they Allow at the sign-in screen' },
    none: { title: 'Remote won’t help', text: 'the PC is off or Windows isn’t starting. Phone questions, then desk-side.', gone: true },
    side: { title: '', text: 'RDP 3389 and SSH 22: admins and Network Operations, not user PCs.', gray: true },
  },
  loop: {
    title: 'Diagram 3 · One hypothesis at a time',
    steps: [
      { title: 'Gather', text: 'what, when, what changed, who else' },
      { title: 'Pick', text: 'the most likely theory' },
      { title: 'Test it', text: 'one change' },
      { title: 'Write the result in Tried' },
    ],
    fixed: { title: 'Fixed?', text: 'Verify, document', hl: true },
    out: { title: 'Out of road?', text: 'Stop and escalate (Table 3 on page 3 of this lesson)', gone: true },
  },
  domain: {
    title: 'Diagram 4 · Something about the domain',
    root: { title: 'Can’t sign in', text: '“something about the domain”', hl: true },
    branches: [
      { title: 'Trust', text: 'Test-ComputerSecureChannel' },
      { title: 'Clock', text: 'w32tm /query /status' },
      { title: 'Account', text: 'Get-ADUser … -Properties' },
      { title: 'Network', text: 'ping and nslookup the DC' },
    ],
    caption: 'Read the exact words first. Then rule each one in or out.',
  },
  screen: {
    title: 'Diagram 5 · No picture on the big screen? Start at the screen',
    steps: [
      { title: 'Input / Source' },
      { title: 'Cable and port' },
      { title: 'Win + P' },
      { title: 'Resolution', text: 'the (Recommended) one' },
      { title: 'Sound output' },
    ],
    side: { title: '', text: 'Dim, flickering, shuts itself off, burned-out lamp: the AV team.', gray: true },
  },
};

// Every word a diagram shows, in reading order: the screen-reader description.
function its08DiagramWords(key) {
  const d = ITS08_DIAGRAMS[key];
  if (key === 'session') {
    const steps = d.steps.map((s) => `${s.title} (${s.text})`).join(', then an arrow to ');
    return `Six boxes in order, each with an arrow to the next: ${steps}. Under the boxes, a red note: ${d.note}`;
  }
  if (key === 'tool') {
    return `A small decision tree. It starts with a question: ${d.signedIn} Yes: ${d.quick.title} ${d.quick.text}. No: a second question, ${d.agent} Yes: ${d.remote.title}: ${d.remote.text}. No: ${d.none.title}: ${d.none.text} A gray box at the side: ${d.side.text}`;
  }
  if (key === 'loop') {
    const steps = d.steps.map((s) => (s.text ? `${s.title} (${s.text})` : s.title)).join(', then an arrow to ');
    return `A loop of four boxes: ${steps}. From the last box an arrow goes back to the second box, Pick. Two branches leave the loop: ${d.fixed.title} ${d.fixed.text}, and ${d.out.title} ${d.out.text}.`;
  }
  if (key === 'domain') {
    return `One box on the left: ${d.root.title}: ${d.root.text}. Four arrows lead from it to four boxes: ${d.branches.map((b) => `${b.title} → ${b.text}`).join('; ')}.`;
  }
  const steps = d.steps.map((s) => (s.text ? `${s.title}: ${s.text}` : s.title)).join(', then an arrow to ');
  return `Five boxes in order, each with an arrow to the next: ${steps}. A gray box at the side: ${d.side.text}`;
}

// The engine's text sizes, by layout (HdeskLearn.DG), and its drawing helpers.
const ITS08_DG = HdeskLearn.DG;
const its08Wrap = HdeskLearn.svg.wrap;
const its08BoxHeight = HdeskLearn.svg.boxHeight;
const its08Arrow = HdeskLearn.svg.arrow;
const its08Markers = HdeskLearn.svg.markers;
const its08Label = HdeskLearn.svg.label;
// gone = a red dashed outline (a stop branch); gray = a side note.
function its08Box(box, x, y, w, h, g) {
  const cls = box.gone ? ' its08-dg-gone' : (box.gray ? ' its08-dg-gray' : '');
  return HdeskLearn.svg.box(box, x, y, w, h, g).replace('class="its01-dg-box', `class="its01-dg-box${cls}`);
}
// A plain line, no arrow head: it only joins two boxes.
function its08Line(x1, y1, x2, y2) {
  return `<line class="its01-dg-line" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
}
function its08Svg(key, layout, width, height, body) {
  return HdeskLearn.svg.frame(ITS08_DIAGRAMS[key].title, `its08-dg-${key}-desc`, layout, width, height, body);
}
// The red note under the session diagram: one text line per wrapped line.
function its08RedNote(text, x, y, max, g) {
  return its08Wrap(text, max).map((line, i) => `<text class="its01-dg-label its08-dg-redtext" x="${x}" y="${y + i * g.llh}">${esc(line)}</text>`).join('');
}

// A row of numbered steps: wide draws three boxes to a row with an elbow arrow
// from the end of one row to the start of the next; narrow is one column.
// Returns the drawing and the y where it ends.
function its08Flow(steps, layout, id, g) {
  let body = '';
  if (layout === 'wide') {
    const cols = 3, w = 240, gap = 24;
    let y = 4, prev = null;
    for (let r = 0; r * cols < steps.length; r += 1) {
      const row = steps.slice(r * cols, r * cols + cols);
      const h = Math.max(...row.map((b) => its08BoxHeight(b, w, g)));
      if (prev) {
        const from = prev.x + w / 2, to = w / 2, turn = y - 18;
        body += `<path class="its01-dg-line" d="M${from} ${prev.bottom + 2} V${turn} H${to} V${y - 2}" fill="none" marker-end="url(#${id})"/>`;
      }
      row.forEach((b, i) => {
        const x = i * (w + gap);
        body += its08Box(b, x, y, w, h, g);
        if (i) body += its08Arrow(x - gap + 2, y + h / 2, x - 2, y + h / 2, id);
      });
      prev = { x: (row.length - 1) * (w + gap), bottom: y + h };
      y += h + 40;
    }
    return { body, y: y - 40 };
  }
  const x = 10, w = 300, cx = 160;
  let y = 4;
  steps.forEach((b, i) => {
    const h = its08BoxHeight(b, w, g);
    body += its08Box(b, x, y, w, h, g);
    y += h;
    if (i < steps.length - 1) { body += its08Arrow(cx, y + 2, cx, y + 22, id); y += 24; }
  });
  return { body, y };
}

/* Diagram 1: a remote session, start to finish. */
function its08SessionSvg(layout) {
  const d = ITS08_DIAGRAMS.session;
  const g = ITS08_DG[layout];
  const id = `its08-dg-session-${layout}-arrow`;
  const width = layout === 'wide' ? 768 : 320;
  const flow = its08Flow(d.steps, layout, id, g);
  const noteY = flow.y + 14 + g.llh;
  const body = its08Markers(id) + flow.body + its08RedNote(d.note, layout === 'wide' ? 2 : 12, noteY, 40, g);
  return its08Svg('session', layout, width, noteY + 8, body);
}

/* Diagram 2: which tool? */
function its08ToolSvg(layout) {
  const d = ITS08_DIAGRAMS.tool;
  const g = ITS08_DG[layout];
  const id = `its08-dg-tool-${layout}-arrow`;
  let body = its08Markers(id);
  const q1 = { title: d.signedIn }, q2 = { title: d.agent };
  const h = (box, w) => its08BoxHeight(box, w, g);
  const word = (text, x, y, anchor) => its08Label(text, x, y, anchor || 'start', false, 8, g);

  if (layout === 'wide') {
    const width = 768, qW = 250, rX = 306, rW = 236, sideX = 568, sideW = 200, fW = 330;
    const y1 = 4;
    const h1 = Math.max(h(q1, qW), h(d.quick, rW));
    const y2 = y1 + h1 + 44;
    const h2 = Math.max(h(q2, qW), h(d.remote, rW));
    const y3 = y2 + h2 + 44;
    const h3 = h(d.none, fW);
    const hSide = h(d.side, sideW);
    body += its08Box(q1, 0, y1, qW, h1, g) + its08Box(d.quick, rX, y1, rW, h1, g);
    body += its08Arrow(qW + 2, y1 + h1 / 2, rX - 2, y1 + h1 / 2, id) + word('Yes', (qW + rX) / 2, y1 + h1 / 2 - 8, 'middle');
    body += its08Arrow(qW / 2, y1 + h1 + 2, qW / 2, y2 - 2, id) + word('No', qW / 2 + 10, (y1 + h1 + y2) / 2 + 6);
    body += its08Box(q2, 0, y2, qW, h2, g) + its08Box(d.remote, rX, y2, rW, h2, g);
    body += its08Arrow(qW + 2, y2 + h2 / 2, rX - 2, y2 + h2 / 2, id) + word('Yes', (qW + rX) / 2, y2 + h2 / 2 - 8, 'middle');
    body += its08Arrow(qW / 2, y2 + h2 + 2, qW / 2, y3 - 2, id) + word('No', qW / 2 + 10, (y2 + h2 + y3) / 2 + 6);
    body += its08Box(d.none, 0, y3, fW, h3, g);
    body += its08Box(d.side, sideX, y1, sideW, hSide, g);
    return its08Svg('tool', layout, width, Math.max(y3 + h3, y1 + hSide) + 4, body);
  }

  const width = 320, x = 10;
  let y = 4;
  const hQ1 = h(q1, 300);
  body += its08Box(q1, x, y, 300, hQ1, g);
  const q1Bottom = y + hQ1;
  y = q1Bottom + 24;
  // First level: a trunk at x 34 with a Yes branch and a No branch.
  const aX = 34, aBoxX = 64, aW = 246;
  const hQuick = h(d.quick, aW);
  const quickMid = y + hQuick / 2;
  body += its08Box(d.quick, aBoxX, y, aW, hQuick, g);
  y += hQuick + 20;
  const hQ2 = h(q2, aW);
  const q2Mid = y + hQ2 / 2;
  body += its08Box(q2, aBoxX, y, aW, hQ2, g);
  body += its08Line(aX, q1Bottom, aX, q2Mid);
  body += its08Arrow(aX, quickMid, aBoxX - 2, quickMid, id) + word('Yes', aX + 2, quickMid - 6);
  body += its08Arrow(aX, q2Mid, aBoxX - 2, q2Mid, id) + word('No', aX + 2, q2Mid - 6);
  const q2Bottom = y + hQ2;
  y = q2Bottom + 24;
  // Second level: a trunk at x 94 under the second question.
  const bX = 94, bBoxX = 124, bW = 186;
  const hRemote = h(d.remote, bW);
  const remoteMid = y + hRemote / 2;
  body += its08Box(d.remote, bBoxX, y, bW, hRemote, g);
  y += hRemote + 20;
  const hNone = h(d.none, bW);
  const noneMid = y + hNone / 2;
  body += its08Box(d.none, bBoxX, y, bW, hNone, g);
  body += its08Line(bX, q2Bottom, bX, noneMid);
  body += its08Arrow(bX, remoteMid, bBoxX - 2, remoteMid, id) + word('Yes', bX + 2, remoteMid - 6);
  body += its08Arrow(bX, noneMid, bBoxX - 2, noneMid, id) + word('No', bX + 2, noneMid - 6);
  y += hNone + 24;
  const hSide = h(d.side, 300);
  body += its08Box(d.side, x, y, 300, hSide, g);
  return its08Svg('tool', layout, width, y + hSide + 4, body);
}

/* Diagram 3: one hypothesis at a time. */
function its08LoopSvg(layout) {
  const d = ITS08_DIAGRAMS.loop;
  const g = ITS08_DG[layout];
  const id = `its08-dg-loop-${layout}-arrow`;
  let body = its08Markers(id);
  const h = (box, w) => its08BoxHeight(box, w, g);

  if (layout === 'wide') {
    const width = 768, top = 4, w = 168, step = 200;
    const rowH = Math.max(...d.steps.map((b) => h(b, w)));
    const mid = top + rowH / 2;
    for (let i = 0; i < 3; i += 1) body += its08Arrow(i * step + w + 2, mid, (i + 1) * step - 2, mid, id);
    d.steps.forEach((b, i) => { body += its08Box(b, i * step, top, w, rowH, g); });
    const pickX = step + w / 2, writeX = 3 * step + w / 2;
    const loopY = top + rowH + 28;
    // Back from the last box to Pick, with the two branches leaving the loop.
    body += `<path class="its01-dg-line" d="M${writeX} ${top + rowH} V${loopY} H${pickX} V${top + rowH + 2}" fill="none" marker-end="url(#${id})"/>`;
    const boxY = loopY + 34;
    const fW = 210, fX = 290, oW = 248, oX = 520;
    const bH = Math.max(h(d.fixed, fW), h(d.out, oW));
    body += its08Arrow(fX + fW / 2, loopY, fX + fW / 2, boxY - 2, id) + its08Arrow(oX + oW / 2, loopY, oX + oW / 2, boxY - 2, id);
    body += its08Box(d.fixed, fX, boxY, fW, bH, g) + its08Box(d.out, oX, boxY, oW, bH, g);
    return its08Svg('loop', layout, width, boxY + bH + 4, body);
  }

  const width = 320, x = 10, w = 270, cx = 145;
  let y = 4;
  const tops = [], bottoms = [];
  d.steps.forEach((b, i) => {
    const bh = h(b, w);
    body += its08Box(b, x, y, w, bh, g);
    tops.push(y); bottoms.push(y + bh);
    y += bh;
    if (i < d.steps.length - 1) { body += its08Arrow(cx, y + 2, cx, y + 22, id); y += 24; }
  });
  // The loop back to Pick runs down the right edge.
  const pickMid = (tops[1] + bottoms[1]) / 2, writeMid = (tops[3] + bottoms[3]) / 2;
  body += `<path class="its01-dg-line" d="M${x + w} ${writeMid} H304 V${pickMid} H${x + w + 2}" fill="none" marker-end="url(#${id})"/>`;
  const lastBottom = y;
  const boxY = lastBottom + 40;
  const bW = 145;
  const bH = Math.max(h(d.fixed, bW), h(d.out, bW));
  body += its08Arrow(x + bW / 2, lastBottom + 2, x + bW / 2, boxY - 2, id) + its08Arrow(x + bW + 10 + bW / 2, lastBottom + 2, x + bW + 10 + bW / 2, boxY - 2, id);
  body += its08Box(d.fixed, x, boxY, bW, bH, g) + its08Box(d.out, x + bW + 10, boxY, bW, bH, g);
  return its08Svg('loop', layout, width, boxY + bH + 4, body);
}

/* Diagram 4: something about the domain. */
function its08DomainSvg(layout) {
  const d = ITS08_DIAGRAMS.domain;
  const g = ITS08_DG[layout];
  const id = `its08-dg-domain-${layout}-arrow`;
  let body = its08Markers(id);
  const h = (box, w) => its08BoxHeight(box, w, g);

  if (layout === 'wide') {
    const width = 768, rootW = 250, bX = 330, bW = 438, gap = 14, top = 4;
    const heights = d.branches.map((b) => h(b, bW));
    const total = heights.reduce((a, b) => a + b, 0) + gap * (d.branches.length - 1);
    const rootH = h(d.root, rootW);
    const rootY = top + (total - rootH) / 2;
    body += its08Box(d.root, 0, rootY, rootW, rootH, g);
    let y = top;
    d.branches.forEach((b, i) => {
      body += its08Arrow(rootW + 2, rootY + rootH / 2, bX - 2, y + heights[i] / 2, id);
      body += its08Box(b, bX, y, bW, heights[i], g);
      y += heights[i] + gap;
    });
    return its08Svg('domain', layout, width, top + total + 4, body);
  }

  // The longest command, Test-ComputerSecureChannel, is one 26-character word,
  // so the branch boxes take nearly the whole width.
  const width = 320, x = 10, w = 300, bx = 22, bw = 292, trunkX = 8;
  let y = 4;
  const rootH = h(d.root, w);
  body += its08Box(d.root, x, y, w, rootH, g);
  const rootBottom = y + rootH;
  y = rootBottom + 20;
  let lastMid = y;
  d.branches.forEach((b) => {
    const bh = h(b, bw);
    const mid = y + bh / 2;
    body += its08Arrow(trunkX, mid, bx - 2, mid, id) + its08Box(b, bx, y, bw, bh, g);
    lastMid = mid;
    y += bh + 12;
  });
  body += its08Line(trunkX, rootBottom, trunkX, lastMid);
  return its08Svg('domain', layout, width, y - 8 + 4, body);
}

/* Diagram 5: no picture on the big screen? */
function its08ScreenSvg(layout) {
  const d = ITS08_DIAGRAMS.screen;
  const g = ITS08_DG[layout];
  const id = `its08-dg-screen-${layout}-arrow`;
  const width = layout === 'wide' ? 768 : 320;
  const flow = its08Flow(d.steps, layout, id, g);
  const sideX = layout === 'wide' ? 0 : 10, sideW = layout === 'wide' ? width : 300;
  const sideY = flow.y + 24;
  const sideH = its08BoxHeight(d.side, sideW, g);
  const body = its08Markers(id) + flow.body + its08Box(d.side, sideX, sideY, sideW, sideH, g);
  return its08Svg('screen', layout, width, sideY + sideH + 4, body);
}

const ITS08_DIAGRAM_DRAW = { session: its08SessionSvg, tool: its08ToolSvg, loop: its08LoopSvg, domain: its08DomainSvg, screen: its08ScreenSvg };

/* ------------------------------------------------------ Knowledge checks */

/* One Knowledge Check and two A+ Checks, each a screen of its own (drawn by the engine). The
 * student answers every question with no right/wrong feedback, submits, then
 * sees every result at once: a right answer shows its why line, a wrong answer
 * its ifWrong line, which never names or hints at the right answer. ifWrong
 * has null on the right answer. The questions and each question's choices show
 * in a new random order on every attempt, so no line refers to a choice by its
 * letter or place. Saved passes keep the written question and choice numbers.
 *   - learn (10.7): six program questions. Complete at 5 of 6.
 *   - aplus (10.8): twelve questions on A+ Core 1 objectives 2.1, 4.1, 5.3
 *     and 5.1. Complete at 9 of 12.
 *   - remote (10.9, added 2026-12-30): twelve questions on A+ Core 2
 *     objectives 4.9 and 4.5. Complete at 9 of 12. */
const ITS08_CHECKS = {
  learn: {
    title: 'Knowledge Check',
    questions: [
      { q: 'A ticket says, “Please remote in and fix my Outlook.” What do you do before connecting?',
        choices: ['Connect right away, because the ticket is their permission', 'Verify the caller, ask, and wait for them to allow it', 'Connect without asking, to save them a few minutes', 'Email them a link and connect later, when they’re away'], answer: 1,
        why: 'A ticket is a request for help, not consent to see their screen. You verify who you’re talking to, ask, and connect only when they choose Allow (Table 2 in Lesson 10.1).',
        ifWrong: ['This starts a session nobody agreed to, which is a security incident.', null, 'This starts a session nobody agreed to, which is a security incident.', 'A session while they’re away is unattended access, which is never used on a person’s PC.'] },
      { q: 'You’re connected to a user’s laptop to fix their sound. Their personal email is open in a browser tab. What do you do?',
        choices: ['Read it quickly, since it might hold a clue to the fault', 'Ask them to close anything personal, then open only what you need', 'Close the tab yourself without saying anything to them', 'Ignore it and carry on with the sound settings'], answer: 1,
        why: 'You’re a guest on someone’s screen. Asking them to close personal things protects them and you (Table 2 in Lesson 10.1, habit 2).',
        ifWrong: ['This is a privacy breach.', null, 'Those tabs are theirs, and closing one could lose their work.', 'This leaves their private information in front of you for the whole session.'] },
      { q: 'A user reads you an error you’ve never seen. What do you do first?',
        choices: ['Search the web for a registry fix that matches the error', 'Write down the exact words and ask when it started and what changed', 'Restart the PC twice and see whether the error comes back', 'Escalate straight away, because the error is new to you'], answer: 1,
        why: 'Evidence before action. The exact words, the timing, what changed and the scope point you at the right theory (Lesson 10.2).',
        ifWrong: ['Fixes from the web aren’t approved and can make it worse.', null, 'A restart is a change, made before you know anything.', 'New to you isn’t a reason to escalate; the method works on anything.'] },
      { q: 'Why change only one thing at a time?',
        choices: ['Because it is always faster than changing several at once', 'So you know which change fixed it, and can undo the rest', 'Because Tier 1 may only make one change per ticket', 'It doesn’t matter, as long as the problem gets fixed'], answer: 1,
        why: 'If you change three things and it works, nobody knows which one mattered, and the other two may cause the next problem (diagram 3 in Lesson 10.2).',
        ifWrong: ['Several changes at once often take longer to untangle.', null, 'There’s no such limit.', 'It matters to the next technician who reads your note.'] },
      { q: 'A KB article for your problem says **Audience: Desktop Support** and the repair needs an account you don’t have. What do you do?',
        choices: ['Ask the user for an admin password so you can finish', 'Gather the evidence it asks for and hand off to Desktop Support', 'Try the repair anyway, carefully, with your own account', 'Close the ticket, since the fix belongs to another team'], answer: 1,
        why: '“The fix needs rights you don’t have” is a stop point. A good handoff with evidence is the right finish (Table 3 in Lesson 10.2).',
        ifWrong: ['Never ask anyone for a password.', null, 'A repair outside your role can make it worse and isn’t allowed.', 'The user still can’t work.'] },
      { q: 'A user can’t sign in to Windows at all, so nobody is signed in on their PC. Which tool reaches their screen?',
        choices: ['Quick Assist, with a code they type', 'Remote Support, with a request they allow', 'Remote Desktop (RDP) to their laptop', 'Teams screen sharing, in a quick call'], answer: 1,
        why: 'Quick Assist and Teams need a signed-in user. Northstar’s Remote Support agent runs before anyone signs in, and the person still chooses Allow (Table 1 and diagram 2 in Lesson 10.1).',
        ifWrong: ['This needs the user’s desktop.', null, 'RDP is for admins on servers, and it would sign you in as a session of your own, not show you their screen.', 'This needs the user’s desktop.'] },
    ],
  },
  aplus: {
    title: 'A+ Check: Ports, Power and Displays',
    questions: [
      { q: 'A technician must connect to a Windows server’s desktop remotely. Which port must be allowed?',
        choices: ['22', '23', '3389', '445'], answer: 2,
        why: 'Remote Desktop (RDP) uses TCP 3389 (Table 1 in Lesson 10.1).',
        ifWrong: ['22 is SSH.', '23 is Telnet.', null, '445 is file sharing (SMB, Module 9).'] },
      { q: 'Which protocol should replace Telnet for managing a switch from the command line?',
        choices: ['HTTP', 'SSH', 'SMTP', 'FTP'], answer: 1,
        why: 'SSH (TCP 22) is the encrypted replacement for Telnet, which sends passwords in plain text (Table 1 in Lesson 10.1).',
        ifWrong: ['HTTP is for web pages.', null, 'SMTP sends mail; it isn’t a console.', 'FTP moves files and isn’t encrypted either.'] },
      { q: 'A company gives contractors a full Windows desktop that runs in the data center. They open it from any device, and nothing is stored on their own laptop. What is this?',
        choices: ['Quick Assist', 'A virtual desktop (VDI)', 'SSH', 'Remote Support'], answer: 1,
        why: 'A virtual desktop runs on servers in the data center and is shown on whatever device the user has (Table 1 in Lesson 10.1; Module 4).',
        ifWrong: ['This lets a technician see a user’s own PC.', null, 'SSH is a text console for network devices.', 'This lets a technician see a user’s own PC.'] },
      { q: 'A projector shows the laptop’s slides, but the picture is fuzzy and the edges are cut off. The laptop is set to Duplicate. What should be checked first?',
        choices: ['The projector lamp’s hours', 'The resolution the laptop sends', 'The HDMI cable, by replacing it', 'The laptop’s BIOS version'], answer: 1,
        why: 'A picture that’s there but fuzzy and cropped means the projector is resizing a resolution it doesn’t use natively (Table 6 in Lesson 10.3).',
        ifWrong: ['A failing lamp makes the picture dim, not cut off.', null, 'A bad cable gives no picture, flicker or wrong colors.', 'The BIOS has nothing to do with it.'] },
      { q: 'A projector turns itself off about 20 minutes into every meeting, and a filter warning light is on. What is the most likely cause?',
        choices: ['A burned-out projector lamp', 'Overheating from a blocked filter or vents', 'The laptop’s resolution setting', 'The wrong input on the projector'], answer: 1,
        why: 'Intermittent projector shutdown with a filter warning is overheating; the AV team cleans the filter (Table 6 in Lesson 10.3).',
        ifWrong: ['A burned-out lamp gives no picture at all.', null, 'This would affect the picture, not switch the projector off.', 'This would affect the picture, not switch the projector off.'] },
      { q: 'A desktop’s fans spin when it’s switched on, it beeps one long and two short, and the screen stays black. What does this mean?',
        choices: ['Windows is installing an update in the background', 'The power-on self-test found a hardware fault', 'The user’s password has expired overnight', 'The network cable is unplugged from the wall'], answer: 1,
        why: 'Beeps before Windows starts come from the PC’s own hardware check (POST). The pattern points at a part; Tier 1 records it and Desktop Support opens the case (Table 5 in Lesson 10.3).',
        ifWrong: ['An update shows a screen with progress.', null, 'This can’t stop a PC from starting.', 'This can’t stop a PC from starting.'] },
      { q: 'A user says their computer smells like it’s burning. What should they do first?',
        choices: ['Keep working, and log a ticket for later today', 'Keep people away, and cut the power only if it’s safe', 'Open the case to find where the smell comes from', 'Restart it to see whether the smell goes away'], answer: 1,
        why: 'A burning smell is a safety issue first: keep people clear, and cut the power only if it’s safe to (Table 5 in Lesson 10.3).',
        ifWrong: ['This treats a safety problem as one that can wait.', null, 'Tier 1 and users never open a case.', 'This puts a failing part straight back to work.'] },
      { q: 'A desktop makes a grinding noise, and the user notices the case fan isn’t spinning. What is the most likely cause?',
        choices: ['A failing fan', 'A DNS failure', 'A full disk', 'A bad print driver'], answer: 0,
        why: 'Grinding with a stopped fan is the fan failing; without it the PC will overheat. Desktop Support replaces it (Table 5 in Lesson 10.3).',
        ifWrong: [null, 'This is a software problem and makes no noise.', 'This is a software problem and makes no noise.', 'This is a software problem and makes no noise.'] },
      { q: 'A desktop shows no light and no fan. The user plugs a desk lamp into the same outlet, and the lamp stays dark too. What is the most likely cause?',
        choices: ['The outlet or its circuit', 'The PC’s power supply', 'A failed self-test', 'The monitor’s input'], answer: 0,
        why: 'Two different devices fail in the same place.',
        ifWrong: [null, 'That would not stop the lamp.', 'The PC needs power before it can test anything.', 'A monitor setting can’t stop the PC’s fan.'] },
      { q: 'A desktop was unplugged in storage for a year. It starts up thinking it is three years ago. After a time sync the clock is right, but the next morning it is wrong again. What is most likely failing?',
        choices: ['The monitor', 'The CMOS battery on the board', 'The case fan', 'The network cable'], answer: 1,
        why: 'The small battery on the board keeps the clock while the PC is off.',
        ifWrong: ['A monitor shows the time. It doesn’t keep it.', null, 'A fan cools the PC. It keeps no time.', 'The sync worked, so the network is fine.'] },
      { q: 'A projector sits on the floor and points steeply up at the screen. The picture is sharp, but much wider at the top. Which symptom is this?',
        choices: ['Burnt-out bulb', 'Dead pixels', 'Distorted image', 'Incorrect data source'], answer: 2,
        why: 'The angle changed the picture’s shape.',
        ifWrong: ['Then there would be no picture.', 'Those are single dots.', null, 'The right picture is on the screen.'] },
      { q: 'After a user changed a setting in Advanced display, her monitor flickers. The cable is new and tight. What should be changed back?',
        choices: ['The desktop background', 'The sound output', 'The power plan', 'The refresh rate'], answer: 3,
        why: 'The screen may not support the one she picked.',
        ifWrong: ['A picture does not cause flicker.', 'Sound settings do not touch the screen.', 'It decides when the screen turns off, not whether it flickers.', null] },
    ],
  },
  remote: {
    title: 'A+ Check: Remote Access and Environment',
    questions: [
      { q: 'A VNC server uses its default settings. Which port must the firewall inside the office allow?',
        choices: ['5900', '22', '443', '3389'], answer: 0,
        why: 'VNC listens there by default.',
        ifWrong: [null, 'That is SSH’s.', 'That is for secure websites.', 'That is Remote Desktop’s.'] },
      { q: 'A caller who said he was from IT read a user a code, and she chose Allow. Nobody at the Service Desk called her. Which kind of third-party tool did he use?',
        choices: ['File transfer software', 'Desktop management software', 'Screen-sharing software', 'Videoconferencing software'], answer: 2,
        why: 'A code and an Allow start a screen-sharing session. One nobody at the desk started is a security incident.',
        ifWrong: ['That moves files, not a screen.', 'That installs and updates software on many PCs from one place.', null, 'That runs meetings with video.'] },
      { q: 'An administrator types `Enter-PSSession` to work on a Windows server. The firewall blocks it. Which port should be checked?',
        choices: ['22', '5985', '5900', '3389'], answer: 1,
        why: 'PowerShell uses WinRM, which listens there by default.',
        ifWrong: ['That is SSH’s.', null, 'That is VNC’s.', 'That is Remote Desktop’s.'] },
      { q: 'An audit finds that the SPICE connections to a company’s virtual desktops can be read on the network. What should be turned on?',
        choices: ['Fast startup', 'Duplicate mode', 'Unattended access', 'TLS'], answer: 3,
        why: 'It encrypts the connection.',
        ifWrong: ['It changes how a PC shuts down.', 'It copies a picture to a second screen.', 'It removes the question, not the risk.', null] },
      { q: 'A remote employee must open files on a server inside the office. The server must not be reachable from the internet. What should she use?',
        choices: ['Port forwarding for file sharing', 'A surge suppressor', 'A client-to-site VPN', 'An open file link'], answer: 2,
        why: 'Her laptop joins the network through an encrypted tunnel.',
        ifWrong: ['That puts the server on the internet.', 'That protects against electricity.', null, 'That lets anyone in who has the link.'] },
      { q: 'An administrator wants to sign in to Linux servers over SSH without using a password that someone could guess. What should she set up?',
        choices: ['A shared account for the whole team', 'A key pair', 'Telnet as a backup', 'A longer server name'], answer: 1,
        why: 'The private key stays with her, and the server holds the public one.',
        ifWrong: ['Then nobody knows who did what.', null, 'It sends everything in plain text.', 'Attackers don’t need the name.'] },
      { q: 'Security finds RDP open to the internet on one server, with thousands of failed sign-ins each day. Which change helps most?',
        choices: ['Close it to the internet and require the VPN with MFA', 'Rename the server so attackers can’t find it', 'Give the server more memory to handle the load', 'Ask users to sign in less often each day'], answer: 0,
        why: 'Attackers can no longer reach the sign-in.',
        ifWrong: [null, 'Attackers find it by its address.', 'It would only handle more attacks.', 'Users are not the ones failing.'] },
      { q: 'A worker must clean up a spilled chemical and wants to know which gloves to wear. Which document answers that?',
        choices: ['The acceptable use policy', 'The asset record', 'The end-user license agreement', 'The safety data sheet'], answer: 3,
        why: 'It lists protection, first aid and clean-up for that product.',
        ifWrong: ['It covers how people use IT.', 'It says who owns the item and where it is.', 'It covers software.', null] },
      { q: 'An office has short dips in voltage several times a week, and unsaved work is lost each time. What should be added to the PCs?',
        choices: ['A longer power strip with more outlets', 'A surge suppressor on each desk', 'An uninterruptible power supply', 'A second monitor for each PC'], answer: 2,
        why: 'Its battery carries the PC through the dip.',
        ifWrong: ['It adds outlets, not power.', 'It handles too much voltage, not too little.', null, 'It uses more power.'] },
      { q: 'In summer the cooling in a server room fails, and the air becomes warm and very damp. Besides heat, what is the danger to the equipment?',
        choices: ['Static electricity', 'Condensation', 'A power surge', 'Display burn-in'], answer: 1,
        why: 'Water can form on cooler parts.',
        ifWrong: ['That builds up when air is dry.', null, 'Damp air does not raise the voltage in the wall.', 'That comes from a picture that never changes.'] },
      { q: 'Black toner powder covers the floor beside a laser printer. What is the right way to clean it?',
        choices: ['Use a vacuum made for toner', 'Use the office vacuum', 'Wash it with hot water', 'Blow it away with compressed air'], answer: 0,
        why: 'Its filter holds the fine powder.',
        ifWrong: [null, 'It blows the powder into the air.', 'Heat melts toner into the carpet.', 'That spreads it everywhere.'] },
      { q: 'A company is replacing 60 laptop batteries. What should happen to the old ones?',
        choices: ['Into the building’s trash compactor', 'Into the paper recycling bins', 'Loose in one metal bucket', 'Contacts covered, then to a battery recycler'], answer: 3,
        why: 'That stops short circuits and keeps them out of the trash.',
        ifWrong: ['Crushing them can start a fire.', 'They are a fire risk there.', 'Their contacts can touch metal and each other.', null] },
    ],
  },
};

/* ------------------------------------------------------- Objective, sources */

// The weekly objective, shown in the header card.
const ITS08_OBJECTIVE = 'By the end of this module you can run a remote session that is safe, consented, and narrated, with the right tool for the situation, and close it cleanly. You can use the troubleshooting method on a problem you’ve never seen, one hypothesis at a time, and recognize the moment to stop and escalate. You can work power, heat, display, and projector tickets at Tier 1. A+ Core 1: 2.1 (RDP 3389, SSH 22) · 4.1 (remote and virtual desktops) · 5.1 (motherboard, power and heat symptoms) · 5.3 (display and projector symptoms). A+ Core 2: 4.5 Environmental impacts and controls · 4.9 Remote access technologies.';

const ITS08_SOURCES = [
  { title: 'Use Quick Assist to help users', org: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/windows/client-management/client-tools/quick-assist', note: 'How Quick Assist works from both sides: the helper’s code, the user’s Allow, and what each person can see.' },
  { title: 'Windows Time service tools and settings', org: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/windows-server/networking/windows-time-service/windows-time-service-tools-and-settings', note: 'How Windows keeps a PC’s clock in step with its time source, and what the w32tm tool shows.' },
  { title: 'CompTIA A+ certification', org: 'CompTIA', url: 'https://www.comptia.org/certifications/a', note: 'The exam’s own page, with the list of objectives that the A+ Checks’ questions are written in the style of.' },
];

/* ----------------------------------------------------------- Page state */

// Saved to the student's account (module_progress.case_state): each check's
// "complete" and its time (the A+ Check on remote access also keeps the picked
// choices), and whether the walkthrough was started. Never a score.
const ITS08_STATE_ID = 'its08-page-v1';
// Students see the guided lab as Lab 10.10 and the practice tickets as Lab 10.11
// (their step numbers on Module Home); the keys are older than that numbering
// and never change. Lab 10.10 is Practice It and keeps its course_module_labs
// row, so its walkthrough record saves. The practice tickets lab has its own
// lab key, and so has the Prove It.
const ITS08_LAB1_KEY = 'lab-its-08-unfamiliar-problems';
const ITS08_PRACTICE_KEY = 'lab-its-08-practice-tickets';
const ITS08_PROVE_KEY = 'lab-its-08-prove-it';
const ITS08_COACH_ID = 'hd-m08';
const ITS08_LAB1_START = 'Start Lab 10.10 walkthrough';
// A tab opened before Part C existed can never send it: say to reopen.
const ITS08_LAB1_INCOMPLETE = 'Your walkthrough wasn’t saved: all three parts have to be finished. Close the simulator tab, open the walkthrough again from this page, and finish the parts that are left. Your work is still there.';
// The three tickets the practice set had before 2026-12-30.
const ITS08_OLD_PRACTICE_TICKETS = ['HD-2223', 'HD-2224', 'HD-2225'];

const ITS08_DEFAULT_STATE = {
  consoleStarted: false, consoleCompleted: false,
  learnCheckCompleted: false, learnCheckCompletedAt: null,
  aplusCheckCompleted: false, aplusCheckCompletedAt: null,
  aplusRemoteCheckCompleted: false, aplusRemoteCheckCompletedAt: null, aplusRemoteCheckPicks: null,
};

let its08State = null;

// Called by the engine on every draw (HdeskLearn: its page memory and the
// checks' confirmed state follow the student signed in). options.onResult
// hears a resend of this browser's unconfirmed save (LabRuntime.loadCaseState).
function its08Load(user, options) {
  its08State = LabRuntime.loadCaseState(ITS08_STATE_ID, 'its-08', user, ITS08_DEFAULT_STATE, options);
  // The simulator's popup message is the only way a walkthrough is recorded;
  // a return by link only shows that it wasn't (see itsNoteCoachReturn).
  itsNoteCoachReturn(user, ITS08_COACH_ID, [ITS08_LAB1_KEY]);
  if (typeof markModuleContentOpened === 'function') markModuleContentOpened(user, 'it-support', 'its-08');
  return its08State;
}

// With onResult, the caller hears whether the account saved it (the engine's check save).
function its08Save(onResult) {
  const user = its08Learn.user;
  if (user && its08State) LabRuntime.saveCaseState(ITS08_STATE_ID, 'its-08', user, its08State, onResult ? { onResult } : {});
}

// A check is complete when a submitted result is 70% or more (5 of 6, and 9 of
// 12): only then is it saved to the account. Not graded: no lab attempt, no score
// saved, gates nothing. A lower retake saves nothing, so a saved pass stays. A
// pass saved before these became screens of their own still counts.
const ITS08_CHECK_PASS_TENTHS = 7;

// A lab's minutes, from the course data (LABS in portal/data.js).
function its08LabMinutes(labKey) {
  const lab = typeof LABS !== 'undefined' ? LABS.find((item) => item.key === labKey) : null;
  return lab && lab.instructionalMinutes ? lab.instructionalMinutes : 0;
}

/* ------------------------------------------------------------- Sections */

// Escaped text with **...** emphasized and `...` as inline code (the engine's).
const its08Text = HdeskLearn.text;

// Lab 10.10: the hd-m08 coach on two tickets (HD-2255 and HD-2110) in the IT
// Service Desk simulator (ui/helpdesk-coaches.js), then Part C, Practice
// Connections, which has no ticket. Feedback only: no score.
// parts=2 opens Part C and the three new practice tickets (ui/helpdesk.js HD_PARTS).
const its08PartsHref = (href) => href.replace('#', '&parts=2#');

function its08Lab1() {
  const user = its08Learn.user;
  const button = itsWalkthroughButton(user, [ITS08_LAB1_KEY]);
  return `<section class="its01-section its01-lab-section" id="its08-lab-10-1" aria-labelledby="its08-lab-10-1-title">
    <div class="its01-section-heading"><span>1</span><div><p class="its01-kicker">Practice It · coached</p><h2 id="its08-lab-10-1-title">${esc(itsLabTitle(ITS08_LAB1_KEY))}</h2></div></div>
    <p class="its01-instruction">${its08Text('In the IT Service Desk simulator you run two remote sessions. Part A is INC0010533: a user’s headset plays nothing since she docked this morning. You run the whole session with Quick Assist: verify her, ask, take her consent, protect her privacy, narrate, fix where Windows sends the sound, test it with her, then end the session and log it. Part B is INC0010537: a laptop is stuck at the sign-in screen after Desktop Support restored it from an older image. You reach it with Remote Support, rule out the network and the clock one at a time, check the computer’s trust and its record in Active Directory, and escalate to Desktop Support with a handoff. The last step checks which remote ports a server allows. Part C is Practice Connections: on practice computers you open RDP, SSH, VNC, SPICE and WinRM once each, move one file, and match the tools to their risks. A coach guides you through each step of all three parts, and the lab is complete when all three are done.')}</p>
    <p class="its01-instruction">The coach names the goal of each typed step; open Show me the command if you need it. Practice: not graded. Feedback only, no score.</p>
    <p class="its01-instruction" data-its08-lab-minutes>Time: ${formatInstructionalMinutes(its08LabMinutes(ITS08_LAB1_KEY))}</p>
    <a class="itsw-evidence-button" data-its08-console-launch href="${esc(its08PartsHref(itsCoachLaunchHref(ITS08_COACH_ID, user)))}" target="_blank" rel="opener">
      <i class="${button.icon}" aria-hidden="true"></i> ${{ redo: 'Redo the walkthrough', review: 'Review the walkthrough', start: ITS08_LAB1_START }[button.mode]}
    </a>
    ${itsWalkthroughNoticeHtml(user, ITS08_COACH_ID, [ITS08_LAB1_KEY], ITS08_LAB1_START, ITS08_LAB1_INCOMPLETE)}
    ${itsLabStatusHtml(user, ITS08_LAB1_KEY, { label: 'Lab 10.10', prefix: 'its01', pendingText: 'Complete all three parts of the guided walkthrough in the simulator to finish this lab.' })}
    ${itsRedoNoticeHtml(user, [{ key: ITS08_LAB1_KEY, action: 'Run the walkthrough again to resubmit this lab.' }])}
  </section>`;
}

// Lab 10.11, the module's six unguided tickets, not graded: the simulator
// opens just these tickets in their own saved shift (?practice=its-08&parts=2,
// ui/helpdesk.js), with feedback but no score. Opened with an opener, so once
// all six are done the simulator can report it (its08ReceivePracticeCompletion).
// A student with a saved record from the three-ticket set keeps it: done= says
// those three are finished.
function its08PracticeTicketsHref(user) {
  const student = typeof LabRuntime !== 'undefined' ? LabRuntime.anonymousStudentId(user) : '';
  const done = itsLabSubmitted(user, ITS08_PRACTICE_KEY) ? `&done=${ITS08_OLD_PRACTICE_TICKETS.join(',')}` : '';
  return its08PartsHref(`${SIM_ORIGIN}?practice=its-08&student=${encodeURIComponent(student)}${done}#/helpdesk/tickets`);
}
function its08PracticeTickets() {
  const user = its08Learn.user;
  return `<section class="its01-section its01-lab-section" id="its08-lab-10-2" aria-labelledby="its08-lab-10-2-title">
    <div class="its01-section-heading"><span>2</span><div><p class="its01-kicker">Practice It · on your own</p><h2 id="its08-lab-10-2-title">${esc(itsLabTitle(ITS08_PRACTICE_KEY))}</h2></div></div>
    <p class="its01-instruction">Six tickets on your own in the IT Service Desk simulator, in the same queue: 10-A, Outlook search finds nothing for a VIP before a meeting; 10-B, a fuzzy, cropped projector picture in a meeting room; 10-C, a PC that beeps and stays black; 10-D, a user at home can’t open the Sales folder; 10-E, a projector picture that is wider at the top; 10-F, two PCs that go off at the same moment. Work each to Resolved (or handed to the right team); one ticket stays open for a later check. Each has “Check my work” feedback and no score.</p>
    <p class="its01-instruction">Practice: not graded. Your answers aren’t sent. Finish all six tickets: work each one to Resolved, or hand it to the right team, and give it your work note. One ticket stays open for a later check: set its Follow-up. Check my work shows what is still missing. The simulator then tells this page, and your account records that you completed Lab 10.11.</p>
    <p class="its01-instruction" data-its08-lab-minutes>Time: ${formatInstructionalMinutes(its08LabMinutes(ITS08_PRACTICE_KEY))}</p>
    <a class="itsw-evidence-button" data-its08-practice-launch href="${esc(its08PracticeTicketsHref(user))}" target="_blank" rel="opener">
      <i class="ri-play-list-line" aria-hidden="true"></i> Open the practice tickets
    </a>
    ${itsLabStatusHtml(user, ITS08_PRACTICE_KEY, { label: 'Lab 10.11', prefix: 'its01', pendingText: 'Finish all six tickets: work each to Resolved, or hand it to the right team, and give it your work note. One ticket stays open for a later check.' })}
  </section>`;
}

// A Prove It message changed the attempt: show it if this page is open.
function its08ProveChanged() {
  if (document.querySelector('.its08-shell')) its08Learn.rerender();
}

function its08Sources() {
  return `<div class="msources-block">
    <h3 class="msources-title">Further Reading</h3>
    <ul class="msources-list">
      ${ITS08_SOURCES.map((source) => `<li class="msources-item">
        <a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer" class="msources-link"><span class="msources-title-text">${esc(source.title)}</span><span class="msources-org">${esc(source.org)}</span></a>
        ${source.note ? `<p class="msources-note">${esc(source.note)}</p>` : ''}
      </li>`).join('')}
    </ul>
  </div>`;
}

/* ------------------------------------------------------ Module 10 home */

/* Module Home's rows, in order (the engine draws the header card, path,
 * progress card and step groups; they replaced the left rail). Lessons 10.1 and
 * 10.4 live in the filed lesson its-08-lesson-01, and 10.2, 10.3, 10.5 and 10.6
 * in its-08-lesson-02, but students see six lessons. No row shows minutes (no
 * "about"): the filed minutes stay in the lessons and portal/data.js. Lab
 * numbers match their step: the guided lab is Lab 10.10 and the practice
 * tickets Lab 10.11 (their keys never change). */
const ITS08_STEPS = [
  { num: '10.1', section: 'learn', icon: 'ri-book-open-line', reading: 1, target: 'its08-reading-1', short: 'Remote Support', title: 'Remote Support: The Right Tool, and Four Habits' },
  { num: '10.2', section: 'learn', icon: 'ri-book-open-line', reading: 2, target: 'its08-reading-2', short: 'Unfamiliar Problems', title: 'The Method on a Problem You’ve Never Seen' },
  { num: '10.3', section: 'learn', icon: 'ri-book-open-line', reading: 3, target: 'its08-reading-3', short: 'Power and Displays', title: 'Power, Heat, and Displays at Tier 1' },
  { num: '10.4', section: 'learn', icon: 'ri-book-open-line', reading: 4, target: 'its08-reading-4', short: 'Remote Access', title: 'Remote Access Methods and Their Risks' },
  { num: '10.5', section: 'learn', icon: 'ri-book-open-line', reading: 5, target: 'its08-reading-5', short: 'Power and Waste', title: 'Power, Air and Waste' },
  { num: '10.6', section: 'learn', icon: 'ri-book-open-line', reading: 6, target: 'its08-reading-6', short: 'Exam Signs', title: 'Hardware and Display Signs in the Exam’s Words' },
  { num: '10.7', section: 'learn', icon: 'ri-question-line', check: 'learn', target: 'its08-check-learn', short: 'Knowledge Check', title: 'Knowledge Check' },
  { num: '10.8', section: 'learn', icon: 'ri-question-line', check: 'aplus', target: 'its08-check-aplus', short: 'A+ Hardware', title: 'A+ Check: Ports, Power and Displays' },
  { num: '10.9', section: 'learn', icon: 'ri-question-line', check: 'remote', target: 'its08-check-remote', short: 'A+ Remote Access', title: 'A+ Check: Remote Access and Environment' },
  { num: '10.10', section: 'practice', icon: 'ri-tools-line', labKey: ITS08_LAB1_KEY, target: 'its08-lab-10-1', short: 'Guided Lab', title: 'Guided Lab' },
  { num: '10.11', section: 'practice', icon: 'ri-tools-line', labKey: ITS08_PRACTICE_KEY, target: 'its08-lab-10-2', short: 'Practice Tickets', title: 'Practice Tickets' },
  { num: '10.12', section: 'prove', icon: 'ri-award-line', labKey: ITS08_PROVE_KEY, target: 'its08-prove-it', short: 'Assessment Lab', title: 'Assessment Lab' },
];
// The Prove It card's sentences before this page moved to the engine, word for word.
const ITS08_PROVE_SUMMARY = 'Work one new ticket on your own in the IT Service Desk simulator: no coach, no hints, and no feedback before you submit. Set the ticket fields, talk to the user, fix what is yours to fix, and write a key finding, a work note, and a reply. Type your checks in PowerShell: the commands you type are part of your evidence. Plan on about 25 minutes. Your instructor reviews your work.';

// Module Home and the screens are the engine's; below Home, Module 10's labs
// and Further Reading.
function viewItsModuleTenPage(user, program) {
  return its08Learn.view(user, program, {
    after: () => `${its08Lab1()}
      ${its08PracticeTickets()}
      ${its08Learn.flashcards()}

      <section class="its01-section" id="its08-sources" aria-labelledby="its08-sources-title"><div class="its01-section-heading"><span><i class="ri-book-open-line" aria-hidden="true"></i></span><div><p class="its01-kicker">Reference — not a graded step</p><h2 id="its08-sources-title">Sources &amp; Further Reading</h2></div></div>${its08Sources()}</section>`,
  });
}

// The engine wires the page; Module 10 adds its Lab 10.10 launch.
function wireItsModuleTenPage() {
  its08Learn.wire((event) => {
    const launch = event.target.closest('[data-its08-console-launch]');
    if (launch) {
      if (itsLaunchWalkthrough(event, launch, its08Learn.user, ITS08_COACH_ID)) {
        its08State.consoleStarted = true;
        its08Save();
      }
      itsRefreshWalkthroughNotice(its08Learn.user, ITS08_COACH_ID, [ITS08_LAB1_KEY], ITS08_LAB1_START, ITS08_LAB1_INCOMPLETE);
    }
  });
}

/* ----------------------------------------- Lab 10.10 and Lab 10.11 saves */

// Lab 10.10's finished work, read from the cleaned snapshot (itsCleanCoachWork):
// HD-2255 resolved, HD-2110 in the snapshot and not resolved (Part B ends with
// the ticket handed to Desktop Support), and Part C in the finished parts
// list, because it has no ticket. The coach checks every step in order before
// it shows Finish; the saved work keeps no step list, so the page checks the
// end. An old tab could still send an early message.
const ITS08_LAB1_TICKETS = ['HD-2255', 'HD-2110'];
function its08Lab1Complete(work) {
  const tickets = work && Array.isArray(work.tickets) ? work.tickets : [];
  const [partA, partB] = ITS08_LAB1_TICKETS.map((id) => tickets.find((entry) => entry.id === id));
  // Part B ends with a work note and the ticket handed to Desktop Support, so
  // it is not Resolved; a ticket nobody wrote on is not finished.
  return Boolean(partA) && partA.status === 'Resolved'
    && Boolean(partB) && partB.status !== 'Resolved' && Array.isArray(partB.notes) && partB.notes.length > 0
    && itsCleanPartLetters(work.parts).includes('C');
}

async function its08ReceiveCoachCompletion(event) {
  if (!event.data || event.data.type !== 'mnt-coach-complete' || event.data.id !== ITS08_COACH_ID) return;
  if (event.origin !== new URL(SIM_ORIGIN).origin) return;
  const user = await currentUser();
  if (!user) { itsConfirmCoachReceipt(event, false); return; }
  const wrongStudent = itsCoachStudentMismatch(event, user);
  if (wrongStudent) { itsConfirmCoachReceipt(event, false, wrongStudent); return; }

  const work = itsCleanCoachWork(event.data.work, ITS08_COACH_ID);
  const coachKey = `${user.userId}|${ITS08_COACH_ID}`;
  // A lab already recorded is never told it wasn't saved (a tab opened before Part C).
  if (!its08Lab1Complete(work) && !itsLabSubmitted(user, ITS08_LAB1_KEY)) {
    itsIncompleteWalkthroughs.add(coachKey);
    itsRefreshWalkthroughNotice(user, ITS08_COACH_ID, [ITS08_LAB1_KEY], ITS08_LAB1_START, ITS08_LAB1_INCOMPLETE);
    itsConfirmCoachReceipt(event, false, 'incomplete');
    return;
  }
  itsIncompleteWalkthroughs.delete(coachKey);

  // Submit first: Lab 10.10 counts as complete only once the portal has its
  // attempt (saved now, or already waiting or approved).
  const received = await itsSubmitWalkthroughLabs(user, 'its-08', [ITS08_LAB1_KEY], work, itsPartIds(ITS08_LAB1_TICKETS, work.parts, ['C']));
  const stillSignedIn = await itsStillSignedIn(user);
  if (stillSignedIn) its08Learn.user = user;
  if (received) {
    const saved = LabRuntime.load(ITS08_STATE_ID, user, ITS08_DEFAULT_STATE);
    saved.consoleStarted = true;
    saved.consoleCompleted = true;
    LabRuntime.save(ITS08_STATE_ID, user, saved);
    if (stillSignedIn) its08State = saved;
    if (typeof markModuleLabComplete === 'function') markModuleLabComplete(user, 'it-support', 'its-08', ITS08_LAB1_KEY);
  }
  itsConfirmCoachReceipt(event, received);

  // Another student signed in meanwhile: their page is not redrawn or scrolled.
  if (!stillSignedIn || !document.querySelector('.its08-shell')) return;
  its08Learn.rerender();
  const section = document.getElementById('its08-lab-10-1');
  if (section) section.scrollIntoView({ block: 'start' });
}

// Lab 10.11's completion: the simulator's practice set says its six tickets
// are done (ui/helpdesk.js hdPracticeReport; the set's `complete` and `done`
// rules in ui/helpdesk-data.js). Saved once, as a lab attempt with no score
// and no answers: completion, its time and the ticket ids. Every message gets
// an answer, so the simulator can say whether it was saved.
const ITS08_PRACTICE_TICKETS = [...ITS08_OLD_PRACTICE_TICKETS, 'HD-2372', 'HD-2373', 'HD-2374'];
const ITS08_PRACTICE_LOCK_MS = 15000;
function its08StorageGet(key) { try { return localStorage.getItem(key); } catch (_) { return null; } }
function its08StorageSet(key, value) { try { localStorage.setItem(key, value); } catch (_) { /* storage blocked: no lock */ } }
function its08StorageRemove(key) { try { localStorage.removeItem(key); } catch (_) { /* storage blocked */ } }

async function its08ReceivePracticeCompletion(event) {
  const data = event.data;
  if (!data || data.type !== 'mnt-practice-complete' || data.id !== 'its-08') return;
  if (event.origin !== new URL(SIM_ORIGIN).origin) return;
  const reply = (saved, reason) => {
    if (!event.source || typeof event.source.postMessage !== 'function') return;
    event.source.postMessage({ type: 'mnt-practice-received', id: 'its-08', nonce: data.nonce, saved: saved === true, ...(reason ? { reason } : {}) }, event.origin);
  };
  const user = await currentUser();
  if (!user) { reply(false, 'signed-out'); return; }
  const wrongStudent = itsCoachStudentMismatch(event, user);
  if (wrongStudent) { reply(false, wrongStudent); return; }
  // Already recorded (as loaded at sign-in, or saved on this page). Checked
  // first: a done= launch sends only the tickets that were left.
  if (itsLabSubmitted(user, ITS08_PRACTICE_KEY)) { reply(true); return; }
  const tickets = Array.isArray(data.tickets) ? data.tickets : [];
  if (tickets.length !== ITS08_PRACTICE_TICKETS.length || !ITS08_PRACTICE_TICKETS.every((id) => tickets.includes(id))) { reply(false, 'incomplete'); return; }
  if (itsLabSubmitting(user, ITS08_PRACTICE_KEY)) { reply(false, 'busy'); return; }
  // lab_attempts allows many rows per lab and this lab has no
  // course_module_labs row, so the database won't refuse a second record.
  // Another course page tab in this browser may be saving right now (the
  // lock), or may already have saved (the database read): either way, no
  // second record.
  const lock = `mnt.practice-save.${user.userId}.${ITS08_PRACTICE_KEY}`;
  const held = Number(its08StorageGet(lock)) || 0;
  if (Date.now() - held < ITS08_PRACTICE_LOCK_MS) { reply(false, 'busy'); return; }
  its08StorageSet(lock, String(Date.now()));
  let saved = false;
  try {
    const existing = await its08SavedPracticeAttempt(user);
    if (existing === null) { reply(false, 'save-failed'); return; }
    if (existing) {
      user.latestLabAttemptByKey = { ...(user.latestLabAttemptByKey || {}), [ITS08_PRACTICE_KEY]: existing };
      saved = true;
    } else {
      saved = await itsSubmitLabAttempt(user, 'its-08', ITS08_PRACTICE_KEY, {
        state: 'complete', result: { source: 'mnt-practice-complete', practiceSet: 'its-08', tickets: ITS08_PRACTICE_TICKETS.slice(), parts: ITS08_PRACTICE_TICKETS.slice() },
      });
    }
  } finally {
    its08StorageRemove(lock);
  }
  if (saved && typeof markModuleLabComplete === 'function') markModuleLabComplete(user, 'it-support', 'its-08', ITS08_PRACTICE_KEY);
  reply(saved, saved ? '' : 'save-failed');
  // Another student signed in meanwhile: their page is not redrawn.
  if (!(await itsStillSignedIn(user))) return;
  its08Learn.user = user;
  if (document.querySelector('.its08-shell')) its08Learn.rerender();
}

// The student's saved Lab 10.11 record, read from the database: the attempt
// (in the shape latestLabAttemptByKey holds), false when there is none, or
// null when the read failed. A superseded or returned record doesn't count.
async function its08SavedPracticeAttempt(user) {
  if (typeof mntSupabase === 'undefined') return null;
  try {
    const { data, error } = await mntSupabase.from('lab_attempts')
      .select('completed_at, reviewed_at, redo_requested, superseded_at')
      .eq('user_id', user.userId).eq('lab_key', ITS08_PRACTICE_KEY)
      .not('completed_at', 'is', null)
      .order('completed_at', { ascending: false });
    if (error) { console.error('Lab 10.11 completion read failed', error); return null; }
    const row = Array.isArray(data) ? data.find((entry) => entry && !entry.superseded_at && entry.redo_requested !== true) : null;
    return row ? { completedAt: row.completed_at, reviewedAt: row.reviewed_at || null, redoRequested: row.redo_requested === true, supersededAt: row.superseded_at || null } : false;
  } catch (error) {
    console.error('Lab 10.11 completion read threw', error);
    return null;
  }
}

function its08OnMessage(event) {
  itsProveReceiveMessage(event, { moduleKey: 'its-08', labKey: ITS08_PROVE_KEY, onChange: its08ProveChanged });
  return Promise.all([its08ReceivePracticeCompletion(event), its08ReceiveCoachCompletion(event)]);
}

const its08Learn = HdeskLearn.register({
  moduleKey: 'its-08', moduleNumber: 10, program: 'it-support',
  keepPrefix: 'its08-player-',
  lessons: ITS08_LESSONS,
  player: ITS08_PLAYER,
  parts: ITS08_PARTS,
  flashcards: ITS08_CARDS,
  diagrams: { data: ITS08_DIAGRAMS, draw: ITS08_DIAGRAM_DRAW, words: its08DiagramWords },
  steps: ITS08_STEPS,
  objective: ITS08_OBJECTIVE,
  checks: {
    learn: { data: ITS08_CHECKS.learn, saved: ['learnCheckCompleted', 'learnCheckCompletedAt'], passTenths: ITS08_CHECK_PASS_TENTHS },
    aplus: { data: ITS08_CHECKS.aplus, saved: ['aplusCheckCompleted', 'aplusCheckCompletedAt'], passTenths: ITS08_CHECK_PASS_TENTHS },
    remote: { data: ITS08_CHECKS.remote, saved: ['aplusRemoteCheckCompleted', 'aplusRemoteCheckCompletedAt', 'aplusRemoteCheckPicks'], passTenths: ITS08_CHECK_PASS_TENTHS },
  },
  // Submitting opens Module 11, even before the instructor grades it (the Help
  // Desk rule, 2026-12-13). The Prove It step is open, as it was before.
  prove: { labKey: ITS08_PROVE_KEY, prepLabKey: ITS08_LAB1_KEY, prepLabName: 'Lab 10.10', summary: ITS08_PROVE_SUMMARY, nextModule: 11, pendingText: 'Press Submit in the simulator when you finish the ticket.' },
  state: { id: ITS08_STATE_ID, load: its08Load, save: its08Save, get: () => its08State },
});
// A saved "done" from elsewhere (itsReadingSet) redraws Module Home.
itsReadingsRegister('its-08', () => its08Learn.user, () => its08Learn.refreshHome());

registerModuleLab({
  program: 'it-support', moduleNumber: 10, moduleKey: 'its-08',
  view: viewItsModuleTenPage, wire: wireItsModuleTenPage, onMessage: its08OnMessage,
});
