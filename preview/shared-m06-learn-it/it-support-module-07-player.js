/* Module 6 (key its-07): the Learn It player's data for Lessons 6.1 to 6.3 (2026-12-17).
 *
 * The shared engine (it-support-learn-engine.js) draws the player: one page
 * at a time, each ending in one to three ungraded questions. Reading text is
 * never copied here: a page lists the positions of its blocks within its
 * reading (the blocks after that reading's "Reading N" heading in
 * ITS07_LESSONS; Readings 2 and 3 are the two `parts` of its-07-lesson-02).
 * An h5 block named by `h` is the page's title. `parts` adds Module 6's own
 * interactive parts below: `swap` replaces a block, `after` follows one. They
 * draw with the engine's shared parts (its07Kit).
 *
 * Prove It safety: the reading text that teaches the cause (an
 * unwanted browser add-on on a slow PC) shows as written, with no practice
 * on it. No question or part here uses a slow PC or browser, an added
 * extension or toolbar, an unwanted app, an allowed item in protection
 * history, or the order of cleanup steps.
 *
 * Saved to the account: only the reading's done date (itsReadingSet), once every
 * question is right. An unfinished reading's page and picks are also kept in
 * this browser (Sign Out clears them); interactive state is page memory only. */

const ITS07_PLAYER = {
  1: [
    {
      title: 'Getting Software the Approved Way', at: [0, 1, 2, 3], swap: { 3: 'routes' },
      check: {
        q: 'Audacity is in the Software Catalog, and Hamish can install it himself. Which route fits?',
        answer: 1,
        options: [
          ['Open a software request (RITM)', 'A request is for software that still needs a review.'],
          ['Install it from Company Portal', 'The user installs Software Catalog apps there, with no admin password.'],
          ['Download it from the maker’s site', 'That is not one of the approved ways onto a Northstar PC.'],
        ],
      },
      more: [
        {
          q: 'Isolde needs a Software Catalog app but can’t install it herself. What happens next?',
          answer: 0,
          options: [
            ['The Service Desk installs it for her', 'A technician installs it with `winget` or Company Portal.'],
            ['She is given admin rights to install it', 'Users don’t get admin rights to install an app.'],
            ['She opens a software request for review', 'The app is already approved, so it needs no review.'],
          ],
        },
      ],
    },
    {
      title: 'The Software Catalog, winget and Removing Software', at: [4, 5, 6, 7, 8], swap: { 6: 'winget' },
      check: {
        q: 'You have an app’s name and need its exact ID. Which command do you run?',
        answer: 2,
        options: [
          ['`winget upgrade`', 'That lists the apps that have a newer version.'],
          ['`winget uninstall --id <ID> -e`', 'That removes an app, and it needs the ID you don’t have yet.'],
          ['`winget search <name>`', 'It finds the app and shows its exact ID.'],
        ],
      },
      more: [
        {
          q: 'Giovanni wants a drawing app that isn’t in the Software Catalog. Where does he ask for it?',
          answer: 1,
          options: [
            ['In the Software Catalog', 'That is the list of apps already approved, not a request form.'],
            ['In the Service Catalog', 'The Software request item there is the form for it.'],
            ['In Company Portal', 'Company Portal lists only approved apps.'],
          ],
        },
        {
          q: 'An old reporting tool is to be removed from a shared PC. What do you ask before you remove it?',
          answer: 0,
          options: [
            ['Whether a team or process depends on it', 'Removing it could stop someone else’s work.'],
            ['Whether you may delete its program folder', 'Software is never removed by deleting its folder.'],
            ['Whether the user knows the admin password', 'Users are not given admin passwords, and it says nothing about the risk.'],
          ],
        },
      ],
    },
    {
      h: 9, at: [10, 11, 12, 13],
      check: {
        q: 'On Gulliver’s laptop one app keeps freezing and everything else works. You suspect the app. What do you check?',
        answer: 2,
        options: [
          ['Whether the PC needs to be reimaged', 'A one-app problem does not call for wiping the PC.'],
          ['Whether the network is down for his team', 'Everything else works for him, so start closer to the app.'],
          ['Its update state and whether it follows him', 'Both tell you where the problem lives.'],
        ],
      },
      more: [
        {
          q: 'Windows Update says a PC is up to date, but one app on it is months old. Why can that happen?',
          answer: 1,
          options: [
            ['Windows Update has stopped working', 'Nothing shows a fault. Think about what Windows Update covers.'],
            ['Apps update separately from Windows', 'An app has its own updater, the Store, `winget` or company tools.'],
            ['The user has no admin rights', 'Admin rights don’t explain why Windows Update skipped the app.'],
          ],
        },
        {
          q: 'Image files on Hyacinth’s PC now open in the wrong app. Where do you change that?',
          answer: 0,
          options: [
            ['Settings › Apps › Default apps', 'You set the app for a file type there.'],
            ['Settings › Apps › Installed apps', 'That is for repairing or removing an app, not for file types.'],
            ['The Software Catalog', 'It lists approved apps and doesn’t set which one opens a file.'],
          ],
        },
      ],
    },
    {
      title: 'Office Safe Mode and the Lightest Fix', at: [14, 15, 16], swap: { 16: 'ladder' },
      check: {
        q: 'Word closes as it opens. In safe mode it stays open. What is the likely cause?',
        answer: 2,
        options: [
          ['A damaged Windows profile', 'Safe mode here changes how Word starts, not the Windows profile.'],
          ['A missing Windows update', 'An update would not be skipped by Word’s safe mode.'],
          ['A faulty add-in in Word', 'Safe mode starts Word without its add-ins, and it works.'],
        ],
      },
      more: [
        {
          q: 'Updating and repairing an app did not fix it. What do you try next?',
          answer: 0,
          options: [
            ['Reset it in Installed apps', 'Reset is the next lightest step. It clears the app’s settings.'],
            ['Uninstall and reinstall it', 'There is a lighter step to try before this one.'],
            ['Reimage the whole computer', 'One app’s problem does not call for wiping the PC.'],
          ],
        },
      ],
    },
  ],
  2: [
    {
      title: 'UAC and Admin Rights', at: [0, 1, 2, 3],
      check: {
        q: 'What is User Account Control (UAC) for?',
        answer: 1,
        options: [
          ['Locking the screen when the user walks away', 'That is a screen lock. UAC is about changes to the system.'],
          ['Asking for admin approval before a system change', 'That stop protects the machine.'],
          ['Encrypting the files on the drive', 'That is drive encryption, not UAC.'],
        ],
      },
      more: [
        {
          q: 'Why is it risky for a user to hold admin rights?',
          answer: 0,
          options: [
            ['Malware they are tricked into running gets the whole machine', 'Admin rights give an installer control of the PC.'],
            ['Windows stops installing its updates for that user', 'Updates still install. The risk is what the user can approve.'],
            ['The user can no longer open their own OneDrive files', 'Admin rights don’t take away access to their own files.'],
          ],
        },
      ],
    },
    {
      title: 'Least Privilege', at: [4, 5], after: { 5: 'approved' },
      check: {
        q: 'A team lead asks for every new starter to get admin rights, “in case they need it.” Which idea says no?',
        answer: 2,
        options: [
          ['Lightest fix first', 'That is about how to repair a misbehaving app.'],
          ['Safe mode', 'That starts an Office app without its add-ins.'],
          ['Least privilege', 'People get only what their job needs.'],
        ],
      },
      more: [
        {
          q: 'Ignatius asks you for access his job now needs. What does a request like this always go through?',
          answer: 1,
          options: [
            ['A reimage', 'A reimage wipes a PC. It grants no access.'],
            ['Approval', 'Access, new software and admin rights all go through it.'],
            ['A Windows update', 'Windows Update keeps Windows current. It grants no access.'],
          ],
        },
      ],
    },
  ],
  3: [
    {
      h: 0, at: [1, 2, 3],
      check: {
        q: 'A PC on your list has missed two months of updates. What does the endpoint check say to do?',
        answer: 0,
        options: [
          ['Flag it as behind on updates', 'Machines that have fallen behind on updates get flagged.'],
          ['Wait until the user complains', 'Endpoint hygiene means finding this before it becomes a problem.'],
          ['Turn off Microsoft Defender', 'Security tools are never turned off.'],
        ],
      },
      more: [
        {
          q: 'An app won’t open, and a coworker says to switch off Microsoft Defender to test it. What do you do?',
          answer: 2,
          options: [
            ['Switch it off for a few minutes only', 'Even a short time leaves the PC unprotected.'],
            ['Switch it off and tell the user', 'Telling the user does not protect the PC.'],
            ['Keep it on and look for the cause another way', 'Security tools are never turned off to fix an app.'],
          ],
        },
      ],
    },
    {
      // No part and no practice here: the text teaches the cause behind the Prove It.
      title: 'Unwanted App or Malware?', at: [4, 5, 6, 7, 8],
      check: {
        q: 'Defender keeps blocking a file, and the user asks you to add an exclusion so it opens. What do you do?',
        answer: 1,
        options: [
          ['Add one that ends after today', 'A short exclusion still leaves the PC open.'],
          ['Add none, and leave protection as it is', 'An exclusion is never the way to make a problem go away.'],
          ['Add one if the user trusts the file', 'The user’s trust does not show the file is safe.'],
        ],
      },
    },
    {
      h: 9, at: [10, 11], swap: { 11: 'icons' },
      check: {
        q: 'A file in Hollis’s folder shows circling arrows. What do you tell her?',
        answer: 0,
        options: [
          ['Wait for the sync', 'The arrows mean the sync is still running.'],
          ['Rename that file', 'Nothing says the name is a problem.'],
          ['Reset her OneDrive', 'Nothing has failed, and a reset can create duplicate files.'],
        ],
      },
      more: [
        {
          q: 'Gwendolyn sees a cloud icon beside a report and asks where the file is. What do you tell her?',
          answer: 2,
          options: [
            ['It is on her laptop and nowhere else', 'The cloud icon does not mean a local-only copy.'],
            ['It was deleted and can’t be opened', 'A file with a cloud icon still exists.'],
            ['It is online until she opens it', 'Opening it downloads it, so she doesn’t need to do anything first.'],
          ],
        },
      ],
    },
    {
      title: 'When a File Won’t Sync', at: [12, 13, 14], after: { 14: 'syncnames' },
      check: {
        q: 'Hollis has been signed out of OneDrive and new files stay on her laptop. What fixes the cause?',
        answer: 1,
        options: [
          ['Rename each new file', 'The names are not what stopped the sync.'],
          ['Sign her back in to OneDrive', 'OneDrive stops syncing while the user is signed out.'],
          ['Move the files up one folder', 'That helps a path that is too long, which is not this problem.'],
        ],
      },
      more: [
        {
          q: 'Why don’t you unlink or reset OneDrive as your first step on a sync error?',
          answer: 2,
          options: [
            ['It removes the user’s Windows account', 'Unlinking OneDrive does not remove a Windows account.'],
            ['It needs the user’s admin rights', 'Users have no admin rights, and that is not the reason given.'],
            ['It can create duplicate files', 'Fix the cause the sync problem names instead.'],
          ],
        },
      ],
    },
  ],
};

