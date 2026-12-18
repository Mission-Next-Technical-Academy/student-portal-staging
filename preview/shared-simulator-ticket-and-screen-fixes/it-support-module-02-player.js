/* Module 4 (key its-02): the Learn It player's data for Lessons 4.1 to 4.5 (2026-12-17).
 *
 * The shared engine (it-support-learn-engine.js) draws the player: one page
 * at a time, each ending in one or two ungraded questions. Reading text is
 * never copied here: a page lists the positions of its blocks within its
 * reading (the blocks after that reading's heading in ITS02_LESSONS; for Lesson
 * 4.4 that means after the "Reading 2b" heading). An h or h5 block named by `h`
 * is the page's title; `title` gives a string title instead. `swap` replaces a
 * block with one of Module 4's parts below. Every block of a reading shows on
 * exactly one page (the Knowledge Check block in Lesson 4.2 is step 4.6).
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
    ${steps.slice(0, open).map(([name, words], i) => `<div class="hdl-walkstep"><h3>${i + 1}. ${k.text(name)}</h3><p>${k.text(words)}</p></div>`).join('')}
    <p class="hdl-count" data-live="${key}" aria-live="polite">${open} of ${steps.length} steps</p>
    ${more ? `<button type="button" class="hdl-continue" data-hdl-set="${key}" data-value="${open + 1}" data-k="${key}-next">Next step: ${k.text(steps[open][0])}</button>` : tail}</div>`;
}

// A drawing of parts on a board: the lit one is the button's pick (page memory only).
const its02Lit = (current, ...ids) => (current !== undefined && ids.includes(current) ? ' is-lit' : '');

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
};
