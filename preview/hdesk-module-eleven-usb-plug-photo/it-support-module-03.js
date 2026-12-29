/* Module 5 (key its-03) — IT Help Desk & Career Accelerator ('it-support').
 * Fictional org, tickets, and policy text; no real systems are involved.
 *
 * This file holds the Learn It content and Module 5's labs:
 *   - Lessons 5.1 to 5.10 are Readings 1 to 10 (2026-12-27). The filed lesson
 *     its-03-lesson-01 holds Readings 1, 6 and 7; its-03-lesson-02 holds
 *     Readings 2 to 5 and 8 to 10.
 *   - The Knowledge Check (5.11): four questions in the style of the A+ Core 1
 *     exam (objectives 5.1 and 5.2) and one on Lessons 5.1 and 5.3, with a
 *     "why" line for a right answer and an "if wrong" line for each wrong one.
 *   - Two A+ Checks (5.12 and 5.13), 12 Core 2 questions each, and the
 *     flashcard deck (it-support-module-03-cards.js).
 *
 * The shared engine (it-support-learn-engine.js) draws Module Home, the
 * lessons one page at a time (pages: it-support-module-03-player.js), the
 * Knowledge Check and the Prove It screens from this data.
 *
 * Block types (HdeskLearn's blocks): h (sub-heading), h5 (a smaller heading
 * under it), p, ul, ol, note ({ title, text }), table ({ caption, head, rows })
 * and diagram (a key of ITS03_DIAGRAMS). In p, ul, ol and table text, **...**
 * is emphasized and `...` is inline code. bin/its-curriculum-check.js reads
 * each lesson's title and minutes from this file: they must match
 * portal/data.js.
 */

