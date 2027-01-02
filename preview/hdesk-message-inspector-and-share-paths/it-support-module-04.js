/* Module 9 (key its-04) — IT Help Desk & Career Accelerator ('it-support').
 * Fictional org, tickets, and policy text; no real systems are involved.
 *
 * Its own course page, on Module 8's page pattern. This file holds the Learn
 * It content and the code that draws it:
 *   - Four filed lessons shown as nine reading cards (lessons 9.1 to 9.9).
 *     its-04-lesson-01 holds Readings 1, 2 and 6, -02 holds Reading 3, -03
 *     Readings 4 and 8, and -04 Readings 5, 7 and 9, so the cards of one filed
 *     lesson share its minutes. Readings 6 to 9 were added 2026-12-30.
 *   - The "Name it" card sort, inside Reading 1: twelve cards, each put in one
 *     of three boxes. A wrong box says why and the student tries again. No
 *     score.
 *   - Four checks (steps 9.10 to 9.13): the Knowledge Check (six program
 *     questions) and three A+ Checks (twelve questions each). Each has a "why"
 *     line for a right answer and an "if wrong" line for each wrong one. The
 *     engine shuffles the questions and choices per attempt.
 *   - Lab 9.14 (the guided lab, coach hd-m04), Lab 9.15 (the practice tickets)
 *     and the Prove It (step 9.16).
 *   - The flashcard deck (it-support-module-04-cards.js).
 *
 * The shared Help Desk Learn It engine (it-support-learn-engine.js) draws the
 * Module Home, the lesson player, the checks and the Prove It screen. The
 * player pages and interactive parts are in it-support-module-04-player.js.
 *
 * Block types: h (sub-heading), h5 (a smaller heading under it), p, ul, ol,
 * note ({ title, text }), table ({ caption, head, rows }), diagram (a key of
 * ITS04_DIAGRAMS) and cardsort (the card sort). In p, ul, ol, table and check
 * text, **...** is emphasized and `...` is inline code.
 * bin/its-curriculum-check.js reads each filed lesson's title and minutes from
 * this file: the title must match portal/data.js, and the minutes are the
 * filed lesson minutes plus that lesson's share of the lab (the checker's
 * mapping). A lesson entry keeps its title and its minutes on one line, and
 * nothing else here may put a minutes value right after a title.
 */

