/* Module 10 (key its-08): the Learn It player's data for Lessons 10.1 to 10.6 (2026-12-30).
 *
 * The shared engine (it-support-learn-engine.js) draws the player: one page
 * at a time, each ending in one to three ungraded questions. Reading text is
 * never copied here: a page lists the positions of its blocks within its
 * reading (the blocks after that reading's "Reading N" heading in
 * ITS08_LESSONS, counted from 0). Every page title is new display text, so
 * each page has a `title`. `swap` replaces a block with one of Module 10's
 * interactive parts below; `after` follows one. They draw with the engine's
 * shared parts (its08Kit). `warm` is a lesson's opening question from an
 * earlier lesson.
 *
 * Some topics get no question or part here; tests/hdesk-m10-player.test.js
 * holds the rule. Tables 4 and 7 and the reading text about them show as
 * written, with no practice on them.
 *
 * Saved to the account: only the reading's done date (itsReadingSet), once every
 * question is right. An unfinished reading's page and picks are also kept in
 * this browser (Sign Out clears them); interactive state is page memory only. */

const ITS08_PLAYER = {
  1: [
    {
      title: 'A Guest on Their Screen', at: [0, 1, 2],
      check: {
        q: 'A user watches nervously as you start working on her screen. Which view of remote support fits this lesson?',
        answer: 1,
        options: [
          ['The PC belongs to the company, so anything on it is open', 'Think about what else is on that screen besides the fault.'],
          ['You are a guest there, and her own things are close by', 'Remote support is a privilege, often with email and files a click away.'],
          ['Once the session starts, she no longer needs to watch it', 'Remote support is meant to be seen by the person you help.'],
        ],
      },
    },
    {
      title: 'Quick Assist and Remote Support', at: [3, 4, 5, 6], swap: { 3: 'remoteCards', 4: 'shown', 5: 'shown', 6: 'shown' },
      check: {
        q: 'A lead asks who was on a user’s PC through Remote Support last week. Where do you look?',
        answer: 1,
        options: [
          ['In the user’s own list of recent files', 'That list shows their documents, not who connected.'],
          ['In the session log the tool keeps', 'It records who connected, to what, when and who allowed it.'],
          ['In the command console’s blank window', 'The console runs commands on the remote PC.'],
        ],
      },
      more: [
        {
          q: 'When may Northstar’s Remote Support connect without asking anyone first?',
          answer: 2,
          options: [
            ['To a person’s laptop, when the ticket is marked urgent', 'Urgency never replaces a person’s permission.'],
            ['To any company PC, when the user is away at lunch', 'Being away does not give permission for a person’s computer.'],
            ['To a server, kiosk or room PC, with the owner’s approval', 'Unattended access is kept for machines like these.'],
          ],
        },
      ],
    },
    {
      title: 'The Other Remote Tools', at: [7, 8, 9, 10], swap: { 10: 'toolsTable' },
      check: {
        q: 'A colleague wants to open Remote Desktop on a server to the internet so he can work from home. What do you tell him?',
        answer: 0,
        options: [
          ['RDP should never be open to the internet', 'RDP is for admins and must stay off the open internet.'],
          ['It is fine if he changes his password often', 'A password habit does not make this exposure acceptable.'],
          ['It is fine, because the server’s user can watch him', 'RDP opens a session of its own, so think about who would see it.'],
        ],
      },
      more: [
        {
          q: 'You only need a quick look at an error on a user’s screen during a Teams call. What is true of Teams screen sharing?',
          answer: 1,
          options: [
            ['It lets you take over the PC as soon as the call starts', 'Joining a call gives you no control of the PC.'],
            ['You see the screen, and have no control unless they give it', 'Sharing shows you the screen; control is the user’s choice.'],
            ['It reaches the PC even when no user is signed in to it', 'A shared screen needs a person in the call to share it.'],
          ],
        },
      ],
    },
    {
      title: 'Which Tool?', at: [11, 12, 13], swap: { 12: 'pcState' },
      check: {
        q: 'A user’s desktop shows nothing at all and will not start Windows. What do you do?',
        answer: 2,
        options: [
          ['Send a Quick Assist code and wait for them to type it', 'Think about whether that PC can accept a code.'],
          ['Send a Remote Support request to the sign-in screen', 'That screen exists only after Windows has started.'],
          ['Ask questions by phone, then send someone to the desk', 'No remote tool reaches a PC that is off or not starting.'],
        ],
      },
    },
    {
      title: 'The Four Habits, Every Session', at: [14, 15, 16, 17, 18], swap: { 15: 'habits' },
      check: {
        q: 'Halfway through a session, the fix needs the user to sign in to an app. What do you do?',
        answer: 1,
        options: [
          ['Ask them to read you the password so you can type it', 'A password is never shared with the desk.'],
          ['Ask them to type it themselves while you wait', 'The user types any sign-in that a session needs.'],
          ['Ask them to send it in the ticket chat for later', 'A password written down is still a shared password.'],
        ],
      },
      more: [
        {
          q: 'The fix works and you are ready to leave the session. What belongs in closing cleanly?',
          answer: 2,
          options: [
            ['Close the window quietly so the user can get back to work', 'The user should know what happened and when you left.'],
            ['Stay connected for an hour in case the fault comes back', 'A session stays open only while the work needs it.'],
            ['Confirm the fix, say you are leaving, end and log the times', 'That gives the user and the record a clear end.'],
          ],
        },
        {
          q: 'Why tell the user what you are opening as you work?',
          answer: 0,
          options: [
            ['It builds trust and can draw out a useful clue', 'People often add what you need when they hear what you check.'],
            ['It replaces the need to ask before connecting', 'Talking during a session does not give you permission for it.'],
            ['It lets you leave the times out of your note', 'The note still needs its record of the session.'],
          ],
        },
      ],
    },
  ],
  2: [
    {
      title: 'A Problem You’ve Never Seen', at: [0, 1, 2, 3],
      check: {
        q: 'A user reports a fault you have never seen. Which record of the start of the problem helps most?',
        answer: 0,
        options: [
          ['When it began and what changed just before', 'Timing and changes point you at a theory.'],
          ['How upset the user was when they called', 'Mood says nothing about the cause.'],
          ['Which fix worked on your last ticket', 'That was a different problem.'],
        ],
      },
    },
    {
      title: 'One Hypothesis at a Time', at: [4, 5, 6, 7, 8],
      check: {
        q: 'Your one test shows that your first idea was wrong. What comes next?',
        answer: 1,
        options: [
          ['Run the same test again until it gives a different result', 'A repeated test with no change adds nothing.'],
          ['Note the result, then pick the next most likely theory', 'The loop goes back to picking, with one idea ruled out.'],
          ['Hand the ticket on at once, because the theory failed', 'One failed idea does not use up the approved path.'],
        ],
      },
      more: [
        {
          q: 'You tried two checks and neither found the cause. What should the Tried line of your work note hold?',
          answer: 2,
          options: [
            ['Only the check that you expect to matter most', 'The next technician would repeat what you left out.'],
            ['A short line that says the usual steps were done', '“Usual steps” tells a reader nothing they can rely on.'],
            ['Each check and its result, in the order you did them', 'The list shows what is already ruled out.'],
          ],
        },
      ],
    },
    {
      title: 'When to Stop', at: [9], swap: { 9: 'stopTable' },
      check: {
        q: 'The next repair step would rebuild a folder that holds the only copy of a user’s files. What do you do?',
        answer: 1,
        options: [
          ['Run it now and tell the user about the risk afterward', 'Think about what the user loses if the step fails.'],
          ['Stop, and hand off with what is at risk', 'Carrying on would risk data, which is a reason to stop.'],
          ['Close the ticket and suggest they try it themselves', 'That leaves the same risk with someone less prepared.'],
        ],
      },
    },
    {
      title: 'Where Does the Clue Point?', at: [10, 11, 12, 13, 14],
      check: {
        q: 'A PC shows a message that the user’s password has expired. What do you rule in or out first?',
        answer: 1,
        options: [
          ['The network cabling', 'The message is not about reaching anything.'],
          ['The user’s account', 'An expired password is an account message.'],
          ['The display settings', 'A screen setting does not expire a password.'],
        ],
      },
    },
    {
      title: 'Something About the Domain', at: [15, 16],
      check: {
        q: 'On one PC, no internal name can be looked up and the domain controller does not answer a ping. Where does this point?',
        answer: 0,
        options: [
          ['At the network or DNS', 'The PC cannot reach or find the server.'],
          ['At a locked account', 'A locked account does not stop a ping.'],
          ['At a failing monitor', 'A display fault cannot block the network.'],
        ],
      },
    },
    {
      title: 'Stop, Escalate and Hand Off', at: [17, 18, 19],
      check: {
        q: 'The fix needs access you do not have, so you escalate. Which note hands it off well?',
        answer: 1,
        options: [
          ['“User still cannot work, please take this over from me”', 'It carries no evidence for the next team to use.'],
          ['“Checked A and B, both passed. Did not try C: no access”', 'The next team starts where you stopped.'],
          ['“Tried several things, none of them helped, escalating”', 'Nobody can tell which things were tried.'],
        ],
      },
    },
    {
      title: 'Commands in This Module', at: [20],
      check: {
        q: 'You want to know whether a PC can reach a server for one service. Which command fits?',
        answer: 1,
        options: [
          ['`nslookup northstar.example`', 'It looks up a name and does not try the service.'],
          ['`Test-NetConnection <host> -Port <n>`', 'It tries a connection to that one service.'],
          ['`Get-ADUser <user> -Properties …`', 'It reads an account and does not test a connection.'],
        ],
      },
    },
  ],
  3: [
    {
      title: 'Symptoms, Safety and Power', at: [0, 1, 2],
      check: {
        q: 'A user reports a hardware fault on a desktop. What is Tier 1’s part?',
        answer: 1,
        options: [
          ['Open the case and reseat the parts inside', 'Think about who is allowed inside the case.'],
          ['Make safe checks and route it with evidence', 'That gets the right team there prepared.'],
          ['Order a replacement part before looking further', 'Nothing has been confirmed yet.'],
        ],
      },
      more: [
        {
          q: 'A maker’s own diagnostic screen appears on a user’s desktop. What do you do with it?',
          answer: 0,
          options: [
            ['Get a photo of it for Desktop Support', 'The screen is evidence for the team that repairs it.'],
            ['Restart at once so the user can work', 'The screen and its code could be lost.'],
            ['Open the case to find the named part', 'Tier 1 does not go inside the case.'],
          ],
        },
      ],
    },
    {
      title: 'Power, Heat and the Board', at: [3],
      check: {
        q: 'A desktop’s fans are loud and it shuts down during heavy work. What does Tier 1 check?',
        answer: 1,
        options: [
          ['The parts inside, with the side panel taken off', 'Tier 1 does not open the case.'],
          ['Where it sits, its vents and the fan’s noise', 'These outside checks fit a heat problem.'],
          ['The display resolution and the sound output', 'Those settings do not shut a PC down.'],
        ],
      },
      more: [
        {
          q: 'Several different apps keep crashing on one PC. Where does Tier 1 look first?',
          answer: 0,
          options: [
            ['Reliability Monitor, to see the pattern', 'The evidence decides who owns the fix.'],
            ['A new power strip, to rule out the wall', 'The PC stays on, so start with its records.'],
            ['The projector’s filter and its vents', 'Those belong to a different device.'],
          ],
        },
      ],
    },
    {
      title: 'Displays and Projectors', at: [4, 5, 6, 7], swap: { 5: 'displayCards' },
      check: {
        q: 'A meeting-room projector needs its filter cleaned. Which team owns that work?',
        answer: 1,
        options: [
          ['Desktop Support', 'This is room equipment, and the page names its owner.'],
          ['The AV team', 'Projector lamps, filters and vents are theirs.'],
          ['Facilities', 'A projector’s parts are not building services.'],
        ],
      },
    },
    {
      title: 'Display Checks at a Glance', at: [8], swap: { 8: 'symptomsTable' },
      check: {
        q: 'A room display gives only a dim picture. What does Tier 1 check first?',
        answer: 1,
        options: [
          ['The laptop’s sound output device', 'Sound settings do not change brightness.'],
          ['Brightness, eco mode and lamp hours', 'These are the usual reasons for a dim picture.'],
          ['The dead-pixel test on every corner', 'Pixels that fail do not dim the whole picture.'],
        ],
      },
      more: [
        {
          q: 'A laptop sends no sound to a user’s headset, though the picture is fine. What do you check?',
          answer: 0,
          options: [
            ['Which output Windows is using', 'Sound can be going to another device.'],
            ['Which input the display is on', 'The picture is already showing.'],
            ['Which resolution is selected', 'Resolution changes the picture only.'],
          ],
        },
      ],
    },
  ],
  4: [
    {
      title: 'See the Other Screen: RDP, VNC and SPICE', at: [0, 1, 2, 3, 4, 5], after: { 5: 'screenSorter' },
      warm: {
        q: '`Test-ComputerSecureChannel` answers **False** on a user’s PC. What do you do with that?',
        answer: 1,
        options: [
          ['Remove the PC from the domain and join it again', 'That is never a Tier 1 step.'],
          ['Send the evidence to Desktop Support', 'The PC’s trust with the domain is broken, and they repair it.'],
          ['Reset the user’s password', 'The user’s account is not the part that broke.'],
        ],
      },
      check: {
        q: 'A Linux kiosk in the lobby is stuck. The admin wants to see exactly what visitors see, and fix it while the receptionist watches. Which tool fits?',
        answer: 0,
        options: [
          ['VNC', 'It shares the screen that is already there.'],
          ['RDP', 'That opens a separate session, so the receptionist would not see the work.'],
          ['SPICE', 'That is for the display of a virtual machine.'],
        ],
      },
      more: [
        {
          q: 'A developer’s desktop is a virtual machine on a Linux host. She needs its picture, its sound and her USB headset. Which protocol was made for that?',
          answer: 2,
          options: [
            ['Telnet', 'That sends plain text and no picture.'],
            ['VNC', 'It shows a screen, but it was not built around virtual machines’ sound and USB.'],
            ['SPICE', 'It carries a virtual machine’s display, sound and USB devices.'],
          ],
        },
        {
          q: 'An admin signs in to a coworker’s Windows 11 PC with Remote Desktop while she is away from her desk. What does her own screen show while he works?',
          answer: 1,
          options: [
            ['Every step the admin takes', 'That is how a shared-screen tool behaves.'],
            ['The lock screen', 'Remote Desktop takes the session over, so the person there can’t watch.'],
            ['Her desktop, working as usual', 'A Windows PC like hers lets one person at a time use it.'],
          ],
        },
      ],
    },
    {
      title: 'The Road and the Text Tools: VPN, SSH and WinRM', at: [6, 7, 8, 9, 10, 11, 12, 13], after: { 13: 'commandPick' },
      check: {
        q: 'A user at home has a working VPN connection. You still can’t see her screen. Why not?',
        answer: 1,
        options: [
          ['The VPN must be broken', 'It is doing its job. She reaches the company network.'],
          ['A VPN connects her to the network. It does not share a screen', 'You also need a screen tool, such as Remote Support.'],
          ['She is on the wrong port', 'A port is not something she picks.'],
        ],
      },
      more: [
        {
          q: 'The server team wants to run one PowerShell command on 50 Windows servers without opening 50 desktops. What makes that possible?',
          answer: 2,
          options: [
            ['SPICE', 'That shows virtual machines’ screens.'],
            ['VNC', 'That would open 50 screens, one by one.'],
            ['WinRM', 'It carries PowerShell commands to other Windows computers.'],
          ],
        },
        {
          q: 'You connect to a switch by SSH for the first time. The fingerprint on your screen does not match your team’s list. What do you do?',
          answer: 0,
          options: [
            ['Stop and tell the network team', 'You may not be talking to the real switch.'],
            ['Answer yes, because first connections always look odd', 'The question exists for exactly this case.'],
            ['Use Telnet instead', 'That would send your password in plain text.'],
          ],
        },
      ],
    },
    {
      title: 'RMM and the Tools From Other Companies', at: [14, 15, 16, 17, 18, 19, 20], swap: { 17: 'thirdPartyFinder' },
      check: {
        q: 'Which question can an RMM answer without contacting any user?',
        answer: 2,
        options: [
          ['Why does she dislike the new keyboard?', 'Only she can say.'],
          ['Which chair does he need?', 'No agent reports that.'],
          ['Which PCs are missing this month’s updates?', 'Each agent reports its PC’s update status.'],
        ],
      },
      more: [
        {
          q: 'A user says a light on her desk phone is blinking red, and she can’t describe it well. What helps most?',
          answer: 1,
          options: [
            ['A Remote Support session to her PC', 'That shows her desktop, not her desk.'],
            ['A video call, with her camera turned toward the phone', 'You see the light yourself.'],
            ['An RMM alert', 'The agent runs on the PC, not on the phone.'],
          ],
        },
        {
          q: 'You need to send a large file to a coworker. Which choice is safest?',
          answer: 0,
          options: [
            ['A OneDrive link that only that person can open', 'Nobody else can use it.'],
            ['A link that anyone can open', 'If it is forwarded, strangers can open it.'],
            ['Your password, so he can get it himself', 'Never share a password.'],
          ],
        },
      ],
    },
    {
      title: 'The Risk in Each One', at: [21, 22, 23, 24, 25, 26, 27, 28, 29], after: { 29: 'encryptedGrid' },
      check: {
        q: 'A small shop uses VNC to reach a PC in its warehouse across the internet. What makes that safer?',
        answer: 1,
        options: [
          ['A longer computer name', 'A name protects nothing.'],
          ['Sending it through an SSH tunnel or a VPN', 'Then the screen and the password travel encrypted.'],
          ['Changing the wallpaper before connecting', 'The traffic would still be readable.'],
        ],
      },
      more: [
        {
          q: 'Why do attackers want a company’s RMM console so much?',
          answer: 0,
          options: [
            ['It controls every PC, and its work looks normal', 'One account opens all of them.'],
            ['It stores everyone’s vacation dates', 'That is another system’s job.'],
            ['It makes PCs run faster', 'Speed is not what they are after.'],
          ],
        },
        {
          q: 'On a user’s PC you notice a remote access program that Northstar doesn’t use. She has never seen it. What do you do?',
          answer: 2,
          options: [
            ['Uninstall it and close the ticket', 'That could remove evidence, and someone may already have been in.'],
            ['Open it to see who made it', 'Running it could start a connection.'],
            ['Leave it and hand the ticket to Security Operations', 'An unknown remote tool may be someone else’s door.'],
          ],
        },
      ],
    },
  ],
  5: [
    {
      title: 'When the Power Misbehaves', at: [0, 1, 2, 3, 4, 5, 6, 7], after: { 7: 'powerPicker' },
      warm: {
        q: 'One screen shows which of 300 PCs are offline, short of disk space or missing updates. What kind of tool is that?',
        answer: 2,
        options: [
          ['A VPN', 'That connects a computer to a network.'],
          ['SPICE', 'That shows one virtual machine’s screen.'],
          ['An RMM', 'An agent on each PC reports to one place.'],
        ],
      },
      check: {
        q: 'During a storm the lights flash bright for an instant, and a printer never turns on again. What most likely happened?',
        answer: 1,
        options: [
          ['A brownout', 'That is too little voltage, not too much.'],
          ['A power surge', 'A jump in voltage damaged it.'],
          ['A blackout', 'An outage by itself turns things off. It doesn’t make lights flash bright.'],
        ],
      },
      more: [
        {
          q: 'Which device keeps a PC running for a few minutes when the power fails?',
          answer: 2,
          options: [
            ['A surge suppressor', 'It has no battery.'],
            ['A plain power strip', 'It only adds outlets.'],
            ['A UPS', 'Its battery gives time to save and shut down.'],
          ],
        },
        {
          q: 'A six-year-old UPS has a green light, but the PC on it died the moment the power went out. What is the best explanation?',
          answer: 0,
          options: [
            ['Its battery is worn out', 'They last about 3 to 5 years.'],
            ['It was plugged into the wall', 'That is where it belongs.'],
            ['The PC needs a new monitor', 'The screen did not cause this.'],
          ],
        },
      ],
    },
    {
      title: 'Heat, Damp and Dust', at: [8, 9, 10, 11], after: { 11: 'placeSorter' },
      check: {
        q: 'In winter, the air in a small equipment room gets very dry. What is the risk to the hardware?',
        answer: 1,
        options: [
          ['Rust', 'That needs moisture.'],
          ['Static electricity', 'Dry air lets a charge build up.'],
          ['A power surge', 'Dry air does not raise the voltage in the wall.'],
        ],
      },
      more: [
        {
          q: 'Desktop Support is about to clean a dusty PC with compressed air. Which step protects the fan?',
          answer: 0,
          options: [
            ['Hold the blades still', 'Air can spin a fan too fast and damage it.'],
            ['Turn the PC on first', 'It should be off and unplugged.'],
            ['Hold the can upside down', 'That sprays freezing liquid onto the parts.'],
          ],
        },
        {
          q: 'A PC under a desk is wrapped in a dust cover “to keep it clean” while it runs. It keeps shutting down. What do you say?',
          answer: 2,
          options: [
            ['“Add a second cover.”', 'That would trap more heat.'],
            ['“Move your desk.”', 'The desk isn’t what blocks the air.'],
            ['“Take the dust cover off while the PC is on.”', 'The heat has to get out.'],
          ],
        },
      ],
    },
    {
      title: 'Where It Goes When It’s Done', at: [12, 13, 14, 15, 16, 17, 18], swap: { 13: 'wasteFinder' },
      check: {
        q: 'A user wants to drop two loose phone batteries into the paper recycling bin. What do you tell him?',
        answer: 0,
        options: [
          ['Tape the contacts and use the battery box', 'Loose contacts can touch metal and start a fire.'],
          ['Paper recycling is fine, because both get recycled', 'A battery can start a fire among paper.'],
          ['Put them in the trash instead', 'They can start a fire there too.'],
        ],
      },
      more: [
        {
          q: 'A cleaner splashed on someone’s hand, and nobody knows whether it is dangerous. Where is the answer?',
          answer: 2,
          options: [
            ['On the invoice', 'That shows what it cost.'],
            ['In the printer’s manual', 'That covers the printer.'],
            ['In the product’s safety data sheet', 'It has first aid and handling for that product.'],
          ],
        },
        {
          q: 'Toner is on a user’s sleeve and hands. What do you tell her?',
          answer: 1,
          options: [
            ['Wash it off with hot water', 'Heat makes toner stick.'],
            ['Use cold water and soap', 'Cold water doesn’t melt the powder.'],
            ['Vacuum it with the office vacuum', 'That blows the powder into the air.'],
          ],
        },
      ],
    },
  ],
  6: [
    {
      title: 'Before Windows Starts', at: [0, 1, 2, 3, 4], after: { 4: 'startFlow' },
      warm: {
        q: 'The lights dim for a second, but they never go out. What is that called?',
        answer: 1,
        options: [
          ['A blackout', 'Then there would be no light at all.'],
          ['A brownout', 'The voltage dropped but did not stop.'],
          ['A power surge', 'That is too much voltage.'],
        ],
      },
      check: {
        q: 'A desktop gives one short beep and then starts Windows as usual. What does the beep mean?',
        answer: 1,
        options: [
          ['The memory has failed', 'Then it would not start as usual.'],
          ['The self-test passed', 'On many PCs, one short beep is the “all good” sign.'],
          ['The speakers are too loud', 'The beep comes from the PC’s own test.'],
        ],
      },
      more: [
        {
          q: 'A laptop won’t start and makes no sound, but its power light blinks: three amber, two white, again and again. What do you do?',
          answer: 0,
          options: [
            ['Write down the pattern and check the maker’s page', 'Blinks are beeps for a PC without a speaker.'],
            ['Tell the user it is only charging', 'A repeating two-color pattern is a code.'],
            ['Wait until it beeps', 'This one may never beep.'],
          ],
        },
        {
          q: 'Desktop Support opens a PC and finds small metal cans on the board with domed tops and brown crust. What is this?',
          answer: 2,
          options: [
            ['Normal wear, to be wiped off', 'The crust has leaked out, and nobody should touch it.'],
            ['Dust from a blocked vent', 'Dust is loose and gray. It doesn’t dome a can.'],
            ['Capacitor swelling', 'The board is failing and is replaced.'],
          ],
        },
      ],
    },
    {
      title: 'While It Is Running', at: [5, 6, 7, 8, 9, 10], after: { 10: 'suspectSorter' },
      check: {
        q: 'Two desktops on the same strip restart at 10:15. The laptop between them keeps running. What do you suspect?',
        answer: 1,
        options: [
          ['Both desktops overheated at the same second', 'Two PCs rarely overheat together.'],
          ['A dip in the power', 'The laptop has its own battery.'],
          ['A bad update on the laptop', 'The laptop is the one that kept running.'],
        ],
      },
      more: [
        {
          q: 'A PC has only an SSD. A user reports a rattle. Where is it most likely coming from?',
          answer: 2,
          options: [
            ['The SSD', 'It has no moving parts.'],
            ['The memory', 'It doesn’t move either.'],
            ['A fan', 'It is the only part left that moves.'],
          ],
        },
        {
          q: 'Excel crashed at 9, a browser at 10 and Outlook at 11, each with a different error. Which test fits best?',
          answer: 0,
          options: [
            ['Windows Memory Diagnostic', 'Many apps with different errors point at memory.'],
            ['Reinstalling Excel', 'The other two apps crash as well.'],
            ['A new HDMI cable', 'A video cable doesn’t crash programs.'],
          ],
        },
      ],
    },
    {
      title: 'Shape, Size and Dots', at: [11, 12, 13, 14, 15, 16, 17, 18], after: { 18: 'keystoneSwitch' },
      check: {
        q: 'On a wide monitor, every face looks short and wide. The picture fills the screen and is sharp. What do you check first?',
        answer: 1,
        options: [
          ['The monitor’s lamp', 'A lamp changes brightness, not shape.'],
          ['The resolution, for the (Recommended) one', 'The PC is sending a picture of another shape.'],
          ['The speakers', 'They don’t change a picture.'],
        ],
      },
      more: [
        {
          q: 'A monitor connected with a DVI cable shows a perfect picture, but its built-in speakers are silent. Why?',
          answer: 2,
          options: [
            ['The picture is too bright', 'Brightness doesn’t affect sound.'],
            ['The speakers need a new driver every day', 'They don’t.'],
            ['DVI carries the picture only', 'Use HDMI or DisplayPort, or a separate audio cable.'],
          ],
        },
        {
          q: 'A lobby screen has shown the same welcome page for two years. Now its logo is faintly visible behind everything. What is it?',
          answer: 0,
          options: [
            ['Display burn-in', 'The panel wore unevenly, and it can’t be repaired.'],
            ['A dead pixel', 'That is one tiny dot.'],
            ['A sizing issue', 'The picture is the right size.'],
          ],
        },
      ],
    },
  ],
};