const ITS03_LESSONS = [
  {
    id: 'its-03-lesson-01', number: '5.1', icon: 'ri-tools-line',
    title: 'Navigation, User Profiles, Local Accounts & Support Utilities', minutes: 90,
    learn: [
      'Open the Windows support tools you need for a ticket, and say what each one is for',
      'Tell an account problem from a profile problem',
      'Name the Mac tool that does the same job as Task Manager, Event Viewer and Disk Management',
    ],
    blocks: [
      { h: 'Reading 1 · Your Windows Toolbox' },
      { p: 'Most Windows tickets start in the same few places. Learn where they are and how to open each one fast.' },
      { table: {
        caption: 'The Windows support tools',
        head: ['Tool (how to open)', 'Use it for'],
        rows: [
          ['Settings (Win + I) / Control Panel (`control`)', 'Everyday settings; some older items (advanced network, mail profiles) live only in Control Panel'],
          ['Task Manager (Ctrl + Shift + Esc)', 'Processes sorted by CPU, Memory or Disk; Performance; Startup apps (the usual fix for slow sign-in)'],
          ['Event Viewer (`eventvwr.msc`)', 'Windows Logs › System / Application: each event has a level (Error, Warning), a source and an Event ID you can search'],
          ['Reliability Monitor (`perfmon /rel`)', 'A day-by-day timeline of crashes and installs, for “it started last week”'],
          ['Device Manager (`devmgmt.msc`)', 'Hardware and drivers (Module 4)'],
          ['Disk Management (`diskmgmt.msc`)', 'Drives, partitions and drive letters'],
          ['Services (`services.msc`)', 'Start or stop background services'],
          ['System Information (`msinfo32`)', 'A full hardware and software summary for the ticket'],
          ['Command Prompt / PowerShell (right-click › Run as administrator)', '`cd` changes folder, `dir` (or `Get-ChildItem`) lists it; elevated = admin rights, needed for repairs'],
        ],
      } },
      { h5: 'Account or Profile?' },
      { p: 'The **account** is the sign-in: your username and password. The **profile** (`C:\\Users\\name`) holds the desktop, documents and settings.' },
      { p: '“I can sign in, but my desktop is empty and my settings were reset” is a profile problem, not an account problem. If you also see the message “You’ve been signed in with a temporary profile,” you can be sure of it.' },
      { diagram: 'profile' },
      { h5: 'On a Mac' },
      { p: 'Many users bring a Mac to the desk. The tools have other names:' },
      { ul: [
        'Activity Monitor ≈ Task Manager.',
        'Console ≈ Event Viewer.',
        'Disk Utility ≈ Disk Management.',
      ] },
      /* Lessons 5.6 and 5.7 (2026-12-27): A+ Core 2 1.4 and 1.6. Tables of more
       * than seven rows are shown in labeled groups of at most five. */
      { h: 'Reading 6 · Admin Consoles and Task Manager', learn: [
        'Pick the Task Manager tab that answers a question',
        'Open the right admin console by its `.msc` name',
        'Choose among six more tools, and know which ones can do harm',
        'Check what an unwanted app left behind',
      ] },
      { p: 'Lesson 5.1 called Task Manager a first stop. Each tab answers a different question. Ctrl + Shift + Esc opens it.' },
      { table: { caption: 'Task Manager’s tabs', head: ['Tab', 'The question it answers', 'You can'], rows: [
        ['Processes', 'What is running, and what is each one using right now?', 'Sort by CPU, Memory or Disk. End a frozen app'],
        ['Performance', 'Is the whole PC short of CPU, memory, disk or network?', 'Read live graphs. Open Resource Monitor from here'],
        ['Startup apps', 'What starts by itself at sign-in?', 'Disable an entry. Read its Publisher and Startup impact'],
        ['Users', 'Who is signed in, and what is each person’s session using?', 'Disconnect or sign out a session'],
        ['Services', 'Which background services are running or stopped?', 'Start, stop or restart one. Open Services for its full settings'],
      ] } },
      { p: 'Ending a process loses unsaved work in that app. Signing out another user loses their unsaved work. Ask before you do either.' },
      { note: { title: 'On the Exam', text: 'CompTIA calls the tab “Startup”. Windows 11 labels it “Startup apps”.' } },
      { p: '**Microsoft Management Console (MMC)** is an empty frame that holds admin tools. Each tool is a **snap-in**, saved as a `.msc` file. Press Win + R, type the name and press Enter. You already use several.' },
      { h5: 'MMC snap-ins' },
      { table: { caption: 'You Already Use', head: ['Snap-in', 'Type this', 'Use it for'], rows: [
        ['Event Viewer', '`eventvwr.msc`', 'Logs of errors and warnings (Lesson 5.1)'],
        ['Disk Management', '`diskmgmt.msc`', 'Drives, partitions and drive letters'],
        ['Device Manager', '`devmgmt.msc`', 'Hardware and drivers (Module 4)'],
      ] } },
      { table: { caption: 'New Here', head: ['Snap-in', 'Type this', 'Use it for'], rows: [
        ['Task Scheduler', '`taskschd.msc`', 'Jobs that run on a timetable or at sign-in. Each task shows its status, last run time and Last Run Result'],
        ['Certificate Manager', '`certmgr.msc`', 'The certificates stored for the user. A certificate proves an identity. Look here when one has expired'],
        ['Local Users and Groups', '`lusrmgr.msc`', 'Accounts that exist only on this PC, and local groups such as Administrators'],
        ['Performance Monitor', '`perfmon.msc`', 'Record performance over time, for a problem that comes and goes'],
        ['Group Policy Editor', '`gpedit.msc`', 'The policy settings on this one PC. Company-wide policy comes from the domain (Module 7)'],
      ] } },
      { p: 'Two of these are missing on Home edition: Group Policy Editor (Lesson 5.4) and Local Users and Groups.' },
      { h5: 'Reading a Scheduled Task' },
      { p: 'In Task Scheduler, a task that is **Disabled** never runs. **Ready** means it is waiting for its trigger. A **Last Run Result** of `0x0` means it finished without an error. `0x41303` means it has not run yet. For any other code, look it up before you decide what went wrong. At Northstar, Tier 1 may enable, disable or run a task when a KB article says so. Tier 1 does not create or delete tasks.' },
      { table: { caption: 'Six more tools', head: ['Tool', 'Type this', 'Use it for', 'Care'], rows: [
        ['System Information', '`msinfo32`', 'A full hardware and software summary for the ticket (Lesson 5.1)', 'It only shows. Safe'],
        ['Resource Monitor', '`resmon`', 'More detail than Task Manager: which process is reading the disk, using the network or holding a file open', 'It only shows, unless you end a process'],
        ['System Configuration', '`msconfig`', 'How Windows starts: Normal or Diagnostic startup, the **Safe boot** box on the Boot tab, and which services load', 'A ticked Safe boot box starts the PC in Safe Mode **every time** until someone unticks it'],
        ['Disk Cleanup', '`cleanmgr`', 'Remove temporary files (Lesson 5.3)', 'Check each box before you clean. The newer list, Settings › System › Storage › Temporary files, includes Downloads: never tick it without asking'],
        ['Disk Defragment', '`dfrgui`', 'Put an HDD’s scattered file pieces back in order', 'Windows runs it on a schedule. SSDs are not defragmented; Windows sends them a “trim” instead'],
        ['Registry Editor', '`regedit`', 'View the registry, the database of Windows and app settings', 'A wrong edit can stop Windows from starting. Export the key first. Tier 1 changes only what a KB article spells out'],
      ] } },
      { h5: 'After You Remove an Unwanted App' },
      { p: 'Some apps change more than their own files. After you uninstall one that wasn’t approved (Lesson 5.2), check three places for what it left behind:' },
      { ol: [
        'Task Manager › Startup apps: an entry that is still there.',
        'Task Scheduler: a task with the app’s name. Disable it and note it in the ticket.',
        'Services: a Windows service the app switched to Disabled. Set it back and start it.',
      ] },
      { p: 'Then restart and confirm the symptom is gone.' },
      { note: { title: 'On the Exam', text: 'CompTIA says “Disk Defragment (dfrgui.exe)”. The window that opens is titled “Optimize Drives”.' } },

      { h: 'Reading 7 · Windows Settings and Control Panel', learn: [
        'Find a setting in Control Panel or in the Settings app',
        'Show hidden files and file extensions, and say why',
        'Choose among sleep, hibernate and shut down, and set what closing the lid does',
        'Match each Settings category to the tickets it solves',
      ] },
      { p: 'Windows has two places for settings. **Settings** (Win + I) is the newer one. **Control Panel** (type `control`) is the older one, and some jobs still live only there. Each Control Panel item is called an **applet**. The exam names twelve.' },
      { h5: 'Control Panel applets' },
      { table: { caption: 'Network and Web', head: ['Applet', 'Use it for'], rows: [
        ['Internet Options', 'Windows’ web settings: home page, security zones, and the proxy server under Connections › LAN settings'],
        ['Network and Sharing Center', 'See the active network. Change adapter settings and sharing settings'],
        ['Windows Defender Firewall', 'Turn the firewall on or off for each kind of network. Allow an app through'],
      ] } },
      { table: { caption: 'Devices and Sound', head: ['Applet', 'Use it for'], rows: [
        ['Devices and Printers', 'See printers and other devices, set the default printer, open a print queue'],
        ['Device Manager', 'The same Device Manager as `devmgmt.msc`'],
        ['Sound', 'Choose the default speaker (Playback tab) and the default microphone (Recording tab)'],
      ] } },
      { table: { caption: 'Apps, Mail and Accounts', head: ['Applet', 'Use it for'], rows: [
        ['Programs and Features', 'Uninstall, change or repair a desktop program. Turn Windows features on or off'],
        ['Mail', 'Outlook’s mail profiles and accounts. It appears only when Outlook is installed'],
        ['User Accounts', 'Change a local account’s name or type. Manage saved passwords'],
      ] } },
      { table: { caption: 'System and Tools', head: ['Applet', 'Use it for'], rows: [
        ['System', 'Computer name, domain or workgroup, edition, RAM, remote settings'],
        ['Indexing Options', 'What Windows Search indexes. Rebuild the index when search finds nothing'],
        ['Administrative Tools', 'A folder of admin tools: Event Viewer, Services, Task Scheduler and more'],
      ] } },
      { p: 'In Sound, “nobody can hear me on calls” is usually the Recording tab: the wrong microphone is the default. “I can’t hear anything” is the Playback tab.' },
      { note: { title: 'On the Exam', text: 'The exam uses the Control Panel names. In Windows 11, Administrative Tools is named “Windows Tools”, and a few applets now open the matching page in Settings.' } },
      { p: 'File Explorer Options decides what File Explorer shows. Open it from Control Panel, or in File Explorer choose the three dots, then Options. Two tabs matter.' },
      { table: { caption: 'File Explorer Options', head: ['Tab', 'Setting', 'Why it matters'], rows: [
        ['General', 'Open File Explorer to Home or This PC', 'Where every new window starts'],
        ['General', 'Single-click or double-click to open', 'A common accessibility request'],
        ['General', 'Privacy: clear File Explorer history', 'Removes the recent-files list on a shared PC'],
        ['View', 'Show hidden files, folders and drives', 'Needed to reach folders such as `AppData`, where apps keep a user’s settings'],
        ['View', 'Hide extensions for known file types', 'Untick it, so every file shows its real ending'],
        ['View', 'Hide protected operating system files', 'Leave it ticked. Those files are hidden for a reason'],
      ] } },
      { p: 'An **extension** is the ending of a file name, such as `.docx` or `.exe`. It tells Windows which app opens the file. With extensions hidden, `invoice.pdf.exe` shows as `invoice.pdf` and looks like a document. It is a program. Showing extensions is a security habit.' },
      { p: 'In Windows 11 you can also switch both from File Explorer’s View › Show menu: File name extensions and Hidden items.' },
      { p: 'Power Options controls what the PC does when it sits idle, when the power button is pressed and when a laptop lid closes. Open Control Panel › Power Options.' },
      { table: { caption: 'Sleep, hibernate, shut down', head: ['State', 'What happens', 'Wakes in', 'Uses power'], rows: [
        ['Sleep', 'Work stays in memory (RAM). Most parts switch off', 'Seconds', 'A little. If the battery dies, unsaved work is lost'],
        ['Hibernate', 'Work is saved to the drive, then the PC powers off', 'Longer than sleep', 'None'],
        ['Shut down', 'Apps close. Nothing is kept', 'A full start', 'None'],
      ] } },
      { ul: [
        '**Power plans:** sets of settings such as Balanced, Power saver and High performance. Each one sets when the screen turns off and when the PC sleeps.',
        '**Choose what closing the lid does:** Do nothing, Sleep, Hibernate or Shut down, set separately for On battery and Plugged in. A laptop used closed on a dock needs “Do nothing” when plugged in.',
        '**Turn on fast startup:** at shut down, Windows saves part of itself to the drive so the next start is quicker. The catch: Shut down no longer gives a truly fresh start. Restart always does. Fast startup can also get in the way of updates and of a dock being detected.',
        '**USB selective suspend:** Windows cuts power to an idle USB device to save battery. If a USB headset, scanner or dock keeps disconnecting after it sits idle, turn this off in the plan’s advanced settings.',
      ] },
      { note: { title: 'On the Exam', text: 'The exam lists “Sleep/suspend” and “Standby” as separate items. Standby is the older name for sleep. Newer laptops use Modern Standby, where the PC sleeps like a phone and stays connected.' } },
      { p: 'The Settings app groups everything into categories. The exam uses the Windows 10 names. Northstar’s PCs show the Windows 11 names.' },
      { h5: 'Settings categories' },
      { table: { caption: 'The PC', head: ['On the exam (Windows 10)', 'On your screen (Windows 11)', 'Tickets it solves'], rows: [
        ['System', 'System', 'Display, sound, storage, power, About (edition and PC name)'],
        ['Devices', 'Bluetooth & devices', 'Pair a mouse or headset. Printers and scanners'],
        ['Network and Internet', 'Network & internet', 'Wi-Fi, Ethernet, VPN, proxy (Module 9)'],
      ] } },
      { table: { caption: 'The Person', head: ['On the exam (Windows 10)', 'On your screen (Windows 11)', 'Tickets it solves'], rows: [
        ['Accounts', 'Accounts', 'Your info, sign-in options, work or school account'],
        ['Personalization', 'Personalization', 'Background, colors, taskbar, Start'],
        ['Ease of Access', 'Accessibility', 'Text size, magnifier, high contrast, narrator, captions'],
        ['Time and Language', 'Time & language', 'Date, time zone, Sync now. Languages and keyboards'],
      ] } },
      { table: { caption: 'Apps', head: ['On the exam (Windows 10)', 'On your screen (Windows 11)', 'Tickets it solves'], rows: [
        ['Apps', 'Apps', 'Installed apps, default apps, startup apps'],
        ['Gaming', 'Gaming', 'Game Bar and Game Mode. On a work PC: turning off a recording overlay that pops up'],
      ] } },
      { table: { caption: 'Safety', head: ['On the exam (Windows 10)', 'On your screen (Windows 11)', 'Tickets it solves'], rows: [
        ['Privacy', 'Privacy & security', 'Which apps may use the camera, microphone and location'],
        ['Update and Security', 'Windows Update, plus Privacy & security › Windows Security', 'Updates and restarts. Virus protection. Recovery moved to System › Recovery'],
      ] } },
      { p: 'When a camera or microphone “doesn’t work” in one app only, check Privacy & security before you blame the hardware. The app may not have permission.' },
    ],
    comingUp: 'Work a slow desk PC through its tool screens in the guided lab (Lab 5.14).',
  },
  {
    id: 'its-03-lesson-02', number: '5.2', icon: 'ri-hard-drive-2-line',
    title: 'Boot & Performance Troubleshooting, Command-Line Tools & Cross-Platform Awareness', minutes: 90,
    learn: [
      'Check a slow computer in the right order',
      'Name the repair ladder from lightest fix to heaviest, and the three commands on it',
      'Say what a blue screen, “No boot device found” and random shutdowns point to',
      'List the four steps for releasing a BitLocker recovery key, and what you never do',
    ],
    blocks: [
      { h: 'Reading 2 · Slow Machines, Blue Screens and the Repair Ladder' },
      { h5: '“Everything is slow”: Check in This Order' },
      { ol: [
        'Task Manager: what’s using CPU, memory or disk right now?',
        'Startup apps.',
        'Free disk space (under about 10% free slows Windows).',
        'Pending updates and restarts.',
        'A malware scan.',
        'Hardware signs: S.M.A.R.T. warnings, overheating, a nearly full HDD.',
      ] },
      { p: 'One slow app points at that app; everything slow points at the system.' },
      { p: 'To measure a slow start, read Event ID 100 in Event Viewer’s Diagnostics-Performance log: it records how long the last boot took. KB-0084 has the full checklist, including what to do with a startup app that isn’t approved.' },
      { p: 'When a program crashes, Windows logs an Application Error, Event ID 1000, in Event Viewer › Windows Logs › Application. The event names the program that failed and when.' },
      { p: 'Check every startup app against the Software Catalog, the list of apps the company has approved. An app that isn’t in the catalog isn’t approved:' },
      { ul: [
        'Disable its startup entry.',
        'Remove it in Settings › Apps › Installed apps › Uninstall, never by deleting its files.',
        'Offer the user the approved app that does the same job.',
      ] },
      { p: 'Check Settings › Apps › Installed apps against the catalog too. It lists every app with the date it was installed, so you can see what changed when the problem started.' },
      { p: 'Uninstall asks you to confirm, then removes the app and its startup entry.' },
      { h5: 'The Repair Ladder, Lightest First' },
      { ol: [
        'Restart.',
        'Safe Mode (minimal drivers). It tells you whether a third-party driver or app is the cause.',
        'DISM, then SFC. `DISM /Online /Cleanup-Image /RestoreHealth` repairs the Windows component store. Then `sfc /scannow` repairs system files.',
        'chkdsk. `chkdsk C: /scan` is an online check of the file system.',
        'System Restore. It rolls back system files, drivers and settings, not personal files.',
        'Startup Repair.',
        'Reset this PC (keep my files). This is a Tier 2 decision.',
      ] },
      { diagram: 'ladder' },
      { h5: 'Blue Screens, Boot Errors and Overheating' },
      { p: 'A blue screen (BSOD) shows a stop code, such as `DRIVER_IRQL_NOT_LESS_OR_EQUAL`, that names a `.sys` file (a driver). Search the code and ask what changed.' },
      { p: '“No boot device found” means the drive isn’t detected or the boot order is wrong. After a PC has been moved, check that the drive’s cables are seated and that the BIOS/UEFI boot order lists the drive first.' },
      { p: 'A drive that clicks, or S.M.A.R.T. warnings (the drive’s own health checks), mean the drive is failing. Back up the user’s data first; the drive can be replaced, the data can’t.' },
      { p: 'Random shutdowns under load suggest overheating (check vents and Event ID 41). Ask where the laptop sits: a soft surface, or anything against the vents, traps heat.' },
      { p: 'Tier 1 moves it to a hard, flat surface and tests again. Tier 1 never asks a user to open the case.' },
      { h: 'Reading 3 · Storage, Updates and BitLocker Recovery' },
      { h5: 'Free Up Space Safely' },
      { p: 'Settings › System › Storage shows what’s using space.' },
      { ul: [
        'Storage Sense and Disk Cleanup remove temporary files.',
        'Large personal files can move to OneDrive (Files On-Demand keeps them in the cloud).',
        'Never delete a user’s files without their consent.',
      ] },
      { h5: 'Updates and Restarts' },
      { p: 'Settings › Windows Update shows pending updates and “Restart required”. A machine that hasn’t restarted in weeks is often slow and unprotected.' },
      { h5: 'BitLocker Recovery' },
      { p: 'BitLocker encrypts the drive. After some firmware, hardware or boot changes it asks for a 48-digit recovery key.' },
      { p: 'Tier 1 may give the key only after both of these checks:' },
      { ul: [
        'Verify the caller (KB-0024).',
        'Match the Key ID shown on the user’s screen to the key stored in AD (KB-0083).',
      ] },
      { p: 'To find a stored key, open Active Directory › Computers, find the computer by its name and open its BitLocker Recovery tab. You’ll do this once in the lab before you need it on a ticket.' },
      { p: 'Read the key aloud in groups. Never send it by email or chat. Note in the ticket that it was released so it can be rotated.' },
      { diagram: 'bitlocker' },
      /* Lessons 5.4, 5.5 and 5.8 to 5.10 (2026-12-27): A+ Core 2 1.1, 1.3, 1.5,
       * 1.8, 1.9 and 3.1, and Core 1 5.2. */
      { h: 'Reading 4 · Operating Systems, Editions and File Systems', learn: [
        'Name the operating system on a device and say what it is for',
        'Pick the file system that fits a drive and the devices that must read it',
        'Compare the Windows editions: what Home lacks that Pro and Enterprise have',
        'Say what end of life means, and tell an in-place upgrade from a clean install',
      ] },
      { p: 'Before you fix a device, know what it runs. The **operating system (OS)** is the software that runs the hardware and every app. The first two questions on any ticket are “What is it?” and “What does it run?”' },
      { table: { caption: 'Operating systems you will support', head: ['Type', 'OS', 'Made by', 'You see it on', 'What it is for'], rows: [
        ['Workstation', 'Windows', 'Microsoft', 'Most business desktops and laptops', 'General office work, with the widest range of business apps'],
        ['Workstation', 'macOS', 'Apple', 'Mac desktops and MacBook laptops only', 'Design, media and general office work'],
        ['Workstation', 'Linux', 'Open source, in many versions called distributions (Ubuntu, Fedora)', 'Servers, developer PCs, kiosks', 'Free and open. Runs most of the internet’s servers'],
        ['Workstation', 'ChromeOS', 'Google', 'Chromebooks', 'Web and cloud apps. Low cost and simple to manage'],
        ['Mobile', 'iOS', 'Apple', 'iPhone', 'Phone apps from the App Store'],
        ['Mobile', 'iPadOS', 'Apple', 'iPad', 'The tablet version of iOS, with multitasking and pen support'],
        ['Mobile', 'Android', 'Google, changed by each phone maker', 'Most phones and tablets that are not Apple’s', 'Phone apps from Google Play'],
      ] } },
      { p: 'Apple’s systems run only on Apple hardware. Windows, Linux and Android run on hardware from many makers. That is why “which Android phone?” matters more than “which iPhone?”' },
      { h5: 'Why You Will See Two Names' },
      { p: 'The A+ exam sometimes uses a different name from the one on your screen. Products get renamed faster than exams get rewritten. When the names differ, this course shows the name on your screen first, then the exam’s name in an **On the Exam** line. Learn both: one gets the job done, the other gets the question right.' },
      { note: { title: 'On the Exam', text: 'CompTIA writes “Chrome OS”. Google now writes “ChromeOS”. It is the same system.' } },
      { p: 'A **file system** is how a drive keeps track of files: where each one is, who may open it and how big it can be. You choose one when you **format** a drive. The wrong choice shows up later as “the file won’t copy” or “my Mac can’t save to this drive.”' },
      { table: { caption: 'File systems and where they fit', head: ['File system', 'Home', 'Know this'], rows: [
        ['NTFS', 'Windows', 'The default for Windows drives. File permissions, encryption, compression and very large files'],
        ['ReFS (Resilient File System)', 'Windows, mostly servers and high-end workstations', 'Built to find and repair damaged data on large storage. Not for everyday PCs'],
        ['FAT32', 'Works almost everywhere', 'Old and simple. **No single file larger than 4 GB.** No file permissions'],
        ['exFAT', 'Flash drives and SD cards', 'FAT32 without the 4 GB limit. Windows and macOS can both read it and write to it'],
        ['ext4', 'Linux', 'The usual Linux default. Also used inside Android'],
        ['XFS', 'Linux', 'Built for very large files and heavy workloads. Common on Linux servers'],
        ['APFS (Apple File System)', 'macOS, iOS, iPadOS', 'Apple’s default. Built for SSDs, with encryption built in'],
      ] } },
      { note: { title: 'On the Exam', text: 'The exam may spell the names out: New Technology File System (NTFS), File Allocation Table 32 (FAT32), Extensible File Allocation Table (exFAT) and fourth extended filesystem (ext4). CompTIA lists XFS as “Extended filesystem”.' } },
      { h5: 'Compatibility Between Operating Systems' },
      { ul: [
        'A Mac can **read** an NTFS drive but cannot write to it without extra software.',
        'Windows cannot read APFS, ext4 or XFS without extra software.',
        'A drive that must move between Windows and a Mac: use **exFAT**.',
        'A drive for an older device, such as a car stereo or a printer: FAT32 is the safe choice, as long as no file is over 4 GB.',
      ] },
      { p: 'Formatting erases the drive. Check the drive letter and back up first. You format a blank USB drive in the guided lab.' },
      { p: 'Windows comes in **editions**. The edition decides what the PC can do at work. Northstar’s PCs run Windows 11 Enterprise. A laptop bought at a store usually runs Home, and that is where the tickets come from.' },
      { table: { caption: 'Windows 10 and 11 editions', head: ['Feature', 'Home', 'Pro', 'Pro for Workstations', 'Enterprise'], rows: [
        ['Who it is for', 'Home users', 'Small business', 'Very high-end PCs', 'Larger organizations, by volume license'],
        ['Join a domain', 'No (workgroup only)', 'Yes', 'Yes', 'Yes'],
        ['Be controlled with Remote Desktop (RDP)', 'No. It can only connect out to other PCs', 'Yes', 'Yes', 'Yes'],
        ['BitLocker drive encryption', 'No', 'Yes', 'Yes', 'Yes'],
        ['Group Policy Editor (`gpedit.msc`)', 'No', 'Yes', 'Yes', 'Yes'],
        ['Most RAM it can use', '128 GB', '2 TB', '6 TB', '6 TB'],
      ] } },
      { ul: [
        '**Domain or workgroup.** A **domain** is a company network where a server controls sign-ins and settings. A **workgroup** is a small set of PCs that each keep separate accounts. Home cannot join a domain.',
        '**Encryption on Home.** Home has no BitLocker settings, but many Home PCs turn on a simpler version, **Device Encryption**, when the owner signs in with a Microsoft account. So a Home user can still see a recovery key screen. That key is saved in their Microsoft account.',
        '**Desktop styles and user interface.** Windows 10 puts the Start button at the left and shows live tiles. Windows 11 centers the Start button and has no live tiles. The version changes the look. The edition does not.',
        '**N versions.** Sold in Europe without the built-in media apps, such as Media Player. Everything else is the same, and the media features can be added with a free download.',
        '**Windows 11 is 64-bit only.** Windows 10 also came in 32-bit, which can use only about 4 GB of RAM.',
      ] },
      { p: 'To see a PC’s edition and version, type `winver`, or open Settings › System › About.' },
      { note: { title: 'On the Exam', text: 'CompTIA lists four Windows 10 editions (Home, Pro, Pro for Workstations, Enterprise) and three Windows 11 editions (Home, Pro, Enterprise).' } },
      { p: 'Every OS version has a **life cycle**. Its maker supports it for a set time, then stops.' },
      { ul: [
        '**End of life (EOL):** the date support ends. After it, no more security fixes arrive. Windows 10 reached end of support on October 14, 2025.',
        '**Update limitations:** an older device may not be allowed to install the newest version, even while it still works. A phone may stop getting updates after a few years. A Chromebook has a set date after which updates stop. A PC that can’t meet Windows 11’s hardware requirements stays on Windows 10.',
        '**Why it matters:** an end-of-life system on the network is a security risk, and new apps may refuse to install on it. Report it. Don’t ignore it.',
      ] },
      { table: { caption: 'Two Ways to Move to a New Version', head: ['', 'In-place upgrade', 'Clean install'], rows: [
        ['What it does', 'Installs the new version over the old one', 'Erases the drive and installs fresh'],
        ['Keeps apps, files and settings', 'Yes', 'No. You restore from a backup'],
        ['Use it when', 'The PC is healthy and meets the requirements', 'The PC is being reassigned, is badly broken, or cannot upgrade in place'],
        ['Before you start', 'Back up anyway', 'Back up, then confirm the backup opens'],
      ] } },
      { p: 'An in-place upgrade cannot cross some lines. Going from 32-bit to 64-bit, or down an edition (Pro to Home), needs a clean install. Going up from Home to Pro needs only a new product key.' },
      { h5: 'Windows 11 Hardware Requirements' },
      { p: 'Windows 11 will not install unless the PC has both of these:' },
      { ul: [
        '**TPM 2.0** (Trusted Platform Module): a security chip that protects encryption keys. BitLocker uses it.',
        '**UEFI** firmware with **Secure Boot**: the modern replacement for the old BIOS. Secure Boot stops untrusted software from loading at start-up.',
      ] },
      { p: '**Missing, or only switched off?** Many PCs have TPM 2.0 or Secure Boot turned off in the UEFI settings. Have that checked before you tell a user the PC can’t move up.' },
      { p: 'It also needs a supported 64-bit processor, 4 GB of RAM and 64 GB of storage.' },
      { note: { title: 'On the Exam', text: 'CompTIA says “vendor life-cycle limitations: end-of-life (EOL)”. Microsoft says “end of support”. It is the same idea.' } },

      { h: 'Reading 5 · More Windows and Drive Symptoms', learn: [
        'Match five more Windows symptoms to the first thing you check',
        'Fix a clock that has drifted, and say why a few minutes matter',
        'Read the signs of a failing drive or RAID array, by sight and by sound',
      ] },
      { p: 'Lesson 5.2 gave you blue screens, slow machines and boot errors. These five finish the list the exam calls “common Windows OS issues.”' },
      { table: { caption: 'Five symptoms and your first move', head: ['Symptom', 'What the user sees', 'Check first', 'Tier 1 move'], rows: [
        ['Low memory warnings', '“Your computer is low on memory”, apps closing by themselves, a very busy disk', 'Task Manager › Performance › Memory, then Processes sorted by Memory. On a shared PC, the Users tab', 'Close or restart the app using the most. If it keeps coming back, update the app (it may be leaking memory) or request more RAM'],
        ['USB controller resource warnings', '“Not enough USB controller resources” when a device is plugged in', 'How many devices share one dock or hub', 'Unplug what isn’t needed, or move low-speed devices (keyboard, mouse) to USB 2.0 ports. Each controller can serve only so many devices'],
        ['System instability', 'Freezes, random restarts, a different error each time', 'Reliability Monitor: what changed on the day it started?', 'Roll back the driver or update that lines up, then use the repair ladder. Still unstable: run Windows Memory Diagnostic and escalate as possible hardware'],
        ['Services not starting', '“The service did not start”, or an app says its service isn’t running', 'Task Manager › Services, then Services (`services.msc`): Status and Startup type', 'Start it. If it should always run, set Startup type to Automatic. A service set to **Disabled** cannot start until you change that. Event Viewer › System says why a start failed'],
        ['Time drift', 'The clock is minutes off. Sign-in errors or website certificate warnings', 'Settings › Time & language › Date & time', 'Turn on Set time automatically and press Sync now. If Sync now fails, check that the Windows Time service is running'],
      ] } },
      { h5: 'Why a Few Minutes Matter' },
      { p: 'A PC keeps time by checking a server on the network. When its clock drifts more than about five minutes from the company’s servers, sign-in can fail and secure websites can show certificate warnings. So “my clock is wrong” is never just cosmetic.' },
      { p: 'On some company PCs, Set time automatically is grayed out, because the company’s servers control the time. Then check the Windows Time service. If it is running and the clock is still wrong, escalate.' },
      { p: 'A clock that jumps back to an old date every time the PC loses power is a different problem: the small battery on the motherboard. That one is hardware.' },
      { h5: 'You Already Know the Other Seven' },
      { p: 'Blue screen (BSOD), degraded performance, boot issues, frequent shutdowns, application crashes and no OS found (“No boot device found”) are in Lesson 5.2. The seventh is **slow profile load**: sign-in sits at “Welcome” for minutes. A very large profile, or a profile that loads over the network, is the usual cause (Lesson 5.1).' },
      { p: 'Drives usually warn you before they die. Hard disk drives (HDDs) have moving parts, so you can hear them fail. Solid-state drives (SSDs) have none, so you rely on lights, warnings and speed.' },
      { h5: 'Drive and RAID symptoms' },
      { table: { caption: 'What You Hear', head: ['Sign', 'What it means', 'Your move'], rows: [
        ['Grinding noises', 'Mechanical failure inside an HDD', 'Back up now if it still reads. The drive is replaced'],
        ['Clicking sounds', 'A steady, rhythmic click: the drive is failing or has failed. A soft click now and then is normal', 'The same: data first, then replacement'],
        ['Audible alarms', 'A beeping RAID controller, NAS or server is reporting a failed drive or array', 'Don’t silence it and walk away. Read the status and escalate'],
      ] } },
      { table: { caption: 'What You See', head: ['Sign', 'What it means', 'Your move'], rows: [
        ['LED status indicators', 'A drive-bay light that is amber or red, or dark when it should be lit, marks the failed drive', 'Note which bay. Don’t pull a drive. Escalate'],
        ['S.M.A.R.T. failure', 'The drive’s self-check predicts failure', 'Back up now. Replace it before it dies'],
        ['Bootable device not found', 'The PC can’t find a drive to start from', 'Lesson 5.2: cables seated, boot order'],
        ['Missing drives in the OS', 'The firmware sees the drive but File Explorer doesn’t', 'Disk Management: is it offline, not initialized, or missing a drive letter?'],
      ] } },
      { table: { caption: 'What Slows Down', head: ['Sign', 'What it means', 'Your move'], rows: [
        ['Extended read/write times', 'Opening and saving take far longer than they used to', 'Check S.M.A.R.T. and free space. On an HDD, heavy fragmentation'],
        ['Low IOPS', 'IOPS means input/output operations per second: how many reads and writes a drive handles. A low number means storage is the bottleneck', 'Task Manager › Performance › Disk at 100%. An aging HDD, or a RAID array that is rebuilding'],
      ] } },
      { table: { caption: 'What Is Lost', head: ['Sign', 'What it means', 'Your move'], rows: [
        ['Data loss or corruption', 'Files that won’t open, or that open damaged', 'Stop saving to the drive. Copy off the files that still open, then restore the rest from backup. Don’t run a `chkdsk` repair (`/f` or `/r`) on a drive that may be failing: it can lose more'],
        ['RAID failure', 'One or more drives in the array failed. The array may keep running “degraded”', 'Tier 2 replaces the drive and the array rebuilds'],
        ['Array missing', 'The RAID controller no longer shows the array at all', 'Stop. Escalate at once: a wrong step can destroy the data'],
      ] } },
      { p: '**RAID** joins several drives so they act as one (Module 4). Most RAID levels survive one failed drive. A degraded array still works, but the next failure can lose everything. That is why a light or an alarm is urgent even when “everything still works.”' },
      { p: 'The rule from Lesson 5.2 holds for every row: **data first.** The drive can be replaced. The data can’t.' },

      { h: 'Reading 8 · The Windows Command Line', learn: [
        'Move around folders and ask any command for help',
        'Make, copy and remove folders safely',
        'Pick the network command that answers a question',
        'Name the two disk commands that can erase a drive, and what to check first',
      ] },
      { p: 'A command does one job fast, and its output pastes straight into a ticket. Open Command Prompt (Lesson 5.1) for this lesson. PowerShell runs most of these commands too, but its `cd`, `dir`, `md` and `rmdir` are its own versions and don’t take the same switches. The **prompt** shows the folder you are in: `C:\\Users\\rmorgan>`.' },
      { table: { caption: 'Commands for finding your way', head: ['Command', 'What it does', 'Example'], rows: [
        ['`cd`', 'Changes folder. `cd ..` goes up one level', '`cd Documents`'],
        ['`dir`', 'Lists what is in the folder', '`dir`'],
        ['`[command] /?`', 'Shows a command’s help: what it does and its options, called switches', '`robocopy /?`'],
        ['`hostname`', 'Shows this PC’s name', '`hostname`'],
        ['`whoami`', 'Shows who is signed in', '`whoami`'],
        ['`winver`', 'Opens a window with the Windows version and edition', '`winver`'],
        ['`net user`', 'Lists the accounts on this PC. Add a name to see one account’s details', '`net user`'],
      ] } },
      { p: 'Start remote work with `hostname` and `whoami`. Ten seconds proves you are on the right PC, as the right person, before you change anything.' },
      { p: 'Never guess a switch. In Command Prompt, type `/?` after a command to see them.' },
      { table: { caption: 'Commands for folders and copies', head: ['Command', 'What it does', 'Care'], rows: [
        ['`md` (also `mkdir`)', 'Makes a folder: `md Old-Laptop`', 'None'],
        ['`rmdir` (also `rd`)', 'Removes a folder. By itself it removes only an **empty** folder', '`rmdir /s` deletes the folder and everything in it, with no Recycle Bin'],
        ['`robocopy`', '“Robust copy”: copies whole folder trees, picks up again after a network break and prints a summary', '`/E` includes subfolders, even empty ones. `/MIR` makes the destination match the source by **deleting** extra files there'],
      ] } },
      { p: 'The pattern is always `robocopy`, then the source, then the destination, then the switches:' },
      { p: '`robocopy H:\\Old-Laptop C:\\Users\\rmorgan\\Documents\\Old-Laptop /E`' },
      { h5: 'Read the Summary' },
      { p: 'robocopy ends with a table. Read two columns before you tell the user the copy is done.' },
      { table: { caption: 'robocopy summary', head: ['', 'Total', 'Copied', 'Skipped', 'Mismatch', 'FAILED', 'Extras'], rows: [
        ['Dirs', '14', '14', '0', '0', '0', '0'],
        ['Files', '212', '212', '0', '0', '0', '0'],
      ] } },
      { p: 'On a first copy, **Copied** matches **Total**. **FAILED** is 0. A number under FAILED means some files did not arrive. Find out why before anything is removed from the old place.' },
      { p: 'Each network command answers one question. Module 9 teaches how to read every line of the output. For now, learn which question each one answers.' },
      { table: { caption: 'Network commands', head: ['Command', 'The question it answers'], rows: [
        ['`ipconfig`', 'What are this PC’s IP address, gateway and DNS server? `ipconfig /all` shows everything'],
        ['`ping`', 'Can this PC reach that device, and how fast?'],
        ['`tracert`', 'Which stops, called hops, are on the way there, and where does it stop?'],
        ['`pathping`', 'Which hop is dropping data? It combines ping and tracert and measures loss at every hop. It takes a few minutes'],
        ['`nslookup`', 'Does this name turn into an IP address? It is a DNS test'],
        ['`netstat`', 'Which connections and ports are open on this PC right now?'],
        ['`net use`', 'Which network drives are mapped? It also maps one (`net use H: \\\\NS-FILE01\\Home\\rmorgan`) and removes one (`net use H: /delete`)'],
      ] } },
      { table: { caption: 'Disk and system commands', head: ['Command', 'What it does', 'Risk'], rows: [
        ['`chkdsk`', 'Checks a drive’s file system for errors. `/f` fixes them, and `/r` also looks for bad sectors (Lesson 5.2)', 'Low on a healthy drive. If the drive may be failing, copy the data off first. `/f` and `/r` may need a restart'],
        ['`sfc`', '`sfc /scannow` checks Windows’ files and repairs them (Lesson 5.2)', 'Low'],
        ['`gpupdate`', 'Fetches the newest Group Policy now, instead of waiting. `gpupdate /force` reapplies everything', 'Low'],
        ['`gpresult`', 'Shows which policies actually applied. `gpresult /r` gives a summary', 'None. It only shows'],
        ['`format`', 'Prepares a drive with a file system: `format E: /FS:exFAT`', '**It erases the drive**'],
        ['`diskpart`', 'A tool with its own prompt for disks and partitions. `list disk` and `list volume` only show', '**Its `clean` command erases a whole disk** with no warning'],
      ] } },
      { h5: 'Before Any Command That Erases' },
      { ol: [
        'Run `diskpart`, then `list volume`. Find the drive by its **size and label**, not by the letter you expect.',
        'Confirm the letter with the user or the ticket.',
        'Only then run the command. Never on `C:`.',
      ] },
      { p: 'At Northstar, Tier 1 formats removable drives only. Drives inside a PC belong to Tier 2.' },

      { h: 'Reading 9 · macOS at the Help Desk', learn: [
        'Install and remove a Mac app, and name the three file types',
        'Find a setting in System Settings, and say what a company can restrict',
        'Name the Mac features users ask about',
        'Use Force Quit, Disk Utility and FileVault, and list four habits that protect a Mac',
      ] },
      { p: 'Lesson 5.1 matched three Mac tools to Windows tools. This lesson covers what Mac users call the desk about. A Mac has no Start menu and no `C:` drive. Apps live in one folder, and the **Finder** is the Mac’s File Explorer.' },
      { table: { caption: 'Three file types', head: ['File', 'What it is', 'What you do'], rows: [
        ['`.app`', 'The app itself. It looks like one icon but is a folder of files in disguise', 'Double-click to run it. It belongs in the Applications folder'],
        ['`.dmg`', 'A disk image: a download that opens like a small drive', 'Open it, drag the `.app` into Applications, then eject the image'],
        ['`.pkg`', 'An installer package, like a Windows setup program', 'Open it and follow the steps. It may ask for an administrator password'],
      ] } },
      { ul: [
        '**App Store:** Apple’s store. One click installs, and updates arrive through the store. A company can use it to hand out approved apps.',
        '**Uninstall:** drag the app from Applications to the Trash, then empty the Trash. On macOS 15 and earlier, an App Store app can also be removed from Launchpad (macOS 26 replaced Launchpad with an app called Apps). A large app that came as a `.pkg` may bring its own uninstaller: use it.',
      ] },
      { table: { caption: 'System folders', head: ['Folder', 'Holds'], rows: [
        ['`/Applications`', 'Apps for everyone who uses the Mac'],
        ['`/Users`', 'One home folder per person, such as `/Users/gkim`. It is the Mac’s `C:\\Users`'],
        ['`/Library`', 'Settings and support files shared by all users'],
        ['`/System`', 'macOS itself. Protected: nobody edits it'],
        ['`/Users/Library`', 'Each person’s own Library, inside their home folder (`/Users/gkim/Library`). It holds that person’s app settings and is hidden by default, like `AppData`'],
      ] } },
      { note: { title: 'On the Exam', text: 'CompTIA writes “/Users/Library”. On a Mac the path is `/Users/`, then the person’s name, then `/Library`.' } },
      { p: 'A Mac’s settings live in one app. Click the Apple menu at the top left, then System Settings.' },
      { table: { caption: 'System Settings panes', head: ['Pane', 'Tickets it solves'], rows: [
        ['Displays', 'Resolution, arranging a second monitor, mirroring'],
        ['Network', 'Wi-Fi, Ethernet, VPN and DNS'],
        ['Printers & Scanners', 'Add or remove a printer or scanner. Open its queue'],
        ['Privacy & Security', 'Which apps may use the camera, microphone, files and screen recording. FileVault is turned on here too'],
        ['Accessibility', 'Zoom, larger text, VoiceOver (the screen reader), captions'],
        ['Time Machine', 'Choose the backup drive and see the last backup. It is under General'],
      ] } },
      { h5: 'Apple ID and Corporate Restrictions' },
      { p: 'An **Apple ID** is the account that signs a person in to the App Store and iCloud. On a company Mac, the company enrolls the Mac in **mobile device management (MDM)** and can restrict it: block the App Store, block personal iCloud, force encryption and updates.' },
      { p: 'When a user says “it won’t let me install this” or “that setting is grayed out,” a restriction is the usual cause. That is by design. It is not a fault. Check the policy before you look for a fix.' },
      { note: { title: 'On the Exam', text: 'CompTIA says “System Preferences”. Since macOS 13, Apple calls it **System Settings**. Apple now calls an Apple ID an **Apple Account**. The exam lists Networks, Printers and Scanners as separate items; the panes are named Network and Printers & Scanners.' } },
      { h5: 'Features Mac users ask about' },
      { table: { caption: 'Finding Things', head: ['Feature', 'What it is', 'The ticket'], rows: [
        ['Finder', 'The file manager. It is always running', '“Where did my download go?”'],
        ['Dock', 'The row of app icons at the edge of the screen', '“My app’s icon disappeared”'],
        ['Spotlight', 'Search for anything: Command + Space', 'The fastest way to open an app or a setting'],
      ] } },
      { table: { caption: 'Windows and Desktops', head: ['Feature', 'What it is', 'The ticket'], rows: [
        ['Mission Control', 'Shows every open window at once', '“I lost a window”'],
        ['Multiple desktops', 'Extra desktops, called Spaces, made in Mission Control', '“My windows vanished” (they are on another desktop)'],
        ['Gestures', 'Trackpad swipes and pinches', '“It keeps switching screens when I scroll”'],
      ] } },
      { table: { caption: 'Accounts and Devices', head: ['Feature', 'What it is', 'The ticket'], rows: [
        ['Keychain', 'Stores passwords and certificates, unlocked by the login password', '“It keeps asking for a keychain password”'],
        ['iCloud', 'Apple’s cloud: **iCloud Drive** for files, **iMessage** for texts, **FaceTime** for calls', '“My personal texts show up on my work Mac”'],
        ['Continuity', 'Apple devices working together: copy on a phone and paste on a Mac, or start an email on one and finish on the other', '“Something pasted that I didn’t copy here”'],
      ] } },
      { h5: 'The Keychain Ticket' },
      { p: 'When a password is changed from outside the Mac, as in a company reset, the **login keychain** can still be locked with the old password. The Mac then asks for “the keychain password” again and again.' },
      { ul: [
        'If the user remembers the old password: open Keychain Access (find it with Spotlight) and change the login keychain’s password to the new one.',
        'If they don’t: a new keychain must be made, and the passwords saved in the old one are lost. Check the KB article before you go that way.',
      ] },
      { table: { caption: 'Four Mac tools', head: ['Tool', 'What it does', 'Windows match'], rows: [
        ['Force Quit', 'Closes a frozen app: Option + Command + Esc, or Apple menu › Force Quit', 'End task in Task Manager'],
        ['Disk Utility', 'Checks and repairs a disk with First Aid. Erases and partitions drives', 'Disk Management and `chkdsk`'],
        ['FileVault', 'Encrypts the whole startup disk. A recovery key unlocks it if the password is lost', 'BitLocker'],
        ['Terminal', 'The Mac’s command line. Many Linux commands work in it (Lesson 5.10)', 'Command Prompt'],
      ] } },
      { p: 'FileVault follows BitLocker’s rule: a recovery key is released only after you verify the caller (KB-0024).' },
      { h5: 'Four Habits That Protect a Mac' },
      { ul: [
        '**Backups:** Time Machine copies the Mac to another drive every hour. It keeps older versions, so one deleted file can be brought back.',
        '**Antivirus:** Macs get malware too. macOS has built-in protection, and the company adds its own. Leave both running.',
        '**Updates and patches:** System Settings › General › Software Update.',
        '**Rapid Security Response (RSR):** a small security fix Apple can send between full updates, so an urgent hole is closed in days. It installs quickly and can be removed if it causes a problem.',
      ] },
      { note: { title: 'On the Exam', text: 'CompTIA says “Rapid Security Response (RSR)”. Starting with macOS 26.1, Apple calls the same idea **Background Security Improvements**. Learn the exam’s name.' } },

      { h: 'Reading 10 · Linux at the Help Desk', learn: [
        'Pick the Linux command that looks, reads or searches',
        'Read a permission line, and tell `su` from `sudo`',
        'Name the three parts that start Linux, and check space, processes and packages',
        'Match five configuration files to what they hold',
      ] },
      { p: 'Linux runs servers, kiosks and developer PCs. Much of the work happens in a **terminal**, the Linux command line. Tier 1 mostly looks and reports.' },
      { p: 'Three things differ from Windows. Folders use a forward slash (`/home/gkim`). There are no drive letters: everything hangs off `/`, called root. And names are case-sensitive: `Notes.txt` and `notes.txt` are two different files.' },
      { table: { caption: 'Commands for looking and reading', head: ['Command', 'What it does', 'Windows cousin'], rows: [
        ['`pwd`', 'Prints the folder you are in (“print working directory”)', 'The prompt itself'],
        ['`ls`', 'Lists files. `ls -l` adds permissions, owner and size', '`dir`'],
        ['`find`', 'Searches for files by name, size or date: `find /home -name "*.log"`', 'Search in File Explorer'],
        ['`cat`', 'Prints a file’s contents on the screen', '`type`'],
        ['`grep`', 'Finds the lines that contain a word: `grep error app.log`', '`findstr`'],
        ['`man`', 'Opens the manual for a command: `man ls`. Press q to leave', '`/?`'],
        ['`nano`', 'A simple text editor in the terminal. Ctrl + O saves, Ctrl + X exits', 'Notepad'],
      ] } },
      { table: { caption: 'Commands for files and permissions', head: ['Command', 'What it does', 'Care'], rows: [
        ['`cp`', 'Copies a file', 'It overwrites a file of the same name without asking'],
        ['`mv`', 'Moves a file, or renames it', 'The same'],
        ['`rm`', 'Deletes a file. `rm -r` deletes a folder and everything in it', '**No Recycle Bin.** Gone is gone'],
        ['`chmod`', 'Changes a file’s permissions', 'Needs to be the owner or root'],
        ['`chown`', 'Changes a file’s owner', 'Needs root'],
      ] } },
      { h5: 'Read a Permission Line' },
      { p: '`ls -l` shows a line like this:' },
      { p: '`-rwxr-xr-- 1 gkim hr 2048 Aug 19 09:14 report.sh`' },
      { p: 'After the first character come three groups of three: the **owner** (`rwx`), the **group** (`r-x`) and **everyone else** (`r--`). `r` is read, `w` is write and `x` is run. A dash means “not allowed.” Here the owner `gkim` can do all three, the group `hr` can read and run, and everyone else can only read.' },
      { p: '`chmod` also takes numbers. Read is 4, write is 2, run is 1. Add them for each group. `rwxr-xr--` is 7, 5, 4: `chmod 754 report.sh`.' },
      { h5: 'Root, su and sudo' },
      { ul: [
        '**root** is the all-powerful account. It is like Administrator, with no safety net.',
        '`su` switches you to another user, by default root, and you stay there. It asks for **that account’s** password.',
        '`sudo` runs **one** command as root and asks for **your** password. Only people on an approved list may use it, and each use is logged.',
      ] },
      { p: '`sudo` is preferred: one command, on the record. If `sudo` answers that you are “not in the sudoers file,” you are not approved on that machine. Stop and escalate. Don’t look for a way around it.' },
      { h5: 'How Linux Starts' },
      { p: 'Three parts, in order:' },
      { ol: [
        '**Bootloader** (usually GRUB): the small program the firmware starts. It finds the kernel and loads it.',
        '**Kernel:** the core of the OS. It controls memory, the processor and devices.',
        '**systemd:** the first program the kernel starts. It starts every service and keeps them running. `systemctl status sshd` asks systemd how one service is doing.',
      ] },
      { table: { caption: 'Commands for the system', head: ['Command', 'The question it answers'], rows: [
        ['`ps`', 'What is running right now? It is a snapshot'],
        ['`top`', 'What is using the processor and memory, updated live? Press q to quit'],
        ['`df`', 'How full is each disk? `df -h` shows sizes in GB'],
        ['`du`', 'How big is this folder? `du -sh /var/log`'],
        ['`mount`', 'Attaches a file system (a disk, a USB drive) to a folder so it can be used. By itself, it lists what is attached'],
        ['`fsck`', 'Checks and repairs a file system, like `chkdsk`. Only on a file system that is **not mounted**'],
      ] } },
      { p: 'A way to remember two of them: `df` is **d**isk **f**ree, and `du` is **d**isk **u**sage.' },
      { h5: 'Installing Software' },
      { p: 'Linux installs software as **packages** from the distribution’s trusted online stores, called repositories. The command depends on the family:' },
      { ul: [
        '`apt`: Debian and Ubuntu. `sudo apt update`, then `sudo apt install` and the package’s name.',
        '`dnf`: Fedora and Red Hat. `sudo dnf install` and the package’s name.',
      ] },
      { table: { caption: 'Network commands', head: ['Command', 'The question it answers', 'Windows cousin'], rows: [
        ['`ip`', 'What are this PC’s addresses? `ip a`', '`ipconfig`'],
        ['`ping`', 'Can I reach that device? It runs until you press Ctrl + C', '`ping`'],
        ['`traceroute`', 'Which hops are on the way?', '`tracert`'],
        ['`dig`', 'What does DNS say about this name?', '`nslookup`'],
        ['`curl`', 'Does this web address answer? It fetches a page or file from the terminal', '`curl`'],
      ] } },
      { p: 'Linux keeps its settings in plain text files, most of them in `/etc`. Five to know:' },
      { table: { caption: 'Configuration files', head: ['File', 'Holds', 'Remember'], rows: [
        ['`/etc/passwd`', 'The list of user accounts', 'Despite the name, **no passwords**. Anyone can read it'],
        ['`/etc/shadow`', 'The passwords, scrambled (hashed)', 'Only root can read it'],
        ['`/etc/hosts`', 'Names matched to IP addresses by hand', 'It is checked **before** DNS, so a wrong line here beats the DNS server'],
        ['`/etc/fstab`', 'Which file systems mount at start-up', 'A wrong line can stop the PC from starting'],
        ['`/etc/resolv.conf`', 'Which DNS servers this PC asks', 'The first place to look when names don’t resolve. On Ubuntu it often shows only `127.0.0.53`, a helper on the same PC: `resolvectl status` shows the real DNS servers'],
      ] } },
      { p: 'Tier 1 reads these files with `cat`. Changing one needs `sudo` and a KB article.' },
    ],
    comingUp: 'Repair the slow desk PC in the guided lab (Lab 5.14), then work the practice tickets (Lab 5.15).',
  },
];