const ITS04_LESSONS = [
  {
    id: 'its-04-lesson-01', number: '9.1',
    title: 'IP Addressing, Subnets & How Networks Talk', minutes: 120,
    readings: [
      {
        number: 1, icon: 'ri-router-line', heading: 'How a Network Fits Together', time: 'about 12 minutes',
        learn: [
          'Follow the path from a PC to the internet, and say which part is yours and which is Network Operations’',
          'Name the cable, connector and internet connection types you will meet (Table 2 on page 7 and Table 4 on page 9 of this lesson)',
          'Say what each network tool is for (Table 3 on page 8 of this lesson)',
          'Tell a LAN, a WLAN, a WAN and the other network sizes apart (Table 5 on page 9 of this lesson)',
        ],
        blocks: [
          { h: 'Reading 1 · How a Network Fits Together' },
          { p: 'A network is a chain, and a “can’t connect” ticket means one link in the chain is broken. Your job is to find which one, and whose it is.' },
          { p: 'It starts at the PC’s **network interface card (NIC)**, the port the cable plugs into. Every NIC has a **MAC address**, a hardware ID you’ll see as “Physical Address” in `ipconfig /all`.' },
          { p: 'The cable runs to a **wall jack**. Behind the wall, every jack is wired to a numbered port on a **patch panel** in the floor’s network closet, and a short cable patches that port into a **switch**.' },
          { p: 'A switch connects the devices in one network:' },
          { ul: [
            'An **unmanaged** switch just works when you plug it in.',
            'A **managed** switch can be configured port by port, including which VLAN a port is on (Module 7).',
          ] },
          { p: 'Many switches also send power down the cable, called **Power over Ethernet (PoE)**, to run access points, desk phones and cameras; where a switch can’t, a small **PoE injector** does.' },
          { p: 'An **access point (AP)** adds Wi-Fi to the wired network.' },
          { p: 'The **router** connects different networks and sends traffic out to the internet; its address on your network is the **default gateway**. Next to it, a **firewall** allows or blocks traffic by rules.' },
          { p: 'The internet arrives through the provider’s box:' },
          { ul: [
            'A **cable modem** (coax).',
            'A **DSL** modem (the phone line).',
            'An **optical network terminal (ONT)** for fiber.',
          ] },
          { p: 'Northstar’s main circuit is fiber, with a **cellular** (5G) backup that has a monthly data cap.' },
          { p: 'Other connection types you’ll see on the exam are **satellite** (a dish; high latency) and a **WISP** (a fixed antenna aimed at a provider’s tower).' },
          { p: 'Network sizes have names too (Table 5 on page 9 of this lesson):' },
          { ul: [
            'A **PAN** around one person.',
            'A **LAN** in one building.',
            'A **WLAN** over Wi-Fi.',
            'A **MAN** across a city.',
            'A **WAN** between distant sites.',
            'A **SAN**, a separate network just for server storage.',
          ] },
          { p: 'Cables matter at both ends of a ticket. Office network cable is twisted pair with **RJ45** plugs:' },
          { ul: [
            '**Cat 5e** and **Cat 6** carry 1 Gbps to 100 m, and **Cat 6a** carries 10 Gbps to 100 m.',
            '**Shielded (STP)** cable resists electrical noise.',
            '**Direct-burial** cable goes underground.',
            '**Plenum-rated** cable is required in the air space above ceilings.',
          ] },
          { p: 'Other cables have their own connectors:' },
          { ul: [
            '**Fiber** uses light (single-mode for long runs, multimode inside buildings) with **LC**, **SC** or **ST** connectors.',
            '**Coax** uses the screw-on **F-type**.',
            'A phone line uses the smaller **RJ11**.',
          ] },
          { p: 'At the desk you’ll meet USB (2.0, 3.0, USB-C), Thunderbolt, HDMI, DisplayPort, DVI and VGA, which you first saw on the docks and monitors earlier in the course (Table 2 on page 7 of this lesson).' },
          { p: 'Physical work belongs to **Network Operations**. They use:' },
          { ul: [
            'A **cable stripper**, a **crimper** and a **punchdown tool** to build cables and jacks.',
            'A **cable tester** to check every wire.',
            'A **toner probe** to find which cable goes where.',
            'A **loopback plug** to test a port.',
            'A **Wi-Fi analyzer** to see the airwaves.',
            'A **network tap** to copy traffic.',
          ] },
          { p: 'You’ll read their results as evidence and know what each tool is for (Table 3 on page 8 of this lesson). Your side of the chain is the PC, its cable, the jack it plugs into, and its settings.' },
          { table: {
            caption: 'Table 1 · The boxes on the way out',
            head: ['Device', 'What it does', 'What a Tier 1 technician notices'],
            rows: [
              ['Network interface card (NIC)','The port in the PC; its **MAC address** is its hardware ID (`ipconfig /all` › Physical Address)', 'The link light next to the port is on, or it isn’t'],
              ['Wall jack and patch panel','Each jack is wired to a numbered port on a **patch panel** in the floor’s network closet, then patched to a switch', 'A jack that was never patched has no link at all'],
              ['Switch','Connects devices in one network. **Unmanaged**: plug and play. **Managed**: configurable ports, VLANs and port settings', 'A port that keeps going up and down is “port flapping”: Network Operations’'],
              ['PoE (Power over Ethernet)','A **PoE switch** or a **PoE injector** sends power down the network cable (standards 802.3af, at and bt) to access points, desk phones and cameras', 'If a desk phone and its AP both go dark, think power on the switch, not the phone'],
              ['Access point (AP)','Adds Wi-Fi to the wired network', 'One room’s Wi-Fi down for everyone is the AP: Network Operations’'],
              ['Router','Connects different networks and sends traffic out to the internet', 'The **default gateway** in `ipconfig` is the router’s address on your network'],
              ['Firewall','Allows or blocks traffic by rules', '“Works inside, blocked from outside” is usually a firewall rule, never something Tier 1 changes'],
              ['Cable modem · DSL modem · ONT','Where the internet provider’s line comes in: coax (cable), the phone line (DSL), or fiber (an **optical network terminal**)', 'Lights on the provider’s box are the provider’s or Network Operations’'],
            ],
          } },
          { table: {
            caption: 'Table 2 · Cables and connectors',
            head: ['Kind', 'Cables', 'Connectors', 'Know this'],
            rows: [
              ['Network, copper','Twisted pair: **Cat 5e**, **Cat 6**, **Cat 6a**; **UTP** (unshielded) and **STP** (shielded, for noisy places); **direct burial** (outdoor, underground); **plenum-rated** jackets for the air space above ceilings', '**RJ45** (8 pins), wired to **T568A** or **T568B**; same standard at both ends', 'Cat 5e and Cat 6 carry 1 Gbps to 100 m; Cat 6a carries 10 Gbps to 100 m'],
              ['Network, coax','**Coaxial** (RG6)', '**F-type** (screw-on)', 'Cable internet and TV'],
              ['Network, fiber','**Single-mode** (long distance) and **multimode** (inside buildings)', '**LC** (small, square, push-in), **SC** (square, push-pull), **ST** (round, twist-lock)', 'Light, not electricity: immune to electrical interference'],
              ['Phone','Phone line', '**RJ11** (smaller than RJ45, 2–4 wires)', 'DSL uses it'],
              ['In the closet','Cable ends terminated on a **punchdown block**', '', 'Network Operations’ work'],
              ['Peripheral','**USB 2.0** (480 Mbps), **USB 3.0** (5 Gbps), **Thunderbolt** (fast, carries video and power), **serial** (old equipment)', '**USB-C**, **MicroUSB**, **MiniUSB**, **Lightning** (Apple phones), **DB9** (serial)', 'Not every USB-C port carries video'],
              ['Video','**HDMI**, **DisplayPort**, **USB-C**, **DVI**, **VGA** (old, analog)', 'Same names as the cables', 'The docks and monitors you met earlier use these'],
              ['Drives and power','**SATA** (inside the PC), **eSATA** (external)', '**Molex** (an older 4-pin power plug)', 'Inside-the-case work is Desktop Support’s'],
              ['Adapters','USB-C to HDMI, USB to Ethernet, DisplayPort to HDMI', '', 'Ask which ports a laptop really has before ordering one'],
            ],
          } },
          { table: {
            caption: 'Table 3 · Tools you’ll hear about',
            head: ['Tool', 'What it’s for', 'Who uses it at Northstar'],
            rows: [
              ['**Cable stripper**', 'Removes a cable’s outer jacket', 'Network Operations'],
              ['**Crimper**', 'Fixes an RJ45 connector onto a cable’s end', 'Network Operations'],
              ['**Punchdown tool**', 'Presses wires into a patch panel or a wall jack’s back', 'Network Operations'],
              ['**Cable tester**', 'Checks every wire is connected, in the right order', 'Network Operations; the result comes to you as evidence'],
              ['**Toner probe**', 'Finds which cable in the closet goes to which wall jack', 'Network Operations'],
              ['**Loopback plug**', 'Tests that a port or NIC can send and receive', 'Desktop Support'],
              ['**Wi-Fi analyzer**', 'Shows nearby networks, their channels and their signal', 'Network Operations; the Wi-Fi details screen shows you the same facts for one laptop'],
              ['**Network tap**', 'Copies traffic off a cable for analysis', 'Network Operations and Security'],
            ],
          } },
          { table: {
            caption: 'Table 4 · Internet connections',
            head: ['Internet connection', 'What it is', 'Watch for'],
            rows: [
              ['**Fiber**', 'Light through glass to the building', 'Fastest; Northstar’s primary circuit'],
              ['**Cable**', 'Coax from the cable company', 'Fast; shared with the neighborhood'],
              ['**DSL**', 'Over the phone line', 'Slower; speed falls with distance'],
              ['**Cellular** (4G, 5G)', 'The mobile network', 'A backup or a hotspot; often has a **data cap**'],
              ['**Satellite**', 'A dish to a satellite', 'High **latency**: calls lag'],
              ['**WISP** (wireless internet service provider)', 'A fixed outdoor antenna aimed at the provider’s tower', 'Rural sites'],
            ],
          } },
          { table: {
            caption: 'Table 5 · Network types',
            head: ['Network type', 'Size', 'Example at Northstar'],
            rows: [
              ['**PAN** (personal area network)', 'Around one person', 'A Bluetooth headset (Module 8)'],
              ['**LAN** (local area network)', 'One building or site', 'The office’s wired network'],
              ['**WLAN** (wireless LAN)', 'A LAN over Wi-Fi', 'Northstar-Corp and Northstar-Guest'],
              ['**MAN** (metropolitan area network)', 'Across a city', 'Linking two offices in Orlando'],
              ['**WAN** (wide area network)', 'Between sites far apart; the internet is the biggest', 'The office to a remote warehouse'],
              ['**SAN** (storage area network)', 'A separate network just for server storage', 'Behind the file servers; you never touch it'],
            ],
          } },
          { diagram: 'path' },
          { cardsort: true },
        ],
        comingUp: 'You’ll work out why a new starter’s desk has no internet, one checklist question at a time, in the guided lab (Lab 9.14, Part A).',
      },
      {
        number: 2, icon: 'ri-hashtag', heading: 'Addresses', time: 'about 10 minutes',
        learn: [
          'Name the four numbers every device needs: address, mask, gateway and DNS servers',
          'Tell a private address, a public address and an APIPA address apart on sight',
          'Say how DHCP gives a PC its address, and what each part of the `ipconfig /all` output tells you',
        ],
        blocks: [
          { h: 'Reading 2 · Addresses' },
          { p: 'Every device on a network needs four numbers:' },
          { ul: [
            'Its **IP Address** is who it is.',
            'Its **subnet mask** (Northstar’s is 255.255.255.0, written /24) says which part of the address is the network, so the PC knows what’s “local”.',
            'Its **default gateway** is the router it sends everything else to.',
            'Its **DNS servers** turn names into addresses (Northstar’s are 10.20.0.10 and 10.20.0.11).',
          ] },
          { p: 'Most addresses you’ll read are **IPv4**, four numbers from 0 to 255. Companies and homes use **private** addresses, which never appear on the internet:' },
          { ul: [
            '10.x.x.x (Northstar uses 10.20.x.x).',
            '172.16 to 172.31.x.x.',
            '192.168.x.x (most home routers).',
          ] },
          { p: 'The router swaps them for one **public** address on the way out.' },
          { p: 'You’ll also see an **IPv6** address on every adapter, long and written in hex with colons (fe80::…); that’s normal, and you don’t need to do anything with it.' },
          { p: 'Addresses arrive in one of two ways:' },
          { ul: [
            '**Dynamic**: DHCP hands one out and renews it automatically; `ipconfig /all` says **DHCP Enabled: Yes**. Every Northstar PC is dynamic.',
            '**Static**: someone typed the address in; it says **DHCP Enabled: No**. Only servers, printers and network equipment have static addresses here, with one exception in Lesson 9.7: a cable between a laptop and one device.',
          ] },
          { p: 'If DHCP doesn’t answer at all, Windows gives itself an **APIPA** address, 169.254.x.x. It reaches other 169.254 devices on the same local network, nothing past the router.' },
          { p: '**One cause to know by sight: a static address left from another network.** A laptop that was given a fixed address for a home setup or another office keeps it when it comes back.' },
          { p: 'For example, an adapter with 192.168.0.20, gateway 192.168.0.1 and DHCP Enabled: No can’t talk to anything at Northstar, because nothing here uses those addresses.' },
          { p: 'Windows then sends traffic through any other adapter that does work, such as guest Wi-Fi. The user sees “the internet works, but nothing at work does”: guest Wi-Fi reaches websites, but not company names or file shares.' },
          { p: 'In `ipconfig /all`, look at **every** adapter: one will show the stranger’s address and DHCP Enabled: No.' },
          { p: 'The fix is the user’s own adapter, and it’s yours to do:' },
          { ol: [
            'First, **write down every value that’s there** in the ticket’s work note (the user may need it at home).',
            'Next, **tell the user what you’re changing**.',
            'Open Settings › Network & internet › the adapter › **Edit IP Settings** and set it to **Automatic (DHCP)**.',
            'Forget the guest network if it was only a fallback.',
            'Then `ipconfig /renew` and test what was broken.',
          ] },
          { p: 'Changing someone’s settings without writing down the old values is a serious mistake, because they may need them back.' },
          { table: {
            caption: 'Table 6 · Read an address',
            head: ['You see', 'It is', 'What it means'],
            rows: [
              ['`10.20.10.141`', 'A **private** IPv4 address (Northstar uses 10.20.x.x)', 'Inside the company. Private ranges: 10.x.x.x, 172.16–31.x.x, 192.168.x.x'],
              ['`203.0.113.40`', 'A **public** IPv4 address', 'On the internet; Northstar’s router shares one with everyone inside'],
              ['`192.168.0.20` at the office', 'A private address from **another** network, usually a home router', 'It doesn’t belong here; nothing at Northstar will answer it'],
              ['`169.254.33.10`', '**APIPA** (automatic private IP addressing)', 'The PC asked DHCP for an address, got no answer, and gave itself one. It reaches other 169.254 devices on the same local network, nothing past the router'],
              ['`fe80::4a1c:…`', 'An **IPv6** link-local address (128 bits, written in hex)', 'Every adapter has one; it’s normal to see it next to IPv4'],
              ['Subnet mask `255.255.255.0` (also written /24)', 'Which part of the address is the network', 'Devices with the same first three numbers here are “local”'],
              ['Default gateway `10.20.10.1`', 'The router’s address on this network', 'No gateway means the PC can’t leave its own network'],
              ['DHCP Enabled: **Yes**', '**Dynamic**: the address came from DHCP and is renewed automatically', 'What every Northstar PC should show'],
              ['DHCP Enabled: **No**', '**Static**: someone typed the address in', 'Only servers, printers and network gear have static addresses at Northstar, plus Lesson 9.7’s one-cable exception'],
            ],
          } },
          { diagram: 'address' },
        ],
        comingUp: 'You’ll read a PC’s address, mask, gateway and DNS servers on screen, and see what each number is for, in the guided lab (Lab 9.14, Part A).',
      },
      // Lesson 9.6 (2026-12-30): filed with 9.1's lesson key.
      {
        number: 6, icon: 'ri-speed-line', heading: 'Speeds, Distances and Power', time: 'about 15 minutes',
        learn: [
          'Match a cable category to the speed and distance a job needs',
          'Match each Wi-Fi standard to its band and top speed',
          'Choose the PoE standard that gives a device enough power',
          'Test a PC’s own TCP/IP, and name the first move for ten network symptoms',
        ],
        blocks: [
          { h: 'Reading 6 · Speeds, Distances and Power' },
          // Page 1 · Copper Cable
          { p: '“The new desk is slow” can be a cable ticket. The category is printed on the cable’s jacket, so ask the user to read it to you. It tells you the most that cable can do.' },
          { table: {
            caption: 'Copper cable categories',
            head: ['Category', 'Top speed', 'How far', 'When you meet it'],
            rows: [
              ['Cat 5', '100 Mbps', '100 m', 'Old buildings. A desk stuck at 100 Mbps is a clue. Report it'],
              ['Cat 5e', '1 Gbps', '100 m', 'Many offices. The lowest you would buy today'],
              ['Cat 6', '1 Gbps, or 10 Gbps on a short run', '100 m at 1 Gbps. **55 m at 10 Gbps**', 'Newer offices'],
              ['Cat 6a', '10 Gbps', '100 m', 'New builds and Wi-Fi 6 and 7 access points'],
              ['Cat 7', '10 Gbps', '100 m', 'Rare. Every pair is shielded'],
              ['Cat 8', '25 or 40 Gbps', '**30 m**', 'Server rooms. Always shielded'],
            ],
          } },
          { p: 'Two numbers cause most of the mistakes. Copper network cable runs **100 m** at most. And two categories lose distance when they go fast: Cat 6 at 10 Gbps (55 m) and Cat 8 at its top speed (30 m).' },
          { h5: 'The Wire Order Inside the Plug' },
          { p: 'An RJ45 plug holds eight wires in a set order. There are two orders. Both work the same, and both ends of a normal cable must match.' },
          { table: {
            caption: 'The two wire orders',
            head: ['Standard', 'Pins 1 to 8'],
            rows: [
              ['T568A', 'white/green, green, white/orange, blue, white/blue, orange, white/brown, brown'],
              ['T568B', 'white/orange, orange, white/green, blue, white/blue, green, white/brown, brown'],
            ],
          } },
          { p: 'Only the orange and green pairs trade places. Blue and brown never move. If a cable tester shows wires 1 and 3 crossed and 2 and 6 crossed, one end was made with each standard. That is a **crossover** cable. Network Operations makes the cables. You read their test result.' },
          // Page 2 · Fiber, USB and Thunderbolt
          { p: 'A user says, “The new dock works, but my drive is slow on it.” Look at the port before the drive. Two ports can look the same and run at very different speeds.' },
          { table: {
            caption: 'Thunderbolt by version',
            head: ['Version', 'Top speed', 'Connector'],
            rows: [
              ['Thunderbolt 1', '10 Gbps', 'Mini DisplayPort'],
              ['Thunderbolt 2', '20 Gbps', 'Mini DisplayPort'],
              ['Thunderbolt 3', '40 Gbps', 'USB-C'],
              ['Thunderbolt 4', '40 Gbps', 'USB-C'],
              ['Thunderbolt 5', '80 Gbps, and up to 120 Gbps for displays', 'USB-C'],
            ],
          } },
          { p: 'Version 3 is the turning point: the connector changed to USB-C. Version 4 is no faster than 3. It guarantees more, such as two 4K screens. A **lightning bolt** next to the port means Thunderbolt. A USB-C port with no bolt may be plain USB.' },
          { p: 'For comparison, from Lesson 9.1: USB 2.0 runs at 480 Mbps and USB 3.0 at 5 Gbps.' },
          { table: {
            caption: 'Fiber: Two Kinds',
            head: ['Kind', 'Light', 'Use it for'],
            rows: [
              ['Multimode', 'Many paths of light in a wider core', 'Inside a building or between close ones: hundreds of meters'],
              ['Single-mode', 'One path of light in a very thin core', 'Between sites: many kilometers'],
            ],
          } },
          { p: 'Fiber carries light, so electrical noise cannot disturb it. Never look into the end of a fiber cable. The light can harm your eyes, and you may not see it.' },
          // Page 3 · Wi-Fi by Letter, and Power Down the Cable
          { p: '“Our old scanner can’t see the new Wi-Fi.” The scanner is 2.4 GHz only, and the new network is 5 GHz only. The standard tells you which bands a device can use.' },
          { h5: 'Why You Will See Two Names' },
          { p: 'A laptop’s box says “Wi-Fi 6”. The exam says “802.11ax”. They are the same thing: one is the marketing name and one is the engineering name. When the names differ, this course shows the name on your screen first and the exam’s name in an **On the Exam** line.' },
          { h5: 'Wi-Fi standards by letter' },
          { table: {
            caption: 'The Older Ones',
            head: ['Standard', 'Also called', 'Band', 'Top speed (on paper)'],
            rows: [
              ['802.11a', '', '5 GHz', '54 Mbps'],
              ['802.11b', '', '2.4 GHz', '11 Mbps'],
              ['802.11g', '', '2.4 GHz', '54 Mbps'],
              ['802.11n', 'Wi-Fi 4', '2.4 and 5 GHz', '600 Mbps'],
            ],
          } },
          { table: {
            caption: 'What You See Today',
            head: ['Standard', 'Also called', 'Band', 'Top speed (on paper)'],
            rows: [
              ['802.11ac', 'Wi-Fi 5', '5 GHz', '6.9 Gbps'],
              ['802.11ax', 'Wi-Fi 6. With 6 GHz added: Wi-Fi 6E', '2.4 and 5 GHz. 6E adds 6 GHz', '9.6 Gbps'],
              ['802.11be', 'Wi-Fi 7', '2.4, 5 and 6 GHz', '46 Gbps'],
            ],
          } },
          { p: 'Real speeds are much lower than these. A device and an access point must share a **band** to connect. An 802.11a device (5 GHz only) can’t join an access point that uses only 2.4 GHz, such as an 802.11g one.' },
          { p: 'To remember the three oldest: **b** is the slowest at 11. **a** and **g** are both 54, on different bands.' },
          { note: { title: 'On the Exam', text: 'The exam uses the 802.11 letters. Your screen shows both: “Wi-Fi 6 (802.11ax)”.' } },
          { table: {
            caption: 'PoE standards',
            head: ['Name', 'Standard', 'Most power from the switch port', 'Runs'],
            rows: [
              ['PoE', '802.3af', '15.4 W', 'Desk phones, basic access points, fixed cameras'],
              ['PoE+', '802.3at', '30 W', 'Cameras that turn and zoom, video phones, bigger access points'],
              ['PoE++ (Type 3)', '802.3bt', '60 W', 'Video meeting equipment, Wi-Fi 6 and 7 access points'],
              ['PoE++ (Type 4)', '802.3bt', '90 W', 'Screens and laptops'],
            ],
          } },
          { p: 'The device gets a little less than the port sends, because the cable uses some. A newer switch can run an older device. An older switch cannot run a device that needs more than it can give: the device stays dark or keeps restarting.' },
          { note: { title: 'On the Exam', text: 'Some A+ books print 100 W for Type 4. The standard’s makers print 90 W. If a question offers only one of them, choose it.' } },
          // Page 4 · Test Yourself First, Then the Network
          { p: 'Before you blame the network, prove that the PC can talk to itself.' },
          { h5: 'Loopback: 127.0.0.1' },
          { p: 'Every device calls itself **127.0.0.1**, the **loopback address**. In IPv6 it is **::1**. Type `ping 127.0.0.1`. The message goes down into the PC’s own TCP/IP software and comes straight back.' },
          { ul: [
            '**Four replies:** TCP/IP on this PC works. Move on to the link and the gateway (Lesson 9.3).',
            '**No reply:** nothing else will work either. The PC’s network software is damaged. That is a Windows repair, not a cable.',
          ] },
          { p: 'The reply never touches the cable or the switch. So a good loopback ping does **not** prove the cable is good. (A **loopback plug**, from Lesson 9.1, is different: it is a piece of hardware that tests the port itself.)' },
          { p: '**Masks in one line each:** 255.0.0.0 is /8, 255.255.0.0 is /16 and 255.255.255.0 is /24. The more 255s, the smaller the network.' },
          { h5: 'Three Port Pairs People Mix Up' },
          { ul: [
            '**20 and 21:** both are FTP. 21 carries the commands and 20 carries the files.',
            '**110 and 143:** both fetch mail. POP3 (110) downloads it to one device. IMAP (143) leaves it on the server, so a phone and a laptop show the same inbox.',
            '**67 and 68:** both are DHCP. The server listens on 67 and the PC listens on 68.',
          ] },
          { h5: 'Ten symptoms and your first move' },
          { table: {
            caption: 'It Comes and Goes',
            head: ['Symptom', 'What the user says', 'Your first move'],
            rows: [
              ['Intermittent wireless connectivity', '“Wi-Fi drops and comes back”', 'Where are they, and which band? Signal and band in Wi-Fi properties'],
              ['Intermittent internet connectivity', '“The whole internet blinks”', 'One person or many? Inside still works? Then it is the circuit: Network Operations'],
              ['Port flapping', '“Wired, but it cuts out for a second”', 'Watch the link in Settings. Try a known-good jack. Report the port'],
              ['External interference', '“Bad at lunch, by the kitchen”', 'Move to 5 GHz, away from the microwave'],
            ],
          } },
          { table: {
            caption: 'It Is Slow or Uneven',
            head: ['Symptom', 'What the user says', 'Your first move'],
            rows: [
              ['Slow network speeds', '“Everything crawls”', 'One person or many? Then the link speed: 100 Mbps, or 1 Gbps?'],
              ['High latency', '“I click and wait”', '`ping` the gateway, then a public site. Which one is slow?'],
              ['Jitter', '“Voices sound like robots”', '`ping -n 20` to the gateway. Do the times jump?'],
              ['Poor VoIP quality', '“Calls break up, email is fine”', 'The same test. Then wired instead of Wi-Fi'],
            ],
          } },
          { table: {
            caption: 'It Half Works or Refuses',
            head: ['Symptom', 'What the user says', 'Your first move'],
            rows: [
              ['Limited connectivity', '“Connected, but no internet”', '`ipconfig /all`: 169.254, or an address from another network?'],
              ['Authentication failures', '“It won’t take my sign-in”', 'Which network? A certificate network has no password to retype'],
            ],
          } },
        ],
      },
    ],
  },
  {
    id: 'its-04-lesson-02', number: '9.2',
    title: 'Diagnostic Commands: ipconfig, ping, tracert & nslookup', minutes: 120,
    readings: [
      {
        number: 3, icon: 'ri-list-check', heading: 'The Connectivity Checklist', time: 'about 12 minutes',
        learn: [
          'Work any “can’t connect” ticket through the six checklist questions, in order',
          'Say whether a problem is one person’s or many, and what to do in each case',
          'Read the output of `ping`, `tracert`, `nslookup` and `Test-NetConnection` (Table 8 on page 6 of this lesson)',
          'Match the common ports to their services, and say how TCP and UDP differ (Table 9 on page 7 of this lesson)',
        ],
        blocks: [
          { h: 'Reading 3 · The Connectivity Checklist' },
          { p: 'Every “can’t connect” ticket gets the same six questions, in the same order (Table 7 on page 5 of this lesson; KB-0108). Asking them in order stops you guessing, and the answers become your work note.' },
          { ol: [
            '**First: one person, or many?** One person points at their device or its connection. Many people in one place, or on one service, point at something shared, so link the tickets to one parent and escalate the parent quickly with the area, the start time and the evidence (Module 2).',
            '**Then the link**.',
            '**Then the address** (`ipconfig /all`, every adapter).',
            '**Then the path** (`ping` the gateway, a company server, then `tracert` a public site).',
            '**Then names** (`nslookup`).',
            '**Last the service** (`Test-NetConnection <host> -Port <n>`).',
          ] },
          { p: 'Table 8 (on page 6 of this lesson) shows how to read what comes back. One reply on its own proves little; a pattern of replies tells you where the break is.' },
          { p: 'Some network problems aren’t “down” at all. Each of these points the checklist at a different place:' },
          { ul: [
            '**Slow speeds** and **high latency** (replies that take long) make pages crawl.',
            '**Jitter** (replies that arrive unevenly) breaks up voice and video calls, which is why **poor VoIP quality** is often the first complaint.',
            '**Intermittent** Wi-Fi or internet comes and goes; **external interference** (a microwave, a crowded band) is a common Wi-Fi cause.',
            '**Limited connectivity** means a link but no working address.',
            '**Port flapping** is a switch port going up and down.',
            '**Authentication failures** mean the network refused the device or the person.',
          ] },
          { p: '**Ports** say which service you’re talking to (Table 9 on page 7 of this lesson). A server listens on a port for each service: 443 for secure web, 445 for file shares, 53 for DNS, 3389 for Remote Desktop, and so on.' },
          { p: 'That’s why `Test-NetConnection NS-FILE01 -Port 445` is such a good question: if it says True, the network and the file service are both fine, and the problem is somewhere else.' },
          { p: '**TCP** checks that everything arrived (web, mail, files); **UDP** just sends, which is faster (DNS lookups, DHCP, calls).' },
          { p: 'Two rules sit on top of the checklist:' },
          { ul: [
            '**Before you change a setting on a user’s PC, write down what it is now in the ticket’s work note, and tell them what you’re about to do.**',
            '**Never** restart a switch, router, access point or server, or change DHCP or DNS on a server: shared equipment drops everyone on it, and it’s Network Operations’ and Server & Identity’s call.',
          ] },
          { p: 'Your fixes are on the user’s side: a cable, a jack, a fresh address, a cleared cache, one setting, the VPN.' },
          { table: {
            caption: 'Table 7 · The connectivity checklist (KB-0108; in this order, every time)',
            head: ['#', 'Question', 'How to check', 'If it fails, it’s…'],
            rows: [
              ['1', 'One person, or many?', 'Ask; search the queue for the same area or service', 'Many: link them to one parent and escalate (KB-0063, KB-0108)'],
              ['2', 'Is there a link?', 'The NIC’s light; Settings › Network & internet; Wi-Fi details', 'The cable, jack, adapter, Wi-Fi band or the AP'],
              ['3', 'A valid address?', '`ipconfig /all`: every adapter’s IPv4, mask, gateway, DNS servers, DHCP Enabled', '169.254.x.x: DHCP didn’t answer. An address from another network: a static setting left behind'],
              ['4', 'Reach the gateway, then beyond?', '`ping` the gateway; `ping` a company server; `tracert` a public site', 'Local network, then the router, firewall or internet circuit'],
              ['5', 'Do names work?', '`nslookup <name>`; compare with `ping <name>`', 'Works by address, fails by name: DNS (the server, the cache, or the wrong DNS server)'],
              ['6', 'Is the service up?', '`Test-NetConnection <host> -Port <n>`', 'The server or the app, not the network'],
            ],
          } },
          { diagram: 'ladder' },
          { table: {
            caption: 'Table 8 · Read the output',
            head: ['You see', 'It means'],
            rows: [
              ['`Reply from 10.20.10.1: bytes=32 time=2ms`', 'Reachable; “time” is the **latency**'],
              ['`Request timed out.`', 'No reply. The device is down, unreachable, or a firewall drops ping. Not proof on its own'],
              ['`ping <address> -n 20`', 'Sends 20 pings instead of the usual 4. Use it when a problem comes and goes: 4 replies can look fine while 20 show the pattern'],
              ['Times that jump around (2 ms, 95 ms, 4 ms, 180 ms...)', '**Jitter**: the delay keeps changing. On a healthy wired or 5 GHz link, times to the gateway stay steady (about 1-5 ms)'],
              ['Some `Request timed out.` lines mixed with replies', '**Packet loss**: some data never arrived. Even 1-2 lost out of 20 is enough to break up a call'],
              ['`Destination host unreachable.`', 'Your PC has no route there: usually your own network settings'],
              ['`Ping request could not find host intranet.northstar.example.`', 'The name didn’t resolve: DNS. Try the address'],
              ['`nslookup` → `*** dc01.northstar.example can’t find intranet.northstar.example: Non-existent domain`', 'The DNS server you asked doesn’t know that name; you may be asking the wrong server'],
              ['`ping` and `nslookup` give **different addresses** for one name', 'The PC has an old answer cached; `ipconfig /flushdns` clears it'],
              ['`tracert`: a hop shows `* * *`', 'That router doesn’t answer probes; if every hop after it is `* * *` too, traffic dies there'],
              ['`TcpTestSucceeded : True`', 'The service is listening on that port: the network and the server are fine'],
              ['`ipconfig /renew` → `unable to contact your DHCP server`', 'No link, or no DHCP on this network: go back to question 2'],
            ],
          } },
          { note: {
            title: 'Why calls break up but email works',
            text: [
              'A Teams call sends audio in a steady stream of small packets and can’t wait for late ones. If packets arrive at uneven times (jitter) or never arrive (packet loss), the voice stutters, freezes or cuts out.',
              'Email and web pages just retry, so the user notices nothing there.',
              'That’s why "my calls break up, everything else is fine" points you first to the Wi-Fi link: run `ping` to the gateway with `-n 20` and look at how the times change and whether any replies are lost, not just whether it replies.',
            ],
          } },
          { table: {
            caption: 'Table 9 · Ports you’ll meet (TCP unless marked)',
            head: ['Port', 'Service', 'Port', 'Service'],
            rows: [
              ['20–21', 'FTP (file transfer)', '137–139', 'NetBIOS / NetBT (old Windows naming; UDP and TCP)'],
              ['22', 'SSH (secure remote shell)', '143', 'IMAP (reading mail)'],
              ['23', 'Telnet (not encrypted: never use)', '389', 'LDAP (directory lookups)'],
              ['25', 'SMTP (sending mail)', '443', 'HTTPS (secure web)'],
              ['53', 'DNS (UDP for lookups)', '445', 'SMB / CIFS (file shares)'],
              ['67/68', 'DHCP (UDP)', '3389', 'RDP (Remote Desktop)'],
              ['80', 'HTTP (web)', '110', 'POP3 (reading mail)'],
            ],
          } },
          { p: '**TCP** sets up a conversation and checks everything arrived (web, mail, file shares). **UDP** just sends, which is faster but unchecked (DNS lookups, DHCP, voice and video calls).' },
          { table: {
            caption: 'Table 10 · The commands in this module',
            head: ['Typed', 'What it tells you or does'],
            rows: [
              ['`ipconfig`', 'Each adapter’s address, mask and gateway'],
              ['`ipconfig /all`', 'Everything: MAC address, DHCP Enabled, DHCP server, DNS servers, lease times'],
              ['`ipconfig /release` then `ipconfig /renew`', 'Give the address back, then ask DHCP for a fresh one'],
              ['`ipconfig /flushdns`', 'Empty the PC’s DNS cache, so the next lookup asks the server'],
              ['`ping <name or address>`', 'Is it reachable, and how long does the reply take. Add `-n <count>` to send that many pings instead of 4'],
              ['`tracert <name or address>`', 'Every router on the way, one hop per line'],
              ['`nslookup <name>`', 'Ask the DNS server directly what address a name has'],
              ['`Test-NetConnection <host> -Port <n>`', 'Is that service listening (you met it in Module 7)'],
              ['`gpupdate /force`', 'Apply Group Policy now (Module 7), here right after a join'],
            ],
          } },
          { p: 'Optional, earning the same credit as the screen:' },
          { ul: [
            '`Get-NetAdapter` (Settings › Network & internet)',
            '`Get-NetIPConfiguration` (Hardware properties)',
            '`netsh wlan show interfaces` (Wi-Fi properties)',
            '`Resolve-DnsName` (instead of `nslookup`)',
            '`Clear-DnsClientCache` (instead of `ipconfig /flushdns`)',
            '`Get-DnsClientServerAddress` (the DNS servers)',
            '`Set-NetIPInterface -InterfaceAlias <name> -Dhcp Enabled` (Edit IP settings › Automatic)',
            '`Add-Computer` (the join dialog)',
            '`nltest /dsgetdc:northstar.example` (finds a domain controller)',
          ] },
        ],
        comingUp: 'You’ll test the path and the services from a PC in the guided lab (Lab 9.14, Part A). Then you’ll work a ticket where many people have the same slow internet, in the practice tickets (Lab 9.15).',
      },
    ],
  },
  {
    id: 'its-04-lesson-03', number: '9.3',
    title: 'DHCP, DNS & Recognizing APIPA', minutes: 120,
    readings: [
      {
        number: 4, icon: 'ri-wifi-line', heading: 'Wi-Fi, DHCP and DNS from the Desk', time: 'about 10 minutes',
        learn: [
          'Compare the three Wi-Fi bands, and say which one reaches furthest and which is fastest (Table 11 on page 6 of this lesson)',
          'Tell Northstar-Corp from Northstar-Guest, and say who joins each',
          'Release and renew an address, and say when that will not help',
          'Tell when a PC is holding an old DNS answer, and clear it with `ipconfig /flushdns`',
        ],
        blocks: [
          { h: 'Reading 4 · Wi-Fi, DHCP and DNS from the Desk' },
          { p: '**Wi-Fi** uses three bands (Table 11 on page 6 of this lesson):' },
          { ul: [
            '**2.4 GHz** reaches furthest but is slowest, and it has only three channels that don’t overlap (1, 6 and 11), shared with microwaves and Bluetooth.',
            '**5 GHz** is faster with more channels.',
            '**6 GHz** (Wi-Fi 6E and 7) is the fastest and shortest.',
          ] },
          { p: 'Access points choose their channels and channel widths within each country’s rules, so you never set a channel on a laptop.' },
          { p: 'What you can check is which band and channel a laptop is on, its signal, and its link speed, in the network’s **Properties** (Settings › Network & internet › Wi-Fi).' },
          { p: 'The Wi-Fi adapter has settings of its own too, such as **Preferred band**, in Device Manager › Network adapters › the adapter › Properties › **Advanced**; as with any setting, write down what it is before you change it.' },
          { p: 'The standards have two names each: 802.11n is Wi-Fi 4, 802.11ac Wi-Fi 5, 802.11ax Wi-Fi 6, 802.11be Wi-Fi 7.' },
          { p: 'Two shorter-range radios appear on the exam too: **NFC** (a few centimeters: tap to pay, badge readers) and **RFID** (tags read by a scanner: asset tags, warehouse stock).' },
          { p: 'Northstar runs two Wi-Fi networks:' },
          { ul: [
            '**Northstar-Corp** uses **WPA3-Enterprise**: each company laptop and phone proves itself with a certificate Intune installed, so there is no password to share, ever.',
            '**Northstar-Guest** uses WPA2-Personal with a daily passphrase, and reaches the internet only.',
          ] },
          { p: 'Personal phones use Northstar-Guest and the work apps with app protection (Module 8; KB-0093).' },
          { p: '**DHCP from the desk.** Module 7 showed you scopes and leases on the server. From the PC, `ipconfig /all` shows the lease and the DHCP server that gave it.' },
          { p: '`ipconfig /release` gives the address back and `ipconfig /renew` asks for a new one; if renew says it’s “unable to contact your DHCP server”, go back to the link.' },
          { p: 'A whole area with no addresses is a scope problem and an escalation, never a client fix.' },
          { p: '**DNS from the desk.** Windows remembers every name it looks up, for as long as the record allows (often an hour). That memory is the **DNS cache**. `ping` uses it; `nslookup` skips it and asks the DNS server directly.' },
          { p: 'So if `ping intranet` and `nslookup intranet` give **different addresses**, the PC is holding an old answer, usually because something moved, and `ipconfig /flushdns` empties the cache.' },
          { p: 'If `nslookup` says **Non-existent domain**, look at which server it asked: a home router or guest Wi-Fi can’t answer for company names.' },
          { table: {
            caption: 'Table 11 · Wi-Fi at Northstar: the three bands',
            head: ['', '2.4 GHz', '5 GHz', '6 GHz (Wi-Fi 6E and 7)'],
            rows: [
              ['Range', 'Longest, through walls', 'Shorter', 'Shortest'],
              ['Speed', 'Slowest', 'Fast', 'Fastest'],
              ['Crowding', 'Only three channels that don’t overlap (1, 6, 11); microwaves and Bluetooth share it', 'Many channels', 'Many channels, few devices yet'],
              ['Channel width', '20 MHz (40 MHz is allowed, but it crowds the band)', '20 to 160 MHz: wider is faster, but overlaps neighbors more', 'Up to 320 MHz'],
            ],
          } },
          { table: {
            caption: 'Table 12 · Wi-Fi at Northstar: the standards',
            head: ['Standard', 'Also called', 'Bands'],
            rows: [
              ['802.11n', 'Wi-Fi 4', '2.4 and 5 GHz'],
              ['802.11ac', 'Wi-Fi 5', '5 GHz'],
              ['802.11ax', 'Wi-Fi 6 / 6E', '2.4 and 5 GHz; 6E adds 6 GHz'],
              ['802.11be', 'Wi-Fi 7', '2.4, 5 and 6 GHz'],
            ],
          } },
          { table: {
            caption: 'Table 13 · Wi-Fi at Northstar: the two networks',
            head: ['Network', 'Security', 'Who joins', 'How'],
            rows: [
              ['**Northstar-Corp**', 'WPA3-Enterprise (802.1X)', 'Company laptops and company phones only', 'A certificate installed by Intune; there is no password to give'],
              ['**Northstar-Guest**', 'WPA2-Personal', 'Visitors and personal phones', 'The day’s passphrase on the reception screen; internet only, no company names or shares'],
            ],
          } },
          { p: 'Short-range radios:' },
          { ul: [
            '**Bluetooth** (about 10 m: headsets)',
            '**NFC** (a few centimeters: tap to pay, badge readers)',
            '**RFID** (tags read by a scanner: asset tags, warehouse stock)',
          ] },
          { p: 'Channels and power are set by regulation in each country, which is why the access points, not the laptops, choose them.' },
          { diagram: 'names' },
        ],
        comingUp: 'You’ll find out why one laptop can’t open the intranet when the person beside it can, in the guided lab (Lab 9.14, Part B).',
      },
      // Lesson 9.8 (2026-12-30): filed with 9.3's lesson key.
      {
        number: 8, icon: 'ri-shield-keyhole-line', heading: 'Wireless Security', time: 'about 8 minutes',
        learn: [
          'Compare WPA2 and WPA3, and say what TKIP and AES do inside them',
          'Tell Personal from Enterprise',
          'Match RADIUS, TACACS+, Kerberos and multifactor to the job each one does',
        ],
        blocks: [
          { h: 'Reading 8 · Wireless Security' },
          // Page 1 · WPA2, WPA3, TKIP and AES
          { p: 'Wi-Fi goes through walls, so anyone nearby can record it. Encryption is what makes the recording useless. When a laptop refuses to join a network, the security type is often why.' },
          { p: 'Two things are easy to mix up. **WPA2 and WPA3** are the rules for joining and protecting a network. **TKIP and AES** are the locks inside: they scramble the data.' },
          { table: {
            caption: 'Protocols and encryption',
            head: ['Term', 'What it is', 'What to do with it'],
            rows: [
              ['TKIP', 'The old lock, made in 2003 as a quick patch for even older gear', 'Broken and retired. If a router offers it, don’t choose it'],
              ['AES', 'The strong lock. A government-grade standard', 'Choose it. WPA2 and WPA3 both use it'],
              ['WPA2', 'The long-time standard, with AES', 'Fine when a device can’t do WPA3. A weak passphrase can be guessed by someone who records you joining'],
              ['WPA3', 'The newest, with AES and a safer way to join, called **SAE**', 'Best choice. Recording the join doesn’t let anyone guess the passphrase later'],
            ],
          } },
          { h5: 'Personal or Enterprise' },
          { ul: [
            '**Personal:** one passphrase for everybody. The router checks it. If it leaks, everyone needs a new one. Fits a home or a small office.',
            '**Enterprise:** each person or device proves who it is, and a server checks. Fits a company. Northstar-Corp works this way, with a certificate.',
          ] },
          { p: 'A router menu may say “WPA2/WPA3” or “mixed”. New devices then use WPA3, and older ones still connect. A menu that says “TKIP” or “WPA/WPA2 mixed” is keeping the broken lock alive for one old device. Replace the device.' },
          { note: { title: 'On the Exam', text: 'You may see **PSK** (pre-shared key). That is the Personal passphrase. You may see **CCMP** beside AES. It is how WPA2 uses AES.' } },
          // Page 2 · Who Checks the Sign-In
          { p: '“Authentication failed” on Wi-Fi means someone said no. Know who that someone is, and you know which team to send it to.' },
          { table: {
            caption: 'Four ways to check',
            head: ['Term', 'Its job', 'Where you meet it'],
            rows: [
              ['RADIUS', 'One central server that says yes or no to people joining the **network**', 'Enterprise Wi-Fi and VPN. The access point asks it for you'],
              ['TACACS+', 'One central server that checks **administrators** who sign in to routers and switches, and what each may do', 'Network Operations’ equipment. Never a user’s ticket'],
              ['Kerberos', 'Active Directory’s own check. You sign in once and get a **ticket** that opens each server', 'Every domain sign-in and file share. It needs the clock to be right (Module 5)'],
              ['Multifactor', 'Two different kinds of proof: something you know, have or are', 'VPN and Microsoft 365. On Wi-Fi: a certificate **and** a sign-in'],
            ],
          } },
          { h5: 'How a Company Laptop Joins Northstar-Corp' },
          { ol: [
            'The laptop asks the access point to join.',
            'The access point does not decide. It passes the laptop’s certificate to the RADIUS server.',
            'The RADIUS server checks it and answers yes or no.',
            'On a yes, the access point lets the laptop in.',
          ] },
          { p: 'So “everyone’s Wi-Fi sign-in fails” can be the server, not the Wi-Fi. That is a P1 or P2 for Network Operations. “One laptop fails” is usually that laptop’s certificate.' },
          { note: { title: 'On the Exam', text: 'RADIUS and TACACS+ are the pair to know apart. RADIUS is for users getting **onto** the network, and it scrambles only the password. TACACS+ came from Cisco, is for people who **manage** the equipment, and scrambles the whole message.' } },
        ],
      },
    ],
  },
  {
    id: 'its-04-lesson-04', number: '9.4',
    title: 'Domain Joining & Explaining Network Issues in Plain Language', minutes: 120,
    readings: [
      {
        number: 5, icon: 'ri-lock-line', heading: 'VPN, Joining the Domain, and Saying It Plainly', time: 'about 10 minutes',
        learn: [
          'Say what a VPN does, and when to check it first',
          'Name the three things a domain join needs, and read the three join errors (Table 14 on page 4 of this lesson)',
          'Write a work note for the next technician and a customer note (Additional comments in ServiceNow) the user can understand',
        ],
        blocks: [
          { h: 'Reading 5 · VPN, Joining the Domain, and Saying It Plainly' },
          { p: '**VPN.** Company names, file shares and the intranet only work inside Northstar’s network. From home, the laptop uses the home router for its address and its DNS, which is fine for websites and useless for company names.' },
          { p: 'A **virtual private network (VPN)** builds an encrypted tunnel from the laptop to Northstar’s VPN gateway (`vpn.northstar.example`) and gives the laptop a company address and company DNS.' },
          { p: 'Northstar’s **Northstar VPN Client** sends only company traffic through the tunnel, so the home internet works as it always did.' },
          { p: 'If someone at home says “email and websites work, but the drive can’t be found”, check the VPN before anything else (KB-0109).' },
          { p: '**Joining the domain.** A new company computer has to be **joined** to `northstar.example` before anyone can sign in with a work account and get Northstar’s policies. A join needs three things (diagram 5 on page 4 of this lesson):' },
          { ul: [
            'The computer on the **corporate network**, so it uses company DNS and can find a domain controller.',
            'The **provisioning account**, which the Service Desk vault uses for you so no one types a password (KB-0097).',
            'The **right OU**, the user’s department under Workstations, so the right policies arrive (Module 7).',
          ] },
          { p: 'After the restart, `gpupdate /force` applies policy straight away, and the computer object shows in Active Directory › Computers.' },
          { p: 'Table 14 (on page 4 of this lesson) shows the three errors you’ll meet. “Could not be contacted” is almost always DNS.' },
          { p: '**Saying it plainly.** Your work note is for the next technician: exact evidence, commands and results. Your customer note (Additional comments in ServiceNow) is for the person. Greet the customer by name, state what happened in plain words, state what they need to do, if anything, and tell them what happens next.' },
          { p: 'The technician writes “DHCP failed; the NIC self-assigned an APIPA address; renewed the lease.”' },
          { p: 'The user reads “Your computer hadn’t picked up its network address, so it couldn’t reach anything. It has one now.”' },
          { p: 'Leave out addresses, acronyms and team jargon, and never promise a time you can’t keep.' },
          { table: {
            caption: 'Table 14 · When a domain join fails',
            head: ['The error says', 'It’s almost always', 'Do this'],
            rows: [
              ['“An Active Directory Domain Controller (AD DC) for the domain "northstar.example" could not be contacted.”', '**DNS**: the PC isn’t using company DNS (guest Wi-Fi, a home network, a typed DNS server)', 'Put it on the corporate network; check `ipconfig /all` shows 10.20.0.10; `nslookup northstar.example` returns the domain controllers'],
              ['“Access is denied.” or “You have exceeded the maximum number of computer accounts…”', '**The account**: by default a normal account can join only 10 computers, and many companies, Northstar included, allow none', 'Use the provisioning account through the vault (KB-0097), never your own or the user’s'],
              ['“The account already exists.”', 'A computer object with that name is already in Active Directory', 'Stop and send it to Desktop Support with the name'],
            ],
          } },
          { diagram: 'inside' },
        ],
        comingUp: 'You’ll join a new starter’s laptop to the domain in the guided lab (Lab 9.14, Part C), and explain a fix in words the user can follow in Part B.',
      },
      // Lessons 9.7 and 9.9 (2026-12-30): filed with 9.4's lesson key.
      {
        number: 7, icon: 'ri-computer-line', heading: 'Windows Networking on a Client', time: 'about 15 minutes',
        learn: [
          'Tell a domain PC from a workgroup PC, and open what others share',
          'Set an adapter’s address and DNS, automatically or by hand',
          'Connect by cable, Wi-Fi, cellular or VPN, and say what a metered connection holds back',
          'Choose a network profile, a firewall exception and a proxy setting',
        ],
        blocks: [
          { h: 'Reading 7 · Windows Networking on a Client' },
          // Page 1 · Domain or Workgroup, and What Is Shared
          { p: '“I can’t see the shared folder” has two different answers. It depends on whether a server or a coworker’s PC is sharing it.' },
          { table: {
            caption: 'Domain joined or workgroup',
            head: ['', 'Domain joined', 'Workgroup'],
            rows: [
              ['Who checks the sign-in', 'A domain controller', 'Each PC checks for itself'],
              ['Accounts', 'One account works on every PC', 'A separate account on each PC'],
              ['Where files live', 'A file server, always on', 'Someone’s PC, only while it is on'],
              ['Fits', 'Northstar, and most companies', 'A home, or an office with a few PCs. Windows allows up to 20 connections to one PC'],
              ['See which one', 'Settings › System › About shows the domain’s name', 'It shows a workgroup, usually named WORKGROUP'],
            ],
          } },
          { h5: 'Network Paths' },
          { p: 'Everything shared has an address called a **network path**: two backslashes, the computer, one backslash, the share. Type it in File Explorer’s address bar and press Enter.' },
          { ul: [
            '`\\\\NS-FILE01\\Operations` opens a folder on the **file server**.',
            '`\\\\NS-PRINT01` lists every **printer** that server shares. Right-click one and choose Connect.',
            '`\\\\NS-FILE01` alone lists the shares you may see. It is a quick test that the server answers.',
          ] },
          { p: 'A **mapped drive** gives a path a letter. In File Explorer, choose **Map Network Drive**. On some PCs it is under the three dots. Pick a letter, type the path and leave **Reconnect at Sign-In** ticked. If it is not ticked, the drive is gone after the next sign-in.' },
          { p: '“The network path was not found” means the PC could not find that computer or share. Check the spelling first. Then check that the PC is on the company network.' },
          { note: { title: 'On the Exam', text: 'The exam writes “File Explorer navigation: network paths”. You may also see the name **UNC path** (Universal Naming Convention). It is the same thing.' } },
          // Page 2 · The Four Numbers, Set by Hand or Automatically
          { p: 'Lesson 9.2 taught you to read the four numbers. Now you set them. Open Settings › Network & internet, choose the connection, and find **IP assignment** and **DNS server assignment**. Each has an **Edit** button.' },
          { table: {
            caption: 'What each setting does, and how it fails',
            head: ['Setting', 'Automatic (DHCP)', 'Typed by hand, it fails like this'],
            rows: [
              ['IP address', 'DHCP picks a free one', 'From another network: nothing answers. Already in use: two PCs fight over it'],
              ['Subnet mask', 'Comes with the address', 'Wrong size: some neighbors look far away, or far things look like neighbors'],
              ['Gateway', 'Comes with the address', 'Wrong or blank: this network works, and everything beyond it fails'],
              ['DNS servers', 'Come with the address', 'A public DNS server: websites work, and company names fail'],
            ],
          } },
          { h5: 'Static or Dynamic?' },
          { p: '**Dynamic** means automatic. Every Northstar PC uses it. **Static** means typed. It fits servers, printers and network equipment, and one more case: two devices joined by one cable, with no DHCP between them. Then you type an address on each side from the same small network and leave the gateway **blank**, because there is nothing beyond.' },
          { p: 'The two settings are separate. A PC can get its address automatically and still have a DNS server someone typed. In `ipconfig /all` it looks healthy at first: DHCP Enabled says **Yes**. Read the **DNS Servers** line too. At Northstar it should say 10.20.0.10 and 10.20.0.11.' },
          { p: 'Before you change a typed value, write it down and find out who typed it and why (KB-0169).' },
          { note: { title: 'On the Exam', text: 'The exam says “static” and “dynamic”. Windows says “Manual” and “Automatic (DHCP)”.' } },
          // Page 3 · Four Ways to Connect, and the Metered Switch
          { p: 'A field rep says, “I’m on my laptop’s own cellular, and my files stopped syncing.” Nothing is broken. Windows is saving her data.' },
          { table: {
            caption: 'Four ways to connect',
            head: ['Way', 'Where it lives in Settings', 'Know this'],
            rows: [
              ['Wired', 'Network & internet › Ethernet', 'The steadiest. A link light shows it works'],
              ['Wireless', 'Network & internet › Wi-Fi', 'Pick the network, then prove who you are: a passphrase or a certificate'],
              ['Cellular (WWAN)', 'Network & internet › Cellular', 'A laptop with a SIM or eSIM. The page appears only if the laptop has the hardware. **Metered by default**'],
              ['VPN', 'Network & internet › VPN, or the company’s app', 'Runs **on top of** one of the other three. No internet, no VPN'],
            ],
          } },
          { h5: 'Metered Connections' },
          { p: 'A **metered connection** is one where data costs money or has a limit. When the switch is on, Windows holds back:' },
          { ul: [
            'Windows Update downloads only priority updates.',
            'OneDrive and other apps may pause syncing.',
            'Store apps may wait to update.',
          ] },
          { p: 'Cellular is metered from the start. Wi-Fi and Ethernet are not, but anyone can switch it on for one network: open that network’s page and turn on **Metered connection**. It stays on until someone turns it off. So a switch set at home, or by mistake, can hold back updates for months. On Wi-Fi the switch belongs to one network. On Ethernet it belongs to the adapter, so a dock set as metered at home is still metered at the office. Turn it off there: the office’s wired network has no data limit. Then open OneDrive and read its status, to see that syncing is no longer paused.' },
          { p: 'When it is on for a real reason, leave it. If one update is urgent, Windows Update › Advanced options has “Download updates over metered connections”.' },
          { note: { title: 'On the Exam', text: 'The exam writes “Wireless wide area network (WWAN)/cellular network”. Windows says **Cellular**.' } },
          // Page 4 · Trust: Network Profile, Firewall and Proxy
          { p: 'When a laptop joins a new network, Windows asks one question in different ways: do you trust the others here?' },
          { table: {
            caption: 'Three network profiles',
            head: ['Profile', 'Use it for', 'What it does'],
            rows: [
              ['Public', 'Hotels, cafés, airports, a partner’s building', 'Hides the laptop. Sharing is off. The safest choice'],
              ['Private', 'Your home, or a small office you control', 'Lets devices find each other and share'],
              ['Domain', 'The company network', 'Windows sets it when it finds a domain controller. You can’t choose it'],
            ],
          } },
          { p: 'If you are not sure, choose **Public**. Change it on the network’s page in Settings.' },
          { h5: 'The Local Firewall' },
          { p: 'Windows Defender Firewall follows the profile. An app can be allowed on Private and blocked on Public. Two words from the exam:' },
          { ul: [
            'An **exception** lets one app through. Allow the app, not a whole port, and only on the profiles it needs.',
            'A **restriction** takes that permission away. If an app that shares files is ticked for Public, untick it.',
          ] },
          { p: 'Find both in Windows Security › Firewall & network protection › **Allowed apps**. The exam may call it Control Panel › Windows Defender Firewall › **Allow an app or feature**. Tier 1 changes only apps on KB-0150’s list. Never turn the firewall off to test (Module 7).' },
          { h5: 'Proxy Settings' },
          { p: 'A **proxy server** fetches web pages for the PC. A company or a venue may use one to filter or log web use. It is under Settings › Network & internet › **Proxy**. A manual proxy has three parts: an **address**, a **port**, and a list of names that **skip** it.' },
          { ul: [
            '**Set where one is needed:** websites load through it.',
            '**Left on after you leave:** every website fails, because that proxy isn’t there. Company shares still open. They do not use it.',
            '**On, and nobody knows why:** stop. It can be malware (Lesson 6.6). Ask before you turn it off (KB-0168).',
          ] },
          { note: { title: 'On the Exam', text: 'The exam says “Local OS firewall settings”. It means the firewall in Windows, not the one at the edge of the network.' } },
        ],
      },
      {
        number: 9, icon: 'ri-home-wifi-line', heading: 'Securing a Small-Office Network', time: 'about 10 minutes',
        learn: [
          'Lock down a small router: its password, its software, its place and who can manage it',
          'Set up its Wi-Fi: name, encryption and a guest network',
          'Say what port forwarding opens, and close what nobody uses',
          'Explain these settings on a call without changing a customer’s router',
        ],
        blocks: [
          { h: 'Reading 9 · Securing a Small-Office Network' },
          // Page 1 · Router Settings
          { p: '**SOHO** means small office/home office: one small box that is router, switch, firewall and access point together. Northstar’s network has separate equipment, and Network Operations runs it. But you will talk to people who work from home, and the exam expects you to know every setting on that box.' },
          { h5: 'Router settings' },
          { table: {
            caption: 'Lock the Router Itself',
            head: ['Setting', 'Do this', 'Why'],
            rows: [
              ['Default passwords', 'Change the admin password first. Change the user name too, if it lets you', 'Every model’s default is listed online'],
              ['Firmware updates', 'Update before you use it, then turn on automatic updates', 'Old firmware has known holes'],
              ['Secure management access', 'Manage it over **HTTPS**, from inside, by cable. Turn **remote management** off', 'Otherwise the sign-in page faces the whole internet'],
              ['Physical placement', 'High and central for good Wi-Fi, and in a locked room or cabinet', 'Anyone who can touch it can reset it'],
            ],
          } },
          { table: {
            caption: 'Control What Passes Through',
            head: ['Setting', 'Do this', 'Why'],
            rows: [
              ['IP filtering', 'Allow or block by IP address', 'A printer has no reason to reach the internet'],
              ['Content filtering', 'Block kinds of sites: malware, gambling, adult', 'Stops some mistakes before they happen'],
              ['UPnP (Universal Plug and Play)', 'Turn it off', 'It lets any device or app open a door in the firewall without asking'],
              ['Screened subnet', 'Put a device the public must reach in its own zone', 'If it is broken into, the rest of the office is still behind a wall'],
            ],
          } },
          { p: 'The **admin password** and the **Wi-Fi passphrase** are two different things. One changes the router’s settings. The other only joins the network. Many people change just one.' },
          { note: { title: 'On the Exam', text: 'Older books and many router menus call a screened subnet a **DMZ**. Look for both names.' } },
          // Page 2 · Wireless Settings
          { p: 'The Wi-Fi page decides who can see the network, who can join it, and what they can reach.' },
          { table: {
            caption: 'Wireless settings',
            head: ['Setting', 'Do this', 'Why'],
            rows: [
              ['Change the SSID', 'Give the network a new name. Leave out your name, address and the router’s model', 'The default name tells strangers which model you have, and so which holes to try'],
              ['Disable SSID broadcast', 'Optional. The name disappears from the list, so people type it in', 'It hides the network from neighbors, not from attackers. It is never the only protection'],
              ['Encryption settings', 'WPA3 with AES. WPA2 with AES if a device needs it. Turn **WPS** off', 'WPS joins a device with a button or a short PIN, and the PIN can be guessed'],
              ['Guest access', 'A second network with its own passphrase, kept apart from the office', 'Visitors get the internet and nothing else'],
            ],
          } },
          { h5: 'Hidden Is Not Safe' },
          { p: 'A hidden network still sends signals, and free tools show its name in seconds. It also makes more tickets: “I can’t see the Wi-Fi.” When a user can’t see a network that a coworker is using, ask if it is hidden. Then add it by hand: Settings › Wi-Fi › **Manage Known Networks** › **Add Network**, or pick **Hidden Network** at the bottom of the list. In the simulator, use **Show Available Networks** › **Add a Hidden Network**.' },
          { note: { title: 'On the Exam', text: '**SSID** (service set identifier) is just the network’s name.' } },
          // Page 3 · Firewall Settings: Which Doors Are Open
          { p: 'A router’s firewall starts out simple. Inside devices can go out. Nothing outside can start a conversation with a device inside. Every change to that is a door.' },
          { table: {
            caption: 'Firewall settings',
            head: ['Setting', 'What it does', 'Watch for'],
            rows: [
              ['Port forwarding (also called port mapping)', 'Sends what arrives on one port to **one** inside device. Example: port 443 to 192.168.5.40', 'The whole internet can knock on that door. Open as few as you can, and delete a rule when its job is done'],
              ['Disable unused ports', 'Turns off services and sockets nobody uses: Telnet, FTP, spare network jacks', 'An unused door is one nobody is watching'],
            ],
          } },
          { h5: 'One Forward You Should Question' },
          { p: 'Port **3389** is Remote Desktop. A rule that forwards it puts a Windows sign-in page on the internet, and attackers look for exactly that. If a user at home has one, don’t change the router. Tell them what it does, and give them the VPN guide (KB-0109).' },
          { h5: 'The Order That Works' },
          { ol: [
            'Password and firmware: control the box.',
            'Management access: decide who can reach it.',
            'Wi-Fi: name, encryption, guests.',
            'Filters and UPnP: decide what passes.',
            'Forwards and unused ports: close every door you can.',
            'Test from outside, and save a copy of the settings.',
          ] },
          { h5: 'What You May Do on a Ticket' },
          { p: 'Explain. Don’t change. At Northstar the equipment is Network Operations’. At home it is the customer’s, and one wrong setting can cut them off while you are on the phone.' },
          { note: { title: 'On the Exam', text: 'The exam writes “Port forwarding/mapping”. They are the same setting.' } },
        ],
      },
    ],
  },
];

