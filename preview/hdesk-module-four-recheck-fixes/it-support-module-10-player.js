/* Module 2 (key its-10): the Learn It player's data for Lessons 2.1 to 2.6
 * (2026-12-15, Lessons 2.4 to 2.6 added 2026-12-28).
 *
 * The shared engine (it-support-learn-engine.js) draws the player: one page
 * at a time, each ending in one to three ungraded questions. Reading text is
 * never copied here: a page lists the positions of its blocks within its
 * reading (the blocks after that reading's "Reading N" heading in
 * ITS10_LESSONS). An h5 block named by `h` is the page's title. `parts` adds
 * Module 2's own interactive parts below: `swap` replaces a block, `after`
 * follows one. They draw with the engine's shared parts (its10Kit).
 *
 * Saved to the account: only the reading's done date (itsReadingSet), once every
 * question is right. An unfinished reading's page and picks are also kept in
 * this browser (Sign Out clears them); interactive state is page memory only. */

const ITS10_PLAYER = {
  1: [
    {
      title: 'What a Ticket Is', at: [0, 1, 2], after: { 2: 'convert' },
      check: {
        q: 'Why does it matter when a request is logged as an incident?',
        answer: 1,
        options: [
          ['It can’t be assigned to a team', 'Any open ticket can be assigned. The problem is somewhere else.'],
          ['It skips the approval and skews reports', 'A request needs its approval, and reports should count it as a request.'],
          ['Nothing: it’s the same ticket either way', 'Incidents and requests are tracked differently in ServiceNow.'],
        ],
      },
      more: [
        {
          q: 'Excel opened files fine yesterday. Today it crashes every time it opens one. How is it logged?',
          answer: 0,
          options: [
            ['An incident (INC)', 'Something that worked and now doesn’t is an incident.'],
            ['A requested item (RITM)', 'A requested item is for something new. Nothing new is being asked for.'],
            ['No ticket: just fix it', 'If it isn’t in the ticket, it didn’t happen.'],
          ],
        },
      ],
    },
    {
      h: 3, at: [4, 5], swap: { 5: 'fields' },
      check: {
        q: 'Which field is internal only and never seen by the caller?',
        answer: 0,
        options: [
          ['Work notes', 'Work notes are for IT staff: evidence, commands and handoff notes.'],
          ['Customer notes', 'Customer notes are sent to the caller.'],
          ['Short description', 'The short description is a one-line summary, not a private note.'],
        ],
      },
      more: [
        {
          q: 'Which field do you never type, because ServiceNow works it out?',
          answer: 1,
          options: [
            ['Urgency', 'You set Urgency yourself: how soon the business needs it fixed.'],
            ['Priority', 'Priority is calculated from Impact × Urgency. Re-check it whenever the facts change.'],
            ['Category', 'You pick the category, then correct it once you know the cause.'],
          ],
        },
        {
          q: 'You try to set a ticket to Resolved, and ServiceNow won’t let you. Which fields are you most likely missing?',
          answer: 2,
          options: [
            ['Contact type', 'Contact type records how the user reached you. It doesn’t block Resolved.'],
            ['Short description', 'A short description is needed, but it isn’t what Resolved checks for.'],
            ['Resolution code and resolution notes', 'They say why and how it was closed, and they’re required before Resolved.'],
          ],
        },
      ],
    },
    {
      h: 6, at: [7, 8, 9], after: { 9: 'states' },
      check: {
        q: 'A user opened the same ticket twice by mistake. Which state does the extra ticket get?',
        answer: 0,
        options: [
          ['Canceled', 'Canceled is for duplicates or tickets opened by mistake.'],
          ['Resolved', 'Resolved means the fix is done and confirmed, or the no-response policy has run its course.'],
          ['On Hold', 'On Hold means you’re waiting on someone.'],
        ],
      },
      more: [
        {
          q: 'In this course, when do you set a ticket to Resolved?',
          answer: 1,
          options: [
            ['As soon as you send the fix to the caller, even if nobody has confirmed it', 'Sending a fix isn’t enough on its own. Check what Resolved means in this course.'],
            ['When the fix is done and confirmed, or the no-response policy has run its course', 'Resolved means the fix is done and confirmed, or the caller never answered after the policy’s contact attempts.'],
            ['After 3 business days, whether or not anything was fixed', 'Three business days is when a Resolved ticket auto-closes.'],
          ],
        },
      ],
    },
    {
      title: 'Rules for Each State', at: [10, 11, 12], swap: { 10: 'rules' },
      check: {
        q: 'You hand a ticket to Network Operations. What state does real ServiceNow show?',
        answer: 0,
        options: [
          ['In Progress, under the new assignment group', 'Only the simulator shows Escalated. Real ServiceNow keeps it In Progress under the new group.'],
          ['Escalated', 'Escalated is how the simulator shows it, not real ServiceNow.'],
          ['Closed', 'Handing it to another team doesn’t close it. The work isn’t done.'],
        ],
      },
    },
  ],
  2: [
    {
      title: 'Impact, Urgency and Priority', at: [0, 1, 2, 3, 4], swap: { 3: 'traps' },
      check: {
        q: '“Hi, no rush at all, but my desk phone’s ringtone is very quiet. I can still hear it. Nobody else has this.” How urgent is it?',
        answer: 1,
        options: [
          ['High: the caller wrote to the desk', 'Writing to the desk doesn’t raise the urgency or the impact.'],
          ['Low: one person, a small problem, no deadline', 'Ask how many people are affected and how soon, then use the matrix.'],
          ['Medium: the caller sounds stressed', 'How the caller sounds never sets the urgency. Ask how soon the business needs it fixed.'],
        ],
      },
      more: [
        {
          q: 'What does a ticket’s impact measure?',
          answer: 2,
          options: [
            ['How soon the business needs it fixed', 'That’s urgency, not impact.'],
            ['How upset the caller sounds', 'Priority never comes from how loud the caller is.'],
            ['How much of the business is affected', 'Impact is how much of the business is affected: one person, a team, a site.'],
          ],
        },
      ],
    },
    {
      title: 'The Priority Matrix', at: [5, 14], swap: { 5: 'matrix' },
      check: {
        q: 'Impact 2 and Urgency 2. What priority does the matrix give?',
        answer: 1,
        options: [
          ['P2 High', 'P2 needs Impact 1 with Urgency 2, or Impact 2 with Urgency 1.'],
          ['P3 Moderate', 'Row 2, column 2 is P3 Moderate.'],
          ['P4 Low', 'P4 is Impact 2 with Urgency 3, or Impact 3 with Urgency 2.'],
        ],
      },
      more: [
        {
          q: 'Impact 2 and Urgency 1. What priority does the matrix give?',
          answer: 1,
          options: [
            ['P1 Critical', 'P1 needs Impact 1 with Urgency 1.'],
            ['P2 High', 'Row 2, column 1 is P2 High.'],
            ['P3 Moderate', 'Check the row and column again: row 2, column 1.'],
          ],
        },
      ],
    },
    {
      title: 'SLA Targets', at: [6, 7, 8, 9, 10], after: { 8: 'timer' },
      check: {
        q: 'Two P2 tickets are waiting. One has 6 hours of SLA left, the other has 25 minutes. Which do you work first?',
        answer: 0,
        options: [
          ['The one with 25 minutes left', 'Same priority, so the one with less SLA time left goes first.'],
          ['The one that arrived first', 'Arrival order never decides which ticket goes first.'],
          ['The one whose caller is louder', 'How loud a caller is never decides the order.'],
        ],
      },
      more: [
        {
          q: 'A P1 ticket was created at 09:00. By when must the desk respond?',
          answer: 0,
          options: [
            ['09:15', 'A P1 must get a response within 15 minutes.'],
            ['09:30', '30 minutes is a slower priority’s respond target.'],
            ['13:00', 'Four hours is P1’s resolve target, not its respond target.'],
          ],
        },
        {
          q: 'Your ticket is On Hold and the caller doesn’t answer. What does Northstar policy say?',
          answer: 1,
          options: [
            ['Close it the same day', 'Northstar gives the caller more than one day to answer.'],
            ['Three contact attempts over three business days, then resolve it', 'Then resolve it with the code “No response from caller” and tell them they can reopen it.'],
            ['Leave it On Hold until they reply', 'A ticket can’t wait forever. The policy sets a limit.'],
          ],
        },
      ],
    },
    {
      h: 11, at: [12, 13],
      check: {
        q: 'In the simulator, what does SLA due show before you triage a ticket?',
        answer: 0,
        options: [
          ['Not set', 'It’s timed from the Created time once you set Impact and Urgency.'],
          ['4 hours', 'That’s a resolve target. Think about what the simulator knows about a ticket before triage.'],
          ['15 minutes', 'That’s a respond target. Think about what the simulator knows about a ticket before triage.'],
        ],
      },
      more: [
        {
          q: 'In this module, does a request (RITM) show an SLA bar?',
          answer: 1,
          options: [
            ['Yes, with the same targets as an incident', 'Check which tickets the Northstar table covers.'],
            ['No', 'A request shows no SLA bar in this module. The Northstar table covers incidents.'],
            ['Yes, but only after it’s approved', 'Check which tickets the Northstar table covers.'],
          ],
        },
      ],
    },
    {
      h: 15, at: [16, 17],
      check: {
        q: 'Maren in Marketing can’t open a shared slide deck. She needs it for a meeting next week. Which reason would you write on the ticket?',
        answer: 0,
        options: [
          ['“Impact 3: only one person (Maren) is affected. Urgency 3: she needs it next week. Priority P5.”', 'One sentence gives the reason for each choice, so the next technician and your lead can check it.'],
          ['“P1: the user says it’s very important.”', 'Priority never comes from how loud the caller is, and this gives no reason for Impact or Urgency.'],
          ['“Impact 3, Urgency 3. Priority P5.”', 'The numbers are right, but there is no reason, so nobody can check your choice.'],
        ],
      },
    },
    {
      h: 18, at: [19],
      check: {
        q: 'Three tickets describe one outage. Which one becomes the parent?',
        answer: 1,
        options: [
          ['The one that arrived first', 'Arrival order doesn’t decide it.'],
          ['The clearest or widest report', 'The parent best describes the whole outage. The others become children.'],
          ['The one with the loudest caller', 'How loud a caller is never decides anything on a ticket.'],
        ],
      },
    },
    {
      h: 20, at: [21, 22, 23, 24, 25, 26, 27, 28, 29, 30], swap: { 23: 'weak', 27: 'eight' },
      check: {
        q: '“Tom Reyes (Legal, 3rd floor) can’t open contract PDFs in Adobe Acrobat since 10:30. Only Tom is affected. He has to send a contract by 14:00.” Which of the 8 parts is missing?',
        answer: 0,
        options: [
          ['What was already tried', 'It has who, where, what, since when, who else and business impact. Nothing says what was tried.'],
          ['Where (the location)', '“3rd floor” covers it.'],
          ['Business impact', '“A contract by 14:00” covers it.'],
        ],
      },
      more: [
        {
          q: 'Which short description follows the course rule?',
          answer: 1,
          options: [
            ['“Help!!”', 'A stranger scanning the queue can’t tell what’s wrong, who has it or where.'],
            ['“VPN won’t connect – 1 user – Marketing”', 'Symptom + who/what + where, in one line a stranger can scan.'],
            ['“Ticket for Callum”', 'It names a person but not the symptom or where.'],
          ],
        },
      ],
    },
  ],
  3: [
    {
      title: 'Work Notes and Customer Notes', at: [0, 1, 18], after: { 18: 'where' },
      check: {
        q: 'A caller asks why a customer note on their ticket mentions another user’s name. Which rule was broken?',
        answer: 2,
        options: [
          ['Customer notes must be short', 'Length isn’t the problem. Another user’s details never go in a customer note.'],
          ['Customer notes must list the commands you ran', 'Commands go in work notes, not customer notes.'],
          ['Never put other users’ details in a customer note', 'Customer notes go to the caller, so they never hold other users’ details, internal server names or anything security-sensitive.'],
        ],
      },
      more: [
        {
          q: 'Who reads work notes?',
          answer: 1,
          options: [
            ['The caller', 'The caller never sees work notes.'],
            ['IT staff, like the next technician', 'Work notes are internal: evidence and handoff details for the next technician.'],
            ['Everyone on the caller’s team', 'Work notes are internal only.'],
          ],
        },
      ],
    },
    {
      h: 2, at: [3, 4, 5, 6, 7], after: { 5: 'standard', 7: 'four' },
      check: {
        q: 'Which customer note follows the Northstar standard?',
        answer: 2,
        options: [
          ['“Re-pushed the policy on NS-SRV-04. Fixed.”', 'No greeting, no plain words, and it names an internal server.'],
          ['“Hi Keisha, all done.”', 'It doesn’t say what happened or what happens next.'],
          ['“Hi Keisha, your VPN access is working again. Please restart your laptop before you sign in. We’ll close this ticket tomorrow if everything still works.”', 'It greets Keisha, says what happened, says what to do and says what happens next.'],
        ],
      },
      more: [
        {
          q: 'A handoff note ends: “Next action: Desktop Support will look at it.” What is missing?',
          answer: 0,
          options: [
            ['By when', 'A next action names who, what and by when.'],
            ['The caller’s phone number', 'The ticket’s caller record already holds it.'],
            ['The word “urgent”', 'Priority says that.'],
          ],
        },
        {
          q: 'Which part of a work note says what you checked and did, with evidence?',
          answer: 1,
          options: [
            ['Reported', 'Reported is what the user said, in their words.'],
            ['Tried', 'Tried is what you checked and did, with evidence.'],
            ['Result', 'Result is what happened and how you confirmed it.'],
          ],
        },
      ],
    },
    {
      h: 8, at: [9, 10], swap: { 10: 'groups' },
      check: {
        q: 'The badge readers at the main door stopped working. Which group owns it?',
        answer: 0,
        options: [
          ['Facilities', 'Facilities owns power, HVAC and building access.'],
          ['Network Operations', 'Network Operations owns switches, Wi-Fi, firewalls, VPN and ISP circuits.'],
          ['Service Desk (Tier 1)', 'The desk takes the call and routes it, but doesn’t own building access.'],
        ],
      },
      more: [
        {
          q: 'A whole team lost access to their SharePoint site. Which group owns SharePoint?',
          answer: 1,
          options: [
            ['Server & Identity', 'Server & Identity owns servers, AD design, Group Policy and DNS/DHCP servers.'],
            ['Messaging & Collaboration', 'Messaging & Collaboration owns Exchange Online, Teams, SharePoint and M365 licensing policy.'],
            ['Desktop Support (Tier 2)', 'Desktop Support owns hands-on hardware, imaging and endpoint issues.'],
          ],
        },
      ],
    },
    {
      h: 11, at: [12], after: { 12: 'sort' },
      check: {
        q: 'A user’s laptop keyboard stopped typing the letter E this morning. How is it logged?',
        answer: 1,
        options: [
          ['A request', 'A request asks for something new. Nothing new is being asked for.'],
          ['An incident', 'It used to work and now doesn’t.'],
          ['A problem record', 'A problem record looks for the cause behind repeated incidents. This is one keyboard, once.'],
        ],
      },
    },
    {
      h: 13, at: [14, 15, 16, 17], after: { 16: 'walk' },
      check: {
        q: 'A KB draft reads: “Symptom: Teams shows error 0xCAA70004 at sign-in. Cause: An old saved password. Fix or workaround: Clear the saved Teams sign-in, then sign in again. Owner: Messaging & Collaboration.” Which part is missing?',
        answer: 0,
        options: [
          ['Result', 'It never says whether the fix worked.'],
          ['Cause', '“An old saved password” is the cause.'],
          ['Owner', 'Messaging & Collaboration is the owner.'],
        ],
      },
      more: [
        {
          q: 'When do you search the KB?',
          answer: 0,
          options: [
            ['Before you start solving', 'Search the KB before you solve, using symptom words and exact error codes.'],
            ['After you’ve fixed it', 'By then you may have spent time on a problem that already has an article.'],
            ['Only when a lead asks you to', 'Searching the KB is your first move, not a special request.'],
          ],
        },
      ],
    },
  ],
  // Lessons 2.4 to 2.6 (2026-12-28). Each first page opens with a warm-up from
  // an earlier lesson (page.warm).
  4: [
    {
      title: 'Four Things Every Ticket Records', at: [0, 1, 2, 3, 4], after: { 4: 'names' },
      warm: {
        q: 'You link a weak ticket to its parent. What happens to the child’s priority?',
        answer: 0,
        options: [
          ['Nothing changes: you still set its Impact and Urgency from the facts', 'Linking joins the tickets. It fills in no field.'],
          ['It copies the parent’s priority', 'Linking does not fill in any field for you.'],
          ['It drops to P5 Planning', 'Linking never lowers a ticket.'],
        ],
      },
      check: {
        q: 'A ticket reads, “User can’t print.” The technician who picks it up has to call the user to ask which printer and what the screen says. Which record was weak?',
        answer: 0,
        options: [
          ['Description of issues', 'It should give the exact symptom and the error.'],
          ['Categories', 'A category names the kind of problem. It never holds the error text.'],
          ['User information', 'The technician knew whom to call.'],
        ],
      },
      more: [
        {
          q: 'Six tickets this week list the same laptop model with the same Windows version. Which record made that pattern visible?',
          answer: 0,
          options: [
            ['Device information', 'The model and operating system are recorded there.'],
            ['User information', 'That record is about the person.'],
            ['Categories', 'A category groups tickets by kind of problem, not by model.'],
          ],
        },
        {
          q: 'Besides helping to pick the right team, what are categories used for?',
          answer: 1,
          options: [
            ['Pausing the SLA clock', 'A category never changes the SLA clock.'],
            ['Reports that show which kinds of problems happen most', 'A manager can see where to add staff or fix a cause.'],
            ['Proving who the caller is', 'Verification does that.'],
          ],
        },
      ],
    },
    {
      title: 'Severity and Escalation Levels', at: [5, 6, 7, 8, 9, 10, 11], swap: { 9: 'levels' },
      check: {
        q: 'A ticketing system at another company has one menu: Low, Medium, High. Which exam term names that menu?',
        answer: 0,
        options: [
          ['Severity', 'It rates how serious the issue is.'],
          ['Categories', 'That term names the kind of problem.'],
          ['Escalation levels', 'That term is about who works on the ticket.'],
        ],
      },
      more: [
        {
          q: 'You have followed the KB article and the fault remains. The next step needs access you don’t have. What do you do?',
          answer: 2,
          options: [
            ['Keep trying things the article doesn’t list', 'Tier 1 works inside the knowledge base.'],
            ['Set the ticket to Resolved', 'Nothing has been fixed.'],
            ['Escalate to Tier 2 with a full note', 'They can read what you tried and carry on.'],
          ],
        },
        {
          q: 'Network Operations opens a case with the internet provider about a failed circuit. Who owns the Northstar ticket now?',
          answer: 1,
          options: [
            ['The provider', 'An outside company works its case in its system, not in Northstar’s.'],
            ['Someone inside Northstar', 'The team that opened the vendor case still owns the ticket.'],
            ['Nobody, until the provider replies', 'An open ticket is never left without an owner.'],
          ],
        },
      ],
    },
    {
      title: 'Three Kinds of Writing on One Ticket', at: [12, 13, 14, 15, 16], after: { 16: 'writing' },
      check: {
        q: 'Another technician opens your ticket after three days and can’t tell what has been tried. Which writing is missing?',
        answer: 1,
        options: [
          ['Issue description', 'That part says what was wrong at the start.'],
          ['Progress notes', 'Each step tried, with its result, belongs there.'],
          ['Issue resolution', 'That part is written at the end, once it is fixed.'],
        ],
      },
      more: [
        {
          q: 'Which line is a clear, concise issue resolution?',
          answer: 2,
          options: [
            ['“Done, closing.”', 'It tells a reader nothing they can use.'],
            ['“The user was very upset and it took a long time, but I think it is probably fine now.”', 'It is long, and still names no fix and no check.'],
            ['“Replaced the mouse’s batteries. The pointer moved normally for five minutes, and Priya confirmed.”', 'The fix, and how it was confirmed.'],
          ],
        },
      ],
    },
  ],
  5: [
    {
      title: 'Asset Tags, IDs and Assigned Users', at: [0, 1, 2, 3, 4, 5], swap: { 2: 'ids' },
      warm: {
        q: 'Which exam term matches the Configuration item field?',
        answer: 0,
        options: [
          ['Device information', 'It records the device or service that is affected.'],
          ['User information', 'That term is about the person.'],
          ['Categories', 'That term is about the kind of problem.'],
        ],
      },
      check: {
        q: 'A vendor’s warranty form asks for the number the maker printed on the device. Which ID is that?',
        answer: 0,
        options: [
          ['Serial number', 'The maker sets it, and warranty claims use it.'],
          ['Asset tag', 'The company adds that one itself.'],
          ['Ticket number', 'That identifies the ticket, not the device.'],
        ],
      },
      more: [
        {
          q: 'Four tablets are shared by everyone who works at the front desk. What should each record’s Assigned to show?',
          answer: 2,
          options: [
            ['The last person who reported a fault with it', 'Reporting a fault doesn’t make the device theirs.'],
            ['Nothing', 'A blank record has nobody to answer for the device.'],
            ['The front desk’s shared pool', 'A shared device is assigned to a place or a team.'],
          ],
        },
        {
          q: 'On an asset record, what does Assigned to mean?',
          answer: 1,
          options: [
            ['The technician working the ticket', 'That is what the field means on a ticket.'],
            ['The person who has the device', 'The record says whose hands it is in.'],
            ['The vendor that sold it', 'The vendor has a field of its own.'],
          ],
        },
      ],
    },
    {
      title: 'Inventory Lists and the CMDB', at: [6, 7, 8, 9, 10], after: { 10: 'stock' },
      check: {
        q: 'Every card reader on one floor stops working at once. Which tool shows what they have in common?',
        answer: 1,
        options: [
          ['The inventory list', 'It only counts stock on a shelf.'],
          ['The CMDB', 'Its relationships show what each one depends on.'],
          ['The Software Catalog', 'That lists approved apps.'],
        ],
      },
      more: [
        {
          q: 'The stock room has 3 headsets. You issue one. What do you do in the same minute?',
          answer: 0,
          options: [
            ['Lower the count to 2', 'The list is only useful while it is true.'],
            ['Add a CMDB relationship for the headset', 'Headsets are counted, not mapped.'],
            ['Leave it for the monthly stock check', 'By then nobody remembers where it went.'],
          ],
        },
        {
          q: 'What is a configuration item (CI)?',
          answer: 2,
          options: [
            ['A setting inside Windows', 'A CI is a thing that is tracked, not a setting on it.'],
            ['A ticket that has been escalated', 'That is a ticket, in a state.'],
            ['Anything the CMDB tracks: a device, an app, a service', 'Each one can be linked to the others.'],
          ],
        },
      ],
    },
    {
      title: 'The Procurement Life Cycle', at: [11, 12, 13, 14], swap: { 12: 'stages' },
      check: {
        q: 'A user asks for a docking station, and Stock shows 0. What is the first stage of buying one?',
        answer: 0,
        options: [
          ['Identify the need and record the reason', 'Nothing is bought without a recorded need.'],
          ['Place the order with the vendor', 'Nothing is ordered before it is approved.'],
          ['Tag the dock', 'It has not arrived yet.'],
        ],
      },
      more: [
        {
          q: 'A new monitor arrives from the vendor. What must happen before it goes to a desk?',
          answer: 2,
          options: [
            ['Three quotes are collected', 'Quotes come before buying.'],
            ['It is retired', 'That is the last stage of its life.'],
            ['It gets an asset tag and a record', 'Nothing is handed out untagged.'],
          ],
        },
        {
          q: 'A user asks, “Where is my new laptop? I asked two days ago.” Her purchase request shows Approval: Requested. What do you tell her?',
          answer: 1,
          options: [
            ['It has been ordered', 'The request has not reached that stage.'],
            ['It is waiting for budget approval', 'The request shows the stage it is in.'],
            ['It is in the stock room', 'Nothing has arrived.'],
          ],
        },
      ],
    },
    {
      title: 'Warranty and Licensing', at: [15, 16, 17, 18, 19], after: { 18: 'install' },
      check: {
        q: 'A desktop PC’s power supply fails 5 months after purchase. Its record shows a three-year warranty. What does that mean for the fix?',
        answer: 1,
        options: [
          ['The company must buy a new PC', 'Check the dates on the record again.'],
          ['The maker repairs or replaces the part at no cost', 'The fault is inside the warranty.'],
          ['The user pays for the repair', 'Company equipment is never the user’s bill.'],
        ],
      },
      more: [
        {
          q: 'Software Licenses shows a drawing app with 12 owned and 9 assigned. A user’s request for it is approved. What do you do?',
          answer: 0,
          options: [
            ['Assign one of the free licenses, then follow the install article', 'Three are free.'],
            ['Raise a purchase request', 'Count what is free first.'],
            ['Refuse: every license is in use', 'Subtract assigned from owned.'],
          ],
        },
        {
          q: 'A user spilled coffee into her laptop, which is 6 months old. Why is this not a warranty claim?',
          answer: 2,
          options: [
            ['The laptop is too new', 'Age inside the term never blocks a claim.'],
            ['Laptops don’t have warranties', 'Business laptops do.'],
            ['A warranty covers faults in the product, not accidents', 'A spill is accidental damage.'],
          ],
        },
      ],
    },
  ],
  6: [
    {
      title: 'Incident Reports', at: [0, 1, 2, 3], after: { 3: 'report' },
      warm: {
        q: 'Software Licenses shows 30 owned and 28 assigned. How many are free?',
        answer: 0,
        options: [
          ['2', 'Owned minus assigned.'],
          ['28', 'That is how many are in use.'],
          ['58', 'Adding the two does not show what is left.'],
        ],
      },
      check: {
        q: 'A manager who was on leave asks what happened during last week’s outage and what will prevent another. Which document answers her?',
        answer: 1,
        options: [
          ['The KB article for the fix', 'That tells a technician how to fix it. It doesn’t record what happened that day.'],
          ['The incident report', 'It records what happened, when, what was done and the follow-up.'],
          ['The SLA', 'That sets targets. It doesn’t record events.'],
        ],
      },
      more: [
        {
          q: 'Which line belongs in an incident report?',
          answer: 0,
          options: [
            ['“10:20: Dana Whitlock confirmed that Finance could open files again.”', 'A fact, with its time.'],
            ['“The server team was careless again.”', 'That is blame, not a fact.'],
            ['“It was probably a bad update.”', 'That is a guess.'],
          ],
        },
        {
          q: 'When is the best time to write an incident report?',
          answer: 2,
          options: [
            ['At the end of the quarter', 'By then the details are forgotten.'],
            ['Only if a customer complains', 'The report is for learning from the event, whoever noticed it.'],
            ['As soon as possible after the event', 'The details are still fresh.'],
          ],
        },
      ],
    },
    {
      title: 'Standard Operating Procedures', at: [4, 5, 6, 7, 8, 9, 10, 11], after: { 9: 'procedure' },
      check: {
        q: 'Two technicians install the same accounting client. One PC works and one doesn’t, because they typed different server names. What was missing?',
        answer: 1,
        options: [
          ['An incident report', 'That records an event after it happens.'],
          ['A custom installation procedure with the exact values', 'Everyone types the same thing.'],
          ['A higher priority', 'Priority doesn’t change how software installs.'],
        ],
      },
      more: [
        {
          q: 'You are following an SOP, and step 4 doesn’t match your screen. What do you do?',
          answer: 2,
          options: [
            ['Skip step 4 and carry on', 'Later steps depend on the earlier ones.'],
            ['Make up a step that seems close', 'The result is no longer the standard one.'],
            ['Stop and tell the SOP’s owner', 'The procedure may be out of date.'],
          ],
        },
        {
          q: 'How is an SOP different from a policy?',
          answer: 0,
          options: [
            ['A policy says what must be true, and an SOP gives the steps', 'One is the rule, the other is the method.'],
            ['An SOP is optional', 'It is the approved way to do the job.'],
            ['A policy is written by the vendor', 'The company writes both.'],
          ],
        },
      ],
    },
    {
      title: 'Onboarding and Off-Boarding Checklists', at: [12, 13, 14, 15, 16, 17], after: { 17: 'joiners' },
      check: {
        q: 'A manager stops you in the hallway: “Jo left today. Can you shut her account off?” No off-boarding request exists. What do you do?',
        answer: 1,
        options: [
          ['Disable the account at once on his word', 'A spoken request is not a record, and that row is not Tier 1’s.'],
          ['Ask Human Resources to raise the off-boarding request now, and tell your lead', 'The record starts the checklist, and it is urgent.'],
          ['Wait for the weekly leavers report', 'Access should end the day the job does.'],
        ],
      },
      more: [
        {
          q: 'An off-boarding checklist lists a laptop, a phone and a monitor. The leaver handed in the laptop and the monitor. What do you tick?',
          answer: 0,
          options: [
            ['Leave the equipment row open, record the laptop and the monitor as returned, and note the missing phone and who was told', 'The row stays open until everything in it is done, and the record shows what came back and what is still missing.'],
            ['All three, since she has left', 'Then the record would be false.'],
            ['Record nothing until the phone arrives', 'The two items you hold should be recorded today.'],
          ],
        },
        {
          q: 'Which row belongs on a new user setup checklist?',
          answer: 2,
          options: [
            ['Collect the laptop and the dock', 'That happens when someone leaves.'],
            ['Hand the mailbox to the manager', 'That happens when someone leaves.'],
            ['First sign-in and password change with the user', 'It is part of the first day.'],
          ],
        },
      ],
    },
    {
      title: 'SLAs Inside and Outside, and KB Articles', at: [18, 19, 20, 21, 22, 23], after: { 23: 'slas' },
      check: {
        q: 'Your P3 ticket must be resolved by Thursday 15:00. The copier vendor’s contract promises a visit by Friday. The ticket is On Hold – Awaiting Vendor. What do you do?',
        answer: 1,
        options: [
          ['Nothing: the clock is paused while the vendor works', 'Check which waiting state pauses the clock.'],
          ['Tell your lead now that the SLA is at risk', 'The vendor’s time is later than the ticket’s.'],
          ['Close the ticket, because it is the vendor’s now', 'Someone inside Northstar still owns it.'],
        ],
      },
      more: [
        {
          q: 'Northstar resolves P2 tickets within 8 hours. Which kind of SLA is that?',
          answer: 0,
          options: [
            ['Internal', 'It is a promise between two parts of one company.'],
            ['External', 'That kind is made with an outside provider.'],
            ['Not an SLA, because there is no contract', 'An SLA can be a promise inside one company.'],
          ],
        },
        {
          q: 'Which KB article is easiest for the next technician to use?',
          answer: 2,
          options: [
            ['One long article covering every printer fault', 'The reader has to hunt for the part that fits.'],
            ['A ticket’s work notes pasted in as they were', 'Notes tell one ticket’s story, not the steps to repeat.'],
            ['One article for one problem, in the standard template', 'The reader knows where each part is.'],
          ],
        },
      ],
    },
  ],
};

