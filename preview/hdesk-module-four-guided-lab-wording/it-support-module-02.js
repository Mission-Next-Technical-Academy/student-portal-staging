/* Module 4 (key its-02) — IT Help Desk & Career Accelerator ('it-support').
 * Fictional org, tickets and policy text; no real systems are involved.
 *
 * This file holds the Learn It content and Module 4's labs:
 *   - Lesson 4.1: Reading 1 (virtualization and the cloud), with a diagram
 *     and the cloud models card sort.
 *   - Lesson 4.2: what to know before you build (network modes, snapshots,
 *     servers) and "Your first commands" with the commands table. It has no
 *     "Reading N" heading; its saved done mark is its-02-reading-1b.
 *   - Lessons 4.3 and 4.4: the filed lesson its-02-lesson-03 holds Reading 2
 *     (docks, monitors, peripherals, battery safety) and Reading 2b (the parts
 *     inside a computer, with the 5.4 symptom table; its done mark is
 *     its-02-reading-2b).
 *   - Lesson 4.5: Reading 3 (printers, in the right order, with a printer
 *     care section).
 *   - Knowledge Checks 4.6 (virtual machines), 4.7 (hardware) and 4.8 (A+),
 *     each a screen of its own, with a 70% pass mark.
 *   - The labs' state and cards, drawn further down this file.
 *
 * The shared engine (it-support-learn-engine.js) draws Module Home, the
 * lessons one page at a time (pages: it-support-module-02-player.js), the
 * Knowledge Check screens and the Prove It screen from this data.
 *
 * Block types (HdeskLearn's blocks): h (sub-heading), h5 (a smaller heading
 * under it), p, ul, ol, note ({ title, text }), table ({ caption, head, rows })
 * and diagram (a key of ITS02_DIAGRAMS). cardsort and check blocks are not
 * drawn by the engine: the card sort is a part of the player's data and each
 * check is a Knowledge Check step. In p, ul, ol and table text, **...** is
 * emphasized and `...` is inline code. bin/its-curriculum-check.js reads each
 * lesson's title and minutes from this file: they must match portal/data.js.
 */

