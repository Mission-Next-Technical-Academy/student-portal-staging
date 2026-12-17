/* Module 6 (key its-07) — IT Help Desk & Career Accelerator ('it-support').
 * Fictional org, tickets, and policy text; no real systems are involved.
 *
 * This file holds the Learn It content and Module 6's labs:
 *   - Lesson 6.1: Reading 1, installing, updating and removing software the
 *     approved way (the three routes, winget, the lightest fix for one app),
 *     with a diagram.
 *   - Lesson 6.2 and Lesson 6.3: filed as one entry (its-07-lesson-02, 60
 *     minutes) and shown as two lessons. Reading 2 (admin rights, UAC and least
 *     privilege, with a diagram) and Reading 3 (endpoint hygiene, unwanted app
 *     or malware, and OneDrive sync, with a diagram).
 *   - The Knowledge Check (6.4): five questions, one in the style of the A+
 *     Core 1 exam (objective 4.2, file synchronization) and four program
 *     checks, with a "why" line for a right answer and an "if wrong" line for
 *     each wrong one.
 *
 * The shared engine (it-support-learn-engine.js) draws Module Home, the
 * lessons one page at a time (pages: it-support-module-07-player.js), the
 * Knowledge Check and the Prove It screens from this data.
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
      { h: 'Reading 1 · Installing, Updating and Removing Software, the Approved Way' },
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
    ],
    comingUp: 'Install, update and remove apps with winget, and repair Teams, in the guided lab (Lab 6.5).',
  },
  {
    id: 'its-07-lesson-02', number: '6.2', icon: 'ri-shield-check-line',
    title: 'Diagnosing Application Problems & Endpoint Security Hygiene', minutes: 60,
    parts: [
      {
        number: '6.2', heading: 'Admin Rights, UAC and Least Privilege', icon: 'ri-shield-keyhole-line',
        learn: [
          'Say what UAC is, and why standard users can’t approve it',
          'Say why admin rights are never given to users',
          'Say where a request for software that isn’t in the Software Catalog goes',
        ],
        blocks: [
          { h: 'Reading 2 · Admin Rights, UAC and Least Privilege' },
          { p: 'UAC (User Account Control) asks for admin approval before a system change. Northstar users are standard users, and local admin rights are never given to users (KB-0058), not even “just for today.”' },
          { p: 'A user with admin rights can be tricked into installing malware that then controls the whole machine.' },
          { p: 'Instead, the technician installs the app if it is in the Software Catalog, or the user installs it from Company Portal. Software that isn’t in the Software Catalog goes through a software request (RITM) for review.' },
          { diagram: 'uac' },
          { p: 'Least privilege means people get only what their job needs.' },
          { p: 'That’s why requests for admin rights, new software and access always go through approval, and why you never use an admin account to install something that isn’t approved “to be nice.”' },
        ],
        comingUp: 'In the guided lab (Lab 6.5) a user asks you for the admin password. Choose your response.',
      },
      {
        number: '6.3', heading: 'Endpoint Hygiene and Cloud File Sync', icon: 'ri-cloud-line',
        learn: [
          'Run a Tier 1 endpoint check: protection, updates and extensions',
          'Tell an unwanted app from malware, and say who handles each',
          'Read OneDrive’s icons and fix the cause of a red X',
        ],
        blocks: [
          { h: 'Reading 3 · Endpoint Hygiene and Cloud File Sync' },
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
        ],
        comingUp: 'Check protection, remove an extension that isn’t approved and fix a red X in the guided lab (Lab 6.5), then work the three practice tickets (Lab 6.6).',
      },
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

/* Step 6.4, a screen of its own (drawn by the engine). Five questions: the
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

/* ------------------------------------------------------- Objective, sources */

// The weekly objective, shown in the header card.
const ITS07_OBJECTIVE = 'By Friday you can install, update, repair and remove software the approved way, and handle requests for admin rights without granting them. You can check that a machine’s protection and updates are current, fix common OneDrive sync problems, and spot an app problem that is really a security problem. A+ Core 1: 4.2 (file synchronization) where marked; the other checks are program Knowledge Checks. Competencies: 3 Ticketing discipline · 8 Security hygiene & escalation · 9 Triage & escalation judgment.';