// The engine reads one flat list of blocks per filed lesson, with a block
// { h: 'Reading N · …' } starting each reading. Each reading's "What You'll
// Learn" and "Coming up" ride on its heading block, so Lessons 9.1 and 9.2
// (one filed lesson, its-04-lesson-01) each show their own.
const ITS04_ENGINE_LESSONS = ITS04_LESSONS.map((lesson) => ({
  id: lesson.id, number: lesson.number, title: lesson.title, minutes: lesson.minutes,
  blocks: lesson.readings.flatMap((reading) => reading.blocks.map((block, i) => (i ? block : { ...block, learn: reading.learn, comingUp: reading.comingUp }))),
}));

/* ------------------------------------------------------------ Diagrams */

/* Each diagram is drawn as inline SVG from the data below: a wide layout and
 * a narrow (phone) one, switched by a container query in the stylesheet. The
 * look comes from the its01-dg-* classes and follows the page's theme
 * variables. */
const ITS04_DIAGRAMS = {
  path: {
    title: 'From the desk to the internet',
    yours: 'Your side: the cable, the jack you plug into, the PC’s settings',
    theirs: 'Network Operations’ side',
    chain: [
      { title: 'PC', lines: ['NIC', 'MAC 3C-52-82-…'] },
      { title: 'Wall jack', lines: ['2F-15'] },
      { title: 'Patch panel', lines: ['port 2-15'] },
      { title: 'Switch', lines: ['NS-SW-2F'] },
      { title: 'Router and firewall' },
    ],
    poe: 'PoE',
    poeDevices: [{ title: 'Access point' }, { title: 'Desk phone' }],
    ont: { title: 'ONT', sub: 'Fiber (primary)' },
    cellular: { title: 'Cellular backup (data cap)' },
  },
  address: {
    title: 'Read an address',
    good: {
      heading: 'ipconfig /all · Ethernet',
      rows: [
        { name: 'IPv4 Address', value: '10.20.10.141', call: 'private, Northstar’s' },
        { name: 'Subnet Mask', value: '255.255.255.0', call: 'the network part' },
        { name: 'Default Gateway', value: '10.20.10.1', call: 'the router' },
        { name: 'DNS Servers', value: '10.20.0.10', call: 'company DNS' },
        { name: 'DHCP Enabled', value: 'Yes', call: 'dynamic' },
      ],
    },
    other: {
      heading: 'An address from another network',
      rows: [
        { name: 'IPv4 Address', value: '192.168.0.20' },
        { name: 'Default Gateway', value: '192.168.0.1' },
        { name: 'DHCP Enabled', value: 'No' },
      ],
    },
    toggleLabel: 'Edit IP settings',
    toggle: ['Automatic (DHCP)', 'Manual'],
    caption: 'A static address from another network: write it down, tell the user, set it back to Automatic (DHCP).',
  },
  ladder: {
    title: 'The checklist',
    top: 'Fixed? Verify with the user, then write it down.',
    // Question 1 is the bottom rung: the ladder is climbed upward.
    rungs: [
      { n: 1, q: 'One person, or many?', how: 'Ask; search the queue for the same area or service', bad: 'many: link them to one parent and escalate (KB-0063, KB-0108).' },
      { n: 2, q: 'Is there a link?', how: 'The NIC’s light; Settings › Network & internet; Wi-Fi details', bad: 'the cable, jack, adapter, Wi-Fi band or the AP.' },
      { n: 3, q: 'A valid address?', how: 'ipconfig /all: every adapter’s IPv4, mask, gateway, DNS servers, DHCP Enabled', bad: '169.254.x.x: DHCP didn’t answer.' },
      { n: 4, q: 'Reach the gateway, then beyond?', how: 'ping the gateway; ping a company server; tracert a public site', bad: 'local network, then the router, firewall or internet circuit.' },
      { n: 5, q: 'Do names work?', how: 'nslookup <name>; compare with ping <name>', bad: 'works by address, fails by name: DNS (the server, the cache, or the wrong DNS server).' },
      { n: 6, q: 'Is the service up?', how: 'Test-NetConnection <host> -Port <n>', bad: 'the server or the app, not the network.' },
    ],
  },
  names: {
    title: 'Two ways a name gets an address',
    pc: 'Your PC',
    cache: 'DNS cache: intranet → 10.20.0.45 (from 08:10)',
    ping: 'ping intranet',
    old: { title: '10.20.0.45', sub: 'old server', gone: true },
    nslookup: 'nslookup intranet',
    dns: 'dc01 · 10.20.0.10',
    answer: 'returns 10.20.0.50',
    flush: 'ipconfig /flushdns',
    reachTitle: 'Reach of each Wi-Fi band',
    bands: ['2.4 GHz', '5 GHz', '6 GHz'],
  },
  inside: {
    title: 'Inside or outside',
    laptop: { title: 'Home laptop', lines: ['on the home router', '192.168.0.x'] },
    cloud: 'internet',
    tunnel: 'Northstar VPN: only company traffic goes through',
    gateway: { title: 'VPN gateway', lines: ['vpn.northstar.example'] },
    office: { title: 'The office', lines: ['company DNS · file shares · intranet'] },
    joinHeading: 'Joining the domain needs all three',
    ticks: ['On the corporate network (company DNS)', 'The provisioning account (KB-0097)', 'The right OU'],
  },
};

