/* Module 11 (key its-09) — IT Help Desk & Career Accelerator ('it-support').
 * Fictional org, tickets, and policy text; no real systems are involved.
 *
 * This file holds the Learn It content and Module 11's labs:
 *   - The filed lesson its-09-lesson-01 holds Reading 1 (Tier 1 as a security
 *     control, shown as Lesson 11.1) and Reading 2 (social engineering,
 *     phishing and business email compromise, Lesson 11.2). The filed lesson
 *     its-09-lesson-02 holds Reading 3 (credentials, least privilege, MFA and
 *     the signs an account isn't only theirs, Lesson 11.3), Reading 4 (the
 *     first five minutes of a security incident, Lesson 11.4) and Reading 5
 *     (major incidents, Lesson 11.5). Each reading has its tables and its
 *     diagram, and its own "What You'll Learn" and "Coming up" on its heading
 *     block.
 *   - Lessons 11.6 to 11.10 (2026-12-30), Readings 6 to 10: 6 and 8 are filed
 *     in its-09-lesson-01, 7, 9 and 10 in its-09-lesson-02.
 *   - Two Knowledge Checks, 11.11 Security (eight questions) and 11.12
 *     Escalation (five questions), and two A+ Checks, 11.13 and 11.14 (twelve
 *     questions each). Each has a "why" line for a right answer and an "if
 *     wrong" line for each wrong one.
 *
 * The shared engine (it-support-learn-engine.js) draws Module Home, the
 * lessons one page at a time (pages: it-support-module-09-player.js), the
 * checks, the flashcards (it-support-module-09-cards.js) and the Prove It
 * screens from this data.
 *
 * Block types (HdeskLearn's blocks): h (sub-heading), h5 (a smaller heading
 * under it), p, ul, ol, note ({ title, text }), table ({ caption, head, rows })
 * and diagram (a key of ITS09_DIAGRAMS). A list item given as an array shows as
 * one item with a line per entry. In p, ul, ol and table text, **...** is
 * emphasized and `...` is inline code. bin/its-curriculum-check.js reads each
 * filed lesson's title and minutes from this file: the title must match
 * portal/data.js, and the minutes are the filed lesson minutes plus that
 * lesson's share of the lab (the checker's mapping). A lesson entry keeps its
 * title and its minutes on one line, and nothing else here may put a minutes
 * value right after a title.
 */

