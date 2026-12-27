/* Module 5 (key its-03): the Learn It player's data for Lessons 5.1 to 5.3 (2026-12-16).
 *
 * The shared engine (it-support-learn-engine.js) draws the player: one page
 * at a time, each ending in one to three ungraded questions. Reading text is
 * never copied here: a page lists the positions of its blocks within its
 * reading (the blocks after that reading's "Reading N" heading in
 * ITS03_LESSONS). An h5 block named by `h` is the page's title. `parts` adds
 * Module 5's own interactive parts below: `swap` replaces a block, `after`
 * follows one. They draw with the engine's shared parts (its03Kit).
 *
 * Prove It safety: no question or part here uses startup apps, the Software
 * Catalog, uninstalling or replacing an app, boot time, Event ID 100 or 1000,
 * or an HR laptop. That reading text shows as written, with no practice on it.
 *
 * Saved to the account: only the reading's done date (itsReadingSet), once every
 * question is right. An unfinished reading's page and picks are also kept in
 * this browser (Sign Out clears them); interactive state is page memory only. */

const ITS03_PLAYER = {
  1: [
    {
      title: 'The Windows Support Tools', at: [0, 1],
      check: {
        q: 'Farid needs a full list of his PC’s hardware and software to paste into a ticket. Which tool do you open?',
        answer: 0,
        options: [
          ['System Information (`msinfo32`)', 'It gives a full hardware and software summary for the ticket.'],
          ['Services (`services.msc`)', 'That tool starts and stops background services.'],
          ['Disk Management (`diskmgmt.msc`)', 'That tool shows drives, partitions and drive letters only.'],
        ],
      },
      more: [
        {
          q: 'Delphine says her PC has been crashing “since some day last week”. Which tool shows a day-by-day timeline of crashes and installs?',
          answer: 1,
          options: [
            ['Device Manager (`devmgmt.msc`)', 'It lists hardware and drivers, not a timeline of days.'],
            ['Reliability Monitor (`perfmon /rel`)', 'It lays out crashes and installs day by day.'],
            ['Control Panel (`control`)', 'It holds settings, including some older ones. It keeps no crash history.'],
          ],
        },
      ],
    },
    {
      h: 2, at: [3, 4, 5], after: { 5: 'account' },
      check: {
        q: 'A user’s sign-in is rejected before any desktop appears. Which side of the problem is this?',
        answer: 0,
        options: [
          ['The account', 'The account is the sign-in: the username and password.'],
          ['The profile', 'The profile comes into play once the sign-in has worked.'],
          ['The monitor', 'The screen is showing the message, so this is not a display fault.'],
        ],
      },
      more: [
        {
          q: 'Where is a user’s profile kept?',
          answer: 1,
          options: [
            ['In the company directory', 'Think about where the desktop and documents folders are.'],
            ['On the computer, under `C:\\Users`', 'It holds the desktop, documents and settings.'],
            ['On the sign-in screen itself', 'The sign-in screen only asks for a username and password.'],
          ],
        },
      ],
    },
    {
      h: 6, at: [7, 8], swap: { 8: 'mac' },
      check: {
        q: 'A Mac user asks you to check the logs for errors, as you would in Event Viewer. What do you open?',
        answer: 2,
        options: [
          ['Disk Utility', 'It works with disks and partitions, not logs.'],
          ['Activity Monitor', 'It shows what is running now, not the logs.'],
          ['Console', 'It is the Mac tool closest to Event Viewer.'],
        ],
      },
    },
  ],
  2: [
    {
      h: 0, at: [1],
      check: {
        q: 'In the slow-computer checklist, about how little free disk space starts to slow Windows?',
        answer: 0,
        options: [
          ['Under about 10% free', 'The checklist names that level as a cause of slowness.'],
          ['Under about 50% free', 'Half a drive free leaves Windows plenty of room.'],
          ['Only when 0 bytes are left', 'Windows slows well before the drive is completely full.'],
        ],
      },
      more: [
        {
          q: 'Which of these belongs to the “hardware signs” step of the checklist?',
          answer: 1,
          options: [
            ['A pending Windows update', 'That is in the step about updates and restarts.'],
            ['A nearly full HDD', 'It is listed with S.M.A.R.T. warnings and overheating.'],
            ['A malware scan result', 'Scanning for malware is its own step on the list.'],
          ],
        },
      ],
    },
    {
      title: 'One App or the Whole System', at: [2, 3, 4, 5, 6, 7, 8],
      check: {
        q: 'Dmitri’s video editor crawls, but every other program on his PC runs normally. Where does this point?',
        answer: 0,
        options: [
          ['At that one program', 'One slow app points at that app.'],
          ['At the whole system', 'A system cause would slow the other programs too.'],
          ['At his account password', 'A password affects signing in, not how fast a program runs.'],
        ],
      },
    },
    {
      h: 9, at: [10, 11], swap: { 10: 'ladder' },
      check: {
        q: 'Which command repairs the Windows component store?',
        answer: 1,
        options: [
          ['`chkdsk`, the online file system check', 'That command checks the file system on the drive.'],
          ['`DISM` with the RestoreHealth option', 'It repairs the component store, and `sfc /scannow` then repairs system files.'],
          ['`sfc`, run with the scannow option', 'That command repairs system files, which is the step after.'],
        ],
      },
      more: [
        {
          q: 'You are Tier 1 and only “Reset this PC (keep my files)” is left to try. What do you do?',
          answer: 2,
          options: [
            ['Run it now, because files are kept', 'Keeping files does not make it your decision.'],
            ['Skip it and close the ticket', 'The problem is still open, so the ticket stays open.'],
            ['Hand the decision to Tier 2', 'Resetting the PC is a Tier 2 decision.'],
          ],
        },
      ],
    },
    {
      // The four cards show blocks 13 to 17 word for word.
      h: 12, at: [13, 14, 15, 16, 17], swap: { 13: 'signs', 14: 'shown', 15: 'shown', 16: 'shown', 17: 'shown' },
      check: {
        q: 'A blue screen’s stop code includes a file name ending in `.sys`. What kind of file is it?',
        answer: 0,
        options: [
          ['A driver', 'A `.sys` file named on a stop code is a driver.'],
          ['A user’s document', 'Documents don’t run as part of Windows, so they aren’t named there.'],
          ['A browser shortcut', 'A shortcut only opens something; it isn’t a system file.'],
        ],
      },
      more: [
        {
          q: 'What are S.M.A.R.T. warnings?',
          answer: 1,
          options: [
            ['Alerts from the malware scanner', 'These come from the hardware, not from security software.'],
            ['The drive’s own health checks', 'A warning means the drive is failing.'],
            ['Notices that updates are waiting', 'Windows Update reports those, not S.M.A.R.T.'],
          ],
        },
        {
          q: 'Eszter’s laptop shuts off under load. Which of these is something Tier 1 never asks her to do?',
          answer: 1,
          options: [
            ['Move it to a hard, flat surface', 'Tier 1 does this and then tests again.'],
            ['Open the laptop’s case', 'Tier 1 never asks a user to open the case.'],
            ['Say where the laptop usually sits', 'Asking this helps find trapped heat.'],
          ],
        },
      ],
    },
  ],
  3: [
    {
      h: 0, at: [1, 2], after: { 2: 'space' },
      check: {
        q: 'Ferran has large personal videos filling his drive. Which option frees space and keeps the files?',
        answer: 0,
        options: [
          ['Move them to OneDrive', 'Files On-Demand keeps them in the cloud.'],
          ['Delete them while he is at lunch', 'Never delete a user’s files without their consent.'],
          ['Run Disk Cleanup on them', 'Disk Cleanup removes temporary files, not his videos.'],
        ],
      },
      more: [
        {
          q: 'Where in Settings do you see what is using a PC’s space?',
          answer: 1,
          options: [
            ['Settings › Windows Update', 'That page shows pending updates and restarts.'],
            ['Settings › System › Storage', 'It shows what is using space.'],
            ['Settings › System › About', 'That page describes the device, not what fills its drive.'],
          ],
        },
      ],
    },
    {
      h: 3, at: [4],
      check: {
        q: 'Fiona’s PC has not restarted in five weeks. What is the likely effect?',
        answer: 0,
        options: [
          ['It is often slow and unprotected', 'Waiting updates have not finished installing.'],
          ['It deletes her saved documents', 'A missed restart does not remove files.'],
          ['It asks for a new password daily', 'Restarts have nothing to do with password rules.'],
        ],
      },
    },
    {
      // The flow shows blocks 7 and 8 word for word.
      h: 5, at: [6, 7, 8, 9, 10, 11], swap: { 7: 'release', 8: 'shown' },
      check: {
        q: 'Where do you look up a computer’s stored BitLocker recovery key?',
        answer: 2,
        options: [
          ['In a saved message in the user’s email inbox', 'A recovery key is never sent or kept by email.'],
          ['In the System log in Event Viewer on the locked PC', 'The PC is stopped at the recovery screen, and logs don’t hold the key.'],
          ['On the computer’s recovery tab in Active Directory', 'Find the computer by name, then open its BitLocker Recovery tab.'],
        ],
      },
      more: [
        {
          q: 'Esme passed both checks, but she is in a noisy place and asks you to text her the key. What do you do?',
          answer: 0,
          options: [
            ['Read it aloud to her in groups', 'The key is never sent by email or chat.'],
            ['Text it, then ask her to delete it', 'A written copy of the key can still be seen or saved.'],
            ['Send half by text and half by chat', 'Splitting it still puts the key in writing.'],
          ],
        },
        {
          q: 'You have released a recovery key. What goes in the ticket?',
          answer: 1,
          options: [
            ['The full 48-digit key, for next time', 'A key written in a ticket can be read by others.'],
            ['That the key was released', 'This lets the key be rotated.'],
            ['Nothing, because the PC now starts', 'Without a record, nobody knows the key was given out.'],
          ],
        },
      ],
    },
  ],
};

