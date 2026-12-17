/* Module 11 (key its-09) — IT Help Desk & Career Accelerator ('it-support').
 * Fictional org, tickets, and policy text; no real systems are involved.
 *
 * Its own course page, on Module 10's page pattern. This file holds the Learn
 * It content and the code that draws it:
 *   - Two filed lessons shown as five reading cards. Lesson 11.1 holds
 *     Readings 1 and 2 (its-09-lesson-01); Lesson 11.2 holds Readings 3, 4 and
 *     5 (its-09-lesson-02). The cards of one lesson share its minutes. Each
 *     reading has its tables and its diagram.
 *   - Two knowledge checks, both after Reading 5: the Security check (eight
 *     questions) and the Escalation check (five questions). Each has a "why"
 *     line for a right answer and an "if wrong" line for each wrong one. The
 *     choices are shuffled per student and per attempt.
 *   - Three lab cards: Lab 11.1 (the guided lab, coach hd-m09), Lab 11.2 (the
 *     practice tickets) and the Prove It.
 *
 * Block types (its09Blocks): h (sub-heading), h5 (a smaller heading under
 * it), p, ul, ol, note ({ title, text }), table ({ caption, head, rows }) and
 * diagram (a key of ITS09_DIAGRAMS). In p, ul, ol, table and check text,
 * **...** is emphasized and `...` is inline code.
 * bin/its-curriculum-check.js reads each filed lesson's title and minutes from
 * this file: the title must match portal/data.js, and the minutes are the
 * filed lesson minutes plus that lesson's share of the lab (the checker's
 * mapping). A lesson entry keeps its title and its minutes on one line, and
 * nothing else here may put a minutes value right after a title.
 */

const ITS09_LESSONS = [
  {
    id: 'its-09-lesson-01', number: '11.1',
    title: 'Recognizing Phishing & Social Engineering', minutes: 60,
    readings: [
      {
        number: 1, icon: 'ri-shield-user-line', heading: 'Tier 1 Is a Security Control', time: 'about 8 minutes',
        learn: [
          'Say why attackers call the help desk, and the three things they ask it for (diagram 1)',
          'Name the habits that stop a convincing story: verify, never handle passwords, no local admin, approvals for access',
          'Make the physical security habits at your desk and in the building (Table 8)',
          'Say what to do when you are not sure: escalate',
        ],
        blocks: [
          { h: 'Reading 1 · Tier 1 Is a Security Control' },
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
        ],
        comingUp: 'You’ll hand a suspicious email to Security Operations without opening or deleting it, in the guided lab (Lab 11.1, Part A).',
      },
      {
        number: 2, icon: 'ri-mail-warning-line', heading: 'Social Engineering, Phishing and Business Email Compromise', time: 'about 10 minutes',
        learn: [
          'Name the forms of social engineering and say what to do for each (Table 1)',
          'Find the tells in a message, and where to look for each (Table 2, diagram 2)',
          'Say why nobody pays or changes bank details because an email said so',
          'Report a suspicious message the right way: Report phishing, keep it, tell the SOC',
        ],
        blocks: [
          { h: 'Reading 2 · Social Engineering, Phishing and Business Email Compromise' },
          { diagram: 'email' },
          { p: 'Social engineering is tricking a person instead of a computer. Table 1 lists the forms you’ll meet. They all lean on the same levers:' },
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
          { p: '**Phishing** is the email form, and it’s getting harder to spot by eye. So don’t rely on how polished it looks; read the parts that are hard to fake (Table 2, Diagram 2):' },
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
            'It goes to **Security Operations (SOC)** (KB-0112).',
          ] },
        ],
        comingUp: 'You’ll read a phishing email’s headers, preview its link, report it and scope it, in the guided lab (Lab 11.1, Part A).',
      },
    ],
  },
  {
    id: 'its-09-lesson-02', number: '11.2',
    title: 'Credential Handling, Least Privilege & MFA Awareness', minutes: 60,
    readings: [
      {
        number: 3, icon: 'ri-key-2-line', heading: 'Credentials, Least Privilege, MFA, and When an Account Isn’t Theirs Any More', time: 'about 10 minutes',
        learn: [
          'Say what you never do with a password, and what to do instead (Table 3)',
          'Say why you open anything suspicious only from your everyday account',
          'Name the three signs that an account is no longer only the owner’s (diagram 3)',
          'Place a security ticket on the priority matrix (Table 7)',
        ],
        blocks: [
          { h: 'Reading 3 · Credentials, Least Privilege, MFA, and When an Account Isn’t Theirs Any More' },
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
          { p: '**Signs an account isn’t only theirs any more** (Diagram 3):' },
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
              ['11-E, the VPN down for remote staff', '1 (about 140 people)', '1', 'P1'],
            ],
          } },
        ],
        comingUp: 'You’ll read a sign-in log after a stolen phone, and place each ticket on the matrix, in the guided lab (Lab 11.1, Parts A and B).',
      },
      {
        number: 4, icon: 'ri-alarm-warning-line', heading: 'Escalation: The First Five Minutes of a Security Incident', time: 'about 10 minutes',
        learn: [
          'Run the first five minutes of a security incident in order (diagram 4)',
          'Put KB-0050’s eight fields into the Northstar work note (Table 4)',
          'Say what Tier 1 does, and never does, in each security situation (Table 5)',
          'Tell a tech-support scam from Northstar’s own remote support',
        ],
        blocks: [
          { h: 'Reading 4 · Escalation: The First Five Minutes of a Security Incident' },
          { diagram: 'first' },
          { p: 'Most security incidents are won or lost in the first few minutes, and most of the damage Tier 1 can do is by trying to fix them. So the first five minutes follow one order (Diagram 4):' },
          { ol: [
            '**Stop.** Don’t clean, delete, reset, reinstall or power off anything, and ask the user to stop too.',
            '**Keep the evidence.** The email stays in the mailbox, the PC stays as it is, a found drive goes in an envelope with where and when.',
            [
              '**Contain only as KB-0050 says.** If someone is on the PC right now, or there’s a ransom note: unplug the network cable, turn Wi-Fi off, and **leave the computer on**, because its memory holds evidence the SOC needs.',
              'If a company phone or laptop is lost or stolen: lock it (KB-0099).',
              'Nothing else until the SOC asks.',
            ],
            [
              '**Warm handoff to Security Operations (SOC)**, with the eight KB-0050 fields. They are your work note (Table 4):',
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
              ['A malware alert or a ransom note', 'P2 or P1', 'Stop; warm handoff now; disconnect from the network **only** if the SOC or KB-0050 says so; leave it powered on', 'Run a cleanup, delete files, reinstall, power off', 'SOC'],
              ['A stranger on the PC right now (tech-support scam)', 'P2 (P1 if it spreads)', 'End the call; unplug the cable and turn Wi-Fi off; leave it on; warm handoff', 'Keep the session going “to see”; power off', 'SOC'],
              ['A lost or stolen company phone or laptop', 'P2', 'Verify, then **Lock** (KB-0099); read the sign-in log since the loss; handoff', 'Wipe it (the SOC or the manager decides)', 'SOC'],
              ['A found USB drive', 'P3', 'Stop anyone plugging it in; bag it; where and when; handoff', 'Plug it in “to find the owner”', 'SOC'],
            ],
          } },
        ],
        comingUp: 'You’ll hand off with KB-0050’s fields in the guided lab (Lab 11.1, Parts A and B), and take more security tickets to their handoff in the practice tickets (Lab 11.2).',
      },
      {
        number: 5, icon: 'ri-flashlight-line', heading: 'Major Incidents: The Tier 1 Job', time: 'about 7 minutes',
        learn: [
          'Spot a major incident from its signs',
          'Run the Tier 1 steps: parent, children, evidence, owner, updates, close (Table 6, diagram 5)',
          'Post an update on the parent every 30 minutes, even with no change',
          'Say the difference between an incident and a problem',
        ],
        blocks: [
          { h: 'Reading 5 · Major Incidents: The Tier 1 Job' },
          { diagram: 'major' },
          { p: 'A **major incident** is a P1 with wide business impact: many people, a critical service or a whole site. Email down company-wide, a floor with no network, every remote worker locked out of the VPN.' },
          { p: 'The signs are **many tickets with the same symptom in a short time**, a monitoring alert, or a critical system down.' },
          { p: 'Tier 1 rarely fixes a major incident. Tier 1 **spots it early, organizes it and keeps people informed** (Table 6):' },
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
          { p: 'You’ll practice this on floor 4 in the guided lab and on two more outages in the practice tickets.' },
        ],
        comingUp: 'You’ll run a major incident on floor 4 in the guided lab (Lab 11.1, Part C) and on two more outages in the practice tickets (Lab 11.2).',
      },
    ],
  },
];

// The page shows one card per reading: five cards for the two filed lessons.
// Readings of one filed lesson share its id and its minutes, and say so. A
// card says "Lesson <number> · Reading <n>".
function its09ReadingList(readings) {
  const numbers = readings.map((reading) => reading.number);
  return numbers.length === 2 ? numbers.join(' and ') : `${numbers.slice(0, -1).join(', ')} and ${numbers[numbers.length - 1]}`;
}
function its09Cards() {
  return ITS09_LESSONS.flatMap((lesson) => lesson.readings.map((reading) => ({
    id: lesson.id, number: lesson.number, reading: reading.number, icon: reading.icon, heading: reading.heading,
    minutesText: `Reading time: ${reading.time} · ${lesson.readings.length > 1
      ? `Lessons ${its09ReadingList(lesson.readings.map((r) => ({ number: itsLessonNumber(11, r.number) })))} together: ${formatInstructionalMinutes(lesson.minutes)}`
      : `Lesson ${itsLessonNumber(11, lesson.readings[0].number)}: ${formatInstructionalMinutes(lesson.minutes)}`}`,
    learn: reading.learn, blocks: reading.blocks, comingUp: reading.comingUp,
  })));
}

