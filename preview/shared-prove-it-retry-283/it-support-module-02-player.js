/* Module 4 (key its-02): the Learn It player's data for Lessons 4.1 to 4.5 (2026-12-17)
 * and Lessons 4.6 to 4.12, readings 4 to 10 (2026-12-28).
 *
 * The shared engine (it-support-learn-engine.js) draws the player: one page
 * at a time, each ending in one or two ungraded questions. Reading text is
 * never copied here: a page lists the positions of its blocks within its
 * reading (the blocks after that reading's heading in ITS02_LESSONS; for Lesson
 * 4.4 that means after the "Reading 2b" heading). An h or h5 block named by `h`
 * is the page's title; `title` gives a string title instead. `swap` replaces a
 * block with one of Module 4's parts below. Every block of a reading shows on
 * exactly one page (the Knowledge Check block in Lesson 4.2 is step 4.13).
 *
 * Prove It safety: no question or part here reuses the Prove It ticket's
 * story. The reading text shows as written.
 *
 * Saved to the account: only the reading's done date (itsReadingSet), once every
 * question is right, and the cloud card sort's done mark. Interactive state is
 * page memory only. */

// Right answer first (the engine shuffles the choices on every visit); each is [text, why].
const its02Q = (q, right, ...wrong) => ({ q, answer: 0, options: [right, ...wrong] });