/* ------------------------------------------------------------ Diagrams */

/* Each diagram is drawn as inline SVG from the data below: a wide layout and
 * a narrow (phone) one, switched by a container query in the stylesheet. The
 * look comes from the its01-dg-* classes and follows the page's theme
 * variables. Text is laid out at the engine's sizes (HdeskLearn.DG), which its
 * stylesheet sets: 16 px at 1,280 px wide, and 16 px or more on a phone. */
const ITS03_DIAGRAMS = {
  profile: {
    title: 'Account or profile? One is the sign-in, the other is your stuff',
    caption: 'An account problem stops the sign-in. A profile problem lets you in, but your desktop and settings are gone.',
    cards: [
      { title: 'Account', lines: ['The sign-in: username and password', 'Kept by the company directory', 'Problem looks like: can’t sign in, locked out, wrong password'] },
      { title: 'Profile', lines: ['C:\\Users\\name: desktop, documents, settings', 'Kept on the computer', 'Problem looks like: signs in fine, but the desktop is empty and settings are reset'] },
    ],
    strip: 'The message “You’ve been signed in with a temporary profile” = a profile problem. The files are usually still there.',
  },
  ladder: {
    title: 'The repair ladder: start on the lowest rung',
    caption: 'Try the lightest fix that fits the evidence. Never jump to the top.',
    steps: [
      { title: 'Restart' },
      { title: 'Safe Mode', text: 'minimal drivers: is a driver or app the cause?' },
      { title: 'DISM, then SFC', text: 'repair Windows’ own files' },
      { title: 'chkdsk', text: 'check the file system' },
      { title: 'System Restore', text: 'rolls back system files, drivers and settings, not personal files' },
      { title: 'Startup Repair' },
      { title: 'Reset this PC (keep my files)' },
    ],
    tier2: 'Tier 2 decides',
    checksTitle: '“Everything is slow”: check in this order',
    checks: [
      '1 Task Manager: what’s busy now?',
      '2 Startup apps',
      '3 Free disk space (under about 10% is a cause)',
      '4 Updates and pending restarts',
      '5 Malware scan',
      '6 Hardware signs',
    ],
  },
  bitlocker: {
    title: 'Releasing a BitLocker recovery key: four steps, every time',
    caption: 'Verify first, match the Key ID, read the key aloud, and note the release.',
    steps: [
      { num: '1', title: 'Verify the caller (KB-0024)' },
      { num: '2', title: 'Match the Key ID on their screen to the stored key' },
      { num: '3', title: 'Read the 48-digit key aloud, in groups' },
      { num: '4', title: 'Note the release so the key is rotated' },
    ],
    strip: 'Never by email or chat · Never before verifying · Never a key whose ID doesn’t match',
  },
};