const ITS09_LESSONS = [
  {
    id: 'its-09-lesson-01', number: '11.1', icon: 'ri-shield-user-line',
    title: 'Recognizing Phishing & Social Engineering', minutes: 60,
    blocks: [
      {
        h: 'Reading 1 · Tier 1 Is a Security Control',
        learn: [
          'Say why attackers call the help desk, and the three things they ask it for (diagram 1)',
          'Name the habits that stop a convincing story: verify, never handle passwords, no local admin, approvals for access',
          'Make the physical security habits at your desk and in the building (Table 8 on page 3 of this lesson)',
          'Say what to do when you are not sure: escalate',
        ],
        comingUp: 'You’ll hand a suspicious email to Security Operations without opening or deleting it, in the guided lab (Lab 11.15, Part A).',
      },
      { diagram: 'desk' },
      { p: 'Attackers often call the help desk first, because the help desk can reset passwords, unlock accounts and grant access.' },
      { p: 'A convincing story to the right person is easier than breaking in. That makes you one of Northstar’s security controls, every shift.' },
      { p: 'You already have the habits:' },
      { ul: [
        '**Verify before you act** (KB-0024, Module 1).',
        '**Never ask for, type or hold anyone’s password** (Module 1).',
        '**Never grant local admin** (KB-0058, Module 1).',
        '**Follow approvals for access** (Modules 2 and 8).',
      ] },
      { p: 'This module is about using them when someone is working hard to talk you out of them: a caller who is friendly, urgent, senior-sounding or upset is exactly what social engineering sounds like.' },
      { p: 'Security is physical too (Table 8):' },
      { ul: [
        'Lock your screen whenever you stand up (Win + L).',
        'Keep passwords off sticky notes and printouts off the printer.',
        'Let secure doors close behind you.',
        'Report a lost or stolen device the moment you notice, so it can be locked.',
        'Never plug in a drive you found: it goes to Security Operations, unopened.',
      ] },
      { table: {
        caption: 'Table 8 · Physical security at your desk and in the building',
        head: ['Habit', 'Why'],
        rows: [
          ['Lock your screen every time you stand up (Win + L); Northstar locks it after 10 minutes anyway', 'An unlocked screen is your account in someone else’s hands'],
          ['Clean desk: no passwords on notes, no printouts left on the printer', 'Attackers and visitors read what’s left out'],
          ['Let a secure door close behind you; offer to call reception for someone without a badge', 'Tailgating is the easiest way into a building'],
          ['Report a lost or stolen device the moment you notice', 'The sooner it’s locked, the less anyone can do with it'],
          ['Never plug in a drive you found', 'Dropped drives are a known way to get malware inside'],
        ],
      } },
      { p: 'When something looks wrong, you don’t have to be sure. “When in doubt, escalate” is Northstar’s rule. A false alarm costs a few minutes. A missed attack can cost the company its money, its data or its customers’ trust.' },
      {
        h: 'Reading 2 · Social Engineering, Phishing and Business Email Compromise',
        learn: [
          'Name the forms of social engineering and say what to do for each (Table 1 on page 2 of this lesson)',
          'Find the tells in a message, and where to look for each (Table 2 on page 4 of this lesson, diagram 2)',
          'Say why nobody pays or changes bank details because an email said so',
          'Report a suspicious message the right way: Report phishing, keep it, tell the SOC',
        ],
        comingUp: 'You’ll read a phishing email’s headers, preview its link, report it and scope it, in the guided lab (Lab 11.15, Part A).',
      },
      { diagram: 'email' },
      { p: 'Social engineering is tricking a person instead of a computer. Table 1, on page 2 of this lesson, lists the forms you’ll meet. They all lean on the same levers:' },
      { ul: [
        'Urgency (“today, or you lose access”).',
        'Authority (“the CFO needs this”).',
        'Fear (“your PC is infected”).',
        'Helpfulness (“I’m just trying to return this”).',
      ] },
      { table: {
        caption: 'Table 1 · Social engineering: what it looks like',
        head: ['Attack', 'What it looks like at Northstar', 'What you do'],
        rows: [
          ['Phishing · spear phishing · whaling', 'A fake email to many people, to one chosen person, or to an executive', 'Don’t click; Report phishing; send it to the SOC'],
          ['Vishing · smishing · QR-code phishing', 'The same trick by phone call, text message or a QR code on a poster or letter', 'Hang up and call back on a number you look up yourself; report it'],
          ['Pretexting · impersonation', 'A made-up story: “I’m from the CFO’s office and he’s about to board…”', 'Verify with KB-0024 before anything; no change for an unverified caller'],
          ['Business email compromise (BEC) · payment fraud', 'A real or look-alike supplier or executive asks by email to change bank details or pay an urgent invoice', 'Nobody pays or changes details from an email. Finance holds the payment and confirms by phone on a number already on file; you report it to the SOC'],
          ['Tailgating · piggybacking · shoulder surfing', 'Someone follows a badge holder through a secure door; someone watches a screen or a keyboard', 'Let the door close; offer to call reception. Lock your screen (Win + L)'],
          ['MFA fatigue (push bombing)', '“Approve sign-in?” prompts the person didn’t start, again and again, until they tap Approve', 'Deny every one; never approve to make them stop; report it straight away'],
          ['Tech-support scam', 'A pop-up or a call: “Your PC is infected, call Microsoft”, then a “technician” connects and asks for payment', 'End the call; disconnect the PC from the network and leave it on; SOC now'],
          ['Baiting (a found USB drive)', 'A drive left where staff will find it, with a tempting label', 'Never plug it in; bag it, note where and when, hand it to the SOC'],
        ],
      } },
      { p: '**Phishing** is the email form, and it’s getting harder to spot by eye. So don’t rely on how polished it looks; read the parts that are hard to fake (Table 2 on page 4 of this lesson, Diagram 2 on page 1 of this lesson):' },
      { ul: [
        '**From:** read the address, not the display name. `it-support@northstar-example.com` looks right at a glance; Northstar’s domain is `northstar.example`.',
        '**Reply-To:** if replies go somewhere other than the sender, ask why.',
        [
          '**Authentication-Results:** in Module 7 you met the DNS records that say which servers may send email for a domain (SPF, DKIM and DMARC). This header shows whether the message passed those checks.',
          '`dmarc=fail` on a message claiming to be from Northstar is a strong sign it didn’t come from Northstar. `spf=fail` alone can also happen when a message is forwarded. Either way, report it and keep it.',
        ],
        '**Links:** preview the real address; never click to check.',
        '**What it asks for:** real IT never asks for your password or an MFA code by email, text or phone.',
      ] },
      { table: {
        caption: 'Table 2 · Tells in an email, and where to look',
        head: ['Tell', 'Where you see it', 'Example'],
        rows: [
          ['Sender’s address almost right', 'From (the address, not the display name)', '“Northstar IT Service Desk” `<it-support@northstar-example.com>` (a hyphen instead of a dot)'],
          ['Replies go somewhere else', 'Reply-To differs from From', 'Reply-To a free-mail address'],
          ['It failed the domain’s own checks', 'Authentication-Results', '`spf=fail`, `dkim=none`, `dmarc=fail`'],
          ['The link goes somewhere else', 'Preview the link (never click)', 'Text says “Verify now”; the real address is an unfamiliar domain'],
          ['Pressure', 'The wording', '“Today”, “or lose access”, “final notice”, “the CEO needs this now”'],
          ['A risky attachment', 'Attachment type', '`.html`, `.zip`, a document asking you to “enable content”'],
          ['It asks for a secret', 'The wording', 'A password, an MFA code, a gift-card number. Real IT never asks for these'],
        ],
      } },
      { p: '**Business email compromise (BEC)** is the expensive one. An attacker uses a real mailbox they’ve broken into, or one that looks like it, to ask Finance to change a supplier’s bank details or pay an urgent invoice.' },
      { p: 'There is often nothing technically wrong with the message. The rule is simple: **nobody pays or changes bank details because an email said so.**' },
      { p: 'Finance holds the payment and confirms by phone, on a number already on file (never one in the email), and the Service Desk reports it to Security Operations straight away.' },
      { p: '**What you do with any suspicious message:** never decide quietly that “it’s probably fine”.' },
      { ul: [
        'The user presses **Report phishing**.',
        'Nobody deletes or forwards it, because it’s evidence.',
        [
          'It goes to **Security Operations (SOC)** (KB-0112).',
          'Tier 1 reads it in the mail inspector, then scopes it: finds who else got the same message.',
        ],
      ] },
      // Lessons 11.6 and 11.8 (2026-12-30) are filed here; 11.7, 11.9 and 11.10
      // in the second lesson. Reading N is step 11.N.
      {
        h: 'Reading 6 · Physical Security: Doors, Badges and Biometrics',
        learn: [
          'Say what each layer of building security does, from the fence to the front door',
          'Match a lock to the thing that opens it, and say what to do when that thing is lost',
          'Compare five kinds of biometrics',
        ],
      },
      { p: 'A caller says, “The camera by the loading dock is dark.” That is a security ticket, even though nothing is wrong with a PC. **Physical security** keeps people away from the equipment. It works in layers: if one layer fails, the next one still stands.' },
      { h5: 'Security around the building' },
      { table: {
        caption: 'Keep Out',
        head: ['Measure', 'What it does', 'The ticket or your move'],
        rows: [
          ['Fences', 'Mark the edge of the site and slow people down', '“There’s a gap in the fence.” Facilities'],
          ['Bollards', 'Short, strong posts that stop vehicles, not people', '“A truck bent a post by the door.” Facilities'],
          ['Lighting', 'Takes away dark places to hide and helps cameras see', '“The parking lot lights are out.” Facilities, today'],
        ],
      } },
      { table: {
        caption: 'Check Who Enters',
        head: ['Measure', 'What it does', 'The ticket or your move'],
        rows: [
          ['Security guards', 'People who check badges and make decisions', 'They call you about a badge that will not work'],
          ['Access control vestibule', 'A small room with two doors. The second opens only after the first has closed and you are checked', 'It stops tailgating'],
          ['Magnetometers', 'Metal detectors. They find weapons, or equipment being carried out', 'Used at high-security sites'],
        ],
      } },
      { table: {
        caption: 'Notice',
        head: ['Measure', 'What it does', 'The ticket or your move'],
        rows: [
          ['Video surveillance', 'Cameras. They show what happened, when and who', '“The camera is offline.” Often a network fault: ask what else is down'],
          ['Motion sensors', 'Notice movement where nobody should be', 'They feed the alarm'],
          ['Alarm systems', 'Warn people when a sensor or door is triggered', 'An alarm at night goes to the guards, not to a ticket queue'],
        ],
      } },
      { h5: 'Why You Will See Two Names' },
      { p: 'The exam and your workplace do not always use the same word. When they differ, this course shows both, with an **On the Exam** line. Learn both: one gets the job done, the other gets the question right.' },
      { note: { title: 'On the Exam', text: 'CompTIA says “access control vestibule”. Many people still call it a mantrap. CompTIA says “magnetometer” for a metal detector.' } },
      { p: '“I lost my badge” sounds small. It is not. Whoever finds it can open doors as that person. So the first question is always: **what does it open?**' },
      { table: {
        caption: 'Locks and keys',
        head: ['Item', 'What it is', 'If it is lost'],
        rows: [
          ['Door locks', 'A lock worked by a key, a code or a badge', 'A code can be changed. A key lock may need new parts'],
          ['Equipment locks', 'Cable locks for laptops, locked racks for servers, covers for USB ports', 'They stop theft and stop people plugging things in'],
          ['Badge reader', 'Reads a badge at the door and **records every entry**', 'The record shows who came in, and when'],
          ['Key fobs', 'A small tag on a key ring that a reader senses up close', 'Report it now. It can be switched off'],
          ['Smart cards', 'A card with a chip, often used with a PIN', 'Report it now. The PIN slows a finder down'],
          ['Mobile digital key', 'The door key lives in a phone app', 'Report the phone. The key can be switched off from far away'],
          ['Keys', 'Plain metal keys. Easy to copy, and no record of use', 'The lock may have to be changed'],
        ],
      } },
      { p: 'At Northstar, Facilities owns doors and badges. Your job is to verify the person, write down when the item was last seen, and pass it on **now**. A lost phone is also a lost device: follow KB-0099.' },
      { note: { title: 'On the Exam', text: 'A smart card plus a PIN is **two** factors: something you have and something you know. The card by itself is one.' } },
      { p: 'A password can be shared. A fingerprint can’t be handed to a coworker. **Biometrics** check something you **are**. The system stores a pattern when you enroll, then compares each new scan with it.' },
      { table: {
        caption: 'Five kinds of biometrics',
        head: ['Type', 'What it reads', 'Where you meet it'],
        rows: [
          ['Fingerprint scanner', 'The ridges on a fingertip', 'Laptops and phones. Very common'],
          ['Facial recognition technology (FRT)', 'The shape and spacing of a face', 'Phones, Windows Hello'],
          ['Palm print scanner', 'The lines and ridges of the whole palm', 'Some secure doors'],
          ['Retina scanner', 'The blood vessels at the back of the eye', 'High-security sites. It needs the eye close to the scanner'],
          ['Voice recognition technology', 'Pitch, tone and rhythm of a voice', 'Some phone services'],
        ],
      } },
      { h5: 'Two Ways It Can Be Wrong' },
      { ul: [
        'It **refuses the right person**: a wet or cut finger, a bandage, a face partly covered. This is your ticket.',
        'It **accepts the wrong person**. This is rare and serious. Report it to Security Operations.',
      ] },
      { p: 'That is why a PIN is set up beside a biometric. When the scanner refuses the right person, they use the PIN, then enroll again.' },
      { note: { title: 'On the Exam', text: 'CompTIA writes “facial recognition technology (FRT)” and “voice recognition technology”. Voice recognition checks **who** is speaking. It is not dictation, which turns speech into text.' } },
      {
        h: 'Reading 8 · Attacks and Weak Spots, Compared',
        learn: [
          'Tell the social engineering names apart by one clue each',
          'Compare attacks on passwords, networks, websites and suppliers',
          'Spot five weak spots in a system before an attacker does',
        ],
      },
      { p: 'Lesson 11.2 showed what these tricks look like at Northstar. The exam asks you to tell them **apart**. Look for one clue: how did it arrive, and who was it aimed at?' },
      { table: {
        caption: 'One clue for each name',
        head: ['Name', 'The clue'],
        rows: [
          ['Phishing, vishing, smishing, QR code phishing', '**How it arrives:** email, voice call, text message, a square code to scan'],
          ['Spear phishing, whaling', '**Who it is aimed at:** one chosen person, or a top executive'],
          ['Impersonation', '**Who they claim to be:** IT, a manager, a delivery driver. It is part of most other tricks'],
          ['Shoulder surfing', 'They **watch** a screen or keyboard'],
          ['Tailgating', 'They **follow** someone through a door'],
          ['Dumpster diving', 'They **search the trash** for printouts, notes and old drives'],
        ],
      } },
      { h5: 'Two Names Can Both Be True' },
      { p: 'A text message that says “Northstar IT here, reply with your code” is **smishing**, and the sender is using **impersonation**. On a ticket, write both. On the exam, choose the one the question asks about: the **channel** or the **disguise**.' },
      { h5: 'What Beats Dumpster Diving' },
      { p: 'Shred paper with names, numbers or passwords on it. Never put a drive, a badge or a printout with customer data in the trash. Lesson 11.10 covers old drives.' },
      { note: { title: 'On the Exam', text: 'You may also see “quishing” for QR code phishing, and “piggybacking” for following someone who **knows** you are behind them.' } },
      { p: 'Some attacks do not need to trick a person first. You will see their marks in tickets: a locked account, a slow website, a strange Wi-Fi name.' },
      { h5: 'Attacks on passwords and networks' },
      { table: {
        caption: 'Passwords',
        head: ['Attack', 'What the attacker does', 'What you might see'],
        rows: [
          ['Brute-force attack', 'Tries every possible password', 'Many failed sign-ins, then a lockout'],
          ['Dictionary attack', 'Tries a list of common words and passwords', 'The same, but faster. “Summer2026!” falls quickly'],
        ],
      } },
      { table: {
        caption: 'Pretending',
        head: ['Attack', 'What the attacker does', 'What you might see'],
        rows: [
          ['Spoofing', 'Fakes who or what is sending: an address, a phone number, a website', 'An email or a call that looks like it came from inside'],
          ['Evil twin', 'Sets up a Wi-Fi network with the same name as a real one', '“Airport Wi-Fi asked me to sign in again”'],
          ['On-path attack', 'Sits between two sides, and reads or changes what they send', 'Certificate warnings on a public network'],
        ],
      } },
      { table: {
        caption: 'Flooding',
        head: ['Attack', 'What the attacker does', 'What you might see'],
        rows: [
          ['Denial of service (DoS)', 'Floods a service from **one** place until it stops answering', '“The website is down for everyone”'],
          ['Distributed denial of service (DDoS)', 'Floods it from **many** places at once, often thousands of infected devices', 'The same, but one blocked address fixes nothing'],
        ],
      } },
      { h5: 'Telling Them Apart' },
      { ul: [
        '**Evil twin or on-path?** The evil twin is the fake **network**. On-path is the **position** in the middle. An evil twin is one way to get there.',
        '**Forgotten password or attack?** One user, a few tries, at her own PC: probably forgotten. Many accounts, or tries at 3 AM from far away: hand it to Security Operations.',
      ] },
      { note: { title: 'On the Exam', text: '“On-path attack” is the newer name for a man-in-the-middle attack.' } },
      { p: 'Sometimes the user did everything right. The way in was a website, an update or a person with a badge.' },
      { table: {
        caption: 'Attacks through something you trust',
        head: ['Attack', 'What happens', 'What Tier 1 does'],
        rows: [
          ['Zero-day attack', 'Attackers use a flaw before a fix exists', 'Follow the SOC’s instructions. An app may be switched off for now'],
          ['SQL injection', 'Database commands are typed into a web form, and the site’s **database** obeys them', 'Report the site. Never test it yourself'],
          ['Cross-site scripting (XSS)', 'A harmful script is hidden in a normal web page and runs in the **visitor’s browser**', 'Report the page and what the user saw'],
          ['Supply chain (pipeline) attack', 'A supplier is attacked first, and the harm arrives inside its product or update', 'Do not “just install it anyway”'],
          ['Insider threat', 'Someone with real access does harm, on purpose **or by accident**', 'Report what you saw, not who you suspect'],
          ['Business email compromise (BEC)', 'A real or copied business mailbox asks for money or data', 'Lesson 11.2: nobody pays because an email said so'],
        ],
      } },
      { h5: 'Two Pairs the Exam Likes' },
      { ul: [
        '**SQL injection** hits the **database**. **XSS** hits the **visitor**.',
        '**Insider threat** does not mean “bad employee”. A person who plugs in their own Wi-Fi router for a better signal is one too.',
      ] },
      { note: { title: 'On the Exam', text: 'CompTIA writes “supply chain/pipeline attack”. The “pipeline” is the path software takes from its maker to you.' } },
      { p: 'An attack needs a way in. A **vulnerability** is that way in: a weak spot nobody has used yet. You are often the first person to see one.' },
      { table: {
        caption: 'Five weak spots',
        head: ['Weak spot', 'What it means', 'What you see, and do'],
        rows: [
          ['Non-compliant systems', 'The device breaks a company rule', 'Entra or Intune shows “Not compliant”. Fix what the rule names'],
          ['Unpatched systems', 'Updates are missing', '“Restart required”, for weeks. Get it restarted'],
          ['Unprotected systems', 'Antivirus or the firewall is missing or off', 'A red mark in Windows Security. If nobody knows who turned it off, stop and escalate'],
          ['End-of-life (EOL) systems', 'The maker no longer sends security fixes', 'Windows 10 on an old PC. Report it: no update will save it'],
          ['Bring your own device (BYOD)', 'A personal device holds company data', 'The company controls less of it. Work data stays in managed apps'],
        ],
      } },
      { h5: 'Unpatched or End of Life?' },
      { p: 'Unpatched means a fix **exists** and is not installed. End of life means **no fix is coming**. One needs a restart. The other needs a replacement.' },
      { note: { title: 'On the Exam', text: 'CompTIA writes “unprotected systems (missing antivirus/missing firewall)”. A PC can be fully patched and still unprotected.' } },
    ],
  },
  {
    id: 'its-09-lesson-02', number: '11.2', icon: 'ri-key-2-line',
    title: 'Credential Handling, Least Privilege & MFA Awareness', minutes: 60,
    blocks: [
      {
        h: 'Reading 3 · Credentials, Least Privilege, MFA, and When an Account Isn’t Theirs Any More',
        learn: [
          'Say what you never do with a password, and what to do instead (Table 3 on page 3 of this lesson)',
          'Say why you open anything suspicious only from your everyday account',
          'Name the three signs that an account is no longer only the owner’s (diagram 3)',
          'Place a security ticket on the priority matrix (Table 7 on page 5 of this lesson)',
        ],
        comingUp: 'You’ll read a sign-in log after a stolen phone, and place each ticket on the matrix, in the guided lab (Lab 11.15, Parts A and B).',
      },
      { diagram: 'account' },
      { p: '**Credentials.** You never ask for, type, read aloud or store anyone’s password; you use the reset flows (KB-0024, KB-0104).' },
      { p: 'Northstar uses a password manager so people can have a different password for every system. Reused passwords turn one stolen password into many.' },
      { p: '**Least privilege.** Everyone gets only the access their job needs, through the approved request.' },
      { p: 'That includes you: Riley signs in as `rmorgan` for email, chat and tickets, and uses a separate admin account only inside admin tools. `whoami /groups` (Module 8) shows which account you’re in and what it can do.' },
      { p: 'Open anything suspicious only from your everyday account, so that if something in it runs, it runs with as little power as possible.' },
      { table: {
        caption: 'Table 3 · Credentials and access: do and don’t',
        head: ['Do', 'Don’t'],
        rows: [
          ['Use the reset and self-service flows (KB-0024, KB-0104)', 'Ask for, type, read aloud, write down or store anyone’s password'],
          ['Use your everyday account for email and browsing, your admin account only for admin tools', 'Open a suspicious message while signed in with an admin account'],
          ['Give the access the job needs, through the approved request', 'Grant standing local admin (KB-0058) or access “just in case”'],
          ['Encourage the company password manager and a different password for every system', 'Reuse a password, or let a user share one with a colleague'],
          ['Explain MFA when a user finds it annoying', 'Turn MFA off, or approve or reset it for anyone outside KB-0065'],
          ['Tell a user to deny a prompt they didn’t start', 'Tell anyone “it’s probably fine”'],
        ],
      } },
      { p: '**MFA.** Multi-factor authentication asks for a second proof, usually an approval on the Microsoft Authenticator app, after the password.' },
      { p: 'It stops most attacks that start with a stolen password, which is why you explain it rather than turning it off when a user finds it annoying.' },
      { p: 'Northstar’s Authenticator shows **number matching**: the sign-in screen shows a number that the user types into the app. A prompt with a number the user can’t see on their own screen is a prompt they didn’t start.' },
      { p: '**MFA fatigue.** An attacker who has someone’s password can’t get past MFA, so they keep signing in and the person’s phone keeps asking “Approve sign-in?”. Sometimes at night, sometimes ten times in a row, until the person taps Approve just to make it stop.' },
      { ul: [
        'If anyone tells you they’re getting prompts they didn’t start: tell them to **deny every one** and never approve to make them stop, and report it to Security Operations straight away.',
        [
          'If they’ve **already approved** one, treat the account as someone else’s: tell them to deny any more, change nothing, delete nothing, and hand it to the SOC as a P2 with a warm handoff.',
          'Resetting their MFA yourself and closing the ticket leaves the attacker inside.',
        ],
      ] },
      { p: '**Signs an account isn’t only theirs any more** (Diagram 3 on page 1 of this lesson):' },
      { ul: [
        '**A prompt they didn’t start**, or one they approved by mistake.',
        '**A sign-in from somewhere unfamiliar** in their Entra sign-in log (Module 8): a place, an IP address or an app they don’t use, especially while their own laptop was off.',
        '**A new inbox rule they didn’t make**: attackers add rules that move or delete messages (from the bank, a supplier, IT) so the real owner never sees the replies or the warnings. You’ll find rules in the mailbox audit.',
      ] },
      { p: 'Reading those three is investigation, and Tier 1 does it. Fixing them is not: the SOC resets the password, signs the attacker out, checks MFA and removes the rule after keeping a copy.' },
      { p: 'Table 7 shows how security tickets land on the matrix: the impact is the company’s risk, not the user’s inconvenience.' },
      { table: {
        caption: 'Table 7 · This module’s tickets on the matrix',
        head: ['Ticket', 'Impact', 'Urgency', 'Priority'],
        rows: [
          ['Part A, a phish to ten people, nobody clicked', '2 (people across the company)', '1 (anyone could click any minute)', 'P2'],
          ['Part B, a stolen company phone', '2 (a salesperson’s mail and customer data)', '1 (someone has it now)', 'P2'],
          ['Part C, floor 4 has no network', '1 (two departments, customer-facing)', '1', 'P1'],
          ['Part C’s unrelated password reset', '3 (one person, self-service available)', '2', 'P4'],
          ['11-A, a found USB drive', '2 (a possible targeted attack)', '2 (nobody has plugged it in)', 'P3'],
          ['11-B, clicked and typed a password', '2 (a payroll account)', '1 (an attacker has the password)', 'P2'],
          ['11-B’s related reports, nobody clicked', '3 (one person each)', '1', 'P3'],
          ['11-C, a scammer on the PC', '2 (a finance workstation)', '1 (happening now)', 'P2'],
          ['11-D, outside email bouncing', '1 (the whole company)', '1', 'P1'],
          ['11-F, a caller read out the code from her phone', '2 (her mailbox handles orders and suppliers)', '1 (someone may be in it now)', 'P2'],
          ['11-G, a small plug found on a keyboard cable', '2 (two people’s passwords may be known)', '1 (the passwords work right now)', 'P2'],
          ['11-H, gift cards bought after a fake manager email', '3 (one person)', '1 (the sender is waiting for the codes)', 'P3'],
        ],
      } },
      {
        h: 'Reading 4 · Escalation: The First Five Minutes of a Security Incident',
        learn: [
          'Run the first five minutes of a security incident in order (diagram 4)',
          'Put KB-0050’s eight fields into the Northstar work note (Table 4 on page 3 of this lesson)',
          'Say what Tier 1 does, and never does, in each security situation (Table 5 on page 6 of this lesson)',
          'Tell a tech-support scam from Northstar’s own remote support',
        ],
        comingUp: 'You’ll hand off with KB-0050’s fields in the guided lab (Lab 11.15, Parts A and B), and take more security tickets to their handoff in the practice tickets (Lab 11.16).',
      },
      { diagram: 'first' },
      { p: 'Most security incidents are won or lost in the first few minutes, and most of the damage Tier 1 can do is by trying to fix them. So the first five minutes follow one order (Diagram 4 on page 1 of this lesson). The steps are on the next page.' },
      { ol: [
        '**Stop.** Don’t clean, delete, reset, reinstall or power off anything, and ask the user to stop too.',
        '**Keep the evidence.** The email stays in the mailbox, the PC stays as it is, a found drive goes in an envelope with where and when.',
        [
          '**Contain only as KB-0050 says.** If someone is on the PC right now, there’s a ransom note, or you have verified signs of malware: unplug the network cable, turn Wi-Fi off, and **leave the computer on**, because its memory holds evidence the SOC needs.',
          'If a company phone or laptop is lost or stolen: lock it (KB-0099).',
          'Nothing else until the SOC asks.',
        ],
        [
          '**Warm handoff to Security Operations (SOC)**, with the eight KB-0050 fields. They are your work note (Table 4 on page 3 of this lesson):',
          'Facts, user actions and times under Reported; indicators, evidence locations and containment under Tried.',
          'The impact under Result; and what you’re asking under Next action.',
        ],
        '**Tell the user** who will contact them and when, what not to do (click, delete, call back, switch off), and that they’re not in trouble. People who feel blamed stop reporting.',
      ] },
      { table: {
        caption: 'Table 4 · KB-0050’s eight fields, inside the Northstar work note',
        head: ['Work-note label', 'KB-0050 fields that go in it', 'Example (11-B)'],
        rows: [
          ['Reported', '**Facts** in the user’s words · **User actions** (what they clicked, typed or approved) · **Timestamps**', '“Clicked ‘payroll update required’ link at 10:41, typed her password; no MFA prompt; error page”'],
          ['Tried', '**Indicators** (sender, subject, link, IP, alert) · **Evidence locations** (where it is kept) · **Containment** you did within Tier 1', '“Sign-in log: 10:42 from 198.51.100.23, MFA required — not completed. Message reported and kept in her mailbox. No account changes”'],
          ['Result', '**Impact** (who and what is at risk)', '“Payroll account’s password known to an attacker; MFA held. Two more Finance staff got it; neither clicked”'],
          ['Next action', '**Requested next action** (who does what, by when)', '“SOC (A. Bianchi) owns: password reset and session check; SOC contacts Sara by 11:00”'],
        ],
      } },
      { p: '**Malware signs** you’ll hear about:' },
      { ul: [
        'Pop-ups that won’t stop.',
        'A browser that goes somewhere else.',
        'Defender alerts.',
        'Files renamed with a ransom note.',
        'A remote-access app nobody installed.',
        'Security tools switched off.',
      ] },
      { p: 'In Module 6 you learned the difference between an unwanted app (Tier 1 removes it) and malware (stop and escalate).' },
      { p: 'Windows Security shows the detection; `Get-MpComputerStatus` and `Get-MpThreatDetection` show the same thing in PowerShell, but the decision is the same either way: escalate, don’t clean.' },
      { p: '**Tech-support scams** look like Module 10’s remote support, so the difference matters.' },
      { p: 'Northstar’s desk connects only after verifying the person, with a Quick Assist code the desk gives them or a Remote Support request they allow on screen (Module 10), and never asks for money.' },
      { p: 'Anyone who calls first, or whose pop-up tells the user to call, or who wants payment, isn’t Northstar. Ask the user to hang up, disconnect the PC and leave it on.' },
      { p: 'Table 5 puts it all on one page: the situation, its usual priority, what Tier 1 does, what Tier 1 never does, and who owns it.' },
      { table: {
        caption: 'Table 5 · Security first response by situation',
        head: ['Situation', 'Priority (matrix)', 'Tier 1 does', 'Tier 1 never', 'Owner'],
        rows: [
          ['A phish reported, nobody clicked', 'P2 if many got it; P3 for one', 'Check headers and link preview; Report phishing; scope it; KB-0050 handoff', 'Click to “check”; delete or forward it', 'SOC'],
          ['Clicked and typed a password', 'P2', 'Facts and times; Report phishing; warm handoff now', 'Reset it yourself; tell them to just change it', 'SOC'],
          ['Approved an MFA prompt they didn’t start', 'P2', 'Tell them to deny any more; read the alert and sign-in log; leave everything in place; warm handoff now', 'Reset their MFA yourself and close; delete anything', 'SOC'],
          ['A malware alert or a ransom note', 'P2 or P1', 'Stop; disconnect it from the network and leave it powered on (KB-0050); warm handoff now', 'Run a cleanup, delete files, reinstall, power off', 'SOC'],
          ['A stranger on the PC right now (tech-support scam)', 'P2 (P1 if it spreads)', 'End the call; unplug the cable and turn Wi-Fi off; leave it on; warm handoff', 'Keep the session going “to see”; power off', 'SOC'],
          ['A lost or stolen company phone or laptop', 'P2', 'Verify, then **Lock** (KB-0099); read the sign-in log since the loss; handoff', 'Wipe it (the SOC or the manager decides)', 'SOC'],
          ['A found USB drive', 'P3', 'Stop anyone plugging it in; bag it; where and when; handoff', 'Plug it in “to find the owner”', 'SOC'],
        ],
      } },
      {
        h: 'Reading 5 · Major Incidents: The Tier 1 Job',
        learn: [
          'Spot a major incident from its signs',
          'Run the Tier 1 steps: parent, children, evidence, owner, updates, close (Table 6 on page 3 of this lesson, diagram 5)',
          'Post an update on the parent every 30 minutes, even with no change',
          'Say the difference between an incident and a problem',
        ],
        comingUp: 'You’ll run a major incident on floor 4 in the guided lab (Lab 11.15, Part C) and on one more outage in the practice tickets (Lab 11.16).',
      },
      { diagram: 'major' },
      { p: 'A **major incident** is a P1 with wide business impact: many people, a critical service or a whole site. Email down company-wide, a floor with no network, every remote worker locked out of the VPN.' },
      { p: 'The signs are **many tickets with the same symptom in a short time**, a monitoring alert, or a critical system down.' },
      { p: 'Tier 1 rarely fixes a major incident. Tier 1 **spots it early, organizes it and keeps people informed** (Table 6 on page 3 of this lesson):' },
      { ol: [
        'Make the first ticket the **parent**, set Impact 1 and Urgency 1, press **Propose Major Incident**, and phone the Service Desk lead. Early is better than certain.',
        'Link every matching ticket as a **child**. Leave tickets that only arrived at the same time alone.',
        'Gather fast evidence: who and where, when it started, what’s common (a floor, a service, a type of device), monitoring, the change log, Service health.',
        'Assign the parent to the group that owns the fix, and message any other group that has to act.',
        'Post a **customer note** (Additional comments in ServiceNow) **on the parent**. It reaches every child. Plain words, a workaround if there is one, and the next update time. Then post **every 30 minutes**, even if the update is “still working on it”.',
        [
          'When it’s fixed, check with a user, then **resolve the parent**: the children close with it, carrying its resolution.',
          'Then raise a **problem**, so someone finds out why it happened and stops it happening again. An incident restores the service; a problem finds the cause.',
        ],
      ] },
      { table: {
        caption: 'Table 6 · A major incident, step by step',
        head: ['Step', 'You do', 'Why'],
        rows: [
          ['1 Spot it', 'Several tickets with the same symptom in a short time, a monitoring alert, or a critical service down', 'Patterns hide in arrival times'],
          ['2 Declare it', 'Make the first ticket the **parent**, set Impact 1 × Urgency 1, **Propose Major Incident**, call the Service Desk lead', 'Early is better than certain'],
          ['3 Organize it', 'Link every matching ticket as a **child**; leave unrelated ones alone', 'One ticket carries the work and the updates'],
          ['4 Evidence', 'Scope (who, where), start time, what’s common, monitoring, the change log, Service health', 'The owning team starts from facts'],
          ['5 Hand it over', 'Assign the parent to the owning group; message any other group that must act', 'Tier 1 rarely fixes a major incident'],
          ['6 Update', 'A customer note on the parent (it reaches every child): plain words, a workaround, the next update time; then every 30 minutes, even with no change', 'Silence makes people call'],
          ['7 Close it', 'When it’s fixed, verify with a user, resolve the parent (the children close with it), raise a **problem**', 'Incident = restore service; problem = find out why'],
        ],
      } },
      { p: 'After a major incident, the team holds an **after-action review**. Four questions: what went well, what slowed you down and when, what you would do differently, and what the company should change so it doesn’t happen again. Name a time or a ticket in every answer.' },
      { p: 'You’ll practice this on floor 4 in the guided lab and on one more outage in the practice tickets.' },
      {
        h: 'Reading 7 · Logical Security: Who Gets In, and to What',
        learn: [
          'Compare the ways to get a second proof, from weakest to strongest',
          'Explain how one sign-in can open many apps',
          'Match seven access rules to the tickets they cause',
        ],
      },
      { p: 'Lesson 11.3 explained why MFA matters. The exam also asks **which kind**. They are not equally safe.' },
      { table: {
        caption: 'Ways to get the second proof',
        head: ['Method', 'How it works', 'How safe'],
        rows: [
          ['Email', 'A code is sent to a mailbox', 'Weak. If the mailbox is stolen, so is the code'],
          ['Short message service (SMS)', 'A code comes by text message', 'Weak. Texts can be stolen, and people read codes out loud'],
          ['Voice call', 'A phone call reads a code to you', 'Weak, for the same reasons'],
          ['One-time password (OTP)', 'Any code that works only once. It can come by text, email, app or token', 'Depends on how it reaches you'],
          ['Time-based one-time password (TOTP)', 'An app or token makes a new code every 30 to 60 seconds', 'Better. Nothing is sent, and an old code is useless'],
          ['Authenticator application', 'A phone app that shows a code or asks you to approve a sign-in', 'Better, most of all with number matching'],
          ['Hardware token that shows codes', 'A key fob that shows a new code every 30 to 60 seconds', 'Better, like an authenticator app. A person can still type its code into a fake page'],
          ['Hardware security key', 'A small key you plug in or tap. It checks the website before it answers', 'Strongest. It refuses fake websites'],
        ],
      } },
      { h5: 'The One Rule for Every Method' },
      { p: 'A code or a number is a key. **Nobody from IT ever needs it.** Number matching stops a person who taps Approve by habit. So attackers now add a second trick: they call or text, pretend to be IT, and **give** you the number to type or **ask** you for the code.' },
      { p: 'If a user tells you that happened, treat the account as someone else’s. Hand it to Security Operations now (KB-0050).' },
      { note: { title: 'On the Exam', text: 'Every TOTP is a one-time password, but not every one-time password is time-based. If the question says the code **changes every 30 seconds**, the answer is TOTP.' } },
      { p: 'Your user signs in once in the morning. Then email, Teams and the HR site all open without asking again. Four terms explain that.' },
      { table: {
        caption: 'Four parts of one sign-in',
        head: ['Term', 'In plain words', 'The ticket it explains'],
        rows: [
          ['Directory services', 'The company’s address book of people, computers and groups. Active Directory is one', '“I’m in the directory with my old department”'],
          ['Identity and access management (IAM)', 'The whole system that decides who you are and what you may use. Microsoft Entra ID is one', '“I’m a new starter and nothing opens”'],
          ['Single sign-on (SSO)', 'Sign in once and open many apps', '“Every app asks me to sign in again”'],
          ['Security Assertion Markup Language (SAML)', 'The message that carries “yes, this is her” from the sign-in system to an outside app', '“Only the travel site refuses me. Everything else works”'],
        ],
      } },
      { h5: 'What Tier 1 Reads From This' },
      { ul: [
        '**Every** app fails: look at the account first.',
        '**One** app fails: the account is fine. Look at that app, or at her access to it.',
        '**The risk:** one stolen sign-in opens everything. That is why SSO needs MFA.',
        '**The benefit:** when someone leaves, one disabled account closes every app that signs in through it.',
      ] },
      { note: { title: 'On the Exam', text: 'In a SAML question, the **identity provider** checks the person. The **service provider** is the app that trusts the answer.' } },
      { p: '“Can you just make me an admin?” You know the answer from Lesson 11.1. This page gives you the names of the rules behind it.' },
      { table: {
        caption: 'Seven access rules',
        head: ['Term', 'In plain words', 'The ticket or your move'],
        rows: [
          ['Principle of least privilege', 'Give only the access the job needs', '“I can’t see the Payroll folder.” It may be right that she can’t'],
          ['Zero Trust model', 'Trust nobody because of where they are. Check every person and device, every time', '“I’m in the office. Why does it still ask me to prove who I am?”'],
          ['Access control list (ACL)', 'A list that says who or what is allowed and who is refused. Files have them, and so do routers', 'A denied folder, or blocked traffic'],
          ['Just-in-time (JIT) access', 'Extra rights that switch on when needed and switch off again', '“My admin rights are gone.” Check whether the time ran out'],
          ['Privileged access management (PAM)', 'The system that guards powerful accounts: who used one, when and why', 'An admin account that must be “checked out” first'],
          ['Mobile device management (MDM)', 'The company sets rules on phones and laptops, and can lock or wipe them. Intune is one', 'Module 8, and the stolen phone in the guided lab'],
          ['Data loss prevention (DLP)', 'Stops private data from leaving: card numbers in an email, a file sent to a personal address', '“My email was blocked.” Read the reason. Never help someone around it'],
        ],
      } },
      { note: { title: 'On the Exam', text: 'CompTIA lists PAM under just-in-time access. JIT is **when** the rights exist. PAM is the **system** that controls powerful accounts.' } },
      {
        h: 'Reading 9 · Evidence and Incident Response',
        learn: [
          'Write an evidence record that another person can trust',
          'Say who decides whether to call the police',
          'Explain why the PC stays on, and why experts work on a copy of the drive',
        ],
      },
      { p: 'Lesson 11.4 told you to keep the evidence. This page is about **proving you kept it**. If a case goes to Human Resources or to court, someone will ask: “Who had this, every minute, from then until now?” A gap in the answer can make the evidence useless.' },
      { table: {
        caption: 'Three terms, and your part',
        head: ['Term', 'What it means', 'Your part'],
        rows: [
          ['Chain of custody', 'A record of everyone who held the evidence, when, and how it was kept', 'Write your link in the chain'],
          ['Incident documentation', 'The full story: what happened, when, what was done, and by whom', 'Your work note is where it starts. Times and facts, no guesses'],
          ['Inform management or law enforcement as necessary', 'The right people are told, in the right order', 'Tell your lead and the SOC. **They** decide about the police. You never call them about a ticket on your own'],
        ],
      } },
      { p: 'If someone is in danger right now, that is different: call emergency services first.' },
      { h5: 'The Evidence Record (KB-0154)' },
      { p: 'Four parts. Write them under **Tried** in your work note.' },
      { ol: [
        '**Item:** what it is, and any label or serial number.',
        '**Found:** who found it, where and when.',
        '**Kept:** where it is now, and how it is protected.',
        '**Passed on:** from whom, to whom, and the time. One line for each hand-over.',
      ] },
      { p: 'An example: “Item: black USB drive, label ‘Photos’. Found: by Tilde, on the lobby sofa, 2:15 PM. Kept: sealed envelope, locked reception drawer. Passed on: Tilde to A. Bianchi (SOC), 3:40 PM.”' },
      { h5: 'When the Evidence Is on a Screen' },
      { p: 'A message or a pop-up is evidence too. The **original stays where it is**. A photo or screenshot is a **copy**. Record both: who holds the original, and when you got the copy. Don’t ask the user to forward it: a forwarded copy loses the original’s sender details (the headers). Report phishing sends it with them.' },
      { note: { title: 'On the Exam', text: 'If a question describes a gap (“nobody knows who had the laptop overnight”), the answer is **chain of custody**.' } },
      { p: '“Should I turn it off?” You already know the answer: no. Now you will know why.' },
      { p: 'Some evidence vanishes when the power goes. Experts collect the **fastest-fading evidence first**. That is the **order of volatility**. “Volatile” means “easily lost”.' },
      { table: {
        caption: 'Order of volatility',
        head: ['Order', 'Evidence', 'When it is lost'],
        rows: [
          ['1', 'Memory (RAM): running programs, open connections', 'The moment the power goes'],
          ['2', 'Temporary files and the page file', 'At a restart, or when Windows needs the space'],
          ['3', 'The drive: files, logs, deleted items', 'Slowly, as the PC is used'],
          ['4', 'Backups and logs kept on other systems', 'Last. They are not on this PC'],
        ],
      } },
      { p: 'Some malware, called **fileless** (Module 6), runs mainly in memory and leaves few or no files. Turn the PC off and there may be little left to find.' },
      { h5: 'Copy of Drive' },
      { p: 'Experts do not study the original drive. They make an exact copy of every part of it, even the empty-looking parts, and work on the copy. A **write blocker** lets them read the original without changing it. This protects **data integrity**: proof that nothing was altered.' },
      { h5: 'What This Means at the Desk' },
      { ul: [
        'Leave the PC on. If the signs of malware are verified, or someone else is in control, cut it off the network right away (KB-0050).',
        'Don’t open files “to have a look”. Opening a file changes it.',
        'Don’t copy the drive yourself. A normal copy misses deleted files and changes dates. Security Operations does it.',
      ] },
      { note: { title: 'On the Exam', text: 'CompTIA writes “copy of drive (data integrity and preservation)”. You may also see “forensic image”. If a question lists several kinds of evidence, **memory comes before the drive**.' } },
      {
        h: 'Reading 10 · Destroying and Disposing of Data',
        learn: [
          'Say which kinds of formatting really remove data',
          'Compare four ways to destroy a drive, and match each to HDD or SSD',
          'Name the proof a company needs when a vendor destroys its drives',
        ],
      },
      { p: '“I formatted it, so it’s safe to give away.” You will hear this often. It is usually wrong. A quick format removes the **list** of files. The files stay until something writes over them, and free tools can bring them back.' },
      { table: {
        caption: 'Getting a drive ready to use again',
        head: ['Method', 'What it does', 'Is the data gone?'],
        rows: [
          ['Standard formatting', 'Makes a new, empty file list', '**No**, after a quick format. A full format in today’s Windows also writes zeros, but it is not the proof a company needs'],
          ['Low-level formatting', 'Sets up the drive’s tracks and sectors. Today that happens at the factory', 'Tools with this name today really write zeros over everything'],
          ['Erasing/wiping', 'Special software writes over the whole drive, or tells it to erase itself', '**Yes**, when it finishes and is checked'],
          ['Recycling or repurposing', 'The drive goes to a new user, or its parts are used again', 'Only safe **after** a wipe that was checked'],
        ],
      } },
      { h5: 'HDD or SSD?' },
      { p: 'Writing over an SSD is less certain, because an SSD moves data around by itself. The maker’s own **secure erase** tool is the right choice. Encryption helps too: if the drive was always encrypted, destroying the key leaves only scrambled data.' },
      { p: '**Your part.** Tier 1 does not wipe drives. You check the item in, mark it “to be wiped”, and Desktop Support does the rest (Module 2, KB-0128). What you must never do is hand a used device to the next person.' },
      { note: { title: 'On the Exam', text: 'If the question says “the drive will be **reused**”, think **wipe**. If it says “**nobody** may ever read it”, think **destroy**.' } },
      { p: 'Some drives must never be read again: payroll, medical records, anything a law protects. Then the drive itself is destroyed.' },
      { table: {
        caption: 'Ways to destroy a drive',
        head: ['Method', 'How it works', 'HDD', 'SSD'],
        rows: [
          ['Shredding', 'An industrial machine cuts the drive into small pieces', 'Yes', 'Yes, if the pieces are small enough to break every chip'],
          ['Drilling', 'Holes are drilled through the drive', 'Damages the disks, but parts may stay readable', 'Weak. A hole can miss the chips'],
          ['Degaussing', 'A very strong magnet scrambles the magnetic data', 'Yes. The drive never works again', '**No.** An SSD is not magnetic'],
          ['Incineration', 'The drive is burned at very high heat in a licensed plant', 'Yes', 'Yes'],
        ],
      } },
      { h5: 'The One the Exam Loves' },
      { p: '**Degaussing does nothing useful to an SSD.** It needs magnetic storage: hard disk drives and backup tapes. SSDs and USB drives store data in chips.' },
      { p: '**Your part.** You never drill, burn or break a drive. It is dangerous, and it leaves no proof. An old drive on someone’s desk is a ticket: check it in, lock it up, and pass it to Desktop Support.' },
      { note: { title: 'On the Exam', text: 'CompTIA lists degaussing under physical destruction. The case may look untouched, but the drive will never work again.' } },
      { p: 'Most companies do not own a drive shredder. They pay someone. Then the question becomes: **how do you know it was done?**' },
      { table: {
        caption: 'What proof and rules look like',
        head: ['Term', 'What it means', 'What you see at the desk'],
        rows: [
          ['Third-party vendor', 'An outside company that collects, wipes or destroys equipment', 'A driver at reception asking for “the old computers”. Verify him before anything leaves'],
          ['Certificate of destruction or recycling', 'A signed paper that lists each item, its serial number, the method and the date', 'Kept with the asset record. No certificate, no proof'],
          ['Regulatory requirements', 'Laws on how private data must be destroyed, such as those for health and credit records', '“How long do we keep these?” goes to the data’s owner, not to you'],
          ['Environmental requirements', 'Electronics hold metals such as lead and mercury. Many places ban them from the trash', 'Never put a device in a dumpster. Module 10 covers batteries and toner'],
        ],
      } },
      { h5: 'A Hand-Over Is Also a Chain of Custody' },
      { p: 'When drives leave with a vendor, the same questions come back: who took them, when, and which serial numbers? If the count on the certificate does not match the count that left, report it at once.' },
      { note: { title: 'On the Exam', text: 'CompTIA writes “certification of destruction/recycling”. A drive that is only **collected** has no certificate yet. The certificate comes after the work is done.' } },
    ],
  },
];

