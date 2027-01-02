/* Module 8 (key its-06) — IT Help Desk & Career Accelerator ('it-support').
 * Fictional org, tickets, and policy text; no real systems are involved.
 *
 * This file holds the Learn It content and Module 8's labs:
 *   - Three filed lessons shown as nine lessons (8.1 to 8.9). Lesson 8.1 is
 *     Reading 1, Lesson 8.2 is Reading 2, and Lessons 8.3 to 8.9 are Readings
 *     3 to 9 (one filed entry, its-06-lesson-03, so they share its minutes).
 *     Readings 1 to 4 have their tables and a diagram.
 *   - The account-status card sort, inside Lesson 8.1: four account snapshots,
 *     each put in a box. A wrong box says why and the student tries again. No
 *     score. It keeps its own saved "complete" (cardSortCompleted).
 *   - Four checks: 8.10 (six program questions) and the A+ Checks 8.11 to 8.13
 *     (twelve questions each). Each question has a "why" line for a right answer
 *     and an "if wrong" line for each wrong one.
 *   - A flashcard deck (it-support-module-06-cards.js).
 *
 * The shared engine (it-support-learn-engine.js) draws Module Home, the
 * lessons one page at a time (pages and parts: it-support-module-06-player.js),
 * the Knowledge Check screens and the Prove It screen from this data.
 *
 * Block types (HdeskLearn's blocks): h (sub-heading), h5 (a smaller heading
 * under it), p, ul, ol, note ({ title, text }), table ({ caption, head, rows }),
 * diagram (a key of ITS06_DIAGRAMS) and cardsort (drawn by the player's
 * cardsort part). In p, ul, ol, table and check text, **...** is emphasized
 * and `...` is inline code.
 * bin/its-curriculum-check.js reads each filed lesson's title and minutes from
 * this file: the title must match portal/data.js, and the minutes are the
 * filed lesson minutes plus that lesson's share of the lab (the checker's
 * mapping). A lesson entry keeps its title and its minutes on one line, and
 * nothing else here may put a minutes value right after a title.
 */