/* ------------------------------------------------------------ Diagrams */

/* Each diagram is drawn as inline SVG from the data below: a wide layout and
 * a narrow (phone) one, switched by a container query in the stylesheet. The
 * look comes from the its01-dg-* classes and follows the page's theme
 * variables. */
const ITS09_DIAGRAMS = {
  desk: {
    title: 'Why attackers call the help desk',
    attacker: { title: 'An attacker', text: 'with a convincing story' },
    asks: ['a password reset', 'access to a folder', 'an MFA change'],
    desk: { title: 'The Service Desk', text: 'you, at Tier 1', hl: true },
    data: { title: 'The company’s data' },
    shield: { title: 'The shield', text: 'Verify (KB-0024) · Never handle passwords · Approvals for access' },
    caption: 'You are the control between a convincing story and the company’s data.',
  },
  email: {
    title: 'Read a message before you trust it',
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
    title: 'Signs an account is in someone else’s hands',
    cards: [
      { title: 'A prompt you didn’t start' },
      { title: 'A sign-in from somewhere unfamiliar' },
      { title: 'A new rule that moves or deletes mail' },
    ],
    result: { title: 'Deny · leave it in place · warm handoff to the SOC', hl: true },
  },
  first: {
    title: 'The first five minutes',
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
    title: 'Running the Tier 1 side of a major incident',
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
    return `From left to right. Five boxes, each with an arrow to the next: ${steps}. A red dashed box under the third step says: ${d.strip.title}.`;
  }
  return `${d.parent.title}: ${d.parent.text}, linked to five child boxes (${d.children.join(', ')}). Out of the parent: three arrows lead to${d.outs.map((o) => o.title).join('; ')}. At the end, a box: ${d.end.title}.`;
}

// Splits text into lines of at most max characters, at word breaks.
function its09Wrap(text, max) {
  const lines = [];
  let line = '';
  String(text).split(/\s+/).forEach((word) => {
    if (line && (line.length + 1 + word.length) > max) { lines.push(line); line = word; } else line = line ? `${line} ${word}` : word;
  });
  if (line) lines.push(line);
  return lines;
}

const ITS09_DG = { pad: 12, title: 15, text: 13, lh: 18, charW: 0.56 };