// Every word a diagram shows, in reading order: the screen-reader description.
function its03DiagramWords(key) {
  const d = ITS03_DIAGRAMS[key];
  if (key === 'profile') {
    const cards = d.cards.map((c) => `${c.title}: ${c.lines.join('; ')}`).join('. ');
    return `Two cards side by side. ${cards}. Under both: ${d.strip}`;
  }
  if (key === 'ladder') {
    const steps = d.steps.map((s, i) => `${i + 1}, ${s.title}${s.text ? ` (${s.text})` : ''}${i === d.steps.length - 1 ? `, marked ${d.tier2}` : ''}`).join('. Then ');
    return `Seven steps in order, from the lowest rung to the highest, with arrows between them. ${steps}. Beside the ladder, six checks. ${d.checksTitle}: ${d.checks.join('; ')}.`;
  }
  const steps = d.steps.map((s) => `${s.num}: ${s.title}`).join('. Then ');
  return `Four boxes with arrows between them. ${steps}. Under all four, in a red outline: ${d.strip}.`;
}

// The engine's text sizes, by layout (HdeskLearn.DG), and its line wrap.
const ITS03_DG = HdeskLearn.DG;
const its03Wrap = HdeskLearn.svg.wrap;

// One box's wrapped lines: [{ text, cls, dx, dy }], laid out for width w at
// the layout's sizes g. With box.bullets, each item in box.lines starts with a
// bullet and gets a little space above it.
function its03BoxLines(box, w, g) {
  const inner = w - g.pad * 2;
  const titleMax = Math.max(8, Math.floor(inner / (g.title * g.charW)));
  const textMax = Math.max(8, Math.floor(inner / (g.text * g.charW)));
  const indent = Math.round(2 * g.text * g.charW);
  const out = [];
  let dy = 0;
  const push = (text, cls, dx = 0) => { out.push({ text, cls, dx, dy }); dy += g.lh; };
  its03Wrap(box.title || '', titleMax).forEach((text) => push(text, 'its01-dg-title'));
  if (box.sub) its03Wrap(box.sub, textMax).forEach((text) => push(text, 'its01-dg-sub'));
  (box.lines || []).forEach((item, i) => {
    if (box.bullets) {
      if (i || out.length) dy += 6;
      its03Wrap(item, textMax - 3).forEach((text, j) => push(j ? text : `• ${text}`, 'its01-dg-text', j ? indent : 0));
    } else {
      its03Wrap(item, textMax).forEach((text) => push(text, 'its01-dg-text'));
    }
  });
  if (box.text) its03Wrap(box.text, textMax).forEach((text) => push(text, 'its01-dg-text'));
  return out;
}
function its03BoxHeight(box, w, g) {
  const lines = its03BoxLines(box, w, g);
  const used = lines.length ? lines[lines.length - 1].dy + g.lh : 0;
  return g.pad * 2 + used + 4;
}
function its03Box(box, x, y, w, h, g) {
  // warn = the red outline; tier2 = the different colour for the top rung.
  const cls = box.warn ? ' its03-dg-warn' : (box.tier2 ? ' its03-dg-tier2' : (box.hl ? ' its01-dg-hl' : ''));
  const text = its03BoxLines(box, w, g).map((line) => `<text class="${line.cls}" x="${x + g.pad + line.dx}" y="${y + g.pad + g.title - 1 + line.dy}">${esc(line.text)}</text>`).join('');
  return `<rect class="its01-dg-box${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="10"/>${text}`;
}
const its03Arrow = HdeskLearn.svg.arrow;
const its03Markers = HdeskLearn.svg.markers;
function its03Svg(key, layout, width, height, body) {
  return HdeskLearn.svg.frame(ITS03_DIAGRAMS[key].title, `its03-dg-${key}-desc`, layout, width, height, body);
}
// A numbered circle, centred on cx, cy.
function its03Badge(letter, cx, cy) {
  return `<circle class="its01-dg-num" cx="${cx}" cy="${cy}" r="14"/><text class="its01-dg-num-text" x="${cx}" y="${cy + 5}" text-anchor="middle">${esc(letter)}</text>`;
}
// The strip under a diagram: one full-width highlighted box (warn: red outline).
function its03Strip(text, y, width, warn, g) {
  const box = warn ? { text, warn: true } : { text, hl: true };
  const h = its03BoxHeight(box, width, g);
  return { svg: its03Box(box, 0, y, width, h, g), h };
}