/* ------------------------------------------------------------ Diagrams */

/* Each diagram is drawn as inline SVG from the data below: a wide layout and
 * a narrow (phone) one, switched by a container query in the stylesheet. The
 * look comes from the its01-dg-* classes and follows the page's theme
 * variables. Text is laid out at the engine's sizes (HdeskLearn.DG), which its
 * stylesheet sets: 16 px at 1,280 px wide, and 16 px or more on a phone. The
 * readings point at their diagrams by number ("Diagram 3"), so each title
 * carries its number. */
const ITS09_DIAGRAMS = {
  desk: {
    title: 'Diagram 1 · Why attackers call the help desk',
    attacker: { title: 'An attacker', text: 'with a convincing story' },
    asks: ['a password reset', 'access to a folder', 'an MFA change'],
    desk: { title: 'The Service Desk', text: 'you, at Tier 1', hl: true },
    data: { title: 'The company’s data' },
    shield: { title: 'The shield', text: 'Verify (KB-0024) · Never handle passwords · Approvals for access' },
    caption: 'You are the control between a convincing story and the company’s data.',
  },
  email: {
    title: 'Diagram 2 · Read a message before you trust it',
    header: 'An example suspicious email',
    rows: [
      { n: 1, label: 'From', text: '“Northstar IT Service Desk” <it-support@northstar-example.com>', under: 'Read the address, not the name. Northstar’s is northstar.example' },
      { n: 2, label: 'Reply-To', text: 'a free-mail address', under: 'Replies go somewhere else' },
      { n: 3, label: 'Authentication-Results', text: 'spf=fail dkim=none dmarc=fail', under: 'It failed the domain’s own checks' },
      { n: 4, label: 'Link', text: 'Verify now', under: 'Previewed address, never clicked: an unfamiliar domain' },
      { n: 5, label: 'Wording', text: '“today or lose access”', under: 'Pressure' },
    ],
    footer: { title: 'Report phishing · keep it · tell the SOC', hl: true },
  },
  account: {
    title: 'Diagram 3 · Signs an account is in someone else’s hands',
    cards: [
      { title: 'A prompt you didn’t start' },
      { title: 'A sign-in from somewhere unfamiliar' },
      { title: 'A new rule that moves or deletes mail' },
    ],
    result: { title: 'Deny · leave it in place · warm handoff to the SOC', hl: true },
  },
  first: {
    title: 'Diagram 4 · The first five minutes',
    steps: [
      { title: 'Stop' },
      { title: 'Keep the evidence' },
      { title: 'Contain only as KB-0050 says', text: '(cable out, Wi-Fi off, power on)' },
      { title: 'Warm handoff with the eight fields' },
      { title: 'Tell the user what happens next' },
    ],
    strip: { title: 'Never power off · never clean up · never delete', gone: true },
  },
  major: {
    title: 'Diagram 5 · Running the Tier 1 side of a major incident',
    parent: { title: 'Parent ticket', text: 'the first ticket; Impact 1 × Urgency 1', hl: true },
    children: ['Child 1', 'Child 2', 'Child 3', 'Child 4', 'Child 5'],
    outs: [
      { title: 'Propose major incident + call the lead' },
      { title: 'Owning team' },
      { title: 'Update every 30 minutes → all children' },
    ],
    end: { title: 'Resolve parent → children close → problem record' },
  },
};

