/* Module 8 (key its-06): the Learn It player's data for Lessons 8.1 to 8.9
 * (8.1 to 8.4: 2026-12-17; 8.5 to 8.9: 2026-12-29).
 *
 * The shared engine (it-support-learn-engine.js) draws the player: one page
 * at a time, each ending in one to three ungraded questions. Reading text is
 * never copied here: a page lists the positions of its blocks within its
 * reading (the blocks after that reading's "Reading N" heading in
 * ITS06_ENGINE_LESSONS). `title` names the page. `parts` adds Module 8's own
 * interactive parts below: `swap` replaces a block, `after` follows one. They
 * draw with the engine's shared parts (its06Kit).
 *
 * Table 1 and the account-status diagram show as written. Before changing a
 * question or part about account statuses, check the module's assessment rules
 * (the addendum, kept out of git). 2026-12-30.
 *
 * Saved to the account: only the reading's done date (itsReadingSet), once every
 * question is right. An unfinished reading's page and picks are also kept in
 * this browser (Sign Out clears them); interactive state is page memory only.
 * The card sort keeps its own saved "complete" (cardSortCompleted). */

const ITS06_PLAYER = {
  1: [
    {
      title: 'Four States That Look Alike', at: [0, 1, 2],
      check: {
        q: 'Nadine signs in to one PC with an account that exists only on that machine. What kind of account is it?',
        answer: 0,
        options: [
          ['A local account', 'It lives on that one machine, not in Active Directory.'],
          ['A domain account', 'Think about which computers that kind of account works on.'],
          ['A shared mailbox', 'A mailbox holds email. The question is about signing in to a PC.'],
        ],
      },
    },
    {
      title: 'Locked Out and Disabled', at: [3, 4, 5], swap: { 4: 'lockout' },
      check: {
        q: 'Lockout details point to a scheduled task on a server as the source of a repeat lockout. What do you do?',
        answer: 1,
        options: [
          ['Edit the task so it uses the new password', 'Changing something that runs on a server is outside what Tier 1 fixes here.'],
          ['Escalate to Tier 2 with what you found', 'A server, service or scheduled task is Tier 2’s to fix.'],
          ['Unlock the account every time it locks', 'The old password keeps arriving, so it locks again.'],
        ],
      },
      more: [
        {
          q: 'An account is disabled. The history shows a leave of absence and HR’s record that the person is back today. What does that allow?',
          answer: 2,
          options: [
            ['Nothing, because a disabled account stays off', 'Some disabled accounts can come back. Read what the history and HR say.'],
            ['Unlocking it, then asking HR afterwards', 'Unlocking deals with wrong passwords, not with an account someone turned off.'],
            ['Enabling it against that HR record', 'A return-to-work record from HR supports the enable.'],
          ],
        },
      ],
    },
    {
      title: 'Account Expired and Password Expired', at: [6, 7, 8, 9, 10], swap: { 9: 'password' },
      check: {
        q: 'A user’s password expired, they forgot the old one, and they never set up self-service reset. After you verify them, what applies?',
        answer: 1,
        options: [
          ['Email them a temporary password to use', 'A password is never typed or sent anywhere.'],
          ['Reset it under KB-0104, with a change at next logon', 'The one-time password is read on the call, and the user then chooses their own.'],
          ['Tell them to keep trying at the sign-in screen', 'The prompt asks for the old password, which they don’t have.'],
        ],
      },
    },
    {
      title: 'The Habit and How Strong the Check Must Be', at: [11, 12, 13], swap: { 12: 'habit' },
      check: {
        q: 'You have verified the caller and confirmed the request is approved. You notice another setting you could tidy on their account. What does the habit say?',
        answer: 2,
        options: [
          ['Change it now while the account is open', 'The approval covers one request.'],
          ['Change it and leave it out of the notes', 'Every action is written down, and this one wasn’t asked for.'],
          ['Do only what was asked', 'Then check it worked and write it down.'],
        ],
      },
      more: [
        {
          q: 'What does the check for a simple unlock use?',
          answer: 0,
          options: [
            ['A callback to the directory number and the employee ID', 'Both are needed, and the number comes from the directory.'],
            ['The caller’s name, department and manager’s name', 'Anyone can learn these.'],
            ['A reply from whatever number the caller gives you', 'A number the caller supplies proves nothing about who they are.'],
          ],
        },
      ],
    },
    {
      // The card sort is the lesson's own, kept as it was. It does not lock Next.
      title: 'Read, Then Act', at: [14, 15], swap: { 15: 'cardsort' },
      check: {
        q: 'Following the diagram, what comes between verifying the person and choosing a branch?',
        answer: 1,
        options: [
          ['Reset the account’s password', 'That is one possible action, and you don’t yet know which applies.'],
          ['Read the account’s status', 'The status decides which branch you take.'],
          ['Write up the whole ticket', 'The write-up records what was done, so it comes later.'],
        ],
      },
    },
  ],
  2: [
    {
      title: 'Groups Grant Access', at: [0, 1, 2], after: { 0: 'groups' },
      check: {
        q: 'Nikhil was added to a group an hour ago and has stayed signed in all day. What should he do to get the new access?',
        answer: 2,
        options: [
          ['Restart the app that opens the folder', 'The app keeps using the groups from his current sign-in.'],
          ['Wait for Entra Connect to run again', 'That copies accounts to the cloud. It doesn’t refresh a Windows sign-in.'],
          ['Sign out of Windows and sign back in', 'Windows reads his groups at sign-in.'],
        ],
      },
      more: [
        {
          q: 'Whose approval does a change to a group need?',
          answer: 0,
          options: [
            ['The resource owner’s', 'The person responsible for what the group opens decides who gets in.'],
            ['The user’s own', 'The person asking can’t approve their own access.'],
            ['A teammate who already has access', 'Having access doesn’t give someone the right to grant it.'],
          ],
        },
      ],
    },
    {
      title: 'Joiners, Movers and Leavers', at: [3, 4, 5], swap: { 5: 'events' },
      check: {
        q: 'Mireille joins Northstar on Monday. Which access does she get?',
        answer: 1,
        options: [
          ['A copy of a long-serving teammate’s groups', 'A teammate may hold extra access from earlier work.'],
          ['The groups for her role', 'Least privilege: only what the job needs.'],
          ['Every group in her department', 'Some of those serve jobs she doesn’t do.'],
        ],
      },
      more: [
        {
          q: 'Who decides what happens to a leaver’s account?',
          answer: 2,
          options: [
            ['The leaver’s closest teammate', 'A teammate has no authority over an account.'],
            ['Tier 1, when the calls stop', 'Silence doesn’t tell you someone has left.'],
            ['HR', 'Disabling is a decision, and it is not reversed without HR.'],
          ],
        },
      ],
    },
    {
      title: 'The License Group and Distribution Lists', at: [6, 7, 8, 9],
      check: {
        q: 'Norbert moves from Sales to Finance, and a cleanup removes him from GG-M365-E3-License. What will he notice?',
        answer: 0,
        options: [
          ['Outlook and Teams stop working', 'The group gives him the license, so losing it stops them.'],
          ['Only the old Sales folders close', 'This group isn’t tied to a department’s folders.'],
          ['Nothing until his password expires', 'License changes don’t wait for a password change.'],
        ],
      },
    },
  ],
  3: [
    {
      title: 'One Identity, Two Places', at: [0, 1, 2, 3],
      check: {
        q: 'An on-site password change was made a few minutes ago. About how long does it take to reach the cloud?',
        answer: 1,
        options: [
          ['About 30 minutes', 'That is the timing for something else that Entra Connect copies.'],
          ['About 2 minutes', 'Password changes travel faster than the regular copy.'],
          ['Not until the next sign-in on site', 'Entra Connect sends it without waiting for a sign-in.'],
        ],
      },
    },
    {
      title: 'Two Consoles, Licenses and Service Health', at: [4, 5, 6, 7], after: { 5: 'consoles' },
      check: {
        q: 'Teams fails for several people, and Service health shows a Microsoft advisory for Teams. What do you do?',
        answer: 2,
        options: [
          ['Reinstall Teams on each person’s PC', 'A local change can’t fix a problem at Microsoft’s end.'],
          ['Remove and re-add each person’s license', 'Their accounts are not the cause.'],
          ['Tell the users and leave their accounts alone', 'The advisory means the fault is with the service.'],
        ],
      },
      more: [
        {
          q: 'What turns on Outlook, Teams and the Office apps for a user?',
          answer: 0,
          options: [
            ['A Microsoft 365 license', 'Without it, an app can report that there is no license or fail to load.'],
            ['An MFA registration', 'That protects the sign-in. It turns no apps on.'],
            ['A distribution list', 'A list copies mail to its members and nothing more.'],
          ],
        },
      ],
    },
    {
      title: 'MFA and a Replaced Phone', at: [8, 9, 10, 11, 12], swap: { 10: 'mfa' },
      check: {
        q: 'A sign-in log says “user did not respond to notification”. What does this tell you?',
        answer: 1,
        options: [
          ['The method is gone and must be registered again', 'The prompt was sent to something. Think about who didn’t see it.'],
          ['Prompts reach the app but aren’t being seen', 'So there is nothing to reset yet.'],
          ['The password is wrong', 'This message is about the second check, not the password.'],
        ],
      },
    },
    {
      title: 'Sign-in Logs and Shared Mailboxes', at: [13, 14, 15, 16], after: { 13: 'signin' },
      check: {
        q: 'A colleague asks you to add them to a shared mailbox. What must you have before you change it?',
        answer: 0,
        options: [
          ['The mailbox owner’s approval', 'Mailbox and list changes need the owner to agree.'],
          ['The colleague’s own request', 'The person asking can’t approve their own access.'],
          ['A spare Microsoft 365 license', 'A shared mailbox needs no license of its own.'],
        ],
      },
      more: [
        {
          q: 'You add someone to a shared mailbox, and it isn’t in their Outlook ten minutes later. What is the best next step?',
          answer: 2,
          options: [
            ['Give them the password of the mailbox’s owner to use', 'Nobody is given another person’s password to reach a mailbox.'],
            ['Remove them and add them again right away', 'Starting over restarts the wait.'],
            ['Explain it can take up to an hour, then check again', 'Mailbox changes are not instant.'],
          ],
        },
      ],
    },
    {
      title: 'Four Objects That Sound Alike', at: [17], swap: { 17: 'objects' },
      check: {
        q: 'The Finance team wants one place with a shared inbox, calendar, files and a team. Which object fits?',
        answer: 1,
        options: [
          ['Distribution list', 'It only copies mail to inboxes.'],
          ['Microsoft 365 group', 'It brings all four together.'],
          ['Security group', 'It grants access and holds no inbox or calendar.'],
        ],
      },
    },
  ],
  4: [
    {
      title: 'How a Phone Connects', at: [0, 1], swap: { 1: 'connections' },
      check: {
        q: 'A user turns on airplane mode. What happens to the phone’s connections listed in this lesson?',
        answer: 1,
        options: [
          ['Only cellular data turns off', 'This setting covers more than the carrier connection.'],
          ['They all turn off', 'Airplane mode switches off the lot.'],
          ['Only Wi-Fi turns off', 'This setting covers more than the local network.'],
        ],
      },
      more: [
        {
          q: 'A user’s laptop has no network at a client site, and their phone has a good cellular signal. What can help?',
          answer: 0,
          options: [
            ['Turning on the phone’s hotspot', 'It shares the phone’s cellular data with the laptop.'],
            ['Turning on location services', 'That finds where the phone is. It gives the laptop no connection.'],
            ['Moving the eSIM to another phone', 'That changes which phone has the plan, not the laptop’s connection.'],
          ],
        },
      ],
    },
    {
      title: 'Company Phone or Personal Phone', at: [2, 3], swap: { 3: 'managed' },
      check: {
        q: 'Which statement about a personal phone used for work is right?',
        answer: 2,
        options: [
          ['A wipe removes everything on it', 'The company’s reach on a personal phone is narrower.'],
          ['It is enrolled in Intune like any company phone', 'Personal phones are handled a different way.'],
          ['Only the work apps are managed', 'App protection leaves the rest of the phone to its owner.'],
        ],
      },
    },
    {
      title: 'Compliance, Sync and Data Caps', at: [4, 5, 6],
      check: {
        q: 'A company phone has just become not compliant. Where is the fix made?',
        answer: 0,
        options: [
          ['On the phone itself', 'Install what is missing, then check status in Company Portal.'],
          ['In the policy, by taking the user out', 'A user is never removed from the policy to get them working.'],
          ['On the user’s laptop', 'The rule is failed by the phone, not the laptop.'],
        ],
      },
      more: [
        {
          q: 'Why would a large upload be set to Wi-Fi only?',
          answer: 1,
          options: [
            ['Uploads over cellular skip the compliance check', 'Compliance is about the phone’s state, not how files travel.'],
            ['The plan limits cellular data each month', 'A data cap is used up quickly by big files.'],
            ['OneDrive can’t sync without Wi-Fi', 'Sync can use cellular data too. That is the concern.'],
          ],
        },
      ],
    },
    {
      title: 'Side by Side', at: [7, 8], swap: { 7: 'sides' },
      check: {
        q: 'A company phone is lost, and the company wipes it. What is erased?',
        answer: 2,
        options: [
          ['Only the work apps’ data', 'Think about who manages this kind of phone, and how much of it.'],
          ['Only the saved Wi-Fi profiles', 'A wipe of this kind goes further than settings.'],
          ['The whole phone', 'The company manages the whole device.'],
        ],
      },
    },
    {
      title: 'Phone Connections and Missing Work Mail', at: [9, 10], swap: { 10: 'order' },
      check: {
        q: 'A phone’s location is rough inside a large building. Which kind of location uses nearby towers?',
        answer: 0,
        options: [
          ['Cellular location', 'It uses towers, is rougher, and works indoors.'],
          ['GPS positioning', 'It uses a different source. Look at what sits overhead.'],
          ['Bluetooth pairing', 'It pairs devices such as headsets and car kits.'],
        ],
      },
    },
  ],
  5: [
    {
      title: '3G, 4G and 5G', at: [0, 1, 2, 3, 4], swap: { 1: 'words' },
      warm: {
        q: 'You need to know whether a company phone meets Northstar’s rules. Where do you look?',
        answer: 1,
        options: [
          ['The Microsoft 365 admin center', 'That shows users and licenses, not a phone’s rules.'],
          ['The Intune admin center', 'It shows each company phone, and the rule it fails.'],
          ['The carrier’s website', 'The carrier knows the plan. It does not know Northstar’s rules.'],
        ],
      },
      check: {
        q: 'A driver in Florida brings in a phone from 2012. It powers on, but it has shown “No service” everywhere for years. It works on Wi-Fi. What is the likely reason?',
        answer: 2,
        options: [
          ['Its Bluetooth is off', 'Bluetooth connects nearby devices. It does not reach a carrier.'],
          ['Its data plan is used up', 'A used-up plan slows data. The phone would still show the carrier.'],
          ['It only knows older networks, and those were switched off', 'The phone needs replacing.'],
        ],
      },
      more: [
        {
          q: 'A new phone supports 5G and the area has 5G, but it never shows 5G. What do you check next?',
          answer: 0,
          options: [
            ['The carrier plan', 'The phone, the plan and the area must all support it.'],
            ['The screen lock', 'A lock has nothing to do with the network.'],
            ['The headset', 'It uses Bluetooth, not the cell network.'],
          ],
        },
        {
          q: 'A user works from a parked car. Her phone’s battery is at 9%, and her laptop needs internet for an hour. What helps with both problems?',
          answer: 1,
          options: [
            ['A Wi-Fi hotspot', 'It gives her internet and drains the phone faster.'],
            ['Tethering by USB cable', 'The laptop gets internet, and the phone charges.'],
            ['Airplane mode', 'It saves the battery and takes her internet away.'],
          ],
        },
      ],
    },
    {
      title: 'Cloud Words on a Microsoft 365 Ticket', at: [5, 6, 7], after: { 7: 'cloudwords' },
      check: {
        q: 'A manager says, “Our mail is on the same system as our competitor’s. Move us off!” What is true?',
        answer: 2,
        options: [
          ['Any user in one company can search the other’s mail', 'No. The spaces are separate.'],
          ['Sharing a system means sharing passwords', 'Each company has its own accounts.'],
          ['Each company has its own tenant, and sees only its own data', 'Many customers, separate spaces.'],
        ],
      },
      more: [
        {
          q: 'A cloud provider advertises “upload as much as you like, free”. A manager asks where a cost could still hide. What do you tell her to read about?',
          answer: 1,
          options: [
            ['Ingress fees', 'Those are for sending data in, the part they call free.'],
            ['Egress fees', 'Taking data out again is often charged.'],
            ['Availability', 'That is about staying up, not about cost.'],
          ],
        },
        {
          q: 'Northstar pays the same price for each user every month, however much each one uses. Which cloud word describes the **opposite** way of paying?',
          answer: 0,
          options: [
            ['Metered utilization', 'Metered means paying by the amount used, such as hours or gigabytes.'],
            ['SaaS', 'A price per user is how most finished cloud apps are sold.'],
            ['Shared resources', 'That is about equipment, not about how you pay.'],
          ],
        },
      ],
    },
  ],
  6: [
    {
      title: 'Email and Files', at: [0, 1, 2, 3], after: { 3: 'files' },
      warm: {
        q: 'A new account was made in Active Directory at 9:00. At 9:05 you can’t find it in Entra. What is most likely?',
        answer: 0,
        options: [
          ['The next sync has not run yet', 'Entra Connect copies accounts about every 30 minutes.'],
          ['The account is locked', 'A locked account still shows in Entra.'],
          ['The license is missing', 'An account appears in Entra with or without one.'],
        ],
      },
      check: {
        q: 'A user unticks a folder in Choose folders. A coworker says, “You just deleted the team’s files!” What really happened?',
        answer: 2,
        options: [
          ['The files went to the Recycle Bin', 'Nothing was deleted.'],
          ['The files moved to the coworker’s PC', 'This setting changes one PC only.'],
          ['The folder left this PC and is still online', 'Tick it again, and it comes back.'],
        ],
      },
      more: [
        {
          q: 'A user boards a flight with no Wi-Fi. A file in OneDrive has a cloud icon beside it. What will happen when she opens it in the air?',
          answer: 0,
          options: [
            ['It won’t open, because it is online only', 'She should download it before she leaves.'],
            ['It opens, because every OneDrive file is on the PC', 'A cloud icon says this one is not.'],
            ['It opens, but only to read', 'With no copy on the PC, there is nothing to read.'],
          ],
        },
        {
          q: 'You add a new starter’s account in Outlook. What do you type?',
          answer: 1,
          options: [
            ['The mail server’s name and port', 'Outlook looks those up by itself.'],
            ['Her work email address', 'She signs in, and Outlook does the rest.'],
            ['Her password, so she can watch', 'The user types her own password. Always.'],
          ],
        },
      ],
    },
    {
      title: 'Working Together', at: [4, 5, 6, 7, 8, 9, 10], after: { 10: 'sharelink' },
      check: {
        q: 'A user joins her first Teams meeting in ten minutes and has a new headset. What is the best way to prove it works?',
        answer: 1,
        options: [
          ['Join the meeting and ask who can hear her', 'It works, in front of everyone.'],
          ['Make a test call in Teams', 'It records a short message and plays it back.'],
          ['Restart the laptop', 'A restart does not show which microphone Teams uses.'],
        ],
      },
      more: [
        {
          q: 'Three people email one spreadsheet back and forth, and their changes keep getting lost. What do you suggest?',
          answer: 2,
          options: [
            ['Take turns, one day each', 'They still end up with several copies.'],
            ['Send it as a PDF', 'Then nobody can change it.'],
            ['Save it in OneDrive or a team and share one link', 'They all edit the same file, at the same time.'],
          ],
        },
        {
          q: 'A user on a borrowed PC has to fix one line in a Word document. Word is not installed. What is quickest?',
          answer: 0,
          options: [
            ['Open the document in the browser', 'Word on the web needs no installation.'],
            ['Install Word on the borrowed PC', 'That is slow, and it is not her PC.'],
            ['Retype it in an email', 'The document would still have the wrong line.'],
          ],
        },
      ],
    },
    {
      title: 'From Active Directory to the Cloud', at: [11, 12, 13, 14, 15, 16], after: { 16: 'dayone' },
      check: {
        q: 'A new starter is in Active Directory and in Entra. Outlook on the web says she doesn’t have a license. What do you do?',
        answer: 2,
        options: [
          ['Create her account again', 'She would end up with two.'],
          ['Wait for the next sync', 'She is in Entra, so the sync has already done its work.'],
          ['Add her to the license group, with the hiring record', 'The group gives the license.'],
        ],
      },
      more: [
        {
          q: 'You add a new starter to the license group at 9:00. At 9:05, Teams still says she has no license. What do you do?',
          answer: 1,
          options: [
            ['Reinstall Teams', 'The app is fine. The license has not arrived yet.'],
            ['Wait, then check again at about 9:15', 'The license follows in about 15 minutes.'],
            ['Give her a license by hand', 'Northstar gives licenses through the group.'],
          ],
        },
        {
          q: 'HR creates an account at 8:50. The last sync ran at 8:45. About when should it be in Entra?',
          answer: 0,
          options: [
            ['By about 9:15', 'The sync runs about every 30 minutes.'],
            ['At 8:52', 'About two minutes is right for a password change, not for a new account.'],
            ['Tomorrow', 'The sync runs all day.'],
          ],
        },
      ],
    },
  ],
  7: [
    {
      title: 'Locking the Screen', at: [0, 1, 2, 3, 4, 5], after: { 5: 'lockpick' },
      warm: {
        q: 'A user says, “I can open the plan, but I can’t change it.” What needs to change?',
        answer: 2,
        options: [
          ['Her password', 'She is signed in, because the file opens.'],
          ['Her license', 'Without one, the app would not open the file.'],
          ['The sharing link, from view to edit', 'The owner changes it.'],
        ],
      },
      check: {
        q: 'A warehouse worker wears gloves all day and holds his phone at arm’s length to scan. Which lock suits him, with a PIN behind it?',
        answer: 1,
        options: [
          ['Fingerprint', 'The sensor can’t read a finger through a glove.'],
          ['Facial recognition', 'It works without a finger on the sensor.'],
          ['Swipe', 'It is easy with gloves, and it protects nothing.'],
        ],
      },
      more: [
        {
          q: 'A thief takes a stolen phone apart to read its storage chip. The owner had set a PIN. What stops him?',
          answer: 0,
          options: [
            ['Device encryption', 'The stored data is scrambled without the key.'],
            ['Location services', 'They show where a phone is. They do not hide data.'],
            ['Airplane mode', 'It turns radios off. The chip is still readable.'],
          ],
        },
        {
          q: 'A user asks you to set his PIN to 123456 “so you can help me later”. What do you say?',
          answer: 2,
          options: [
            ['Set it, and write it in the ticket', 'Now everyone who reads the ticket can open his phone.'],
            ['Set it, and remind him to change it', 'You would know his PIN, and it is easy to guess.'],
            ['He picks his own PIN, and types it himself', 'Nobody at the desk needs to know it.'],
          ],
        },
      ],
    },
    {
      title: 'Profiles, Updates and Protection', at: [6, 7, 8, 9, 10], after: { 10: 'profile' },
      check: {
        q: 'A company wants all 200 phones to use the same Wi-Fi and to refuse short PINs. What is the best tool?',
        answer: 1,
        options: [
          ['An email asking everyone to do it', 'Some will forget, and nobody will know who.'],
          ['A configuration profile', 'One set of rules, sent to every phone.'],
          ['A locator app', 'It finds phones. It doesn’t set them up.'],
        ],
      },
      more: [
        {
          q: 'A user taps a link in a text. A page says “This site is blocked by Northstar”. What did its job?',
          answer: 2,
          options: [
            ['The screen lock', 'She was already past it.'],
            ['An OS update', 'Updates fix weak spots. They don’t judge websites.'],
            ['Content filtering', 'It blocks sites known to be dangerous.'],
          ],
        },
        {
          q: 'A user turned off app updates “to save data”. What do you suggest?',
          answer: 0,
          options: [
            ['Turn them on, over Wi-Fi only', 'The apps stay safe, and the data plan is not touched.'],
            ['Leave them off, because the OS still updates', 'An old app keeps its weak spots.'],
            ['Update each app once a year', 'A known weak spot stays open for months.'],
          ],
        },
      ],
    },
    {
      title: 'When the Phone Is Gone', at: [11, 12, 13, 14, 15], after: { 15: 'whodoes' },
      check: {
        q: 'A user lost her **own** phone. It has Outlook for work on it. She asks you to lock it in Intune. What do you tell her?',
        answer: 1,
        options: [
          ['You will lock it now', 'Her phone is not in Intune’s list.'],
          ['She can lock it with her own locator app, and you will report it', 'Each of you does your part.'],
          ['Nothing can be done until it is found', 'Waiting leaves work mail on a lost phone.'],
        ],
      },
      more: [
        {
          q: 'A company phone was stolen abroad. It holds contracts and won’t be recovered. Security Operations wants the data gone. Which method is that?',
          answer: 0,
          options: [
            ['A remote wipe', 'It erases the phone from far away.'],
            ['A remote backup', 'It keeps a copy. The phone still has its own.'],
            ['A new screen lock', 'It slows a thief down. The data is still there.'],
          ],
        },
        {
          q: 'A company phone is wiped after a loss, and the user gets a new one. What decides whether his work photos come back?',
          answer: 2,
          options: [
            ['Whether the old phone had a PIN', 'The PIN protected the data. It did not copy it.'],
            ['Whether the new phone is the same model', 'A backup can go to a different model.'],
            ['Whether a remote backup was on before the loss', 'No copy, nothing to restore.'],
          ],
        },
      ],
    },
  ],
  8: [
    {
      title: 'Apps and Updates That Fail', at: [0, 1, 2, 3, 4], after: { 4: 'apporder' },
      warm: {
        q: 'Which of these is a rule that a configuration profile can set on a phone?',
        answer: 1,
        options: [
          ['Which coworkers the user may call', 'Profiles set up the phone, not the phone book.'],
          ['How many digits the PIN must have', 'PIN rules are a common part of a profile.'],
          ['How long the battery lasts', 'No setting file can promise that.'],
        ],
      },
      check: {
        q: 'A phone can’t update its OS, can’t install an app and can’t save a photo. What do you check first?',
        answer: 0,
        options: [
          ['Free storage', 'One cause explains all three.'],
          ['The app store password', 'That could stop an app. It would not stop a photo.'],
          ['The screen lock', 'A lock does not stop a photo from saving.'],
        ],
      },
      more: [
        {
          q: 'An inspector’s notes app won’t open. His notes from this morning are only in the app. Which step must wait?',
          answer: 2,
          options: [
            ['Restarting the phone', 'A restart keeps the app’s data.'],
            ['Clearing the cache', 'The cache is temporary. His notes are not in it.'],
            ['Uninstalling the app', 'It can erase notes that exist nowhere else.'],
          ],
        },
        {
          q: 'A phone’s OS update won’t start. It has 40 GB free and 12% battery, on mobile data. What do you ask the user to do?',
          answer: 1,
          options: [
            ['Delete photos', 'There is plenty of space.'],
            ['Join Wi-Fi and plug it in', 'An OS update usually needs both.'],
            ['Reset the phone', 'That erases it, and nothing is broken.'],
          ],
        },
      ],
    },
    {
      title: 'Slow, Hot and Restarting', at: [5, 6, 7, 8, 9, 10], after: { 10: 'appbattery' },
      check: {
        q: 'A weather app has location set to Always and is top of the battery list. What do you change first?',
        answer: 2,
        options: [
          ['The phone’s battery', 'Nothing shows that the battery is worn.'],
          ['The screen lock', 'It has nothing to do with location.'],
          ['The app’s location, to “While using the app”', 'It stops asking all day.'],
        ],
      },
      more: [
        {
          q: 'A phone restarts three times a day. Storage is 98% full. What do you try first?',
          answer: 0,
          options: [
            ['Free up space, and watch whether it stops', 'A nearly full phone can freeze and restart.'],
            ['Order a new phone', 'Check the easy cause before you spend money.'],
            ['Turn off the PIN', 'That removes protection and frees no space.'],
          ],
        },
        {
          q: 'A user’s phone case no longer fits, because the back of the phone is bulging. What do you say?',
          answer: 1,
          options: [
            ['Charge it fully and test it', 'Charging a swollen battery is dangerous.'],
            ['Stop using it, don’t charge it, and keep it away from anything that burns', 'A bulge means the battery is swollen.'],
            ['Press the back until it clicks shut', 'Pressure can start a fire.'],
          ],
        },
      ],
    },
    {
      title: 'Connections and the Screen', at: [11, 12, 13, 14, 15], after: { 15: 'airplane' },
      check: {
        q: 'A user’s phone taps the door reader without a problem until she puts it in a new case. The case has a metal plate for a car mount. What do you try?',
        answer: 1,
        options: [
          ['Reset the door reader', 'Everyone else gets in.'],
          ['Tap without the case', 'Metal can block NFC.'],
          ['Turn on location services', 'NFC does not use them.'],
        ],
      },
      more: [
        {
          q: 'A video app fills the screen sideways, but the calculator stays upright. Rotation lock is off. What is going on?',
          answer: 0,
          options: [
            ['Some apps don’t turn on that phone', 'Rotation works, because the video app turns.'],
            ['The motion sensor is broken', 'Then no app would turn.'],
            ['Rotation lock is stuck', 'One app turned, so it is not.'],
          ],
        },
        {
          q: 'A headset worked on a user’s phone yesterday. Today it says “connected” as soon as she sits down at her laptop, and the phone gets no sound. Why?',
          answer: 2,
          options: [
            ['The headset’s battery is flat', 'Then it would connect to nothing.'],
            ['Her phone needs an OS update', 'Nothing on the phone changed since yesterday.'],
            ['It joined the laptop instead', 'Disconnect it there, then connect the phone.'],
          ],
        },
      ],
    },
  ],
  9: [
    {
      title: 'Where Bad Apps Come From', at: [0, 1, 2, 3, 4], after: { 4: 'appage' },
      warm: {
        q: 'A phone’s battery drains fast. One app used 61% of it. What does that tell you?',
        answer: 0,
        options: [
          ['Start with the app', 'It is doing a lot of work. Find out why.'],
          ['Start with a new battery', 'Nothing here says that it is worn.'],
          ['Start with a factory reset', 'That erases the phone before you know the cause.'],
        ],
      },
      check: {
        q: 'Two banking apps have the same picture and the same name. Which detail tells you which one is real?',
        answer: 1,
        options: [
          ['The color of the picture', 'A copy can use the same colors.'],
          ['The publisher', 'A copy can’t easily use the bank’s own publisher name.'],
          ['The size of the app', 'The size says nothing about who made it.'],
        ],
      },
      more: [
        {
          q: 'An employee says his iPhone is “jailbroken, so I can change anything”. Why does that matter to the company?',
          answer: 0,
          options: [
            ['The limits that keep apps apart are gone', 'One bad app could reach the work mail.'],
            ['It uses more mobile data', 'The amount of data is not the point.'],
            ['It can’t make calls any more', 'It usually still can.'],
          ],
        },
        {
          q: 'A flashlight app asks to read contacts and text messages. What do you make of that?',
          answer: 2,
          options: [
            ['It is normal, because all apps ask', 'They ask only for what they need.'],
            ['It needs them to work in the dark', 'It needs the lamp, and nothing else.'],
            ['It asks for more than its job needs', 'Treat it as unsafe.'],
          ],
        },
      ],
    },
    {
      title: 'Nine Signs on a Phone', at: [5, 6, 7, 8, 9, 10, 11, 12], after: { 12: 'worrying' },
      check: {
        q: 'A page on a user’s phone flashes, “13 viruses found! Call this number.” What is the best advice?',
        answer: 2,
        options: [
          ['Call the number, but share nothing', 'The caller’s job is to talk you into it.'],
          ['Tap Clean, to be safe', 'That is the button the scammer wants pressed.'],
          ['Close the browser, and tap nothing on the page', 'A web page can’t scan a phone.'],
        ],
      },
      more: [
        {
          q: 'A user gets a data-limit text halfway through the month. The data list shows a wallpaper app at 7 GB. What does that suggest?',
          answer: 0,
          options: [
            ['The app is sending or loading far too much', 'A wallpaper app needs almost none.'],
            ['The carrier’s text is always fake', 'The phone’s own list agrees with it.'],
            ['The user needs a bigger plan', 'A bigger plan feeds the app. It explains nothing.'],
          ],
        },
        {
          q: 'A phone is slow and hot, and shows ads on its home screen. All of it began on the day of one install. What do you call that?',
          answer: 1,
          options: [
            ['Three separate faults', 'They began on the same day.'],
            ['A pattern that points at the new app', 'One start, one cause.'],
            ['Normal for an older phone', 'Age does not start on a Tuesday.'],
          ],
        },
      ],
    },
    {
      title: 'What You Do, and What the SOC Does', at: [13, 14, 15, 16, 17], after: { 17: 'twoworlds' },
      check: {
        q: 'You are sure an app on a company phone is malicious. The user has turned on airplane mode. What is your next move at Northstar?',
        answer: 2,
        options: [
          ['Uninstall it, then close the ticket', 'Then nobody can see what it sent.'],
          ['Wipe the phone', 'That can’t be undone, and it is not your decision.'],
          ['Leave it, and call Security Operations', 'They decide the next step.'],
        ],
      },
      more: [
        {
          q: 'A user’s rooted personal phone can’t open work mail. He asks you to “allow it just this once”. What do you say?',
          answer: 0,
          options: [
            ['The rule protects everyone’s data, and here is how to get back in', 'You explain, and you offer the way forward.'],
            ['Yes, because it is his own phone', 'It is his phone, with the company’s mail on it.'],
            ['Nothing. You just close the ticket', 'He needs to know why, and what to do next.'],
          ],
        },
        {
          q: 'An exam question describes ads and pop-ups on a phone right after a new app, and mentions no security team. Which answer fits best?',
          answer: 1,
          options: [
            ['Buy a larger data plan', 'That does not touch the cause.'],
            ['Remove the app, after disconnecting and scanning', 'It is the thing that changed.'],
            ['Turn the brightness down', 'That saves power. It does not stop ads.'],
          ],
        },
      ],
    },
  ],
};