const ITS02_PLAYER = {
  1: [
    {
      title: 'What a Virtual Machine Is', at: [0, 1, 2], swap: { 2: 'types' },
      check: its02Q('Anouk runs VirtualBox on her Windows laptop to try out a second operating system. Which machine is the host?',
        ['Her Windows laptop', 'The real computer lends its CPU, memory and disk to the guest.'],
        ['The second operating system', 'That one is made of software and runs inside another machine.'],
        ['The VirtualBox app', 'An app does the sharing, but it is not a computer itself.']),
      more: [its02Q('A hypervisor is installed as an app on a Mac’s usual operating system. Which kind is it?',
        ['Type 2', 'It is hosted on top of an operating system.'],
        ['Type 1', 'That kind runs straight on the hardware, not as an app.'],
        ['A container', 'A container packages one app and shares an operating system.'])],
    },
    {
      h: 3, at: [4], swap: { 4: 'whyUse' },
      check: its02Q('Casimir in Accounts must keep using an old program that only works on an old version of Windows. Why would a VM help?',
        ['It can run that old setup', 'The old system lives in the VM while the real PC stays current.'],
        ['It makes the old program newer', 'A VM does not change the program. Think about what it can hold.'],
        ['It backs up his files', 'A VM is not a backup. Think about what the old program needs to run.']),
      more: [its02Q('Brisa wants her full work desktop from a home tablet, with Windows running on a company server. What is this?',
        ['VDI', 'The desktop runs on a server and she reaches it from any device.'],
        ['Sandboxing', 'That isolates a risky file. It does not deliver a user’s desktop.'],
        ['A port replicator', 'That is desk hardware for plugging things in.'])],
    },
    {
      h: 5, at: [6, 7, 8], swap: { 6: 'share' },
      check: its02Q('A technician gives one guest nearly all of the host’s RAM. What is the likely result?',
        ['The host runs short', 'Every guest’s share comes out of the host.'],
        ['Every other guest speeds up', 'There is now less left for everything else, not more.'],
        ['The host gains more RAM', 'A VM never adds hardware. Its share comes from what exists.']),
      more: [its02Q('No VM will start on a new PC, although it has plenty of RAM and disk. What should you check?',
        ['Virtualization in firmware', 'The CPU feature has to be switched on there.'],
        ['The number of snapshots', 'Snapshots do not decide whether a brand-new VM can start.'],
        ['The monitor’s input source', 'That affects the picture on the screen, not whether a VM starts.'])],
    },
    {
      h: 9, at: [10, 11, 12], swap: { 11: 'cloudLadder' },
      check: its02Q('A developer team wants to upload its own code and leave the operating system to the provider. Which model fits?',
        ['PaaS', 'The platform is ready and the team brings the code.'],
        ['IaaS', 'With that model the team would manage the operating system itself.'],
        ['SaaS', 'That is a finished app, with no place for the team’s own code.']),
      more: [its02Q('Which of these best describes the cloud?',
        ['A provider’s data center, used online', 'You reach it over the internet and pay for use.'],
        ['Storage built into your own laptop', 'That is local hardware you own.'],
        ['A backup disk kept in a desk drawer', 'That is a device you hold, not a service over the internet.'])],
    },
    {
      title: 'Who Shares the Cloud, and Who Fixes It', at: [13, 14, 15, 16], swap: { 16: 'cloudSort' },
      check: its02Q('Corwin’s online calendar, a SaaS app, will not load on his PC. What do you find out first?',
        ['Is it the vendor or his PC?', 'For SaaS, separate a provider outage from a local problem.'],
        ['Which hypervisor the app uses', 'The provider runs the servers. You do not manage or see them.'],
        ['How to patch the vendor’s server', 'You cannot patch a server the provider runs.']),
      more: [its02Q('Several hospitals share one cloud built around the rules they all follow. What kind is it?',
        ['Community cloud', 'Organizations with a shared need use it together.'],
        ['Public cloud', 'That is offered to anyone, not to one group with a shared need.'],
        ['Private cloud', 'That serves a single organization.'])],
    },
  ],
  '1b': [
    {
      h: 0, at: [1, 2, 3], swap: { 2: 'modePick' },
      check: its02Q('A test VM needs to download updates through its host, without appearing as a separate PC on the office network. Which mode?',
        ['NAT', 'The VM reaches out through the host.'],
        ['Bridged', 'That mode makes the VM look like another PC on the network.'],
        ['Internal', 'That mode keeps VMs talking only among themselves.']),
      more: [its02Q('Other people in the office must reach a web page served from a VM. Which mode makes it look like another PC?',
        ['Bridged', 'The VM joins the network as its own machine.'],
        ['NAT', 'That mode hides the VM behind the host.'],
        ['Host-only', 'That mode limits traffic to the VMs and the host.'])],
    },
    {
      title: 'Snapshots and Servers', at: [4, 5, 6, 7], swap: { 5: 'diskSwitch' },
      check: its02Q('A host’s disk dies. Bronagh had taken a snapshot of a VM on it that morning. What has she lost?',
        ['The VM and the snapshot', 'Both lived on the disk that failed.'],
        ['Only today’s changes', 'That assumes the snapshot survived. Think about where it was kept.'],
        ['Nothing at all', 'A snapshot is not a separate copy somewhere safe.']),
      more: [its02Q('What makes a machine a server?',
        ['It runs roles for many users', 'Files, printing and the directory are examples.'],
        ['It has a snapshot saved', 'Any VM can have a snapshot. That does not give it a job.'],
        ['It is set to Host-only mode', 'A network mode decides who it reaches, not what it does.'])],
    },
    {
      h: 8, at: [9], swap: { 9: 'commandFinder' },
      check: its02Q('You are exploring an unfamiliar computer and want a command that only reads. Which is safe to run?',
        ['`Get-Process`', '`Get-` commands read and change nothing.'],
        ['`Stop-Process`', 'Look at the verb. This one ends something that is running.'],
        ['`Remove-Item`', 'Look at the verb. This one deletes something.']),
      more: [its02Q('In `Get-Service -Name Spooler`, what is `-Name`?',
        ['A parameter', 'It starts with a dash and narrows the command.'],
        ['A pipe symbol', 'A pipe is a single symbol that passes a result along.'],
        ['A command verb', 'The verb is the word before the dash in the command’s name.'])],
    },
    {
      title: 'The Commands Module 4 Uses', at: [10, 11, 12, 13],
      check: its02Q('You only want to see whether the Print Spooler is running. Which command do you type?',
        ['`Get-Service Spooler`', 'It reports the service’s state.'],
        ['`Stop-Service Spooler`', 'This one changes the service. You only wanted to look.'],
        ['`Start-Service Spooler`', 'This one acts on the service. You only wanted to look.']),
      more: [its02Q('What is the Print Spooler?',
        ['A Windows service for print jobs', 'Every job passes through it.'],
        ['A tray that holds the printer paper', 'That is a physical part, not software on the PC.'],
        ['A heated part inside the printer', 'Think about what runs on the computer.'])],
    },
  ],
  2: [
    {
      h: 0, at: [1, 2, 3, 4],
      check: its02Q('Anselm’s USB-C cable fits his laptop, but the external screen stays dark. What should you remember about USB-C?',
        ['The port may not carry video', 'The shape alone does not promise video or charging.'],
        ['Every USB-C port carries video', 'A matching plug does not mean matching features.'],
        ['USB-C only moves files', 'Some of these ports do much more than that.']),
      more: [its02Q('What does a docking station add that reaches the laptop through one cable?',
        ['Power, screens, network and USB', 'One cable brings all of them.'],
        ['More RAM and a faster processor', 'A dock adds connections, not parts inside the computer.'],
        ['A second battery and storage', 'A dock connects things. Think about what you plug into it.'])],
    },
    {
      title: 'Monitors: No Signal and Display Symptoms', at: [5, 6, 7, 8, 9], swap: { 8: 'display' },
      check: its02Q('Cosima’s screen shows a picture that keeps flickering. Where does the symptom point?',
        ['Cable or refresh rate', 'Flicker usually comes from one of these.'],
        ['A failed digitizer', 'That layer handles touch, not the steadiness of the picture.'],
        ['Dead pixels in it', 'Those are fixed dots, not a flicker across the screen.']),
      more: [its02Q('A monitor says “No signal”. You have checked its input button and the cable. What do you try next?',
        ['Press Win + P', 'Then choose Extend or Duplicate.'],
        ['Replace the monitor', 'The quick checks are not finished yet.'],
        ['Reinstall Windows', 'That is far bigger than the problem needs at this point.'])],
    },
    {
      h: 10, at: [11, 12, 13], swap: { 11: 'camera' },
      check: its02Q('Bertil’s webcam shows only black in a meeting. What do you check first?',
        ['Shutter and camera key', 'Start with the simple physical blocks.'],
        ['Whether to order one', 'Nothing shows the camera is broken yet.'],
        ['A Windows reinstall', 'That is far too big a first step.']),
      more: [its02Q('Bluetooth headphones are listed as paired but will not work. What does the lesson say to do?',
        ['Remove them and pair again', 'Start the pairing from scratch.'],
        ['Swap the monitor cable', 'That cable has nothing to do with Bluetooth.'],
        ['Order a docking station', 'A dock does not repair a wireless pairing.'])],
    },
    {
      h: 14, at: [15, 16], swap: { 15: 'battery' },
      check: its02Q('A caller’s laptop no longer closes flat and is hot. She thinks it is the battery. What must she not do?',
        ['Charge it or press on it', 'Both add to the fire risk.'],
        ['Save her open work', 'Saving comes before she shuts down. It is one of the safe steps.'],
        ['Set it on a hard surface', 'That is one of the safe steps.']),
      more: [its02Q('Why does anyone who opens a computer wear a wrist strap?',
        ['Static can damage parts', 'The strap protects them from a static charge.'],
        ['It keeps the screws together', 'The strap deals with electricity, not loose hardware.'],
        ['It charges the battery', 'A wrist strap supplies no power.'])],
    },
  ],
  '2b': [
    {
      title: 'The Board and the Brain', at: [0, 1, 2], swap: { 2: 'board' },
      check: its02Q('The asset record says a desktop is micro-ATX. What does that tell you about?',
        ['Its board size', 'A part made for another size may not fit.'],
        ['Its memory type', 'Memory has its own names and notches.'],
        ['Its screen quality', 'Screen terms describe panels, not this.']),
      more: [its02Q('A CPU has to match which part of the motherboard by family?',
        ['The socket', 'The processor sits in it.'],
        ['A PCIe slot', 'Slots take expansion cards.'],
        ['The CMOS battery', 'That cell keeps the clock.'])],
    },
    {
      title: 'Memory', at: [3, 4], swap: { 4: 'memory' },
      check: its02Q('A laptop needs more memory. Which module shape do you look for?',
        ['SODIMM', 'Laptops use the small modules.'],
        ['DIMM', 'That full-size module is for desktops.'],
        ['M.2', 'That is a slot for some drives and cards, not a memory module.']),
      more: [its02Q('A PC with too little RAM is using the disk to make up the difference. What will the user notice?',
        ['It gets much slower', 'Disk is far slower than RAM.'],
        ['It gets much faster', 'Think about which is quicker, a disk or RAM.'],
        ['The screen gets dimmer', 'Memory has nothing to do with the backlight.'])],
    },
    {
      title: 'Storage', at: [5, 6], swap: { 6: 'raid' },
      check: its02Q('A server’s array reports “degraded”. What do you do?',
        ['Escalate at once', 'It is running without its protection.'],
        ['Wait for a second alert', 'Another failure could come first. Think about what protection is left.'],
        ['Close it as information', 'The word means something is already wrong.']),
      more: [its02Q('Which RAID level keeps the same data on two disks?',
        ['RAID 1', 'This is mirroring.'],
        ['RAID 0', 'This level spreads data for speed and keeps no spare copy.'],
        ['RAID 6', 'This level is built to survive two failures and needs more disks.'])],
    },
    {
      title: 'Power', at: [7, 8],
      check: its02Q('One power supply in a server fails, and the server keeps running. What does it have?',
        ['Redundant supplies', 'A second supply carries on.'],
        ['Higher wattage', 'More watts does not give you a spare.'],
        ['A voltage switch', 'That matches the supply to the wall voltage.']),
    },
    {
      title: 'Displays', at: [9, 10], swap: { 10: 'panels' },
      check: its02Q('Which panel type makes its own light, pixel by pixel?',
        ['OLED', 'No backlight is needed.'],
        ['IPS', 'This is a kind of LCD, so it needs light from behind.'],
        ['Mini-LED', 'This is an LCD with many small zones of backlight.']),
      more: [its02Q('A designer says the colors on her screen matter most. Which spec-sheet line describes the range of colors?',
        ['Color gamut', 'It is the range a screen can show.'],
        ['Brightness', 'That is how much light the screen puts out.'],
        ['Resolution', 'That is how many pixels the screen has.'])],
    },
    {
      title: 'Laptop and Phone Parts', at: [11, 12], swap: { 12: 'replace' },
      check: its02Q('Before a technician replaces a laptop part, the machine is off and unplugged. What else must be disconnected?',
        ['The internal battery', 'The laptop can still have power inside.'],
        ['The wireless card', 'That is a part you might replace, not a source of power.'],
        ['The webcam shutter', 'It only covers the camera.']),
      more: [its02Q('A user wants to tap her phone on a reader to sign in. Which feature does that use?',
        ['NFC', 'It works over a very short distance.'],
        ['Secure Boot', 'That protects how the computer starts.'],
        ['Dual channel', 'That is a memory speed feature.'])],
    },
    {
      title: 'When a Laptop or Phone Misbehaves', at: [13, 14], swap: { 14: 'symptoms' },
      check: its02Q('Ticket INC0030401: Casimir’s tablet opens apps by itself, though the picture looks fine. What is the likely cause?',
        ['A damaged digitizer', 'The touch layer can fail while the picture stays good.'],
        ['A failed backlight', 'That would leave the picture very faint.'],
        ['A weak battery', 'A battery fault does not tap the screen.']),
      more: [its02Q('Aoife’s laptop will not charge. What does Tier 1 try first?',
        ['A known-good charger and cable', 'Rule out the cheap, easy causes and look at the port.'],
        ['Opening the case to check inside', 'Work inside the computer goes to another team.'],
        ['Erasing and reinstalling it', 'Nothing points at the software.'])],
    },
  ],
  3: [
    {
      h: 0, at: [1, 2, 3, 4],
      check: its02Q('Many people in one office add the same shared printer. What is it usually shared from?',
        ['A print server', 'The path names that server.'],
        ['A docking station', 'A dock connects desk hardware to one laptop.'],
        ['A port replicator', 'That is a simpler kind of dock.']),
    },
    {
      title: 'Drivers, Multifunction Devices and Settings', at: [5, 6, 7],
      check: its02Q('Brisa’s print jobs should wait until she is standing at the machine. Which feature holds them?',
        ['Secure print', 'Jobs wait until the user badges in.'],
        ['Duplex', 'That prints on both sides of the page.'],
        ['Scan to folder', 'That sends a scan to storage. It does not hold print jobs.']),
      more: [its02Q('A user wants both sides of each sheet used. Which setting is that?',
        ['Duplex', 'It prints on both sides.'],
        ['Secure print', 'That holds a job until the user badges in.'],
        ['Tray', 'That chooses which stack of paper is used.'])],
    },
    {
      h: 8, at: [9, 10, 11, 12],
      check: its02Q('One stuck job will not cancel. What do you do next?',
        ['Stop the spooler and clear it', 'Then start the service again.'],
        ['Send the same document again', 'A second copy joins the queue behind the stuck one.'],
        ['Replace the printer’s toner', 'Toner affects how pages look, not a job that is stuck.']),
      more: [its02Q('Why do you follow the fix steps in order?',
        ['The broken job may be sent again', 'Working backwards leaves the bad job in place.'],
        ['The toner runs out much faster', 'The order of steps has nothing to do with supplies.'],
        ['The computer restarts on its own', 'None of these steps restarts the computer.'])],
    },
    {
      h: 13, at: [14, 15, 16, 17], swap: { 15: 'laserSteps', 17: 'otherPrinters' },
      check: its02Q('Which part of a laser printer uses heat to set the toner on the page?',
        ['The fuser', 'It melts the powder onto the paper.'],
        ['The ribbon', 'Laser printers have none.'],
        ['The print head', 'That belongs to other printer types.']),
      more: [its02Q('A multi-part form printer prints faintly on all copies. Which supply does Tier 1 replace when the KB says so?',
        ['The ribbon', 'Impact printers strike through it.'],
        ['The toner', 'Toner is for laser printers.'],
        ['The fuser', 'A fuser is a laser printer part.'])],
    },
    {
      h: 18, at: [19],
      check: its02Q('An office laser printer prints faded pages. Where do you look first?',
        ['The supplies page', 'It shows what is running low.'],
        ['The Paused setting', 'A paused queue prints nothing. It does not fade pages.'],
        ['The host’s firmware', 'That has nothing to do with how dark a page prints.']),
    },
  ],
  4: [
    {
      title: 'What Virtual Machines Are For', at: [0, 1, 2, 3, 4], after: { 4: 'vmPurpose' },
      warm: its02Q('Which kind of hypervisor runs as an app on a normal operating system?',
        ['Type 2', 'It is an app on a normal operating system, like VirtualBox.'],
        ['Type 1', 'That kind runs straight on server hardware.'],
        ['A container', 'That packages one app. It is not a hypervisor.']),
      check: its02Q('A security analyst needs to open a file that may be malware without risk to the network. Which purpose of a VM is this?',
        ['Sandbox', 'The VM is cut off, so the file can do no harm outside it.'],
        ['Application virtualization', 'That delivers a trusted app to users. It is not for risky files.'],
        ['Cross-platform virtualization', 'That is about running one platform’s software on another.']),
      more: [its02Q('A host’s drive is full. Which VM requirement has not been met?',
        ['Storage', 'Every VM’s disk and snapshots are files on the host’s drive.'],
        ['Security', 'Updates and antivirus do not free disk space.'],
        ['Network', 'The network mode has nothing to do with the drive.'])],
    },
    {
      title: 'Seven Cloud Characteristics', at: [5, 6, 7, 8], swap: { 6: 'cloudWords' },
      check: its02Q('A company’s cloud bill shows a charge for copying its archive back to its own office. Which characteristic explains the charge?',
        ['Egress', 'Data leaving the cloud is often billed.'],
        ['Elasticity', 'That is capacity changing with demand.'],
        ['File synchronization', 'That keeps files the same across devices. It is not a transfer fee.']),
      more: [its02Q('A hospital needs cloud servers that no other customer shares, for compliance. What does it ask for?',
        ['Dedicated resources', 'The hardware is set aside for one customer.'],
        ['Multitenancy', 'That is many customers on one service.'],
        ['Metered utilization', 'That is how the bill is counted.'])],
    },
  ],
  5: [
    {
      title: 'Boot Methods: Where Setup Starts From', at: [0, 1, 2, 3, 4, 5], after: { 5: 'bootPick' },
      warm: its02Q('An app made for one operating system must run on a PC that has a different one. Which purpose of a VM is that?',
        ['Cross-platform virtualization', 'One platform runs another’s system.'],
        ['Sandbox', 'That is for risky files.'],
        ['Test development', 'That is for trying software before users get it.']),
      check: its02Q('A PC is set to boot from the network, but it shows “No boot server found.” What is most likely missing?',
        ['A deployment server the PC can reach', 'Network boot needs a server that hands out the installer.'],
        ['A sound card', 'Audio hardware plays no part in starting a PC.'],
        ['A second monitor', 'Displays do not affect what the PC boots from.']),
      more: [its02Q('A developer wants to choose between Windows and Linux each time one PC starts, with no VM. What is that called?',
        ['Multiboot', 'Each system has its own partition or drive, and a menu asks which to run.'],
        ['Network boot', 'That fetches an installer from a server.'],
        ['Internet-based boot', 'That downloads an installer from the maker.']),
      its02Q('In the lab, your VM starts from a single file that is a copy of an installer disc. What is that file called?',
        ['An ISO', 'It is an image of an installer disc.'],
        ['A snapshot', 'That is a checkpoint of a VM.'],
        ['A driver', 'That lets Windows use a device.'])],
    },
    {
      title: 'Types of Installations', at: [6, 7, 8, 9, 10, 11], swap: { 8: 'installTypes', 9: 'shown', 10: 'shown' },
      check: its02Q('A new hire’s laptop ships from the maker to her home. She turns it on and signs in, and her apps install by themselves. Which type is this?',
        ['Zero-touch deployment', 'The PC set itself up when she signed in.'],
        ['Clean install from USB', 'Nobody plugged in any media.'],
        ['Repair installation', 'Nothing was damaged.']),
      more: [its02Q('Windows Setup on a new workstation says it cannot find any drive, but the firmware shows the drive. What does Setup need?',
        ['A third-party driver', 'Load driver supplies the storage driver Setup lacks.'],
        ['A different edition', 'Editions do not change which drives Setup can see.'],
        ['A larger USB drive', 'The size of the install media is not the problem.']),
      its02Q('Windows files are damaged and lighter repairs failed. The user must keep her apps and files. Which type fits?',
        ['Repair installation', 'It reinstalls the same version and keeps apps, files and settings.'],
        ['Clean install', 'That erases the drive.'],
        ['Multiboot', 'That adds a second system. It repairs nothing.'])],
    },
    {
      title: 'Partitions and Formatting', at: [12, 13, 14, 15, 16, 17, 18], swap: { 13: 'partitionStyle' },
      check: its02Q('A new 4 TB data drive shows only 2 TB of usable space. What is the most likely reason?',
        ['It was set up with the MBR partition style', 'MBR cannot use more than 2 TB.'],
        ['It was formatted as NTFS', 'NTFS handles drives far larger than this.'],
        ['It needs a full format', 'A full format checks for bad spots. It does not add space.']),
      more: [its02Q('What does formatting a partition do to the files on it?',
        ['It erases them', 'A new, empty file system replaces what was there.'],
        ['It compresses them', 'Formatting does not keep the files.'],
        ['It moves them to the Recovery partition', 'That partition holds repair tools, not user files.'])],
    },
    {
      title: 'Before an Upgrade, and Feature Updates', at: [19, 20, 21, 22, 23], after: { 23: 'upgradeReady' },
      check: its02Q('A PC is due for an upgrade tonight. The user keeps her working files in a folder on `C:` that OneDrive does not sync. What do you do first?',
        ['Get those files backed up', 'A backup comes before any upgrade.'],
        ['Let the upgrade run, because upgrades keep files', 'That is the plan, and plans fail.'],
        ['Format the drive', 'That would erase the files.']),
      more: [its02Q('A PC shows version 22H2. What does “22H2” tell you?',
        ['The feature update from the second half of 2022', 'The name is the year and the half.'],
        ['The 22nd quality update of the year', 'Quality updates are monthly and are not named this way.'],
        ['The edition', 'Editions are Home, Pro and Enterprise.']),
      its02Q('An accounting app is not listed as supported on the new Windows version. What is the right Tier 1 move before the upgrade?',
        ['Note it in the ticket for Desktop Support', 'Application support is one of the three checks.'],
        ['Uninstall the app without telling anyone', 'The user needs it, and the decision is not yours.'],
        ['Ignore it, because most apps keep working', '“Most” is not a check.'])],
    },
  ],
  6: [
    {
      title: 'Static and Power', at: [0, 1, 2], after: { 2: 'openCase' },
      warm: its02Q('Which type of installation erases the drive first?',
        ['Clean install', 'It erases the drive and installs fresh.'],
        ['Upgrade', 'That one keeps apps, files and settings.'],
        ['Repair installation', 'That one keeps apps, files and settings too.']),
      check: its02Q('You take a memory module out of a PC and need to set it down. Where does it go?',
        ['Inside an antistatic bag', 'The bag shields the part from static.'],
        ['On top of an antistatic bag', 'The outside of the bag can hold a charge.'],
        ['On the carpet beside you', 'Carpet is one of the worst places for static.']),
      more: [its02Q('A user offers a two-prong adapter so a PC’s three-prong plug fits an old outlet. Why is that unsafe?',
        ['It skips the ground', 'A fault’s electricity then has no safe path.'],
        ['It slows the PC down', 'An adapter does not change speed.'],
        ['It uses more power', 'The adapter does not change how much power is drawn.']),
      its02Q('What is the first step before any work inside a PC?',
        ['Shut down and unplug it', 'Power comes off before anything is opened.'],
        ['Put on safety goggles', 'Useful for dust, but another step comes first.'],
        ['Remove the memory', 'No part is touched yet.'])],
    },
    {
      title: 'Your Body, the Desk and the Law', at: [3, 4, 5], after: { 5: 'safeStop' },
      check: its02Q('A small fire starts in a power strip under a desk. Which extinguisher is made for it?',
        ['Class C', 'It is made for electrical fires.'],
        ['Water', 'Water conducts electricity.'],
        ['None: unplug it with wet hands', 'That risks a shock.']),
      more: [its02Q('You must move a boxed printer that weighs more than your workplace’s lifting limit. What do you do?',
        ['Use a cart and ask a second person', 'Heavy or awkward loads are not lifted alone.'],
        ['Lift fast to get it over with', 'Speed makes an injury more likely.'],
        ['Bend at the waist and keep your legs straight', 'That puts the load on your back.']),
      its02Q('Why does a company’s safety procedure have to be followed, even when it seems slow?',
        ['It exists to meet safety laws', 'Workplace safety is covered by government regulations.'],
        ['It makes tickets look longer', 'That is not what it is for.'],
        ['It is only a suggestion', 'Procedures are not optional.'])],
    },
  ],
  7: [
    {
      title: 'The Board: Sizes and Connectors', at: [0, 1, 2, 3, 4, 5, 6], after: { 6: 'boardLinks' },
      warm: its02Q('Where does the cord of an ESD strap clip?',
        ['To bare metal on the case', 'You and the PC then stay at the same charge.'],
        ['To a plastic drive tray', 'Plastic does not carry a charge away.'],
        ['To the inside of the power supply', 'Nobody works inside a power supply.']),
      check: its02Q('A PCIe x1 network card must go into a desktop, and the only free slot is PCIe x16. Will it work?',
        ['Yes', 'A short PCIe card works in a longer PCIe slot.'],
        ['No, the card must match the slot’s length', 'PCIe does not need the lengths to match.'],
        ['Only with a PCI adapter', 'PCI is a different, older slot.']),
      more: [its02Q('After a repair, a PC’s front power button does nothing, but the PC starts when the board’s pins are bridged. What was most likely left unplugged?',
        ['The front panel header', 'The case’s button plugs into it.'],
        ['The SATA cable', 'That carries drive data, not the button.'],
        ['The M.2 drive', 'A missing drive does not stop the button.'])],
    },
    {
      title: 'Sockets and Processors', at: [7, 8, 9, 10], after: { 10: 'chipSort' },
      check: its02Q('A request asks to put an Intel processor into a board made for AMD. What do you say?',
        ['“It won’t fit. The sockets are different.”', 'Each maker uses its own sockets.'],
        ['“It fits with thermal paste.”', 'Paste is for cooling. It does not change a socket.'],
        ['“It fits in the PCIe slot.”', 'Processors do not go in expansion slots.']),
      more: [its02Q('Task Manager shows 8 cores and 16 logical processors. What explains the 16?',
        ['Multithreading', 'Each core handles two jobs at once.'],
        ['A second socket', 'Two sockets would show as more cores too.'],
        ['ARM', 'The design does not double the count.']),
      its02Q('An older app will not install on a new Windows laptop, and the vendor says “x64 only”. The laptop’s processor uses a different design that is common in phones. Which design?',
        ['ARM', 'Software must be made for it or translated.'],
        ['x86', 'That is the older 32-bit PC design.'],
        ['PCIe', 'That is a slot, not a processor design.'])],
    },
    {
      title: 'Firmware Settings and Encryption', at: [11, 12, 13, 14, 15, 16], swap: { 13: 'firmware', 14: 'shown', 15: 'shown' },
      check: its02Q('A PC starts Windows normally, but nobody can change its boot order without a password. Which password is set?',
        ['BIOS password', 'It guards the firmware settings only.'],
        ['Boot password', 'That one is asked at every start, before Windows.'],
        ['Windows password', 'That one is asked by Windows, not the firmware.']),
      more: [its02Q('A technician is told to clear a laptop’s TPM. BitLocker is on. What must be in hand first?',
        ['The BitLocker recovery key', 'Clearing the TPM loses the keys it holds.'],
        ['A new CMOS battery', 'The clock battery has nothing to do with the TPM.'],
        ['A PCIe card', 'Expansion cards play no part.']),
      its02Q('A company’s certificate servers keep their keys in a separate, tamper-resistant device that many systems share. What is it?',
        ['A hardware security module', 'It makes and guards keys for many systems.'],
        ['A TPM', 'That chip protects one PC.'],
        ['A boot password', 'That is a firmware setting.'])],
    },
    {
      title: 'Expansion Cards and Cooling', at: [17, 18, 19, 20], after: { 20: 'cardPick' },
      check: its02Q('A desktop shuts down under load one week after Desktop Support reseated its processor. What do you name in the escalation as the likely cause?',
        ['Missing or badly applied thermal paste', 'Without it, heat does not reach the heat sink.'],
        ['A full hard drive', 'A full drive slows a PC. It does not overheat it.'],
        ['The wrong boot order', 'That affects starting, not heat.']),
      more: [its02Q('A training team wants to bring a camera’s video into a PC to record classes. Which card do they need?',
        ['A capture card', 'It brings video in from another device.'],
        ['A sound card', 'That handles audio only.'],
        ['A network card', 'That adds a network port.'])],
    },
  ],
  8: [
    {
      title: 'Choosing a Power Supply', at: [0, 1], after: { 1: 'psuPick' },
      warm: its02Q('Which slot does a graphics card use?',
        ['PCIe x16', 'The longest PCIe slot.'],
        ['M.2', 'That slot is for small SSDs.'],
        ['SATA', 'That port is for drive cables.']),
      check: its02Q('A PC moved from the United States to an office in Europe has an older power supply with a slide switch. What must be checked before it is plugged in?',
        ['The input voltage switch', 'It must match the country’s wall power.'],
        ['The 80 PLUS label', 'Efficiency does not change which wall power it accepts.'],
        ['The number of SATA plugs', 'Drive plugs do not matter to the wall outlet.']),
      more: [its02Q('Which output voltage runs a PC’s fans and drive motors?',
        ['12 V', 'Motors and fans use it.'],
        ['3.3 V', 'That one runs chips.'],
        ['110 V', 'That is wall power going in, not what comes out.']),
      its02Q('A file server must stay on while a failed power supply is swapped. What does it need?',
        ['A redundant power supply', 'A second supply carries the load.'],
        ['A modular power supply', 'Detachable cables do not keep a server running.'],
        ['A higher wattage rating', 'More watts do not help when the only supply fails.'])],
    },
    {
      title: 'Memory and Storage: The Missing Pieces', at: [2, 3, 4, 5, 6], after: { 6: 'ramFit' },
      check: its02Q('A request asks for more memory for a laptop whose record says “DDR4 SODIMM”. Stock has DDR4 DIMMs. Will they work?',
        ['No, a DIMM is the desktop size', 'A laptop takes the smaller SODIMM.'],
        ['Yes, the generation matches', 'The generation is only half of it.'],
        ['Yes, with a PCIe adapter', 'Memory does not go in expansion slots.']),
      more: [its02Q('A server’s drive bays hold SAS drives. A technician has a spare SATA drive. Can the server’s SAS controller use it?',
        ['Yes', 'A SAS controller also accepts SATA drives.'],
        ['No, never', 'That is true only the other way around.'],
        ['Only after a full format', 'Formatting does not change the connection.']),
      its02Q('Which hard drive speed would you expect in a server, not in an office PC?',
        ['15,000 rpm', 'The fastest drives are built for servers.'],
        ['5,400 rpm', 'That is a laptop and budget speed.'],
        ['7,200 rpm', 'That is the usual desktop speed.'])],
    },
  ],
  9: [
    {
      title: 'Connections, Accessories and Two Display Words', at: [0, 1, 2, 3, 4, 5, 6], after: { 6: 'linkSort' },
      warm: its02Q('A power supply’s cables all detach, so only the needed ones are connected. What is it called?',
        ['Modular', 'The cables detach.'],
        ['Redundant', 'That means a second supply.'],
        ['Universal', 'That describes input voltage.']),
      check: its02Q('A user’s older iPhone will not charge with her new USB-C cable. Which plug does that iPhone most likely have?',
        ['Lightning', 'iPhones before the iPhone 15 use it.'],
        ['microUSB', 'That was used on older Android phones.'],
        ['Serial', 'That is for setting up equipment, not charging phones.']),
      more: [its02Q('An old laptop’s picture is very dim but visible under a flashlight. Besides the backlight itself, which part may have failed?',
        ['The inverter', 'It powers the backlight in older screens.'],
        ['The digitizer', 'That senses touch.'],
        ['The Wi-Fi antenna', 'That carries the wireless signal.']),
      its02Q('A laptop’s Wi-Fi became weak right after its screen was replaced. What do you name in the escalation?',
        ['The Wi-Fi antenna wires in the lid', 'A screen repair can pinch or unplug them.'],
        ['The pixel density', 'That is sharpness.'],
        ['The inverter', 'That powers an old backlight.'])],
    },
    {
      title: 'The Rest of the Mobile Symptom List', at: [7, 8, 9, 10, 11], swap: { 9: 'mobileMore', 10: 'shown', 11: 'shown' },
      check: its02Q('A laptop’s pointer moves by itself, and the trackpad sits slightly higher than the case. What do you check for first?',
        ['A swollen battery', 'It pushes the trackpad up from below.'],
        ['A worn pen tip', 'The pen is not involved.'],
        ['A full app store cache', 'Storage does not move a pointer.']),
      more: [its02Q('A company phone will not install a new app. Storage is free and the system is current. What is the most likely reason?',
        ['A company restriction', 'Device management can block installs by policy.'],
        ['A damaged charging port', 'Charging does not affect installs.'],
        ['Poor battery health', 'A worn battery does not block the app store.']),
      its02Q('A tablet shows pop-ups, has apps the user never installed, and runs hot. What is the Tier 1 first move?',
        ['Turn off its network connections and report it to Security Operations', 'Those signs point at malware.'],
        ['Factory reset it at once', 'That destroys what Security Operations needs to see.'],
        ['Replace the battery', 'The heat has another cause here.'])],
    },
  ],
  10: [
    {
      title: 'Deploying a Printer or Multifunction Device', at: [0, 1, 2, 3, 4, 5, 6], swap: { 2: 'deployDevice', 3: 'shown', 4: 'shown', 5: 'shown' },
      warm: its02Q('Which connection lets a phone share its cellular data with a laptop as a small Wi-Fi network?',
        ['Hotspot', 'The phone becomes a small Wi-Fi network.'],
        ['NFC', 'That works only at a tap.'],
        ['Serial', 'That is a wired connection for setting up equipment.']),
      check: its02Q('A design team’s proofs must print exactly the same on the office printer and at the print shop. Which driver type suits them?',
        ['PostScript', 'It prints the same on any device that supports it.'],
        ['PCL', 'That one suits fast everyday office pages.'],
        ['A generic text-only driver', 'That prints plain text with no layout.']),
      more: [its02Q('Payroll wants printed pages to stay in the device until the person who sent them is standing there. Which feature is that?',
        ['Secured prints', 'The job is held until its owner releases it.'],
        ['Audit logs', 'Those record what happened. They hold nothing back.'],
        ['Duplex', 'That prints both sides.']),
      its02Q('A user must scan a bound book. Which part of the device does she use?',
        ['The flatbed glass', 'It takes a book or anything that cannot be fed.'],
        ['The automatic document feeder', 'It takes loose pages only.'],
        ['The staple tray', 'That finishes printed packets.'])],
    },
    {
      title: 'Caring for Each Kind of Printer', at: [7, 8], after: { 8: 'printerCare' },
      check: its02Q('A receipt printer feeds paper, but every receipt is blank. The roll was just changed. What is the most likely cause?',
        ['The roll is in upside down', 'Only one side of thermal paper reacts to heat.'],
        ['The ink cartridge is empty', 'A thermal printer has no ink.'],
        ['The ribbon is worn', 'Ribbons belong to impact printers.']),
      more: [its02Q('Which printer marks every copy of a three-part form in one pass?',
        ['Impact', 'Its pins strike hard enough to mark every copy.'],
        ['Laser', 'It does not strike the paper, so nothing reaches the copies.'],
        ['Inkjet', 'It sprays the top sheet only.']),
      its02Q('Before guiding a user to clean a label printer’s heating element, what do you have them do first?',
        ['Switch the printer off and let the head cool', 'It is cleaned cold, with no power.'],
        ['Print ten test labels', 'That heats the head.'],
        ['Remove the driver', 'Drivers have nothing to do with cleaning.'])],
    },
    {
      title: 'Reading a Bad Page', at: [9, 10, 11, 12, 13, 14, 15], swap: { 11: 'badPage', 12: 'shown', 13: 'shown', 14: 'shown' },
      check: its02Q('Every page from a laser printer shows a faint copy of the top of the page again, lower down. What is this symptom called on the exam?',
        ['Double/echo images', 'The image repeats further down the page.'],
        ['Speckling', 'That is scattered dots.'],
        ['Garbled print', 'That is wrong characters or symbols.']),
      more: [its02Q('Copies made through the feeder have a line down every page. Copies made on the flatbed glass are clean. Where is the fault most likely?',
        ['The feeder’s scan glass', 'A mark there shows on every fed page.'],
        ['The toner cartridge', 'Then flatbed copies would show the line too.'],
        ['The print driver', 'A copy does not use the PC’s driver.']),
      its02Q('A printer pulls three sheets at once on most jobs. The paper has been in the tray through a humid week. What do you try first?',
        ['Fan the stack and load fresh paper', 'Damp sheets stick together.'],
        ['Reinstall the driver', 'Drivers do not pull paper.'],
        ['Restart the Print Spooler', 'The queue is not the problem.'])],
    },
  ],
};

