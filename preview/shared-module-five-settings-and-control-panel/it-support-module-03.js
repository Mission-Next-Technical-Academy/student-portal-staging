/* Module 5 (key its-03) — IT Help Desk & Career Accelerator ('it-support').
 * Fictional org, tickets, and policy text; no real systems are involved.
 *
 * This file holds the Learn It content and Module 5's labs:
 *   - Lesson 5.1: Reading 1, your Windows toolbox (the tools table, account
 *     versus profile, the Mac equivalents), with a diagram.
 *   - The filed lesson its-03-lesson-02 holds Reading 2 (slow machines, blue
 *     screens and the repair ladder, with a diagram), shown as Lesson 5.2, and
 *     Reading 3 (storage, updates and BitLocker recovery, with a diagram),
 *     shown as Lesson 5.3.
 *   - The Knowledge Check (5.4): four questions in the style of the A+ Core 1
 *     exam (objectives 5.1 and 5.2) and one on Lessons 5.1 and 5.3, with a
 *     "why" line for a right answer and an "if wrong" line for each wrong one.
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
    ],
    comingUp: 'Work a slow desk PC through its tool screens in the guided lab (Lab 5.5).',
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
    ],
    comingUp: 'Repair the slow desk PC in the guided lab (Lab 5.5), then work the four practice tickets (Lab 5.6).',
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

/* Step 5.4, a screen of its own (drawn by the engine). An A+ Core 1 check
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

/* ------------------------------------------------------- Objective, sources */

// The weekly objective, shown in the header card.
// Spec section 7's weekly objective, with the A+ Core 1 objective numbers
// from the 220-1201 exam (5.1 and 5.2).
const ITS03_OBJECTIVE = 'By the end of this module you can find your way around Windows’ support tools, both on screen and in PowerShell. You can work a “slow computer” ticket in the right order, recognize a temporary or corrupted profile, repair system files, handle a blue screen, and help a user through a BitLocker recovery screen safely. A+ Core 1: 5.1 Troubleshoot (blue screens, performance, overheating) · 5.2 Drives (boot device, S.M.A.R.T.).';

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
// Students see the guided lab as Lab 5.5; its key is older than that
// numbering. Since 2026-11-24 Module 5's Prove It gates completion (the its03
// Prove It migration) and Lab 5.5 is Practice It. It keeps its
// course_module_labs row, so its walkthrough record still saves.
const ITS03_LAB1_KEY = 'lab-its-03-blank-desktop';
const ITS03_PRACTICE_KEY = 'lab-its-03-practice-tickets';
const ITS03_PROVE_KEY = 'lab-its-03-prove-it';
const ITS03_COACH_ID = 'hd-m03';
const ITS03_LAB1_START = 'Start Lab 5.5 walkthrough';

