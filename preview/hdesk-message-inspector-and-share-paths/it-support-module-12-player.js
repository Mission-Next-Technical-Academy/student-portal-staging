/* Module 12's three lessons, page by page (2026-12-30): the two review lessons
 * and "How the Capstone Works". All data; it-support-module-12.js builds the
 * filed lesson's blocks and the engine's pages from it. A page is
 *   { title, blocks, warm, first, check, more }
 * blocks: the engine's block types (docs/HDESK_LEARN_ENGINE.md).
 * first: the "Which Would You Do First?" activity: a story, then one line per
 *   choice: [choice, verdict, why].
 * warm, check, more: { q, answer, options: [[choice, feedback], ...] }. The
 * engine shuffles the choices; answer is the place in this list. */

// One table on a page, shown in labeled groups of at most five rows.
function its12Group(head, caption, rows) {
  return { table: { caption, head, rows } };
}

const ITS12_HEAD_TICKET = ['The user says or you see', 'It is probably', 'Do this first', 'Learned in'];
const ITS12_HEAD_WINDOWS = ['You need to', 'Use', 'Learned in'];
const ITS12_HEAD_MOVE = ['It happens', 'Do this', 'Learned in'];

const ITS12_READINGS = [
  /* ------------------------------------------------------------ 12.1 */
  {
    number: 1,
    heading: 'Core 1 Review: The Exam’s Five Domains',
    learn: [
      'Match a hardware, network, printer or cloud symptom to its likely cause',
      'Choose the first safe action for each one',
      'Say which jobs Tier 1 does and which it hands on',
      'Find the lesson to go back to when a row looks new',
    ],
    comingUp: 'You’ll use these habits on every ticket in the capstone shift. Nothing in the shift is new.',
    pages: [
      {
        title: 'Mobile Devices (1.0)',
        warm: {
          q: 'Six tickets in ten minutes say the same app is down. You set one as the parent. Where do your updates go?',
          answer: 0,
          options: [
            ['On the parent ticket', 'One update there reaches everyone linked to it.'],
            ['On each ticket, written six times', 'That takes time, and the six can end up saying different things.'],
            ['Nowhere, until the app is fixed', 'People need news every 30 minutes, even when nothing has changed.'],
          ],
        },
        blocks: [
          { p: 'This lesson walks through the five domains of the Core 1 exam, one page each. Pages 1 to 4 put a user’s words next to the likely cause, because that is how a ticket arrives and how the exam asks. Page 5 is your one-page troubleshooting review.' },
          { p: 'Almost everything here is review. Three small facts are new, and each is marked **New here**. If a row looks strange, open the lesson named beside it before you go on.' },
          { p: 'Core 1 1.1, 1.2 and 1.3 · 13% of the exam' },
          { p: 'A laptop or a phone is a full computer in a small case. Most of its tickets come down to three questions: does it have power, what is it joined to, and is a part worn out?' },
          { h5: 'Mobile device tickets' },
          its12Group(ITS12_HEAD_TICKET, 'The device itself', [
            ['“It dies by lunch”', 'A worn battery, or one busy app', 'Read battery health and battery use by app', 'Lessons 4.4 and 8.8'],
            ['Three keys do nothing', 'A fault in the built-in keyboard', 'Plug in a USB keyboard to compare', 'Lesson 4.4'],
            ['The laptop’s case bulges', 'A swollen battery', 'Power off, don’t charge it, keep people away, escalate', 'Lesson 4.4'],
            ['Wi-Fi is weak right after a repair', 'An antenna wire left off the wireless card', 'Hand it back to Desktop Support', 'Lessons 4.4 and 4.11'],
          ]),
          its12Group(ITS12_HEAD_TICKET, 'What it joins', [
            ['The dock charges, and the monitors stay dark', 'A USB-C port that doesn’t carry video', 'Check the laptop model’s port list', 'Lessons 4.3 and 4.11'],
            ['The new headset isn’t in the list', 'It isn’t in pairing mode', 'Put it in pairing mode, and look again', 'Lesson 8.4'],
            ['A map can’t find the driver', 'Location is off for that app, or no view of the sky', 'Check location for that app, then step outside', 'Lessons 8.4 and 8.8'],
            ['Mail works on the new phone, and contacts are empty', 'Contacts aren’t set to sync', 'Turn on sync for contacts', 'Lesson 8.4'],
          ]),
          { note: { title: 'On the Exam', text: 'The exam says **near-field scanner** for the laptop part that reads a badge held against it. It uses NFC, the same radio as a door badge or tap-to-pay. Lesson 4.4 calls it NFC.' } },
        ],
        first: {
          story: 'A user’s phone went through the wash. It is off. He asks what to do.',
          choices: [
            ['Leave it off, and bring it in', 'Right.', 'Power is what ruins a wet board. Keep it off.'],
            ['Charge it to see if it wakes up', 'Not first.', 'Power and water together do the most harm.'],
            ['Press every button to test it', 'Not first.', 'Pressing can turn it on and push water deeper.'],
          ],
        },
        check: {
          q: 'A USB-C dock runs two monitors on most laptops. On one model it charges the laptop, and both monitors stay dark. What is most likely?',
          answer: 0,
          options: [
            ['That laptop’s USB-C port doesn’t carry video', 'USB-C is a shape. What it carries depends on the port.'],
            ['The monitors are broken', 'They work with the other laptops.'],
            ['The dock has no power', 'It is charging the laptop.'],
          ],
        },
        more: [{
          q: 'In an underground garage, a phone’s map shows the driver a few streets away from where he is. Outside, it is exact. Why?',
          answer: 2,
          options: [
            ['His data plan is used up', 'The map still loads.'],
            ['Bluetooth is off', 'It doesn’t give the phone a position.'],
            ['The phone can’t reach GPS satellites there', 'It falls back on cell towers, which are rougher.'],
          ],
        }],
      },
      {
        title: 'Networking (2.0)',
        blocks: [
          { p: 'Core 1 2.1 to 2.8 · 23% of the exam' },
          { p: 'Network questions feel large until you ask them in order. Is there a link? Is there an address? Does the name turn into an address? Is the service listening? Each step rules out a whole group of causes.' },
          { h5: 'Network tickets' },
          its12Group(ITS12_HEAD_TICKET, 'Address and name', [
            ['The address starts with 169.254', 'No DHCP server answered', 'Check the cable or Wi-Fi, then renew the address', 'Lessons 9.2 and 9.4'],
            ['Sites open by number and not by name', 'DNS', 'Run `nslookup` with the site’s name', 'Lesson 9.4'],
            ['A printer and a PC keep dropping off in turn', '**New here:** two devices have the same address', 'Set one to get its address from DHCP', 'This page'],
            ['New guests get no address at noon', 'The pool is used up', 'Report it. A shorter lease gives addresses back sooner', 'Lesson 7.6'],
          ]),
          its12Group(ITS12_HEAD_TICKET, 'Ports, radio and equipment', [
            ['Shared folders are blocked after a firewall change', 'Port 445', 'Send the port and the time to the firewall’s owner', 'Lessons 7.6 and 9.6'],
            ['2.4 GHz is slow in a full building', 'Neighbors on the same channel', 'Report it. Channels 1, 6 and 11 don’t overlap', 'Lesson 9.4'],
            ['The new camera has no outlet', 'It can take power over its network cable', 'Ask for a PoE switch port, or a PoE injector', 'Lesson 9.6'],
            ['Finance and visitors share one switch', 'It needs a VLAN for each', 'Network Operations sets it up', 'Lesson 9.2'],
          ]),
          { note: { title: 'On the Exam', text: 'The exam likes pairs. **TCP** checks that everything arrived, and **UDP** sends without checking. A **switch** joins devices on one network, and a **router** joins networks. **A** points a name to an address, and **CNAME** points a name to a name.' } },
        ],
        first: {
          story: 'One PC can’t open any website. `ping` to its gateway replies. `ping` to 8.8.8.8 replies too.',
          choices: [
            ['Test the name lookup with `nslookup`', 'Right.', 'The path works by number, so check the names.'],
            ['Replace the network cable', 'Not first.', 'Two replies came back through that cable.'],
            ['Restart the building’s router', 'Not first.', 'It is shared, and it is passing this PC’s traffic now.'],
          ],
        },
        check: {
          q: 'A café’s guests stay about half an hour. By noon, new guests can’t get an address, though only ten people are there. What should change?',
          answer: 1,
          options: [
            ['The Wi-Fi name', 'A new name gives out no more addresses.'],
            ['A shorter DHCP lease', 'Addresses come back soon after each guest leaves.'],
            ['A longer DHCP lease', 'Guests who have left would hold addresses even longer.'],
          ],
        },
        more: [{
          q: 'A bank sends a contract as a file. Every part must arrive, in order. Which protocol does it need underneath?',
          answer: 0,
          options: [
            ['TCP', 'It checks that each part arrived and resends what is missing.'],
            ['UDP', 'It sends without checking.'],
            ['NTP', 'It sets clocks.'],
          ],
        }, {
          q: 'A new wall phone needs power and network, and there is no outlet near it. The switch supports 802.3af. What does the phone need?',
          answer: 2,
          options: [
            ['A battery backup on the wall', 'It would still need an outlet to charge from.'],
            ['A Wi-Fi analyzer', 'It measures wireless signals.'],
            ['One network cable to that switch', 'The switch sends power and data over the same cable.'],
          ],
        }],
      },
      {
        title: 'Hardware (3.0)',
        blocks: [
          { p: 'Core 1 3.1 to 3.8 · 25% of the exam' },
          { p: 'Hardware questions are about fit. Will this part go in, will it run at full speed, and is there enough power for it? Check the model before you order, and check the power before you open the case.' },
          { h5: 'Hardware choices and faults' },
          its12Group(ITS12_HEAD_TICKET, 'Will it fit?', [
            ['“I bought more memory”', 'DDR4 and DDR5 don’t mix. Laptops use the small size', 'Check the model’s memory type before it is ordered', 'Lessons 4.4 and 4.10'],
            ['“The new board is smaller than the old one”', 'A microATX board fits an ATX case', 'Check the socket and the maker: Intel or AMD', 'Lesson 4.9'],
            ['“Which drive is fastest?”', 'NVMe on M.2, then SATA SSD, then hard drive', 'Check that the slot takes NVMe', 'Lessons 4.4 and 4.10'],
            ['“We can’t lose this data”', 'RAID 1, 5, 6 or 10. Never RAID 0', 'Count how many drives may fail. **New here:** RAID isn’t a backup, so back up too', 'Lesson 4.4'],
          ]),
          its12Group(ITS12_HEAD_TICKET, 'Power and printers', [
            ['It switches off under heavy load', 'Heat, or too small a power supply', 'Check the vents and fans, then the wattage', 'Lessons 4.10 and 10.3'],
            ['The power supply’s fan has stopped', 'A failed supply', 'Replace the whole supply. Never open it', 'Lessons 4.8 and 4.10'],
            ['Pages smudge when touched', 'The laser printer’s fuser', 'Let it cool, then escalate the part', 'Lessons 4.5 and 4.12'],
            ['Blues and greens are missing on a color laser', '**New here:** the cyan cartridge is empty. One missing color points at one cartridge', 'Read the supply levels, and replace that cartridge', 'This page'],
          ]),
          { note: { title: 'On the Exam', text: 'The exam says **20+4 pin motherboard connector** for the main power plug, and **secured prints** for jobs that wait until the person badges in.' } },
        ],
        first: {
          story: 'A sheet is stuck deep inside a laser printer that has just finished 300 pages.',
          choices: [
            ['Pull the sheet out quickly', 'Not first.', 'The fuser is hot enough to burn.'],
            ['Switch it off, and let it cool', 'Right.', 'The heat goes first, then the sheet.'],
            ['Print a test page to push it out', 'Not first.', 'A second sheet makes a second jam.'],
          ],
        },
        check: {
          q: 'A video editor adds a second graphics card. Now the PC switches off the moment a big project starts to render. What do you suspect first?',
          answer: 1,
          options: [
            ['The monitor’s refresh rate', 'A refresh rate doesn’t switch a PC off.'],
            ['A power supply that is too small', 'Two cards at full load can ask for more than it can give.'],
            ['The wrong file system', 'It would not turn the PC off.'],
          ],
        },
        more: [{
          q: 'A studio needs the fastest possible scratch space. The files are copies and can be lost. Which RAID level gives speed and no protection?',
          answer: 2,
          options: [
            ['RAID 1', 'It keeps two copies of everything.'],
            ['RAID 6', 'It gives up space to survive two failures.'],
            ['RAID 0', 'It splits the data across drives and keeps no spare copy.'],
          ],
        }, {
          q: 'A booklet prints on both sides. Every second page is upside down. Which setting is wrong?',
          answer: 0,
          options: [
            ['Which edge the page flips on', 'Long edge and short edge turn the back of the sheet differently.'],
            ['The toner-saving mode', 'It makes pages lighter.'],
            ['The paper tray’s number', 'The paper is feeding normally.'],
          ],
        }],
      },
      {
        title: 'Virtualization and Cloud (4.0)',
        blocks: [
          { p: 'Core 1 4.1 and 4.2 · 11% of the exam' },
          { p: 'A virtual machine is a whole computer made of software. The cloud is someone else’s computers, rented. For any cloud ticket, ask one thing first: who looks after the part that broke?' },
          { h5: 'Who looks after what?' },
          its12Group(['You rent', 'Example', 'The provider looks after', 'You look after', 'Learned in'], 'Three kinds of cloud service', [
            ['SaaS: a finished app', 'Microsoft 365', 'Everything under the app', 'Your users and your data', 'Lesson 4.1'],
            ['PaaS: a place to run your own code', 'A web app service', 'The servers and their operating systems', 'Your app and its data', 'Lesson 4.1'],
            ['IaaS: virtual servers', 'A rented Windows server', 'The hardware', 'The operating system, its updates and everything above it', 'Lesson 4.1'],
          ]),
          its12Group(['You see', 'It means', 'Do this first', 'Learned in'], 'Virtual machines', [
            ['The host and the VM both crawl', 'The VM was given too much memory', 'Shut the VM down, and leave the host its share', 'Lesson 4.1'],
            ['An update broke the VM', 'A snapshot was taken before it', 'Go back to the snapshot', 'Lesson 4.2'],
            ['The VM has no antivirus', 'It can be attacked like any PC', 'Protect it and update it', 'Lesson 4.6'],
          ]),
          { note: { title: 'On the Exam', text: 'The four cloud models say who shares it: **public** (anyone), **private** (one organization), **community** (organizations with the same needs) and **hybrid** (a mix). **Ingress** is data going in, and **egress** is data coming out.' } },
        ],
        first: {
          story: 'A web app that your company rents (SaaS) is down for every customer. Its status page says so.',
          choices: [
            ['Reinstall the browser on each PC', 'Not first.', 'The fault isn’t on the PCs.'],
            ['Share the provider’s status with users, and link the tickets', 'Right.', 'The provider fixes it. Your job is to keep people informed.'],
            ['Ask Server & Identity to restart the app', 'Not first.', 'Your company doesn’t run that server.'],
          ],
        },
        check: {
          q: 'A claims worker’s laptop is stolen. She did all her work on a virtual desktop (VDI), and saved nothing on the laptop itself. Where is her work now?',
          answer: 1,
          options: [
            ['On the stolen laptop', 'The laptop only showed the desktop’s picture.'],
            ['On the company’s server', 'The desktop and its files run there. She can open them from another device.'],
            ['Nowhere, because a virtual desktop keeps nothing', 'Many virtual desktops keep a user’s files between sign-ins.'],
          ],
        },
        more: [{
          q: 'Staff use a finished web app for expenses. A security fix is needed on the servers behind it. Who installs it?',
          answer: 0,
          options: [
            ['The company that provides the app', 'With SaaS, the provider runs everything under the app.'],
            ['Your Service Desk', 'You have no access to those servers.'],
            ['Each member of staff', 'They only use the app.'],
          ],
        }],
      },
      {
        // Today's Lesson 12.1, word for word, with its 12-row table in three groups (the degraded-array row reworded).
        title: 'Hardware and Network Troubleshooting (5.0)',
        blocks: [
          { p: 'Core 1 5.1 to 5.6 · 28% of the exam' },
          { p: 'Every module from 4 to 10 taught you part of hardware and network troubleshooting. This page puts it together. Nothing here is new: each row names where you learned it.' },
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
          { h5: 'Table 1 · A+ domain 5.0 review: symptom, likely cause, Tier 1 first action and where you learned it' },
          its12Group(['Symptom', 'Likely cause', 'Tier 1 first action', 'Taught in'], 'Power, Heat and Startup', [
            ['No power, no lights, no fans', 'Outlet, power strip, power supply, laptop adapter', 'Try a known-good outlet and cable; check the adapter light; escalate a failed power supply', 'Module 10'],
            ['Fans run, beeps, no picture', 'The PC failed its power-on self-test (memory, graphics, board)', 'Note the beep pattern and when it started; escalate to Desktop Support', 'Module 10'],
            ['Random shutdowns or restarts under load', 'Overheating, failing power supply', 'Check vents and fans and Event ID 41; escalate for cleaning or the power supply', 'Modules 5 and 10'],
            ['Burning smell, smoke, swollen parts', 'Power or board failure', '**Keep people away; switch off and unplug only if it’s safe**, escalate', 'Module 10'],
            ['Blue screen', 'Driver, memory, disk', 'Read the stop code; roll back the recent change', 'Module 5'],
          ]),
          its12Group(['Symptom', 'Likely cause', 'Tier 1 first action', 'Taught in'], 'Drives, Screens and Batteries', [
            ['Clicking drive, S.M.A.R.T. warning, slow file access', 'Failing drive', '**Back up first**; escalate the replacement', 'Modules 3 and 5'],
            ['RAID “degraded” or one disk “failed”', 'One disk in the array failed', 'Escalate now: until it’s replaced, the array has less protection or none', 'Module 4'],
            ['“No signal”, fuzzy or cut-off picture', 'Wrong input, cable, display mode, resolution', 'Input source, cable, Win + P, native resolution', 'Modules 4 and 10'],
            ['Dim screen, flicker, dead pixels, touch in the wrong place', 'Backlight, cable or refresh rate, panel, digitizer', 'Test an external display; escalate the hardware', 'Module 4'],
            ['Battery drains fast, phone hot, swollen case', 'An app draining it, battery wear; swelling is a hazard', 'Check battery use by app and battery health; **swelling: power off, don’t charge**', 'Module 4'],
          ]),
          its12Group(['Symptom', 'Likely cause', 'Tier 1 first action', 'Taught in'], 'Network and Printers', [
            ['No, limited or intermittent network; slow; calls break up', 'Link, DHCP, DNS, interference, congestion', 'Work the connectivity checklist', 'Module 9'],
            ['Printer streaks, smears, jams, garbled pages', 'Drum or head, fuser, rollers, driver', 'The printer fix order and defect table', 'Module 4'],
          ]),
          { diagram: 'symptoms' },
          { p: 'When you’re not sure which row fits, ask: does it happen for one person or many? Many people at once usually means something shared (a switch, a server, a service), and that’s a different ticket from one laptop.' },
          { note: { title: 'On the Exam', text: 'CompTIA lists these as symptoms, such as **capacitor swelling**, **bootable device not found** and **port flapping**. Users never say those words. Match what they say to the exam’s name.' } },
        ],
        first: {
          story: 'A drive has started to click. Its files still open.',
          choices: [
            ['Back up the files', 'Right.', 'It may stop at any moment, and the files can’t be bought again.'],
            ['Run a long disk check', 'Not first.', 'Hours of reading can finish off a failing drive.'],
            ['Restart, and see if the clicking stops', 'Not first.', 'The drive may not start again.'],
          ],
        },
        check: {
          q: 'A laptop runs all day on its charger. The second the charger is unplugged, it goes dark. Which part do you suspect?',
          answer: 1,
          options: [
            ['The screen', 'It works while the charger is connected.'],
            ['The battery', 'It should carry the laptop when the charger is out, and it doesn’t.'],
            ['The Wi-Fi card', 'It has no part in keeping the laptop on.'],
          ],
        },
        more: [{
          q: 'One user’s pages come out pale. Her coworkers print the same file on the same printer, and theirs are dark. Where do you look?',
          answer: 2,
          options: [
            ['At the printer’s drum', 'It would affect everyone’s pages.'],
            ['At the toner level', 'Low toner would fade every user’s pages.'],
            ['At her print settings', 'Draft or toner-saving mode may be on for her alone.'],
          ],
        }, {
          q: 'At 2:00, all eight people in one row lose the network. The rest of the floor is fine. What do you suspect?',
          answer: 0,
          options: [
            ['Something the row shares, such as a switch', 'Eight people at the same moment rarely have eight separate faults.'],
            ['Eight bad network cards', 'That many parts don’t fail together.'],
            ['The company’s internet line', 'The rest of the floor would be offline too.'],
          ],
        }],
      },
    ],
  },
  /* ------------------------------------------------------------ 12.2 */
  {
    number: 3,
    heading: 'Core 2 Review: The Exam’s Four Domains',
    learn: [
      'Choose the right Windows, macOS or Linux tool for a job',
      'Spot the security problem inside an ordinary ticket, and take the first safe step',
      'Use the repair ladder: the smallest fix first, and a reset last',
      'Follow the rules for changes, backups, safety and private data',
    ],
    pages: [
      {
        title: 'Operating Systems (1.0)',
        warm: {
          q: 'A user’s charger works on a coworker’s laptop, and hers still won’t charge. Which part do you look at next?',
          answer: 1,
          options: [
            ['The touchpad', 'It has no part in charging.'],
            ['The charging port on her laptop', 'The charger is good, so look at what it plugs into.'],
            ['The Wi-Fi card', 'It connects to a network, not to power.'],
          ],
        },
        blocks: [
          { p: 'Core 2 is the software half of the exam: operating systems, security, software troubleshooting and the way a professional works. There is one page for each domain.' },
          { p: 'Almost everything here is review. One small fact is new, and it is marked **New here**.' },
          { p: 'Core 2 1.1 to 1.11 · 28% of the exam' },
          { p: 'You don’t need to know every tool. You need to know which one answers the question in front of you.' },
          { h5: 'Which tool answers it?' },
          its12Group(ITS12_HEAD_WINDOWS, 'Windows', [
            ['See what starts when a user signs in', 'Task Manager › Startup apps', 'Lesson 5.6'],
            ['Put yesterday’s driver back', 'Device Manager › Driver tab › Roll Back Driver', 'Lessons 5.1 and 5.6'],
            ['Read why a service failed', 'Event Viewer › System', 'Lesson 5.6'],
            ['See the policies on a PC', '`gpresult /r`', 'Lesson 5.8'],
            ['Repair Windows’ own files', '`sfc /scannow`', 'Lesson 5.8'],
          ]),
          its12Group(ITS12_HEAD_WINDOWS, 'Editions, macOS and Linux', [
            ['Join a domain, or turn on BitLocker', 'Windows Pro or Enterprise, not Home', 'Lesson 5.4'],
            ['Close a frozen Mac app', 'Force Quit: Option + Command + Esc', 'Lesson 5.9'],
            ['Run one Linux command as administrator', '`sudo` in front of it', 'Lesson 5.10'],
            ['Open a VPN from a hotel', 'Join the Wi-Fi first, then the VPN', 'Lessons 9.5 and 9.7'],
            ['Give a new user the Office apps', 'Assign a license in the admin center', 'Lessons 8.3 and 8.6'],
          ]),
          { note: { title: 'On the Exam', text: 'The exam writes the short names: **MMC**, **msinfo32**, **resmon**, **devmgmt.msc**. Your screen shows the long ones: Microsoft Management Console, System Information, Resource Monitor, Device Manager.' } },
        ],
        first: {
          story: 'A user’s PC became slow this week. She has added no programs that she knows of.',
          choices: [
            ['Reset this PC', 'Not first.', 'That is the last step, not the first.'],
            ['Open Task Manager, and sort by what is busy', 'Right.', 'It shows the cause before you change anything.'],
            ['Add more memory', 'Not first.', 'You don’t know yet that memory is short.'],
          ],
        },
        check: {
          q: 'You run `robocopy` with `/MIR` from a user’s folder straight to the top level of a backup drive, not to a folder of its own. The drive also holds a folder of her old photos. What happens to them?',
          answer: 1,
          options: [
            ['They are copied to her PC', 'The copy goes one way.'],
            ['They are deleted from the backup drive', '`/MIR` makes the drive match the source, and the photos aren’t in the source.'],
            ['Nothing, because they are pictures', 'The command treats every file the same.'],
          ],
        },
        more: [{
          q: 'A lab PC runs a version of Windows that reached end of life last year. It works well. Why should it be replaced or upgraded?',
          answer: 0,
          options: [
            ['It gets no more security fixes', 'New weaknesses stay open on it.'],
            ['It will stop turning on', 'End of life doesn’t switch a PC off.'],
            ['Its files will be deleted', 'The files stay where they are.'],
          ],
        }, {
          q: 'A user’s PC at home runs Windows 11 Home. You try to reach it with Remote Desktop, and it can’t accept the connection. What works instead, with her at the PC?',
          answer: 2,
          options: [
            ['A bigger screen on your side', 'The size of your screen isn’t the limit.'],
            ['A second user account on her PC', 'Home still can’t be reached with Remote Desktop.'],
            ['Quick Assist', 'She types your code and chooses Allow. It works on Home.'],
          ],
        }],
      },
      {
        title: 'Security (2.0)',
        blocks: [
          { p: 'Core 2 2.1 to 2.11 · 28% of the exam' },
          { p: 'Security problems rarely say so. They arrive as “a strange email” or “my phone keeps asking me to approve something”. Your first step protects people and keeps the evidence.' },
          { h5: 'What is it, and what comes first?' },
          its12Group(ITS12_HEAD_TICKET, 'Someone is trying to get in', [
            ['A sign-in prompt she didn’t start', 'Someone has her password', 'She denies it. Verify her, reset the password, tell Security Operations', 'Lesson 11.3'],
            ['A call from “IT” asks for a code', 'Vishing', 'Hang up, and report it', 'Lessons 11.2 and 11.8'],
            ['An email from “the CEO” wants gift cards', 'Business email compromise (BEC)', 'Don’t reply. Report it as phishing', 'Lessons 11.2 and 11.8'],
            ['A stranger with full hands asks you to hold the door', 'Tailgating', 'Don’t let him in on your badge. Offer to call reception', 'Lessons 11.2 and 11.6'],
          ]),
          its12Group(ITS12_HEAD_TICKET, 'Something is already wrong', [
            ['Files have new names, and a note asks for money', 'Ransomware', 'Take the PC off the network, then call Security Operations', 'Lessons 6.5 and 6.7'],
            ['A phone with work mail is lost', 'Data at risk', 'Lock it, then tell Security Operations', 'Lesson 8.7'],
            ['Old drives leave the building', 'Data can be read from them', 'Wipe and check them, or shred them. Keep the certificate', 'Lesson 11.10'],
            ['A new router still has its first password', 'Anyone can look it up', 'Change it before anything else', 'Lesson 9.9'],
          ]),
          { note: { title: 'On the Exam', text: 'The exam’s first line for malware is **investigate and verify malware symptoms**. Its second is **quarantine infected system**. At Northstar that means: off the network first, then call Security Operations.' } },
        ],
        first: {
          story: 'Defender names a trojan on a user’s PC. The detection is real. The user has saved her work.',
          choices: [
            ['Run a cleanup tool while it stays connected', 'Not first.', 'It can spread while you work.'],
            ['Unplug the network cable and turn off Wi-Fi', 'Right.', 'It can’t reach other devices now. Call Security Operations next.'],
            ['Turn the PC off for the night', 'Not first.', 'What is in memory is evidence, and it would be lost.'],
          ],
        },
        check: {
          q: 'A user is reading a web page. The screen dims, and Windows asks whether an unknown app may make changes. She started nothing. What should she choose?',
          answer: 1,
          options: [
            ['Yes, so that the page can finish loading', 'A web page doesn’t need to change Windows.'],
            ['No, and then tell the Service Desk', 'A prompt nobody caused can be something harmful asking for rights.'],
            ['Yes, and then restart the PC', 'The change would already be made.'],
          ],
        },
        more: [{
          q: 'Someone takes bags of paper from behind an office at night. The bags hold printed customer lists. Which habit would have made them worthless?',
          answer: 0,
          options: [
            ['Shredding the lists', 'Nobody can read a page in small pieces.'],
            ['Longer passwords', 'The lists were on paper.'],
            ['A screen that locks itself', 'It protects a PC, not a printout.'],
          ],
        }, {
          q: 'Ten office PCs with hard drives will move to another department. What happens to the drives first?',
          answer: 2,
          options: [
            ['Degaussing', 'The drives would never work again.'],
            ['A quick format', 'The old files could be brought back.'],
            ['A full wipe that is checked afterward', 'The data is gone, and the drives can be used again.'],
          ],
        }],
      },
      {
        title: 'Software Troubleshooting (3.0)',
        blocks: [
          { p: 'Core 2 3.1 to 3.4 · 23% of the exam' },
          { p: 'Fix software the way you climb a ladder: one rung at a time, starting at the bottom. The low rungs are quick and safe. The ladder is the one from Lesson 5.2.' },
          { h5: 'What changed, the repair ladder and four quick causes' },
          its12Group(['If this changed', 'Undo it here', 'Learned in'], 'Before the ladder: what changed?', [
            ['A driver', 'Device Manager › Driver tab › Roll Back Driver', 'Lesson 5.1'],
            ['A program', 'Settings › Apps › Installed apps › Uninstall', 'Lesson 5.2'],
            ['A Windows update', '**New here:** Settings › Windows Update › Update history › Uninstall updates', 'This page'],
          ]),
          its12Group(['Rung', 'What you run', 'What it is for'], 'The repair ladder, lightest rung first', [
            ['1', 'Restart', 'Clears what is stuck in memory'],
            ['2', 'Safe Mode', 'Shows whether a driver or an app is the cause'],
            ['3', 'DISM, then `sfc /scannow`', 'Repairs Windows’ own files'],
            ['4', '`chkdsk C: /scan`', 'Checks the file system'],
            ['5', 'System Restore, then Startup Repair. Reset this PC is last, and is a Tier 2 decision', 'Puts system files and settings back'],
          ]),
          its12Group(ITS12_HEAD_TICKET, 'Four quick causes', [
            ['Secure sites and sign-in fail on one PC', 'Its clock is wrong', 'Turn on Set time automatically, and choose Sync now', 'Lesson 5.7'],
            ['“Low memory” every afternoon', 'Too much is open', 'Close what isn’t used. Sort Task Manager by Memory', 'Lesson 5.5'],
            ['A phone’s screen won’t turn', 'Rotation is locked', 'Unlock it, then try another app', 'Lesson 8.8'],
            ['“Your antivirus has expired”, with a site’s name', 'A website’s notifications', 'Block that site’s notifications', 'Lesson 6.6'],
          ]),
          { note: { title: 'On the Exam', text: 'The exam says **Applications crashing**, **Degraded performance**, **Time drift** and **Slow profile load**. Users say “it closes by itself”, “it’s slow”, “the clock is wrong” and “it sits at Welcome”.' } },
        ],
        first: {
          story: 'Four programs have crashed on one PC since it got a Windows update last night. The same programs run well on every other PC, and none of those got the update.',
          choices: [
            ['Reset this PC', 'Not first.', 'It is the last rung, and it isn’t yours to decide.'],
            ['Remove last night’s update', 'Right.', 'It is the thing that changed, and it can be put back.'],
            ['Replace the memory', 'Not first.', 'Nothing points at a part yet.'],
          ],
        },
        check: {
          q: 'A Windows update fails every night with an error. The PC’s drive has 1 GB free. What do you do first?',
          answer: 1,
          options: [
            ['Turn off the antivirus', 'That removes protection, and space is still short.'],
            ['Free up drive space, then try the update again', 'An update needs room to download and unpack.'],
            ['Reset this PC', 'That is the last rung of the ladder.'],
          ],
        },
        more: [{
          q: 'You ran `sfc /scannow` by itself. It found damaged files and could not repair some of them. What do you run next?',
          answer: 2,
          options: [
            ['Reset this PC', 'Lighter steps are still left.'],
            ['Format the drive', 'That would erase the user’s files.'],
            ['Run DISM, then run `sfc` again', 'DISM repairs the store of good copies that `sfc` takes its files from.'],
          ],
        }, {
          q: 'Since a user installed a flashlight app, her company phone shows ads over every screen. The signs of malware are verified. What is your first move?',
          answer: 0,
          options: [
            ['Have her turn on airplane mode', 'That takes the phone off its networks. Security Operations is called next.'],
            ['Have her uninstall the app', 'The app is evidence, and Security Operations will want it.'],
            ['Have her turn the phone off for the night', 'It should stay on, and this can’t wait.'],
          ],
        }],
      },
      {
        title: 'Operational Procedures (4.0)',
        blocks: [
          { p: 'Core 2 4.1 to 4.10 · 21% of the exam' },
          { p: 'This domain is how you work, not what you fix. It decides whether people trust you with their systems and their information.' },
          { h5: 'The professional’s first move' },
          its12Group(ITS12_HEAD_MOVE, 'Changes, backups and records', [
            ['A teammate wants to change a server at lunch', 'Ask for the change record: scope, risk, rollback and approval', 'Lesson 7.10'],
            ['The backup says “Success” every night', 'Restore a file from it. A backup is proven by a restore', 'Lesson 7.11'],
            ['A fix works for the third time', 'Write a knowledge base article', 'Lesson 2.3'],
            ['Someone hands you a found USB drive', 'Don’t plug it in. Write down what, when, where and who', 'Lesson 11.9'],
          ]),
          its12Group(ITS12_HEAD_MOVE, 'Safety, privacy and people', [
            ['Smoke comes from a PC', 'People first. Switch it off only if that is safe', 'Lessons 4.8 and 10.3'],
            ['You open a case to add memory', 'Unplug it, and wear an ESD strap', 'Lesson 4.8'],
            ['Private data is on the screen you share', 'Ask the user to close it. Keep it out of the ticket', 'Lessons 1.4 and 10.1'],
            ['A customer is angry', 'Listen, say the problem back, and give a time', 'Lessons 3.1 and 3.5'],
            ['An AI tool writes a command for you', 'Check each part before you run it', 'Lesson 1.5'],
          ]),
          { note: { title: 'On the Exam', text: 'The exam says **end-user acceptance** for the user’s “yes, it works” after a change, and **chain of custody** for the list of who held the evidence.' } },
        ],
        first: {
          story: 'A user sends you a screenshot to show an error. Behind the error, you can see her medical claim.',
          choices: [
            ['Attach it to the ticket. It shows the error', 'Not first.', 'Everyone who opens the ticket would see her claim.'],
            ['Delete it, and ask for a picture of the error alone', 'Right.', 'You need the error. You don’t need the claim.'],
            ['Forward it to your lead to ask', 'Not first.', 'That makes one more copy of private data.'],
          ],
        },
        check: {
          q: 'Attackers are using a new hole in the mail server right now. The change board meets on Thursday. Which type of change closes the hole today?',
          answer: 2,
          options: [
            ['A standard change', 'That is routine work, approved ahead of time.'],
            ['A normal change', 'It would wait for the board’s meeting.'],
            ['An emergency change', 'It is made now and reviewed afterward.'],
          ],
        },
        more: [{
          q: 'Storms often send sudden jumps in voltage through an office’s power lines. Which device protects the PCs from those jumps?',
          answer: 0,
          options: [
            ['A surge suppressor', 'It takes the extra voltage before it reaches them.'],
            ['A plain power strip', 'It adds outlets and no protection.'],
            ['A longer power cord', 'The jump travels along it.'],
          ],
        }, {
          q: 'You repeat a customer’s problem back to him. He says, “No, it’s only when I print from my phone.” What do you do?',
          answer: 1,
          options: [
            ['Go on with the fix you planned', 'It would fix a problem he doesn’t have.'],
            ['Thank him, and say the problem back again', 'You caught the mistake before you changed anything.'],
            ['Tell him he said something else before', 'It turns a useful correction into an argument.'],
          ],
        }],
      },
    ],
  },
  /* ------------------------------------------------------------ 12.3 */
  {
    number: 2,
    heading: 'How the Capstone Works',
    learn: [
      'Say what the capstone shift asks of you, in order: rank, work each ticket, write one KB article, write an after-action review',
      'Say what a critical error is, and what happens when one occurs',
      'Read how the capstone is scored (Table 2) and what goes in a KB article (Table 3)',
      'Plan about three and a half hours',
    ],
    pages: [
      {
        title: 'The Shift, Step by Step',
        blocks: [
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
        ],
      },
      {
        title: 'How It’s Scored',
        blocks: [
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
        ],
      },
      {
        title: 'The KB Article and the Review',
        blocks: [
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
          { p: 'You have written five-part drafts before. **Fix or workaround** is now Resolution, **Result** is Verification, and **Owner** is Audience. Title and Related tickets are the two new lines.' },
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
          { p: 'The three readiness checks come next. When all three lessons are marked done and all three checks are passed, the capstone shift opens.' },
        ],
      },
    ],
  },
];