/* ---------------------------------------------------- Interactive parts */

// The engine's shared parts and page memory for Module 4.
const its02Kit = () => HdeskLearn.get('its-02').kit;

// A block's sentences, in order (the text keeps its **bold** marks).
const its02Sentences = (value) => value.replace(/\.\s+/g, '.\n').split('\n');

// A list item's own words shown as flip cards: names[i] is the front of item i.
function its02ItemCards(key, names, items, prompt) {
  const k = its02Kit();
  return k.cards(key, names.map((name, i) => ({ name, front: '', back: `<p>${k.text(items[i])}</p>` })), prompt);
}

// Buttons that each show one list item. The list's other items show as written.
// names go with items first.length.. in order; items before and after stay plain.
function its02ItemPicker(key, label, names, items, first = 0) {
  const k = its02Kit();
  const plain = (list) => (list.length ? `<ul>${list.map((item) => `<li>${k.text(item)}</li>`).join('')}</ul>` : '');
  const found = k.seen(key);
  const current = k.ui(`${key}-current`);
  const buttons = names.map((name, i) => k.button('add', key, i, current === String(i), `hdl-find${found.includes(String(i)) ? ' is-seen' : ''}`,
    `${found.includes(String(i)) ? '<i class="ri-check-line" aria-hidden="true"></i> ' : ''}${k.text(name)}`)).join('');
  return `${plain(items.slice(0, first))}<div class="hdl-part"><p class="hdl-part-label">${k.text(label)}</p>
    <div class="hdl-finds">${buttons}</div>
    <div class="hdl-detail" data-live="${key}" aria-live="polite">${current === undefined ? '' : `<p>${k.text(items[first + Number(current)])}</p>`}</div>
    <p class="hdl-count">${found.length} of ${names.length} seen</p></div>${plain(items.slice(first + names.length))}`;
}