const ITS06_LESSONS = [
  {
    id: 'its-06-lesson-01', number: '8.1',
    title: 'Password Resets, Account Unlocks & Reading Account Status Correctly', minutes: 120,
    readings: [
      {
        number: 1, icon: 'ri-lock-unlock-line', heading: 'Read the Account Status Before You Touch It',
        learn: [
          'Name the four account states from what the user sees and what the account shows',
          'Choose the right action for each state, and say who approves it',
          'Pick how strong a check each action needs (Table 2 on page 4 of this lesson)',
        ],
        blocks: [
          { h: 'Reading 1 · Read the Account Status Before You Touch It' },
          { p: 'Most identity tickets start with “I can’t sign in.” Before you click anything, read the account. Four states look alike to the user, and each needs a different fix (Table 1).' },
          { table: {
            caption: 'Table 1 · Read the account status before you touch it',
            head: ['Status', 'What the user sees', 'What it means', 'The right action', 'Who approves'],
            rows: [
              ['**Locked out**', '“The referenced account is currently locked out”', 'Too many wrong passwords (Northstar: 5 in 15 minutes)', 'Verify; if it keeps coming back, find the source first (KB-0103); then unlock once', 'Nobody beyond verification'],
              ['**Disabled**', '“Your account has been disabled”', 'Turned off on purpose (a leaver, leave of absence, an investigation)', 'Read the history. Enable only against the HR or manager record that says so', 'HR or the manager'],
              ['**Account expired**', '“Your account has expired”', 'Its end date passed (contractors, temporary staff)', 'Don’t extend it yourself. Send it to the sponsor named on the account', 'The sponsor'],
              ['**Password expired**', '“Your password has expired and must be changed”', 'The password is older than the policy (Northstar: 90 days)', 'The user changes it at sign-in. If they can’t, self-service; if that isn’t set up, KB-0104', 'Nobody beyond verification'],
            ],
          } },
          { p: 'A **domain account** lives in Active Directory and works on every Northstar PC. A **local account** exists on one machine only.' },
          { p: '**Locked out.** Northstar locks an account after 5 wrong passwords in 15 minutes.' },
          { ul: [
            'One lockout is usually a mistyped password: verify the person and unlock once (KB-0024).',
            'If it comes back, something is still trying an old password, such as a phone’s mail app, a saved drive password on another PC, or a scheduled task.',
            'Active Directory’s **Lockout details** shows which computer sent the wrong passwords (the domain controller records it as event 4740).',
            'If it’s a PC the user signs in to and a saved password, you fix it with them (KB-0103).',
            'If it’s a server, a service or a scheduled task, it’s Tier 2’s: escalate with what you found.',
            'Unlock only after the source is fixed, or it locks again within minutes.',
          ] },
          { p: '**Disabled.** Someone turned it off on purpose. Read the account’s history first. “Leave of absence” with HR’s return-to-work record means you can enable it. “Leaver” means you never do: send the caller to their manager or HR.' },
          { p: '**Account expired.** Contractors and temporary staff have an end date on their account.' },
          { ul: [
            'When it passes, the account stops working even though it is still enabled and not locked.',
            'The account names a **sponsor**, the employee responsible for the contractor.',
            'Only the sponsor can approve more time.',
            'You never extend it on the user’s word, or on anyone else’s.',
          ] },
          { p: '**Password expired.** Northstar passwords last 90 days.' },
          { ul: [
            'The user changes it at the sign-in prompt, which asks for the old one first.',
            'If they don’t know it, they use **self-service password reset (SSPR)**, the link on the sign-in screen (KB-0024).',
            'If they never set SSPR up, KB-0104 lets you reset it: verify them, reset it in Active Directory with **User must change password at next logon** ticked, and read the one-time password to them on the call. Never type it anywhere.',
            'Then help them register for SSPR.',
          ] },
          { p: 'Read all the fields at once on the account’s pane, or with `Get-ADUser <name> -Properties LockedOut, Enabled, AccountExpirationDate, PasswordExpired, PasswordLastSet`.' },
          { p: 'And the same habit every time:' },
          { ol: [
            '**Verify** the person, as strongly as the action needs (Table 2).',
            'Confirm the request is **approved**.',
            'Do only what was asked.',
            'Check it worked.',
            'Write it down.',
          ] },
          { table: {
            caption: 'Table 2 · How strong the check must be',
            head: ['Action', 'Check (KB-0024, KB-0065)'],
            rows: [
              ['Unlock, password reset', 'Callback to the directory number and the employee ID'],
              ['Enable a disabled account', 'The HR or manager record that approves it, plus the callback'],
              ['MFA re-registration', 'In person with a photo badge that matches the directory photo, **or** callback + employee ID + the manager’s confirmation'],
              ['Anything asked from a personal email or a number not in the directory', 'Nothing until the person is verified through the directory; reply only to the work address'],
            ],
          } },
          { diagram: 'status' },
          { cardsort: true },
        ],
        comingUp: 'Read Noah’s locked account, find where the wrong passwords come from, and unlock it once, in the guided lab (Lab 8.14, Part A).',
      },
    ],
  },
  {
    id: 'its-06-lesson-02', number: '8.2',
    title: 'Group Membership & Access Troubleshooting', minutes: 120,
    readings: [
      {
        number: 2, icon: 'ri-team-line', heading: 'Groups Grant Access; Least Privilege Keeps It Tight',
        learn: [
          'Read a user’s Member Of list and say which access it explains',
          'Change a mover’s groups the least-privilege way: add the new role’s, remove the old role’s',
          'Say why a mover keeps the license group, and why the user signs out and back in',
        ],
        blocks: [
          { h: 'Reading 2 · Groups Grant Access; Least Privilege Keeps It Tight' },
          { p: 'People get folders, apps, mailboxes and their Microsoft 365 license through **groups**, not through settings on their own account.' },
          { ul: [
            '“I can’t open X” usually means they aren’t in X’s group.',
            'Check the account’s **Member Of** list (or `Get-ADPrincipalGroupMembership`).',
            'A group change needs the **resource owner’s** approval, not just the user’s word.',
          ] },
          { p: 'Windows reads a user’s groups when they sign in. After a group change, the user must **sign out and back in**. `whoami /groups` on their PC shows the groups their sign-in has right now.' },
          { p: '**Least privilege** means only the access the job needs.' },
          { ul: [
            'A **joiner** gets the role’s groups.',
            'A **mover** gets the new role’s groups **and loses the old role’s**.',
            'A **leaver** loses everything (Table 3).',
            'Old access left behind is exactly what attackers look for.',
            'Never grant local admin to fix an access problem (KB-0058).',
          ] },
          { table: {
            caption: 'Table 3 · Joiners, movers and leavers',
            head: ['Event', 'What changes', 'Who approves', 'Don’t forget'],
            rows: [
              ['**Joiner**', 'Account, role groups, license group, distribution lists', 'The hiring manager', 'Least privilege: the role’s groups only'],
              ['**Mover**', 'New role’s groups **added**, old role’s groups **removed**, license group kept', 'The HR record and each resource owner', 'Remove the old access; keep the license group (it isn’t a department group)'],
              ['**Leaver**', 'Account disabled, groups removed, mailbox handled', 'HR', 'Disabled is a decision: never re-enable without HR'],
            ],
          } },
          { diagram: 'jml' },
          { p: '**Group-based licensing.** Northstar gives every employee Microsoft 365 E3 through the group **GG-M365-E3-License**.' },
          { ul: [
            'Take someone out of it and their Outlook and Teams stop within about 15 minutes.',
            'It isn’t a department group, so a mover keeps it (KB-0106).',
          ] },
          { p: '**Distribution lists** (such as DL-Finance-Team) copy email to their members. They grant no access to files. A mover changes lists too.' },
        ],
        comingUp: 'Work a mover who can’t open a folder or Teams in practice ticket 8-C (Lab 8.15).',
      },
    ],
  },
  {
    id: 'its-06-lesson-03', number: '8.3',
    title: 'Introductory Entra ID & M365 Identity Scenarios', minutes: 120,
    readings: [
      {
        number: 3, icon: 'ri-cloud-line', heading: 'Microsoft 365 and Entra ID for Tier 1',
        learn: [
          'Say what Entra Connect does, and how long a password change takes to reach the cloud',
          'Pick the right console for a task: the Microsoft 365 admin center or the Entra admin center',
          'Tell a shared mailbox, a distribution list, a Microsoft 365 group and a security group apart, and say what Send as does',
        ],
        blocks: [
          { h: 'Reading 3 · Microsoft 365 and Entra ID for Tier 1' },
          { p: 'Northstar is **hybrid**: it uses on-site systems and a public cloud service together.' },
          { ul: [
            'Users are created in on-site Active Directory and copied to **Microsoft Entra ID**, Microsoft’s cloud identity service (formerly Azure AD), by **Entra Connect**, about every 30 minutes.',
            'A password change reaches the cloud in about 2 minutes.',
          ] },
          { p: '**Microsoft 365** is software as a service (SaaS): Microsoft hosts and updates it, and Northstar pays per user per month.' },
          { diagram: 'hybrid' },
          { p: 'You’ll use two consoles.' },
          { ul: [
            'The **Microsoft 365 Admin Center** has users and their licenses, shared mailboxes, distribution lists, and **Service health**.',
            'The **Entra Admin Center** has each user’s sign-in methods (MFA), their self-service password reset registration, **sign-in logs** and audit logs.',
          ] },
          { p: 'A **license** (Microsoft 365 E3) turns on Outlook, Teams and the Office apps. No license means “you don’t have a license” or Teams won’t load.' },
          { p: 'Before fixing anything locally, check **Service health**: if Microsoft has an advisory for that service, tell the user and leave their account alone.' },
          { p: '**MFA** (multifactor authentication) adds a second check to a sign-in, usually an approval in the Microsoft Authenticator app.' },
          { p: 'When a user’s phone has been replaced, after strong verification (KB-0065, Table 2 in Lesson 8.1) you **require re-registration**:' },
          { ol: [
            'Entra admin center › Users › the user › Authentication methods › Require re-register multifactor authentication.',
            'They set up Authenticator on the new phone at their next sign-in.',
          ] },
          { p: 'Two cautions:' },
          { ul: [
            'An MFA reset is how attackers take over accounts, so you never act on a request from a personal email address or a number that isn’t in the directory.',
            'You don’t reset what still works: a sign-in log that says “user did not respond to notification” means the prompts are reaching the app but not being seen.',
          ] },
          { p: 'A **sign-in log** row shows when, which app, where from, and whether it worked or why it didn’t.' },
          { p: 'Four Microsoft 365 objects sound alike (Table 4 on page 5 of this lesson).' },
          { ul: [
            'A **shared mailbox** such as support@ is one inbox several people use; it needs no license of its own.',
            '**Read and manage (Full Access)** lets someone open it; **Send as** lets their replies come from it.',
            'A **distribution list** is one address that copies to many inboxes.',
            'A **Microsoft 365 group** is a shared inbox, calendar, files and team together.',
          ] },
          { p: 'Mailbox and list changes need the owner’s approval and can take up to an hour to show in Outlook (KB-0107).' },
          { table: {
            caption: 'Table 4 · Four Microsoft 365 objects that sound alike',
            head: ['Object', 'What it is', 'Example', 'Needs a license?', 'How people get it'],
            rows: [
              ['**Shared mailbox**', 'One inbox several people open', 'support@', 'No', '**Read and manage (Full Access)** opens it; **Send as** sends from it'],
              ['**Distribution list**', 'One address that copies to many inboxes', 'DL-Finance-Team', 'No', 'Membership'],
              ['**Microsoft 365 group**', 'Shared inbox, calendar, files and a team together', 'The Finance team’s Teams team', 'Members need their own license', 'Membership'],
              ['**Security group**', 'Grants access to folders, apps and licenses', 'GG-Finance-Users, GG-M365-E3-License', '—', 'Membership, read at sign-in'],
            ],
          } },
        ],
        comingUp: 'Re-register Sam’s MFA in the Entra admin center and give him Send as on support@ in the guided lab (Lab 8.14, Part B). Then work an MFA request from a personal email address in practice ticket 8-B (Lab 8.15).',
      },
      {
        number: 4, icon: 'ri-smartphone-line', heading: 'Phones at Work',
        learn: [
          'Pair a Bluetooth device in order: on, pairing mode, find it, PIN, test',
          'Tell a company phone from a personal phone, and say what a wipe removes from each',
          'Work out why work mail stopped on a phone, in order: Service health, compliance, sign-in log, the app’s account',
        ],
        blocks: [
          { h: 'Reading 4 · Phones at Work' },
          { p: 'Phones connect in several ways, and each can be switched on or off: **cellular data** (4G or 5G), **Wi-Fi**, and **airplane mode**, which turns them all off.' },
          { ul: [
            'A **hotspot** shares the phone’s cellular data with a laptop.',
            'The **SIM** (a small card) or **eSIM** (built in) ties the phone to its carrier plan; on a new phone, the carrier moves the eSIM.',
            '**Bluetooth** pairs headsets and car kits: turn it on, put the device in pairing mode, find it on the phone, enter or confirm the PIN, then test.',
            '**Location services** use **GPS** (satellites: precise outdoors) and **cellular location** (nearby towers: rougher, but works indoors); apps ask permission first (Table 6 on page 5 of this lesson).',
          ] },
          { p: 'Companies manage phones in two ways (Table 5 on page 4 of this lesson).' },
          { ul: [
            'A **company phone** is enrolled in **mobile device management (MDM)**, which at Northstar is **Intune**.',
            'MDM enforces a PIN, encryption and a minimum OS version on a company phone, installs the corporate apps and Wi-Fi settings, and can wipe the phone.',
            'A **personal phone** (bring your own device, **BYOD**) isn’t enrolled.',
            '**App protection** (MAM) manages only the work apps, such as a PIN on Outlook and no copying work data into personal apps, and can wipe only their data.',
          ] },
          { p: 'Intune checks every company phone against Northstar’s rules.' },
          { ul: [
            'The **Intune Admin Center** › Devices shows each company phone, who it belongs to and whether it is compliant, with the rule it fails.',
            'A phone that falls behind gets a short grace period, then becomes **not compliant**, and **Conditional Access** blocks work mail and Teams on it until it’s fixed.',
            'The fix is on the phone: install what’s missing, then open **Company Portal › Check status** (KB-0105).',
            'Never take a user out of the policy to get them working.',
          ] },
          { p: '**Sync** keeps business apps the same everywhere: Outlook syncs mail, calendar and contacts; OneDrive syncs files. A **data cap** limits how much cellular data a plan allows each month, so big uploads are set to Wi-Fi only.' },
          { table: {
            caption: 'Table 5 · Company phone or personal phone',
            head: ['', 'Company phone (corporate)', 'Personal phone (BYOD)'],
            rows: [
              ['Managed by', 'MDM (Intune) enrolls the whole device', 'App protection (MAM) manages only the work apps'],
              ['What the company can enforce', 'PIN, encryption, OS version, Wi-Fi profiles, corporate apps', 'A PIN on the work apps, no copying work data into personal apps'],
              ['What a wipe removes', 'The whole phone', 'Only the work apps’ data'],
              ['Shows in Intune’s device list', 'Yes', 'No'],
              ['Work mail blocked when', 'The phone is not compliant (Conditional Access)', 'The work app’s protection isn’t met'],
            ],
          } },
          { diagram: 'phones' },
          { table: {
            caption: 'Table 6 · Phone connections at Tier 1',
            head: ['Item', 'What Tier 1 checks'],
            rows: [
              ['Cellular data (4G/5G) and Wi-Fi', 'Is each on? Airplane mode off? On Wi-Fi, does work mail still arrive?'],
              ['Hotspot', 'Shares the phone’s cellular data with a laptop; counts against the data cap'],
              ['SIM / eSIM', 'The physical or built-in card that ties the phone to its carrier plan; a new phone needs the eSIM moved by the carrier'],
              ['Bluetooth', 'On → put the device in pairing mode → find it → enter or confirm the PIN → test'],
              ['Location services', 'GPS (satellites, precise outdoors) and cellular location (towers, rougher); apps ask for permission'],
              ['Sync', 'Mail, calendar, contacts and cloud storage per app; large uploads can be set to Wi-Fi only because of the data cap'],
            ],
          } },
          { p: 'When work mail stops on a phone but works on the laptop, check in this order: Service health, the phone’s compliance in Intune, the sign-in log, then the app’s account on the phone.' },
        ],
        comingUp: 'Enroll Sam’s new phone, set up Outlook, set OneDrive to Wi-Fi only and pair his headset in the guided lab (Lab 8.14, Part B). Then find out why a company phone gets no work mail in practice ticket 8-D (Lab 8.15).',
      },
      // Lessons 8.5 to 8.9 (2026-12-29).
      {
        number: 5, icon: 'ri-signal-tower-line', heading: 'Phone Networks and Cloud Words',
        learn: [
          'Tell 3G, 4G and 5G apart, and say what a very old phone runs into',
          'Pick the right way to share a phone’s internet with a laptop',
          'Match seven cloud words to the Microsoft 365 question each one answers',
        ],
        blocks: [
          { h: 'Reading 5 · Phone Networks and Cloud Words' },
          { p: '“My phone says 4G here and 5G at home. Is it broken?” No. A phone moves between networks by itself. This page gives you the words to explain it, and the words a carrier will ask you for.' },
          { table: {
            caption: 'Cell networks and the words around them',
            head: ['Term', 'What it means', 'On a ticket'],
            rows: [
              ['3G', 'An older network. The big US carriers switched theirs off in 2022', 'A very old phone shows “No service” in the US. It needs replacing, not fixing'],
              ['4G (also called LTE)', 'Fast enough for video calls, and it covers most places', 'A phone drops to 4G where 5G is weak. That is normal'],
              ['5G', 'The newest network. Faster, with less delay', 'It needs a 5G phone, a 5G plan and 5G coverage. Check all three'],
              ['Tethering', 'A laptop uses the phone’s internet, by cable, Bluetooth or Wi-Fi', 'A cable also charges the phone'],
              ['Hotspot', 'Tethering over Wi-Fi: the phone makes its own small network', 'Uses the phone’s data plan and its battery'],
              ['SIM / eSIM', 'The card, or the built-in chip, that ties the phone to a plan', '“No SIM” on the screen: the phone can’t use its SIM or eSIM. Check that the plan is active, then restart. The carrier may need to move or replace it'],
              ['IMEI', 'A 15-digit number that belongs to one phone. Dial `*#06#` to see it', 'The carrier asks for it to find or block a phone'],
            ],
          } },
          { h5: 'Why You Will See Two Names' },
          { p: 'The exam and your workplace do not always use the same word. When they differ, this course shows both, with an **On the Exam** line. Learn both: one gets the job done, the other gets the question right.' },
          { note: { title: 'On the Exam', text: 'CompTIA writes “3G/4G/5G” and “SIM/eSIM”. Phones often show “LTE” where the exam says 4G.' } },
          { p: 'You met these seven words in Lesson 4.6. Now you support a real cloud service, so users and managers will ask about each one. This page gives you a short, honest answer.' },
          { table: {
            caption: 'Seven cloud words at Northstar',
            head: ['Term', 'The question you hear', 'Your short answer'],
            rows: [
              ['Shared resources vs. dedicated resources', '“Do we have our own Microsoft server?”', 'No. We share Microsoft’s equipment with other customers, and it costs less'],
              ['Multitenancy', '“Then can they see our files?”', 'No. Each company has its own tenant, a separate space'],
              ['Metered utilization', '“Why does this service bill by the hour?”', 'Some cloud services charge for what you use. Our Microsoft 365 is a price per user'],
              ['Ingress/egress', '“Is there a fee to move data?”', 'Ingress is data going in. Egress is data coming out, and it is often the part that costs'],
              ['Elasticity', '“Forty people start on Monday. Can it cope?”', 'Yes. Capacity grows and shrinks with need'],
              ['Availability', '“Is it always up?”', 'Nearly. Check Service health before you touch a user’s device'],
              ['File synchronization', '“Will my file be on my phone too?”', 'Yes, if it is saved in OneDrive'],
            ],
          } },
          { note: { title: 'On the Exam', text: 'Microsoft 365 is a public cloud service, sold as SaaS. Northstar’s **setup** is hybrid, because it keeps Active Directory on-site as well. Read the question closely: is it asking about the service, or about the company?' } },
        ],
      },
      {
        number: 6, icon: 'ri-cloud-line', heading: 'Cloud Tools for Work',
        learn: [
          'Set up Outlook, and choose what OneDrive keeps on a PC',
          'Match each cloud tool to the job it does, and fix a sharing link',
          'Say why a brand-new account is not in the cloud yet',
          'Give a new starter a license the right way',
        ],
        blocks: [
          { h: 'Reading 6 · Cloud Tools for Work' },
          { p: 'A new starter opens her laptop and says, “Where is my email, and where do I save things?” Those are two of the exam’s cloud tools. Set them up in this order: mail first, then files.' },
          { table: {
            caption: 'Setting up mail and files',
            head: ['Task', 'What you do', 'Why'],
            rows: [
              ['Email systems: add the account', 'In Outlook, type the work address. She signs in', 'Outlook finds the server by itself. Nobody types a server name'],
              ['Email systems: work offline', 'Classic Outlook keeps a copy of recent mail on the PC', 'She can read mail on a plane. New mail waits for a connection'],
              ['Storage: sign in to OneDrive', 'She signs in with her **work** account', 'Work files belong in the company’s storage'],
              ['Sync settings: folder backup', 'OneDrive › Settings › Manage backup. Turn on Desktop, Documents and Pictures', 'A broken laptop does not take her files with it'],
              ['Folder settings: Choose folders', 'Untick a folder she does not need on this PC', 'It saves space. The folder stays online'],
              ['Files On-Demand', 'Files show in the list and download when opened', 'A cloud icon means “online only”. A green check means “on this PC”'],
            ],
          } },
          { p: '**Work or personal?** One PC can have a work OneDrive and a personal one side by side. They look almost the same. Read the name beside the cloud icon before you save.' },
          { note: { title: 'On the Exam', text: 'CompTIA writes “Storage” and “Sync/folder settings”. At Northstar both are OneDrive. Other companies use Google Drive or Dropbox. The ideas are the same.' } },
          { p: '“Which app do I use for this?” is a common question in someone’s first week. Point to the right tool, and show them how to share it.' },
          { table: {
            caption: 'Collaboration tools, in the exam’s words',
            head: ['On the exam', 'At Northstar', 'The ticket'],
            rows: [
              ['Spreadsheets', 'Excel: numbers, lists, schedules', '“Two of us can’t edit at once.” It must be saved in OneDrive or a team, not on one PC'],
              ['Videoconferencing', 'Teams meetings', '“Nobody hears me.” Teams › Settings › Devices, then **Make a test call**'],
              ['Presentation tools', 'PowerPoint', '“It says view only.” The link they were sent can only view'],
              ['Word processing tools', 'Word, on the PC or in a browser', '“Word isn’t on this PC.” Open the file in the browser'],
              ['Instant messaging', 'Teams chat', '“Is there a faster way than email?” Chat, for a short question'],
            ],
          } },
          { h5: 'Fix the Link, Not the File' },
          { p: 'A shared file has a link, and the link has two settings.' },
          { ul: [
            '**Who it works for:** anyone, people at Northstar, or only the people you name.',
            '**What they can do:** view, or edit.',
          ] },
          { p: '“I can’t open it” is usually the first setting. “I can’t change it” is the second. The person who shared the file changes the link. You never copy the file and email it around: then there are two versions.' },
          { note: { title: 'On the Exam', text: 'CompTIA names the kind of tool, not the product. “Presentation tools” could be PowerPoint or Google Slides.' } },
          { p: 'A new starter’s Teams won’t open on day one. Nothing may be broken. The cloud needs three things, in order: the account, the sync, the license.' },
          { table: {
            caption: 'What the cloud knows, and when',
            head: ['Step', 'What happens', 'What you check'],
            rows: [
              ['1. Account', 'Someone creates the user in Active Directory', '`Get-ADUser <name>`: does it exist, and is it enabled?'],
              ['2. Identity synchronization', 'Entra Connect copies it to Entra ID, about every 30 minutes', 'Is she listed in Entra? When did the last sync run? The Entra admin center shows it under Microsoft Entra Connect'],
              ['3. Licensing assignment', 'She joins GG-M365-E3-License. The license follows in about 15 minutes', 'Microsoft 365 admin center › the user › Licenses and apps'],
              ['4. The apps', 'Outlook, Teams and OneDrive work', 'She signs in'],
            ],
          } },
          { h5: 'What Does Not Cross Over' },
          { ul: [
            '**Copied to the cloud:** the name, the groups, whether the account is enabled, and password changes.',
            '**Not copied:** the account’s **end date**. A contractor’s account can expire on-site while Entra still shows it as enabled. He can’t sign in to his PC, and Teams still works on his phone.',
          ] },
          { p: 'So when a contractor can sign in to one thing and not another, read `AccountExpirationDate` in Active Directory. The cloud can’t show it to you.' },
          { note: { title: 'On the Exam', text: 'CompTIA writes “Identity synchronization” and “Licensing assignment”. Some companies give a license to each user by hand. Northstar gives it through a group.' } },
        ],
      },
      {
        number: 7, icon: 'ri-lock-password-line', heading: 'Securing Phones',
        learn: [
          'Choose a screen lock that protects a phone, and name two that do not protect it well',
          'Read a configuration profile, and say what each rule stops',
          'Keep a phone patched and scanned',
          'Say who may lock, locate and wipe a lost phone',
        ],
        blocks: [
          { h: 'Reading 7 · Securing Phones' },
          { p: 'A phone on a café table is one swipe away from the company’s email. The screen lock is the first thing you set up on a company phone.' },
          { table: {
            caption: 'Screen locks',
            head: ['Lock', 'How it works', 'How good is it?'],
            rows: [
              ['Swipe', 'Slide a finger. Nothing is checked', 'No protection. It only stops pocket taps'],
              ['Pattern', 'Draw a line through dots', 'Weak. People see it, and it leaves a smear on the glass'],
              ['PIN codes', 'Type a number. Six digits or more', 'Good. It is also the backup for a finger or a face'],
              ['Fingerprint', 'Touch the sensor', 'Good, and quick. Fails with wet fingers or gloves'],
              ['Facial recognition', 'Look at the phone', 'Good when the phone measures depth, as an iPhone does. Many Android phones can be fooled by a printed photo'],
            ],
          } },
          { h5: 'Two Things That Work Behind the Lock' },
          { ul: [
            '**Device encryption** scrambles everything stored on the phone. Without the PIN, a thief who takes the phone apart reads nothing. New iPhones and Android phones encrypt by themselves. On an iPhone, setting a passcode is what turns full protection on.',
            '**Failed log-in attempts restrictions** stop guessing. After several wrong tries the phone makes you wait. A company can also have it erase itself after a set number.',
          ] },
          { p: '**The PIN belongs to the user.** They choose it and type it. You look away.' },
          { note: { title: 'On the Exam', text: 'CompTIA lists the five locks as “Facial recognition, PIN codes, Fingerprint, Pattern, Swipe”. A finger or a face always has a PIN or password behind it.' } },
          { p: 'You can’t visit 200 phones to check their settings. A configuration profile does it for you: one set of rules, sent to every phone.' },
          { table: {
            caption: 'What keeps a company phone safe',
            head: ['Item', 'What it does', 'At Northstar'],
            rows: [
              ['Configuration profiles', 'A file of settings sent to the phone: Wi-Fi, PIN rules, what is blocked', 'Intune sends “Northstar Field Phone”. You read it. You don’t edit it'],
              ['OS updates', 'Fix the phone’s own weak spots', 'On Wi-Fi, charging. An old version makes the phone not compliant'],
              ['Application updates', 'Fix weak spots in apps', 'Set to automatic, over Wi-Fi'],
              ['Antivirus and antimalware', 'Look for harmful apps and files', 'Phone Protection scans every new app on Android. On an iPhone it checks websites and settings'],
              ['Content filtering', 'Blocks dangerous or banned websites', 'Web filter: “This site is blocked by Northstar”'],
            ],
          } },
          { p: '**Profile security requirements** are the rules a phone must meet before it gets work mail: a PIN, encryption, a minimum OS version. Miss one and it is not compliant (Lesson 8.4).' },
          { p: '**iPhone or Android?** An iPhone app can’t look inside other apps, so a security app there checks websites and the phone’s settings instead of scanning files. On Android it can scan apps too.' },
          { note: { title: 'On the Exam', text: 'CompTIA groups OS updates and application updates under “Patch management”. It groups antivirus, antimalware and content filtering under “Endpoint security software”.' } },
          { p: '“I left my phone in a taxi.” The clock is running. What you can do depends on one question: **whose phone is it?**' },
          { table: {
            caption: 'Lost phone: who can do what',
            head: ['Method', 'What it does', 'Company phone', 'Personal phone (BYOD)'],
            rows: [
              ['Locator application', 'Shows the phone on a map. Can ring it or lock it', 'Intune › Locate device', 'The owner’s own app: Find My, or Google’s Find Hub'],
              ['Lock', 'Asks for the PIN and can show a message', 'You press Lock in Intune (KB-0099)', 'The owner locks it'],
              ['Remote wipes', 'Erases from far away. It can’t be undone', 'Security Operations decides. It erases **everything**', 'Security Operations removes the **work data only**'],
              ['Remote backup applications', 'Keep a copy of the phone’s data online', 'Turned on when you set it up', 'The owner’s choice'],
            ],
          } },
          { p: '**The order that works:** verify, lock, report, then replace. A backup decides how much hurts later, so it has to be there **before** the loss.' },
          { p: '**The policy behind it.** With **MDM**, the company manages the whole phone. With **BYOD**, the owner agrees to rules for the work apps only. Say this plainly to a worried user: “We can remove your work mail. We can’t see or erase your photos.”' },
          { note: { title: 'On the Exam', text: 'CompTIA writes “Locator applications”, “Remote wipes” and “BYOD vs. corporate-owned devices”. A question that says “the data must not be read, and the phone won’t be recovered” is asking for a remote wipe.' } },
        ],
      },
      {
        number: 8, icon: 'ri-tools-line', heading: 'Phone and App Problems',
        learn: [
          'Work through an app that won’t open, close, update or install, in a safe order',
          'Find what drains a battery or makes a phone restart by itself',
          'Fix Bluetooth, Wi-Fi, NFC and screen rotation, starting with one shared cause',
        ],
        blocks: [
          { h: 'Reading 8 · Phone and App Problems' },
          { p: 'A driver calls: “The app won’t open.” Before you delete anything, ask: **one app, or all of them?** One app points at the app. Several apps point at the phone, and most often at its storage.' },
          { table: {
            caption: 'App and update problems',
            head: ['Symptom', 'Common causes', 'First move'],
            rows: [
              ['Application fails to launch', 'It stopped badly, or it needs an update', 'Force stop, then open it again. Then update it'],
              ['Application fails to close or crashes', 'It hangs, or it has a known fault', 'Force stop. Update. Check whether others report the same'],
              ['Application fails to update', 'No space, or no Wi-Fi', 'Check free storage, then the connection'],
              ['Application fails to install', 'No space, the OS is too old, or company rules block it', 'Read the message. Check storage and the OS version'],
              ['OS fails to update', 'No space, no Wi-Fi, low battery, or the phone is too old', 'Free space, join Wi-Fi, plug it in'],
            ],
          } },
          { h5: 'The Safe Order for One App' },
          { ol: [
            'Force stop the app, then open it again.',
            'Update the app.',
            'Restart the phone.',
            'Clear its **cache**. That is temporary data, and it is safe to clear.',
            'Uninstall and install it again. **Ask first what is saved only in the app.** Clearing its **data**, or uninstalling, can erase that.',
          ] },
          { note: { title: 'On the Exam', text: 'CompTIA writes “Application fails to launch”, “fails to close/crashes”, “fails to update” and “fails to install”. When a question gives you **several** failures at once and a full phone, choose the storage answer. An iPhone has no “Clear cache” button for most apps: offload the app, or reinstall it.' } },
          { p: '“My phone is dead by noon” sounds like a bad battery. Look before you order one. The phone keeps a list of what used the power.' },
          { table: {
            caption: 'Slow, hot and restarting',
            head: ['Symptom', 'Common causes', 'Where you look'],
            rows: [
              ['Slow to respond', 'Too little free storage, one app working hard, or a phone that is too old for its OS', 'Storage, then the app list'],
              ['Battery life issues', 'An app running in the background, a bright screen, a weak signal, or a worn battery', 'Battery use by app, then battery health'],
              ['Random reboots', 'Full storage, heat, a bad app, or a failing battery', 'Storage, then what changed lately'],
            ],
          } },
          { h5: 'Three Questions Before You Blame the Battery' },
          { ol: [
            '**Which app used the most?** An app in the background with location set to **Always** is a common answer. “While using the app” is enough for most.',
            '**What is the battery’s health?** Under about 80% of its first capacity, a battery is worn. Request a replacement.',
            '**When did it start?** “Since Tuesday’s update” is a better clue than any setting.',
          ] },
          { p: '**Heat is a warning.** Take the phone out of the sun and off the charger. If the battery is swollen, stop. Don’t charge it or press on it. Move it away from anything that burns, and tell Desktop Support.' },
          { note: { title: 'On the Exam', text: 'CompTIA writes “Battery life issues”, “Slow to respond” and “Random reboots”. High use by one app is a software problem. Poor battery health is a hardware problem.' } },
          { p: 'When Bluetooth, Wi-Fi and tap-to-enter all fail in the same hour, you do not have three problems. Look for one switch.' },
          { table: {
            caption: 'Connections and rotation',
            head: ['Symptom', 'Check first', 'Then'],
            rows: [
              ['Bluetooth won’t connect', 'Is it on? Is the headset charged, near, and not joined to another device?', 'Forget the device and pair it again'],
              ['Wi-Fi won’t connect', 'Is it on? Do other devices work here?', 'Forget the network and join it again'],
              ['NFC won’t tap', 'Is it on? Is a metal case or a card in the way?', 'Hold the top or the back of the phone against the reader'],
              ['Screen does not autorotate', 'Is rotation lock on?', 'Try another app. Some apps never turn'],
            ],
          } },
          { p: '**Airplane mode** is the shared switch. On Northstar’s phones it turns off every connection. A user puts it on for a flight and forgets.' },
          { p: '**NFC** (near-field communication) works within about an inch. You use it to tap a door reader or to pay.' },
          { note: { title: 'On the Exam', text: 'CompTIA groups Bluetooth, Wi-Fi and NFC under “Connectivity issues”. On the exam, airplane mode turns the radios off. Real phones differ: on an iPhone, Bluetooth can stay on and tap to pay still works in airplane mode, and on Android it depends on the phone. So check each switch.' } },
        ],
      },
      {
        number: 9, icon: 'ri-shield-flash-line', heading: 'When a Phone Problem Is a Security Problem',
        learn: [
          'Spot an app that is unsafe because of where it came from or whose name it uses',
          'Read nine signs that something is wrong on a phone',
          'Say what Tier 1 does, and what Security Operations does',
        ],
        blocks: [
          { h: 'Reading 9 · When a Phone Problem Is a Security Problem' },
          { p: '“It was free, so I got it from the website.” Most unsafe apps arrive like this. The app store is not perfect, but it checks apps. A web link does not.' },
          { table: {
            caption: 'Five ways a phone loses its protection',
            head: ['On the exam', 'What it means', 'How you see it'],
            rows: [
              ['Application source/unofficial application stores', 'The app came from a link or an unknown store, not the approved one', 'The app’s page says “Installed from: web browser”'],
              ['Developer mode', 'Hidden settings made for people who build apps. They can loosen a phone’s protection', '“Developer options: On” in Settings'],
              ['Root access/jailbreak', 'The phone’s built-in limits have been removed. **Root** is Android. **Jailbreak** is iPhone', 'Intune, or the work app, says so and blocks the phone'],
              ['Unauthorized/malicious application', 'An app nobody approved, or one made to do harm', 'It asks for far more than it needs'],
              ['Application spoofing', 'A fake app that copies a real one’s name and picture', 'The **publisher** is wrong'],
            ],
          } },
          { h5: 'Three Things to Read on an App’s Page' },
          { ol: [
            '**Source:** where was it installed from? For a company phone, Intune Admin Center › Devices › the phone › **Installed apps** lists each app’s source and publisher.',
            '**Publisher:** who made it? A copy can fake the name and the picture. The publisher usually gives it away.',
            '**Permissions:** does a flashlight need your contacts?',
          ] },
          { note: { title: 'On the Exam', text: '“Application spoofing” is an app that pretends to be another app. Lesson 11.8 uses “spoofing” for a faked sender or address. Same idea: something wears another’s name.' } },
          { p: 'One sign can be harmless. Two or three that started on the same day, right after a new app, are a pattern.' },
          { h5: 'Nine signs on a phone' },
          { table: {
            caption: 'On the Network',
            head: ['On the exam', 'What the user says'],
            rows: [
              ['High network traffic', '“My phone is sending all night”'],
              ['Data-usage limit notification', '“I got a text that I’ve used 90% of my data”'],
              ['Limited internet connectivity', '“Pages load, but so slowly”'],
              ['No internet connectivity', '“Nothing loads at all”'],
            ],
          } },
          { table: {
            caption: 'On the Screen',
            head: ['On the exam', 'What the user says'],
            rows: [
              ['High number of ads', '“Ads pop up, even on my home screen”'],
              ['Fake security warnings', '“It says I have 13 viruses. Tap to clean”'],
              ['Unexpected application behavior', '“Apps open by themselves”'],
            ],
          } },
          { table: {
            caption: 'In the Background',
            head: ['On the exam', 'What the user says'],
            rows: [
              ['Degraded response time', '“Everything takes forever”'],
              ['Leaked personal files/data', '“My friends get texts I never sent”'],
            ],
          } },
          { p: '**A real warning or a fake one?** A web page can’t scan your phone. A warning that counts viruses, shows a timer, or gives a phone number to call is fake. A real one comes from the security app you know.' },
          { p: '**Read the data list.** Settings show data use by app. A scanner app that sent 6 GB is not scanning. It is sending something.' },
          { note: { title: 'On the Exam', text: 'Slow internet has ordinary causes too: a weak signal, or a carrier that slows you down after the limit. Look for the **other** signs before you say “malware”.' } },
          { p: 'You have found the app. Your finger is over **Uninstall**. Stop. The app is also the evidence.' },
          { table: {
            caption: 'Your move',
            head: ['What you found', 'What you do at Northstar', 'Why'],
            rows: [
              ['A malicious or fake app on a **company** phone', 'Turn on airplane mode with the user. Leave the app installed, and ask the user to stop using the phone. Hand it to Security Operations (KB-0050)', 'It can’t send or spread, and the SOC can still see what it did, and to whom'],
              ['Personal data may have leaked', 'The same, and write **which** data and **since when**', 'The SOC decides who must be told'],
              ['A rooted or jailbroken **personal** phone', 'Work apps stay blocked. No exceptions. The owner has it restored', 'You don’t repair it, and you don’t punish anyone'],
              ['Developer mode on, no strange app', 'Ask why. Turn it off with the user. Note it', 'Someone may have needed it for a real reason'],
              ['Only a fake web warning', 'Close the page, scan, and explain', 'Nothing was installed'],
            ],
          } },
          { p: '**Cut it off first.** Once you have verified the signs, take the phone off every network: airplane mode on, Wi-Fi and Bluetooth off. Leave the phone on. Then call.' },
          { p: '**Then the SOC may ask you** to scan the phone, to remove the app, or to reset the phone. When they ask, you do it with the user, and you write it down.' },
          { note: { title: 'On the Exam', text: 'CompTIA lists no fixed steps for a phone. A good answer follows the safe order: disconnect the phone, scan it, uninstall the app, and reset the phone if that does not help. Northstar starts the same way. The difference is who does the rest: with a security team, you stop after the first step and call them.' } },
        ],
      },
    ],
  },
];