// Every word a diagram shows, in reading order: the screen-reader description.
function its04DiagramWords(key) {
  const d = ITS04_DIAGRAMS[key];
  if (key === 'path') {
    const chain = d.chain.map((b) => [b.title].concat(b.lines || []).join(', ')).join(', then an arrow to ');
    return `From left to right. A chain of boxes, each with an arrow to the next: ${chain}. From the switch, a lightning icon labeled ${d.poe} feeds two boxes: ${d.poeDevices.map((b) => b.title).join(' and ')}. Two lines leave the router and firewall: a thick line to a box, ${d.ont.title}, ${d.ont.sub}, and a thin dashed line to a box, ${d.cellular.title}. Above the PC and the wall jack, a bracket: ${d.yours}. Above the closet equipment, a second bracket: ${d.theirs}.`;
  }
  if (key === 'address') {
    const good = d.good.rows.map((r) => `${r.name} ${r.value}, ${r.call}`).join('; ');
    const other = d.other.rows.map((r) => `${r.name} ${r.value}`).join('; ');
    return `Two blocks of ipconfig output. The first, ${d.good.heading}: ${good}. The second, grayed out, ${d.other.heading}: ${other}. Under it, the ${d.toggleLabel} toggle with two choices: ${d.toggle.join(' or ')}.`;
  }
  if (key === 'ladder') {
    const rungs = d.rungs.map((r) => `Rung ${r.n} · ${r.q} Check: ${r.how}. If it fails: It’s… ${r.bad}`).join(' ');
    return `A ladder of six rungs, climbed from the bottom, with a tick on each step up. At the right of each rung is a red branch for when the check fails. ${rungs} At the top: ${d.top}`;
  }
  if (key === 'names') {
    return `On the left, ${d.pc}, with a small box inside it: ${d.cache}. An arrow labeled ${d.ping} goes only to that cache and on to ${d.old.title}, ${d.old.sub}, with a red cross on it. A second arrow labeled ${d.nslookup} goes past the cache to ${d.dns} and brings back an answer: ${d.answer}. A broom labeled ${d.flush} sweeps the cache box. Beside it, a smaller figure, ${d.reachTitle}: three arcs from one access point, ${d.bands[0]} the widest, then ${d.bands[1]}, then ${d.bands[2]} the shortest.`;
  }
  return `On the left, a box: ${d.laptop.title}, ${d.laptop.lines.join(', ')}. A tunnel runs from it across a cloud labeled ${d.cloud}, to a box: ${d.gateway.title}, ${d.gateway.lines.join(', ')}, then into a box: ${d.office.title}, ${d.office.lines.join(', ')}. The tunnel is labeled ${d.tunnel}. Below, ${d.joinHeading}, as three checkboxes: ${d.ticks.join('; ')}.`;
}

/* The engine draws the shapes and sizes the text (HdeskLearn.svg, HdeskLearn.DG):
 * 16 px at 1,280 px wide and 16 px or more on a phone. Every length below is in
 * diagram units, laid out for the layout's own sizes (g). */
