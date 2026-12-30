/* Module 6 (key its-07) — IT Help Desk & Career Accelerator ('it-support').
 * Fictional org, tickets, and policy text; no real systems are involved.
 *
 * This file holds the Learn It content and Module 6's labs:
 *   - Lessons 6.1 and 6.4: filed as one entry (its-07-lesson-01). Reading 1,
 *     installing, updating and removing software the approved way, and Reading
 *     4, installing an app by its requirements.
 *   - Lessons 6.2, 6.3 and 6.5 to 6.9: filed as one entry (its-07-lesson-02).
 *     Reading 2 (admin rights, UAC and least privilege), Reading 3 (endpoint
 *     hygiene and OneDrive sync) and Readings 5 to 9 (malware types, security
 *     signs, removing malware, hardening and browser settings).
 *   - The Knowledge Check (6.10): five questions, with a "why" line for a
 *     right answer and an "if wrong" line for each wrong one.
 *   - The two A+ Checks (6.11 and 6.12): twelve questions each.
 *   - The guided lab (6.13) and the practice tickets (6.14). (2026-12-29)
 *
 * The shared engine (it-support-learn-engine.js) draws Module Home, the
 * lessons one page at a time (pages: it-support-module-07-player.js), the
 * checks and the Prove It screens from this data. The flashcards are in
 * it-support-module-07-cards.js.
 *
 * Block types (HdeskLearn's blocks): h (sub-heading), h5 (a smaller heading
 * under it), p, ul, ol, note ({ title, text }), table ({ caption, head, rows })
 * and diagram (a key of ITS07_DIAGRAMS). In p, ul, ol and table text, **...**
 * is emphasized and `...` is inline code. bin/its-curriculum-check.js reads each
 * filed lesson's title and minutes from this file: they must match
 * portal/data.js, so a lesson entry keeps its title and minutes on one line
 * and nothing else here may put a minutes value right after a title.
 */

