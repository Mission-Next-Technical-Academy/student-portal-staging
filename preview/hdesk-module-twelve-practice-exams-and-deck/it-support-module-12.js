/* Module 12 (key its-12) — IT Help Desk & Career Accelerator ('it-support'),
 * the capstone. Fictional org, tickets, and policy text; no real systems are
 * involved.
 *
 * On the shared Help Desk Learn It engine since 2026-12-30
 * (docs/HDESK_LEARN_ENGINE.md). This file holds the data the engine draws and
 * the capstone's saves:
 *   - One filed lesson (its-12-lesson-01) shown as three lessons, 12.1 to 12.3
 *     (readings 1, 3 and 2; their pages are in it-support-module-12-player.js).
 *   - Three readiness checks, 12.4 to 12.6, each saved to its own fields. The
 *     old Capstone Readiness Check's pass stays in the saved state as a record
 *     and counts for none of them.
 *   - The capstone, 12.7 (lab-its-12-capstone). It opens once all six steps
 *     before it are done. The shift runs in the simulator (?prove=its-12). The
 *     simulator's Submit is saved through itsProveReceiveMessage, scored on the
 *     server against a key kept outside this repository, and decided by the
 *     instructor.
 *
 * The page holds no ticket, no key, no expected answer and no scoring.
 *
 * bin/its-curriculum-check.js reads the filed lesson's title and minutes from
 * this file: the title must match portal/data.js, and the minutes are the
 * filed lesson minutes plus the lab's share (30 + 210). The lesson entry keeps
 * its title and its minutes on one line, and nothing else here may put a
 * minutes value right after a title. */

/* The filed lesson's blocks are each lesson's heading followed by its pages'
 * blocks, in a row, and a page's `at` is its place among them. */
function its12Build(readings) {
  const blocks = [];
  const player = {};
  const parts = {};
  readings.forEach((reading) => {
    blocks.push({ h: `Reading ${reading.number} · ${reading.heading}`, learn: reading.learn, comingUp: reading.comingUp });
    let from = 0;
    player[reading.number] = reading.pages.map((page, i) => {
      const name = `first-${reading.number}-${i}`;
      if (page.first) parts[name] = (list, kit) => its12First(kit, name, page.first);
      const at = page.blocks.map((_, n) => from + n);
      from += page.blocks.length;
      blocks.push(...page.blocks);
      return { title: page.title, at, warm: page.warm, check: page.check, more: page.more, parts: page.first ? [name] : [] };
    });
  });
  return { blocks, player, parts };
}

// "Which Would You Do First?": one small case. A pick says why, and the other
// choices stay open to try. Not graded and not saved.
function its12First(kit, key, { story, choices }) {
  const picked = kit.ui(key);
  const chosen = picked === undefined ? null : choices[Number(picked)];
  return `<div class="hdl-part"><p class="hdl-part-label">Which Would You Do First?</p><p>${kit.text(story)}</p>
    <div class="hdl-finds">${choices.map(([name], i) => kit.button('set', key, i, picked === String(i), 'hdl-find', kit.text(name))).join('')}</div>
    <p class="hdl-verdict" data-live="${key}" aria-live="polite">${chosen ? `<strong>${esc(chosen[1])}</strong> ${kit.text(chosen[2])}` : ''}</p></div>`;
}

const ITS12_PAGES = its12Build(ITS12_READINGS);

const ITS12_LESSON = {
  id: 'its-12-lesson-01', number: '12.1',
  title: 'Your Capstone: What to Expect', minutes: 240,
  blocks: ITS12_PAGES.blocks,
};

/* ------------------------------------------------------------ Diagrams */

/* Each diagram is drawn as inline SVG from the data below: a wide layout and
 * a narrow (phone) one, switched by a container query in the stylesheet. The
 * look comes from the its01-dg-* classes and follows the page's theme
 * variables. */
const ITS12_DIAGRAMS = {
  symptoms: {
    title: 'Diagram 1 · Symptom to first action',
    band: { title: 'Burning smell, smoke, swelling: safety first.', gone: true },
    lanes: [
      { symptom: { title: 'Power, heat and boot', text: 'No power, beeps, random shutdowns' }, check: 'Known-good outlet and cable; note the beep pattern; check vents', fixed: 'The outlet, cable or adapter was the cause', escalate: 'Power supply, memory or board: Desktop Support' },
      { symptom: { title: 'Blue screen and storage', text: 'Stop code, clicking drive, degraded array' }, check: 'Read the stop code; back up before you change anything', fixed: 'The recent change was rolled back', escalate: 'A failing drive or array: the replacement' },
      { symptom: { title: 'Display and mobile', text: 'No signal, dim screen, fast battery drain' }, check: 'Input, cable, Win + P, resolution; battery use by app', fixed: 'Wrong input, cable or display mode', escalate: 'Panel, backlight, digitizer or a swollen battery' },
      { symptom: { title: 'Network', text: 'No, limited or slow network' }, check: 'Connectivity checklist; one person or many?', fixed: 'A link, address or name setting', escalate: 'A shared device: switch, server or service' },
      { symptom: { title: 'Printer', text: 'Streaks, smears, jams, garbled pages' }, check: 'The printer fix order and defect table', fixed: 'Driver, paper or rollers', escalate: 'Drum, fuser or head' },
    ],
    caption: 'Each lane ends one of two ways: you fix it at Tier 1, or you escalate with evidence.',
  },
  shift: {
    title: 'Diagram 2 · One capstone shift',
    steps: [
      { title: 'Rank the queue', text: 'seven cards in priority bands' },
      { title: 'Work each ticket', text: 'triage · investigate · decide · note · reply', hl: true },
      { title: 'Write one KB article' },
      { title: 'Write your after-action review' },
      { title: 'Submit' },
      { title: 'Your instructor reviews' },
    ],
    note: { title: 'New tickets may arrive.', text: 'Linked to the right parent?', grey: true },
  },
};

// Every word a diagram shows, in reading order: the screen-reader description.
function its12DiagramWords(key) {
  const d = ITS12_DIAGRAMS[key];
  if (key === 'symptoms') {
    const lanes = d.lanes.map((l) => `${l.symptom.title} (${l.symptom.text}): first safe check, ${l.check}; then either fixed at Tier 1, ${l.fixed}, or escalate with evidence, ${l.escalate}`).join('. ');
    return `A red band across the top says: ${d.band.title} Below it, five lanes. ${lanes}.`;
  }
  const steps = d.steps.map((s) => (s.text ? `${s.title} (${s.text})` : s.title)).join(', then an arrow to ');
  return `From left to right, six boxes, each with an arrow to the next: ${steps}. Under Work each ticket, a small note: ${d.note.title} ${d.note.text}`;
}

// Splits text into lines of at most max characters, at word breaks.
function its12Wrap(text, max) {
  const lines = [];
  let line = '';
  String(text).split(/\s+/).forEach((word) => {
    if (line && (line.length + 1 + word.length) > max) { lines.push(line); line = word; } else line = line ? `${line} ${word}` : word;
  });
  if (line) lines.push(line);
  return lines;
}

// charW is wide enough for the phone drawing too, where the stylesheet uses larger text.
const ITS12_DG = { pad: 12, title: 15, text: 13, lh: 18, charW: 0.66 };