// The engine's lessons: each filed lesson with its readings' blocks one after
// another (each reading starts at its "Reading N" heading). Each reading's own
// learn and comingUp lines sit on that heading block, as the engine reads them,
// so Lesson 8.4 shows its own. Lessons and lesson rows show no minutes.
const ITS06_ENGINE_LESSONS = ITS06_LESSONS.map((lesson) => ({
  id: lesson.id, number: lesson.number, title: lesson.title, minutes: lesson.minutes, icon: lesson.readings[0].icon,
  learn: lesson.readings[0].learn,
  blocks: lesson.readings.flatMap((reading) => reading.blocks.map((block, i) => (i === 0 ? { ...block, learn: reading.learn, comingUp: reading.comingUp } : block))),
}));

/* ------------------------------------------------------------ Diagrams */

/* Each diagram is drawn as inline SVG from the data below: a wide layout and
 * a narrow (phone) one, switched by a container query in the stylesheet. The
 * look comes from the its01-dg-* classes and follows the page's theme
 * variables. */
const ITS06_DIAGRAMS = {
  status: {
    title: 'Read, then act',
    caption: 'Verify, read the status, then follow that status’s branch.',
    steps: [
      { title: 'Verify the person', sub: 'KB-0024' },
      { title: 'Read the status', sub: 'Locked · Disabled · Account expired · Password expired' },
    ],
    branches: [
      { label: 'Locked', approval: 'Approval: verification', text: 'Find the source, then unlock once.' },
      { label: 'Disabled', approval: 'Approval: HR or the manager', text: 'Enable only with the HR record.' },
      { label: 'Account expired', approval: 'Approval: the sponsor', text: 'Send it to the sponsor.' },
      { label: 'Password expired', approval: 'Approval: verification', text: 'The user changes it; else self-service; else KB-0104.' },
    ],
    strip: 'Do only what was asked, check it worked, write it down.',
  },
  jml: {
    title: 'Joiner, mover, leaver',
    caption: 'What each event adds, removes and keeps.',
    // kind: added, removed or stays; it picks the marker's look.
    columns: [
      { label: 'Joiner', items: [
        { text: 'GG-Finance-Users', mark: 'added', kind: 'added' },
        { text: 'GG-M365-E3-License', mark: 'added', kind: 'added' },
        { text: 'DL-Finance-Team', mark: 'added', kind: 'added' },
      ] },
      { label: 'Mover', items: [
        { text: 'GG-Sales-Users', mark: 'removed', kind: 'removed' },
        { text: 'GG-Finance-Users', mark: 'added', kind: 'added' },
        { text: 'GG-M365-E3-License', mark: 'stays', kind: 'stays', lock: true, note: 'It’s the license, not the department.' },
      ] },
      { label: 'Leaver', items: [
        { text: 'Account', mark: 'disabled', kind: 'removed' },
        { text: 'Every group', mark: 'removed', kind: 'removed' },
      ] },
    ],
  },
  hybrid: {
    title: 'One identity, two places',
    caption: 'One account, on site and in the cloud.',
    left: { title: 'Active Directory', sub: 'on site', lines: ['Users, groups, passwords'] },
    arrow: 'Entra Connect, about every 30 minutes; password changes in about 2 minutes',
    right: { title: 'Entra ID', sub: 'cloud' },
    apps: ['Outlook', 'Teams', 'OneDrive'],
    consolesLabel: 'Where you work',
    consoles: [
      { title: 'Microsoft 365 admin center', text: 'Licenses, shared mailboxes, lists, Service health' },
      { title: 'Entra admin center', text: 'Sign-in methods, MFA, sign-in logs' },
    ],
  },
  phones: {
    title: 'Two kinds of phone',
    caption: 'How much of each phone the company manages.',
    company: { label: 'Company phone', zone: 'Intune (MDM): the whole device' },
    personal: { label: 'Personal phone (BYOD)', zone: 'App protection (MAM): work apps only', apps: ['Outlook', 'Teams'] },
    gate: 'Conditional Access: compliant?',
    mail: 'Work mail',
  },
};

// Every word a diagram shows, in reading order: the screen-reader description.
function its06DiagramWords(key) {
  const d = ITS06_DIAGRAMS[key];
  if (key === 'status') {
    const branches = d.branches.map((b) => `${b.label}, ${b.approval}: ${b.text}`).join('. ');
    return `A flow from left to right. Step one: ${d.steps[0].title}, ${d.steps[0].sub}. An arrow to step two: ${d.steps[1].title}, ${d.steps[1].sub}. Then four branches, one for each status. ${branches}. Under them: ${d.strip}`;
  }
  if (key === 'jml') {
    const columns = d.columns.map((c) => `${c.label}, a person icon over a list of groups: ${c.items.map((i) => `${i.text}, ${i.mark}${i.note ? `, with a small lock: ${i.note}` : ''}`).join('; ')}`).join('. ');
    return `Three columns. ${columns}.`;
  }
  if (key === 'hybrid') {
    return `From left to right. A box: ${d.left.title}, ${d.left.sub}: ${d.left.lines.join('; ')}. An arrow labeled ${d.arrow}, into a box: ${d.right.title}, ${d.right.sub}. From it, arrows to three app tiles: ${d.apps.join(', ')}. Under them, ${d.consolesLabel}: ${d.consoles.map((c) => `${c.title}: ${c.text}`).join('. ')}.`;
  }
  return `Two kinds of phone. ${d.company.label}: the whole phone sits inside a shaded box labeled ${d.company.zone}. ${d.personal.label}: only two app icons, ${d.personal.apps.join(' and ')}, sit inside a small shaded box labeled ${d.personal.zone}. An arrow from each phone goes through a gate labeled ${d.gate} to a tile: ${d.mail}.`;
}

// Splits text into lines of at most max characters, at word breaks.
function its06Wrap(text, max) {
  const lines = [];
  let line = '';
  String(text).split(/\s+/).forEach((word) => {
    if (line && (line.length + 1 + word.length) > max) { lines.push(line); line = word; } else line = line ? `${line} ${word}` : word;
  });
  if (line) lines.push(line);
  return lines;
}

