/* Module 11 (key its-09): the Learn It player's data for Lessons 11.1 to 11.10
 * (2026-12-17; 11.6 to 11.10 added 2026-12-30).
 *
 * The shared engine (it-support-learn-engine.js) draws the player: one page
 * at a time, each ending in one to three ungraded questions. Reading text is
 * never copied here: a page lists the positions of its blocks within its
 * reading (the blocks after that reading's "Reading N" heading in
 * ITS09_LESSONS). `title` is the page's title. `parts` below adds Module 11's
 * own interactive parts: `swap` replaces a block, `after` follows one. They
 * draw with the engine's shared parts (its09Kit) from the reading's own
 * blocks, so the text on screen is the reading's.
 *
 * Prove It safety: some lines of the readings show as written, with no
 * question or part about them (hdesk-m11-player.test.js lists the check).
 *
 * Saved to the account: only the reading's done date (itsReadingSet), once every
 * question is right. An unfinished reading's page and picks are also kept in
 * this browser (Sign Out clears them); interactive state is page memory only. */

// One question: the right option's place, then [option, feedback line] rows.
const its09Q = (q, answer, options) => ({ q, answer, options });

const ITS09_PLAYER = {
  // Lessons 11.6 to 11.10. Page 1 of each opens with its warm-up.
  6: [
    {
      title: 'Layers Around the Building', at: [0, 1, 2, 3, 4, 5, 6, 7], after: { 7: 'keepsOut' },
      warm: its09Q('You see a man without a badge waiting by a secure door for someone to open it. What do you do?', 0, [
        ['Let the door close and offer to call reception', 'Reception can check who he is.'],
        ['Hold the door, because he looks lost', 'A friendly look is not a badge.'],
        ['Lend him your badge for one minute', 'Every entry with your badge is recorded as you.'],
      ]),
      check: its09Q('A warehouse worries that a car could be driven through its glass front. Which measure is made for that?', 1, [
        ['Motion sensors', 'They notice movement but stop nothing.'],
        ['Bollards', 'They are posts built to stop a vehicle.'],
        ['Lighting', 'It helps people see. It does not stop a car.'],
      ]),
      more: [
        its09Q('At a data center, people keep slipping in behind badge holders. Which change stops that best?', 0, [
          ['An access control vestibule', 'Only one checked person passes the second door.'],
          ['A second camera', 'It shows who slipped in, after it happened.'],
          ['A higher fence', 'They are already past the edge of the site.'],
        ]),
        its09Q('A camera went dark at 2:10 PM. The desk phones beside it died at the same time. What does that suggest?', 2, [
          ['Someone is attacking the camera', 'One cause explains both, and it is simpler.'],
          ['The camera’s lens is dirty', 'A dirty lens does not stop a phone.'],
          ['They share a network or power fault', 'Ask what else is down before you decide.'],
        ]),
      ],
    },
    {
      title: 'Locks, and What Opens Them', at: [8, 9, 10, 11], swap: { 9: 'locks' },
      check: its09Q('A manager wants to know who entered the server room last night. Which door gives the best answer?', 2, [
        ['One with a metal key', 'A key leaves no record of who used it.'],
        ['One with a shared door code', 'The code does not say which person typed it.'],
        ['One with a badge reader', 'Every entry is recorded under one person’s badge.'],
      ]),
      more: [
        its09Q('Ottilie lost her key fob on the bus this morning. What matters most right now?', 0, [
          ['Getting the fob switched off', 'A finder could open doors with it.'],
          ['Ordering a new one first', 'A new fob does not stop the old one.'],
          ['Waiting until tonight in case it turns up', 'The doors stay open to a finder all day.'],
        ]),
        its09Q('A door asks for a smart card and a PIN. How many factors is that?', 1, [
          ['One, because both belong to the same person', 'Factors are counted by kind, not by owner.'],
          ['Two: something you have and something you know', 'The card and the PIN are different kinds of proof.'],
          ['Three, because a door is involved', 'The door is what opens. It proves nothing.'],
        ]),
      ],
    },
    {
      title: 'Biometrics', at: [12, 13, 14, 15, 16, 17], after: { 17: 'factors' },
      check: its09Q('Which scanner reads the pattern of blood vessels at the back of the eye?', 0, [
        ['A retina scanner', 'It uses low light to read that pattern.'],
        ['A facial recognition camera', 'It measures the shape of the face.'],
        ['A palm print scanner', 'It reads the hand.'],
      ]),
      more: [
        its09Q('A nurse’s fingerprint is refused after a day of wearing gloves and washing her hands. What do you tell her?', 2, [
          ['Her account has been attacked', 'One refused finger does not point to an attack.'],
          ['Ask a coworker to scan theirs for her', 'Then the record would name the wrong person.'],
          ['Use her PIN now, and enroll the finger again', 'The scanner did not match a changed fingertip.'],
        ]),
      ],
    },
  ],
  7: [
    {
      title: 'The Second Proof', at: [0, 1, 2, 3, 4, 5], after: { 5: 'stolenCode' },
      warm: its09Q('Which of these is something you **are**?', 1, [
        ['A smart card', 'You carry it.'],
        ['A fingerprint', 'It is part of your body.'],
        ['A door code', 'You remember it.'],
      ]),
      check: its09Q('An app shows a six-digit code that is replaced every 30 seconds. What is it?', 1, [
        ['An SMS code', 'That arrives as a text message.'],
        ['A TOTP', 'The current time is part of how the code is made.'],
        ['A voice call code', 'That is read to you on the phone.'],
      ]),
      more: [
        its09Q('A company wants the method that is hardest to trick with a fake website. Which one fits?', 2, [
          ['A code by email', 'A person can type it into a fake page.'],
          ['A code by voice call', 'A person can type that into a fake page too.'],
          ['A hardware security key', 'It works only with the real site.'],
        ]),
        its09Q('Barnaby says, “Someone from IT texted me a number to type into my app, so I did.” What do you hear?', 0, [
          ['An account that may be in someone else’s hands', 'IT never sends a number to type.'],
          ['A normal set-up step', 'Set-up never starts with a text he did not ask for.'],
          ['A broken authenticator app', 'The app did what it was told.'],
        ]),
      ],
    },
    {
      title: 'One Sign-In, Many Apps', at: [6, 7, 8, 9, 10], after: { 10: 'travelSite' },
      check: its09Q('Odalys can open email, Teams and files. Only the outside benefits site refuses her. What does that tell you?', 0, [
        ['Her account works, so look at that one app or her access to it', 'The other apps already prove the sign-in.'],
        ['Her password has expired', 'Then the other apps would stop too.'],
        ['The whole network is down', 'Email and Teams are working.'],
      ]),
      more: [
        its09Q('Which one carries the “yes, this is her” message from the sign-in system to an outside app?', 1, [
          ['A directory service', 'It stores people, computers and groups.'],
          ['SAML', 'It is the standard format of that message.'],
          ['A hardware token', 'It proves the person. It does not talk to the app.'],
        ]),
        its09Q('What is the biggest risk of single sign-on?', 2, [
          ['People must remember more passwords', 'They remember fewer.'],
          ['It stops MFA from working', 'The two are used together.'],
          ['One stolen sign-in can open many apps', 'That is why it is protected with MFA.'],
        ]),
      ],
    },
    {
      title: 'Only What You Need, Only While You Need It', at: [11, 12, 13], swap: { 12: 'accessRules' },
      check: its09Q('Emeric’s email to a customer is blocked because the attachment holds Social Security numbers. He asks you to help him send it another way. What do you do?', 1, [
        ['Suggest his personal email', 'Company data would leave with no protection at all.'],
        ['Explain the block, and point him to the approved way to share it', 'The rule did its job.'],
        ['Rename the file and try again', 'That is a way around the rule.'],
      ]),
      more: [
        its09Q('An engineer gets server admin rights for two hours, and then they disappear. What is this called?', 2, [
          ['Single sign-on', 'That opens many apps with one sign-in.'],
          ['A directory service', 'That stores the accounts.'],
          ['Just-in-time access', 'The rights exist only while they are needed.'],
        ]),
        its09Q('Which sentence describes Zero Trust?', 0, [
          ['Check every person and device each time, wherever they are', 'Being inside the office proves nothing.'],
          ['Trust anyone who is on the office network', 'That is the older way of thinking.'],
          ['Trust no employee with any access', 'People still get what their job needs.'],
        ]),
      ],
    },
  ],
  8: [
    {
      title: 'Which Trick Is It?', at: [0, 1, 2, 3, 4, 5, 6], after: { 6: 'clues' },
      warm: its09Q('A stolen company phone is locked from far away. Which system did that?', 2, [
        ['Single sign-on', 'That is about signing in.'],
        ['Data loss prevention', 'It stops private data from leaving.'],
        ['Mobile device management (MDM)', 'It sets rules on company devices and can lock or wipe them.'],
      ]),
      check: its09Q('A caller says he is from the bank and needs a card number to stop a payment. Which name fits the channel?', 1, [
        ['Smishing', 'That comes as a text message.'],
        ['Vishing', 'It is done by voice.'],
        ['Dumpster diving', 'Nobody searched the trash.'],
      ]),
      more: [
        its09Q('An attacker learns the names of three projects from paper in a recycling bin. What is this called?', 0, [
          ['Dumpster diving', 'Information came out of the trash.'],
          ['Tailgating', 'Nobody followed anyone through a door.'],
          ['Shoulder surfing', 'Nobody watched a screen.'],
        ]),
        its09Q('A fake email uses Rosalind’s name, her team and the trip she booked last week. It went to nobody else. What is it?', 2, [
          ['Whaling', 'That needs a top executive as the target.'],
          ['QR code phishing', 'There is no code to scan.'],
          ['Spear phishing', 'It was built for one chosen person.'],
        ]),
      ],
    },
    {
      title: 'Attacks on Passwords and Networks', at: [7, 8, 9, 10, 11, 12, 13, 14],
      swap: { 9: 'passwordAttacks', 10: 'pretendingAttacks', 11: 'floodingAttacks' },
      check: its09Q('In a hotel, Leopold sees two Wi-Fi networks with exactly the same name. One is stronger and asks for his work password. What might it be?', 2, [
        ['A dictionary attack', 'That guesses passwords from a list.'],
        ['A denial of service', 'That stops a service from working.'],
        ['An evil twin', 'A fake network is copying the real one’s name.'],
      ]),
      more: [
        its09Q('A shop’s website stops answering. The network team blocks one address, but traffic keeps pouring in from thousands of others. What is this?', 0, [
          ['A distributed denial of service', 'The flood comes from many places at once.'],
          ['A denial of service from one source', 'Then blocking that address would have helped.'],
          ['Shoulder surfing', 'That is watching a person type.'],
        ]),
        its09Q('The SOC finds an attacker’s tool that tries one account with “password1”, “welcome1”, “football1” and hundreds more common words. Which attack is it?', 1, [
          ['An on-path attack', 'That sits between two sides.'],
          ['A dictionary attack', 'It works through a list of likely passwords.'],
          ['Tailgating', 'That happens at a door.'],
        ]),
      ],
    },
    {
      title: 'Attacks Through Software, Suppliers and Insiders', at: [15, 16, 17, 18, 19], after: { 19: 'wayIn' },
      check: its09Q('Attackers are using a flaw in a PDF reader. Its maker has no fix yet. What is this called?', 0, [
        ['A zero-day attack', 'The flaw is used before a fix exists.'],
        ['A dictionary attack', 'That guesses passwords.'],
        ['An evil twin', 'That is a fake Wi-Fi network.'],
      ]),
      more: [
        its09Q('Which attack makes a website’s database run the attacker’s commands?', 1, [
          ['Cross-site scripting', 'That one runs in the visitor’s browser.'],
          ['SQL injection', 'The commands go in through a form or address.'],
          ['Vishing', 'That is a phone call.'],
        ]),
        its09Q('Thaddea brought a wireless router from home and plugged it in under her desk “to get better Wi-Fi”. Why is that an insider threat?', 2, [
          ['It is not, because she meant well', 'Harm by accident still counts.'],
          ['Because she must be a spy', 'Nothing here says so, and that is not yours to judge.'],
          ['Because someone with real access opened a new way in', 'Her reason does not change the risk.'],
        ]),
      ],
    },
    {
      title: 'Weak Spots', at: [20, 21, 22, 23, 24], after: { 24: 'weakSpots' },
      check: its09Q('A PC runs a system whose maker stopped sending fixes last year. Every fix ever made is installed. Which weak spot is it?', 2, [
        ['Unpatched', 'Every fix that exists is already there.'],
        ['Unprotected', 'Nothing says antivirus or the firewall is off.'],
        ['End of life', 'No new fixes will come.'],
      ]),
      more: [
        its09Q('A laptop has every update, but its firewall and antivirus are both off, and the user did not do it. What do you do?', 0, [
          ['Stop and escalate to Security Operations', 'Protection that turned itself off can be a malware sign.'],
          ['Turn both on and close the ticket', 'Then nobody asks what turned them off.'],
          ['Nothing, because it is fully updated', 'Updates and protection are two different things.'],
        ]),
      ],
    },
  ],
  9: [
    {
      title: 'Who Had It, and When', at: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], after: { 9: 'handOvers' },
      warm: its09Q('A worker with a valid badge copies customer files to a personal drive. Which kind of threat is that?', 1, [
        ['An evil twin', 'That is a fake Wi-Fi network.'],
        ['An insider threat', 'The person already had real access.'],
        ['A denial of service', 'No service stopped working.'],
      ]),
      check: its09Q('A drive was found on Monday. The record says who found it and that the SOC has it on Wednesday. Tuesday is blank. What is the problem?', 1, [
        ['The drive must be empty', 'A blank day in the record says nothing about the drive.'],
        ['The chain of custody is broken', 'Nobody can say who had it, or what was done to it.'],
        ['Nothing, because the SOC has it now', 'Someone could have changed it on Tuesday.'],
      ]),
      more: [
        its09Q('You find signs that a crime may have been committed on a company PC. Who decides whether to call the police?', 0, [
          ['Management, with Security Operations', 'You tell them at once, and they decide.'],
          ['You, because you found it', 'Your job is to report it and keep the evidence.'],
          ['The user whose PC it is', 'The user may be part of the case.'],
        ]),
        its09Q('A user shows you a threatening pop-up on her screen. What makes the best evidence?', 2, [
          ['Your description from memory tomorrow', 'Details fade, and times get lost.'],
          ['Closing it so nobody is upset', 'Then the original is gone.'],
          ['A photo now, with the time, and the screen left as it is', 'The original stays, and you have a copy.'],
        ]),
      ],
    },
    {
      title: 'What Disappears First', at: [10, 11, 12, 13, 14, 15, 16, 17, 18], after: { 18: 'collectFirst' },
      check: its09Q('An expert reaches a running PC that was just attacked. Which evidence is collected first?', 2, [
        ['Last night’s backup', 'It will still be there tomorrow.'],
        ['The files on the drive', 'They survive a restart.'],
        ['What is in memory', 'It is gone as soon as the power is.'],
      ]),
      more: [
        its09Q('Why do experts study a copy of the drive?', 0, [
          ['So the original is never changed', 'They can show that nothing was altered.'],
          ['Because a copy is faster to read', 'Speed is not the reason.'],
          ['So the user can keep using the original', 'The original is locked away as evidence.'],
        ]),
        its09Q('A coworker offers to drag the user’s folders to a USB drive “as evidence”. Why is that wrong?', 1, [
          ['USB drives are too small', 'Size is not the problem.'],
          ['It changes the files’ dates and misses what was deleted', 'Security Operations makes the proper copy.'],
          ['It is fine if the folder names match', 'Matching names prove nothing.'],
        ]),
      ],
    },
  ],
  10: [
    {
      title: 'Deleted Is Not Gone', at: [0, 1, 2, 3, 4, 5], after: { 5: 'quickFormat' },
      warm: its09Q('Why does a PC stay switched on after an attack?', 0, [
        ['Its memory holds evidence that is lost without power', 'Memory is the first thing to disappear.'],
        ['Turning it off would break the drive', 'Drives survive being switched off.'],
        ['The user may want to keep working', 'Nobody should use it.'],
      ]),
      check: its09Q('Ignatius quick-formatted a drive full of client files and wants to donate it. What do you tell him?', 2, [
        ['It is safe, because the folder is empty', 'Only the list of files was removed.'],
        ['Format it twice to be sure', 'A second quick format removes the same list again.'],
        ['It must be wiped first', 'The files can still be recovered.'],
      ]),
      more: [
        its09Q('A company wants to give ten good laptops to new staff. Which method fits their drives?', 0, [
          ['Wiping, then a check that it worked', 'The data is gone, and the drives still work.'],
          ['Shredding', 'Then there are no drives left to use.'],
          ['Nothing, because the new staff are employees', 'They would find the last person’s files.'],
        ]),
        its09Q('Where does a true low-level format happen today?', 1, [
          ['In File Explorer, under Format', 'That makes a new file list.'],
          ['At the factory, when the drive is made', 'Later tools with that name write zeros.'],
          ['In the user’s cloud storage', 'It is about the physical drive.'],
        ]),
      ],
    },
    {
      title: 'Four Ways to Destroy a Drive', at: [6, 7, 8, 9, 10, 11], after: { 11: 'driveGrid' },
      check: its09Q('A box holds 20 SSDs with medical records. Someone suggests the degausser. What is wrong with that?', 1, [
        ['It takes too long', 'Time is not the problem.'],
        ['SSDs are not magnetic, so the data would stay', 'Choose a method that destroys the chips.'],
        ['Nothing, because it works on every drive', 'It works only on magnetic storage.'],
      ]),
      more: [
        its09Q('A backup tape holds old customer data and will never be used again. Which method works on it?', 0, [
          ['Degaussing', 'Tape is magnetic.'],
          ['A quick format', 'That removes a list, not the data.'],
          ['Putting it in the recycling bin', 'Anyone could take it out and read it.'],
        ]),
      ],
    },
    {
      title: 'Proof, Vendors and the Law', at: [12, 13, 14, 15, 16], swap: { 13: 'proofRows' },
      check: its09Q('An auditor asks for proof that a retired drive was destroyed. What do you look for?', 2, [
        ['An email that says “all done”', 'It does not name the drive.'],
        ['The empty shelf where it used to be', 'That shows only that it is not there.'],
        ['A certificate with its serial number, the method and the date', 'It ties the proof to that one drive.'],
      ]),
      more: [
        its09Q('A driver arrives to collect old PCs. Nobody told the front desk. What comes first?', 0, [
          ['Check with the person who booked the pickup', 'A uniform and a truck are not proof.'],
          ['Help him load, because he is in a hurry', 'Hurry is one of the levers from Lesson 11.2.'],
          ['Give him only half of them', 'Half the drives still hold data.'],
        ]),
        its09Q('Why can’t old monitors and PCs go in the office trash?', 1, [
          ['They are too heavy for the truck', 'Weight is not the main reason.'],
          ['They hold harmful metals, and many places ban it by law', 'They go to a certified recycler.'],
          ['The screens might switch on', 'They have no power.'],
        ]),
      ],
    },
  ],
  1: [
    {
      title: 'Why Attackers Call the Help Desk', at: [0, 1, 2],
      check: {
        q: 'Why might an attacker phone the Service Desk before trying anything technical?',
        answer: 1,
        options: [
          ['The desk keeps a list of everyone’s passwords', 'Staff never hold anyone’s password. Think about what the desk can do for a caller.'],
          ['The desk can change who gets into accounts', 'A reset, an unlock or a grant of access can all be asked for in one call.'],
          ['Calls to the desk are never written down', 'Every contact belongs in a ticket.'],
        ],
      },
    },
    {
      title: 'The Habits That Stop a Story', at: [3, 4, 5], swap: { 4: 'habits' },
      check: {
        q: 'A friendly caller says she is a director, is in a hurry and asks you to skip your usual steps. How do you treat the call?',
        answer: 0,
        options: [
          ['Follow the same steps as for any caller', 'A senior-sounding, urgent caller is exactly what social engineering sounds like.'],
          ['Skip the steps because a director outranks you', 'A title on the phone is only a claim until it is checked.'],
          ['Help her first and check who she is afterward', 'By then the change is already made, whoever she is.'],
        ],
      },
      more: [
        {
          q: 'Wendel wants local admin on his laptop for one afternoon to install a tool. What applies?',
          answer: 2,
          options: [
            ['The desk grants it if his reason sounds urgent', 'Urgency is one of the things used to talk you out of a rule.'],
            ['The desk grants it and removes it at five o’clock', 'Anything run in that afternoon would already have had full rights.'],
            ['The desk never grants it, however short the time', 'Local admin is not the desk’s to hand out, even for an afternoon.'],
          ],
        },
      ],
    },
    {
      title: 'Security Is Physical Too', at: [6, 7, 8, 9], swap: { 8: 'physical' },
      check: {
        q: 'Northstar locks an idle screen after 10 minutes. Why do you still press Win + L when you stand up?',
        answer: 1,
        options: [
          ['The automatic lock only works outside office hours', 'The automatic lock does not depend on the time of day.'],
          ['Someone can use the PC before it locks itself', 'Ten minutes is plenty of time to act as you.'],
          ['Win + L also signs you out of every system', 'Locking keeps your session open and hides it behind your sign-in.'],
        ],
      },
      more: [
        {
          q: 'Ulrike sees something odd and cannot tell whether it is really a security problem. What is Northstar’s rule?',
          answer: 0,
          options: [
            ['Pass it up now, even without being sure', 'A false alarm costs a few minutes. A missed attack costs far more.'],
            ['Wait until there is proof that it is an attack', 'By the time there is proof, the damage is usually done.'],
            ['Study it on your own for a day before saying', 'A day of waiting gives an attacker a day to work.'],
          ],
        },
      ],
    },
  ],
  2: [
    {
      title: 'Tricking a Person', at: [0, 1, 2], swap: { 2: 'levers' },
      check: {
        q: 'What does social engineering attack?',
        answer: 2,
        options: [
          ['A computer’s unpatched software', 'Patching deals with software flaws. This term is about something else.'],
          ['A network’s open ports', 'Open ports are a technical weakness, and no one has to be persuaded.'],
          ['A person’s trust and judgment', 'It tricks a person instead of a computer.'],
        ],
      },
      more: [
        {
          q: 'A message says, “Your parcel will be destroyed at 5 p.m. unless you act.” Which lever is it pulling hardest?',
          answer: 1,
          options: [
            ['Helpfulness', 'Nothing asks the reader to do someone a kindness.'],
            ['Urgency', 'A deadline pushes the reader to act before thinking.'],
            ['Authority', 'No senior person or office is giving an order.'],
          ],
        },
      ],
    },
    {
      title: 'Forms of Social Engineering', at: [3], swap: { 3: 'forms' },
      check: {
        q: 'Vesna gets a text message with a link that she must tap to keep her work phone active. What is this form called?',
        answer: 0,
        options: [
          ['Smishing', 'It is the phishing trick sent as a text message.'],
          ['Vishing', 'Vishing happens in a phone call.'],
          ['Pretexting', 'Pretexting is a made-up story used to get something.'],
        ],
      },
      more: [
        {
          q: 'What sets whaling apart from other phishing?',
          answer: 2,
          options: [
            ['It arrives as a phone call', 'The channel is not what gives it this name.'],
            ['It uses a drive left to be found', 'A found drive is a different trick in Table 1.'],
            ['It is aimed at an executive', 'The target is chosen for the authority and access they hold.'],
          ],
        },
      ],
    },
    {
      title: 'Reading a Phishing Email', at: [4, 5], swap: { 5: 'anatomy' },
      check: {
        q: 'The display name on an email reads “Payroll Team”. What do you read to learn who sent it?',
        answer: 1,
        options: [
          ['The signature under the message', 'The sender types the signature, so it proves nothing.'],
          ['The address in the From line', 'The display name can say anything, so read the address.'],
          ['The words in the subject line', 'The sender types the subject, so it proves nothing.'],
        ],
      },
      more: [
        {
          q: 'A link’s text looks safe. How do you find where it really leads?',
          answer: 0,
          options: [
            ['Preview its address without clicking', 'The preview shows the real address and opens nothing.'],
            ['Click it once in a private window', 'A private window still visits the page.'],
            ['Trust it if the text names Northstar', 'The text of a link can differ from where it goes.'],
          ],
        },
        {
          q: 'What does the Authentication-Results header tell you?',
          answer: 2,
          options: [
            ['Whether its attachment is safe to open', 'Those checks are about the sender, not about any file.'],
            ['Whether its links lead to safe websites', 'Those checks do not look at where links go.'],
            ['Whether it passed the domain’s own checks', 'It records the result of the SPF, DKIM and DMARC checks.'],
          ],
        },
      ],
    },
    {
      title: 'Tells and Where to Look', at: [6], swap: { 6: 'tells' },
      check: {
        q: 'Replies to a supplier’s email would go to a different address from the sender’s. Where do you see this?',
        answer: 1,
        options: [
          ['In the Authentication-Results line', 'That line shows whether the message passed the domain’s checks.'],
          ['In the Reply-To line', 'Reply-To shows where an answer will actually go.'],
          ['In the attachment type', 'The attachment type tells you about a file, not about replies.'],
        ],
      },
      more: [
        {
          q: 'A message says the reader’s account closes at midnight unless they act. Which tell is this?',
          answer: 0,
          options: [
            ['Pressure in the wording', 'A deadline with a loss attached pushes the reader to hurry.'],
            ['A risky type of attachment', 'Nothing is attached in this message.'],
            ['A different reply address', 'Nothing here is about where replies go.'],
          ],
        },
      ],
    },
    {
      title: 'Business Email Compromise', at: [7, 8, 9], swap: { 9: 'bec' },
      check: {
        q: 'An urgent payment request comes from a director’s real mailbox, and nothing in its headers is wrong. What follows?',
        answer: 2,
        options: [
          ['The payment is safe to make today', 'Clean headers say where mail came from, not who typed it.'],
          ['The mailbox cannot have been taken over', 'A taken-over mailbox is one way this fraud is done.'],
          ['The request could still be a fraud', 'A broken-into mailbox sends mail that passes every technical check.'],
        ],
      },
    },
    {
      title: 'What You Do With a Suspicious Message', at: [10, 11], swap: { 11: 'report' },
      check: {
        q: 'Which team does a suspicious message go to at Northstar?',
        answer: 1,
        options: [
          ['Network Operations', 'They own switches, Wi-Fi, firewalls and VPN.'],
          ['Security Operations', 'They examine it and deal with other copies.'],
          ['Server and Identity', 'They own servers and the directory.'],
        ],
      },
    },
  ],
  3: [
    {
      title: 'Passwords', at: [0, 1, 2],
      check: {
        q: 'Why does Northstar give people a password manager?',
        answer: 0,
        options: [
          ['So each system can have its own password', 'One stolen password then opens one system, not many.'],
          ['So the desk can look up a forgotten one', 'The desk never looks up or holds anyone’s password.'],
          ['So one strong password can be reused safely', 'Reuse is what turns one stolen password into many.'],
        ],
      },
    },
    {
      title: 'Least Privilege', at: [3, 4, 5], after: { 5: 'riley' },
      check: {
        q: 'Wendel asks for every Finance folder in case he needs one some day. What does least privilege say?',
        answer: 2,
        options: [
          ['Give all of it, then review it next year', 'A year of unused access is a year of extra risk.'],
          ['Give all of it if his manager is away today', 'A missing approver is a reason to wait.'],
          ['Give what his job needs, through a request', 'Access follows the job and is approved.'],
        ],
      },
      more: [
        {
          q: 'Which command shows which account you are in and what it can do?',
          answer: 1,
          options: [
            ['`ipconfig /all`', 'That shows network adapter settings.'],
            ['`whoami /groups`', 'It lists the groups the signed-in account belongs to.'],
            ['`gpupdate /force`', 'That refreshes Group Policy.'],
          ],
        },
      ],
    },
    {
      title: 'Do and Don’t', at: [6],
      check: {
        q: 'Two people in Stores want to share one sign-in to save time. What do you tell them?',
        answer: 0,
        options: [
          ['Each person needs their own sign-in', 'A shared password cannot show who did what, and it spreads easily.'],
          ['It is fine if the password is very long', 'Length does not change that two people hold the secret.'],
          ['It is fine if only the two of them know it', 'Sharing with even one colleague is on the “Don’t” side.'],
        ],
      },
    },
    {
      title: 'Multi-Factor Authentication', at: [7, 8, 9, 10, 11],
      check: {
        q: 'Which of these sign-ins uses multi-factor authentication?',
        answer: 2,
        options: [
          ['A password, then a second password', 'Two things of the same kind are still one kind of proof.'],
          ['A very long password typed in twice', 'Typing one secret twice adds no new proof.'],
          ['A password, then a code from a key fob', 'Something known and then something held is two different proofs.'],
        ],
      },
    },
    {
      title: 'Warning Signs and the Matrix', at: [12, 13, 14, 15, 16], swap: { 16: 'matrix' },
      check: {
        q: 'On a security ticket, what does impact measure?',
        answer: 0,
        options: [
          ['The size of the risk to the company', 'It is about what the company stands to lose.'],
          ['How annoyed the user is about it', 'An inconvenience is not the same as a risk.'],
          ['How long the ticket has been open', 'Ticket age does not set impact.'],
        ],
      },
      more: [
        {
          q: 'A security ticket has Impact 1 and Urgency 2. What priority does the Northstar matrix give?',
          answer: 2,
          options: [
            ['P1', 'P1 needs Impact 1 together with Urgency 1.'],
            ['P4', 'Check the row and the column again: row 1, column 2.'],
            ['P2', 'Row 1, column 2 of the matrix is P2.'],
          ],
        },
      ],
    },
  ],
  4: [
    {
      title: 'Why the First Minutes Matter', at: [0, 1],
      check: {
        q: 'How is most of the damage done by Tier 1 in a security incident caused?',
        answer: 1,
        options: [
          ['By reporting the problem too early', 'An early report costs little.'],
          ['By trying to fix the problem', 'Cleaning and changing things destroys what the next team needs.'],
          ['By writing too much in the ticket', 'Facts in the ticket help everyone who follows.'],
        ],
      },
    },
    {
      title: 'The First Five Minutes', at: [2], swap: { 2: 'walk' },
      check: {
        q: 'In the first five minutes, what comes directly after “Stop”?',
        answer: 0,
        options: [
          ['Keep the evidence', 'First stop changing things, then make sure what is there stays there.'],
          ['Tell the user what happens next', 'That closes the five minutes.'],
          ['Hand off to Security Operations', 'A handoff needs something kept and contained to hand over.'],
        ],
      },
      more: [
        {
          q: 'Why do you tell the user that they are not in trouble?',
          answer: 2,
          options: [
            ['So that they will fix it alone next time', 'Users should report problems, not fix security incidents.'],
            ['So that the ticket can be closed sooner', 'Reassurance has nothing to do with closing the ticket.'],
            ['People who feel blamed stop reporting', 'The next report depends on how this one felt.'],
          ],
        },
      ],
    },
    {
      title: 'The Eight Fields', at: [3], swap: { 3: 'fields' },
      check: {
        q: 'You noted a sender address and a link from a bad email. Under which work-note label do these indicators go?',
        answer: 1,
        options: [
          ['Reported', 'That label holds the user’s facts, actions and times.'],
          ['Tried', 'Indicators, evidence locations and containment sit together there.'],
          ['Next action', 'That label holds what you are asking for, and by when.'],
        ],
      },
      more: [
        {
          q: 'Which work-note label holds who and what is at risk?',
          answer: 0,
          options: [
            ['Result', 'The impact goes there.'],
            ['Next action', 'That label holds what you are asking for, and by when.'],
            ['Reported', 'That label holds the user’s facts, actions and times.'],
          ],
        },
      ],
    },
    {
      title: 'Malware Signs', at: [4, 5, 6, 7], after: { 7: 'remove' },
      check: {
        q: 'Yvette says her antivirus is switched off and she did not do it. How do you read this?',
        answer: 2,
        options: [
          ['An unwanted app for you to remove', 'Nothing points to an app she can simply uninstall.'],
          ['A normal step before an update runs', 'Updates do not leave protection off for the user to find.'],
          ['A malware sign to pass up the line', 'Security tools switched off is on the list of signs.'],
        ],
      },
      more: [
        {
          q: 'PowerShell shows the same detection that Windows Security showed. What is Tier 1’s decision?',
          answer: 1,
          options: [
            ['Remove the file from PowerShell', 'Cleaning destroys what needs to be examined.'],
            ['Escalate it and do not clean', 'A second view of the detection does not change who handles it.'],
            ['Wait for a third tool to agree', 'Waiting leaves the PC at risk for no gain.'],
          ],
        },
      ],
    },
    {
      title: 'Tech-Support Scams', at: [8, 9, 10], after: { 10: 'desk' },
      check: {
        q: 'Urban says a stranger phoned him, offered to fix his PC for a fee and is waiting on the line. What do you ask him to do?',
        answer: 0,
        options: [
          ['Hang up, disconnect the PC and leave it on', 'This ends the contact and keeps what is on the PC.'],
          ['Stay on the line and write down what is said', 'Every extra minute gives the caller another chance.'],
          ['Hang up and shut the PC down straight away', 'Powering off loses what is held in memory.'],
        ],
      },
    },
    {
      title: 'First Response by Situation', at: [11, 12],
      check: {
        q: 'A phish reached one person and nobody clicked. What priority does Table 5 give it?',
        answer: 2,
        options: [
          ['P1', 'Nothing has spread and no service is down.'],
          ['P2', 'Check how many people got it.'],
          ['P3', 'One person received it, so the table gives the lower of its two priorities for a phish.'],
        ],
      },
    },
  ],
  5: [
    {
      title: 'What a Major Incident Is', at: [0, 1, 2],
      check: {
        q: 'Which of these points to a major incident?',
        answer: 1,
        options: [
          ['One user with the same fault twice a week', 'A repeat for one person has narrow impact.'],
          ['Many tickets with one symptom in minutes', 'A cluster like that suggests one shared cause.'],
          ['A request for ten new monitors on Friday', 'A request asks for something new. Nothing has stopped working.'],
        ],
      },
      more: [
        {
          q: 'Which of these is a major incident?',
          answer: 0,
          options: [
            ['Nobody in the company can open shared files', 'A critical service is down for many people.'],
            ['One laptop in Finance will not charge', 'One person and one device is narrow impact.'],
            ['A new starter has no mailbox yet', 'One person waiting for something new is not an outage.'],
          ],
        },
      ],
    },
    {
      title: 'The Tier 1 Steps', at: [3, 4], swap: { 4: 'major' },
      check: {
        q: 'During an outage, a ticket arrives at the same time but reports a different fault. What do you do with it?',
        answer: 2,
        options: [
          ['Link it as one more child', 'A child shares the symptom. This one does not.'],
          ['Close it as a duplicate', 'It reports something that no other ticket covers.'],
          ['Keep it as its own ticket', 'Arriving together does not make two faults one.'],
        ],
      },
      more: [
        {
          q: 'When do you propose a major incident?',
          answer: 1,
          options: [
            ['Once the cause has been proved', 'Proving the cause takes time that people affected do not have.'],
            ['Early, even before you are certain', 'Early is better than certain.'],
            ['After the service is working again', 'By then nobody was organized or kept informed.'],
          ],
        },
      ],
    },
    {
      title: 'Step by Step', at: [5, 6, 7], swap: { 5: 'steps' },
      check: {
        q: 'What do you do before you resolve the parent ticket?',
        answer: 0,
        options: [
          ['Check with a user that it is fixed', 'A real user confirms the service is back.'],
          ['Close each child ticket by hand', 'The children do not need closing one at a time.'],
          ['Write the root cause of the outage', 'Finding the cause comes later and is separate work.'],
        ],
      },
      more: [
        {
          q: 'What happens to the child tickets when the parent is resolved?',
          answer: 2,
          options: [
            ['They stay open for their own fixes', 'They were linked because they share one fix.'],
            ['They turn into new problem records', 'Linking does not turn a ticket into another kind of record.'],
            ['They close and carry its resolution', 'One resolution reaches every linked ticket.'],
          ],
        },
      ],
    },
  ],
};