// Every word a diagram shows, in reading order: the screen-reader description.
function its09DiagramWords(key) {
  const d = ITS09_DIAGRAMS[key];
  if (key === 'desk') {
    return `On the left, ${d.attacker.title} ${d.attacker.text}. Three arrows lead from the attacker to ${d.desk.title} (${d.desk.text}), each labeled with what the attacker asks for: ${d.asks.join('; ')}. An arrow leads from ${d.desk.title} to ${d.data.title}. Under the desk, a shield stands between the story and the data: ${d.shield.text}.`;
  }
  if (key === 'email') {
    const rows = d.rows.map((r) => `${r.n}, ${r.label}: ${r.text} (${r.under})`).join('; ');
    return `${d.header}: a mock email with five numbered callouts: ${rows}. A bar under the email says: ${d.footer.title}.`;
  }
  if (key === 'account') {
    return `Three cards in a row: ${d.cards.map((c) => c.title).join('; ')}. One arrow leads from the three cards to: ${d.result.title}.`;
  }
  if (key === 'first') {
    const steps = d.steps.map((s) => (s.text ? `${s.title} ${s.text}` : s.title)).join(', then an arrow to ');
    return `From top to bottom. Five boxes, each with an arrow to the next: ${steps}. A red dashed box at the third step says: ${d.strip.title}.`;
  }
  return `${d.parent.title}: ${d.parent.text}, linked to five child boxes (${d.children.join(', ')}). Out of the parent: three arrows lead to ${d.outs.map((o) => o.title).join('; ')}. At the end, a box: ${d.end.title}.`;
}