const ITS07_LESSONS = [
  {
    id: 'its-07-lesson-01', number: '6.1', icon: 'ri-install-line',
    title: 'Installing, Updating & Removing Software', minutes: 60,
    learn: [
      'Install, update and remove software the approved way',
      'Name the three routes software takes onto a Northstar PC, and say which one a request needs',
      'Choose the lightest fix for one misbehaving app',
    ],
    blocks: [
      { h: 'Reading 1 · Installing, Updating and Removing Software, the Approved Way', comingUp: 'Install, update and remove apps with winget, and repair Teams, in the guided lab (Lab 6.13).' },
      { p: 'Northstar users install approved software themselves from Company Portal (some companies use Software Center).' },
      { p: 'Company Portal lists the apps in the **Software Catalog**: every app Northstar has approved. Technicians can also use `winget`, Windows’ package manager.' },
      { diagram: 'routes' },
      { table: {
        caption: 'How software gets onto a Northstar PC',
        head: ['Route', 'Who does it', 'Admin password?', 'Use it for'],
        rows: [
          ['Company Portal', 'The user', 'No', 'Any app in the Software Catalog'],
          ['Technician install', 'The Service Desk, with `winget` or Company Portal', 'Never typed into a user’s prompt', 'A Software Catalog app the user can’t install themselves'],
          ['Software request (a Request item, RITM)', 'The user asks; the software is reviewed', 'No', 'Anything that isn’t in the Software Catalog'],
        ],
      } },
      { p: 'The Software Catalog is the list of approved apps. The **Service Catalog** in ServiceNow is something else: the list of request forms, such as “Software request”.' },
      { p: 'A user asks for an app that isn’t in the Software Catalog with the Software request item in the Service Catalog.' },
      { table: {
        caption: 'winget quick reference',
        head: ['Command', 'What it does'],
        rows: [
          ['`winget search <name>`', 'Finds the app and shows its exact ID'],
          ['`winget install --id <ID> -e`', 'Installs exactly that app (`-e` means the ID must match exactly)'],
          ['`winget upgrade`', 'Lists the apps that have a newer version'],
          ['`winget upgrade --id <ID> -e`', 'Updates one app'],
          ['`winget uninstall --id <ID> -e`', 'Removes the app cleanly'],
        ],
      } },
      { p: 'Remove software through Settings › Apps › Installed apps (or `winget`), never by deleting its folder, because the uninstaller also cleans up its settings.' },
      { p: 'Before removing anything, ask whether another process or team depends on it.' },
      { h5: 'When One App Misbehaves' },
      { p: 'When one app crashes, won’t open or freezes while everything else works, suspect the app first, but check its update state and whether the problem follows the user.' },
      { p: 'Many apps offer Modify › Repair or Reset in Installed apps, which fixes the app without losing data.' },
      { p: 'Windows Update keeps Windows current; apps update separately (their own updater, the Store, `winget` or company tools), so a fully updated Windows can still run an outdated app.' },
      { p: 'If a type of file opens in the wrong app, for example PDFs open in the browser, set its app again in Settings › Apps › Default apps.' },
      { p: 'Office apps have a safe mode of their own. If Outlook, Word or Excel crashes or freezes as it opens, start it in safe mode: hold Ctrl while you open it, or run `outlook.exe /safe`.' },
      { p: 'If it works there, an add-in is the likely cause. Go to File › Options › Add-ins › COM Add-ins › Go, untick one add-in at a time, and restart the app after each.' },
      // This table is about the repair paragraphs above, so it sits here in
      // Reading 1, not with Reading 2's diagram.
      { table: {
        caption: 'One app misbehaves: lightest fix first',
        head: ['Step', 'Where', 'What it keeps'],
        rows: [
          ['1. Update it', 'Its own updater, the Store, `winget upgrade` or Company Portal', 'Everything'],
          ['2. Repair it', 'Settings › Apps › Installed apps › the app › Modify or Advanced options › Repair', 'Its data and settings'],
          ['3. Reset it', 'The same place › Reset', 'The app; its settings are cleared'],
          ['4. Uninstall and reinstall it', 'Installed apps or `winget`, then Company Portal', 'Only what is saved elsewhere'],
        ],
      } },
      // Lesson 6.4 (2026-12-29). Reading numbers 4 to 9 are saved keys; its
      // filed lesson is its-07-lesson-01, and 6.5 to 6.9 are in lesson-02.
      { h: 'Reading 4 · Installing an App by Its Requirements', learn: [
        'Check a PC against an app’s requirements before you install',
        'Spot the requirements office apps never have: graphics, VRAM and hardware tokens',
        'Tell the ways software is delivered apart, and say which ones Tier 1 uses',
        'Name four kinds of impact a new app can have',
      ] },
      { p: 'Lesson 6.1 gave you the approved routes for software. Approved does not mean it will run. Every app lists **system requirements**: the least a PC needs. Check them before you install, because “it installed, but it crashes” is a ticket you can prevent.' },
      { table: {
        caption: 'System requirements: the computer',
        head: ['Requirement', 'What it means', 'Where you check', 'Know this'],
        rows: [
          ['32-bit vs. 64-bit', 'Which processor design the app is built for', 'Settings › System › About › System type', 'A 64-bit app needs a 64-bit processor and a 64-bit Windows. A 32-bit app runs on either'],
          ['CPU', 'Processor speed in GHz, the number of cores, sometimes a model family', 'About › Processor', 'Task Manager › Performance shows how busy it already is'],
          ['RAM', 'The memory the app needs while it runs', 'About › Installed RAM', 'The other apps the user keeps open need memory too'],
          ['Storage', 'Free drive space for the install, and sometimes more for the app’s data', 'Settings › System › Storage', 'Check free space, not the size of the drive'],
          ['Application to OS compatibility', 'Which operating systems and versions the app supports', 'About › Edition and Version', 'An app made for an old Windows may not run on Windows 11. An app made for Windows does not run on a Mac'],
        ],
      } },
      { p: '**Minimum or recommended.** Minimum means the app starts. Recommended means it works well. For an app someone uses all day, compare the PC with the recommended line.' },
      { p: '**Why You Will See Two Names.** The exam sometimes uses a different name from the one on your screen, as Lesson 1.4 explained. When the names differ, this module shows the name on your screen first and the exam’s name in an **On the Exam** line. Learn both.' },
      { note: { title: 'On the Exam', text: 'CompTIA writes “32-bit vs. 64-bit dependent application requirements”. On your screen, 64-bit is “x64” and 32-bit is “x86”. A Northstar PC reads “64-bit operating system, x64-based processor”.' } },
      { p: 'Design, video and 3D apps ask for things office apps never do. These three stop more installs than RAM does.' },
      { table: {
        caption: 'Requirements beyond the basics',
        head: ['Requirement', 'What it means', 'Where you check', 'Know this'],
        rows: [
          ['Dedicated vs. integrated graphics card', '**Integrated:** graphics built into the processor or the board, sharing the PC’s RAM. **Dedicated:** a separate graphics card with its own processor and its own memory', 'Task Manager › Performance › GPU. The card’s name, and several GB of “Dedicated GPU memory”, mean a dedicated card. Only “Shared GPU memory”, or a small dedicated figure, means integrated', 'Office work runs fine on integrated graphics. 3D, video editing and design apps often require a dedicated card'],
          ['VRAM requirements', 'Video RAM: the memory on the graphics card itself', 'The same page: Dedicated GPU memory', '“Requires 6 GB of VRAM” cannot be met by adding ordinary RAM'],
          ['External hardware tokens', 'A small USB device that must be plugged in for the app to run, or for a person to sign in to it', 'The app’s requirements, and the asset record that says who holds the token', 'An app that is installed but says “license key not found”: check that its token is plugged in. A lost token is reported, never worked around'],
        ],
      } },
      { p: 'Adding a graphics card is work inside a PC, so it goes to Desktop Support (KB-0071). Your job is to catch the mismatch before the install and say what the user’s choices are.' },
      { note: { title: 'On the Exam', text: 'CompTIA writes “external hardware tokens”. At work you will hear “license dongle”, “USB key” or “security key”.' } },
      { p: 'An app reaches a PC in one of a few ways. The exam calls them **distribution methods**.' },
      { table: {
        caption: 'Distribution methods',
        head: ['Method', 'What it is', 'Know this', 'At Northstar'],
        rows: [
          ['Physical media', 'A disc or a USB drive from the maker', 'Rare now. It needs a drive to read it, one PC at a time', 'Not used by Tier 1'],
          ['Mountable ISO file', 'One file that is a copy of a whole disc. Windows opens it like a drive: right-click it and choose Mount', 'It replaced the disc. Large installers often come this way', 'Desktop Support'],
          ['Downloadable package', 'An installer fetched over the network', 'The usual way today. The source decides whether it is safe', 'Company Portal and `winget` deliver these from approved sources'],
          ['Image deployment', 'The app is already inside the copy of Windows that goes onto every PC (Lesson 4.7)', 'Best for apps everyone uses', 'Desktop Support builds the image'],
        ],
      } },
      { p: 'The same installer name can come from the maker or from a download site that added something to it. Where it comes from matters more than how it arrives (Lesson 6.5).' },
      { table: {
        caption: 'Impact considerations for new applications',
        head: ['Impact', 'The question', 'What it sounds like later'],
        rows: [
          ['Device', 'Will it slow this PC, fill its drive or start with Windows?', '“My laptop has been slow since the new app”'],
          ['Network', 'How much data does it move, and does it open connections others can reach?', '“The office Wi-Fi crawls when the design team syncs”'],
          ['Operation', 'Could it get in the way of the job this PC is for?', 'A dock’s scanning PC that now shows chat pop-ups over the scan screen'],
          ['Business', 'What does it cost, who supports it, what data does it hold, and does the license allow this use?', '“It was free, and now the maker wants an audit”'],
        ],
      } },
      { p: '**One Line From Lesson 1.4.** A license is permission to use software under the maker’s conditions. A personal-use license does not cover work, even on a work laptop, and open-source software still needs approval. So “it’s free” is never the end of the question.' },
      { note: { title: 'On the Exam', text: 'The list says “physical media vs. mountable ISO file” as one line, and “impact considerations for new applications: device, network, operation, business”.' } },
    ],
  },
  {
    id: 'its-07-lesson-02', number: '6.2', icon: 'ri-shield-check-line',
    title: 'Diagnosing Application Problems & Endpoint Security Hygiene', minutes: 60,
    // Readings 2 (Lesson 6.2) and 3 (Lesson 6.3): each one's What You'll Learn and
    // Coming up sit on its heading block.
    blocks: [
      { h: 'Reading 2 · Admin Rights, UAC and Least Privilege', learn: [
        'Say what UAC is, and why standard users can’t approve it',
        'Say why admin rights are never given to users',
        'Say where a request for software that isn’t in the Software Catalog goes',
      ], comingUp: 'In the guided lab (Lab 6.13) a user asks you for the admin password. Choose your response.' },
      { p: 'UAC (User Account Control) asks for admin approval before a system change. Northstar users are standard users, and local admin rights are never given to users (KB-0058), not even “just for today.”' },
      { p: 'A user with admin rights can be tricked into installing malware that then controls the whole machine.' },
      { p: 'Instead, the technician installs the app if it is in the Software Catalog, or the user installs it from Company Portal. Software that isn’t in the Software Catalog goes through a software request (RITM) for review.' },
      { diagram: 'uac' },
      { p: 'Least privilege means people get only what their job needs.' },
      { p: 'That’s why requests for admin rights, new software and access always go through approval, and why you never use an admin account to install something that isn’t approved “to be nice.”' },
      { h: 'Reading 3 · Endpoint Hygiene and Cloud File Sync', learn: [
        'Run a Tier 1 endpoint check: protection, updates and extensions',
        'Tell an unwanted app from malware, and say who handles each',
        'Read OneDrive’s icons and fix the cause of a red X',
      ], comingUp: 'Check protection, remove an extension that isn’t approved and fix a red X in the guided lab (Lab 6.13), then work the practice tickets (Lab 6.14).' },
      { h5: 'Endpoint Hygiene' },
      { p: 'Endpoint hygiene is part of Tier 1. Check these:' },
      { ul: [
        'Microsoft Defender is on and current.',
        'Machines that have fallen behind on updates (flag them).',
        'Unwanted browser extensions or toolbars (a common cause of “my browser is slow and full of ads”).',
      ] },
      { p: 'Never turn security tools off to “fix” an app. Malware signs (unexpected pop-ups, redirects, ransom notes, disabled security tools) mean you stop and escalate to the SOC.' },
      { p: 'Unwanted app or malware? Defender labels toolbars, search add-ons and bundled “helper” apps as potentially unwanted apps (PUA). They slow a PC and change the browser, but they aren’t an attack, so Tier 1 handles them:' },
      { ul: [
        'Remove the extension from the browser’s Extensions page.',
        'Undo any “Allowed” choice in Windows Security so Defender removes the app.',
        'Run a quick scan.',
        'Tell the user how it got there (KB-0080).',
      ] },
      { p: 'If Defender names malware instead, stop and escalate.' },
      { table: {
        caption: 'Unwanted app or malware?',
        head: ['', 'Potentially unwanted app (PUA)', 'Malware'],
        rows: [
          ['What it is', 'A toolbar, search add-on or bundled “helper” app the user didn’t mean to keep', 'Software built to steal, spy, lock files or take control'],
          ['What you see', 'A slow or changed browser, ads, an extension that isn’t approved (KB-0080), “PUA” in Defender’s protection history', 'A trojan, ransomware or script named by Defender, ransom notes, renamed files, security tools switched off'],
          ['Who handles it', 'Tier 1: remove it the approved way (KB-0080)', 'The SOC: stop and escalate. Don’t clean it up'],
        ],
      } },
      { diagram: 'pua' },
      { h5: 'File Synchronization (A+ 4.2)' },
      { p: 'OneDrive keeps files the same across devices and in the cloud. Its icons tell the story.' },
      { table: {
        caption: 'OneDrive status icons',
        head: ['Icon', 'Meaning', 'What to do'],
        rows: [
          ['Cloud', 'The file is online only', 'Nothing. It downloads when opened'],
          ['Green tick', 'The file is on this device and in the cloud', 'Nothing'],
          ['Circling arrows', 'Syncing now', 'Wait'],
          ['Red X', 'A file can’t sync', 'Click the OneDrive icon › View sync problems, and fix the cause it names'],
        ],
      } },
      { p: 'OneDrive won’t sync a file whose name contains any of `" * : < > ? / \\ |`, or whose full path is longer than 400 characters. It also stops when the storage quota is reached or the user is signed out.' },
      { ul: [
        'A name with a character it doesn’t allow: rename the file.',
        'A path that is too long: shorten a folder name or move the file up a level.',
      ] },
      { p: 'Fix the cause; don’t unlink or reset OneDrive first, which can create duplicate files.' },

      // Lessons 6.5 to 6.9 (2026-12-29).
      { h: 'Reading 5 · Malware: The Types and the Tools', learn: [
        'Name the kind of malware from what it does',
        'Tell an unwanted program from an attack',
        'Match each protection tool to its job',
        'Say why a reinstall is sometimes the only sure fix',
      ] },
      { p: 'Lesson 6.3 split the problem in two: unwanted apps, which Tier 1 removes, and malware, which goes to Security Operations. **Malware** is software built to harm, steal or take control. When you hand a ticket to the SOC, the right name gets the right response.' },
      { table: {
        caption: 'Five kinds that get in, spread or hide',
        head: ['Kind', 'What it does', 'Know this', 'The ticket'],
        rows: [
          ['Virus', 'Attaches itself to files or programs and copies itself when they are opened', 'It needs a person to open something', '“Everyone who opened that shared file has the same problem”'],
          ['Boot sector virus', 'A virus in the part of the drive that runs before Windows starts', 'It loads before the antivirus does, so a scan from inside Windows can miss it. Secure Boot (Lesson 5.4) is the main defense', 'An infection that returns after every cleanup'],
          ['Trojan', 'A program that looks useful and hides something harmful', 'It does not copy itself. The user runs it by choice: a “free” tool, a fake update', '“I installed a video player, and since then…”'],
          ['Rootkit', 'Gains administrator-level control, then hides itself and other malware from Windows', 'Task Manager and scans may show nothing wrong. The usual fix is a reinstall', 'Symptoms with no visible cause'],
          ['Fileless', 'Runs in memory, using tools Windows already has, such as PowerShell. It leaves little or nothing on the drive', 'A file scan finds no file. Tools that watch behavior catch it (page 3)', 'A command window that flashes at sign-in'],
        ],
      } },
      { h5: 'Seven more kinds' },
      { table: {
        caption: 'Watches',
        head: ['Kind', 'What it does', 'Know this'],
        rows: [
          ['Spyware', 'Secretly collects what the user does and sends it to someone else', 'Browsing habits, forms and files. Often arrives with other downloads'],
          ['Keylogger', 'Records every key that is pressed', 'It captures passwords and card numbers. It can also be a small device between the keyboard and the PC'],
          ['Stalkerware', 'Spyware that someone who knows the victim installs on purpose, to follow their location, messages and calls', 'Mostly on phones. The person who installed it may see what the victim does next, so it is reported to Security Operations, not removed on the spot'],
        ],
      } },
      { table: {
        caption: 'Takes',
        head: ['Kind', 'What it does', 'Know this'],
        rows: [
          ['Ransomware', 'Encrypts files and demands payment for the key', 'Renamed files and a ransom note. It reaches shared folders fast. Stop and escalate (Lesson 6.3). Never pay, and never try to decrypt'],
          ['Cryptominer', 'Uses the PC’s processor or graphics card to earn digital money for someone else', 'A slow, hot PC with loud fans and nothing open. It can run from a web page'],
        ],
      } },
      { table: {
        caption: 'Nags',
        head: ['Kind', 'What it does', 'Know this'],
        rows: [
          ['Adware', 'Shows ads the user did not ask for, and may track browsing', 'Pop-ups and extra toolbars. Often bundled with free software'],
          ['Potentially unwanted program (PUP)', 'Not an attack, but software the user did not mean to keep: toolbars, “optimizers”, bundled helpers', 'Tier 1 removes it the approved way (KB-0080)'],
        ],
      } },
      { note: { title: 'On the Exam', text: 'CompTIA writes “potentially unwanted program (PUP)” and lists it under adware. Windows Security writes “potentially unwanted app (PUA)”, the word Lesson 6.3 used. They are the same thing.' } },
      { p: 'You see one of these tools on every PC. The others work where you cannot see them, and they are why the SOC sometimes knows about a problem before the user calls.' },
      { h5: 'Seven tools' },
      { table: {
        caption: 'Finds and Removes',
        head: ['Tool', 'What it does', 'Know this'],
        rows: [
          ['Antivirus', 'Scans files and memory for known malware, and watches for suspicious behavior', 'On Northstar’s PCs it is Microsoft Defender Antivirus, inside Windows Security. It needs current definitions'],
          ['Anti-malware', 'A broader word: tools that also catch spyware, adware and PUPs', 'Most products now do both jobs. The exam lists them as two'],
        ],
      } },
      { table: {
        caption: 'Watches and Responds',
        head: ['Tool', 'What it does', 'Know this'],
        rows: [
          ['EDR (endpoint detection and response)', 'An agent on each PC records what programs do, spots attack behavior, and lets the security team isolate a PC or stop a process from their own console', 'It catches what a file scan misses, such as fileless malware. It is the SOC’s tool'],
          ['MDR (managed detection and response)', 'The same watching and responding, done for the company by an outside team, day and night', 'For companies with no security team of their own'],
          ['XDR (extended detection and response)', 'Joins the signals from endpoints, email, the network, sign-ins and the cloud in one place', 'It can link “a phish arrived”, “a strange sign-in” and “a script ran” into one incident'],
        ],
      } },
      { table: {
        caption: 'Blocks at the Door',
        head: ['Tool', 'What it does', 'Know this'],
        rows: [
          ['Email security gateway', 'Checks mail before it reaches the inbox: spam, phishing links and dangerous attachments', '“My vendor’s email never arrived.” It may be held in the gateway’s quarantine'],
          ['Software firewalls', 'A program on the PC that allows or blocks network connections, app by app', 'Windows Defender Firewall (Lesson 5.7). It limits what malware can reach'],
        ],
      } },
      { p: 'A way to remember three of them: **E** is for the endpoint, **M** adds people who manage it for you, and **X** extends it beyond endpoints.' },
      { p: 'You read Windows Security on one PC. The SOC reads its tools across all of them. Never turn any of them off (Lesson 6.3).' },
      { note: { title: 'On the Exam', text: 'CompTIA writes “antivirus” and “anti-malware” as separate lines, and uses the initials EDR, MDR and XDR.' } },
      { table: {
        caption: 'Four more methods',
        head: ['Method', 'What it is', 'Know this'],
        rows: [
          ['User education regarding common threats', 'Teaching people what attacks look like and what to do', 'The cheapest protection there is. Every customer note (Additional comments in ServiceNow) you write after a security ticket is user education'],
          ['Antiphishing training', 'Practice at spotting fake email, often with harmless test messages the company sends', 'A user who reports a test message did the right thing. Module 11 covers phishing in depth'],
          ['Recovery console', 'A repair environment that starts in place of Windows, so tools can run while the malware is not running', 'In Windows 10 and 11 it is the Windows Recovery Environment, reached through Advanced startup (Lesson 5.2). Offline scans, System Restore, Startup Repair and Reset this PC are there'],
          ['OS reinstallation', 'Erase the drive and install Windows fresh, or put the company’s image back', 'The surest cure for a rootkit or a boot sector virus. Desktop Support does it. The user’s files come back from OneDrive'],
        ],
      } },
      { p: '**Why Reinstall and Not Just Clean?** After serious malware, nobody can prove what else was changed. A fresh Windows can be trusted. A cleaned one is a hope.' },
      { note: { title: 'On the Exam', text: 'CompTIA writes “recovery console”, an older name. On a Windows 11 PC the screen is the Windows Recovery Environment.' } },

      { h: 'Reading 6 · Signs of a Security Problem on a PC', learn: [
        'Match a symptom to what it may mean',
        'Check the ordinary cause before you call it malware',
        'Read a certificate warning and know when to stop',
        'Decide between “Tier 1 fixes it” and “stop and escalate”',
      ] },
      { p: 'Users do not report “malware.” They report what they see. Lesson 6.3 named four signs. The exam lists eleven. Each one has an ordinary cause and a security cause, and your first move is to find out which.' },
      { h5: 'Seven common symptoms' },
      { table: {
        caption: 'Alerts and Messages',
        head: ['Symptom', 'Ordinary cause', 'Security cause', 'Check first'],
        rows: [
          ['Desktop alerts', 'Windows and real apps do send alerts', 'A window made to look like Windows: “Security error. Call this number.”', 'Where does it lead? A real Windows Security alert opens Windows Security. A fake one opens a web page or shows a phone number'],
          ['False alerts regarding antivirus protection', 'None', '“Your antivirus has expired” or “5 viruses found”, from a product the company does not use', 'Open Windows Security yourself, from the Start menu. What it says is the truth'],
          ['Unwanted notifications within the OS', 'A website the user once allowed to send notifications', 'The same route, used to push scams', 'The small “via” line on the notification names the app and the site. Remove that site’s permission in the browser (Lesson 6.9)'],
        ],
      } },
      { table: {
        caption: 'Files',
        head: ['Symptom', 'Ordinary cause', 'Security cause', 'Check first'],
        rows: [
          ['Altered system or personal files: missing/renamed files', 'The user moved them, or a sync problem (Lesson 6.3)', 'Ransomware renaming and encrypting, or malware deleting', 'Many files with a new ending, or a ransom note: stop and escalate'],
          ['Altered system or personal files: inability to access files', 'Changed permissions, or a disconnected network drive', 'The files were encrypted', 'One file or all of them? Does a coworker have the same problem?'],
        ],
      } },
      { table: {
        caption: 'The System',
        head: ['Symptom', 'Ordinary cause', 'Security cause', 'Check first'],
        rows: [
          ['Unable to access the network', 'A cable, Wi-Fi or an address problem (Module 9)', 'Malware changed the proxy or DNS settings. Or Security Operations isolated the PC on purpose', 'Settings › Network & internet › Proxy. A manual proxy nobody set is a red flag'],
          ['OS update failures', 'Low disk space, or a restart that is waiting (Lesson 5.3)', 'Malware blocking Windows Update so weaknesses stay open', 'Storage and the restart first. If both are fine and security websites are blocked too, suspect malware'],
        ],
      } },
      { h5: 'The Rule That Decides' },
      { p: 'A symptom tells you to stop and look. What you find decides who owns it.' },
      { ul: [
        'Defender names a PUA, protection is on, and nothing else is wrong: Tier 1 removes it (KB-0080).',
        'Defender names malware, files are renamed, or security tools are off and will not turn on: change nothing on the PC, take it off the network, and hand it to Security Operations (KB-0050). Lesson 6.7 shows how.',
      ] },
      { note: { title: 'On the Exam', text: 'The list says “OS updates failures”. “Desktop alerts” and “false alerts regarding antivirus protection” are two separate lines.' } },
      { p: 'The browser is the most used app on any PC, so it is where trouble shows first.' },
      { table: {
        caption: 'Four browser-related symptoms',
        head: ['Symptom', 'Ordinary cause', 'Security cause', 'Check first'],
        rows: [
          ['Random/frequent pop-ups', 'A site the user allowed, or the pop-up blocker is off', 'Adware, a PUP, or a page pretending to be a system alert', 'Do they appear with the browser closed? Then the pop-up and notification settings, then the extensions'],
          ['Certificate warnings', 'The PC’s date and time are wrong (Lesson 5.5), the site’s certificate expired, or the address was typed as a number', 'Something between the PC and the site is reading the traffic: a proxy set by malware, or a fake site', 'One site, or every secure site? Check the clock, then the proxy setting'],
          ['Redirection', 'An extension changed the browser’s search engine or home page', 'Malware changed the proxy, the DNS settings or the PC’s `hosts` file, so real addresses lead to fake sites', 'Does it happen in a second browser too? One browser: its settings and extensions. Every browser: the PC’s network settings, and escalate'],
          ['Degraded browser performance', 'Too many tabs or extensions, or a full cache', 'A PUP, or a cryptominer running in a page or an extension', 'Task Manager, then the Extensions page (Lesson 6.3)'],
        ],
      } },
      { h5: 'Reading a Certificate Warning' },
      { p: 'A **certificate** proves a website is who it says it is, and it lets the browser encrypt the connection. The browser warns you when one of these is wrong:' },
      { ol: [
        'The certificate has **expired**, or the PC’s own clock is wrong.',
        'The **name** on the certificate does not match the address in the bar.',
        'It was **issued by** someone the browser does not trust.',
        'The issuer has **revoked** (cancelled) it, usually because its private key was exposed.',
      ] },
      { p: 'Never tell a user to click through a warning on a site that asks for a password.' },
      { note: { title: 'On the Exam', text: 'CompTIA writes “redirection”. You may also see “browser redirection”.' } },

      { h: 'Reading 7 · Removing Malware, Step by Step', learn: [
        'Put the ten lines of the removal procedure in order',
        'Say why each line sits where it does',
        'Choose a scan and removal technique',
        'Say which lines Tier 1 does at Northstar, and when',
      ] },
      { p: 'The exam gives you a scenario and asks what comes next. The answer is always the next line of one list. Learn the list in order first. Then learn why the order is what it is.' },
      { h5: 'CompTIA’s malware removal procedure' },
      { ol: [
        'Investigate and verify malware symptoms.',
        'Quarantine infected system.',
        'Disable System Restore in Windows Home.',
        'Remediate infected systems.',
        'Update anti-malware software.',
        'Scan and removal techniques (e.g., safe mode, preinstallation environment).',
        'Reimage/reinstall.',
        'Schedule scans and run updates.',
        'Enable System Restore and create a restore point in Windows Home.',
        'Educate the end user.',
      ] },
      { p: 'Lines 5, 6 and 7 are how you do line 4. Some books print them as 4a, 4b and 4c and call it a seven-step list. The order is the same either way.' },
      { table: {
        caption: 'Five words that hold the order',
        head: ['Word', 'Lines', 'The idea'],
        rows: [
          ['Know', '1', 'Be sure it is malware before you act'],
          ['Contain', '2 and 3', 'Stop it spreading, and stop it hiding in restore points'],
          ['Clean', '4 to 7', 'Update the tool, scan, and reimage if cleaning fails'],
          ['Protect', '8 and 9', 'Close the way it got in, and make a clean restore point'],
          ['Teach', '10', 'The person at the keyboard is the last line of defense'],
        ],
      } },
      { h5: 'At Northstar' },
      { ul: [
        'Tier 1 does lines 1 and 2: verify without changing anything, then take the PC off the network. Then hand the ticket to Security Operations (KB-0050).',
        'Line 2 can’t wait. Each minute on the network gives malware time to spread (page 2). The SOC can also isolate a PC from its own console.',
        'Lines 3 to 9 are done only when Security Operations assigns the cleanup, with KB-0142. Line 7 is Desktop Support’s.',
        'Line 10 is always yours.',
        'For a PUP, KB-0080 is the short version: verify, remove, scan, educate.',
      ] },
      { note: { title: 'On the Exam', text: 'The objective says “small office/home office (SOHO)”. A small office has no security team, so there the technician does all ten lines.' } },
      { table: {
        caption: 'The first three lines',
        head: ['Line', 'What you do', 'Why it is here'],
        rows: [
          ['1. Investigate and verify malware symptoms', 'Ask what the user saw and did. Then look, without changing anything: Protection history, Task Manager, the proxy setting, the Extensions page (Lesson 6.6)', 'Many “I have a virus” tickets are something else. And what you find tells the SOC what they are dealing with'],
          ['2. Quarantine infected system', 'Cut the PC off from other devices: unplug the network cable, turn Wi-Fi off, and **leave the PC on**. Unplug USB drives and set them aside. Copy nothing off it', 'Malware spreads over the network and on drives. Leaving the PC on keeps what is in memory for the SOC, which can also isolate a PC from its own console'],
          ['3. Disable System Restore in Windows Home', 'Turn off System Protection for the drive, which deletes its restore points: Control Panel › System › System protection › Configure', 'A restore point made while the PC was infected can hold the malware. Restoring it later would bring the malware back'],
        ],
      } },
      { p: '**Two Meanings of “Quarantine”.** Line 2 quarantines a **system**: the whole PC is cut off. Antivirus also quarantines a **file**: it locks one file away where it cannot run.' },
      { p: '**Who Quarantines at Northstar.** You do, with the user on the line. Once the signs are verified, ask the user to cut the PC off and leave it on. Then call Security Operations (KB-0050). They decide everything after that. They can also isolate a PC from their own console, which keeps their tools connected to it.' },
      { note: { title: 'On the Exam', text: 'CompTIA says “in Windows Home” because a home PC has no IT department managing this setting. The screen is the same in every edition, and its name is System Protection.' } },
      { table: {
        caption: 'The four cleaning lines',
        head: ['Line', 'What you do', 'Know this'],
        rows: [
          ['4. Remediate infected systems', 'The heading for the next three lines: get the malware off', ''],
          ['5. Update anti-malware software', 'Windows Security › Virus & threat protection › Protection updates › Check for updates', 'If the PC cannot download them, that is a finding too'],
          ['6. Scan and removal techniques', 'A Full scan first. If the malware cannot be removed in a normal start, use a start it is less likely to run in: **Safe Mode** (Windows with the fewest drivers and services, so much malware does not load, though some is built to load there too), or a **preinstallation environment** (a small Windows that starts in place of the installed one, so the installed Windows and its malware do not run at all). Microsoft Defender Offline restarts the PC into one. In Scan options it reads “Microsoft Defender Antivirus (offline scan)”', 'Malware that is running can protect itself. In a preinstallation environment, it is not running at all'],
          ['7. Reimage/reinstall', 'Erase the drive and put Windows back from a clean image (Lesson 6.5)', 'When scans cannot remove it, when it comes back, for a rootkit or a boot sector virus, or whenever the SOC says so. Desktop Support does it'],
        ],
      } },
      { p: '**Quarantine, Remove or Allow.** When a scan finds something, Windows Security offers three choices. **Quarantine** locks the file away. **Remove** deletes it. **Allow** lets it run, and that is the choice Lesson 6.3 taught you to undo.' },
      { note: { title: 'On the Exam', text: '“Preinstallation environment” is Windows PE. The Windows Recovery Environment from Lesson 6.5 is built on it.' } },
      { table: {
        caption: 'The last three lines',
        head: ['Line', 'What you do', 'Why it is here'],
        rows: [
          ['8. Schedule scans and run updates', 'Confirm that scans run on a schedule. Run Windows Update, and update the apps (`winget upgrade`, Lesson 6.1)', 'The weakness the malware used may still be there. Northstar sets the scan schedule by policy, so you confirm it. On a home PC you set it yourself'],
          ['9. Enable System Restore and create a restore point in Windows Home', 'Turn System Protection back on, and create a restore point with a clear name', 'The old points are gone. This one is the first known-clean point'],
          ['10. Educate the end user', 'Tell them, with no blame: what it was, how it got in, and one or two things to do next time', 'Most malware gets in through a person. Your customer note (Additional comments in ServiceNow) is the training'],
        ],
      } },
      { h5: 'Three Sentences That Teach' },
      { p: 'A good customer note after a security ticket has three parts: what happened in plain words, how it got there, and what to do next time.' },
      { p: '“Hi Tabitha, your laptop is clean. The page that said your browser was out of date was fake: a browser updates itself, and a web page never does it for you. If a page ever asks you to install an update, close the tab and call us.”' },

      { h: 'Reading 8 · Hardening a Workstation', learn: [
        'Name the five groups on the exam’s hardening list',
        'Judge a password by its length, complexity, uniqueness and age',
        'Check a shared PC’s accounts and lock settings',
        'Coach a user in five habits',
      ] },
      { p: '**Hardening** means closing the ways in that nobody needs. Lesson 6.2 gave you one piece of it: least privilege. The exam’s list has five groups, and this lesson names all of it.' },
      { table: {
        caption: 'The exam’s hardening list',
        head: ['Group', 'What is in it', 'Page'],
        rows: [
          ['Encryption', 'Data-at-rest encryption', '1'],
          ['Passwords', 'Password considerations, and BIOS/UEFI passwords', '1'],
          ['Accounts', 'Account management, and the default administrator account', '2'],
          ['People', 'End-user best practices', '3'],
          ['The PC itself', 'Disable AutoRun, and disable unused services', '3'],
        ],
      } },
      { table: {
        caption: 'Encryption and passwords',
        head: ['On the exam', 'What it means', 'Know this'],
        rows: [
          ['Data-at-rest encryption', 'Data stored on a drive is scrambled, so a stolen drive cannot be read. BitLocker on Windows (Lesson 5.3), FileVault on a Mac (Lesson 5.9)', 'On a laptop, “On” is the only acceptable answer'],
          ['Password length', 'Longer is stronger. Every added character multiplies the guesses needed', 'A passphrase of several words beats a short jumble'],
          ['Password character types', 'Upper case, lower case, numbers and symbols', ''],
          ['Password complexity', 'A rule that requires a mix of character types and blocks obvious choices, such as the user’s own name', ''],
          ['Password uniqueness', 'A different password for every account, and never one used before', 'One stolen password then opens one door, not all of them'],
          ['Password expiration', 'A password must be changed after a set time', 'Some employers now force a change only when there is a sign a password was stolen. Know the term, and follow your employer’s policy'],
          ['BIOS/UEFI passwords', 'The firmware passwords from Lesson 4.9: one guards the firmware settings, one is asked at every start', 'They stop someone starting the PC from a USB drive to get around Windows. A forgotten one is never guessed: Desktop Support'],
        ],
      } },
      { note: { title: 'On the Exam', text: '“Data at rest” is data stored on a drive. Data moving across a network is protected a different way (Lesson 6.9).' } },
      { p: 'You do not set these policies. You check them on the PC in front of you, fix what KB-0143 lets you fix, and report the rest.' },
      { table: {
        caption: 'Account management',
        head: ['On the exam', 'What it means', 'Know this'],
        rows: [
          ['Restrict user permissions', 'Least privilege (Lesson 6.2): standard users, no local admin rights, access by group', 'KB-0058'],
          ['Restrict log-in times', 'An account can sign in only during set hours', 'Set on the account in Active Directory, under Logon Hours. It explains “I can’t sign in on Sunday”'],
          ['Disable guest account', 'The built-in Guest account stays off', 'Windows turns it off by default. On a shared PC, check that nobody turned it on'],
          ['Use failed attempts lockout', 'After a set number of wrong passwords, the account locks for a time', 'It slows password guessing. It is also why users call you (Module 8)'],
          ['Use timeout/screen lock', 'The PC locks itself after a few idle minutes and asks for the password again', 'Screen Saver Settings › “On resume, display logon screen”, or Settings › Accounts › Sign-in options'],
          ['Apply account expiration dates', 'The account stops working on a set date', 'For contractors and temporary staff, so nobody has to remember to turn it off'],
          ['Change default administrator’s user account/password', 'Rename or disable the built-in Administrator account, and never leave a default password', 'Everyone knows the default name, so attackers try it first. Northstar disables it and manages its local admin password by policy'],
        ],
      } },
      { note: { title: 'On the Exam', text: '“Failed attempts lockout” is what Windows calls the account lockout threshold.' } },
      { h5: 'End-user best practices and two PC settings' },
      { table: {
        caption: 'End-User Best Practices',
        head: ['On the exam', 'What it means', 'Know this'],
        rows: [
          ['Use screensaver locks', 'Lock the screen when you walk away: Windows key + L. The screen saver lock is the backup', 'An unlocked PC gives a passerby everything its user can reach'],
          ['Log off when not in use', 'Sign out at the end of the day, and always on a shared PC', 'A session left signed in keeps its apps running, and anything hidden among them. On a shared PC it also holds memory (Lesson 5.5)'],
          ['Secure/protect critical hardware (e.g., laptops)', 'A cable lock at the desk. Never left in a car or on a café table. Locked away overnight', 'A lost laptop is reported at once'],
          ['Secure personally identifiable information (PII) and passwords', 'No passwords on sticky notes. Printouts collected, screens turned away from visitors, sensitive paper shredded (Lesson 1.4)', ''],
          ['Use password managers', 'An app that keeps every password in an encrypted vault, opened by one strong master password. It makes a long, unique password for each site', 'It fills a password only on the real site, which helps against fake ones. Northstar’s is the Northstar Password Manager extension'],
        ],
      } },
      { table: {
        caption: 'The PC Itself',
        head: ['On the exam', 'What it means', 'Know this'],
        rows: [
          ['Disable AutoRun', 'Windows must not start or open anything by itself when a drive is plugged in. Settings › Bluetooth & devices › AutoPlay › Off', 'A drive from a stranger is the classic way in. Turn AutoPlay off on shared PCs'],
          ['Disable unused services', 'A service nobody needs is switched off (Lesson 5.5: Startup type Disabled)', 'Every running service is one more thing that can be attacked. Northstar sets the baseline by policy. Tier 1 reads it and reports a mismatch (KB-0116)'],
        ],
      } },
      { note: { title: 'On the Exam', text: 'CompTIA writes “AutoRun”, the old feature that started a program named in a drive’s `autorun.inf` file. On your screen the setting is “AutoPlay”.' } },

      { h: 'Reading 9 · Browser Security Settings', learn: [
        'Get a browser and its add-ons from a trusted source, and check a download with a hash',
        'Set the browser’s protective settings',
        'Say what sync does for browser data and for files, and what it is not',
        'Use a password manager and read a site’s certificate',
      ] },
      { p: 'Lesson 6.3 taught one browser rule: an extension that is not on the approved list comes off. The exam’s list starts earlier, with where the browser itself comes from.' },
      { h5: 'The browser and its add-ons' },
      { table: {
        caption: 'Getting It',
        head: ['On the exam', 'What it means', 'Know this'],
        rows: [
          ['Browser download/installation: trusted sources', 'The browser’s maker, or the company’s own store (Company Portal)', 'Read the address before you download'],
          ['Browser download/installation: untrusted sources', 'Download sites, ads, links in email, and pages that say “your browser is out of date”', 'A fake installer is a classic Trojan (Lesson 6.5)'],
          ['Hashing', 'A hash is a short fingerprint worked out from a file. Change one byte of the file and the fingerprint changes', 'The maker publishes the hash. You work it out on your copy and compare. A match means the file is exactly what the maker published'],
        ],
      } },
      { table: {
        caption: 'Keeping It Current',
        head: ['On the exam', 'What it means', 'Know this'],
        rows: [
          ['Browser patching', 'Browsers fix security weaknesses every few weeks. They update themselves and finish when the browser restarts', 'Menu › Help › About shows the version and a Relaunch button. A browser left open for weeks is unpatched'],
        ],
      } },
      { table: {
        caption: 'Adding to It',
        head: ['On the exam', 'What it means', 'Know this'],
        rows: [
          ['Extensions and plug-ins: trusted sources', 'The browser’s official store, and the company’s approved list (KB-0080)', ''],
          ['Extensions and plug-ins: untrusted sources', 'An extension that another program installed, or one loaded from a file', 'Lesson 6.3: not on the list, it comes off'],
          ['Browser feature management: enable/disable plug-ins, extensions, features', 'Each extension has an on/off switch as well as Remove. Built-in features, such as password saving and notifications, are switched in Settings', 'Disable an extension to test whether it is the cause. Remove it when it is not approved. On a company PC some switches read “Managed by your organization”'],
        ],
      } },
      { p: 'A **plug-in** is the older word: a separate program a browser loaded to show one kind of content. Modern browsers dropped most of them. An **extension** adds features to the browser itself.' },
      { p: 'In PowerShell, `Get-FileHash` and a file’s name prints its hash. You do not need to type it for the exam. You need the idea.' },
      { note: { title: 'On the Exam', text: 'The list says “browser download/installation: trusted sources, hashing, untrusted sources”.' } },
      { h5: 'Seven settings' },
      { table: {
        caption: 'Blocks',
        head: ['On the exam', 'What it does', 'Know this'],
        rows: [
          ['Pop-up blocker', 'Stops sites opening extra windows. It is on by default, and one site that really needs a pop-up can be allowed by itself', 'Settings › Privacy and security › Site settings › Pop-ups and redirects'],
          ['Ad blockers', 'An extension that stops ads from loading. Some ads carry malware, so it protects as well as tidies', 'It is an extension, so at Northstar it must be on the approved list. Some sites break until they are exempted'],
        ],
      } },
      { table: {
        caption: 'Clears',
        head: ['On the exam', 'What it does', 'Know this'],
        rows: [
          ['Clearing browsing data', 'Deletes history, cookies, saved form entries and site data, for the time range you choose', 'Before a shared PC changes hands. Clearing cookies signs the user out of websites'],
          ['Clearing cache', 'Deletes only the stored copies of pages and images', '“The site looks old or broken since it was updated.” Nothing personal is lost'],
          ['Private-browsing mode', 'A window that keeps no history, cookies or form entries once it is closed. Chrome calls it Incognito. Edge calls it InPrivate', 'It hides nothing from the network, the employer or the website. Files downloaded and bookmarks made in it are kept'],
        ],
      } },
      { table: {
        caption: 'Routes',
        head: ['On the exam', 'What it does', 'Know this'],
        rows: [
          ['Proxy', 'A server that fetches pages on the PC’s behalf. Companies use one to filter and log web use', 'Settings › Network & internet › Proxy. A proxy nobody approved is a red flag (Lesson 6.6)'],
          ['Secure DNS', 'Looks up site names over an encrypted connection, so the lookups cannot be read or changed on the way', 'Settings › Privacy and security › Security › Use secure DNS. Company PCs set it by policy'],
        ],
      } },
      { note: { title: 'On the Exam', text: '“Private-browsing mode” is the exam’s name for Incognito and InPrivate. Secure DNS is also called DNS over HTTPS.' } },
      { p: 'Two kinds of sync reach the help desk. Lesson 6.3 taught file synchronization with OneDrive. Browsers sync too, and the same three truths hold for both.' },
      { table: {
        caption: 'Two kinds of sync',
        head: ['', 'Browser data synchronization', 'File synchronization'],
        rows: [
          ['What follows you', 'Bookmarks, saved passwords, history, extensions and settings', 'Files and folders'],
          ['What it follows', 'The account signed in to the browser', 'The account signed in to the sync app. OneDrive is one. iCloud Drive and Google Drive are others'],
          ['The ticket it solves', '“My bookmarks didn’t come to my new laptop”', '“Will my files be on my new laptop?”'],
          ['The ticket it causes', 'A personal account signed in on a work PC brings personal passwords and history onto it, and can carry work data out', 'A file deleted or damaged in one place is deleted or damaged everywhere'],
        ],
      } },
      { h5: 'Three Truths About Sync' },
      { ol: [
        '**It follows the account, not the device.** Sign in on a shared PC, and your data arrives there.',
        '**Every change travels, mistakes included.** Delete a file or a bookmark in one place, and it is gone in all of them.',
        '**Sync is not a backup.** A backup keeps older copies somewhere separate. Sync keeps one current copy everywhere. OneDrive softens this with a recycle bin and version history, which bring back a deleted file or an earlier version for a limited time.',
      ] },
      { p: '**When Two Copies Disagree.** If the same file is changed on two devices before they sync, the service keeps both and renames one, often by adding the PC’s name. Nothing is lost, but someone has to choose.' },
      { p: 'At Northstar, the browser is signed in with the work account only. A personal account on a work browser is removed (KB-0144).' },
      { note: { title: 'On the Exam', text: 'Core 2 says “sign-in/browser data synchronization”. Core 1 lists “file synchronization” among the cloud characteristics from Lesson 4.6.' } },
      { table: {
        caption: 'Two more items on the exam’s list',
        head: ['On the exam', 'What it means', 'Know this'],
        rows: [
          ['Password managers', 'Browsers offer to save passwords. A separate password manager does the same job with a stronger vault (Lesson 6.8)', 'The company’s rule decides which. At Northstar it is the Northstar Password Manager extension, and the browser’s own “Offer to save passwords” is switched off (KB-0144). Never save a password in a browser on a shared PC'],
          ['Secure connections/sites – valid certificates', 'A secure site’s address starts with `https`. The connection is encrypted, and the site’s certificate proves who it is', 'Valid means three things: it is in date, it was issued to the address in the bar, and it was issued by an authority the browser trusts (Lesson 6.6). A certificate its issuer has revoked fails too, whatever its dates say'],
        ],
      } },
      { h5: 'Reading a Certificate' },
      { p: 'Click the icon at the left of the address bar, then “Connection is secure”, then “Certificate is valid”. Three lines matter:' },
      { ul: [
        '**Issued to:** the site’s name. It must match the address in the bar.',
        '**Issued by:** the authority that checked the site.',
        '**Valid from / to:** the dates it is good for.',
      ] },
      { p: '**A Padlock Is Not a Promise.** A valid certificate means the connection to that address is encrypted. It does not mean the site is honest. A fake site can hold a valid certificate for its own fake address. Read the address too.' },
      { note: { title: 'On the Exam', text: 'The list says “secure connections/sites – valid certificates”.' } },
    ],
  },
];