// Steps opened one at a time, in order: each step has a name and its own words.
// tail is shown after the last step opens.
function its02Steps(key, label, steps, tail = '') {
  const k = its02Kit();
  const open = Math.min(steps.length, Math.max(1, Number(k.ui(key, '1')) || 1));
  const more = open < steps.length;
  return `<div class="hdl-part"><p class="hdl-part-label">${k.text(label)}</p>
    ${steps.slice(0, open).map(([name, words], i) => `<div class="hdl-walkstep"><h3>${i + 1}. ${k.text(name)}</h3>${words ? `<p>${k.text(words)}</p>` : ''}</div>`).join('')}
    <p class="hdl-count" data-live="${key}" aria-live="polite">${open} of ${steps.length} steps</p>
    ${more ? `<button type="button" class="hdl-continue" data-hdl-set="${key}" data-value="${open + 1}" data-k="${key}-next">Next step: ${k.text(steps[open][0])}</button>` : tail}</div>`;
}

// A drawing of parts on a board: the lit one is the button's pick (page memory only).
const its02Lit = (current, ...ids) => (current !== undefined && ids.includes(current) ? ' is-lit' : '');

// One explorer for each table in `at` (a long table is filed as groups).
// extra: [heading, { first cell: text }] adds one more line to some rows.
function its02Explore(blocks, at, key, hint, noun, extra) {
  const k = its02Kit();
  return at.map((i) => {
    const t = blocks[i].table;
    const data = extra ? { caption: t.caption, head: t.head.concat(extra[0]), rows: t.rows.map((row) => row.concat(extra[1][row[0]] || '')) } : t;
    return k.explorer(`${key}${i}`, data, hint, noun);
  }).join('');
}