// The engine's text sizes for the layout being drawn (HdeskLearn.DG): each
// draw function sets it first. The wide layout draws about 1:1 at 1,280 px and
// the narrow one about 0.9:1 on a phone, so the text is 16 px or more.
let ITS06_DG = HdeskLearn.DG.wide;

// How many characters of a font size fit in a width.
function its06Max(width, size) {
  return Math.max(6, Math.floor(width / (size * ITS06_DG.charW)));
}

// One box's wrapped lines: [{ text, cls, dx, dy }], laid out for width w.
// box.mark ({ text, kind }) is a small marker line under the title.
function its06BoxLines(box, w) {
  const inner = w - ITS06_DG.pad * 2;
  const titleMax = Math.max(8, Math.floor(inner / (ITS06_DG.title * ITS06_DG.charW)));
  const textMax = Math.max(8, Math.floor(inner / (ITS06_DG.text * ITS06_DG.charW)));
  const out = [];
  let dy = 0;
  const push = (text, cls) => { out.push({ text, cls, dx: 0, dy }); dy += ITS06_DG.lh; };
  its06Wrap(box.title || '', titleMax).forEach((text) => push(text, 'its01-dg-title'));
  if (box.mark) push(box.mark.text, `its01-dg-text its06-dg-tag its06-dg-tag-${box.mark.kind}`);
  if (box.sub) its06Wrap(box.sub, textMax).forEach((text) => push(text, 'its01-dg-sub'));
  (box.lines || []).forEach((item) => its06Wrap(item, textMax).forEach((text) => push(text, 'its01-dg-text')));
  if (box.text) its06Wrap(box.text, textMax).forEach((text) => push(text, 'its01-dg-text'));
  return out;
}
function its06BoxHeight(box, w) {
  const lines = its06BoxLines(box, w);
  const used = lines.length ? lines[lines.length - 1].dy + ITS06_DG.lh : 0;
  return ITS06_DG.pad * 2 + used + 4;
}
// A small padlock drawn from shapes: a body and a shackle.
function its06Lock(x, y) {
  return `<path class="its06-dg-lock-arc" d="M${x + 3} ${y + 8} v-3 a4 4 0 0 1 8 0 v3"/><rect class="its06-dg-lock" x="${x}" y="${y + 8}" width="14" height="10" rx="2"/>`;
}
function its06Box(box, x, y, w, h) {
  // gone = a dashed outline (access taken away); hl = the highlighted box.
  const cls = box.gone ? ' its06-dg-gone' : (box.hl ? ' its01-dg-hl' : '');
  const text = its06BoxLines(box, w).map((line) => `<text class="${line.cls}" x="${x + ITS06_DG.pad + line.dx}" y="${y + ITS06_DG.pad + ITS06_DG.title - 1 + line.dy}">${esc(line.text)}</text>`).join('');
  const lock = box.lock ? its06Lock(x + w - ITS06_DG.pad - 14, y + ITS06_DG.pad - 2) : '';
  return `<rect class="its01-dg-box${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="10"/>${text}${lock}`;
}
function its06Arrow(x1, y1, x2, y2, id) {
  return `<line class="its01-dg-line" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-end="url(#${id})"/>`;
}
// A plain line, no arrow head: it only joins two boxes.
function its06Line(x1, y1, x2, y2) {
  return `<line class="its01-dg-line" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
}
function its06Markers(id) {
  return `<defs><marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="its01-dg-head" d="M0,0 L10,5 L0,10 z"/></marker></defs>`;
}
function its06Svg(key, layout, width, height, body) {
  const d = ITS06_DIAGRAMS[key];
  return `<svg class="its01-dg-${layout}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(d.title)}" aria-describedby="its06-dg-${key}-desc" focusable="false">${body}</svg>`;
}
// A small label: anchor 'middle' centres it on x.
function its06Label(text, x, y, anchor) {
  return `<text class="its01-dg-label" x="${x}" y="${y}"${anchor ? ` text-anchor="${anchor}"` : ''}>${esc(text)}</text>`;
}
// Plain text lines, one per wrapped line, starting at y.
function its06TextLines(text, max, x, y, anchor, cls) {
  return its06Wrap(text, max).map((line, i) => `<text class="${cls || 'its01-dg-text'}" x="${x}" y="${y + i * ITS06_DG.lh}"${anchor ? ` text-anchor="${anchor}"` : ''}>${esc(line)}</text>`).join('');
}
// A heading in the title style.
function its06Heading(text, x, y) {
  return `<text class="its01-dg-title" x="${x}" y="${y}">${esc(text)}</text>`;
}
// The strip under a diagram: one full-width highlighted box.
function its06Strip(text, y, width) {
  const box = { text, hl: true };
  const h = its06BoxHeight(box, width);
  return { svg: its06Box(box, 0, y, width, h), h };
}
// A simple person: a head and shoulders, drawn at centre x, top y.
function its06UserIcon(cx, top) {
  return `<circle class="its06-dg-icon" cx="${cx}" cy="${top + 9}" r="9"/><path class="its06-dg-icon" d="M${cx - 16} ${top + 40} Q${cx - 16} ${top + 22} ${cx} ${top + 22} Q${cx + 16} ${top + 22} ${cx + 16} ${top + 40} Z"/>`;
}

function its06StatusSvg(layout) {
  ITS06_DG = HdeskLearn.DG[layout];
  const d = ITS06_DIAGRAMS.status;
  const id = `its06-dg-status-${layout}-arrow`;
  const [s1, s2] = d.steps;
  const branches = d.branches.map((b) => ({ title: b.label, sub: b.approval, lines: [b.text] }));
  let body = its06Markers(id);

  if (layout === 'wide') {
    const width = 768, top = 4, w1 = 230, x2 = 300, w2 = width - x2;
    const sh = Math.max(its06BoxHeight(s1, w1), its06BoxHeight(s2, w2));
    body += its06Box(s1, 0, top, w1, sh) + its06Box(s2, x2, top, w2, sh);
    body += its06Arrow(w1 + 2, top + sh / 2, x2 - 2, top + sh / 2, id);
    const gap = 12, cw = (width - 3 * gap) / 4, busY = top + sh + 30, boxTop = busY + 24;
    const cxs = branches.map((_, i) => i * (cw + gap) + cw / 2);
    body += its06Line(x2 + w2 / 2, top + sh, x2 + w2 / 2, busY);
    body += its06Line(cxs[0], busY, cxs[cxs.length - 1], busY);
    cxs.forEach((cx) => { body += its06Arrow(cx, busY, cx, boxTop - 2, id); });
    const h = Math.max(...branches.map((b) => its06BoxHeight(b, cw)));
    branches.forEach((b, i) => { body += its06Box(b, i * (cw + gap), boxTop, cw, h); });
    const strip = its06Strip(d.strip, boxTop + h + 18, width);
    body += strip.svg;
    return its06Svg('status', layout, width, boxTop + h + 18 + strip.h + 4, body);
  }

  const width = 320, x = 10, w = 300, cx = 160, trunkX = 16, bx = 30, bw = 280;
  let y = 4;
  const h1 = its06BoxHeight(s1, w);
  body += its06Box(s1, x, y, w, h1);
  y += h1;
  body += its06Arrow(cx, y + 2, cx, y + 22, id);
  y += 24;
  const h2 = its06BoxHeight(s2, w);
  body += its06Box(s2, x, y, w, h2);
  y += h2;
  const trunkTop = y;
  y += 16;
  const spots = branches.map((b) => {
    const h = its06BoxHeight(b, bw);
    const spot = { b, y, h };
    y += h + 12;
    return spot;
  });
  // The joining lines first, so the boxes sit on top of them.
  const lastMid = spots[spots.length - 1].y + spots[spots.length - 1].h / 2;
  body += its06Line(trunkX, trunkTop, trunkX, lastMid);
  spots.forEach((s) => { body += its06Arrow(trunkX, s.y + s.h / 2, bx - 2, s.y + s.h / 2, id); });
  spots.forEach((s) => { body += its06Box(s.b, bx, s.y, bw, s.h); });
  y += 6;
  const strip = its06Strip(d.strip, y, w);
  body += `<g transform="translate(${x} 0)">${strip.svg}</g>`;
  return its06Svg('status', layout, width, y + strip.h + 4, body);
}

// One column of the joiner, mover, leaver diagram: a person and a label, then
// one box per group. Returns the drawing and its height.
function its06JmlColumn(column, x, y, w) {
  let svg = its06UserIcon(x + 22, y) + its06Heading(column.label, x + 52, y + 27);
  let cy = y + 54;
  column.items.forEach((item) => {
    const box = {
      title: item.text, mark: { text: item.mark, kind: item.kind }, lines: item.note ? [item.note] : [],
      lock: item.lock === true, gone: item.kind === 'removed', hl: item.kind === 'stays',
    };
    const h = its06BoxHeight(box, w);
    svg += its06Box(box, x, cy, w, h);
    cy += h + 10;
  });
  return { svg, h: cy - 10 - y };
}

function its06JmlSvg(layout) {
  ITS06_DG = HdeskLearn.DG[layout];
  const d = ITS06_DIAGRAMS.jml;
  if (layout === 'wide') {
    const width = 768, colW = 240, step = 264, top = 4;
    let body = '';
    let tallest = 0;
    d.columns.forEach((column, i) => {
      const col = its06JmlColumn(column, i * step, top, colW);
      body += col.svg;
      tallest = Math.max(tallest, col.h);
    });
    return its06Svg('jml', layout, width, top + tallest + 4, body);
  }
  const width = 320, x = 10, w = 300;
  let body = '';
  let y = 4;
  d.columns.forEach((column) => {
    const col = its06JmlColumn(column, x, y, w);
    body += col.svg;
    y += col.h + 22;
  });
  return its06Svg('jml', layout, width, y - 22 + 4, body);
}

function its06HybridSvg(layout) {
  ITS06_DG = HdeskLearn.DG[layout];
  const d = ITS06_DIAGRAMS.hybrid;
  const id = `its06-dg-hybrid-${layout}-arrow`;
  let body = its06Markers(id);

  if (layout === 'wide') {
    const width = 768, top = 4, lw = 190, rx = 410, rw = 190, tileX = 648, tileW = 120, trunkX = 624, tileGap = 10;
    const tiles = d.apps.map((title) => ({ title }));
    const tileH = its06BoxHeight(tiles[0], tileW);
    const tilesH = tiles.length * tileH + (tiles.length - 1) * tileGap;
    const boxH = Math.max(its06BoxHeight(d.left, lw), its06BoxHeight(d.right, rw));
    const blockH = Math.max(tilesH, boxH);
    const midY = top + blockH / 2;
    body += its06Box(d.left, 0, midY - boxH / 2, lw, boxH) + its06Box(d.right, rx, midY - boxH / 2, rw, boxH);
    body += its06Arrow(lw + 8, midY, rx - 8, midY, id);
    const arrowLines = its06Wrap(d.arrow, 22);
    arrowLines.forEach((line, i) => { body += its06Label(line, (lw + rx) / 2, midY + 24 + i * ITS06_DG.llh, 'middle'); });
    const tileTop = midY - tilesH / 2;
    const mids = tiles.map((_, i) => tileTop + i * (tileH + tileGap) + tileH / 2);
    body += its06Line(rx + rw, midY, trunkX, midY) + its06Line(trunkX, mids[0], trunkX, mids[mids.length - 1]);
    mids.forEach((m) => { body += its06Arrow(trunkX, m, tileX - 2, m, id); });
    tiles.forEach((tile, i) => { body += its06Box(tile, tileX, tileTop + i * (tileH + tileGap), tileW, tileH); });
    const y0 = Math.max(top + blockH, midY + 24 + arrowLines.length * ITS06_DG.llh);
    let y = y0 + 24;
    body += its06Heading(d.consolesLabel, 0, y + 14);
    y += 26;
    const gap = 24, cw = (width - gap) / 2;
    const ch = Math.max(...d.consoles.map((c) => its06BoxHeight(c, cw)));
    d.consoles.forEach((c, i) => { body += its06Box(c, i * (cw + gap), y, cw, ch); });
    return its06Svg('hybrid', layout, width, y + ch + 4, body);
  }

  // Narrow: one column. 14 characters: the label starts at x 174, so a longer
  // line runs past 320. The three apps stack on a trunk, as in the status flow.
  const width = 320, x = 10, w = 300, cx = 160, trunkX = 16, bx = 30, bw = 280;
  let y = 4;
  const lh = its06BoxHeight(d.left, w);
  body += its06Box(d.left, x, y, w, lh);
  y += lh;
  const arrowLines = its06Wrap(d.arrow, 14);
  const arrowLen = Math.max(54, arrowLines.length * ITS06_DG.llh + 20);
  body += its06Arrow(cx, y + 2, cx, y + arrowLen - 2, id);
  arrowLines.forEach((line, i) => { body += its06Label(line, cx + 14, y + 24 + i * ITS06_DG.llh); });
  y += arrowLen;
  const rh = its06BoxHeight(d.right, w);
  body += its06Box(d.right, x, y, w, rh);
  y += rh;
  const trunkTop = y;
  y += 16;
  const tiles = d.apps.map((title) => ({ title }));
  const tileH = its06BoxHeight(tiles[0], bw);
  const mids = tiles.map((_, i) => y + i * (tileH + 10) + tileH / 2);
  body += its06Line(trunkX, trunkTop, trunkX, mids[mids.length - 1]);
  mids.forEach((m) => { body += its06Arrow(trunkX, m, bx - 2, m, id); });
  tiles.forEach((tile, i) => { body += its06Box(tile, bx, y + i * (tileH + 10), bw, tileH); });
  y += tiles.length * (tileH + 10) + 14;
  body += its06Heading(d.consolesLabel, x, y + 14);
  y += 26;
  d.consoles.forEach((c) => {
    const h = its06BoxHeight(c, w);
    body += its06Box(c, x, y, w, h);
    y += h + 12;
  });
  return its06Svg('hybrid', layout, width, y - 12 + 4, body);
}

function its06PhonesSvg(layout) {
  ITS06_DG = HdeskLearn.DG[layout];
  const d = ITS06_DIAGRAMS.phones;
  const id = `its06-dg-phones-${layout}-arrow`;
  const g = ITS06_DG;
  const lh = g.lh;
  const wide = layout === 'wide';
  // Wide: the two phones side by side. Narrow: one above the other, with a
  // trunk down the left side joining both to the gate.
  const width = wide ? 768 : 320;
  const wz = wide ? 300 : 280;
  const gapX = 48;
  const left = wide ? (width - (2 * wz + gapX)) / 2 : 30;
  const pw = wz - 20;
  const zw = pw - 16;
  const top = 4;
  const tileH = lh + 10;
  const titleMax = its06Max(pw - 16, g.title);
  const companyTitle = its06Wrap(d.company.label, titleMax);
  const personalTitle = its06Wrap(d.personal.label, titleMax);
  const zoneLabel = its06Wrap(d.personal.zone, its06Max(zw - 16, g.text));
  const companyLabel = its06Wrap(d.company.zone, its06Max(wz - 20, g.text));
  const apps = d.personal.apps.length;
  const zoneH = 8 + zoneLabel.length * lh + apps * (tileH + 6) + 4;
  const companyPhoneH = 12 + companyTitle.length * lh + 12;
  const personalPhoneH = 12 + personalTitle.length * lh + 8 + zoneH + 12;
  // Company phone: the whole phone sits inside the shaded box.
  const companyBoxH = 10 + companyPhoneH + 8 + companyLabel.length * lh + 8;
  const x1 = left;
  const cx1 = x1 + wz / 2;
  const py1 = top + 10;
  // Personal phone: only a small shaded box with two apps is inside it.
  const x2 = wide ? left + wz + gapX : left;
  const cx2 = x2 + wz / 2;
  const py2 = (wide ? top : top + companyBoxH + 26) + 10;
  const companyBottom = top + companyBoxH;
  const personalBottom = py2 + personalPhoneH;
  let body = its06Markers(id);

  const gate = { title: d.gate, hl: true };
  const gateW = wide ? 300 : wz, gateX = wide ? (width - gateW) / 2 : left;
  const mail = { title: d.mail };
  const mailW = 200, mailX = (width - mailW) / 2;
  const gateH = its06BoxHeight(gate, gateW);
  const mailH = its06BoxHeight(mail, mailW);
  let gateTop;
  // The joining lines first, so the shapes sit on top of them.
  if (wide) {
    const busY = Math.max(companyBottom, personalBottom) + 26;
    gateTop = busY + 28;
    body += its06Line(cx1, companyBottom, cx1, busY) + its06Line(cx2, personalBottom, cx2, busY) + its06Line(cx1, busY, cx2, busY);
    body += its06Arrow(width / 2, busY, width / 2, gateTop - 2, id);
  } else {
    const trunkX = 12;
    const companyMid = top + companyBoxH / 2;
    const personalMid = py2 + personalPhoneH / 2;
    gateTop = personalBottom + 30;
    const gateMid = gateTop + gateH / 2;
    body += its06Line(trunkX, companyMid, left, companyMid) + its06Line(trunkX, personalMid, left, personalMid) + its06Line(trunkX, companyMid, trunkX, gateMid);
    body += its06Arrow(trunkX, gateMid, gateX - 2, gateMid, id);
  }
  const mailTop = gateTop + gateH + 28;
  body += its06Arrow(wide ? width / 2 : mailX + mailW / 2, gateTop + gateH, wide ? width / 2 : mailX + mailW / 2, mailTop - 2, id);
  const height = mailTop + mailH + 4;

  body += `<rect class="its06-dg-zone" x="${x1}" y="${top}" width="${wz}" height="${companyBoxH}" rx="14"/>`;
  body += `<rect class="its06-dg-phone" x="${x1 + 10}" y="${py1}" width="${pw}" height="${companyPhoneH}" rx="14"/>`;
  companyTitle.forEach((line, i) => { body += `<text class="its01-dg-title" x="${cx1}" y="${py1 + 12 + g.title - 1 + i * lh}" text-anchor="middle">${esc(line)}</text>`; });
  companyLabel.forEach((line, i) => { body += `<text class="its01-dg-sub" x="${cx1}" y="${py1 + companyPhoneH + 8 + g.text + i * lh}" text-anchor="middle">${esc(line)}</text>`; });

  body += `<rect class="its06-dg-phone" x="${x2 + 10}" y="${py2}" width="${pw}" height="${personalPhoneH}" rx="14"/>`;
  personalTitle.forEach((line, i) => { body += `<text class="its01-dg-title" x="${cx2}" y="${py2 + 12 + g.title - 1 + i * lh}" text-anchor="middle">${esc(line)}</text>`; });
  const zx = x2 + 10 + 8, zy = py2 + 12 + personalTitle.length * lh + 8;
  body += `<rect class="its06-dg-zone" x="${zx}" y="${zy}" width="${zw}" height="${zoneH}" rx="10"/>`;
  zoneLabel.forEach((line, i) => { body += `<text class="its01-dg-sub" x="${zx + zw / 2}" y="${zy + 4 + g.text + i * lh}" text-anchor="middle">${esc(line)}</text>`; });
  d.personal.apps.forEach((app, i) => {
    const ty = zy + 8 + zoneLabel.length * lh + i * (tileH + 6);
    body += `<rect class="its06-dg-app" x="${zx + 8}" y="${ty}" width="${zw - 16}" height="${tileH}" rx="6"/><text class="its01-dg-text" x="${zx + zw / 2}" y="${ty + tileH / 2 + 6}" text-anchor="middle">${esc(app)}</text>`;
  });

  body += its06Box(gate, gateX, gateTop, gateW, gateH) + its06Box(mail, mailX, mailTop, mailW, mailH);
  return its06Svg('phones', layout, width, height, body);
}

const ITS06_DIAGRAM_DRAW = { status: its06StatusSvg, jml: its06JmlSvg, hybrid: its06HybridSvg, phones: its06PhonesSvg };

/* ------------------------------------------------------ Account-status card sort */

/* Four account snapshots, each put in a box by a button under the card. A
 * wrong box says why (its line is keyed by the box, and never names the right
 * one) and the student picks again; the right box shows that card's line. No
 * score. It is complete once every card is in its right box. Dates are
 * relative, never a calendar date. */
const ITS06_CARD_SORT = {
  title: 'Account-status card sort',
  intro: 'Read each account’s fields, then put it in the box that matches what you see: pick a box under each card. Active means nothing needs fixing today. Not graded: a wrong box tells you why, and you try again.',
  buckets: ['Locked', 'Disabled', 'Password expired', 'Active'],
  whyNot: {
    Locked: 'Look at the Locked out field. This box needs a Yes there, and this card doesn’t show one.',
    Disabled: 'Look at the Enabled field and the history. This box is for an account someone turned off, and this card isn’t one.',
    'Password expired': 'Look for Password expired: Yes. This box is for a password past its 90 days, and this card doesn’t show Yes there.',
    Active: 'This account has something to read again. Check each field and its history before you call it fine.',
  },
  cards: [
    { id: 'wes', name: 'Wes Turner', answer: 'Locked',
      fields: [['Locked out', 'Yes'], ['Enabled', 'Yes'], ['Account expires', 'Never'], ['Password expired', 'No'], ['Last bad password attempt', '08:42']],
      why: 'Five wrong passwords locked it. Verify him, then unlock once. If it locks again, find the source first.' },
    { id: 'kofi', name: 'Kofi Mensah', answer: 'Disabled',
      fields: [['Locked out', 'No'], ['Enabled', 'No'], ['History', 'Disabled by HR — leaver, last week']],
      why: 'A leaver stays disabled. Only HR can change that.' },
    { id: 'ruth', name: 'Ruth Adeyemi', answer: 'Password expired',
      fields: [['Locked out', 'No'], ['Enabled', 'Yes'], ['Password expired', 'Yes'], ['Password last set', '91 days ago']],
      why: 'She changes it at sign-in; if she can’t, self-service, then KB-0104.' },
    { id: 'dev', name: 'Dev Raman', role: 'Contractor', answer: 'Active',
      fields: [['Locked out', 'No'], ['Enabled', 'Yes'], ['Account expires', 'in 9 days'], ['Sponsor', 'Leah Brooks'], ['Password expired', 'No']],
      why: 'Nothing to fix today. His end date and his sponsor are on the account: when it ends, only Leah can approve more time.' },
  ],
};

/* ------------------------------------------------------- Knowledge checks */

/* Four checks, each a screen of its own drawn by the engine (steps 8.10 to
 * 8.13). The student answers every question with no feedback, submits, then
 * sees every result at once: a right answer shows its why line, a wrong answer
 * its ifWrong line (never the right answer). ifWrong is keyed by the choice's
 * place in the data and has null on the right answer. The engine shuffles the
 * questions and the choices on every attempt, so no line refers to a choice by
 * its place. Saved picks keep the written numbers.
 *   - learn (8.10): six program questions. Complete at 5 of 6.
 *   - aplus (8.11): twelve questions on A+ Core 1 objectives 1.3 and 4.2.
 *   - aplusCloud (8.12): twelve on A+ Core 2 1.11 and 2.8.
 *   - aplusPhone (8.13): twelve on A+ Core 2 3.2 and 3.3.
 * Each A+ Check is complete at 9 of 12 (70%). */
const ITS06_CHECKS = {
  learn: {
    title: 'Knowledge Check',
    questions: [
      { q: 'You unlocked a user’s account ten minutes ago, and it is locked again. What do you do next?',
        choices: ['Unlock it again', 'Read Lockout details for the source before you unlock it', 'Reset the password', 'Disable the account'], answer: 1,
        why: 'Something is still trying an old password; unlock only after the source is fixed (Lesson 8.1, KB-0103).',
        ifWrong: ['It will lock again within minutes.', null, 'A new password doesn’t stop a device trying the old one.', 'Disabling stops the user working and fixes nothing.'] },
      { q: 'An account is disabled, and its history says “Leaver — HR”. The caller’s former manager asks you to re-enable it for one week. What do you do?',
        choices: ['Enable it for one week, as the manager asked', 'Leave it disabled, and send the manager to HR', 'Reset the password so the manager can read the mail', 'Unlock it, because the manager is a verified employee'], answer: 1,
        why: 'Disabled is a decision, not a fault; only the HR record that approves it allows an enable (Table 1 in Lesson 8.1).',
        ifWrong: ['Read the account’s history: how long someone wants access doesn’t change what it records.', null, 'This doesn’t apply: the account isn’t locked, and its password isn’t the problem.', 'This doesn’t apply: the account isn’t locked, and its password isn’t the problem.'] },
      { q: 'A user moved from Sales to Finance. Which change follows least privilege?',
        choices: ['Add the Finance groups and keep the Sales groups in case they’re needed', 'Add the Finance groups and remove the Sales groups', 'Add them to Domain Admins until it settles', 'Make them a local administrator'], answer: 1,
        why: 'A mover gains the new role’s access and loses the old role’s (Lesson 8.2, Table 3).',
        ifWrong: ['“In case” isn’t a job need.', null, 'This gives far more than the job needs (KB-0058).', 'This gives far more than the job needs (KB-0058).'] },
      { q: 'You added a user to the group for a folder. They still can’t open it. What is the most likely reason?',
        choices: ['The file server is down', 'They haven’t signed out and back in', 'Their license was removed', 'Their password expired'], answer: 1,
        why: 'Windows reads groups at sign-in; `whoami /groups` shows what their sign-in has (Lesson 8.2).',
        ifWrong: ['Everyone else would be affected.', null, 'A license controls Microsoft 365 apps, not a file share.', 'They’d be asked to change it at sign-in.'] },
      { q: 'An email from a personal address says “It’s Priya from Sales, please reset my MFA ASAP.” What do you do first?',
        choices: ['Reset it now, because she sounds rushed and it is urgent', 'Reply to the personal address to ask for her employee ID', 'Verify Priya through the directory, and don’t act on the email', 'Forward the email to her manager and wait for the answer'], answer: 2,
        why: 'An MFA reset is how accounts are taken over, so it needs strong verification through the directory (KB-0065, Table 2 in Lesson 8.1).',
        ifWrong: ['Anyone can type a name into an email.', 'Replying to the personal address talks to whoever sent it.', null, 'A manager can’t tell you who sent that email.'] },
      { q: 'A user opens the support@ mailbox but her replies go out from her own address. What is missing?',
        choices: ['Read and manage (Full Access)', 'Send as', 'Distribution list membership', 'A license for the mailbox'], answer: 1,
        why: 'Full Access opens the mailbox; Send as sends from it (Table 4 in Lesson 8.3, KB-0107).',
        ifWrong: ['She has it: she can open the mailbox.', null, 'A list copies mail to its members. That isn’t what is missing here.', 'A shared mailbox needs no license.'] },
    ],
  },
  aplus: {
    title: 'A+ Check: Phone Networks and Cloud',
    questions: [
      { q: 'A company wants to enforce a PIN on its company phones and be able to wipe one that is lost. What should it use?',
        choices: ['A VPN on every phone', 'Mobile device management (MDM)', 'NFC tags on the office doors', 'A company Wi-Fi hotspot'], answer: 1,
        why: 'MDM (Northstar uses Intune) enrolls the whole company phone, enforces settings such as the PIN, and can wipe it (Lesson 8.4, Table 5).',
        ifWrong: ['A VPN protects network traffic; it doesn’t manage the phone.', null, 'NFC is a short-range tap connection, such as paying with a phone.', 'A hotspot shares the phone’s cellular data with another device.'] },
      { q: 'On employees’ personal phones, a company wants to protect only its work apps and their data, not the whole phone. Which approach fits?',
        choices: ['A full-device wipe policy', 'App protection for the work apps (MAM)', 'Turning off the camera', 'Removing the app store'], answer: 1,
        why: 'On a personal phone (BYOD), app protection manages only the work apps; a wipe removes only their data (Table 5 in Lesson 8.4).',
        ifWrong: ['Wiping a personal phone would erase the employee’s own photos and apps.', null, 'This controls the whole phone, which a company doesn’t do on a personal one.', 'This controls the whole phone, which a company doesn’t do on a personal one.'] },
      { q: 'A user is pairing a new Bluetooth headset with their phone. The phone finds the headset and asks for a code. What should the user do?',
        choices: ['Enter the PIN from the headset’s guide (often 0000), then test with a call', 'Turn Wi-Fi off so it can’t interfere, then try again', 'Reset the phone’s network settings, then pair it again', 'Turn on location services so the phone can find the headset'], answer: 0,
        why: 'Pairing is: on, pairing mode, find it, PIN, test (Lesson 8.4, Table 6).',
        ifWrong: [null, 'This doesn’t affect Bluetooth pairing.', 'Resetting network settings removes every saved Wi-Fi and Bluetooth device; it’s a last resort, not a pairing step.', 'This doesn’t affect Bluetooth pairing.'] },
      { q: 'A user’s company phone stopped getting work mail this morning. Their laptop is fine. Intune shows the phone is **not compliant: OS version below minimum**. What fixes it?',
        choices: ['Remove the user from the compliance policy', 'Install the update on the phone, then tap Check status in Company Portal', 'Reset the user’s password', 'Have the user add their work mail to a personal mail app'], answer: 1,
        why: 'Conditional Access lets only compliant company phones get work mail; the fix is on the phone (Lesson 8.4, KB-0105).',
        ifWrong: ['Taking someone out of a security policy to get them working is never Tier 1’s call.', null, 'The password isn’t the problem; the laptop proves it works.', 'That moves company mail outside company protection.'] },
      { q: 'A user has a 5 GB monthly data plan, and OneDrive uploads their work photos all day. Which setting helps most?',
        choices: ['Turn on the hotspot', 'Set OneDrive to upload on Wi-Fi only', 'Turn on location services', 'Pair a Bluetooth device'], answer: 1,
        why: 'A data cap limits cellular data each month; large uploads belong on Wi-Fi (Table 6 in Lesson 8.4).',
        ifWrong: ['A hotspot uses more cellular data, not less.', null, 'This doesn’t change how much data uploads use.', 'This doesn’t change how much data uploads use.'] },
      { q: 'A maps app shows a user’s position to within a few meters outdoors, but only roughly inside a large building. What explains it?',
        choices: ['GPS is precise outdoors; indoors the phone falls back to cellular location', 'The SIM card is failing, so the signal drops indoors', 'Bluetooth is off, so the phone can’t use nearby beacons', 'The data cap has been reached, so the map loads slowly'], answer: 0,
        why: 'GPS uses satellites and needs a view of the sky; cellular location uses nearby towers and is rougher (Table 6 in Lesson 8.4).',
        ifWrong: [null, 'A failing SIM drops calls and data; it doesn’t change accuracy.', 'Bluetooth isn’t used for outdoor position.', 'A data cap is about how much data you use, not how a position is found.'] },
      { q: 'Northstar pays per user per month for Microsoft 365 apps that Microsoft hosts and updates. Which cloud model is this?',
        choices: ['IaaS', 'PaaS', 'SaaS', 'A private cloud'], answer: 2,
        why: 'A finished app you just use, with the provider running everything behind it, is software as a service (Lesson 8.3).',
        ifWrong: ['With IaaS you rent servers and manage the operating system.', 'PaaS is a platform for code you write.', null, 'A private cloud is run for one organization; Microsoft 365 is shared by many.'] },
      { q: 'Northstar keeps user accounts in its own Active Directory and syncs them to Entra ID for Microsoft 365. Which cloud deployment is this?',
        choices: ['Public', 'Private', 'Hybrid', 'Community'], answer: 2,
        why: 'On-site systems and a public cloud service used together are a hybrid cloud (Lesson 8.3, One identity, two places).',
        ifWrong: ['That name leaves out part of the setup in the question.', 'Private means a cloud run for Northstar alone.', null, 'A community cloud is shared by organizations with the same needs.'] },
      // Added 2026-12-29 (Lesson 8.5).
      { q: 'A phone is stolen, and the carrier offers to block the device itself so that no other SIM works in it. Which number does the carrier need?',
        choices: ['The IMEI', 'The phone number', 'The Wi-Fi password', 'The Bluetooth PIN'], answer: 0,
        why: 'It belongs to the device, whatever SIM is inside.',
        ifWrong: [null, 'It moves to the replacement phone with the plan.', 'It lets a device join one network.', 'It pairs two nearby devices.'] },
      { q: 'A traveler’s phone has no slot for a card, and she wants to add a second carrier’s plan for a trip. What does the phone need to support?',
        choices: ['NFC', 'eSIM', 'GPS', 'Tethering'], answer: 1,
        why: 'The plan is loaded onto a chip that is already in the phone.',
        ifWrong: ['That is for taps at very short range.', null, 'That finds a position.', 'That shares a connection with another device.'] },
      { q: 'A company rents virtual servers from a cloud provider. The provider runs the hardware, and the company installs and patches the operating systems. Which model is this?',
        choices: ['SaaS', 'PaaS', 'IaaS', 'Community cloud'], answer: 2,
        why: 'You rent the machines and manage what runs on them.',
        ifWrong: ['There the provider runs the finished app.', 'There the provider runs the operating system too.', null, 'That says who shares a cloud, not what you rent.'] },
      { q: 'A company switches off half of its cloud servers for the holidays, and that month’s bill is much lower. Which cloud characteristic does this show?',
        choices: ['Multitenancy', 'File synchronization', 'Ingress', 'Metered utilization'], answer: 3,
        why: 'You pay for what you use.',
        ifWrong: ['That is about keeping customers apart.', 'That keeps files the same on every device.', 'That is data moving into the cloud.', null] },
    ],
  },
  // Steps 8.12 and 8.13 (2026-12-29).
  aplusCloud: {
    title: 'A+ Check: Cloud Tools and Securing Phones',
    questions: [
      { q: 'A consultant’s laptop has a small drive. She needs one project folder from the company’s cloud storage on it, and not the other 300 GB. What should be configured?',
        choices: ['Selective folder sync', 'A larger mailbox', 'A screen lock', 'Videoconferencing'], answer: 0,
        why: 'Only the folders she picks are kept on the laptop.',
        ifWrong: [null, 'Mail space does not change what the drive holds.', 'It protects the laptop. It frees no space.', 'That is for meetings.'] },
      { q: 'A company keeps its user accounts in Active Directory and wants the same names and passwords to work in its cloud apps. What must be set up?',
        choices: ['Presentation tools', 'A data cap', 'A distribution list', 'Identity synchronization'], answer: 3,
        why: 'It copies the accounts to the cloud directory.',
        ifWrong: ['They make slides.', 'It limits a phone plan.', 'It copies mail to a group.', null] },
      { q: 'A new employee can sign in to the cloud portal, but every app says she has no subscription. What is missing?',
        choices: ['A second monitor', 'A license assignment', 'Administrator rights', 'A new password'], answer: 1,
        why: 'The account exists. Nothing has been turned on for it.',
        ifWrong: ['The apps do not need one.', null, 'She does not need them to use mail.', 'She is already signed in.'] },
      { q: 'Staff in three cities must see each other, share a screen and talk, all at once. Which type of cloud tool do they need?',
        choices: ['Spreadsheets', 'Word processing', 'Videoconferencing', 'Email'], answer: 2,
        why: 'It carries picture, sound and a shared screen.',
        ifWrong: ['They hold numbers and lists.', 'It is for writing documents.', null, 'It is not live.'] },
      { q: 'A user saves a report on her PC’s desktop at work. At home, the report is not in her cloud storage. Other files are. What is the most likely reason?',
        choices: ['Her home internet is too slow', 'The Desktop folder is not included in the backup', 'The report is a spreadsheet', 'Her license has expired'], answer: 1,
        why: 'Only synced folders reach the cloud.',
        ifWrong: ['The other files arrived.', null, 'Every type of file can sync.', 'Then no files would show.'] },
      { q: 'A manager is sure his company phone is somewhere in the building, but it is on silent. What helps him find it without losing any data?',
        choices: ['A remote wipe', 'An antimalware scan', 'A locator application', 'A new configuration profile'], answer: 2,
        why: 'It shows the phone on a map and can make it ring.',
        ifWrong: ['It erases the phone, and it still has to be found.', 'It looks for harmful apps, not for phones.', null, 'It changes settings.'] },
      { q: 'Which feature slows down a thief who keeps guessing a phone’s PIN?',
        choices: ['Failed log-in attempts restrictions', 'Patch management', 'A remote backup application', 'Content filtering'], answer: 0,
        why: 'The phone waits longer after each wrong try, or erases itself.',
        ifWrong: [null, 'It installs updates.', 'It keeps a copy of the data.', 'It blocks websites.'] },
      { q: 'Before a phone may open company mail, it must have a PIN, encryption and a current OS version. What does the exam call this list of rules?',
        choices: ['A locator application', 'Remote backup', 'Content filtering', 'Profile security requirements'], answer: 3,
        why: 'A phone that fails one of them is refused.',
        ifWrong: ['It shows where a phone is.', 'It keeps a copy of the phone’s data.', 'It blocks websites.', null] },
      { q: 'An employee may use her own phone for work mail if she accepts a PIN on the mail app. The company can remove the mail app’s data, but nothing else. Which policy is this?',
        choices: ['Corporate-owned', 'BYOD', 'Developer mode', 'Screen sharing'], answer: 1,
        why: 'She brings her own device, and only the work part is managed.',
        ifWrong: ['Then the company would own and manage the whole phone.', null, 'That is a setting for people who build apps.', 'It shows a screen to others.'] },
      { q: 'A phone’s maker releases a fix for a serious weakness in the phone’s operating system. What protects the company’s phones?',
        choices: ['Uninstalling a few apps', 'A stronger pattern lock', 'Turning Bluetooth off at night', 'Installing the OS update'], answer: 3,
        why: 'It closes the weakness.',
        ifWrong: ['The weakness is in the operating system.', 'It does not repair software.', 'The weak spot is still there.', null] },
      { q: 'Which screen lock gives a phone **no** protection from a person who picks it up?',
        choices: ['A six-digit PIN', 'A fingerprint', 'Swipe', 'Facial recognition with a PIN behind it'], answer: 2,
        why: 'It opens for anyone.',
        ifWrong: ['They would have to guess it.', 'They don’t have the finger.', null, 'It checks who is looking.'] },
      { q: 'A company buys phones for its delivery drivers. It enrolls each one, chooses its apps and can erase the whole phone. What does the exam call this kind of phone?',
        choices: ['Corporate-owned', 'Bring your own device', 'App protection only', 'A locator application'], answer: 0,
        why: 'The company owns the phone, so it manages all of it.',
        ifWrong: [null, 'There, the employee owns the phone.', 'That manages only the work apps on someone’s own phone.', 'It finds a phone. It says nothing about who owns it.'] },
    ],
  },
  aplusPhone: {
    title: 'A+ Check: Phone Troubleshooting',
    questions: [
      { q: 'One app closes by itself a few seconds after it opens. Every other app is fine. What should the technician try first?',
        choices: ['Replace the battery', 'Factory reset the phone', 'Force stop the app and check for an update', 'Change the carrier'], answer: 2,
        why: 'The problem is in one app.',
        ifWrong: ['Other apps run normally.', 'That is the last step, not the first.', null, 'One app’s crash is not a signal problem.'] },
      { q: 'A user cannot install a new app. The message says there is not enough space. What fixes this?',
        choices: ['Remove unused files or apps', 'Turn up the brightness', 'Pair the phone again', 'Turn off autorotate'], answer: 0,
        why: 'The new app then has room.',
        ifWrong: [null, 'It uses more power and frees nothing.', 'Pairing is for Bluetooth.', 'It has nothing to do with storage.'] },
      { q: 'A phone gets hot and slow whenever one game runs in the background, and the battery is empty by 3 PM. What is the best first step?',
        choices: ['Buy a second charger for the afternoon', 'Turn off NFC and Bluetooth to save power', 'Replace the SIM card with a new one', 'Stop the game from running in the background'], answer: 3,
        why: 'It is what works the phone hard.',
        ifWrong: ['It hides the problem.', 'It uses very little power.', 'It has nothing to do with the game.', null] },
      { q: 'A driver’s phone paired with her truck’s speakers last week. Today it won’t connect, though Bluetooth is on and the speakers are on. What should she try next?',
        choices: ['Join a different Wi-Fi network', 'Forget the speakers on the phone, and pair them again', 'Update every app', 'Turn on the hotspot'], answer: 1,
        why: 'It clears a bad pairing.',
        ifWrong: ['The speakers use Bluetooth.', null, 'The apps are not part of the pairing.', 'It shares internet, not sound.'] },
      { q: 'A shopper’s phone won’t pay at a tap terminal, but her card works. Wi-Fi and calls work on the phone. What should she check?',
        choices: ['That NFC is turned on', 'That the hotspot is on', 'That the screen can turn', 'That the headset is charged'], answer: 0,
        why: 'Tap to pay uses it.',
        ifWrong: [null, 'Paying does not share internet.', 'The terminal does not mind.', 'It plays no part in paying.'] },
      { q: 'A user holds a phone sideways, and nothing on it turns: not photos, not the browser. It worked yesterday. What is the most likely cause?',
        choices: ['The phone needs more storage', 'Every app has crashed', 'The carrier has an outage', 'Rotation lock was turned on'], answer: 3,
        why: 'One tap in the quick settings does it.',
        ifWrong: ['Storage does not turn a screen.', 'They still open.', 'Rotation needs no signal.', null] },
      { q: 'A user finds a “free” copy of a paid app on a website and installs it. Which risk does this describe?',
        choices: ['A weak signal', 'An unofficial application source', 'A failed OS update', 'Licensing assignment'], answer: 1,
        why: 'Nobody checked the app before he installed it.',
        ifWrong: ['The app installed without trouble.', null, 'The operating system did not change.', 'That is how a company gives out apps.'] },
      { q: 'An Android phone has been changed so that apps can control the whole system. Security software reports it. What is this called?',
        choices: ['Tethering', 'Enrollment', 'Root access', 'Synchronization'], answer: 2,
        why: 'The built-in limits have been removed.',
        ifWrong: ['That shares a connection.', 'That puts a phone under company management.', null, 'That keeps data the same on two devices.'] },
      { q: 'A banking app looks right, but its publisher is a name nobody knows, and customers report missing money. What is the best name for this?',
        choices: ['Random reboots', 'Application spoofing', 'Content filtering', 'Degraded response time'], answer: 1,
        why: 'The app pretends to be the bank’s.',
        ifWrong: ['The phone is not restarting.', null, 'That blocks websites.', 'That means slow.'] },
      { q: 'A user gets a text from the carrier: 90% of the month’s data is gone on day four. She mostly uses Wi-Fi. Where should the technician look first?',
        choices: ['At the screen lock settings', 'At the battery’s health', 'At the SIM tray', 'At the list of data use by app'], answer: 3,
        why: 'It names what used the data.',
        ifWrong: ['They use no data.', 'A worn battery sends nothing.', 'The plan works. Something is using it.', null] },
      { q: 'Several contacts say they got strange links from a user’s phone. She did not send them. What should the technician suspect?',
        choices: ['A failing battery that keeps restarting the phone', 'A screen that won’t rotate', 'A malicious app with access to her contacts and texts', 'A full mailbox that sends her messages back'], answer: 2,
        why: 'Something is sending in her name.',
        ifWrong: ['A dead phone sends nothing.', 'It has no effect on messages.', null, 'It stops mail from arriving.'] },
      { q: 'A company phone shows ads outside the browser and redirects searches, one day after an app from a link was installed. The company has no security team. Which steps come first?',
        choices: ['Disconnect it from networks and scan it', 'Turn on developer mode', 'Install a second app from the same site', 'Lower the screen’s brightness'], answer: 0,
        why: 'It stops the traffic, and then finds the app.',
        ifWrong: [null, 'It can loosen the phone’s protection.', 'It brings more of the same.', 'It saves power only.'] },
    ],
  },
};

/* ------------------------------------------------------- Objective, sources */

// The weekly objective, shown in the hero.
const ITS06_OBJECTIVE = 'By the end of this module you can tell a locked account, a disabled account, and an expired password apart, and find the source of a lockout that keeps coming back: fix it, or escalate it to Tier 2 with what you found. You can reset passwords, enable accounts, and change groups only the approved, least-privilege way. You can also re-register a user’s MFA after strong verification, give Send as on a shared mailbox, and set up a company phone. A+ Core 1: 1.3 mobile device network connectivity and application support · 4.2 cloud models and SaaS (reinforced). A+ Core 2 (220-1202): 1.11 cloud-based productivity tools · 2.8 securing mobile devices · 3.2 mobile OS and app problems · 3.3 mobile security problems.';

const ITS06_SOURCES = [
  { title: 'Digital Identity Guidelines: Authentication and Lifecycle Management (SP 800-63B)', org: 'NIST', url: 'https://pages.nist.gov/800-63-3/sp800-63b.html', note: 'Federal guidance on verifying people, passwords and multifactor sign-in.' },
  { title: 'How it works: Microsoft Entra multifactor authentication', org: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/entra/identity/authentication/concept-mfa-howitworks', note: 'The sign-in methods and prompts you read and re-register in the Entra admin center.' },
  { title: 'Device compliance policies in Microsoft Intune', org: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/mem/intune/protect/device-compliance-get-started', note: 'How Intune marks a phone compliant or not, and what Conditional Access does with the result.' },
  { title: 'About shared mailboxes', org: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/microsoft-365/admin/email/about-shared-mailboxes', note: 'Full Access and Send as, and why a shared mailbox needs no license of its own.' },
  { title: 'Group-based licensing in Microsoft Entra ID', org: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/entra/identity/users/licensing-groups-assign', note: 'Why taking someone out of a license group takes their license away.' },
];

/* ----------------------------------------------------------- Page state */

// Saved to the student's account (module_progress.case_state): each check's
// and the card sort's "complete" and its time, and whether the walkthrough was
// started. Never a score. The A+ Checks for Lessons 8.12 and 8.13 also save the
// picks of the last try, so their results show after a reload (2026-12-30).
const ITS06_STATE_ID = 'its06-page-v1';
// Students see the guided lab as Lab 8.14 and the practice tickets as Lab 8.15
// (their steps on Module Home); the keys are older than that numbering. Since
// 2026-11-26 Module 8's Prove It gates completion (the its06 Prove It
// migration) and Lab 8.14 is Practice It. It keeps its course_module_labs
// row, so its walkthrough record still saves. The practice tickets lab has
// its own lab key, and so has the Prove It.
const ITS06_LAB1_KEY = 'lab-its-06-identity-access';
const ITS06_PRACTICE_KEY = 'lab-its-06-practice-tickets';
const ITS06_PROVE_KEY = 'lab-its-06-prove-it';
const ITS06_COACH_ID = 'hd-m06';
const ITS06_LAB1_START = 'Start Lab 8.14 walkthrough';

const ITS06_DEFAULT_STATE = {
  consoleStarted: false, consoleCompleted: false,
  cardSortCompleted: false, cardSortCompletedAt: null,
  learnCheckCompleted: false, learnCheckCompletedAt: null,
  aplusCheckCompleted: false, aplusCheckCompletedAt: null,
  aplusCloudCheckCompleted: false, aplusCloudCheckCompletedAt: null,
  aplusPhoneCheckCompleted: false, aplusPhoneCheckCompletedAt: null,
};

let its06State = null;

// Called by the engine on every draw (HdeskLearn: its page memory and the
// checks' confirmed state follow the student signed in). options.onResult
// hears a resend of this browser's unconfirmed save (LabRuntime.loadCaseState).
function its06Load(user, options) {
  // Card sort picks live in page memory: a different student signing in
  // without a reload starts them fresh.
  const userId = user && user.userId;
  if (userId !== its06SortUser) {
    its06SortUser = userId;
    its06SortPicks = {};
    its06SortSaving = false;
    its06SortSaveFailed = false;
  }
  its06State = LabRuntime.loadCaseState(ITS06_STATE_ID, 'its-06', user, ITS06_DEFAULT_STATE, options);
  // The simulator's popup message is the only way a walkthrough is recorded;
  // a return by link only shows that it wasn't (see itsNoteCoachReturn).
  itsNoteCoachReturn(user, ITS06_COACH_ID, [ITS06_LAB1_KEY]);
  if (typeof markModuleContentOpened === 'function') markModuleContentOpened(user, 'it-support', 'its-06');
  return its06State;
}

// With onResult, the caller hears whether the account saved it (the engine's check save).
function its06Save(onResult) {
  const user = its06Learn.user;
  if (user && its06State) LabRuntime.saveCaseState(ITS06_STATE_ID, 'its-06', user, its06State, onResult ? { onResult } : {});
}

function its06Day(iso) {
  const date = iso ? new Date(iso) : null;
  return date && !Number.isNaN(date.getTime()) ? date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) : '';
}

// Done when a submitted result is 70% or more (5 of 6 on 8.10, 9 of 12 on each A+ Check):
// only then is it saved to the account (complete and its time, no answers).
// Not graded: no lab attempt, no score saved, gates nothing. A lower retake
// saves nothing, so a saved pass stays.
const ITS06_CHECK_PASS_TENTHS = 7;

// The card sort's picks, kept in page memory only (a reload starts it again):
// { cardId: [every box picked, in order] }. Its "complete" is saved (below).
let its06SortPicks = {};
let its06SortUser = null;
// True while a finished sort's save is still on its way, and after the account
// reported it didn't save (page memory). Start again is off while it saves.
let its06SortSaving = false;
let its06SortSaveFailed = false;

// The card sort is saved as complete.
function its06SortCompleted() {
  return Boolean(its06State && its06State.cardSortCompleted === true);
}
// The card sort is done once every card is in its right box.
function its06SortDone() {
  return ITS06_CARD_SORT.cards.every((card) => (its06SortPicks[card.id] || []).includes(card.answer));
}

// One card of the card sort: the person and their account fields, then one
// row of box buttons. A wrong box says why and the student picks again; the
// right box shows the card's line and settles it. Feedback only, no score. A
// picked box stays in the tab order (aria-disabled), so a redraw can keep focus.
function its06SortCard(card) {
  const picks = its06SortPicks[card.id] || [];
  const last = picks.length ? picks[picks.length - 1] : undefined;
  const settled = picks.includes(card.answer);
  const lid = `its06-sort-${card.id}`;
  const buttons = ITS06_CARD_SORT.buckets.map((bucket) => {
    const picked = picks.includes(bucket);
    const cls = picked ? (bucket === card.answer ? ' is-answer' : ' is-wrong') : '';
    return `<button type="button" class="its01-choice its02-sort-box${cls}" data-its06-sort="${esc(card.id)}" data-bucket="${esc(bucket)}" data-k="sort:${esc(card.id)}:${esc(bucket)}" aria-pressed="${picked}"${settled || picked ? ' aria-disabled="true"' : ''}>${esc(bucket)}</button>`;
  }).join('');
  const fields = card.fields.map(([name, value]) => `<div><dt>${esc(name)}</dt><dd>${esc(value)}</dd></div>`).join('');
  const feedback = last === undefined ? ''
    : settled
      ? `<p class="its01-check-result is-right"><i class="ri-check-line" aria-hidden="true"></i> <strong>Right.</strong></p><p class="its01-check-why">${esc(card.why)}</p>`
      : `<p class="its01-check-result is-wrong"><i class="ri-close-line" aria-hidden="true"></i> <strong>Not quite.</strong> Try another.</p><p class="its01-check-why">${esc(ITS06_CARD_SORT.whyNot[last] || '')}</p>`;
  return `<li class="its02-sort-card">
    <p class="its01-check-prompt" id="${lid}">${esc(card.name)}${card.role ? ` <small>(${esc(card.role)})</small>` : ''}</p>
    <dl class="its06-sort-fields" aria-labelledby="${lid}">${fields}</dl>
    <div class="its02-sort-boxes" role="group" aria-labelledby="${lid}">${buttons}</div>
    <div class="its01-check-feedback" id="${lid}-feedback" tabindex="-1" data-live="sort-${esc(card.id)}" aria-live="polite">${feedback}</div>
  </li>`;
}

// The card sort's status line: the same kinds as a check's, with no score.
function its06SortFooter() {
  const anyAnswered = Object.keys(its06SortPicks).length > 0;
  const reset = anyAnswered ? '<button type="button" class="its01-check-reset" data-its06-sort-reset data-k="sort-reset"' + (its06SortSaving ? ' aria-disabled="true"' : '') + '><i class="ri-restart-line" aria-hidden="true"></i> Start again</button>' : '';
  const saveFailed = its06SortSaveFailed && its06SortDone();
  const retry = saveFailed ? '<button type="button" class="its01-check-reset" data-its06-sort-retry data-k="sort-retry"><i class="ri-refresh-line" aria-hidden="true"></i> Try again</button>' : '';
  let status = '';
  if (saveFailed) {
    status = '<i class="ri-error-warning-line" aria-hidden="true"></i> Your result didn’t save. Try again.';
  } else if (its06SortCompleted()) {
    const day = its06Day(its06State.cardSortCompletedAt);
    status = `<i class="ri-check-line" aria-hidden="true"></i> ${esc(ITS06_CARD_SORT.title)} complete${day ? ` (${esc(day)})` : ''}. You can do it again any time.`;
  }
  return `<div class="its01-check-footer" data-its06-sort-footer><p class="its01-check-status" role="status" tabindex="-1">${status}</p><span class="its01-check-actions">${retry}${reset}</span></div>`;
}

function its06CardSort() {
  return `<div class="its01-check its02-sort" data-its06-cardsort id="its06-cardsort">
    <h3>${esc(ITS06_CARD_SORT.title)}</h3>
    <p class="its01-instruction">${esc(ITS06_CARD_SORT.intro)}</p>
    <ul class="its02-sort-list">${ITS06_CARD_SORT.cards.map(its06SortCard).join('')}</ul>
    ${its06SortFooter()}
  </div>`;
}

/* ------------------------------------------------------------- Sections */

// The launch links ask the simulator for Parts C and D and tickets 8-E to 8-L.
const its06PartsHref = (href) => href.replace('#', '&parts=2#');

// Lab 8.14: the hd-m06 coach on four tickets (HD-2196, HD-2197 with its request
// SR-2207, HD-2348 and HD-2349) in the IT Service Desk simulator
// (ui/helpdesk-coaches.js). Feedback only: no score. Its optional extension
// opens a second coach (hd-m06-ext) by a plain link: it has no lab key, no
// Module Home row, no message handling and no saved state.
function its06Lab1() {
  const user = its06Learn.user;
  const button = itsWalkthroughButton(user, [ITS06_LAB1_KEY]);
  return `<section class="its01-section its01-lab-section" id="its06-lab-8-1" aria-labelledby="its06-lab-8-1-title">
    <div class="its01-section-heading"><span>1</span><div><p class="its01-kicker">Practice It · coached</p><h2 id="its06-lab-8-1-title">${esc(itsLabTitle(ITS06_LAB1_KEY))}</h2></div></div>
    <p class="its01-instruction">Four people need you at the Service Desk. In the IT Service Desk simulator you work four tickets. Part A is HD-2196: Noah Williams in Sales is locked out again. You read his account, find the source of the wrong passwords on NS-WS-0277, remove the saved password with him, unlock the account once, and check that it stays unlocked. Part B is HD-2197 and its request SR-2207 (RITM0010162): Sam Rivera walks up with a new work phone. You verify him in person, re-register his MFA, enroll the phone, set up Outlook, set OneDrive to upload on Wi-Fi only, pair his headset, and add Send as on support@. Part C is HD-2348: it is Saoirse Brennan’s first day, and she has no email and no Teams. Part D is HD-2349: Emeka Obiora needs a new company phone set up safely. A coach guides you through each step.</p>
    <p class="its01-instruction">The coach names the goal of each typed step; open Show me the command if you need it. Practice: not graded. Feedback only, no score.</p>
    <a class="itsw-evidence-button" data-its06-console-launch href="${esc(its06PartsHref(itsCoachLaunchHref(ITS06_COACH_ID, user)))}" target="_blank" rel="opener">
      <i class="${button.icon}" aria-hidden="true"></i> ${{ redo: 'Redo the walkthrough', review: 'Review the walkthrough', start: ITS06_LAB1_START }[button.mode]}
    </a>
    ${itsWalkthroughNoticeHtml(user, ITS06_COACH_ID, [ITS06_LAB1_KEY], ITS06_LAB1_START, ITS06_LAB1_INCOMPLETE)}
    ${itsLabStatusHtml(user, ITS06_LAB1_KEY, { label: 'Lab 8.14', prefix: 'its01', pendingText: 'Complete the guided walkthrough in the simulator to finish this lab.' })}
    ${itsRedoNoticeHtml(user, [{ key: ITS06_LAB1_KEY, action: 'Run the walkthrough again to resubmit this lab.' }])}
    <div class="its06-extension">
      <p class="its01-instruction"><strong>Optional extension (not part of your lab record)</strong></p>
      <p class="its01-instruction">HD-2101: Jordan Bell in Finance is unlocked and locked again. Find the source, and see why it is Tier 2’s work.</p>
      <a class="itsw-evidence-button" data-its06-extension-launch href="${esc(itsCoachLaunchHref('hd-m06-ext', user))}" target="_blank" rel="noopener">
        <i class="ri-play-circle-line" aria-hidden="true"></i> Open the extension
      </a>
    </div>
  </section>`;
}

// Lab 8.15, the module's twelve unguided tickets, not graded: the simulator opens
// just these tickets in their own saved shift (?practice=its-06&parts=2,
// ui/helpdesk.js), with feedback but no score. Opened with an opener, so once
// all are done the simulator can report it (its06ReceivePracticeCompletion).
function its06PracticeTicketsHref(user) {
  const student = typeof LabRuntime !== 'undefined' ? LabRuntime.anonymousStudentId(user) : '';
  return its06PartsHref(`${SIM_ORIGIN}?practice=its-06&student=${encodeURIComponent(student)}#/helpdesk/tickets`);
}
function its06PracticeTickets() {
  const user = its06Learn.user;
  return `<section class="its01-section its01-lab-section" id="its06-lab-8-2" aria-labelledby="its06-lab-8-2-title">
    <div class="its01-section-heading"><span>2</span><div><p class="its01-kicker">Practice It · on your own</p><h2 id="its06-lab-8-2-title">${esc(itsLabTitle(ITS06_PRACTICE_KEY))}</h2></div></div>
    <p class="its01-instruction">Twelve tickets to work on your own, each a different issue: someone back from leave who can’t sign in (8-A), an MFA reset asked for from a personal email address (8-B), a mover between departments missing a folder and Teams (8-C), no work mail on a company phone (8-D), a delivery app that won’t open (8-E), a phone that is dead by lunch (8-F), connections that stopped after a flight (8-G), a work phone that says it has viruses (8-H), a personal phone that says it is rooted (8-I), a personal phone left in a taxi (8-J), a shared spreadsheet nobody else can open (8-K), and a laptop sign-in that fails while Teams works on the phone (8-L). On each one, set the Category, CI, Impact, and Urgency yourself, use the tool screens and the knowledge base, and press Check my work for feedback.</p>
    <p class="its01-instruction">Practice: not graded. Your answers aren’t sent. Finish all twelve tickets: resolve or escalate each one and give it your work note. Check my work shows what is still missing. The simulator then tells this page, and your account records that you completed Lab 8.15.</p>
    <a class="itsw-evidence-button" data-its06-practice-launch href="${esc(its06PracticeTicketsHref(user))}" target="_blank" rel="opener">
      <i class="ri-play-list-line" aria-hidden="true"></i> Open the practice tickets
    </a>
    ${itsLabStatusHtml(user, ITS06_PRACTICE_KEY, { label: 'Lab 8.15', prefix: 'its01', pendingText: 'Finish all twelve tickets: resolve or escalate each one and give it your work note.' })}
  </section>`;
}