const ITS02_SOURCES = [
  { title: 'Hyper-V technology overview', org: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/windows-server/virtualization/hyper-v/hyper-v-technology-overview', note: 'Official reference for the virtualization concepts and VM-building lab in this module.' },
  { title: 'CompTIA A+ Certification', org: 'CompTIA', url: 'https://www.comptia.org/certifications/a', note: 'A public reference for the certification this course’s content lines up with. No certification exam is required to finish the program.' },
];

const ITS02_OBJECTIVE = 'By the end of this module you can explain what virtualization and the cloud are, why companies use them, and what resources a virtual machine needs. You can support users on virtual desktops and cloud apps. You can triage docks, monitors, webcams, headsets, and Bluetooth devices, and handle battery hazards safely. You can add a network printer, clear a stuck queue, and fix offline printers in the right order. A+ Core 1 (220-1201): 1.1, 1.2, 3.1, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8, 4.1, 4.2, 5.4, 5.6';

const ITS02_LESSONS = [
  {
    id: 'its-02-lesson-01', number: '4.1', icon: 'ri-cpu-line',
    title: 'Virtualization Fundamentals & Building Your First VM', minutes: 240,
    learn: [
      'Explain what a virtual machine, a host, a guest and a hypervisor are',
      'Say why companies use virtual machines, and what resources each one needs',
      'Tell SaaS, IaaS and PaaS apart, and know who fixes what in each',
    ],
    blocks: [
      { h: 'Reading 1 · Virtualization and the Cloud: What, Why and What It Takes' },
      { p: 'A **virtual machine (VM)** is a complete computer made of software, running inside a real one. The real computer is the **host**. The VM is the **guest**.' },
      { p: 'The **hypervisor** is the software that shares the host’s CPU, memory (RAM), disk and network among its guests. There are two kinds:' },
      { ul: [
        '**Type 1** (“bare-metal”) hypervisors run straight on server hardware in data centers. Examples: VMware ESXi and Microsoft Hyper-V.',
        '**Type 2** (“hosted”) hypervisors are apps on a normal operating system. VirtualBox is an example.',
      ] },
      { h5: 'Why Companies Use VMs' },
      { ul: [
        'Testing updates safely before they reach real users.',
        '**Sandboxing** a risky file, so it can’t touch anything that matters.',
        'Running old software that needs an old setup.',
        'Packing many servers onto one machine.',
        '**VDI** (Virtual Desktop Infrastructure): the user’s whole Windows desktop runs on a server, and they reach it from any device.',
      ] },
      { h5: 'What a VM Needs' },
      { p: 'Every VM needs its own share of RAM, CPU cores and disk. Give it too little and it crawls. Give it too much and the host starves, because every guest’s share comes out of the host.' },
      { p: 'The host’s CPU must also have virtualization switched on in its firmware, or no VM will start.' },
      { ul: [
        'A **snapshot** is a checkpoint before a risky change. It is not a backup.',
        '**Containers** package one app and share the host’s operating system, so they’re lighter than VMs.',
      ] },
      { h5: 'The Cloud' },
      { p: 'The **cloud** is someone else’s data center, used over the internet and paid for by use. Three models differ in how much you manage:' },
      { ul: [
        '**IaaS** rents you servers and storage. You manage the operating system.',
        '**PaaS** gives you a ready platform for your own code.',
        '**SaaS** is a finished app you just use, like Microsoft 365 or ServiceNow.',
      ] },
      { diagram: 'cloud' },
      { p: '**Public**, **private**, **hybrid** and **community** clouds differ in who shares the infrastructure. Northstar is hybrid: its own on-site servers plus Microsoft 365.' },
      { p: 'Exam words to know: shared resources, **rapid elasticity** (grows and shrinks with demand), **metered utilization** (pay for what you use), high availability, and **file synchronization** (OneDrive).' },
      { p: 'For support, SaaS means the vendor fixes the service. So your first job is telling a vendor outage from a problem on the user’s own computer.' },
      { cardsort: true },
    ],
    comingUp: 'Build NS-TEST-W11, a Windows client VM, step by step in the simulator (Lab 4.9).',
  },
  {
    id: 'its-02-lesson-02', number: '4.2', icon: 'ri-history-line',
    title: 'VM Snapshots, Recovery & Building a Server Environment', minutes: 240,
    learn: [
      'Pick the right network mode for what a VM needs to reach',
      'Use a snapshot as a checkpoint, and know why it is not a backup',
      'Say what a server does, and run your first six commands safely',
    ],
    blocks: [
      { h: 'Before You Build: Network Modes, Snapshots and Servers' },
      { h5: 'Network Modes' },
      { p: 'Each VM gets a network mode. It decides who the VM can talk to.' },
      { ul: [
        '**NAT:** the VM reaches the internet through the host.',
        '**Bridged:** the VM looks like another PC on the network.',
        '**Internal:** VMs talk only to each other.',
        '**Host-only:** VMs and the host only.',
      ] },
      { diagram: 'modes' },
      { h5: 'Snapshots' },
      { p: 'A snapshot is a checkpoint before a risky change, not a backup: it lives on the same disk. If the disk fails, the VM and its snapshots go together.' },
      { h5: 'Servers' },
      { p: 'A server runs roles for many users: files, printing, the directory. You’ll work in Server Manager in Module 7.' },
      { h: 'Your First Commands' },
      { ul: [
        'PowerShell is Windows’ command line. You type one command, press Enter and read what comes back.',
        'Most commands are a verb and a noun joined by a dash. `Get-` commands only read: they change nothing, so they’re safe to run. `Stop-`, `Start-`, `Set-` and `Remove-` commands change something, so run them only when the KB article or your coach says to.',
        'A parameter starts with a dash and narrows the command: `-Name`, `-PrinterName`, `-Port`.',
        'The pipe `|` hands one command’s result to the next: `Get-Printer -Name NS-HR-LABEL01 | Format-List Name, PortName, DriverName` gets one printer, then lists three facts about it.',
        'Read the output for the one line that answers your question, and copy that line into your work note as evidence.',
        'Your first command is `ping` followed by an address, typed in a VM’s console in Lab 4.10: it asks another machine to answer.',
        'In the simulator, PowerShell opens from the ticket, already connected to the user’s computer. It is a training shell: if it doesn’t know a command it says so and lists the ones it supports.',
      ] },
      { table: {
        caption: 'The commands Module 4 uses',
        head: ['Command', 'What it tells you or does', 'Changes anything?'],
        rows: [
          ['`ping 10.0.5.10`', 'Whether one machine can reach another: replies, or “Request timed out”', 'No'],
          ['`Get-Service Spooler`', 'Whether the Print Spooler service is Running or Stopped', 'No'],
          ['`Get-PrintJob -PrinterName NS-HR-MFP01`', 'The jobs waiting for that printer on this computer, and which one is in Error', 'No'],
          ['`Stop-Service Spooler` then `Start-Service Spooler`', 'Restarts the service every print job passes through', 'Yes: only when a job won’t cancel'],
          ['`Get-Printer -Name NS-HR-LABEL01 | Format-List Name, PortName, DriverName`', 'Which port and which driver the printer uses', 'No'],
          ['`Test-NetConnection 10.20.70.20 -Port 9100`', 'Whether this computer can reach the printer on its print port (`TcpTestSucceeded : True`)', 'No'],
        ],
      } },
      { p: 'Three words in the table come back in Lesson 4.5. The **Print Spooler** is the Windows service every print job passes through. A **port** is the address and channel the computer uses to reach the printer. The **driver** translates documents for that printer.' },
      { p: 'Commands are a job skill, and a head start on A+ Core 2. Core 1 tests what they reveal (ports, drivers, connectivity), not the commands themselves.' },
      { p: 'In this module the coach shows each command in full, so you can type it exactly.' },
      { check: 'build' },
    ],
    comingUp: 'Snapshot your client VM, build a server VM, ping both ways and help a user on a virtual desktop (Lab 4.10).',
  },
  {
    id: 'its-02-lesson-03', number: '4.3', icon: 'ri-hard-drive-2-line',
    title: 'Windows Device & Storage Management', minutes: 90,
    // This filed lesson holds Readings 2 (Lesson 4.3) and 2b (Lesson 4.4): each
    // reading's What You'll Learn lines sit on its heading block.
    blocks: [
      { h: 'Reading 2 · Docks, Monitors, Peripherals and Battery Safety', learn: [
        'Work out why everything on a dock is dead, starting where the power comes in',
        'Check a webcam, headset or Bluetooth device in the right order',
        'Handle a swollen battery safely',
      ] },
      { h5: 'Docks and Monitors' },
      { p: 'A **docking station** adds power, monitors, Ethernet and USB through one cable. A **port replicator** is simpler.' },
      { p: '**USB-C is a shape.** Whether it carries video or charging depends on the port. Thunderbolt ports (lightning-bolt icon) do everything.' },
      { p: '**When everything on a dock is dead,** check the dock’s power and light first. Then check the cable and the port.' },
      { diagram: 'dock' },
      { p: '**Monitor says “No signal”?** Work through these:' },
      { ol: [
        'The monitor’s **Input/Source** button.',
        'The cable.',
        '**Win + P**: choose Extend or Duplicate.',
        '**Settings › Display › Detect**.',
      ] },
      { p: 'What a display symptom points to:' },
      { ul: [
        '**Dim but visible** means the backlight.',
        '**Flicker** means the cable or the refresh rate.',
        '**Dead pixels** means the panel.',
        '**Touch not responding** means the digitizer.',
      ] },
      { p: 'Escalate hardware faults to Desktop Support.' },
      { h5: 'Webcams, Headsets and Bluetooth' },
      { p: 'For a webcam or headset, check the privacy shutter and the camera or mute key. Then check **Settings › Privacy & security › Camera/Microphone**. Then look at the device in Device Manager.' },
      { p: 'A yellow triangle with **Code 10** (cannot start) or **Code 43** (stopped because it reported problems) points at the driver or the device. If the driver’s date matches a recent update, use **Roll Back Driver**.' },
      { p: 'For **Bluetooth**, remove the device and pair it again from scratch.' },
      { h5: 'Battery Safety' },
      { p: 'A **swollen battery** is a fire risk. Signs: a lifted trackpad, gaps in the case, heat. The user saves their work, unplugs, shuts down, and puts the device on a hard surface. The battery is then replaced. It is never charged or pressed on.' },
      { p: '**ESD:** static can kill parts, so anyone opening a device wears a wrist strap. Desk-side work like this is Tier 2, or follows a KB article.' },
      { h: 'Reading 2b · Inside the Computer: Parts a Tier 1 Technician Names and Checks', learn: [
        'Name the parts inside a computer and say what a laptop or phone symptom points to',
      ] },
      { p: 'You won’t open many cases at Northstar: work inside a computer goes to Desktop Support. But you’ll name parts on every hardware ticket, read their specs in the asset record, and tell a user what’s happening. This lesson gives you the words.' },
      { p: '**The board and the brain.**' },
      { ul: [
        'The **motherboard** connects everything.',
        'Desktops use sizes called **ATX**, **micro-ATX** and **mini-ITX**; a part made for one size may not fit another.',
        'The **CPU** sits in a **socket** that matches its family.',
        '**Expansion cards** (an extra network card, a graphics card, a capture card) go into **PCIe** slots.',
        'The **BIOS/UEFI** firmware starts the computer and holds settings such as the boot order, **Secure Boot** and the **TPM** (a chip that stores encryption keys, such as BitLocker’s).',
        'A small **CMOS battery** keeps the clock when the PC is unplugged.',
      ] },
      { p: '**Memory.**' },
      { ul: [
        '**RAM** holds what’s open right now.',
        'Desktops use full-size **DIMMs**; laptops use small **SODIMMs**.',
        'Each generation (**DDR4**, **DDR5**) has its own notch, so they don’t mix.',
        '**ECC** memory catches and corrects small errors and is common in servers.',
        'Matching modules in pairs lets the board use **dual channel**, which is faster.',
        'When RAM runs out, Windows uses the disk as **virtual memory**, which is much slower.',
      ] },
      { p: '**Storage.**' },
      { ul: [
        'A **hard drive (HDD)** spins (5,400 to 15,000 rpm) and is cheap per gigabyte.',
        'An **SSD** has no moving parts: a **SATA** SSD is fast; an **NVMe** SSD in an **M.2** slot is several times faster.',
        'Drives come in **2.5-inch** (laptop size) and **3.5-inch** (desktop size).',
        '**RAID** spreads data over several disks.',
        '**RAID 0** is fast with no protection.',
        '**RAID 1** mirrors two disks.',
        '**RAID 5** survives one failed disk (three or more disks).',
        '**RAID 6** survives two.',
        '**RAID 10** is mirrored pairs, fast and protected.',
        'A “degraded” array is running without its protection, so you escalate at once.',
        'Removable storage (flash drives, SD cards, optical discs) carries files; it isn’t for running Windows.',
        'Drive *problems* are Module 5’s: here you name the parts.',
      ] },
      { p: '**Power.**' },
      { ul: [
        'The **power supply (PSU)** turns wall power into what the parts need.',
        'Its **wattage** must cover every part.',
        'It needs the right **connectors** (the 24-pin board connector, CPU power, PCIe power for graphics cards, SATA power for drives).',
        'Servers often have **redundant** supplies, so one can fail without stopping the server.',
        'Some supplies switch between 110 and 220 volts; most switch automatically.',
      ] },
      { p: '**Displays.**' },
      { ul: [
        '**LCD** panels need a backlight: **IPS** has the best color and viewing angles, **TN** is fast and cheap, **VA** has deep blacks.',
        '**OLED** pixels make their own light.',
        '**Mini-LED** is an LCD with many small backlight zones.',
        'What matters on a spec sheet: **resolution** (1920 × 1080 and up), **refresh rate** (60 Hz and up; higher is smoother), **brightness** (nits) and **color gamut**.',
        'A touch screen has a **digitizer** layer over the panel.',
        'In a laptop, a failed **backlight** leaves a picture you can just see with a flashlight.',
      ] },
      { p: '**Laptops and phones: parts and replacement.**' },
      { ul: [
        'Business laptops let Desktop Support replace the **battery**, **keyboard**, **RAM**, the **SSD** and the **wireless card**.',
        'Many have a **fingerprint reader** or face camera for **biometric** sign-in, **NFC** for tapping a badge or phone, and a **webcam privacy shutter**.',
        'Before any replacement: power off, unplug, disconnect the internal battery, use **ESD** protection (a wrist strap or mat), and follow the maker’s guide.',
      ] },
      { p: '**When a laptop or phone misbehaves (5.4):**' },
      { table: {
        caption: 'When a laptop or phone misbehaves',
        head: ['Symptom', 'Likely cause', 'Tier 1 first action'],
        rows: [
          ['Battery drains by midday, device warm', 'An app using power in the background, or battery wear', 'Check battery use by app; update, restrict or remove that app; check battery health'],
          ['Case bulging, device hot', 'Swollen battery', '**Power off, don’t charge**, keep it away from people; escalate (Lesson 4.3)'],
          ['Won’t charge', 'Charger, cable, damaged port', 'Known-good charger and cable; look at the port; escalate a damaged port'],
          ['Taps land in the wrong place or by themselves', 'Damaged digitizer', 'Escalate for repair; a picture that looks fine doesn’t rule it out'],
          ['Cracked screen', 'Physical damage', 'Escalate; back up first if the device still works'],
          ['Got wet', 'Liquid damage', 'Power off, don’t charge; escalate'],
          ['Poor or no connectivity', 'Airplane mode, Wi-Fi or Bluetooth off, out of range', 'Check the settings first (Module 8 for phones)'],
        ],
      } },
    ],
    // Reading 2b ends this filed lesson, so this line shows on Lesson 4.4's Done card only (comingUpOnLast).
    comingUp: 'In Lab 4.11, fix camera, monitor and printer problems. Then work four more tickets in Lab 4.12.',
  },
  {
    id: 'its-02-lesson-04', number: '4.4', icon: 'ri-printer-line',
    title: 'Printer & Peripheral Triage', minutes: 90,
    learn: [
      'Tell a shared printer from one installed by address, and what a driver does',
      'Fix a printing problem in the right order',
      'Know which print problems are a part or a supply, not a setting',
      'Say how each kind of printer is kept working',
    ],
    blocks: [
      { h: 'Reading 3 · Printers: Deploy, Queue, Offline, in the Right Order' },
      { h5: 'How a Printer Is Set Up' },
      { p: 'Office printers are usually shared from a **print server**, with a path like `\\\\NS-PRINT01\\NS-HR-MFP01`. The server installs the driver automatically.' },
      { p: 'A direct install uses a **Standard TCP/IP port** with the printer’s IP address. Raw printing uses TCP **port 9100**.' },
      { p: 'Windows can also set a printer up by itself on a **WSD port** (Web Services for Devices), which finds the printer automatically.' },
      { p: 'Company printers installed by address are meant to stay on their Standard TCP/IP port; **Printer properties › Ports** shows which port a printer is using.' },
      { p: 'The **driver** translates documents for the printer. The wrong one prints pages of random symbols.' },
      { p: '**Multifunction devices (MFDs)** also scan to email or to a folder. They can hold jobs until the user badges in (**secure print**).' },
      { p: 'Common settings tickets: duplex, tray and paper size. “Letter vs A4” leaves jobs stuck at “Load paper”.' },
      { h5: 'The Fix Order' },
      { p: 'Every job passes through the **Print Spooler** service. Fix a printing problem in this order:' },
      { ol: [
        'Cancel the stuck job.',
        'If it won’t cancel, stop the spooler, clear the stuck job, then start the spooler again.',
        'Check that **Use Printer Offline** isn’t ticked. A queue can also be **Paused**: the jobs wait and nothing is lost. Resume it from the queue’s Printer menu (untick **Pause Printing**); don’t delete the jobs.',
        'Check the printer itself: paper, jam, error screen, network.',
      ] },
      { diagram: 'print' },
      { p: 'Done backwards, the same broken job is sent again.' },
      { h5: 'Keeping Printers Working' },
      { p: 'Printers need care, not just fixes. Tier 1 replaces **consumables** when a KB says so (toner, ink, paper, ribbons); Desktop Support fits **maintenance kits** and inner parts.' },
      { p: '**Laser printers** make a page in seven steps: **processing**, **charging**, **exposing**, **developing**, **transferring**, **fusing** and **cleaning**.' },
      { ul: [
        'Toner sits on the page as powder until the hot **fuser** melts it on, so smudged pages that rub off point at the fuser.',
        'A **maintenance kit** (fuser, rollers) is replaced at the page count the printer shows, and after it the printer is **calibrated**.',
      ] },
      { ul: [
        '**Inkjet printers:** replace cartridges; run the **print-head cleaning** and nozzle check when lines are missing; calibrate after a new head; clear jams gently.',
        '**Thermal printers** (labels and receipts): replace the heat-sensitive paper the right way up; clean the heating element with the cleaning pen; remove dust and label glue; keep the paper away from heat.',
        '**Impact printers** (multi-part forms): replace the ribbon; the print head wears; use the right multi-part paper.',
      ] },
      { h5: 'Print Quality' },
      { p: 'Smears, streaks, faded or blank pages are usually a supply or a part. The printer’s **supplies page** shows what’s low. Hardware repairs go to the print vendor.' },
    ],
    comingUp: 'Take the three Knowledge Checks. Then, in Lab 4.11, fix a stuck queue and an offline printer, and add a printer by its address.',
  },
];

const ITS02_CARD_SORT = {
  title: 'Cloud models card sort',
  intro: 'Put each service in the box that matches how much you manage: pick a box under each card. Knowing who manages what tells you who fixes it. Not graded: a wrong box tells you why, and you try again.',
  buckets: ['SaaS', 'IaaS', 'PaaS'],
  cards: [
    { id: 'azure-vm', label: 'An Azure VM', answer: 'IaaS',
      why: 'An Azure VM is a rented server. You manage its operating system, and the vendor manages the hardware. Knowing who manages what tells you who fixes it: a bad Windows setting on that VM is yours.',
      ifWrong: {
        SaaS: 'With this model you only use a finished app, and the vendor manages all of it. An Azure VM is a blank server that you set up.',
        PaaS: 'With this model the vendor already manages the operating system for you, and you only bring code. On an Azure VM, the operating system is yours to manage.',
      } },
    { id: 'web-platform', label: 'A web-app platform', answer: 'PaaS',
      why: 'A web-app platform runs your code for you, with the servers and operating system already managed. Knowing who manages what tells you who fixes it: the vendor fixes the platform and you fix your own code.',
      ifWrong: {
        SaaS: 'With this model there is no code of your own to run: you just use a finished app. A web-app platform needs you to bring the code.',
        IaaS: 'With this model you rent a bare server and manage its operating system yourself. This service already manages the operating system for you.',
      } },
    { id: 'm365', label: 'Microsoft 365', answer: 'SaaS',
      why: 'Microsoft 365 is a finished app you just use, and the vendor runs everything behind it. Knowing who manages what tells you who fixes it: when it breaks, you check for a vendor outage first.',
      ifWrong: {
        IaaS: 'With this model you rent servers and storage, and you manage the operating system yourself. Nobody sets up a server to use Microsoft 365.',
        PaaS: 'With this model a team brings its own code to run on a ready platform. People using Microsoft 365 aren’t running any code of their own.',
      } },
  ],
};

/* Steps 4.6, 4.7 and 4.8: three Knowledge Checks, each a screen of its own
 * (drawn by the engine; its h1 adds the step number). Each passes at 70% and
 * saves to its own completed and completed-at fields. The student answers every
 * question with no feedback, submits, then sees every result at once: a right
 * answer shows its why line, a wrong answer its ifWrong line, which never names
 * or hints at the right answer. ifWrong has null on the right answer. The
 * engine shows the questions and each question's choices in a random order on
 * every attempt, so no choice may depend on its place. */
const ITS02_CHECKS = {
  build: {
    title: 'Knowledge Check: Virtual Machines',
    questions: [
      { q: 'Which network mode lets two VMs talk only to each other?',
        choices: ['NAT', 'Host-only', 'Internal', 'Bridged'], answer: 2,
        why: 'Internal keeps the VMs on a private network of their own, so they can reach each other and nothing else.',
        ifWrong: ['With NAT, a VM reaches the internet through the host. That’s more than talking only to each other.', 'With Host-only, the VMs can talk to the host as well as to each other.', null, 'With Bridged, a VM looks like another PC on the real network, so it can reach much more than the other VM.'] },
      { q: 'A VM is slow, but the host is fine. What do you check first?',
        choices: ['The RAM and CPU given to the VM', 'The VM’s snapshot name', 'The monitor cable on the host', 'The VM’s disk file name'], answer: 0,
        why: 'Every VM runs on its own share of the host’s RAM and CPU. If that share is too small, the VM crawls even when the host is fine.',
        ifWrong: [null, 'A snapshot’s name is only a label. It doesn’t change how fast the VM runs.', 'The VM draws its screen in software, so a cable on the host isn’t what slows it down.', 'A file name is only a label. It doesn’t change how fast the VM runs.'] },
      { q: 'Is a snapshot a backup?',
        choices: ['Yes, it protects you if the disk fails', 'Yes, as long as you take one every day', 'No, it only works on a server VM', 'No, it lives on the same disk as the VM'], answer: 3,
        why: 'A snapshot is a checkpoint before a risky change. It lives on the same disk as the VM, so a failed disk takes both.',
        ifWrong: ['Taking a snapshot does not protect you from a failed disk.', 'How often you take one does not change what it can protect you from.', 'Snapshots work on client VMs and server VMs alike.', null] },
      { q: 'Two VMs can’t reach each other. What do you check first?',
        choices: ['The host’s free disk space', 'Their network mode', 'The name of each snapshot', 'The install image each VM was built from'], answer: 1,
        why: 'The network mode decides who a VM can reach. Two VMs set to modes that don’t connect them can’t talk, however well each one runs.',
        ifWrong: ['Free disk space affects whether a VM can start or grow. It doesn’t decide who a running VM can reach.', null, 'A snapshot’s name is only a label. It has no effect on the network.', 'The install image only matters while the VM is being built. It doesn’t decide who the VM can reach afterwards.'] },
    ],
  },
  // Eight questions, one per hardware topic (A+ Core 1: 1.2, 3.1, 3.3, 3.4,
  // 3.5, 3.6, 3.8, 5.4), on the parts in Lesson 4.4 and the printer care in 4.5.
  hardware: {
    title: 'Knowledge Check: Hardware',
    questions: [
      { q: 'Which laptop feature lets a user sign in with a fingerprint?',
        choices: ['NFC', 'A biometric reader', 'A webcam privacy shutter', 'A smart card reader'], answer: 1,
        why: 'Fingerprint and face sign-in are biometrics.',
        ifWrong: ['NFC is for tapping a badge or phone.', null, 'The shutter covers the camera.', 'A smart card reader reads a chip card.'] },
      { q: 'Which display setting is how many times per second the picture is redrawn?',
        choices: ['Resolution', 'Brightness', 'Color gamut', 'Refresh rate'], answer: 3,
        why: 'Refresh rate, in hertz, is redraws per second.',
        ifWrong: ['Resolution is the number of pixels.', 'Brightness is light output, in nits.', 'Gamut is the range of colors.', null] },
      { q: 'Which memory finds and corrects small errors and is common in servers?',
        choices: ['SODIMM', 'Non-ECC DDR4', 'ECC RAM', 'Virtual memory'], answer: 2,
        why: 'ECC is error-correcting memory.',
        ifWrong: ['SODIMM is a laptop size, not a feature.', 'Non-ECC is ordinary memory.', null, 'Virtual memory is disk space Windows borrows.'] },
      { q: 'A server with four disks must keep running if one fails and also write quickly. Which RAID level?',
        choices: ['RAID 10', 'RAID 0', 'A single disk', 'A spanned volume'], answer: 0,
        why: 'RAID 10 mirrors pairs and stripes across them, fast and protected.',
        ifWrong: [null, 'RAID 0 is fast but one failure loses everything.', 'A single disk doesn’t survive a failed disk.', 'A spanned volume doesn’t survive a failed disk.'] },
      { q: 'A desktop needs a second network port. What is installed?',
        choices: ['A second power supply', 'More RAM', 'A new CMOS battery', 'A network card in a PCIe slot'], answer: 3,
        why: 'Expansion cards add ports through PCIe slots.',
        ifWrong: ['A second power supply doesn’t add a network port.', 'More RAM doesn’t add a network port.', 'A new CMOS battery doesn’t add a network port.', null] },
      { q: 'A new graphics card needs a power cable the power supply doesn’t have. What’s the right fix?',
        choices: ['A power supply with that connector and enough wattage', 'An adapter from an older connector', 'Run it without the cable', 'Turn the card’s speed down'], answer: 0,
        why: 'The supply must have the connector and the wattage the card needs.',
        ifWrong: [null, 'Adapters can overload the cable.', 'The card won’t run safely without its power.', 'Slowing it doesn’t remove its power need.'] },
      { q: 'An inkjet printer leaves thin missing lines across every page. What first?',
        choices: ['Replace the fuser', 'Reinstall the driver', 'Run the print-head cleaning and a nozzle check', 'Replace the pickup roller'], answer: 2,
        why: 'Missing lines on an inkjet are usually blocked nozzles.',
        ifWrong: ['Inkjets don’t have a fuser.', 'A driver fault garbles pages; it doesn’t leave thin gaps.', null, 'The pickup roller feeds paper; it doesn’t affect ink.'] },
      { q: 'Since an app update, a user’s phone battery is empty by midday and the phone feels warm. What first?',
        choices: ['Replace the phone', 'Check battery use by app, then update, restrict or remove the app using it', 'Factory reset the phone', 'Turn off Wi-Fi permanently'], answer: 1,
        why: 'The update points at one app working in the background; battery use by app shows which.',
        ifWrong: ['Nothing points at the hardware.', null, 'A reset wipes everything before anyone knows the cause.', 'Wi-Fi isn’t the cause, and the user needs it.'] },
    ],
  },
  // Seven questions in the style of the A+ Core 1 exam, on Lessons 4.1 to 4.5.
  aplus: {
    title: 'Knowledge Check: A+',
    questions: [
      { q: 'A company wants to run many servers directly on bare-metal hardware with the best performance. Which should it use?',
        choices: ['Type 2 hypervisor', 'Type 1 hypervisor', 'Container runtime', 'Emulator'], answer: 1,
        why: 'A Type 1 hypervisor runs straight on the server’s hardware with no ordinary operating system underneath, so nothing else takes a share of the performance (Lesson 4.1).',
        ifWrong: ['That kind runs as an app, which adds a layer that costs performance.', null, 'A container runtime packages single apps that share one OS. It doesn’t run whole servers on bare metal.', 'An emulator imitates different hardware in software, which is slower, not faster.'] },
      { q: 'A company pays for email and office apps that the provider fully manages. Which model is this?',
        choices: ['IaaS', 'PaaS', 'SaaS', 'DaaS'], answer: 2,
        why: 'A finished app you just use, with the provider running everything behind it, is SaaS. Microsoft 365 is the example (Lesson 4.1).',
        ifWrong: ['With IaaS you rent servers and storage and still manage the operating system.', 'PaaS is a ready platform for code you write.', null, 'DaaS is a rented desktop. The question describes email and office apps.'] },
      { q: 'An online store adds servers automatically during holiday traffic and removes them afterwards. Which cloud characteristic is this?',
        choices: ['Metered utilization', 'Rapid elasticity', 'High availability', 'Shared resources'], answer: 1,
        why: 'Growing and shrinking automatically with demand is rapid elasticity (Lesson 4.1).',
        ifWrong: ['Metered utilization is paying only for what you use. It’s about the bill, not the scaling.', null, 'High availability is staying up when a part fails.', 'Shared resources means many customers use the same pool of hardware.'] },
      { q: 'A user connects a laptop to a desk dock and nothing attached to the dock works, but the laptop does. What should be checked first?',
        choices: ['Monitor drivers', 'The dock’s power and connection', 'Reinstall Windows', 'Replace the monitors'], answer: 1,
        why: 'When everything attached to a dock is dead, start with what they all share: the dock’s power and light, then its cable and port (Lesson 4.3).',
        ifWrong: ['A driver problem wouldn’t take out the keyboard and both monitors at the same moment.', null, 'The laptop is working, so Windows isn’t the problem.', 'New monitors would not explain why other attached things stopped at the same moment.'] },
      { q: 'A user’s phone case is bulging and the device is hot. What should the technician do first?',
        choices: ['Run a battery calibration', 'Power it down, stop charging it, and arrange safe replacement and disposal', 'Update the OS', 'Replace the charger'], answer: 1,
        why: 'A swollen battery is a fire risk: power it down, stop charging it, and have it replaced and disposed of safely (Lesson 4.3).',
        ifWrong: ['Calibration keeps a damaged battery in use.', null, 'Software can’t fix a battery that is physically swelling.', 'A different charger does nothing for a case that is already bulging.'] },
      { q: 'A new printer prints pages of random symbols. What is the most likely cause?',
        choices: ['Low toner', 'Incorrect print driver', 'Faulty fuser', 'Paper jam'], answer: 1,
        why: 'The driver translates the document into the printer’s language. The wrong driver prints symbols (Lesson 4.5).',
        ifWrong: ['Low toner prints faded pages, not symbols.', null, 'A fuser fault leaves toner that smears or rubs off.', 'A paper jam stops the page. It doesn’t change what is printed.'] },
      { q: 'A laptop’s screen is dim but the image is faintly visible with a flashlight. What is the most likely cause?',
        choices: ['Failed GPU', 'Failed backlight', 'Dead pixels', 'Wrong resolution'], answer: 1,
        why: 'The picture is still being drawn but the light behind it has failed: the backlight (Lesson 4.3).',
        ifWrong: ['A failed graphics chip gives no picture or a scrambled one.', null, 'Dead pixels are single dots that stay dark or lit.', 'The wrong resolution makes the picture blurry or the wrong size, not dim.'] },
    ],
  },
};

const ITS02_LAB_ID = 'its02-lab-state-v1';
const ITS02_LAB21_KEY = 'lab-its-02-vm-build';
const ITS02_LAB22_KEY = 'lab-its-02-vm-snapshot-server';
const ITS02_LAB23_KEY = 'lab-its-02-device-manager';
const ITS02_LAB24_KEY = 'lab-its-02-print-spooler';

// Evidence labs: the state fields holding each lab's files (work not yet
// submitted), its name, prompt, and the Resubmit label used when faculty
// return it.
const ITS02_EVIDENCE_LABS = {
  [ITS02_LAB21_KEY]: { fields: ['evDesktop', 'evVmSettings'], label: 'Lab 4.9', pendingText: 'Finish Lab 4.9 in the simulator to complete this lab.', resubmitLabel: 'Resubmit Lab 4.9' },
  [ITS02_LAB22_KEY]: { fields: ['evSnapshot', 'evPing1', 'evPing2'], label: 'Lab 4.10', pendingText: 'Finish Lab 4.10 in the simulator to complete this lab.', resubmitLabel: 'Resubmit Lab 4.10' },
};
const ITS02_EVIDENCE_FIELD_BY_INPUT = {
  'its02-ev-desktop': 'evDesktop', 'its02-ev-vmsettings': 'evVmSettings',
  'its02-ev-snapshot': 'evSnapshot', 'its02-ev-ping1': 'evPing1', 'its02-ev-ping2': 'evPing2',
};
// Students see the labs as Labs 4.9 to 4.12 (their step numbers on Module Home;
// the keys and the section ids its02-lab-2-1 to 2-4 are older). Each coached lab runs its own coach in the simulator, and Lab 4.12 is the
// practice set ?practice=its-02. The VM labs are checked, not graded.
const ITS02_COACH_LABS = {
  'hd-m02-vm': { labKey: ITS02_LAB21_KEY, label: 'Lab 4.9', start: 'Start Lab 4.9 in the simulator', section: 'its02-lab-2-1' },
  'hd-m02-server': { labKey: ITS02_LAB22_KEY, label: 'Lab 4.10', start: 'Start Lab 4.10 in the simulator', section: 'its02-lab-2-2' },
  'hd-m02': { labKey: ITS02_LAB23_KEY, label: 'Lab 4.11', start: 'Start Lab 4.11 walkthrough', section: 'its02-lab-2-3' },
};
const ITS02_COACH_INCOMPLETE = 'Your lab wasn’t saved: it isn’t finished yet. Your work is still in the simulator. Finish every step there, then press Finish again.';
// The student's practice VMs, saved beside this page's own state (ui/helpdesk.js VM screen).
const ITS02_VM_STATE_ID = 'its02-vm-state-v1';
const ITS02_PRACTICE_TICKETS = ['HD-2169', 'HD-2170', 'HD-2171', 'HD-2172'];
const ITS02_WALKTHROUGH_LAB_KEYS = [ITS02_LAB23_KEY];
// Module 4's Prove It (?prove=its-02). It gates Module 4's completion.
const ITS02_PROVE_KEY = 'lab-its-02-prove-it';
const ITS02_WALKTHROUGH_START = ITS02_COACH_LABS['hd-m02'].start;

// Saved to the account with the labs' state: the earlier evidence files'
// names, whether a coach was started, and when the card sort and the three
// Knowledge Checks were passed. Never answers or a score.
const ITS02_DEFAULT_STATE = {
  evDesktop: null, evVmSettings: null,
  evSnapshot: null, evPing1: null, evPing2: null,
  consoleStarted: false, consoleCompleted: false,
  cardSortCompleted: false, cardSortCompletedAt: null,
  buildCheckCompleted: false, buildCheckCompletedAt: null,
  aplusCheckCompleted: false, aplusCheckCompletedAt: null,
  hardwareCheckCompleted: false, hardwareCheckCompletedAt: null,
};

let its02State = null;
// The lessons' done marks are its-02-reading-<id> (itsReadingKey): 1, 1b, 2, 2b
// and 3, saved by the engine (Lesson 4.2 is 1b, named by its heading below).
let its02User = null;

// Called by the engine on every draw (HdeskLearn: its page memory and the
// checks' confirmed state follow the student signed in). options.onResult
// hears a resend of this browser's unconfirmed save (LabRuntime.loadCaseState).
function its02Load(user, options) {
  if (!its02User || !user || its02User.userId !== user.userId) its02SortSaveFailed = false;
  its02User = user;
  // Saved to the student's account (module_progress.case_state), so added-file
  // names come back in any browser after sign-in.
  its02State = LabRuntime.loadCaseState(ITS02_LAB_ID, 'its-02', user, ITS02_DEFAULT_STATE, options);
  // The simulator's popup message is the only way a walkthrough is recorded;
  // a return by link only shows that it wasn't (see itsNoteCoachReturn).
  Object.keys(ITS02_COACH_LABS).forEach((coachId) => itsNoteCoachReturn(user, coachId, [ITS02_COACH_LABS[coachId].labKey]));
  // Record the Resubmit baseline the first time a returned lab is seen.
  const returnedEvidence = Object.keys(ITS02_EVIDENCE_LABS)
    .filter((labKey) => itsEvidenceRedo(user, its02State, labKey, ITS02_EVIDENCE_LABS[labKey].fields).returned);
  if (returnedEvidence.length) its02Save();
  // Files added before a reload come back from this browser's copies.
  itswRestoreDraftFiles(user, its02State, Object.keys(ITS02_EVIDENCE_LABS).map((labKey) => ({ labKey, fields: ITS02_EVIDENCE_LABS[labKey].fields })))
    .then((changed) => {
      if (!changed || its02User !== user) return;
      Object.keys(ITS02_EVIDENCE_LABS).forEach(its02RenderEvidenceLab);
    });
  if (typeof markModuleContentOpened === 'function') markModuleContentOpened(user, 'it-support', 'its-02');
  return its02State;
}

// Every file the evidence lab needs is picked on this page.
function its02EvidenceReady(labKey) {
  return ITS02_EVIDENCE_LABS[labKey].fields.every((field) => Boolean(its02State[field] && itswPickedFile(its02User, field)));
}

// The Resubmit button and return notice under a returned evidence lab.
function its02EvidenceRedoHtml(labKey) {
  const lab = ITS02_EVIDENCE_LABS[labKey];
  const redo = itsEvidenceRedo(its02User, its02State, labKey, lab.fields);
  if (!redo.returned) return '';
  return `${itsRedoNoticeHtml(its02User, [{ key: labKey, action: `Add or replace the evidence your instructor asked for, then press ${lab.resubmitLabel}.` }])}
    ${itsResubmitButton(labKey, lab.resubmitLabel, redo.allPresent && redo.changed)}`;
}

function its02Save(onResult) {
  if (its02User && its02State) LabRuntime.saveCaseState(ITS02_LAB_ID, 'its-02', its02User, its02State, onResult ? { onResult } : {});
}

/* ------------------------------------------------------------ Diagrams */

/* Each diagram is drawn as inline SVG from the data below: a wide layout and
 * a narrow (phone) one, switched by a container query in the stylesheet. The
 * look comes from Module 1's its01-dg-* classes and follows the page's theme
 * variables; its02-dg-warn is the red battery strip. Text is laid out at the
 * engine's sizes (HdeskLearn.DG), which its stylesheet sets: 16 px at 1,280 px
 * wide, and 16 px or more on a phone. Words are spec section 6's. */
const ITS02_DIAGRAMS = {
  cloud: {
    title: 'One real computer, many virtual ones',
    caption: 'Every guest’s share comes out of the host. In the cloud, the host is someone else’s data center.',
    stacks: [
      { title: 'Type 1 (bare-metal)', layers: ['Server hardware', 'Hypervisor (ESXi, Hyper-V)'], guests: 3, guestText: 'its share of CPU, RAM and disk' },
      { title: 'Type 2 (hosted)', layers: ['Your PC’s hardware', 'Windows (the host)', 'Hypervisor app (VirtualBox)'], guests: 2 },
    ],
    cells: ['IaaS: you rent the servers and manage the OS (an Azure VM)', 'PaaS: you bring the code, they run the platform', 'SaaS: you just use the app (Microsoft 365, ServiceNow)'],
    arrow: 'The vendor manages more →',
  },
  modes: {
    title: 'Network modes: who can a VM talk to?',
    caption: 'A line means traffic can flow. Pick the mode for what the VM needs to reach.',
    panels: [
      { mode: 'nat', text: 'NAT: the VM reaches the internet through the host' },
      { mode: 'bridged', text: 'Bridged: the VM looks like another PC on the network' },
      { mode: 'internal', text: 'Internal: VMs talk only to each other' },
      { mode: 'hostonly', text: 'Host-only: VMs and the host only' },
    ],
  },
  dock: {
    title: 'Everything on the dock is dead? Start where the power comes in',
    caption: 'Work left to right: each check needs the one before it to be fine.',
    steps: [
      { title: 'Dock light on?', text: 'No: check the dock’s power brick' },
      { title: 'Cable and port', text: 'USB-C is a shape: does this port carry video?' },
      { title: 'Monitor input', text: 'Input/Source button: DisplayPort or HDMI' },
      { title: 'Win + P', text: 'Extend or Duplicate' },
      { title: 'Settings › Display › Detect' },
    ],
    strip: 'Raised trackpad · gaps in the case · heat = swollen battery. Save, unplug, shut down, hard surface. Never charge it or press on it.',
  },
  print: {
    title: 'Where a print job travels, and the order to fix it',
    caption: 'Work left to right. Done backwards, the same broken job is sent again.',
    hops: [
      { title: 'Your app' },
      { title: 'Print Spooler (on your PC)', steps: [{ n: '1', text: 'Cancel the stuck job' }, { n: '2', text: 'Restart the spooler if it won’t cancel' }] },
      { title: 'Port: print server, or Standard TCP/IP to the printer’s address (9100)', steps: [{ n: '3', text: 'Untick Use Printer Offline' }] },
      { title: 'Printer', steps: [{ n: '4', text: 'Check the printer: paper, jam, error screen, network' }] },
    ],
  },
};

// Every word a diagram shows, in reading order: the screen-reader description.
function its02DiagramWords(key) {
  const d = ITS02_DIAGRAMS[key];
  if (key === 'cloud') {
    const stacks = d.stacks.map((s) => `${s.title}, from the bottom up: ${s.layers.join(', then ')}, then ${s.guests} boxes “Guest VM”${s.guestText ? `, each with ${s.guestText}` : ''}`).join('. Beside it, ');
    return `Two stacks side by side. ${stacks}. Under both, three cells: ${d.cells.join('; ')}. An arrow under them: ${d.arrow.replace(' →', '')}, from IaaS to SaaS.`;
  }
  if (key === 'modes') {
    const lines = {
      nat: 'lines run from each VM to the host, and from the host to the outside network',
      bridged: 'lines run from each VM straight to the outside network',
      internal: 'one line runs between the two VMs, and nothing reaches the host or the outside network',
      hostonly: 'lines run between the two VMs and from each VM to the host, and nothing reaches the outside network',
    };
    return `Four panels, each with a host, two VMs and the outside network. ${d.panels.map((p) => `${p.text}: ${lines[p.mode]}`).join('. ')}.`;
  }
  if (key === 'dock') {
    return `Five boxes with arrows between them. ${d.steps.map((s) => (s.text ? `${s.title} ${s.text}` : s.title)).join('. Then ')}. Under the row, a red strip: ${d.strip}`;
  }
  const hops = d.hops.map((h) => `${h.title}${h.steps ? `, with ${h.steps.map((s) => `step ${s.n}: ${s.text}`).join(' and ')}` : ''}`).join('. Then ');
  return `Four boxes with arrows between them, and numbered steps under the box each acts on. ${hops}.`;
}

// The engine's text sizes, by layout (HdeskLearn.DG), and its box drawing.
// A box with warn: true gets the red outline (its02-dg-warn).
const ITS02_DG = HdeskLearn.DG;
const its02BoxHeight = HdeskLearn.svg.boxHeight;
function its02Box(box, x, y, w, h, g) {
  const drawn = HdeskLearn.svg.box(box, x, y, w, h, g);
  return box.warn ? drawn.replace('its01-dg-box', 'its01-dg-box its02-dg-warn') : drawn;
}
const its02Arrow = HdeskLearn.svg.arrow;
const its02Markers = HdeskLearn.svg.markers;
function its02Svg(key, layout, width, height, body) {
  return HdeskLearn.svg.frame(ITS02_DIAGRAMS[key].title, `its02-dg-${key}-desc`, layout, width, height, body);
}
function its02Badge(n, cx, cy) {
  return `<circle class="its01-dg-num" cx="${cx}" cy="${cy}" r="14"/><text class="its01-dg-num-text" x="${cx}" y="${cy + 5}" text-anchor="middle">${esc(n)}</text>`;
}
// A box of the same height as its row-mates: the tallest one sets it.
function its02RowHeight(boxes, w, g) { return Math.max(...boxes.map((b) => its02BoxHeight(b, w, g))); }

// One hypervisor stack, drawn top down: guests, then the layers from the
// top layer to the hardware. Returns { svg, h }.
function its02Stack(stack, x, y, w, g) {
  let body = `<text class="its01-dg-title" x="${x}" y="${y + g.title}">${esc(stack.title)}</text>`;
  let top = y + g.title + 12;
  const gap = 8;
  // As many guests in a row as keep "Guest VM" inside its box at this text size.
  const need = Math.ceil('Guest VM'.length * g.title * g.charW) + g.pad * 2 + 2;
  let cols = stack.guests;
  while (cols > 1 && (w - gap * (cols - 1)) / cols < need) cols -= 1;
  const gw = (w - gap * (cols - 1)) / cols;
  const guest = { title: 'Guest VM', text: stack.guestText, hl: true };
  const gh = its02BoxHeight(guest, gw, g);
  for (let i = 0; i < stack.guests; i += 1) body += its02Box(guest, x + (i % cols) * (gw + gap), top + Math.floor(i / cols) * (gh + gap), gw, gh, g);
  top += Math.ceil(stack.guests / cols) * (gh + gap);
  stack.layers.slice().reverse().forEach((layer) => {
    const box = { title: layer };
    const h = its02BoxHeight(box, w, g);
    body += its02Box(box, x, top, w, h, g);
    top += h + gap;
  });
  return { svg: body, h: top - gap - y };
}

function its02CloudSvg(layout) {
  const d = ITS02_DIAGRAMS.cloud;
  const g = ITS02_DG[layout];
  const id = `its02-dg-cloud-${layout}-arrow`;
  let body = its02Markers(id);
  const wide = layout === 'wide';
  const width = wide ? 768 : 320;
  const x0 = wide ? 0 : 10;
  const inner = wide ? 768 : 300;
  let y = 4;
  if (wide) {
    const sw = 372;
    const stacks = d.stacks.map((s, i) => its02Stack(s, i * (sw + 24), y, sw, g));
    stacks.forEach((s) => { body += s.svg; });
    y += Math.max(...stacks.map((s) => s.h)) + 22;
  } else {
    d.stacks.forEach((s) => {
      const drawn = its02Stack(s, x0, y, inner, g);
      body += drawn.svg;
      y += drawn.h + 20;
    });
  }
  // "IaaS: you rent..." is drawn as the model's name (title) over its words.
  const cells = d.cells.map((cell) => ({ title: cell.slice(0, cell.indexOf(':')), text: cell.slice(cell.indexOf(': ') + 2) }));
  if (wide) {
    const cw = (inner - 24) / 3;
    const h = its02RowHeight(cells, cw, g);
    cells.forEach((c, i) => { body += its02Box(c, x0 + i * (cw + 12), y, cw, h, g); });
    y += h;
  } else {
    cells.forEach((c, i) => {
      const h = its02BoxHeight(c, inner, g);
      body += its02Box(c, x0, y, inner, h, g);
      y += h + (i < cells.length - 1 ? 8 : 0);
    });
  }
  y += 16;
  body += its02Arrow(x0 + 4, y, x0 + inner - 4, y, id, true);
  y += g.lh;
  body += `<text class="its01-dg-label its01-dg-label-hl" x="${x0 + inner / 2}" y="${y}" text-anchor="middle">${esc(d.arrow)}</text>`;
  return its02Svg('cloud', layout, width, y + 8, body);
}

// One network-mode panel: its words, then the outside network, the host with
// its own OS, and two VMs, with a line only where traffic can flow.
function its02ModePanel(panel, x, y, w, id, g) {
  const lines = HdeskLearn.svg.wrap(panel.text, Math.max(8, Math.floor((w - 4) / (g.text * g.charW))));
  let body = lines.map((line, i) => `<text class="its01-dg-sub" x="${x + 2}" y="${y + g.text + i * g.lh}">${esc(line)}</text>`).join('');
  const ch = lines.length * g.lh + 8;
  const top = y + ch;
  const outside = { x: x + 20, y: top, w: w - 40, h: 34 };
  const host = { x: x + 6, y: top + 60, w: w - 12, h: 130 };
  const os = { w: 92, h: 30 }; os.x = x + (w - os.w) / 2; os.y = host.y + 30;
  const vmW = Math.min(72, (host.w - 36) / 2);
  const vms = [0, 1].map((i) => ({ x: i ? host.x + host.w - 12 - vmW : host.x + 12, y: host.y + 84, w: vmW, h: 34 }));
  const rect = (r, cls) => `<rect class="${cls}" x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" rx="8"/>`;
  const label = (text, r, dy = 0) => `<text class="its01-dg-label" x="${r.x + r.w / 2}" y="${r.y + r.h / 2 + 5 + dy}" text-anchor="middle">${esc(text)}</text>`;
  body += rect(outside, 'its01-dg-box') + label('Network / internet', outside);
  body += rect(host, 'its01-dg-band') + `<text class="its01-dg-label" x="${host.x + 8}" y="${host.y + 20}">Host</text>`;
  body += rect(os, 'its01-dg-box') + label('Host OS', os);
  vms.forEach((vm) => { body += rect(vm, 'its01-dg-box its01-dg-hl') + label('VM', vm); });
  const vmTop = (vm) => [vm.x + vm.w / 2, vm.y];
  const line = (a, b) => its02Arrow(a[0], a[1], b[0], b[1], id, true, true);
  const osBottom = [os.x + os.w / 2, os.y + os.h];
  const outBottom = (dx) => [outside.x + outside.w / 2 + dx, outside.y + outside.h];
  if (panel.mode === 'nat') {
    vms.forEach((vm) => { body += line(vmTop(vm), osBottom); });
    body += line([os.x + os.w / 2, os.y], outBottom(0));
  } else if (panel.mode === 'bridged') {
    vms.forEach((vm, i) => { body += line(vmTop(vm), outBottom(i ? 24 : -24)); });
  } else {
    body += line([vms[0].x + vms[0].w, vms[0].y + vms[0].h / 2], [vms[1].x, vms[1].y + vms[1].h / 2]);
    if (panel.mode === 'hostonly') vms.forEach((vm) => { body += line(vmTop(vm), osBottom); });
  }
  return { svg: body, h: ch + 60 + 130 };
}

// Wide: two panels across, two rows. Narrow: one column.
function its02ModesSvg(layout) {
  const d = ITS02_DIAGRAMS.modes;
  const g = ITS02_DG[layout];
  const id = `its02-dg-modes-${layout}-arrow`;
  let body = its02Markers(id);
  if (layout === 'wide') {
    const w = 372, gap = 24;
    let y = 4;
    for (let row = 0; row < d.panels.length; row += 2) {
      const pair = d.panels.slice(row, row + 2);
      const h = Math.max(...pair.map((p) => its02ModePanel(p, 0, 0, w, id, g).h));
      pair.forEach((p, i) => { body += its02ModePanel(p, i * (w + gap), y, w, id, g).svg; });
      y += h + 22;
    }
    return its02Svg('modes', layout, 2 * w + gap, y - 12, body);
  }
  let y = 4;
  d.panels.forEach((p) => {
    const drawn = its02ModePanel(p, 10, y, 300, id, g);
    body += drawn.svg;
    y += drawn.h + 22;
  });
  return its02Svg('modes', layout, 320, y - 12, body);
}

function its02DockSvg(layout) {
  const d = ITS02_DIAGRAMS.dock;
  const g = ITS02_DG[layout];
  const id = `its02-dg-dock-${layout}-arrow`;
  let body = its02Markers(id);
  // The warning's first sentence is the strip's title, the rest its words.
  const cut = d.strip.indexOf('. ') + 1;
  const strip = { title: d.strip.slice(0, cut), text: d.strip.slice(cut + 1), warn: true };
  if (layout === 'wide') {
    const w = 138, gap = 22, width = 5 * w + 4 * gap;
    const h = its02RowHeight(d.steps, w, g);
    d.steps.forEach((s, i) => {
      const x = i * (w + gap);
      body += its02Box(s, x, 4, w, h, g);
      if (i) body += its02Arrow(x - gap + 3, 4 + h / 2, x - 3, 4 + h / 2, id);
    });
    const sh = its02BoxHeight(strip, width, g);
    body += its02Box(strip, 0, 4 + h + 22, width, sh, g);
    return its02Svg('dock', layout, width, 4 + h + 22 + sh + 4, body);
  }
  const x = 10, w = 300;
  let y = 4;
  d.steps.forEach((s, i) => {
    if (i) { body += its02Arrow(x + w / 2, y + 3, x + w / 2, y + 21, id); y += 24; }
    const h = its02BoxHeight(s, w, g);
    body += its02Box(s, x, y, w, h, g);
    y += h;
  });
  y += 20;
  const sh = its02BoxHeight(strip, w, g);
  body += its02Box(strip, x, y, w, sh, g);
  return its02Svg('dock', layout, 320, y + sh + 4, body);
}

// A numbered fix step: a badge beside a highlighted box.
function its02PrintStep(step, x, y, w, g) {
  const box = { text: step.text, hl: true };
  const h = its02BoxHeight(box, w - 34, g);
  return { svg: `${its02Badge(step.n, x + 14, y + h / 2)}${its02Box(box, x + 34, y, w - 34, h, g)}`, h };
}

// Wide: the four stops in a row, with each stop's fix steps under it.
function its02PrintSvg(layout) {
  const d = ITS02_DIAGRAMS.print;
  const g = ITS02_DG[layout];
  const id = `its02-dg-print-${layout}-arrow`;
  let body = its02Markers(id);
  if (layout === 'wide') {
    const w = 174, gap = 24, width = 4 * w + 3 * gap;
    const h = its02RowHeight(d.hops, w, g);
    let bottom = 4 + h;
    d.hops.forEach((hop, i) => {
      const x = i * (w + gap);
      body += its02Box(hop, x, 4, w, h, g);
      if (i) body += its02Arrow(x - gap + 3, 4 + h / 2, x - 3, 4 + h / 2, id);
      let y = 4 + h + 18;
      (hop.steps || []).forEach((step) => {
        const drawn = its02PrintStep(step, x, y, w, g);
        body += drawn.svg;
        y += drawn.h + 10;
      });
      bottom = Math.max(bottom, y - 10);
    });
    return its02Svg('print', layout, width, bottom + 6, body);
  }
  const x = 10, w = 300;
  let y = 4;
  d.hops.forEach((hop, i) => {
    if (i) { body += its02Arrow(x + w / 2, y + 3, x + w / 2, y + 21, id); y += 24; }
    const h = its02BoxHeight(hop, w, g);
    body += its02Box(hop, x, y, w, h, g);
    y += h;
    (hop.steps || []).forEach((step) => {
      y += 10;
      const drawn = its02PrintStep(step, x + 16, y, w - 16, g);
      body += drawn.svg;
      y += drawn.h;
    });
  });
  return its02Svg('print', layout, 320, y + 6, body);
}

const ITS02_DIAGRAM_DRAW = { cloud: its02CloudSvg, modes: its02ModesSvg, dock: its02DockSvg, print: its02PrintSvg };


/* ------------------------------------------------- The cloud models card sort */

/* The card sort is a part of Lesson 4.1 (it-support-module-02-player.js). Its
 * picks live in page memory only (a reload starts again). Only "complete" and
 * its time are saved to the account (cardSortCompleted, cardSortCompletedAt),
 * once every card is in its right box: never a pick or a score. Nothing here
 * is a lab attempt or gates anything. */
const ITS02_CHECK_PASS_TENTHS = 7;

// The part's keys are sort0, sort1, sort2: the engine records each pick (the
// box's name) under its key and tells onPart. Complete when every card's latest pick is right.
function its02SortDone(ui) {
  return ITS02_CARD_SORT.cards.every((card, i) => ui[`sort${i}`] === card.answer);
}

// True after the sort's completion didn't save: the part shows the failure and Try again.
let its02SortSaveFailed = false;

// Saves the card sort's completion the first time every card is right. A
// failed save takes the tick off again and shows Try again; a later pick also
// tries once more.
function its02SortChanged(key, value, ui) {
  if (!/^sort\d$/.test(key) || !its02State || its02State.cardSortCompleted === true || !its02SortDone(ui)) return;
  its02SortSave();
}

function its02SortSave() {
  const at = new Date().toISOString();
  const userId = its02User && its02User.userId;
  its02State.cardSortCompleted = true;
  its02State.cardSortCompletedAt = at;
  its02SortSaveFailed = false;
  its02Save((ok) => {
    const state = its02State;
    if (ok !== false || !state || !its02User || its02User.userId !== userId || state.cardSortCompletedAt !== at) return;
    state.cardSortCompleted = false;
    state.cardSortCompletedAt = null;
    its02SortSaveFailed = true;
    its02Save();
    its02Learn.refresh();
  });
}

// Try again: the picks are still in page memory, so save the sort again
// without changing them. Focus goes to the part's status line.
function its02SortRetry() {
  if (!its02SortSaveFailed || !its02State || !its02SortDone(its02Learn.ui)) return;
  its02SortSave();
  its02Learn.draw('sort-status');
}

/* ---------- Labs 4.9 to 4.11: a coach in the simulator ---------- */

// The coach's Start button, its notice and the lab's status line.
function its02CoachLaunch(coachId) {
  const lab = ITS02_COACH_LABS[coachId];
  const button = itsWalkthroughButton(its02User, [lab.labKey]);
  return `<a class="itsw-evidence-button" data-its02-console-launch="${esc(coachId)}" href="${esc(itsCoachLaunchHref(coachId, its02User))}" target="_blank" rel="opener">
      <i class="${button.icon}" aria-hidden="true"></i> ${{ redo: 'Redo the walkthrough', review: 'Review the walkthrough', start: esc(lab.start) }[button.mode]}
    </a>
    ${itsWalkthroughNoticeHtml(its02User, coachId, [lab.labKey], lab.start, ITS02_COACH_INCOMPLETE)}`;
}
// Upload boxes from before the simulator lab: shown only to a student who
// already picked files for it (or just had a pick refused) or whose upload
// was returned. Everyone else completes the lab in the simulator, where the
// VM is checked, so two unrelated images can't stand in for the build.
function its02OlderEvidence(labKey, tiles) {
  const lab = ITS02_EVIDENCE_LABS[labKey];
  const userId = its02User && its02User.userId;
  const show = itsEvidenceRedo(its02User, its02State, labKey, lab.fields).returned
    || lab.fields.some((field) => Boolean(its02State[field]) || itswEvidenceErrors.has(`${userId}|${field}`));
  if (!show) return '';
  return `<details class="its02-older-evidence" open><summary>Started this lab before the simulator version? Upload your evidence instead</summary>${tiles}</details>`;
}

function its02Lab21() {
  return `<section class="its01-section its01-lab-section" id="its02-lab-2-1" aria-labelledby="its02-lab-2-1-title">
    <div class="its01-section-heading"><span>1</span><div><p class="its01-kicker">Practice It · coached</p><h2 id="its02-lab-2-1-title">Lab 4.9 · Guided Lab: build a Windows client VM (checked, not graded)</h2></div></div>
    <p class="its01-instruction">In the simulator, build a Windows 11 client VM on a simulated host: 4 GB of memory, 2 CPU cores, a 64 GB dynamically allocated disk, and NAT networking, then start it. The VM is simulated: nothing is installed on your computer, and it isn’t a real Windows installation. Your VMs are saved to your account.</p>
    ${its02CoachLaunch('hd-m02-vm')}
    ${itsLabSubmitted(its02User, ITS02_LAB21_KEY) ? '' : its02OlderEvidence(ITS02_LAB21_KEY, `<div class="its02-evidence-grid" id="its02-lab21-grid">
      ${itswEvidenceTile({ id: 'its02-ev-desktop', user: its02User, field: 'evDesktop', hint: 'A screenshot of the completed Windows desktop.', file: its02State.evDesktop })}
      ${itswEvidenceTile({ id: 'its02-ev-vmsettings', user: its02User, field: 'evVmSettings', hint: 'A screenshot of the simulator’s VM settings showing memory, CPU cores, disk and network mode.', file: its02State.evVmSettings })}
    </div>`)}
    ${its02EvidenceStatus(ITS02_LAB21_KEY)}
    ${its02EvidenceRedoHtml(ITS02_LAB21_KEY)}
  </section>`;
}

function its02Lab22() {
  return `<section class="its01-section its01-lab-section" id="its02-lab-2-2" aria-labelledby="its02-lab-2-2-title">
    <div class="its01-section-heading"><span>2</span><div><p class="its01-kicker">Practice It · coached</p><h2 id="its02-lab-2-2-title">Lab 4.10 · Guided Lab: snapshot, server and a virtual desktop (checked, not graded)</h2></div></div>
    <p class="its01-instruction">In the simulator, snapshot the client VM you built in Lab 4.9, undo a change with it, build a Windows Server VM, put both on an Internal network, and ping both ways. Then help a user whose virtual desktop is stuck.</p>
    ${its02CoachLaunch('hd-m02-server')}
    ${itsLabSubmitted(its02User, ITS02_LAB22_KEY) ? '' : its02OlderEvidence(ITS02_LAB22_KEY, `<div class="its02-evidence-grid its02-evidence-grid-3" id="its02-lab22-grid">
      ${itswEvidenceTile({ id: 'its02-ev-snapshot', user: its02User, field: 'evSnapshot', hint: 'A screenshot of the snapshot list showing "Clean Install."', file: its02State.evSnapshot })}
      ${itswEvidenceTile({ id: 'its02-ev-ping1', user: its02User, field: 'evPing1', hint: 'A screenshot of a successful ping from the client VM to the server VM.', file: its02State.evPing1 })}
      ${itswEvidenceTile({ id: 'its02-ev-ping2', user: its02User, field: 'evPing2', hint: 'A screenshot of a successful ping from the server VM to the client VM.', file: its02State.evPing2 })}
    </div>`)}
    ${its02EvidenceStatus(ITS02_LAB22_KEY)}
    ${its02EvidenceRedoHtml(ITS02_LAB22_KEY)}
  </section>`;
}

// Status line, plus the Submit button once every file is added (or after a
// failed save). A submitted lab shows only its status line (and, on the page
// load that submitted it, the uploaded files): its files are stored with the
// attempt for the instructor, and this page doesn't load them back.
function its02EvidenceStatus(labKey) {
  const lab = ITS02_EVIDENCE_LABS[labKey];
  const ready = its02EvidenceReady(labKey);
  const canSubmit = ready && itsLabStatus(its02User, labKey) === 'not_submitted' && !itsLabSubmitting(its02User, labKey);
  return `${itsLabStatusHtml(its02User, labKey, { label: lab.label, prefix: 'its01', pendingText: lab.pendingText, ready })}
    ${canSubmit ? itsSubmitButton(labKey, lab.label) : ''}
    ${itsUploadedEvidenceHtml(its02User, labKey)}`;
}

// Re-render one evidence lab's whole section (tiles, status, Resubmit).
function its02RenderEvidenceLab(labKey) {
  const section = document.getElementById(labKey === ITS02_LAB21_KEY ? 'its02-lab-2-1' : 'its02-lab-2-2');
  if (section) section.outerHTML = labKey === ITS02_LAB21_KEY ? its02Lab21() : its02Lab22();
}

function its02EvidenceAttemptFields(labKey) {
  return { state: 'complete', score: 100, result: { evidence: ITS02_EVIDENCE_LABS[labKey].fields.length } };
}

// Adding a file never submits: the student presses Submit Lab 2.x.
function its02AddEvidence(inputId, picked) {
  const field = ITS02_EVIDENCE_FIELD_BY_INPUT[inputId];
  if (!field || !picked || !its02State) return;
  const labKey = Object.keys(ITS02_EVIDENCE_LABS).find((key) => ITS02_EVIDENCE_LABS[key].fields.includes(field));
  // A refused pick empties the field (see itswTakeEvidence).
  its02State[field] = itswTakeEvidence(its02User, field, picked, its02State[field], labKey);
  its02Save();
  its02RenderEvidenceLab(labKey);
}

// The Submit button: the lab's first submission, once every file is added.
function its02SubmitLab(labKey) {
  if (!ITS02_EVIDENCE_LABS[labKey] || !its02State || !its02EvidenceReady(labKey)) return Promise.resolve(false);
  return itsSubmitEvidenceLab(its02User, 'its-02', labKey, its02EvidenceAttemptFields(labKey), ITS02_EVIDENCE_LABS[labKey].fields, () => {
    its02RenderEvidenceLab(labKey);
  }).then((saved) => {
    if (saved && typeof markModuleLabComplete === 'function') markModuleLabComplete(its02User, 'it-support', 'its-02', labKey);
    // Module Home's summary follows the saved attempt; a failed write leaves it.
    if (saved) its02Learn.refreshHome();
    return saved;
  });
}

// The Resubmit button: one new attempt, only for a returned lab whose
// evidence changed since the return.
function its02ResubmitLab(labKey) {
  const lab = ITS02_EVIDENCE_LABS[labKey];
  if (!lab || !its02State) return Promise.resolve(false);
  const redo = itsEvidenceRedo(its02User, its02State, labKey, lab.fields);
  if (!redo.returned || !redo.allPresent || !redo.changed) return Promise.resolve(false);
  return itsSubmitLabAttempt(its02User, 'its-02', labKey, its02EvidenceAttemptFields(labKey), lab.fields).then((saved) => {
    if (!saved) return false;
    delete its02State.redoBaseline[labKey];
    its02Save();
    if (typeof markModuleLabComplete === 'function') markModuleLabComplete(its02User, 'it-support', 'its-02', labKey);
    its02RenderEvidenceLab(labKey);
    its02Learn.refreshHome();
    return true;
  });
}

/* ---------- Lab 4.11 (coach hd-m02) and Lab 4.12 (practice tickets) ---------- */

function its02Lab34() {
  return `<section class="its01-section its01-lab-section" id="its02-lab-2-3" aria-labelledby="its02-lab-2-3-title">
    <div class="its01-section-heading"><span>3</span><div><p class="its01-kicker">Practice It · coached</p><h2 id="its02-lab-2-3-title">${esc(itsLabTitle(ITS02_LAB23_KEY))}</h2></div></div>
    <p class="its01-instruction">Work one printer ticket end to end in the IT Service Desk simulator: check the queue, clear a stuck job in the right order, put the printer back online, and test it. Then add a label printer by its address, fix a webcam with a driver rollback, and set up two monitors on a dock. A coach spotlights each step for you. Practice: not graded. Feedback only, no score.</p>
    ${its02CoachLaunch('hd-m02')}
    ${itsLabStatusHtml(its02User, ITS02_LAB23_KEY, { label: 'Lab 4.11', prefix: 'its01', pendingText: 'Complete the guided walkthrough in the simulator to finish this lab.' })}
    ${itsRedoNoticeHtml(its02User, [{ key: ITS02_LAB23_KEY, action: 'Run the walkthrough again to resubmit this lab.' }])}
  </section>
  <section class="its01-section its01-lab-section" id="its02-lab-2-4" aria-labelledby="its02-lab-2-4-title">
    <div class="its01-section-heading"><span>4</span><div><p class="its01-kicker">Practice It · on your own</p><h2 id="its02-lab-2-4-title">${esc(itsLabTitle(ITS02_LAB24_KEY))}</h2></div></div>
    <p class="its01-instruction">Work four tickets on your own: dead monitors on a dock, a laptop battery that may be swelling, a badge printer with a guest waiting, and a virtual desktop stuck on a black screen. Set each ticket’s fields, search the knowledge base, and press Check my work on a ticket for feedback.</p>
    <p class="its01-instruction">Practice: not graded. Your answers aren’t sent. Finish all four tickets; the simulator then tells this page, and your account records that you completed Lab 4.12.</p>
    <a class="itsw-evidence-button" data-its02-practice-launch href="${esc(its02PracticeHref(its02User))}" target="_blank" rel="opener"><i class="ri-play-list-line" aria-hidden="true"></i> Open the practice tickets</a>
    ${itsLabStatusHtml(its02User, ITS02_LAB24_KEY, { label: 'Lab 4.12', prefix: 'its01', pendingText: 'Finish all four tickets in the simulator to complete this lab.' })}
  </section>`;
}

// A Prove It message changed the attempt: show it if this page is open.
function its02ProveChanged() {
  if (document.querySelector('.its02-shell')) its02Learn.rerender();
}
// The practice set opens in its own saved shift (?practice=its-02), named by
// the anonymous student id, never the email.
function its02PracticeHref(user) {
  const student = typeof LabRuntime !== 'undefined' ? LabRuntime.anonymousStudentId(user) : '';
  return `${SIM_ORIGIN}?practice=its-02&student=${encodeURIComponent(student)}#/helpdesk/tickets`;
}

/* Module Home's rows, in order (the engine draws the header card, path,
 * progress card and step groups). Students see five lessons, 4.1 to 4.5: the
 * filed lesson its-02-lesson-03 holds Readings 2 and 2b, shown as 4.3 and 4.4.
 * Then three Knowledge Checks, then the labs numbered on from the last check:
 * their number here is the number students see in each lab's title. No row
 * shows minutes (no "about"): the filed minutes stay in the lessons and
 * portal/data.js. */
const ITS02_STEPS = [
  { num: '4.1', section: 'learn', icon: 'ri-cpu-line', reading: 1, target: 'its02-reading-1', short: 'Virtualization and the Cloud', title: 'Virtualization and the Cloud: What, Why, and What It Takes' },
  { num: '4.2', section: 'learn', icon: 'ri-history-line', reading: '1b', target: 'its02-reading-1b', short: 'Before You Build', title: 'Before You Build: Network Modes, Snapshots, and Servers' },
  { num: '4.3', section: 'learn', icon: 'ri-hard-drive-2-line', reading: 2, target: 'its02-reading-2', short: 'Docks and Peripherals', title: 'Docks, Monitors, Peripherals, and Battery Safety' },
  { num: '4.4', section: 'learn', icon: 'ri-computer-line', reading: '2b', target: 'its02-reading-2b', short: 'Inside the Computer', title: 'Inside the Computer: Parts a Tier 1 Technician Names and Checks' },
  { num: '4.5', section: 'learn', icon: 'ri-printer-line', reading: 3, target: 'its02-reading-3', short: 'Printers', title: 'Printers: Deploy, Queue, Offline, in the Right Order' },
  { num: '4.6', section: 'learn', icon: 'ri-question-line', check: 'build', target: 'its02-check-build', short: 'Knowledge Check', title: 'Knowledge Check: Virtual Machines' },
  { num: '4.7', section: 'learn', icon: 'ri-question-line', check: 'hardware', target: 'its02-check-hardware', short: 'Knowledge Check', title: 'Knowledge Check: Hardware' },
  { num: '4.8', section: 'learn', icon: 'ri-question-line', check: 'aplus', target: 'its02-check-aplus', short: 'A+ Check', title: 'Knowledge Check: A+' },
  { num: '4.9', section: 'practice', icon: 'ri-tools-line', labKey: ITS02_LAB21_KEY, target: 'its02-lab-2-1', short: 'Build the VM', title: 'Guided Lab: Build a Windows Client VM' },
  { num: '4.10', section: 'practice', icon: 'ri-tools-line', labKey: ITS02_LAB22_KEY, target: 'its02-lab-2-2', short: 'Snapshot and Server', title: 'Guided Lab: Snapshot, Server, and a Virtual Desktop' },
  { num: '4.11', section: 'practice', icon: 'ri-tools-line', labKey: ITS02_LAB23_KEY, target: 'its02-lab-2-3', short: 'Printers Lab', title: 'Guided Lab: Printers and Peripherals' },
  { num: '4.12', section: 'practice', icon: 'ri-tools-line', labKey: ITS02_LAB24_KEY, target: 'its02-lab-2-4', short: 'Practice Tickets', title: 'Practice Tickets' },
  { num: '4.13', section: 'prove', icon: 'ri-award-line', labKey: ITS02_PROVE_KEY, target: 'its02-prove-it', short: 'Assessment Lab', title: 'Assessment Lab' },
];
// The Prove It card's sentences before this page moved to the engine, word for word.
const ITS02_PROVE_SUMMARY = 'Work a new ticket on your own in the IT Service Desk simulator: no coach, no hints, and no feedback before you submit. Set the ticket fields, check what you need on the user’s computer, fix what you can, decide what happens next, and write a work note and a reply to the user. Plan on about 20 minutes. Your instructor reviews your work.';

// Module Home and the screens are the engine's; below Home, Module 4's labs
// and Further Reading. The lab sections keep their ids (the step targets).
function viewItsModuleTwo(user, program) {
  return its02Learn.view(user, program, {
    after: () => `${its02Lab21()}
      ${its02Lab22()}
      ${its02Lab34()}

      <section class="its01-section" id="its02-sources" aria-labelledby="its02-sources-title"><div class="its01-section-heading"><span><i class="ri-book-open-line" aria-hidden="true"></i></span><div><p class="its01-kicker">Reference — not a graded step</p><h2 id="its02-sources-title">Sources &amp; Further Reading</h2></div></div>${moduleSourcesBlock(ITS02_SOURCES)}</section>`,
  });
}

/* -------------------------------------------------------------- Actions */

// The engine wires the page (lessons, Knowledge Checks, Prove It); Module 4
// adds the evidence inputs and buttons, and the coach launches.
// The clicks the engine doesn't take: the lab buttons.
function its02OnClick(event) {
  const submit = event.target.closest('[data-its-submit]');
  if (submit) {
    its02SubmitLab(submit.dataset.itsSubmit);
    return;
  }
  if (event.target.closest('[data-its02-sort-retry]')) {
    its02SortRetry();
    return;
  }
  const resubmit = event.target.closest('[data-its-resubmit]');
  if (resubmit && !resubmit.disabled) {
    its02ResubmitLab(resubmit.dataset.itsResubmit);
    return;
  }
  const launch = event.target.closest('[data-its02-console-launch]');
  if (launch) {
    const coachId = ITS02_COACH_LABS[launch.dataset.its02ConsoleLaunch] ? launch.dataset.its02ConsoleLaunch : 'hd-m02';
    const lab = ITS02_COACH_LABS[coachId];
    if (itsLaunchWalkthrough(event, launch, its02User, coachId)) {
      its02State.consoleStarted = true;
      its02Save();
    }
    itsRefreshWalkthroughNotice(its02User, coachId, [lab.labKey], lab.start, ITS02_COACH_INCOMPLETE);
  }
}

function wireItsModuleTwoLab() {
  const shell = document.querySelector('.its02-shell');
  if (!shell || !its02State) return;
  its02Learn.wire(its02OnClick);

  shell.addEventListener('change', (event) => {
    const evidenceInput = event.target.closest('[data-itsw-evidence-input]');
    if (evidenceInput) {
      const file = itswReadEvidenceFile(evidenceInput);
      if (!file) return;
      const id = evidenceInput.dataset.itswEvidenceInput;
      its02AddEvidence(id, file);
    }
  });
}

// Each lab's finished work, read from the cleaned snapshot
// (itsCleanCoachWork). The coach shows Finish only after its last check, but
// an old tab could still send a message. Checked, not graded: no score.
const ITS02_VM_TARGET = { image: 'win11', memoryGb: 4, cores: 2, diskGb: 64, diskType: 'dynamic' };
function its02VmIn(work, name) { return work && work.vm && Array.isArray(work.vm.vms) ? work.vm.vms.find((vm) => vm.name.toLowerCase() === name.toLowerCase()) || null : null; }
function its02TicketIn(work, id) { return work && Array.isArray(work.tickets) ? work.tickets.find((entry) => entry.id === id) || null : null; }
const ITS02_LAB_DONE = {
  'hd-m02-vm': (work) => {
    const vm = its02VmIn(work, 'NS-TEST-W11');
    return Boolean(vm) && vm.installed && Object.keys(ITS02_VM_TARGET).every((key) => vm[key] === ITS02_VM_TARGET[key]);
  },
  'hd-m02-server': (work) => {
    const client = its02VmIn(work, 'NS-TEST-W11'); const server = its02VmIn(work, 'NS-TEST-SRV'); const ticket = its02TicketIn(work, 'HD-2173');
    return Boolean(client && server && ticket) && client.snapshots.length > 0 && client.restored > 0 && server.installed && server.image === 'winsrv'
      && client.pings.some((p) => p.ok && p.to === '10.0.5.10') && server.pings.some((p) => p.ok && p.to === '10.0.5.20') && ticket.status === 'Resolved';
  },
  // The coach checks the printer, camera and dock steps in order before
  // Finish; the saved work keeps no action list, so the page checks the end.
  'hd-m02': (work) => { const ticket = its02TicketIn(work, 'HD-2134'); return Boolean(ticket) && ticket.status === 'Resolved'; },
};

async function its02ReceiveCoachCompletion(event) {
  if (!event.data || event.data.type !== 'mnt-coach-complete' || !ITS02_COACH_LABS[event.data.id]) return;
  if (event.origin !== new URL(SIM_ORIGIN).origin) return;
  const coachId = event.data.id;
  const lab = ITS02_COACH_LABS[coachId];
  const user = await currentUser();
  if (!user) { itsConfirmCoachReceipt(event, false); return; }
  const wrongStudent = itsCoachStudentMismatch(event, user);
  if (wrongStudent) { itsConfirmCoachReceipt(event, false, wrongStudent); return; }

  const work = itsCleanCoachWork(event.data.work, coachId);
  const coachKey = `${user.userId}|${coachId}`;
  if (!ITS02_LAB_DONE[coachId](work)) {
    itsIncompleteWalkthroughs.add(coachKey);
    itsRefreshWalkthroughNotice(user, coachId, [lab.labKey], lab.start, ITS02_COACH_INCOMPLETE);
    itsConfirmCoachReceipt(event, false, 'incomplete');
    return;
  }
  itsIncompleteWalkthroughs.delete(coachKey);

  // Submit first: the lab counts as complete only once the portal has its
  // attempt (saved now, or already waiting or approved).
  const received = await itsSubmitWalkthroughLabs(user, 'its-02', [lab.labKey], work);
  its02User = user;
  if (received) {
    const saved = LabRuntime.load(ITS02_LAB_ID, user, ITS02_DEFAULT_STATE);
    saved.consoleStarted = true;
    if (coachId === 'hd-m02') saved.consoleCompleted = true;
    LabRuntime.save(ITS02_LAB_ID, user, saved);
    its02State = saved;
    if (typeof markModuleLabComplete === 'function') markModuleLabComplete(user, 'it-support', 'its-02', lab.labKey);
  }
  itsConfirmCoachReceipt(event, received);

  its02Learn.user = user;
  const mounted = Boolean(document.querySelector('.its02-shell'));
  if (!mounted) return;
  its02Learn.rerender();
  const section = document.getElementById(lab.section);
  if (section) section.scrollIntoView({ block: 'start' });
}

// Lab 4.12's completion: the practice set says its four tickets are done
// (ui/helpdesk.js hdPracticeReport). Saved once, as a lab attempt with no
// score and no answers, the way Module 3's Lab 3.9 is.
const ITS02_PRACTICE_LOCK_MS = 15000;
function its02StorageGet(key) { try { return localStorage.getItem(key); } catch (_) { return null; } }
function its02StorageSet(key, value) { try { localStorage.setItem(key, value); } catch (_) { /* storage blocked: no lock */ } }
function its02StorageRemove(key) { try { localStorage.removeItem(key); } catch (_) { /* storage blocked */ } }
async function its02ReceivePracticeCompletion(event) {
  const data = event.data;
  if (!data || data.type !== 'mnt-practice-complete' || data.id !== 'its-02') return;
  if (event.origin !== new URL(SIM_ORIGIN).origin) return;
  const reply = (saved, reason) => {
    if (!event.source || typeof event.source.postMessage !== 'function') return;
    event.source.postMessage({ type: 'mnt-practice-received', id: 'its-02', nonce: data.nonce, saved: saved === true, ...(reason ? { reason } : {}) }, event.origin);
  };
  const user = await currentUser();
  if (!user) { reply(false, 'signed-out'); return; }
  const wrongStudent = itsCoachStudentMismatch(event, user);
  if (wrongStudent) { reply(false, wrongStudent); return; }
  const tickets = Array.isArray(data.tickets) ? data.tickets : [];
  if (tickets.length !== ITS02_PRACTICE_TICKETS.length || !ITS02_PRACTICE_TICKETS.every((id) => tickets.includes(id))) { reply(false, 'incomplete'); return; }
  if (itsLabSubmitted(user, ITS02_LAB24_KEY)) { reply(true); return; }
  if (itsLabSubmitting(user, ITS02_LAB24_KEY)) { reply(false, 'busy'); return; }
  // The database allows one waiting attempt on Lab 4.12's key (it keeps its
  // course_module_labs row after the its02 Prove It migration moved the
  // gate); another tab in this browser may be saving right now (the lock).
  const lock = `mnt.practice-save.${user.userId}.${ITS02_LAB24_KEY}`;
  const held = Number(its02StorageGet(lock)) || 0;
  if (Date.now() - held < ITS02_PRACTICE_LOCK_MS) { reply(false, 'busy'); return; }
  its02StorageSet(lock, String(Date.now()));
  let saved = false;
  try {
    saved = await itsSubmitLabAttempt(user, 'its-02', ITS02_LAB24_KEY, {
      state: 'complete', result: { source: 'mnt-practice-complete', practiceSet: 'its-02', tickets: ITS02_PRACTICE_TICKETS.slice() },
    });
  } finally {
    its02StorageRemove(lock);
  }
  if (saved && typeof markModuleLabComplete === 'function') markModuleLabComplete(user, 'it-support', 'its-02', ITS02_LAB24_KEY);
  reply(saved, saved ? '' : 'save-failed');
  its02User = user;
  its02Learn.user = user;
  if (document.querySelector('.its02-shell')) its02Learn.rerender();
}

function its02OnMessage(event) {
  itsProveReceiveMessage(event, { moduleKey: 'its-02', labKey: ITS02_PROVE_KEY, onChange: its02ProveChanged });
  return Promise.all([
    itsVmReceiveMessage(event, { moduleKey: 'its-02', stateId: ITS02_VM_STATE_ID }),
    its02ReceiveCoachCompletion(event),
    its02ReceivePracticeCompletion(event),
  ]);
}

const its02Learn = HdeskLearn.register({
  moduleKey: 'its-02', moduleNumber: 4, program: 'it-support',
  keepPrefix: 'its02-player-',
  lessons: ITS02_LESSONS,
  player: ITS02_PLAYER,
  parts: ITS02_PARTS,
  diagrams: { data: ITS02_DIAGRAMS, draw: ITS02_DIAGRAM_DRAW, words: its02DiagramWords },
  steps: ITS02_STEPS,
  objective: ITS02_OBJECTIVE,
  // Lesson 4.2 has no "Reading N" heading (the capstone gate has no reading
  // 1b): this heading starts its reading 1b.
  headingReadings: { '1b': 'Before You Build: Network Modes, Snapshots and Servers' },
  comingUpOnLast: true,
  onPart: its02SortChanged,
  checks: {
    build: { data: ITS02_CHECKS.build, saved: ['buildCheckCompleted', 'buildCheckCompletedAt'], passTenths: ITS02_CHECK_PASS_TENTHS },
    hardware: { data: ITS02_CHECKS.hardware, saved: ['hardwareCheckCompleted', 'hardwareCheckCompletedAt'], passTenths: ITS02_CHECK_PASS_TENTHS },
    aplus: { data: ITS02_CHECKS.aplus, saved: ['aplusCheckCompleted', 'aplusCheckCompletedAt'], passTenths: ITS02_CHECK_PASS_TENTHS },
  },
  // The engine locks the Prove It until every Practice It lab is done or submitted (2026-12-26).
  prove: { labKey: ITS02_PROVE_KEY, prepLabKey: ITS02_LAB23_KEY, prepLabName: 'Lab 4.11', summary: ITS02_PROVE_SUMMARY, nextModule: 5, pendingText: 'Press Submit in the simulator when you finish the ticket.' },
  state: { id: ITS02_LAB_ID, load: its02Load, save: its02Save, get: () => its02State },
});
// A saved "done" from elsewhere (itsReadingSet) redraws Module Home.
itsReadingsRegister('its-02', () => its02Learn.user, () => its02Learn.refreshHome());

registerModuleLab({
  program: 'it-support', moduleNumber: 4, moduleKey: 'its-02',
  view: viewItsModuleTwo, wire: wireItsModuleTwoLab, onMessage: its02OnMessage,
});