/* ---------------------------------------------------- Interactive parts */

// The engine's shared parts and page memory for Module 11.
const its09Kit = () => HdeskLearn.get('its-09').kit;
// One list item as an array of lines (an item given as an array has one line per entry).
const its09Lines = (item) => [].concat(item);

// A list's items as flip cards, with the "N of M flipped" counter.
function its09Flip(key, instruction, prompt, cards) {
  const k = its09Kit();
  return `<div class="hdl-part"><p class="hdl-part-label">${instruction}</p>${k.cards(key, cards, prompt)}
    <p class="hdl-count" data-live="${key}-count" aria-live="polite">${k.seen(key).length} of ${cards.length} flipped</p></div>`;
}

// Stages from a list's items: the first line is the stage, the rest (or the item again) its detail.
function its09ItemStages(items) {
  return items.map((item) => {
    const lines = its09Lines(item);
    return { name: lines[0], detail: lines.length > 1 ? lines.slice(1).join(' ') : lines[0] };
  });
}

// A sorter whose buttons show their own values.
function its09Sort(key, heading, choices, lines) {
  return its09Kit().sorter(key, heading, lines, choices.map((name) => [name, name]));
}

// A two-way switch with each side's content; nothing shows until one is picked.
function its09Switch(key, heading, sides, caption = '') {
  const k = its09Kit();
  const side = sides.find(([value]) => value === k.ui(key));
  return `<div class="hdl-part"><p class="hdl-part-label">${heading}</p>${k.toggle(key, sides.map(([value, name]) => [value, name]), k.ui(key))}
    <div class="hdl-detail" data-live="${key}" aria-live="polite">${side ? side[2] : ''}</div>${caption ? `<p class="hdl-count">${caption}</p>` : ''}</div>`;
}