// The engine draws the shapes and sizes the text (HdeskLearn.svg, HdeskLearn.DG).
const ITS09_DG = HdeskLearn.DG;
const { wrap: its09Wrap, boxHeight: its09BoxHeight, arrow: its09Arrow, label: its09Label, markers: its09Markers } = HdeskLearn.svg;
// gone = a red dashed outline (a stop branch).
function its09Box(box, x, y, w, h, g) {
  const svg = HdeskLearn.svg.box(box, x, y, w, h, g);
  return box.gone ? svg.replace('class="its01-dg-box"', 'class="its01-dg-box its09-dg-gone"') : svg;
}
// A plain line, no arrow head: it only joins two boxes.
function its09Line(x1, y1, x2, y2) {
  return `<line class="its01-dg-line" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
}
function its09Svg(key, layout, width, height, body) {
  return HdeskLearn.svg.frame(ITS09_DIAGRAMS[key].title, `its09-dg-${key}-desc`, layout, width, height, body);
}

/* Diagram 1: why attackers call the help desk. */
function its09DeskSvg(layout) {
  const d = ITS09_DIAGRAMS.desk;
  const g = ITS09_DG[layout];
  const id = `its09-dg-desk-${layout}-arrow`;
  let body = its09Markers(id);

  if (layout === 'wide') {
    const width = 768, top = 4, aW = 170, deskX = 360, deskW = 170, dataX = 590, dataW = 178;
    const boxH = Math.max(its09BoxHeight(d.attacker, aW, g), its09BoxHeight(d.desk, deskW, g), its09BoxHeight(d.data, dataW, g), 3 * 34 + 24);
    body += its09Box(d.attacker, 0, top, aW, boxH, g) + its09Box(d.desk, deskX, top, deskW, boxH, g) + its09Box(d.data, dataX, top, dataW, boxH, g);
    d.asks.forEach((ask, i) => {
      const y = top + 40 + i * 34;
      body += its09Arrow(aW + 2, y, deskX - 2, y, id) + its09Label(ask, (aW + deskX) / 2, y - 7, 'middle', false, 24, g);
    });
    body += its09Arrow(deskX + deskW + 2, top + boxH / 2, dataX - 2, top + boxH / 2, id);
    const shieldW = 470, shieldX = deskX + deskW / 2 - shieldW / 2, shieldY = top + boxH + 26;
    const shieldH = its09BoxHeight(d.shield, shieldW, g);
    body += its09Line(deskX + deskW / 2, top + boxH, deskX + deskW / 2, shieldY);
    body += its09Box(d.shield, shieldX, shieldY, shieldW, shieldH, g);
    return its09Svg('desk', layout, width, shieldY + shieldH + 4, body);
  }

  const width = 320, x = 10, w = 300, cx = 160;
  let y = 4;
  const hA = its09BoxHeight(d.attacker, w, g);
  body += its09Box(d.attacker, x, y, w, hA, g);
  y += hA + 6;
  d.asks.forEach((ask) => {
    body += its09Arrow(40, y, 40, y + 28, id) + its09Label(ask, 56, y + 21, 'start', false, 24, g);
    y += 32;
  });
  y += 4;
  const hD = its09BoxHeight(d.desk, w, g);
  body += its09Box(d.desk, x, y, w, hD, g);
  y += hD;
  body += its09Line(cx, y, cx, y + 12);
  y += 12;
  const hS = its09BoxHeight(d.shield, w, g);
  body += its09Box(d.shield, x, y, w, hS, g);
  y += hS;
  body += its09Arrow(cx, y + 2, cx, y + 26, id);
  y += 28;
  const hT = its09BoxHeight(d.data, w, g);
  body += its09Box(d.data, x, y, w, hT, g);
  return its09Svg('desk', layout, width, y + hT + 4, body);
}

/* Diagram 2: read a message before you trust it. A mock email whose rows
 * carry numbered badges, with the report bar under it. */
function its09EmailSvg(layout) {
  const d = ITS09_DIAGRAMS.email;
  const g = ITS09_DG[layout];
  const wide = layout === 'wide';
  const width = wide ? 768 : 320;
  const valueX = wide ? 280 : 44;
  const max = Math.floor((width - 12 - valueX) / (g.text * g.charW));
  let rows = '';
  let y = 40;
  d.rows.forEach((row, i) => {
    if (i > 0) rows += `<line class="its09-dg-rule" x1="12" y1="${y - 8}" x2="${width - 12}" y2="${y - 8}"/>`;
    // The narrow layout breaks the long address after the @ so it stays inside the box.
    const value = its09Wrap(wide ? row.text : row.text.replace('@', '@ '), max);
    const under = its09Wrap(row.under, max);
    const base = y + g.title;
    rows += `<circle class="its09-dg-badge" cx="24" cy="${base - 6}" r="13"/><text class="its09-dg-badgetext" x="24" y="${base}" text-anchor="middle">${row.n}</text>`;
    rows += `<text class="its01-dg-title" x="44" y="${base}">${esc(row.label)}</text>`;
    let ty = wide ? base : base + g.lh;
    value.forEach((line) => { rows += `<text class="its01-dg-text" x="${valueX}" y="${ty}">${esc(line)}</text>`; ty += g.lh; });
    under.forEach((line) => { rows += `<text class="its01-dg-sub" x="${valueX}" y="${ty}">${esc(line)}</text>`; ty += g.lh; });
    y = ty + 2;
  });
  const mockH = y;
  let body = `<rect class="its01-dg-box" x="0" y="0" width="${width}" height="${mockH}" rx="10"/>`;
  body += `<text class="its01-dg-label" x="14" y="26">${esc(d.header)}</text>${rows}`;
  const footY = mockH + 16;
  const footH = its09BoxHeight(d.footer, width, g);
  body += its09Box(d.footer, 0, footY, width, footH, g);
  return its09Svg('email', layout, width, footY + footH + 4, body);
}

/* Diagram 3: signs an account is in someone else's hands. */
function its09AccountSvg(layout) {
  const d = ITS09_DIAGRAMS.account;
  const g = ITS09_DG[layout];
  const id = `its09-dg-account-${layout}-arrow`;
  let body = its09Markers(id);

  if (layout === 'wide') {
    const width = 768, top = 4, w = 240, step = 264;
    const h = Math.max(...d.cards.map((c) => its09BoxHeight(c, w, g)));
    d.cards.forEach((c, i) => { body += its09Box(c, i * step, top, w, h, g); });
    const barY = top + h + 16;
    d.cards.forEach((c, i) => { body += its09Line(i * step + w / 2, top + h, i * step + w / 2, barY); });
    body += its09Line(w / 2, barY, 2 * step + w / 2, barY);
    const rW = 560, rX = (width - rW) / 2;
    const rH = its09BoxHeight(d.result, rW, g);
    body += its09Arrow(width / 2, barY, width / 2, barY + 26, id);
    body += its09Box(d.result, rX, barY + 28, rW, rH, g);
    return its09Svg('account', layout, width, barY + 28 + rH + 4, body);
  }

  const width = 320, x = 10, w = 300, cx = 160;
  let y = 4;
  d.cards.forEach((c) => {
    const h = its09BoxHeight(c, w, g);
    body += its09Box(c, x, y, w, h, g);
    y += h + 10;
  });
  body += its09Arrow(cx, y - 8, cx, y + 16, id);
  y += 18;
  const rH = its09BoxHeight(d.result, w, g);
  body += its09Box(d.result, x, y, w, rH, g);
  return its09Svg('account', layout, width, y + rH + 4, body);
}

/* Diagram 4: the first five minutes, top to bottom. The red strip sits at step 3. */
function its09FirstSvg(layout) {
  const d = ITS09_DIAGRAMS.first;
  const g = ITS09_DG[layout];
  const id = `its09-dg-first-${layout}-arrow`;
  let body = its09Markers(id);
  const gap = 26;

  if (layout === 'wide') {
    const width = 768, w = 430, stripX = 478, stripW = 290;
    let y = 4;
    let stripY = 0;
    d.steps.forEach((b, i) => {
      const h = its09BoxHeight(b, w, g);
      body += its09Box(b, 0, y, w, h, g);
      if (i === 2) {
        const stripH = its09BoxHeight(d.strip, stripW, g);
        const mid = y + h / 2;
        stripY = mid - stripH / 2;
        body += its09Line(w, mid, stripX, mid) + its09Box(d.strip, stripX, stripY, stripW, stripH, g);
      }
      y += h;
      if (i < d.steps.length - 1) {
        body += its09Arrow(w / 2, y + 2, w / 2, y + gap - 2, id);
        y += gap;
      }
    });
    return its09Svg('first', layout, width, y + 4, body);
  }

  const width = 320, x = 10, w = 300, cx = 160;
  let y = 4;
  d.steps.forEach((b, i) => {
    const h = its09BoxHeight(b, w, g);
    body += its09Box(b, x, y, w, h, g);
    y += h;
    if (i === 2) {
      body += its09Line(cx, y, cx, y + 10);
      y += 10;
      const sH = its09BoxHeight(d.strip, w, g);
      body += its09Box(d.strip, x, y, w, sH, g);
      y += sH;
    }
    if (i < d.steps.length - 1) {
      body += its09Arrow(cx, y + 2, cx, y + gap - 2, id);
      y += gap;
    }
  });
  return its09Svg('first', layout, width, y + 4, body);
}

/* Diagram 5: the Tier 1 side of a major incident. */
function its09MajorSvg(layout) {
  const d = ITS09_DIAGRAMS.major;
  const g = ITS09_DG[layout];
  const id = `its09-dg-major-${layout}-arrow`;
  let body = its09Markers(id);

  if (layout === 'wide') {
    const width = 768, top = 4, parentW = 250, outX = 330, outW = 438, gap = 14;
    const childH = its09BoxHeight({ title: 'Child 1' }, 96, g);
    const heights = d.outs.map((b) => its09BoxHeight(b, outW, g));
    const total = heights.reduce((a, b) => a + b, 0) + gap * (d.outs.length - 1);
    const parentH = its09BoxHeight(d.parent, parentW, g);
    const parentY = top + (total - parentH) / 2;
    body += its09Box(d.parent, 0, parentY, parentW, parentH, g);
    let y = top;
    d.outs.forEach((b, i) => {
      body += its09Arrow(parentW + 2, parentY + parentH / 2, outX - 2, y + heights[i] / 2, id);
      body += its09Box(b, outX, y, outW, heights[i], g);
      y += heights[i] + gap;
    });
    // The five children hang from the parent on a bar.
    const cW = 96, cGap = 8;
    const barY = Math.max(top + total, parentY + parentH) + 24;
    const childY = barY + 16;
    const centres = d.children.map((_, i) => i * (cW + cGap) + cW / 2);
    body += its09Line(parentW / 2, parentY + parentH, parentW / 2, barY);
    body += its09Line(centres[0], barY, centres[centres.length - 1], barY);
    d.children.forEach((c, i) => {
      body += its09Line(centres[i], barY, centres[i], childY);
      body += its09Box({ title: c }, i * (cW + cGap), childY, cW, childH, g);
    });
    const endX = 560, endW = 208;
    const endH = Math.max(childH, its09BoxHeight(d.end, endW, g));
    const lastRight = (d.children.length - 1) * (cW + cGap) + cW;
    body += its09Arrow(lastRight + 2, childY + childH / 2, endX - 2, childY + childH / 2, id);
    body += its09Box(d.end, endX, childY, endW, endH, g);
    return its09Svg('major', layout, width, childY + Math.max(childH, endH) + 4, body);
  }

  const width = 320, x = 10, w = 300, trunkX = 16, bx = 40, bw = 270, cx = 160;
  const childH = its09BoxHeight({ title: 'Child 1' }, bw, g);
  let y = 4;
  const parentH = its09BoxHeight(d.parent, w, g);
  body += its09Box(d.parent, x, y, w, parentH, g);
  const parentBottom = y + parentH;
  y = parentBottom + 16;
  let lastMid = y;
  d.children.forEach((c) => {
    const mid = y + childH / 2;
    body += its09Line(trunkX, mid, bx, mid) + its09Box({ title: c }, bx, y, bw, childH, g);
    lastMid = mid;
    y += childH + 8;
  });
  body += its09Line(trunkX, parentBottom, trunkX, lastMid);
  y += 8;
  body += its09Label('Out of the parent:', x, y + 14, 'start', false, 30, g);
  y += g.llh + 12;
  const outsTop = y;
  let outsMid = y;
  d.outs.forEach((b) => {
    const h = its09BoxHeight(b, bw, g);
    const mid = y + h / 2;
    body += its09Arrow(trunkX, mid, bx - 2, mid, id) + its09Box(b, bx, y, bw, h, g);
    outsMid = mid;
    y += h + 12;
  });
  body += its09Line(trunkX, outsTop, trunkX, outsMid);
  body += its09Arrow(cx, y - 10, cx, y + 14, id);
  y += 16;
  const endH = its09BoxHeight(d.end, w, g);
  body += its09Box(d.end, x, y, w, endH, g);
  return its09Svg('major', layout, width, y + endH + 4, body);
}

const ITS09_DIAGRAM_DRAW = { desk: its09DeskSvg, email: its09EmailSvg, account: its09AccountSvg, first: its09FirstSvg, major: its09MajorSvg };

/* ------------------------------------------------------- Knowledge Checks */

/* Steps 11.11 to 11.14, four screens of their own (drawn by the engine). The
 * student answers every question with no right/wrong feedback, submits, then
 * sees every result at once: a right answer shows its why line, a wrong answer
 * its ifWrong line, which never names or hints at the right answer. ifWrong
 * has null on the right answer. Choices and questions are shuffled by the
 * engine, so no line refers to a choice by its place.
 *   - security: eight questions on the five lessons. Complete at 6 of 8.
 *   - escalation: five questions on the first response and the major
 *     incident. Complete at 4 of 5.
 *   - ITS09_APLUS_MEASURES and ITS09_APLUS_THREATS (2026-12-30): twelve A+
 *     questions each, four choices. Complete at 9 of 12. */
const ITS09_CHECKS = {
  security: {
    title: 'Knowledge Check: Security',
    intro: 'Eight questions on this module’s lessons: a code on a letter, suspicious email, tailgating, payment fraud by email, working from your everyday account, passwords, a found USB drive and a printout left on a printer. It is a program check. It’s complete when 6 of your answers are right. Retake it as often as you like.',
    questions: [
      { q: 'A letter taped by the office door has a square code and says to scan it today to keep a lunch discount. A colleague asks you about it. What do you advise?',
        choices: ['Leave it unscanned, check on a number you look up, and report it', 'Scan it once to see what kind of page opens before you decide', 'Throw the letter away and tell people there is nothing to worry about', 'Scan it with a personal phone so that no company device is touched'], answer: 0,
        why: 'A code on a letter or poster is phishing in another form. Don’t scan it, check through a number you look up yourself, and report it (Table 1 in Lesson 11.2).',
        ifWrong: [null, 'Opening the page is the step the sender wants, and looking does not make it safe.', 'Throwing away one copy does nothing for anyone who has already scanned it.', 'A personal phone can be fooled just as easily, and so can its owner.'] },
      { q: 'An email from “IT Service Desk” shows `spf=fail` and `dmarc=fail` and its link previews to an unfamiliar domain. What’s the right action?',
        choices: ['Click the link to see what the page asks for', 'Report phishing, keep the message, and hand it to the SOC', 'Delete it', 'Forward it to colleagues as a warning'], answer: 1,
        why: 'It failed Northstar’s own sender checks and the link isn’t ours. Reporting keeps the evidence and lets the SOC pull it from every inbox (Lesson 11.2, KB-0112).',
        ifWrong: ['Never open a suspicious link, even to check.', null, 'Deleting it protects nobody else who got the same message.', 'Forwarding spreads it.'] },
      { q: 'Someone without a badge follows an employee through a secure door. What is this called?',
        choices: ['Shoulder surfing', 'Tailgating', 'Pretexting', 'Spoofing'], answer: 1,
        why: 'Following a badge holder through a door is tailgating (Table 1 in Lesson 11.2).',
        ifWrong: ['Shoulder surfing is watching someone type.', null, 'Pretexting is a made-up story.', 'Spoofing is faking a sender or an address.'] },
      { q: 'Finance gets an email from a supplier’s usual address: “We’ve changed banks. Please pay today’s invoice to this new account.” What should happen?',
        choices: ['Pay it, so the supplier isn’t kept waiting', 'Reply to the email to confirm', 'Finance holds the payment and confirms by phone on the number already on file, and you report it to the SOC', 'Update the bank details and pay next week'], answer: 2,
        why: 'A bank-detail change by email is the classic business email compromise. Confirm on a number you already had, never one from the email (Lesson 11.2).',
        ifWrong: ['Paying it pays the attacker.', 'A reply goes to whoever controls that mailbox, which may be the attacker.', null, 'Changing the details and paying later still pays the attacker.'] },
      { q: 'A suspicious message a user reported with Report phishing is waiting for you. Before you look at it, what do you check?',
        choices: ['That you’re signed in with your admin account, so you can see everything', 'That you’re in your everyday account, and that you open it only in the mail inspector', 'That the attachment opens', 'That it also reached your personal email'], answer: 1,
        why: 'If something in the message does run, it runs with your account’s rights. An everyday account has far fewer (Lesson 11.3, `whoami /groups`).',
        ifWrong: ['This gives anything in the message admin rights.', null, 'Never open a suspicious attachment.', 'Never move company mail outside the company.'] },
      { q: 'On the phone a user says, “Here’s my password, you can just sign in and fix it.” What do you do?',
        choices: ['Write it down for later', 'Stop them, explain you’ll never need it, and use the reset or remote-support flow if one is needed', 'Use it once, then tell them to change it', 'Ask them to email it instead'], answer: 1,
        why: 'Northstar staff never hear, type, read or store anyone’s password (Table 3 in Lesson 11.3).',
        ifWrong: ['Writing it down puts a password where someone else can find it.', null, 'Using it, even once, puts a password where someone else can find it.', 'Email puts a password where someone else can find it.'] },
      { q: 'A colleague finds a USB drive in the parking lot labeled “Salaries – CONFIDENTIAL”. What’s right?',
        choices: ['Plug it into a spare PC to see whose it is', 'Hand it to reception’s lost property', 'Don’t plug it in anywhere; put it in an envelope with where and when it was found, and give it to the SOC', 'Throw it away'], answer: 2,
        why: 'Dropped drives with tempting labels are a known way to get malware inside. The SOC examines it safely (Lesson 11.1; Table 5 in Lesson 11.4).',
        ifWrong: ['This is exactly what the attacker wants.', 'Lost property is for ordinary belongings. Nobody there is looking for a trap.', null, 'Throwing it away tells nobody that someone may be targeting Northstar.'] },
      { q: 'Yusra sends a customer list to the shared printer down the hall and is then pulled into a long meeting. What should she have done?',
        choices: ['Left the pages face down on the printer until the meeting was over', 'Sent the list to her personal email so that she could print it at home', 'Collected the pages right away so that nothing sat on the printer', 'Printed a second copy in case somebody moved the first one by mistake'], answer: 2,
        why: 'Keep a clean desk: no printouts left on the printer, because attackers and visitors read what’s left out (Table 8 in Lesson 11.1).',
        ifWrong: ['Anyone passing can turn a page over.', 'Company data does not belong in personal mail or on a home printer.', null, 'A second copy is one more thing for a stranger to read or take.'] },
    ],
  },
  escalation: {
    title: 'Knowledge Check: Escalation',
    intro: 'Five questions on the first response to a security incident and on running a major incident: a ransom note, a stolen phone, many tickets with one symptom, updates on time and what a problem record is for. It is a program check. It’s complete when 4 of your answers are right. Retake it as often as you like.',
    questions: [
      { q: 'A user reports a ransom note on screen and renamed files. What does Tier 1 do first?',
        choices: ['Pay the ransom to get the files back', 'Run a full antivirus scan', 'Disconnect the PC from the network, leave it powered on, and escalate to Security Operations now (KB-0050)', 'Reinstall Windows'], answer: 2,
        why: 'A ransom note is one of KB-0050’s signs: cut the network so it can’t spread, keep the power on so memory keeps its evidence, and hand it to the SOC (Lesson 11.4, KB-0050).',
        ifWrong: ['Payment is never Tier 1’s decision.', 'A scan changes files on the PC and can destroy clues about what happened.', null, 'Reinstalling wipes the clues about how this got in.'] },
      { q: 'A salesperson’s company phone was stolen an hour ago. After you verify him, what’s Tier 1’s first action?',
        choices: ['Wait a day in case it turns up', 'Lock it in Intune and hand the ticket to the SOC', 'Wipe it straight away', 'Order a replacement'], answer: 1,
        why: 'A lock is quick and reversible and protects the company now. A wipe can’t be undone, so the SOC or his manager decides it (KB-0099).',
        ifWrong: ['Waiting gives the thief time.', null, 'This isn’t Tier 1’s decision.', 'A replacement comes later and doesn’t protect anything.'] },
      { q: 'Six people on one floor report “no network” within eight minutes. What do you do first?',
        choices: ['Work each ticket, oldest first', 'Make the first one the parent, link the others as children, propose a major incident and call the Service Desk lead', 'Restart the floor’s switch', 'Ask each person to restart their PC'], answer: 1,
        why: 'Many people, one place, one time means one shared cause. One parent carries the escalation and every update (Table 6 in Lesson 11.5).',
        ifWrong: ['With this approach, nobody sees the size of the outage in the first half hour.', null, 'Shared equipment is Network Operations’.', 'Restarts cost each person time and tell you nothing about why the network went away.'] },
      { q: 'Thirty minutes after your last update on a major incident, nothing has changed. What do you do?',
        choices: ['Wait until it’s fixed, then update', 'Post an update on the parent: still being worked, the workaround, and the next update time', 'Email each person separately', 'Close the child tickets'], answer: 1,
        why: 'Updates on time, even with no news, stop people calling and keep trust (Lesson 11.5). The customer note on the parent reaches every child.',
        ifWrong: ['Silence makes people call.', null, 'Separate emails take a long time and leave no update on the ticket.', 'The children close when the parent is resolved.'] },
      { q: 'Floor 4’s network is back after a UPS ran out. What is the problem record for?',
        choices: ['Restoring service', 'Finding out why it happened so it doesn’t happen again', 'Charging the floor for the outage', 'Closing the children'], answer: 1,
        why: 'The incident restores service; the problem finds the cause (here, why a UPS lasted only 26 minutes) (Lesson 11.5).',
        ifWrong: ['Restoring service is the incident’s job, already done.', null, 'That isn’t a Service Desk record.', 'The children close when the parent is resolved.'] },
    ],
  },
};

// Each row: question, right choice, its why line, then three [wrong choice,
// if-wrong line]. The engine shuffles the questions and the choices.
const its09Aplus = (title, rows) => ({
  title,
  questions: rows.map(([q, right, why, ...wrong]) => ({
    q, choices: [right, ...wrong.map(([choice]) => choice)], answer: 0, why, ifWrong: [null, ...wrong.map(([, line]) => line)],
  })),
});

const ITS09_APLUS_MEASURES = its09Aplus('A+ Check: Security Measures', [
  ['A bank’s branch has a small room at the entrance. The inner door opens only after the outer door closes and a guard checks the visitor. What is this room called?',
    'Access control vestibule', 'Two doors, one at a time, stop tailgating.',
    ['Badge reader', 'That is the device on the wall that reads a card.'],
    ['Magnetometer', 'That finds metal.'],
    ['Server rack', 'That holds equipment, not visitors.']],
  ['A company wants to know when somebody walks through its warehouse at night. Which measure is designed to notice that?',
    'Motion sensors', 'They detect movement and can set off an alarm.',
    ['Bollards', 'They stop vehicles.'],
    ['Equipment locks', 'They hold a device in place.'],
    ['Smart cards', 'They open doors for people who carry them.']],
  ['A consultant works in hotel lobbies and must leave her laptop on the table for a minute. Which measure protects it best against theft?',
    'An equipment lock with a cable', 'It ties the laptop to something heavy.',
    ['A privacy screen', 'It blocks the view, not a thief.'],
    ['A retina scanner', 'It checks a person’s eye.'],
    ['Single sign-on', 'It opens apps with one sign-in.']],
  ['An employee’s phone opens the office doors. The phone is stolen. Which advantage does this kind of key have over a metal one?',
    'It can be switched off remotely', 'A metal key keeps working until the lock is changed.',
    ['It can never be stolen', 'It has just been stolen.'],
    ['It needs no battery', 'A phone does.'],
    ['It works on every door in the city', 'It opens only the doors it was set up for.']],
  ['A secure lab wants a scanner that reads the whole hand, not one finger. Which one is it?',
    'A palm print scanner', 'It reads the lines and ridges of the palm.',
    ['A fingerprint scanner', 'It reads a single fingertip.'],
    ['Facial recognition technology', 'It measures a face.'],
    ['Voice recognition technology', 'It measures how a person sounds.']],
  ['Which pair is true multifactor authentication?',
    'A password and a hardware token', 'One you know, and one you have.',
    ['A password and a PIN', 'Both are things you know.'],
    ['A fingerprint and a face scan', 'Both are things you are.'],
    ['A key fob and a smart card', 'Both are things you have.']],
  ['A user has no smartphone and cannot get text messages at her desk. She still needs a second proof. Which method can use her desk phone?',
    'A voice call', 'An automated call reads the code to her.',
    ['Short message service', 'She cannot get texts there.'],
    ['An authenticator application', 'It needs a smartphone.'],
    ['A mobile digital key', 'It opens doors, and it needs a phone.']],
  ['Which of these holds a record of every user, computer and group, so that many systems can look a person up in one place?',
    'Directory services', 'Active Directory is Northstar’s.',
    ['DLP', 'It stops private data from leaving.'],
    ['MDM', 'It manages phones and laptops.'],
    ['ACL', 'It lists who is allowed or refused on one thing.']],
  ['A new employee’s laptop is on the office network, but each app still checks the user and the device before it opens. Which model is the company using?',
    'Zero Trust', 'Being inside the network earns no trust.',
    ['Single sign-on', 'That is one sign-in for many apps.'],
    ['Just-in-time access', 'That limits how long rights last.'],
    ['Directory services', 'They store the accounts.']],
  ['Ten administrators share one powerful account, and nobody can tell who used it on Friday. Which solution is made for this problem?',
    'Privileged access management', 'It controls and records each use of a powerful account.',
    ['A second shared password', 'Then two secrets are shared.'],
    ['Video surveillance', 'A camera does not show what happened inside an account.'],
    ['Short message service codes', 'They prove a sign-in. They do not manage shared accounts.']],
  ['A payroll file must open for three people and be refused to everyone else. What on the file holds those rules?',
    'An access control list', 'It says who is allowed and who is refused.',
    ['A hardware token', 'It proves who a person is.'],
    ['An alarm system', 'It warns about a break-in.'],
    ['A time-based one-time password', 'It is a code that changes.']],
  ['A salesperson tries to upload a customer list to a personal cloud drive. A message says the action is blocked by policy. Which system most likely blocked it?',
    'Data loss prevention', 'It stops private data from leaving the company.',
    ['Identity and access management', 'It decides who may sign in and to what.'],
    ['Single sign-on', 'It opens many apps with one sign-in.'],
    ['A badge reader', 'It controls a door.']],
]);

const ITS09_APLUS_THREATS = its09Aplus('A+ Check: Threats, Evidence and Disposal', [
  ['A poster in the break room says “Scan here for your free gift card.” The page it opens asks for a work password. What kind of attack is this?',
    'QR code phishing', 'The code hides where the link really goes.',
    ['Vishing', 'That uses a voice call.'],
    ['Shoulder surfing', 'That is watching someone type.'],
    ['SQL injection', 'That attacks a website’s database.']],
  ['The SOC finds an attacker’s tool that tries one account with “aaaa”, “aaab”, “aaac” and so on, thousands of times. Which attack is this?',
    'Brute-force', 'It tries every combination in order.',
    ['Dictionary', 'That uses a list of likely words.'],
    ['Whaling', 'That targets an executive with a message.'],
    ['Evil twin', 'That is a fake Wi-Fi network.']],
  ['On café Wi-Fi, an attacker secretly passes messages between a user and her bank and changes them on the way. Which term describes the attacker’s place in the middle?',
    'On-path attack', 'The attacker sits between the two sides.',
    ['Insider threat', 'The attacker does not work for the bank.'],
    ['Dumpster diving', 'Nobody searched any trash.'],
    ['Denial of service', 'The service still works.']],
  ['A forum is safe, but one visitor’s post contains hidden code. Everyone who opens the post has it run in their browser. Which attack is it?',
    'Cross-site scripting', 'The script runs in each visitor’s browser.',
    ['SQL injection', 'That makes a database obey commands.'],
    ['Spoofing', 'That fakes who is sending.'],
    ['Tailgating', 'That happens at a door.']],
  ['Hundreds of companies are infected on the same day after they install a normal update from the same accounting software. What happened?',
    'A supply chain attack', 'The software’s maker was attacked first.',
    ['Each company had an insider', 'One shared cause explains all of them.'],
    ['A dictionary attack', 'No passwords were guessed.'],
    ['A distributed denial of service', 'Nothing was flooded.']],
  ['An employee reads company email on her own phone. The company cannot install its updates or see its settings. Which vulnerability is this?',
    'Bring your own device', 'The company has little control over a personal phone.',
    ['End of life', 'Nothing says the maker stopped sending fixes.'],
    ['Unpatched system', 'Nothing says that updates are missing.'],
    ['Cross-site scripting', 'That is an attack on a web page, not a weak spot in a device.']],
  ['A laptop is kept as evidence. It moves from a technician to a manager to a lawyer. What must be written down at each move?',
    'Who gave it, who received it, and when', 'That keeps the chain of custody whole.',
    ['The laptop’s price', 'Its value does not prove who held it.'],
    ['Each person’s password', 'Nobody records passwords.'],
    ['Only the name of the last person who has it', 'Then every earlier step is a gap.']],
  ['An expert has already captured a running PC’s memory. Which evidence comes next?',
    'Temporary files and the page file', 'They are lost at a restart or when Windows needs the space.',
    ['The documents on the drive', 'They last until the PC is used for a long time.'],
    ['Last month’s backup', 'It is kept on another system and will last.'],
    ['A printed visitor log', 'Paper does not fade in an hour.']],
  ['A technician repairing a PC finds files that may be illegal. She has stopped work and touched nothing else. What does she do next?',
    'Reports it to her manager and the security team, and writes down what she saw', 'They decide what happens next.',
    ['Deletes the files at once, so the company is protected from them','That destroys evidence.'],
    ['Asks the user to explain them', 'That can warn someone and start a conflict.'],
    ['Copies them to her own USB drive to show the manager later','That spreads the files and breaks the record.']],
  ['A locked bin holds a mix of hard disk drives and SSDs. All of them must be destroyed by one method. Which one works on both kinds?',
    'Shredding into small pieces', 'It breaks the disks and the chips.',
    ['Degaussing', 'A magnet does nothing to an SSD.'],
    ['Standard formatting', 'That makes a new file list. It destroys nothing.'],
    ['Drilling one hole through each drive','A hole can miss an SSD’s chips.']],
  ['Which drive can a degausser make unreadable?',
    'A 3.5-inch hard disk drive', 'It stores data magnetically.',
    ['An M.2 solid-state drive','It stores data in chips.'],
    ['A USB flash drive', 'It stores data in chips.'],
    ['An SD card', 'It stores data in chips.']],
  ['A clinic is replacing 40 PCs that held patient records. What decides how those records must be destroyed, whatever the clinic would prefer?',
    'Regulatory requirements', 'Laws on private data set the rules, and the company follows them.',
    ['The recycler’s price list', 'Cost does not change the law.'],
    ['The age of the PCs', 'Old drives can still be read.'],
    ['The size of the drives', 'The rules follow the data, not the drive.']],
]);

/* ------------------------------------------------------------- Objective */

// The page objective, shown in the header card.
const ITS09_OBJECTIVE = 'By the end of this module you can recognize and report a phishing email, a social-engineering attempt, or a business email compromise without opening or deleting anything, and read the signs that an account is no longer only the owner’s. You can run the first five minutes of a security incident: stop, keep the evidence, contain only as KB-0050 says, do a warm handoff to the Security team, and tell the user. You can run the Service Desk side of a major incident: link the children to a parent, use Propose major incident, post an update every 30 minutes, resolve the parent, and raise a problem. A+ Core 2: 2.1 Security measures · 2.5 Social engineering, threats and vulnerabilities · 2.9 Data destruction and disposal · 4.6 Incident response (part).';

/* ----------------------------------------------------------- Page state */

// Saved to the student's account (module_progress.case_state): each check's
// "complete" and its time, an A+ Check's own picks (so a reload shows them
// again), and whether the walkthrough was started. Never a score.
const ITS09_STATE_ID = 'its09-page-v1';
// Students see the guided lab as Lab 11.15 and the practice tickets as Lab 11.16
// (their step numbers on Module Home); the keys are older than that numbering
// and never change. Lab 11.15 is Practice It and keeps its course_module_labs
// row, so its walkthrough record saves. The practice tickets lab has its own
// lab key, and so has the Prove It.
const ITS09_LAB1_KEY = 'lab-its-09-security-incidents';
const ITS09_PRACTICE_KEY = 'lab-its-09-practice-tickets';
const ITS09_PROVE_KEY = 'lab-its-09-prove-it';
const ITS09_COACH_ID = 'hd-m09';
const ITS09_LAB1_START = 'Start Lab 11.15 walkthrough';

const ITS09_DEFAULT_STATE = {
  consoleStarted: false, consoleCompleted: false,
  securityCheckCompleted: false, securityCheckCompletedAt: null,
  escalationCheckCompleted: false, escalationCheckCompletedAt: null,
  aplusMeasuresCheckCompleted: false, aplusMeasuresCheckCompletedAt: null, aplusMeasuresCheckPicks: null,
  aplusThreatsCheckCompleted: false, aplusThreatsCheckCompletedAt: null, aplusThreatsCheckPicks: null,
};

let its09State = null;

// Called by the engine on every draw (HdeskLearn: its page memory and the
// checks' confirmed state follow the student signed in). options.onResult
// hears a resend of this browser's unconfirmed save (LabRuntime.loadCaseState).
function its09Load(user, options) {
  its09State = LabRuntime.loadCaseState(ITS09_STATE_ID, 'its-09', user, ITS09_DEFAULT_STATE, options);
  // The simulator's popup message is the only way a walkthrough is recorded;
  // a return by link only shows that it wasn't (see itsNoteCoachReturn).
  itsNoteCoachReturn(user, ITS09_COACH_ID, [ITS09_LAB1_KEY]);
  if (typeof markModuleContentOpened === 'function') markModuleContentOpened(user, 'it-support', 'its-09');
  return its09State;
}

// With onResult, the caller hears whether the account saved it (the engine's check save).
function its09Save(onResult) {
  const user = its09Learn.user;
  if (user && its09State) LabRuntime.saveCaseState(ITS09_STATE_ID, 'its-09', user, its09State, onResult ? { onResult } : {});
}

// A check is done when a submitted result is 70% or more (6 of 8, 4 of 5,
// 9 of 12): only then is its completion saved to the account. Not graded: no
// lab attempt, no score saved. A lower retake saves nothing, so a saved pass
// stays.
const ITS09_CHECK_PASS_TENTHS = 7;
// The saved completion fields for each check.
const ITS09_CHECK_SAVED = {
  security: ['securityCheckCompleted', 'securityCheckCompletedAt'],
  escalation: ['escalationCheckCompleted', 'escalationCheckCompletedAt'],
  measures: ['aplusMeasuresCheckCompleted', 'aplusMeasuresCheckCompletedAt', 'aplusMeasuresCheckPicks'],
  threats: ['aplusThreatsCheckCompleted', 'aplusThreatsCheckCompletedAt', 'aplusThreatsCheckPicks'],
};

/* ------------------------------------------------------------- Sections */

// Lab 11.15: the hd-m09 coach on three tickets (SEC-2135, SEC-2226 and
// HD-2232) in the IT Service Desk simulator (ui/helpdesk-coaches.js).
// Feedback only: no score.
function its09Lab1() {
  const user = its09Learn.user;
  const button = itsWalkthroughButton(user, [ITS09_LAB1_KEY]);
  return `<section class="its01-section its01-lab-section" id="its09-lab-11-1" aria-labelledby="its09-lab-11-1-title">
    <div class="its01-section-heading"><span>1</span><div><p class="its01-kicker">Practice It · coached</p><h2 id="its09-lab-11-1-title">${esc(itsLabTitle(ITS09_LAB1_KEY))}</h2></div></div>
    <p class="its01-instruction">In the IT Service Desk simulator you work three tickets from start to handoff. Part A is INC0010538: Grace Kim reports a phishing email that went to ten people, and nobody clicked. You read its headers and Authentication-Results, preview the link without opening it, press Report phishing, scope it with the message trace, check one recipient’s sign-in log and mailbox audit, read the alert reporting raised (SEC-405), and hand off to Security Operations (SOC) with KB-0050’s fields. Part B is INC0010539: a salesperson’s company phone was stolen. You lock it in Intune, leave Wipe to Security Operations under KB-0099, read the sign-in log since the theft, and hand off. Part C is INC0010546: a floor 4 major-incident drill. You propose a major incident, call the Service Desk lead, link the matching tickets to the parent, post 30-minute updates, resolve the parent, and raise a problem. In a security incident Tier 1 changes no account. A coach guides you through each step.</p>
    <p class="its01-instruction">The coach names the goal of each typed step; open Show me the command if you need it. Practice: not graded. Feedback only, no score.</p>
    <a class="itsw-evidence-button" data-its09-console-launch href="${esc(itsCoachLaunchHref(ITS09_COACH_ID, user))}" target="_blank" rel="opener">
      <i class="${button.icon}" aria-hidden="true"></i> ${{ redo: 'Redo the walkthrough', review: 'Review the walkthrough', start: ITS09_LAB1_START }[button.mode]}
    </a>
    ${itsWalkthroughNoticeHtml(user, ITS09_COACH_ID, [ITS09_LAB1_KEY], ITS09_LAB1_START)}
    ${itsLabStatusHtml(user, ITS09_LAB1_KEY, { label: 'Lab 11.15', prefix: 'its01', pendingText: 'Complete the guided walkthrough in the simulator to finish this lab.' })}
    ${itsRedoNoticeHtml(user, [{ key: ITS09_LAB1_KEY, action: 'Run the walkthrough again to resubmit this lab.' }])}
  </section>`;
}

// Lab 11.16, the module's seven unguided tickets, not graded: the simulator
// opens just these tickets in their own saved shift (?practice=its-09,
// ui/helpdesk.js), with feedback but no score. Opened with an opener, so once
// all seven are done the simulator can report it (its09ReceivePracticeCompletion).
// parts=2 adds 11-F to 11-H and the after-action review on 11-D (HD_PARTS).
const its09PartsHref = (href) => href.replace('#', '&parts=2#');
function its09PracticeTicketsHref(user) {
  const student = typeof LabRuntime !== 'undefined' ? LabRuntime.anonymousStudentId(user) : '';
  return its09PartsHref(`${SIM_ORIGIN}?practice=its-09&student=${encodeURIComponent(student)}#/helpdesk/tickets`);
}
function its09PracticeTickets() {
  const user = its09Learn.user;
  return `<section class="its01-section its01-lab-section" id="its09-lab-11-2" aria-labelledby="its09-lab-11-2-title">
    <div class="its01-section-heading"><span>2</span><div><p class="its01-kicker">Practice It · on your own</p><h2 id="its09-lab-11-2-title">${esc(itsLabTitle(ITS09_PRACTICE_KEY))}</h2></div></div>
    <p class="its01-instruction">Seven tickets on your own in the IT Service Desk simulator, in one queue: 11-A, a USB drive found in the parking lot; 11-B, someone clicked a payroll phish and typed her password; 11-C, a tech-support scam with someone on a PC; 11-D, outside email bouncing company-wide (with its linked tickets); 11-F, a caller says a man from IT needed the code from her phone; 11-G, a little plug found on a keyboard cable; 11-H, someone bought gift cards because her manager emailed. Work each to its handoff, with “Check my work” feedback and no score.</p>
    <p class="its01-instruction">Practice: not graded. Finish all seven tickets: work each one to its handoff and give it your work note. After 11-D, answer the four short after-action questions and save them. Check my work shows what is still missing. The simulator then tells this page, and your account records that you completed Lab 11.16 and keeps your after-action answers, which your instructor can read.</p>
    <a class="itsw-evidence-button" data-its09-practice-launch href="${esc(its09PracticeTicketsHref(user))}" target="_blank" rel="opener">
      <i class="ri-play-list-line" aria-hidden="true"></i> Open the practice tickets
    </a>
    ${itsLabStatusHtml(user, ITS09_PRACTICE_KEY, { label: 'Lab 11.16', prefix: 'its01', pendingText: 'Finish all seven tickets and the after-action review: work each ticket to its handoff and give it your work note.' })}
  </section>`;
}