// A Prove It message changed the attempt: show it if this page is open.
function its06ProveChanged() {
  if (document.querySelector('.its06-shell')) its06Learn.rerender();
}

function its06Sources() {
  return `<div class="msources-block">
    <h3 class="msources-title">Further Reading</h3>
    <ul class="msources-list">
      ${ITS06_SOURCES.map((source) => `<li class="msources-item">
        <a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer" class="msources-link"><span class="msources-title-text">${esc(source.title)}</span><span class="msources-org">${esc(source.org)}</span></a>
        ${source.note ? `<p class="msources-note">${esc(source.note)}</p>` : ''}
      </li>`).join('')}
    </ul>
  </div>`;
}

/* ------------------------------------------------------ Module 8 home */

/* Module Home's rows, in order (the engine draws the header card, path,
 * progress card and step groups; they replaced the left rail). Lessons 8.3 to
 * 8.9 live in the filed lesson its-06-lesson-03, but students see nine
 * lessons, each with its own done mark. No row shows minutes (no "about"): the
 * filed minutes stay in the lessons and portal/data.js. Lab numbers match
 * their step: the guided lab is Lab 8.14 and the practice tickets Lab 8.15
 * (their keys never change, and the element ids keep their old 8-1 and 8-2). */
const ITS06_STEPS = [
  { num: '8.1', section: 'learn', icon: 'ri-book-open-line', reading: 1, target: 'its06-reading-1', short: 'Account Status', title: 'Read the Account Status Before You Touch It' },
  { num: '8.2', section: 'learn', icon: 'ri-book-open-line', reading: 2, target: 'its06-reading-2', short: 'Groups and Access', title: 'Groups Grant Access; Least Privilege Keeps It Tight' },
  { num: '8.3', section: 'learn', icon: 'ri-book-open-line', reading: 3, target: 'its06-reading-3', short: 'Microsoft 365 and Entra', title: 'Microsoft 365 and Entra ID for Tier 1' },
  { num: '8.4', section: 'learn', icon: 'ri-book-open-line', reading: 4, target: 'its06-reading-4', short: 'Phones at Work', title: 'Phones at Work' },
  { num: '8.5', section: 'learn', icon: 'ri-book-open-line', reading: 5, target: 'its06-reading-5', short: 'Phones and Cloud', title: 'Phone Networks and Cloud Words' },
  { num: '8.6', section: 'learn', icon: 'ri-book-open-line', reading: 6, target: 'its06-reading-6', short: 'Cloud Tools', title: 'Cloud Tools for Work' },
  { num: '8.7', section: 'learn', icon: 'ri-book-open-line', reading: 7, target: 'its06-reading-7', short: 'Securing Phones', title: 'Securing Phones' },
  { num: '8.8', section: 'learn', icon: 'ri-book-open-line', reading: 8, target: 'its06-reading-8', short: 'Phone Problems', title: 'Phone and App Problems' },
  { num: '8.9', section: 'learn', icon: 'ri-book-open-line', reading: 9, target: 'its06-reading-9', short: 'Phone Security', title: 'When a Phone Problem Is a Security Problem' },
  { num: '8.10', section: 'learn', icon: 'ri-question-line', check: 'learn', target: 'its06-checks', short: 'Knowledge Check', title: 'Knowledge Check' },
  { num: '8.11', section: 'learn', icon: 'ri-question-line', check: 'aplus', target: 'its06-aplus-check', short: 'A+ Networks', title: 'A+ Check: Phone Networks and Cloud' },
  { num: '8.12', section: 'learn', icon: 'ri-question-line', check: 'aplusCloud', target: 'its06-aplus-cloud', short: 'A+ Cloud Tools', title: 'A+ Check: Cloud Tools and Securing Phones' },
  { num: '8.13', section: 'learn', icon: 'ri-question-line', check: 'aplusPhone', target: 'its06-aplus-phone', short: 'A+ Phones', title: 'A+ Check: Phone Troubleshooting' },
  { num: '8.14', section: 'practice', icon: 'ri-tools-line', labKey: ITS06_LAB1_KEY, target: 'its06-lab-8-1', short: 'Guided Lab', title: 'Guided Lab' },
  { num: '8.15', section: 'practice', icon: 'ri-tools-line', labKey: ITS06_PRACTICE_KEY, target: 'its06-lab-8-2', short: 'Practice Tickets', title: 'Practice Tickets' },
  { num: '8.16', section: 'prove', icon: 'ri-award-line', labKey: ITS06_PROVE_KEY, target: 'its06-prove-it', short: 'Assessment Lab', title: 'Assessment Lab' },
];
// The Prove It card's sentences before this page moved to the engine, word for word.
const ITS06_PROVE_SUMMARY = 'Work a new ticket on your own in the IT Service Desk simulator: no coach, no hints, and no feedback before you submit. Set the ticket fields, ask the caller the one question you need most, check the evidence you need on the tool screens, decide what happens next, and write a key finding, a work note, and a reply. You don’t need to type any command. Plan on about 30 minutes. Your instructor reviews your work.';