// One group of the attacks table, one button per attack.
function its09Attacks(key, table) {
  return its09Kit().explorer(key, table, 'Click each attack to see what the attacker does and what you might see.', '');
}

// Each takes the reading's blocks, so the text on screen is the reading's own.
const ITS09_PARTS = {
  // 11.1 page 2: the bold habit on the front, the rest of the bullet on the back.
  habits(blocks) {
    const k = its09Kit();
    const cards = blocks[4].ul.map((item) => {
      const [, name, rest] = /^\*\*(.+?)\*\*\s*(.*)$/.exec(item);
      return { name, front: '', back: `<p>${k.text(rest)}</p>` };
    });
    return its09Flip('habits', 'Flip each habit to see where you learned it.', 'Click to see where', cards);
  },
  // 11.1 page 3: Table 8, one button per habit.
  physical(blocks) {
    return its09Kit().explorer('physical', blocks[8].table, 'Click each habit to see why it matters.', '');
  },
  // 11.2 page 1: the four levers; the back is the bracketed quote.
  levers(blocks) {
    const k = its09Kit();
    const cards = blocks[2].ul.map((item) => {
      const [, name, quote] = /^(.+?) \((.+)\)\.$/.exec(item);
      return { name, front: '', back: `<p>${k.text(quote)}</p>` };
    });
    return its09Flip('levers', 'Flip each lever to see what it sounds like.', 'Click to see the quote', cards);
  },
  // 11.2 page 2: Table 1. One row shows as written, below, with no click.
  forms(blocks) {
    const k = its09Kit();
    const { table } = blocks[3];
    const isMfa = (row) => /^MFA fatigue/.test(row[0]);
    const rest = { ...table, rows: table.rows.filter((row) => !isMfa(row)) };
    const mfa = { ...table, caption: `${table.caption} (the MFA fatigue row)`, rows: table.rows.filter(isMfa) };
    return `${k.explorer('forms', rest, 'Click each attack to see what it looks like and what you do.', '')}${k.table(mfa)}`;
  },
  // 11.2 page 3: an email outline with five labeled spots, each showing its whole bullet.
  anatomy(blocks) {
    const k = its09Kit();
    const items = blocks[5].ul.map((item) => its09Lines(item).join(' '));
    const names = ['From', 'Reply-To', 'Authentication-Results', 'Links', 'What it asks for'];
    const outline = ['From: the sender’s address', 'Reply-To: where an answer goes', 'Authentication-Results: the domain’s own checks', 'A link in the message', 'What the message asks you for'];
    return `<div class="hdl-part"><p class="hdl-part-label">Click each spot on the email to see what to read there.</p>${k.finder('anatomy', names, outline, (i) => i, (i) => items[i])}</div>`;
  },
  // 11.2 page 4: Table 2, one button per tell.
  tells(blocks) {
    return its09Kit().explorer('tells', blocks[6].table, 'Click each tell to see where you look for it.', '');
  },
  // 11.2 page 5: block 11's three parts, in order. Blocks 9 and 10 stay as text.
  bec(blocks) {
    const k = its09Kit();
    const stages = ['Finance holds the payment', 'and confirms by phone, on a number already on file (never one in the email),', 'and the Service Desk reports it to Security Operations straight away.'];
    return k.pipeline('bec', 'Follow the payment: click each stage.', stages.map((name) => ({ name, detail: blocks[9].p })));
  },
  // 11.2 page 6: one stage per bullet.
  report(blocks) {
    return its09Kit().pipeline('report', 'Click each stage to read it.', its09ItemStages(blocks[11].ul));
  },
  // 11.3 page 2, below blocks 5 to 7.
  riley() {
    const k = its09Kit();
    const lines = [
      ['Answer a colleague’s chat message.', 'Everyday account', 'Email, chat and tickets use the everyday account.'],
      ['Create a user inside the directory admin tool.', 'Admin account', 'The separate admin account is used only inside admin tools.'],
      ['Read a supplier’s product page in the browser.', 'Everyday account', 'Browsing belongs in the everyday account.'],
    ];
    return k.sorter('riley', 'Try it: which account does Riley use?', lines, [['Everyday account', 'Everyday account'], ['Admin account', 'Admin account']]);
  },
  // 11.3 page 5: Table 7, one button per ticket.
  matrix(blocks) {
    return its09Kit().explorer('matrix', blocks[16].table, 'Click each ticket to see where it lands on the matrix.', '');
  },
  // 11.4 page 2: the five steps, one at a time, each the whole list item.
  walk(blocks) {
    const k = its09Kit();
    const steps = blocks[2].ol;
    const shown = Math.min(steps.length, Math.max(1, Number(k.ui('walk', '1')) || 1));
    const more = shown < steps.length;
    return `<div class="hdl-part"><p class="hdl-part-label">Walk through the five minutes, one step at a time.</p>
      <ol class="hdl-lines">${steps.slice(0, shown).map((item) => `<li>${its09Lines(item).map((line) => k.text(line)).join('<br>')}</li>`).join('')}</ol>
      <p class="hdl-count" data-live="walk" aria-live="polite">${shown} of ${steps.length} steps</p>
      ${more ? `<button type="button" class="hdl-continue" data-hdl-set="walk" data-value="${shown + 1}" data-k="walk-next">Show Step ${shown + 1}</button>` : ''}</div>`;
  },
  // 11.4 page 3: Table 4, one button per work-note label.
  fields(blocks) {
    return its09Kit().explorer('fields', blocks[3].table, 'Click each label to see which KB-0050 fields go in it.', '');
  },
  // 11.4 page 4, below blocks 6 to 9.
  remove() {
    const k = its09Kit();
    const lines = [
      ['A free wallpaper program Yvette added by mistake.', 'Remove it', 'An unwanted app is Tier 1’s to remove (Module 6).'],
      ['Pop-ups keep coming back after they are closed.', 'Stop and escalate', 'Pop-ups that won’t stop are a malware sign.'],
      ['A remote-access app that nobody installed.', 'Stop and escalate', 'It is on the list of malware signs.'],
    ];
    return k.sorter('remove', 'Try it: what does Tier 1 do?', lines, [['Remove it', 'Remove it'], ['Stop and escalate', 'Stop and escalate']]);
  },
  // 11.4 page 5, below blocks 10 to 12.
  desk() {
    const k = its09Kit();
    const lines = [
      ['The desk verifies the user, then gives a Quick Assist code.', 'Northstar', 'The desk connects only after verifying the person.'],
      ['A pop-up tells the user to call a number.', 'Not Northstar', 'A pop-up that tells the user to call isn’t Northstar.'],
      ['The helper asks for a card payment.', 'Not Northstar', 'Northstar never asks for money.'],
    ];
    return k.sorter('desk', 'Try it: is this Northstar’s desk?', lines, [['Northstar', 'Northstar'], ['Not Northstar', 'Not Northstar']]);
  },
  // 11.5 page 2: the six Tier 1 steps, one stage per list item.
  major(blocks) {
    return its09Kit().pipeline('major', 'Click each step to read it.', its09ItemStages(blocks[4].ol));
  },
  // 11.5 page 3: Table 6, one button per step.
  steps(blocks) {
    return its09Kit().explorer('steps', blocks[5].table, 'Click each step to see what you do and why.', '');
  },

  /* Lessons 11.6 to 11.10 (2026-12-30). */
  // 11.6 page 1.
  keepsOut() {
    return its09Sort('keepsOut', 'Try it: does it keep people out, or does it notice them?', ['Keeps Out', 'Notices'], [
      ['Fence', 'Keeps Out', 'It is a barrier.'],
      ['Motion sensor', 'Notices', 'It detects movement. It stops nobody.'],
      ['Access control vestibule', 'Keeps Out', 'The second door stays shut until you are checked.'],
      ['Video surveillance', 'Notices', 'It records what happened.'],
    ]);
  },
  // 11.6 page 2: the locks table, with a button that highlights each answer.
  locks(blocks) {
    return its09Kit().rowFinder(blocks, [9], 'locks', 'Which one fits?', [
      ['Which one leaves a record of who opened the door?', 'Badge reader'],
      ['Which one is easy to copy and leaves no record?', 'Keys'],
      ['What keeps a laptop on a trade-show table?', 'Equipment locks'],
      ['Which one is gone if the phone is gone?', 'Mobile digital key'],
    ]);
  },
  // 11.6 page 3.
  factors() {
    return its09Sort('factors', 'Try it: which factor is it?', ['Something You Know', 'Something You Have', 'Something You Are'], [
      ['A PIN', 'Something You Know', 'It is in your memory.'],
      ['A palm scan', 'Something You Are', 'It is part of your body.'],
      ['A key fob', 'Something You Have', 'You carry it.'],
      ['A voice check', 'Something You Are', 'It measures how you sound.'],
    ]);
  },
  // 11.7 page 1: the two stolen codes, 40 seconds later.
  stolenCode() {
    return its09Switch('stolenCode', 'The code is stolen. Does it still work?', [
      ['sms', 'Text message code, 40 seconds later', '<p>It may still work until it is used or expires.</p>'],
      ['totp', 'TOTP code, 40 seconds later', '<p>It has probably been replaced already.</p>'],
    ], 'Shorter life, smaller risk.');
  },
  // 11.7 page 2.
  travelSite() {
    const stages = ['She opens the site', 'The site sends her to the sign-in system', 'The sign-in system checks her password and MFA', 'It sends a SAML message: “yes, this is her”', 'The site lets her in'];
    return its09Kit().pipeline('travelSite', 'How she opens the travel site. Click each stage.', stages.map((name) => ({ name, detail: name })));
  },
  // 11.7 page 3: the seven rules, with a button that highlights each answer.
  accessRules(blocks) {
    return its09Kit().rowFinder(blocks, [12], 'accessRules', 'Which rule is at work?', [
      ['“His admin rights ended at 5 PM by themselves”', 'Just-in-time (JIT) access'],
      ['“An email with 40 card numbers would not send”', 'Data loss prevention (DLP)'],
      ['“A lost tablet was locked from the office”', 'Mobile device management (MDM)'],
      ['“The router refuses traffic from one network”', 'Access control list (ACL)'],
      ['“She must prove who she is again, inside the building”', 'Zero Trust model'],
    ]);
  },
  // 11.8 page 1.
  clues() {
    return its09Sort('clues', 'Try it: what does the clue tell you?', ['How It Arrives', 'Who It Targets', 'What They Do'], [
      ['It came as a text message', 'How It Arrives', 'That makes it smishing.'],
      ['It was written for the CFO alone', 'Who It Targets', 'That makes it whaling.'],
      ['They took a bag of old printouts', 'What They Do', 'That is dumpster diving.'],
      ['They stood behind her as she typed', 'What They Do', 'That is shoulder surfing.'],
    ]);
  },
  // 11.8 page 2: the attacks table's three groups, one button per attack.
  passwordAttacks(blocks) {
    return its09Attacks('passwordAttacks', blocks[9].table);
  },
  pretendingAttacks(blocks) {
    return its09Attacks('pretendingAttacks', blocks[10].table);
  },
  floodingAttacks(blocks) {
    return its09Attacks('floodingAttacks', blocks[11].table);
  },
  // 11.8 page 3.
  wayIn() {
    return its09Sort('wayIn', 'Try it: where was the way in?', ['A Website', 'A Supplier', 'Someone Inside'], [
      ['A signed update from the software’s maker carried malware', 'A Supplier', 'A supply chain attack.'],
      ['Typing code in the search box showed every customer', 'A Website', 'SQL injection.'],
      ['A worker copied the price list the day before he quit', 'Someone Inside', 'An insider threat.'],
      ['A comment on a forum page ran a script', 'A Website', 'Cross-site scripting.'],
    ]);
  },
  // 11.8 page 4: every branch shows.
  weakSpots() {
    return its09Kit().verifyFlow('Which weak spot is it?', [
      { title: 'Does the maker still send fixes?', text: '**No:** End of life. Report it for replacement.' },
      { title: 'Yes: Are the fixes installed?', text: '**No:** Unpatched. Get the updates in.' },
      { title: 'Yes: Are antivirus and the firewall on?', text: '**No:** Unprotected. If nobody knows why, escalate.' },
      { title: 'Yes: Does it meet the company’s rules?', text: '**No:** Non-compliant. Fix what the rule names.' },
      { title: 'Yes', text: 'No weak spot from this list.' },
    ]);
  },
  // 11.9 page 1.
  handOvers() {
    return its09Kit().order('handOvers', 'Put the hand-overs in order.', [
      'Tilde finds the drive on the sofa', 'Tilde seals it in an envelope and writes the time',
      'Tilde gives it to A. Bianchi, and both note the time', 'A. Bianchi locks it in the evidence cabinet',
    ]);
  },
  // 11.9 page 2.
  collectFirst() {
    return its09Kit().order('collectFirst', 'What do experts collect first?', ['What is in memory', 'Temporary files', 'Files on the drive', 'Last week’s backup']);
  },
  // 11.10 page 1: the same drive, as Windows shows it and as a tool reads it.
  quickFormat() {
    return its09Switch('quickFormat', 'After a quick format, what is on the drive?', [
      ['folder', 'After a Quick Format', '<p><i class="ri-folder-open-line" aria-hidden="true"></i> This folder is empty.</p><p>What Windows shows.</p>'],
      ['tool', 'What a Recovery Tool Finds', '<ul><li><code class="hdl-code">payroll.xlsx</code></li><li><code class="hdl-code">passport-scan.pdf</code></li><li><code class="hdl-code">clients.docx</code></li></ul><p>What is still there.</p>'],
    ]);
  },
  // 11.10 page 2: each cell opens on a click.
  driveGrid() {
    const k = its09Kit();
    const rows = [
      ['Shredding', 'Yes', 'Yes, with small enough pieces'],
      ['Drilling', 'Damages it. Parts may stay readable', 'Weak. It can miss the chips'],
      ['Degaussing', 'Yes', 'No. Nothing magnetic to erase'],
      ['Incineration', 'Yes', 'Yes'],
    ];
    const open = k.seen('driveGrid');
    return `<div class="hdl-part"><p class="hdl-part-label">Does it work on this drive? Open each box.</p>
      <div class="its10-table-wrap" tabindex="0" role="region" aria-label="Does it work on this drive?"><table class="its10-table"><thead><tr><th scope="col">Method</th><th scope="col">HDD</th><th scope="col">SSD</th></tr></thead>
      <tbody>${rows.map(([method, ...cells], r) => `<tr><th scope="row">${method}</th>${cells.map((cell, c) => {
    const id = `${r}-${c}`;
    const shown = open.includes(id);
    return `<td>${k.button('add', 'driveGrid', id, shown, 'hdl-find', `<span class="its01-sr-only">${method}, ${['HDD', 'SSD'][c]}: </span>${shown ? cell : 'Show'}`, 'aria-expanded')}</td>`;
  }).join('')}</tr>`).join('')}</tbody></table></div>
      <p class="hdl-count" data-live="driveGrid" aria-live="polite">${open.length} of 8 boxes opened</p></div>`;
  },
  // 11.10 page 3: the proof and rules table, with a button that highlights each answer.
  proofRows(blocks) {
    return its09Kit().rowFinder(blocks, [13], 'proofRows', 'Something is wrong. Which row explains it?', [
      ['“50 drives left, and the paper lists 48”', 'Certificate of destruction or recycling'],
      ['“A man with no appointment wants to load the old PCs”', 'Third-party vendor'],
      ['“Someone put three laptops in the dumpster”', 'Environmental requirements'],
      ['“Legal says these records must stay for six years”', 'Regulatory requirements'],
    ]);
  },
};
