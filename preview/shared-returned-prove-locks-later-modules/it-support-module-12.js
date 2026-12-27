/* Module 12 (key its-12) — IT Help Desk & Career Accelerator ('it-support'),
 * the capstone. Fictional org, tickets, and policy text; no real systems are
 * involved.
 *
 * Its own course page, on Module 11's page pattern. This file holds the Learn
 * It content and the code that draws it:
 *   - One filed lesson (its-12-lesson-01, Lesson 12.1) shown as two reading
 *     cards: Reading 1 (a review of the hardware and network symptoms from
 *     Modules 4 to 10) and Reading 2 (how the capstone works). Nothing in
 *     either is new. Each reading ends with the shared "Mark as done" button.
 *   - The Capstone Readiness Check: 27 questions in two parts, after Reading 2.
 *     Each has a "why" line for a right answer and an "if wrong" line for each
 *     wrong one. The choices are shuffled per student and per attempt.
 *   - The capstone card, "Capstone: one support shift" (lab-its-12-capstone).
 *     It opens once both readings are marked done and the check is complete.
 *     The shift runs in the simulator (?prove=its-12). The simulator's Submit is
 *     saved through itsProveReceiveMessage, scored on the server against a key
 *     kept outside this repository, and decided by the instructor.
 *
 * The page holds no ticket, no key, no expected answer and no scoring. The
 * old browser scorer and its worksheet are gone: CLAUDE.md says never to trust
 * a score computed in the browser.
 *
 * Block types (its12Blocks): h (sub-heading), h5, p, ul, ol, quote (an array
 * of lines), note ({ title, text }), table ({ caption, head, rows }) and
 * diagram (a key of ITS12_DIAGRAMS). In p, ul, ol, quote, table and check
 * text, **...** is emphasized and `...` is inline code.
 * bin/its-curriculum-check.js reads the filed lesson's title and minutes from
 * this file: the title must match portal/data.js, and the minutes are the
 * filed lesson minutes plus the lab's share (30 + 210). A lesson entry keeps
 * its title and its minutes on one line, and nothing else here may put a
 * minutes value right after a title. The lesson's own 30 minutes, which the
 * page shows, are ITS12_LESSON_MINUTES.
 */

const ITS12_LESSON = {
  id: 'its-12-lesson-01', number: '12.1',
  title: 'Your Capstone: What to Expect', minutes: 240,
  readings: [
    {
      number: 1, icon: 'ri-tools-line', heading: 'A+ Domain 5.0 Review: From Symptom to First Action', time: 'about 15 minutes',
      learn: [
        'Connect the hardware, display, network and printer symptoms from Modules 4 to 10 into one method',
        'Say the two safety rules that come before any table: burning, smoke or swelling, and a drive that might be failing',
        'Match a symptom to its likely cause and your Tier 1 first action (Table 1)',
        'Say when many people have the same symptom, and why that is a different ticket from one laptop',
      ],
      blocks: [
        { h: 'Reading 1 · A+ Domain 5.0 Review: From Symptom to First Action' },
        { p: 'Every module from 4 to 10 taught you part of hardware and network troubleshooting. This lesson puts it on one page. Nothing here is new: each row names where you learned it.' },
        { p: 'The method doesn’t change:' },
        { ul: [
          'Ask what the user sees and what changed.',
          'Check the simple and likely thing first.',
          'Change one thing at a time.',
          'Stop when the next step needs a part, a tool or an account you don’t have.',
        ] },
        { p: 'At that point you escalate with evidence: what you saw, when it started, what you tried and what happened.' },
        { p: 'Two rules come before any table:' },
        { ul: [
          '**If something smells of burning, smokes or swells, keep people away, and switch off and unplug only if that is safe, then escalate.** If there is smoke or fire, also follow the site’s emergency procedure.',
          '**If a drive might be failing, back up before you change anything.**',
        ] },
        { table: {
          caption: 'Table 1 · A+ domain 5.0 review: symptom, likely cause, Tier 1 first action and where you learned it',
          head: ['Symptom', 'Likely cause', 'Tier 1 first action', 'Taught in'],
          rows: [
            ['No power, no lights, no fans', 'Outlet, power strip, power supply, laptop adapter', 'Try a known-good outlet and cable; check the adapter light; escalate a failed power supply', 'Module 10'],
            ['Fans run, beeps, no picture', 'The PC failed its power-on self-test (memory, graphics, board)', 'Note the beep pattern and when it started; escalate to Desktop Support', 'Module 10'],
            ['Random shutdowns or restarts under load', 'Overheating, failing power supply', 'Check vents and fans and Event ID 41; escalate for cleaning or the power supply', 'Modules 5 and 10'],
            ['Burning smell, smoke, swollen parts', 'Power or board failure', '**Keep people away; switch off and unplug only if it’s safe**, escalate', 'Module 10'],
            ['Blue screen', 'Driver, memory, disk', 'Read the stop code; roll back the recent change', 'Module 5'],
            ['Clicking drive, S.M.A.R.T. warning, slow file access', 'Failing drive', '**Back up first**; escalate the replacement', 'Modules 3 and 5'],
            ['RAID “degraded” or one disk “failed”', 'One disk in the array failed', 'Escalate now: the array has no more protection until it’s replaced', 'Module 4'],
            ['“No signal”, fuzzy or cut-off picture', 'Wrong input, cable, display mode, resolution', 'Input source, cable, Win + P, native resolution', 'Modules 4 and 10'],
            ['Dim screen, flicker, dead pixels, touch in the wrong place', 'Backlight, cable or refresh rate, panel, digitizer', 'Test an external display; escalate the hardware', 'Module 4'],
            ['Battery drains fast, phone hot, swollen case', 'An app draining it, battery wear; swelling is a hazard', 'Check battery use by app and battery health; **swelling: power off, don’t charge**', 'Module 4'],
            ['No, limited or intermittent network; slow; calls break up', 'Link, DHCP, DNS, interference, congestion', 'Work the connectivity checklist', 'Module 9'],
            ['Printer streaks, smears, jams, garbled pages', 'Drum or head, fuser, rollers, driver', 'The printer fix order and defect table', 'Module 4'],
          ],
        } },
        { diagram: 'symptoms' },
        { p: 'When you’re not sure which row fits, ask: does it happen for one person or many? Many people at once usually means something shared (a switch, a server, a service), and that’s a different ticket from one laptop.' },
      ],
      comingUp: 'You’ll use these habits on every ticket in the capstone shift. Nothing in the shift is new.',
    },
    {
      number: 2, icon: 'ri-trophy-line', heading: 'How the Capstone Works', time: 'about 15 minutes',
      learn: [
        'Say what the capstone shift asks of you, in order: rank, work each ticket, write one KB article, write an after-action review',
        'Say what a critical error is, and what happens when one occurs',
        'Read how the capstone is scored (Table 2) and what goes in a KB article (Table 3)',
        'Plan about three and a half hours',
      ],
      blocks: [
        { h: 'Reading 2 · How the Capstone Works' },
        { p: 'The capstone is one support shift. You’re Riley Morgan on the Northstar Service Desk, and seven tickets are waiting, plus up to three more that arrive during the shift.' },
        { p: 'There are no coaches and no hints, and nothing in the shift is new: every skill it needs was taught in Modules 1 to 11.' },
        { p: '**First, rank the queue.** Before you open anything, put the seven tickets in the order you’ll work them, by priority (Impact × Urgency).' },
        { p: 'New tickets may arrive while you work; decide whether they belong to something already in your queue.' },
        { p: '**Then work each ticket** the way you have all course:' },
        { ul: [
          'Set the category, impact, urgency and assignment.',
          'Look at the evidence.',
          'Decide whether you resolve it or escalate it.',
          'Write the work note (Reported / Tried / Result, and Next action if it stays open).',
          'Write to the user in plain words.',
        ] },
        { p: '**Then write one KB article** from a ticket you resolved, using the template in Table 3, so the next technician can fix it without starting from scratch.' },
        { p: 'Then **write a short after-action review** answering four questions:' },
        { ul: [
          'Which ticket did you handle best, and why?',
          'Which call would you make differently?',
          'Where did you lose time?',
          'Which competency will you practice next, and how?',
        ] },
        { p: '**How it’s scored:** Table 2.' },
        { p: '**Critical errors** are unsafe or harmful actions, and they score zero. Any one makes the attempt “Critical Error - Not Passed”; it is returned to you once to try again.' },
        { p: 'Your instructor reviews every capstone, and you see your result once they finalize it.' },
        { p: '**Plan about three and a half hours.** There’s no timer; the shift clock moves as you work.' },
        { table: {
          caption: 'Table 2 · How the capstone is scored',
          head: ['Part', 'Points', 'How it’s scored'],
          rows: [
            ['Queue ranking', '10', 'By priority band: P1s, then P2s, then P3s, then P4s. The order of tickets inside a band is not scored'],
            ['The seven tickets', '65', 'Critical errors (unsafe or harmful actions) score zero. Each ticket is scored out of 100 on the competencies (Triage, Investigation, Diagnosis, Action and decision, Documentation and communication), weighted for that ticket. The seven scores are averaged and count for 65'],
            ['KB article', '15', 'Seven template fields, 2 points each, and 1 point for “a stranger could follow it”. Written from a ticket you resolved'],
            ['After-action review', '10', 'Four prompts, 2 points each, and 2 points for being specific'],
            ['**Pass**', '70', 'And no critical error. Your instructor reviews every capstone; you see your result once they finalize it'],
          ],
        } },
        { diagram: 'shift' },
        { table: {
          caption: 'Table 3 · The KB article template',
          head: ['Field', 'What goes in it'],
          rows: [
            ['Title', 'The words a user would type when they have this problem'],
            ['Symptom', 'What the user sees, with the exact error text'],
            ['Cause', 'Why it happens, in one or two sentences'],
            ['Resolution', 'Numbered steps, with any command written out'],
            ['Verification', 'How you and the user confirm it’s fixed'],
            ['Audience', 'Service Desk (Tier 1) or another team'],
            ['Related tickets', 'The ticket numbers it came from'],
          ],
        } },
        { p: '**An example KB article** (from Module 6’s practice ticket 6-A, not from the capstone):' },
        { quote: [
          '**Title:** OneDrive won’t sync a file – “path is too long”',
          '**Symptom:** OneDrive shows a red X on one file; hovering it says “The file name or path is too long.”',
          '**Cause:** OneDrive can’t sync a file whose full path (folders plus name) is longer than it allows.',
          '**Resolution:** 1. Ask the user which file shows the red X. 2. Move it to a shorter folder path, or shorten a long folder name. 3. Wait for OneDrive to sync.',
          '**Verification:** The file shows a green tick, and the user can open it on the web.',
          '**Audience:** Service Desk (Tier 1).',
          '**Related tickets:** INC0010487.',
        ] },
        { p: '**An example after-action review** (from a practice shift, not the capstone):' },
        { quote: [
          'I handled the projector ticket best, because I checked the input and resolution before calling it broken.',
          'I’d change my call on the slow-laptop ticket: I escalated before reading the event log, and the answer was there.',
          'I lost time switching between tickets without finishing my notes.',
          'Next I’ll practice writing the note as I go, on two practice tickets this week.',
        ] },
      ],
      comingUp: 'The Capstone Readiness Check comes next. When both lessons are marked done and the check is complete, the capstone shift opens.',
    },
  ],
};
// The filed lesson's own minutes (lesson 30; the capstone's 210 are the lab's).
const ITS12_LESSON_MINUTES = 30;