/* ------------------------------------------------------------ Diagrams */

/* Each diagram is drawn as inline SVG from the data below: a wide layout and
 * a narrow (phone) one, switched by a container query in the stylesheet. The
 * look comes from the its01-dg-* classes and follows the page's theme
 * variables. Text is laid out at the engine's sizes (HdeskLearn.DG), which its
 * stylesheet sets: 16 px at 1,280 px wide, and 16 px or more on a phone. */
const ITS07_DIAGRAMS = {
  routes: {
    title: 'Three approved ways to get software, and one that is never used',
    caption: 'Every app reaches a Northstar PC one of three approved ways.',
    boxes: [
      { title: 'Company Portal', lines: ['The user installs it', 'Software Catalog apps · no admin password'] },
      { title: 'Technician install', lines: ['The Service Desk installs it', 'Software Catalog apps · winget or Company Portal'] },
      { title: 'Software request', lines: ['The user asks; the software is reviewed', 'Anything not in the Software Catalog'] },
    ],
    strip: 'Never: type an admin password into a user’s installer, or give local admin rights “just for today” (KB-0058)',
  },
  uac: {
    title: 'A user asks you to type the admin password',
    caption: 'Check the Software Catalog, then take the branch it gives you.',
    top: 'The installer shows a UAC prompt and the user asks for your password',
    note: 'UAC is Windows asking for admin approval before a system change. Standard users can’t give it, and that is the protection',
    decision: 'Is the app in the Software Catalog?',
    yes: { label: 'Yes', steps: ['Install it from Company Portal (or with winget)', 'Check it opens'] },
    no: { label: 'No', steps: ['Decline politely', 'Open a software request for review'] },
  },
  pua: {
    title: 'Unwanted app or malware? Who handles it',
    caption: 'Tier 1 removes an unwanted app. Malware goes to the SOC.',
    lanes: [
      { heading: 'Unwanted app (PUA)', steps: ['A toolbar, search add-on or “helper” app', 'Remove the extension · undo “Allowed” · quick scan', 'Tier 1 resolves it and tells the user how it got there'] },
      { heading: 'Malware', steps: ['A trojan, ransomware, a script that ran, or security tools switched off', 'Stop. Don’t clean up, don’t turn anything off', 'Escalate to the SOC'] },
    ],
    strip: 'Never turn off real-time protection or add an exclusion to make a problem go away',
  },
};