/* ---------------------------------------------------- Interactive parts */

// The engine's shared parts and page memory for Module 6.
const its07Kit = () => HdeskLearn.get('its-07').kit;

// A table as one button per row (the first cell names it); the detail shows
// the other cells under `labels`. Unlike the engine's explorer, cells show
// inline code, because Module 6's tables hold commands.
function its07Explorer(key, table, hint, noun, labels) {
  const k = its07Kit();
  const found = k.seen(key);
  const current = k.ui(`${key}-current`);
  const row = current === undefined ? null : table.rows[Number(current)];
  const buttons = table.rows.map((cells, i) => k.button('add', key, i, current === String(i), `hdl-explore-item${found.includes(String(i)) ? ' is-seen' : ''}`,
    `<strong>${found.includes(String(i)) ? '<i class="ri-check-line" aria-hidden="true"></i> ' : ''}${k.text(cells[0])}</strong>`)).join('');
  const detail = row ? `<strong>${k.text(row[0])}</strong>${row.slice(1).map((cell, i) => `<p><b>${esc(labels[i])}</b> ${k.text(cell)}</p>`).join('')}` : '';
  return `<div class="hdl-part"><p class="hdl-part-label">${esc(table.caption)}. ${esc(hint)}</p>
    <div class="hdl-explore">${buttons}</div>
    <div class="hdl-detail" data-live="${key}" aria-live="polite">${detail}</div>
    <p class="hdl-count">${found.length} of ${table.rows.length} ${noun} explored</p></div>`;
}