/* ---------------------------------------------------- Interactive parts */

// The engine's shared parts and page memory for Module 8.
const its06Kit = () => HdeskLearn.get('its-06').kit;
// A table cell with its **bold** marks removed, for the parts that draw a cell as plain text.
const its06Plain = (cell) => String(cell).replace(/\*\*/g, '');

// Each takes the reading's blocks, so the text on screen is the reading's own.
const ITS06_PARTS = {
  // Lesson 8.1, page 2: the lockout bullets open in order, one per click.
  lockout(blocks) {
    const k = its06Kit();
    const items = blocks[4].ul;
    const shown = Math.min(items.length, Math.max(1, Number(k.ui('lockout', '1')) || 1));
    const more = shown < items.length;
    return `<div class="hdl-part"><p class="hdl-part-label">Step through a lockout.</p>
      <ol class="hdl-lines">${items.slice(0, shown).map((item) => `<li>${k.text(item)}</li>`).join('')}</ol>
      <p class="hdl-count" data-live="lockout" aria-live="polite">${shown} of ${items.length}</p>
      ${more ? `<button type="button" class="hdl-continue" data-hdl-set="lockout" data-value="${shown + 1}" data-k="lockout-next">Show Step ${shown + 1}</button>` : ''}</div>`;
  },
  // Lesson 8.1, page 3: the four ways a password expiry is fixed, in order.
  password(blocks) {
    const k = its06Kit();
    const names = ['Change it at sign-in', 'Self-service reset', 'Reset under KB-0104', 'Register for self-service'];
    return k.pipeline('password', 'Fix an expired password, in order.', blocks[9].ul.map((item, i) => ({ name: names[i], detail: item })));
  },
  // Lesson 8.1, page 4: the five steps of the habit, in order.
  habit(blocks) {
    const k = its06Kit();
    const names = ['Verify', 'Approved?', 'Do only what was asked', 'Check it worked', 'Write it down'];
    return k.pipeline('habit', 'The same habit, every time.', blocks[12].ol.map((item, i) => ({ name: names[i], detail: item })));
  },
  // Lesson 8.1, page 5: the account-status card sort, as it was (its own save).
  cardsort() {
    return its06CardSort();
  },
  // Lesson 8.2, page 1: block 2's sentence stays above; the four things groups give sit around "Groups".
  groups() {
    const k = its06Kit();
    return k.hub('groups', 'Groups sit at the center. Pick a spoke.', [
      { name: 'Folders', owns: 'Access to folders comes through groups, not through settings on the account.', row: 1, col: 2 },
      { name: 'Apps', owns: 'Access to apps comes through groups, not through settings on the account.', row: 2, col: 1 },
      { name: 'Groups', owns: 'Folders, apps, mailboxes and the Microsoft 365 license.', row: 2, col: 2, hub: true },
      { name: 'Mailboxes', owns: 'Access to mailboxes comes through groups, not through settings on the account.', row: 2, col: 3 },
      { name: 'Microsoft 365 license', owns: 'The license comes through a group too (see page 3).', row: 3, col: 2 },
    ]);
  },
  // Lesson 8.2, page 2: Table 3 as a picker, one event at a time.
  events(blocks) {
    const k = its06Kit();
    const table = blocks[5].table;
    const current = k.ui('events');
    const row = current === undefined ? null : table.rows[Number(current)];
    const options = table.rows.map((cells, i) => [String(i), its06Plain(cells[0])]);
    return `<div class="hdl-part"><p class="hdl-part-label">${esc(table.caption)}. Pick an event.</p>
      ${k.toggle('events', options, current)}
      <div class="hdl-detail" data-live="events" aria-live="polite">${row ? `<strong>${esc(its06Plain(row[0]))}</strong>${row.slice(1).map((cell, i) => `<p><b>${esc(table.head[i + 1])}:</b> ${k.text(cell)}</p>`).join('')}` : ''}</div></div>`;
  },
  // Lesson 8.3, page 2: which admin center? (block 7's two bullets stay above)
  consoles() {
    const k = its06Kit();
    const lines = [
      ['Add a license to a user', 'm365', 'The Microsoft 365 admin center has users and their licenses.'],
      ['Read a user’s sign-in log', 'entra', 'The Entra admin center has sign-in logs.'],
      ['Look for an outage notice from Microsoft', 'm365', 'Service health is in the Microsoft 365 admin center.'],
      ['Check a user’s self-service reset registration', 'entra', 'The Entra admin center has that registration.'],
      ['Change a distribution list', 'm365', 'Distribution lists are in the Microsoft 365 admin center.'],
    ];
    const choices = [['m365', 'Microsoft 365'], ['entra', 'Entra']];
    return `<div class="hdl-part"><p class="hdl-part-label">Try it: which admin center?</p>${lines.map(([line, answer, right], i) => {
      const picked = k.ui(`consoles${i}`);
      const verdict = picked === undefined ? '' : picked === answer ? `<strong>Right.</strong> ${esc(right)}` : '<strong>Not quite.</strong> Read the two bullets above again.';
      return `<div class="hdl-sortline"><p>${esc(line)}</p>${k.toggle(`consoles${i}`, choices, picked)}
        <p class="hdl-verdict" data-live="consoles${i}" aria-live="polite">${verdict}</p></div>`;
    }).join('')}</div>`;
  },
  // Lesson 8.3, page 3: the two steps of a re-registration. Step 1 is its menu path, one chip a stop.
  mfa(blocks) {
    const k = its06Kit();
    const [first, second] = blocks[10].ol;
    const current = k.ui('mfa-current');
    const found = k.seen('mfa');
    const steps = [['Find the setting', first], ['On the new phone', second]];
    const detail = current === undefined ? ''
      : current === '0'
        ? `<strong>${esc(steps[0][0])}</strong><p class="its06-path">${first.split(' › ').map((stop) => `<span class="its06-chip">${k.text(stop)}</span>`).join('<span aria-hidden="true"> › </span>')}</p>`
        : `<strong>${esc(steps[1][0])}</strong><p>${k.text(second)}</p>`;
    return `<div class="hdl-part"><p class="hdl-part-label">Re-register the MFA, in two steps.</p>
      <ol class="hdl-pipeline">${steps.map(([name], i) => `<li>${k.button('add', 'mfa', i, current === String(i), `hdl-pipe${found.includes(String(i)) ? ' is-seen' : ''}`, `<span class="hdl-pipe-num" aria-hidden="true">${found.includes(String(i)) ? '<i class="ri-check-line"></i>' : i + 1}</span><span>${esc(name)}</span>`)}</li>`).join('')}</ol>
      <div class="hdl-detail" data-live="mfa" aria-live="polite">${detail}</div>
      <p class="hdl-count">${found.length} of ${steps.length} steps explored</p></div>`;
  },
  // Lesson 8.3, page 4: one sign-in row, and the four things it tells you.
  signin() {
    const k = its06Kit();
    const parts = [['09:14', 'when'], ['Outlook', 'which app'], ['Office network', 'where from'], ['Failure: wrong password', 'whether it worked or why it didn’t']];
    const current = k.ui('signin');
    const lit = current === undefined ? -1 : Number(current);
    return `<div class="hdl-part"><p class="hdl-part-label">Try it: what does each part of a sign-in row tell you?</p>
      <p class="its06-sample">${parts.map(([value], i) => `<span class="its06-sample-part${i === lit ? ' is-lit' : ''}">${esc(value)}</span>`).join('<span aria-hidden="true"> · </span>')}</p>
      ${k.toggle('signin', parts.map(([, label], i) => [String(i), label]), current)}
      <p class="hdl-verdict" data-live="signin" aria-live="polite">${lit < 0 ? '' : `<strong>${esc(parts[lit][0])}</strong> shows ${esc(parts[lit][1])}.`}</p></div>`;
  },
  // Lesson 8.3, page 5: Table 4, one object at a time.
  objects(blocks) {
    const k = its06Kit();
    const table = blocks[17].table;
    return k.explorer('objects', { ...table, rows: table.rows.map((row) => row.map(its06Plain)) }, 'Pick an object.', 'objects');
  },
  // Lesson 8.4, page 1: four cards, each backed by one bullet, word for word.
  connections(blocks) {
    const k = its06Kit();
    const fronts = ['Hotspot', 'SIM and eSIM', 'Bluetooth', 'Location'];
    return k.cards('connections', blocks[1].ul.map((item, i) => ({ name: fronts[i], front: '', back: `<p>${k.text(item)}</p>` })), 'Click to see more');
  },
  // Lesson 8.4, page 2: bullets 1 and 2 for a company phone, 3 and 4 for a personal one.
  managed(blocks) {
    const k = its06Kit();
    const items = blocks[3].ul;
    const current = k.ui('managed', 'company');
    const shown = current === 'personal' ? items.slice(2) : items.slice(0, 2);
    return `<div class="hdl-part"><p class="hdl-part-label">Switch between the two kinds of phone.</p>
      ${k.toggle('managed', [['company', 'Company phone'], ['personal', 'Personal phone']], current)}
      <ul class="hdl-lines" data-live="managed" aria-live="polite">${shown.map((item) => `<li>${k.text(item)}</li>`).join('')}</ul></div>`;
  },
  // Lesson 8.4, page 4: Table 5 for one kind of phone, all five rows with their labels.
  sides(blocks) {
    const k = its06Kit();
    const table = blocks[7].table;
    const current = k.ui('sides');
    const column = current === undefined ? 0 : Number(current) + 1;
    const options = [['0', 'Company phone (corporate)'], ['1', 'Personal phone (BYOD)']];
    return `<div class="hdl-part"><p class="hdl-part-label">${esc(table.caption)}. Pick a kind of phone.</p>
      ${k.toggle('sides', options, current)}
      <dl class="hdl-detail its06-sides" data-live="sides" aria-live="polite">${current === undefined ? '' : table.rows.map((row) => `<div><dt>${esc(row[0])}</dt><dd>${k.text(row[column])}</dd></div>`).join('')}</dl></div>`;
  },
  // Lesson 8.4, page 5: block 12's order, one step at a time; the sentence's lead-in sits above.
  order() {
    const k = its06Kit();
    return k.pipeline('order', 'When work mail stops on a phone but works on the laptop, check in this order:', [
      { name: 'Service health', detail: 'Is there a Microsoft advisory for that service? If so, tell the user and leave their account alone.' },
      { name: 'the phone’s compliance in Intune', detail: 'The Intune admin center shows each company phone and whether it is compliant, with the rule it fails. The fix is on the phone (KB-0105).' },
      { name: 'the sign-in log', detail: 'A sign-in log row shows when, which app, where from, and whether it worked or why it didn’t.' },
      { name: 'the app’s account on the phone', detail: 'Check the work account in the app on the phone.' },
    ]);
  },
  // Lesson 8.5, page 1: which word fits? Each button highlights its row of the table.
  words(blocks) {
    return its06Kit().rowFinder(blocks, [1], 'words', 'Which word fits?', [
      ['“The carrier wants a number that belongs to this phone only”', 'IMEI'],
      ['“My laptop gets online through a cable to my phone”', 'Tethering'],
      ['“This network no longer runs on the big US carriers”', '3G'],
      ['“The new phone says there is no plan on it”', 'SIM / eSIM'],
    ]);
  },
  // Lesson 8.5, page 2.
  cloudwords() {
    return its06Kit().sorter('cloudwords', 'Try it: which cloud word is it?', [
      ['“A server fails at night and nobody notices”', 'Availability', 'The service stayed up when a part failed.'],
      ['“Two rival companies use the same mail service”', 'Multitenancy', 'Each one has its own separate space.'],
      ['“Capacity doubles in December and drops in January”', 'Elasticity', 'It follows the need.'],
      ['“Our tenant’s name is in the sign-in address”', 'Multitenancy', 'It says which company’s space you are entering.'],
    ], ['Multitenancy', 'Elasticity', 'Availability'].map((name) => [name, name]));
  },
  // Lesson 8.6, page 1.
  files() {
    return its06Kit().pipeline('files', 'Set up a new starter’s files.', [
      { name: 'She signs in to OneDrive with her work address', detail: 'Now files go to the company’s storage.' },
      { name: 'You turn on folder backup', detail: 'Her Desktop and Documents are safe if the laptop breaks.' },
      { name: 'You open Choose folders and untick a huge archive', detail: 'It stays online. It just stops filling this PC.' },
      { name: 'You make a test file and look for it on the web', detail: 'Seeing it there proves the sync works.' },
    ]);
  },
  // Lesson 8.6, page 2.
  sharelink() {
    const who = 'Who It Works For';
    const what = 'What They Can Do';
    return its06Kit().sorter('sharelink', 'Try it: which setting do you change?', [
      ['“I open the deck, but I can’t type in it”', what, 'The link is set to view.'],
      ['“It says I don’t have access”', who, 'The link does not include this person.'],
      ['“A supplier gets a Northstar sign-in page”', who, 'The link works for people at Northstar only.'],
      ['“Everyone keeps changing my final version”', what, 'Set the link to view.'],
    ], [who, what].map((name) => [name, name]));
  },
  // Lesson 8.6, page 3.
  dayone() {
    return its06Kit().sorter('dayone', 'Where did day one stop?', [
      ['“She is in Active Directory. Entra has never heard of her.”', 'Sync', 'Look at the last sync time, then wait for the next one.'],
      ['“She is in Entra. Teams says she has no license.”', 'License', 'Add her to the license group.'],
      ['“Get-ADUser finds nobody by that name”', 'Account', 'Nothing can sync until it exists.'],
    ], ['Account', 'Sync', 'License'].map((name) => [name, name]));
  },
  // Lesson 8.7, page 1: pick a lock, see what a stranger who finds the phone gets.
  lockpick() {
    return its06Kit().explorer('lockpick', {
      caption: 'Pick a lock and see who gets in',
      head: ['Lock', 'A stranger who finds the phone'],
      rows: [
        ['Swipe', 'They are in. Nothing was checked.'],
        ['Pattern', 'They tilt the glass, see the smear, and try it.'],
        ['PIN', 'They guess. After a few tries the phone makes them wait.'],
        ['Fingerprint or face', 'They are stopped. The phone asks for the PIN.'],
      ],
    }, '', 'locks');
  },
  // Lesson 8.7, page 2.
  profile() {
    return its06Kit().explorer('profile', {
      caption: 'Open the profile',
      head: ['Rule', 'What it does'],
      rows: [
        ['PIN: 6 digits or more', 'Stops short, easy PINs.'],
        ['Failed attempts: wait after 5, erase after 10', 'Stops someone from guessing all day.'],
        ['Install unknown apps: Blocked', 'Apps come from the approved store only.'],
        ['Wi-Fi: Northstar-Corp', 'Joins by itself. Nobody shares a password.'],
      ],
    }, 'Pick a rule.', 'rules');
  },
  // Lesson 8.7, page 3: a two-by-two grid the student fills.
  whodoes() {
    const k = its06Kit();
    const answers = ['You, in Intune', 'The owner, with their own app', 'Security Operations, everything', 'Security Operations, work data only'];
    const columns = ['Company phone', 'Personal phone'];
    const rows = [['Lock', [0, 1]], ['Remove data', [2, 3]]];
    return `<div class="hdl-part"><p class="hdl-part-label">Who does it?</p>
      <div class="its10-table-wrap" tabindex="0" role="region" aria-label="Who does it?"><table class="its10-table"><thead><tr><th scope="col"></th>${columns.map((name) => `<th scope="col">${name}</th>`).join('')}</tr></thead>
      <tbody>${rows.map(([row, right], y) => `<tr><th scope="row">${row}</th>${right.map((answer, x) => {
    const key = `whodoes${y}${x}`;
    const picked = k.ui(key);
    return `<td><div class="hdl-finds" role="group" aria-label="${row}, ${columns[x]}">${answers.map((name, i) => k.button('set', key, i, picked === String(i), 'hdl-find', name)).join('')}</div>
        <p class="hdl-verdict" data-live="${key}" aria-live="polite">${picked === undefined ? '' : `<strong>${picked === String(answer) ? 'Right.' : 'Not quite.'}</strong>`}</p></td>`;
  }).join('')}</tr>`).join('')}</tbody></table></div></div>`;
  },
  // Lesson 8.8, page 1: put the steps in a safe order.
  apporder() {
    return its06Kit().order('apporder', 'One app won’t open. Put the steps in a safe order.',
      ['Force stop the app, then open it again', 'Update the app', 'Restart the phone', 'Clear the cache', 'Uninstall and reinstall'],
      { after: ['', '', '', '', 'The step that can lose data comes last.'] });
  },
  // Lesson 8.8, page 2.
  appbattery() {
    return its06Kit().sorter('appbattery', 'Try it: the app or the battery?', [
      ['“One app used 61% today. Battery health is 94%”', 'Fix the App', 'The battery is fine.'],
      ['“No app stands out. Battery health is 71%”', 'Replace the Battery', 'It has worn down.'],
      ['“It drains only on days she opens the map app”', 'Fix the App', 'The pattern follows the app.'],
      ['“It shuts off at 30%, and the phone is five years old”', 'Replace the Battery', 'An old battery can drop suddenly.'],
    ], ['Fix the App', 'Replace the Battery'].map((name) => [name, name]));
  },
  // Lesson 8.8, page 3: one switch stops every connection.
  airplane() {
    const k = its06Kit();
    const on = k.ui('airplane', 'off') === 'on';
    return `<div class="hdl-part"><p class="hdl-part-label">Flip airplane mode.</p>
      <p class="its06-sample" data-live="airplane-bar" aria-live="polite">${on ? '<span class="its06-sample-part is-lit"><i class="ri-plane-line" aria-hidden="true"></i> Airplane mode</span>' : '<span class="its06-sample-part">Wi-Fi</span> · <span class="its06-sample-part">Bluetooth</span> · <span class="its06-sample-part">NFC</span>'}</p>
      ${k.toggle('airplane', [['off', 'Off'], ['on', 'On']], on ? 'on' : 'off')}
      <p class="hdl-verdict" data-live="airplane" aria-live="polite">${on ? 'All of them stop at once. That is your clue.' : 'Wi-Fi, Bluetooth and NFC can connect.'}</p></div>`;
  },
  // Lesson 8.9, page 1: read one unsafe app's page.
  appage() {
    return its06Kit().explorer('appage', {
      caption: 'Read the app’s page: Office Scan',
      head: ['Field', 'What it tells you'],
      rows: [
        ['Publisher: qx-apps-2291', 'You have never heard of them. The name tells you nothing.'],
        ['Installed from: web browser', 'It skipped the store’s checks.'],
        ['Permissions: camera, contacts, text messages, display over other apps', 'A scanner needs the camera. It does not need your texts.'],
        ['Installed: Tuesday, 6:12 PM', 'Ask what started after that.'],
      ],
    }, 'Pick a field.', 'fields');
  },
  // Lesson 8.9, page 2.
  worrying() {
    return its06Kit().sorter('worrying', 'Try it: ordinary or worrying?', [
      ['“Slow internet in the basement, fine upstairs”', 'Ordinary', 'That is the signal.'],
      ['“Ads on the home screen since a new app on Tuesday”', 'Worrying', 'It started with the app.'],
      ['“Data warning after three hours of video on the train”', 'Ordinary', 'Video uses a lot of data.'],
      ['“Contacts get texts she never sent”', 'Worrying', 'Something has her contacts and uses them.'],
    ], ['Ordinary', 'Worrying'].map((name) => [name, name]));
  },
  // Lesson 8.9, page 3: the same phone, on the exam and at Northstar.
  twoworlds() {
    const k = its06Kit();
    const worlds = [
      ['exam', 'On the Exam', 'Airplane mode. Scan. Uninstall. Factory reset if it comes back.'],
      ['northstar', 'At Northstar', 'Airplane mode. Keep the app. Record it. Call Security Operations.'],
    ];
    const current = k.ui('twoworlds', 'exam');
    return `<div class="hdl-part"><p class="hdl-part-label">The same phone, two worlds.</p>
      ${k.toggle('twoworlds', worlds.map(([value, name]) => [value, name]), current)}
      <p class="hdl-verdict" data-live="twoworlds" aria-live="polite">${worlds.find(([value]) => value === current)[2]}</p></div>`;
  },
};
