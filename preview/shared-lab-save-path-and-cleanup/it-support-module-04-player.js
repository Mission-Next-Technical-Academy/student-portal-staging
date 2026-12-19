/* Module 9 (key its-04): the Learn It player's data for Lessons 9.1 to 9.5 (2026-12-17).
 *
 * The shared engine (it-support-learn-engine.js) draws the player: one page
 * at a time, each ending in one to three ungraded questions. Reading text is
 * never copied here: a page lists the positions of its blocks within its
 * reading (the blocks after that reading's "Reading N" heading in
 * ITS04_LESSONS). `title` is the page's title. `parts` adds Module 9's own
 * interactive parts below: `swap` replaces a block, `after` follows one. They
 * draw with the engine's shared parts (its04Kit). Every part shows all of the
 * text it covers, word for word, on the page or after clicks.
 *
 * Prove It safety: no question or part here teaches static addresses, DHCP
 * Enabled: No, Edit IP settings or a guest Wi-Fi fallback, and none names the
 * cause of the Prove It ticket. That reading text shows as written, with no
 * practice on it.
 *
 * Saved to the account: only the reading's done date (itsReadingSet), once every
 * question is right. An unfinished reading's page and picks are also kept in
 * this browser (Sign Out clears them); interactive state is page memory only.
 * The "Name it" card sort is the one exception: it keeps its own saved state. */

// One question from plan lines: each line starts with ✓ (the right choice) or
// ✗, then the choice, then " — " and its feedback.
function its04Q(q, ...lines) {
  const options = lines.map((line) => line.slice(2).split(' — '));
  // Exactly one ✓, or no answer (-1): the player test fails on it.
  const right = lines.filter((line) => line.startsWith('✓')).length === 1;
  return { q, answer: right ? lines.findIndex((line) => line.startsWith('✓')) : -1, options };
}

// A page's checks: the first is `check`, any others are `more`.
function its04Checks(first, ...more) {
  return more.length ? { check: first, more } : { check: first };
}