// Each takes the reading's blocks, so the text on screen is the reading's own.
const ITS07_PARTS = {
  // Reading 1, block 5 (the table), with the diagram above it.
  routes(blocks) {
    return its07Explorer('routes', blocks[3].table, 'Click each route.', 'routes', ['Who does it:', 'Admin password?', 'Use it for:']);
  },
  winget(blocks) {
    return its07Explorer('winget', blocks[6].table, 'Click each command.', 'commands', ['What it does:']);
  },
  // Four rungs from the Step cells, all in order; a click shows where and what it keeps.
  ladder(blocks) {
    const k = its07Kit();
    const table = blocks[16].table;
    const current = k.ui('rung');
    const row = current === undefined ? null : table.rows[Number(current)];
    return `<div class="hdl-part"><p class="hdl-part-label">${esc(table.caption)}. Click each step.</p>
      <ol class="hdl-explore hdl-rungs">${table.rows.map((cells, i) => `<li>${k.button('set', 'rung', i, current === String(i), 'hdl-explore-item', `<strong>${k.text(cells[0])}</strong>`)}</li>`).join('')}</ol>
      <div class="hdl-detail" data-live="rung" aria-live="polite">${row ? `<strong>${k.text(row[0])}</strong><p><b>Where:</b> ${k.text(row[1])}</p><p><b>What it keeps:</b> ${k.text(row[2])}</p>` : ''}</div></div>`;
  },
  approved() {
    const lines = [
      ['Install a Software Catalog app from Company Portal', 'Approved', 'Users install approved software themselves there.'],
      ['Use your admin account to install an unapproved app as a favor', 'Not Approved', 'Never use an admin account to install something that isn’t approved.'],
      ['Open a software request for an app outside the Software Catalog', 'Approved', 'That software goes through a request for review.'],
      ['Give a user local admin rights until 5 p.m.', 'Not Approved', 'Local admin rights are never given to users, not even for a day.'],
    ];
    return its07Kit().sorter('approved', 'Try it: is this the approved way?', lines, [['Approved', 'Approved'], ['Not Approved', 'Not Approved']]);
  },
  // Four state buttons, each with an icon and its name, never color alone.
  icons(blocks) {
    const k = its07Kit();
    const table = blocks[11].table;
    const marks = ['ri-cloud-line', 'ri-checkbox-circle-line', 'ri-refresh-line', 'ri-close-circle-line'];
    const current = k.ui('icons');
    const row = current === undefined ? null : table.rows[Number(current)];
    return `<div class="hdl-part"><p class="hdl-part-label">${esc(table.caption)}. Click each icon.</p>
      <div class="hdl-finds">${table.rows.map((cells, i) => k.button('set', 'icons', i, current === String(i), 'hdl-find', `<i class="${marks[i]}" aria-hidden="true"></i> ${esc(cells[0])}`)).join('')}</div>
      <div class="hdl-detail" data-live="icons" aria-live="polite">${row ? `<strong>${esc(row[0])}</strong><p><b>Meaning:</b> ${k.text(row[1])}</p><p><b>What to do:</b> ${k.text(row[2])}</p>` : ''}</div></div>`;
  },
  syncnames() {
    const lines = [
      ['Rota week 6.xlsx', 'Syncs', 'Nothing in the name is on the list of characters.'],
      ['Rota <week 6>.xlsx', 'Won’t Sync', 'The name contains < and >.'],
      ['Minutes | draft.docx', 'Won’t Sync', 'The name contains |.'],
      ['Floor plan - final.pdf', 'Syncs', 'A space and a hyphen are not on the list.'],
    ];
    return its07Kit().sorter('syncnames', 'Try it: will OneDrive sync this file name?', lines, [['Syncs', 'Syncs'], ['Won’t Sync', 'Won’t Sync']]);
  },
};