function its12BoxLines(box, w) {
  const inner = w - ITS12_DG.pad * 2;
  const titleMax = Math.max(8, Math.floor(inner / (ITS12_DG.title * ITS12_DG.charW)));
  const textMax = Math.max(8, Math.floor(inner / (ITS12_DG.text * ITS12_DG.charW)));
  const out = [];
  let dy = 0;
  const push = (text, cls) => { out.push({ text, cls, dy }); dy += ITS12_DG.lh; };
  its12Wrap(box.title || '', titleMax).forEach((text) => { if (text) push(text, 'its01-dg-title'); });
  if (box.text) its12Wrap(box.text, textMax).forEach((text) => push(text, 'its01-dg-text'));
  return out;
}
function its12BoxHeight(box, w) {
  const lines = its12BoxLines(box, w);
  const used = lines.length ? lines[lines.length - 1].dy + ITS12_DG.lh : 0;
  return ITS12_DG.pad * 2 + used + 4;
}
function its12Box(box, x, y, w, h) {
  // gone = a red dashed outline; hl = the highlighted box; grey = a side note.
  const cls = box.gone ? ' its12-dg-gone' : (box.hl ? ' its01-dg-hl' : (box.grey ? ' its12-dg-grey' : ''));
  const text = its12BoxLines(box, w).map((line) => `<text class="${line.cls}" x="${x + ITS12_DG.pad}" y="${y + ITS12_DG.pad + 14 + line.dy}">${esc(line.text)}</text>`).join('');
  return `<rect class="its01-dg-box${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="10"/>${text}`;
}
function its12Arrow(x1, y1, x2, y2, id) {
  return `<line class="its01-dg-line" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-end="url(#${id})"/>`;
}
function its12Line(x1, y1, x2, y2) {
  return `<line class="its01-dg-line" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
}
function its12Markers(id) {
  return `<defs><marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="its01-dg-head" d="M0,0 L10,5 L0,10 z"/></marker></defs>`;
}
function its12Svg(key, layout, width, height, body) {
  const d = ITS12_DIAGRAMS[key];
  return `<svg class="its01-dg-${layout}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(d.title)}" aria-describedby="its12-dg-${key}-desc" focusable="false">${body}</svg>`;
}

/* Diagram 1: symptom to first action. Wide: five lanes side by side. Narrow:
 * the same lanes one under the other. Each lane: a symptom box, an arrow to
 * the first safe check, and two ends (fixed at Tier 1, escalate with evidence). */
function its12SymptomsSvg(layout) {
  const d = ITS12_DIAGRAMS.symptoms;
  const id = `its12-dg-symptoms-${layout}-arrow`;
  let body = its12Markers(id);
  const wide = layout === 'wide';
  const width = wide ? 768 : 320;
  const bandH = its12BoxHeight(d.band, width);
  body += its12Box(d.band, 0, 0, width, bandH);
  let y = bandH + 14;
  const gap = 12;
  const gapY = 18;
  const colW = wide ? Math.floor((width - gap * (d.lanes.length - 1)) / d.lanes.length) : width - 20;
  const lane = (l, x, top) => {
    let at = top;
    const parts = [
      { box: l.symptom, hl: true },
      { box: { title: 'First safe check', text: l.check } },
      { box: { title: 'Fixed at Tier 1', text: l.fixed } },
      { box: { title: 'Escalate with evidence', text: l.escalate } },
    ];
    parts.forEach((part, i) => {
      const h = its12BoxHeight(part.box, colW);
      const box = i === 0 ? { ...part.box, hl: true } : part.box;
      body += its12Box(box, x, at, colW, h);
      at += h;
      if (i < 1) { body += its12Arrow(x + colW / 2, at + 1, x + colW / 2, at + gapY - 1, id); at += gapY; }
      else if (i === 1) { body += its12Line(x + colW / 2, at, x + colW / 2, at + 10); at += 10; }
      else if (i === 2) { at += 6; }
    });
    return at;
  };
  if (wide) {
    let bottom = y;
    d.lanes.forEach((l, i) => { bottom = Math.max(bottom, lane(l, i * (colW + gap), y)); });
    return its12Svg('symptoms', layout, width, bottom + 4, body);
  }
  d.lanes.forEach((l) => { y = lane(l, 10, y) + 14; });
  return its12Svg('symptoms', layout, width, y, body);
}

/* Diagram 2: one capstone shift. Wide: six boxes in a row with arrows.
 * Narrow: one under the other. The arrivals note hangs under step 2. */
function its12ShiftSvg(layout) {
  const d = ITS12_DIAGRAMS.shift;
  const id = `its12-dg-shift-${layout}-arrow`;
  let body = its12Markers(id);
  if (layout === 'wide') {
    const width = 768, top = 4, w = 117, step = 130;
    const h = Math.max(...d.steps.map((b) => its12BoxHeight(b, w)));
    const mid = top + h / 2;
    for (let i = 0; i < d.steps.length - 1; i += 1) body += its12Arrow(i * step + w + 2, mid, (i + 1) * step - 2, mid, id);
    d.steps.forEach((b, i) => { body += its12Box(b, i * step, top, w, h); });
    const noteW = 250, noteX = step + w / 2 - noteW / 2, noteY = top + h + 24;
    const noteH = its12BoxHeight(d.note, noteW);
    body += its12Line(step + w / 2, top + h, step + w / 2, noteY);
    body += its12Box(d.note, Math.max(0, noteX), noteY, noteW, noteH);
    return its12Svg('shift', layout, width, noteY + noteH + 4, body);
  }
  const width = 320, x = 10, w = 300, cx = 160;
  let y = 4;
  d.steps.forEach((b, i) => {
    const h = its12BoxHeight(b, w);
    body += its12Box(b, x, y, w, h);
    y += h;
    if (i === 1) {
      body += its12Line(cx, y, cx, y + 10);
      y += 10;
      const nH = its12BoxHeight(d.note, w);
      body += its12Box(d.note, x, y, w, nH);
      y += nH;
    }
    if (i < d.steps.length - 1) {
      body += its12Arrow(cx, y + 2, cx, y + 22, id);
      y += 24;
    }
  });
  return its12Svg('shift', layout, width, y + 4, body);
}

const ITS12_DIAGRAM_DRAW = { symptoms: its12SymptomsSvg, shift: its12ShiftSvg };

/* ------------------------------------------------------ Readiness checks */

/* Steps 12.4 to 12.6 (2026-12-30). The engine shuffles the questions and the
 * choices on every attempt, shows every result at once, and saves a result
 * only at 70% or more: 19 of 27, 26 of 36 and 13 of 18. A wrong answer's line
 * never names the right answer.
 *
 * A row is [tag, question, right place, [[choice, line], ...], lesson].
 * tag: the A+ objective, or C1 to C9 for a job competency. Students never see
 * it: they see the topic in words and the lesson to reread. The right choice's
 * line is why it is right. */
const ITS12_CORE1_TOPICS = {
  '1.1': ['Laptop hardware and repair safety', '4.4'], '1.2': ['Laptop ports and docks', '4.3'], '1.3': ['Mobile device connections', '8.4'],
  '2.1': ['Ports and protocols', '9.6'], '2.2': ['Wireless technologies', '9.4'], '2.3': ['Network server roles', '7.1'], '2.4': ['DNS, DHCP, and VLANs', '7.3'],
  '2.5': ['Network devices', '9.1'], '2.6': ['IP addresses and masks', '9.2'], '2.7': ['Network types', '9.1'], '2.8': ['Network tools', '9.1'],
  '3.1': ['Displays', '4.4'], '3.2': ['Cables and connectors', '9.6'], '3.3': ['Memory', '4.4'], '3.4': ['Storage drives', '4.4'],
  '3.5': ['Motherboards and processors', '4.9'], '3.6': ['Power supplies', '4.4'], '3.7': ['Printer setup and scanning', '4.12'], '3.8': ['Printer maintenance', '4.12'],
  '4.1': ['Virtual machines', '4.2'], '4.2': ['Cloud models', '4.1'],
  '5.1': ['Boot, memory, and power problems', '10.3'], '5.2': ['Drives and RAID', '5.5'], '5.3': ['Display problems', '10.3'],
  '5.4': ['Mobile device problems', '4.4'], '5.5': ['Network problems', '9.6'], '5.6': ['Printer problems', '4.12'],
};
const ITS12_CORE2_TOPICS = {
  '1.1': ['Operating systems and file systems', '5.4'], '1.2': ['Installing an operating system', '4.7'], '1.3': ['Windows editions', '5.4'],
  '1.4': ['Windows management tools', '5.1'], '1.5': ['Windows commands', '5.8'], '1.6': ['Windows settings', '5.7'], '1.7': ['Windows networking', '9.7'],
  '1.8': ['macOS basics', '5.9'], '1.9': ['Linux basics', '5.10'], '1.10': ['App requirements and installs', '6.4'], '1.11': ['Cloud productivity tools', '8.6'],
  '2.1': ['Physical and logical security', '11.6'], '2.2': ['Windows accounts and access', '7.9'], '2.3': ['Wireless security', '9.8'],
  '2.4': ['Malware and protection tools', '6.5'], '2.5': ['Social engineering and weak points', '11.8'], '2.6': ['Removing malware', '6.7'],
  '2.7': ['Workstation hardening', '6.8'], '2.8': ['Mobile device security', '8.7'], '2.9': ['Disposing of drives', '11.10'],
  '2.10': ['Small network security', '9.9'], '2.11': ['Browser security', '6.9'],
  '3.1': ['Windows problems', '5.2'], '3.2': ['Phone and tablet problems', '8.8'], '3.3': ['Mobile security problems', '8.9'], '3.4': ['PC security problems', '6.6'],
  '4.1': ['Documents and records', '2.6'], '4.2': ['Change management', '7.10'], '4.3': ['Backup and recovery', '7.11'], '4.4': ['Safety procedures', '4.8'],
  '4.5': ['The work environment', '10.5'], '4.6': ['Privacy, licenses, and regulated data', '1.4'], '4.7': ['Communication and professionalism', '3.5'],
  '4.8': ['Scripting', '7.12'], '4.9': ['Remote access', '10.4'], '4.10': ['Artificial intelligence basics', '1.5'],
};
const ITS12_JOB_TOPICS = {
  C1: 'AD and Entra basics', C2: 'Practical networking', C3: 'Ticketing discipline', C4: 'Microsoft 365 and Entra admin', C5: 'Remote support',
  C6: 'Printer and peripheral triage', C7: 'Communication under pressure', C8: 'Security hygiene', C9: 'Triage and escalation judgment',
};

function its12Check(title, rows, topicOf) {
  return { title, questions: rows.map(([tag, q, answer, options, own]) => {
    const [topic, lesson] = topicOf(tag, own);
    return { tag, q, answer, choices: options.map((o) => o[0]), why: options[answer][1], ifWrong: options.map((o, i) => (i === answer ? null : o[1])), topic, lesson };
  }) };
}

const ITS12_CORE1 = its12Check('Readiness Check: Core 1', [
  ['2.3', 'A school wants one server to fetch web pages for every student’s PC, keep copies of popular pages and block some sites. Which kind of server is that?', 2, [
    ['A syslog server', 'It collects logs from many devices.'],
    ['A DHCP server', 'It hands out addresses.'],
    ['A proxy server', 'It goes to the web for the PCs, so it can store pages and filter them.'],
    ['A mail server', 'It sends and receives email.'],
  ]],
  ['3.4', 'Which storage gives the fastest start-up and app loading in a modern laptop?', 3, [
    ['A 5,400 rpm hard drive', 'A spinning drive is the slowest here.'],
    ['A SATA SSD', 'A SATA SSD is fast but limited by the SATA connection.'],
    ['A USB flash drive', 'Flash drives are for carrying files, not running Windows.'],
    ['An NVMe M.2 SSD', 'NVMe drives connect over PCIe and are several times faster than SATA.'],
  ]],
  ['5.5', 'A switch log shows the port for one desk PC going up and down every few seconds, and the user says the network keeps dropping. What is this, and what first?', 1, [
    ['Jitter; restart the router and then test the PC again', 'Jitter is uneven delay on a working link, and restarting shared equipment isn’t Tier 1’s call.'],
    ['Port flapping; swap the patch cable and tell Network Operations', 'A link that keeps going up and down is port flapping; a known-good cable is the first Tier 1 check, and the switch belongs to Network Operations.'],
    ['APIPA; set a static address on the PC and move on', 'APIPA is a missing address, not a dropping link, and a static address hides the fault.'],
    ['A DNS failure; flush the DNS cache on the PC and retry', 'DNS doesn’t drop the link.'],
  ]],
  ['3.8', 'A laser printer has just finished a 400-page job, and a sheet is caught near the fuser. What should the technician do before reaching in?', 0, [
    ['Switch it off and let it cool', 'The fuser is hot enough to burn skin.'],
    ['Pour water over the hot part', 'Water and electricity are dangerous together.'],
    ['Print another job to push the sheet out', 'That can jam more paper and tear the first sheet.'],
    ['Put on an ESD strap and reach in right away', 'A strap handles static. It doesn’t stop a burn.'],
  ]],
  ['2.5', 'Which device forwards traffic between Northstar’s network and the internet provider’s network?', 3, [
    ['An unmanaged switch', 'A switch connects devices on the same network.'],
    ['A patch panel', 'A patch panel only terminates cables.'],
    ['An access point', 'An access point connects wireless devices to the local network.'],
    ['A router', 'A router connects different networks and forwards traffic between them.'],
  ]],
  ['3.3', 'A desktop has two free DDR5 slots, and the user needs more memory for large spreadsheets. Which module fits?', 1, [
    ['A DDR4 DIMM', 'Each memory generation has its own notch, and DDR4 won’t fit a DDR5 slot.'],
    ['A DDR5 DIMM', 'The slots take DDR5, and desktops use full-size DIMMs.'],
    ['A DDR5 SODIMM', 'SODIMMs are the small laptop size.'],
    ['A DDR3 DIMM', 'Each memory generation has its own notch, and DDR3 won’t fit a DDR5 slot.'],
  ]],
  ['5.2', 'A file server’s mirrored pair (RAID 1) shows one disk “Failed”, but the server still works. What is true?', 3, [
    ['The data on the array is lost and must be restored from backup', 'The surviving disk still holds the data.'],
    ['Nothing needs doing until the second disk also fails', 'Waiting risks everything on the server.'],
    ['A restart will rebuild the failed disk and fix it', 'A restart doesn’t repair a failed disk.'],
    ['It is running on one disk with no protection left, so escalate now', 'The mirror is running on its last disk; another failure loses the data.'],
  ]],
  ['2.6', 'In a home office, the PC is 192.168.1.40 with the mask 255.255.255.0. The owner types 192.168.2.50 into a new printer. The PC can’t find it. Why?', 2, [
    ['The printer needs a public address', 'A printer inside an office uses a private one.'],
    ['The PC’s address ends in 40', 'Any free number from 1 to 254 works there.'],
    ['The two are on different networks', 'With that mask, the first three numbers must match, and 1 and 2 don’t.'],
    ['A printer can’t have a typed address', 'It can. A fixed address is common for printers.'],
  ]],
  ['5.1', 'After a memory upgrade, a PC’s fans spin but nothing appears on screen and it beeps repeatedly. What is most likely?', 0, [
    ['The new memory isn’t seated properly or isn’t compatible', 'The beeps are the self-test failing, and the memory is the part that just changed.'],
    ['The monitor is set to the wrong input', 'Beeps come from the PC’s self-test, not the monitor.'],
    ['Windows is installing updates', 'Updates run after Windows starts, with a picture.'],
    ['DNS has failed', 'DNS plays no part before Windows starts.'],
  ]],
  ['2.4', 'Northstar wants `www.northstar.example` to point to the name `web01.northstar.example` instead of an address. Which DNS record?', 0, [
    ['CNAME', 'A CNAME is an alias from one name to another.'],
    ['MX', 'MX names a mail server.'],
    ['A', 'An A record points a name to an IPv4 address.'],
    ['TXT', 'TXT holds text, such as SPF.'],
  ]],
  ['3.6', 'A desktop’s power supply has failed. What must the replacement match or beat?', 3, [
    ['The color of the fan and the label on the box', 'A fan’s color powers nothing.'],
    ['The weight of the case and the thickness of its panels', 'A case’s weight powers nothing.'],
    ['The length of the cable to the monitor and its plug type', 'The monitor cable powers nothing in the PC.'],
    ['The wattage, with the same connectors the parts need', 'Too little wattage or a missing connector leaves parts without power.'],
  ]],
  ['1.1', 'A technician is replacing a laptop’s keyboard. Before opening the case, what should they do?', 2, [
    ['Update the firmware, restart the laptop, then open the case carefully', 'Firmware has nothing to do with a keyboard swap.'],
    ['Remove the hard drive, set it aside, then open the case on a mat', 'The drive doesn’t need to come out to reach the keyboard.'],
    ['Power down, unplug the charger, remove the battery, use ESD protection', 'No power anywhere and ESD protection keep the technician and the parts safe.'],
    ['Put it to sleep, close the lid, then unplug the keyboard cable first', 'A sleeping laptop is still powered.'],
  ]],
  ['3.1', 'Several people crowd around one monitor to review a design. From the side, its colors look washed out. Which panel type should replace it?', 2, [
    ['TN', 'It is quick and cheap, and its colors fade from the side.'],
    ['VA', 'It is known for deep blacks. Its colors still shift from the side.'],
    ['IPS', 'It keeps its colors from wide angles.'],
    ['Mini-LED', 'That is a kind of backlight, not a panel type for viewing angles.'],
  ]],
  ['2.1', 'A firewall log shows new PCs being blocked when they send to UDP port 67. What are those PCs trying to do?', 0, [
    ['Get an IP address', 'A DHCP server listens on port 67.'],
    ['Send email', 'Sending mail uses port 25.'],
    ['Open a shared folder', 'Shared folders use port 445.'],
    ['Start a Remote Desktop session', 'Remote Desktop uses port 3389.'],
  ]],
  ['3.7', 'A new office printer sends scans by email without trouble. Scanning to the team’s shared folder fails every time. What do you check first?', 1, [
    ['The toner level', 'Toner is for printing. A scan uses none.'],
    ['The folder’s path and sign-in', 'The printer needs the right address and an account that may save there.'],
    ['The duplex setting', 'It turns pages over. It doesn’t choose where a scan goes.'],
    ['The glass and the document feeder', 'The emailed scans are fine, so the scanner works.'],
  ]],
  ['4.1', 'Before a risky update on a virtual machine, a technician takes a snapshot. The update fails. What does the snapshot let them do?', 3, [
    ['Restore the host computer’s files', 'It covers the VM, not the host.'],
    ['Copy the VM to the cloud', 'Copying a VM to the cloud is a different tool.'],
    ['Deploy the VM to many PCs', 'Deploying a VM to many PCs is a different tool.'],
    ['Put the VM back exactly as it was before the update', 'A snapshot is a checkpoint of the VM you can return to.'],
  ]],
  ['2.8', 'A technician runs a new cable to an office and must fix its eight wires into the back of the wall jack. Which tool does that?', 1, [
    ['A crimper', 'It fixes a plug to a cable’s end. This end goes into a jack.'],
    ['A punchdown tool', 'It presses each wire into its slot and trims the end.'],
    ['A toner probe', 'It finds which cable is which.'],
    ['A Wi-Fi analyzer', 'It shows wireless networks and their channels.'],
  ]],
  ['5.4', 'A user calls right after spilling water on his company laptop. It is still on and still working. What do you tell him to do first?', 0, [
    ['Shut it down and unplug it now', 'Power and liquid together are what ruin the parts.'],
    ['Save his work, then test every key', 'Typing on a wet keyboard can push liquid further in.'],
    ['Use a hair dryer on the keyboard', 'Heat can harm parts and push water deeper.'],
    ['Wait and call back if something fails', 'Liquid damage can show up days later.'],
  ]],
  ['3.2', 'An external drive is rated for 5 Gbps. On one PC it copies at about a tenth of its usual speed, and on another PC it is fast. What is most likely?', 2, [
    ['The slow PC’s screen has a low resolution', 'The screen has no part in copying files.'],
    ['The drive must be formatted again', 'It is fast on the other PC, so the drive is fine.'],
    ['On the slow PC it is in a USB 2.0 port', 'USB 2.0 tops out at 480 Mbps. USB 3.0 carries 5 Gbps.'],
    ['The slow PC needs a longer cable', 'A longer cable never makes a drive faster.'],
  ]],
  ['1.2', 'A user’s laptop has one USB-C port with a lightning-bolt mark. They want two external monitors and charging through one cable. What should they get?', 1, [
    ['A USB-A hub', 'USB-A hubs don’t carry display or charging.'],
    ['A Thunderbolt (USB-C) docking station', 'A Thunderbolt dock carries video for two monitors, power and data over that one port.'],
    ['An HDMI splitter', 'A splitter copies one picture and doesn’t charge.'],
    ['A Bluetooth adapter', 'Bluetooth can’t carry monitor video.'],
  ]],
  ['5.3', 'A meeting-room TV shows a clear picture, then sparkles and goes black for a second whenever someone bumps the table. What do you try first?', 1, [
    ['A lower brightness setting', 'Brightness doesn’t change when a table moves.'],
    ['Another video cable', 'Swap in a known-good cable, pushed fully in at both ends. The fault follows movement, so the cable is loose or damaged.'],
    ['A different picture mode', 'It changes colors, not dropouts.'],
    ['A new TV', 'That comes after the cheap and simple check.'],
  ]],
  ['2.2', 'An office’s headsets use Bluetooth, and its door badges use NFC. Someone asks why a badge can’t be read from across the room. What do you say?', 2, [
    ['The badges need a stronger Wi-Fi signal', 'NFC doesn’t use the Wi-Fi network.'],
    ['The badges must be paired with each door first', 'Pairing is part of Bluetooth.'],
    ['NFC works only within a few centimeters', 'It is made for a tap. Bluetooth reaches about 10 meters.'],
    ['NFC needs a clear view of a satellite', 'That describes GPS.'],
  ]],
  ['5.6', 'A user prints a wide spreadsheet. The last four columns come out alone on extra pages. Other documents print normally. What should she change?', 1, [
    ['The printer’s driver', 'A wrong driver prints symbols, and her other documents are fine.'],
    ['The page orientation, to landscape', 'Landscape gives the sheet more width, so more columns fit.'],
    ['The toner cartridge', 'Low toner makes pages faint. It doesn’t move columns.'],
    ['The printer’s network address', 'The pages arrive, so the connection works.'],
  ]],
  ['3.5', 'A desktop’s ATX board has failed. The only replacement in stock is a microATX board for the same processor. Will it go in the same case?', 0, [
    ['Yes, a smaller board fits a larger case', 'Cases made for ATX also have the mounting holes for microATX.'],
    ['No, the case must match the board’s size exactly', 'The mounting holes decide the fit, not an exact match in size.'],
    ['Only if the power supply is replaced too', 'Both sizes use the same main power connector.'],
    ['Only if the processor is changed for a smaller one', 'The processor must fit the socket, and here it does.'],
  ]],
  ['1.3', 'A user turns on a new Bluetooth headset, but her phone’s list doesn’t show it. Bluetooth is on, and the headset is charged and beside the phone. What was most likely missed?', 3, [
    ['Turning on the mobile hotspot', 'It shares the phone’s internet. A headset doesn’t need it.'],
    ['Adding the headset to the contacts', 'Contacts hold people, not devices.'],
    ['Joining the headset to the Wi-Fi', 'Bluetooth doesn’t use the Wi-Fi network.'],
    ['Putting the headset in pairing mode', 'A phone finds a new device only while that device is ready to pair.'],
  ]],
  ['4.2', 'A company runs its own cloud for its departments and moves extra work to a public provider at month-end. Which deployment is this?', 2, [
    ['Public', 'A public cloud describes only one of the two.'],
    ['Private', 'A private cloud describes only one of the two.'],
    ['Hybrid', 'Using a private cloud and a public one together is hybrid.'],
    ['Community', 'A community cloud is shared by several organizations with the same needs.'],
  ]],
  ['2.7', 'Two Northstar offices across the same city are joined by the provider’s network. Which network type is this?', 0, [
    ['MAN', 'A metropolitan area network spans a city.'],
    ['PAN', 'A PAN is a few meters around one person.'],
    ['SAN', 'A SAN connects servers to storage.'],
    ['WLAN', 'A WLAN is wireless inside a site.'],
  ]],
], (tag) => ITS12_CORE1_TOPICS[tag]);

const ITS12_CORE2 = its12Check('Readiness Check: Core 2', [
  ['2.3', 'A family with new phones and laptops sets up Wi-Fi at home. They want the strongest security with one password for everyone. Which should they choose?', 3, [
    ['WPA3-Enterprise', 'It checks each person against a server that a home doesn’t have.'],
    ['WPA2-Personal with TKIP', 'TKIP is old and has been broken.'],
    ['An open network with a hidden name', 'Hiding the name doesn’t protect anything.'],
    ['WPA3-Personal', 'It is the newest, and one password is shared by the household.'],
  ]],
  ['1.6', 'A user flew from New York to Denver for a month. His laptop’s clock is two hours ahead of the clocks on the wall, though it syncs every day. What do you change?', 3, [
    ['The power plan', 'It sets how the laptop uses energy.'],
    ['The display’s resolution', 'It changes the picture’s size.'],
    ['The default apps', 'They decide what opens each kind of file.'],
    ['The time zone', 'It is in Settings › Time & language. The minutes are right and the hour is wrong. That points at the zone.'],
  ]],
  ['4.2', 'A change request says only, “Update the printers.” The change board asks which printers, on how many floors, and for how many people. Which part is missing?', 2, [
    ['The rollback plan', 'It says how to undo the change.'],
    ['The maintenance window', 'It says when the work happens.'],
    ['The scope of the change', 'It says how much the change covers.'],
    ['The purpose of the change', 'It says why the change is wanted.'],
  ]],
  ['2.7', 'A PC at a clinic’s front counter stays signed in while staff walk away. Patients can read the screen. Which setting reduces that risk most?', 2, [
    ['A longer computer name', 'A name hides nothing.'],
    ['Data-at-rest encryption', 'It protects a stolen drive. This screen is open.'],
    ['A short screen-lock time', 'The screen closes by itself and asks for the password.'],
    ['A second monitor', 'It would show more to the same people.'],
  ]],
  ['4.5', 'A wiring closet has no vent. Its door is always shut, and the switch inside reads far hotter than the office. What is the right change?', 2, [
    ['Put a damp towel over the switch', 'Water near power is dangerous.'],
    ['Move a laser printer into the closet', 'It would add more heat.'],
    ['Give the closet ventilation', 'Moving air carries the heat away. Watch the temperature afterward.'],
    ['Turn the switch on its side', 'The hot air still has nowhere to go.'],
  ]],
  ['1.7', 'A traveler turns on the company VPN at an airport, and it fails at once. Her browser can’t open any website either. What should she do first?', 0, [
    ['Finish the airport Wi-Fi’s sign-in', 'A VPN runs over a connection the laptop already has.'],
    ['Reset her company password', 'The VPN never got as far as a password.'],
    ['Turn off Windows Defender Firewall', 'That removes protection on a public network, and it gives no internet.'],
    ['Type a static address from the office', 'An office address doesn’t work at an airport.'],
  ]],
  ['2.10', 'A small office has a network socket in its waiting room. Nobody uses it, and any visitor could plug in a laptop. What do you do on the network equipment?', 3, [
    ['Turn on UPnP', 'It would let more devices open the network up.'],
    ['Raise the Wi-Fi power', 'The socket is wired.'],
    ['Give the socket a new label', 'A visitor could still use it.'],
    ['Disable that port', 'A port nobody needs is one less way in.'],
  ]],
  ['4.1', 'A cloud provider promised 99.9% uptime in its contract. It was down for a whole day last month. Which document shows what the provider owes the company?', 1, [
    ['The asset inventory', 'It lists what the company owns.'],
    ['The service-level agreement', 'It holds the promised uptime and what happens when it is missed.'],
    ['The new user setup checklist', 'It covers a person’s first day.'],
    ['The standard operating procedure', 'It says how staff do a job.'],
  ]],
  ['2.8', 'A building inspector drops her phone into a river. Her new phone must have last month’s site photos, and they were never copied to a PC. What makes that possible?', 1, [
    ['A remote wipe', 'It erases a phone.'],
    ['A remote backup app', 'It had already kept a copy of her phone’s data online.'],
    ['A locator application', 'It shows where the old phone is. It brings back no photos.'],
    ['A longer PIN', 'It protects a phone. It copies nothing.'],
  ]],
  ['1.4', 'A webcam worked until its driver was updated yesterday. Now it shows an error. Which tool lets you put the earlier driver back?', 0, [
    ['Device Manager', 'The device’s Driver tab has Roll Back Driver.'],
    ['Task Scheduler', 'It runs jobs at set times.'],
    ['Disk Management', 'It works with drives and partitions.'],
    ['Resource Monitor', 'It shows what is using the PC now.'],
  ]],
  ['4.9', 'A small office wants its accountant to reach her office PC from home with Remote Desktop. Which setup is safest?', 2, [
    ['Open port 3389 on the router to her PC', 'Attackers search the internet for that open port.'],
    ['Turn off her PC’s password to make it quicker', 'Anyone who reached the PC could use it.'],
    ['Have her connect to a VPN with MFA first', 'Remote Desktop then stays closed to the internet.'],
    ['Email her the files each evening', 'That isn’t remote access, and copies pile up in her mail.'],
  ]],
  ['2.9', 'Forty retired SSDs hold secret designs. Nobody may ever read them, and the drives won’t be used again. Which method fits?', 0, [
    ['Shredding', 'A machine cuts each drive, chips included, into small pieces.'],
    ['Degaussing', 'A magnet does nothing to an SSD.'],
    ['A quick format', 'The files can still be recovered.'],
    ['Emptying the Recycle Bin', 'The data stays on the drive.'],
  ]],
  ['1.10', 'A user asks for a design app. Its page says “Requires macOS 14 or later.” She has a new Windows laptop with plenty of memory and space. What do you tell her?', 3, [
    ['It will run once the graphics driver is updated', 'A driver doesn’t change which system an app was made for.'],
    ['It will run if she has administrator rights', 'Rights let her install software. They don’t make it compatible.'],
    ['It will run after a larger drive is fitted', 'Space isn’t the problem.'],
    ['It won’t run on Windows, so look for one that does', 'The app is made for a different operating system.'],
  ]],
  ['2.2', 'Everyone in Claims must have the same two mapped drives after every sign-in, on any PC. Which setting on a user’s Active Directory account does that?', 2, [
    ['The account’s expiration date', 'It ends the account on a set day.'],
    ['The lockout setting', 'It acts after too many wrong passwords.'],
    ['The log-in script', 'It runs at each sign-in and can map the drives.'],
    ['The office address', 'It is only information about the user.'],
  ]],
  ['4.6', 'A manager bought one copy of a drawing app. Its license allows one computer. He asks you to put it on all five of his team’s PCs. What do you say?', 0, [
    ['“We need a license for each PC first.”', 'The license sets how many computers may run it.'],
    ['“That’s fine, because the company paid for it.”', 'It paid for one computer, not five.'],
    ['“That’s fine, if only one person uses it at a time.”', 'This license counts computers.'],
    ['“I’ll do it, if you don’t tell anyone.”', 'Hiding it doesn’t make it legal.'],
  ]],
  ['1.8', 'A Mac user downloaded an app as a .dmg file and opens it from there each time. After she ejects the disk image, the app is gone. What did she miss?', 2, [
    ['Turning on FileVault', 'It encrypts the drive. It doesn’t install apps.'],
    ['Buying more iCloud space', 'The app doesn’t run from iCloud.'],
    ['Moving it to Applications', 'A .dmg is like a small drive. The app has to be copied off it.'],
    ['Restarting in Safe Mode', 'That is for finding faults, not installing.'],
  ]],
  ['3.4', 'A user types her bank’s address correctly and lands on a strange copy of the page. It happens in all three of her browsers. Where is the change most likely?', 2, [
    ['In one browser’s extensions', 'Only that browser would be affected.'],
    ['In the monitor’s settings', 'A monitor shows the page. It doesn’t choose it.'],
    ['In the PC’s network settings', 'All the browsers use them. Check the proxy, DNS and the hosts file, and escalate.'],
    ['In the bank’s app on her phone', 'The phone isn’t part of what her PC opens.'],
  ]],
  ['4.7', 'A user says, “I clicked something and now it’s all gone.” What is the best way to start?', 3, [
    ['“You must have deleted it.”', 'It blames her, and it may be wrong.'],
    ['“That happens to everyone. Give it a day.”', 'It dismisses the problem.'],
    ['“Was it a directory traversal or a sync conflict?”', 'Those terms mean nothing to her.'],
    ['“Tell me what you see on the screen now.”', 'It is open, it blames nobody, and it gives you facts.'],
  ]],
  ['1.11', 'On a train with no signal, a user edits a presentation. It is in her OneDrive, set to “Always keep on this device”. What happens when she reaches the office and joins Wi-Fi?', 1, [
    ['Her changes are lost', 'They were saved on the laptop.'],
    ['OneDrive uploads her changes by itself', 'It syncs as soon as it has a connection.'],
    ['She must email the file to herself', 'An emailed copy doesn’t update the file in OneDrive.'],
    ['The file is removed from her laptop', 'She chose to keep it there.'],
  ]],
  ['2.6', 'You have cleaned a home-office PC twice, with updated tools and a scan outside Windows. The same malware is back again. What is the next step?', 0, [
    ['Erase the drive and reinstall Windows', 'When cleaning fails, a fresh Windows is the one you can trust.'],
    ['Turn System Restore on and close the ticket', 'The restore point would hold the malware.'],
    ['Run the same quick scan a third time', 'It has already failed twice.'],
    ['Teach the user to browse more carefully', 'That comes last. The PC is still infected.'],
  ]],
  ['4.8', 'The file server gets a new name tonight. By morning, 300 PCs must have their S: drive pointing to it. What is the best use of a script here?', 1, [
    ['Restarting the 300 PCs', 'They would come back with the old S: drive.'],
    ['Remapping the network drives', 'One script removes the old S: drive and connects the new one on each PC.'],
    ['Taking a backup of each PC', 'It protects files. S: would still point to the old name.'],
    ['Installing the file server’s updates', 'That changes the server, not the PCs.'],
  ]],
  ['2.1', 'An office’s metal keys have been copied many times. The owner wants a record of each entry, and a way to shut out one person at once. What should replace the keys?', 0, [
    ['A badge reader', 'It records each badge, and one badge can be switched off.'],
    ['A fence', 'It marks the edge of a site and records nobody.'],
    ['Brighter lighting', 'It helps cameras see. It opens no doors.'],
    ['A stronger metal key', 'It could be copied too, and it keeps no record.'],
  ]],
  ['1.3', 'A user’s new laptop runs Windows 11 Home, and her job now needs BitLocker. Her apps and files must stay. What is the simplest way to get it?', 1, [
    ['Install Windows again from an empty drive', 'That removes her apps and files, and it isn’t needed.'],
    ['Enter a product key for Pro', 'Home changes to Pro in place, and everything stays.'],
    ['Add more memory', 'Memory doesn’t add a feature to Home.'],
    ['Install an N version of Home', 'An N version only leaves out media apps.'],
  ]],
  ['4.3', 'For a year, a company’s backup program has reported “Success” each night. When a server fails, none of the copies will open. What should the company have done all along?', 3, [
    ['Kept the copies beside the server', 'That adds a risk. It doesn’t show whether a copy works.'],
    ['Run the backup twice each night', 'That gives two copies nobody has checked.'],
    ['Used a faster drive', 'Speed doesn’t prove that a copy opens.'],
    ['Tested a restore on a schedule', 'A copy is proven only when it has been restored.'],
  ]],
  ['1.5', 'After a power cut, several parts of Windows give errors. The drive is healthy, and the user’s apps still open. Which command checks Windows’ system files and repairs them?', 2, [
    ['`netstat`', 'It lists network connections.'],
    ['`tracert`', 'It shows the route to another device.'],
    ['`sfc /scannow`', 'It compares Windows’ files with good copies and replaces the bad ones.'],
    ['`net use`', 'It lists, adds or removes mapped drives.'],
  ]],
  ['2.4', 'Staff keep getting email with harmful attachments. The company wants those messages caught before they reach anyone’s inbox. Which tool does that?', 1, [
    ['A software firewall', 'It controls network connections on one PC.'],
    ['An email security gateway', 'It checks mail on the way in and holds the dangerous messages.'],
    ['The recovery console', 'It repairs a PC that won’t start.'],
    ['A pop-up blocker', 'It works in a browser, not on mail.'],
  ]],
  ['3.3', 'A website offers staff a free copy of a paid work app. It says to turn on “Install unknown apps” first. Why is that a risk?', 0, [
    ['Nobody has checked that the app is safe', 'It skips the store’s checks. The app could be a changed copy with something harmful inside.'],
    ['The app will use more of the battery', 'Any app may. That isn’t the danger here.'],
    ['The phone will lose its mobile plan', 'The plan comes from the carrier.'],
    ['The app will be in another language', 'That would be a nuisance, not a risk.'],
  ]],
  ['1.9', 'On a Linux PC, a command to restart a service answers “Permission denied”. Your account is allowed to do administrator tasks. How do you run it?', 1, [
    ['Put `cat` in front of it', 'It would try to print a file.'],
    ['Put `sudo` in front of it', 'It runs that one command with administrator rights and logs it.'],
    ['Put `man` in front of it', 'It would open the manual page.'],
    ['Type it in capital letters', 'Linux treats capitals as different letters, so the command would fail.'],
  ]],
  ['2.5', 'A check of 200 PCs finds one with its firewall off and its antivirus removed. Windows itself is fully up to date. Which vulnerability is that?', 3, [
    ['An unpatched system', 'Its updates are all installed.'],
    ['An end-of-life system', 'Its maker still sends fixes.'],
    ['A bring-your-own device', 'The company owns this PC.'],
    ['An unprotected system', 'The tools that should guard it are missing or off.'],
  ]],
  ['3.1', 'Windows has been unstable since a program was installed on Tuesday. Uninstalling it did not help. The user’s documents must stay as they are. What do you try next?', 1, [
    ['Reset this PC', 'It is the last step of the repair ladder, not the next one.'],
    ['System Restore', 'Choose a point before Tuesday. It puts back system files and settings, and it leaves documents alone.'],
    ['Replace the memory', 'The trouble began with a program, not a part.'],
    ['Format the drive', 'That would erase the documents.'],
  ]],
  ['4.4', 'Under a user’s desk, one power strip is plugged into another, and that one into a third. A heater and two PCs run from the last strip. What do you do?', 0, [
    ['Report it as a fire risk and have it changed', 'Strips joined like this can overheat.'],
    ['Add a fourth strip to share the load', 'It adds to the same line and the same risk.'],
    ['Wrap the strips in cloth so nobody trips', 'Cloth keeps heat in and can burn.'],
    ['Leave it, because everything is still working', 'It can work until the day it catches fire.'],
  ]],
  ['2.11', 'A traveler must check her email on a hotel’s shared PC. Which choice leaves the least behind for the next guest?', 2, [
    ['Her usual browser, signed in to sync', 'Her bookmarks and passwords would come to that PC.'],
    ['A new bookmark for the mail site', 'It would stay on the PC after she leaves.'],
    ['A private window, then sign out', 'It keeps no history, cookies or form entries once it is closed.'],
    ['Letting the browser save the password', 'The next person could open her mail.'],
  ]],
  ['3.2', 'A user’s earbuds won’t connect to her phone. They are charged and beside it, and the phone’s Bluetooth is on. Music from her tablet is playing in them. What do you suggest first?', 3, [
    ['Erase the phone', 'That is a last step, and the phone isn’t the cause.'],
    ['Replace the earbuds', 'They are playing music now, so they work.'],
    ['Move the phone closer to the Wi-Fi', 'Earbuds don’t use Wi-Fi.'],
    ['Disconnect them from the tablet', 'They are still joined to the tablet, so the phone can’t have them.'],
  ]],
  ['1.1', 'A user plugs in a drive from a Linux PC. Windows says, “You need to format the disk before you can use it.” The files on it matter. What do you tell her?', 1, [
    ['Choose Format, because Windows keeps the files', 'Formatting erases them.'],
    ['Choose Cancel, and copy the files on Linux', 'Windows can’t read that file system. The drive is likely fine.'],
    ['Throw the drive away, because it has failed', 'A Linux drive looks like this on a healthy day.'],
    ['Rename the drive, then choose Format', 'A new name doesn’t save the files.'],
  ]],
  ['4.10', 'An AI assistant gives you a PowerShell command that it says will clear old files. You don’t know two of its parts. What do you do?', 3, [
    ['Run it, because the answer sounds sure', 'AI can sound sure and be wrong.'],
    ['Run it on the user’s PC first, to see what happens', 'A wrong command could delete the user’s work.'],
    ['Ask a user whether it looks right', 'The user can’t judge it. That is your job.'],
    ['Check each part in trusted documentation before you run it', 'You are responsible for what you run.'],
  ]],
  ['1.2', 'You need to install Windows on three PCs in a small branch. It has no deployment server, and its internet is very slow. Which boot method fits?', 0, [
    ['A USB flash drive', 'It holds the installer, and it can go from one PC to the next.'],
    ['Network (PXE)', 'The PCs would ask for a deployment server, and there isn’t one.'],
    ['Internet-based', 'Each PC would download the whole installer over the slow line.'],
    ['Multiboot', 'That is two systems on one PC. It isn’t a way to deliver an installer.'],
  ]],
], (tag) => ITS12_CORE2_TOPICS[tag]);

const ITS12_JOB = its12Check('Readiness Check: On-the-Job Skills', [
  ['C3', 'You are escalating a ticket. Which work note is complete?', 2, [
    ['“Escalated to the network team. The user says the network has been slow all morning and cannot get any work done at all.”', 'It says where it went, not what is known.'],
    ['“Reported: user can’t print. Tried: a few things on the PC. Result: not fixed. Sending this on to the next team to look at.”', '“A few things” gives the next team nothing to build on.'],
    ['“Reported: invoices print blank from one PC. Tried: driver re-added. Result: still blank. Next action: Desktop Support by noon.”', 'Reported, Tried, Result and Next action tell the next technician everything without asking the user again.'],
    ['“See previous ticket for what the user reported and what was tried. Escalating this one to Desktop Support to deal with.”', 'The next technician can’t act on a pointer.'],
  ], '1.2'],
  ['C2', 'One user can’t open any website. Four coworkers in the same row can. Which check comes first?', 0, [
    ['Her cable or Wi-Fi, then `ipconfig`', 'One person points at her own PC or its connection.'],
    ['The website’s server', 'She can’t open any site, so one server isn’t the cause.'],
    ['The switch for the whole floor', 'Her coworkers would be offline too.'],
    ['The company’s internet line', 'Her coworkers are using it now.'],
  ], '9.3'],
  ['C8', 'A coworker on the desk is locked out. She asks to use your administrator account “for five minutes”. What do you say?', 3, [
    ['“I’ll sign in, and you can type.”', 'It is still your account and her actions.'],
    ['“Yes, but be quick.”', 'Anything she does would be recorded as yours.'],
    ['“Yes, if you don’t tell anyone.”', 'Hiding it makes it worse.'],
    ['“No, but I’ll get yours unlocked now.”', 'Every action must be tied to the person who did it.'],
  ], '11.3'],
  ['C8', 'While helping a user remotely, you see a sticky note on their monitor with their password on it. What do you do?', 2, [
    ['Say nothing about it, because it isn’t part of your ticket', 'Ignoring a risk you’ve seen isn’t safe practice.'],
    ['Tell them to hide the note somewhere less easy to see', 'Hiding it doesn’t stop it being found.'],
    ['Tell them to change it, remove the note, and log it', 'A written-down password is a security risk you’ve now seen, so it gets changed and removed, and the ticket records it.'],
    ['Take a photo of the note and attach it to the ticket', 'A photo of a password is another copy of it.'],
  ], '11.3'],
  ['C5', 'You need to restart a user’s PC during a remote session. What do you do first?', 1, [
    ['Restart it quickly', 'She could lose work.'],
    ['Ask her to save her work and agree', 'A restart closes everything she has open.'],
    ['Restart it after she leaves her desk', 'With her away, she can’t tell you what is still open.'],
    ['Close her programs for her', 'You may close something she hasn’t saved.'],
  ], '10.1'],
  ['C1', 'Mia started yesterday. Her account is enabled, not locked and her password is fine, but she can’t open the HR share her teammates use. What is most likely?', 0, [
    ['She isn’t in the group that grants access to the share', 'A working sign-in with one resource denied points at group membership, the way access to a share is granted.'],
    ['Her account was disabled after she started', 'A disabled account can’t sign in at all, and hers can.'],
    ['The file server that hosts the share is down', 'Her teammates are opening the share right now.'],
    ['Her password has expired and must be changed', 'An expired password stops the sign-in, not one share.'],
  ], '8.2'],
  ['C7', 'A director calls, upset, while you are helping someone else. Her problem is small. What do you say?', 3, [
    ['“You will have to wait like everyone else.”', 'It is true, and it makes her angrier.'],
    ['“I’ll drop everything right now.”', 'The first user is left without help.'],
    ['“That isn’t really a problem.”', 'It dismisses what she told you.'],
    ['“I hear you. I’ll call you back at 10:20.”', 'It is calm, and it gives her a time she can count on.'],
  ], '3.1'],
  ['C6', 'A barcode scanner works on one warehouse PC but not on an identical one, where Device Manager lists it under “Other devices” with a yellow mark. What first?', 1, [
    ['Replace the scanner', 'The scanner works on the other PC, so it isn’t broken.'],
    ['Install the scanner’s driver from the approved software catalog', '“Other devices” with a yellow mark means Windows has no driver for it, and the approved catalog is where drivers come from.'],
    ['Reimage the PC', 'A reimage is far too much for one missing driver.'],
    ['Move it to a different USB hub', 'Windows already sees the device; the hub isn’t the problem.'],
  ], '4.3'],
  ['C4', 'A new starter’s account exists in Active Directory, and Microsoft 365 doesn’t show it yet. It was made five minutes ago. What is most likely?', 0, [
    ['The next directory sync hasn’t run', 'New accounts reach the cloud at the next sync.'],
    ['Her laptop needs a new battery', 'The account doesn’t depend on her laptop.'],
    ['She typed the wrong password', 'Nothing says that anyone has tried to sign in.'],
    ['Microsoft 365 is down for everyone', 'Her coworkers are working in it.'],
  ], '8.3'],
  ['C9', 'Four tickets arrive at once. Which do you work first?', 2, [
    ['One user can’t change their desktop background', 'One person, cosmetic, nothing blocked.'],
    ['A request for a second monitor', 'A request, not something broken.'],
    ['Customer Service’s phone queue system is down for the whole team at 9:00', 'A whole team unable to take customer calls is the highest impact and the most urgent of the four.'],
    ['One user says Excel is slow', 'One person, and Excel still runs.'],
  ], '2.2'],
  ['C2', 'A laptop has a 10.20 address and a gateway, and `ping` to the gateway and to 8.8.8.8 both reply, but no website opens by name. Which command confirms the likely cause?', 1, [
    ['`ipconfig /release`', 'Releasing the address takes the laptop off the network without testing anything.'],
    ['`nslookup` with a site’s name', 'Replies by address but nothing by name points at DNS, and nslookup asks DNS directly.'],
    ['`tracert` to the gateway', 'The gateway already replies, so the path to it isn’t the question.'],
    ['`ipconfig /renew`', 'The laptop already has a working address.'],
  ], '9.4'],
  ['C9', 'You have worked on a crashing accounting app for 40 minutes. The article’s steps are done, and month-end closes today. What is the best next step?', 0, [
    ['Escalate now with what you tried', 'The steps are used up, and the deadline is close.'],
    ['Reinstall Windows on your own', 'That is a bigger step than one app needs, and it isn’t in the article.'],
    ['Try the same steps again', 'They didn’t work the first time.'],
    ['Wait until tomorrow', 'Month-end closes today.'],
  ], '3.3'],
  ['C5', 'Halfway through a Quick Assist session, the user says, “I’m leaving for a meeting now. I don’t want anyone on my screen while I’m gone.” What do you do?', 1, [
    ['Carry on with the fix while they are in their meeting', 'Working unattended on their screen breaks the consent you were given.'],
    ['End the session and book a time to continue with them', 'A remote session runs with the user present and agreeing; when they leave, you end it, record where you got to, and reconnect with them.'],
    ['Switch to unattended access so you can come back later', 'Unattended access is for servers and room PCs, never a person’s computer.'],
    ['Ask for their password so you can sign in again later', 'You never need, or take, a user’s password.'],
  ], '10.1'],
  ['C1', 'A manager writes, “Give Luca the same access as Priya.” Priya is in 14 groups. What do you do?', 3, [
    ['Give him Priya’s password for now', 'An account is never shared.'],
    ['Copy all 14 groups', 'He could get access that nobody approved.'],
    ['Add him to one group and close the ticket', 'He may still be missing what he needs.'],
    ['Ask what Luca needs, and get each owner’s approval', 'Priya may have access that Luca’s job doesn’t need.'],
  ], '8.2'],
  ['C7', 'A user writes: “This is the third time this month my dock has stopped working. Does anyone there actually fix things?” Which reply is best?', 2, [
    ['“Docks fail sometimes, so please reboot your laptop and try the dock again, then let us know how it goes.”', 'It dismisses the problem and repeats a fix that hasn’t worked.'],
    ['“I’ve escalated it to Desktop Support and they will look into it as soon as they are able to.”', 'It gives no reason to trust anything will change.'],
    ['“I’m sorry this has happened again. I’ve sent all three dates to Desktop Support, and I’ll update you by 2:00 today.”', 'It acknowledges the frustration, says what happened in plain words, and promises a specific next update.'],
    ['“Please calm down and open a new ticket if you want this looked at, with the dates it failed.”', 'Telling someone to calm down makes it worse, and the ticket already exists.'],
  ], '3.1'],
  ['C6', 'A user’s USB headset has no sound in calls. It works on her coworker’s PC. What do you check first on her PC?', 2, [
    ['The headset’s warranty', 'It works on another PC.'],
    ['The office Wi-Fi', 'The headset uses a cable.'],
    ['Which device the call app uses for sound', 'The headset is good, so look at what the PC is set to use.'],
    ['The PC’s memory', 'It doesn’t choose where sound goes.'],
  ], '4.3'],
  ['C4', 'Nina moved departments, and her Microsoft 365 apps now say “Unlicensed product.” Licenses and apps shows her license was “Assigned via group” and is now gone. What is the standard fix?', 1, [
    ['Assign a license to her directly in her user record', 'A direct license works but bypasses how licenses are managed and is missed at the next audit.'],
    ['Add her to her new department’s license group', 'Northstar assigns licenses through groups, so the move removed her from the group that gave it; adding her to the right group restores it the standard way.'],
    ['Reinstall Office on her laptop and sign in again', 'The apps are fine; the license is missing.'],
    ['Reset her password and have her sign in again', 'Her password has nothing to do with licensing.'],
  ], '8.3'],
  ['C3', 'You fixed a user’s sound. He hasn’t answered your message asking if it works. It is the end of your shift. What do you do with the ticket?', 3, [
    ['Close it, because you are sure', 'He hasn’t confirmed it, and he may still have no sound.'],
    ['Leave it with no note', 'Nobody else can see what was done.'],
    ['Delete your message and start again tomorrow', 'The record of what you did would be lost.'],
    ['Note the fix and when you will check with him', 'The next step and its time are written down for anyone who opens it.'],
  ], '2.1'],
], (tag, lesson) => [ITS12_JOB_TOPICS[tag], lesson]);

/* ------------------------------------------------------------- Objective */

// The page objective, shown in the hero.
const ITS12_OBJECTIVE = 'By the end of this module you can connect the hardware, display, network and printer symptoms from Modules 4 to 10 into one method, and you can work a full support shift on your own. In the capstone you rank a queue of seven tickets, plus up to three that arrive during the shift, work each one (triage, investigate, decide, write the work note, reply to the user), watch for new tickets that belong to something already in your queue, write one KB article from a ticket you resolved, and write an after-action review. Your instructor reviews it. Competencies: all nine · A+ Core 1 and Core 2 (review).';

/* ----------------------------------------------------------- Page state */

// Saved to the student's account (module_progress.case_state): each check's
// pass, its time and its answers. No score.
const ITS12_STATE_ID = 'its12-page-v1';
// The capstone is the lab; it gates completion and has its own lab key.
const ITS12_LAB_KEY = 'lab-its-12-capstone';
const ITS12_DEFAULT_STATE = {
  // The old Capstone Readiness Check's pass stays as a record; nothing reads it.
  readinessCheckCompleted: false, readinessCheckCompletedAt: null,
  core1CheckCompleted: false, core1CheckCompletedAt: null, core1CheckPicks: null,
  core2CheckCompleted: false, core2CheckCompletedAt: null, core2CheckPicks: null,
  jobCheckCompleted: false, jobCheckCompletedAt: null, jobCheckPicks: null,
};
const ITS12_CHECK_PASS_TENTHS = 7;

let its12State = null;

function its12Load(user, options) {
  its12State = LabRuntime.loadCaseState(ITS12_STATE_ID, 'its-12', user, ITS12_DEFAULT_STATE, options);
  if (typeof markModuleContentOpened === 'function') markModuleContentOpened(user, 'it-support', 'its-12');
  return its12State;
}

// With onResult, the caller hears whether the account saved it (the engine's check save).
function its12Save(onResult) {
  const user = its12Learn.user;
  if (user && its12State) LabRuntime.saveCaseState(ITS12_STATE_ID, 'its-12', user, its12State, onResult ? { onResult } : {});
}

// A lab's minutes, from the course data (LABS in portal/data.js).
function its12LabMinutes(labKey) {
  const lab = typeof LABS !== 'undefined' ? LABS.find((item) => item.key === labKey) : null;
  return lab && lab.instructionalMinutes ? lab.instructionalMinutes : 0;
}

/* ---------------------------------------------------------------- Steps */

const ITS12_STEPS = [
  { num: '12.1', section: 'learn', icon: 'ri-book-open-line', reading: 1, target: 'its12-reading-1', short: 'Core 1 Review', title: 'Core 1 Review: The Exam’s Five Domains' },
  { num: '12.2', section: 'learn', icon: 'ri-book-open-line', reading: 3, target: 'its12-reading-3', short: 'Core 2 Review', title: 'Core 2 Review: The Exam’s Four Domains' },
  { num: '12.3', section: 'learn', icon: 'ri-book-open-line', reading: 2, target: 'its12-reading-2', short: 'The Capstone', title: 'How the Capstone Works' },
  { num: '12.4', section: 'learn', icon: 'ri-question-line', check: 'core1', target: 'its12-check-core1', short: 'Core 1 Check', title: 'Readiness Check: Core 1' },
  { num: '12.5', section: 'learn', icon: 'ri-question-line', check: 'core2', target: 'its12-check-core2', short: 'Core 2 Check', title: 'Readiness Check: Core 2' },
  { num: '12.6', section: 'learn', icon: 'ri-question-line', check: 'job', target: 'its12-check-job', short: 'Job Skills Check', title: 'Readiness Check: On-the-Job Skills' },
  { num: '12.7', section: 'prove', icon: 'ri-award-line', labKey: ITS12_LAB_KEY, target: 'its12-capstone', short: 'Capstone', title: 'Capstone: One Support Shift' },
];

// The capstone card's sentences before this page moved to the engine, word for word.
const ITS12_PROVE_SUMMARY = 'Work one full support shift on your own in the IT Service Desk simulator: rank the queue, work each ticket, write one KB article and write an after-action review. There are no coaches, no hints and no feedback before you submit. Your work in the simulator, including anything you type, is your evidence. Plan on about 3½ hours; there is no timer, and the shift clock moves as you work. Your instructor reviews your work.';

/* -------------------------------------------------------------- Actions */

// A Prove It message changed the attempt: show it if this page is open.
function its12ProveChanged() {
  if (document.querySelector('.its12-shell')) its12Learn.rerender();
}

// The portfolio artifact: the student's own answers, KB article and
// after-action review, word for word. It never holds a score or the key's
// reasons (the server scores the attempt; an instructor decides). Written
// after the attempt is kept, never before.
function its12PortfolioContent(work) {
  const tickets = {};
  Object.entries(work.tickets || {}).forEach(([id, ticket]) => {
    tickets[id] = {
      number: ticket.number, fields: ticket.fields, diagnosis: ticket.diagnosis, decision: ticket.decision, stepTexts: ticket.stepTexts,
      keyFinding: ticket.keyFinding, resolutionNote: ticket.resolutionNote, userReply: ticket.userReply, comments: ticket.comments,
    };
  });
  return { order: work.order, tickets, kb: work.kb, afterAction: work.afterAction, submittedFrom: 'capstone shift' };
}
function its12SaveArtifact(user, work) {
  return persistPortfolioArtifact(user, {
    moduleKey: 'its-12', labKey: ITS12_LAB_KEY, kind: 'capstone_report', title: 'IT Help Desk capstone shift',
    content: its12PortfolioContent(work), rubricVersion: work.rubricVersion, scoringEngineVersion: 'instructor-review-v1',
  });
}

function its12OnMessage(event) {
  return itsProveReceiveMessage(event, { moduleKey: 'its-12', labKey: ITS12_LAB_KEY, onChange: its12ProveChanged, onSaved: its12SaveArtifact });
}

const its12Learn = HdeskLearn.register({
  moduleKey: 'its-12', moduleNumber: 12, program: 'it-support',
  keepPrefix: 'its12-player-',
  lessons: [ITS12_LESSON],
  player: ITS12_PAGES.player,
  parts: ITS12_PAGES.parts,
  diagrams: { data: ITS12_DIAGRAMS, draw: ITS12_DIAGRAM_DRAW, words: its12DiagramWords },
  steps: ITS12_STEPS,
  sections: [
    { id: 'learn', title: 'Learn It', icon: 'ri-book-open-line', verb: 'Done' },
    { id: 'prove', title: 'Prove It', icon: 'ri-award-line', verb: 'Passed' },
  ],
  objective: ITS12_OBJECTIVE,
  checks: {
    core1: { data: ITS12_CORE1, saved: ['core1CheckCompleted', 'core1CheckCompletedAt', 'core1CheckPicks'], passTenths: ITS12_CHECK_PASS_TENTHS },
    core2: { data: ITS12_CORE2, saved: ['core2CheckCompleted', 'core2CheckCompletedAt', 'core2CheckPicks'], passTenths: ITS12_CHECK_PASS_TENTHS },
    job: { data: ITS12_JOB, saved: ['jobCheckCompleted', 'jobCheckCompletedAt', 'jobCheckPicks'], passTenths: ITS12_CHECK_PASS_TENTHS },
  },
  prove: {
    labKey: ITS12_LAB_KEY, name: 'Capstone', needsAll: true, summary: ITS12_PROVE_SUMMARY,
    // Read at draw time: formatInstructionalMinutes loads after this file.
    get facts() { return [`Time: ${formatInstructionalMinutes(its12LabMinutes(ITS12_LAB_KEY))} (about 3½ hours)`]; },
    pendingText: 'Press Submit in the simulator when you finish the shift.',
  },
  state: { id: ITS12_STATE_ID, load: its12Load, save: its12Save, get: () => its12State },
  // Lesson 12.1 grew from one page to five.
  newPages: { 1: { before: '2027-01-03', text: 'This lesson has four new pages.' } },
});
// A saved "done" from elsewhere (itsReadingSet) redraws Module Home.
itsReadingsRegister('its-12', () => its12Learn.user, () => its12Learn.refreshHome());

// Reference, not a step (2027-01-02): the practice exams and each module's own
// flashcard deck. Nothing here counts toward a task or the capstone's lock.
function its12Resources(user, program) {
  const decks = Object.values(program.modules).filter((module) => !module.isCapstone).sort((a, b) => a.number - b.number)
    .map((module) => `<li><a href="#/program/it-support/module/${module.number}" data-hdl-other-deck="${module.number}">Module ${module.number} · ${esc(HdeskLearn.moduleTitle(module.title))}</a></li>`).join('');
  return `<section class="its01-section px-resources" id="its12-resources" aria-labelledby="its12-resources-title">
  <div class="its01-section-heading"><span><i class="ri-stack-line" aria-hidden="true"></i></span><div><p class="its01-kicker">Reference — not a graded step</p><h2 id="its12-resources-title">Resources</h2></div></div>
  <h3>Practice Exams</h3>
  ${HdPracticeExam.links(user)}
  <h3>Flashcards</h3>
  <p>Run a set before a readiness check. Flashcards are optional and are not graded.</p>
  <ol class="px-decks">${decks}</ol>
</section>`;
}

function viewItsModuleTwelve(user, program) {
  return HdPracticeExam.view(user, program)
    || its12Learn.view(user, program, { after: () => its12Resources(user, program) });
}
function wireItsModuleTwelve() {
  its12Learn.wire((event) => HdPracticeExam.click(event));
  HdPracticeExam.wire();
}

registerModuleLab({ program: 'it-support', moduleNumber: 12, moduleKey: 'its-12', view: viewItsModuleTwelve, wire: wireItsModuleTwelve, onMessage: its12OnMessage });