// Every word a diagram shows, in reading order: the screen-reader description.
function its07DiagramWords(key) {
  const d = ITS07_DIAGRAMS[key];
  if (key === 'routes') {
    const boxes = d.boxes.map((b) => `${b.title}: ${b.lines.join('; ')}`).join('. ');
    return `Three boxes side by side. ${boxes}. Under them, in a red outline: ${d.strip}.`;
  }
  if (key === 'uac') {
    return `At the top: ${d.top}. Joined to it by a line, a note: ${d.note}. An arrow down to the question: ${d.decision}. Two branches. ${d.yes.label}: ${d.yes.steps.join(', then ')}. ${d.no.label}: ${d.no.steps.join(', then ')}.`;
  }
  const lanes = d.lanes.map((lane) => `${lane.heading}: ${lane.steps.join(', then ')}`).join('. ');
  return `Two lanes, each with three boxes and arrows between them. ${lanes}. The last malware box has a red outline. Under both lanes, in a red outline: ${d.strip}.`;
}

// The engine's text sizes, by layout (HdeskLearn.DG), its line wrap and its arrows.
const ITS07_DG = HdeskLearn.DG;
const its07Wrap = HdeskLearn.svg.wrap;
const its07Arrow = HdeskLearn.svg.arrow;
const its07Markers = HdeskLearn.svg.markers;