const ITS03_DEFAULT_STATE = {
  checkCompleted: false, checkCompletedAt: null, checkPicks: null,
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

// Lab 5.5: the hd-m03 coach on Noah Williams's slow desk PC (HD-2180) in the
// IT Service Desk simulator (ui/helpdesk-coaches.js). Feedback only: no score.
function its03Lab1() {
  const user = its03Learn.user;
  const button = itsWalkthroughButton(user, [ITS03_LAB1_KEY]);
  return `<section class="its01-section its01-lab-section" id="its03-lab-5-1" aria-labelledby="its03-lab-5-1-title">
    <div class="its01-section-heading"><span>1</span><div><p class="its01-kicker">Practice It · coached</p><h2 id="its03-lab-5-1-title">${esc(itsLabTitle(ITS03_LAB1_KEY))}</h2></div></div>
    <p class="its01-instruction">Noah Williams says his desk PC has been crawling since Monday. In the IT Service Desk simulator you set the ticket’s fields, then work Lesson 5.2’s order on his PC: Task Manager, Startup apps and the Software Catalog, Storage, Windows Update, Event Viewer, and Reliability Monitor. You free space the safe way, type the repair commands, restart to finish the update, walk the Safe Mode route, look up where the PC’s BitLocker recovery key is stored, then prove the fix and write the note. A coach guides each of the sixteen steps.</p>
    <p class="its01-instruction">The coach names the goal of each typed step; open Show me the command if you need it. Practice: not graded. Feedback only, no score.</p>
    <a class="itsw-evidence-button" data-its03-console-launch href="${esc(itsCoachLaunchHref(ITS03_COACH_ID, user))}" target="_blank" rel="opener">
      <i class="${button.icon}" aria-hidden="true"></i> ${{ redo: 'Redo the walkthrough', review: 'Review the walkthrough', start: ITS03_LAB1_START }[button.mode]}
    </a>
    ${itsWalkthroughNoticeHtml(user, ITS03_COACH_ID, [ITS03_LAB1_KEY], ITS03_LAB1_START)}
    ${itsLabStatusHtml(user, ITS03_LAB1_KEY, { label: 'Lab 5.5', prefix: 'its01', pendingText: 'Complete the guided walkthrough in the simulator to finish this lab.' })}
    ${itsRedoNoticeHtml(user, [{ key: ITS03_LAB1_KEY, action: 'Run the walkthrough again to resubmit this lab.' }])}
  </section>`;
}

// Lab 5.6, Module 5's four unguided tickets, not graded: the simulator opens
// just these tickets (and the two related dock tickets 5-B links) in their
// own saved shift (?practice=its-03, ui/helpdesk.js), with feedback but no
// score. Opened with an opener, so once all four are done the simulator can
// report it (its03ReceivePracticeCompletion).
function its03PracticeTicketsHref(user) {
  const student = typeof LabRuntime !== 'undefined' ? LabRuntime.anonymousStudentId(user) : '';
  return `${SIM_ORIGIN}?practice=its-03&student=${encodeURIComponent(student)}#/helpdesk/tickets`;
}
function its03PracticeTickets() {
  const user = its03Learn.user;
  return `<section class="its01-section its01-lab-section" id="its03-practice-tickets" aria-labelledby="its03-practice-tickets-title">
    <div class="its01-section-heading"><span>2</span><div><p class="its01-kicker">Practice It · on your own</p><h2 id="its03-practice-tickets-title">${esc(itsLabTitle(ITS03_PRACTICE_KEY))}</h2></div></div>
    <p class="its01-instruction">Four tickets to work on your own, each a different problem: Noah Williams says all his files are gone (5-A), Lisa Park’s laptop shows a blue screen every time she docks it (5-B), Dina Foster is at the airport with a BitLocker recovery screen (5-C), and Evan Parker’s laptop keeps shutting off during the payroll export (5-D). On each one, set the Category, CI, Impact, and Urgency yourself, use the tool screens and the knowledge base, and press Check my work for feedback.</p>
    <p class="its01-instruction">Practice: not graded. Your answers aren’t sent. Finish all four tickets: resolve each one you can fix at Tier 1, or escalate it to the right team with a note they can act on. Check my work shows what is still missing. The simulator then tells this page, and your account records that you completed Lab 5.6.</p>
    <a class="itsw-evidence-button" data-its03-practice-launch href="${esc(its03PracticeTicketsHref(user))}" target="_blank" rel="opener">
      <i class="ri-play-list-line" aria-hidden="true"></i> Open the practice tickets
    </a>
    ${itsLabStatusHtml(user, ITS03_PRACTICE_KEY, { label: 'Lab 5.6', prefix: 'its01', pendingText: 'Finish all four tickets: resolve each one, or escalate it with a note.' })}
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
 * progress card and step groups; they replaced the left rail). Readings 2 and
 * 3 live in the filed lesson its-03-lesson-02, but students see three lessons.
 * No row shows minutes (no "about"): the filed minutes stay in the lessons and
 * portal/data.js. Lab numbers match their step: the guided lab is Lab 5.5 and
 * the practice tickets Lab 5.6 (their keys never change). */
const ITS03_STEPS = [
  { num: '5.1', section: 'learn', icon: 'ri-book-open-line', reading: 1, target: 'its03-reading-1', short: 'Windows Toolbox', title: 'Your Windows Toolbox' },
  { num: '5.2', section: 'learn', icon: 'ri-book-open-line', reading: 2, target: 'its03-reading-2', short: 'Slow and Blue Screens', title: 'Slow Machines, Blue Screens, and the Repair Ladder' },
  { num: '5.3', section: 'learn', icon: 'ri-book-open-line', reading: 3, target: 'its03-reading-3', short: 'Storage and BitLocker', title: 'Storage, Updates, and BitLocker Recovery' },
  { num: '5.4', section: 'learn', icon: 'ri-question-line', check: 'check', target: 'its03-checks', short: 'Knowledge Check', title: 'Knowledge Check' },
  { num: '5.5', section: 'practice', icon: 'ri-tools-line', labKey: ITS03_LAB1_KEY, target: 'its03-lab-5-1', short: 'Guided Lab', title: 'Guided Lab' },
  { num: '5.6', section: 'practice', icon: 'ri-tools-line', labKey: ITS03_PRACTICE_KEY, target: 'its03-practice-tickets', short: 'Practice Tickets', title: 'Practice Tickets' },
  { num: '5.7', section: 'prove', icon: 'ri-award-line', labKey: ITS03_PROVE_KEY, target: 'its03-prove-it', short: 'Assessment Lab', title: 'Assessment Lab' },
];
// The Prove It card's sentences before this page moved to the engine, word for word.
const ITS03_PROVE_SUMMARY = 'Work a new ticket on your own in the IT Service Desk simulator: no coach, no hints, and no feedback before you submit. Set the ticket fields, check what you need on the user’s computer with the tool screens, fix what you can, decide what happens next, and write a work note and a reply to the user. Plan on about 20 minutes. Your instructor reviews your work.';

// Module Home and the screens are the engine's; below Home, Module 5's labs
// and Further Reading.
function viewItsModuleFivePage(user, program) {
  return its03Learn.view(user, program, {
    after: () => `${its03Lab1()}
      ${its03PracticeTickets()}

      <section class="its01-section" id="its03-sources" aria-labelledby="its03-sources-title"><div class="its01-section-heading"><span><i class="ri-book-open-line" aria-hidden="true"></i></span><div><p class="its01-kicker">Reference — not a graded step</p><h2 id="its03-sources-title">Sources &amp; Further Reading</h2></div></div>${its03Sources()}</section>`,
  });
}

// The engine wires the page; Module 5 adds its Lab 5.5 launch.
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

/* ------------------------------------------- Lab 5.5 and Lab 5.6 saves */

// Lab 5.5's finished work, read from the cleaned snapshot (itsCleanCoachWork):
// HD-2180 resolved. The coach checks all sixteen steps in order before it
// shows Finish; the saved work keeps no step list, so the page checks the end,
// as Module 4's Lab 4.11 does. An old tab could still send an early message.
const ITS03_LAB1_TICKET = 'HD-2180';
function its03Lab1Complete(work) {
  const ticket = work && Array.isArray(work.tickets) ? work.tickets.find((entry) => entry.id === ITS03_LAB1_TICKET) : null;
  return Boolean(ticket) && ticket.status === 'Resolved';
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

  // Submit first: Lab 5.5 counts as complete only once the portal has its
  // attempt (saved now, or already waiting or approved).
  const received = await itsSubmitWalkthroughLabs(user, 'its-03', [ITS03_LAB1_KEY], work);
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

// Lab 5.6's completion: the simulator's practice set says its four tickets
// are done (ui/helpdesk.js hdPracticeReport; the set's `complete` and `done`
// rules in ui/helpdesk-data.js). Saved once, as a lab attempt with no score
// and no answers: completion, its time and the ticket ids. Every message gets
// an answer, so the simulator can say whether it was saved.
const ITS03_PRACTICE_TICKETS = ['HD-2181', 'HD-2182', 'HD-2183', 'HD-2186'];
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
        state: 'complete', result: { source: 'mnt-practice-complete', practiceSet: 'its-03', tickets: ITS03_PRACTICE_TICKETS.slice() },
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

// The student's saved Lab 5.6 record, read from the database: the attempt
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
    if (error) { console.error('Lab 5.6 completion read failed', error); return null; }
    const row = Array.isArray(data) ? data.find((entry) => entry && !entry.superseded_at && entry.redo_requested !== true) : null;
    return row ? { completedAt: row.completed_at, reviewedAt: row.reviewed_at || null, redoRequested: row.redo_requested === true, supersededAt: row.superseded_at || null } : false;
  } catch (error) {
    console.error('Lab 5.6 completion read threw', error);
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
  steps: ITS03_STEPS,
  objective: ITS03_OBJECTIVE,
  // Reading 3 ends the filed lesson its-03-lesson-02: its "Coming up" shows on 5.3's Done card only.
  comingUpOnLast: true,
  checks: { check: { data: ITS03_CHECK, saved: ['checkCompleted', 'checkCompletedAt', 'checkPicks'], passTenths: ITS03_CHECK_PASS_TENTHS } },
  prove: { labKey: ITS03_PROVE_KEY, prepLabKey: ITS03_LAB1_KEY, prepLabName: 'Lab 5.5', summary: ITS03_PROVE_SUMMARY, nextModule: 6, pendingText: 'Press Submit in the simulator when you finish the ticket.' },
  state: { id: ITS03_STATE_ID, load: its03Load, save: its03Save, get: () => its03State },
});
// A saved "done" from elsewhere (itsReadingSet) redraws Module Home.
itsReadingsRegister('its-03', () => its03Learn.user, () => its03Learn.refreshHome());

registerModuleLab({
  program: 'it-support', moduleNumber: 5, moduleKey: 'its-03',
  view: viewItsModuleFivePage, wire: wireItsModuleFivePage, onMessage: its03OnMessage,
});