// One box's wrapped lines: [{ text, cls, dx, dy }], laid out for width w.
function its09BoxLines(box, w) {
  const inner = w - ITS09_DG.pad * 2;
  const titleMax = Math.max(8, Math.floor(inner / (ITS09_DG.title * ITS09_DG.charW)));
  const textMax = Math.max(8, Math.floor(inner / (ITS09_DG.text * ITS09_DG.charW)));
  const out = [];
  let dy = 0;
  const push = (text, cls) => { out.push({ text, cls, dx: 0, dy }); dy += ITS09_DG.lh; };
  its09Wrap(box.title || '', titleMax).forEach((text) => { if (text) push(text, 'its01-dg-title'); });
  if (box.sub) its09Wrap(box.sub, textMax).forEach((text) => push(text, 'its01-dg-sub'));
  (box.lines || []).forEach((item) => its09Wrap(item, textMax).forEach((text) => push(text, 'its01-dg-text')));
  if (box.text) its09Wrap(box.text, textMax).forEach((text) => push(text, 'its01-dg-text'));
  return out;
}
function its09BoxHeight(box, w) {
  const lines = its09BoxLines(box, w);
  const used = lines.length ? lines[lines.length - 1].dy + ITS09_DG.lh : 0;
  return ITS09_DG.pad * 2 + used + 4;
}
function its09Box(box, x, y, w, h) {
  // gone = a red dashed outline (a stop branch); hl = the highlighted box;
  // grey = a side note.
  const cls = box.gone ? ' its09-dg-gone' : (box.hl ? ' its01-dg-hl' : (box.grey ? ' its09-dg-grey' : ''));
  const text = its09BoxLines(box, w).map((line) => `<text class="${line.cls}" x="${x + ITS09_DG.pad + line.dx}" y="${y + ITS09_DG.pad + 14 + line.dy}">${esc(line.text)}</text>`).join('');
  return `<rect class="its01-dg-box${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="10"/>${text}`;
}
function its09Arrow(x1, y1, x2, y2, id) {
  return `<line class="its01-dg-line" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-end="url(#${id})"/>`;
}
// A plain line, no arrow head: it only joins two boxes.
function its09Line(x1, y1, x2, y2) {
  return `<line class="its01-dg-line" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
}
function its09Markers(id) {
  return `<defs><marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="its01-dg-head" d="M0,0 L10,5 L0,10 z"/></marker></defs>`;
}
function its09Svg(key, layout, width, height, body) {
  const d = ITS09_DIAGRAMS[key];
  return `<svg class="its01-dg-${layout}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(d.title)}" aria-describedby="its09-dg-${key}-desc" focusable="false">${body}</svg>`;
}
// A small label: anchor 'middle' centres it on x.
function its09Label(text, x, y, anchor) {
  return `<text class="its09-dg-label" x="${x}" y="${y}"${anchor ? ` text-anchor="${anchor}"` : ''}>${esc(text)}</text>`;
}

/* Diagram 1: why attackers call the help desk. */
function its09DeskSvg(layout) {
  const d = ITS09_DIAGRAMS.desk;
  const id = `its09-dg-desk-${layout}-arrow`;
  let body = its09Markers(id);

  if (layout === 'wide') {
    const width = 768, top = 4, boxW = 150, deskX = 330, dataX = 618, boxH = 130;
    body += its09Box(d.attacker, 0, top, boxW, boxH) + its09Box(d.desk, deskX, top, boxW, boxH) + its09Box(d.data, dataX, top, boxW, boxH);
    d.asks.forEach((ask, i) => {
      const y = top + 52 + i * 30;
      body += its09Arrow(boxW + 2, y, deskX - 2, y, id) + its09Label(ask, (boxW + deskX) / 2, y - 6, 'middle');
    });
    body += its09Arrow(deskX + boxW + 2, top + boxH / 2, dataX - 2, top + boxH / 2, id);
    const shieldW = 360, shieldX = deskX + boxW / 2 - shieldW / 2, shieldY = top + boxH + 24;
    const shieldH = its09BoxHeight(d.shield, shieldW);
    body += its09Line(deskX + boxW / 2, top + boxH, deskX + boxW / 2, shieldY);
    body += its09Box(d.shield, shieldX, shieldY, shieldW, shieldH);
    return its09Svg('desk', layout, width, shieldY + shieldH + 4, body);
  }

  const width = 320, x = 10, w = 300, cx = 160;
  let y = 4;
  const hA = its09BoxHeight(d.attacker, w);
  body += its09Box(d.attacker, x, y, w, hA);
  y += hA + 6;
  d.asks.forEach((ask) => {
    body += its09Arrow(40, y, 40, y + 22, id) + its09Label(ask, 56, y + 16);
    y += 26;
  });
  y += 4;
  const hD = its09BoxHeight(d.desk, w);
  body += its09Box(d.desk, x, y, w, hD);
  y += hD;
  body += its09Line(cx, y, cx, y + 12);
  y += 12;
  const hS = its09BoxHeight(d.shield, w);
  body += its09Box(d.shield, x, y, w, hS);
  y += hS;
  body += its09Arrow(cx, y + 2, cx, y + 24, id);
  y += 26;
  const hT = its09BoxHeight(d.data, w);
  body += its09Box(d.data, x, y, w, hT);
  return its09Svg('desk', layout, width, y + hT + 4, body);
}

/* Diagram 2: read a message before you trust it. A mock email whose rows
 * carry numbered badges, with the report bar under it. */
function its09EmailSvg(layout) {
  const d = ITS09_DIAGRAMS.email;
  const wide = layout === 'wide';
  const width = wide ? 768 : 320;
  const valueX = wide ? 270 : 44;
  const max = wide ? 56 : 34;
  const lh = ITS09_DG.lh;
  let rows = '';
  let y = 40;
  d.rows.forEach((row, i) => {
    if (i > 0) rows += `<line class="its09-dg-rule" x1="12" y1="${y - 8}" x2="${width - 12}" y2="${y - 8}"/>`;
    const value = its09Wrap(row.text, max);
    const under = its09Wrap(row.under, max);
    rows += `<circle class="its09-dg-badge" cx="24" cy="${y + 8}" r="11"/><text class="its09-dg-badgetext" x="24" y="${y + 13}" text-anchor="middle">${row.n}</text>`;
    rows += `<text class="its01-dg-title" x="44" y="${y + 13}">${esc(row.label)}</text>`;
    let ty = wide ? y + 13 : y + 13 + lh;
    value.forEach((line) => { rows += `<text class="its01-dg-text" x="${valueX}" y="${ty}">${esc(line)}</text>`; ty += lh; });
    under.forEach((line) => { rows += `<text class="its01-dg-sub" x="${valueX}" y="${ty}">${esc(line)}</text>`; ty += lh; });
    y = ty + 6;
  });
  const mockH = y;
  let body = `<rect class="its01-dg-box" x="0" y="0" width="${width}" height="${mockH}" rx="10"/>`;
  body += its09Label(d.header, 14, 24) + rows;
  const footY = mockH + 16;
  const footH = its09BoxHeight(d.footer, width);
  body += its09Box(d.footer, 0, footY, width, footH);
  return its09Svg('email', layout, width, footY + footH + 4, body);
}

/* Diagram 3: signs an account is in someone else's hands. */
function its09AccountSvg(layout) {
  const d = ITS09_DIAGRAMS.account;
  const id = `its09-dg-account-${layout}-arrow`;
  let body = its09Markers(id);

  if (layout === 'wide') {
    const width = 768, top = 4, w = 240, step = 264;
    const h = Math.max(...d.cards.map((c) => its09BoxHeight(c, w)));
    d.cards.forEach((c, i) => { body += its09Box(c, i * step, top, w, h); });
    const barY = top + h + 16;
    d.cards.forEach((c, i) => { body += its09Line(i * step + w / 2, top + h, i * step + w / 2, barY); });
    body += its09Line(w / 2, barY, 2 * step + w / 2, barY);
    const rW = 520, rX = (width - rW) / 2;
    const rH = its09BoxHeight(d.result, rW);
    body += its09Arrow(width / 2, barY, width / 2, barY + 26, id);
    body += its09Box(d.result, rX, barY + 28, rW, rH);
    return its09Svg('account', layout, width, barY + 28 + rH + 4, body);
  }

  const width = 320, x = 10, w = 300, cx = 160;
  let y = 4;
  d.cards.forEach((c) => {
    const h = its09BoxHeight(c, w);
    body += its09Box(c, x, y, w, h);
    y += h + 10;
  });
  body += its09Arrow(cx, y - 8, cx, y + 16, id);
  y += 18;
  const rH = its09BoxHeight(d.result, w);
  body += its09Box(d.result, x, y, w, rH);
  return its09Svg('account', layout, width, y + rH + 4, body);
}

/* Diagram 4: the first five minutes. The red strip sits under step 3. */
function its09FirstSvg(layout) {
  const d = ITS09_DIAGRAMS.first;
  const id = `its09-dg-first-${layout}-arrow`;
  let body = its09Markers(id);

  if (layout === 'wide') {
    const width = 768, top = 4, w = 140, step = 157;
    const h = Math.max(...d.steps.map((b) => its09BoxHeight(b, w)));
    const mid = top + h / 2;
    for (let i = 0; i < d.steps.length - 1; i += 1) body += its09Arrow(i * step + w + 2, mid, (i + 1) * step - 2, mid, id);
    d.steps.forEach((b, i) => { body += its09Box(b, i * step, top, w, h); });
    const stripW = 300, stripX = 2 * step + w / 2 - stripW / 2, stripY = top + h + 24;
    const stripH = its09BoxHeight(d.strip, stripW);
    body += its09Line(2 * step + w / 2, top + h, 2 * step + w / 2, stripY);
    body += its09Box(d.strip, stripX, stripY, stripW, stripH);
    return its09Svg('first', layout, width, stripY + stripH + 4, body);
  }

  const width = 320, x = 10, w = 300, cx = 160;
  let y = 4;
  d.steps.forEach((b, i) => {
    const h = its09BoxHeight(b, w);
    body += its09Box(b, x, y, w, h);
    y += h;
    if (i === 2) {
      body += its09Line(cx, y, cx, y + 10);
      y += 10;
      const sH = its09BoxHeight(d.strip, w);
      body += its09Box(d.strip, x, y, w, sH);
      y += sH;
    }
    if (i < d.steps.length - 1) {
      body += its09Arrow(cx, y + 2, cx, y + 22, id);
      y += 24;
    }
  });
  return its09Svg('first', layout, width, y + 4, body);
}

/* Diagram 5: the Tier 1 side of a major incident. */
function its09MajorSvg(layout) {
  const d = ITS09_DIAGRAMS.major;
  const id = `its09-dg-major-${layout}-arrow`;
  let body = its09Markers(id);
  const childH = 34;

  if (layout === 'wide') {
    const width = 768, top = 4, parentW = 240, outX = 330, outW = 438, gap = 14;
    const heights = d.outs.map((b) => its09BoxHeight(b, outW));
    const total = heights.reduce((a, b) => a + b, 0) + gap * (d.outs.length - 1);
    const parentH = its09BoxHeight(d.parent, parentW);
    const parentY = top + (total - parentH) / 2;
    body += its09Box(d.parent, 0, parentY, parentW, parentH);
    let y = top;
    d.outs.forEach((b, i) => {
      body += its09Arrow(parentW + 2, parentY + parentH / 2, outX - 2, y + heights[i] / 2, id);
      body += its09Box(b, outX, y, outW, heights[i]);
      y += heights[i] + gap;
    });
    // The five children hang from the parent on a bar.
    const cW = 96, cGap = 6;
    const barY = top + total + 24;
    const childY = barY + 16;
    const centres = d.children.map((_, i) => i * (cW + cGap) + cW / 2);
    body += its09Line(parentW / 2, parentY + parentH, parentW / 2, barY);
    body += its09Line(centres[0], barY, centres[centres.length - 1], barY);
    d.children.forEach((c, i) => {
      body += its09Line(centres[i], barY, centres[i], childY);
      body += its09Box({ title: c }, i * (cW + cGap), childY, cW, childH);
    });
    const endX = 530, endW = 238;
    const endH = Math.max(childH, its09BoxHeight(d.end, endW));
    const lastRight = (d.children.length - 1) * (cW + cGap) + cW;
    body += its09Arrow(lastRight + 2, childY + childH / 2, endX - 2, childY + childH / 2, id);
    body += its09Box(d.end, endX, childY, endW, endH);
    return its09Svg('major', layout, width, childY + Math.max(childH, endH) + 4, body);
  }

  const width = 320, x = 10, w = 300, trunkX = 16, bx = 40, bw = 270, cx = 160;
  let y = 4;
  const parentH = its09BoxHeight(d.parent, w);
  body += its09Box(d.parent, x, y, w, parentH);
  const parentBottom = y + parentH;
  y = parentBottom + 16;
  let lastMid = y;
  d.children.forEach((c) => {
    const mid = y + childH / 2;
    body += its09Line(trunkX, mid, bx, mid) + its09Box({ title: c }, bx, y, bw, childH);
    lastMid = mid;
    y += childH + 8;
  });
  body += its09Line(trunkX, parentBottom, trunkX, lastMid);
  y += 8;
  body += its09Label('Out of the parent:', x, y + 10);
  y += 22;
  const outsTop = y;
  let outsMid = y;
  d.outs.forEach((b) => {
    const h = its09BoxHeight(b, bw);
    const mid = y + h / 2;
    body += its09Arrow(trunkX, mid, bx - 2, mid, id) + its09Box(b, bx, y, bw, h);
    outsMid = mid;
    y += h + 12;
  });
  body += its09Line(trunkX, outsTop, trunkX, outsMid);
  body += its09Arrow(cx, y - 10, cx, y + 14, id);
  y += 16;
  const endH = its09BoxHeight(d.end, w);
  body += its09Box(d.end, x, y, w, endH);
  return its09Svg('major', layout, width, y + endH + 4, body);
}

const ITS09_DIAGRAM_DRAW = { desk: its09DeskSvg, email: its09EmailSvg, account: its09AccountSvg, first: its09FirstSvg, major: its09MajorSvg };

// The readings point at their diagrams by number ("diagram 3"), so each
// figure's visible heading carries its number.
const ITS09_DIAGRAM_NUMBER = { desk: 1, email: 2, account: 3, first: 4, major: 5 };

function its09Diagram(key) {
  const d = ITS09_DIAGRAMS[key];
  const draw = ITS09_DIAGRAM_DRAW[key];
  if (!d || !draw) return '';
  return `<figure class="its01-dg" data-its09-diagram="${esc(key)}">
    <p class="its01-dg-heading">Diagram ${ITS09_DIAGRAM_NUMBER[key]} · ${esc(d.title)}</p>
    ${draw('wide')}
    ${draw('narrow')}
    <p class="its01-sr-only" id="its09-dg-${esc(key)}-desc">${esc(its09DiagramWords(key))}</p>
    ${d.caption ? `<figcaption>${esc(d.caption)}</figcaption>` : ''}
  </figure>`;
}

/* ------------------------------------------------------------- Lessons */

// Escaped text; **...** becomes emphasized text and `...` inline code. Both
// run on the escaped text, so no markup gets in.
function its09Text(text) {
  return esc(text)
    .replace(/`([^`]+)`/g, '<code class="its09-code">$1</code>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
}

// An empty header cell (the row-label column) gets a hidden label, so a
// screen reader doesn't meet an empty header.
function its09Table(table) {
  const caption = esc(table.caption);
  const head = table.head.map((cell) => `<th scope="col">${cell ? esc(cell) : '<span class="its01-sr-only">Item</span>'}</th>`).join('');
  const rows = table.rows.map((row) => `<tr>${row.map((cell) => `<td>${its09Text(cell)}</td>`).join('')}</tr>`).join('');
  return `<div class="its10-table-wrap" tabindex="0" role="region" aria-label="${caption}"><table class="its10-table"><caption>${caption}</caption><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>`;
}

function its09Blocks(blocks) {
  return blocks.map((block) => {
    if (block.h) return `<h4>${esc(itsLessonTitle(11, block.h))}</h4>`;
    if (block.h5) return `<h5>${esc(block.h5)}</h5>`;
    if (block.p) return `<p>${its09Text(block.p)}</p>`;
    // A list item given as an array shows as one item with a line per entry.
    if (block.ul) return `<ul>${block.ul.map((item) => `<li>${[].concat(item).map(its09Text).join('<br>')}</li>`).join('')}</ul>`;
    if (block.ol) return `<ol>${block.ol.map((item) => `<li>${[].concat(item).map(its09Text).join('<br>')}</li>`).join('')}</ol>`;
    if (block.table) return its09Table(block.table);
    if (block.diagram) return its09Diagram(block.diagram);
    if (block.note) return `<div class="its01-note"><strong>${esc(block.note.title)}</strong><p>${its09Text(block.note.text)}</p></div>`;
    return '';
  }).join('');
}

function its09LessonCard(card) {
  return `<details class="its01-lesson" data-its09-lesson="${esc(card.id)}" data-its09-reading="${esc(String(card.reading))}">
    <summary><span class="its01-lesson-icon"><i class="${esc(card.icon)}" aria-hidden="true"></i></span><span><strong>Lesson ${esc(itsLessonNumber(11, card.reading))} · ${esc(card.heading)}</strong><small>${esc(card.minutesText)}</small></span><i class="ri-arrow-down-s-line its01-chevron" aria-hidden="true"></i></summary>
    <div class="its01-lesson-body">
      <h4>What You’ll Learn</h4>
      <ul>${card.learn.map((item) => `<li>${its09Text(item)}</li>`).join('')}</ul>
      ${itsBlocksWithReadings(card.blocks, its09Blocks, its09User, 'its-09')}
      ${card.comingUp ? `<div class="its01-preview"><i class="ri-arrow-right-circle-line" aria-hidden="true"></i><span><strong>Coming up in your lab:</strong> ${esc(card.comingUp)}</span></div>` : ''}
    </div>
  </details>`;
}

/* ------------------------------------------------------- Knowledge checks */

/* Two checks, each answered one question at a time. A right pick shows its why
 * line, a wrong pick shows its ifWrong line (never the right answer). ifWrong
 * is keyed by the choice's place in the data and has null on the right answer.
 * The choices are shuffled per student, per question and per attempt
 * (its09ChoiceOrder), so no line refers to a choice by its letter.
 *   - security: eight questions on the five readings, after Reading 5.
 *     Complete at 6 of 8.
 *   - escalation: five questions on the first response and the major
 *     incident, after Reading 5. Complete at 4 of 5. */
const ITS09_CHECKS = {
  security: {
    title: 'Security check',
    intro: 'Eight questions on this module’s lessons: prompts you didn’t start, suspicious email, tailgating, payment fraud by email, working from your everyday account, passwords, a found USB drive and the signs that someone else is using a mailbox. It is a program check. It’s complete when 6 of your first answers are right. Retake it as often as you like.',
    questions: [
      { q: 'A user says their phone keeps asking “Approve sign-in?” and they aren’t signing in to anything. What do you tell them?',
        choices: ['Approve one so they stop', 'Deny every one, and that you’re reporting it to Security Operations now', 'Turn off phone notifications', 'Reinstall the authenticator app'], answer: 1,
        why: 'Prompts you didn’t start mean someone else has the password. Denying keeps them out; the SOC needs to know at once (Lesson 11.3, Table 5).',
        ifWrong: ['Approving lets the attacker in; that’s exactly what the prompts are for.', null, 'Turning off notifications hides the warning and fixes nothing.', 'Reinstalling the app hides the warning and fixes nothing.'] },
      { q: 'An email from “IT Service Desk” shows `spf=fail` and `dmarc=fail` and its link previews to an unfamiliar domain. What’s the right action?',
        choices: ['Click the link to see what the page asks for', 'Report phishing, keep the message, and hand it to the SOC', 'Delete it', 'Forward it to colleagues as a warning'], answer: 1,
        why: 'It failed Northstar’s own sender checks and the link isn’t ours. Reporting keeps the evidence and lets the SOC pull it from every inbox (Lesson 11.2, KB-0112).',
        ifWrong: ['Never open a suspicious link, even to check.', null, 'Deleting destroys the evidence.', 'Forwarding spreads it.'] },
      { q: 'Someone without a badge follows an employee through a secure door. What is this called?',
        choices: ['Shoulder surfing', 'Tailgating', 'Pretexting', 'Spoofing'], answer: 1,
        why: 'Following a badge holder through a door is tailgating (Table 1).',
        ifWrong: ['Shoulder surfing is watching someone type.', null, 'Pretexting is a made-up story.', 'Spoofing is faking a sender or an address.'] },
      { q: 'Finance gets an email from a supplier’s usual address: “We’ve changed banks. Please pay today’s invoice to this new account.” What should happen?',
        choices: ['Pay it, so the supplier isn’t kept waiting', 'Reply to the email to confirm', 'Finance holds the payment and confirms by phone on the number already on file, and you report it to the SOC', 'Update the bank details and pay next week'], answer: 2,
        why: 'A bank-detail change by email is the classic business email compromise. Confirm on a number you already had, never one from the email (Lesson 11.2).',
        ifWrong: ['Paying it pays the attacker.', 'A reply goes to whoever controls that mailbox, which may be the attacker.', null, 'Changing the details and paying later still pays the attacker.'] },
      { q: 'A user forwards a suspicious message to the Service Desk. Before you look at it, what do you check?',
        choices: ['That you’re signed in with your admin account, so you can see everything', 'That you’re in your everyday account, and that you open it only in the mail inspector', 'That the attachment opens', 'That it also reached your personal email'], answer: 1,
        why: 'If something in the message does run, it runs with your account’s rights. An everyday account has far fewer (Lesson 11.3, `whoami /groups`).',
        ifWrong: ['This gives anything in the message admin rights.', null, 'Never open a suspicious attachment.', 'Never move company mail outside the company.'] },
      { q: 'On the phone a user says, “Here’s my password, you can just sign in and fix it.” What do you do?',
        choices: ['Write it down for later', 'Stop them, explain you’ll never need it, and use the reset or remote-support flow if one is needed', 'Use it once, then tell them to change it', 'Ask them to email it instead'], answer: 1,
        why: 'Northstar staff never hear, type, read or store anyone’s password (Lesson 11.3, Table 3).',
        ifWrong: ['Writing it down puts a password where someone else can find it.', null, 'Using it, even once, puts a password where someone else can find it.', 'Email puts a password where someone else can find it.'] },
      { q: 'A colleague finds a USB drive in the parking lot labeled “Salaries – CONFIDENTIAL”. What’s right?',
        choices: ['Plug it into a spare PC to see whose it is', 'Hand it to reception’s lost property', 'Don’t plug it in anywhere; put it in an envelope with where and when it was found, and give it to the SOC', 'Throw it away'], answer: 2,
        why: 'Dropped drives with tempting labels are a known way to get malware inside. The SOC examines it safely (Lesson 11.1, Table 5).',
        ifWrong: ['This is exactly what the attacker wants.', 'Lost property loses the evidence and the warning.', null, 'Throwing it away loses the evidence and the warning.'] },
      { q: 'Which of these is a sign that someone else is using a person’s mailbox?',
        choices: ['The mailbox is almost full', 'A new rule the person didn’t make, deleting every message from the bank', 'Outlook asks to install an update', 'A meeting reminder pops up'], answer: 1,
        why: 'Attackers add rules that move or delete mail so the real owner doesn’t see replies or warnings (Lesson 11.3).',
        ifWrong: ['A nearly full mailbox is an everyday event, with nothing to do with someone else’s access.', null, 'An update request is an everyday event, with nothing to do with someone else’s access.', 'A meeting reminder is an everyday event, with nothing to do with someone else’s access.'] },
    ],
  },
  escalation: {
    title: 'Escalation check',
    intro: 'Five questions on the first response to a security incident and on running a major incident: a ransom note, a stolen phone, many tickets with one symptom, updates on time and what a problem record is for. It is a program check. It’s complete when 4 of your first answers are right. Retake it as often as you like.',
    questions: [
      { q: 'A user reports a ransom note on screen and renamed files. What does Tier 1 do first?',
        choices: ['Pay the ransom to get the files back', 'Run a full antivirus scan', 'Escalate to Security Operations now and, when KB-0050 or the SOC says so, disconnect the PC from the network without powering it off', 'Reinstall Windows'], answer: 2,
        why: 'Stop and escalate first. Powered on, the PC keeps evidence in memory; off the network, it can’t spread (Lesson 11.4, KB-0050).',
        ifWrong: ['Payment is never Tier 1’s decision.', 'A scan changes evidence before the SOC sees it.', null, 'Reinstalling destroys evidence before the SOC sees it.'] },
      { q: 'A salesperson’s company phone was stolen an hour ago. After you verify him, what’s Tier 1’s first action?',
        choices: ['Wait a day in case it turns up', 'Lock it in Intune and hand the ticket to the SOC', 'Wipe it straight away', 'Order a replacement'], answer: 1,
        why: 'A lock is quick and reversible and protects the company now. A wipe can’t be undone, so the SOC or his manager decides it (KB-0099).',
        ifWrong: ['Waiting gives the thief time.', null, 'This isn’t Tier 1’s decision.', 'A replacement comes later and doesn’t protect anything.'] },
      { q: 'Six people on one floor report “no network” within eight minutes. What do you do first?',
        choices: ['Work each ticket, oldest first', 'Make the first one the parent, link the others as children, propose a major incident and call the Service Desk lead', 'Restart the floor’s switch', 'Ask each person to restart their PC'], answer: 1,
        why: 'Many people, one place, one time means one shared cause. One parent carries the escalation and every update (Lesson 11.5, Table 6).',
        ifWrong: ['Working each ticket separately hides the pattern and wastes the first half hour.', null, 'Shared equipment is Network Operations’.', 'Six PCs didn’t break at once.'] },
      { q: 'Thirty minutes after your last update on a major incident, nothing has changed. What do you do?',
        choices: ['Wait until it’s fixed, then update', 'Post an update on the parent: still being worked, the workaround, and the next update time', 'Email each person separately', 'Close the child tickets'], answer: 1,
        why: 'Updates on time, even with no news, stop people calling and keep trust (Lesson 11.5). A customer note on the parent reaches every child.',
        ifWrong: ['Silence makes people call.', null, 'One customer note on the parent already reaches everyone.', 'The children close when the parent is resolved.'] },
      { q: 'Floor 4’s network is back after a UPS ran out. What is the problem record for?',
        choices: ['Restoring service', 'Finding out why it happened so it doesn’t happen again', 'Charging the floor for the outage', 'Closing the children'], answer: 1,
        why: 'The incident restores service; the problem finds the cause (here, why a UPS lasted only 26 minutes) (Lesson 11.5).',
        ifWrong: ['Restoring service is the incident’s job, already done.', null, 'That isn’t a Service Desk record.', 'The children close when the parent is resolved.'] },
    ],
  },
};

/* ------------------------------------------------------------- Objective */

// The page objective, shown in the hero.
const ITS09_OBJECTIVE = 'By the end of this module you can recognize and report a phishing email, a social-engineering attempt or a business email compromise without opening or deleting anything. You can read the signs that an account is no longer only the owner’s. You can run the first five minutes of a security incident: stop, keep the evidence, contain only as KB-0050 says, hand off warmly to Security Operations (SOC) and tell the user. You can run the Service Desk side of a major incident: a parent and its children, Propose major incident, an update every 30 minutes, resolve the parent and raise a problem. Competencies: 8 Security hygiene and escalation (proved) · 3 Ticketing (proved) · 7 Communication (proved) · 9 Triage and escalation (proved) · 1 AD basics (practiced) · 4 Identity and sign-in logs (practiced).';

/* ----------------------------------------------------------- Page state */

// Saved to the student's account (module_progress.case_state): each check's
// "complete" and its time, and whether the walkthrough was started. Never
// answers or a score.
const ITS09_STATE_ID = 'its09-page-v1';
// Lab 11.1 is Practice It and keeps its course_module_labs row, so its
// walkthrough record saves. The practice tickets lab has its own lab key, and
// so has the Prove It.
const ITS09_LAB1_KEY = 'lab-its-09-security-incidents';
const ITS09_PRACTICE_KEY = 'lab-its-09-practice-tickets';
const ITS09_PROVE_KEY = 'lab-its-09-prove-it';
const ITS09_LAB_KEYS = [ITS09_LAB1_KEY, ITS09_PRACTICE_KEY, ITS09_PROVE_KEY];
const ITS09_COACH_ID = 'hd-m09';
const ITS09_LAB1_START = 'Start Lab 11.1 walkthrough';
// The Prove It is open: its card launches the its-09 Prove shift and the
// message wiring below saves the attempt. It gates completion (the its09 Prove
// It migration); Lab 11.1 and Lab 11.2 are Practice It.
const ITS09_PROVE_OPEN = true;

const ITS09_DEFAULT_STATE = {
  consoleStarted: false, consoleCompleted: false,
  securityCheckCompleted: false, securityCheckCompletedAt: null,
  escalationCheckCompleted: false, escalationCheckCompletedAt: null,
};

let its09State = null;
// The readings' "Mark as done" keys are its-09-reading-<n> (itsReadingKey).
const ITS09_READING_NUMBERS = itsReadingNumbersIn(ITS09_LESSONS.flatMap((lesson) => lesson.readings).flatMap((reading) => reading.blocks));
let its09User = null;
itsReadingsRegister('its-09', () => its09User, () => its09RefreshRail());

function its09Load(user) {
  // Check answers live in page memory: a different student signing in
  // without a reload starts every check fresh.
  const userId = user && user.userId;
  if (userId !== its09CheckAnswersUser) {
    its09CheckAnswersUser = userId;
    Object.keys(its09CheckAnswers).forEach((key) => {
      its09CheckAnswers[key] = {};
      its09CheckPicks[key] = {};
      its09CheckAttempt[key] = 0;
    });
    Object.keys(its09CheckSaveFailed).forEach((key) => { its09CheckSaveFailed[key] = false; });
    Object.keys(its09CheckSaving).forEach((key) => { its09CheckSaving[key] = false; });
  }
  its09User = user;
  its09State = LabRuntime.loadCaseState(ITS09_STATE_ID, 'its-09', user, ITS09_DEFAULT_STATE);
  // The simulator's popup message is the only way a walkthrough is recorded;
  // a return by link only shows that it wasn't (see itsNoteCoachReturn).
  itsNoteCoachReturn(user, ITS09_COACH_ID, [ITS09_LAB1_KEY]);
  if (typeof markModuleContentOpened === 'function') markModuleContentOpened(user, 'it-support', 'its-09');
  return its09State;
}

function its09Save(onResult) {
  if (its09User && its09State) LabRuntime.saveCaseState(ITS09_STATE_ID, 'its-09', its09User, its09State, onResult ? { onResult } : {});
}

function its09Day(iso) {
  const date = iso ? new Date(iso) : null;
  return date && !Number.isNaN(date.getTime()) ? date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) : '';
}

// A lab's minutes, from the course data (LABS in portal/data.js).
function its09LabMinutes(labKey) {
  const lab = typeof LABS !== 'undefined' ? LABS.find((item) => item.key === labKey) : null;
  return lab && lab.instructionalMinutes ? lab.instructionalMinutes : 0;
}

/* ------------------------------------------------------- Knowledge checks */

/* One question at a time, as on Module 1. A wrong pick shows why that choice is
 * wrong, never the right answer, and the student picks again. A right pick
 * shows the Why. Only the first pick on each question counts. A check is
 * complete the first time a full pass of first picks is 70% or more (whole
 * numbers only: correct x 10 >= total x 7), so 6 of 8 on the Security check
 * and 4 of 5 on the Escalation check. Once complete it stays complete; Start
 * again is a retake. No lab attempt, no lab key, gates nothing on this page. */
const ITS09_LETTERS = ['A', 'B', 'C', 'D'];
const ITS09_CHECK_PASS_TENTHS = 7;
// The saved completion fields for each check.
const ITS09_CHECK_SAVED = {
  security: ['securityCheckCompleted', 'securityCheckCompletedAt'],
  escalation: ['escalationCheckCompleted', 'escalationCheckCompletedAt'],
};

// This page's picks, by check, kept in page memory only (a reload starts
// every check again), by the choice's place in the data (not the place shown):
//   its09CheckAnswers: { questionIndex: the first pick }, the one that counts.
//   its09CheckPicks: { questionIndex: [every pick, in order] }.
//   its09CheckAttempt: how many times the check was started again; it is part
//   of the shuffle, so a retake shows the choices in a new order.
const its09CheckAnswers = { security: {}, escalation: {} };
const its09CheckPicks = { security: {}, escalation: {} };
// Checks whose completion the account reported it didn't save (page memory).
const its09CheckSaveFailed = { security: false, escalation: false };
// True while a passing check's save is still on its way. Start again is off
// until it settles, so a failed save can still offer Try again.
const its09CheckSaving = { security: false, escalation: false };
const its09CheckAttempt = { security: 0, escalation: 0 };
let its09CheckAnswersUser = null;

// The order a student sees a question's choices in: shuffled from their
// anonymous id, the check, the question and the attempt, so it differs between
// students and between retakes, and stays the same for one student on every
// redraw and reload of the same attempt.
function its09ChoiceOrder(checkId, index) {
  const question = ITS09_CHECKS[checkId].questions[index];
  const seed = `${its09User ? LabRuntime.anonymousStudentId(its09User) : ''}|its-09|${checkId}|${index}|${its09CheckAttempt[checkId]}`;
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

// Every question has a first pick: a full pass, ready to count.
function its09CheckDone(checkId) {
  return ITS09_CHECKS[checkId].questions.every((_, i) => Object.prototype.hasOwnProperty.call(its09CheckAnswers[checkId], i));
}
function its09CheckRightCount(checkId) {
  return ITS09_CHECKS[checkId].questions.filter((question, i) => its09CheckAnswers[checkId][i] === question.answer).length;
}
// Whole numbers only, so 5 of 8 (62.5%) or 3 of 5 (60%) can never round
// up to a pass.
function its09CheckPassed(checkId) {
  const total = ITS09_CHECKS[checkId].questions.length;
  return its09CheckRightCount(checkId) * 10 >= total * ITS09_CHECK_PASS_TENTHS;
}
// How many first picks a full pass needs.
function its09CheckNeeded(checkId) {
  return Math.ceil((ITS09_CHECKS[checkId].questions.length * ITS09_CHECK_PASS_TENTHS) / 10);
}
// A check is saved as complete.
function its09CheckCompleted(checkId) {
  return Boolean(its09State && its09State[ITS09_CHECK_SAVED[checkId][0]] === true);
}
// A check ready to save: a full passing pass.
function its09Ready(checkId) {
  return its09CheckDone(checkId) && its09CheckPassed(checkId);
}

function its09CheckQuestion(checkId, question, index) {
  const picks = its09CheckPicks[checkId][index] || [];
  const last = picks.length ? picks[picks.length - 1] : undefined;
  const settled = picks.includes(question.answer);
  // A right pick after a wrong first pick is right but doesn't count.
  const late = settled && picks[0] !== question.answer;
  // Only the student's own picks are marked: a wrong pick never marks or
  // names the right answer. data-choice stays the data index; the letter
  // comes from the place the choice is shown in.
  const choices = its09ChoiceOrder(checkId, index).map((c, place) => {
    const picked = picks.includes(c);
    const cls = picked ? (c === question.answer ? ` is-answer${late ? ' is-late' : ''}` : ' is-wrong') : '';
    return `<button type="button" class="its01-choice${cls}" data-its09-answer data-check="${checkId}" data-q="${index}" data-choice="${c}" aria-pressed="${picked}" ${settled || picked ? 'disabled' : ''}><span>${ITS09_LETTERS[place]}</span> ${its09Text(question.choices[c])}</button>`;
  }).join('');
  const why = settled && question.why ? `<p class="its01-check-why">${its09Text(question.why)}</p>` : '';
  const reason = !settled && last !== undefined && question.ifWrong && question.ifWrong[last] ? ` Here’s why: ${its09Text(question.ifWrong[last])}` : '';
  const feedback = last === undefined ? ''
    : settled
      ? (late
        ? `<p class="its01-check-result is-late"><i class="ri-check-line" aria-hidden="true"></i> <strong>Right, but not counted.</strong> Your first answer was wrong, so this one doesn’t count. You can retake the check.</p>${why}`
        : `<p class="its01-check-result is-right"><i class="ri-check-line" aria-hidden="true"></i> <strong>Correct.</strong></p>${why}`)
      : `<p class="its01-check-result is-wrong"><i class="ri-close-line" aria-hidden="true"></i> <strong>Not quite.</strong>${reason} This one won’t count; you can retake the check.</p>`;
  return `<li class="its01-check-q">
    <p class="its01-check-prompt" id="its09-${checkId}-q${index}">${its09Text(question.q)}</p>
    <div class="its01-choices" role="group" aria-labelledby="its09-${checkId}-q${index}">${choices}</div>
    <div class="its01-check-feedback" id="its09-${checkId}-q${index}-feedback" tabindex="-1" aria-live="polite">${feedback}</div>
  </li>`;
}

// The status line: a completion the account didn't save asks to try the save
// again; a failed full pass asks for a retake (no score shown); otherwise a
// saved completion shows with its date.
function its09CheckFooter(checkId) {
  const anyAnswered = Object.keys(its09CheckAnswers[checkId]).length > 0;
  const reset = anyAnswered ? `<button type="button" class="its01-check-reset" data-its09-check-reset="${checkId}"${its09CheckSaving[checkId] ? ' disabled' : ''}><i class="ri-restart-line" aria-hidden="true"></i> Start again</button>` : '';
  const saveFailed = its09CheckSaveFailed[checkId] && its09CheckDone(checkId) && its09CheckPassed(checkId);
  const retry = saveFailed ? `<button type="button" class="its01-check-reset" data-its09-check-retry="${checkId}"><i class="ri-refresh-line" aria-hidden="true"></i> Try again</button>` : '';
  let status = '';
  if (saveFailed) {
    status = '<i class="ri-error-warning-line" aria-hidden="true"></i> Your result didn’t save. Try again.';
  } else if (its09CheckDone(checkId) && !its09CheckPassed(checkId)) {
    status = `${its09CheckRightCount(checkId)} of ${ITS09_CHECKS[checkId].questions.length} first answers right; you need ${its09CheckNeeded(checkId)}. Press Start again to retake the check.`;
  } else if (its09CheckCompleted(checkId)) {
    const day = its09Day(its09State[ITS09_CHECK_SAVED[checkId][1]]);
    status = `<i class="ri-check-line" aria-hidden="true"></i> ${esc(ITS09_CHECKS[checkId].title)} complete${day ? ` (${esc(day)})` : ''}. You can retake it any time.`;
  }
  return `<div class="its01-check-footer" data-its09-check-footer="${checkId}"><p class="its01-check-status" role="status" tabindex="-1">${status}</p><span class="its01-check-actions">${retry}${reset}</span></div>`;
}

function its09Check(checkId) {
  const check = ITS09_CHECKS[checkId];
  return `<div class="its01-check" data-its09-check="${checkId}" id="its09-check-${checkId}">
    <h3>${esc(check.title)}</h3>
    <p class="its01-instruction">${esc(check.intro)}</p>
    <p class="its01-instruction">Choose an answer. A wrong answer tells you why it’s wrong, and you try again; a right one tells you why it’s right. Your first answer to each question is the one that counts. Not graded: your answers aren’t sent to your instructor, and only that you completed the check is saved to your account.</p>
    <ol class="its01-check-list">${check.questions.map((question, i) => its09CheckQuestion(checkId, question, i)).join('')}</ol>
    ${its09CheckFooter(checkId)}
  </div>`;
}

/* ------------------------------------------------------------- Sections */

// Each check sits right after the reading card it follows (as on Module 1's
// page), outside the card, so a rail link to it never lands inside a closed
// card. Both checks come after Reading 5.
const ITS09_CHECK_AFTER_READING = { 5: ['security', 'escalation'] };

function its09Learn() {
  return `<section class="its01-section" id="its09-lessons" aria-labelledby="its09-lessons-title">
    <div class="its01-section-heading"><span>L</span><div><p class="its01-kicker">Learn It</p><h2 id="its09-lessons-title">Lessons 11.1 to 11.5</h2></div></div>
    <p class="its01-instruction">Lessons 11.1 and 11.2 share their time, and so do Lessons 11.3 to 11.5. Open each lesson for its text, tables and diagram. Both checks come after Lesson 11.5.</p>
    ${its09Cards().map((card) => `<div class="its01-lesson-grid">${its09LessonCard(card)}</div>${(ITS09_CHECK_AFTER_READING[card.reading] || []).map(its09Check).join('')}`).join('')}
  </section>`;
}

// Lab 11.1: the hd-m09 coach on three tickets (SEC-2135, SEC-2226 and
// HD-2232) in the IT Service Desk simulator (ui/helpdesk-coaches.js).
// Feedback only: no score.
function its09Lab1() {
  const button = itsWalkthroughButton(its09User, [ITS09_LAB1_KEY]);
  return `<section class="its01-section its01-lab-section" id="its09-lab-11-1" aria-labelledby="its09-lab-11-1-title">
    <div class="its01-section-heading"><span>1</span><div><p class="its01-kicker">Practice It · coached</p><h2 id="its09-lab-11-1-title">${esc(itsLabTitle(ITS09_LAB1_KEY))}</h2></div></div>
    <p class="its01-instruction">${its09Text('In the IT Service Desk simulator you work three tickets from start to handoff. Part A is INC0010538: Grace Kim reports a phishing email that went to ten people, and nobody clicked. You read its headers and Authentication-Results, preview the link without opening it, press Report phishing, scope it with the message trace, check one recipient’s sign-in log and mailbox audit, read the alert reporting raised (SEC-405), and hand off to Security Operations (SOC) with KB-0050’s fields. Part B is INC0010539: a salesperson’s company phone was stolen. You lock it in Intune, leave Wipe to Security Operations under KB-0099, read the sign-in log since the theft, and hand off. Part C is INC0010546: a floor 4 major-incident drill. You propose a major incident, call the Service Desk lead, link the matching tickets to the parent, post 30-minute updates, resolve the parent and raise a problem. In a security incident Tier 1 changes no account. A coach guides you through each step.')}</p>
    <p class="its01-instruction">The coach names the goal of each typed step; open Show me the command if you need it. Practice: not graded. Feedback only, no score.</p>
    <p class="its01-instruction" data-its09-lab-minutes>Time: ${formatInstructionalMinutes(its09LabMinutes(ITS09_LAB1_KEY))}</p>
    <a class="itsw-evidence-button" data-its09-console-launch href="${esc(itsCoachLaunchHref(ITS09_COACH_ID, its09User))}" target="_blank" rel="opener">
      <i class="${button.icon}" aria-hidden="true"></i> ${{ redo: 'Redo the walkthrough', review: 'Review the walkthrough', start: ITS09_LAB1_START }[button.mode]}
    </a>
    ${itsWalkthroughNoticeHtml(its09User, ITS09_COACH_ID, [ITS09_LAB1_KEY], ITS09_LAB1_START)}
    ${itsLabStatusHtml(its09User, ITS09_LAB1_KEY, { label: 'Lab 11.1', prefix: 'its01', pendingText: 'Complete the guided walkthrough in the simulator to finish this lab.' })}
    ${itsRedoNoticeHtml(its09User, [{ key: ITS09_LAB1_KEY, action: 'Run the walkthrough again to resubmit this lab.' }])}
  </section>`;
}

// Lab 11.2, the module's five unguided tickets, not graded: the simulator
// opens just these tickets in their own saved shift (?practice=its-09,
// ui/helpdesk.js), with feedback but no score. Opened with an opener, so once
// all five are done the simulator can report it (its09ReceivePracticeCompletion).
function its09PracticeTicketsHref(user) {
  const student = typeof LabRuntime !== 'undefined' ? LabRuntime.anonymousStudentId(user) : '';
  return `${SIM_ORIGIN}?practice=its-09&student=${encodeURIComponent(student)}#/helpdesk/tickets`;
}
function its09PracticeTickets() {
  return `<section class="its01-section its01-lab-section" id="its09-lab-11-2" aria-labelledby="its09-lab-11-2-title">
    <div class="its01-section-heading"><span>2</span><div><p class="its01-kicker">Practice It · on your own</p><h2 id="its09-lab-11-2-title">${esc(itsLabTitle(ITS09_PRACTICE_KEY))}</h2></div></div>
    <p class="its01-instruction">Five tickets on your own in the IT Service Desk simulator, in one queue: 11-A, a USB drive found in the parking lot; 11-B, someone clicked a payroll phish and typed her password; 11-C, a tech-support scam with someone on a PC; 11-D, outside email bouncing company-wide (with its linked tickets); 11-E, the VPN failing for remote staff (with its linked tickets). Work each to its handoff, with “Check my work” feedback and no score.</p>
    <p class="its01-instruction">Practice: not graded. Your answers aren’t sent. Finish all five tickets: work each one to its handoff and give it your work note. Check my work shows what is still missing. The simulator then tells this page, and your account records that you completed Lab 11.2.</p>
    <p class="its01-instruction" data-its09-lab-minutes>Time: ${formatInstructionalMinutes(its09LabMinutes(ITS09_PRACTICE_KEY))}</p>
    <a class="itsw-evidence-button" data-its09-practice-launch href="${esc(its09PracticeTicketsHref(its09User))}" target="_blank" rel="opener">
      <i class="ri-play-list-line" aria-hidden="true"></i> Open the practice tickets
    </a>
    ${itsLabStatusHtml(its09User, ITS09_PRACTICE_KEY, { label: 'Lab 11.2', prefix: 'its01', pendingText: 'Finish all five tickets: work each to its handoff and give it your work note.' })}
  </section>`;
}

// Module 11's Prove It, on Module 10's pattern: a new ticket in the simulator
// (the its-09 Prove shift, itsProveLaunchHref), reviewed by the instructor.
// Practice It is recommended first, never required. A submitted attempt has
// nothing left to open. What it shows comes from the server's attempt
// (itsLabStatus); the simulator reports back by message (itsProveReceiveMessage).
// While ITS09_PROVE_OPEN is false the card has no launch button (the flag
// stays so a page test can pin that the card opens).
// Wording: the card never says which check or how many lines to type.
function its09Prove() {
  const user = its09User;
  const returned = itsLabReturned(user, ITS09_PROVE_KEY);
  const launch = !ITS09_PROVE_OPEN
    ? '<p class="its01-instruction">The Prove It opens soon.</p>'
    : (itsLabSubmitted(user, ITS09_PROVE_KEY) ? '' : `<a class="itsw-evidence-button" data-its09-prove-launch href="${esc(itsProveLaunchHref('its-09', user))}" target="_blank" rel="opener">
      <i class="${returned ? 'ri-restart-line' : 'ri-terminal-box-line'}" aria-hidden="true"></i> ${returned ? 'Reopen the Prove It' : 'Start the Prove It'}
    </a>`);
  return `<section class="its01-section its01-lab-section" id="its09-prove-it" aria-labelledby="its09-prove-it-title">
    <div class="its01-section-heading"><span>3</span><div><p class="its01-kicker">Prove It · Assessment Lab · instructor reviewed</p><h2 id="its09-prove-it-title">${esc(itsLabTitle(ITS09_PROVE_KEY))}</h2></div></div>
    <p class="its01-instruction">Work one new security ticket on your own in the IT Service Desk simulator: no coach, no hints and no feedback before you submit. Set the ticket fields, talk to the user, do what is Tier 1’s to do, and write a key finding, a work note and a reply. Your work in the simulator, including anything you type, is part of your evidence. Plan on about 20 minutes. Your instructor reviews your work.</p>
    <p class="its01-instruction" data-its09-lab-minutes>Time: ${formatInstructionalMinutes(its09LabMinutes(ITS09_PROVE_KEY))}</p>
    ${itsLabRail(user, [ITS09_LAB1_KEY]).isComplete ? '' : '<p class="its01-instruction">Work Lab 11.1, the guided lab, first: it prepares you for this.</p>'}
    ${launch}
    ${itsLabStatusHtml(user, ITS09_PROVE_KEY, { label: 'Prove It', prefix: 'its01', pendingText: 'Press Submit in the simulator when you finish the ticket.' })}
    ${itsLabStatus(user, ITS09_PROVE_KEY) === 'passed' && typeof markedLabLinkHtml === 'function' ? `<p>${markedLabLinkHtml(ITS09_PROVE_KEY, 'See your score and feedback')}</p>` : ''}
    ${itsRedoNoticeHtml(user, [{ key: ITS09_PROVE_KEY, action: 'Reopen the Prove It, make your changes, then press Resubmit in the simulator. You can resubmit once for each return.' }])}
  </section>`;
}
// A Prove It message changed the attempt: show it if this page is open.
function its09ProveChanged() {
  if (document.querySelector('.its09-shell')) render();
}

/* The rail. The readings, the three labs and both checks count toward the
 * module's percent (shown only; it saves nothing). The checks come last in
 * the list, so they never lock a lab (moduleNavStatuses locks only rows after
 * an unfinished one), and neverLocked keeps them open while Lab 11.1 isn't
 * done. */
function its09NavSections(user) {
  return [
    { id: 'lessons', title: 'Lessons', type: 'lecture', phase: 'learn', isComplete: itsReadingsComplete(user, 'its-09', ITS09_READING_NUMBERS), nonBlocking: true, scrollId: 'its09-lessons' },
    { id: 'guided-lab', title: 'Guided lab walkthrough', navTitle: 'Lab 11.1 · Guided Lab', type: 'lab', ...itsLabRail(user, [ITS09_LAB1_KEY]), scrollId: 'its09-lab-11-1' },
    // Counts toward the percent, but never locked: the practice tickets can
    // be opened at any time.
    { id: 'unguided', title: 'Lab 11.2 · Practice tickets', navTitle: 'Lab 11.2 · Practice tickets', type: 'lab', phase: 'practice', neverLocked: true, ...itsLabRail(user, [ITS09_PRACTICE_KEY]), scrollId: 'its09-lab-11-2' },
    // Named so the platform's generic Assessment Lab box isn't added
    // (normalizeModuleStages).
    { id: 'assessment', title: 'Assessment Lab', type: 'review', neverLocked: true, ...itsLabRail(user, [ITS09_PROVE_KEY]), scrollId: 'its09-prove-it' },
    { id: 'security-check', title: ITS09_CHECKS.security.title, type: 'quiz', phase: 'learn', neverLocked: true, isComplete: its09CheckCompleted('security'), doneLabel: 'Complete', scrollId: 'its09-check-security' },
    { id: 'escalation-check', title: ITS09_CHECKS.escalation.title, type: 'quiz', phase: 'learn', neverLocked: true, isComplete: its09CheckCompleted('escalation'), doneLabel: 'Complete', scrollId: 'its09-check-escalation' },
  ];
}
function its09Rail(user) {
  return moduleProgressShell(its09NavSections(user), { moduleKey: 'its09', stageKey: 'its-09' });
}

function viewItsModuleElevenPage(user, program) {
  its09Load(user);
  const module = program.modules['its-09'];
  return `<div class="its09-shell">
    ${moduleTopbar(user, program)}
    ${its09Rail(user)}
    <main class="its01-main">
      <section class="its01-hero" aria-labelledby="its09-title"><div><p class="its01-kicker">Module ${esc(String(module.number))} · ${formatInstructionalMinutes(module.durationMinutes)} · Week ${esc(String(module.week))}</p><h1 id="its09-title">${esc(module.title)}</h1><p class="its01-lede">${its09Text(ITS09_OBJECTIVE)}</p><p class="its09-hero-status" id="its09-status">Your progress: ${itsLabCounterText(user, ITS09_LAB_KEYS)}</p></div><dl class="its01-progress" aria-label="What this module has"><div><dt>Lessons</dt><dd>${its09Cards().length}</dd></div><div><dt>Practice Labs</dt><dd>2</dd></div><div><dt>Prove It</dt><dd>1</dd></div></dl></section>

      ${its09Learn()}
      ${its09Lab1()}
      ${its09PracticeTickets()}
      ${its09Prove()}
    </main>
  </div>`;
}

/* ----------------------------------------------------------- Re-renders */

// Updates the rail's rows and percent in place, so its open groups, drawer
// and listeners stay as they are.
function its09RefreshRail() {
  const rail = document.querySelector('.its09-shell [data-mquick-nav-rail]');
  if (!rail || !its09User) return;
  const holder = document.createElement('div');
  holder.innerHTML = its09Rail(its09User);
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

// Redraws one check ('security' or 'escalation') in place. focusId: the
// feedback element to move focus to.
function its09RenderCheck(checkId, focusId) {
  const el = document.querySelector(`.its09-shell [data-its09-check="${checkId}"]`);
  if (el) el.outerHTML = its09Check(checkId);
  if (focusId) {
    const target = document.getElementById(focusId);
    if (target && typeof target.focus === 'function') target.focus({ preventScroll: true });
  }
  its09RefreshRail();
}

/* -------------------------------------------------------------- Actions */

// One pick on one question, as on Module 1. A check is complete, and saved as
// such (complete and its time only), the first time a full pass of first picks
// passes.
function its09Answer(checkId, index, choice) {
  const check = ITS09_CHECKS[checkId];
  const question = check && check.questions[index];
  if (!question || !(choice >= 0 && choice < question.choices.length)) return;
  const picks = its09CheckPicks[checkId][index] || [];
  if (picks.includes(question.answer) || picks.includes(choice)) return;
  its09CheckPicks[checkId][index] = picks.concat(choice);
  if (its09CheckAnswers[checkId][index] === undefined) its09CheckAnswers[checkId][index] = choice;
  const [done] = ITS09_CHECK_SAVED[checkId];
  if (its09State && its09Ready(checkId) && its09State[done] !== true) its09SaveCheckDone(checkId);
  its09RenderCheck(checkId, `its09-${checkId}-q${index}-feedback`);
}

// Ticks a check and saves it, as Module 1's checks do. Only an explicit false
// from the save takes the tick off again (an unknown result leaves it), and
// only if the same student still has the same completion (a render reloads
// its09State, so it's matched by its time, not by object). The untick is saved
// the same way, so this page, this browser's copy and the session's copy of
// the row agree.
function its09SaveCheckDone(checkId) {
  const [done, doneAt] = ITS09_CHECK_SAVED[checkId];
  const userId = its09User && its09User.userId;
  const at = new Date().toISOString();
  its09State[done] = true;
  its09State[doneAt] = at;
  its09CheckSaveFailed[checkId] = false;
  its09CheckSaving[checkId] = true;
  its09Save((ok) => {
    its09CheckSaving[checkId] = false;
    const state = its09State;
    if (ok !== false || !state || !its09User || its09User.userId !== userId || state[doneAt] !== at) {
      // Start again comes back once the save has settled.
      const resetButton = document.querySelector(`.its09-shell [data-its09-check-reset="${checkId}"]`);
      if (resetButton) resetButton.disabled = false;
      return;
    }
    state[done] = false;
    state[doneAt] = null;
    its09CheckSaveFailed[checkId] = true;
    its09Save();
    // Keep focus where it was, unless it was on a button this render removes.
    const active = document.activeElement;
    const footer = document.querySelector(`.its09-shell [data-its09-check-footer="${checkId}"]`);
    const focusInFooter = Boolean(footer && active && footer.contains && footer.contains(active));
    its09RenderCheck(checkId);
    // An answer button the redraw removed also loses focus: move it to the status line.
    const focusRemoved = Boolean(active && active !== document.body && typeof document.contains === 'function' && !document.contains(active));
    if (focusInFooter || focusRemoved) its09FocusCheckStatus(checkId);
  });
}

function its09FocusCheckStatus(checkId) {
  const status = document.querySelector(`.its09-shell [data-its09-check-footer="${checkId}"] .its01-check-status`);
  if (status && typeof status.focus === 'function') status.focus({ preventScroll: true });
}

// Try again: the answers are still in page memory, so save the pass again.
function its09RetryCheckSave(checkId) {
  if (!ITS09_CHECK_SAVED[checkId] || !its09CheckSaveFailed[checkId] || !its09State || !its09Ready(checkId)) return;
  its09SaveCheckDone(checkId);
  its09RenderCheck(checkId);
  its09FocusCheckStatus(checkId);
}

// Start again: a new attempt, so the choices come back in a new order.
function its09ResetCheck(checkId) {
  if (!ITS09_CHECKS[checkId] || its09CheckSaving[checkId]) return;
  its09CheckAnswers[checkId] = {};
  its09CheckPicks[checkId] = {};
  its09CheckSaveFailed[checkId] = false;
  its09CheckAttempt[checkId] += 1;
  its09RenderCheck(checkId);
  const first = document.querySelector(`.its09-shell [data-its09-check="${checkId}"] [data-its09-answer]`);
  if (first && typeof first.focus === 'function') first.focus({ preventScroll: true });
}

function wireItsModuleElevenPage() {
  const shell = document.querySelector('.its09-shell');
  if (!shell || !its09State) return;
  shell.addEventListener('click', (event) => {
    const answer = event.target.closest('[data-its09-answer]');
    if (answer) {
      if (!answer.disabled) its09Answer(answer.dataset.check, Number(answer.dataset.q), Number(answer.dataset.choice));
      return;
    }
    const reset = event.target.closest('[data-its09-check-reset]');
    if (reset) {
      its09ResetCheck(reset.dataset.its09CheckReset);
      return;
    }
    const retry = event.target.closest('[data-its09-check-retry]');
    if (retry) {
      its09RetryCheckSave(retry.dataset.its09CheckRetry);
      return;
    }
    const launch = event.target.closest('[data-its09-console-launch]');
    if (launch) {
      if (itsLaunchWalkthrough(event, launch, its09User, ITS09_COACH_ID)) {
        its09State.consoleStarted = true;
        its09Save();
      }
      itsRefreshWalkthroughNotice(its09User, ITS09_COACH_ID, [ITS09_LAB1_KEY], ITS09_LAB1_START);
    }
  });
}

/* ------------------------------------------- Lab 11.1 and Lab 11.2 saves */

// Lab 11.1's finished work, read from the cleaned snapshot (itsCleanCoachWork).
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

  // Submit first: Lab 11.1 counts as complete only once the portal has its
  // attempt (saved now, or already waiting or approved).
  const received = await itsSubmitWalkthroughLabs(user, 'its-09', [ITS09_LAB1_KEY], work);
  its09User = user;
  if (received) {
    const saved = LabRuntime.load(ITS09_STATE_ID, user, ITS09_DEFAULT_STATE);
    saved.consoleStarted = true;
    saved.consoleCompleted = true;
    LabRuntime.save(ITS09_STATE_ID, user, saved);
    its09State = saved;
    if (typeof markModuleLabComplete === 'function') markModuleLabComplete(user, 'it-support', 'its-09', ITS09_LAB1_KEY);
  }
  itsConfirmCoachReceipt(event, received);

  if (!document.querySelector('.its09-shell')) return;
  render();
  const section = document.getElementById('its09-lab-11-1');
  if (section) section.scrollIntoView({ block: 'start' });
}

// Lab 11.2's completion: the simulator's practice set says its five parent
// tickets are done (ui/helpdesk.js hdPracticeReport; the set's `complete` and
// `done` rules in ui/helpdesk-data.js). Saved once, as a lab attempt with no
// score and no answers: completion, its time and the ticket ids. Every
// message gets an answer, so the simulator can say whether it was saved.
const ITS09_PRACTICE_TICKETS = ['SEC-2227', 'SEC-2228', 'SEC-2231', 'HD-2239', 'HD-2245'];
const ITS09_PRACTICE_LOCK_MS = 15000;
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
  if (tickets.length !== ITS09_PRACTICE_TICKETS.length || !ITS09_PRACTICE_TICKETS.every((id) => tickets.includes(id))) { reply(false, 'incomplete'); return; }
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
        state: 'complete', result: { source: 'mnt-practice-complete', practiceSet: 'its-09', tickets: ITS09_PRACTICE_TICKETS.slice() },
      });
    }
  } finally {
    its09StorageRemove(lock);
  }
  if (saved && typeof markModuleLabComplete === 'function') markModuleLabComplete(user, 'it-support', 'its-09', ITS09_PRACTICE_KEY);
  reply(saved, saved ? '' : 'save-failed');
  its09User = user;
  if (document.querySelector('.its09-shell')) render();
}

// The student's saved Lab 11.2 record, read from the database: the attempt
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
    if (error) { console.error('Lab 11.2 completion read failed', error); return null; }
    const row = Array.isArray(data) ? data.find((entry) => entry && !entry.superseded_at && entry.redo_requested !== true) : null;
    return row ? { completedAt: row.completed_at, reviewedAt: row.reviewed_at || null, redoRequested: row.redo_requested === true, supersededAt: row.superseded_at || null } : false;
  } catch (error) {
    console.error('Lab 11.2 completion read threw', error);
    return null;
  }
}

function its09OnMessage(event) {
  itsProveReceiveMessage(event, { moduleKey: 'its-09', labKey: ITS09_PROVE_KEY, onChange: its09ProveChanged });
  return Promise.all([its09ReceivePracticeCompletion(event), its09ReceiveCoachCompletion(event)]);
}

registerModuleLab({
  program: 'it-support', moduleNumber: 11, moduleKey: 'its-09',
  view: viewItsModuleElevenPage, wire: wireItsModuleElevenPage, onMessage: its09OnMessage,
});
