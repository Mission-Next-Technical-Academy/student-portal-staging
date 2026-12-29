/* Module 2 (key its-10) — IT Help Desk & Career Accelerator ('it-support').
 * Fictional org, tickets, and policy text; no real systems are involved.
 *
 * This file holds the Learn It content and the code that draws it:
 *   - Lesson 2.1: Reading 1, a ticket's fields and states, with the fields
 *     table, the states line and a diagram of the states.
 *   - Lesson 2.2: Reading 2 (Impact, Urgency, Priority and SLAs, with the
 *     matrix table, the SLA table and a diagram). Lesson 2.3: Reading 3
 *     (writing for two audiences, assignment groups, the knowledge base).
 *   - Lessons 2.4 to 2.6 (2026-12-28, A+ Core 2 4.1): Readings 4 to 6.
 *     Reading 4 is filed in the first lesson, after Reading 1; Readings 5 and
 *     6 in the second, after Reading 3. The steps set the order students see.
 *   - The knowledge check: five questions with a "why" line for a right
 *     answer and an "if wrong" line for each wrong one. A program check. The
 *     A+ Check is a separate step; neither is graded.
 *   - The A+ Check: twelve exam-style questions on A+ Core 2 4.1.
 *
 * The shared engine (it-support-learn-engine.js) draws Module Home, the
 * lessons one page at a time (pages: it-support-module-10-player.js), the
 * Knowledge Check and the Prove It screens from this data.
 *
 * Block types (HdeskLearn's blocks): h (sub-heading), h5 (a smaller heading under
 * it), p, ul, ol, note ({ title, text }), table ({ caption, head, rows }) and
 * diagram (a key of ITS10_DIAGRAMS). In p, ul and ol text, **...** is
 * emphasized. bin/its-curriculum-check.js reads each lesson's title and
 * minutes from this file: they must match portal/data.js.
 */