// Lessons 4.6 to 4.12: each "which word" button and the table row it highlights.
const ITS02_FINDS = {
  cloud: [['We pay only for the hours the servers ran', 'Metered utilization'], ['Moving 40 TB out to another provider has a fee', 'Ingress/egress'], ['Thousands of companies use the same mail service', 'Multitenancy'], ['A bank wants servers nobody else touches', 'Shared resources vs. dedicated resources']],
  firmware: [['No VM will start on this host', 'Virtualization support'], ['A kiosk must never start from a USB drive', 'USB permissions'], ['Asked for a password before Windows loads', 'Boot password'], ['Windows 11 setup refuses this PC', 'Secure Boot'], ['The PC shuts off when it gets hot', 'Temperature monitoring']],
};

const ITS02_INSTALL_TICKETS = {
  'Clean install': '“This laptop is going to a new employee.”',
  'Upgrade (also called an in-place upgrade)': '“Move me to the new Windows, but I need my apps.”',
  'Repair installation': '“Windows files are damaged, and System File Checker could not fix them.”',
  'Zero-touch deployment': '“My new laptop came to my house. It is asking me to sign in. Is that right?”',
  'Third-party drivers': '“Setup says: we couldn’t find any drives.”',
};

// "Will it fit?": [module, one [fits, why] per PC, in ITS02_PCS order].
const ITS02_PCS = ['DDR4 desktop', 'DDR4 laptop', 'DDR5 desktop'];
const ITS02_FITS = [
  ['DDR4 DIMM', [true, 'Same generation and size.'], [false, 'Size: a laptop takes the smaller SODIMM.'], [false, 'Generation: the notch stops a DDR4 module.']],
  ['DDR4 SODIMM', [false, 'Size: a desktop takes the full-size DIMM.'], [true, 'Same generation and size.'], [false, 'Generation and size: a DDR5 desktop takes a DDR5 DIMM.']],
  ['DDR5 DIMM', [false, 'Generation: the notch stops a DDR5 module.'], [false, 'Generation and size: a DDR4 laptop takes a DDR4 SODIMM.'], [true, 'Same generation and size.']],
];