// A Prove It message changed the attempt: show it if this page is open.
function its09ProveChanged() {
  if (document.querySelector('.its09-shell')) its09Learn.rerender();
}

/* ------------------------------------------------------ Module 11 home */

/* Module Home's rows, in order (the engine draws the header card, path,
 * progress card and step groups; they replaced the left rail and the hero).
 * Ten lessons, then the two Knowledge Checks, the two A+ Checks and the labs.
 * The readings live in two filed lessons, but students see ten lessons. No row
 * shows minutes (no "about"): the filed minutes stay in the lessons and
 * portal/data.js. Lab numbers match their step: the guided lab is Lab 11.15 and
 * the practice tickets Lab 11.16 (their keys and element ids never change). */
const ITS09_STEPS = [
  { num: '11.1', section: 'learn', icon: 'ri-shield-user-line', reading: 1, target: 'its09-reading-1', short: 'Tier 1 Is a Control', title: 'Tier 1 Is a Security Control' },
  { num: '11.2', section: 'learn', icon: 'ri-mail-warning-line', reading: 2, target: 'its09-reading-2', short: 'Phishing and BEC', title: 'Social Engineering, Phishing, and Business Email Compromise' },
  { num: '11.3', section: 'learn', icon: 'ri-key-2-line', reading: 3, target: 'its09-reading-3', short: 'Credentials and MFA', title: 'Credentials, Least Privilege, MFA, and When an Account Isn’t Theirs Anymore' },
  { num: '11.4', section: 'learn', icon: 'ri-alarm-warning-line', reading: 4, target: 'its09-reading-4', short: 'First Five Minutes', title: 'Escalation: The First Five Minutes of a Security Incident' },
  { num: '11.5', section: 'learn', icon: 'ri-flashlight-line', reading: 5, target: 'its09-reading-5', short: 'Major Incidents', title: 'Major Incidents: The Tier 1 Job' },
  { num: '11.6', section: 'learn', icon: 'ri-door-lock-line', reading: 6, target: 'its09-reading-6', short: 'Physical Security', title: 'Physical Security: Doors, Badges and Biometrics' },
  { num: '11.7', section: 'learn', icon: 'ri-lock-password-line', reading: 7, target: 'its09-reading-7', short: 'Logical Security', title: 'Logical Security: Who Gets In, and to What' },
  { num: '11.8', section: 'learn', icon: 'ri-bug-line', reading: 8, target: 'its09-reading-8', short: 'Attacks and Weak Spots', title: 'Attacks and Weak Spots, Compared' },
  { num: '11.9', section: 'learn', icon: 'ri-archive-line', reading: 9, target: 'its09-reading-9', short: 'Evidence and Response', title: 'Evidence and Incident Response' },
  { num: '11.10', section: 'learn', icon: 'ri-delete-bin-line', reading: 10, target: 'its09-reading-10', short: 'Data Disposal', title: 'Destroying and Disposing of Data' },
  { num: '11.11', section: 'learn', icon: 'ri-question-line', check: 'security', target: 'its09-check-security', short: 'Knowledge Check', title: 'Knowledge Check: Security' },
  { num: '11.12', section: 'learn', icon: 'ri-question-line', check: 'escalation', target: 'its09-check-escalation', short: 'Knowledge Check', title: 'Knowledge Check: Escalation' },
  { num: '11.13', section: 'learn', icon: 'ri-question-line', check: 'measures', target: 'its09-check-measures', short: 'A+ Security', title: 'A+ Check: Security Measures' },
  { num: '11.14', section: 'learn', icon: 'ri-question-line', check: 'threats', target: 'its09-check-threats', short: 'A+ Threats', title: 'A+ Check: Threats, Evidence and Disposal' },
  { num: '11.15', section: 'practice', icon: 'ri-tools-line', labKey: ITS09_LAB1_KEY, target: 'its09-lab-11-1', short: 'Guided Lab', title: 'Guided Lab' },
  { num: '11.16', section: 'practice', icon: 'ri-tools-line', labKey: ITS09_PRACTICE_KEY, target: 'its09-lab-11-2', short: 'Practice Tickets', title: 'Practice Tickets' },
  { num: '11.17', section: 'prove', icon: 'ri-award-line', labKey: ITS09_PROVE_KEY, target: 'its09-prove-it', short: 'Assessment Lab', title: 'Assessment Lab' },
];
// The Prove It card's sentences before this page moved to the engine, word for word.
const ITS09_PROVE_SUMMARY = 'Work one new security ticket on your own in the IT Service Desk simulator: no coach, no hints, and no feedback before you submit. Set the ticket fields, talk to the user, do what is Tier 1’s to do, and write a key finding, a work note, and a reply. Your work in the simulator, including anything you type, is part of your evidence. Plan on about 20 minutes. Your instructor reviews your work.';