const ITS04_PLAYER = {
  1: [
    {
      title: 'The Path to the Router', at: [0, 1, 2, 3, 4], swap: { 1: 'pipeline', 2: 'shown' },
      ...its04Checks(its04Q('What can a managed switch do that an unmanaged one cannot?',
        '✗ Send traffic out to the internet — Connecting networks is a different device’s job.',
        '✓ Have its ports set up one by one — A managed switch can be configured port by port.',
        '✗ Add Wi-Fi to the wired network — A switch works with cables; another device adds Wi-Fi.')),
    },
    {
      title: 'Power, Wi-Fi and the Router', at: [5, 6, 7], swap: { 5: 'power', 6: 'shown', 7: 'shown' },
      ...its04Checks(its04Q('Laptops in one meeting room lose Wi-Fi, but wired PCs in the same room still work. Which device do you suspect?',
        '✓ The access point that serves the room — It is the device that adds Wi-Fi to the wired network, so wired PCs don’t depend on it.',
        '✗ The router that leads to the internet — Wired PCs would lose their way out too.',
        '✗ The network port on each of the laptops — Wi-Fi does not use the cable port, and several laptops failed together.')),
    },
    {
      title: 'How the Internet Arrives, and Network Sizes', at: [8, 9, 10, 11, 12, 13], swap: { 12: 'sizes', 13: 'shown' },
      ...its04Checks(its04Q('The fiber circuit fails and the office runs on its backup. What should you keep in mind?',
        '✗ The backup needs a satellite dish — A dish belongs to a different connection type from Northstar’s backup.',
        '✗ The backup runs over the phone line — The phone line carries DSL, which is not Northstar’s backup.',
        '✓ The backup has a monthly data cap — Northstar’s backup is cellular, so heavy use can run out of data.'),
      its04Q('Which network type covers two offices in different countries?',
        '✗ A LAN — That size stays inside one building.',
        '✓ A WAN — It connects sites that are far apart.',
        '✗ A PAN — That size surrounds one person.')),
    },
    {
      title: 'Cables and Their Connectors', at: [14, 15, 16, 17, 18],
      ...its04Checks(its04Q('A cable will run through the space above ceiling tiles where air moves. Which kind is required?',
        '✓ Plenum-rated cable — That jacket is made for air spaces above ceilings.',
        '✗ Direct-burial cable — That kind is made to go underground.',
        '✗ Shielded cable — Shielding deals with electrical noise, not with where the air moves.')),
    },
    {
      title: 'Who Does the Physical Work', at: [19, 20, 21],
      ...its04Checks(its04Q('A ticket needs a new wall jack wired in. Who does that work?',
        '✗ The Service Desk — Your side ends at the PC, its cable, the jack you plug into and its settings.',
        '✗ The user’s manager — A manager can approve a request but does not wire jacks.',
        '✓ Network Operations — Physical cable and jack work is theirs.')),
    },
    {
      title: 'The Boxes on the Way Out', at: [22], swap: { 22: 'boxes' },
      ...its04Checks(its04Q('A PC is plugged into a new wall jack that was never patched. What will you find?',
        '✓ A port with no link — Nothing connects that jack to a switch.',
        '✗ A link that runs slowly — A slow link still needs a path to a switch.',
        '✗ A link with no websites — A link needs the jack to reach a switch first.')),
    },
    {
      title: 'Cables and Connectors at a Glance', at: [23], swap: { 23: 'cables' },
      ...its04Checks(its04Q('Ottoline says her new laptop has a USB-C port, so a monitor will work from it. What do you say?',
        '✓ Check first: not every such port carries video — The port’s shape alone does not promise a picture.',
        '✗ Yes, because every USB-C port carries video — The table warns against assuming this.',
        '✗ No, because a monitor needs a DB9 plug — DB9 is a serial connector for old equipment.')),
    },
    {
      title: 'Tools You’ll Hear About', at: [24], swap: { 24: 'tools' },
      ...its04Checks(its04Q('Network Operations want to copy the traffic on one cable so Security can study it. Which tool do they use?',
        '✗ A loopback plug — It tests whether a port can send and receive.',
        '✗ A punchdown tool — It presses wires into a panel or jack.',
        '✓ A network tap — It copies traffic off a cable for analysis.')),
    },
    {
      title: 'Connections and Network Types', at: [25, 26],
      ...its04Checks(its04Q('A rural site’s video calls lag badly on a dish connection. Which trait of that connection explains it?',
        '✗ A monthly data cap — A cap limits how much data you get, not how long a reply takes.',
        '✓ High latency — Signals travel to space and back, so replies arrive late.',
        '✗ Shared neighborhood use — That is listed for cable internet, not for a dish.')),
    },
    {
      title: 'The Whole Path, and Name It', at: [27, 28], swap: { 28: 'cardsort' },
      ...its04Checks(its04Q('In the path from the desk, what sits between the wall jack and the switch?',
        '✓ The patch panel — Each jack is wired to a numbered port there, then patched onward.',
        '✗ The router and firewall — Those come after the switch on the way out.',
        '✗ The optical network terminal — It is where the fiber from the provider arrives.')),
    },
  ],
  2: [
    {
      title: 'Four Numbers Every Device Needs', at: [0, 1], swap: { 0: 'numbers', 1: 'shown' },
      ...its04Checks(its04Q('A PC knows its own address. Which number tells it which addresses are local?',
        '✗ The DNS server — It turns names into addresses.',
        '✗ The default gateway — It is where the PC sends traffic that is not local.',
        '✓ The subnet mask — It marks which part of an address is the network.')),
    },
    {
      title: 'Private, Public and IPv6', at: [2, 3, 4, 5],
      ...its04Checks(its04Q('A user reads you an address with letters and colons that starts fe80. What do you do about it?',
        '✗ Release and renew it — Nothing is wrong, so there is nothing to renew.',
        '✓ Nothing: it is a normal IPv6 address — Every adapter has one.',
        '✗ Escalate it as a security issue — A normal address is not a security sign.')),
    },
    {
      title: 'How an Address Arrives', at: [6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
      ...its04Checks(its04Q('A PC shows DHCP Enabled: Yes and an address starting 169.254. What can it reach with that address?',
        '✗ Websites on the internet only — The address cannot get the PC out to any website.',
        '✓ Only other 169.254 devices on the same local network — Windows made the address itself, so nothing past the router answers it.',
        '✗ Servers inside the company only — They sit past the router, and a 169.254 address reaches nothing past the router.')),
    },
    {
      title: 'Read an Address', at: [16, 17],
      ...its04Checks(its04Q('A PC has a valid address and mask but no default gateway. What can’t it do?',
        '✗ Keep its MAC address — The hardware ID does not depend on any IP setting.',
        '✗ Reach devices beside it — Devices in the same network are reached without a router.',
        '✓ Leave its own network — Without a gateway there is no router to send other traffic to.')),
    },
  ],
  3: [
    {
      title: 'The Six Questions', at: [0, 1, 2], swap: { 1: 'steps' },
      ...its04Checks(its04Q('Links and addresses check out, and pinging servers by address works. What does the checklist ask next?',
        '✗ Is there a link? — You have already shown there is one.',
        '✓ Do names work? — Names come after the path.',
        '✗ One person, or many? — That is the first question, asked before any testing.')),
    },
    {
      title: 'Problems That Aren’t “Down”', at: [3, 4], swap: { 4: 'problems' },
      ...its04Checks(its04Q('Replies from a server all arrive, but each one takes a very long time. Which term fits?',
        '✗ Port flapping — That is about a port that will not stay up.',
        '✓ High latency — Latency is the time a reply takes.',
        '✗ Limited connectivity — That is a link with no working address, and here replies arrive.')),
    },
    {
      title: 'Ports, TCP and UDP', at: [5, 6, 7],
      ...its04Checks(its04Q('You need to know if a server’s Remote Desktop service is listening. Which port do you test?',
        '✗ 443 — That port serves secure web.',
        '✗ 53 — That port serves DNS.',
        '✓ 3389 — That is the Remote Desktop port.'),
      its04Q('Why do calls use UDP rather than TCP?',
        '✗ It checks that every packet arrived — Checking and resending is what the other protocol does.',
        '✓ It sends without waiting, so it is faster — Late audio is useless, so speed matters more than checking.',
        '✗ It encrypts the call by itself — Neither protocol name promises encryption.')),
    },
    {
      title: 'Two Rules and Your Fixes', at: [8, 9, 10],
      ...its04Checks(its04Q('A fix seems to need a restart of the floor’s access point. What do you do?',
        '✓ Escalate it to the team that owns it — Restarting shared equipment drops everyone on it.',
        '✗ Restart it during a quiet hour — A quiet hour does not make it yours to restart.',
        '✗ Restart it after warning the user — One user’s agreement does not cover everyone connected.')),
    },
    {
      title: 'The Checklist at a Glance', at: [11, 12],
      ...its04Checks(its04Q('The gateway and a company server answer a ping, but the service port test fails. Where is the fault?',
        '✗ In the wall jack — A dead jack would stop the pings too.',
        '✗ In the PC’s address — A bad address would stop the pings too.',
        '✓ In the server or the app — The network has been shown to work up to the service.')),
    },
    {
      title: 'Read the Output', at: [13, 14], swap: { 13: 'output' },
      ...its04Checks(its04Q('A problem comes and goes, and four pings all look fine. What do you run next?',
        '✗ The same four pings once — Another short run can miss it again.',
        '✓ A ping with -n 20 — A longer run can show a pattern that four replies miss.',
        '✗ A release and renew — That changes the PC before you have seen the problem.'),
      its04Q('A trace shows one hop as three stars, and later hops answer. What does that tell you?',
        '✓ It ignores probes, and traffic passes — Later replies prove the traffic got through.',
        '✗ Traffic stops at that router and goes no further — Nothing after it could answer if that were so.',
        '✗ Your PC has no address — Without one, the trace would not get that far.')),
    },
    {
      title: 'Ports You’ll Meet', at: [15, 16],
      ...its04Checks(its04Q('A mail program reads mail using port 143. Which protocol is that?',
        '✗ SMTP — It sends mail, on a different port.',
        '✗ POP3 — It also reads mail, on a different port.',
        '✓ IMAP — That port belongs to it.')),
    },
    {
      title: 'The Commands', at: [17, 18, 19], swap: { 17: 'commands' },
      ...its04Checks(its04Q('You have just joined a PC to the domain and want its policies now. Which command do you use?',
        '✗ ipconfig /release — That gives the address back.',
        '✓ gpupdate /force — It applies Group Policy right away.',
        '✗ nslookup — That asks the DNS server about a name.')),
    },
  ],
  4: [
    {
      title: 'The Three Bands', at: [0, 1, 2, 3], swap: { 1: 'bands' },
      ...its04Checks(its04Q('A user sits far from the access point, behind two walls. Which band reaches them best?',
        '✓ 2.4 GHz — It reaches furthest, though it is the slowest.',
        '✗ 5 GHz — It is faster but its reach is shorter.',
        '✗ 6 GHz — It is the fastest and has the shortest reach.')),
    },
    {
      title: 'Settings, Standards and Short Range', at: [4, 5, 6],
      ...its04Checks(its04Q('A warehouse wants a scanner to read tags on its stock. Which radio is that?',
        '✗ NFC — That works over a few centimeters, as with tap to pay.',
        '✗ Bluetooth — That links nearby devices such as headsets.',
        '✓ RFID — Tags read by a scanner are its job.')),
    },
    {
      title: 'Northstar’s Two Networks', at: [7, 8, 9],
      ...its04Checks(its04Q('A new hire asks for the Northstar-Corp Wi-Fi password. What do you tell them?',
        '✗ It is on the reception screen — The screen shows the passphrase for visitors, not for this network.',
        '✓ None exists: a certificate signs them in — Company devices prove themselves with a certificate Intune installed.',
        '✗ Their sign-in password, typed once — This network does not ask a person for a password.')),
    },
    {
      title: 'DHCP from the Desk', at: [10, 11, 12], swap: { 10: 'dhcp', 11: 'shown', 12: 'shown' },
      ...its04Checks(its04Q('Everyone in one wing gets no address this morning. What is the right move?',
        '✓ Escalate it as a scope problem — A whole area with no addresses is not a client fault.',
        '✗ Renew each PC in turn — That treats a shared fault one PC at a time.',
        '✗ Set fixed addresses for them — That hides the fault and can cause address clashes.')),
    },
    {
      title: 'DNS from the Desk', at: [13, 14, 15],
      ...its04Checks(its04Q('How long does Windows keep a name it has looked up?',
        '✗ Until the PC next restarts — A restart is not what sets the time.',
        '✓ As long as the record allows — Each record sets its own limit, often an hour.',
        '✗ For as long as the lease lasts — A lease covers the PC’s address, not looked-up names.')),
    },
    {
      title: 'Bands and Standards at a Glance', at: [16, 17], swap: { 16: 'bandGrid' },
      ...its04Checks(its04Q('A new access point lists Wi-Fi 6E. Which extra band can it use compared with plain Wi-Fi 6?',
        '✗ 2.4 GHz — Both versions already use it.',
        '✓ 6 GHz — The E adds that band.',
        '✗ 5 GHz — Both versions already use it.'),
      its04Q('Why might a wider channel be a poor choice in a crowded building?',
        '✓ It overlaps the neighbors more — A wider channel takes more of the shared air.',
        '✗ It reaches far less than a narrow one — Reach depends on the band. Think about the space a wide channel takes up.',
        '✗ It works only with Bluetooth — Channel width is a Wi-Fi setting.')),
    },
    {
      title: 'Networks, Radios and Names', at: [18, 19, 20, 21, 22],
      ...its04Checks(its04Q('A user wants you to change the laptop’s Wi-Fi channel to escape interference. What do you say?',
        '✗ You will set it in Device Manager — The adapter settings there do not pick the channel.',
        '✗ Server & Identity will set it on the laptop — That team looks after servers, not laptop radios.',
        '✓ The access points choose channels, not laptops — Channels and power are set within each country’s rules.')),
    },
  ],
  5: [
    {
      title: 'The VPN', at: [0, 1, 2, 3],
      ...its04Checks(its04Q('While the Northstar VPN Client is connected, which traffic goes through the tunnel?',
        '✗ All of the laptop’s traffic — That is not how Northstar set up its client.',
        '✓ Only company traffic — Home internet use goes out as it always did.',
        '✗ Only email traffic — The tunnel serves more of the company than mail.')),
    },
    {
      title: 'Joining the Domain', at: [4, 5, 6, 7], swap: { 4: 'join', 5: 'shown' },
      ...its04Checks(its04Q('Which account joins a new company laptop to the domain?',
        '✓ The provisioning account from the vault — The vault uses it so nobody types a password.',
        '✗ The new user’s own work account for Northstar — A normal user account is not the one for joins.',
        '✗ Your own technician account at the desk — Personal accounts are never used for this.')),
    },
    {
      title: 'Saying It Plainly', at: [8, 9, 10, 11], swap: { 9: 'voice', 10: 'shown' },
      ...its04Checks(its04Q('You are writing to Perpetua, the user, after a fix. Which of these should you leave out?',
        '✗ What happened, in words she uses — She needs this to understand the fix.',
        '✗ What happens next on your side — She needs this so she is not left waiting.',
        '✓ A finish time you cannot be sure of — Never promise a time you can’t keep.')),
    },
    {
      title: 'When a Join Fails', at: [12, 13], swap: { 12: 'errors' },
      ...its04Checks(its04Q('A colleague at home, with no VPN, tries to join a new laptop to the domain. What will most likely stop it?',
        '✗ The laptop is in the wrong OU — The OU decides which policies arrive, after the laptop can reach the domain.',
        '✗ A computer account limit — That error is about who is joining, not where from.',
        '✓ No domain controller can be found — Home DNS cannot point the laptop to one.')),
    },
  ],
};

/* ---------------------------------------------------- Interactive parts */

// The engine's shared parts and page memory for Module 9.
const its04Kit = () => HdeskLearn.get('its-04').kit;

// A paragraph's sentences, each ending in its full stop. Only for text that
// has no other full stop followed by a space.
const its04Sentences = (paragraph) => paragraph.split('. ').map((part, i, all) => (i < all.length - 1 ? `${part}.` : part));

// Items shown one at a time, in order: each click opens the next whole item.
// label: the part's lead-in line (already text); items: the list items.
function its04Reveal(key, labelHtml, items, nextLabel, noun, listClass) {
  const k = its04Kit();
  const shown = Math.min(items.length, Math.max(1, Number(k.ui(key, '1')) || 1));
  const more = shown < items.length;
  return `<div class="hdl-part"><p class="hdl-part-label">${labelHtml}</p>
      <ol class="hdl-lines ${listClass}">${items.slice(0, shown).map((item) => `<li>${k.text(item)}</li>`).join('')}</ol>
      <p class="hdl-count" data-live="${key}" aria-live="polite">${shown} of ${items.length} ${noun}</p>
      ${more
    ? `<button type="button" class="hdl-continue" data-hdl-set="${key}" data-value="${shown + 1}" data-k="${key}-next">${nextLabel} ${shown + 1}</button>`
    // The button stays, switched off, so keyboard focus is not lost on the last click.
    : `<button type="button" class="hdl-continue" aria-disabled="true" data-k="${key}-next">All ${items.length} shown</button>`}</div>`;
}

// A hub and its spokes: the hub's text shows when the hub is clicked, each
// spoke's item when it is clicked. places: [row, column] for the hub, then each spoke.
function its04Hub(key, heading, hubName, hubText, spokes, places) {
  const k = its04Kit();
  const group = ([name, owns], i) => ({ name, owns, label: '', row: places[i][0], col: places[i][1], hub: i === 0 });
  return k.hub(key, heading, [[hubName, hubText], ...spokes].map(group));
}

const ITS04_PARTS = {
  // Block 1 and 2 of Reading 1 are the NIC's own two sentences and the wall jack's.
  pipeline(blocks) {
    const k = its04Kit();
    const nic = blocks[1].p;
    const [jack, panel] = its04Sentences(blocks[2].p);
    return k.pipeline('pipeline', 'Follow the cable out of the PC. Click each step.', [
      { name: 'Network interface card (NIC)', detail: nic },
      { name: 'Wall jack', detail: jack },
      { name: 'Patch panel', detail: panel },
      { name: 'Switch', detail: panel },
    ]);
  },
  power(blocks) {
    const k = its04Kit();
    const fronts = ['Power over Ethernet (PoE)', 'Access point (AP)', 'Router and firewall'];
    return k.cards('power', fronts.map((name, i) => ({ name, front: '', back: `<p>${k.text(blocks[5 + i].p)}</p>` })), 'Click to read it');
  },
  // Block 12 leads in; block 13's six items climb from the smallest network.
  sizes(blocks) {
    const k = its04Kit();
    return its04Reveal('sizes', k.text(blocks[12].p), blocks[13].ul, 'Climb to size', 'sizes', 'its04-ladder');
  },
  boxes(blocks) {
    return its04Kit().explorer('boxes', blocks[22].table, 'Click each box to see what it does and what you notice at Tier 1.', 'boxes');
  },
  cables(blocks) {
    return its04Kit().explorer('cables', blocks[23].table, 'Click each kind to see its cables, connectors and what to know.', 'kinds');
  },
  tools(blocks) {
    return its04Kit().explorer('tools', blocks[24].table, 'Click each tool to see what it’s for and who uses it.', 'tools');
  },
  // The "Name it" card sort lives in it-support-module-04.js, with its saved state.
  cardsort() {
    return its04CardSort();
  },
  // Reading 2: the four numbers.
  numbers(blocks) {
    return its04Hub('numbers', 'Click the hub, then each number, to read about it.', 'Four numbers', blocks[0].p, [
      ['IP address', blocks[1].ul[0]], ['Subnet mask', blocks[1].ul[1]], ['Default gateway', blocks[1].ul[2]], ['DNS servers', blocks[1].ul[3]],
    ], [[2, 2], [1, 2], [2, 1], [2, 3], [3, 2]]);
  },
  // Reading 3: the six questions open in order.
  steps(blocks) {
    return its04Reveal('steps', 'Try it: open the six questions in order.', blocks[1].ol, 'Open question', 'steps opened', 'its04-steps');
  },
  problems(blocks) {
    const k = its04Kit();
    const fronts = ['Slow speeds', 'Jitter', 'Intermittent', 'Limited connectivity', 'Port flapping', 'Authentication failures'];
    return k.cards('problems', blocks[4].ul.map((item, i) => ({ name: fronts[i], front: '', back: `<p>${k.text(item)}</p>` })), 'Click to see what it means');
  },
  output(blocks) {
    return its04Kit().explorer('output', blocks[13].table, 'Click each result to see what it means.', 'results');
  },
  commands(blocks) {
    return its04Kit().explorer('commands', blocks[17].table, 'Click each command to see what it tells you or does.', 'commands');
  },
  // Reading 4: pick a band to read its line and light its reach ring.
  bands(blocks) {
    const k = its04Kit();
    const names = ['2.4 GHz', '5 GHz', '6 GHz'];
    // An old remembered pick that no longer fits the list is ignored.
    const lit = blocks[1].ul[Number(k.ui('band'))] === undefined ? -1 : Number(k.ui('band'));
    const picked = lit < 0 ? undefined : String(lit);
    const rings = [90, 60, 30].map((r, i) => `<circle class="its04-ring${i === lit ? ' is-lit' : ''}" cx="100" cy="100" r="${r}"/>`).join('');
    return `<div class="hdl-part"><p class="hdl-part-label">Try it: pick a band.</p>
      ${k.toggle('band', names.map((name, i) => [String(i), name]), picked)}
      <svg class="its04-rings" viewBox="0 0 200 200" aria-hidden="true" focusable="false">${rings}</svg>
      <div class="hdl-detail" data-live="band" aria-live="polite">${picked === undefined ? '' : `<p>${k.text(blocks[1].ul[lit])}</p>`}</div></div>`;
  },
  // Blocks 10 to 12: the start, then the two branches.
  dhcp(blocks) {
    const k = its04Kit();
    const [first, rest] = blocks[11].p.split('; ');
    return k.verifyFlow('Read the three paragraphs as a path.', [
      { text: `${blocks[10].p} ${first}.` },
      { title: 'Renew says it can’t contact the DHCP server', text: rest },
      { title: 'A whole area has no addresses', text: blocks[12].p, tone: 'stop' },
    ]);
  },
  // Table 11 as a grid: click any cell to read it with its row and column.
  bandGrid(blocks) {
    const k = its04Kit();
    const table = blocks[16].table;
    const [r, c] = String(k.ui('grid', '')).split('.').map(Number);
    // An old remembered pick that no longer fits the table is ignored.
    const picked = table.rows[r] && table.rows[r][c] !== undefined && c > 0 ? `${r}.${c}` : undefined;
    const detail = picked === undefined ? '<p>Pick a cell to read it here.</p>' : `<p><strong>${k.text(table.rows[r][0])} · ${k.text(table.head[c])}</strong></p><p>${k.text(table.rows[r][c])}</p>`;
    return `<div class="hdl-part"><p class="hdl-part-label">${k.text(table.caption)}. Click any cell to read it.</p>
      <div class="its10-table-wrap" tabindex="0" role="region" aria-label="${esc(table.caption)}"><table class="its10-table hdl-matrix"><thead><tr>${table.head.map((cell) => `<th scope="col">${k.text(cell)}</th>`).join('')}</tr></thead>
      <tbody>${table.rows.map((cells, y) => `<tr><th scope="row">${k.text(cells[0])}</th>${cells.slice(1).map((cell, x) => `<td>${k.button('set', 'grid', `${y}.${x + 1}`, picked === `${y}.${x + 1}`, 'hdl-p its04-cell', k.text(cell))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
      <div class="hdl-detail" data-live="grid" aria-live="polite">${detail}</div></div>`;
  },
  // Reading 5: the three things a join needs.
  join(blocks) {
    const names = ['Corporate network', 'Provisioning account', 'Right OU'];
    return its04Hub('join', 'Click the hub, then each thing a join needs.', 'Joining the domain', blocks[4].p, blocks[5].ul.map((item, i) => [names[i], item]), [[1, 2], [2, 1], [2, 2], [2, 3]]);
  },
  // The same fix, written two ways.
  voice(blocks) {
    const k = its04Kit();
    const which = k.ui('voice', 'tech');
    return `<div class="hdl-part"><p class="hdl-part-label">Try it: one fix, two notes.</p>
      ${k.toggle('voice', [['tech', 'The technician writes'], ['user', 'The user reads']], which)}
      <div class="hdl-detail" data-live="voice" aria-live="polite"><p>${k.text(blocks[which === 'tech' ? 9 : 10].p)}</p></div></div>`;
  },
  errors(blocks) {
    return its04Kit().explorer('errors', blocks[12].table, 'Click each error to see the usual cause and what to do.', 'errors');
  },
  // A block another part on its page already shows.
  shown() {
    return '';
  },
};
