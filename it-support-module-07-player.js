/* Module 6 (key its-07): the Learn It player's data for Lessons 6.1 to 6.9
 * (2026-12-17, extended 2026-12-29).
 *
 * The shared engine (it-support-learn-engine.js) draws the player: one page
 * at a time, each ending in one to three ungraded questions. Reading text is
 * never copied here: a page lists the positions of its blocks within its
 * reading (the blocks after that reading's "Reading N" heading in
 * ITS07_LESSONS; Readings 1 and 4 are in its-07-lesson-01, the others in
 * its-07-lesson-02).
 * An h5 block named by `h` is the page's title. `parts` adds Module 6's own
 * interactive parts below: `swap` replaces a block, `after` follows one. They
 * draw with the engine's shared parts (its07Kit).
 *
 * Practice first (2026-12-29): the lessons teach and practice the skills the
 * graded ticket needs, but never its own story (its requester, its laptop and
 * the product names in it). tests/hdesk-m06-guided-lab.test.js scans for that.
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
      // No part on this page: the text is shown as written.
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
  // Lessons 6.4 to 6.9 (2026-12-29). Page 1 of each opens with its warm-up.
  4: [
    {
      title: 'Will It Run? The Computer', at: [0, 1, 2, 3, 4], after: { 4: 'runsmatrix' },
      warm: {
        q: 'Which list holds every app Northstar has approved?',
        answer: 0,
        options: [
          ['The Software Catalog', 'Company Portal shows the apps in it.'],
          ['The Service Catalog', 'That one holds request forms.'],
          ['Installed apps', 'That shows what is on one PC.'],
        ],
      },
      check: {
        q: 'An app’s requirements say “64-bit Windows”. Barnaby’s PC shows “64-bit operating system, x64-based processor”. Does his PC meet that requirement?',
        answer: 0,
        options: [
          ['Yes', 'x64 is the 64-bit design.'],
          ['No, x64 is the older design', 'The older design has a different label, x86.'],
          ['Only after more RAM is added', 'Memory is a separate requirement.'],
        ],
      },
      more: [
        {
          q: 'An app needs 8 GB of RAM as its minimum. Clementine’s laptop has 8 GB, and she keeps a browser, Teams and Excel open all day. What do you tell her?',
          answer: 1,
          options: [
            ['It will run perfectly', 'Minimum means the app starts, not that it runs well beside everything else.'],
            ['It meets the minimum, but it may be slow with her other apps open', 'Her other apps need memory too.'],
            ['It cannot be installed', 'The laptop meets the stated minimum.'],
          ],
        },
        {
          q: 'An app needs 20 GB of free space. Fergus’s PC has a 512 GB drive, and Settings › System › Storage shows 9 GB free. Does his PC meet that requirement?',
          answer: 2,
          options: [
            ['Yes, 512 GB is far more than 20', 'That is the size of the drive, not the free space.'],
            ['Yes, once he closes his other apps', 'Open apps use memory, not drive space.'],
            ['No, not until he frees some space', 'Only 9 GB is free.'],
          ],
        },
      ],
    },
    {
      title: 'Graphics, VRAM and Hardware Tokens', at: [5, 6, 7, 8], after: { 8: 'graphicssort' },
      check: {
        q: 'A 3D app requires 6 GB of VRAM. On Marguerite’s laptop, the GPU page shows only “Shared GPU memory”. What does that tell you?',
        answer: 0,
        options: [
          ['The laptop has integrated graphics, with no VRAM of its own', 'It cannot meet a VRAM requirement.'],
          ['The laptop needs a Windows update', 'Updates do not add graphics hardware.'],
          ['The app is the 32-bit version', 'The GPU page says nothing about the app.'],
        ],
      },
      more: [
        {
          q: 'A PC has 32 GB of RAM and integrated graphics. An app requires 4 GB of VRAM. Does the large amount of RAM meet it?',
          answer: 2,
          options: [
            ['Yes, RAM and VRAM are the same thing', 'They are two different kinds of memory.'],
            ['Yes, if the drive has enough free space', 'Storage is a third, separate requirement.'],
            ['No', 'VRAM is memory on a graphics card, and this PC has no card.'],
          ],
        },
        {
          q: 'A label-design app worked on Friday. On Monday it opens with “License key not found.” Nothing was reinstalled, but the PC was moved to a new desk over the weekend. What do you check first?',
          answer: 1,
          options: [
            ['Whether the PC has enough VRAM', 'The app ran on this same PC on Friday.'],
            ['Whether its USB hardware token is plugged in', 'A desk move is when a token gets left unplugged.'],
            ['Whether Windows is the 32-bit version', 'Windows did not change over the weekend.'],
          ],
        },
      ],
    },
    {
      title: 'How Software Arrives, and What It Changes', at: [9, 10, 11, 12, 13, 14], after: { 14: 'impacts' },
      check: {
        q: 'A vendor sends a 7 GB file whose name ends in `.iso`. What is it?',
        answer: 0,
        options: [
          ['A copy of a whole disc in one file', 'Windows can mount it like a drive.'],
          ['A license key', 'A key is a short code, not a 7 GB file.'],
          ['A Windows update', 'Updates arrive through Windows Update.'],
        ],
      },
      more: [
        {
          q: 'Every new Northstar laptop must already have the time-tracking app the first time its user signs in. Which distribution method does that?',
          answer: 2,
          options: [
            ['Physical media', 'That is one PC at a time, by hand.'],
            ['A mountable ISO file', 'Someone would still have to run it on each laptop.'],
            ['Image deployment', 'The app is inside the copy of Windows every laptop gets.'],
          ],
        },
        {
          q: 'A manager wants a free screen-capture tool for her team. Its license reads “free for personal use.” Which impact does that raise?',
          answer: 1,
          options: [
            ['Device', 'Nothing here is about the PC’s speed or space.'],
            ['Business', 'The license does not cover work use.'],
            ['Network', 'Nothing here is about data moving.'],
          ],
        },
      ],
    },
  ],
  5: [
    {
      title: 'Malware That Gets In, Spreads and Hides', at: [0, 1], after: { 1: 'namemalware' },
      warm: {
        q: 'An app requires a dedicated graphics card. Where in Windows do you see whether a PC has one?',
        answer: 1,
        options: [
          ['Settings › Apps › Installed apps', 'That lists software.'],
          ['Task Manager › Performance › GPU', 'It shows dedicated and shared GPU memory.'],
          ['File Explorer Options', 'Those control how folders are shown.'],
        ],
      },
      check: {
        q: 'Winifred downloads a “free PDF converter.” It converts files, and it also quietly opens a way in for an attacker. Which kind of malware is it?',
        answer: 1,
        options: [
          ['A virus', 'That kind copies itself into other files. Nothing here spreads.'],
          ['A Trojan', 'It looks useful and hides something harmful.'],
          ['A boot sector virus', 'That kind lives in the drive’s start-up area, not inside a tool the user ran.'],
        ],
      },
      more: [
        {
          q: 'Malware keeps coming back after every scan, and it loads before Windows does. Which kind fits?',
          answer: 0,
          options: [
            ['A boot sector virus', 'It runs before Windows and its antivirus start.'],
            ['Fileless malware', 'That kind avoids the drive. This one lives on it.'],
            ['A Trojan', 'That kind starts when the user runs a program inside Windows.'],
          ],
        },
        {
          q: 'A scan of every file finds nothing. A tool that watches behavior flags PowerShell running commands nobody typed. Which kind does that point to?',
          answer: 2,
          options: [
            ['A virus', 'A virus sits in files, where the scan would find it.'],
            ['A boot sector virus', 'That kind is on the drive, before Windows.'],
            ['Fileless malware', 'It runs in memory with Windows’ own tools.'],
          ],
        },
      ],
    },
    {
      title: 'Malware That Watches, Takes and Nags', at: [2, 3, 4, 5, 6], after: { 6: 'namekind' },
      check: {
        q: 'A laptop’s fan runs at full speed, and Task Manager shows the processor at 95% with only the desktop open. No files are encrypted and no ads appear. Which kind is most likely?',
        answer: 0,
        options: [
          ['A cryptominer', 'It uses the PC’s power to earn money for someone else.'],
          ['Adware', 'That kind shows itself with ads.'],
          ['A keylogger', 'That kind stays light and quiet, so nobody notices it.'],
        ],
      },
      more: [
        {
          q: 'An employee says a former partner seems to know where she goes and what she texts. Which kind of malware does that describe?',
          answer: 2,
          options: [
            ['Ransomware', 'That kind locks files and asks for money.'],
            ['A cryptominer', 'That kind wants the device’s power, not the person’s messages.'],
            ['Stalkerware', 'Someone who knows the victim installed it to follow them.'],
          ],
        },
        {
          q: 'Protection history lists a browser toolbar as “PUA”. What is the exam’s name for that kind of software?',
          answer: 1,
          options: [
            ['Rootkit', 'That kind hides itself and takes administrator-level control.'],
            ['Potentially unwanted program (PUP)', 'The exam’s word for the same thing.'],
            ['Fileless malware', 'That kind runs from memory and leaves no toolbar.'],
          ],
        },
      ],
    },
    {
      title: 'Tools That Find and Fight Malware', at: [7, 8, 9, 10, 11, 12, 13, 14], after: { 14: 'edrsort' },
      check: {
        q: 'A 30-person company has no security staff. It pays an outside team to watch its PCs day and night and respond to attacks. What has it bought?',
        answer: 1,
        options: [
          ['EDR', 'That is the tool. Someone still has to watch it.'],
          ['MDR', 'The watching and responding are done for the company.'],
          ['A software firewall', 'That allows or blocks connections on one PC.'],
        ],
      },
      more: [
        {
          q: 'The SOC wants one view that ties a phishing email, a risky sign-in and a script on a laptop into a single incident. Which tool is built for that?',
          answer: 0,
          options: [
            ['XDR', 'It joins signals from many places.'],
            ['Antivirus', 'It looks at one PC’s files and memory.'],
            ['An email security gateway', 'It sees mail only.'],
          ],
        },
        {
          q: 'A customer emailed a contract yesterday. It is not in the user’s inbox or junk folder. Which tool may be holding it?',
          answer: 2,
          options: [
            ['The software firewall', 'It controls connections for apps on one PC, not mail delivery.'],
            ['EDR', 'It watches what programs do on a PC.'],
            ['The email security gateway', 'It checks mail before delivery and can hold a message.'],
          ],
        },
      ],
    },
    {
      title: 'People, and the Last Resorts', at: [15, 16, 17], after: { 17: 'whichmethod' },
      check: {
        q: 'Malware cannot be removed while Windows is running, because it protects itself. Where does the scan run instead?',
        answer: 0,
        options: [
          ['In the recovery environment, before Windows starts', 'The malware is not running there.'],
          ['In the browser’s private window', 'A browser mode has no effect on what runs in Windows.'],
          ['In Device Manager', 'That lists hardware and drivers.'],
        ],
      },
      more: [
        {
          q: 'Security Operations confirms a rootkit on a laptop. What is the surest fix?',
          answer: 2,
          options: [
            ['Run Disk Cleanup', 'Temporary files are not where a rootkit lives.'],
            ['Clear the browser’s cache', 'The problem is far deeper than the browser.'],
            ['Reinstall Windows or reimage the laptop', 'Nothing a rootkit touched can be trusted.'],
          ],
        },
      ],
    },
  ],
  6: [
    {
      title: 'What the User Sees', at: [0, 1, 2, 3, 4, 5, 6, 7, 8], after: { 8: 'causesort' },
      warm: {
        q: 'Which kind of malware looks like a useful program the user chose to install?',
        answer: 2,
        options: [
          ['A boot sector virus', 'That kind hides in the drive’s start-up area.'],
          ['Fileless malware', 'That kind installs no program at all.'],
          ['A Trojan', 'It looks useful and hides something harmful.'],
        ],
      },
      check: {
        q: 'A box in the corner of Gideon’s screen says “Your antivirus has expired. Renew now.” Northstar’s PCs use Microsoft Defender, which has nothing to renew. How do you find the truth?',
        answer: 1,
        options: [
          ['Click the box and read the renewal page', 'That page belongs to whoever sent the alert.'],
          ['Open Windows Security from the Start menu and read its status', 'It reports the PC’s real protection.'],
          ['Restart the PC and see whether the box returns', 'Whether it returns does not tell you if it is real.'],
        ],
      },
      more: [
        {
          q: 'Rosalind cannot open any file in her Documents folder, and every file name now ends in `.crypt`. What do you do?',
          answer: 2,
          options: [
            ['Rename the files back to their old endings', 'A name change does not undo what was done to the contents.'],
            ['Reset OneDrive', 'That is not a fix for a sync problem either, and this is not a sync problem.'],
            ['Stop, and treat it as a security incident', 'Renamed files that will not open are a malware sign.'],
          ],
        },
        {
          q: 'Windows Update has failed for a week on one PC. Storage is fine and no restart is waiting. The PC also cannot open any antivirus maker’s website. What does that pattern suggest?',
          answer: 0,
          options: [
            ['Malware may be blocking updates and security sites', 'The ordinary causes are ruled out, and the blocking is selective.'],
            ['The PC needs more RAM', 'Memory does not block particular websites.'],
            ['The user’s password has expired', 'An expired password stops sign-in, not Windows Update.'],
          ],
        },
      ],
    },
    {
      title: 'What the Browser Shows', at: [9, 10, 11, 12, 13, 14, 15], after: { 15: 'certflow' },
      check: {
        q: 'Every secure website on one laptop shows a certificate warning. Other PCs are fine, and the laptop’s clock is right. What do you check next?',
        answer: 0,
        options: [
          ['The proxy setting', 'A proxy nobody approved can sit between the PC and every site.'],
          ['The print queue', 'Printing has nothing to do with certificates.'],
          ['The screen resolution', 'Display settings do not affect secure connections.'],
        ],
      },
      more: [
        {
          q: 'Cornelius’s searches go to a search site he never chose, in one browser only. A second browser on the same PC works normally. Where is the cause most likely?',
          answer: 1,
          options: [
            ['In the office’s DNS server', 'Then every browser and every PC would be affected.'],
            ['In that browser’s settings or extensions', 'Only that browser is affected.'],
            ['In the network cable', 'A cable cannot choose a search site.'],
          ],
        },
        {
          q: 'A user gets a certificate warning on the payroll site and asks whether she may click “Proceed anyway.” What do you tell her?',
          answer: 2,
          options: [
            ['“Yes, the warning is only cosmetic.”', 'The warning means the site’s identity could not be proven.'],
            ['“Yes, if you use a private window.”', 'A private window changes what is saved, not who you are talking to.'],
            ['“No. Never enter a password on a site with a certificate warning.”', 'Something may be reading the connection.'],
          ],
        },
      ],
    },
  ],
  7: [
    {
      title: 'The Whole Procedure, in Order', at: [0, 1, 2, 3, 4, 5, 6, 7], after: { 7: 'tenlines' },
      warm: {
        q: 'Searches are redirected in every browser on a PC, not in one. What does that point to?',
        answer: 1,
        options: [
          ['One bad extension', 'An extension lives in one browser.'],
          ['The PC’s network settings', 'Something changed below the browsers.'],
          ['A full cache', 'A cache slows a browser. It does not send it elsewhere.'],
        ],
      },
      check: {
        q: 'You have confirmed that a PC has malware. What is the next line of the procedure?',
        answer: 1,
        options: [
          ['Update the anti-malware software', 'That comes later, when the cleaning starts.'],
          ['Quarantine the system', 'Contain it before anything else.'],
          ['Educate the end user', 'That is the last line.'],
        ],
      },
      more: [
        {
          q: 'The scan is clean and the updates are done. Which line comes right before educating the user?',
          answer: 0,
          options: [
            ['Enable System Restore and create a restore point', 'The first known-clean point is made near the end.'],
            ['Disable System Restore', 'That was done early, before the cleaning.'],
            ['Quarantine the system', 'That was line 2.'],
          ],
        },
        {
          q: 'Why does “update anti-malware software” come before the scan?',
          answer: 2,
          options: [
            ['Updating removes the malware by itself', 'An update only teaches the tool what to look for.'],
            ['A scan cannot start without a restart', 'A scan needs no restart to begin.'],
            ['An out-of-date tool can miss newer malware', 'Fresh definitions come first.'],
          ],
        },
      ],
    },
    {
      title: 'Know and Contain: Lines 1 to 3', at: [8, 9, 10, 11], after: { 11: 'contain' },
      check: {
        q: 'Why are restore points deleted before the cleanup and not after?',
        answer: 0,
        options: [
          ['They may hold the malware, and restoring one would bring it back', 'That is why line 3 comes before the scan.'],
          ['They take up space the scan needs', 'A scan does not need that space.'],
          ['They make the scan slower', 'Speed is not the reason.'],
        ],
      },
      more: [
        {
          q: 'A user’s PC shows a ransom note. She offers to copy her files to a USB drive first, “so nothing is lost.” What do you say?',
          answer: 2,
          options: [
            ['“Yes, a backup is always step one.”', 'Not from an infected PC.'],
            ['“Yes, but only your documents.”', 'Any file from that PC can carry the problem with it.'],
            ['“No. A drive plugged into an infected PC can carry the malware out.”', 'Nothing is copied off a quarantined PC.'],
          ],
        },
        {
          q: 'A ransom note is on a user’s screen. To quarantine the PC, what do you ask her to do?',
          answer: 1,
          options: [
            ['Shut it down and put it in a drawer', 'Powering off loses what is in memory, which the SOC may need.'],
            ['Unplug the network cable, turn Wi-Fi off and leave it on', 'It is cut off, and the evidence is kept.'],
            ['Keep working, but stop opening email', 'The PC would still be on the network.'],
          ],
        },
      ],
    },
    {
      title: 'Clean: Lines 4 to 7', at: [12, 13, 14], after: { 14: 'scanladder' },
      check: {
        q: 'A Full scan finds a Trojan but cannot remove it, because the file is in use. Which technique comes next?',
        answer: 1,
        options: [
          ['Turn off real-time protection and delete the file by hand', 'Protection is never turned off, and hand deletion misses what else was changed.'],
          ['Scan from Safe Mode or a preinstallation environment', 'Malware is less likely to run in either one.'],
          ['Skip ahead to scheduling scans', 'The PC is not clean yet.'],
        ],
      },
      more: [
        {
          q: 'After two cleanups, the same malware is back within a day. Which line does the procedure point to?',
          answer: 0,
          options: [
            ['Reimage/reinstall', 'Cleaning has failed twice.'],
            ['Disable System Restore again', 'The restore points are already gone.'],
            ['Educate the end user and close', 'The PC is still infected.'],
          ],
        },
        {
          q: 'Why can an offline scan remove malware that a normal scan cannot?',
          answer: 2,
          options: [
            ['It uses a faster processor mode', 'Speed is not the difference.'],
            ['It skips the files that are in use', 'Skipping them would leave the malware behind.'],
            ['The installed Windows is not running, so the malware is not running either', 'Nothing is defending the file.'],
          ],
        },
      ],
    },
    {
      title: 'Protect and Teach: Lines 8 to 10', at: [15, 16, 17, 18], after: { 18: 'tenagain' },
      check: {
        q: 'A technician cleans a home PC, updates everything and leaves. A month later the owner tries System Restore to undo a bad driver, and there are no restore points. Which line was skipped?',
        answer: 2,
        options: [
          ['Quarantine infected system', 'That would not affect restore points later.'],
          ['Update anti-malware software', 'That affects the scan, not restore points.'],
          ['Enable System Restore and create a restore point', 'It was turned off for the cleanup and never turned back on.'],
        ],
      },
      more: [
        {
          q: 'Which customer note does line 10 best?',
          answer: 1,
          options: [
            ['“Your laptop is fixed. Please be more careful.”', 'It teaches nothing the user can do differently.'],
            ['“The download page was fake. Real updates come from Company Portal. If a page asks you to install something, close it and call us.”', 'It says what happened and what to do next time, with no blame.'],
            ['“You installed a Trojan. This is why we have policies.”', 'It blames the user and gives no next step.'],
          ],
        },
        {
          q: 'The scan is clean. Why run Windows Update and the app updates before you close the ticket?',
          answer: 0,
          options: [
            ['The weakness the malware used may still be there', 'Updates close it.'],
            ['Updates delete the restore points', 'That was done on purpose in line 3.'],
            ['A scan cannot run until updates finish', 'The scan has already run.'],
          ],
        },
      ],
    },
  ],
  8: [
    {
      title: 'The Whole List, Then Encryption and Passwords', at: [0, 1, 2, 3], after: { 3: 'strongest' },
      warm: {
        q: 'A user reports signs of malware, and Security Operations has assigned nothing yet. Which line of the removal procedure does Tier 1 at Northstar always do?',
        answer: 2,
        options: [
          ['Disable System Restore', 'That belongs to a cleanup the SOC assigns.'],
          ['Reimage or reinstall', 'A reimage is Desktop Support’s.'],
          ['Investigate and verify the symptoms', 'Know what it is, take it off the network, then hand it to the SOC.'],
        ],
      },
      check: {
        q: 'A laptop is stolen from a car while it is powered off. Which setting keeps the thief from reading its drive in another PC?',
        answer: 0,
        options: [
          ['Data-at-rest encryption', 'The drive’s contents are scrambled without the key.'],
          ['A screen saver lock', 'That protects a PC that is on and signed in.'],
          ['Password expiration', 'The thief does not need the password to move a drive.'],
        ],
      },
      more: [
        {
          q: 'Ezekiel uses one password for his work account and three online shops. One of the shops is breached. Which password consideration did he break?',
          answer: 1,
          options: [
            ['Length', 'Nothing says the password was short.'],
            ['Uniqueness', 'One stolen password now opens his work account too.'],
            ['Character types', 'The mix of characters is not the problem.'],
          ],
        },
        {
          q: 'Someone starts a stolen PC from a USB drive to get around the Windows sign-in. Which setting would have stopped that?',
          answer: 2,
          options: [
            ['A longer Windows password', 'Windows never asked for it.'],
            ['Disabling the Guest account', 'That account lives inside Windows, which was skipped.'],
            ['A firmware password, with starting from USB blocked', 'The PC would not start from the drive.'],
          ],
        },
      ],
    },
    {
      title: 'Accounts', at: [4, 5, 6], swap: { 5: 'accountfind' },
      check: {
        q: 'A temp worker’s contract ends on Friday. What should have been set on the account the day it was made?',
        answer: 1,
        options: [
          ['A firmware password', 'That protects a PC, not an account.'],
          ['An account expiration date', 'The account then stops by itself.'],
          ['AutoRun', 'That is about drives, not accounts.'],
        ],
      },
      more: [
        {
          q: 'On a shared PC, you find the Guest account turned on. Why does that matter?',
          answer: 0,
          options: [
            ['Anyone can sign in without a password of their own, and nothing shows who it was', 'No account, no record.'],
            ['Guest accounts use more memory', 'Memory is not the concern.'],
            ['Guest accounts stop Windows Update', 'Updates do not depend on it.'],
          ],
        },
        {
          q: 'An attacker tries hundreds of passwords against one account during the working day. Which setting stops that after a few tries?',
          answer: 2,
          options: [
            ['Restrict log-in times', 'The attempts come during allowed hours.'],
            ['Data-at-rest encryption', 'That protects a stored drive.'],
            ['Failed attempts lockout', 'The account locks after a set number of wrong passwords.'],
          ],
        },
      ],
    },
    {
      title: 'People, and the PC Itself', at: [7, 8, 9, 10], after: { 10: 'habitsort' },
      check: {
        q: 'A visitor hands a receptionist a USB drive “with my presentation.” On her PC, the drive’s contents open by themselves. Which hardening setting was missed?',
        answer: 0,
        options: [
          ['Disable AutoRun', 'Nothing should open by itself when a drive is plugged in.'],
          ['Password expiration', 'A password’s age has nothing to do with drives.'],
          ['Restrict log-in times', 'She was signed in during her normal hours.'],
        ],
      },
      more: [
        {
          q: 'Henrietta keeps her passwords on a sticky note under her keyboard, because she has “too many to remember.” What do you offer?',
          answer: 1,
          options: [
            ['One short password for everything', 'That breaks uniqueness and length together.'],
            ['The company’s password manager', 'It remembers them for her, in an encrypted vault.'],
            ['A text file on her desktop', 'Anyone who reaches the PC can read it.'],
          ],
        },
        {
          q: 'Why does the exam list “disable unused services” as hardening?',
          answer: 2,
          options: [
            ['Services make the screen lock slower', 'They do not affect the lock.'],
            ['Unused services delete restore points', 'They do not touch restore points.'],
            ['Every running service is one more way in', 'Fewer running services, fewer targets.'],
          ],
        },
      ],
    },
  ],
  9: [
    {
      title: 'Getting, Updating and Extending a Browser', at: [0, 1, 2, 3, 4, 5, 6, 7], after: { 7: 'realfile' },
      warm: {
        q: 'A PC must ask for the password again after five idle minutes. Which hardening setting is that?',
        answer: 1,
        options: [
          ['Account expiration', 'That ends an account on a date.'],
          ['Timeout/screen lock', 'The PC locks itself when it sits idle.'],
          ['Failed attempts lockout', 'That reacts to wrong passwords, not idle time.'],
        ],
      },
      check: {
        q: 'A pop-up says “Your browser is out of date. Click to update.” What is the trusted way to update a browser?',
        answer: 1,
        options: [
          ['The pop-up’s button', 'A web page does not update a browser.'],
          ['The browser’s own About page, or the company’s software store', 'Updates come from the maker or the company.'],
          ['A download site that lists a newer version number', 'A version number proves nothing about the file.'],
        ],
      },
      more: [
        {
          q: 'The hash you work out for a downloaded installer does not match the hash on the maker’s site. What does that mean?',
          answer: 0,
          options: [
            ['The file is not the one the maker published, so don’t run it', 'It was changed or swapped.'],
            ['The file is a newer version, so it is safer', 'A different file is not a safer file.'],
            ['The download needs more disk space', 'Space does not change a hash.'],
          ],
        },
        {
          q: 'One of four extensions seems to slow a browser, and all four are approved. What is the least destructive test?',
          answer: 2,
          options: [
            ['Remove all four', 'That loses the three that are fine.'],
            ['Reinstall Windows', 'Far too heavy for a browser problem.'],
            ['Disable them one at a time and test', 'Each can be switched back on.'],
          ],
        },
      ],
    },
    {
      title: 'Settings That Protect', at: [8, 9, 10, 11, 12], swap: { 9: 'whereclick', 10: 'shown', 11: 'shown' },
      check: {
        q: 'A user believes a private window hides her web activity from the company network. Is she right?',
        answer: 1,
        options: [
          ['Yes, it encrypts everything she does', 'It changes what the browser saves, not what the network sees.'],
          ['No. It only stops the browser from saving history and cookies on that PC', 'The network and the websites still see the traffic.'],
          ['Yes, but only on Wi-Fi', 'The kind of connection makes no difference.'],
        ],
      },
      more: [
        {
          q: 'An internal site was updated this morning. One user still sees yesterday’s layout, and everyone else sees the new one. What do you clear?',
          answer: 0,
          options: [
            ['The cache', 'Her browser is showing its stored copy.'],
            ['The saved passwords', 'Passwords do not decide a page’s layout.'],
            ['The pop-up blocker’s allowed list', 'Pop-ups are not involved.'],
          ],
        },
        {
          q: 'Which setting keeps site-name lookups from being read or changed between the PC and the DNS service?',
          answer: 2,
          options: [
            ['The pop-up blocker', 'It stops extra windows.'],
            ['Clearing browsing data', 'That removes what is stored on the PC.'],
            ['Secure DNS', 'The lookups travel encrypted.'],
          ],
        },
      ],
    },
    {
      title: 'Sync: Your Data Follows Your Sign-In', at: [13, 14, 15, 16, 17, 18, 19], after: { 19: 'syncsort' },
      check: {
        q: 'A user deletes a folder from OneDrive on her laptop by mistake. What happens on her other devices?',
        answer: 1,
        options: [
          ['It stays there, because the cloud keeps everything', 'Sync copies every change.'],
          ['The folder is removed there too', 'A deletion is a change, and changes travel. The OneDrive recycle bin can bring it back.'],
          ['It moves to the laptop’s Downloads folder', 'Deleting does not move a folder there.'],
        ],
      },
      more: [
        {
          q: 'Lucius signs in to the browser on a conference-room PC “just to get my bookmarks.” What is the risk?',
          answer: 0,
          options: [
            ['His saved passwords and history sync onto a PC everyone uses', 'Sync follows the account to that PC.'],
            ['The PC’s clock will change', 'Signing in to a browser does not set the clock.'],
            ['The room loses its Wi-Fi', 'A browser sign-in does not affect the network.'],
          ],
        },
        {
          q: 'A manager says, “We don’t need backups. Everything is in OneDrive.” What is the flaw?',
          answer: 2,
          options: [
            ['OneDrive files cannot be opened offline', 'They can, when they are kept on the device.'],
            ['Sync works only on phones', 'It works on PCs too.'],
            ['Sync keeps one current copy everywhere, so a mistake or an attack is copied everywhere too', 'Only a separate, older copy is a backup.'],
          ],
        },
      ],
    },
    {
      title: 'Passwords and Secure Sites', at: [20, 21, 22, 23, 24, 25], after: { 25: 'certificate' },
      check: {
        q: 'A link in an email claims to open Northstar’s payroll site. The page’s certificate is valid, and it was issued to `northstar-payroll-login.example`. What does the valid certificate prove?',
        answer: 2,
        options: [
          ['That the site belongs to Northstar', 'A certificate proves the address, not the owner you hoped for.'],
          ['That the link is safe to use', 'A valid certificate does not make a site honest.'],
          ['Only that the connection to that address is encrypted', 'The address is not Northstar’s.'],
        ],
      },
      more: [
        {
          q: 'Which of these makes a certificate not valid?',
          answer: 0,
          options: [
            ['Its “valid to” date was last month', 'It has expired.'],
            ['The site uses many pictures', 'Pictures have nothing to do with a certificate.'],
            ['The page loads slowly', 'Speed has nothing to do with a certificate.'],
          ],
        },
        {
          q: 'On a shared training-room PC, the browser asks a user, “Save password?” What is the right answer there?',
          answer: 2,
          options: [
            ['Yes, to save time tomorrow', 'The next person at that PC would have it too.'],
            ['Yes, if the password is long', 'Length does not matter once it is saved for everyone.'],
            ['Never, on a shared PC', 'A saved password is there for whoever sits down next.'],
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
  // A block another part already drew (Reading 9's three tables).
  shown() { return ''; },
  // Lesson 6.4: each cell opens on a click.
  runsmatrix() {
    const k = its07Kit();
    const columns = ['64-bit Windows', '32-bit Windows'];
    const rows = [
      ['A 64-bit app', ['Runs', 'Does not run. It needs a 64-bit processor and Windows']],
      ['A 32-bit app', ['Runs', 'Runs']],
    ];
    const open = k.seen('runs');
    return `<div class="hdl-part"><p class="hdl-part-label">Will it run? Open each box.</p>
      <div class="its10-table-wrap" tabindex="0" role="region" aria-label="Will it run?"><table class="its10-table"><thead><tr><th scope="col">App</th>${columns.map((name) => `<th scope="col">${name}</th>`).join('')}</tr></thead>
      <tbody>${rows.map(([app, cells], r) => `<tr><th scope="row">${app}</th>${cells.map((cell, c) => {
    const id = `${r}-${c}`;
    const shown = open.includes(id);
    return `<td>${k.button('add', 'runs', id, shown, 'hdl-find', shown ? k.text(cell) : `Show<span class="its07-sr"> ${app} on ${columns[c]}</span>`, 'aria-expanded')}</td>`;
  }).join('')}</tr>`).join('')}</tbody></table></div>
      <p class="hdl-count" data-live="runs" aria-live="polite">${open.length} of 4 boxes opened</p></div>`;
  },
  graphicssort() {
    const lines = [
      ['Email and spreadsheets', 'Integrated Is Fine', 'Office apps need very little graphics power.'],
      ['Rendering a 3D model of a new package', 'Needs Dedicated', '3D work needs a graphics card with its own memory.'],
      ['Video calls', 'Integrated Is Fine', 'Built-in graphics handle video calls.'],
      ['Editing 4K video', 'Needs Dedicated', 'Video editing needs VRAM.'],
    ];
    return its07Kit().sorter('graphics', 'Try it: integrated is fine, or needs dedicated?', lines, [['Integrated Is Fine', 'Integrated Is Fine'], ['Needs Dedicated', 'Needs Dedicated']]);
  },
  impacts() {
    return its07Kit().pickLines('impacts', 'Which impact is it?', [
      ['The app keeps a 60 GB cache on a 256 GB laptop.', ['Network', 'Device', 'Business'], 'Device', ''],
      ['Forty PCs will each download 5 GB at 9:00 AM.', ['Device', 'Operation', 'Network'], 'Network', ''],
      ['The license is per person, and the team has twelve people.', ['Business', 'Device', 'Network'], 'Business', ''],
      ['The app’s reminders would cover the dock’s scanning screen.', ['Business', 'Operation', 'Network'], 'Operation', ''],
    ]);
  },
  namemalware() {
    return its07Kit().pickLines('namemalware', 'Name the malware.', [
      ['It came inside a free game the user chose to install.', ['Virus', 'Trojan', 'Rootkit'], 'Trojan', ''],
      ['It hides its own processes from Task Manager.', ['Virus', 'Trojan', 'Rootkit'], 'Rootkit', ''],
      ['It spreads when coworkers open the infected spreadsheet.', ['Virus', 'Fileless', 'Boot sector virus'], 'Virus', ''],
      ['It runs from memory and writes no file.', ['Boot sector virus', 'Fileless', 'Trojan'], 'Fileless', ''],
    ]);
  },
  namekind() {
    const lines = [
      ['A search toolbar that came with a free font pack', 'PUP', 'Unwanted, but not an attack.'],
      ['Every document now ends in .locked, and a note asks for payment', 'Ransomware', 'It encrypts files and demands money.'],
      ['The fans roar and the processor sits at 95% with nothing open', 'Cryptominer', 'Someone else is using the PC’s power.'],
      ['A banking password was stolen, though the user told nobody', 'Keylogger', 'It recorded what she typed.'],
    ];
    return its07Kit().sorter('namekind', 'Try it: name the malware.', lines, ['Keylogger', 'Ransomware', 'Cryptominer', 'PUP'].map((name) => [name, name]));
  },
  edrsort() {
    const lines = [
      ['An agent on each laptop that lets analysts isolate it', 'EDR', 'It lives on the endpoint.'],
      ['An outside team watches our endpoints around the clock', 'MDR', 'The M is the people who manage it.'],
      ['One screen that ties email, sign-ins and laptops together', 'XDR', 'It extends past endpoints.'],
    ];
    return its07Kit().sorter('edr', 'Try it: EDR, MDR or XDR?', lines, ['EDR', 'MDR', 'XDR'].map((name) => [name, name]));
  },
  whichmethod() {
    return its07Kit().pickLines('method', 'Which method?', [
      ['The malware defends itself whenever Windows is running.', ['Software firewall', 'Recovery console', 'Antiphishing training'], 'Recovery console', ''],
      ['Staff keep clicking links in fake delivery emails.', ['OS reinstallation', 'Recovery console', 'Antiphishing training'], 'Antiphishing training', ''],
      ['A rootkit is confirmed on a laptop.', ['OS reinstallation', 'Email security gateway', 'User education'], 'OS reinstallation', ''],
    ]);
  },
  causesort() {
    const lines = [
      ['Windows Update fails, and the drive has 1 GB free', 'Check the Ordinary Cause', 'A full drive stops updates.'],
      ['Hundreds of files now end in .locked, and a note asks for payment', 'Stop and Escalate', 'Those are ransomware signs.'],
      ['One spreadsheet is missing after a folder was reorganized', 'Check the Ordinary Cause', 'It was probably moved.'],
      ['Windows Security is off, and its switch is grayed out', 'Stop and Escalate', 'Security tools switched off is a malware sign.'],
    ];
    return its07Kit().sorter('cause', 'Try it: check the ordinary cause, or stop and escalate?', lines, ['Check the Ordinary Cause', 'Stop and Escalate'].map((name) => [name, name]));
  },
  certflow() {
    return its07Kit().verifyFlow('A certificate warning: where do you look?', [
      { title: 'Is it one site, or every secure site?', text: '**One:** Check the address for a typing mistake. If it is right, the site’s owner has a certificate problem. Report it, and don’t click through.' },
      { title: 'Every site: are the PC’s date and time right?', text: '**No:** Fix the clock (Lesson 5.5), then try again.' },
      { title: 'Yes: is a manual proxy set that nobody approved?', text: '**Yes:** Stop. Change nothing, and escalate to Security Operations.', tone: 'stop' },
    ]);
  },
  // Lesson 6.7: the ten lines are the reading's own list (block 2).
  tenlines(blocks) {
    return its07Kit().order('tenlines', 'Try it: put the ten lines in order.', blocks[2].ol);
  },
  tenagain(blocks) {
    return its07Kit().order('tenagain', 'Try it: put all ten lines in order again.', blocks[2].ol,
      { after: ['Know', 'Contain', 'Contain', 'Clean', 'Clean', 'Clean', 'Clean', 'Protect', 'Protect', 'Teach'] });
  },
  // Steps show one at a time, in order.
  contain() {
    const k = its07Kit();
    const steps = ['Ask what happened', 'Ask what the note says, and change nothing', 'Network cable out and Wi-Fi off', 'Leave the PC on', 'USB drive out and set aside', '“Now tell Security Operations what you saw.”'];
    const shown = Math.min(steps.length, Math.max(1, Number(k.ui('contain', '1')) || 1));
    return `<div class="hdl-part"><p class="hdl-part-label">Try it: a ransom note is on the screen. Contain it.</p>
      <ol class="hdl-lines">${steps.slice(0, shown).map((step) => `<li>${k.text(step)}</li>`).join('')}</ol>
      <p class="hdl-count" data-live="contain" aria-live="polite">${shown} of ${steps.length} steps</p>
      ${shown < steps.length ? `<button type="button" class="hdl-continue" data-hdl-set="contain" data-value="${shown + 1}" data-k="contain-next">Show Step ${shown + 1}</button>` : ''}</div>`;
  },
  scanladder() {
    return its07Kit().verifyFlow('Scan and removal: lightest first.', [
      { title: 'Full scan in Windows', text: '**Move to this when:** always first.' },
      { title: 'Scan in Safe Mode', text: '**Move to this when:** the file is in use and cannot be removed.' },
      { title: 'Offline scan from a preinstallation environment', text: '**Move to this when:** it still cannot be removed, or it hides.' },
      { title: 'Reimage', text: '**Move to this when:** cleaning failed, it came back, or the SOC says so.' },
    ]);
  },
  strongest() {
    return its07Kit().pickLines('strongest', 'Try it: pick one.', [
      ['Which is strongest?', ['`Summer2026!`', '`plum-harbor-kettle-vast`', '`P@ssw0rd`'], '`plum-harbor-kettle-vast`', 'Length beats tricks. The other two are short and follow patterns attackers try first.'],
      ['Which one breaks uniqueness?', ['A 20-character work password', 'Changing a password after a breach notice', 'Using a shopping-site password for a work account'], 'Using a shopping-site password for a work account', 'The same password on two accounts.'],
    ]);
  },
  accountfind(blocks) {
    return its07Kit().rowFinder(blocks, [5], 'accountfind', 'Which setting answers this?', [
      ['A contractor’s access must end on March 31', 'Apply account expiration dates'],
      ['Nobody should sign in to the warehouse PCs at 3:00 AM', 'Restrict log-in times'],
      ['A PC left alone must ask for the password after five minutes', 'Use timeout/screen lock'],
      ['Someone is guessing one account’s password again and again', 'Use failed attempts lockout'],
    ]);
  },
  habitsort() {
    const lines = [
      ['Pressing Windows key + L before a coffee break', 'User Habit', 'The user does it every time.'],
      ['AutoPlay turned off', 'PC Setting', 'It is set once on the PC.'],
      ['Using the cable lock at a hot desk', 'User Habit', 'Only the user can do it.'],
      ['A service nobody needs set to Disabled', 'PC Setting', 'It is set once on the PC.'],
    ];
    return its07Kit().sorter('habit', 'Try it: a user habit, or a PC setting?', lines, ['User Habit', 'PC Setting'].map((name) => [name, name]));
  },
  realfile() {
    return its07Kit().pickLines('realfile', 'Try it: which file is the real installer?', [
      ['The maker’s published hash is shown: `A1F4 … 9C2E`.', ['File 1: `A1F4 … 9C2E`', 'File 2: `A1F4 … 9C2F`', 'File 3: `B7D0 … 9C2E`'], 'File 1: `A1F4 … 9C2E`', 'Every character matches. One different character means a different file.'],
    ]);
  },
  // Reading 9, page 2: the three tables, with one finder under them.
  whereclick(blocks) {
    return its07Kit().rowFinder(blocks, [9, 10, 11], 'whereclick', 'Where do you click?', [
      ['The intranet page looks broken since yesterday’s change', 'Clearing cache'],
      ['A shared PC is going to a new person', 'Clearing browsing data'],
      ['A bank’s site says: allow pop-ups to see your statement', 'Pop-up blocker'],
      ['Test a sign-in page with none of your saved cookies', 'Private-browsing mode'],
    ]);
  },
  syncsort() {
    const lines = [
      ['The same file on a laptop and a phone', 'Sync Does This', 'One current copy, everywhere.'],
      ['A copy from last month, kept apart from the original', 'Only a Backup Does This', 'A backup keeps older copies somewhere separate.'],
      ['A bookmark added on one work PC shows up on another', 'Sync Does This', 'It follows the account.'],
      ['Getting files back after every synced copy was encrypted', 'Only a Backup Does This', 'Sync copied the damage to every device.'],
    ];
    return its07Kit().sorter('syncbackup', 'Try it: does sync do this, or only a backup?', lines, ['Sync Does This', 'Only a Backup Does This'].map((name) => [name, name]));
  },
  certificate() {
    return its07Kit().explorer('certificate', {
      caption: 'A sample certificate for the intranet', head: ['Line', 'What to check'], rows: [
        ['Issued to', 'intranet.northstar.example. It matches the address bar.'],
        ['Issued by', 'An authority the browser trusts. A certificate a site issued to itself gets a warning.'],
        ['Valid to', 'A date in the future. A past date means expired.'],
      ],
    }, 'Click a line to see what to check.', 'lines');
  },
};