// The page shows one card per reading. Both share the one filed lesson.
function its12Cards() {
  return ITS12_LESSON.readings.map((reading) => ({
    id: ITS12_LESSON.id, number: ITS12_LESSON.number, reading: reading.number, icon: reading.icon, heading: reading.heading,
    minutesText: `Reading time: ${reading.time} · Lessons 12.1 and 12.2 together: ${formatInstructionalMinutes(ITS12_LESSON_MINUTES)}`,
    learn: reading.learn, blocks: reading.blocks, comingUp: reading.comingUp,
  }));
}

/* ------------------------------------------------------------ Diagrams */

/* Each diagram is drawn as inline SVG from the data below: a wide layout and
 * a narrow (phone) one, switched by a container query in the stylesheet. The
 * look comes from the its01-dg-* classes and follows the page's theme
 * variables. */
const ITS12_DIAGRAMS = {
  symptoms: {
    title: 'Symptom to first action',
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
    title: 'One capstone shift',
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

const ITS12_DG = { pad: 12, title: 15, text: 13, lh: 18, charW: 0.56 };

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
function its12Label(text, x, y) {
  return `<text class="its12-dg-label" x="${x}" y="${y}">${esc(text)}</text>`;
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
    const width = 768, top = 4, w = 112, step = 131;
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
// The readings point at their diagrams by number.
const ITS12_DIAGRAM_NUMBER = { symptoms: 1, shift: 2 };

function its12Diagram(key) {
  const d = ITS12_DIAGRAMS[key];
  const draw = ITS12_DIAGRAM_DRAW[key];
  if (!d || !draw) return '';
  return `<figure class="its01-dg" data-its12-diagram="${esc(key)}">
    <p class="its01-dg-heading">Diagram ${ITS12_DIAGRAM_NUMBER[key]} · ${esc(d.title)}</p>
    ${draw('wide')}
    ${draw('narrow')}
    <p class="its01-sr-only" id="its12-dg-${esc(key)}-desc">${esc(its12DiagramWords(key))}</p>
    ${d.caption ? `<figcaption>${esc(d.caption)}</figcaption>` : ''}
  </figure>`;
}

/* ------------------------------------------------------------- Lessons */

// Escaped text; **...** becomes emphasized text and `...` inline code. Both
// run on the escaped text, so no markup gets in.
function its12Text(text) {
  return esc(text)
    .replace(/`([^`]+)`/g, '<code class="its12-code">$1</code>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
}

function its12Table(table) {
  const caption = esc(table.caption);
  const head = table.head.map((cell) => `<th scope="col">${cell ? esc(cell) : '<span class="its01-sr-only">Item</span>'}</th>`).join('');
  const rows = table.rows.map((row) => `<tr>${row.map((cell) => `<td>${its12Text(cell)}</td>`).join('')}</tr>`).join('');
  return `<div class="its10-table-wrap" tabindex="0" role="region" aria-label="${caption}"><table class="its10-table"><caption>${caption}</caption><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>`;
}

function its12Blocks(blocks) {
  return blocks.map((block) => {
    if (block.h) return `<h4>${esc(itsLessonTitle(12, block.h))}</h4>`;
    if (block.h5) return `<h5>${esc(block.h5)}</h5>`;
    if (block.p) return `<p>${its12Text(block.p)}</p>`;
    if (block.ul) return `<ul>${block.ul.map((item) => `<li>${its12Text(item)}</li>`).join('')}</ul>`;
    if (block.ol) return `<ol>${block.ol.map((item) => `<li>${its12Text(item)}</li>`).join('')}</ol>`;
    if (block.quote) return `<blockquote class="its12-quote">${block.quote.map((line) => `<p>${its12Text(line)}</p>`).join('')}</blockquote>`;
    if (block.table) return its12Table(block.table);
    if (block.diagram) return its12Diagram(block.diagram);
    if (block.note) return `<div class="its01-note"><strong>${esc(block.note.title)}</strong><p>${its12Text(block.note.text)}</p></div>`;
    return '';
  }).join('');
}

function its12LessonCard(card) {
  return `<details class="its01-lesson" data-its12-lesson="${esc(card.id)}" data-its12-reading="${esc(String(card.reading))}">
    <summary><span class="its01-lesson-icon"><i class="${esc(card.icon)}" aria-hidden="true"></i></span><span><strong>Lesson ${esc(itsLessonNumber(12, card.reading))} · ${esc(card.heading)}</strong><small>${esc(card.minutesText)}</small></span><i class="ri-arrow-down-s-line its01-chevron" aria-hidden="true"></i></summary>
    <div class="its01-lesson-body">
      <h4>What You’ll Learn</h4>
      <ul>${card.learn.map((item) => `<li>${its12Text(item)}</li>`).join('')}</ul>
      ${itsBlocksWithReadings(card.blocks, its12Blocks, its12User, 'its-12')}
      ${card.comingUp ? `<div class="its01-preview"><i class="ri-arrow-right-circle-line" aria-hidden="true"></i><span><strong>Coming up:</strong> ${esc(card.comingUp)}</span></div>` : ''}
    </div>
  </details>`;
}

/* ------------------------------------------------- Capstone Readiness Check */

/* 27 questions answered one at a time. A right pick shows its why line, a
 * wrong pick shows its ifWrong line (never the right answer). ifWrong is keyed
 * by the choice's place in the data and has null on the right answer. The
 * choices are shuffled per student, per question and per attempt
 * (its12ChoiceOrder), so no line refers to a choice by its letter, and the
 * saved data order never decides where the right answer shows.
 *   Part 1 (questions 1 to 9): one question for each of the nine competencies.
 *   Part 2 (questions 10 to 27): A+ Core 1 questions, by the exam's domain
 *   weights.
 * `tag` is staff-only (the competency number or the A+ objective); it is never
 * drawn on this page. Complete at 70% of a full pass of first picks: 19 of 27. */
const ITS12_CHECK = {
  title: 'Capstone Readiness Check',
  intro: 'Twenty-seven questions on what Modules 1 to 11 taught. Part 1 has one question for each of the nine job competencies. Part 2 has 18 questions on the hardware, networking and troubleshooting an entry-level technician is expected to know. It is a program check. It’s complete when 19 of your first answers are right. Retake it as often as you like.',
  parts: [
    { first: 0, title: 'Part 1 · The job (one question for each competency)' },
    { first: 9, title: 'Part 2 · A+ Core 1' },
  ],
  questions: [
    { tag: 'C1', q: 'Mia started yesterday. Her account is enabled, not locked and her password is fine, but she can’t open the HR share her teammates use. What is most likely?',
      choices: ['She isn’t in the group that grants access to the share', 'Her account was disabled after she started', 'The file server that hosts the share is down', 'Her password has expired and must be changed'], answer: 0,
      why: 'A working sign-in with one resource denied points at group membership, the way access to a share is granted.',
      ifWrong: [null, 'A disabled account can’t sign in at all, and hers can.', 'Her teammates are opening the share right now.', 'An expired password stops the sign-in, not one share.'] },
    { tag: 'C2', q: 'A laptop has a 10.20 address and a gateway, and `ping` to the gateway and to 8.8.8.8 both reply, but no website opens by name. Which command confirms the likely cause?',
      choices: ['`ipconfig /release`', '`nslookup` with a site’s name', '`tracert` to the gateway', '`ipconfig /renew`'], answer: 1,
      why: 'Replies by address but nothing by name points at DNS, and nslookup asks DNS directly.',
      ifWrong: ['Releasing the address takes the laptop off the network without testing anything.', null, 'The gateway already replies, so the path to it isn’t the question.', 'The laptop already has a working address.'] },
    { tag: 'C3', q: 'You are escalating a ticket. Which work note is complete?',
      choices: ['“Escalated to the network team. The user says the network has been slow all morning and cannot get any work done at all.”', '“Reported: user can’t print. Tried: a few things on the PC. Result: not fixed. Sending this on to the next team to look at.”', '“Reported: invoices print blank from one PC. Tried: driver re-added. Result: still blank. Next action: Desktop Support by noon.”', '“See previous ticket for what the user reported and what was tried. Escalating this one to Desktop Support to deal with.”'], answer: 2,
      why: 'Reported, Tried, Result and Next action tell the next technician everything without asking the user again.',
      ifWrong: ['It says where it went, not what is known.', '“A few things” gives the next team nothing to build on.', null, 'The next technician can’t act on a pointer.'] },
    { tag: 'C4', q: 'Nina moved departments, and her Microsoft 365 apps now say “Unlicensed product.” Licenses and apps shows her license was “Assigned via group” and is now gone. What is the standard fix?',
      choices: ['Assign a license to her directly in her user record', 'Add her to her new department’s license group', 'Reinstall Office on her laptop and sign in again', 'Reset her password and have her sign in again'], answer: 1,
      why: 'Northstar assigns licenses through groups, so the move removed her from the group that gave it; adding her to the right group restores it the standard way.',
      ifWrong: ['A direct license works but bypasses how licenses are managed and is missed at the next audit.', null, 'The apps are fine; the license is missing.', 'Her password has nothing to do with licensing.'] },
    { tag: 'C5', q: 'Halfway through a Quick Assist session, the user says, “I’m leaving for a meeting now. I don’t want anyone on my screen while I’m gone.” What do you do?',
      choices: ['Carry on with the fix while they are in their meeting', 'End the session and book a time to continue with them', 'Switch to unattended access so you can come back later', 'Ask for their password so you can sign in again later'], answer: 1,
      why: 'A remote session runs with the user present and agreeing; when they leave, you end it, record where you got to, and reconnect with them.',
      ifWrong: ['Working unattended on their screen breaks the consent you were given.', null, 'Unattended access is for servers and room PCs, never a person’s computer.', 'You never need, or take, a user’s password.'] },
    { tag: 'C6', q: 'A barcode scanner works on one warehouse PC but not on an identical one, where Device Manager lists it under “Other devices” with a yellow mark. What first?',
      choices: ['Replace the scanner', 'Install the scanner’s driver from the approved software catalog', 'Reimage the PC', 'Move it to a different USB hub'], answer: 1,
      why: '“Other devices” with a yellow mark means Windows has no driver for it, and the approved catalog is where drivers come from.',
      ifWrong: ['The scanner works on the other PC, so it isn’t broken.', null, 'A reimage is far too much for one missing driver.', 'Windows already sees the device; the hub isn’t the problem.'] },
    { tag: 'C7', q: 'A user writes: “This is the third time this month my dock has stopped working. Does anyone there actually fix things?” Which reply is best?',
      choices: ['“Docks fail sometimes, so please reboot your laptop and try the dock again, then let us know how it goes.”', '“I’ve escalated it to Desktop Support and they will look into it as soon as they are able to.”', '“I’m sorry this has happened again. I’ve sent all three dates to Desktop Support, and I’ll update you by 2:00 today.”', '“Please calm down and open a new ticket if you want this looked at, with the dates it failed.”'], answer: 2,
      why: 'It acknowledges the frustration, says what happened in plain words, and promises a specific next update.',
      ifWrong: ['It dismisses the problem and repeats a fix that hasn’t worked.', 'It gives no reason to trust anything will change.', null, 'Telling someone to calm down makes it worse, and the ticket already exists.'] },
    { tag: 'C8', q: 'While helping a user remotely, you see a sticky note on their monitor with their password on it. What do you do?',
      choices: ['Say nothing about it, because it isn’t part of your ticket', 'Tell them to hide the note somewhere less easy to see', 'Tell them to change it, remove the note, and log it', 'Take a photo of the note and attach it to the ticket'], answer: 2,
      why: 'A written-down password is a security risk you’ve now seen, so it gets changed and removed, and the ticket records it.',
      ifWrong: ['Ignoring a risk you’ve seen isn’t safe practice.', 'Hiding it doesn’t stop it being found.', null, 'A photo of a password is another copy of it.'] },
    { tag: 'C9', q: 'Four tickets arrive at once. Which do you work first?',
      choices: ['One user can’t change their desktop background', 'A request for a second monitor', 'Customer Service’s phone queue system is down for the whole team at 9:00', 'One user says Excel is slow'], answer: 2,
      why: 'A whole team unable to take customer calls is the highest impact and the most urgent of the four.',
      ifWrong: ['One person, cosmetic, nothing blocked.', 'A request, not something broken.', null, 'One person, with a workaround.'] },
    { tag: '1.2', q: 'A technician is replacing a laptop’s keyboard. Before opening the case, what should they do?',
      choices: ['Update the firmware, restart the laptop, then open the case carefully', 'Remove the hard drive, set it aside, then open the case on a mat', 'Power down, unplug the charger, remove the battery, use ESD protection', 'Put it to sleep, close the lid, then unplug the keyboard cable first'], answer: 2,
      why: 'No power anywhere and ESD protection keep the technician and the parts safe.',
      ifWrong: ['Firmware has nothing to do with a keyboard swap.', 'The drive doesn’t need to come out to reach the keyboard.', null, 'A sleeping laptop is still powered.'] },
    { tag: '1.1', q: 'A user’s laptop has one USB-C port with a lightning-bolt mark. They want two external monitors and charging through one cable. What should they get?',
      choices: ['A USB-A hub', 'A Thunderbolt (USB-C) docking station', 'An HDMI splitter', 'A Bluetooth adapter'], answer: 1,
      why: 'A Thunderbolt dock carries video for two monitors, power and data over that one port.',
      ifWrong: ['USB-A hubs don’t carry display or charging.', null, 'A splitter copies one picture and doesn’t charge.', 'Bluetooth can’t carry monitor video.'] },
    { tag: '2.1', q: 'Which port does a tool use to look up users in Active Directory with LDAP?',
      choices: ['53', '443', '389', '3389'], answer: 2,
      why: 'LDAP uses TCP 389.',
      ifWrong: ['53 is DNS.', '443 is HTTPS.', null, '3389 is Remote Desktop.'] },
    { tag: '2.4', q: 'Northstar wants `www.northstar.example` to point to the name `web01.northstar.example` instead of an address. Which DNS record?',
      choices: ['CNAME', 'MX', 'A', 'TXT'], answer: 0,
      why: 'A CNAME is an alias from one name to another.',
      ifWrong: [null, 'MX names a mail server.', 'An A record points a name to an IPv4 address.', 'TXT holds text, such as SPF.'] },
    { tag: '2.5', q: 'Which device forwards traffic between Northstar’s network and the internet provider’s network?',
      choices: ['An unmanaged switch', 'A patch panel', 'An access point', 'A router'], answer: 3,
      why: 'A router connects different networks and forwards traffic between them.',
      ifWrong: ['A switch connects devices on the same network.', 'A patch panel only terminates cables.', 'An access point connects wireless devices to the local network.', null] },
    { tag: '2.7', q: 'Two Northstar offices across the same city are joined by the provider’s network. Which network type is this?',
      choices: ['MAN', 'PAN', 'SAN', 'WLAN'], answer: 0,
      why: 'A metropolitan area network spans a city.',
      ifWrong: [null, 'A PAN is a few meters around one person.', 'A SAN connects servers to storage.', 'A WLAN is wireless inside a site.'] },
    { tag: '3.3', q: 'A desktop has two free DDR5 slots, and the user needs more memory for large spreadsheets. Which module fits?',
      choices: ['A DDR4 DIMM', 'A DDR5 DIMM', 'A DDR5 SODIMM', 'A DDR3 DIMM'], answer: 1,
      why: 'The slots take DDR5, and desktops use full-size DIMMs.',
      ifWrong: ['Each memory generation has its own notch, and DDR4 won’t fit a DDR5 slot.', null, 'SODIMMs are the small laptop size.', 'Each memory generation has its own notch, and DDR3 won’t fit a DDR5 slot.'] },
    { tag: '3.4', q: 'Which storage gives the fastest start-up and app loading in a modern laptop?',
      choices: ['A 5,400 rpm hard drive', 'A SATA SSD', 'A USB flash drive', 'An NVMe M.2 SSD'], answer: 3,
      why: 'NVMe drives connect over PCIe and are several times faster than SATA.',
      ifWrong: ['A spinning drive is the slowest here.', 'A SATA SSD is fast but limited by the SATA connection.', 'Flash drives are for carrying files, not running Windows.', null] },
    { tag: '3.6', q: 'A desktop’s power supply has failed. What must the replacement match or beat?',
      choices: ['The color of the fan and the label on the box', 'The weight of the case and the thickness of its panels', 'The length of the cable to the monitor and its plug type', 'The wattage, with the same connectors the parts need'], answer: 3,
      why: 'Too little wattage or a missing connector leaves parts without power.',
      ifWrong: ['A fan’s color powers nothing.', 'A case’s weight powers nothing.', 'The monitor cable powers nothing in the PC.', null] },
    { tag: '3.1', q: 'Which display type needs no backlight, because each pixel makes its own light?',
      choices: ['OLED', 'IPS LCD', 'TN LCD', 'VA LCD'], answer: 0,
      why: 'OLED pixels light themselves, which gives true blacks.',
      ifWrong: [null, 'An IPS panel is an LCD, which needs a backlight behind it.', 'A TN panel is an LCD, which needs a backlight behind it.', 'A VA panel is an LCD, which needs a backlight behind it.'] },
    { tag: '3.8', q: 'A laser printer’s pages come out smudged and the toner rubs off when touched. Which part is most likely worn?',
      choices: ['The fuser', 'The toner cartridge', 'The pickup roller', 'The duplexer'], answer: 0,
      why: 'The fuser melts toner onto the paper; when it fails, toner sits loose on the page.',
      ifWrong: [null, 'Low toner prints faint, not loose.', 'A worn pickup roller causes misfeeds and jams.', 'The duplexer only turns pages over.'] },
    { tag: '4.1', q: 'Before a risky update on a virtual machine, a technician takes a snapshot. The update fails. What does the snapshot let them do?',
      choices: ['Restore the host computer’s files', 'Copy the VM to the cloud', 'Deploy the VM to many PCs', 'Put the VM back exactly as it was before the update'], answer: 3,
      why: 'A snapshot is a checkpoint of the VM you can return to.',
      ifWrong: ['It covers the VM, not the host.', 'Copying a VM to the cloud is a different tool.', 'Deploying a VM to many PCs is a different tool.', null] },
    { tag: '4.2', q: 'A company runs its own cloud for its departments and moves extra work to a public provider at month-end. Which deployment is this?',
      choices: ['Public', 'Private', 'Hybrid', 'Community'], answer: 2,
      why: 'Using a private cloud and a public one together is hybrid.',
      ifWrong: ['A public cloud describes only one of the two.', 'A private cloud describes only one of the two.', null, 'A community cloud is shared by several organizations with the same needs.'] },
    { tag: '5.1', q: 'After a memory upgrade, a PC’s fans spin but nothing appears on screen and it beeps repeatedly. What is most likely?',
      choices: ['The new memory isn’t seated properly or isn’t compatible', 'The monitor is set to the wrong input', 'Windows is installing updates', 'DNS has failed'], answer: 0,
      why: 'The beeps are the self-test failing, and the memory is the part that just changed.',
      ifWrong: [null, 'Beeps come from the PC’s self-test, not the monitor.', 'Updates run after Windows starts, with a picture.', 'DNS plays no part before Windows starts.'] },
    { tag: '5.2', q: 'A file server’s mirrored pair (RAID 1) shows one disk “Failed”, but the server still works. What is true?',
      choices: ['The data on the array is lost and must be restored from backup', 'Nothing needs doing until the second disk also fails', 'A restart will rebuild the failed disk and fix it', 'It is running on one disk with no protection left, so escalate now'], answer: 3,
      why: 'The mirror is running on its last disk; another failure loses the data.',
      ifWrong: ['The surviving disk still holds the data.', 'Waiting risks everything on the server.', 'A restart doesn’t repair a failed disk.', null] },
    { tag: '5.4', q: 'After a phone was dropped, the screen looks fine but taps land in the wrong place and it sometimes taps by itself. What is most likely?',
      choices: ['A low battery', 'The wrong time zone', 'Full storage', 'A damaged digitizer'], answer: 3,
      why: 'The digitizer is the touch layer; damage shows up as wrong or phantom touches while the picture stays fine.',
      ifWrong: ['A low battery doesn’t move touches.', 'The time zone has nothing to do with the screen.', 'Full storage slows apps; it doesn’t misplace taps.', null] },
    { tag: '5.5', q: 'A switch log shows the port for one desk PC going up and down every few seconds, and the user says the network keeps dropping. What is this, and what first?',
      choices: ['Jitter; restart the router and then test the PC again', 'Port flapping; swap the patch cable and tell Network Operations', 'APIPA; set a static address on the PC and move on', 'A DNS failure; flush the DNS cache on the PC and retry'], answer: 1,
      why: 'A link that keeps going up and down is port flapping; a known-good cable is the first Tier 1 check, and the switch belongs to Network Operations.',
      ifWrong: ['Jitter is uneven delay on a working link, and restarting shared equipment isn’t Tier 1’s call.', null, 'APIPA is a missing address, not a dropping link, and a static address hides the fault.', 'DNS doesn’t drop the link.'] },
    { tag: '5.6', q: 'Paper jams in the same place every few pages, and the pickup roller looks shiny and smooth. What is most likely?',
      choices: ['A worn pickup roller', 'The wrong print driver', 'A network problem', 'Low toner'], answer: 0,
      why: 'A glazed roller can’t grip the paper, so it feeds unevenly and jams.',
      ifWrong: [null, 'A driver problem prints garbage, not jams.', 'The network doesn’t feed paper.', 'Low toner prints faint pages.'] },
  ],
};

/* ------------------------------------------------------------- Objective */

// The page objective, shown in the hero.
const ITS12_OBJECTIVE = 'By the end of this module you can connect the hardware, display, network and printer symptoms from Modules 4 to 10 into one method, and you can work a full support shift on your own. In the capstone you rank a queue of seven tickets, plus up to three that arrive during the shift, work each one (triage, investigate, decide, write the work note, reply to the user), watch for new tickets that belong to something already in your queue, write one KB article from a ticket you resolved, and write an after-action review. Your instructor reviews it. Competencies: all nine · A+ Core 1 5.1 to 5.6 (review).';

/* ----------------------------------------------------------- Page state */

// Saved to the student's account (module_progress.case_state): the check's
// "complete" and its time. Never answers or a score.
const ITS12_STATE_ID = 'its12-page-v1';
// The capstone is the lab; it gates completion and has its own lab key.
const ITS12_LAB_KEY = 'lab-its-12-capstone';
const ITS12_LAB_KEYS = [ITS12_LAB_KEY];
// The capstone shift is open: the card launches it, and the simulator's Submit
// is saved by itsProveReceiveMessage (the server scores it against a key kept
// outside this repository; the instructor decides). No score is computed or
// shown here.

const ITS12_DEFAULT_STATE = { readinessCheckCompleted: false, readinessCheckCompletedAt: null };

let its12State = null;
let its12User = null;
// The readings' "Mark as done" keys are its-12-reading-<n> (itsReadingKey).
const ITS12_READING_NUMBERS = itsReadingNumbersIn(ITS12_LESSON.readings.flatMap((reading) => reading.blocks));
itsReadingsRegister('its-12', () => its12User, () => its12Refresh());

function its12Load(user) {
  // Check answers live in page memory: a different student signing in
  // without a reload starts the check fresh.
  const userId = user && user.userId;
  if (userId !== its12CheckAnswersUser) {
    its12CheckAnswersUser = userId;
    its12CheckAnswers = {};
    its12CheckPicks = {};
    its12CheckAttempt = 0;
    its12CheckSaveFailed = false;
    its12CheckSaving = false;
  }
  its12User = user;
  its12State = LabRuntime.loadCaseState(ITS12_STATE_ID, 'its-12', user, ITS12_DEFAULT_STATE);
  if (typeof markModuleContentOpened === 'function') markModuleContentOpened(user, 'it-support', 'its-12');
  return its12State;
}

function its12Save(onResult) {
  if (its12User && its12State) LabRuntime.saveCaseState(ITS12_STATE_ID, 'its-12', its12User, its12State, onResult ? { onResult } : {});
}

function its12Day(iso) {
  const date = iso ? new Date(iso) : null;
  return date && !Number.isNaN(date.getTime()) ? date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) : '';
}

// A lab's minutes, from the course data (LABS in portal/data.js).
function its12LabMinutes(labKey) {
  const lab = typeof LABS !== 'undefined' ? LABS.find((item) => item.key === labKey) : null;
  return lab && lab.instructionalMinutes ? lab.instructionalMinutes : 0;
}

/* ------------------------------------------------------- Readiness check */

/* One question at a time, as on Module 11. A wrong pick shows why that choice
 * is wrong, never the right answer, and the student picks again. A right pick
 * shows the Why. Only the first pick on each question counts. The check is
 * complete the first time a full pass of first picks is 70% or more (whole
 * numbers only: correct x 10 >= total x 7), so 19 of 27. Once complete it
 * stays complete; Start again is a retake. A completion whose save hasn't
 * come back counts as not complete (the capstone card opens from it). */
const ITS12_LETTERS = ['A', 'B', 'C', 'D'];
const ITS12_CHECK_PASS_TENTHS = 7;

// This page's picks, kept in page memory only (a reload starts the check
// again), by the choice's place in the data (not the place shown):
//   its12CheckAnswers: { questionIndex: the first pick }, the one that counts.
//   its12CheckPicks: { questionIndex: [every pick, in order] }.
//   its12CheckAttempt: how many times the check was started again; it is part
//   of the shuffle, so a retake shows the choices in a new order.
let its12CheckAnswers = {};
let its12CheckPicks = {};
let its12CheckAttempt = 0;
// The account reported it didn't save the completion (page memory).
let its12CheckSaveFailed = false;
// True while a passing check's save is on its way. Start again is off until
// it settles, so a failed save can still offer Try again.
let its12CheckSaving = false;
let its12CheckAnswersUser = null;

// The order a student sees a question's choices in: shuffled from their
// anonymous id, the question and the attempt, so it differs between students
// and between retakes, and stays the same for one student on every redraw and
// reload of the same attempt.
function its12ChoiceOrder(index) {
  const question = ITS12_CHECK.questions[index];
  const seed = `${its12User ? LabRuntime.anonymousStudentId(its12User) : ''}|its-12|readiness|${index}|${its12CheckAttempt}`;
  let n = 2166136261;
  for (const ch of seed) n = Math.imul(n ^ ch.charCodeAt(0), 16777619) >>> 0;
  const order = question.choices.map((_, c) => c);
  for (let i = order.length - 1; i > 0; i -= 1) {
    n = (Math.imul(n, 1664525) + 1013904223) >>> 0;
    const j = Math.floor((n / 4294967296) * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

function its12CheckDone() {
  return ITS12_CHECK.questions.every((_, i) => Object.prototype.hasOwnProperty.call(its12CheckAnswers, i));
}
function its12CheckRightCount() {
  return ITS12_CHECK.questions.filter((question, i) => its12CheckAnswers[i] === question.answer).length;
}
// Whole numbers only, so 18 of 27 (66.7%) can never round up to a pass.
function its12CheckPassed() {
  return its12CheckRightCount() * 10 >= ITS12_CHECK.questions.length * ITS12_CHECK_PASS_TENTHS;
}
function its12CheckNeeded() {
  return Math.ceil((ITS12_CHECK.questions.length * ITS12_CHECK_PASS_TENTHS) / 10);
}
// The check is saved as complete. A save still on its way doesn't count.
function its12CheckCompleted() {
  return Boolean(its12State && its12State.readinessCheckCompleted === true) && !its12CheckSaving;
}
function its12Ready() {
  return its12CheckDone() && its12CheckPassed();
}

function its12CheckQuestion(question, index) {
  const picks = its12CheckPicks[index] || [];
  const last = picks.length ? picks[picks.length - 1] : undefined;
  const settled = picks.includes(question.answer);
  // A right pick after a wrong first pick is right but doesn't count.
  const late = settled && picks[0] !== question.answer;
  // Only the student's own picks are marked: a wrong pick never marks or
  // names the right answer. data-choice stays the data index; the letter
  // comes from the place the choice is shown in.
  const choices = its12ChoiceOrder(index).map((c, place) => {
    const picked = picks.includes(c);
    const cls = picked ? (c === question.answer ? ` is-answer${late ? ' is-late' : ''}` : ' is-wrong') : '';
    return `<button type="button" class="its01-choice${cls}" data-its12-answer data-q="${index}" data-choice="${c}" aria-pressed="${picked}" ${settled || picked ? 'disabled' : ''}><span>${ITS12_LETTERS[place]}</span> ${its12Text(question.choices[c])}</button>`;
  }).join('');
  const why = settled && question.why ? `<p class="its01-check-why">${its12Text(question.why)}</p>` : '';
  const reason = !settled && last !== undefined && question.ifWrong && question.ifWrong[last] ? ` Here’s why: ${its12Text(question.ifWrong[last])}` : '';
  const feedback = last === undefined ? ''
    : settled
      ? (late
        ? `<p class="its01-check-result is-late"><i class="ri-check-line" aria-hidden="true"></i> <strong>Right, but not counted.</strong> Your first answer was wrong, so this one doesn’t count. You can retake the check.</p>${why}`
        : `<p class="its01-check-result is-right"><i class="ri-check-line" aria-hidden="true"></i> <strong>Correct.</strong></p>${why}`)
      : `<p class="its01-check-result is-wrong"><i class="ri-close-line" aria-hidden="true"></i> <strong>Not quite.</strong>${reason} This one won’t count; you can retake the check.</p>`;
  return `<li class="its01-check-q">
    <p class="its01-check-prompt" id="its12-readiness-q${index}">${its12Text(question.q)}</p>
    <div class="its01-choices" role="group" aria-labelledby="its12-readiness-q${index}">${choices}</div>
    <div class="its01-check-feedback" id="its12-readiness-q${index}-feedback" tabindex="-1" aria-live="polite">${feedback}</div>
  </li>`;
}

// The status line: a completion the account didn't save asks to try the save
// again; a failed full pass asks for a retake (no score shown); otherwise a
// saved completion shows with its date.
function its12CheckFooter() {
  const anyAnswered = Object.keys(its12CheckAnswers).length > 0;
  const reset = anyAnswered ? `<button type="button" class="its01-check-reset" data-its12-check-reset${its12CheckSaving ? ' disabled' : ''}><i class="ri-restart-line" aria-hidden="true"></i> Start again</button>` : '';
  const saveFailed = its12CheckSaveFailed && its12CheckDone() && its12CheckPassed();
  const retry = saveFailed ? '<button type="button" class="its01-check-reset" data-its12-check-retry><i class="ri-refresh-line" aria-hidden="true"></i> Try again</button>' : '';
  let status = '';
  if (saveFailed) {
    status = '<i class="ri-error-warning-line" aria-hidden="true"></i> Your result didn’t save. Try again.';
  } else if (its12CheckDone() && !its12CheckPassed()) {
    status = `${its12CheckRightCount()} of ${ITS12_CHECK.questions.length} first answers right; you need ${its12CheckNeeded()}. Press Start again to retake the check.${its12CheckCompleted() ? ' Your earlier completion still counts.' : ''}`;
  } else if (its12CheckCompleted()) {
    const day = its12Day(its12State.readinessCheckCompletedAt);
    status = `<i class="ri-check-line" aria-hidden="true"></i> ${esc(ITS12_CHECK.title)} complete${day ? ` (${esc(day)})` : ''}. You can retake it any time.`;
  }
  return `<div class="its01-check-footer" data-its12-check-footer><p class="its01-check-status" role="status" tabindex="-1">${status}</p><span class="its01-check-actions">${retry}${reset}</span></div>`;
}

// Each part has its heading and its own numbered list, which carries on the
// question numbers (Part 2 starts at 10).
function its12CheckParts() {
  return ITS12_CHECK.parts.map((part, i) => {
    const end = i + 1 < ITS12_CHECK.parts.length ? ITS12_CHECK.parts[i + 1].first : ITS12_CHECK.questions.length;
    const items = ITS12_CHECK.questions.slice(part.first, end).map((question, k) => its12CheckQuestion(question, part.first + k)).join('');
    return `<h4 class="its12-check-part">${esc(part.title)}</h4><ol class="its01-check-list" start="${part.first + 1}">${items}</ol>`;
  }).join('');
}

function its12Check() {
  return `<div class="its01-check" data-its12-check id="its12-check">
    <h3>${esc(ITS12_CHECK.title)}</h3>
    <p class="its01-instruction">${esc(ITS12_CHECK.intro)}</p>
    <p class="its01-instruction">Choose an answer. A wrong answer tells you why it’s wrong, and you try again; a right one tells you why it’s right. Your first answer to each question is the one that counts. Not graded: your answers aren’t sent to your instructor, and only that you completed the check is saved to your account.</p>
    ${its12CheckParts()}
    ${its12CheckFooter()}
  </div>`;
}

/* ------------------------------------------------------------- Sections */

function its12Learn() {
  return `<section class="its01-section" id="its12-lessons" aria-labelledby="its12-lessons-title">
    <div class="its01-section-heading"><span>L</span><div><p class="its01-kicker">Learn It</p><h2 id="its12-lessons-title">Lessons 12.1 and 12.2 · Capstone Preparation</h2></div></div>
    <p class="its01-instruction">Nothing in these lessons is new: Lesson 12.1 reviews the hardware and network symptoms you’ve met, and Lesson 12.2 explains how the capstone works. Mark each lesson as done when you’ve finished it. The Capstone Readiness Check comes after Lesson 12.2.</p>
    ${its12Cards().map((card) => `<div class="its01-lesson-grid">${its12LessonCard(card)}</div>`).join('')}
    ${its12Check()}
  </section>`;
}

// Readings marked done: both. The capstone opens when both are done and the
// check is complete (and no save is still on its way).
function its12Unlocked(user) {
  return itsReadingsComplete(user, 'its-12', ITS12_READING_NUMBERS) && its12CheckCompleted();
}

// The capstone card (Prove It). Opens per the readings and the check; until
// ITS12_PROVE_OPEN it has no launch button either way. What the status line
// shows comes from the server's attempt (itsLabStatus).
function its12Capstone() {
  const user = its12User;
  const unlocked = its12Unlocked(user);
  const returned = itsLabReturned(user, ITS12_LAB_KEY);
  let body;
  if (!unlocked) {
    body = '<div class="its12-capstone-locked"><p>Opens when you’ve marked both lessons done and passed the Capstone Readiness Check.</p></div>';
  } else {
    body = itsLabSubmitted(user, ITS12_LAB_KEY) ? '' : `<a class="itsw-evidence-button" data-its12-prove-launch href="${esc(itsProveLaunchHref('its-12', user))}" target="_blank" rel="opener">
      <i class="${returned ? 'ri-restart-line' : 'ri-terminal-box-line'}" aria-hidden="true"></i> ${returned ? 'Reopen the capstone' : 'Start the capstone'}
    </a>`;
  }
  return `<section class="its01-section its01-lab-section" id="its12-capstone" aria-labelledby="its12-capstone-title">
    <div class="its01-section-heading"><span>P</span><div><p class="its01-kicker">Prove It · Assessment Lab · instructor reviewed</p><h2 id="its12-capstone-title">Capstone: One Support Shift</h2></div></div>
    <p class="its01-instruction">Work one full support shift on your own in the IT Service Desk simulator: rank the queue, work each ticket, write one KB article and write an after-action review. There are no coaches, no hints and no feedback before you submit. Your work in the simulator, including anything you type, is your evidence. Plan on about 3½ hours; there is no timer, and the shift clock moves as you work. Your instructor reviews your work.</p>
    <p class="its01-instruction" data-its12-lab-minutes>Time: ${formatInstructionalMinutes(its12LabMinutes(ITS12_LAB_KEY))} (about 3½ hours)</p>
    ${body}
    ${itsLabStatusHtml(user, ITS12_LAB_KEY, { label: 'Capstone', prefix: 'its01', pendingText: !unlocked ? 'Finish the lessons and the Capstone Readiness Check to open the capstone.' : 'Press Submit in the simulator when you finish the shift.' })}
    ${itsLabStatus(user, ITS12_LAB_KEY) === 'passed' && typeof markedLabLinkHtml === 'function' ? `<p>${markedLabLinkHtml(ITS12_LAB_KEY, 'See your score and feedback')}</p>` : ''}
    ${itsRedoNoticeHtml(user, [{ key: ITS12_LAB_KEY, action: 'Reopen the capstone, make your changes, then press Resubmit in the simulator. You can resubmit once for each return.' }])}
  </section>`;
}

/* The rail. The readings, the check and the capstone count toward the
 * module's percent (shown only; it saves nothing). The check comes before the
 * capstone, and neverLocked keeps every row open. */
function its12NavSections(user) {
  return [
    { id: 'lessons', title: 'Lessons', type: 'lecture', phase: 'learn', isComplete: itsReadingsComplete(user, 'its-12', ITS12_READING_NUMBERS), nonBlocking: true, scrollId: 'its12-lessons' },
    { id: 'readiness-check', title: ITS12_CHECK.title, type: 'quiz', phase: 'learn', neverLocked: true, isComplete: its12CheckCompleted(), doneLabel: 'Complete', scrollId: 'its12-check' },
    // Named so the platform's generic Assessment Lab box isn't added
    // (normalizeModuleStages).
    { id: 'assessment', title: 'Assessment Lab', type: 'review', neverLocked: true, ...itsLabRail(user, [ITS12_LAB_KEY]), scrollId: 'its12-capstone' },
  ];
}
// The tasks left, for the tasks-left box in the engine's Your Modules list
// (2026-12-26): this page's own rows, with the Lessons row counted one lesson
// at a time. Learn It rows are the learn phase; the rest are Prove It (no
// Practice It part). When this page isn't loaded for this student, the same
// three rows come from read-only copies instead (its12NavSections loads saved
// state, which can save): keep the two lists alike when a row is added.
function its12TasksLeft(user) {
  const live = Boolean(its12State) && Boolean(its12User) && Boolean(user) && its12User.userId === user.userId;
  let rows;
  if (live) {
    rows = its12NavSections(user);
  } else {
    const saved = HdeskLearn.savedCopy(user, 'its-12', ITS12_STATE_ID);
    rows = [
      { id: 'lessons', phase: 'learn' },
      { id: 'readiness-check', phase: 'learn', isComplete: saved.readinessCheckCompleted === true },
      { id: 'assessment', ...itsLabRail(user, [ITS12_LAB_KEY]) },
    ];
  }
  const readings = live ? null : HdeskLearn.savedReadings(user, 'its-12');
  const lessonDone = (n) => (live ? itsReadingDate(user, 'its-12', n) : typeof readings[itsReadingKey('its-12', n)] === 'string');
  const count = (row) => (row.id === 'lessons'
    ? { steps: ITS12_READING_NUMBERS.length, left: ITS12_READING_NUMBERS.filter((n) => !lessonDone(n)).length }
    : { steps: 1, left: row.isComplete || row.reviewState === 'review' ? 0 : 1 });
  return [['Learn It', rows.filter((row) => row.phase === 'learn')], ['Prove It', rows.filter((row) => row.phase !== 'learn')]].map(([title, own]) => own.map(count)
    .reduce((sum, part) => ({ title, steps: sum.steps + part.steps, left: sum.left + part.left }), { title, steps: 0, left: 0 }));
}

// What this page shows, for Module 12's card on the program page (2026-12-20),
// in HdeskLearn.homeFacts' shape: the lessons plus the readiness check, and
// the capstone lab.
function its12HomeFacts(module) {
  return { title: module.title, description: its12Text(ITS12_OBJECTIVE), lessons: ITS12_READING_NUMBERS.length + 1, labs: ITS12_LAB_KEYS.length };
}
function its12Rail(user) {
  return moduleProgressShell(its12NavSections(user), { moduleKey: 'its12', stageKey: 'its-12' });
}

function viewItsModuleTwelve(user, program) {
  its12Load(user);
  const module = program.modules['its-12'];
  return `<div class="its12-shell">
    ${moduleTopbar(user, program, { variant: 'hdesk-v2', moduleNumber: 12 })}
    ${its12Rail(user)}
    <main class="its01-main">
      <section class="its01-hero" aria-labelledby="its12-title"><div><p class="its01-kicker">Module ${esc(String(module.number))} · ${formatInstructionalMinutes(module.durationMinutes)} · Week ${esc(String(module.week))}</p><h1 id="its12-title">${esc(module.title)}</h1><p class="its01-lede">${its12Text(ITS12_OBJECTIVE)}</p><p class="its12-hero-status" id="its12-status">Your progress: ${itsLabCounterText(user, ITS12_LAB_KEYS)}</p></div><dl class="its01-progress" aria-label="What this module has"><div><dt>Lessons</dt><dd>2</dd></div><div><dt>Prove It</dt><dd>1</dd></div></dl></section>

      ${its12Learn()}
      ${its12Capstone()}
    </main>
  </div>`;
}

/* ----------------------------------------------------------- Re-renders */

// Updates the rail's rows and percent in place, so its open groups, drawer
// and listeners stay as they are.
function its12RefreshRail() {
  const rail = document.querySelector('.its12-shell [data-mquick-nav-rail]');
  if (!rail || !its12User) return;
  const holder = document.createElement('div');
  holder.innerHTML = its12Rail(its12User);
  const fresh = holder.querySelector('[data-mquick-nav-rail]');
  if (!fresh) return;
  const percent = rail.querySelector('.munified-percent');
  const freshPercent = fresh.querySelector('.munified-percent');
  if (percent && freshPercent) percent.textContent = freshPercent.textContent;
  fresh.querySelectorAll('a.munified-row').forEach((row) => {
    const old = rail.querySelector(`a.munified-row[href="${row.getAttribute('href')}"]`);
    if (!old) return;
    old.className = row.className;
    ['aria-disabled', 'data-mnav-locked-reason', 'data-mnav-locked-target'].forEach((name) => {
      if (row.hasAttribute(name)) old.setAttribute(name, row.getAttribute(name)); else old.removeAttribute(name);
    });
    old.innerHTML = row.innerHTML;
  });
}

// A reading or the check changed: the rail and the capstone card follow.
function its12Refresh() {
  its12RefreshRail();
  const card = document.getElementById('its12-capstone');
  if (card && its12User) card.outerHTML = its12Capstone();
}

// Redraws the check in place. focusId: the feedback element to move focus to.
function its12RenderCheck(focusId) {
  const el = document.querySelector('.its12-shell [data-its12-check]');
  if (el) el.outerHTML = its12Check();
  if (focusId) {
    const target = document.getElementById(focusId);
    if (target && typeof target.focus === 'function') target.focus({ preventScroll: true });
  }
  its12Refresh();
}

/* -------------------------------------------------------------- Actions */

// One pick on one question. The check is complete, and saved as such
// (complete and its time only), the first time a full pass of first picks
// passes.
function its12Answer(index, choice) {
  const question = ITS12_CHECK.questions[index];
  if (!question || !(choice >= 0 && choice < question.choices.length)) return;
  const picks = its12CheckPicks[index] || [];
  if (picks.includes(question.answer) || picks.includes(choice)) return;
  its12CheckPicks[index] = picks.concat(choice);
  if (its12CheckAnswers[index] === undefined) its12CheckAnswers[index] = choice;
  if (its12State && its12Ready() && its12State.readinessCheckCompleted !== true) its12SaveCheckDone();
  its12RenderCheck(`its12-readiness-q${index}-feedback`);
}

// Ticks the check and saves it. While the save is on its way the check doesn't
// count as complete (its12CheckSaving), so the capstone card can't open from a
// tick the account hasn't kept. Only an explicit false from the save takes the
// tick off again (an unknown result leaves it), and only if the same student
// still has the same completion (matched by its time, because a render
// reloads its12State).
function its12SaveCheckDone() {
  const userId = its12User && its12User.userId;
  const at = new Date().toISOString();
  its12State.readinessCheckCompleted = true;
  its12State.readinessCheckCompletedAt = at;
  its12CheckSaveFailed = false;
  its12CheckSaving = true;
  its12Save((ok) => {
    its12CheckSaving = false;
    const state = its12State;
    if (ok !== false || !state || !its12User || its12User.userId !== userId || state.readinessCheckCompletedAt !== at) {
      // The save settled (or it is no longer this student's): redraw so the
      // card and Start again reflect it.
      // Keep keyboard focus where it was: the redraw replaces the whole check.
      if (its12User && its12User.userId === userId) {
        const active = document.activeElement;
        const id = active && active.id ? active.id : '';
        const inCheck = Boolean(active && active.closest && active.closest('.its12-shell [data-its12-check]'));
        its12RenderCheck(id);
        const now = document.activeElement;
        const lost = !now || now === document.body || (typeof document.contains === 'function' && !document.contains(now));
        if (inCheck && lost) its12FocusCheckStatus();
      }
      return;
    }
    state.readinessCheckCompleted = false;
    state.readinessCheckCompletedAt = null;
    its12CheckSaveFailed = true;
    its12Save();
    // Keep focus where it was, unless it was on a button this render removes.
    const active = document.activeElement;
    const footer = document.querySelector('.its12-shell [data-its12-check-footer]');
    const focusInFooter = Boolean(footer && active && footer.contains && footer.contains(active));
    its12RenderCheck();
    const focusRemoved = Boolean(active && active !== document.body && typeof document.contains === 'function' && !document.contains(active));
    if (focusInFooter || focusRemoved) its12FocusCheckStatus();
  });
}

function its12FocusCheckStatus() {
  const status = document.querySelector('.its12-shell [data-its12-check-footer] .its01-check-status');
  if (status && typeof status.focus === 'function') status.focus({ preventScroll: true });
}

// Try again: the answers are still in page memory, so save the pass again.
function its12RetryCheckSave() {
  if (!its12CheckSaveFailed || !its12State || !its12Ready()) return;
  its12SaveCheckDone();
  its12RenderCheck();
  its12FocusCheckStatus();
}

// Start again: a new attempt, so the choices come back in a new order.
function its12ResetCheck() {
  if (its12CheckSaving) return;
  its12CheckAnswers = {};
  its12CheckPicks = {};
  its12CheckSaveFailed = false;
  its12CheckAttempt += 1;
  its12RenderCheck();
  const first = document.querySelector('.its12-shell [data-its12-check] [data-its12-answer]');
  if (first && typeof first.focus === 'function') first.focus({ preventScroll: true });
}

function wireItsModuleTwelve() {
  const shell = document.querySelector('.its12-shell');
  if (!shell || !its12State) return;
  shell.addEventListener('click', (event) => {
    const answer = event.target.closest('[data-its12-answer]');
    if (answer) {
      if (!answer.disabled) its12Answer(Number(answer.dataset.q), Number(answer.dataset.choice));
      return;
    }
    if (event.target.closest('[data-its12-check-reset]')) { its12ResetCheck(); return; }
    if (event.target.closest('[data-its12-check-retry]')) its12RetryCheckSave();
  });
}

// A Prove It message changed the attempt: show it if this page is open.
function its12ProveChanged() {
  if (document.querySelector('.its12-shell')) render();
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

registerModuleLab({ program: 'it-support', moduleNumber: 12, moduleKey: 'its-12', view: viewItsModuleTwelve, wire: wireItsModuleTwelve, onMessage: its12OnMessage });