// Module Home and the screens are the engine's; below Home, Module 8's labs
// and Further Reading.
function viewItsModuleEightPage(user, program) {
  return its06Learn.view(user, program, {
    after: () => `${its06Lab1()}
      ${its06PracticeTickets()}
      ${its06Learn.flashcards()}
      <section class="its01-section" id="its06-sources" aria-labelledby="its06-sources-title"><div class="its01-section-heading"><span><i class="ri-book-open-line" aria-hidden="true"></i></span><div><p class="its01-kicker">Reference — not a graded step</p><h2 id="its06-sources-title">Sources &amp; Further Reading</h2></div></div>${its06Sources()}</section>`,
  });
}

/* -------------------------------------------------------------- Actions */

// One box picked for one card in the card sort. It is complete, and saved as
// such (complete and its time only), once every card is in its right box. The
// engine redraws the open page (refresh), keeping focus on the same button.
function its06Sort(cardId, bucket) {
  const card = ITS06_CARD_SORT.cards.find((c) => c.id === cardId);
  if (!card || !ITS06_CARD_SORT.buckets.includes(bucket)) return;
  const picks = its06SortPicks[cardId] || [];
  if (picks.includes(card.answer) || picks.includes(bucket)) return;
  its06SortPicks[cardId] = picks.concat(bucket);
  if (its06State && its06SortDone() && !its06SortCompleted()) its06SortSave();
  // Focus stays on the button; the card's explanation is announced again.
  its06Learn.refresh(`sort-${cardId}`);
}