const ITS10_LESSONS = [
  {
    id: 'its-10-lesson-01', number: '2.1', icon: 'ri-file-list-2-line',
    title: 'Anatomy of a Ticket: Fields, Categories & Status', minutes: 90,
    learn: [
      'Fill in every field of an incident ticket and say what each field is for',
      'Tell an incident (something broken) from a request (something new)',
      'Name each ticket state, say whose move it is, and say when the SLA clock pauses',
    ],
    blocks: [
      { h: 'Reading 1 · A Ticket’s Life in ServiceNow' },
      { p: 'A ticket is the official record of one problem or request. If it isn’t in the ticket, it didn’t happen.' },
      { p: 'A broken thing is an **incident** (an INC number). A request for something new is a **requested item** (RITM) from the Service Catalog, and it often needs an approval.' },
      { p: 'Logging a request as an incident skips the approval and skews reports. If a request was logged as an incident, use **Convert to Request** to fix it.' },
      { h5: 'The Fields You Fill In' },
      { p: 'Every ticket you work has these fields. Fill in each one. When a ticket asks for a **Class** (Incident, Service request or Security incident), choose Security incident for phishing, malware, a suspicious sign-in or any suspected compromise.' },
      { table: {
        caption: 'Incident Form Fields You Fill In on Every Ticket',
        head: ['Field', 'What it means', 'Rule in this course'],
        rows: [
          ['Number', 'Auto-generated ID, e.g. INC0010231', 'Quote it in every customer message'],
          ['Caller', 'The person reporting the issue', 'Confirm it matches the person you verified'],
          ['Category / Subcategory', 'What kind of problem it is (Hardware > Monitor)', 'Pick the symptom’s category, then correct it once you know the cause'],
          ['Configuration item (CI)', 'The device or service affected (NS-LT-0122, Outlook)', 'Always set it; it links the ticket to the asset'],
          ['Contact type', 'Phone, Email, Self-service, Walk-in, Chat', 'Match how the user reached you'],
          ['Impact', 'How much of the business is affected: 1 High, 2 Medium, 3 Low', 'See the Priority Matrix in Lesson 2.2'],
          ['Urgency', 'How soon the business needs it fixed: 1 High, 2 Medium, 3 Low', 'See the Priority Matrix in Lesson 2.2'],
          ['Priority', 'Calculated from Impact × Urgency (you don’t type it)', 'Re-check it whenever the facts change'],
          ['Assignment group / Assigned to', 'The team and person who own it now', 'Never leave an open ticket unowned'],
          ['Short description', 'One line a stranger can scan', 'Symptom + who/what + where: “Outlook can’t send – 1 user – Sales”'],
          ['Work notes', 'Internal only. Seen by IT staff, never by the caller', 'Technical detail, evidence, commands run, handoff notes'],
          ['Customer notes (Additional comments in ServiceNow)', 'External. Sent to the caller', 'Plain language, no jargon, no internal names or passwords'],
          ['Resolution code / Resolution notes', 'Why and how it was closed', 'Required before the state can be set to Resolved'],
        ],
      } },
      { h5: 'States: Whose Move Is It?' },
      { p: 'Every ticket moves through states, and each state says whose move it is. A ticket also has an SLA clock, a time limit for the ticket that Lesson 2.2 explains.' },
      { p: 'Incident states: New → In Progress → On Hold (reason: Awaiting Caller, Awaiting Change, Awaiting Problem or Awaiting Vendor) → Resolved → Closed.' },
      { ul: [
        '**Canceled** is for duplicates or tickets opened by mistake.',
        'In this course, **Resolved** means the fix is done and confirmed, or the no-response policy in Lesson 2.2 has run its course.',
        'The ticket auto-closes after 3 business days unless the caller reopens it.',
      ] },
      { ul: [
        'On Hold – Awaiting Caller means you’re waiting on the user, and the SLA clock pauses.',
        'In Progress with no update for two days means someone dropped it.',
        'An open ticket always has an owner (Assigned to).',
        'If the caller replies “still broken” to a Resolved ticket, it goes back to In Progress (reopened). You don’t open a new ticket.',
      ] },
      { note: { title: 'Escalated in the Simulator', text: 'The simulator shows Escalated for a ticket you hand to another group. In real ServiceNow the ticket stays In Progress under the new assignment group.' } },
      { diagram: 'states' },
      /* Reading 4 (2026-12-28): A+ Core 2 4.1. It is Lesson 2.4 on screen. Its
       * pages are in it-support-module-10-player.js, and `at` there counts from
       * the block after the heading, as for Readings 5 and 6. */
      { h: 'Reading 4 · Tickets in the Exam’s Words', learn: [
        'Match each ticket field on your screen to the name the A+ exam uses',
        'Explain severity, and how Impact and Urgency set it in ServiceNow',
        'Name the escalation levels and choose the one a ticket needs',
        'Match issue description, progress notes and issue resolution to the parts of a ticket',
      ], comingUp: 'Set Impact, Urgency and the configuration item, write progress notes and escalate tickets in the guided lab (Lab 2.9).' },
      { p: 'You have filled in these fields since Lesson 2.1. The A+ exam asks about the same fields under different names. This page pairs them.' },
      { table: {
        caption: 'Four things every ticket records, on the exam and on your screen',
        head: ['On the exam', 'On your screen', 'What to capture', 'Why it matters on the job'],
        rows: [
          ['User information', 'Caller (on a request: Requested for)', 'Name, department, location and how to reach them', 'You verify this person, and every update goes to them'],
          ['Device information', 'Configuration item (CI)', 'The device or service: its asset tag, model, operating system and how it connects', 'The next technician can spot a pattern, such as one model or one Windows version'],
          ['Description of issues', 'Short description and Description', 'The exact symptom or error, when it started, and how to make it happen again', 'A stranger can act without calling the user back'],
          ['Categories', 'Category / Subcategory', 'What kind of problem it is', 'Categories help pick the right team, and feed the reports that show what breaks most'],
        ],
      } },
      { h5: 'Why You Will See Two Names' },
      { p: 'ServiceNow is one company’s product, and it names its fields its own way. The A+ exam is written to fit every ticketing system, so it uses general names. When the names differ, this course shows the name on your screen first, then the exam’s name in an **On the Exam** line. Learn both: one gets the job done, the other gets the question right.' },
      { note: { title: 'On the Exam', text: 'CompTIA says “user information”, “device information”, “description of issues” and “categories”. ServiceNow says Caller, Configuration item, Short description and Category.' } },
      { p: 'Two exam words have no field with that name on your screen: severity and escalation level. You already work with both.' },
      { p: '**Severity** is how serious the issue is for the business. Many ticketing systems have one Severity menu: Low, Medium, High (some add Critical). ServiceNow asks two questions instead, Impact and Urgency, and calculates Priority from them (Lesson 2.2). The rule is the same in every system: severity comes from the facts, never from how loud the caller is.' },
      { table: {
        caption: 'Severity on the exam, priority on your screen',
        head: ['A system with one Severity menu', 'At Northstar, roughly', 'Example'],
        rows: [
          ['High', 'P1 Critical or P2 High', 'A department can’t take customer calls'],
          ['Medium', 'P3 Moderate', 'One person is blocked and has a deadline today'],
          ['Low', 'P4 Low or P5 Planning', 'One person, and a workaround exists'],
        ],
      } },
      { p: '**Escalation levels** are the layers of support. When you can’t resolve a ticket with the knowledge base and the access you have, it goes up a level.' },
      { table: {
        caption: 'Escalation levels',
        head: ['Level', 'Who', 'At Northstar', 'It goes here when'],
        rows: [
          ['Tier 1 (Level 1)', 'The service desk: first contact', 'Service Desk (Tier 1)', 'Every ticket starts here'],
          ['Tier 2 (Level 2)', 'Specialists with more access or hands-on skills', 'Desktop Support (Tier 2), Network Operations, Server & Identity, Messaging & Collaboration', 'The KB has no fix you are allowed to do, or the work needs their access'],
          ['Tier 3 (Level 3)', 'Engineers who design and own the systems', 'The senior engineers inside those teams', 'Tier 2 can’t resolve it'],
          ['Outside the company', 'The maker or vendor, under a warranty or support contract', 'A vendor case', 'The fault is inside the vendor’s product or service'],
        ],
      } },
      { ul: [
        'Escalating is not failing. You are expected to get the answer, not to know every answer.',
        'A good escalation carries everything: Reported, Tried, Result and Next action (Lesson 2.3). The next level should never have to call the user to start again.',
        'When a case goes to a vendor, someone inside Northstar still owns the ticket.',
        'Security is not a level. Anything suspicious goes straight to Security Operations (SOC).',
        'Some companies also say Tier 0 for self-service (a portal or knowledge base) and Tier 4 for outside vendors.',
      ] },
      { note: { title: 'On the Exam', text: 'CompTIA says “severity” and “escalation levels”. Your screen says Impact, Urgency and Priority, and Assignment group.' } },
      { p: 'The exam names three pieces of writing on a ticket. They are the three parts of the note you already write.' },
      { table: {
        caption: 'Clear, concise written communication',
        head: ['On the exam', 'On your screen', 'Northstar’s standard', 'Written when'],
        rows: [
          ['Issue description', 'Short description and Description, and the Reported part of your work note', 'Symptom, who or what, and where. A weak one is rewritten with the 8 parts (Lesson 2.2)', 'When the ticket is logged'],
          ['Progress notes', 'Work notes, and customer notes (Additional comments in ServiceNow) for the user’s updates', 'Tried, with evidence. Next action when the ticket stays open', 'Every time something is done or learned'],
          ['Issue resolution', 'Resolution code and Resolution notes, and the Result part of your work note', 'What fixed it and how you confirmed it', 'Before the state can be Resolved'],
        ],
      } },
      { p: '“Clear and concise” means short sentences, exact errors in quotation marks, no guesses, and nothing the reader has to call you to ask.' },
      { p: 'One more habit the exam expects: **follow up before you close.** Check with the user that the fix worked. At Northstar that is built in: Resolved means the fix is done and confirmed (Lesson 2.1).' },
      { note: { title: 'On the Exam', text: 'CompTIA says “issue description”, “progress notes” and “issue resolution”. Northstar’s note says Reported, Tried and Result.' } },
    ],
    comingUp: 'Set the category, the configuration item and the contact type, and move tickets through their states in the guided queue shift (Lab 2.9).',
  },
  {
    id: 'its-10-lesson-02', number: '2.2', icon: 'ri-alarm-warning-line',
    title: 'Impact, Urgency, Priority & SLAs', minutes: 120,
    learn: [
      'Find a ticket’s priority from the Impact × Urgency matrix, and read its SLA targets',
      'Write a work note (Reported · Tried · Result) and a customer note for the right audience',
      'Choose the right assignment group, tell an incident from a request, and attach or draft a KB article',
    ],
    blocks: [
      { h: 'Reading 2 · Impact, Urgency, Priority and SLAs' },
      { ul: [
        'The **impact** of a ticket is how much of the business is affected: one person, a team, a site.',
        'The **urgency** is how soon the business needs it fixed: a deadline in an hour, or next week.',
        'ServiceNow works out the **priority** from the two, using the matrix on the next page.',
      ] },
      { p: 'Priority never comes from how loud the caller is.' },
      { p: 'Watch for two traps:' },
      { ul: [
        '**Understated urgency.** “Whenever you get a minute: none of the tills in the store can take card payments.” The words are calm. The business is still affected.',
        '**Overstated urgency.** “EMERGENCY!!! My desktop wallpaper changed by itself.” The words are loud. Loud words don’t raise the impact.',
      ] },
      { p: 'In both cases, ask how many people are affected and how soon, then use the matrix.' },
      { table: {
        caption: 'Priority Matrix (ServiceNow’s Default Impact × Urgency Lookup)',
        head: ['Impact ↓ / Urgency →', '1 – High', '2 – Medium', '3 – Low'],
        rows: [
          ['1 – High (a site, a department, or a critical service)', 'P1 Critical', 'P2 High', 'P3 Moderate'],
          ['2 – Medium (a team, or one VIP or critical role)', 'P2 High', 'P3 Moderate', 'P4 Low'],
          ['3 – Low (one person, workaround exists)', 'P3 Moderate', 'P4 Low', 'P5 Planning'],
        ],
      } },
      { p: 'An **SLA** (Service Level Agreement) sets how fast the desk must respond and resolve each priority. These are Northstar’s targets, used in every simulation.' },
      { table: {
        caption: 'Northstar SLA Targets',
        head: ['Priority', 'Respond within', 'Resolve within', 'Who must be told'],
        rows: [
          ['P1 Critical', '15 minutes', '4 hours', 'Service Desk lead immediately; Major Incident process'],
          ['P2 High', '30 minutes', '8 hours', 'Team lead if 50% of SLA used with no plan'],
          ['P3 Moderate', '4 business hours', '2 business days', '—'],
          ['P4 Low', '1 business day', '5 business days', '—'],
          ['P5 Planning', '2 business days', 'By agreement', '—'],
        ],
      } },
      { p: 'SLA timers pause while a ticket is On Hold – Awaiting Caller and keep running in every other open state.' },
      { p: 'Work the queue by priority, then by SLA time left, not by arrival order. When an SLA is at risk, tell your lead before it breaches.' },
      { p: 'If a caller doesn’t answer while the ticket is On Hold, Northstar policy is three contact attempts over three business days. Then resolve the ticket with the code **No response from caller** and tell them they can reopen it.' },
      { h5: 'SLA Rules for the Simulator' },
      { ul: [
        'Before triage, SLA due shows “Not set”. Once you set Impact and Urgency, the SLA is timed from the ticket’s Created time.',
        'The respond target is met when the desk takes the next move on the ticket: Assign to me, assignment to another group, Convert to Request, or linking it to a parent ticket.',
        'After that, the SLA bar counts down to the Resolve target. A linked ticket keeps a resolve clock of its own.',
        'Time spent in Resolved doesn’t count. A reopened ticket carries on from where its resolve clock stopped.',
        'A request (RITM) shows no SLA bar in this module. The Northstar table covers incidents.',
        'The clock in the guided lab and in the practice tickets is fixed. It moves only with “Next day”.',
        'In the practice tickets, “Next day” unlocks once the second contact attempt is logged on the caller who never answers, and the other two tickets are converted, resolved or escalated. Until then the control says what is still open today.',
      ] },
      { note: { title: 'Side Note', text: 'The matrix, SLA targets, pause rules and resolution codes are all set by each company, and the labels you see on the job may differ. Some of the simulator rules above are course simplifications.' } },
      { diagram: 'matrix' },
      { h5: 'Writing a Reason for a Priority' },
      { p: 'When you set Impact and Urgency, write one sentence that gives the reason for each. The next technician and your lead can then check your choice.' },
      { ul: [
        '**Example.** The booking screen for the training room shows a blank calendar, and a class of twelve starts in 20 minutes.',
        '**Reason.** “Impact 2: one team (the trainers) is affected, and nobody else is. Urgency 1: the class starts in 20 minutes. Priority P2.”',
      ] },
      { h5: 'Linking Related Tickets (Parent and Child)' },
      { ul: [
        'When two or more tickets describe one outage, link them so one team works the cause once.',
        'The **parent** is the ticket that best describes the whole outage: usually the clearest or widest report. Every other ticket about it becomes a **child**.',
        'To link: open the child, go to Related tickets, choose the parent and click Link.',
        'Linking doesn’t change a ticket’s priority. Set the child’s Impact and Urgency from the facts, the same way you set the parent’s.',
        'After you link it, rewrite the weak child ticket so anyone can act on it without calling the user back.',
      ] },
      { h5: 'Rewriting a Weak Ticket' },
      { p: 'A weak ticket leaves out who, what, where and since when. Ask the caller, then rewrite it so a stranger can act on it. A good rewrite answers 8 things:' },
      { ol: [
        '**Who:** the user’s name and department.',
        '**Where:** the location.',
        '**What:** the device or service, and the exact symptom or error.',
        '**Since when:** the time it started.',
        '**Who else is affected.**',
        '**Business impact:** what can’t get done, and any deadline.',
        '**What was already tried,** and the result.',
        '**The parent ticket’s number,** if it is linked.',
      ] },
      { ul: [
        '**Weak.** Short description: “email broken”. Description: “it won’t work”.',
        '**Rewritten.** Short description: “Outlook can’t send – 1 user – Sales”. Description: “Noor Aziz (Sales) can’t send email in Outlook since 09:10. Receiving works. Restarting Outlook didn’t help. Noor has a customer quote to send by noon.”',
      ] },
      { p: '**Worked example: a linked child ticket.** Two Finance tickets describe one shared-drive outage.' },
      { ul: [
        'Dana Whitlock’s report is the clearest, so INC0021846 is the parent: “Finance shared drive (F:) unavailable – whole Finance team – since 08:30”.',
        'Hana Voss’s ticket is the weak child.',
        '**Weak child.** Short description: “can’t open files”. Description: “files won’t open, please help”.',
      ] },
      { p: '**Rewritten child.** Short description: “Finance shared drive (F:) won’t open – Finance team – linked to INC0021846”. The description:' },
      { ul: [
        '“Hana Voss (Finance, 2nd floor) gets ‘The network path was not found’ when she opens the Finance shared drive (F:) on her laptop.”',
        '“It started at 08:30.”',
        '“Dana Whitlock and at least two other Finance colleagues see the same error.”',
        '“Finance can’t reach the month-end files, and the report is due to the controller at 15:00.”',
        '“Hana restarted her laptop and reconnected to the network, with no change. Her local files and email work.”',
        '“This ticket is linked to parent INC0021846.”',
      ] },
      { p: 'Check the rewrite against the 8 parts:' },
      { ul: [
        'Hana and Finance (who)',
        'the 2nd floor (where)',
        'the F: drive and its exact error (what)',
        '08:30 (since when)',
        'Dana and at least two colleagues (who else)',
        'the 15:00 report (business impact)',
        'the restart and reconnect (tried)',
        'INC0021846 (parent)',
      ] },
      { p: 'This example is for reading only: it is not a ticket in the simulator. Write all 8 every time.' },
      { h: 'Reading 3 · Writing for Two Audiences, and Using the Knowledge Base' },
      { ul: [
        '**Work notes** are internal. They contain evidence, commands, findings and handoff details for the next technician.',
        '**Customer notes** (Additional comments in ServiceNow) are external and are sent to the caller.',
      ] },
      { p: 'Never put internal server names, other users’ details or anything security-sensitive in a customer note.' },
      { h5: 'The Northstar Ticket Note Standard' },
      { p: 'Every work note has three parts:' },
      { ul: [
        '**Reported** (what the user said, in their words)',
        '**Tried** (what you checked and did, with evidence)',
        '**Result** (what happened and how you confirmed it)',
      ] },
      { p: 'When the ticket stays open or goes to another team, add **Next action** (who does what next, and by when). “Fixed it” is not a note.' },
      { p: 'Every customer note has four parts:' },
      { ol: [
        'Greet the customer by name.',
        'State what happened, in plain words.',
        'State what they need to do, if anything.',
        'Tell them what happens next.',
      ] },
      { h5: 'Who Owns What: Assignment Groups' },
      { p: 'The Assignment group field sends the ticket to the team that owns that kind of work.' },
      { table: {
        caption: 'Assignment Groups at Northstar',
        head: ['Group', 'Owns'],
        rows: [
          ['Service Desk (Tier 1)', 'Intake, triage, password/unlock, known fixes, user communication'],
          ['Desktop Support (Tier 2)', 'Hands-on hardware, imaging, device-wide software installs, complex endpoint issues'],
          ['Network Operations', 'Switches, Wi-Fi infrastructure, firewalls, VPN concentrators, ISP circuits'],
          ['Server & Identity', 'Servers, AD design, Group Policy, DNS/DHCP servers'],
          ['Messaging & Collaboration', 'Exchange Online, Teams, SharePoint, M365 licensing policy'],
          ['Security Operations (SOC)', 'Phishing, malware, suspicious sign-ins, any suspected compromise'],
          ['Facilities', 'Power, HVAC, building access'],
        ],
      } },
      { h5: 'Incident or Request?' },
      { ul: [
        'An incident is something that used to work and now doesn’t (Outlook won’t send).',
        'A request asks for something new (a new monitor, access to a shared mailbox).',
        'In the simulator, a request is opened as an RITM with a Requested for user and an Approval field.',
      ] },
      { h5: 'Using the Knowledge Base' },
      { ul: [
        'Search the KB before you solve, using symptom words and exact error codes.',
        'When an article helps, use Attach Knowledge on the incident.',
        'When you fix something new, submit a KB draft for review.',
      ] },
      { p: 'A KB draft has five parts:' },
      { ul: [
        '**Symptom** (what the user sees, with the exact error)',
        '**Cause** (what you found)',
        '**Fix or workaround** (what you did, or what works until it’s fixed)',
        '**Result** (whether it worked)',
        '**Owner** (who fixes it or keeps the article current)',
      ] },
      { p: 'Link related tickets, so a pattern is visible to everyone.' },
      { diagram: 'audiences' },
      { h: 'Reading 5 · Asset Management', learn: [
        'Find a device’s record and read its asset tag, serial number and assigned user',
        'Tell an inventory list from a CMDB, and say when each is enough',
        'Put the stages of the procurement life cycle in order',
        'Check a warranty and a software license before you promise a fix',
      ], comingUp: 'Find an asset record, issue equipment from stock and check a license in the guided lab (Lab 2.9, Part B).' },
      { p: '“The printer by my desk is jammed.” Which printer? The floor has four. The asset tag on its front answers.' },
      { p: 'An **asset** is anything the company owns and tracks: laptops, monitors, docks, phones, software licenses. Every tracked device gets an **asset tag** when it arrives: a sticker or plate with a number, usually with a barcode. Northstar’s tags start with NS.' },
      { table: {
        caption: 'The IDs on one device',
        head: ['ID', 'Example', 'Who sets it', 'Use it to'],
        rows: [
          ['Asset tag', 'NS-LT-0122', 'The company, when the device arrives', 'Find the device’s record. It never changes'],
          ['Serial number', '5CG3127XQF', 'The maker', 'Open a warranty claim with the maker or vendor'],
          ['Device name', 'NS-LT-0122', 'IT, when Windows is set up', 'Find the PC on the network. At Northstar it matches the asset tag'],
          ['Model', '14-inch business laptop, model 5440', 'The maker', 'Find the right driver or part'],
        ],
      } },
      { p: 'The **assigned user** is the person the record says has the device. A shared device is assigned to a place or a team. Keep the record true: when a device changes hands, the record changes the same day. If it is wrong, a laptop leaves with someone who quit, and a theft report names the wrong person.' },
      { p: 'At Northstar, Tier 1 may look up any asset, set a ticket’s Configuration item from it, and change Assigned to and Status when equipment is issued or checked in (KB-0124, KB-0128). Tier 1 does not retire or delete a record.' },
      { note: { title: 'On the Exam', text: 'CompTIA says “asset tags and IDs” and “assigned users”. On an asset record the field is **Assigned to**. Careful: a ticket also has Assigned to, and there it means the technician. On an asset record it means the person who has the device.' } },
      { p: 'There are three ways to keep track of what a company owns. Which one you open depends on the question.' },
      { table: {
        caption: 'Three ways to track what you own',
        head: ['Tool', 'What it is', 'Good for', 'Not enough when'],
        rows: [
          ['Inventory list', 'A simple list or spreadsheet: item, count, where it is kept', 'Small stock that moves fast: mice, keyboards, headsets, cables, spare docks', 'You need to know who has one exact device'],
          ['Asset record', 'One record for each device: tag, serial number, model, assigned user, status, purchase date, warranty end. A small agent on each PC can fill in the hardware details by itself', 'Laptops, desktops, monitors, phones and licenses', 'You need to know what depends on what'],
          ['CMDB (configuration management database)', 'A central database of **configuration items (CIs)** and how they relate: this card reader **depends on** that door controller; this app **runs on** that server', 'Seeing what else an outage touches, and what a change will affect', ''],
        ],
      } },
      { ul: [
        'A CI can be a device, an app, a service or a place. The Configuration item field on every ticket is a link into the CMDB. That is why Lesson 2.1 says “Always set it.”',
        'Relationships are the point. When one network fails, the CMDB lists every device that depends on it. That is how you can tell twelve tickets are one outage.',
        'Keep a stock list true: when you take an item, lower the count the same minute. When a count reaches its reorder point, raise a purchase request (next page).',
      ] },
      { p: 'In the simulator: Assets › Stock is the inventory list. Assets › Records holds the asset records, and each record’s Related items shows its CMDB relationships.' },
      { note: { title: 'On the Exam', text: 'CompTIA says “inventory lists” and “configuration management database (CMDB)”.' } },
      { p: '“Can I get a second monitor?” Sometimes the answer is on a shelf. When it isn’t, something has to be bought, and buying follows steps. You don’t run them. You start them, and you need to know where a request is when the user asks.' },
      { table: {
        caption: 'The procurement life cycle',
        head: ['Stage', 'What happens', 'Who', 'Tier 1’s part'],
        rows: [
          ['1. Identify the need', 'Someone needs something that isn’t in stock', 'The user and their manager', 'Check stock first. If none, raise the purchase request with the reason'],
          ['2. Get quotes', 'Prices are compared, often from three vendors', 'Purchasing', 'None'],
          ['3. Approve the budget', 'The cost is approved, refused or approved with conditions', 'The manager or Finance', 'Tell the user it is waiting for approval'],
          ['4. Buy', 'The order is placed, and paid for after the goods arrive', 'Purchasing', 'None'],
          ['5. Receive and tag', 'The item arrives and gets its asset tag and record', 'Desktop Support', 'Nothing is handed out untagged'],
          ['6. Deploy and support', 'It is assigned to a user and supported, under warranty at first', 'Service Desk and Desktop Support', 'Assign it in the record. Tickets carry its tag'],
          ['7. Retire', 'It is wiped, taken out of use and disposed of properly', 'Desktop Support', 'Check it in. A new need starts the cycle again'],
        ],
      } },
      { p: 'Finance sorts purchases into two budgets. Equipment that lasts for years, such as a laptop, is a **capital expense (CapEx)**. Subscriptions and services, such as a yearly license, are **operating expenses (OpEx)**. You won’t choose between them, but you will hear the words.' },
      { note: { title: 'On the Exam', text: 'CompTIA says “procurement life cycle”. On your screen it starts as a purchase request: the catalog items Hardware purchase and Software license purchase.' } },
      { p: 'Two questions come before you promise a fix or an install. Is the device still under warranty? Does the company have a license free?' },
      { p: 'A **warranty** is the maker’s promise to repair or replace a faulty product for a set time, such as three years. A **license** is the right to use software, sold per user, per device or as a number of seats. Module 1 covers the kinds of license.' },
      { table: {
        caption: 'Warranty and license checks',
        head: ['Check', 'Where', 'What it tells you', 'Tier 1 move'],
        rows: [
          ['Warranty ends', 'The asset record', 'Before that date, the maker fixes a faulty part at no cost', 'Note the tag, serial number and warranty end in the ticket. Escalate to Desktop Support, who open the vendor claim (KB-0126)'],
          ['Out of warranty', 'The asset record', 'The company pays: a repair, a swap from stock or a purchase', 'Say so in the ticket. Never promise a free repair'],
          ['What a warranty covers', 'The warranty’s terms', 'Faults in the product. Not drops, spills or loss', 'Accidental damage follows KB-0071, not a warranty claim'],
          ['Licenses owned and assigned', 'Assets › Software Licenses', 'Owned minus assigned is what is free', 'One free: assign it. None free: a purchase request comes first'],
          ['Renewal date', 'Assets › Software Licenses', 'A subscription that lapses stops working for everyone', 'Tell your lead when a date is close or past'],
        ],
      } },
      { ul: [
        'A manager’s approval says the person may have the software. It does not create a license. Installing more copies than the company owns breaks the license agreement.',
        'On a software request, set the Configuration item to the software’s license record, so the request counts against that license.',
      ] },
      { note: { title: 'On the Exam', text: 'CompTIA says “warranty and licensing”.' } },
      { h: 'Reading 6 · The Documents a Service Desk Runs On', learn: [
        'Tell an incident report from an incident ticket, and list what a report records',
        'Follow a standard operating procedure, including a custom installation procedure',
        'Use the onboarding and off-boarding checklists, and say which rows are yours',
        'Tell an internal SLA from an external one, and say what a KB article contains',
      ], comingUp: 'Work a new starter’s checklist in the guided lab (Lab 2.9, Part B), then write an incident report in the practice tickets (Lab 2.10).' },
      { p: 'An **incident report** is a written record of something that went wrong and should not happen again: an outage, a security event, damaged or lost equipment, a broken rule. It is not the ticket. The ticket tracks the fix. The report is written afterward, for people who weren’t there: managers, auditors, sometimes customers.' },
      { table: {
        caption: 'What an incident report records (example: the Finance shared drive outage from Lesson 2.2)',
        head: ['Part', 'Write', 'Example'],
        rows: [
          ['What happened', 'The facts, in plain words', 'Nobody in Finance could open the Finance shared drive (F:)'],
          ['When', 'When it started, was reported and ended', 'Started 08:30 · reported 08:41 · restored 10:05'],
          ['Who and what was affected', 'People, customers, devices or services', 'The whole Finance team. The month-end report, due at 15:00, was delivered on time'],
          ['What was done', 'Each action in time order, with who did it', '08:41 logged as INC0021846 · 08:47 escalated to Server & Identity · 10:05 restored · 10:20 Dana Whitlock confirmed'],
          ['Cause', 'Only what the resolving team confirmed', 'Server & Identity: the file-sharing service had stopped after an overnight update'],
          ['Follow-up', 'What will stop it happening again, and who owns that', 'Server & Identity adds a check after each update'],
        ],
      } },
      { ul: [
        'Write it soon, while the details are fresh.',
        'Facts only. No blame and no guesses.',
        'Use the template, so every report has the same parts.',
        'Tier 1’s part is usually the first four rows: what users reported, and the times. The team that fixed it writes the cause and the follow-up. For a security incident, the SOC owns the report and you hand over your facts.',
      ] },
      { note: { title: 'On the Exam', text: 'CompTIA says “incident reports”. Careful: in ServiceNow an incident is a ticket for something broken (an INC). An incident report is a document about an event.' } },
      { p: 'A **standard operating procedure (SOP)** is the company’s written, approved way to do a job that is done again and again. Same steps, same order, same result, whoever does it. A policy says what must be true (“Only approved software is installed”). An SOP says how (“To install it: these steps, by this team”).' },
      { table: {
        caption: 'SOPs you follow at Northstar',
        head: ['SOP', 'It makes sure', 'Where'],
        rows: [
          ['Verifying a caller', 'Nobody gets into an account by pretending', 'KB-0024'],
          ['Issuing equipment from stock', 'The record and the stock count match what left the room', 'KB-0124'],
          ['Checking in a leaver’s equipment', 'Nothing is marked returned that didn’t come back', 'KB-0128'],
          ['Installing the Customer Service phone app', 'Every install uses the same company settings', 'KB-0125'],
        ],
      } },
      { p: 'At Northstar, SOPs live in the knowledge base. Not every KB article is an SOP: an article can also be the fix for one fault.' },
      { h5: 'A Custom Installation Procedure' },
      { p: 'Some software can’t be installed by clicking Next. It needs choices that belong to one company: a server address, a site code, which parts to install. The first technician to install it writes those down, so the tenth install matches the first. That document is a **software package custom installation procedure**. A good one has four parts:' },
      { ol: [
        '**Before you start:** the license, the Windows version and the rights you need.',
        '**The steps,** with the exact value to enter at each one.',
        '**How to check it worked.**',
        '**What to do if it fails.**',
      ] },
      { p: 'Follow an SOP exactly. If a step doesn’t match what you see, stop and tell the SOP’s owner. If the SOP names another team as the installer, hand it to them with the SOP attached and its values filled in.' },
      { note: { title: 'On the Exam', text: 'CompTIA says “standard operating procedures (SOPs)” and “software package custom installation procedure”.' } },
      { p: 'When someone joins, a lot has to happen before their first morning. When someone leaves, a lot has to be shut off the same day. A checklist makes sure no row is forgotten, and every row has an owner.' },
      { table: {
        caption: 'New user setup checklist (onboarding)',
        head: ['Row', 'Owner at Northstar'],
        rows: [
          ['Start date, manager and job title confirmed', 'Human Resources'],
          ['Account created and added to the department’s groups', 'Server & Identity'],
          ['Mailbox and Microsoft 365 license', 'Messaging & Collaboration'],
          ['Laptop issued from stock and assigned in the asset record', 'Service Desk'],
          ['Accessories and app licenses issued', 'Service Desk'],
          ['Laptop set up and connected to the network', 'Desktop Support'],
          ['First sign-in, password change and the acceptable use policy, with the user', 'Service Desk'],
        ],
      } },
      { table: {
        caption: 'User off-boarding checklist',
        head: ['Row', 'Owner at Northstar'],
        rows: [
          ['Leaving date and time sent to IT', 'Human Resources'],
          ['Account disabled at that time, and remote sessions ended', 'Server & Identity'],
          ['Mailbox and files handed to the manager', 'Messaging & Collaboration'],
          ['Company email and data removed from the leaver’s phone', 'Server & Identity'],
          ['Equipment collected, compared with the asset record and checked in', 'Service Desk'],
          ['Software licenses released', 'Service Desk'],
        ],
      } },
      { ul: [
        'Human Resources starts both. A request in a hallway is not a record.',
        'Off-boarding is urgent. Access ends when the job does.',
        'Tick only the rows that are yours, and only what you did or saw.',
        'Someone who changes departments gets a short version of both: old access off, new access on.',
      ] },
      { p: 'You will do the account rows in Modules 7 and 8. In this module you do the Service Desk’s equipment rows.' },
      { note: { title: 'On the Exam', text: 'CompTIA says “new user/onboarding setup checklist” and “user off-boarding checklist”. Northstar’s tickets say “new starter” and “leaver”.' } },
      { p: 'Lesson 2.2’s SLA table is an **internal SLA**: a promise from one part of Northstar, the Service Desk, to another, the staff. An **external SLA**, also called a third-party SLA, is written into a contract with an outside provider: an internet provider, a cloud service, or the company that repairs leased copiers.' },
      { table: {
        caption: 'Internal and external SLAs',
        head: ['', 'Internal SLA', 'External (third-party) SLA'],
        rows: [
          ['Between', 'The Service Desk and Northstar’s staff', 'Northstar and an outside provider'],
          ['Written in', 'IT’s service targets (Lesson 2.2’s table)', 'The contract'],
          ['Measures', 'Respond and resolve times for each priority', 'Often uptime, and response or on-site times'],
          ['If it is missed', 'The lead is told, and it shows in reports', 'The contract’s penalty, such as a credit on the bill'],
          ['On your ticket', 'The SLA bar', 'A vendor case number, and On Hold – Awaiting Vendor'],
        ],
      } },
      { ul: [
        '**Uptime** is the share of time a service works. 99% allows about 3.65 days down in a year. 99.9% allows about 8.8 hours. 99.99% allows about 53 minutes.',
        'Waiting on a vendor does not pause Northstar’s clock (Lesson 2.2). So compare the vendor’s promised time with your ticket’s SLA due. If the vendor’s time is later, tell your lead now, not at the breach.',
      ] },
      { h5: 'What a KB Article Contains' },
      { p: 'Lesson 2.3 gave Northstar’s five parts: Symptom, Cause, Fix or workaround, Result and Owner. Most knowledge bases use parts like these: a title, the symptoms, the solution or a workaround, links to more information, a date and an author. The date tells a reader whether the fix is still current. The author or owner tells them whom to ask. One article covers one problem, and every article uses the same template.' },
      { note: { title: 'On the Exam', text: 'CompTIA says “service-level agreements (SLAs): internal, external/third-party” and “knowledge base/articles”. Some companies call an agreement between two of their IT teams an operational level agreement (OLA). The exam says internal SLA.' } },
    ],
    comingUp: 'Work a practice queue in the IT Service Desk simulator (Lab 2.9, the guided queue shift): set Impact and Urgency, convert a request, write for both audiences, and attach and draft KB articles.',
  },
];