const ITS02_PARTS = {
  // 4.1 page 1: Type 1 and Type 2.
  types(blocks) {
    return its02ItemCards('types', ['Type 1', 'Type 2'], blocks[2].ul, 'Click to see this kind');
  },
  // 4.1 page 2: why companies use VMs.
  whyUse(blocks) {
    return its02ItemCards('whyuse', ['Testing', 'Risky files', 'Old software', 'Many servers', 'Desktops'], blocks[4].ul, 'Click to see the use');
  },
  // 4.1 page 3: a VM's share of the host. The first sentence always shows.
  share(blocks) {
    const k = its02Kit();
    const lines = its02Sentences(blocks[6].p);
    const found = k.seen('share');
    const current = k.ui('share-current');
    const names = ['Too little', 'Just the share', 'Too much'];
    const extra = { 0: lines[1], 2: lines[2] }[current];
    const buttons = names.map((name, i) => k.button('add', 'share', i, current === String(i), `hdl-find${found.includes(String(i)) ? ' is-seen' : ''}`,
      `${found.includes(String(i)) ? '<i class="ri-check-line" aria-hidden="true"></i> ' : ''}${name}`)).join('');
    const size = { 0: 'little', 1: 'share', 2: 'much' }[current] || 'share';
    return `<div class="hdl-part"><p>${k.text(lines[0])}</p>
      <p class="hdl-part-label">Try it: how much of the host does one VM get?</p>
      <div class="hdl-finds">${buttons}</div>
      <div class="its02-host is-${size}" role="img" aria-label="A host computer with one VM using ${{ little: 'a small', share: 'a fitting', much: 'nearly all' }[size]} part of it"><span class="its02-host-name">Host</span><span class="its02-host-vm">VM</span></div>
      <div class="hdl-detail" data-live="share" aria-live="polite">${extra ? `<p>${k.text(extra)}</p>` : ''}</div>
      ${found.length === names.length ? `<p>${lines.map((line) => k.text(line)).join(' ')}</p>` : ''}</div>`;
  },
  // 4.1 page 4: IaaS, PaaS, SaaS; the vendor manages more at each step.
  cloudLadder(blocks) {
    const k = its02Kit();
    return k.pipeline('cloud', 'The vendor manages more', ['IaaS', 'PaaS', 'SaaS'].map((name, i) => ({ name, detail: blocks[11].ul[i] })));
  },
  // 4.1 page 5: the cloud card sort. Each card has a box per cloud model; a pick says why.
  cloudSort() {
    const k = its02Kit();
    const sort = ITS02_CARD_SORT;
    const options = sort.buckets.map((name) => [name, name]);
    const right = sort.cards.filter((card, i) => k.ui(`sort${i}`) === card.answer).length;
    return `<div class="hdl-part"><p class="hdl-part-label">${k.text(sort.title)}</p><p>${k.text(sort.intro)}</p>${sort.cards.map((card, i) => {
      const picked = k.ui(`sort${i}`);
      const verdict = picked === undefined ? '' : picked === card.answer ? `<strong>Right.</strong> ${k.text(card.why)}` : `<strong>Not quite.</strong> ${k.text(card.ifWrong[picked])}`;
      return `<div class="hdl-sortline"><p>${k.text(card.label)}</p>${k.toggle(`sort${i}`, options, picked)}
        <p class="hdl-verdict" data-live="sort${i}" aria-live="polite">${verdict}</p></div>`;
    }).join('')}<p class="hdl-count">${right} of ${sort.cards.length} in the right box</p>
      <p class="hdl-count" role="status" tabindex="-1" data-k="sort-status">${its02SortSaveFailed && right === sort.cards.length ? '<i class="ri-error-warning-line" aria-hidden="true"></i> Your result didn’t save. Try again.' : ''}</p>${its02SortSaveFailed && right === sort.cards.length ? '<button type="button" class="its01-check-reset" data-its02-sort-retry data-k="sort-retry"><i class="ri-refresh-line" aria-hidden="true"></i> Try again</button>' : ''}</div>`;
  },

  // 4.2 page 1: the four network modes.
  modePick(blocks) {
    return its02ItemPicker('modes', 'Try it: click a network mode.', ['NAT', 'Bridged', 'Internal', 'Host-only'], blocks[2].ul);
  },
  // 4.2 page 2: a snapshot lives on the same disk as its VM.
  diskSwitch(blocks) {
    const k = its02Kit();
    const state = k.ui('disk', 'works');
    return `<div class="hdl-part"><p class="hdl-part-label">Try it: what happens if the disk fails?</p>
      ${k.toggle('disk', [['works', 'Disk Works'], ['fails', 'Disk Fails']], state)}
      <div class="its02-disk is-${state}" role="img" aria-label="${state === 'works' ? 'A host disk holding a VM and its snapshot, both working' : 'A failed host disk: the VM and its snapshot are gone'}">
        <span class="its02-disk-name">Host disk${state === 'works' ? '' : ' (failed)'}</span>
        <span class="its02-disk-item">VM</span><span class="its02-disk-item">Snapshot</span></div>
      <p>${k.text(blocks[5].p)}</p></div>`;
  },
  // 4.2 page 3: seven buttons find the seven first-command items.
  commandFinder(blocks) {
    const k = its02Kit();
    const items = blocks[9].ul;
    return `<div class="hdl-part"><p class="hdl-part-label">Try it: find each idea in the list.</p>${k.finder('first',
      ['What it is', 'Reads or changes', 'Parameter', 'Pipe', 'Evidence', 'First command', 'Simulator'], items, (i) => i, (i) => items[i])}</div>`;
  },

  // 4.3 page 2: what each display symptom points to.
  display(blocks) {
    return its02ItemCards('display', ['Dim', 'Flicker', 'Dots', 'Touch'], blocks[8].ul, 'Click to see the cause');
  },
  // 4.3 page 3: the order to check a webcam or headset.
  camera(blocks) {
    const [shutter, settings, manager] = its02Sentences(blocks[11].p);
    return its02Steps('camera', 'Try it: check in this order.', [['Shutter and Key', shutter], ['Windows Settings', settings], ['Device Manager', manager]]);
  },
  // 4.3 page 4: a swollen battery, in three steps.
  battery(blocks) {
    const s = its02Sentences(blocks[15].p);
    return its02Steps('battery', 'Try it: handle a swollen battery.', [
      ['Spot It', `${s[0]} ${s[1]}`], ['Make It Safe', s[2]], ['Replace It', `${s[3]} ${s[4]}`],
    ]);
  },

  // 4.4 page 1: the board, drawn. Each button lights its part; the six items list below.
  board(blocks) {
    const k = its02Kit();
    const current = k.ui('board-current');
    const lit = { 0: 'board', 1: 'board', 2: 'cpu', 3: 'slots', 4: 'chip', 5: 'cmos' }[current];
    const names = ['Motherboard', 'Sizes', 'CPU', 'Expansion', 'Firmware', 'CMOS battery'];
    return `<div class="hdl-part"><p class="hdl-part-label">Try it: click a part to light it on the board.</p>
      <div class="its02-board${its02Lit(lit, 'board')}" role="img" aria-label="A motherboard with a CPU socket, expansion slots, a firmware chip and a CMOS battery">
        <span class="its02-board-name">Motherboard</span>
        <span class="its02-board-part${its02Lit(lit, 'cpu')}">CPU socket</span>
        <span class="its02-board-part${its02Lit(lit, 'slots')}">PCIe slots</span>
        <span class="its02-board-part${its02Lit(lit, 'chip')}">BIOS/UEFI chip</span>
        <span class="its02-board-part${its02Lit(lit, 'cmos')}">CMOS battery</span></div>
      ${k.finder('board', names, blocks[2].ul, (i) => i, (i) => blocks[2].ul[i])}</div>`;
  },
  // 4.4 page 2: six memory ideas.
  memory(blocks) {
    return its02ItemCards('memory', ['RAM', 'Shapes', 'Generations', 'ECC', 'Pairs', 'Running out'], blocks[4].ul, 'Click to see this idea');
  },
  // 4.4 page 3: the five RAID levels (items 5 to 9); the other items stay a list.
  raid(blocks) {
    return its02ItemPicker('raid', 'Try it: click a RAID level.', ['RAID 0', 'RAID 1', 'RAID 5', 'RAID 6', 'RAID 10'], blocks[6].ul, 4);
  },
  // 4.4 page 5: LCD, OLED and Mini-LED (items 1 to 3); items 4 to 6 stay a list.
  panels(blocks) {
    return its02ItemPicker('panels', 'Try it: click a panel type.', ['LCD', 'OLED', 'Mini-LED'], blocks[10].ul);
  },
  // 4.4 page 6: items 1 and 2 stay plain; item 3 opens step by step, then shows whole.
  replace(blocks) {
    const k = its02Kit();
    const [first, second, third] = blocks[12].ul;
    const pieces = third.split(/,\s+/);
    const tail = `<p>${k.text(third)}</p>`;
    return `<ul>${[first, second].map((item) => `<li>${k.text(item)}</li>`).join('')}</ul>${its02Steps('replace', 'Try it: before any replacement, in order.',
      ['Power off', 'Unplug', 'Disconnect the battery', 'ESD protection', 'Maker’s guide'].map((name, i) => [name, pieces[i]]), tail)}`;
  },
  // 4.4 page 7: each symptom row opens its cause and first action.
  symptoms(blocks) {
    return its02Kit().explorer('symptoms', blocks[14].table, 'Click each symptom.', 'symptoms');
  },

  // 4.5 page 4: the seven laser steps. The lead sentence stays above.
  laserSteps(blocks) {
    const k = its02Kit();
    const lead = blocks[15].p.split(':')[0];
    const names = ['processing', 'charging', 'exposing', 'developing', 'transferring', 'fusing', 'cleaning'];
    return `<p>${k.text(`${lead}:`)}</p>${k.pipeline('laser', 'Click each step, in order.', names.map((name, i) => ({ name: name[0].toUpperCase() + name.slice(1), detail: `Step ${i + 1} of ${names.length}: ${name}.` })))}`;
  },
  // 4.5 page 4: inkjet, thermal and impact printers.
  otherPrinters(blocks) {
    return its02ItemCards('printers', ['Inkjet', 'Thermal', 'Impact'], blocks[17].ul, 'Click to see this printer');
  },

  // Stands in for a later group table that the part on the first one already covers.
  shown() {
    return '';
  },

  // 4.6 page 1.
  vmPurpose() {
    return its02Kit().sorter('purpose', 'Try it: which purpose is it?', [
      ['A payroll program from 2009 that only runs on an old Windows', 'Legacy Software', 'The old system runs inside a VM on a new PC.'],
      ['Open an email attachment nobody trusts', 'Sandbox', 'It is cut off from everything that matters.'],
      ['A Linux tool a developer needs on a Windows laptop', 'Cross-Platform', 'One platform runs another’s system.'],
      ['An accounting app that won’t install on Windows 11', 'Legacy Software', 'It needs the older system it was made for.'],
    ], ['Sandbox', 'Legacy Software', 'Cross-Platform'].map((name) => [name, name]));
  },
  // 4.6 page 2: the table, with a button per question.
  cloudWords(blocks) {
    return its02Kit().rowFinder(blocks, [6], 'cloudWords', 'Which word answers this?', ITS02_FINDS.cloud);
  },

  // 4.7 page 1.
  bootPick() {
    return its02Kit().pickLines('boot', 'Pick One', [
      ['Install Windows on one new PC at your desk.', ['USB', 'Multiboot', 'Network'], 'USB'],
      ['Install the same image on 40 PCs in a training room.', ['USB', 'Network', 'Internet-based'], 'Network'],
      ['A Mac with an erased drive and no install media.', ['Multiboot', 'External drive', 'Internet-based'], 'Internet-based'],
      ['One PC that must start either Windows or Linux.', ['Network', 'Multiboot', 'Internal partition'], 'Multiboot'],
    ]);
  },
  // 4.7 page 2: each type opens its other two cells and, for some, a ticket.
  installTypes(blocks) {
    return its02Explore(blocks, [8, 9, 10], 'install', 'Click each type.', 'types', ['A ticket', ITS02_INSTALL_TICKETS]);
  },
  // 4.7 page 3: MBR against GPT, then the line about a 4 TB drive.
  partitionStyle(blocks) {
    const k = its02Kit();
    const picked = k.ui('mbrgpt-current') !== undefined;
    return `${k.explorer('mbrgpt', blocks[13].table, 'Click each row.', 'rows')}
      <p data-live="mbrline" aria-live="polite">${picked ? 'A 4 TB drive shows only 2 TB: it was set up as MBR.' : ''}</p>`;
  },
  // 4.7 page 4.
  upgradeReady() {
    return its02Kit().verifyFlow('Ready to upgrade tonight?', [
      { title: 'Question 1', text: 'Are the user’s files backed up, and does the backup open?' },
      { title: 'If No', text: 'Stop. Back up first.', tone: 'stop' },
      { title: 'If Yes: Question 2', text: 'Is every app listed for the new version?' },
      { title: 'If No', text: 'Note the app in the ticket for Desktop Support. They decide.', tone: 'stop' },
      { title: 'If Yes: Question 3', text: 'Does the PC meet the requirements, with free space?' },
      { title: 'If No', text: 'Report it. The upgrade waits.', tone: 'stop' },
      { title: 'If Yes', text: 'Ready. Say so in the ticket, with what you checked.', tone: 'go' },
    ]);
  },

  // 4.8 page 1: the steps open in order.
  openCase() {
    return its02Steps('openCase', 'Try it: before you open the case.',
      ['Shut down and unplug', 'Hold the power button', 'Put the PC on the mat', 'Clip the strap to bare metal'].map((name) => [name, '']),
      '<p>Now you can touch a part, by its edges.</p>');
  },
  // 4.8 page 2.
  safeStop() {
    return its02Kit().sorter('safe', 'Try it: safe, or stop?', [
      ['Carrying a 14 lb monitor close to your body', 'Safe', 'Light, close, and no twisting.'],
      ['Lifting a 48 lb printer alone, bending at the waist', 'Stop', 'Get a cart and a second person.'],
      ['A power strip plugged into another power strip', 'Stop', 'That is a fire risk. Report it.'],
      ['Cables tied and run behind the desk', 'Safe', 'Nobody can trip on them.'],
      ['Blowing dust out of a PC with no eye protection', 'Stop', 'Goggles and a mask first.'],
    ], [['Safe', 'Safe'], ['Stop', 'Stop']]);
  },

  // 4.9 page 1: the board again, with seven connector buttons.
  boardLinks(blocks) {
    const k = its02Kit();
    const current = k.ui('conn-current');
    const names = ['PCI', 'PCIe', 'SATA', 'eSATA', 'M.2', 'Power', 'Headers'];
    const rows = [3, 4, 5].flatMap((i) => blocks[i].table.rows);
    return `<div class="its02-board" role="img" aria-label="A motherboard with PCI and PCIe slots, SATA and eSATA ports, an M.2 slot, power connectors and headers">
        <span class="its02-board-name">Motherboard</span>
        ${['PCI slot', 'PCIe slots', 'SATA ports', 'eSATA port', 'M.2 slot', 'Power connectors', 'Headers'].map((part, i) => `<span class="its02-board-part${its02Lit(current, String(i))}">${part}</span>`).join('')}</div>
      ${its02ItemPicker('conn', 'Try it: click a connector to light it on the board.', names, rows.map((row) => row[1]))}`;
  },
  // 4.9 page 2.
  chipSort() {
    return its02Kit().sorter('arch', 'Try it: x64 or ARM?', [
      ['A Northstar desktop PC', 'x64', 'Today’s PCs use the 64-bit design.'],
      ['A phone', 'ARM', 'Low power and low heat.'],
      ['A thin laptop with all-day battery and no fan', 'ARM', 'Less heat means no fan is needed.'],
      ['A server running Windows Server', 'x64', 'Most servers use it.'],
    ], [['x64', 'x64'], ['ARM', 'ARM']]);
  },
  // 4.9 page 3: the three settings tables, with a button per ticket.
  firmware(blocks) {
    return its02Kit().rowFinder(blocks, [13, 14, 15], 'firmware', 'Which setting is behind this?', ITS02_FINDS.firmware);
  },
  // 4.9 page 4.
  cardPick() {
    return its02Kit().sorter('card', 'Try it: which card?', [
      ['A third monitor for a designer', 'Video', 'A video card drives the monitors.'],
      ['Record a trainer’s camera into a PC', 'Capture', 'A capture card brings video in from another device.'],
      ['A second wired connection for a server', 'Network', 'A network interface card can add a second network port.'],
      ['Studio-quality microphone inputs', 'Sound', 'A sound card adds better audio, or more audio ports.'],
    ], ['Video', 'Capture', 'Network', 'Sound'].map((name) => [name, name]));
  },

  // 4.10 page 1.
  psuPick() {
    const right = '550 W, 80 PLUS Gold, with a graphics plug';
    return its02Kit().pickLines('psu', 'Pick One', [['A PC needs 380 watts and has a graphics card with its own power plug.',
      ['300 W with no graphics plug', right, '550 W with its input switch set to 230 V in a 120 V office'], right,
      'Enough wattage with room to spare, the right plug, and no switch to get wrong.']]);
  },
  // 4.10 page 2: each box opens to Fits or Does not fit, in words.
  ramFit() {
    const k = its02Kit();
    const open = k.seen('fit');
    return `<div class="hdl-part"><p class="hdl-part-label">Will it fit? Click a box.</p>
      <div class="its10-table-wrap" tabindex="0" role="region" aria-label="Will it fit?"><table class="its10-table"><thead><tr><th scope="col">Module</th>${ITS02_PCS.map((pc) => `<th scope="col">A ${pc}</th>`).join('')}</tr></thead>
      <tbody>${ITS02_FITS.map(([module, ...cells], r) => `<tr><th scope="row">${module}</th>${cells.map(([fits, why], c) => {
      const key = `${r}-${c}`;
      const shown = open.includes(key);
      const inner = `<span class="its01-sr-only">${module} in a ${ITS02_PCS[c]}: </span>${shown ? `<strong>${fits ? 'Fits' : 'Does not fit'}.</strong> ${why}` : 'Show'}`;
      return `<td>${k.button('add', 'fit', key, shown, 'hdl-find', inner, 'aria-expanded')}</td>`;
    }).join('')}</tr>`).join('')}</tbody></table></div>
      <p class="hdl-count" data-live="fit" aria-live="polite">${open.length} of 9 boxes opened</p></div>`;
  },

  // 4.11 page 1.
  linkSort() {
    return its02Kit().sorter('link', 'Try it: which connection?', [
      ['Tap a badge on a reader', 'NFC', 'NFC works at a tap.'],
      ['Pair a pen with a tablet', 'Bluetooth', 'Bluetooth works after pairing, and pens use it.'],
      ['Get a laptop online from a phone on a train', 'Hotspot', 'The phone shares its cellular data with the laptop.'],
      ['A new laptop’s charger, which plugs in either way up', 'USB-C', 'New laptops use USB-C.'],
    ], ['NFC', 'Bluetooth', 'Hotspot', 'USB-C'].map((name) => [name, name]));
  },
  // 4.11 page 2.
  mobileMore(blocks) {
    return its02Explore(blocks, [9, 10, 11], 'mobile', 'Click each symptom.', 'symptoms');
  },

  // 4.12 page 1.
  deployDevice(blocks) {
    return its02Explore(blocks, [2, 3, 4, 5], 'deploy', 'Click each row.', 'rows');
  },
  // 4.12 page 2.
  printerCare() {
    return its02Kit().sorter('care', 'Try it: which printer?', [
      ['Apply the maintenance kit at the page count', 'Laser', 'The maintenance kit is part of laser printer care.'],
      ['Clean the heating element with the power off', 'Thermal', 'A thermal printer’s heating element is cleaned with the power off.'],
      ['Replace the ribbon', 'Impact', 'Impact printers strike through a ribbon.'],
      ['Run a printhead cleaning for missing lines', 'Inkjet', 'Cleaning the printheads is part of inkjet care.'],
      ['The roll is in upside down, so the page is blank', 'Thermal', 'Only one side of thermal paper reacts to heat.'],
    ], ['Laser', 'Inkjet', 'Thermal', 'Impact'].map((name) => [name, name]));
  },
  // 4.12 page 3.
  badPage(blocks) {
    return its02Explore(blocks, [11, 12, 13, 14], 'bad', 'Click each symptom.', 'symptoms');
  },
};