// One box's wrapped lines: [{ text, cls, dx, dy }], laid out for width w at
// the layout's sizes g.
function its07BoxLines(box, w, g) {
  const inner = w - g.pad * 2;
  const titleMax = Math.max(8, Math.floor(inner / (g.title * g.charW)));
  const textMax = Math.max(8, Math.floor(inner / (g.text * g.charW)));
  const out = [];
  let dy = 0;
  const push = (text, cls) => { out.push({ text, cls, dx: 0, dy }); dy += g.lh; };
  its07Wrap(box.title || '', titleMax).forEach((text) => push(text, 'its01-dg-title'));
  (box.lines || []).forEach((item) => its07Wrap(item, textMax).forEach((text) => push(text, 'its01-dg-text')));
  if (box.text) its07Wrap(box.text, textMax).forEach((text) => push(text, 'its01-dg-text'));
  return out;
}
function its07BoxHeight(box, w, g) {
  const lines = its07BoxLines(box, w, g);
  const used = lines.length ? lines[lines.length - 1].dy + g.lh : 0;
  return g.pad * 2 + used + 4;
}
function its07Box(box, x, y, w, h, g) {
  // warn = the red outline; hl = the highlighted decision box.
  const cls = box.warn ? ' its07-dg-warn' : (box.hl ? ' its01-dg-hl' : '');
  const text = its07BoxLines(box, w, g).map((line) => `<text class="${line.cls}" x="${x + g.pad + line.dx}" y="${y + g.pad + g.title - 1 + line.dy}">${esc(line.text)}</text>`).join('');
  return `<rect class="its01-dg-box${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="10"/>${text}`;
}
// A plain line, no arrow head: it only joins two boxes.
function its07Line(x1, y1, x2, y2) {
  return `<line class="its01-dg-line" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
}
function its07Svg(key, layout, width, height, body) {
  return HdeskLearn.svg.frame(ITS07_DIAGRAMS[key].title, `its07-dg-${key}-desc`, layout, width, height, body);
}
// A small label (Yes, No): anchor 'middle' centres it on x.
function its07Label(text, x, y, anchor) {
  return `<text class="its01-dg-label" x="${x}" y="${y}"${anchor ? ` text-anchor="${anchor}"` : ''}>${esc(text)}</text>`;
}
// A lane heading, in the title style.
function its07Heading(text, x, y) {
  return `<text class="its01-dg-title" x="${x}" y="${y}">${esc(text)}</text>`;
}
// The strip under a diagram: one full-width highlighted box (warn: red outline).
function its07Strip(text, y, width, warn, g) {
  const box = warn ? { text, warn: true } : { text, hl: true };
  const h = its07BoxHeight(box, width, g);
  return { svg: its07Box(box, 0, y, width, h, g), h };
}

function its07RoutesSvg(layout) {
  const d = ITS07_DIAGRAMS.routes;
  const g = ITS07_DG[layout];
  let body = '';

  if (layout === 'wide') {
    const gap = 24, width = 768, w = (width - 2 * gap) / 3;
    const top = 4;
    const h = Math.max(...d.boxes.map((b) => its07BoxHeight(b, w, g)));
    d.boxes.forEach((b, i) => { body += its07Box(b, i * (w + gap), top, w, h, g); });
    const strip = its07Strip(d.strip, top + h + 18, width, true, g);
    body += strip.svg;
    return its07Svg('routes', layout, width, top + h + 18 + strip.h + 4, body);
  }

  const width = 320, x = 10, w = 300;
  let y = 4;
  d.boxes.forEach((b) => {
    const h = its07BoxHeight(b, w, g);
    body += its07Box(b, x, y, w, h, g);
    y += h + 14;
  });
  y += 4;
  const strip = its07Strip(d.strip, y, w, true, g);
  body += `<g transform="translate(${x} 0)">${strip.svg}</g>`;
  return its07Svg('routes', layout, width, y + strip.h + 4, body);
}

// Wide: the question on the left, its note on the right, then Yes down the
// left column and No down the right. Narrow: one column, Yes then No.
function its07UacSvg(layout) {
  const d = ITS07_DIAGRAMS.uac;
  const g = ITS07_DG[layout];
  const id = `its07-dg-uac-${layout}-arrow`;
  const top = { text: d.top };
  const note = { text: d.note };
  const decision = { title: d.decision, hl: true };
  let body = its07Markers(id);

  if (layout === 'wide') {
    const width = 768, bw = 360, noteX = width - bw;
    let y = 4;
    const topH = Math.max(its07BoxHeight(top, bw, g), its07BoxHeight(note, bw, g));
    body += its07Box(top, 0, y, bw, topH, g) + its07Box(note, noteX, y, bw, topH, g);
    body += its07Line(bw, y + topH / 2, noteX, y + topH / 2);
    y += topH;
    const decY = y + 32;
    body += its07Arrow(bw / 2, y + 2, bw / 2, decY - 2, id);
    const decH = its07BoxHeight(decision, bw, g);
    body += its07Box(decision, 0, decY, bw, decH, g);
    const yesX = 0, noX = noteX;
    const branchTop = decY + decH + 48;
    const midY = decY + decH / 2;
    body += its07Arrow(bw / 2, decY + decH + 2, bw / 2, branchTop - 2, id);
    body += its07Label(d.yes.label, bw / 2 + 26, decY + decH + 28, 'middle');
    body += its07Line(bw, midY, noX + bw / 2, midY);
    body += its07Arrow(noX + bw / 2, midY, noX + bw / 2, branchTop - 2, id);
    body += its07Label(d.no.label, (bw + noX + bw / 2) / 2, midY - 7, 'middle');
    const rowH = [0, 1].map((r) => Math.max(its07BoxHeight({ text: d.yes.steps[r] }, bw, g), its07BoxHeight({ text: d.no.steps[r] }, bw, g)));
    let ry = branchTop;
    [0, 1].forEach((r) => {
      if (r) {
        body += its07Arrow(yesX + bw / 2, ry - 24 + 2, yesX + bw / 2, ry - 2, id);
        body += its07Arrow(noX + bw / 2, ry - 24 + 2, noX + bw / 2, ry - 2, id);
      }
      body += its07Box({ text: d.yes.steps[r] }, yesX, ry, bw, rowH[r], g);
      body += its07Box({ text: d.no.steps[r] }, noX, ry, bw, rowH[r], g);
      ry += rowH[r] + 24;
    });
    return its07Svg('uac', layout, width, ry - 24 + 4, body);
  }

  const width = 320, x = 10, w = 300, cx = x + w / 2;
  let y = 4;
  const stack = (box) => {
    const h = its07BoxHeight(box, w, g);
    body += its07Box(box, x, y, w, h, g);
    y += h;
  };
  stack(top);
  body += its07Line(cx, y, cx, y + 14);
  y += 14;
  stack(note);
  body += its07Arrow(cx, y + 2, cx, y + 28 - 2, id);
  y += 28;
  stack(decision);
  [d.yes, d.no].forEach((branch) => {
    body += its07Arrow(cx, y + 2, cx, y + 36 - 2, id);
    body += its07Label(branch.label, cx + 18, y + 24, 'start');
    y += 36;
    branch.steps.forEach((step, r) => {
      if (r) { body += its07Arrow(cx, y + 2, cx, y + 22 - 2, id); y += 22; }
      stack({ text: step });
    });
  });
  return its07Svg('uac', layout, width, y + 4, body);
}

function its07PuaSvg(layout) {
  const d = ITS07_DIAGRAMS.pua;
  const g = ITS07_DG[layout];
  const id = `its07-dg-pua-${layout}-arrow`;
  // The malware lane's last box is outlined in red.
  const lanes = d.lanes.map((lane, l) => ({ ...lane, boxes: lane.steps.map((text, i) => ({ text, warn: l === 1 && i === lane.steps.length - 1 })) }));
  let body = its07Markers(id);

  if (layout === 'wide') {
    const gap = 24, width = 768, lw = (width - gap) / 2, arrow = 24;
    const boxTop = 30;
    const rowH = [0, 1, 2].map((r) => Math.max(...lanes.map((lane) => its07BoxHeight(lane.boxes[r], lw, g))));
    lanes.forEach((lane, l) => {
      const x = l * (lw + gap);
      body += its07Heading(lane.heading, x, 18);
      let y = boxTop;
      lane.boxes.forEach((box, r) => {
        if (r) { body += its07Arrow(x + lw / 2, y + 2, x + lw / 2, y + arrow - 2, id); y += arrow; }
        body += its07Box(box, x, y, lw, rowH[r], g);
        y += rowH[r];
      });
    });
    const lanesBottom = boxTop + rowH[0] + rowH[1] + rowH[2] + 2 * arrow;
    const strip = its07Strip(d.strip, lanesBottom + 18, width, true, g);
    body += strip.svg;
    return its07Svg('pua', layout, width, lanesBottom + 18 + strip.h + 4, body);
  }

  const width = 320, x = 10, w = 300, cx = x + w / 2;
  let y = 4;
  lanes.forEach((lane, l) => {
    if (l) y += 18;
    body += its07Heading(lane.heading, x + g.pad, y + g.title);
    y += g.title + 10;
    lane.boxes.forEach((box, r) => {
      if (r) { body += its07Arrow(cx, y + 2, cx, y + 22 - 2, id); y += 22; }
      const h = its07BoxHeight(box, w, g);
      body += its07Box(box, x, y, w, h, g);
      y += h;
    });
  });
  y += 18;
  const strip = its07Strip(d.strip, y, w, true, g);
  body += `<g transform="translate(${x} 0)">${strip.svg}</g>`;
  return its07Svg('pua', layout, width, y + strip.h + 4, body);
}

const ITS07_DIAGRAM_DRAW = { routes: its07RoutesSvg, uac: its07UacSvg, pua: its07PuaSvg };

/* ------------------------------------------------------ Knowledge check */

/* Step 6.10, a screen of its own (drawn by the engine). Five questions: the
 * first is in the style of the A+ Core 1 exam (objective 4.2, file
 * synchronization); the other four are program checks. The student answers
 * all five with no right/wrong feedback, submits, then sees every result at
 * once: a right answer shows its why line, a wrong answer its ifWrong line,
 * which never names or hints at the right answer. ifWrong has null on the
 * right answer. Picks are saved by position, so a new question only ever goes
 * at the end. */
const ITS07_CHECK = {
  title: 'Knowledge Check',
  questions: [
    { q: 'A user edits a file on their laptop and wants the same version on their phone and in the cloud automatically. Which cloud feature provides this?',
      choices: ['Rapid elasticity', 'File synchronization', 'Metered utilization', 'High availability'], answer: 1,
      why: 'File synchronization keeps one file the same on every device and in the cloud, which is what OneDrive does (Lesson 6.3).',
      ifWrong: ['Rapid elasticity is a cloud service growing or shrinking its capacity quickly.', null, 'Metered utilization means paying for what you use.', 'High availability means the service stays up.'] },
    { q: 'A user asks you to type an admin password so they can install a free tool. What do you do?',
      choices: ['Type it', 'Grant temporary admin rights', 'Decline, and deliver it the approved way', 'Tell them to use a personal laptop'], answer: 2,
      why: 'Local admin rights and admin passwords are never given to users (KB-0058). You decline, then deliver it the approved way: Company Portal if it’s in the Software Catalog, a software request if it isn’t (Lesson 6.2).',
      ifWrong: ['Typing it lets an installer you haven’t checked change the whole machine.', '“Temporary” admin rights are still admin rights, and KB-0058 allows none.', null, 'Work on a personal laptop puts company data on a device nobody manages.'] },
    { q: 'One app crashes on launch after an update; everything else works. What’s the best first fix?',
      choices: ['Reimage the PC', 'Repair the app from Installed apps', 'Delete its folder', 'Turn off Defender'], answer: 1,
      why: 'Repair fixes the app’s files and keeps its data, so it is the lightest fix that can work (Lesson 6.1).',
      ifWrong: ['Reimaging wipes the whole PC for a one-app problem.', null, 'Deleting the folder leaves broken settings behind and skips the uninstaller.', 'Security tools are never turned off to fix an app.'] },
    { q: 'OneDrive shows a red X on one file named Plan: v2?.docx. What’s the cause?',
      choices: ['No license', 'Invalid characters in the file name', 'The PC is offline', 'The disk is full'], answer: 1,
      why: 'OneDrive won’t sync a name that contains : or ?, and this one has both (Lesson 6.3).',
      ifWrong: ['A license problem would stop every file, not one.', null, 'Offline shows as paused or not connected, not a red X on one file.', 'A full disk or a full quota gives a storage warning for every new file.'] },
    { q: 'Which of these do you stop and escalate to the SOC instead of fixing yourself?',
      choices: ['7-Zip is two versions behind', 'A browser search add-on that Defender lists as a potentially unwanted app', 'Files renamed overnight, with a ransom note on the desktop', 'A OneDrive file with a red X'], answer: 2,
      why: 'Renamed files and a ransom note are malware signs, so you stop and escalate (Lesson 6.3).',
      ifWrong: ['An outdated app is a routine update.', 'An unwanted app isn’t an attack, and Tier 1 removes it the approved way (KB-0080).', null, 'A red X is a sync problem with a cause you can fix.'] },
  ],
};

/* ---------------------------------------------------------------- A+ Checks */

/* Steps 6.11 and 6.12 (2026-12-29): twelve exam-style questions each, four
 * choices, pass at 9 of 12. Same screen and rules as the Knowledge Check. */
const ITS07_APLUS_MALWARE = {
  title: 'A+ Check: Malware',
  questions: [
    { q: 'At a reception desk, a technician finds a small device plugged in between the keyboard’s cable and the PC. What is it most likely?',
      choices: ['A cryptominer', 'A keylogger', 'A rootkit', 'Adware'], answer: 1,
      why: 'It records every key pressed, and it can be hardware.',
      ifWrong: ['That uses a PC’s processing power. It is not a plug on a cable.', null, 'That is software hidden inside the operating system.', 'That shows unwanted ads.'] },
    { q: 'The SOC sees a PC sending data out at night. On the PC, the antivirus and Task Manager show nothing unusual. The malware has administrator-level control and hides its own processes. Which type is it?',
      choices: ['Adware', 'A virus', 'A rootkit', 'A potentially unwanted program'], answer: 2,
      why: 'It takes deep control and hides itself from Windows.',
      ifWrong: ['That makes itself seen. It does not hide.', 'That attaches to files and spreads when they are opened.', null, 'That is a nuisance, not a hidden attacker.'] },
    { q: 'From their own console, security analysts need to cut one laptop off from the network and see which process started a script on it. Which tool does that?',
      choices: ['EDR', 'An email security gateway', 'A software firewall', 'A recovery console'], answer: 0,
      why: 'Its agent on the endpoint records activity and lets analysts isolate the device.',
      ifWrong: [null, 'That checks mail before it is delivered.', 'That allows or blocks connections on one PC, set on that PC.', 'That repairs a PC that is not running Windows.'] },
    { q: 'Each month a company sends its staff harmless fake emails and coaches the people who click. What is this method called?',
      choices: ['Managed detection and response', 'OS reinstallation', 'An email security gateway', 'Antiphishing training'], answer: 3,
      why: 'Practice at spotting fake email.',
      ifWrong: ['That is an outside team watching endpoints.', 'That erases and reinstalls an operating system.', 'That filters mail. It does not train people.', null] },
    { q: 'On a home-office PC, a technician has confirmed malware and disconnected the PC from the network. According to the procedure, what comes next?',
      choices: ['Educate the end user', 'Disable System Restore', 'Schedule scans and run updates', 'Create a restore point'], answer: 1,
      why: 'Infected restore points go before the cleanup starts.',
      ifWrong: ['That is the last step.', null, 'That comes after the malware is removed.', 'That comes near the end, on a clean system.'] },
    { q: 'A technician verifies the symptoms, quarantines the PC, disables System Restore, runs a full scan, and then updates the anti-malware software. Which step was out of order?',
      choices: ['Quarantining the PC', 'Disabling System Restore', 'Updating the anti-malware software', 'Verifying the symptoms'], answer: 2,
      why: 'It belongs before the scan.',
      ifWrong: ['Second is the right place for it.', 'Third is the right place for it.', null, 'First is the right place for it.'] },
    { q: 'Malware loads every time Windows starts, even in Safe Mode, and no scan inside Windows can remove it. Which technique does the procedure name next?',
      choices: ['Enable System Restore', 'Schedule a weekly scan', 'Clear the browsing data', 'Scan from a preinstallation environment'], answer: 3,
      why: 'The installed Windows, and the malware, are not running.',
      ifWrong: ['That is for a clean system, near the end.', 'A later scan inside Windows has the same problem.', 'The malware is not in the browser’s history.', null] },
    { q: 'The malware has been removed from a home PC. According to the procedure, what does the technician do next?',
      choices: ['Schedule scans and run updates', 'Educate the end user', 'Enable System Restore and create a restore point', 'Disable System Restore'], answer: 0,
      why: 'Close the weakness before anything else.',
      ifWrong: [null, 'That comes after the system is protected.', 'That comes one step later.', 'That was done before the cleanup.'] },
    { q: 'Every secure website shows a certificate warning on one PC. Its clock reads a date five years in the past. What do you fix first?',
      choices: ['The proxy setting', 'The date and time', 'The pop-up blocker', 'The screen saver lock'], answer: 1,
      why: 'Certificates look invalid when the PC’s date is outside their valid dates.',
      ifWrong: ['Check that after the simplest cause is ruled out.', null, 'That does not affect certificates.', 'That has nothing to do with websites.'] },
    { q: 'While browsing, a user gets a full-screen message: “Windows Security error. Call this number now.” The mouse and keyboard still work. What is it most likely?',
      choices: ['A real Windows Security alert', 'A failing hard drive', 'A fake alert shown by a web page', 'An OS update failure'], answer: 2,
      why: 'Close the browser and do not call.',
      ifWrong: ['A real one opens Windows Security and shows no phone number.', 'Drive trouble does not show a phone number.', null, 'Windows Update reports that in Settings.'] },
    { q: 'Prize offers keep appearing in the corner of a user’s screen, even when the browser is closed. Each one names a website in small print. Where is the fix?',
      choices: ['In Device Manager', 'In Windows Update', 'In the power plan', 'In the browser’s notification permission for that site'], answer: 3,
      why: 'The site was allowed to send them.',
      ifWrong: ['That manages hardware and drivers.', 'Updates do not send these.', 'Power settings do not send notifications.', null] },
    { q: 'One user cannot open the files on a shared drive. Her coworkers can, and no file name has changed. What do you check first?',
      choices: ['Her permissions and her connection to the drive', 'Whether to reimage her PC', 'Whether to disable System Restore', 'Whether to pay for a decryption key'], answer: 0,
      why: 'The ordinary cause, and only she is affected.',
      ifWrong: [null, 'Nothing here calls for that.', 'That is a step in removing malware.', 'Nothing is encrypted, and a ransom is never paid.'] },
  ],
};

const ITS07_APLUS_SOFTWARE = {
  title: 'A+ Check: Software and Hardening',
  questions: [
    { q: 'A finance app’s requirements list Windows 10 and Windows 11 only. A new hire has a MacBook. Which requirement does the MacBook fail?',
      choices: ['VRAM requirements', 'External hardware tokens', 'Application to OS compatibility', 'Storage requirements'], answer: 2,
      why: 'The app is not made for macOS.',
      ifWrong: ['Nothing here is about graphics memory.', 'No token is mentioned.', null, 'Free space is not the problem.'] },
    { q: 'A user needs an older 32-bit app on a PC that runs 64-bit Windows 11. Will it run?',
      choices: ['Yes', 'No, not without a 32-bit processor', 'Only from physical media', 'Only with a dedicated graphics card'], answer: 0,
      why: '64-bit Windows runs 32-bit apps.',
      ifWrong: [null, 'A 64-bit processor runs both kinds.', 'How the app arrives does not change this.', 'Graphics have nothing to do with it.'] },
    { q: 'A new backup app uploads every changed file to the cloud all day. People on the same floor report choppy video calls. Which impact of the new app is that?',
      choices: ['Device', 'Network', 'Business', 'Storage'], answer: 1,
      why: 'The uploads use the connection everyone shares.',
      ifWrong: ['The complaint is not about one PC’s speed or space.', null, 'Cost and licensing are not the complaint.', 'That is a requirement, not one of the four impacts.'] },
    { q: 'A policy rejects “northstar” as a password and requires upper case, lower case, a number and a symbol. Which password consideration is that?',
      choices: ['Expiration', 'Uniqueness', 'Length', 'Complexity'], answer: 3,
      why: 'A required mix of character types, with obvious choices blocked.',
      ifWrong: ['That is how long a password may be kept.', 'That is about not reusing a password.', 'That is the number of characters.', null] },
    { q: 'Accounts for night-shift contractors should work only between 10:00 PM and 6:00 AM. Which account setting does that?',
      choices: ['Restrict log-in times', 'Account expiration dates', 'Failed attempts lockout', 'Timeout/screen lock'], answer: 0,
      why: 'The accounts work only in the allowed hours.',
      ifWrong: [null, 'Those end an account on a date.', 'That reacts to wrong passwords.', 'That locks an idle PC.'] },
    { q: 'A new PC arrives with its built-in Administrator account turned on and a well-known factory password. What does hardening call for?',
      choices: ['Disable AutoRun', 'Turn on a screen saver lock', 'Change the default administrator’s account and password', 'Restrict log-in times'], answer: 2,
      why: 'Everyone knows the defaults.',
      ifWrong: ['That is about drives, not this account.', 'That protects an idle session.', null, 'The default password would still work in those hours.'] },
    { q: 'A sales rep leaves her laptop on a café table while she orders at the counter. Which end-user best practice did she skip?',
      choices: ['Use password managers', 'Secure/protect critical hardware', 'Disable unused services', 'Clear the browser cache'], answer: 1,
      why: 'A laptop is never left alone in public.',
      ifWrong: ['That is about storing passwords.', null, 'That is a setting on the PC, not a habit.', 'That is a browser task.'] },
    { q: 'Ads on some websites have carried malware. Which browser add-on lowers that risk?',
      choices: ['A password manager', 'Private-browsing mode', 'Browser data synchronization', 'An ad blocker'], answer: 3,
      why: 'It stops the ads from loading.',
      ifWrong: ['That stores passwords.', 'That changes what is saved, not what loads.', 'That copies bookmarks and settings.', null] },
    { q: 'A browser’s About page says, “Update downloaded. Relaunch to finish.” The user has not closed the browser in three weeks. Is the browser patched?',
      choices: ['No, not until it is relaunched', 'Yes, updates apply while the browser runs', 'Yes, if the pop-up blocker is on', 'No, the browser must be reinstalled'], answer: 0,
      why: 'The update is applied when the browser restarts.',
      ifWrong: [null, 'Downloading an update does not install it.', 'That has nothing to do with updates.', 'A reinstall is far more than this needs.'] },
    { q: 'On a shared PC, a user wants no history, cookies or form entries kept after she closes the window. Which browser feature does that?',
      choices: ['Secure DNS', 'The pop-up blocker', 'Private-browsing mode', 'Browser data synchronization'], answer: 2,
      why: 'Nothing from that window is kept when it closes.',
      ifWrong: ['That protects name lookups.', 'That stops extra windows.', null, 'That copies data to other devices.'] },
    { q: 'A company wants every PC’s web traffic to pass through one server that filters and logs it. Which setting points the PCs at that server?',
      choices: ['Secure DNS', 'Proxy', 'Clearing cache', 'The ad blocker'], answer: 1,
      why: 'The proxy server fetches pages on the PC’s behalf.',
      ifWrong: ['That encrypts name lookups.', null, 'That deletes stored copies of pages.', 'That stops ads.'] },
    { q: 'Ransomware encrypts the files in a user’s synced folder on her laptop. What happens to the cloud copies, and what brings the files back?',
      choices: ['The cloud copies are untouched, so nothing is needed', 'The cloud copies are deleted, so nothing can be done', 'Signing out of the sync app decrypts them', 'The encrypted versions sync to the cloud, and version history or a backup restores them'], answer: 3,
      why: 'Sync is not a backup.',
      ifWrong: ['Sync copies every change.', 'They are changed, not removed.', 'Signing out changes no file.', null] },
  ],
};

/* ------------------------------------------------------- Objective, sources */

// The weekly objective, shown in the header card.
const ITS07_OBJECTIVE = 'By the end of this module you can install, update, repair, and remove software the approved way, and handle requests for admin rights without granting them. You can check that a machine’s protection and updates are current, fix common OneDrive sync problems, and spot an app problem that is really a security problem. A+ Core 1: 4.2 (file synchronization). A+ Core 2 (220-1202): 1.10, 2.4, 2.6, 2.7, 2.11, 3.4.';

const ITS07_SOURCES = [
  { title: 'Windows Package Manager (winget)', org: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/windows/package-manager/winget/', note: 'Official reference for installing, updating and removing software with winget.' },
  { title: 'Virus and threat protection in the Windows Security app', org: 'Microsoft Support', url: 'https://support.microsoft.com/en-us/windows/virus-and-threat-protection-in-the-windows-security-app-1362f4cd-d71a-b52a-0b66-c2820032b65e', note: 'How to read protection status, run a quick scan and see protection history.' },
  { title: 'Restrictions and limitations in OneDrive and SharePoint', org: 'Microsoft Support', url: 'https://support.microsoft.com/en-us/office/restrictions-and-limitations-in-onedrive-and-sharepoint-64883a5d-228e-48f5-b3d2-eb39e07630fa', note: 'The characters and path lengths OneDrive won’t sync.' },
];

/* ----------------------------------------------------------- Page state */

// Saved to the student's account (module_progress.case_state): each check's
// "complete" and its time, the student's own picks on that check (so a reload
// shows them again), and whether the walkthrough was started. Never a score:
// the checks are not graded.
const ITS07_STATE_ID = 'its07-page-v1';
// Students see the guided lab as Lab 6.13; its key is older than that
// numbering. Since 2026-11-25 Module 6's Prove It gates completion (the its07
// Prove It migration) and Lab 6.13 is Practice It. It keeps its
// course_module_labs row, so its walkthrough record still saves.
const ITS07_LAB1_KEY = 'lab-its-07-app-cert';
const ITS07_PRACTICE_KEY = 'lab-its-07-practice-tickets';
const ITS07_PROVE_KEY = 'lab-its-07-prove-it';
const ITS07_LAB_KEYS = [ITS07_LAB1_KEY, ITS07_PRACTICE_KEY, ITS07_PROVE_KEY];
const ITS07_COACH_ID = 'hd-m07';
const ITS07_LAB1_START = 'Start Lab 6.13 walkthrough';

const ITS07_DEFAULT_STATE = {
  checkCompleted: false, checkCompletedAt: null, checkPicks: null,
  aplusMalwareCheckCompleted: false, aplusMalwareCheckCompletedAt: null, aplusMalwareCheckPicks: null,
  aplusSoftwareCheckCompleted: false, aplusSoftwareCheckCompletedAt: null, aplusSoftwareCheckPicks: null,
  consoleStarted: false, consoleCompleted: false,
};

let its07State = null;

// Called by the engine on every draw (HdeskLearn: its page memory and the
// check's confirmed state follow the student signed in). options.onResult
// hears a resend of this browser's unconfirmed save (LabRuntime.loadCaseState).
function its07Load(user, options) {
  its07State = LabRuntime.loadCaseState(ITS07_STATE_ID, 'its-07', user, ITS07_DEFAULT_STATE, options);
  // The simulator's popup message is the only way a walkthrough is recorded;
  // a return by link only shows that it wasn't (see itsNoteCoachReturn).
  itsNoteCoachReturn(user, ITS07_COACH_ID, [ITS07_LAB1_KEY]);
  if (typeof markModuleContentOpened === 'function') markModuleContentOpened(user, 'it-support', 'its-07');
  return its07State;
}

// With onResult, the caller hears whether the account saved it (the engine's check save).
function its07Save(onResult) {
  const user = its07Learn.user;
  if (user && its07State) LabRuntime.saveCaseState(ITS07_STATE_ID, 'its-07', user, its07State, onResult ? { onResult } : {});
}

// A check is done when a submitted result is 70% or more (4 of 5, or 9 of 12):
// only then is it saved to the account, with the answers. Not graded: no lab
// attempt, no score saved. A lower retake saves nothing, so a saved pass stays.
// An older Knowledge Check pass (first picks, no picks saved) still counts.
const ITS07_CHECK_PASS_TENTHS = 7;

/* ------------------------------------------------------------- Sections */

// Lab 6.13: the hd-m07 coach in the IT Service Desk simulator
// (ui/helpdesk-coaches.js), Leah Brooks's PC (HD-2176), the malware cleanup
// (HD-2312) and the loaner laptop (HD-2313). Feedback only: no score.
// parts=2 opens all three (ui/helpdesk.js HD_PARTS).
const its07PartsHref = (href) => href.replace('#', '&parts=2#');

function its07Lab1() {
  const user = its07Learn.user;
  const button = itsWalkthroughButton(user, [ITS07_LAB1_KEY]);
  return `<section class="its01-section its01-lab-section" id="its07-lab-6-5" aria-labelledby="its07-lab-6-5-title">
    <div class="its01-section-heading"><span>1</span><div><p class="its01-kicker">Practice It · coached</p><h2 id="its07-lab-6-5-title">${esc(itsLabTitle(ITS07_LAB1_KEY))}</h2></div></div>
    <p class="its01-instruction"><strong>Part A.</strong> Leah Brooks has three things for you on her PC: she needs Notepad++ today, Teams keeps freezing, and one of her OneDrive files has a red X. In the IT Service Desk simulator you set the ticket’s fields, then install, update, and remove apps with winget, repair Teams, check Windows Security and run a quick scan, remove a browser extension that isn’t approved, answer her request for the admin password, fix the OneDrive file, and write the note.</p>
    <p class="its01-instruction"><strong>Part B.</strong> Security Operations has isolated Quentin Whitaker’s infected laptop and assigned you the cleanup. You check the symptoms, remove the old restore points, update, scan until the malware is gone, undo what it changed, ask Security Operations to release the laptop, make a clean restore point, and tell Quentin what happened.</p>
    <p class="its01-instruction"><strong>Part C.</strong> A returned loaner laptop has to go out again. You harden it from the checklist, clean up what the last borrower left, check an app’s requirements and install it, and hand the laptop to Priscilla Nakamura.</p>
    <p class="its01-instruction">A coach guides each step of all three parts. It names the goal of each typed step; open Show me the command if you need it. The lab is complete when all three parts are done. Practice: not graded. Feedback only, no score.</p>
    <a class="itsw-evidence-button" data-its07-console-launch href="${esc(its07PartsHref(itsCoachLaunchHref(ITS07_COACH_ID, user)))}" target="_blank" rel="opener">
      <i class="${button.icon}" aria-hidden="true"></i> ${{ redo: 'Redo the walkthrough', review: 'Review the walkthrough', start: ITS07_LAB1_START }[button.mode]}
    </a>
    ${itsWalkthroughNoticeHtml(user, ITS07_COACH_ID, [ITS07_LAB1_KEY], ITS07_LAB1_START, ITS07_LAB1_INCOMPLETE)}
    ${itsLabStatusHtml(user, ITS07_LAB1_KEY, { label: 'Lab 6.13', prefix: 'its01', pendingText: 'Complete all three parts of the guided walkthrough in the simulator to finish this lab.' })}
    ${itsRedoNoticeHtml(user, [{ key: ITS07_LAB1_KEY, action: 'Run the walkthrough again to resubmit this lab.' }])}
  </section>`;
}

// Lab 6.14, Module 6's nine unguided tickets, not graded: the simulator opens
// just these tickets in their own saved shift (?practice=its-07&parts=2,
// ui/helpdesk.js), with feedback but no score. Opened with an opener, so once
// all nine are done the simulator can report it (its07ReceivePracticeCompletion).
function its07PracticeTicketsHref(user) {
  const student = typeof LabRuntime !== 'undefined' ? LabRuntime.anonymousStudentId(user) : '';
  return its07PartsHref(`${SIM_ORIGIN}?practice=its-07&student=${encodeURIComponent(student)}#/helpdesk/tickets`);
}
function its07PracticeTickets() {
  const user = its07Learn.user;
  return `<section class="its01-section its01-lab-section" id="its07-practice-tickets" aria-labelledby="its07-practice-tickets-title">
    <div class="its01-section-heading"><span>2</span><div><p class="its01-kicker">Practice It · on your own</p><h2 id="its07-practice-tickets-title">${esc(itsLabTitle(ITS07_PRACTICE_KEY))}</h2></div></div>
    <p class="its01-instruction">Nine tickets to work on your own, each a different problem. On each one, set the Category, CI, Impact, and Urgency yourself, use the tool screens and the knowledge base, and press Check my work for feedback.</p>
    <ul class="its01-instruction">
      <li>6-A to 6-C: Leo Brandt’s OneDrive shows a red X and he is afraid he will lose his forecast, Tom Becker needs Zoom for a customer call in 20 minutes and the installer wants an admin password, and Hannah Cole’s PDFs open in the wrong program and Acrobat crashes.</li>
      <li>6-D to 6-F: Evander Castellanos wants RenderForge 3D, Lisa Park wants a free app installed, and Luis Ortega keeps seeing a box that says his antivirus has expired.</li>
      <li>6-G to 6-I: Bianca Ferreira’s files won’t open and a note says to pay, the shared PC at dock A never locks, and Leo Brandt’s Outlook freezes every time he opens it.</li>
    </ul>
    <p class="its01-instruction">Practice: not graded. Your answers aren’t sent. Finish all nine tickets: resolve each one you can fix, convert it to the request it needs and finish that work, or escalate it to the right team with a note they can act on. Check my work shows what is still missing. The simulator then tells this page, and your account records that you completed Lab 6.14.</p>
    <a class="itsw-evidence-button" data-its07-practice-launch href="${esc(its07PracticeTicketsHref(user))}" target="_blank" rel="opener">
      <i class="ri-play-list-line" aria-hidden="true"></i> Open the practice tickets
    </a>
    ${itsLabStatusHtml(user, ITS07_PRACTICE_KEY, { label: 'Lab 6.14', prefix: 'its01', pendingText: 'Finish all nine tickets: resolve each one, convert it to its request, or escalate it.' })}
  </section>`;
}