const ITS04_DG = HdeskLearn.DG;
const its04Wrap = HdeskLearn.svg.wrap;
const its04BoxHeight = HdeskLearn.svg.boxHeight;
const its04Arrow = HdeskLearn.svg.arrow;
const its04Markers = HdeskLearn.svg.markers;
// gone = a red dashed outline (a failure branch); hl = the highlighted box.
function its04Box(box, x, y, w, h, g) {
  const shape = HdeskLearn.svg.box(box, x, y, w, h, g);
  return box.gone ? shape.replace('its01-dg-box', 'its01-dg-box its04-dg-gone') : shape;
}
// An arrow for a failure branch: the same line, drawn in red.
function its04RedArrow(x1, y1, x2, y2, id) {
  return `<line class="its01-dg-line its04-dg-redline" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-end="url(#${id})"/>`;
}
// A plain line, no arrow head: it only joins two boxes.
function its04Line(x1, y1, x2, y2, cls) {
  return `<line class="its01-dg-line${cls ? ` ${cls}` : ''}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
}
function its04Svg(key, layout, width, height, body) {
  return HdeskLearn.svg.frame(ITS04_DIAGRAMS[key].title, `its04-dg-${key}-desc`, layout, width, height, body);
}
// A small bold label (one or more lines); anchor 'middle' centres it on x.
function its04Label(text, x, y, anchor, max, g) {
  return its04Wrap(text, max).map((line, i) => `<text class="its01-dg-label its04-dg-label" x="${x}" y="${y + i * g.llh}"${anchor ? ` text-anchor="${anchor}"` : ''}>${esc(line)}</text>`).join('');
}
// How many characters fit in a width at the layout's text size.
function its04Fit(width, g) {
  return Math.max(6, Math.floor(width / (g.text * g.charW)));
}
// Plain text in the callout/mono style, one wrapped line per row.
function its04TextLines(text, max, x, y, anchor, cls, g) {
  return its04Wrap(text, max).map((line, i) => `<text class="its01-dg-text ${cls || ''}" x="${x}" y="${y + i * g.lh}"${anchor ? ` text-anchor="${anchor}"` : ''}>${esc(line)}</text>`).join('');
}
// A heading in the title style.
function its04Heading(text, x, y) {
  return `<text class="its01-dg-title" x="${x}" y="${y}">${esc(text)}</text>`;
}
// A bracket over a stretch of the drawing: a line with two short ends pointing down.
function its04Bracket(x1, x2, y) {
  return `<path class="its01-dg-line" d="M${x1} ${y + 8} V${y} H${x2} V${y + 8}"/>`;
}
// A tick mark (the check passed) and a cross (the check failed).
function its04Tick(x, y) {
  return `<path class="its04-dg-tick" d="M${x} ${y} l5 6 l10 -12"/>`;
}
function its04Cross(cx, cy) {
  return `<path class="its04-dg-cross" d="M${cx - 7} ${cy - 7} L${cx + 7} ${cy + 7} M${cx + 7} ${cy - 7} L${cx - 7} ${cy + 7}"/>`;
}
// A lightning bolt for power, drawn from one path.
function its04Bolt(x, y) {
  return `<path class="its04-dg-bolt" d="M${x + 7} ${y} L${x} ${y + 11} h5 L${x + 3} ${y + 20} L${x + 11} ${y + 8} h-5 Z"/>`;
}
// A broom: a handle and a block of bristles. (x, y) is its top left; it is 26 wide and 28 tall.
function its04Broom(x, y) {
  return `<path class="its04-dg-broom-handle" d="M${x + 20} ${y} L${x + 12} ${y + 14}"/><path class="its04-dg-broom" d="M${x + 4} ${y + 14} L${x + 20} ${y + 14} L${x + 25} ${y + 28} L${x - 1} ${y + 28} Z"/>`;
}

/* Diagram 1: from the desk to the internet. */
// Wide: the desk chain across the top (PC to switch), the power branch and the
// router below it, then the two internet lines. Narrow: one column.
function its04PathSvg(layout) {
  const d = ITS04_DIAGRAMS.path;
  const g = ITS04_DG[layout];
  const id = `its04-dg-path-${layout}-arrow`;
  let body = its04Markers(id);

  if (layout === 'wide') {
    const width = 768, w = 168, step = 200;
    const yoursMax = its04Fit(2 * step - 32 - 12, g);
    const yoursLines = its04Wrap(d.yours, yoursMax).length;
    // The two owners' labels sit above the chain, each over its own boxes.
    body += its04Label(d.yours, (2 * step - 32) / 2, g.llh - 4, 'middle', yoursMax, g) + its04Label(d.theirs, 2 * step + (width - 2 * step) / 2, g.llh - 4, 'middle', its04Fit(width - 2 * step, g), g);
    const bracketY = yoursLines * g.llh + 6;
    body += its04Bracket(0, 2 * step - 32, bracketY) + its04Bracket(2 * step, width, bracketY);
    const top = bracketY + 18;
    const chain = d.chain.slice(0, 4);
    const h = Math.max(...chain.map((b) => its04BoxHeight(b, w, g)));
    chain.forEach((b, i) => { body += its04Box(b, i * step, top, w, h, g); });
    for (let i = 0; i < 3; i += 1) body += its04Arrow(i * step + w + 2, top + h / 2, (i + 1) * step - 2, top + h / 2, id);
    // The power branch: a trunk from the switch to a bus, then down to each device.
    const bottom = top + h, trunkX = 3 * step + 40, busY = bottom + 34, devY = bottom + 66, devW = 150;
    const apX = 240, phX = 410;
    const devH = Math.max(...d.poeDevices.map((b) => its04BoxHeight(b, devW, g)));
    body += its04Line(trunkX, bottom, trunkX, busY) + its04Line(apX + devW / 2, busY, trunkX, busY);
    body += its04Arrow(apX + devW / 2, busY, apX + devW / 2, devY - 2, id) + its04Arrow(phX + devW / 2, busY, phX + devW / 2, devY - 2, id);
    body += its04Bolt(trunkX + 6, bottom + 6) + its04Label(d.poe, trunkX + 24, bottom + 22, null, 8, g);
    body += its04Box(d.poeDevices[0], apX, devY, devW, devH, g) + its04Box(d.poeDevices[1], phX, devY, devW, devH, g);
    // The router, then the fiber (thick) and cellular (thin, dashed) lines.
    const routerX = 3 * step, routerH = its04BoxHeight(d.chain[4], w, g);
    body += its04Arrow(routerX + w - 28, bottom + 2, routerX + w - 28, devY - 2, id) + its04Box(d.chain[4], routerX, devY, w, Math.max(routerH, devH), g);
    const routerBottom = devY + Math.max(routerH, devH), outY = routerBottom + 52, outW = 150;
    const ontX = 436, cellX = width - outW;
    const outH = Math.max(its04BoxHeight(d.ont, outW, g), its04BoxHeight(d.cellular, outW, g));
    const fiberX = routerX + 28, jogY = routerBottom + 26;
    body += its04Line(fiberX, routerBottom, fiberX, jogY, 'its04-dg-fiber') + its04Line(fiberX, jogY, ontX + outW / 2, jogY, 'its04-dg-fiber') + its04Line(ontX + outW / 2, jogY, ontX + outW / 2, outY, 'its04-dg-fiber');
    body += its04Line(cellX + outW / 2, routerBottom, cellX + outW / 2, outY, 'its04-dg-cell');
    body += its04Box(d.ont, ontX, outY, outW, outH, g) + its04Box(d.cellular, cellX, outY, outW, outH, g);
    return its04Svg('path', layout, width, outY + outH + 4, body);
  }

  const width = 320, x = 10, w = 300, cx = 160;
  const max = its04Fit(w, g);
  let y = 4;
  const yoursLines = its04Wrap(d.yours, max).length;
  body += its04Label(d.yours, x, y + g.llh - 4, null, max, g);
  y += yoursLines * g.llh + 6;
  const stack = (box, bw, bx) => {
    const h = its04BoxHeight(box, bw, g);
    body += its04Box(box, bx, y, bw, h, g);
    y += h;
  };
  stack(d.chain[0], w, x);
  body += its04Arrow(cx, y + 2, cx, y + 26, id);
  y += 28;
  stack(d.chain[1], w, x);
  // The next stretch belongs to Network Operations: its tag sits on the left
  // and the arrow runs down the right.
  const theirsLines = its04Wrap(d.theirs, its04Fit(w - 40, g)).length;
  const gap = Math.max(48, theirsLines * g.llh + 20);
  body += its04Arrow(300, y + 2, 300, y + gap - 2, id);
  body += its04Label(d.theirs, x, y + g.llh + 6, null, its04Fit(w - 40, g), g);
  y += gap;
  stack(d.chain[2], w, x);
  body += its04Arrow(cx, y + 2, cx, y + 26, id);
  y += 28;
  stack(d.chain[3], w, x);
  // The power branch (left) and the main chain (right) leave the switch.
  const switchBottom = y;
  const devW = 130, apX = x, phX = x + devW + 16;
  const devH = Math.max(...d.poeDevices.map((b) => its04BoxHeight(b, devW, g)));
  const busY = switchBottom + 30, devY = switchBottom + 60;
  const trunkX = x + devW + 8;
  body += its04Line(trunkX, switchBottom, trunkX, busY) + its04Line(apX + devW / 2, busY, phX + devW / 2, busY);
  body += its04Arrow(apX + devW / 2, busY, apX + devW / 2, devY - 2, id) + its04Arrow(phX + devW / 2, busY, phX + devW / 2, devY - 2, id);
  body += its04Bolt(trunkX + 6, switchBottom + 6) + its04Label(d.poe, trunkX + 24, switchBottom + 22, null, 8, g);
  body += its04Box(d.poeDevices[0], apX, devY, devW, devH, g) + its04Box(d.poeDevices[1], phX, devY, devW, devH, g);
  y = devY + devH + 30;
  body += its04Arrow(304, switchBottom + 2, 304, y - 2, id);
  stack(d.chain[4], w, x);
  const routerBottom = y;
  y += 48;
  const outW = 142, outH = Math.max(its04BoxHeight(d.ont, outW, g), its04BoxHeight(d.cellular, outW, g));
  body += its04Line(x + outW / 2, routerBottom, x + outW / 2, y, 'its04-dg-fiber') + its04Line(x + outW + 16 + outW / 2, routerBottom, x + outW + 16 + outW / 2, y, 'its04-dg-cell');
  body += its04Box(d.ont, x, y, outW, outH, g) + its04Box(d.cellular, x + outW + 16, y, outW, outH, g);
  return its04Svg('path', layout, width, y + outH + 4, body);
}

/* Diagram 2: read an address. */
// One ipconfig block. Wide: name and value on one line, the callout to the
// right behind an arrow. Narrow: the name, the value and the callout each on
// their own line, because the two columns would not fit side by side.
function its04MockBlock(block, x, y, w, g, grey, withCalls, wide, id) {
  const mono = (text, cx, cy) => `<text class="its01-dg-text its04-dg-mono${grey ? ' its04-dg-mono-grey' : ''}" x="${cx}" y="${cy}">${esc(text)}</text>`;
  const pitch = wide ? g.lh + 6 : (withCalls ? 3 : 2) * g.lh + 10;
  const heading = its04Wrap(block.heading, Math.floor((w - 24) / (g.title * g.charW)));
  const head = 14 + heading.length * g.lh;
  const h = head + 8 + block.rows.length * pitch;
  let svg = `<rect class="its04-dg-mock${grey ? ' its04-dg-mock-grey' : ''}" x="${x}" y="${y}" width="${w}" height="${h}" rx="10"/>`;
  heading.forEach((line, i) => { svg += `<text class="its01-dg-title${grey ? ' its04-dg-grey-title' : ''}" x="${x + 12}" y="${y + 26 + i * g.lh}">${esc(line)}</text>`; });
  block.rows.forEach((row, i) => {
    const top = y + head + 8 + i * pitch;
    if (wide) {
      svg += mono(row.name, x + 12, top + 14) + mono(row.value, x + 170, top + 14);
      if (withCalls && row.call) {
        svg += its04Arrow(x + w + 36, top + 8, x + w + 4, top + 8, id);
        svg += `<text class="its01-dg-label its04-dg-callout" x="${x + w + 44}" y="${top + 14}">${esc(row.call)}</text>`;
      }
      return;
    }
    svg += mono(row.name, x + 12, top + 14) + mono(row.value, x + 28, top + 14 + g.lh);
    if (withCalls && row.call) svg += `<text class="its01-dg-label its04-dg-callout" x="${x + 28}" y="${top + 14 + 2 * g.lh}">${esc(row.call)}</text>`;
  });
  return { svg, h };
}

function its04AddressSvg(layout) {
  const d = ITS04_DIAGRAMS.address;
  const g = ITS04_DG[layout];
  const id = `its04-dg-address-${layout}-arrow`;
  const wide = layout === 'wide';
  const width = wide ? 768 : 320;
  const x = wide ? 0 : 10, bw = wide ? 330 : 300;
  let body = its04Markers(id);
  let y = 4;
  const good = its04MockBlock(d.good, x, y, bw, g, false, true, wide, id);
  body += good.svg;
  y += good.h + 20;
  const other = its04MockBlock(d.other, x, y, bw, g, true, false, wide, id);
  body += other.svg;
  y += other.h + 22;
  body += its04Label(d.toggleLabel, x, y + 12, null, 40, g);
  // Two segments: Automatic (DHCP) is on, Manual is off.
  const onW = wide ? 200 : 190, offW = wide ? 110 : 100, ty = y + 22, th = 38;
  body += `<rect class="its04-dg-toggle-on" x="${x}" y="${ty}" width="${onW}" height="${th}" rx="6"/><text class="its01-dg-text its04-dg-toggle-text" x="${x + onW / 2}" y="${ty + 25}" text-anchor="middle">${esc(d.toggle[0])}</text>`;
  body += `<rect class="its04-dg-toggle-off" x="${x + onW}" y="${ty}" width="${offW}" height="${th}" rx="6"/><text class="its01-dg-text its04-dg-toggle-text its04-dg-toggle-text-off" x="${x + onW + offW / 2}" y="${ty + 25}" text-anchor="middle">${esc(d.toggle[1])}</text>`;
  return its04Svg('address', layout, width, ty + th + 6, body);
}

/* Diagram 3: the checklist as a ladder. Rung 6 is drawn at the top. */
function its04LadderSvg(layout) {
  const d = ITS04_DIAGRAMS.ladder;
  const g = ITS04_DG[layout];
  const id = `its04-dg-ladder-${layout}-arrow`;
  const wide = layout === 'wide';
  const width = wide ? 768 : 320;
  const fullX = wide ? 0 : 10, fullW = wide ? 768 : 300;
  const rungX = wide ? 0 : 10, rungW = wide ? 372 : 300;
  const branchX = wide ? 420 : 40, branchW = wide ? 348 : 240;
  const tickX = wide ? 186 : 294;
  const gap = wide ? 34 : 36;
  let body = its04Markers(id);
  let y = 4;
  const strip = { text: d.top, hl: true };
  const stripH = its04BoxHeight(strip, fullW, g);
  body += its04Box(strip, fullX, y, fullW, stripH, g);
  let above = y + stripH;
  y += stripH + gap;
  d.rungs.slice().reverse().forEach((r) => {
    const rung = { title: `${r.n} · ${r.q}`, text: r.how };
    const branch = { title: 'It’s…', text: r.bad, gone: true };
    const rH = its04BoxHeight(rung, rungW, g), bH = its04BoxHeight(branch, branchW, g);
    // The tick arrow climbs from this rung to the one above it.
    body += its04Arrow(tickX, y - 2, tickX, above + 2, id) + its04Tick(tickX + (wide ? 12 : 8), (y + above) / 2 - 4);
    if (wide) {
      const h = Math.max(rH, bH);
      body += its04Box(rung, rungX, y, rungW, h, g) + its04Box(branch, branchX, y, branchW, h, g);
      body += its04RedArrow(rungX + rungW + 2, y + h / 2, branchX - 2, y + h / 2, id);
      above = y + h;
      y += h + gap;
    } else {
      body += its04Box(rung, rungX, y, rungW, rH, g);
      const by = y + rH + 14;
      body += its04Line(24, y + rH, 24, by + bH / 2, 'its04-dg-redline') + its04RedArrow(24, by + bH / 2, branchX - 2, by + bH / 2, id);
      body += its04Box(branch, branchX, by, branchW, bH, g);
      above = y + rH;
      y = by + bH + gap;
    }
  });
  return its04Svg('ladder', layout, width, y - gap + 4, body);
}

/* Diagram 4: two ways a name gets an address, with the Wi-Fi reach figure. */
// Three half-discs from one access point: the widest is 2.4 GHz.
function its04Bands(cx, cy, scale, g) {
  const radii = [96, 64, 34].map((r) => r * scale);
  const names = ITS04_DIAGRAMS.names.bands;
  let svg = '';
  radii.forEach((r, i) => { svg += `<path class="its04-dg-band its04-dg-band-${i + 1}" d="M${cx - r} ${cy} A${r} ${r} 0 0 1 ${cx + r} ${cy} Z"/>`; });
  // Each name sits in the middle of its band (the smallest arc has no inner edge).
  const ys = [(radii[0] + radii[1]) / 2, (radii[1] + radii[2]) / 2, radii[2] / 2 + 4].map((r) => cy - r);
  names.forEach((name, i) => { svg += its04Label(name, cx, ys[i] + 5, 'middle', 12, g); });
  svg += `<circle class="its04-dg-ap" cx="${cx}" cy="${cy}" r="5"/>`;
  return svg;
}

// Wide: the PC on the left, the two answers on the right, then the Wi-Fi reach
// figure below. Narrow: one column.
function its04NamesSvg(layout) {
  const d = ITS04_DIAGRAMS.names;
  const g = ITS04_DG[layout];
  const id = `its04-dg-names-${layout}-arrow`;
  const wide = layout === 'wide';
  const width = wide ? 768 : 320;
  const top = 4;
  const pcX = wide ? 0 : 10, pcW = wide ? 260 : 300;
  const cacheW = pcW - 28, cacheX = pcX + 14;
  const cache = { text: d.cache };
  const cacheH = its04BoxHeight(cache, cacheW, g);
  const cacheY = top + 36, cacheBottom = cacheY + cacheH;
  const flush = (cx0) => `<text class="its01-dg-text its04-dg-mono" x="${cx0 + 44}" y="${cacheBottom + 48}">${esc(d.flush)}</text>`;
  // The broom sweeps the cache box.
  const sweep = (cx0) => its04Broom(cx0 + 14, cacheBottom + 26) + its04Arrow(cx0 + 26, cacheBottom + 24, cx0 + 26, cacheBottom + 2, id);
  const reachScale = 1.4, reachRadius = 96 * reachScale;
  let body = its04Markers(id);

  if (wide) {
    const farX = 500, farW = 268, mid = (pcW + farX) / 2, labelMax = its04Fit(farX - pcW - 8, g);
    const cMid = cacheY + cacheH / 2;
    const askY = cacheBottom + 26, retY = askY + 38;
    const pcBottom = cacheBottom + 70;
    body += its04Box({ title: d.pc }, pcX, top, pcW, pcBottom - top, g) + its04Box(cache, cacheX, cacheY, cacheW, cacheH, g);
    body += sweep(pcX) + flush(pcX);
    // ping stops at the cache: it only gets the old answer.
    const oldH = its04BoxHeight(d.old, farW, g);
    body += its04Arrow(cacheX + cacheW + 2, cMid, farX - 6, cMid, id) + its04Cross(farX - 34, cMid);
    body += its04Label(d.ping, mid, cMid - 10, 'middle', labelMax, g);
    body += its04Box(d.old, farX, cMid - oldH / 2, farW, oldH, g);
    // nslookup skips the cache and asks the DNS server itself.
    const dnsH = its04BoxHeight({ title: d.dns }, farW, g);
    body += its04Arrow(pcW + 2, askY, farX - 4, askY, id) + its04Arrow(farX - 4, retY, pcW + 4, retY, id);
    body += its04Label(d.nslookup, mid, askY - 8, 'middle', labelMax, g);
    body += its04Box({ title: d.dns }, farX, (askY + retY) / 2 - dnsH / 2, farW, dnsH, g);
    body += its04Label(d.answer, mid, retY + g.llh + 4, 'middle', labelMax, g);
    // The Wi-Fi reach figure, centred under the flow.
    const reachTop = Math.max(pcBottom, retY + g.llh + 10) + 26;
    body += its04Heading(d.reachTitle, width / 2 - (d.reachTitle.length * g.title * g.charW) / 2, reachTop + g.title);
    const bandsCy = reachTop + g.title + 16 + reachRadius;
    body += its04Bands(width / 2, bandsCy, reachScale, g);
    return its04Svg('names', layout, width, bandsCy + 14, body);
  }

  const bx = 40, bw = 270, trunkX = 16, cx = 160;
  const pcBottom = cacheBottom + 72;
  body += its04Box({ title: d.pc }, pcX, top, pcW, pcBottom - top, g) + its04Box(cache, cacheX, cacheY, cacheW, cacheH, g);
  body += sweep(pcX) + flush(pcX);
  const labelMax = its04Fit(bw, g);
  let y = pcBottom + 40;
  const oldH = its04BoxHeight(d.old, bw, g);
  const dnsBox = { title: d.dns, lines: [d.answer] };
  const dnsH = its04BoxHeight(dnsBox, bw, g);
  const oldMid = y + oldH / 2, dnsTop = y + oldH + 52, dnsMid = dnsTop + dnsH / 2;
  body += its04Line(trunkX, pcBottom, trunkX, dnsMid);
  body += its04Arrow(trunkX, oldMid, bx - 2, oldMid, id) + its04Cross(trunkX + 14, oldMid);
  body += its04Arrow(trunkX, dnsMid, bx - 2, dnsMid, id);
  body += its04Label(d.ping, bx, y - 10, null, labelMax, g) + its04Box(d.old, bx, y, bw, oldH, g);
  body += its04Label(d.nslookup, bx, dnsTop - 10, null, labelMax, g) + its04Box(dnsBox, bx, dnsTop, bw, dnsH, g);
  y = dnsTop + dnsH + 30;
  body += its04Heading(d.reachTitle, pcX, y + g.title);
  const bandsCy = y + g.title + 16 + reachRadius;
  body += its04Bands(cx, bandsCy, reachScale, g);
  return its04Svg('names', layout, width, bandsCy + 14, body);
}

/* Diagram 5: inside or outside. */
function its04InsideSvg(layout) {
  const d = ITS04_DIAGRAMS.inside;
  const g = ITS04_DG[layout];
  const wide = layout === 'wide';
  const width = wide ? 768 : 320;
  let body = '';
  // The three tick boxes for a domain join, drawn at (x, y): a row on a wide
  // screen, a column on a phone. Returns the drawing and its height.
  const ticks = (x, y, colW) => {
    const max = its04Fit(colW - 28, g);
    const rows = d.ticks.map((text) => its04Wrap(text, max).length);
    const rowH = Math.max(...rows) * g.lh + 14;
    const svg = d.ticks.map((text, i) => {
      const tx = wide ? x + i * (colW + 12) : x;
      const ty = wide ? y : y + rows.slice(0, i).reduce((sum, n) => sum + n * g.lh + 14, 0);
      return `<rect class="its04-dg-check" x="${tx}" y="${ty}" width="18" height="18" rx="3"/>${its04Tick(tx + 3, ty + 10)}${its04TextLines(text, max, tx + 28, ty + 15, null, '', g)}`;
    }).join('');
    return { svg, h: wide ? rowH : rows.reduce((sum, n) => sum + n * g.lh + 14, 0) };
  };

  if (wide) {
    const laptopW = 170, gwX = 254, gwW = 240, offX = 578, offW = 190;
    const laptop = d.laptop, gw = d.gateway, office = d.office;
    const lH = its04BoxHeight(laptop, laptopW, g), gH = its04BoxHeight(gw, gwW, g), oH = its04BoxHeight(office, offW, g);
    const blockH = Math.max(lH, gH, oH);
    const tunnelMax = its04Fit(offX - laptopW - 16, g);
    const tunnelLines = its04Wrap(d.tunnel, tunnelMax).length;
    const mid = 4 + tunnelLines * g.llh + 40 + blockH / 2;
    const cloudCx = (laptopW + gwX) / 2;
    body += `<rect class="its04-dg-tunnel" x="${laptopW}" y="${mid - 11}" width="${offX - laptopW}" height="22" rx="11"/>`;
    body += `<ellipse class="its04-dg-cloud" cx="${cloudCx}" cy="${mid}" rx="40" ry="34"/>`;
    body += `<text class="its01-dg-label its04-dg-label" x="${cloudCx}" y="${mid + 5}" text-anchor="middle">${esc(d.cloud)}</text>`;
    body += its04Label(d.tunnel, (laptopW + offX) / 2, 4 + g.llh - 4, 'middle', tunnelMax, g);
    body += its04Box(laptop, 0, mid - lH / 2, laptopW, lH, g) + its04Box(gw, gwX, mid - gH / 2, gwW, gH, g) + its04Box(office, offX, mid - oH / 2, offW, oH, g);
    const y2 = mid + blockH / 2 + 28;
    body += its04Heading(d.joinHeading, 0, y2 + g.title);
    const row = ticks(0, y2 + g.title + 16, 248);
    body += row.svg;
    return its04Svg('inside', layout, width, y2 + g.title + 16 + row.h, body);
  }

  const x = 10, w = 300, cx = 160;
  let y = 4;
  const lH = its04BoxHeight(d.laptop, w, g);
  const bandTop = y + lH;
  const cloudCy = bandTop + 50;
  const tunnelMax = its04Fit(120, g);
  const tunnelLines = its04Wrap(d.tunnel, tunnelMax).length;
  const labelTop = cloudCy + 62;
  const gwTop = labelTop + tunnelLines * g.llh + 16;
  const gH = its04BoxHeight(d.gateway, w, g);
  const offTop = gwTop + gH + 30;
  const oH = its04BoxHeight(d.office, w, g);
  body += `<ellipse class="its04-dg-cloud" cx="${cx}" cy="${cloudCy}" rx="80" ry="36"/>`;
  body += `<rect class="its04-dg-tunnel" x="${cx - 9}" y="${bandTop}" width="18" height="${offTop - bandTop}" rx="9"/>`;
  body += `<text class="its01-dg-label its04-dg-label" x="${cx - 18}" y="${cloudCy + 5}" text-anchor="end">${esc(d.cloud)}</text>`;
  body += its04Label(d.tunnel, cx + 20, labelTop + 4, null, tunnelMax, g);
  body += its04Box(d.laptop, x, y, w, lH, g) + its04Box(d.gateway, x, gwTop, w, gH, g) + its04Box(d.office, x, offTop, w, oH, g);
  y = offTop + oH + 28;
  // The heading is wider than a phone at title size, so it wraps.
  const headLines = its04Wrap(d.joinHeading, Math.floor(w / (g.title * g.charW)));
  headLines.forEach((line, i) => { body += its04Heading(line, x, y + g.title + i * (g.title + 4)); });
  const headH = g.title + (headLines.length - 1) * (g.title + 4);
  const column = ticks(x, y + headH + 16, w);
  body += column.svg;
  return its04Svg('inside', layout, width, y + headH + 16 + column.h, body);
}

const ITS04_DIAGRAM_DRAW = { path: its04PathSvg, address: its04AddressSvg, ladder: its04LadderSvg, names: its04NamesSvg, inside: its04InsideSvg };

// The readings point at their diagrams by number ("diagram 5"), so each
// figure's visible heading, drawn by the engine, carries its number.
const ITS04_DIAGRAM_NUMBER = { path: 1, address: 2, ladder: 3, names: 4, inside: 5 };
const ITS04_DIAGRAM_HEADINGS = Object.fromEntries(Object.entries(ITS04_DIAGRAMS).map(([key, d]) => [key, { ...d, title: `Diagram ${ITS04_DIAGRAM_NUMBER[key]} · ${d.title}`, caption: d.caption || '' }]));

/* ------------------------------------------------------ "Name it" card sort */

/* Twelve cards, each put in a box by a button under the card. A wrong box
 * says why (its line is keyed by the box, and never names the right one) and
 * the student picks again; the right box shows that card's line. No score. It
 * is complete once every card is in its right box. */
const ITS04_CARD_SORT = {
  title: 'Name it card sort',
  intro: 'Read each card, then put it in the box that matches what it is: pick a box under each card. Not graded: a wrong box tells you why, and you try again.',
  buckets: ['Network cable or connector', 'Desk cable or connector', 'Tool'],
  whyNot: {
    'Network cable or connector': 'This box is for what carries the network between a PC, the closet and the internet. This card isn’t one of those.',
    'Desk cable or connector': 'This box is for what a PC, phone, dock or monitor plugs into at the desk. This card isn’t one of those.',
    Tool: 'This box is for what a technician uses to build, test or find cables and networks. This card isn’t one of those.',
  },
  cards: [
    { id: 'rj45', name: 'RJ45 on Cat 6', answer: 'Network cable or connector',
      desc: 'An eight-pin plug on twisted-pair cable.',
      why: 'The office network cable: it carries 1 Gbps to 100 m (Table 2 on page 7 of this lesson).' },
    { id: 'usbc', name: 'USB-C', answer: 'Desk cable or connector',
      desc: 'A small oval plug on a laptop, phone or dock.',
      why: 'A connector for a device at the desk. Not every USB-C port carries video (Table 2 on page 7 of this lesson).' },
    { id: 'toner', name: 'Toner probe', answer: 'Tool',
      desc: 'A wand that finds which cable goes to which wall jack.',
      why: 'Network Operations use it to find which cable in the closet goes to which wall jack (Table 3 on page 8 of this lesson).' },
    { id: 'lc', name: 'LC fiber', answer: 'Network cable or connector',
      desc: 'A small, square, push-in connector on a glass cable.',
      why: 'Fiber carries light, not electricity, and is not troubled by electrical interference (Table 2 on page 7 of this lesson).' },
    { id: 'hdmi', name: 'HDMI', answer: 'Desk cable or connector',
      desc: 'A wide, flat plug that carries picture and sound to a screen.',
      why: 'A video cable for monitors and docks at the desk (Table 2 on page 7 of this lesson).' },
    { id: 'tester', name: 'Cable tester', answer: 'Tool',
      desc: 'Checks that every wire is connected, in the right order.',
      why: 'Network Operations use it, and the result comes to you as evidence (Table 3 on page 8 of this lesson).' },
    { id: 'ftype', name: 'F-type on coax', answer: 'Network cable or connector',
      desc: 'A screw-on connector on a round cable.',
      why: 'Coax with an F-type connector brings cable internet and TV into the building (Table 2 on page 7 of this lesson).' },
    { id: 'displayport', name: 'DisplayPort', answer: 'Desk cable or connector',
      desc: 'A video plug with one cut corner.',
      why: 'A video cable from a PC to a monitor (Table 2 on page 7 of this lesson).' },
    { id: 'punchdown', name: 'Punchdown tool', answer: 'Tool',
      desc: 'Presses wires into a patch panel or the back of a wall jack.',
      why: 'Network Operations use it when they finish a cable at the closet or the jack (Table 3 on page 8 of this lesson).' },
    { id: 'rj11', name: 'RJ11', answer: 'Network cable or connector',
      desc: 'A smaller plug than RJ45, with 2 to 4 wires.',
      why: 'The phone-line plug, and DSL internet uses it (Table 2 on page 7 of this lesson).' },
    { id: 'lightning', name: 'Lightning', answer: 'Desk cable or connector',
      desc: 'A small charging and data plug on Apple phones.',
      why: 'A connector for a device at the desk (Table 2 on page 7 of this lesson).' },
    { id: 'analyzer', name: 'Wi-Fi analyzer', answer: 'Tool',
      desc: 'Shows nearby networks, their channels and their signal.',
      why: 'Network Operations use it. The Wi-Fi details screen shows you the same facts for one laptop (Table 3 on page 8 of this lesson).' },
  ],
  // What each card really is, shown under a wrong box (spec 8.5: a wrong
  // drop explains, in one line, what the card really is).
  really: {
    rj45: 'It’s the plug on office network cable, from the PC to the wall jack.',
    usbc: 'It’s a plug for laptops, phones and docks at the desk.',
    toner: 'It’s what Network Operations use to trace a cable from a wall jack to the closet.',
    lc: 'It’s a fiber connector: network cable that carries light.',
    hdmi: 'It’s a video cable from a PC or dock to a screen.',
    tester: 'It’s what Network Operations use to check a network cable’s wires.',
    ftype: 'It’s the connector on coax, the cable that brings cable internet in.',
    displayport: 'It’s a video cable from a PC or dock to a monitor.',
    punchdown: 'It’s what Network Operations use to press wires into a patch panel or jack.',
    rj11: 'It’s the phone-line plug, which DSL internet uses.',
    lightning: 'It’s the charging and data plug on Apple phones.',
    analyzer: 'It’s what Network Operations use to see the Wi-Fi networks around them.',
  },
};

// A small line drawing on each card, in the text colour (currentColor), so it
// follows the page's theme. Decorative: the card's name and line say it all.
const ITS04_SORT_ART = {
  rj45: '<rect x="14" y="8" width="30" height="24" rx="2"/><path d="M44 14h8v12h-8M18 8v-4h22v4"/><path d="M19 8v8M23 8v8M27 8v8M31 8v8M35 8v8M39 8v8"/>',
  usbc: '<rect x="12" y="13" width="40" height="14" rx="7"/><path d="M20 20h24"/>',
  toner: '<path d="M10 30l34-20"/><rect x="40" y="4" width="14" height="10" rx="3" transform="rotate(-30 47 9)"/><path d="M8 34l4-6"/>',
  lc: '<rect x="10" y="12" width="16" height="16" rx="2"/><rect x="38" y="12" width="16" height="16" rx="2"/><path d="M26 20h12M18 28v6M46 28v6"/>',
  hdmi: '<path d="M10 12h44l-5 16H15z"/><path d="M18 19h28"/>',
  tester: '<rect x="12" y="6" width="40" height="28" rx="3"/><circle cx="22" cy="16" r="2"/><circle cx="32" cy="16" r="2"/><circle cx="42" cy="16" r="2"/><path d="M18 28h10M36 28h10"/>',
  ftype: '<path d="M22 10h20l6 10-6 10H22l-6-10z"/><circle cx="32" cy="20" r="4"/><path d="M48 20h10"/>',
  displayport: '<path d="M12 12h40v16H18l-6-6z"/><path d="M20 20h24"/>',
  punchdown: '<rect x="8" y="14" width="30" height="12" rx="5"/><path d="M38 20h14l4 -3M52 20l4 3"/>',
  rj11: '<rect x="20" y="10" width="22" height="20" rx="2"/><path d="M42 15h6v10h-6"/><path d="M26 10v6M30 10v6M34 10v6M38 10v6"/>',
  lightning: '<rect x="8" y="14" width="22" height="12" rx="3"/><rect x="30" y="16" width="24" height="8" rx="4"/>',
  analyzer: '<rect x="16" y="6" width="32" height="28" rx="3"/><path d="M24 22a10 10 0 0 1 16 0M27 25a6 6 0 0 1 10 0"/><circle cx="32" cy="28" r="1.5"/>',
};

/* ------------------------------------------------------- Knowledge checks */

/* Steps 9.10 to 9.13, screens of their own (drawn by the engine). The student
 * answers every question with no right/wrong feedback, submits, then sees every
 * result at once: a right answer shows its why line, a wrong answer its
 * ifWrong line, which never names or hints at the right answer. ifWrong has
 * null on the right answer. The engine shuffles the questions and each
 * question's choices on every attempt, so no line refers to a choice by its
 * place. Answers are tracked by position, so a new question goes in the old
 * one's place.
 *   - learn (9.10): six program questions. Pass at 5 of 6 (70%).
 *   - aplus (9.11): twelve questions on A+ Core 1 networking (two added
 *     2026-12-30). Pass at 9 of 12.
 *   - aplusSpeeds (9.12) and aplusWindowsNet (9.13), added 2026-12-30: twelve
 *     questions each. Pass at 9 of 12. */
const ITS04_CHECKS = {
  learn: {
    title: 'Knowledge Check',
    questions: [
      { q: 'A new starter says, “My computer says there’s no internet. The person next to me is fine.” What do you check first?',
        choices: ['The DNS servers listed in `ipconfig /all` for the adapter', 'Whether there’s a link: the cable, the jack and the port’s light', 'The DHCP scope on the server that hands out addresses', 'The proxy settings in Settings › Network & internet'], answer: 1,
        why: 'The checklist starts with one-or-many (here, one) and then the link. With no link there is no address problem to look at yet (Table 7 in Lesson 9.3).',
        ifWrong: ['The checklist asks other questions before this one.', null, 'A scope is a many-users question, and it’s Server & Identity’s.', 'The checklist asks other questions before this one.'] },
      { q: 'Four people on the same floor report “the internet is really slow” within ten minutes. What should you do?',
        choices: ['Work each ticket separately, oldest first, so none waits too long', 'Link them to one parent ticket and escalate it with the evidence', 'Restart the floor’s switch, since they all share it', 'Tell them to restart their laptops and call back'], answer: 1,
        why: 'Many people in one place point at something shared. One parent carries the escalation and every update (Module 2’s linking, KB-0063 and KB-0108).',
        ifWrong: ['This hides the pattern and wastes time.', null, 'Restarting shared equipment drops everyone on it and is Network Operations’ decision.', 'Four laptops didn’t break at once.'] },
      { q: 'You’re about to change a setting on a user’s PC. What do you do first?',
        choices: ['Change it and check whether it helps, then tell the user', 'Write down what the setting is now and tell the user what you’re about to change', 'Ask Tier 2 for permission before you touch the PC', 'Restart the PC so the change starts from a clean state'], answer: 1,
        why: 'Recording the old value means you can put it back, and the next technician can see what changed. Telling the user is respect, and it stops surprises (Lesson 9.3).',
        ifWrong: ['After a change like this, you may not be able to say how the PC was set before.', null, 'A Tier 1 change on the user’s own PC doesn’t need Tier 2.', 'A restart changes nothing about the setting.'] },
      { q: 'A user’s Teams calls break up and freeze, but web pages and email feel fine. Which network symptoms fit best?',
        choices: ['APIPA', 'Jitter and high latency', 'A DNS failure', 'A duplicate MAC address'], answer: 1,
        why: 'Voice and video need steady, fast replies. Replies that arrive late (latency) or unevenly (jitter) break up calls while a web page just loads a little slower (Lesson 9.3).',
        ifWrong: ['With APIPA the PC reaches other 169.254 devices on the same local network, nothing past the router, so web pages and email would fail too.', null, 'A DNS failure stops names from working, not calls from flowing.', 'A duplicate MAC is rare and drops the connection entirely.'] },
      { q: '`ping intranet.northstar.example` shows `[10.20.0.45]` and times out. `nslookup intranet.northstar.example` returns `10.20.0.50`. What’s most likely?',
        choices: ['The intranet server is down, so escalate it', 'The PC has an old answer cached: run `ipconfig /flushdns`', 'The DNS server is giving out the wrong address', 'The network cable is faulty and drops the pings'], answer: 1,
        why: '`ping` uses the PC’s cache; `nslookup` asks the DNS server. Two addresses for one name means the PC remembered an old one (Lesson 9.4; Table 8 in Lesson 9.3).',
        ifWrong: ['This wouldn’t give two different addresses.', null, 'The DNS server answered what it was asked. This choice doesn’t explain the timeout.', 'This wouldn’t give two different addresses.'] },
      { q: 'Which line belongs in **Customer notes (Additional comments in ServiceNow)**, not the work note?',
        choices: ['“DHCP lease renewed; APIPA cleared; gateway 10.20.10.1 replies; user confirmed it works.”', '“Your computer hadn’t picked up its network address, so it couldn’t reach anything. It has one now, and everything’s working.”', '“Jack 2F-14 not patched at port 2-14 on the floor’s patch panel.”', '“Escalated to Network Operations with the jack number and the test result.”'], answer: 1,
        why: 'A customer note greets the customer by name, states what happened in plain words, states what they need to do, if anything, and tells them what happens next. The technical evidence goes in the work note (Lesson 9.5).',
        ifWrong: ['This is evidence for the next technician.', null, 'This is evidence for the next technician.', 'This is part of the note’s Next action; the user hears “our network team will connect your desk’s socket”.'] },
    ],
  },
  aplus: {
    title: 'A+ Check: Core 1 Networking',
    questions: [
      { q: 'A workstation shows the address 169.254.12.40. What does it mean?',
        choices: ['Someone set a static address by hand', 'The PC couldn’t get an address from DHCP', 'The PC is using IPv6 instead of IPv4', 'The DNS server is set wrong'], answer: 1,
        why: '169.254.x.x is APIPA, the address Windows gives itself when no DHCP server answers (Table 6 in Lesson 9.2).',
        ifWrong: ['A static address is whatever someone typed, and it’s rarely 169.254.', null, 'IPv6 addresses are written in hex with colons.', 'DNS problems don’t change the address.'] },
      { q: 'A user can reach a server by its IP address but not by its name. What’s the most likely cause?',
        choices: ['DHCP', 'DNS', 'A bad cable', 'The wrong subnet mask'], answer: 1,
        why: 'DNS turns names into addresses; if the address works and the name doesn’t, the name lookup is the problem (Lesson 9.3).',
        ifWrong: ['This would stop the address from working too.', null, 'This would stop the address from working too.', 'This would stop the address from working too.'] },
      { q: 'Which port does a Windows file share (SMB) use?',
        choices: ['443', '3389', '445', '53'], answer: 2,
        why: 'SMB uses TCP 445, which is why `Test-NetConnection NS-FILE01 -Port 445` tells you whether the file service answers (Table 9 in Lesson 9.3; Module 7).',
        ifWrong: ['443 is HTTPS.', '3389 is Remote Desktop.', null, '53 is DNS.'] },
      { q: 'In a crowded office, a user’s Wi-Fi is slow on 2.4 GHz. The laptop and the access point both support 5 GHz. What should you recommend?',
        choices: ['Stay on 2.4 GHz for its range', 'Connect on the 5 GHz band', 'Switch the security to TKIP', 'Turn off the firewall'], answer: 1,
        why: '5 GHz has more channels and less interference; 2.4 GHz has only three that don’t overlap and shares the air with microwaves and Bluetooth (Table 11 in Lesson 9.4).',
        ifWrong: ['Range doesn’t help a crowded band.', null, 'TKIP is a broken lock, and security settings don’t fix a crowded band.', 'The firewall isn’t the cause, and Tier 1 never turns it off.'] },
      { q: 'A new access point must go on a ceiling with no power outlet nearby. What lets it run from its network cable alone?',
        choices: ['A patch panel in the closet', 'Power over Ethernet (PoE)', 'A cable modem near the ceiling', 'A loopback plug on the cable'], answer: 1,
        why: 'PoE sends power down the same cable as the data (Table 1 in Lesson 9.1).',
        ifWrong: ['A patch panel only connects cables.', null, 'A modem brings in the internet.', 'A loopback plug tests a port.'] },
      { q: 'Which is a **private** IPv4 address?',
        choices: ['8.8.8.8', '172.20.4.10', '169.254.10.5', '64.233.160.1'], answer: 1,
        why: 'The private ranges are 10.x.x.x, 172.16–31.x.x and 192.168.x.x (Table 6 in Lesson 9.2).',
        ifWrong: ['This is a public internet address.', null, 'This is APIPA, not a range a network hands out.', 'This is a public internet address.'] },
      { q: 'A rural site has no cable or fiber. It gets internet through a fixed outdoor antenna pointed at the provider’s tower. Which connection type is this?',
        choices: ['DSL', 'Satellite', 'WISP', 'A cellular hotspot'], answer: 2,
        why: 'A wireless internet service provider uses a fixed antenna aimed at its tower (Table 4 in Lesson 9.1).',
        ifWrong: ['DSL uses the phone line.', 'Satellite uses a dish aimed at the sky.', null, 'A hotspot shares a phone’s cellular data.'] },
      { q: 'A technician needs to find which patch-panel port an unlabeled wall jack is wired to. Which tool is it?',
        choices: ['A loopback plug', 'A toner probe', 'A crimper', 'A Wi-Fi analyzer'], answer: 1,
        why: 'A toner probe puts a tone on the cable at the jack and finds it in the closet (Table 3 in Lesson 9.1).',
        ifWrong: ['This tests a port.', null, 'This puts connectors on cables.', 'This shows wireless networks.'] },
      { q: 'A new cable run must carry 10 Gbps over 90 meters. Which cable meets it?',
        choices: ['Cat 5e', 'Cat 6', 'Cat 6a', 'RG6 coax'], answer: 2,
        why: 'Cat 6a carries 10 Gbps to 100 m (Table 2 in Lesson 9.1).',
        ifWrong: ['Cat 5e tops out at 1 Gbps.', 'Cat 6 carries 10 Gbps only to about 55 m.', null, 'RG6 is for cable internet and TV.'] },
      { q: 'A sales rep will work from a hotel and worries that others on the hotel network could read company traffic. What protects it?',
        choices: ['A longer password on the Windows account', 'An encrypted VPN tunnel to the company', 'A privacy filter fitted over the screen', 'A shielded network cable to the wall jack'], answer: 1,
        why: 'A VPN builds an encrypted tunnel from the laptop to the company’s VPN gateway, so others on the hotel network cannot read what goes through it (Lesson 9.5).',
        ifWrong: ['That guards the sign-in, not what travels across the network.', null, 'It stops people looking over a shoulder, not reading network traffic.', 'Shielding blocks electrical noise, not other people on a network.'] },
      { q: 'Three or four times a day, the whole office loses every website for a minute. The file server and printers keep working. Where is the fault most likely?',
        choices: ['The internet circuit or the provider', 'Each PC’s DNS cache going stale', 'The file server dropping offline', 'The wall jacks on every desk'], answer: 0,
        why: 'Everything inside keeps working.',
        ifWrong: [null, 'They would not all fail in the same minute.', 'It keeps working the whole time.', 'Then the printers and the file server would drop too.'] },
      { q: 'A company wants a separate, very fast network that carries only traffic between its servers and their storage. Which network type is it?',
        choices: ['PAN', 'MAN', 'WLAN', 'SAN'], answer: 3,
        why: 'It is built only for storage.',
        ifWrong: ['That is around one person.', 'That links sites across a city.', 'That is a local network over Wi-Fi.', null] },
    ],
  },
  aplusSpeeds: {
    title: 'A+ Check: Speeds, Distances and Power',
    questions: [
      { q: 'Which standard was the first that could use both 2.4 GHz and 5 GHz, with a top speed of 600 Mbps?',
        choices: ['802.11g', '802.11n', '802.11ac', '802.11a'], answer: 1,
        why: 'It is also called Wi-Fi 4.',
        ifWrong: ['It uses one band and stops at 54 Mbps.', null, 'It uses one band and is far faster.', 'It uses one band and stops at 54 Mbps.'] },
      { q: 'An old stockroom handheld never gets past 11 Mbps on Wi-Fi, even beside the access point. Which standard does it use?',
        choices: ['802.11a', '802.11g', '802.11ax', '802.11b'], answer: 3,
        why: '11 Mbps is the most it can do.',
        ifWrong: ['That one reaches 54 Mbps.', 'That one reaches 54 Mbps.', 'That one is measured in gigabits.', null] },
      { q: 'A design team wants the newest Wi-Fi, able to use 2.4, 5 and 6 GHz. Which standard do they ask for?',
        choices: ['802.11be', '802.11ac', '802.11n', '802.11g'], answer: 0,
        why: 'It is Wi-Fi 7 and uses all three bands.',
        ifWrong: [null, 'It uses only one band.', 'It has no 6 GHz.', 'It uses only 2.4 GHz.'] },
      { q: 'A desk phone needs 12 W at the switch port. Which is the lowest PoE standard that runs it?',
        choices: ['802.3bt Type 4', '802.3at', '802.3af', '802.11af'], answer: 2,
        why: 'It gives up to 15.4 W.',
        ifWrong: ['It works, but it is far more than the phone needs.', 'It works, but a lower one is enough.', null, 'That is a wireless name, not a power standard.'] },
      { q: 'A new ceiling access point needs 45 W at the switch port. What must the switch support?',
        choices: ['802.3af', '802.3bt Type 3', '802.3at', 'Any managed switch'], answer: 1,
        why: 'It gives up to 60 W.',
        ifWrong: ['It gives up to 15.4 W.', null, 'It gives up to 30 W.', '“Managed” is about settings, not power.'] },
      { q: 'A quote says “PoE+ switch”. What is the most power one port can send?',
        choices: ['30 W', '15.4 W', '60 W', '90 W'], answer: 0,
        why: 'PoE+ is 802.3at.',
        ifWrong: [null, 'That is the first PoE standard.', 'That needs a newer standard.', 'That is the strongest type.'] },
      { q: 'Two switches in one server rack, 3 m apart, need a 40 Gbps copper link. Which cable?',
        choices: ['Cat 6a', 'Cat 7', 'Cat 6', 'Cat 8'], answer: 3,
        why: 'It carries 25 or 40 Gbps, up to 30 m.',
        ifWrong: ['It stops at 10 Gbps.', 'It is rated for 10 Gbps.', 'It stops at 10 Gbps, on short runs.', null] },
      { q: 'A new desk is 120 m of cable from the network closet. Which copper category reaches it?',
        choices: ['Cat 6a', 'Cat 8', 'None of them', 'Cat 7'], answer: 2,
        why: 'Copper network cable runs 100 m at most, whatever the category.',
        ifWrong: ['It reaches 100 m, not 120.', 'It reaches only 30 m at its top speed.', null, 'It reaches 100 m, not 120.'] },
      { q: 'Which Thunderbolt version was the first to use the USB-C connector?',
        choices: ['Thunderbolt 2', 'Thunderbolt 3', 'Thunderbolt 4', 'Thunderbolt 5'], answer: 1,
        why: 'The change came with it, along with 40 Gbps.',
        ifWrong: ['It has the older, smaller connector.', null, 'It kept the connector of the version before it.', 'It kept the connector too.'] },
      { q: 'Which category carries 10 Gbps to 100 m and has a shield around every wire pair?',
        choices: ['Cat 7', 'Cat 5e', 'Cat 6', 'Cat 5'], answer: 0,
        why: 'Shielding on each pair is its best-known feature.',
        ifWrong: [null, 'It stops at 1 Gbps.', 'It does not reach that far at that speed.', 'It stops at 100 Mbps.'] },
      { q: 'Which subnet mask is the same as /16?',
        choices: ['255.0.0.0', '255.255.255.0', '255.255.255.255', '255.255.0.0'], answer: 3,
        why: 'Two 255s make /16.',
        ifWrong: ['That is /8.', 'That is /24, Northstar’s mask.', 'That marks one single address, not a network.', null] },
      { q: 'An FTP server’s log shows that commands arrive but no file is ever sent. Which port carries FTP’s commands?',
        choices: ['20', '22', '21', '23'], answer: 2,
        why: 'It is FTP’s control port.',
        ifWrong: ['That one carries the files.', 'That is SSH.', null, 'That is Telnet.'] },
    ],
  },
  aplusWindowsNet: {
    title: 'A+ Check: Windows Networking and Network Security',
    questions: [
      { q: 'An engineer uses her phone’s hotspot on site, and her laptop used 6 GB of her plan in a day. What do you turn on for that Wi-Fi network?',
        choices: ['Network discovery', 'A static address', 'Metered connection', 'Reconnect at Sign-In'], answer: 2,
        why: 'Windows then holds back updates and syncing.',
        ifWrong: ['It lets other devices see hers. It saves no data.', 'An address has no effect on how much data is used.', null, 'That belongs to mapped drives.'] },
      { q: 'Which is true of PCs in a domain and not of PCs in a workgroup?',
        choices: ['One account can sign in at any PC', 'A PC can share a folder', 'A PC can use Wi-Fi', 'Each PC keeps a separate list of its people'], answer: 0,
        why: 'A domain controller checks it.',
        ifWrong: [null, 'Both can do that.', 'Both can do that.', 'That is how the other kind works.'] },
      { q: 'You type a static address on a test PC: 10.20.10.55, mask 255.255.255.0. Which default gateway can work?',
        choices: ['10.20.30.1', '127.0.0.1', '10.20.10.255', '10.20.10.1'], answer: 3,
        why: 'It is on the same network as the PC.',
        ifWrong: ['It is on another network, so the PC can’t reach it directly.', 'That is the PC itself.', 'That address is kept for messages to everyone on the network.', null] },
      { q: 'In Settings, a user can choose between two network profiles. Which profile can’t she choose, because Windows sets it?',
        choices: ['Public', 'Domain', 'Private', 'Guest'], answer: 1,
        why: 'Windows uses it when it finds a domain controller.',
        ifWrong: ['It is one of her two choices.', null, 'It is one of her two choices.', 'Windows has no profile with that name.'] },
      { q: 'A partner’s building needs visitors to use its proxy. What must their instruction sheet give you to set it by hand?',
        choices: ['A drive letter and a path', 'A subnet mask and a gateway', 'An address and a port', 'An SSID and a channel'], answer: 2,
        why: 'Those two find the proxy server.',
        ifWrong: ['Those map a network drive.', 'Those belong to the address.', null, 'Those belong to Wi-Fi.'] },
      { q: 'A router’s menu lists TKIP, AES and “TKIP and AES”. Which should no network use anymore?',
        choices: ['TKIP', 'AES', 'WPA3', 'WPA2 with AES'], answer: 0,
        why: 'It is an old patch with known weaknesses.',
        ifWrong: [null, 'It is the strong one.', 'It is the newest protection for Wi-Fi.', 'It is still acceptable.'] },
      { q: 'What does WPA3-Personal protect against that WPA2-Personal does not?',
        choices: ['Someone unplugging the router to reset its settings', 'Someone recording a device joining and guessing the passphrase later', 'Interference from a microwave in the break room', 'A user sharing the passphrase with a friend'], answer: 1,
        why: 'Its safer way to join gives them nothing to test guesses on.',
        ifWrong: ['No Wi-Fi setting can stop that.', null, 'That is about radio, not security.', 'It is still a shared passphrase.'] },
      { q: 'Which of these is multifactor authentication for a wireless network?',
        choices: ['A passphrase and then the same passphrase again', 'A password and a PIN', 'A long passphrase', 'A certificate on the laptop and the user’s password'], answer: 3,
        why: 'Something you have and something you know.',
        ifWrong: ['That is one thing, twice.', 'Both are things you know.', 'It is strong, but it is one factor.', null] },
      { q: 'A clinic’s owner wants gambling and malware sites blocked for everyone on the office network. Which router setting is it?',
        choices: ['Port forwarding', 'SSID broadcast', 'Content filtering', 'Screened subnet'], answer: 2,
        why: 'It blocks sites by kind.',
        ifWrong: ['It lets traffic in.', 'It shows or hides the Wi-Fi name.', null, 'It separates a public server.'] },
      { q: 'From home, an owner types his office’s public address and sees the router’s sign-in page. What should be changed?',
        choices: ['The guest network’s passphrase', 'Remote management, turned off', 'The Wi-Fi channel', 'The subnet mask'], answer: 1,
        why: 'The page should open only from inside.',
        ifWrong: ['Guests are not the problem here.', null, 'It has no effect on the internet side.', 'A mask does not hide a sign-in page.'] },
      { q: 'A shop’s router sits on the counter beside the card reader, where customers can touch it. What is the best fix?',
        choices: ['Hide the SSID so customers can’t find it', 'Put it on the floor behind a metal filing cabinet', 'Use a longer admin password on the router', 'Move it to a locked cabinet, high and near the middle'], answer: 3,
        why: 'Nobody can touch it, and the signal still carries.',
        ifWrong: ['The box can still be reset by hand.', 'Metal blocks Wi-Fi, and it can still be reached.', 'A reset button skips the password.', null] },
      { q: 'A router comes sealed from the store. Its admin password has just been changed. What comes next, before anyone uses it?',
        choices: ['Update its firmware', 'Forward the ports people may need', 'Turn on UPnP', 'Hide the network name'], answer: 0,
        why: 'It may have waited in a warehouse while holes were found.',
        ifWrong: [null, 'Open a door only when there is a reason.', 'That lets apps open doors by themselves.', 'That is optional, and it keeps nobody out.'] },
    ],
  },
};

/* ------------------------------------------------------- Objective, sources */

// The weekly objective, shown in the hero.
const ITS04_OBJECTIVE = 'By the end of this module you can trace a user’s connection from the desk to the internet, check the physical link first, and work any “can’t connect” ticket with the same six-question checklist. You can read `ipconfig`, `ping`, `tracert`, `nslookup`, and `Test-NetConnection` output, spot an APIPA address or a stale DNS answer, and tell one person’s problem from a whole site’s. You can also help with personal phones on Wi-Fi and with the VPN, join a computer to the domain in the right place, and explain all of it in plain language. A+ Core 1: **2.1** TCP and UDP ports and protocols · **2.2** wireless networking technologies · **2.4** network configuration concepts (VPN) · **2.5** networking hardware · **2.6** SOHO network configuration and IP addressing · **2.7** internet connection types and network types · **2.8** networking tools · **3.2** cable types and connectors · **5.5** troubleshoot network issues. A+ Core 2: **1.7** Windows networking on a client · **2.3** wireless security protocols and authentication · **2.10** SOHO network security.';

const ITS04_SOURCES = [
  { title: 'ipconfig', org: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig', note: 'Every switch of the command you use most in this module, including /all, /release, /renew and /flushdns.' },
  { title: 'nslookup', org: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/nslookup', note: 'How nslookup asks a DNS server directly, and how to read its answer.' },
  { title: 'Test-NetConnection', org: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/powershell/module/nettcpip/test-netconnection', note: 'Testing whether a service is listening on a port, from a Windows PC.' },
  { title: 'TCP/IP addressing and subnetting', org: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/troubleshoot/windows-client/networking/tcpip-addressing-and-subnetting', note: 'Addresses, masks and default gateways, explained for Windows support.' },
];

/* ----------------------------------------------------------- Page state */

// Saved to the student's account (module_progress.case_state): each check's
// and the card sort's "complete" and its time, and whether the walkthrough was
// started. Never answers or a score.
const ITS04_STATE_ID = 'its04-page-v1';
// Students see the guided lab as Lab 9.14 and the practice tickets as Lab 9.15
// (their steps on Module Home); the keys are older than that numbering. Since
// 2026-11-27 Module 9's Prove It gates completion (the its04 Prove It
// migration) and the guided lab is Practice It. It keeps its course_module_labs
// row, so its walkthrough record still saves. The practice tickets lab has
// its own lab key, and so has the Prove It.
const ITS04_LAB1_KEY = 'lab-its-04-connectivity';
const ITS04_PRACTICE_KEY = 'lab-its-04-practice-tickets';
const ITS04_PROVE_KEY = 'lab-its-04-prove-it';
const ITS04_LAB_KEYS = [ITS04_LAB1_KEY, ITS04_PRACTICE_KEY, ITS04_PROVE_KEY];
const ITS04_COACH_ID = 'hd-m04';
const ITS04_LAB1_START = 'Start Lab 9.14 walkthrough';

const ITS04_DEFAULT_STATE = {
  consoleStarted: false, consoleCompleted: false,
  cardSortCompleted: false, cardSortCompletedAt: null,
  learnCheckCompleted: false, learnCheckCompletedAt: null,
  aplusCheckCompleted: false, aplusCheckCompletedAt: null,
  aplusSpeedsCheckCompleted: false, aplusSpeedsCheckCompletedAt: null, aplusSpeedsCheckPicks: null,
  aplusWindowsNetCheckCompleted: false, aplusWindowsNetCheckCompletedAt: null, aplusWindowsNetCheckPicks: null,
};

let its04State = null;
// The engine reads and writes each reading's done date (its-04-reading-<n>) itself.
const ITS04_CHECK_PASS_TENTHS = 7;
// The card sort's saved completion fields (the checks' go to the engine below).
const ITS04_SORT_SAVED = ['cardSortCompleted', 'cardSortCompletedAt'];

// Called by the engine on every draw (HdeskLearn: its page memory and the
// check's confirmed state follow the student signed in). options.onResult
// hears a resend of this browser's unconfirmed save (LabRuntime.loadCaseState).
function its04Load(user, options) {
  // Card sort picks live in page memory: a different student signing in
  // without a reload starts them fresh.
  const userId = user && user.userId;
  if (userId !== its04SortUser) {
    its04SortUser = userId;
    its04SortPicks = {};
    its04SortFailed = false;
    its04SortSaving = false;
    its04SortSaveToken += 1;
  }
  its04State = LabRuntime.loadCaseState(ITS04_STATE_ID, 'its-04', user, ITS04_DEFAULT_STATE, options);
  // The simulator's popup message is the only way a walkthrough is recorded;
  // a return by link only shows that it wasn't (see itsNoteCoachReturn).
  itsNoteCoachReturn(user, ITS04_COACH_ID, [ITS04_LAB1_KEY]);
  if (typeof markModuleContentOpened === 'function') markModuleContentOpened(user, 'it-support', 'its-04');
  return its04State;
}

// With onResult, the caller hears whether the account saved it (the engine's check save).
function its04Save(onResult) {
  const user = its04Learn.user;
  if (user && its04State) LabRuntime.saveCaseState(ITS04_STATE_ID, 'its-04', user, its04State, onResult ? { onResult } : {});
}

// The "Name it" card sort's saved "complete" (and its time), read by its status line.
function its04SortCompleted() {
  return Boolean(its04State && its04State[ITS04_SORT_SAVED[0]] === true);
}

// One card of the card sort: its name and one line about it, then one row of
// box buttons. A wrong box says why and the student picks again; the right
// box shows the card's line and settles it. Feedback only, no score. The picks
// are page memory (a different student signing in starts fresh); a finished
// sort saves its "complete".
let its04SortPicks = {};
let its04SortUser = null;
// True once the account reported it didn't save the finished sort; True while a save is on its way.
let its04SortFailed = false;
let its04SortSaving = false;
// Counts sort saves (and changes of student): only the newest save clears its04SortSaving.
let its04SortSaveToken = 0;
function its04SortCard(card) {
  const picks = its04SortPicks[card.id] || [];
  const last = picks.length ? picks[picks.length - 1] : undefined;
  const settled = picks.includes(card.answer);
  const lid = `its04-sort-${card.id}`;
  const buttons = ITS04_CARD_SORT.buckets.map((bucket) => {
    const picked = picks.includes(bucket);
    const cls = picked ? (bucket === card.answer ? ' is-answer' : ' is-wrong') : '';
    return `<button type="button" class="its01-choice its02-sort-box${cls}" data-its04-sort="${esc(card.id)}" data-bucket="${esc(bucket)}" aria-pressed="${picked}" ${settled || picked ? 'disabled' : ''}>${esc(bucket)}</button>`;
  }).join('');
  const feedback = last === undefined ? ''
    : settled
      ? `<p class="its01-check-result is-right"><i class="ri-check-line" aria-hidden="true"></i> <strong>Right.</strong></p><p class="its01-check-why">${esc(card.why)}</p>`
      : `<p class="its01-check-result is-wrong"><i class="ri-close-line" aria-hidden="true"></i> <strong>Not quite.</strong> Try another.</p><p class="its01-check-why">${esc(ITS04_CARD_SORT.whyNot[last] || '')} ${esc(ITS04_CARD_SORT.really[card.id] || '')}</p>`;
  const art = ITS04_SORT_ART[card.id];
  return `<li class="its02-sort-card">
    ${art ? `<svg class="its04-sort-art" viewBox="0 0 64 40" aria-hidden="true" focusable="false">${art}</svg>` : ''}
    <p class="its01-check-prompt" id="${lid}">${esc(card.name)}</p>
    <p class="its04-sort-desc">${esc(card.desc)}</p>
    <div class="its02-sort-boxes" role="group" aria-labelledby="${lid}">${buttons}</div>
    <div class="its01-check-feedback" id="${lid}-feedback" data-k="sort-${esc(card.id)}" tabindex="-1" aria-live="polite">${feedback}</div>
  </li>`;
}

const its04Day = (iso) => HdeskLearn.day(iso);

// The card sort's status line: a finished sort that didn't save asks to try
// again; a saved one shows its date. No score.
function its04SortFooter() {
  const anyAnswered = Object.keys(its04SortPicks).length > 0;
  const reset = anyAnswered ? `<button type="button" class="its01-check-reset" data-its04-sort-reset data-k="sort-reset"${its04SortSaving ? ' disabled' : ''}><i class="ri-restart-line" aria-hidden="true"></i> Start again</button>` : '';
  const saveFailed = its04SortFailed && its04SortDone();
  const retry = saveFailed ? '<button type="button" class="its01-check-reset" data-its04-sort-retry data-k="sort-retry"><i class="ri-refresh-line" aria-hidden="true"></i> Try again</button>' : '';
  let status = '';
  if (saveFailed) {
    status = '<i class="ri-error-warning-line" aria-hidden="true"></i> Your result didn’t save. Try again.';
  } else if (its04SortCompleted()) {
    const day = its04Day(its04State[ITS04_SORT_SAVED[1]]);
    status = `<i class="ri-check-line" aria-hidden="true"></i> ${esc(ITS04_CARD_SORT.title)} complete${day ? ` (${esc(day)})` : ''}. You can do it again any time.`;
  }
  return `<div class="its01-check-footer" data-live="sort-status"><p class="its01-check-status" role="status" tabindex="-1" data-k="sort-status">${status}</p><span class="its01-check-actions">${retry}${reset}</span></div>`;
}

// The card sort part (Lesson 9.1, page 10): drawn in place of its block.
function its04CardSort() {
  return `<div class="its01-check its02-sort" data-its04-cardsort id="its04-cardsort">
    <h3>${esc(ITS04_CARD_SORT.title)}</h3>
    <p class="its01-instruction">${esc(ITS04_CARD_SORT.intro)}</p>
    <ul class="its02-sort-list">${ITS04_CARD_SORT.cards.map(its04SortCard).join('')}</ul>
    ${its04SortFooter()}
  </div>`;
}

// A box picked for a card. A finished sort saves "complete" (and its time) once.
function its04Sort(cardId, bucket) {
  const card = ITS04_CARD_SORT.cards.find((c) => c.id === cardId);
  if (!card || !ITS04_CARD_SORT.buckets.includes(bucket)) return;
  const picks = its04SortPicks[cardId] || [];
  if (picks.includes(card.answer) || picks.includes(bucket)) return;
  its04SortPicks[cardId] = picks.concat(bucket);
  if (its04State && its04SortDone() && !its04SortCompleted()) its04SaveSort();
  its04Learn.draw(`sort-${cardId}`);
}

function its04SortDone() {
  return ITS04_CARD_SORT.cards.every((card) => (its04SortPicks[card.id] || []).includes(card.answer));
}

// Ticks the sort and saves it. Only an explicit false from the save takes the
// tick off again (an unknown result leaves it), and only if the same student
// still has the same completion (matched by its time, not by object).
// fromRetry: a failed retry puts focus back on Try again.
function its04SaveSort(fromRetry) {
  const [done, doneAt] = ITS04_SORT_SAVED;
  const userId = its04Learn.user && its04Learn.user.userId;
  const at = new Date().toISOString();
  its04State[done] = true;
  its04State[doneAt] = at;
  its04SortFailed = false;
  its04SortSaving = true;
  const token = ++its04SortSaveToken;
  its04Save((ok) => {
    // The newest save releases the flag even after a sign-out; a change of
    // student bumps the token, so an older student's save never does.
    if (token === its04SortSaveToken) its04SortSaving = false;
    const state = its04State;
    if (ok !== false || !state || !its04Learn.user || its04Learn.user.userId !== userId || state[doneAt] !== at) { its04Learn.draw(); return; }
    state[done] = false;
    state[doneAt] = null;
    its04SortFailed = true;
    its04Save();
    its04Learn.draw(fromRetry ? 'sort-retry' : undefined);
  });
}

// Start again on the card sort: every card goes back to no box.
function its04ResetSort() {
  if (its04SortSaving) return;
  its04SortPicks = {};
  its04SortFailed = false;
  its04Learn.draw('sort-reset');
}

// The simulator's Parts D and E and tickets 9-F to 9-K open only for links
// with parts=2 (ui/helpdesk.js HD_PARTS, 2026-12-30).
const its04PartsHref = (href) => href.replace('#', '&parts=2#');

// Lab 9.14: the hd-m04 coach on three tickets (HD-2212, HD-2213 and HD-2360),
// a request (SR-2222, RITM0010164) and the Training Router in the IT Service
// Desk simulator (ui/helpdesk-coaches.js). Feedback only: no score.
function its04Lab1() {
  const user = its04Learn.user;
  const button = itsWalkthroughButton(user, [ITS04_LAB1_KEY]);
  return `<section class="its01-section its01-lab-section" id="its04-lab-9-1" aria-labelledby="its04-lab-9-1-title">
    <div class="its01-section-heading"><span>1</span><div><p class="its01-kicker">Practice It · coached</p><h2 id="its04-lab-9-1-title">${esc(itsLabTitle(ITS04_LAB1_KEY))}</h2></div></div>
    <p class="its01-instruction">${HdeskLearn.text('It is Thursday morning at the Service Desk. In the IT Service Desk simulator you work two calls and a request with the connectivity checklist. Part A is INC0010523: Jonah Pryce started today in Purchasing, and his desk PC says there’s no internet. You find out whether it is one person or many, check the link, read the floor 2 network closet, move him to a working jack, renew his address, test the path and the services, and hand the dead jack to Network Operations. Part B is INC0010524: Farah Qureshi’s docked laptop can’t open the intranet, though the person beside her can. You read both adapters and the Wi-Fi, compare `ping` with `nslookup`, find this morning’s change, clear the old answer, and prove the fix. Part C is RITM0010164: you join Kenji Watanabe’s new laptop to the domain with the provisioning account, in the Logistics OU, and check it in Active Directory. Part D is INC0010627: you make Calista Ferrante’s new laptop ready for a returns desk in Lakeland, first at the Service Desk and then over the phone. Part E is the Training Router, a small-office router with factory settings and a setup sheet you work down. It has no ticket. A coach guides you through each step.')}</p>
    <p class="its01-instruction">The coach names the goal of each typed step; open Show me the command if you need it. The lab is complete when all five parts are done. Practice: not graded. Feedback only, no score.</p>
    <a class="itsw-evidence-button" data-its04-console-launch href="${esc(its04PartsHref(itsCoachLaunchHref(ITS04_COACH_ID, user)))}" target="_blank" rel="opener">
      <i class="${button.icon}" aria-hidden="true"></i> ${{ redo: 'Redo the walkthrough', review: 'Review the walkthrough', start: ITS04_LAB1_START }[button.mode]}
    </a>
    ${itsWalkthroughNoticeHtml(user, ITS04_COACH_ID, [ITS04_LAB1_KEY], ITS04_LAB1_START, ITS04_LAB1_INCOMPLETE)}
    ${itsLabStatusHtml(user, ITS04_LAB1_KEY, { label: 'Lab 9.14', prefix: 'its01', pendingText: 'Complete all five parts of the guided walkthrough in the simulator to finish this lab.' })}
    ${itsRedoNoticeHtml(user, [{ key: ITS04_LAB1_KEY, action: 'Run the walkthrough again to resubmit this lab.' }])}
  </section>`;
}

// Lab 9.15, the module's eleven unguided tickets, not graded: the simulator
// opens just these tickets in their own saved shift (?practice=its-04,
// ui/helpdesk.js), with feedback but no score. Opened with an opener, so once
// all eleven are done the simulator can report it (its04ReceivePracticeCompletion).
function its04PracticeTicketsHref(user) {
  const student = typeof LabRuntime !== 'undefined' ? LabRuntime.anonymousStudentId(user) : '';
  // done=: a student who already has the completion keeps the five old tickets as worked.
  const done = itsLabSubmitted(user, ITS04_PRACTICE_KEY) ? `&done=${ITS04_OLD_PRACTICE_TICKETS.join(',')}` : '';
  return its04PartsHref(`${SIM_ORIGIN}?practice=its-04&student=${encodeURIComponent(student)}${done}#/helpdesk/tickets`);
}
function its04PracticeTickets() {
  const user = its04Learn.user;
  return `<section class="its01-section its01-lab-section" id="its04-lab-9-2" aria-labelledby="its04-lab-9-2-title">
    <div class="its01-section-heading"><span>2</span><div><p class="its01-kicker">Practice It · on your own</p><h2 id="its04-lab-9-2-title">${esc(itsLabTitle(ITS04_PRACTICE_KEY))}</h2></div></div>
    <p class="its01-instruction">Eleven tickets on your own in the IT Service Desk simulator, in the same queue: 9-A, Teams calls that keep breaking up; 9-B, the internet crawling for a whole site (it arrives with three more tickets about it); 9-C, a new starter’s laptop that won’t join the domain; 9-D, a phone that won’t connect to the work Wi-Fi; 9-E, a remote worker who can’t open the Sales drive from home; 9-F, a desk move that leaves nothing working, not even websites; 9-G, updates that won’t download; 9-H, every website saying the proxy isn’t responding; 9-I, websites that open while nothing at work does; 9-J, no way to print when a coworker is out; 9-K, a shipping screen that drops every few minutes. Work each to Resolved (or handed to the right team), with “Check my work” feedback and no score.</p>
    <p class="its01-instruction">Practice: not graded. Your answers aren’t sent. Finish all eleven tickets: work each one to Resolved, or hand it to the right team, and give it your work note. Check my work shows what is still missing. The simulator then tells this page, and your account records that you completed Lab 9.15.</p>
    <a class="itsw-evidence-button" data-its04-practice-launch href="${esc(its04PracticeTicketsHref(user))}" target="_blank" rel="opener">
      <i class="ri-play-list-line" aria-hidden="true"></i> Open the practice tickets
    </a>
    ${itsLabStatusHtml(user, ITS04_PRACTICE_KEY, { label: 'Lab 9.15', prefix: 'its01', pendingText: 'Finish all eleven tickets: work each to Resolved, or hand it to the right team, and give it your work note.' })}
  </section>`;
}