/* ---------------------------------------------------- Interactive parts */

const ITS10_FIELD_SAMPLES = ['INC0010231', 'Noor Aziz', 'Software > Email', 'Outlook', 'Phone', '3 – Low', '2 – Medium', '4 – Low', 'Service Desk (Tier 1)', 'Outlook can’t send – 1 user – Sales', 'Internal', 'Sent to caller', 'Empty until resolved'];
const ITS10_STATE_STEPS = [['New', 'Step 1'], ['In Progress', 'Step 2'], ['On Hold', 'Step 3'], ['Resolved', 'Step 4'], ['Closed', 'Step 5'], ['Canceled', 'Side exit']];
const ITS10_EIGHT = ['Who', 'Where', 'What', 'Since when', 'Who else', 'Business impact', 'Tried', 'Parent'];
const ITS10_EIGHT_LINE = [0, 0, 0, 1, 2, 3, 4, 5];
const ITS10_FOUR_LINES = ['Hi Yusuf,', 'your calendar is showing your meetings again.', 'You don’t need to do anything.', 'We’ll check in with you tomorrow morning, then close this ticket.'];
const ITS10_FOUR = ['Greet by name', 'What happened', 'What to do', 'What happens next'];
// The engine's shared parts and page memory for Module 2.
const its10Kit = () => HdeskLearn.get('its-10').kit;