/* ------------------------------------------------------------ Diagrams */

/* Each diagram is drawn as inline SVG from the data below: a wide layout and
 * a narrow (phone) one, switched by a container query in the stylesheet. The
 * shared look comes from the its01-dg-* classes; the priority colours of the
 * matrix come from the its10-dg-* classes. Colours follow the page's theme
 * variables. */
const ITS10_DIAGRAMS = {
  states: {
    title: 'A Ticket’s States: Each One Says Whose Move It Is',
    caption: 'Read the state to see whose move it is. The SLA clock pauses only in On Hold – Awaiting Caller.',
    boxes: [
      { title: 'New', text: 'Nobody owns it yet' },
      { title: 'In Progress', text: 'You own it and you’re working it' },
      { title: 'Resolved', text: 'Fixed and confirmed, or the no-response policy ran its course' },
      { title: 'Closed', text: 'Closes by itself after 3 business days with no reply' },
    ],
    hold: {
      title: 'On Hold',
      text: 'Waiting on someone else. Always pick a reason',
      reasons: ['Awaiting Caller', 'Awaiting Change', 'Awaiting Problem', 'Awaiting Vendor'],
      pause: 'The SLA clock pauses only here',
    },
    reopen: 'Caller replies “still broken”: reopen it, don’t open a new ticket',
  },
  matrix: {
    title: 'Priority Comes From Impact × Urgency, Never From How Loud the Caller Is',
    caption: 'Find the Impact level, then its Urgency level. That cell is the priority.',
    corner: 'Impact ↓ / Urgency →',
    legend: 'Urgency: 1 High · 2 Medium · 3 Low',
    cols: ['Urgency 1 · High', 'Urgency 2 · Medium', 'Urgency 3 · Low'],
    rows: [
      { title: 'Impact 1 · High', text: 'a site, a department or a critical service', cells: ['P1 Critical', 'P2 High', 'P3 Moderate'] },
      { title: 'Impact 2 · Medium', text: 'a team, or one VIP or critical role', cells: ['P2 High', 'P3 Moderate', 'P4 Low'] },
      { title: 'Impact 3 · Low', text: 'one person, a workaround exists', cells: ['P3 Moderate', 'P4 Low', 'P5 Planning'] },
    ],
    strip: [
      'P1 · respond 15 min · resolve 4 h',
      'P2 · 30 min · 8 h',
      'P3 · 4 business hours · 2 business days',
      'P4 · 1 business day · 5 business days',
      'P5 · 2 business days · by agreement',
    ],
  },
  audiences: {
    title: 'One Ticket, Two Audiences',
    caption: 'The work note is for the next technician. The customer note is for the user. Both belong on the same ticket.',
    cards: [
      { title: 'Work notes', sub: 'Internal: IT staff only', lines: ['Reported · Tried · Result (+ Next action)', 'Evidence, exact errors, device names, what you ruled out'] },
      { title: 'Customer notes', sub: 'External: sent to the caller', lines: ['Greet the customer by name. Plain words: what happened, what they need to do, what happens next', 'No internal server names, other users’ details or security detail'] },
    ],
    steps: [
      { title: 'Search the KB first' },
      { title: 'Attach Knowledge when an article helps' },
      { title: 'Fixed something new? Create a KB draft for review' },
    ],
  },
};