function its03BitlockerSvg(layout) {
  const d = ITS03_DIAGRAMS.bitlocker;
  const g = ITS03_DG[layout];
  const id = `its03-dg-bitlocker-${layout}-arrow`;
  let body = its03Markers(id);

  if (layout === 'wide') {
    const w = 168, gap = 32, width = 4 * w + 3 * gap;
    const top = 34;
    const h = Math.max(...d.steps.map((s) => its03BoxHeight(s, w, g)));
    d.steps.forEach((s, i) => {
      const x = i * (w + gap);
      body += its03Badge(s.num, x + w / 2, 15);
      body += its03Box(s, x, top, w, h, g);
      if (i) body += its03Arrow(x - gap + 4, top + h / 2, x - 4, top + h / 2, id);
    });
    const strip = its03Strip(d.strip, top + h + 18, width, true, g);
    body += strip.svg;
    return its03Svg('bitlocker', layout, width, top + h + 18 + strip.h + 4, body);
  }

  const width = 320, x = 10, w = 300, gap = 28;
  let y = 4;
  d.steps.forEach((s, i) => {
    if (i) { body += its03Arrow(x + w / 2, y + 3, x + w / 2, y + gap - 3, id); y += gap; }
    body += its03Badge(s.num, x + w / 2, y + 15);
    y += 34;
    const h = its03BoxHeight(s, w, g);
    body += its03Box(s, x, y, w, h, g);
    y += h;
  });
  y += 18;
  const strip = its03Strip(d.strip, y, w, true, g);
  body += `<g transform="translate(${x} 0)">${strip.svg}</g>`;
  return its03Svg('bitlocker', layout, width, y + strip.h + 4, body);
}

function its03ProfileSvg(layout) {
  const d = ITS03_DIAGRAMS.profile;
  const g = ITS03_DG[layout];
  let body = '';
  const cards = d.cards.map((c) => ({ ...c, bullets: true }));

  if (layout === 'wide') {
    const cw = 368, gap = 24, width = 2 * cw + gap;
    const h = Math.max(...cards.map((c) => its03BoxHeight(c, cw, g)));
    cards.forEach((c, i) => { body += its03Box(c, i * (cw + gap), 4, cw, h, g); });
    const strip = its03Strip(d.strip, 4 + h + 18, width, false, g);
    body += strip.svg;
    return its03Svg('profile', layout, width, 4 + h + 18 + strip.h + 4, body);
  }

  const width = 320, x = 10, w = 300;
  let y = 4;
  cards.forEach((c) => {
    const h = its03BoxHeight(c, w, g);
    body += its03Box(c, x, y, w, h, g);
    y += h + 14;
  });
  y += 4;
  const strip = its03Strip(d.strip, y, w, false, g);
  body += `<g transform="translate(${x} 0)">${strip.svg}</g>`;
  return its03Svg('profile', layout, width, y + strip.h + 4, body);
}

// Wide: the rungs rise from the bottom (Restart) to the top (Reset this PC),
// with the six checks beside them. Narrow: one column, Restart first.
function its03LadderSvg(layout) {
  const d = ITS03_DIAGRAMS.ladder;
  const g = ITS03_DG[layout];
  const id = `its03-dg-ladder-${layout}-arrow`;
  const last = d.steps.length - 1;
  const steps = d.steps.map((s, i) => ({ ...s, tier2: i === last }));
  const checks = d.checks.map((text) => ({ text }));
  const heading = (text, x, y) => `<text class="its01-dg-title" x="${x}" y="${y}">${esc(text)}</text>`;
  const fit = (room) => Math.floor(room / (g.title * g.charW));
  const tier2 = (x, y) => `<text class="its01-dg-label its03-dg-tier2-label" x="${x}" y="${y}">${esc(d.tier2)}</text>`;
  let body = its03Markers(id);

  if (layout === 'wide') {
    const lw = 380, colGap = 40, cw = 340, gap = 26, width = lw + colGap + cw;
    body += tier2(g.pad, g.llh - 4);
    let y = g.llh + 6;
    // Top rung first, so each arrow points up to the rung above it.
    for (let i = last; i >= 0; i -= 1) {
      if (i < last) { body += its03Arrow(lw / 2, y + gap - 3, lw / 2, y + 3, id); y += gap; }
      const h = its03BoxHeight(steps[i], lw, g);
      body += its03Box(steps[i], 0, y, lw, h, g);
      y += h;
    }
    const x0 = lw + colGap;
    const titleLines = its03Wrap(d.checksTitle, fit(cw));
    titleLines.forEach((line, i) => { body += heading(line, x0, g.title + i * g.lh); });
    let cy = g.title + (titleLines.length - 1) * g.lh + 12;
    checks.forEach((c) => {
      const h = its03BoxHeight(c, cw, g);
      body += its03Box(c, x0, cy, cw, h, g);
      cy += h + 10;
    });
    return its03Svg('ladder', layout, width, Math.max(y, cy - 10) + 4, body);
  }

  const width = 320, x = 10, w = 300, gap = 26;
  let y = 4;
  steps.forEach((s, i) => {
    if (i) { body += its03Arrow(x + w / 2, y + 3, x + w / 2, y + gap - 3, id); y += gap; }
    if (i === last) { body += tier2(x + g.pad, y + g.llh - 4); y += g.llh + 4; }
    const h = its03BoxHeight(s, w, g);
    body += its03Box(s, x, y, w, h, g);
    y += h;
  });
  y += 24;
  const titleLines = its03Wrap(d.checksTitle, fit(w - g.pad));
  titleLines.forEach((line, i) => { body += heading(line, x + g.pad, y + i * g.lh); });
  y += (titleLines.length - 1) * g.lh + 12;
  checks.forEach((c) => {
    const h = its03BoxHeight(c, w, g);
    body += its03Box(c, x, y, w, h, g);
    y += h + 10;
  });
  return its03Svg('ladder', layout, width, y, body);
}

