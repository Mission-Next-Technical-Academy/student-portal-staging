/* Module 11 (key its-09): the Learn It player's data for Lessons 11.1 to 11.5 (2026-12-17).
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

const ITS09_PLAYER = {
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
      title: 'Step by Step', at: [5, 6], swap: { 5: 'steps' },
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
};