// The Prove It step is the engine's instructions screen (steps below); it stays
// open as it is today (the lock decision is Megan's). A Prove It message
// changed the attempt: redraw if this page is open.
function its04ProveChanged() {
  if (document.querySelector('.its04-shell')) its04Learn.rerender();
}

function its04Sources() {
  return `<div class="msources-block">
    <h3 class="msources-title">Further Reading</h3>
    <ul class="msources-list">
      ${ITS04_SOURCES.map((source) => `<li class="msources-item">
        <a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer" class="msources-link"><span class="msources-title-text">${esc(source.title)}</span><span class="msources-org">${esc(source.org)}</span></a>
        ${source.note ? `<p class="msources-note">${esc(source.note)}</p>` : ''}
      </li>`).join('')}
    </ul>
  </div>`;
}

/* ------------------------------------------------------ Module 9 home */

/* Module Home's rows, in order (the engine draws the header card, path,
 * progress card and step groups; they replaced the left rail). Some lessons
 * share a filed lesson (9.1, 9.2 and 9.6 are in its-04-lesson-01), but each is
 * its own step with its own done date (its-04-reading-<n>). No row shows
 * minutes (no "about"): the filed minutes stay in the lessons and
 * portal/data.js. Lab numbers match their step: the guided lab is Lab 9.14 and
 * the practice tickets Lab 9.15 (their keys and element ids never change).
 * (2026-12-30) */