const ITS03_DIAGRAM_DRAW = { profile: its03ProfileSvg, ladder: its03LadderSvg, bitlocker: its03BitlockerSvg };

/* ------------------------------------------------------ Knowledge check */

/* Step 5.11, a screen of its own (drawn by the engine). An A+ Core 1 check
 * (objectives 5.1 and 5.2) plus one question on Lessons 5.1 and 5.3. The
 * student answers all five with no right/wrong feedback, submits, then sees
 * every result at once: a right answer shows its why line, a wrong answer its
 * ifWrong line, which never names or hints at the right answer. ifWrong has
 * null on the right answer. Picks are saved by position, so a new question
 * only ever goes at the end. */
const ITS03_CHECK = {
  title: 'Knowledge Check',
  questions: [
    { q: 'A PC shows a blue screen whose stop code names a .sys file right after a new device was installed. What should the technician do first?',
      choices: ['Replace the RAM', 'Roll back or update that device’s driver', 'Reinstall Windows', 'Replace the motherboard'], answer: 1,
      why: 'The stop code names a driver file, and the crashes began right after that device was installed, so the newest change is the first suspect. Ask what changed (Lesson 5.2).',
      ifWrong: ['Bad memory can cause blue screens, but nothing in this question points at memory.', null, 'Reinstalling Windows is the top of the repair ladder, not the first rung.', 'That is a costly first step, and nothing here points at the motherboard.'] },
    { q: 'A desktop displays “No boot device found” after it was moved. What should be checked first?',
      choices: ['The monitor cable', 'Windows Update', 'The drive’s cables and the BIOS/UEFI boot order', 'The RAM speed'], answer: 2,
      why: 'The message means the PC can’t find a drive to start from. A move can loosen a drive cable, and the boot order may point at the wrong device (Lesson 5.2).',
      ifWrong: ['The monitor is showing you the message, so it works.', 'Windows hasn’t started, so Windows Update can’t be reached yet.', null, 'Memory speed has nothing to do with this message.'] },
    { q: 'A user hears clicking from their laptop’s hard drive and gets S.M.A.R.T. warnings. What should be done first?',
      choices: ['Back up the data immediately', 'Defragment the drive', 'Reinstall the OS', 'Increase virtual memory'], answer: 0,
      why: 'Clicking and S.M.A.R.T. warnings mean the drive is failing, and the data is what can’t be replaced. Save it first, then deal with the drive (Lesson 5.2).',
      ifWrong: [null, 'Defragmenting makes a failing drive work harder.', 'Reinstalling writes heavily to a drive that is already failing.', 'Virtual memory is about running out of RAM, not drive health.'] },
    { q: 'A PC restarts at random under heavy load, and its fans are very loud. What is the most likely cause?',
      choices: ['A corrupt user profile', 'A wrong printer driver', 'A DNS failure', 'Overheating from dust or failed cooling'], answer: 3,
      why: 'Restarts under load with the fans at full speed point at heat. Check the vents and look for Event ID 41 (Lesson 5.2).',
      ifWrong: ['A corrupt profile changes the desktop and settings after sign-in; it doesn’t restart the PC.', 'A printer driver affects printing only.', 'A DNS failure stops names from resolving; the PC stays on.', null] },
    { q: 'Elodie’s laptop stops at a BitLocker recovery screen. She asks you to reset her password so she can get in. What do you do?',
      choices: ['Reset her password, then have her type the new one on that screen', 'Repair her Windows profile so that the screen stops asking her', 'Verify her, match the Key ID, then read her the recovery key', 'Reset the PC and keep her files so that the screen goes away'], answer: 2,
      why: 'A password belongs to the account and is used at sign-in. This screen asks for the drive’s recovery key, which you release only after both checks (Lessons 5.1 and 5.3).',
      ifWrong: ['A password belongs to the sign-in, and this laptop has not reached the sign-in.', 'The profile holds files and settings. It has nothing to do with this screen.', null, 'Resetting the PC is a Tier 2 decision, and a heavy step for a locked screen.'] },
  ],
};

/* -------------------------------------------------------------- A+ Checks */

/* Steps 5.12 and 5.13 (2026-12-27): 12 exam-style questions each, four choices,
 * pass at 70%. Each has its own saved flag, so a student who passed the
 * Knowledge Check before these steps existed still has them to do. */
const ITS03_APLUS_WINDOWS = {
  title: 'A+ Check: Windows',
  questions: [
    { q: 'A PC is slow only while a nightly sync runs. You need to record its processor and disk activity over several days to prove it. Which tool do you use?', choices: ['Performance Monitor', 'Task Manager', 'System Information', 'Disk Cleanup'], answer: 0,
      why: 'It records counters over time.',
      ifWrong: [null, 'It shows what is happening now and keeps no days of history.', 'It is a fixed summary of the PC.', 'It removes temporary files.'] },
    { q: 'A website shows a certificate error on one PC only. You want to see whether an expired certificate is stored for that user. Which snap-in do you open?', choices: ['`lusrmgr.msc`', '`certmgr.msc`', '`taskschd.msc`', '`diskmgmt.msc`'], answer: 1,
      why: 'It shows the certificates stored for the user.',
      ifWrong: ['That one lists local accounts and groups.', null, 'That one runs jobs on a timetable.', 'That one manages drives and partitions.'] },
    { q: 'To rule out a third-party service, a technician wants Windows to load only basic services on the next start, then go back to normal. Which tool sets that?', choices: ['Registry Editor', 'Resource Monitor', 'System Configuration', 'Group Policy Editor'], answer: 2,
      why: 'Its General tab offers Diagnostic and Selective startup.',
      ifWrong: ['Hand edits there are risky and not meant for this.', 'It shows activity. It does not change how Windows starts.', null, 'It sets policy, not the startup mode for one test.'] },
    { q: 'A 40 GB project folder must be copied to a file server over a link that drops now and then. Which command fits best?', choices: ['`robocopy`', '`md`', '`net use`', '`format`'], answer: 0,
      why: 'It picks up again after a break and reports what failed.',
      ifWrong: [null, 'That only makes a folder.', 'That maps a drive. It copies nothing.', 'That erases a drive.'] },
    { q: 'A user says an app “can’t connect.” You want to see whether the PC has an open connection to the server’s port. Which command shows that?', choices: ['`hostname`', '`gpresult`', '`chkdsk`', '`netstat`'], answer: 3,
      why: 'It lists the PC’s open connections and ports.',
      ifWrong: ['That shows only the PC’s name.', 'That reports applied policies.', 'That checks a drive.', null] },
    { q: 'After a power cut, the D: data drive shows file errors. Which command checks that drive’s file system and fixes what it finds?', choices: ['`sfc /scannow`', '`chkdsk D: /f`', '`format D:`', '`gpupdate /force`'], answer: 1,
      why: 'It checks the file system and fixes errors.',
      ifWrong: ['That repairs Windows’ files, not a data drive’s file system.', null, 'That erases the drive.', 'That reapplies policy.'] },
    { q: 'A user wants calls to ring in her headset while music keeps playing on the speakers. In which Control Panel applet is the default device for calls set?', choices: ['Devices and Printers', 'Indexing Options', 'Sound', 'Mail'], answer: 2,
      why: 'It sets the default device and the default communication device.',
      ifWrong: ['It lists devices and sets the default printer.', 'It controls what search indexes.', null, 'It manages Outlook’s profiles.'] },
    { q: 'An approved app was just installed and cannot receive connections on the office network. Where do you allow it through?', choices: ['Windows Defender Firewall', 'Internet Options', 'Network and Sharing Center', 'Programs and Features'], answer: 0,
      why: '“Allow an app” lets it through for each kind of network.',
      ifWrong: [null, 'That holds web and proxy settings.', 'That shows the network and sharing settings, not app rules.', 'That installs, changes and removes programs.'] },
    { q: 'A technician must turn on an optional Windows feature and also repair a damaged desktop program. Which Control Panel applet does both?', choices: ['Administrative Tools', 'System', 'User Accounts', 'Programs and Features'], answer: 3,
      why: 'It repairs programs and turns Windows features on or off.',
      ifWrong: ['That is a folder of admin consoles.', 'That shows the PC’s name, edition and RAM.', 'That manages local accounts.', null] },
    { q: 'After adding a fourth device to her dock, a user sees “Not enough USB controller resources.” What do you try first?', choices: ['Move the keyboard and mouse to USB 2.0 ports', 'Reinstall Windows', 'Replace the hard drive', 'Turn on Safe boot'], answer: 0,
      why: 'That frees room on the busy controller.',
      ifWrong: [null, 'Far too heavy for a message about one controller.', 'Storage has nothing to do with this message.', 'That changes how Windows starts and frees nothing.'] },
    { q: 'A PC freezes and restarts at random, with a different error each time. It began the day after a driver update. What is the best first step?', choices: ['Format the drive', 'Check Reliability Monitor and roll back that driver', 'Replace the power supply', 'Clear the browser cache'], answer: 1,
      why: 'The timing points at the update.',
      ifWrong: ['That erases everything before the cause is known.', null, 'Nothing yet points at power.', 'A cache does not restart a PC.'] },
    { q: 'A RAID array that can survive one failed drive shows a failed drive, and users notice nothing wrong. What is its state?', choices: ['Offline, with the data gone', 'Healthy, with nothing to do', 'Degraded: one more failure can lose the data', 'Rebuilt, so the alarm can be ignored'], answer: 2,
      why: 'It still works, with no safety margin left.',
      ifWrong: ['Users are still working, so it is not offline.', 'A failed drive is never “nothing to do.”', null, 'A rebuild happens only after the drive is replaced.'] },
  ],
};
const ITS03_APLUS_OS = {
  title: 'A+ Check: Operating Systems',
  questions: [
    { q: 'A kiosk maker needs a free operating system it may change and install on low-cost PCs with no license fees. Which one fits?', choices: ['Linux', 'macOS', 'iPadOS', 'Windows 11 Enterprise'], answer: 0,
      why: 'It is free and open source.',
      ifWrong: [null, 'It runs only on Apple’s computers.', 'It runs only on the iPad.', 'It needs a paid volume license.'] },
    { q: 'A Windows file server needs a file system built to find and repair damaged data on very large storage. Which one is made for that?', choices: ['FAT32', 'exFAT', 'ReFS', 'APFS'], answer: 2,
      why: 'It is built to detect and repair data corruption.',
      ifWrong: ['It is old and simple, with a 4 GB file limit.', 'It is made for flash drives and SD cards.', null, 'That one is Apple’s.'] },
    { q: 'A three-year-old tablet works well, but its maker says it will not get the next version of its operating system. Which term describes that?', choices: ['Clean install', 'Update limitation', 'Workgroup', 'N version'], answer: 1,
      why: 'The device is no longer allowed to move to the newest version.',
      ifWrong: ['That is a way to install an OS.', null, 'That is a small group of PCs with separate accounts.', 'That is a Windows version without media apps.'] },
    { q: 'A small office wants BitLocker and domain join on five new PCs. Which is the lowest edition that has both?', choices: ['Home', 'Pro', 'Pro for Workstations', 'Enterprise'], answer: 1,
      why: 'It has both, and it is the lowest edition that does.',
      ifWrong: ['It has neither one.', null, 'It has both, but it is a higher edition for high-end PCs.', 'It has both, but it is a higher edition sold by volume license.'] },
    { q: 'A user in Germany says Media Player is missing from a new Windows PC. Everything else works. What is the most likely reason?', choices: ['It is Home edition', 'It is a 32-bit version', 'It is in a workgroup', 'It is an N version'], answer: 3,
      why: 'Those are sold in Europe without the media apps.',
      ifWrong: ['Home includes the media apps.', 'The number of bits does not remove media apps.', 'A workgroup does not change which apps are installed.', null] },
    { q: 'A PC runs 32-bit Windows 10 Pro and must move to Windows 11 Pro. Its hardware meets the requirements. Which path is needed?', choices: ['Clean install', 'In-place upgrade', 'A new product key only', 'Turn on Secure Boot only'], answer: 0,
      why: 'An upgrade cannot cross from 32-bit to 64-bit, and Windows 11 is 64-bit only.',
      ifWrong: [null, 'That path cannot change the number of bits.', 'A key changes the edition, not the number of bits.', 'That is a requirement, not an installation.'] },
    { q: 'A Mac user downloads software that walks her through steps and asks for an administrator password. Which file type did she open?', choices: ['`.dmg`', '`.app`', '`.pkg`', '`.exe`'], answer: 2,
      why: 'It is an installer package.',
      ifWrong: ['That opens like a small drive, and you drag the app out of it.', 'That is the app itself, which simply runs.', null, 'That is a Windows program.'] },
    { q: 'A Mac’s external drive will not open and may have file system errors. Which tool has First Aid to check and repair it?', choices: ['Force Quit', 'Disk Utility', 'Finder', 'FileVault'], answer: 1,
      why: 'First Aid checks and repairs a disk.',
      ifWrong: ['That closes a frozen app.', null, 'That is the file manager.', 'That encrypts the startup disk.'] },
    { q: 'A user’s personal text messages appear on her work Mac. Which service is bringing them there?', choices: ['FileVault', 'Time Machine', 'Mission Control', 'iMessage, through iCloud'], answer: 3,
      why: 'Messages follow the Apple ID that is signed in.',
      ifWrong: ['That encrypts the disk.', 'That makes backups.', 'That shows open windows.', null] },
    { q: 'A script on a Linux PC will not run because it lacks permission to run. Which command adds it?', choices: ['`chmod`', '`chown`', '`cat`', '`df`'], answer: 0,
      why: 'It changes a file’s permissions.',
      ifWrong: [null, 'That changes the file’s owner.', 'That prints a file’s contents.', 'That reports free disk space.'] },
    { q: 'A Linux PC stopped starting after someone edited the file that lists what mounts at start-up. Which file is it?', choices: ['`/etc/hosts`', '`/etc/passwd`', '`/etc/fstab`', '`/etc/resolv.conf`'], answer: 2,
      why: 'It lists the file systems to mount at start-up.',
      ifWrong: ['That file matches names to IP addresses.', 'That file lists user accounts.', null, 'That file lists DNS servers.'] },
    { q: 'A package must be installed on a Fedora workstation. Which package manager do you use?', choices: ['`apt`', '`fsck`', '`dnf`', '`nano`'], answer: 2,
      why: 'It is the Fedora and Red Hat package manager.',
      ifWrong: ['That one belongs to the Debian and Ubuntu family.', 'That checks a file system.', null, 'That is a text editor.'] },
  ],
};