// Each takes the reading's blocks, so the text on screen is the reading's own.
const ITS10_PARTS = {
  convert() {
    const k = its10Kit();
    const fixed = k.ui('convert', 'incident') === 'request';
    return `<div class="hdl-part"><p class="hdl-part-label">Try it: this request was logged as an incident. Convert it.</p>
      ${k.toggle('convert', [['incident', 'Logged as Incident'], ['request', 'Converted to Request']], fixed ? 'request' : 'incident')}
      ${k.ticket(fixed ? 'good' : 'bad', [['Number', fixed ? 'RITM0019312' : 'INC0019307'], ['Type', fixed ? 'Requested item (Service Catalog)' : 'Incident'], ['Short description', 'New docking station for my desk – 1 user – Finance'], ['Approval', fixed ? 'Requested' : 'None (skipped)']], fixed ? '<p>✓ Converted. The request now goes through its approval.</p>' : '')}</div>`;
  },
  fields(blocks) {
    const k = its10Kit();
    return k.explorer('fields', blocks[5].table, 'Click each field to see what it means and the rule in this course.', 'fields', ITS10_FIELD_SAMPLES);
  },
  states(blocks) {
    const k = its10Kit();
    const bullet = (i) => blocks[9].ul[i];
    const text = { New: blocks[7].p.split('. ')[0] + '.', 'In Progress': blocks[10].ul[2], 'On Hold': 'Reason: Awaiting Caller, Awaiting Change, Awaiting Problem or Awaiting Vendor.', Resolved: bullet(1), Closed: bullet(2), Canceled: bullet(0) };
    const seen = k.seen('states');
    const current = k.ui('states-current');
    return `<div class="hdl-part"><p class="hdl-part-label">Try it: walk a ticket through its states. Click each state.</p>
      <div class="hdl-finds">${ITS10_STATE_STEPS.map(([name, step]) => k.button('add', 'states', name, current === name, `hdl-find${seen.includes(name) ? ' is-seen' : ''}`, `${seen.includes(name) ? '<i class="ri-check-line" aria-hidden="true"></i> ' : ''}${esc(name)} <small>${step}</small>`)).join('')}</div>
      <div class="hdl-detail" data-live="states" aria-live="polite">${current === undefined ? '' : `<p>${k.text(text[current])}</p>`}</div>
      <p class="hdl-count">${seen.length} of ${ITS10_STATE_STEPS.length} states explored</p></div>`;
  },
  rules(blocks) {
    const k = its10Kit();
    const fronts = [['Waiting on the user', 'What does On Hold – Awaiting Caller do?'], ['A quiet ticket', 'An In Progress ticket has had no update for two days.'], ['Ownership', 'Who owns an open ticket?'], ['Still broken', 'The caller replies “still broken” to a Resolved ticket.']];
    return k.cards('rules', blocks[10].ul.map((item, i) => ({ name: fronts[i][0], front: fronts[i][1], back: `<p>${k.text(item)}</p>` })), 'Click to see the rule');
  },
  traps(blocks) {
    const k = its10Kit();
    const cards = blocks[3].ul.map((item) => /^\*\*(.+?)\*\* (“[^”]*”) (.+)$/.exec(item));
    if (!cards.every(Boolean)) return k.blocks([blocks[3]]);
    return k.cards('traps', cards.map((m, i) => ({ name: `Caller ${i + 1}`, front: m[2], back: `<p><strong>${esc(m[1])}</strong> ${esc(m[3])}</p>` })), 'Click to spot the trap');
  },
  matrix(blocks) {
    const k = its10Kit();
    const table = blocks[5].table;
    const sla = blocks[7].table;
    const picked = k.ui('matrix');
    const [r, c] = picked === undefined ? [] : picked.split('.').map(Number);
    const row = picked === undefined ? null : sla.rows.find((cells) => cells[0] === table.rows[r][c]);
    return `<div class="hdl-part"><p class="hdl-part-label">${esc(table.caption)}</p>
      <p>Find the row for Impact and the column for Urgency. The cell is the priority. Click any cell to see its SLA targets.</p>
      <div class="its10-table-wrap" tabindex="0" role="region" aria-label="${esc(table.caption)}"><table class="its10-table hdl-matrix"><thead><tr>${table.head.map((cell) => `<th scope="col">${esc(cell)}</th>`).join('')}</tr></thead>
      <tbody>${table.rows.map((cells, y) => `<tr><th scope="row">${esc(cells[0])}</th>${cells.slice(1).map((cell, x) => `<td>${k.button('set', 'matrix', `${y}.${x + 1}`, picked === `${y}.${x + 1}`, `hdl-p hdl-p-${cell.slice(1, 2)}`, esc(cell))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
      <div class="hdl-detail" data-live="matrix" aria-live="polite">${row ? `<strong>${esc(row[0])}</strong>${row.slice(1).map((cell, i) => `<p><b>${esc(sla.head[i + 1])}:</b> ${esc(cell)}</p>`).join('')}` : '<p>Pick a cell. Its respond and resolve targets show here.</p>'}</div></div>`;
  },
  timer() {
    const k = its10Kit();
    const state = k.ui('timer', 'In Progress');
    const paused = state === 'On Hold – Awaiting Caller';
    return `<div class="hdl-part"><p class="hdl-part-label">Try it: pick a ticket state.</p>
      ${k.toggle('timer', ['New', 'In Progress', 'On Hold – Awaiting Caller'].map((name) => [name, name]), state)}
      <p class="hdl-timer${paused ? ' is-paused' : ''}" data-live="timer" aria-live="polite"><i class="${paused ? 'ri-pause-fill' : 'ri-play-fill'}" aria-hidden="true"></i> SLA timer is ${paused ? 'paused' : 'running'}.</p></div>`;
  },
  weak(blocks) {
    const k = its10Kit();
    const which = k.ui('weak', 'Rewritten');
    const item = blocks[23].ul[which === 'Weak' ? 0 : 1];
    const match = /Short description: “(.*?)”\. Description: “(.*)”\.?$/.exec(item);
    if (!match) return k.blocks([blocks[23]]);
    return `<div class="hdl-part">${k.toggle('weak', [['Weak', 'Weak'], ['Rewritten', 'Rewritten']], which)}
      ${k.ticket(which === 'Weak' ? 'bad' : 'good', [['Short description', match[1]], ['Description', match[2]]])}</div>`;
  },
  eight(blocks) {
    const k = its10Kit();
    const items = blocks[29].ul.map((item) => item.replace(/ \([^()]*\)$/, ''));
    return `<div class="hdl-part">${k.finder('eight', ITS10_EIGHT, blocks[27].ul, (i) => ITS10_EIGHT_LINE[i], (i) => items[i])}</div>`;
  },
  where() {
    const k = its10Kit();
    const lines = [
      ['The command you ran and what it returned', 'Work note', 'Work notes contain evidence, commands, findings and handoff details.'],
      ['What the caller needs to do next, in plain words', 'Customer note', 'Customer notes are sent to the caller.'],
      ['The name of the server you restarted', 'Work note', 'Never put internal server names in a customer note.'],
    ];
    return k.sorter('where', 'Where Does It Go?', lines, [['Work note', 'Work note'], ['Customer note', 'Customer note']]);
  },
  standard() {
    const k = its10Kit();
    const meets = k.ui('standard', 'meets') === 'meets';
    const rows = meets
      ? [['Reported', 'Yusuf says his Outlook calendar shows no meetings since 08:00.'], ['Tried', 'Checked his mailbox in the admin center: calendar sync was stuck. Restarted the sync.'], ['Result', 'Meetings show again in Outlook and Teams. Yusuf confirmed by phone.'], ['Next action', 'Resolve tomorrow morning after a follow-up check.']]
      : [['Work note', 'Fixed it.'], ['Reported', '—'], ['Tried', '—'], ['Result', '—']];
    return `<div class="hdl-part">${k.toggle('standard', [['weak', 'Weak'], ['meets', 'Meets the Standard']], meets ? 'meets' : 'weak')}${k.ticket(meets ? 'good' : 'bad', rows)}</div>`;
  },
  four(blocks) {
    const k = its10Kit();
    return `<div class="hdl-part">${k.finder('four', ITS10_FOUR, ITS10_FOUR_LINES, (i) => i, (i) => blocks[7].ol[i])}</div>`;
  },
  groups(blocks) {
    const k = its10Kit();
    return k.explorer('groups', blocks[10].table, 'Click each group to see what it owns.', 'groups');
  },
  sort() {
    const k = its10Kit();
    const items = [
      ['Outlook won’t send', 'Incident', 'An incident is something that used to work and now doesn’t.'],
      ['A new monitor', 'Request', 'A request asks for something new.'],
      ['Access to a shared mailbox', 'Request', 'A request asks for something new. In the simulator it opens as an RITM with a Requested for user and an Approval field.'],
    ];
    return k.sorter('sort', 'Try it: sort the examples from this page.', items, [['Incident', 'Incident'], ['Request', 'Request']]);
  },
  walk() {
    const k = its10Kit();
    const steps = [
      {
        name: 'Step 1 · Search', ticket: 'INC0019518 “Outlook can’t send – 1 user – Sales”', story: 'Anika Brandt gets error 0x800CCC0E every time they click Send.', q: 'What do you search the KB for?', answer: 2,
        options: [['email broken', 'Too vague: it finds nothing useful. Search with symptom words and the exact error code.'], ['Anika Brandt Outlook', 'A person’s name isn’t a symptom. Search with symptom words and the exact error code.'], ['0x800CCC0E Outlook can’t send', 'Symptom words plus the exact error code. One article matches.']],
      },
      {
        name: 'Step 2 · Attach', story: '1 result: KB0019452 · Outlook can’t send: error 0x800CCC0E. You follow its steps, and Anika’s email sends.', q: 'The article fixed it. What do you do on the incident?', answer: 1,
        options: [['Submit a KB draft', 'An article already covers this. A draft is for something new.'], ['Attach Knowledge', 'Attached. The next technician sees which article fixed it.'], ['Resolve it with nothing linked', 'Link the article that helped, so a pattern is visible.']],
      },
      {
        name: 'Step 3 · A new problem', ticket: 'INC0019533 “OneDrive stuck on “Sync pending” – 1 user – HR”', story: 'You searched “OneDrive Sync pending” and “OneDrive storage full”: 0 results. You found the cause (storage full), freed up space, and sync finished.', q: 'Nothing in the KB covers this. What do you do?', answer: 2,
        options: [['Attach Knowledge', 'There’s no article to attach.'], ['Nothing: it’s fixed', 'The next person with this problem would start from zero.'], ['Submit a KB draft for review', 'Here’s the draft you send, with all five parts.']],
      },
    ];
    return k.walk('walk', 'Try it: work two tickets the KB-first way.', steps, [['KB draft', 'Sent for review'], ['Symptom', 'OneDrive shows “Sync pending” and never finishes.'], ['Cause', 'The user’s OneDrive storage is full.'], ['Fix or workaround', 'Move old files to the team site to free up space.'], ['Result', 'Sync finished in a few minutes.'], ['Owner', 'Messaging & Collaboration keeps this article current.']]);
  },
  names() {
    const lines = [
      ['Noor Aziz, Sales, floor 3, extension 4438', 'user', 'It says who has the problem and how to reach her.'],
      ['NS-LT-0122, Windows 11 Enterprise 24H2, on Wi-Fi', 'device', 'Tag, operating system and connection.'],
      ['Outlook shows ‘Cannot send’ since 09:10, on every message with an attachment.', 'issue', 'The exact error, when it started and how to repeat it.'],
      ['Software › Email', 'category', 'The kind of problem.'],
    ];
    return its10Kit().sorter('names', 'Try it: which exam name fits?', lines, [['user', 'User Information'], ['device', 'Device Information'], ['issue', 'Description of Issues'], ['category', 'Categories']]);
  },
  levels(blocks) {
    return its10Kit().rowFinder(blocks, [9], 'levels', 'Which level takes it?', [
      ['A password reset the KB covers', 'Tier 1 (Level 1)'],
      ['A laptop that needs a new keyboard fitted', 'Tier 2 (Level 2)'],
      ['A redesign of how the Wi-Fi network is divided', 'Tier 3 (Level 3)'],
      ['A fault inside a leased copier', 'Outside the company'],
    ]);
  },
  writing() {
    const lines = [
      ['Outlook shows ‘Cannot send’ since 09:10, on every message with an attachment.', 'description', 'What is wrong, since when.'],
      ['Cleared the Outbox and restarted Outlook: same error. The mailbox is at 99% of its limit.', 'progress', 'What was tried and found.'],
      ['Asked Noor for the exact error text. Waiting for her reply.', 'progress', 'An update while the ticket is open.'],
      ['Archived old mail to bring the mailbox to 71%. A test message with an attachment was sent and received.', 'resolution', 'The fix, and the check that it worked.'],
    ];
    return its10Kit().sorter('writing', 'Try it: description, progress or resolution?', lines, [['description', 'Issue Description'], ['progress', 'Progress Notes'], ['resolution', 'Issue Resolution']]);
  },
  // The IDs table as buttons, with one ticket for each ID.
  ids(blocks) {
    const table = blocks[2].table;
    const tickets = ['“Which of the floor’s four printers is it?”', '“The vendor wants the serial number before it sends a part.”', '“Remote Support asks for the PC’s name.”', '“Which dock driver does this laptop need?”'];
    return its10Kit().explorer('ids', { caption: table.caption, head: [...table.head, 'A ticket'], rows: table.rows.map((row, i) => [...row, tickets[i]]) }, 'Click each ID to see its row and one ticket.', 'IDs');
  },
  stock() {
    const lines = [
      ['A box of 20 USB mice', 'list', 'Count them. Nobody tracks one mouse.'],
      ['A laptop issued to a new starter', 'record', 'One tag, one record, one assigned user.'],
      ['Spare HDMI cables in the stock room', 'list', 'A count and a shelf are enough.'],
      ['A user’s second monitor', 'record', 'It has a tag, a purchase date and a warranty.'],
    ];
    return its10Kit().sorter('stock', 'Try it: inventory list, or asset record?', lines, [['list', 'Inventory List'], ['record', 'Asset Record']]);
  },
  stages(blocks) {
    const table = blocks[12].table;
    return its10Kit().pipeline('stages', 'From need to retirement. Click each stage.', table.rows.map(([stage, what, who, part]) => ({
      name: stage.replace(/^\d+\. /, ''),
      detail: `${what}. ${table.head[2]}: ${who}. ${table.head[3]}: ${part}.`,
    })));
  },
  install() {
    return its10Kit().verifyFlow('Can I install it?', [
      { title: 'Question 1', text: 'Is the app in the Software Catalog?' },
      { title: 'If No', text: 'It isn’t approved. Offer the approved app.', tone: 'stop' },
      { title: 'If Yes: Question 2', text: 'Is a license free?' },
      { title: 'If Yes', text: 'Assign the license, then install by its KB article.', tone: 'go' },
      { title: 'If No', text: 'Raise a purchase request, and tell the user it is waiting for approval.', tone: 'stop' },
    ]);
  },
  report() {
    const lines = [
      ['Reported to the Service Desk at 08:41.', 'when', 'A time the event was reported.'],
      ['08:47: escalated to Server & Identity with the error text.', 'done', 'An action, with its time and who did it.'],
      ['I think someone unplugged something.', 'out', 'A guess is not a fact.'],
      ['Server & Identity will add a check after each update.', 'follow', 'What will stop it happening again.'],
    ];
    return its10Kit().sorter('report', 'Try it: which part of the report?', lines, [['when', 'When'], ['done', 'What Was Done'], ['follow', 'Follow-Up'], ['out', 'Leave It Out']]);
  },
  procedure() {
    return its10Kit().explorer('procedure', {
      caption: 'A custom installation procedure',
      head: ['Part', 'Sample line'],
      rows: [
        ['Before you start', 'A license seat assigned to the user (Assets › Software Licenses). Windows 11. Desktop Support rights.'],
        ['The steps', 'Server: phones.northstar.example · Site code: HQ-01 · Queue group: the user’s team'],
        ['How to check it worked', 'Sign in. The status line shows Connected and the site code.'],
        ['What to do if it fails', 'Copy the error text into the task. Don’t run it again as Typical.'],
      ],
    }, 'Click each part to see a sample line.', 'parts');
  },
  joiners() {
    const lines = [
      ['Assign a laptop in the asset record', 'on', 'Equipment goes out.'],
      ['Disable the account at 17:00 on the last day', 'off', 'Access ends when the job does.'],
      ['Release the user’s software licenses', 'off', 'The licenses go back to the free count.'],
      ['Explain the acceptable use policy', 'on', 'It is part of the first day.'],
      ['Compare returned equipment with the asset record', 'off', 'Equipment comes back.'],
    ];
    return its10Kit().sorter('joiners', 'Try it: onboarding or off-boarding?', lines, [['on', 'Onboarding'], ['off', 'Off-Boarding']]);
  },
  slas() {
    const lines = [
      ['P1 tickets get a response within 15 minutes.', 'in', 'Northstar’s promise to its staff.'],
      ['The internet provider keeps the circuit up 99.9% of the time.', 'ex', 'It is in the provider’s contract.'],
      ['The copier vendor is on site by the next business day.', 'ex', 'It is in the vendor’s contract.'],
      ['P3 tickets are resolved within 2 business days.', 'in', 'Northstar’s promise to its staff.'],
    ];
    return its10Kit().sorter('slas', 'Try it: internal or external?', lines, [['in', 'Internal'], ['ex', 'External']]);
  },
};