/* ---------------------------------------------------- Interactive parts */

// The engine's shared parts and page memory for Module 10.
const its08Kit = () => HdeskLearn.get('its-08').kit;
const ITS08_STATES = ['Signed in', 'Stuck at sign-in', 'Off or not starting'];
const ITS08_DISPLAY_FRONTS = ['No signal', 'Cabling', 'Fuzzy picture', 'No sound', 'Colors and flicker', 'Dim image', 'Burned-out bulb', 'Shuts itself off', 'Dead pixels and burn-in'];

// Each takes the reading's blocks, so the text on screen is the reading's own.
const ITS08_PARTS = {
  // Blocks 3 to 6 of Lesson 10.1's reading: a lead-in and its list, twice.
  remoteCards(blocks) {
    const k = its08Kit();
    const card = (name, lead, list) => ({ name, front: '', back: `<p>${k.text(lead.p)}</p><ul>${list.ul.map((item) => `<li>${k.text(item)}</li>`).join('')}</ul>` });
    return k.cards('remote', [card('Quick Assist', blocks[3], blocks[4]), card('Remote Support', blocks[5], blocks[6])], 'Click to see how it works');
  },
  // Table 1: one button per tool.
  toolsTable(blocks) {
    return its08Kit().explorer('tools', blocks[10].table, 'Click each tool to see what it does and when Northstar uses it.', 'tools');
  },
  // The three bullets under "Which tool?": one button per state of the PC.
  pcState(blocks) {
    const k = its08Kit();
    const current = k.ui('pcState');
    const items = blocks[12].ul;
    return `<div class="hdl-part"><p class="hdl-part-label">Try it: what state is the PC in?</p>
      ${k.toggle('pcState', ITS08_STATES.map((name, i) => [String(i), name]), current)}
      <div class="hdl-detail" data-live="pcState" aria-live="polite">${current === undefined ? '' : `<p>${k.text(items[Number(current)])}</p>`}</div></div>`;
  },
  // The four habits, one at a time: each click shows the next whole list item.
  habits(blocks) {
    const k = its08Kit();
    const items = blocks[15].ol;
    const shown = Math.min(items.length, Math.max(1, Number(k.ui('habits', '1')) || 1));
    const more = shown < items.length;
    return `<div class="hdl-part"><p class="hdl-part-label">Walk through one session, one habit at a time.</p>
      ${items.slice(0, shown).map((item, i) => `<div class="hdl-walkstep is-right"><h3>Habit ${i + 1}</h3><p>${k.text(item)}</p></div>`).join('')}
      <p class="hdl-count" data-live="habits" aria-live="polite">${shown} of ${items.length} steps</p>
      ${more ? `<button type="button" class="hdl-continue" data-hdl-set="habits" data-value="${shown + 1}" data-k="habits-next">Habit ${shown + 1}</button>` : ''}</div>`;
  },
  // Table 3: one button per reason to stop.
  stopTable(blocks) {
    return its08Kit().explorer('stop', blocks[9].table, 'Click each reason to stop.', '');
  },
  // The nine bullets under "Displays and projectors": one card each.
  displayCards(blocks) {
    const k = its08Kit();
    return k.cards('display', blocks[5].ul.map((item, i) => ({ name: ITS08_DISPLAY_FRONTS[i], front: '', back: `<p>${k.text(item)}</p>` })), 'Click to see what to do');
  },
  // Table 6: one button per symptom.
  symptomsTable(blocks) {
    return its08Kit().explorer('symptoms', blocks[8].table, 'Click each symptom to see the likely cause and your checks.', 'symptoms');
  },
  // A block another part on its page already shows.
  shown() {
    return '';
  },
  screenSorter() {
    return its08Kit().sorter('screenSorter', 'Try it: which tool is it?', [
      ['“I’m signed in to the server in a session of my own”', 'RDP', 'You get your own desktop there.'],
      ['“The visitor at the kiosk can see my mouse move”', 'VNC', 'You share the one screen.'],
      ['“I opened a virtual machine’s display, with its sound”', 'SPICE', 'It is made for virtual machines.'],
      ['“It listens on port 3389”', 'RDP', 'That is Remote Desktop’s port.'],
    ], [['RDP', 'RDP'], ['VNC', 'VNC'], ['SPICE', 'SPICE']]);
  },
  // The right command sits in a different place on each line.
  commandPick() {
    return its08Kit().pickLines('commandPick', 'Try it: pick the command.', [
      ['“Open a secure command line on TRAIN-LNX01.”', ['`ssh trainee@TRAIN-LNX01`', '`telnet TRAIN-LNX01`', '`ping TRAIN-LNX01`'], '`ssh trainee@TRAIN-LNX01`'],
      ['“Does WinRM answer on TRAIN-SRV01?”', ['`mstsc`', '`Test-WSMan TRAIN-SRV01`', '`ipconfig`'], '`Test-WSMan TRAIN-SRV01`'],
      ['“Run PowerShell on TRAIN-SRV01 as if you sat there.”', ['`hostname`', '`winver`', '`Enter-PSSession -ComputerName TRAIN-SRV01`'], '`Enter-PSSession -ComputerName TRAIN-SRV01`'],
      ['“Copy a log from the Linux PC to yours, encrypted.”', ['`cd`', '`scp`', '`dir`'], '`scp`'],
    ]);
  },
  // Block 17 of Lesson 10.4: the third-party tools table.
  thirdPartyFinder(blocks) {
    return its08Kit().rowFinder(blocks, [17], 'thirdParty', 'Which row is it?', [
      ['“She turned her camera toward the blinking light on the router”', 'Videoconferencing software'],
      ['“The new PDF reader arrived on 300 PCs overnight”', 'Desktop management software'],
      ['“He sent the 2 GB video as a link”', 'File transfer software'],
      ['“I read her a code, and she chose Allow”', 'Screen-sharing software'],
    ]);
  },
  // One column, and each cell opens on a click.
  encryptedGrid() {
    const k = its08Kit();
    const open = k.seen('encrypted');
    const rows = [
      ['SSH', 'Yes, always'],
      ['VPN', 'Yes. That is its job'],
      ['RDP', 'Yes, but still never open to the internet'],
      ['VNC', 'Often no. Tunnel it'],
      ['Telnet', 'No. Don’t use it'],
    ];
    return `<div class="hdl-part"><p class="hdl-part-label">Is it encrypted on its own? Click each cell.</p>
      <div class="its10-table-wrap" tabindex="0" role="region" aria-label="Is it encrypted on its own?"><table class="its10-table hdl-matrix"><thead><tr><th scope="col">Method</th><th scope="col">Encrypted?</th></tr></thead>
      <tbody>${rows.map(([name, answer], i) => {
    const shown = open.includes(String(i));
    return `<tr><th scope="row">${name}</th><td data-live="encrypted:${i}" aria-live="polite">${k.button('add', 'encrypted', i, shown, 'hdl-find', shown ? k.text(answer) : `Show<span class="its01-sr-only"> ${name}</span>`, 'aria-expanded')}</td></tr>`;
  }).join('')}</tbody></table></div></div>`;
  },
  powerPicker() {
    const k = its08Kit();
    const current = k.ui('powerPicker');
    const cases = [
      ['Lightning struck near the office', 'Surge suppressor, or a UPS with surge protection'],
      ['The lights dim every time the elevator starts', 'UPS'],
      ['The whole street is dark', 'UPS: save your work and shut down'],
      ['I need two more outlets', 'A power strip. It protects nothing'],
    ];
    return `<div class="hdl-part"><p class="hdl-part-label">Try it: pick what happened to see what would have helped.</p>
      ${k.toggle('powerPicker', cases.map(([name], i) => [String(i), name]), current)}
      <div class="hdl-detail" data-live="powerPicker" aria-live="polite">${current === undefined ? '' : `<p>${k.text(cases[Number(current)][1])}</p>`}</div></div>`;
  },
  placeSorter() {
    return its08Kit().sorter('placeSorter', 'Try it: good place or bad place?', [
      ['On a desk, with a hand’s width behind it', 'good', 'Air can move.'],
      ['In a closed cabinet', 'bad', 'The heat has nowhere to go.'],
      ['On the carpet, vents down', 'bad', 'Carpet blocks air and sheds dust.'],
      ['On a shelf above the radiator', 'bad', 'It breathes in hot air.'],
    ], [['good', 'Good Place'], ['bad', 'Bad Place']]);
  },
  // Block 13 of Lesson 10.5: where each item goes.
  wasteFinder(blocks) {
    return its08Kit().rowFinder(blocks, [13], 'waste', 'Where does it go?', [
      ['“The battery from a dead laptop”', 'Lithium-ion battery (laptops, phones)'],
      ['“The heavy box that used to keep the server on”', 'Lead-acid battery (inside a UPS)'],
      ['“The empty cartridge from the laser printer”', 'Toner cartridge'],
      ['“Black powder on the carpet by the printer”', 'Spilled toner'],
      ['“A monitor from 2012”', 'Old PCs, phones and monitors'],
    ]);
  },
  // Both branches of each question stay readable.
  startFlow() {
    return its08Kit().verifyFlow('It won’t start. What is it?', [
      { title: 'Any light or fan?', block: { ul: ['**No:** No power. Outlet, strip, cable, then the power supply.', '**Yes:** Go to the next question.'] } },
      { title: 'Does it beep or blink in a pattern?', block: { ul: ['**Yes:** POST found a fault. Write the pattern down and check the maker’s page.', '**No:** Go to the next question.'] } },
      { title: 'Is the monitor’s light on, with the right input?', block: { ul: ['**No:** Fix the monitor first.', '**Yes:** Blank screen with a working monitor. Desktop Support, with your notes.'] } },
    ]);
  },
  suspectSorter() {
    return its08Kit().sorter('suspectSorter', 'Try it: what do you suspect first?', [
      ['“It shuts off twenty minutes into every video export”', 'heat', 'Hard work, then a stop.'],
      ['“Three desks went off at once”', 'power', 'They share the wall, not the processor.'],
      ['“Word, Chrome and Excel all crash, never the same way”', 'memory', 'Different apps, different errors.'],
      ['“It’s slow by lunch, and the fan roars”', 'heat', 'The processor slows down to stay cool.'],
    ], [['heat', 'Heat'], ['power', 'Power'], ['memory', 'Memory']]);
  },
  // Two drawings of one slide: a leaning projector, then a level one.
  keystoneSwitch() {
    const k = its08Kit();
    const current = k.ui('keystone', 'back');
    const leaning = current === 'back';
    const words = leaning
      ? 'Leaning back: the picture is wide at the top and narrow at the bottom.'
      : 'Level: the same picture is a clean rectangle.';
    const picture = leaning ? '24,28 296,28 250,162 70,162' : '50,28 270,28 270,162 50,162';
    const lines = leaning
      ? '<path d="M70 58H250M84 90H236M96 122H196"/>'
      : '<path d="M78 58H242M78 90H242M78 122H194"/>';
    return `<div class="hdl-part"><p class="hdl-part-label">Try it: level the projector.</p>
      ${k.toggle('keystone', [['back', 'Leaning back'], ['level', 'Level']], current)}
      <div data-live="keystone" aria-live="polite">
      <svg class="its08-keystone" viewBox="0 0 320 190" role="img" aria-label="${words}"><rect x="10" y="10" width="300" height="170" rx="8" fill="#e6edf3" stroke="#3a3f45" stroke-width="2"/><polygon points="${picture}" fill="#ffffff" stroke="#1f4e79" stroke-width="3"/><g fill="none" stroke="#1f4e79" stroke-width="8">${lines}</g></svg>
      <p>${words}</p></div>
      <p class="hdl-count">The slides didn’t change. The projector did.</p></div>`;
  },
};