/* ------------------------------------------------------- Objective, sources */

// The weekly objective, shown in the header card.
// Spec section 7's weekly objective, with the A+ objective numbers from the
// 220-1201 (Core 1) and 220-1202 (Core 2, 2026-12-27) exams.
const ITS03_OBJECTIVE = 'By the end of this module you can find your way around Windows’ support tools, both on screen and in PowerShell. You can work a “slow computer” ticket in the right order, recognize a temporary or corrupted profile, repair system files, handle a blue screen, and help a user through a BitLocker recovery screen safely. A+ Core 1: 5.1 Troubleshoot (blue screens, performance, overheating) · 5.2 Drives (boot device, S.M.A.R.T., RAID). A+ Core 2: 1.1 Operating systems · 1.3 Windows editions · 1.4 Windows tools · 1.5 Command line · 1.6 Windows settings · 1.8 macOS · 1.9 Linux · 3.1 Troubleshoot Windows.';

const ITS03_SOURCES = [
  { title: 'Windows client troubleshooting', org: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/troubleshoot/windows-client/welcome-windows-client', note: 'Official reference for the Windows tools, repairs and start-up problems in this module.' },
  { title: 'BitLocker recovery overview', org: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/windows/security/operating-system-security/data-protection/bitlocker/recovery-overview', note: 'Official reference for BitLocker recovery keys and why a device asks for one.' },
  { title: 'CompTIA A+ Certification', org: 'CompTIA', url: 'https://www.comptia.org/certifications/a', note: 'A public reference for the certification this course’s content lines up with. No certification exam is required to finish the program.' },
];

/* ----------------------------------------------------------- Page state */

// Saved to the student's account (module_progress.case_state): the
// knowledge check's "complete" and its time, the student's own picks on that
// check (so a reload shows them again), and whether the walkthrough was
// started. Never a score: the check is not graded and gates only its step's tick.
const ITS03_STATE_ID = 'its03-page-v1';
// Students see the guided lab as Lab 5.14; its key is older than that
// numbering. Since 2026-11-24 Module 5's Prove It gates completion (the its03
// Prove It migration) and Lab 5.14 is Practice It. It keeps its
// course_module_labs row, so its walkthrough record still saves.
const ITS03_LAB1_KEY = 'lab-its-03-blank-desktop';
const ITS03_PRACTICE_KEY = 'lab-its-03-practice-tickets';
const ITS03_PROVE_KEY = 'lab-its-03-prove-it';
const ITS03_COACH_ID = 'hd-m03';
const ITS03_LAB1_START = 'Start Lab 5.14 walkthrough';

const ITS03_DEFAULT_STATE = {
  checkCompleted: false, checkCompletedAt: null, checkPicks: null,
  aplusWindowsCheckCompleted: false, aplusWindowsCheckCompletedAt: null, aplusWindowsCheckPicks: null,
  aplusOsCheckCompleted: false, aplusOsCheckCompletedAt: null, aplusOsCheckPicks: null,
  consoleStarted: false, consoleCompleted: false,
};

let its03State = null;

// Called by the engine on every draw (HdeskLearn: its page memory and the
// check's confirmed state follow the student signed in). options.onResult
// hears a resend of this browser's unconfirmed save (LabRuntime.loadCaseState).
function its03Load(user, options) {
  its03State = LabRuntime.loadCaseState(ITS03_STATE_ID, 'its-03', user, ITS03_DEFAULT_STATE, options);
  // The simulator's popup message is the only way a walkthrough is recorded;
  // a return by link only shows that it wasn't (see itsNoteCoachReturn).
  itsNoteCoachReturn(user, ITS03_COACH_ID, [ITS03_LAB1_KEY]);
  if (typeof markModuleContentOpened === 'function') markModuleContentOpened(user, 'it-support', 'its-03');
  return its03State;
}

// With onResult, the caller hears whether the account saved it (the engine's check save).
function its03Save(onResult) {
  const user = its03Learn.user;
  if (user && its03State) LabRuntime.saveCaseState(ITS03_STATE_ID, 'its-03', user, its03State, onResult ? { onResult } : {});
}

// Done when a submitted result is 70% or more (4 of 5): only then is it saved
// to the account, with the answers. Not graded: no lab attempt, no score
// saved, gates nothing. A lower retake saves nothing, so a saved pass stays.
// An older pass (3 of 4 first picks, no picks saved) still counts as done.
const ITS03_CHECK_PASS_TENTHS = 7;

/* ------------------------------------------------------------- Sections */

// Lab 5.14: the hd-m03 coach on Noah Williams's slow desk PC (HD-2180) and, as
// Part B, Elena Brooks's laptop refresh (HD-2256) in the IT Service Desk
// simulator (ui/helpdesk-coaches.js). Feedback only: no score. parts=2 opens
// the second part (HD_PARTS, ui/helpdesk.js).
const its03PartsHref = (href) => href.replace('#', '&parts=2#');

function its03Lab1() {
  const user = its03Learn.user;
  const button = itsWalkthroughButton(user, [ITS03_LAB1_KEY]);
  return `<section class="its01-section its01-lab-section" id="its03-lab-5-1" aria-labelledby="its03-lab-5-1-title">
    <div class="its01-section-heading"><span>1</span><div><p class="its01-kicker">Practice It · coached</p><h2 id="its03-lab-5-1-title">${esc(itsLabTitle(ITS03_LAB1_KEY))}</h2></div></div>
    <p class="its01-instruction"><strong>Part A.</strong> Noah Williams says his desk PC has been crawling since Monday. In the IT Service Desk simulator you set the ticket’s fields, then work Lesson 5.2’s order on his PC: Task Manager, Startup apps and the Software Catalog, Storage, Windows Update, Event Viewer, and Reliability Monitor. You free space the safe way, type the repair commands, restart to finish the update, walk the Safe Mode route, look up where the PC’s BitLocker recovery key is stored, then prove the fix and write the note.</p>
    <p class="its01-instruction"><strong>Part B.</strong> Elena Brooks, a field rep in Sales, needs a new laptop set up and her files brought over. You check the PC and the user by command, set power, File Explorer, time, keyboard, text size, sound and printer settings, map her home drive and copy her files, deal with an app that isn’t approved, and prepare a blank USB drive.</p>
    <p class="its01-instruction">A coach guides each step of both parts. It names the goal of each typed step; open Show me the command if you need it. The lab is complete when both parts are done. Practice: not graded. Feedback only, no score.</p>
    <a class="itsw-evidence-button" data-its03-console-launch href="${esc(its03PartsHref(itsCoachLaunchHref(ITS03_COACH_ID, user)))}" target="_blank" rel="opener">
      <i class="${button.icon}" aria-hidden="true"></i> ${{ redo: 'Redo the walkthrough', review: 'Review the walkthrough', start: ITS03_LAB1_START }[button.mode]}
    </a>
    ${itsWalkthroughNoticeHtml(user, ITS03_COACH_ID, [ITS03_LAB1_KEY], ITS03_LAB1_START)}
    ${itsLabStatusHtml(user, ITS03_LAB1_KEY, { label: 'Lab 5.14', prefix: 'its01', pendingText: 'Complete both parts of the guided walkthrough in the simulator to finish this lab.' })}
    ${itsRedoNoticeHtml(user, [{ key: ITS03_LAB1_KEY, action: 'Run the walkthrough again to resubmit this lab.' }])}
  </section>`;
}

// Lab 5.15, Module 5's twelve unguided tickets, not graded: the simulator opens
// just these tickets (and the two related dock tickets 5-B links) in their
// own saved shift (?practice=its-03&parts=2, ui/helpdesk.js), with feedback
// but no score. Opened with an opener, so once all twelve are done the
// simulator can report it (its03ReceivePracticeCompletion).
function its03PracticeTicketsHref(user) {
  const student = typeof LabRuntime !== 'undefined' ? LabRuntime.anonymousStudentId(user) : '';
  return its03PartsHref(`${SIM_ORIGIN}?practice=its-03&student=${encodeURIComponent(student)}#/helpdesk/tickets`);
}
function its03PracticeTickets() {
  const user = its03Learn.user;
  return `<section class="its01-section its01-lab-section" id="its03-practice-tickets" aria-labelledby="its03-practice-tickets-title">
    <div class="its01-section-heading"><span>2</span><div><p class="its01-kicker">Practice It · on your own</p><h2 id="its03-practice-tickets-title">${esc(itsLabTitle(ITS03_PRACTICE_KEY))}</h2></div></div>
    <p class="its01-instruction">Twelve tickets to work on your own, each a different problem. On each one, set the Category, CI, Impact, and Urgency yourself, use the tool screens and the knowledge base, and press Check my work for feedback.</p>
    <ul class="its01-instruction">
      <li>5-A to 5-D: files that are all gone, a blue screen on every dock, a BitLocker recovery screen at the airport, and a laptop that keeps shutting off.</li>
      <li>5-E to 5-H: a PC that only starts in Safe Mode, a low memory warning, a USB controller resource warning, and a nightly export that didn’t run.</li>
      <li>5-I to 5-L: a scanner service that isn’t running, a Mac asking for a keychain password, a beeping storage box, and a D: drive that is gone.</li>
    </ul>
    <p class="its01-instruction">Practice: not graded. Your answers aren’t sent. Finish all twelve tickets: resolve each one you can fix at Tier 1, or escalate it to the right team with a note they can act on. Check my work shows what is still missing. The simulator then tells this page, and your account records that you completed Lab 5.15.</p>
    <a class="itsw-evidence-button" data-its03-practice-launch href="${esc(its03PracticeTicketsHref(user))}" target="_blank" rel="opener">
      <i class="ri-play-list-line" aria-hidden="true"></i> Open the practice tickets
    </a>
    ${itsLabStatusHtml(user, ITS03_PRACTICE_KEY, { label: 'Lab 5.15', prefix: 'its01', pendingText: 'Finish all twelve tickets: resolve each one, or escalate it with a note.' })}
  </section>`;
}

// A Prove It message changed the attempt: show it if this page is open.
function its03ProveChanged() {
  if (document.querySelector('.its03-shell')) its03Learn.rerender();
}

function its03Sources() {
  return `<div class="msources-block">
    <h3 class="msources-title">Further Reading</h3>
    <ul class="msources-list">
      ${ITS03_SOURCES.map((source) => `<li class="msources-item">
        <a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer" class="msources-link"><span class="msources-title-text">${esc(source.title)}</span><span class="msources-org">${esc(source.org)}</span></a>
        ${source.note ? `<p class="msources-note">${esc(source.note)}</p>` : ''}
      </li>`).join('')}
    </ul>
  </div>`;
}

/* ------------------------------------------------------ Module 5 home */

/* Module Home's rows, in order (the engine draws the header card, path,
 * progress card and step groups; they replaced the left rail). Readings 1, 6
 * and 7 live in the filed lesson its-03-lesson-01 and the rest in
 * its-03-lesson-02, but students see ten lessons in step order.
 * No row shows minutes (no "about"): the filed minutes stay in the lessons and
 * portal/data.js. Lab numbers match their step: the guided lab is Lab 5.14 and
 * the practice tickets Lab 5.15 (their keys never change). */
const ITS03_STEPS = [
  { num: '5.1', section: 'learn', icon: 'ri-book-open-line', reading: 1, target: 'its03-reading-1', short: 'Windows Toolbox', title: 'Your Windows Toolbox' },
  { num: '5.2', section: 'learn', icon: 'ri-book-open-line', reading: 2, target: 'its03-reading-2', short: 'Slow and Blue Screens', title: 'Slow Machines, Blue Screens, and the Repair Ladder' },
  { num: '5.3', section: 'learn', icon: 'ri-book-open-line', reading: 3, target: 'its03-reading-3', short: 'Storage and BitLocker', title: 'Storage, Updates, and BitLocker Recovery' },
  { num: '5.4', section: 'learn', icon: 'ri-book-open-line', reading: 4, target: 'its03-reading-4', short: 'Systems and Editions', title: 'Operating Systems, Editions and File Systems' },
  { num: '5.5', section: 'learn', icon: 'ri-book-open-line', reading: 5, target: 'its03-reading-5', short: 'Windows and Drives', title: 'More Windows and Drive Symptoms' },
  { num: '5.6', section: 'learn', icon: 'ri-book-open-line', reading: 6, target: 'its03-reading-6', short: 'Admin Consoles', title: 'Admin Consoles and Task Manager' },
  { num: '5.7', section: 'learn', icon: 'ri-book-open-line', reading: 7, target: 'its03-reading-7', short: 'Windows Settings', title: 'Windows Settings and Control Panel' },
  { num: '5.8', section: 'learn', icon: 'ri-book-open-line', reading: 8, target: 'its03-reading-8', short: 'Command Line', title: 'The Windows Command Line' },
  { num: '5.9', section: 'learn', icon: 'ri-book-open-line', reading: 9, target: 'its03-reading-9', short: 'macOS', title: 'macOS at the Help Desk' },
  { num: '5.10', section: 'learn', icon: 'ri-book-open-line', reading: 10, target: 'its03-reading-10', short: 'Linux', title: 'Linux at the Help Desk' },
  { num: '5.11', section: 'learn', icon: 'ri-question-line', check: 'check', target: 'its03-checks', short: 'Knowledge Check', title: 'Knowledge Check' },
  { num: '5.12', section: 'learn', icon: 'ri-question-line', check: 'windows', target: 'its03-aplus-windows', short: 'A+ Windows', title: 'A+ Check: Windows' },
  { num: '5.13', section: 'learn', icon: 'ri-question-line', check: 'os', target: 'its03-aplus-os', short: 'A+ Systems', title: 'A+ Check: Operating Systems' },
  { num: '5.14', section: 'practice', icon: 'ri-tools-line', labKey: ITS03_LAB1_KEY, target: 'its03-lab-5-1', short: 'Guided Lab', title: 'Guided Lab' },
  { num: '5.15', section: 'practice', icon: 'ri-tools-line', labKey: ITS03_PRACTICE_KEY, target: 'its03-practice-tickets', short: 'Practice Tickets', title: 'Practice Tickets' },
  { num: '5.16', section: 'prove', icon: 'ri-award-line', labKey: ITS03_PROVE_KEY, target: 'its03-prove-it', short: 'Assessment Lab', title: 'Assessment Lab' },
];
// The Prove It card's sentences before this page moved to the engine, word for word.
const ITS03_PROVE_SUMMARY = 'Work a new ticket on your own in the IT Service Desk simulator: no coach, no hints, and no feedback before you submit. Set the ticket fields, check what you need on the user’s computer with the tool screens, fix what you can, decide what happens next, and write a work note and a reply to the user. Plan on about 20 minutes. Your instructor reviews your work.';

// Module Home and the screens are the engine's; below Home, Module 5's labs
// and Further Reading.
function viewItsModuleFivePage(user, program) {
  return its03Learn.view(user, program, {
    after: () => `${its03Lab1()}
      ${its03PracticeTickets()}
      ${its03Learn.flashcards()}
      <section class="its01-section" id="its03-sources" aria-labelledby="its03-sources-title"><div class="its01-section-heading"><span><i class="ri-book-open-line" aria-hidden="true"></i></span><div><p class="its01-kicker">Reference — not a graded step</p><h2 id="its03-sources-title">Sources &amp; Further Reading</h2></div></div>${its03Sources()}</section>`,
  });
}

// The engine wires the page; Module 5 adds its Lab 5.14 launch.
function wireItsModuleFivePage() {
  its03Learn.wire((event) => {
    const launch = event.target.closest('[data-its03-console-launch]');
    if (launch) {
      if (itsLaunchWalkthrough(event, launch, its03Learn.user, ITS03_COACH_ID)) {
        its03State.consoleStarted = true;
        its03Save();
      }
      itsRefreshWalkthroughNotice(its03Learn.user, ITS03_COACH_ID, [ITS03_LAB1_KEY], ITS03_LAB1_START);
    }
  });
}

/* ----------------------------------------- Lab 5.14 and Lab 5.15 saves */

// Lab 5.14's finished work, read from the cleaned snapshot (itsCleanCoachWork):
// both parts' tickets resolved. The coach checks all its steps in order before
// it shows Finish; the saved work keeps no step list, so the page checks the
// end, as Module 4's lab does. An old tab could still send an early message.
const ITS03_LAB1_TICKETS = ['HD-2180', 'HD-2256'];
function its03Lab1Complete(work) {
  const tickets = work && Array.isArray(work.tickets) ? work.tickets : [];
  return ITS03_LAB1_TICKETS.every((id) => tickets.some((entry) => entry.id === id && entry.status === 'Resolved'));
}

async function its03ReceiveCoachCompletion(event) {
  if (!event.data || event.data.type !== 'mnt-coach-complete' || event.data.id !== ITS03_COACH_ID) return;
  if (event.origin !== new URL(SIM_ORIGIN).origin) return;
  const user = await currentUser();
  if (!user) { itsConfirmCoachReceipt(event, false); return; }
  const wrongStudent = itsCoachStudentMismatch(event, user);
  if (wrongStudent) { itsConfirmCoachReceipt(event, false, wrongStudent); return; }

  const work = itsCleanCoachWork(event.data.work);
  const coachKey = `${user.userId}|${ITS03_COACH_ID}`;
  if (!its03Lab1Complete(work)) {
    itsIncompleteWalkthroughs.add(coachKey);
    itsRefreshWalkthroughNotice(user, ITS03_COACH_ID, [ITS03_LAB1_KEY], ITS03_LAB1_START);
    itsConfirmCoachReceipt(event, false, 'incomplete');
    return;
  }
  itsIncompleteWalkthroughs.delete(coachKey);

  // Submit first: Lab 5.14 counts as complete only once the portal has its
  // attempt (saved now, or already waiting or approved).
  const received = await itsSubmitWalkthroughLabs(user, 'its-03', [ITS03_LAB1_KEY], work, ITS03_LAB1_TICKETS.slice());
  const stillSignedIn = await itsStillSignedIn(user);
  if (stillSignedIn) its03Learn.user = user;
  if (received) {
    const saved = LabRuntime.load(ITS03_STATE_ID, user, ITS03_DEFAULT_STATE);
    saved.consoleStarted = true;
    saved.consoleCompleted = true;
    LabRuntime.save(ITS03_STATE_ID, user, saved);
    if (stillSignedIn) its03State = saved;
    if (typeof markModuleLabComplete === 'function') markModuleLabComplete(user, 'it-support', 'its-03', ITS03_LAB1_KEY);
  }
  itsConfirmCoachReceipt(event, received);

  // Another student signed in meanwhile: their page is not redrawn or scrolled.
  if (!stillSignedIn || !document.querySelector('.its03-shell')) return;
  its03Learn.rerender();
  const section = document.getElementById('its03-lab-5-1');
  if (section) section.scrollIntoView({ block: 'start' });
}

// Lab 5.15's completion: the simulator's practice set says its twelve tickets
// are done (ui/helpdesk.js hdPracticeReport; the set's `complete` and `done`
// rules in ui/helpdesk-data.js). Saved once, as a lab attempt with no score
// and no answers: completion, its time and the ticket ids. Every message gets
// an answer, so the simulator can say whether it was saved.
const ITS03_PRACTICE_TICKETS = ['HD-2181', 'HD-2182', 'HD-2183', 'HD-2186', 'HD-2258', 'HD-2259', 'HD-2260', 'HD-2261', 'HD-2262', 'HD-2263', 'HD-2264', 'HD-2265'];
const ITS03_PRACTICE_LOCK_MS = 15000;
function its03StorageGet(key) { try { return localStorage.getItem(key); } catch (_) { return null; } }
function its03StorageSet(key, value) { try { localStorage.setItem(key, value); } catch (_) { /* storage blocked: no lock */ } }
function its03StorageRemove(key) { try { localStorage.removeItem(key); } catch (_) { /* storage blocked */ } }

async function its03ReceivePracticeCompletion(event) {
  const data = event.data;
  if (!data || data.type !== 'mnt-practice-complete' || data.id !== 'its-03') return;
  if (event.origin !== new URL(SIM_ORIGIN).origin) return;
  const reply = (saved, reason) => {
    if (!event.source || typeof event.source.postMessage !== 'function') return;
    event.source.postMessage({ type: 'mnt-practice-received', id: 'its-03', nonce: data.nonce, saved: saved === true, ...(reason ? { reason } : {}) }, event.origin);
  };
  const user = await currentUser();
  if (!user) { reply(false, 'signed-out'); return; }
  const wrongStudent = itsCoachStudentMismatch(event, user);
  if (wrongStudent) { reply(false, wrongStudent); return; }
  const tickets = Array.isArray(data.tickets) ? data.tickets : [];
  if (tickets.length !== ITS03_PRACTICE_TICKETS.length || !ITS03_PRACTICE_TICKETS.every((id) => tickets.includes(id))) { reply(false, 'incomplete'); return; }
  // Already recorded (as loaded at sign-in, or saved on this page).
  if (itsLabSubmitted(user, ITS03_PRACTICE_KEY)) { reply(true); return; }
  if (itsLabSubmitting(user, ITS03_PRACTICE_KEY)) { reply(false, 'busy'); return; }
  // lab_attempts allows many rows per lab and this lab has no
  // course_module_labs row, so the database won't refuse a second record.
  // Another course page tab in this browser may be saving right now (the
  // lock), or may already have saved (the database read): either way, no
  // second record.
  const lock = `mnt.practice-save.${user.userId}.${ITS03_PRACTICE_KEY}`;
  const held = Number(its03StorageGet(lock)) || 0;
  if (Date.now() - held < ITS03_PRACTICE_LOCK_MS) { reply(false, 'busy'); return; }
  its03StorageSet(lock, String(Date.now()));
  let saved = false;
  try {
    const existing = await its03SavedPracticeAttempt(user);
    if (existing === null) { reply(false, 'save-failed'); return; }
    if (existing) {
      user.latestLabAttemptByKey = { ...(user.latestLabAttemptByKey || {}), [ITS03_PRACTICE_KEY]: existing };
      saved = true;
    } else {
      saved = await itsSubmitLabAttempt(user, 'its-03', ITS03_PRACTICE_KEY, {
        state: 'complete', result: { source: 'mnt-practice-complete', practiceSet: 'its-03', tickets: ITS03_PRACTICE_TICKETS.slice(), parts: ITS03_PRACTICE_TICKETS.slice() },
      });
    }
  } finally {
    its03StorageRemove(lock);
  }
  if (saved && typeof markModuleLabComplete === 'function') markModuleLabComplete(user, 'it-support', 'its-03', ITS03_PRACTICE_KEY);
  reply(saved, saved ? '' : 'save-failed');
  // Another student signed in meanwhile: their page is not redrawn.
  if (!(await itsStillSignedIn(user))) return;
  its03Learn.user = user;
  if (document.querySelector('.its03-shell')) its03Learn.rerender();
}

// The student's saved Lab 5.15 record, read from the database: the attempt
// (in the shape latestLabAttemptByKey holds), false when there is none, or
// null when the read failed. A superseded or returned record doesn't count.
async function its03SavedPracticeAttempt(user) {
  if (typeof mntSupabase === 'undefined') return null;
  try {
    const { data, error } = await mntSupabase.from('lab_attempts')
      .select('completed_at, reviewed_at, redo_requested, superseded_at')
      .eq('user_id', user.userId).eq('lab_key', ITS03_PRACTICE_KEY)
      .not('completed_at', 'is', null)
      .order('completed_at', { ascending: false });
    if (error) { console.error('Lab 5.15 completion read failed', error); return null; }
    const row = Array.isArray(data) ? data.find((entry) => entry && !entry.superseded_at && entry.redo_requested !== true) : null;
    return row ? { completedAt: row.completed_at, reviewedAt: row.reviewed_at || null, redoRequested: row.redo_requested === true, supersededAt: row.superseded_at || null } : false;
  } catch (error) {
    console.error('Lab 5.15 completion read threw', error);
    return null;
  }
}

function its03OnMessage(event) {
  itsProveReceiveMessage(event, { moduleKey: 'its-03', labKey: ITS03_PROVE_KEY, onChange: its03ProveChanged });
  return Promise.all([its03ReceivePracticeCompletion(event), its03ReceiveCoachCompletion(event)]);
}

const its03Learn = HdeskLearn.register({
  moduleKey: 'its-03', moduleNumber: 5, program: 'it-support',
  keepPrefix: 'its03-player-',
  lessons: ITS03_LESSONS,
  player: ITS03_PLAYER,
  parts: ITS03_PARTS,
  diagrams: { data: ITS03_DIAGRAMS, draw: ITS03_DIAGRAM_DRAW, words: its03DiagramWords },
  flashcards: ITS03_CARDS,
  steps: ITS03_STEPS,
  objective: ITS03_OBJECTIVE,
  // A filed lesson's "Coming up" shows on its last reading's Done card only: 5.7 and 5.10.
  comingUpOnLast: true,
  checks: {
    check: { data: ITS03_CHECK, saved: ['checkCompleted', 'checkCompletedAt', 'checkPicks'], passTenths: ITS03_CHECK_PASS_TENTHS },
    windows: { data: ITS03_APLUS_WINDOWS, saved: ['aplusWindowsCheckCompleted', 'aplusWindowsCheckCompletedAt', 'aplusWindowsCheckPicks'], passTenths: ITS03_CHECK_PASS_TENTHS },
    os: { data: ITS03_APLUS_OS, saved: ['aplusOsCheckCompleted', 'aplusOsCheckCompletedAt', 'aplusOsCheckPicks'], passTenths: ITS03_CHECK_PASS_TENTHS },
  },
  prove: { labKey: ITS03_PROVE_KEY, prepLabKey: ITS03_LAB1_KEY, prepLabName: 'Lab 5.14', summary:ITS03_PROVE_SUMMARY, nextModule: 6, pendingText: 'Press Submit in the simulator when you finish the ticket.' },
  state: { id: ITS03_STATE_ID, load: its03Load, save: its03Save, get: () => its03State },
});
// A saved "done" from elsewhere (itsReadingSet) redraws Module Home.
itsReadingsRegister('its-03', () => its03Learn.user, () => its03Learn.refreshHome());

registerModuleLab({
  program: 'it-support', moduleNumber: 5, moduleKey: 'its-03',
  view: viewItsModuleFivePage, wire: wireItsModuleFivePage, onMessage: its03OnMessage,
});