// Every word a diagram shows, in reading order: the screen-reader description.
function its10DiagramWords(key) {
  const d = ITS10_DIAGRAMS[key];
  if (key === 'states') {
    const [a, b, c, e] = d.boxes.map((x) => `${x.title}: ${x.text}`);
    return `${a}. Then ${b}. Then ${c}. Then ${e}. Under In Progress, joined by a two-way arrow: ${d.hold.title}: ${d.hold.text}. ${d.hold.reasons.join(' · ')}. Awaiting Caller is highlighted: ${d.hold.pause}. A curved arrow from Resolved back to In Progress: ${d.reopen}.`;
  }
  if (key === 'matrix') {
    const rows = d.rows.map((r) => `${r.title} (${r.text}): ${r.cells.map((cell, i) => `${d.cols[i]} gives ${cell}`).join('; ')}`).join('. ');
    return `${d.corner}. ${rows}. Targets under the grid: ${d.strip.join('; ')}.`;
  }
  const cards = d.cards.map((c) => `${c.title}, ${c.sub}: ${c.lines.join('; ')}`).join('. ');
  return `${cards}. Under both: ${d.steps.map((s) => s.title).join(', then ')}.`;
}

// The engine draws the shapes and sizes the text (HdeskLearn.svg, HdeskLearn.DG);
// the three layouts below are Module 2's own.
const ITS10_DG = HdeskLearn.DG;
const { wrap: its10Wrap, boxHeight: its10BoxHeight, box: its10Box, arrow: its10Arrow, label: its10Label, markers: its10Markers } = HdeskLearn.svg;
function its10Svg(key, layout, width, height, body) {
  return HdeskLearn.svg.frame(ITS10_DIAGRAMS[key].title, `its10-dg-${key}-desc`, layout, width, height, body);
}