const ITS04_STEPS = [
  { num: '9.1', section: 'learn', icon: 'ri-router-line', reading: 1, target: 'its04-reading-1', short: 'How a Network Fits Together', title: 'How a Network Fits Together' },
  { num: '9.2', section: 'learn', icon: 'ri-hashtag', reading: 2, target: 'its04-reading-2', short: 'Addresses', title: 'Addresses' },
  { num: '9.3', section: 'learn', icon: 'ri-list-check', reading: 3, target: 'its04-reading-3', short: 'The Connectivity Checklist', title: 'The Connectivity Checklist' },
  { num: '9.4', section: 'learn', icon: 'ri-wifi-line', reading: 4, target: 'its04-reading-4', short: 'Wi-Fi, DHCP, and DNS', title: 'Wi-Fi, DHCP, and DNS from the Desk' },
  { num: '9.5', section: 'learn', icon: 'ri-lock-line', reading: 5, target: 'its04-reading-5', short: 'VPN, Domain, and Plain Words', title: 'VPN, Joining the Domain, and Saying It Plainly' },
  { num: '9.6', section: 'learn', icon: 'ri-speed-line', reading: 6, target: 'its04-reading-6', short: 'Speeds and Power', title: 'Speeds, Distances and Power' },
  { num: '9.7', section: 'learn', icon: 'ri-computer-line', reading: 7, target: 'its04-reading-7', short: 'Windows Networking', title: 'Windows Networking on a Client' },
  { num: '9.8', section: 'learn', icon: 'ri-shield-keyhole-line', reading: 8, target: 'its04-reading-8', short: 'Wireless Security', title: 'Wireless Security' },
  { num: '9.9', section: 'learn', icon: 'ri-home-wifi-line', reading: 9, target: 'its04-reading-9', short: 'Small-Office Network', title: 'Securing a Small-Office Network' },
  { num: '9.10', section: 'learn', icon: 'ri-question-line', check: 'learn', target: 'its04-checks', short: 'Knowledge Check', title: 'Knowledge Check' },
  { num: '9.11', section: 'learn', icon: 'ri-question-line', check: 'aplus', target: 'its04-checks-2', short: 'A+ Networking', title: 'A+ Check: Core 1 Networking' },
  { num: '9.12', section: 'learn', icon: 'ri-question-line', check: 'aplusSpeeds', target: 'its04-aplus-speeds', short: 'A+ Speeds', title: 'A+ Check: Speeds, Distances and Power' },
  { num: '9.13', section: 'learn', icon: 'ri-question-line', check: 'aplusWindowsNet', target: 'its04-aplus-windows', short: 'A+ Windows Networking', title: 'A+ Check: Windows Networking and Network Security' },
  { num: '9.14', section: 'practice', icon: 'ri-tools-line', labKey: ITS04_LAB1_KEY, target: 'its04-lab-9-1', short: 'Guided Lab', title: 'Guided Lab' },
  { num: '9.15', section: 'practice', icon: 'ri-tools-line', labKey: ITS04_PRACTICE_KEY, target: 'its04-lab-9-2', short: 'Practice Tickets', title: 'Practice Tickets' },
  { num: '9.16', section: 'prove', icon: 'ri-award-line', labKey: ITS04_PROVE_KEY, target: 'its04-prove-it', short: 'Assessment Lab', title: 'Assessment Lab' },
];
// The Prove It card's sentences before this page moved to the engine, word for word.
const ITS04_PROVE_SUMMARY = 'Work a new ticket on your own in the IT Service Desk simulator: no coach, no hints, and no feedback before you submit. Set the ticket fields, chat with the user, check the laptop with the connectivity checklist, fix what is yours to fix, and write a key finding, a work note, and a reply. Type the checklist’s commands in PowerShell: the commands you type are part of your evidence. Plan on about 35 minutes. Your instructor reviews your work.';