// A Prove It message changed the attempt: show it if this page is open.
function its07ProveChanged() {
  if (document.querySelector('.its07-shell')) its07Learn.rerender();
}

function its07Sources() {
  return `<div class="msources-block">
    <h3 class="msources-title">Further Reading</h3>
    <ul class="msources-list">
      ${ITS07_SOURCES.map((source) => `<li class="msources-item">
        <a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer" class="msources-link"><span class="msources-title-text">${esc(source.title)}</span><span class="msources-org">${esc(source.org)}</span></a>
        ${source.note ? `<p class="msources-note">${esc(source.note)}</p>` : ''}
      </li>`).join('')}
    </ul>
  </div>`;
}

/* ------------------------------------------------------ Module 6 home */

/* Module Home's rows, in order (the engine draws the header card, path,
 * progress card and step groups; they replaced the left rail). Nine lessons are
 * filed as two entries (its-07-lesson-01 and -02). No row shows minutes (no
 * "about"): the filed minutes stay in the lessons and portal/data.js. Lab
 * numbers match their step: the guided lab is Lab 6.13 and the practice tickets
 * Lab 6.14 (their keys and element ids never change). (2026-12-29) */
const ITS07_STEPS = [
  { num: '6.1', section: 'learn', icon: 'ri-book-open-line', reading: 1, target: 'its07-reading-1', short: 'Installing Software', title: 'Installing, Updating, and Removing Software' },
  { num: '6.2', section: 'learn', icon: 'ri-book-open-line', reading: 2, target: 'its07-reading-2', short: 'Admin Rights and UAC', title: 'Admin Rights, UAC, and Least Privilege' },
  { num: '6.3', section: 'learn', icon: 'ri-book-open-line', reading: 3, target: 'its07-reading-3', short: 'Hygiene and OneDrive', title: 'Endpoint Hygiene and Cloud File Sync' },
  { num: '6.4', section: 'learn', icon: 'ri-book-open-line', reading: 4, target: 'its07-reading-4', short: 'App Requirements', title: 'Installing an App by Its Requirements' },
  { num: '6.5', section: 'learn', icon: 'ri-book-open-line', reading: 5, target: 'its07-reading-5', short: 'Malware Types', title: 'Malware: The Types and the Tools' },
  { num: '6.6', section: 'learn', icon: 'ri-book-open-line', reading: 6, target: 'its07-reading-6', short: 'Security Signs', title: 'Signs of a Security Problem on a PC' },
  { num: '6.7', section: 'learn', icon: 'ri-book-open-line', reading: 7, target: 'its07-reading-7', short: 'Removing Malware', title: 'Removing Malware, Step by Step' },
  { num: '6.8', section: 'learn', icon: 'ri-book-open-line', reading: 8, target: 'its07-reading-8', short: 'Hardening', title: 'Hardening a Workstation' },
  { num: '6.9', section: 'learn', icon: 'ri-book-open-line', reading: 9, target: 'its07-reading-9', short: 'Browser Security', title: 'Browser Security Settings' },
  { num: '6.10', section: 'learn', icon: 'ri-question-line', check: 'check', target: 'its07-checks', short: 'Knowledge Check', title: 'Knowledge Check' },
  { num: '6.11', section: 'learn', icon: 'ri-question-line', check: 'malware', target: 'its07-aplus-malware', short: 'A+ Malware', title: 'A+ Check: Malware' },
  { num: '6.12', section: 'learn', icon: 'ri-question-line', check: 'software', target: 'its07-aplus-software', short: 'A+ Hardening', title: 'A+ Check: Software and Hardening' },
  { num: '6.13', section: 'practice', icon: 'ri-tools-line', labKey: ITS07_LAB1_KEY, target: 'its07-lab-6-5', short: 'Guided Lab', title: 'Guided Lab' },
  { num: '6.14', section: 'practice', icon: 'ri-tools-line', labKey: ITS07_PRACTICE_KEY, target: 'its07-practice-tickets', short: 'Practice Tickets', title: 'Practice Tickets' },
  { num: '6.15', section: 'prove', icon: 'ri-award-line', labKey: ITS07_PROVE_KEY, target: 'its07-prove-it', short: 'Assessment Lab', title: 'Assessment Lab' },
];
// The Prove It card's sentences before this page moved to the engine, word for word.
// The engine locks the Prove It until every Practice It lab is done or submitted (2026-12-26).
const ITS07_PROVE_SUMMARY = 'Work a new ticket on your own in the IT Service Desk simulator: no coach, no hints, and no feedback before you submit. Set the ticket fields, ask the user what you need in the chat, check the user’s computer with the tool screens, fix what you can the approved way, decide what happens next, and write a key finding, a work note, and a reply to the user. You don’t need to type any command. Plan on about 20 minutes. Your instructor reviews your work.';