function its10StatesSvg(layout) {
  const d = ITS10_DIAGRAMS.states;
  const hold = d.hold;
  const id = `its10-dg-states-${layout}-arrow`;
  let body = its10Markers(id);
  const g = ITS10_DG[layout];

  if (layout === 'wide') {
    const w = 172, gap = 24, width = 4 * w + 3 * gap;
    const h = Math.max(...d.boxes.map((b) => its10BoxHeight(b, w, g)));
    const labelMax = 44;
    const labelLines = its10Wrap(d.reopen, labelMax).length;
    const top = 16 + labelLines * g.llh + 8 + 42;
    const c = (i) => i * (w + gap) + w / 2;
    d.boxes.forEach((b, i) => {
      const x = i * (w + gap);
      body += its10Box(b, x, top, w, h, g);
      if (i) body += its10Arrow(x - gap + 4, top + h / 2, x - 4, top + h / 2, id);
    });
    // The reopen loop: from Resolved's top, over, and down into In Progress.
    body += `<path class="its01-dg-line its01-dg-line-hl" d="M${c(2)},${top - 3} C${c(2)},${top - 56} ${c(1)},${top - 56} ${c(1)},${top - 5}" marker-end="url(#${id}-hl)"/>`;
    body += its10Label(d.reopen, (c(1) + c(2)) / 2, 16, 'middle', true, labelMax, g);
    // On Hold, under In Progress, joined by a two-way arrow.
    const hy = top + h + 46;
    body += its10Arrow(c(1), top + h + 3, c(1), hy - 3, id, false, true);
    const textLines = its10Wrap(hold.text, 75);
    const chipTop = hy + 50 + (textLines.length - 1) * g.lh + 14;
    const chipH = 34;
    const labelY = chipTop + chipH + 22;
    const bh = labelY + 12 - hy;
    body += `<rect class="its01-dg-box" x="0" y="${hy}" width="${width}" height="${bh}" rx="10"/>`;
    body += `<text class="its01-dg-title" x="${g.pad}" y="${hy + 28}">${esc(hold.title)}</text>`;
    body += textLines.map((line, i) => `<text class="its01-dg-text" x="${g.pad}" y="${hy + 50 + i * g.lh}">${esc(line)}</text>`).join('');
    hold.reasons.forEach((reason, i) => {
      const cx = 12 + i * 184;
      body += `<rect class="its01-dg-box${i === 0 ? ' its01-dg-hl' : ''}" x="${cx}" y="${chipTop}" width="176" height="${chipH}" rx="8"/>`;
      body += `<text class="${i === 0 ? 'its01-dg-sub' : 'its01-dg-text'}" x="${cx + 88}" y="${chipTop + 23}" text-anchor="middle">${esc(reason)}</text>`;
    });
    body += its10Label(hold.pause, 12, labelY, 'start', true, 60, g);
    return its10Svg('states', layout, width, hy + bh + 4, body);
  }

  // Narrow: one column. The reopen loop runs down the left edge, and the
  // In Progress to Resolved arrow down the right edge, past the On Hold box.
  const width = 320, x = 24, w = 272, gap = 30;
  const cx = x + w / 2;
  let y = 4;
  const tops = [], heights = [];
  [0, 1].forEach((i) => {
    if (i) { body += its10Arrow(cx, y + 3, cx, y + gap - 3, id); y += gap; }
    const h = its10BoxHeight(d.boxes[i], w, g);
    tops[i] = y; heights[i] = h;
    body += its10Box(d.boxes[i], x, y, w, h, g);
    y += h;
  });
  body += its10Arrow(cx, y + 3, cx, y + gap - 3, id, false, true);
  y += gap;
  // Characters per line in a given width, at the layout's text size (DG).
  const fit = (room) => Math.floor(room / (g.text * g.charW));
  const textLines = its10Wrap(hold.text, fit(w - 2 * g.pad));
  const titleY = y + g.pad + g.title;
  const chipH = g.lh + 12;
  const chipTop = titleY + g.lh + (textLines.length - 1) * g.lh + 14;
  const pauseLines = its10Wrap(hold.pause, fit(w - 24));
  const labelY = chipTop + chipH + g.llh;
  const restTop = labelY + (pauseLines.length - 1) * g.llh + 12;
  const bottom = restTop + 3 * (chipH + 6) - 6 + 12;
  body += `<rect class="its01-dg-box" x="${x}" y="${y}" width="${w}" height="${bottom - y}" rx="10"/>`;
  body += `<text class="its01-dg-title" x="${x + g.pad}" y="${titleY}">${esc(hold.title)}</text>`;
  body += textLines.map((line, i) => `<text class="its01-dg-text" x="${x + g.pad}" y="${titleY + (i + 1) * g.lh}">${esc(line)}</text>`).join('');
  hold.reasons.forEach((reason, i) => {
    const chipY = i === 0 ? chipTop : restTop + (i - 1) * (chipH + 6);
    body += `<rect class="its01-dg-box${i === 0 ? ' its01-dg-hl' : ''}" x="${x + 12}" y="${chipY}" width="${w - 24}" height="${chipH}" rx="8"/>`;
    body += `<text class="${i === 0 ? 'its01-dg-sub' : 'its01-dg-text'}" x="${cx}" y="${chipY + chipH / 2 + Math.round(g.text * 0.35)}" text-anchor="middle">${esc(reason)}</text>`;
  });
  body += its10Label(hold.pause, cx, labelY, 'middle', true, fit(w - 24), g);
  y = bottom;
  // Room between On Hold and Resolved for the reopen label, between the two edge arrows.
  const reopenLines = its10Wrap(d.reopen, fit(width - 56));
  body += its10Label(d.reopen, width / 2, y + g.llh + 4, 'middle', true, fit(width - 56), g);
  y += g.llh + 4 + (reopenLines.length - 1) * g.llh + 14;
  const resolvedH = its10BoxHeight(d.boxes[2], w, g);
  tops[2] = y; heights[2] = resolvedH;
  body += its10Box(d.boxes[2], x, y, w, resolvedH, g);
  y += resolvedH;
  body += its10Arrow(cx, y + 3, cx, y + gap - 3, id);
  y += gap;
  const closedH = its10BoxHeight(d.boxes[3], w, g);
  body += its10Box(d.boxes[3], x, y, w, closedH, g);
  y += closedH;
  const ipMid = tops[1] + heights[1] / 2;
  const resMid = tops[2] + heights[2] / 2;
  body += `<path class="its01-dg-line" d="M${x + w},${ipMid} H310 V${resMid} H${x + w + 4}" marker-end="url(#${id})"/>`;
  body += `<path class="its01-dg-line its01-dg-line-hl" d="M${x},${resMid} H10 V${ipMid} H${x - 4}" marker-end="url(#${id}-hl)"/>`;
  return its10Svg('states', layout, width, y + 4, body);
}

// 'P3 Moderate' -> 'p3'. Priority colours: its10-dg-p1 (darkest) to its10-dg-p5.
function its10PClass(cell) {
  const match = /P(\d)/.exec(cell);
  return match ? `p${match[1]}` : 'p5';
}
function its10Cell(cell, x, y, w, h, textLines) {
  const cls = its10PClass(cell);
  const light = cls === 'p1' || cls === 'p2';
  const textCls = light ? 'its10-dg-cell-text-light' : 'its10-dg-cell-text';
  const lines = textLines || [cell];
  const first = y + h / 2 + 5 - ((lines.length - 1) * 9);
  return `<rect class="its10-dg-${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>`
    + lines.map((line, i) => `<text class="${textCls}" x="${x + w / 2}" y="${first + i * 18}" text-anchor="middle">${esc(line)}</text>`).join('');
}

function its10MatrixSvg(layout) {
  const d = ITS10_DIAGRAMS.matrix;
  const g = ITS10_DG[layout];
  let body = '';

  if (layout === 'wide') {
    const rowW = 200, cw = 176, gap = 4, headH = 40;
    const x0 = rowW + gap;
    const width = x0 + 3 * cw + 2 * gap;
    body += its10Label(d.corner, 0, headH - 12, 'start', false, 40, g);
    d.cols.forEach((col, i) => {
      body += `<text class="its01-dg-title" x="${x0 + i * (cw + gap) + cw / 2}" y="${headH - 12}" text-anchor="middle">${esc(col)}</text>`;
    });
    const h = Math.max(...d.rows.map((r) => its10BoxHeight({ title: r.title, text: r.text }, rowW, g)));
    d.rows.forEach((r, ri) => {
      const y = headH + ri * (h + gap);
      body += its10Box({ title: r.title, text: r.text }, 0, y, rowW, h, g);
      r.cells.forEach((cell, ci) => { body += its10Cell(cell, x0 + ci * (cw + gap), y, cw, h); });
    });
    // The strip of targets under the grid: one cell per priority.
    const stripY = headH + 3 * (h + gap) + 14;
    const sw = (width - 4 * 6) / 5;
    const parts = d.strip.map((s) => s.split(' · '));
    const boxes = parts.map((p) => ({ title: p[0], lines: p.slice(1) }));
    const sh = Math.max(...boxes.map((b) => its10BoxHeight(b, sw, g)));
    boxes.forEach((b, i) => { body += its10Box(b, i * (sw + 6), stripY, sw, sh, g); });
    return its10Svg('matrix', layout, width, stripY + sh + 4, body);
  }

  // Narrow: one block per impact row, its three cells one under another
  // (three across would not fit the text size).
  const width = 320, cw = 300, gap = 4, ch = g.lh + 14;
  const fit = (room) => Math.floor(room / (g.text * g.charW));
  const legendLines = its10Wrap(d.legend, fit(cw));
  body += its10Label(d.legend, width / 2, g.llh - 4, 'middle', false, fit(cw), g);
  let y = g.llh - 4 + (legendLines.length - 1) * g.llh + 16;
  d.rows.forEach((r, ri) => {
    const textLines = its10Wrap(r.text, fit(cw));
    const titleY = (ri ? 16 : 0) + g.title;
    body += `<text class="its01-dg-title" x="10" y="${y + titleY}">${esc(r.title)}</text>`;
    body += textLines.map((line, i) => `<text class="its01-dg-text" x="10" y="${y + titleY + (i + 1) * g.lh}">${esc(line)}</text>`).join('');
    const cellsTop = y + titleY + textLines.length * g.lh + 10;
    r.cells.forEach((cell, ci) => {
      body += its10Cell(cell, 10, cellsTop + ci * (ch + gap), cw, ch, [`Urgency ${ci + 1} · ${cell}`]);
    });
    y = cellsTop + 3 * (ch + gap) - gap;
  });
  y += 16;
  const sw = 300;
  d.strip.forEach((s) => {
    const p = s.split(' · ');
    const box = { title: p[0], text: p.slice(1).join(' · ') };
    const sh = its10BoxHeight(box, sw, g);
    body += its10Box(box, 10, y, sw, sh, g);
    y += sh + 6;
  });
  return its10Svg('matrix', layout, width, y, body);
}

function its10AudiencesSvg(layout) {
  const d = ITS10_DIAGRAMS.audiences;
  const id = `its10-dg-audiences-${layout}-arrow`;
  const g = ITS10_DG[layout];
  let body = its10Markers(id);

  if (layout === 'wide') {
    const cw = 345, gap = 30, width = 2 * cw + gap;
    const ch = Math.max(...d.cards.map((c) => its10BoxHeight(c, cw, g)));
    d.cards.forEach((c, i) => { body += its10Box(c, i * (cw + gap), 4, cw, ch, g); });
    const sw = 200, sgap = 60;
    const sy = 4 + ch + 30;
    const sh = Math.max(...d.steps.map((s) => its10BoxHeight(s, sw, g)));
    d.steps.forEach((s, i) => {
      const x = i * (sw + sgap);
      body += its10Box(s, x, sy, sw, sh, g);
      if (i) body += its10Arrow(x - sgap + 4, sy + sh / 2, x - 4, sy + sh / 2, id);
    });
    return its10Svg('audiences', layout, width, sy + sh + 4, body);
  }

  const width = 320, x = 10, w = 300, gap = 30;
  let y = 4;
  d.cards.forEach((c) => {
    const h = its10BoxHeight(c, w, g);
    body += its10Box(c, x, y, w, h, g);
    y += h + 14;
  });
  y += 8;
  d.steps.forEach((s, i) => {
    if (i) { body += its10Arrow(x + w / 2, y + 3, x + w / 2, y + gap - 3, id); y += gap; }
    const h = its10BoxHeight(s, w, g);
    body += its10Box(s, x, y, w, h, g);
    y += h;
  });
  return its10Svg('audiences', layout, width, y + 4, body);
}

const ITS10_DIAGRAM_DRAW = { states: its10StatesSvg, matrix: its10MatrixSvg, audiences: its10AudiencesSvg };

/* ------------------------------------------------------ Knowledge check */

/* A program check. The A+ Check is a separate step. It is not graded. Same
 * shape as one entry of Module 1's checks. In the results, a right answer
 * shows its why line and a wrong answer its ifWrong line, which never names or
 * hints at the right answer. ifWrong has null on the right answer. */