const ITS07_SOURCES = [
  { title: 'Windows Package Manager (winget)', org: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/windows/package-manager/winget/', note: 'Official reference for installing, updating and removing software with winget.' },
  { title: 'Virus and threat protection in the Windows Security app', org: 'Microsoft Support', url: 'https://support.microsoft.com/en-us/windows/virus-and-threat-protection-in-the-windows-security-app-1362f4cd-d71a-b52a-0b66-c2820032b65e', note: 'How to read protection status, run a quick scan and see protection history.' },
  { title: 'Restrictions and limitations in OneDrive and SharePoint', org: 'Microsoft Support', url: 'https://support.microsoft.com/en-us/office/restrictions-and-limitations-in-onedrive-and-sharepoint-64883a5d-228e-48f5-b3d2-eb39e07630fa', note: 'The characters and path lengths OneDrive won’t sync.' },
];

/* ----------------------------------------------------------- Page state */

// Saved to the student's account (module_progress.case_state): the
// knowledge check's "complete" and its time, the student's own picks on that
// check (so a reload shows them again), and whether the walkthrough was
// started. Never a score: the check is not graded.
const ITS07_STATE_ID = 'its07-page-v1';
// Students see the guided lab as Lab 6.5; its key is older than that
// numbering. Since 2026-11-25 Module 6's Prove It gates completion (the its07
// Prove It migration) and Lab 6.5 is Practice It. It keeps its
// course_module_labs row, so its walkthrough record still saves.
const ITS07_LAB1_KEY = 'lab-its-07-app-cert';
const ITS07_PRACTICE_KEY = 'lab-its-07-practice-tickets';
const ITS07_PROVE_KEY = 'lab-its-07-prove-it';
const ITS07_LAB_KEYS = [ITS07_LAB1_KEY, ITS07_PRACTICE_KEY, ITS07_PROVE_KEY];
const ITS07_COACH_ID = 'hd-m07';
const ITS07_LAB1_START = 'Start Lab 6.5 walkthrough';

const ITS07_DEFAULT_STATE = {
  checkCompleted: false, checkCompletedAt: null, checkPicks: null,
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

// Done when a submitted result is 70% or more (4 of 5): only then is it saved
// to the account, with the answers. Not graded: no lab attempt, no score
// saved, gates nothing. A lower retake saves nothing, so a saved pass stays.
// An older pass (4 of 5 first picks, no picks saved) still counts as done.
const ITS07_CHECK_PASS_TENTHS = 7;

/* ------------------------------------------------------------- Sections */

// Lab 6.5: the hd-m07 coach on Leah Brooks's PC (HD-2176) in the IT Service
// Desk simulator (ui/helpdesk-coaches.js). Feedback only: no score.
function its07Lab1() {
  const user = its07Learn.user;
  const button = itsWalkthroughButton(user, [ITS07_LAB1_KEY]);
  return `<section class="its01-section its01-lab-section" id="its07-lab-6-5" aria-labelledby="its07-lab-6-5-title">
    <div class="its01-section-heading"><span>1</span><div><p class="its01-kicker">Practice It · coached</p><h2 id="its07-lab-6-5-title">${esc(itsLabTitle(ITS07_LAB1_KEY))}</h2></div></div>
    <p class="its01-instruction">Leah Brooks has three things for you on her PC: she needs Notepad++ today, Teams keeps freezing, and one of her OneDrive files has a red X. In the IT Service Desk simulator you set the ticket’s fields, then install, update and remove apps with winget, repair Teams, check Windows Security and run a quick scan, remove a browser extension that isn’t approved, answer her request for the admin password, fix the OneDrive file and write the note. A coach guides you through each step.</p>
    <p class="its01-instruction">The coach names the goal of each typed step; open Show me the command if you need it. Practice: not graded. Feedback only, no score.</p>
    <a class="itsw-evidence-button" data-its07-console-launch href="${esc(itsCoachLaunchHref(ITS07_COACH_ID, user))}" target="_blank" rel="opener">
      <i class="${button.icon}" aria-hidden="true"></i> ${{ redo: 'Redo the walkthrough', review: 'Review the walkthrough', start: ITS07_LAB1_START }[button.mode]}
    </a>
    ${itsWalkthroughNoticeHtml(user, ITS07_COACH_ID, [ITS07_LAB1_KEY], ITS07_LAB1_START)}
    ${itsLabStatusHtml(user, ITS07_LAB1_KEY, { label: 'Lab 6.5', prefix: 'its01', pendingText: 'Complete the guided walkthrough in the simulator to finish this lab.' })}
    ${itsRedoNoticeHtml(user, [{ key: ITS07_LAB1_KEY, action: 'Run the walkthrough again to resubmit this lab.' }])}
  </section>`;
}

// Lab 6.6, Module 6's three unguided tickets, not graded: the simulator opens
// just these tickets in their own saved shift (?practice=its-07,
// ui/helpdesk.js), with feedback but no score. Opened with an opener, so once
// all three are done the simulator can report it (its07ReceivePracticeCompletion).
function its07PracticeTicketsHref(user) {
  const student = typeof LabRuntime !== 'undefined' ? LabRuntime.anonymousStudentId(user) : '';
  return `${SIM_ORIGIN}?practice=its-07&student=${encodeURIComponent(student)}#/helpdesk/tickets`;
}
function its07PracticeTickets() {
  const user = its07Learn.user;
  return `<section class="its01-section its01-lab-section" id="its07-practice-tickets" aria-labelledby="its07-practice-tickets-title">
    <div class="its01-section-heading"><span>2</span><div><p class="its01-kicker">Practice It · on your own</p><h2 id="its07-practice-tickets-title">${esc(itsLabTitle(ITS07_PRACTICE_KEY))}</h2></div></div>
    <p class="its01-instruction">Three tickets to work on your own, each a different problem: Leo Brandt’s OneDrive shows a red X and he is afraid he will lose his forecast (6-A), Tom Becker needs Zoom for a customer call in 20 minutes and the installer wants an admin password (6-B), and Hannah Cole’s PDFs open in the wrong program and Acrobat crashes (6-C). On each one, set the Category, CI, Impact and Urgency yourself, use the tool screens and the knowledge base, and press Check my work for feedback.</p>
    <p class="its01-instruction">Practice: not graded. Your answers aren’t sent. Finish all three tickets: resolve each one you can fix, or convert it to the request it needs and finish that work, and write the note. Check my work shows what is still missing. The simulator then tells this page, and your account records that you completed Lab 6.6.</p>
    <a class="itsw-evidence-button" data-its07-practice-launch href="${esc(its07PracticeTicketsHref(user))}" target="_blank" rel="opener">
      <i class="ri-play-list-line" aria-hidden="true"></i> Open the practice tickets
    </a>
    ${itsLabStatusHtml(user, ITS07_PRACTICE_KEY, { label: 'Lab 6.6', prefix: 'its01', pendingText: 'Finish all three tickets: resolve each one, or convert it to its request and finish that work.' })}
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
 * progress card and step groups; they replaced the left rail). Readings 2 and
 * 3 are the two parts of the filed lesson its-07-lesson-02, but students see
 * three lessons. No row shows minutes (no "about"): the filed minutes stay in
 * the lessons and portal/data.js. Lab numbers match their step: the guided lab
 * is Lab 6.5 and the practice tickets Lab 6.6 (their keys never change). */
const ITS07_STEPS = [
  { num: '6.1', section: 'learn', icon: 'ri-book-open-line', reading: 1, target: 'its07-reading-1', short: 'Installing Software', title: 'Installing, Updating and Removing Software' },
  { num: '6.2', section: 'learn', icon: 'ri-book-open-line', reading: 2, target: 'its07-reading-2', short: 'Admin Rights and UAC', title: 'Admin Rights, UAC and Least Privilege' },
  { num: '6.3', section: 'learn', icon: 'ri-book-open-line', reading: 3, target: 'its07-reading-3', short: 'Hygiene and OneDrive', title: 'Endpoint Hygiene and Cloud File Sync' },
  { num: '6.4', section: 'learn', icon: 'ri-question-line', check: 'check', target: 'its07-checks', short: 'Knowledge Check', title: 'Knowledge Check' },
  { num: '6.5', section: 'practice', icon: 'ri-tools-line', labKey: ITS07_LAB1_KEY, target: 'its07-lab-6-5', short: 'Guided Lab', title: 'Guided Lab' },
  { num: '6.6', section: 'practice', icon: 'ri-tools-line', labKey: ITS07_PRACTICE_KEY, target: 'its07-practice-tickets', short: 'Practice Tickets', title: 'Practice Tickets' },
  { num: '6.7', section: 'prove', icon: 'ri-award-line', labKey: ITS07_PROVE_KEY, target: 'its07-prove-it', short: 'Independent Ticket', title: 'Assessment Lab' },
];
// The Prove It card's sentences before this page moved to the engine, word for word.
// The Prove It stays open as it is today: it does not wait for Lab 6.5 or Lab 6.6.
const ITS07_PROVE_SUMMARY = 'Work a new ticket on your own in the IT Service Desk simulator: no coach, no hints and no feedback before you submit. Set the ticket fields, ask the user what you need in the chat, check the user’s computer with the tool screens, fix what you can the approved way, decide what happens next, and write a key finding, a work note and a reply to the user. You don’t need to type any command. Plan on about 20 minutes. Your instructor reviews your work.';

// Module Home and the screens are the engine's; below Home, Module 6's labs
// and Further Reading.
function viewItsModuleSixPage(user, program) {
  return its07Learn.view(user, program, {
    after: () => `${its07Lab1()}
      ${its07PracticeTickets()}

      <section class="its01-section" id="its07-sources" aria-labelledby="its07-sources-title"><div class="its01-section-heading"><span><i class="ri-book-open-line" aria-hidden="true"></i></span><div><p class="its01-kicker">Reference — not a graded step</p><h2 id="its07-sources-title">Sources &amp; Further Reading</h2></div></div>${its07Sources()}</section>`,
  });
}

// The engine wires the page; Module 6 adds its Lab 6.5 launch.
function wireItsModuleSixPage() {
  its07Learn.wire((event) => {
    const launch = event.target.closest('[data-its07-console-launch]');
    if (launch) {
      if (itsLaunchWalkthrough(event, launch, its07Learn.user, ITS07_COACH_ID)) {
        its07State.consoleStarted = true;
        its07Save();
      }
      itsRefreshWalkthroughNotice(its07Learn.user, ITS07_COACH_ID, [ITS07_LAB1_KEY], ITS07_LAB1_START);
    }
  });
}

/* ------------------------------------------- Lab 6.5 and Lab 6.6 saves */

// Lab 6.5's finished work, read from the cleaned snapshot (itsCleanCoachWork):
// HD-2176 resolved. The coach checks all eleven steps in order before it
// shows Finish; the saved work keeps no step list, so the page checks the end,
// as Module 4's Lab 4.3 does. An old tab could still send an early message.
const ITS07_LAB1_TICKET = 'HD-2176';
function its07Lab1Complete(work) {
  const ticket = work && Array.isArray(work.tickets) ? work.tickets.find((entry) => entry.id === ITS07_LAB1_TICKET) : null;
  return Boolean(ticket) && ticket.status === 'Resolved';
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
    itsRefreshWalkthroughNotice(user, ITS07_COACH_ID, [ITS07_LAB1_KEY], ITS07_LAB1_START);
    itsConfirmCoachReceipt(event, false, 'incomplete');
    return;
  }
  itsIncompleteWalkthroughs.delete(coachKey);

  // Submit first: Lab 6.5 counts as complete only once the portal has its
  // attempt (saved now, or already waiting or approved).
  const received = await itsSubmitWalkthroughLabs(user, 'its-07', [ITS07_LAB1_KEY], work);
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

// Lab 6.6's completion: the simulator's practice set says its three tickets
// are done (ui/helpdesk.js hdPracticeReport; the set's `complete` and `done`
// rules in ui/helpdesk-data.js). Saved once, as a lab attempt with no score
// and no answers: completion, its time and the ticket ids. Every message gets
// an answer, so the simulator can say whether it was saved.
const ITS07_PRACTICE_TICKETS = ['HD-2177', 'HD-2178', 'HD-2179'];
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
        state: 'complete', result: { source: 'mnt-practice-complete', practiceSet: 'its-07', tickets: ITS07_PRACTICE_TICKETS.slice() },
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

// The student's saved Lab 6.6 record, read from the database: the attempt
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
    if (error) { console.error('Lab 6.6 completion read failed', error); return null; }
    const row = Array.isArray(data) ? data.find((entry) => entry && !entry.superseded_at && entry.redo_requested !== true) : null;
    return row ? { completedAt: row.completed_at, reviewedAt: row.reviewed_at || null, redoRequested: row.redo_requested === true, supersededAt: row.superseded_at || null } : false;
  } catch (error) {
    console.error('Lab 6.6 completion read threw', error);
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
  steps: ITS07_STEPS,
  objective: ITS07_OBJECTIVE,
  checks: { check: { data: ITS07_CHECK, saved: ['checkCompleted', 'checkCompletedAt', 'checkPicks'], passTenths: ITS07_CHECK_PASS_TENTHS } },
  prove: { labKey: ITS07_PROVE_KEY, prepLabKey: ITS07_LAB1_KEY, prepLabName: 'Lab 6.5', summary: ITS07_PROVE_SUMMARY, nextModule: 7, pendingText: 'Press Submit in the simulator when you finish the ticket.' },
  state: { id: ITS07_STATE_ID, load: its07Load, save: its07Save, get: () => its07State },
});
// A saved "done" from elsewhere (itsReadingSet) redraws Module Home.
itsReadingsRegister('its-07', () => its07Learn.user, () => its07Learn.refreshHome());

registerModuleLab({
  program: 'it-support', moduleNumber: 6, moduleKey: 'its-07',
  view: viewItsModuleSixPage, wire: wireItsModuleSixPage, onMessage: its07OnMessage,
});