// Module Home and the screens are the engine's; below Home, Module 6's labs
// and Further Reading.
function viewItsModuleSixPage(user, program) {
  return its07Learn.view(user, program, {
    after: () => `${its07Lab1()}
      ${its07PracticeTickets()}
      ${its07Learn.flashcards()}
      <section class="its01-section" id="its07-sources" aria-labelledby="its07-sources-title"><div class="its01-section-heading"><span><i class="ri-book-open-line" aria-hidden="true"></i></span><div><p class="its01-kicker">Reference — not a graded step</p><h2 id="its07-sources-title">Sources &amp; Further Reading</h2></div></div>${its07Sources()}</section>`,
  });
}

// The engine wires the page; Module 6 adds its Lab 6.13 launch.
function wireItsModuleSixPage() {
  its07Learn.wire((event) => {
    const launch = event.target.closest('[data-its07-console-launch]');
    if (launch) {
      if (itsLaunchWalkthrough(event, launch, its07Learn.user, ITS07_COACH_ID)) {
        its07State.consoleStarted = true;
        its07Save();
      }
      itsRefreshWalkthroughNotice(its07Learn.user, ITS07_COACH_ID, [ITS07_LAB1_KEY], ITS07_LAB1_START, ITS07_LAB1_INCOMPLETE);
    }
  });
}