// Module Home and the screens are the engine's; below Home, Module 11's labs.
function viewItsModuleElevenPage(user, program) {
  return its09Learn.view(user, program, {
    after: () => `${its09Lab1()}
      ${its09PracticeTickets()}
      ${its09Learn.flashcards()}`,
  });
}

// The engine wires the page; Module 11 adds its Lab 11.15 launch.
function wireItsModuleElevenPage() {
  its09Learn.wire((event) => {
    const launch = event.target.closest('[data-its09-console-launch]');
    if (launch) {
      if (itsLaunchWalkthrough(event, launch, its09Learn.user, ITS09_COACH_ID)) {
        its09State.consoleStarted = true;
        its09Save();
      }
      itsRefreshWalkthroughNotice(its09Learn.user, ITS09_COACH_ID, [ITS09_LAB1_KEY], ITS09_LAB1_START);
    }
  });
}

/* ------------------------------------------- Lab 11.15 and Lab 11.16 saves */

// Lab 11.15's finished work, read from the cleaned snapshot (itsCleanCoachWork).
// Parts A and B (SEC-2135 and SEC-2226) end with the ticket handed to
// Security Operations, so each must be in the snapshot, not Resolved, and
// carry at least one note; a ticket nobody wrote on is not finished. Part C
// (HD-2232) is the major-incident parent and must be Resolved: its children
// resolve with it. The coach checks every step in order before it shows
// Finish; the saved work keeps no step list, so the page checks the end. An
// old tab could still send an early message.
const ITS09_LAB1_TICKETS = ['SEC-2135', 'SEC-2226', 'HD-2232'];
function its09Lab1Complete(work) {
  const tickets = work && Array.isArray(work.tickets) ? work.tickets : [];
  const [partA, partB, partC] = ITS09_LAB1_TICKETS.map((id) => tickets.find((entry) => entry.id === id));
  const handedOff = (ticket) => Boolean(ticket) && ticket.status !== 'Resolved' && Array.isArray(ticket.notes) && ticket.notes.length > 0;
  return handedOff(partA) && handedOff(partB) && Boolean(partC) && partC.status === 'Resolved';
}