// Ticks the card sort and saves it. Only an explicit false from the save takes
// the tick off again (an unknown result leaves it), and only if the same
// student still has the same completion (matched by its time, not by object).
// The untick is saved the same way, so this page, this browser's copy and the
// session's copy of the row agree.
function its06SortSave() {
  const userId = its06Learn.user && its06Learn.user.userId;
  const at = new Date().toISOString();
  its06State.cardSortCompleted = true;
  its06State.cardSortCompletedAt = at;
  its06SortSaveFailed = false;
  its06SortSaving = true;
  its06Save((ok) => {
    its06SortSaving = false;
    const state = its06State;
    const user = its06Learn.user;
    if (ok === false && state && user && user.userId === userId && state.cardSortCompletedAt === at) {
      state.cardSortCompleted = false;
      state.cardSortCompletedAt = null;
      its06SortSaveFailed = true;
      its06Save();
    }
    its06Learn.refresh();
  });
}

// Try again: the picks are still in page memory, so save the sort again.
function its06SortRetry() {
  if (!its06SortSaveFailed || !its06State || !its06SortDone()) return;
  its06SortSave();
  its06Learn.refresh();
}

// Start again on the card sort: every card goes back to no box.
function its06SortReset() {
  if (its06SortSaving) return;
  its06SortPicks = {};
  its06SortSaveFailed = false;
  its06Learn.refresh();
}