/* ------------------------------------------ Lab 6.13 and Lab 6.14 saves */

// Lab 6.13's finished work, read from the cleaned snapshot (itsCleanCoachWork):
// all three parts' tickets resolved. The coach checks all its steps in order
// before it shows Finish; the saved work keeps no step list, so the page checks
// the end, as Module 5's lab does. An old tab could still send an early message.
const ITS07_LAB1_TICKETS = ['HD-2176', 'HD-2312', 'HD-2313'];
// A tab opened before Parts B and C existed can never send them: say to reopen.
const ITS07_LAB1_INCOMPLETE = 'Your walkthrough wasn’t saved: all three parts have to be finished. Close the simulator tab, open the walkthrough again from this page, and finish the parts that are left. Your work is still there.';
function its07Lab1Complete(work) {
  const tickets = work && Array.isArray(work.tickets) ? work.tickets : [];
  return ITS07_LAB1_TICKETS.every((id) => tickets.some((entry) => entry.id === id && entry.status === 'Resolved'));
}

async function its07ReceiveCoachCompletion(event) {
  if (!event.data || event.data.type !== 'mnt-coach-complete' || event.data.id !== ITS07_COACH_ID) return;
  if (event.origin !== new URL(SIM_ORIGIN).origin) return;
  const user = await currentUser();
  if (!user) { itsConfirmCoachReceipt(event, false); return; }
  const wrongStudent = itsCoachStudentMismatch(event, user);
  if (wrongStudent) { itsConfirmCoachReceipt(event, false, wrongStudent); return; }

  const work = itsCleanCoachWork(event.data.work);
  const coachKey = `${user.userId}|${ITS07_COACH_ID}`;
  if (!its07Lab1Complete(work)) {
    itsIncompleteWalkthroughs.add(coachKey);
    itsRefreshWalkthroughNotice(user, ITS07_COACH_ID, [ITS07_LAB1_KEY], ITS07_LAB1_START, ITS07_LAB1_INCOMPLETE);
    itsConfirmCoachReceipt(event, false, 'incomplete');
    return;
  }
  itsIncompleteWalkthroughs.delete(coachKey);

  // Submit first: Lab 6.13 counts as complete only once the portal has its
  // attempt (saved now, or already waiting or approved).
  const received = await itsSubmitWalkthroughLabs(user, 'its-07', [ITS07_LAB1_KEY], work, ITS07_LAB1_TICKETS.slice());
  its07Learn.user = user;
  if (received) {
    const saved = LabRuntime.load(ITS07_STATE_ID, user, ITS07_DEFAULT_STATE);
    saved.consoleStarted = true;
    saved.consoleCompleted = true;
    LabRuntime.save(ITS07_STATE_ID, user, saved);
    its07State = saved;
    if (typeof markModuleLabComplete === 'function') markModuleLabComplete(user, 'it-support', 'its-07', ITS07_LAB1_KEY);
  }
  itsConfirmCoachReceipt(event, received);

  if (!document.querySelector('.its07-shell')) return;
  its07Learn.rerender();
  const section = document.getElementById('its07-lab-6-5');
  if (section) section.scrollIntoView({ block: 'start' });
}

// Lab 6.14's completion: the simulator's practice set says its nine tickets
// are done (ui/helpdesk.js hdPracticeReport; the set's `complete` and `done`
// rules in ui/helpdesk-data.js). Saved once, as a lab attempt with no score
// and no answers: completion, its time and the ticket ids. Every message gets
// an answer, so the simulator can say whether it was saved.
const ITS07_PRACTICE_TICKETS = ['HD-2177', 'HD-2178', 'HD-2179', 'HD-2314', 'HD-2315', 'HD-2316', 'HD-2317', 'HD-2318', 'HD-2319'];
const ITS07_PRACTICE_LOCK_MS = 15000;
function its07StorageGet(key) { try { return localStorage.getItem(key); } catch (_) { return null; } }
function its07StorageSet(key, value) { try { localStorage.setItem(key, value); } catch (_) { /* storage blocked: no lock */ } }
function its07StorageRemove(key) { try { localStorage.removeItem(key); } catch (_) { /* storage blocked */ } }

async function its07ReceivePracticeCompletion(event) {
  const data = event.data;
  if (!data || data.type !== 'mnt-practice-complete' || data.id !== 'its-07') return;
  if (event.origin !== new URL(SIM_ORIGIN).origin) return;
  const reply = (saved, reason) => {
    if (!event.source || typeof event.source.postMessage !== 'function') return;
    event.source.postMessage({ type: 'mnt-practice-received', id: 'its-07', nonce: data.nonce, saved: saved === true, ...(reason ? { reason } : {}) }, event.origin);
  };
  const user = await currentUser();
  if (!user) { reply(false, 'signed-out'); return; }
  const wrongStudent = itsCoachStudentMismatch(event, user);
  if (wrongStudent) { reply(false, wrongStudent); return; }
  const tickets = Array.isArray(data.tickets) ? data.tickets : [];
  if (tickets.length !== ITS07_PRACTICE_TICKETS.length || !ITS07_PRACTICE_TICKETS.every((id) => tickets.includes(id))) { reply(false, 'incomplete'); return; }
  // Already recorded (as loaded at sign-in, or saved on this page).
  if (itsLabSubmitted(user, ITS07_PRACTICE_KEY)) { reply(true); return; }
  if (itsLabSubmitting(user, ITS07_PRACTICE_KEY)) { reply(false, 'busy'); return; }
  // lab_attempts allows many rows per lab and this lab has no
  // course_module_labs row, so the database won't refuse a second record.
  // Another course page tab in this browser may be saving right now (the
  // lock), or may already have saved (the database read): either way, no
  // second record.
  const lock = `mnt.practice-save.${user.userId}.${ITS07_PRACTICE_KEY}`;
  const held = Number(its07StorageGet(lock)) || 0;
  if (Date.now() - held < ITS07_PRACTICE_LOCK_MS) { reply(false, 'busy'); return; }
  its07StorageSet(lock, String(Date.now()));
  let saved = false;
  try {
    const existing = await its07SavedPracticeAttempt(user);
    if (existing === null) { reply(false, 'save-failed'); return; }
    if (existing) {
      user.latestLabAttemptByKey = { ...(user.latestLabAttemptByKey || {}), [ITS07_PRACTICE_KEY]: existing };
      saved = true;
    } else {
      saved = await itsSubmitLabAttempt(user, 'its-07', ITS07_PRACTICE_KEY, {
        state: 'complete', result: { source: 'mnt-practice-complete', practiceSet: 'its-07', tickets: ITS07_PRACTICE_TICKETS.slice(), parts: ITS07_PRACTICE_TICKETS.slice() },
      });
    }
  } finally {
    its07StorageRemove(lock);
  }
  if (saved && typeof markModuleLabComplete === 'function') markModuleLabComplete(user, 'it-support', 'its-07', ITS07_PRACTICE_KEY);
  reply(saved, saved ? '' : 'save-failed');
  its07Learn.user = user;
  if (document.querySelector('.its07-shell')) its07Learn.rerender();
}

// The student's saved Lab 6.14 record, read from the database: the attempt
// (in the shape latestLabAttemptByKey holds), false when there is none, or
// null when the read failed. A superseded or returned record doesn't count.
async function its07SavedPracticeAttempt(user) {
  if (typeof mntSupabase === 'undefined') return null;
  try {
    const { data, error } = await mntSupabase.from('lab_attempts')
      .select('completed_at, reviewed_at, redo_requested, superseded_at')
      .eq('user_id', user.userId).eq('lab_key', ITS07_PRACTICE_KEY)
      .not('completed_at', 'is', null)
      .order('completed_at', { ascending: false });
    if (error) { console.error('Lab 6.14 completion read failed', error); return null; }
    const row = Array.isArray(data) ? data.find((entry) => entry && !entry.superseded_at && entry.redo_requested !== true) : null;
    return row ? { completedAt: row.completed_at, reviewedAt: row.reviewed_at || null, redoRequested: row.redo_requested === true, supersededAt: row.superseded_at || null } : false;
  } catch (error) {
    console.error('Lab 6.14 completion read threw', error);
    return null;
  }
}

function its07OnMessage(event) {
  itsProveReceiveMessage(event, { moduleKey: 'its-07', labKey: ITS07_PROVE_KEY, onChange: its07ProveChanged });
  return Promise.all([its07ReceivePracticeCompletion(event), its07ReceiveCoachCompletion(event)]);
}

const its07Learn = HdeskLearn.register({
  moduleKey: 'its-07', moduleNumber: 6, program: 'it-support',
  keepPrefix: 'its07-player-',
  lessons: ITS07_LESSONS,
  player: ITS07_PLAYER,
  parts: ITS07_PARTS,
  diagrams: { data: ITS07_DIAGRAMS, draw: ITS07_DIAGRAM_DRAW, words: its07DiagramWords },
  flashcards: ITS07_CARDS,
  steps: ITS07_STEPS,
  objective: ITS07_OBJECTIVE,
  checks: {
    check: { data: ITS07_CHECK, saved: ['checkCompleted', 'checkCompletedAt', 'checkPicks'], passTenths: ITS07_CHECK_PASS_TENTHS },
    malware: { data: ITS07_APLUS_MALWARE, saved: ['aplusMalwareCheckCompleted', 'aplusMalwareCheckCompletedAt', 'aplusMalwareCheckPicks'], passTenths: ITS07_CHECK_PASS_TENTHS },
    software: { data: ITS07_APLUS_SOFTWARE, saved: ['aplusSoftwareCheckCompleted', 'aplusSoftwareCheckCompletedAt', 'aplusSoftwareCheckPicks'], passTenths: ITS07_CHECK_PASS_TENTHS },
  },
  prove: { labKey: ITS07_PROVE_KEY, prepLabKey: ITS07_LAB1_KEY, prepLabName: 'Lab 6.13', summary: ITS07_PROVE_SUMMARY, nextModule: 7, pendingText: 'Press Submit in the simulator when you finish the ticket.' },
  state: { id: ITS07_STATE_ID, load: its07Load, save: its07Save, get: () => its07State },
});
// A saved "done" from elsewhere (itsReadingSet) redraws Module Home.
itsReadingsRegister('its-07', () => its07Learn.user, () => its07Learn.refreshHome());

registerModuleLab({
  program: 'it-support', moduleNumber: 6, moduleKey: 'its-07',
  view: viewItsModuleSixPage, wire: wireItsModuleSixPage, onMessage: its07OnMessage,
});