async function its09ReceiveCoachCompletion(event) {
  if (!event.data || event.data.type !== 'mnt-coach-complete' || event.data.id !== ITS09_COACH_ID) return;
  if (event.origin !== new URL(SIM_ORIGIN).origin) return;
  const user = await currentUser();
  if (!user) { itsConfirmCoachReceipt(event, false); return; }
  const wrongStudent = itsCoachStudentMismatch(event, user);
  if (wrongStudent) { itsConfirmCoachReceipt(event, false, wrongStudent); return; }

  const work = itsCleanCoachWork(event.data.work);
  const coachKey = `${user.userId}|${ITS09_COACH_ID}`;
  if (!its09Lab1Complete(work)) {
    itsIncompleteWalkthroughs.add(coachKey);
    itsRefreshWalkthroughNotice(user, ITS09_COACH_ID, [ITS09_LAB1_KEY], ITS09_LAB1_START);
    itsConfirmCoachReceipt(event, false, 'incomplete');
    return;
  }
  itsIncompleteWalkthroughs.delete(coachKey);

  // Submit first: Lab 11.15 counts as complete only once the portal has its
  // attempt (saved now, or already waiting or approved).
  const received = await itsSubmitWalkthroughLabs(user, 'its-09', [ITS09_LAB1_KEY], work, ITS09_LAB1_TICKETS.slice());
  const stillSignedIn = await itsStillSignedIn(user);
  if (stillSignedIn) its09Learn.user = user;
  if (received) {
    const saved = LabRuntime.load(ITS09_STATE_ID, user, ITS09_DEFAULT_STATE);
    saved.consoleStarted = true;
    saved.consoleCompleted = true;
    LabRuntime.save(ITS09_STATE_ID, user, saved);
    if (stillSignedIn) its09State = saved;
    if (typeof markModuleLabComplete === 'function') markModuleLabComplete(user, 'it-support', 'its-09', ITS09_LAB1_KEY);
  }
  itsConfirmCoachReceipt(event, received);

  // Another student signed in meanwhile: their page is not redrawn or scrolled.
  if (!stillSignedIn || !document.querySelector('.its09-shell')) return;
  its09Learn.rerender();
  const section = document.getElementById('its09-lab-11-1');
  if (section) section.scrollIntoView({ block: 'start' });
}

// Lab 11.16's completion: the simulator's practice set says its seven parent
// tickets are done (ui/helpdesk.js hdPracticeReport; the set's `complete` and
// `done` rules in ui/helpdesk-data.js), with the after-action review written on
// 11-D. Saved once, as a lab attempt with no score: completion, its time, the
// ticket ids and the four after-action answers. Every message gets an answer,
// so the simulator can say whether it was saved.
const ITS09_PRACTICE_TICKETS = ['SEC-2227', 'SEC-2228', 'SEC-2231', 'HD-2239', 'SEC-2336', 'SEC-2337', 'SEC-2338'];
const ITS09_PRACTICE_LOCK_MS = 15000;
// The review's prompt ids and length cap, as the simulator has them
// (ui/helpdesk-data.js HD-2239 console.afterAction, HD_AFTER_ACTION_MAX).
const ITS09_AFTER_ACTION_TICKET = 'HD-2239';
const ITS09_AFTER_ACTION_PROMPTS = ['well', 'slowed', 'differently', 'change'];
const ITS09_AFTER_ACTION_MAX = 1200;
// The record to save, or null unless all four answers are there.
function its09AfterAction(sent) {
  const given = sent && sent.ticket === ITS09_AFTER_ACTION_TICKET && sent.answers;
  if (!given) return null;
  const answers = {};
  for (const id of ITS09_AFTER_ACTION_PROMPTS) {
    const value = typeof given[id] === 'string' ? given[id].trim().slice(0, ITS09_AFTER_ACTION_MAX) : '';
    if (!value) return null;
    answers[id] = value;
  }
  return { ticket: ITS09_AFTER_ACTION_TICKET, saved: true, answers };
}
function its09StorageGet(key) { try { return localStorage.getItem(key); } catch (_) { return null; } }
function its09StorageSet(key, value) { try { localStorage.setItem(key, value); } catch (_) { /* storage blocked: no lock */ } }
function its09StorageRemove(key) { try { localStorage.removeItem(key); } catch (_) { /* storage blocked */ } }

async function its09ReceivePracticeCompletion(event) {
  const data = event.data;
  if (!data || data.type !== 'mnt-practice-complete' || data.id !== 'its-09') return;
  if (event.origin !== new URL(SIM_ORIGIN).origin) return;
  const reply = (saved, reason) => {
    if (!event.source || typeof event.source.postMessage !== 'function') return;
    event.source.postMessage({ type: 'mnt-practice-received', id: 'its-09', nonce: data.nonce, saved: saved === true, ...(reason ? { reason } : {}) }, event.origin);
  };
  const user = await currentUser();
  if (!user) { reply(false, 'signed-out'); return; }
  const wrongStudent = itsCoachStudentMismatch(event, user);
  if (wrongStudent) { reply(false, wrongStudent); return; }
  const tickets = Array.isArray(data.tickets) ? data.tickets : [];
  const afterAction = its09AfterAction(data.afterAction);
  if (tickets.length !== ITS09_PRACTICE_TICKETS.length || !ITS09_PRACTICE_TICKETS.every((id) => tickets.includes(id)) || !afterAction) { reply(false, 'incomplete'); return; }
  // Already recorded (as loaded at sign-in, or saved on this page).
  if (itsLabSubmitted(user, ITS09_PRACTICE_KEY)) { reply(true); return; }
  if (itsLabSubmitting(user, ITS09_PRACTICE_KEY)) { reply(false, 'busy'); return; }
  // lab_attempts allows many rows per lab and this lab has no
  // course_module_labs row, so the database won't refuse a second record.
  // Another course page tab in this browser may be saving right now (the
  // lock), or may already have saved (the database read): either way, no
  // second record.
  const lock = `mnt.practice-save.${user.userId}.${ITS09_PRACTICE_KEY}`;
  const held = Number(its09StorageGet(lock)) || 0;
  if (Date.now() - held < ITS09_PRACTICE_LOCK_MS) { reply(false, 'busy'); return; }
  its09StorageSet(lock, String(Date.now()));
  let saved = false;
  try {
    const existing = await its09SavedPracticeAttempt(user);
    if (existing === null) { reply(false, 'save-failed'); return; }
    if (existing) {
      user.latestLabAttemptByKey = { ...(user.latestLabAttemptByKey || {}), [ITS09_PRACTICE_KEY]: existing };
      saved = true;
    } else {
      saved = await itsSubmitLabAttempt(user, 'its-09', ITS09_PRACTICE_KEY, {
        state: 'complete', result: { source: 'mnt-practice-complete', practiceSet: 'its-09', tickets: ITS09_PRACTICE_TICKETS.slice(), parts: ITS09_PRACTICE_TICKETS.slice(), afterAction },
      });
    }
  } finally {
    its09StorageRemove(lock);
  }
  if (saved && typeof markModuleLabComplete === 'function') markModuleLabComplete(user, 'it-support', 'its-09', ITS09_PRACTICE_KEY);
  reply(saved, saved ? '' : 'save-failed');
  // Another student signed in meanwhile: their page is not redrawn.
  if (!(await itsStillSignedIn(user))) return;
  its09Learn.user = user;
  if (document.querySelector('.its09-shell')) its09Learn.rerender();
}

// The student's saved Lab 11.16 record, read from the database: the attempt
// (in the shape latestLabAttemptByKey holds), false when there is none, or
// null when the read failed. A superseded or returned record doesn't count.
async function its09SavedPracticeAttempt(user) {
  if (typeof mntSupabase === 'undefined') return null;
  try {
    const { data, error } = await mntSupabase.from('lab_attempts')
      .select('completed_at, reviewed_at, redo_requested, superseded_at')
      .eq('user_id', user.userId).eq('lab_key', ITS09_PRACTICE_KEY)
      .not('completed_at', 'is', null)
      .order('completed_at', { ascending: false });
    if (error) { console.error('Lab 11.16 completion read failed', error); return null; }
    const row = Array.isArray(data) ? data.find((entry) => entry && !entry.superseded_at && entry.redo_requested !== true) : null;
    return row ? { completedAt: row.completed_at, reviewedAt: row.reviewed_at || null, redoRequested: row.redo_requested === true, supersededAt: row.superseded_at || null } : false;
  } catch (error) {
    console.error('Lab 11.16 completion read threw', error);
    return null;
  }
}

function its09OnMessage(event) {
  itsProveReceiveMessage(event, { moduleKey: 'its-09', labKey: ITS09_PROVE_KEY, onChange: its09ProveChanged });
  return Promise.all([its09ReceivePracticeCompletion(event), its09ReceiveCoachCompletion(event)]);
}

const its09Learn = HdeskLearn.register({
  moduleKey: 'its-09', moduleNumber: 11, program: 'it-support',
  keepPrefix: 'its09-player-',
  lessons: ITS09_LESSONS,
  player: ITS09_PLAYER,
  parts: ITS09_PARTS,
  diagrams: { data: ITS09_DIAGRAMS, draw: ITS09_DIAGRAM_DRAW, words: its09DiagramWords },
  flashcards: ITS09_CARDS,
  steps: ITS09_STEPS,
  objective: ITS09_OBJECTIVE,
  checks: {
    security: { data: ITS09_CHECKS.security, saved: ITS09_CHECK_SAVED.security, passTenths: ITS09_CHECK_PASS_TENTHS },
    escalation: { data: ITS09_CHECKS.escalation, saved: ITS09_CHECK_SAVED.escalation, passTenths: ITS09_CHECK_PASS_TENTHS },
    measures: { data: ITS09_APLUS_MEASURES, saved: ITS09_CHECK_SAVED.measures, passTenths: ITS09_CHECK_PASS_TENTHS },
    threats: { data: ITS09_APLUS_THREATS, saved: ITS09_CHECK_SAVED.threats, passTenths: ITS09_CHECK_PASS_TENTHS },
  },
  prove: { labKey: ITS09_PROVE_KEY, prepLabKey: ITS09_LAB1_KEY, prepLabName: 'Lab 11.15', summary: ITS09_PROVE_SUMMARY, nextModule: 12, pendingText: 'Press Submit in the simulator when you finish the ticket.' },
  state: { id: ITS09_STATE_ID, load: its09Load, save: its09Save, get: () => its09State },
});
// A saved "done" from elsewhere (itsReadingSet) redraws Module Home.
itsReadingsRegister('its-09', () => its09Learn.user, () => its09Learn.refreshHome());

registerModuleLab({
  program: 'it-support', moduleNumber: 11, moduleKey: 'its-09',
  view: viewItsModuleElevenPage, wire: wireItsModuleElevenPage, onMessage: its09OnMessage,
});