const ITS10_CHECK = {
  title: 'Knowledge Check',
  questions: [
    { q: 'A technician closes a ticket with the note “fixed.” What is missing?',
      choices: ['An asset tag', 'What was reported, what was tried and the result', 'A change approval', 'The caller’s manager'], answer: 1,
      why: 'Every work note covers Reported, Tried and Result, so the next technician never starts from zero. “Fixed” tells them nothing (Lesson 2.3).',
      ifWrong: ['An asset tag says which device it is. It belongs in the Configuration item field.', null, 'Most tickets need no change approval, so that isn’t what’s missing.', 'A manager only appears in a note when an approval was needed.'] },
    { q: 'Which field routes work to the right team?',
      choices: ['Short description', 'Assignment group', 'Contact type', 'Resolution code'], answer: 1,
      why: 'Assignment group is the team that owns the ticket now; Assigned to is the person in that team (fields table, Lesson 2.1).',
      ifWrong: ['The short description is the one-line summary a reader scans to see what the ticket is about.', null, 'Contact type records how the user reached you: phone, email, chat.', 'The resolution code is chosen at the end, to say how the ticket was closed.'] },
    { q: 'A user asks for new software. How should it be logged?',
      choices: ['Incident', 'Problem', 'Requested item from the catalog', 'Change failure'], answer: 2,
      why: 'Asking for something new is a request, logged as a Requested Item (RITM) from the Service Catalog, so it gets its approval and tracking (Lesson 2.1).',
      ifWrong: ['An incident is something that used to work and now doesn’t; nothing is broken here.', 'A problem record is a separate record used to find the cause behind repeated incidents. Nothing here repeats.', null, 'Nothing was changed and nothing failed.'] },
    { q: 'A ticket is waiting on the user’s reply. Which state pauses the SLA?',
      choices: ['In Progress', 'On Hold – Awaiting Caller', 'On Hold – Awaiting Vendor', 'Resolved'], answer: 1,
      why: 'The clock pauses only while you’re waiting on the user, in On Hold – Awaiting Caller. Every other open state keeps it running (Lesson 2.1 and the SLA table).',
      ifWrong: ['In Progress means it’s your move, so the clock runs.', null, 'Waiting on a vendor doesn’t pause Northstar’s clock.', 'Resolved isn’t a waiting state: the fix is done and confirmed, or the no-response policy has run its course.'] },
    { q: 'One user has a deadline in an hour, and a workaround is available. Which priority does the matrix give for Impact 3 × Urgency 1?',
      choices: ['P1', 'P2', 'P3', 'P4'], answer: 2,
      why: 'Find the row for Impact 3 (one person, a workaround exists) and the column for Urgency 1 (high): P3 Moderate. A deadline can’t make one person’s ticket a P1 (Lesson 2.2).',
      ifWrong: ['P1 and P2 need wider impact: a site, a department, a team or a critical role.', 'P1 and P2 need wider impact: a site, a department, a team or a critical role.', null, 'P4 would need a lower urgency than a deadline in an hour.'] },
  ],
};

/* ------------------------------------------------------------- A+ Check */

/* Step 2.8 (2026-12-28): A+ Core 2 4.1. Same shape as the Knowledge Check, its
 * own saved flag, and the same 70% pass mark. Not graded. */
const ITS10_APLUS_CHECK = {
  title: 'A+ Check: Documentation and Support Systems',
  questions: [
    { q: 'A help desk’s ticketing system has one Severity menu: Low, Medium, High. A caller says calmly, “Whenever you get a chance: nobody in Accounting can open the invoicing system.” Which severity fits?',
      choices: ['High', 'Low', 'Medium', 'None, until a manager confirms it'], answer: 0,
      why: 'A whole department is blocked. A calm voice doesn’t lower it.',
      ifWrong: [null, 'A calm voice is not a measure of how much work has stopped.', 'Count how many people are blocked and whether they can still work.', 'The technician sets it from the facts when the ticket is logged.'] },
    { q: 'A Tier 1 technician has followed the knowledge base article for a laptop that won’t charge. The last line says the charging port must be replaced. She has no parts and no tools. What is the correct next step?',
      choices: ['Close the ticket as “cannot fix”', 'Escalate to the next support level with her notes', 'Order a charging port and fit it herself', 'Tell the user to keep the laptop plugged in'], answer: 1,
      why: 'Hands-on repair belongs to a higher level.',
      ifWrong: ['The fault is still there, and someone else can fix it.', null, 'Buying parts and opening a laptop are not Tier 1 work.', 'That hides the fault and fixes nothing.'] },
    { q: 'During an office move, a laptop is found in a meeting room. A sticker on it reads “Company property, asset 004417.” What is the fastest way to find out who should have it?',
      choices: ['Sign in to it and read the files', 'Email all staff a photo', 'Look up the asset tag and read the assigned user', 'Read the serial number to the maker'], answer: 2,
      why: 'The record says whose it is.',
      ifWrong: ['That is someone’s data, and it proves nothing about who has the device.', 'It is slow, and it tells everyone a laptop is unattended.', null, 'The maker knows what it sold, not who has it now.'] },
    { q: 'A two-person IT team keeps spare keyboards, mice and cables in a cupboard and wants to know when to reorder. What is the simplest tool that does the job?',
      choices: ['An inventory list', 'A CMDB with relationships', 'An incident report', 'A service-level agreement'], answer: 0,
      why: 'Items and counts are all this needs.',
      ifWrong: [null, 'That maps what depends on what, which a box of cables doesn’t need.', 'That records an event.', 'That sets targets for service.'] },
    { q: 'A change is planned on a file server. The team wants a list of every application and shared folder that depends on that server before the work starts. Which tool answers that?',
      choices: ['The inventory list', 'The knowledge base', 'The off-boarding checklist', 'The CMDB'], answer: 3,
      why: 'Its relationships show what depends on the server.',
      ifWrong: ['It counts stock. It holds no dependencies.', 'It holds fixes and procedures.', 'That is for a person who is leaving.', null] },
    { q: 'A team lead emails the help desk: “Please order six monitors for my new hires today.” No request or approval exists. Under a normal procurement life cycle, what has to happen before anything is ordered?',
      choices: ['The monitors are given asset tags', 'The need is recorded in a request, and the cost is approved', 'The old monitors are retired', 'The vendor’s invoice is paid'], answer: 1,
      why: 'Buying starts with a recorded need and an approval.',
      ifWrong: ['Tags are added when the items arrive.', null, 'Retiring old equipment is not a condition for buying new.', 'Payment comes after the goods arrive.'] },
    { q: 'An audit finds 57 installed copies of a design app. The company’s license record shows 50. What is the problem?',
      choices: ['The app’s warranty has expired', 'Nothing: licenses are counted once for each building', 'The company is using more copies than it has the right to use', 'Seven users must be off-boarded'], answer: 2,
      why: 'It must remove copies or buy more licenses.',
      ifWrong: ['A warranty is about faulty hardware, not the number of copies.', 'Licenses are counted by user, device or seat.', null, 'Their jobs are not the issue. The count is.'] },
    { q: 'A visitor’s badge was used to open the server room after hours. Security has dealt with it. Which document records what happened, when, and what was done, so it can be reviewed later?',
      choices: ['An incident report', 'A standard operating procedure', 'A new user setup checklist', 'A knowledge base article'], answer: 0,
      why: 'It is the written record of an unusual event.',
      ifWrong: [null, 'That gives steps for a routine job.', 'That is for someone who is joining.', 'That tells a technician how to fix a known problem.'] },
    { q: 'A technician finishes the first install of a new time-tracking app. It needed several settings that are specific to her company. What should she do so the next install goes the same way?',
      choices: ['Keep the settings in her head for next time', 'Raise the ticket’s priority', 'Write an incident report', 'Document the steps and values as a custom installation procedure'], answer: 3,
      why: 'Anyone can then repeat the install exactly.',
      ifWrong: ['Then only she can install it.', 'Priority has nothing to do with how software installs.', 'Nothing went wrong.', null] },
    { q: 'Human Resources sends IT two notices: Ana starts on Monday, and Ben’s last day is Friday. Which document does IT follow for Ben?',
      choices: ['The new user setup checklist', 'The user off-boarding checklist', 'The procurement request', 'The warranty record'], answer: 1,
      why: 'It covers ending access and collecting equipment.',
      ifWrong: ['That one is for the person who is arriving.', null, 'That is for buying something.', 'That is about a device, not a person.'] },
    { q: 'A knowledge base article gives a fix, but it has no date and no author. Why is that a problem for the technician reading it?',
      choices: ['The SLA clock can’t start', 'The article can’t be found by search', 'She can’t tell whether the fix is still current, or whom to ask', 'The ticket can’t be given a category'], answer: 2,
      why: 'The date and the author answer both.',
      ifWrong: ['Articles don’t start or stop SLA clocks.', 'Search uses the article’s words.', null, 'A ticket’s category doesn’t depend on an article.'] },
    { q: 'A company’s internet provider guarantees 99.9% uptime in its contract and credits the bill when it misses. Which term describes that agreement?',
      choices: ['An internal SLA', 'A standard operating procedure', 'A warranty', 'An external (third-party) SLA'], answer: 3,
      why: 'It is a service promise from an outside provider, written into a contract.',
      ifWrong: ['That kind is between two parts of one company.', 'That gives the steps for a job.', 'That covers a faulty product.', null] },
  ],
};

/* ------------------------------------------------------- Objective, sources */

// The weekly objective, shown in the header card.
const ITS10_OBJECTIVE = 'By the end of this module you can log, categorize, and prioritize any ticket with Impact × Urgency, keep it inside its SLA, and tell an incident from a request. You can move a ticket through its states correctly, write work notes and customer notes to the Northstar standard, and find, attach, and draft knowledge base articles. A+ Core 2 4.1.';

const ITS10_SOURCES = [
  { title: 'CompTIA A+ Certification', org: 'CompTIA', url: 'https://www.comptia.org/certifications/a', note: 'A public reference for the certification this course’s content lines up with. This module teaches A+ Core 2 objective 4.1 (documentation and support systems). Its A+ Check practices that objective with exam-style questions. No certification exam is required to finish the program.' },
];

/* ----------------------------------------------------------- Page state */

// Saved to the student's account (module_progress.case_state): each check's
// "complete" and its time, the student's own picks on that check (so a reload
// shows them again), and whether the walkthrough was started. Never a score:
// the checks are not graded and gate only their step's tick. The capstone gate
// reads checkCompleted and aplusCore2CheckCompleted, so their names and meaning
// stay as they are.
const ITS10_STATE_ID = 'its10-page-v1';
// Students see the guided lab as Lab 2.9; its key is older than that
// numbering. Module 2 completes on its Prove It; Lab 2.9 is Practice It.
const ITS10_LAB1_KEY = 'lab-its-10-priority-queue';
const ITS10_PRACTICE_KEY = 'lab-its-10-practice-tickets';
const ITS10_PROVE_KEY = 'lab-its-10-prove-it';
const ITS10_COACH_ID = 'hd-m10';
const ITS10_LAB1_START = 'Start Lab 2.9 walkthrough';

const ITS10_DEFAULT_STATE = {
  checkCompleted: false, checkCompletedAt: null, checkPicks: null,
  aplusCore2CheckCompleted: false, aplusCore2CheckCompletedAt: null, aplusCore2CheckPicks: null,
  consoleStarted: false, consoleCompleted: false,
};

let its10State = null;
// The readings' "Mark as done" keys are its-10-reading-<n> (itsReadingKey).
const ITS10_READING_NUMBERS = itsReadingNumbersIn(ITS10_LESSONS.flatMap((lesson) => lesson.blocks));