/* ---------------------------------------------------- Interactive parts */

// The engine's shared parts and page memory for Module 5.
const its03Kit = () => HdeskLearn.get('its-03').kit;
const ITS03_MAC_FRONTS = ['What is running?', 'What went wrong?', 'Disks and drives'];
// Each card's front, and the reading blocks its back shows (positions in Reading 2).
const ITS03_SIGNS = [['Blue screen', [13]], ['No boot device found', [14]], ['A clicking drive', [15]], ['Random shutdowns', [16, 17]]];

// Each takes the reading's blocks, so the text on screen is the reading's own.
const ITS03_PARTS = {
  account() {
    const k = its03Kit();
    const lines = [
      ['The username has been typed wrong', 'Account', 'The account is the sign-in: your username and password.'],
      ['The desktop background went back to the default', 'Profile', 'The profile holds the desktop, documents and settings.'],
      ['A temporary profile message appears after sign-in', 'Profile', 'If you also see the message about a temporary profile, you can be sure of it.'],
    ];
    return k.sorter('account', 'Try it: is it the account or the profile?', lines, [['Account', 'Account'], ['Profile', 'Profile']]);
  },
  mac(blocks) {
    const k = its03Kit();
    return k.cards('mac', blocks[8].ul.map((item, i) => ({ name: ITS03_MAC_FRONTS[i], front: '', back: `<p>${k.text(item)}</p>` })), 'Click to see the Mac tool');
  },
  // Seven rungs, lightest first: each click shows the next whole list item.
  ladder(blocks) {
    const k = its03Kit();
    const rungs = blocks[10].ol;
    const shown = Math.min(rungs.length, Math.max(1, Number(k.ui('ladder', '1')) || 1));
    const more = shown < rungs.length;
    return `<div class="hdl-part"><p class="hdl-part-label">Try it: climb the ladder from the bottom.</p>
      <ol class="hdl-lines">${rungs.slice(0, shown).map((item) => `<li>${k.text(item)}</li>`).join('')}</ol>
      <p class="hdl-count" data-live="ladder" aria-live="polite">${shown} of ${rungs.length} rungs</p>
      ${more ? `<button type="button" class="hdl-continue" data-hdl-set="ladder" data-value="${shown + 1}" data-k="ladder-next">Climb to Rung ${shown + 1}</button>` : ''}</div>`;
  },
  signs(blocks) {
    const k = its03Kit();
    return k.cards('signs', ITS03_SIGNS.map(([name, at]) => ({ name, front: '', back: at.map((i) => `<p>${k.text(blocks[i].p)}</p>`).join('') })), 'Click to see what it means');
  },
  // A block another part on its page already shows.
  shown() {
    return '';
  },
  space() {
    const k = its03Kit();
    const lines = [
      ['Let Storage Sense remove temporary files', 'OK', 'Storage Sense and Disk Cleanup remove temporary files.'],
      ['Empty a user’s Documents folder without asking', 'Not OK', 'Never delete a user’s files without their consent.'],
      ['Move large personal files to OneDrive', 'OK', 'Large personal files can move to OneDrive.'],
    ];
    return k.sorter('space', 'Try it: may you do this?', lines, [['OK', 'OK'], ['Not OK', 'Not OK']]);
  },
  // Block 7 leads in; block 8's two checks are the decisions, each with both answers.
  release(blocks) {
    const k = its03Kit();
    const [first, second] = blocks[8].ul;
    return k.verifyFlow(blocks[7].p, [
      { title: 'Check 1', text: first },
      { title: 'If No', text: 'Release nothing.', tone: 'stop' },
      { title: 'If Yes: Check 2', text: second },
      { title: 'If No', text: 'Release nothing.', tone: 'stop' },
      { title: 'If Yes to Both', text: 'Read the key.', tone: 'go' },
    ]);
  },
};