// The engine wires the page; Module 8 adds the card sort and its Lab 8.14 launch.
function wireItsModuleEightPage() {
  its06Learn.wire((event) => {
    const sort = event.target.closest('[data-its06-sort]');
    if (sort) {
      if (sort.getAttribute('aria-disabled') !== 'true') its06Sort(sort.dataset.its06Sort, sort.dataset.bucket);
      return;
    }
    if (event.target.closest('[data-its06-sort-retry]')) {
      its06SortRetry();
      return;
    }
    if (event.target.closest('[data-its06-sort-reset]')) {
      its06SortReset();
      return;
    }
    const launch = event.target.closest('[data-its06-console-launch]');
    if (launch) {
      if (itsLaunchWalkthrough(event, launch, its06Learn.user, ITS06_COACH_ID)) {
        its06State.consoleStarted = true;
        its06Save();
      }
      itsRefreshWalkthroughNotice(its06Learn.user, ITS06_COACH_ID, [ITS06_LAB1_KEY], ITS06_LAB1_START, ITS06_LAB1_INCOMPLETE);
    }
  });
}

/* ------------------------------------------- Lab 8.14 and Lab 8.15 saves */

// Lab 8.14's finished work, read from the cleaned snapshot (itsCleanCoachWork):
// HD-2196, HD-2197, HD-2348 and HD-2349 resolved, and an entry for SR-2207.
// SR-2207 is the request record whose number is RITM0010162. The cleaned work doesn't keep
// the request's own state, and the coach closes the request in the same step
// as it resolves HD-2197, so the entry being there with HD-2197 resolved is
// the page's check on the request. The coach checks every step in order
// before it shows Finish; the saved work keeps no step list, so the page
// checks the end. An old tab could still send an early message.
const ITS06_LAB1_TICKETS = ['HD-2196', 'HD-2197', 'HD-2348', 'HD-2349'];
const ITS06_LAB1_REQUEST = 'SR-2207';
// A tab opened before Parts C and D existed can never send them: say to reopen.
const ITS06_LAB1_INCOMPLETE = 'Your walkthrough wasn’t saved: all four parts have to be finished. Close the simulator tab, open the walkthrough again from this page, and finish the parts that are left. Your work is still there.';
function its06Lab1Complete(work) {
  const tickets = work && Array.isArray(work.tickets) ? work.tickets : [];
  const resolved = (id) => tickets.some((entry) => entry.id === id && entry.status === 'Resolved');
  return ITS06_LAB1_TICKETS.every(resolved) && tickets.some((entry) => entry.id === ITS06_LAB1_REQUEST);
}

async function its06ReceiveCoachCompletion(event) {
  if (!event.data || event.data.type !== 'mnt-coach-complete' || event.data.id !== ITS06_COACH_ID) return;
  if (event.origin !== new URL(SIM_ORIGIN).origin) return;
  const user = await currentUser();
  if (!user) { itsConfirmCoachReceipt(event, false); return; }
  const wrongStudent = itsCoachStudentMismatch(event, user);
  if (wrongStudent) { itsConfirmCoachReceipt(event, false, wrongStudent); return; }

  const work = itsCleanCoachWork(event.data.work);
  const coachKey = `${user.userId}|${ITS06_COACH_ID}`;
  if (!its06Lab1Complete(work)) {
    itsIncompleteWalkthroughs.add(coachKey);
    itsRefreshWalkthroughNotice(user, ITS06_COACH_ID, [ITS06_LAB1_KEY], ITS06_LAB1_START, ITS06_LAB1_INCOMPLETE);
    itsConfirmCoachReceipt(event, false, 'incomplete');
    return;
  }
  itsIncompleteWalkthroughs.delete(coachKey);

  // Submit first: Lab 8.14 counts as complete only once the portal has its
  // attempt (saved now, or already waiting or approved).
  const received = await itsSubmitWalkthroughLabs(user, 'its-06', [ITS06_LAB1_KEY], work, ITS06_LAB1_TICKETS.slice());
  its06Learn.user = user;
  if (received) {
    const saved = LabRuntime.load(ITS06_STATE_ID, user, ITS06_DEFAULT_STATE);
    saved.consoleStarted = true;
    saved.consoleCompleted = true;
    LabRuntime.save(ITS06_STATE_ID, user, saved);
    its06State = saved;
    if (typeof markModuleLabComplete === 'function') markModuleLabComplete(user, 'it-support', 'its-06', ITS06_LAB1_KEY);
  }
  itsConfirmCoachReceipt(event, received);

  if (!document.querySelector('.its06-shell')) return;
  its06Learn.rerender();
  const section = document.getElementById('its06-lab-8-1');
  if (section) section.scrollIntoView({ block: 'start' });
}

// Lab 8.15's completion: the simulator's practice set says its twelve tickets
// are done (ui/helpdesk.js hdPracticeReport; the set's `complete` and `done`
// rules in ui/helpdesk-data.js). Saved once, as a lab attempt with no score
// and no answers: completion, its time, the ticket ids and the parts. Every
// message gets an answer, so the simulator can say whether it was saved.
const ITS06_PRACTICE_TICKETS = ['HD-2198', 'HD-2199', 'HD-2200', 'HD-2201', 'HD-2350', 'HD-2351', 'HD-2352', 'HD-2353', 'HD-2354', 'HD-2355', 'HD-2356', 'HD-2357'];
const ITS06_PRACTICE_LOCK_MS = 15000;
function its06StorageGet(key) { try { return localStorage.getItem(key); } catch (_) { return null; } }
function its06StorageSet(key, value) { try { localStorage.setItem(key, value); } catch (_) { /* storage blocked: no lock */ } }
function its06StorageRemove(key) { try { localStorage.removeItem(key); } catch (_) { /* storage blocked */ } }

async function its06ReceivePracticeCompletion(event) {
  const data = event.data;
  if (!data || data.type !== 'mnt-practice-complete' || data.id !== 'its-06') return;
  if (event.origin !== new URL(SIM_ORIGIN).origin) return;
  const reply = (saved, reason) => {
    if (!event.source || typeof event.source.postMessage !== 'function') return;
    event.source.postMessage({ type: 'mnt-practice-received', id: 'its-06', nonce: data.nonce, saved: saved === true, ...(reason ? { reason } : {}) }, event.origin);
  };
  const user = await currentUser();
  if (!user) { reply(false, 'signed-out'); return; }
  const wrongStudent = itsCoachStudentMismatch(event, user);
  if (wrongStudent) { reply(false, wrongStudent); return; }
  const tickets = Array.isArray(data.tickets) ? data.tickets : [];
  if (tickets.length !== ITS06_PRACTICE_TICKETS.length || !ITS06_PRACTICE_TICKETS.every((id) => tickets.includes(id))) { reply(false, 'incomplete'); return; }
  // Already recorded (as loaded at sign-in, or saved on this page).
  if (itsLabSubmitted(user, ITS06_PRACTICE_KEY)) { reply(true); return; }
  if (itsLabSubmitting(user, ITS06_PRACTICE_KEY)) { reply(false, 'busy'); return; }
  // lab_attempts allows many rows per lab and this lab has no
  // course_module_labs row, so the database won't refuse a second record.
  // Another course page tab in this browser may be saving right now (the
  // lock), or may already have saved (the database read): either way, no
  // second record.
  const lock = `mnt.practice-save.${user.userId}.${ITS06_PRACTICE_KEY}`;
  const held = Number(its06StorageGet(lock)) || 0;
  if (Date.now() - held < ITS06_PRACTICE_LOCK_MS) { reply(false, 'busy'); return; }
  its06StorageSet(lock, String(Date.now()));
  let saved = false;
  try {
    const existing = await its06SavedPracticeAttempt(user);
    if (existing === null) { reply(false, 'save-failed'); return; }
    if (existing) {
      user.latestLabAttemptByKey = { ...(user.latestLabAttemptByKey || {}), [ITS06_PRACTICE_KEY]: existing };
      saved = true;
    } else {
      saved = await itsSubmitLabAttempt(user, 'its-06', ITS06_PRACTICE_KEY, {
        state: 'complete', result: { source: 'mnt-practice-complete', practiceSet: 'its-06', tickets: ITS06_PRACTICE_TICKETS.slice(), parts: ITS06_PRACTICE_TICKETS.slice() },
      });
    }
  } finally {
    its06StorageRemove(lock);
  }
  if (saved && typeof markModuleLabComplete === 'function') markModuleLabComplete(user, 'it-support', 'its-06', ITS06_PRACTICE_KEY);
  reply(saved, saved ? '' : 'save-failed');
  its06Learn.user = user;
  if (document.querySelector('.its06-shell')) its06Learn.rerender();
}

// The student's saved Lab 8.15 record, read from the database: the attempt
// (in the shape latestLabAttemptByKey holds), false when there is none, or
// null when the read failed. A superseded or returned record doesn't count.
async function its06SavedPracticeAttempt(user) {
  if (typeof mntSupabase === 'undefined') return null;
  try {
    const { data, error } = await mntSupabase.from('lab_attempts')
      .select('completed_at, reviewed_at, redo_requested, superseded_at')
      .eq('user_id', user.userId).eq('lab_key', ITS06_PRACTICE_KEY)
      .not('completed_at', 'is', null)
      .order('completed_at', { ascending: false });
    if (error) { console.error('Lab 8.15 completion read failed', error); return null; }
    const row = Array.isArray(data) ? data.find((entry) => entry && !entry.superseded_at && entry.redo_requested !== true) : null;
    return row ? { completedAt: row.completed_at, reviewedAt: row.reviewed_at || null, redoRequested: row.redo_requested === true, supersededAt: row.superseded_at || null } : false;
  } catch (error) {
    console.error('Lab 8.15 completion read threw', error);
    return null;
  }
}

function its06OnMessage(event) {
  itsProveReceiveMessage(event, { moduleKey: 'its-06', labKey: ITS06_PROVE_KEY, onChange: its06ProveChanged });
  return Promise.all([its06ReceivePracticeCompletion(event), its06ReceiveCoachCompletion(event)]);
}

const its06Learn = HdeskLearn.register({
  moduleKey: 'its-06', moduleNumber: 8, program: 'it-support',
  keepPrefix: 'its06-player-',
  lessons: ITS06_ENGINE_LESSONS,
  player: ITS06_PLAYER,
  parts: ITS06_PARTS,
  diagrams: { data: ITS06_DIAGRAMS, draw: ITS06_DIAGRAM_DRAW, words: its06DiagramWords },
  steps: ITS06_STEPS,
  objective: ITS06_OBJECTIVE,
  checks: {
    learn: { data: ITS06_CHECKS.learn, saved: ['learnCheckCompleted', 'learnCheckCompletedAt'], passTenths: ITS06_CHECK_PASS_TENTHS },
    aplus: { data: ITS06_CHECKS.aplus, saved: ['aplusCheckCompleted', 'aplusCheckCompletedAt'], passTenths: ITS06_CHECK_PASS_TENTHS },
    aplusCloud: { data: ITS06_CHECKS.aplusCloud, saved: ['aplusCloudCheckCompleted', 'aplusCloudCheckCompletedAt', 'aplusCloudCheckPicks'], passTenths: ITS06_CHECK_PASS_TENTHS },
    aplusPhone: { data: ITS06_CHECKS.aplusPhone, saved: ['aplusPhoneCheckCompleted', 'aplusPhoneCheckCompletedAt', 'aplusPhoneCheckPicks'], passTenths: ITS06_CHECK_PASS_TENTHS },
  },
  flashcards: ITS06_CARDS,
  prove: { labKey: ITS06_PROVE_KEY, prepLabKey: ITS06_LAB1_KEY, prepLabName: 'Lab 8.14', summary: ITS06_PROVE_SUMMARY, nextModule: 9, pendingText: 'Press Submit in the simulator when you finish the ticket.' },
  state: { id: ITS06_STATE_ID, load: its06Load, save: its06Save, get: () => its06State },
});
// A saved "done" from elsewhere (itsReadingSet) redraws Module Home.
itsReadingsRegister('its-06', () => its06Learn.user, () => its06Learn.refreshHome());

registerModuleLab({
  program: 'it-support', moduleNumber: 8, moduleKey: 'its-06',
  view: viewItsModuleEightPage, wire: wireItsModuleEightPage, onMessage: its06OnMessage,
});