// Called by the engine on every draw (HdeskLearn: its page memory and the
// check's confirmed state follow the student signed in). options.onResult
// hears a resend of this browser's unconfirmed save (LabRuntime.loadCaseState).
function its10Load(user, options) {
  its10State = LabRuntime.loadCaseState(ITS10_STATE_ID, 'its-10', user, ITS10_DEFAULT_STATE, options);
  // The simulator's popup message is the only way a walkthrough is recorded;
  // a return by link only shows that it wasn't (see itsNoteCoachReturn).
  itsNoteCoachReturn(user, ITS10_COACH_ID, [ITS10_LAB1_KEY]);
  if (typeof markModuleContentOpened === 'function') markModuleContentOpened(user, 'it-support', 'its-10');
  return its10State;
}

// The same debounced case-state write as Module 1's check. With onResult, the
// caller hears whether the account saved it (the engine's check save).
function its10Save(onResult) {
  const user = its10Learn.user;
  if (user && its10State) LabRuntime.saveCaseState(ITS10_STATE_ID, 'its-10', user, its10State, onResult ? { onResult } : {});
}

/* ------------------------------------------------------- Knowledge check */

/* Step 2.7, a screen of its own (drawn by the engine). The student answers
 * all five questions with no right/wrong feedback, submits, then sees every
 * result at once. It's done when a submitted result is 70% or more (4 of 5):
 * only then is it saved to the account, with the answers. Not graded: no lab
 * attempt, no score saved, gates nothing. A lower retake saves nothing, so a
 * saved pass stays. */
const ITS10_CHECK_PASS_TENTHS = 7;

/* ------------------------------------------------------------- Sections */

// Lab 2.9: the hd-m10 coach on the practice queue in the IT Service Desk
// simulator (ui/helpdesk-coaches.js). Since 2026-11-20 Module 2 completes on
// its Prove It (course_module_labs, 20261120213000), so this lab is
// Practice It: not graded, no score.
function its10Lab1() {
  const button = itsWalkthroughButton(its10Learn.user, [ITS10_LAB1_KEY]);
  return `<section class="its01-section its01-lab-section" id="its10-lab-2-1" aria-labelledby="its10-lab-2-1-title">
    <div class="its01-section-heading"><span>1</span><div><p class="its01-kicker">Practice It · coached</p><h2 id="its10-lab-2-1-title">${esc(itsLabTitle(ITS10_LAB1_KEY))}</h2></div></div>
    <p class="its01-instruction">Work a six-ticket morning queue in the IT Service Desk simulator. Add the queue columns, set Impact and Urgency on every ticket, convert a request, link two tickets about one outage, put the queue in order, send a security ticket to the SOC, pause a ticket while you wait on the caller, attach a knowledge article, write a work note and a customer note, and resolve a ticket with a knowledge draft. Then, from an approved request, issue a new starter’s laptop, headset and app license and hand the setup to Desktop Support. A coach walks you through every step.</p>
    <p class="its01-instruction">Practice: not graded. Feedback only, no score.</p>
    <a class="itsw-evidence-button" data-its10-console-launch href="${esc(itsCoachLaunchHref(ITS10_COACH_ID, its10Learn.user))}" target="_blank" rel="opener">
      <i class="${button.icon}" aria-hidden="true"></i> ${{ redo: 'Redo the walkthrough', review: 'Review the walkthrough', start: ITS10_LAB1_START }[button.mode]}
    </a>
    ${itsWalkthroughNoticeHtml(its10Learn.user, ITS10_COACH_ID, [ITS10_LAB1_KEY], ITS10_LAB1_START)}
    ${itsLabStatusHtml(its10Learn.user, ITS10_LAB1_KEY, { label: 'Lab 2.9', prefix: 'its01', pendingText: 'Complete the guided walkthrough in the simulator to finish this lab.' })}
    ${itsRedoNoticeHtml(its10Learn.user, [{ key: ITS10_LAB1_KEY, action: 'Run the walkthrough again to resubmit this lab.' }])}
  </section>`;
}

// Lab 2.10, Module 2's unguided tickets (2-A to 2-G), not graded: the
// simulator opens just these tickets in their own saved shift
// (?practice=its-10, ui/helpdesk.js), with feedback but no score. Opened
// with an opener, so once all seven are done the simulator can report it
// (its10ReceivePracticeCompletion).
function its10PracticeTicketsHref(user) {
  const student = typeof LabRuntime !== 'undefined' ? LabRuntime.anonymousStudentId(user) : '';
  return `${SIM_ORIGIN}?practice=its-10&student=${encodeURIComponent(student)}#/helpdesk/tickets`;
}
function its10PracticeTickets() {
  return `<section class="its01-section its01-lab-section" id="its10-practice-tickets" aria-labelledby="its10-practice-tickets-title">
    <div class="its01-section-heading"><span>2</span><div><p class="its01-kicker">Practice It · on your own</p><h2 id="its10-practice-tickets-title">${esc(itsLabTitle(ITS10_PRACTICE_KEY))}</h2></div></div>
    <p class="its01-instruction">Seven tickets to work on your own. Three are waiting: Omar Haddad says his new assistant can’t use his calendar, Ines Calder writes back that the badge printer is still broken, and Marcus Lee hasn’t answered since Monday. Four more arrive on the next day: a dead dock, a leaver’s equipment, a copier that says call for service and an incident report. Decide what each ticket really is, follow the knowledge base and Northstar policy, and keep each SLA honest. Press Check my work on a ticket for feedback.</p>
    <p class="its01-instruction">Practice: not graded. Your answers aren’t sent. Finish all seven tickets. The simulator then tells this page, and your account records that you completed Lab 2.10.</p>
    <a class="itsw-evidence-button" data-its10-practice-launch href="${esc(its10PracticeTicketsHref(its10Learn.user))}" target="_blank" rel="opener">
      <i class="ri-play-list-line" aria-hidden="true"></i> Open the practice tickets
    </a>
    ${itsLabStatusHtml(its10Learn.user, ITS10_PRACTICE_KEY, { label: 'Lab 2.10', prefix: 'its01', pendingText: 'Finish all seven tickets.' })}
  </section>`;
}

function its10Sources() {
  return `<div class="msources-block">
    <h3 class="msources-title">Further Reading</h3>
    <ul class="msources-list">
      ${ITS10_SOURCES.map((source) => `<li class="msources-item">
        <a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer" class="msources-link"><span class="msources-title-text">${esc(source.title)}</span><span class="msources-org">${esc(source.org)}</span></a>
        ${source.note ? `<p class="msources-note">${esc(source.note)}</p>` : ''}
      </li>`).join('')}
    </ul>
  </div>`;
}

/* ------------------------------------------------------ Module 2 home */

/* Header card, path, progress card and step groups. They replaced the left
 * rail on this page only (2026-12-12). Display only: they read saved work and
 * save nothing. The engine locks the Prove It until the labs are done or
 * submitted (2026-12-26).
 * No row shows minutes (2026-12-20): every Module Home shows the same
 * progress card, and only this module had step times. The filed minutes stay
 * in portal/data.js. */
const ITS10_STEPS = [
  { num: '2.1', section: 'learn', icon: 'ri-book-open-line', reading: 1, target: 'its10-reading-1', short: 'A Ticket’s Life', title: 'A Ticket’s Life in ServiceNow' },
  { num: '2.2', section: 'learn', icon: 'ri-book-open-line', reading: 2, target: 'its10-reading-2', short: 'Impact and SLAs', title: 'Impact, Urgency, Priority, and SLAs' },
  { num: '2.3', section: 'learn', icon: 'ri-book-open-line', reading: 3, target: 'its10-reading-3', short: 'Notes and KB', title: 'Writing for Two Audiences and Using the Knowledge Base' },
  { num: '2.4', section: 'learn', icon: 'ri-book-open-line', reading: 4, target: 'its10-reading-4', short: 'Exam Words', title: 'Tickets in the Exam’s Words' },
  { num: '2.5', section: 'learn', icon: 'ri-book-open-line', reading: 5, target: 'its10-reading-5', short: 'Assets', title: 'Asset Management' },
  { num: '2.6', section: 'learn', icon: 'ri-book-open-line', reading: 6, target: 'its10-reading-6', short: 'Documents', title: 'The Documents a Service Desk Runs On' },
  { num: '2.7', section: 'learn', icon: 'ri-question-line', check: 'check', target: 'its10-checks', short: 'Knowledge Check', title: 'Knowledge Check' },
  { num: '2.8', section: 'learn', icon: 'ri-question-line', check: 'aplus', target: 'its10-aplus-check', short: 'A+ Check', title: 'A+ Check: Documentation and Support Systems' },
  { num: '2.9', section: 'practice', icon: 'ri-tools-line', labKey: ITS10_LAB1_KEY, target: 'its10-lab-2-1', short: 'Guided Lab', title: 'Guided Lab' },
  { num: '2.10', section: 'practice', icon: 'ri-tools-line', labKey: ITS10_PRACTICE_KEY, target: 'its10-practice-tickets', short: 'Practice Tickets', title: 'Practice Tickets' },
  { num: '2.11', section: 'prove', icon: 'ri-award-line', labKey: ITS10_PROVE_KEY, target: 'its10-prove-it', short: 'Assessment Lab', title: 'Assessment Lab' },
];
const ITS10_PROVE_SUMMARY = 'Work a new ticket queue on your own in the IT Service Desk simulator. Set Impact, Urgency, and Class on every ticket, and the Configuration item where a ticket names a device or an app. Link tickets about one outage, put the queue in work order, give your reasons, add an asset finding where a record changes what happens next, and rewrite one weak ticket. Plan on about 20 minutes.';

// Module Home and the screens are the engine's; below Home, Module 2's labs,
// its flashcards and Further Reading.
function viewItsModuleTen(user, program) {
  return its10Learn.view(user, program, {
    after: () => `${its10Lab1()}
      ${its10PracticeTickets()}
      ${its10Learn.flashcards()}
      <section class="its01-section" id="its10-sources" aria-labelledby="its10-sources-title"><div class="its01-section-heading"><span><i class="ri-book-open-line" aria-hidden="true"></i></span><div><p class="its01-kicker">Reference — not a graded step</p><h2 id="its10-sources-title">Sources &amp; Further Reading</h2></div></div>${its10Sources()}</section>`,
  });
}

// The engine wires the page; Module 2 adds its Lab 2.9 launch.
function wireItsModuleTenLab() {
  its10Learn.wire((event) => {
    const launch = event.target.closest('[data-its10-console-launch]');
    if (launch) {
      if (itsLaunchWalkthrough(event, launch, its10Learn.user, ITS10_COACH_ID)) {
        its10State.consoleStarted = true;
        its10Save();
      }
      itsRefreshWalkthroughNotice(its10Learn.user, ITS10_COACH_ID, [ITS10_LAB1_KEY], ITS10_LAB1_START);
    }
  });
}

/* ------------------------------------------- Lab 2.9 and Lab 2.10 saves */

