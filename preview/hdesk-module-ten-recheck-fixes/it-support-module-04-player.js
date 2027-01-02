/* Module 9 (key its-04): the Learn It player's data for Lessons 9.1 to 9.5 (2026-12-17)
 * and 9.6 to 9.9 (2026-12-30).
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
 * Prove It safety: some reading text in Lessons 9.1 to 9.5 is shown as written,
 * with no question or part on it (tests/hdesk-m09-player.test.js holds the
 * rule; keep it that way). Lessons 9.6 to 9.9 (2026-12-30) are separate.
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
        '✗ It reaches far less than a narrow one — A wider channel cuts reach only a little. Think about the space it takes up.',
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
  6: [
    {
      title: 'Copper Cable: How Fast, How Far', at: [0, 1, 2, 3, 4, 5, 6], swap: { 1: 'copper' },
      warm: its04Q('A PC at Northstar shows the address 169.254.33.10. What happened?',
        '✓ It asked DHCP for an address and got no answer — Windows then gave itself one.',
        '✗ Someone typed that address in — Nobody types an address from that range.',
        '✗ It is using a public address — That range never appears on the internet.'),
      ...its04Checks(its04Q('A 70 m run of Cat 6 must carry 10 Gbps. What do you tell the project lead?',
        '✓ It is too long for that speed — At 10 Gbps, this cable is good only to about 55 m.',
        '✗ It will work, because any run under 100 m is fine — The 100 m limit is for its slower speed.',
        '✗ It will work if both ends are T568B — The wire order does not change the distance.'),
      its04Q('One desk always connects at 100 Mbps. Every other desk gets 1 Gbps. Which is the most likely reason?',
        '✗ The desk is on Cat 6a — That cable is far faster than 100 Mbps.',
        '✗ The PC has a static address — An address does not change the link speed.',
        '✓ The desk’s cable is Cat 5 — 100 Mbps is the most it carries.'),
      its04Q('A cable tester shows that one end of a patch cable is T568A and the other is T568B. What kind of cable is it?',
        '✗ Plenum-rated — That describes the jacket, not the wires.',
        '✓ Crossover — The orange and green pairs swap places between the ends.',
        '✗ Direct burial — That describes where it can be laid.')),
    },
    {
      title: 'Fiber, USB and Thunderbolt', at: [7, 8, 9, 10, 11, 12], parts: ['thunderbolt'],
      ...its04Checks(its04Q('A user has a Thunderbolt 2 drive and a new laptop with only USB-C ports. Why won’t the drive’s cable plug in?',
        '✗ The laptop’s driver is out of date — A driver does not change the shape of a plug.',
        '✓ Thunderbolt 2 uses a different connector — It has the Mini DisplayPort shape.',
        '✗ The drive needs more power — The plug has to fit before power matters.'),
      its04Q('What does Thunderbolt 4 give you over Thunderbolt 3?',
        '✓ The same top speed, with more guaranteed — Two 4K screens, for example.',
        '✗ Twice the top speed — Both versions run at 40 Gbps.',
        '✗ A new connector — Both use the same one.'),
      its04Q('How fast is Thunderbolt 1?',
        '✓ 10 Gbps — It is the first and slowest version.',
        '✗ 20 Gbps — That is version 2.',
        '✗ 40 Gbps — Versions 3 and 4 run at that speed.',
        '✗ 80 Gbps — That is version 5.'),
      its04Q('Two offices 8 km apart need a fiber link. Which kind fits?',
        '✗ Multimode — It is made for runs inside or near a building.',
        '✗ Coaxial — That is copper, not fiber.',
        '✓ Single-mode — One path of light carries for many kilometers.')),
    },
    {
      title: 'Wi-Fi by Letter, and Power Down the Cable', at: [13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24], parts: ['poe'],
      ...its04Checks(its04Q('A warehouse scanner is 802.11g. Which network can it join?',
        '✗ One that uses only 5 GHz — The scanner has no radio for that band.',
        '✓ One that uses 2.4 GHz — That is the only band it has.',
        '✗ One that uses only 6 GHz — Only the newest devices use that band.'),
      its04Q('A new camera needs 25 W. It stays dark on an 802.3af switch. Why?',
        '✗ The camera needs its own IP address first — It has no power, so it cannot ask for one.',
        '✗ The cable is too short — A short cable loses less power, not more.',
        '✓ That switch port gives at most 15.4 W — The camera needs a stronger standard.'),
      its04Q('Which pair of standards has the same top speed on different bands?',
        '✓ 802.11a and 802.11g — Both reach 54 Mbps.',
        '✗ 802.11b and 802.11g — These two share a band.',
        '✗ 802.11n and 802.11ac — Their top speeds are far apart.')),
    },
    {
      title: 'Test Yourself First, Then the Network', at: [25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36], swap: { 34: 'symptoms', 35: 'shown', 36: 'shown' },
      ...its04Checks(its04Q('`ping 127.0.0.1` gets four replies. `ping 10.20.10.1` times out. What do you know?',
        '✗ The cable is good — That first test never uses the cable.',
        '✓ The PC’s own TCP/IP works, so look at the link next — The first ping stayed inside the PC.',
        '✗ The internet circuit is down — Nothing here tested the internet.'),
      its04Q('A user reads mail on a phone and a laptop, and both show the same inbox. Which protocol fits?',
        '✗ POP3 — It downloads mail to one device.',
        '✗ SMTP — It sends mail.',
        '✓ IMAP — The mail stays on the server.'),
      its04Q('A wired PC loses its connection for a second, many times an hour. In Settings, the link shows Connected, then unplugged, then Connected. Which symptom is it?',
        '✓ Port flapping — The port keeps going up and down.',
        '✗ High latency — Then the link would stay up and replies would be slow.',
        '✗ Authentication failure — Then it would refuse the connection from the start.')),
    },
  ],
  7: [
    {
      title: 'Domain or Workgroup, and What Is Shared', at: [0, 1, 2, 3, 4, 5, 6, 7], parts: ['whose'],
      warm: its04Q('You want to know whether a PC’s own TCP/IP works before you look at any cable. What do you ping?',
        '✗ The default gateway — That one needs a working cable or Wi-Fi.',
        '✓ 127.0.0.1 — The reply never leaves the PC.',
        '✗ A public website — That one tests the whole path.'),
      ...its04Checks(its04Q('A mapped drive works today and is missing every morning. What was most likely left out?',
        '✗ The server’s IP address — The path uses the server’s name, and it works today.',
        '✓ Reconnect at Sign-In — Without it, the drive lasts only until sign-out.',
        '✗ A workgroup name — The drive already opens, so the PC is on the right network.'),
      its04Q('What do you type in File Explorer to list the printers a print server shares?',
        '✓ `\\\\NS-PRINT01` — The server’s name alone shows what it shares.',
        '✗ `C:\\NS-PRINT01` — That looks on this PC’s own drive.',
        '✗ `ping NS-PRINT01` — That tests whether the server answers. It lists nothing.'),
      its04Q('Four PCs in a small shop have no server. Each has its own user accounts. What is this?',
        '✗ A domain — That needs a server that checks every sign-in.',
        '✗ A screened subnet — That is a part of a network for public servers.',
        '✓ A workgroup — Each PC looks after its own accounts and shares.')),
    },
    {
      title: 'The Four Numbers, Set by Hand or Automatically', at: [8, 9, 10, 11, 12, 13, 14], swap: { 9: 'settings' },
      ...its04Checks(its04Q('A PC opens every website. No company name works. DHCP Enabled says Yes. Which line do you read next?',
        '✓ DNS Servers — Someone may have typed a public one.',
        '✗ Physical Address — That is the network card’s own number.',
        '✗ Lease Expires — A lease that ran out would stop websites too.'),
      its04Q('A laptop and a label printer are joined by one cable, with nothing else on it. How do you set the laptop’s adapter?',
        '✗ Automatic (DHCP) — Nothing on that cable hands out addresses.',
        '✗ Static, with the office gateway — That could pull other traffic onto the wrong cable.',
        '✓ Static, with the gateway left blank — There is nothing beyond that cable.'),
      its04Q('A PC reaches the PC beside it but nothing outside its own network. Its address and mask are right. Which setting is the suspect?',
        '✗ The computer name — A name does not block traffic.',
        '✓ The default gateway — It is the way out of the local network.',
        '✗ The Wi-Fi channel — The connection itself is working.')),
    },
    {
      title: 'Four Ways to Connect, and the Metered Switch', at: [15, 16, 17, 18, 19, 20, 21, 22], parts: ['metered'],
      ...its04Checks(its04Q('A laptop on office Wi-Fi shows “Updates paused: metered connection”. What do you check?',
        '✗ The laptop’s SIM card — It is on Wi-Fi, not cellular.',
        '✓ The Metered connection switch on that Wi-Fi network — Someone turned it on.',
        '✗ The access point’s channel — A channel does not pause updates.'),
      its04Q('A user’s VPN will not connect from a café. What do you check first?',
        '✓ That the café’s Wi-Fi has internet — A VPN runs on top of another connection.',
        '✗ That her PC is in a workgroup — That is about sign-ins, not the tunnel.',
        '✗ That Windows is up to date — One missing update rarely stops a connection.'),
      its04Q('A laptop’s Settings has no Cellular page. What does that tell you?',
        '✗ The data plan ran out — The page would still be there.',
        '✗ Airplane mode is on — The page would still be there, switched off.',
        '✓ The laptop has no cellular hardware — The page shows only when it does.')),
    },
    {
      title: 'Trust: Network Profile, Firewall and Proxy', at: [23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33], parts: ['proxy'],
      ...its04Checks(its04Q('Calista connects at a partner’s building. Many visitors share that Wi-Fi. Which profile?',
        '✗ Private — That lets the others find her laptop.',
        '✗ Domain — Windows picks that one, and only on the company network.',
        '✓ Public — It hides her laptop from the other visitors.'),
      its04Q('Back from a trade show, every website fails and the file server opens. What is the first setting to read?',
        '✓ Proxy — The venue’s proxy may still be on.',
        '✗ Subnet mask — A wrong mask would hurt the file server too.',
        '✗ Mapped drives — They have nothing to do with websites.'),
      its04Q('A label app needs connections from one scanner at a small office. It is ticked for Private and Public. What do you change?',
        '✗ Turn the firewall off — That removes the protection for every app.',
        '✓ Untick Public — The app keeps only the permission it needs.',
        '✗ Tick Domain too — Nothing says it is needed there.')),
    },
  ],
  8: [
    {
      title: 'WPA2, WPA3, TKIP and AES', at: [0, 1, 2, 3, 4, 5, 6], parts: ['wifiGrid'],
      warm: its04Q('Signe’s PC worked at her old desk. At her new desk nothing opens, and Settings shows an IP address that somebody typed in. Every Northstar PC should use which setting?',
        '✗ A new static address — It would fail again at the next desk.',
        '✗ No default gateway — Then nothing outside her own network opens.',
        '✓ Automatic (DHCP) — Each network gives the PC an address that fits.'),
      ...its04Checks(its04Q('A small router offers four choices. Every device in the office is new. Which do you pick?',
        '✗ WPA/WPA2 mixed (TKIP) — That keeps a broken lock in use.',
        '✓ WPA3-Personal (AES) — It is the strongest one that needs no server.',
        '✗ Open — Then nothing is scrambled at all.'),
      its04Q('What is the difference between WPA2 and AES?',
        '✓ WPA2 is the rules for the network, and AES is the lock inside it — One uses the other.',
        '✗ They are two names for the same thing — Then WPA3 could not use AES too.',
        '✗ AES is older and weaker — It is the strong one, and still in use.'),
      its04Q('A company Wi-Fi passphrase leaked, and 200 people must type a new one. Which kind of network avoids that?',
        '✗ Personal, with a longer passphrase — A long shared secret can still leak.',
        '✗ Personal, with a hidden name — A hidden name is still one shared passphrase.',
        '✓ Enterprise — Each person has a separate sign-in, so only one is replaced.')),
    },
    {
      title: 'Who Checks the Sign-In', at: [7, 8, 9, 10, 11, 12], after: { 10: 'radius' },
      ...its04Checks(its04Q('At 8:05, nobody in the building can sign in to Northstar-Corp. Northstar-Guest works. What is the best suspect?',
        '✗ Every laptop’s Wi-Fi adapter — They would not all fail in one minute.',
        '✗ The access points’ power — Then the guest network would be down too.',
        '✓ The RADIUS server — Every company sign-in is checked there.'),
      its04Q('Which one controls who may sign in to a switch and which commands they may run?',
        '✓ TACACS+ — It is made for people who manage network equipment.',
        '✗ Kerberos — It opens servers and shares inside a domain.',
        '✗ WPA3 — It protects Wi-Fi.'),
      its04Q('After one sign-in, a user opens three servers and is never asked again. Which one makes that work?',
        '✗ TKIP — That scrambled old Wi-Fi traffic.',
        '✓ Kerberos — It gives a ticket at sign-in that opens each server.',
        '✗ SAE — That is how a device joins WPA3.')),
    },
  ],
  9: [
    {
      title: 'Router Settings', at: [0, 1, 2, 3, 4, 5], parts: ['routerSort'],
      warm: its04Q('A small office has no authentication server. Which kind of WPA3 fits it?',
        '✓ WPA3-Personal — The router checks one shared passphrase itself.',
        '✗ WPA3-Enterprise — That kind sends each sign-in to a server.',
        '✗ WPA3 with TKIP — Those two do not go together.'),
      ...its04Checks(its04Q('You are setting up a new small router. What do you change first?',
        '✗ The Wi-Fi channel — It affects speed, not who controls the box.',
        '✓ The admin password — The default is public knowledge.',
        '✗ The screened subnet — There is nothing to put in it yet.'),
      its04Q('A game on a home PC opened a port on the router by itself. Which feature allowed that?',
        '✗ Content filtering — It blocks sites. It opens nothing.',
        '✗ HTTPS management — It protects the settings page.',
        '✓ UPnP — It lets apps open ports without asking anyone.'),
      its04Q('A small shop runs one web server for customers. Where does it belong?',
        '✓ In a screened subnet — The public reaches it without reaching the office PCs.',
        '✗ On the office network, beside the PCs — A break-in there reaches everything.',
        '✗ On the guest Wi-Fi — Guests come and go, and that network is for browsing.')),
    },
    {
      title: 'Wireless Settings', at: [6, 7, 8, 9, 10], parts: ['factory'],
      ...its04Checks(its04Q('A shop hid its Wi-Fi name and removed the passphrase, “because nobody can see it.” What is wrong?',
        '✗ Nothing, if the name is hard to guess — The name can be read from the air.',
        '✓ Hiding the name does not keep anyone out — Without a passphrase, anyone who finds it can join.',
        '✗ Hidden networks need WPS — That would make it weaker.'),
      its04Q('Visitors need the internet, and the office PCs must stay out of reach. What do you set up?',
        '✓ A guest network — It is kept apart from the office devices.',
        '✗ A longer office passphrase — Visitors would still be on the office network.',
        '✗ Port forwarding — That lets the internet in.'),
      its04Q('Which network name is the best choice?',
        '✗ `NETGATE-R7000` — It gives away the router’s model.',
        '✗ `14OakStreet-Smith` — It says who and where.',
        '✓ `Bluebird-Desk` — It tells a stranger nothing useful.')),
    },
    {
      title: 'Firewall Settings: Which Doors Are Open', at: [11, 12, 13, 14, 15, 16, 17, 18, 19], parts: ['routerOrder'],
      ...its04Checks(its04Q('A router forwards port 3389 to a PC that was replaced last year. What should happen to the rule?',
        '✗ Leave it, because the PC is gone — Another PC may get that address later.',
        '✗ Point it at the new PC — That puts its sign-in page on the internet.',
        '✓ Delete it — Its job is over, and it is an open door.'),
      its04Q('What does forwarding port 443 to 192.168.5.40 do?',
        '✓ Secure web requests from outside reach that one device — The rule names one port and one device.',
        '✗ It blocks secure websites for everyone inside — A forward is about traffic coming in.',
        '✗ It gives every device a public address — They keep sharing one.'),
      its04Q('A remote worker asks you to open a port on her home router “just for today.” What do you do?',
        '✗ Walk her through it — You can’t see what else is on her network.',
        '✓ Explain what it would expose, and set her up with the VPN — She gets her files with no open door.',
        '✗ Ask for the router’s password and do it yourself — Never ask for a password.')),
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

// Pick one situation; its answer shows below. items: [situation, answer].
function its04Picker(key, heading, items) {
  const k = its04Kit();
  const current = k.ui(key);
  const item = items[Number(current)];
  return `<div class="hdl-part"><p class="hdl-part-label">${heading}</p>
      <div class="hdl-finds">${items.map(([label], i) => k.button('set', key, String(i), current === String(i), 'hdl-find', label)).join('')}</div>
      <div class="hdl-detail" data-live="${key}" aria-live="polite">${item ? `<p>${k.text(item[1])}</p>` : ''}</div></div>`;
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
  // Lessons 9.6 to 9.9 (2026-12-30).
  copper(blocks) {
    return its04Kit().rowFinder(blocks, [1], 'copper', 'Which cable does this job need?', [
      ['1 Gbps to a desk 90 m away, lowest cost', 'Cat 5e'],
      ['10 Gbps, 40 m, and the cable is already in the wall', 'Cat 6'],
      ['10 Gbps over 95 m', 'Cat 6a'],
      ['40 Gbps between two racks, 10 m apart', 'Cat 8'],
    ]);
  },
  thunderbolt() {
    const older = 'Versions 1 and 2 share the older connector.';
    const newer = 'Every version from 3 onward uses it.';
    return its04Kit().sorter('thunder', 'Try it: which connector does it use?', [
      ['Thunderbolt 2', 'Mini DisplayPort', older],
      ['Thunderbolt 4', 'USB-C', newer],
      ['Thunderbolt 1', 'Mini DisplayPort', older],
      ['Thunderbolt 5', 'USB-C', newer],
    ], [['Mini DisplayPort', 'Mini DisplayPort'], ['USB-C', 'USB-C']]);
  },
  poe() {
    return its04Picker('poe', 'Pick a device to see the lowest standard that runs it.', [
      ['A desk phone that needs 7 W', 'PoE (802.3af)'],
      ['A turning camera that needs 24 W', 'PoE+ (802.3at)'],
      ['A meeting-room screen bar that needs 50 W', 'PoE++ Type 3 (802.3bt)'],
      ['A display that needs 70 W', 'PoE++ Type 4 (802.3bt)'],
    ]);
  },
  symptoms(blocks) {
    return its04Kit().rowFinder(blocks, [34, 35, 36], 'symptom', 'Which symptom is this?', [
      ['The link light goes off and on by itself', 'Port flapping'],
      ['Replies take 2 ms, then 180 ms, then 4 ms', 'Jitter'],
      ['The address starts with 169.254', 'Limited connectivity'],
      ['Every reply takes 210 ms', 'High latency'],
    ]);
  },
  whose() {
    return its04Kit().sorter('whose', 'Try it: whose is it?', [
      ['One account works at every desk', 'Domain', 'A domain controller checks it.'],
      ['Each PC asks for its own user name and password', 'Workgroup', 'No server checks the sign-in, so each PC does it itself.'],
      ['About shows northstar.example', 'Domain', 'That is the domain’s name.'],
      ['A dentist’s office with four PCs and no server', 'Workgroup', 'Each PC keeps separate accounts.'],
    ], [['Domain', 'Domain'], ['Workgroup', 'Workgroup']]);
  },
  // The settings table, with one ticket for each setting.
  settings(blocks) {
    const table = blocks[9].table;
    const tickets = [
      '“I moved desks and nothing works.”',
      '“I can print to one printer and not the one beside it.”',
      '“The file server opens. No website does.”',
      '“Google opens. The intranet can’t be found.”',
    ];
    return its04Kit().explorer('settings', {
      caption: table.caption,
      head: [...table.head, 'The ticket'],
      rows: table.rows.map((row, i) => [...row, tickets[i]]),
    }, 'Click a setting to see how it fails and one ticket it causes.', 'settings');
  },
  metered() {
    return its04Picker('metered', 'Pick a situation to see what the metered switch should be.', [
      ['Built-in cellular, 10 GB a month', '**On.** Data has a limit.'],
      ['Office Wi-Fi at Northstar', '**Off.** Updates should arrive on time.'],
      ['A phone’s hotspot on a train', '**On.** It uses the phone’s data.'],
      ['Home internet with no limit', '**Off.** Nothing to save.'],
    ]);
  },
  proxy() {
    return its04Kit().verifyFlow('Every website fails. Is it the proxy?', [
      { title: 'Do company shares still open?', text: '**No:** It is not the proxy. Start the checklist at question 2.' },
      { title: 'Yes: Is a manual proxy on?', text: '**No:** Check DNS and the browser.' },
      { title: 'Yes: Does the user know who set it, and why?', text: '**Yes, and it is no longer needed:** Write it down and turn it off.', tone: 'go' },
      { text: '**No:** Stop, and send it to Security Operations.', tone: 'stop' },
    ]);
  },
  // Three kinds of sign-in check; each box opens on a click.
  wifiGrid() {
    const k = its04Kit();
    const columns = ['Who checks', 'What you need to join'];
    const rows = [
      ['WPA2-Personal', ['The router', 'One shared passphrase']],
      ['WPA3-Personal', ['The router', 'One shared passphrase, joined the safer way']],
      ['WPA3-Enterprise', ['An authentication server', 'Your own sign-in or certificate']],
    ];
    const open = k.seen('wpa');
    return `<div class="hdl-part"><p class="hdl-part-label">Compare them. Open each box.</p>
      <div class="its10-table-wrap" tabindex="0" role="region" aria-label="Compare them"><table class="its10-table"><thead><tr><th scope="col">Kind</th>${columns.map((name) => `<th scope="col">${name}</th>`).join('')}</tr></thead>
      <tbody>${rows.map(([kind, cells], r) => `<tr><th scope="row">${kind}</th>${cells.map((cell, c) => {
    const id = `${r}-${c}`;
    const shown = open.includes(id);
    return `<td>${k.button('add', 'wpa', id, shown, 'hdl-find', shown ? k.text(cell) : `Show<span class="its01-sr-only"> ${columns[c]} for ${kind}</span>`, 'aria-expanded')}</td>`;
  }).join('')}</tr>`).join('')}</tbody></table></div>
      <p class="hdl-count" data-live="wpa" aria-live="polite">${open.length} of 6 boxes opened</p></div>`;
  },
  // Follows the four numbered lines: each step shows its own line again.
  radius(blocks) {
    const names = ['Laptop asks', 'Access point passes it on', 'RADIUS server checks', 'Access point opens the door'];
    return its04Kit().pipeline('radius', 'A laptop joins Northstar-Corp. Click each step.', blocks[10].ol.map((detail, i) => ({ name: names[i], detail })));
  },
  routerSort() {
    return its04Kit().sorter('router', 'Try it: turn it on, or turn it off?', [
      ['UPnP', 'Off', 'Apps could open doors without asking.'],
      ['Automatic firmware updates', 'On', 'Holes get closed on time.'],
      ['Remote management from the internet', 'Off', 'Nobody outside should see the sign-in page.'],
      ['HTTPS for the settings page', 'On', 'The admin password travels scrambled.'],
    ], [['On', 'On'], ['Off', 'Off']]);
  },
  factory() {
    const k = its04Kit();
    const which = k.ui('setup', 'factory');
    const lines = which === 'factory'
      ? ['Name `ROUTER-5F20`', 'Security WPA/WPA2 (TKIP)', 'Guest off', 'WPS on']
      : ['Name `Bluebird-Desk`', 'Security WPA3 (AES)', 'Guest on, kept apart', 'WPS off'];
    return `<div class="hdl-part"><p class="hdl-part-label">What does each line tell a stranger in the parking lot?</p>
      ${k.toggle('setup', [['factory', 'Factory settings'], ['after', 'After setup']], which)}
      <div class="hdl-detail" data-live="setup" aria-live="polite"><ul>${lines.map((line) => `<li>${k.text(line)}</li>`).join('')}</ul></div></div>`;
  },
  routerOrder() {
    return its04Kit().order('routerorder', 'Try it: put the setup in order.', [
      'Change the admin password', 'Update the firmware', 'Turn off remote management',
      'Set the Wi-Fi name and WPA3', 'Turn off UPnP', 'Close unused ports',
    ]);
  },
  // A block another part on its page already shows.
  shown() {
    return '';
  },
};