// Module Home and the screens are the engine's; below Home, Module 9's labs
// and Further Reading.
function viewItsModuleNinePage(user, program) {
  return its04Learn.view(user, program, {
    after: () => `${its04Lab1()}
      ${its04PracticeTickets()}
      ${its04Learn.flashcards()}

      <section class="its01-section" id="its04-sources" aria-labelledby="its04-sources-title"><div class="its01-section-heading"><span><i class="ri-book-open-line" aria-hidden="true"></i></span><div><p class="its01-kicker">Reference — not a graded step</p><h2 id="its04-sources-title">Sources &amp; Further Reading</h2></div></div>${its04Sources()}</section>`,
  });
}

// The engine wires the page; Module 9 adds its card sort and its guided lab launch.
function wireItsModuleNinePage() {
  its04Learn.wire((event) => {
    const sort = event.target.closest('[data-its04-sort]');
    if (sort) {
      if (!sort.disabled) its04Sort(sort.dataset.its04Sort, sort.dataset.bucket);
      return;
    }
    if (event.target.closest('[data-its04-sort-reset]')) {
      its04ResetSort();
      return;
    }
    if (event.target.closest('[data-its04-sort-retry]')) {
      if (its04State && its04SortDone() && its04SortFailed) { its04SaveSort(true); its04Learn.draw('sort-status'); }
      return;
    }
    const launch = event.target.closest('[data-its04-console-launch]');
    if (launch) {
      if (itsLaunchWalkthrough(event, launch, its04Learn.user, ITS04_COACH_ID)) {
        its04State.consoleStarted = true;
        its04Save();
      }
      itsRefreshWalkthroughNotice(its04Learn.user, ITS04_COACH_ID, [ITS04_LAB1_KEY], ITS04_LAB1_START, ITS04_LAB1_INCOMPLETE);
    }
  });
}

/* ----------------------------------------- Lab 9.14 and Lab 9.15 saves */

// Lab 9.14's finished work, read from the cleaned snapshot (itsCleanCoachWork):
// HD-2212, HD-2213 and HD-2360 resolved, an entry for SR-2222, and Part E (the
// Training Router, no ticket) in work.parts. SR-2222 is the request record
// whose number is RITM0010164. The cleaned work doesn't keep the request's own
// state; the coach checks that the request is Closed Complete before it shows
// Finish, so the entry being there is the page's check on the request. The
// coach checks every step in order before it shows Finish; the saved work
// keeps no step list, so the page checks the end. An old tab could still send
// an early message.
const ITS04_LAB1_TICKETS = ['HD-2212', 'HD-2213', 'HD-2360'];
const ITS04_LAB1_REQUEST = 'SR-2222';
const ITS04_LAB1_TICKETLESS = ['E'];
const ITS04_LAB1_INCOMPLETE = 'Your walkthrough wasn’t saved: all five parts have to be finished. Close the simulator tab, open the walkthrough again from this page, and finish the parts that are left. Your work is still there.';
function its04Lab1Complete(work) {
  const tickets = work && Array.isArray(work.tickets) ? work.tickets : [];
  const resolved = (id) => tickets.some((entry) => entry.id === id && entry.status === 'Resolved');
  const parts = itsCleanPartLetters(work && work.parts);
  return ITS04_LAB1_TICKETS.every(resolved) && tickets.some((entry) => entry.id === ITS04_LAB1_REQUEST)
    && ITS04_LAB1_TICKETLESS.every((letter) => parts.includes(letter));
}

async function its04ReceiveCoachCompletion(event) {
  if (!event.data || event.data.type !== 'mnt-coach-complete' || event.data.id !== ITS04_COACH_ID) return;
  if (event.origin !== new URL(SIM_ORIGIN).origin) return;
  const user = await currentUser();
  if (!user) { itsConfirmCoachReceipt(event, false); return; }
  const wrongStudent = itsCoachStudentMismatch(event, user);
  if (wrongStudent) { itsConfirmCoachReceipt(event, false, wrongStudent); return; }

  const work = itsCleanCoachWork(event.data.work);
  const coachKey = `${user.userId}|${ITS04_COACH_ID}`;
  if (!its04Lab1Complete(work)) {
    itsIncompleteWalkthroughs.add(coachKey);
    itsRefreshWalkthroughNotice(user, ITS04_COACH_ID, [ITS04_LAB1_KEY], ITS04_LAB1_START, ITS04_LAB1_INCOMPLETE);
    itsConfirmCoachReceipt(event, false, 'incomplete');
    return;
  }
  itsIncompleteWalkthroughs.delete(coachKey);

  // Submit first: Lab 9.14 counts as complete only once the portal has its
  // attempt (saved now, or already waiting or approved).
  const partIds = itsPartIds(['HD-2212', 'HD-2213', ITS04_LAB1_REQUEST, 'HD-2360'], work.parts, ITS04_LAB1_TICKETLESS);
  const received = await itsSubmitWalkthroughLabs(user, 'its-04', [ITS04_LAB1_KEY], work, partIds);
  const stillSignedIn = await itsStillSignedIn(user);
  if (stillSignedIn) its04Learn.user = user;
  if (received) {
    const saved = LabRuntime.load(ITS04_STATE_ID, user, ITS04_DEFAULT_STATE);
    saved.consoleStarted = true;
    saved.consoleCompleted = true;
    LabRuntime.save(ITS04_STATE_ID, user, saved);
    if (stillSignedIn) its04State = saved;
    if (typeof markModuleLabComplete === 'function') markModuleLabComplete(user, 'it-support', 'its-04', ITS04_LAB1_KEY);
  }
  itsConfirmCoachReceipt(event, received);

  // Another student signed in meanwhile: their page is not redrawn or scrolled.
  if (!stillSignedIn || !document.querySelector('.its04-shell')) return;
  its04Learn.rerender();
  const section = document.getElementById('its04-lab-9-1');
  if (section) section.scrollIntoView({ block: 'start' });
}

// Lab 9.15's completion: the simulator's practice set says its eleven tickets
// are done (ui/helpdesk.js hdPracticeReport; the set's `complete` and `done`
// rules in ui/helpdesk-data.js). Saved once, as a lab attempt with no score
// and no answers: completion, its time and the ticket ids. Every message gets
// an answer, so the simulator can say whether it was saved.
const ITS04_OLD_PRACTICE_TICKETS = ['HD-2214', 'HD-2215', 'HD-2219', 'HD-2220', 'HD-2221'];
const ITS04_PRACTICE_TICKETS = [...ITS04_OLD_PRACTICE_TICKETS, 'HD-2361', 'HD-2362', 'HD-2363', 'HD-2364', 'HD-2365', 'HD-2366'];
const ITS04_PRACTICE_LOCK_MS = 15000;
function its04StorageGet(key) { try { return localStorage.getItem(key); } catch (_) { return null; } }
function its04StorageSet(key, value) { try { localStorage.setItem(key, value); } catch (_) { /* storage blocked: no lock */ } }
function its04StorageRemove(key) { try { localStorage.removeItem(key); } catch (_) { /* storage blocked */ } }

async function its04ReceivePracticeCompletion(event) {
  const data = event.data;
  if (!data || data.type !== 'mnt-practice-complete' || data.id !== 'its-04') return;
  if (event.origin !== new URL(SIM_ORIGIN).origin) return;
  const reply = (saved, reason) => {
    if (!event.source || typeof event.source.postMessage !== 'function') return;
    event.source.postMessage({ type: 'mnt-practice-received', id: 'its-04', nonce: data.nonce, saved: saved === true, ...(reason ? { reason } : {}) }, event.origin);
  };
  const user = await currentUser();
  if (!user) { reply(false, 'signed-out'); return; }
  const wrongStudent = itsCoachStudentMismatch(event, user);
  if (wrongStudent) { reply(false, wrongStudent); return; }
  const tickets = Array.isArray(data.tickets) ? data.tickets : [];
  // Already recorded (as loaded at sign-in, or saved on this page): confirm,
  // whatever the set sends (done= leaves the old tickets out).
  if (itsLabSubmitted(user, ITS04_PRACTICE_KEY)) { reply(true); return; }
  if (tickets.length !== ITS04_PRACTICE_TICKETS.length || !ITS04_PRACTICE_TICKETS.every((id) => tickets.includes(id))) { reply(false, 'incomplete'); return; }
  if (itsLabSubmitting(user, ITS04_PRACTICE_KEY)) { reply(false, 'busy'); return; }
  // lab_attempts allows many rows per lab and this lab has no
  // course_module_labs row, so the database won't refuse a second record.
  // Another course page tab in this browser may be saving right now (the
  // lock), or may already have saved (the database read): either way, no
  // second record.
  const lock = `mnt.practice-save.${user.userId}.${ITS04_PRACTICE_KEY}`;
  const held = Number(its04StorageGet(lock)) || 0;
  if (Date.now() - held < ITS04_PRACTICE_LOCK_MS) { reply(false, 'busy'); return; }
  its04StorageSet(lock, String(Date.now()));
  let saved = false;
  try {
    const existing = await its04SavedPracticeAttempt(user);
    if (existing === null) { reply(false, 'save-failed'); return; }
    if (existing) {
      user.latestLabAttemptByKey = { ...(user.latestLabAttemptByKey || {}), [ITS04_PRACTICE_KEY]: existing };
      saved = true;
    } else {
      saved = await itsSubmitLabAttempt(user, 'its-04', ITS04_PRACTICE_KEY, {
        state: 'complete', result: { source: 'mnt-practice-complete', practiceSet: 'its-04', tickets: ITS04_PRACTICE_TICKETS.slice(), parts: ITS04_PRACTICE_TICKETS.slice() },
      });
    }
  } finally {
    its04StorageRemove(lock);
  }
  if (saved && typeof markModuleLabComplete === 'function') markModuleLabComplete(user, 'it-support', 'its-04', ITS04_PRACTICE_KEY);
  reply(saved, saved ? '' : 'save-failed');
  // Another student signed in meanwhile: their page is not redrawn.
  if (!(await itsStillSignedIn(user))) return;
  its04Learn.user = user;
  if (document.querySelector('.its04-shell')) its04Learn.rerender();
}

// The student's saved Lab 9.15 record, read from the database: the attempt
// (in the shape latestLabAttemptByKey holds), false when there is none, or
// null when the read failed. A superseded or returned record doesn't count.
async function its04SavedPracticeAttempt(user) {
  if (typeof mntSupabase === 'undefined') return null;
  try {
    const { data, error } = await mntSupabase.from('lab_attempts')
      .select('completed_at, reviewed_at, redo_requested, superseded_at')
      .eq('user_id', user.userId).eq('lab_key', ITS04_PRACTICE_KEY)
      .not('completed_at', 'is', null)
      .order('completed_at', { ascending: false });
    if (error) { console.error('Lab 9.15 completion read failed', error); return null; }
    const row = Array.isArray(data) ? data.find((entry) => entry && !entry.superseded_at && entry.redo_requested !== true) : null;
    return row ? { completedAt: row.completed_at, reviewedAt: row.reviewed_at || null, redoRequested: row.redo_requested === true, supersededAt: row.superseded_at || null } : false;
  } catch (error) {
    console.error('Lab 9.15 completion read threw', error);
    return null;
  }
}

function its04OnMessage(event) {
  itsProveReceiveMessage(event, { moduleKey: 'its-04', labKey: ITS04_PROVE_KEY, onChange: its04ProveChanged });
  return Promise.all([its04ReceivePracticeCompletion(event), its04ReceiveCoachCompletion(event)]);
}

const its04Learn = HdeskLearn.register({
  moduleKey: 'its-04',
  moduleNumber: 9,
  program: 'it-support',
  keepPrefix: 'its04-player-',
  lessons: ITS04_ENGINE_LESSONS,
  player: ITS04_PLAYER,
  parts: ITS04_PARTS,
  diagrams: { data: ITS04_DIAGRAM_HEADINGS, draw: ITS04_DIAGRAM_DRAW, words: its04DiagramWords },
  flashcards: ITS04_CARDS,
  steps: ITS04_STEPS,
  objective: ITS04_OBJECTIVE,
  checks: {
    learn: { data: ITS04_CHECKS.learn, saved: ['learnCheckCompleted', 'learnCheckCompletedAt'], passTenths: ITS04_CHECK_PASS_TENTHS },
    aplus: { data: ITS04_CHECKS.aplus, saved: ['aplusCheckCompleted', 'aplusCheckCompletedAt'], passTenths: ITS04_CHECK_PASS_TENTHS },
    aplusSpeeds: { data: ITS04_CHECKS.aplusSpeeds, saved: ['aplusSpeedsCheckCompleted', 'aplusSpeedsCheckCompletedAt', 'aplusSpeedsCheckPicks'], passTenths: ITS04_CHECK_PASS_TENTHS },
    aplusWindowsNet: { data: ITS04_CHECKS.aplusWindowsNet, saved: ['aplusWindowsNetCheckCompleted', 'aplusWindowsNetCheckCompletedAt', 'aplusWindowsNetCheckPicks'], passTenths: ITS04_CHECK_PASS_TENTHS },
  },
  prove: {
    labKey: ITS04_PROVE_KEY,
    prepLabKey: ITS04_LAB1_KEY,
    prepLabName: 'Lab 9.14',
    summary: ITS04_PROVE_SUMMARY,
    nextModule: 10,
    pendingText: 'Press Submit in the simulator when you finish the ticket.',
  },
  state: { id: ITS04_STATE_ID, load: its04Load, save: its04Save, get: () => its04State },
});
itsReadingsRegister('its-04', () => its04Learn.user, () => its04Learn.refreshHome());

registerModuleLab({
  program: 'it-support', moduleNumber: 9, moduleKey: 'its-04',
  view: viewItsModuleNinePage, wire: wireItsModuleNinePage, onMessage: its04OnMessage,
});