// Lab 2.9's finished work, read from the cleaned snapshot (itsCleanCoachWork):
// Part A, the mouse ticket HD-2162 resolved with its knowledge draft in Review,
// and Part B (2026-12-28), the new starter request HD-2276 with every result
// recorded and the request still open. The coach shows Finish only after both,
// but a reopened ticket or an old tab could still send a message.
const ITS10_LAB1_LAST_TICKET = 'HD-2162';
const ITS10_LAB1_PART_B = 'HD-2276';
function its10PartBComplete(ticket) {
  const work = ticket && ticket.console;
  if (!work || ['Resolved', 'Closed', 'Canceled'].includes(ticket.status)) return false;
  const assets = work.assets || { records: [], stock: [], licenses: [] };
  const checklist = work.checklist || { ticked: [], notes: {} };
  const purchase = work.purchase || {};
  return [
    assets.records.some((row) => row.id === 'NS-LT-0468' && row.assignedTo === 'Jada Whitcomb'),
    Boolean(work.classification && work.classification.ci === 'NS-LT-0468'),
    assets.stock.some((row) => row.item === 'USB headset' && row.to - row.from === -1),
    purchase.catalog === 'Hardware purchase',
    assets.licenses.some((row) => row.name === 'Customer Service phone app' && row.assigned.includes('Jada Whitcomb')),
    (work.tasks || []).some((task) => task.group === 'Desktop Support (Tier 2)' && task.kb === 'KB-0125' && ['server', 'site', 'queue'].every((key) => task.fields[key])),
    checklist.ticked.includes('laptop') && Boolean(checklist.notes.accessories),
    Array.isArray(work.noteMissing) && !work.noteMissing.length && work.comments > 0,
  ].every(Boolean);
}
function its10Lab1Complete(work) {
  const find = (id) => (work && Array.isArray(work.tickets) ? work.tickets.find((entry) => entry.id === id) : null);
  const ticket = find(ITS10_LAB1_LAST_TICKET);
  const done = ticket && (ticket.status === 'Resolved' || ticket.status === 'Closed');
  return Boolean(done && ticket.console && ticket.console.kbDraft === 'Review') && its10PartBComplete(find(ITS10_LAB1_PART_B));
}

async function its10ReceiveCoachCompletion(event) {
  if (!event.data || event.data.type !== 'mnt-coach-complete' || event.data.id !== ITS10_COACH_ID) return;
  if (event.origin !== new URL(SIM_ORIGIN).origin) return;
  const user = await currentUser();
  if (!user) { itsConfirmCoachReceipt(event, false); return; }
  const wrongStudent = itsCoachStudentMismatch(event, user);
  if (wrongStudent) { itsConfirmCoachReceipt(event, false, wrongStudent); return; }

  const work = itsCleanCoachWork(event.data.work);
  const coachKey = `${user.userId}|${ITS10_COACH_ID}`;
  if (!its10Lab1Complete(work)) {
    itsIncompleteWalkthroughs.add(coachKey);
    itsRefreshWalkthroughNotice(user, ITS10_COACH_ID, [ITS10_LAB1_KEY], ITS10_LAB1_START);
    itsConfirmCoachReceipt(event, false, 'incomplete');
    return;
  }
  itsIncompleteWalkthroughs.delete(coachKey);

  // Submit first: Lab 2.9 counts as complete only once the portal has its
  // attempt (saved now, or already waiting or approved).
  const received = await itsSubmitWalkthroughLabs(user, 'its-10', [ITS10_LAB1_KEY], work, [ITS10_LAB1_LAST_TICKET, ITS10_LAB1_PART_B]);
  const stillSignedIn = await itsStillSignedIn(user);
  if (stillSignedIn) its10Learn.user = user;
  if (received) {
    const saved = LabRuntime.load(ITS10_STATE_ID, user, ITS10_DEFAULT_STATE);
    saved.consoleStarted = true;
    saved.consoleCompleted = true;
    LabRuntime.save(ITS10_STATE_ID, user, saved);
    if (stillSignedIn) its10State = saved;
    if (typeof markModuleLabComplete === 'function') markModuleLabComplete(user, 'it-support', 'its-10', ITS10_LAB1_KEY);
  }
  itsConfirmCoachReceipt(event, received);

  // Another student signed in meanwhile: their page is not redrawn or scrolled.
  if (!stillSignedIn || !document.querySelector('.its10-shell')) return;
  its10Learn.rerender();
  const section = document.getElementById('its10-lab-2-1');
  if (section) section.scrollIntoView({ block: 'start' });
}

// Lab 2.10's completion: the simulator's practice set says its seven tickets
// are done (ui/helpdesk.js hdPracticeReport; the set's `complete` list in
// ui/helpdesk-data.js). Saved once, as a lab attempt with no score and no
// answers: completion, its time and the ticket ids. Every message gets an
// answer, so the simulator can say whether it was saved.
const ITS10_PRACTICE_TICKETS = ['HD-2155', 'HD-2156', 'HD-2157', 'HD-2277', 'HD-2278', 'HD-2279', 'HD-2280'];
const ITS10_PRACTICE_LOCK_MS = 15000;
function its10StorageGet(key) { try { return localStorage.getItem(key); } catch (_) { return null; } }
function its10StorageSet(key, value) { try { localStorage.setItem(key, value); } catch (_) { /* storage blocked: no lock */ } }
function its10StorageRemove(key) { try { localStorage.removeItem(key); } catch (_) { /* storage blocked */ } }

async function its10ReceivePracticeCompletion(event) {
  const data = event.data;
  if (!data || data.type !== 'mnt-practice-complete' || data.id !== 'its-10') return;
  if (event.origin !== new URL(SIM_ORIGIN).origin) return;
  const reply = (saved, reason) => {
    if (!event.source || typeof event.source.postMessage !== 'function') return;
    event.source.postMessage({ type: 'mnt-practice-received', id: 'its-10', nonce: data.nonce, saved: saved === true, ...(reason ? { reason } : {}) }, event.origin);
  };
  const user = await currentUser();
  if (!user) { reply(false, 'signed-out'); return; }
  const wrongStudent = itsCoachStudentMismatch(event, user);
  if (wrongStudent) { reply(false, wrongStudent); return; }
  const tickets = Array.isArray(data.tickets) ? data.tickets : [];
  if (tickets.length !== ITS10_PRACTICE_TICKETS.length || !ITS10_PRACTICE_TICKETS.every((id) => tickets.includes(id))) { reply(false, 'incomplete'); return; }
  // Already recorded (as loaded at sign-in, or saved on this page).
  if (itsLabSubmitted(user, ITS10_PRACTICE_KEY)) { reply(true); return; }
  if (itsLabSubmitting(user, ITS10_PRACTICE_KEY)) { reply(false, 'busy'); return; }
  // lab_attempts allows many rows per lab and this lab has no
  // course_module_labs row, so the database won't refuse a second record.
  // Another course page tab in this browser may be saving right now (the
  // lock), or may already have saved (the database read): either way, no
  // second record.
  const lock = `mnt.practice-save.${user.userId}.${ITS10_PRACTICE_KEY}`;
  const held = Number(its10StorageGet(lock)) || 0;
  if (Date.now() - held < ITS10_PRACTICE_LOCK_MS) { reply(false, 'busy'); return; }
  its10StorageSet(lock, String(Date.now()));
  let saved = false;
  try {
    const existing = await its10SavedPracticeAttempt(user);
    if (existing === null) { reply(false, 'save-failed'); return; }
    if (existing) {
      user.latestLabAttemptByKey = { ...(user.latestLabAttemptByKey || {}), [ITS10_PRACTICE_KEY]: existing };
      saved = true;
    } else {
      saved = await itsSubmitLabAttempt(user, 'its-10', ITS10_PRACTICE_KEY, {
        state: 'complete', result: { source: 'mnt-practice-complete', practiceSet: 'its-10', tickets: ITS10_PRACTICE_TICKETS.slice(), parts: ITS10_PRACTICE_TICKETS.slice() },
      });
    }
  } finally {
    its10StorageRemove(lock);
  }
  if (saved && typeof markModuleLabComplete === 'function') markModuleLabComplete(user, 'it-support', 'its-10', ITS10_PRACTICE_KEY);
  reply(saved, saved ? '' : 'save-failed');
  // Another student signed in meanwhile: their page is not redrawn.
  if (!(await itsStillSignedIn(user))) return;
  its10Learn.user = user;
  if (document.querySelector('.its10-shell')) its10Learn.rerender();
}

// The student's saved Lab 2.10 record, read from the database: the attempt
// (in the shape latestLabAttemptByKey holds), false when there is none, or
// null when the read failed. A superseded or returned record doesn't count.
async function its10SavedPracticeAttempt(user) {
  if (typeof mntSupabase === 'undefined') return null;
  try {
    const { data, error } = await mntSupabase.from('lab_attempts')
      .select('completed_at, reviewed_at, redo_requested, superseded_at')
      .eq('user_id', user.userId).eq('lab_key', ITS10_PRACTICE_KEY)
      .not('completed_at', 'is', null)
      .order('completed_at', { ascending: false });
    if (error) { console.error('Lab 2.10 completion read failed', error); return null; }
    const row = Array.isArray(data) ? data.find((entry) => entry && !entry.superseded_at && entry.redo_requested !== true) : null;
    return row ? { completedAt: row.completed_at, reviewedAt: row.reviewed_at || null, redoRequested: row.redo_requested === true, supersededAt: row.superseded_at || null } : false;
  } catch (error) {
    console.error('Lab 2.10 completion read threw', error);
    return null;
  }
}

// A Prove It message changed the attempt: show it if this page is open.
function its10ProveChanged() {
  if (document.querySelector('.its10-shell')) its10Learn.rerender();
}

function its10OnMessage(event) {
  itsProveReceiveMessage(event, { moduleKey: 'its-10', labKey: ITS10_PROVE_KEY, onChange: its10ProveChanged });
  return Promise.all([its10ReceivePracticeCompletion(event), its10ReceiveCoachCompletion(event)]);
}

const its10Learn = HdeskLearn.register({
  moduleKey: 'its-10', moduleNumber: 2, program: 'it-support',
  keepPrefix: 'its10-player-',
  // Lesson 2.3's answer options moved on 2026-12-16 and again on 2026-12-28:
  // older saved picks are dropped.
  placeVersions: { 3: 3 },
  flashcards: ITS10_CARDS,
  lessons: ITS10_LESSONS,
  player: ITS10_PLAYER,
  parts: ITS10_PARTS,
  diagrams: { data: ITS10_DIAGRAMS, draw: ITS10_DIAGRAM_DRAW, words: its10DiagramWords },
  steps: ITS10_STEPS,
  objective: ITS10_OBJECTIVE,
  checks: {
    check: { data: ITS10_CHECK, saved: ['checkCompleted', 'checkCompletedAt', 'checkPicks'], passTenths: ITS10_CHECK_PASS_TENTHS },
    aplus: { data: ITS10_APLUS_CHECK, saved: ['aplusCore2CheckCompleted', 'aplusCore2CheckCompletedAt', 'aplusCore2CheckPicks'], passTenths: ITS10_CHECK_PASS_TENTHS },
  },
  prove: { labKey: ITS10_PROVE_KEY, prepLabKey: ITS10_LAB1_KEY, prepLabName: 'Lab 2.9', summary: ITS10_PROVE_SUMMARY, nextModule: 3 },
  state: { id: ITS10_STATE_ID, load: its10Load, save: its10Save, get: () => its10State },
});
// A saved "done" from elsewhere (itsReadingSet) redraws Module Home.
itsReadingsRegister('its-10', () => its10Learn.user, () => its10Learn.refreshHome());

registerModuleLab({
  program: 'it-support', moduleNumber: 2, moduleKey: 'its-10',
  view: viewItsModuleTen, wire: wireItsModuleTenLab, onMessage: its10OnMessage,
});
