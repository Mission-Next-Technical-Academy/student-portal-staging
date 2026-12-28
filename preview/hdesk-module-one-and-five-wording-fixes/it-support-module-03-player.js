/* Module 5 (key its-03): the Learn It player's data for Lessons 5.1 to 5.10
 * (Lessons 5.1 to 5.3: 2026-12-16; Lessons 5.4 to 5.10: 2026-12-27).
 *
 * The shared engine (it-support-learn-engine.js) draws the player: one page
 * at a time, each ending in one to three ungraded questions. Reading text is
 * never copied here: a page lists the positions of its blocks within its
 * reading (the blocks after that reading's "Reading N" heading in
 * ITS03_LESSONS). An h5 block named by `h` is the page's title. `parts` adds
 * Module 5's own interactive parts below: `swap` replaces a block, `after`
 * follows one. They draw with the engine's shared parts (its03Kit).
 *
 * Practice first (2026-12-27): questions and parts may use the skills the
 * graded lab tests, but never its own case.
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
  4: [
    {
      title: 'What Runs on What', at: [0, 1, 2, 3, 4, 5], parts: ['workMobile'],
      check: {
        q: 'A school district wants low-cost laptops that mostly run web apps and are simple to manage. Which OS fits best?',
        answer: 0,
        options: [
          ['ChromeOS', 'It is built for web and cloud apps on low-cost Chromebooks.'],
          ['macOS', 'It runs only on Apple’s Mac computers, which cost more.'],
          ['iOS', 'It is a phone system, not a laptop system.'],
        ],
      },
      more: [
        {
          q: 'A user asks you to install macOS on a Dell laptop. What do you tell them?',
          answer: 1,
          options: [
            ['“Sure, after a clean install.”', 'A clean install does not change which hardware an OS supports.'],
            ['“macOS runs only on Apple hardware.”', 'Apple’s systems run only on Apple devices.'],
            ['“Only with the Pro edition.”', 'Editions belong to Windows, not to this question.'],
          ],
        },
      ],
    },
    {
      title: 'File Systems', at: [6, 7, 8, 9, 10, 11], parts: ['driveMatrix'],
      check: {
        q: 'Lena copies a 6 GB video to a USB drive, and Windows says the file is too large. The drive has 50 GB free. What is the most likely cause?',
        answer: 0,
        options: [
          ['The drive is formatted FAT32', 'FAT32 cannot hold a single file over 4 GB.'],
          ['The drive is formatted NTFS', 'NTFS handles very large files.'],
          ['The drive is failing', 'A failing drive shows read errors, not a size message.'],
        ],
      },
      more: [
        {
          q: 'A photographer moves one external drive between a Windows PC and a MacBook and must save files from both. Which file system fits?',
          answer: 2,
          options: [
            ['NTFS', 'One of those two computers could open the files but not save to the drive.'],
            ['APFS', 'One of those two computers could not read the drive at all.'],
            ['exFAT', 'Both systems can read it and write to it.'],
          ],
        },
        {
          q: 'Which file system is the usual default on a Linux PC?',
          answer: 1,
          options: [
            ['ReFS', 'That one is Microsoft’s, for large Windows storage.'],
            ['ext4', 'It is the usual Linux default.'],
            ['APFS', 'That one is Apple’s.'],
          ],
        },
      ],
    },
    {
      title: 'Windows Editions', at: [12, 13, 14, 15, 16], swap: { 13: 'editions' },
      check: {
        q: 'Marcus bought a laptop at a store, and joining it to Northstar’s domain fails. Which edition is most likely installed?',
        answer: 0,
        options: [
          ['Home', 'It cannot join a domain.'],
          ['Pro', 'That edition can join a domain.'],
          ['Enterprise', 'That edition can join a domain.'],
        ],
      },
      more: [
        {
          q: 'A technician types `gpedit.msc` and Windows cannot find it. What does that tell you?',
          answer: 2,
          options: [
            ['The PC needs more RAM', 'Memory has nothing to do with which tools are installed.'],
            ['The PC is an N version', 'N versions lack media apps, not admin tools.'],
            ['The PC runs Home edition', 'That edition does not include Group Policy Editor.'],
          ],
        },
        {
          q: 'An engineering workstation has 4 TB of RAM installed. Which of these editions can use all of it?',
          answer: 1,
          options: [
            ['Pro', 'Its limit is lower than 4 TB.'],
            ['Pro for Workstations', 'It can use up to 6 TB.'],
            ['Home', 'Its limit is far lower than 4 TB.'],
          ],
        },
      ],
    },
    {
      title: 'Life Cycle and Upgrades', at: [17, 18, 19, 20, 21, 22, 23, 24, 25, 26], parts: ['upgradePath'],
      check: {
        q: 'A user wants Windows 11 and must keep her installed apps and files. Her PC meets the requirements. Which path fits?',
        answer: 0,
        options: [
          ['In-place upgrade', 'It keeps apps, files and settings.'],
          ['Clean install', 'That path erases the drive first.'],
          ['Format the drive as exFAT', 'Formatting erases the drive and installs nothing.'],
        ],
      },
      more: [
        {
          q: 'Windows 11 setup refuses to run on a five-year-old desktop. Which pair do you check first?',
          answer: 2,
          options: [
            ['The sound card and the speakers', 'Setup does not check audio hardware.'],
            ['The edition and the N version', 'Neither one blocks the Windows 11 installer.'],
            ['TPM 2.0 and UEFI with Secure Boot', 'Windows 11 requires both.'],
          ],
        },
        {
          q: 'What changes on the day an OS version reaches end of life?',
          answer: 1,
          options: [
            ['The PC stops starting', 'The system keeps running after that date.'],
            ['Security fixes stop', 'New weaknesses stay open from then on.'],
            ['All files are deleted', 'Nothing on the drive is touched.'],
          ],
        },
      ],
    },
  ],
  5: [
    {
      title: 'Five More Windows Symptoms', at: [0, 1, 2, 3, 4, 5, 6, 7], swap: { 1: 'symptoms' },
      warm: {
        q: 'A Mac user plugs in a drive from a Windows PC. She can open the files but cannot save changes. Which file system is the drive most likely using?',
        answer: 0,
        options: [
          ['NTFS', 'A Mac can read it but cannot write to it.'],
          ['exFAT', 'A Mac can save to that one.'],
          ['FAT32', 'A Mac can save to that one.'],
        ],
      },
      check: {
        q: 'Every afternoon Tomas sees “Your computer is low on memory.” Where do you look first?',
        answer: 0,
        options: [
          ['Task Manager, sorted by Memory', 'It shows which process is using the most.'],
          ['Device Manager', 'It lists hardware and drivers, not memory use.'],
          ['File Explorer Options', 'Those control how folders are shown.'],
        ],
      },
      more: [
        {
          q: 'Priyanka’s clock is eight minutes slow, and Sync now reports that it failed. What do you check next?',
          answer: 1,
          options: [
            ['The display driver', 'A driver for the screen doesn’t keep the time.'],
            ['The Windows Time service', 'Syncing depends on that service running.'],
            ['The Recycle Bin', 'Deleted files don’t affect the clock.'],
          ],
        },
        {
          q: 'A service’s Startup type is Disabled, and its Start button is grayed out. What must change first?',
          answer: 2,
          options: [
            ['The user’s password', 'This service doesn’t depend on who is signed in.'],
            ['The screen resolution', 'Display settings don’t control services.'],
            ['The Startup type', 'A disabled service cannot start until that setting changes.'],
          ],
        },
      ],
    },
    {
      title: 'Drive Trouble You Can See and Hear', at: [8, 9, 10, 11, 12, 13, 14, 15], parts: ['hddSort'],
      check: {
        q: 'A server in the closet is beeping, and one drive bay shows an amber light. Files still open normally. What is happening?',
        answer: 1,
        options: [
          ['The server is installing updates', 'Updates don’t sound an alarm or change a bay light.'],
          ['A drive failed and the array is running degraded', 'The alarm and the light mark the failed drive.'],
          ['The power is about to go out', 'Nothing here points at power.'],
        ],
      },
      more: [
        {
          q: 'A new second SSD shows in the firmware setup but not in File Explorer. Which tool do you open?',
          answer: 0,
          options: [
            ['Disk Management', 'It shows drives that are offline, not initialized or without a letter.'],
            ['Task Scheduler', 'It runs jobs on a timetable.'],
            ['Sound', 'It sets speakers and microphones.'],
          ],
        },
        {
          q: 'What does low IOPS tell you?',
          answer: 2,
          options: [
            ['The network is slow', 'IOPS measures something inside the PC, not the network.'],
            ['The screen is failing', 'IOPS has nothing to do with the display.'],
            ['Storage is the bottleneck', 'It counts the reads and writes the drive handles each second.'],
          ],
        },
      ],
    },
  ],
  6: [
    {
      title: 'Task Manager, Tab by Tab', at: [0, 1, 2, 3], swap: { 1: 'tabs' },
      warm: {
        q: 'A user’s clock is ten minutes slow. Besides showing the wrong time, what trouble can that cause?',
        answer: 0,
        options: [
          ['Sign-in failures and certificate warnings', 'Servers reject a PC whose clock is too far off.'],
          ['A full hard drive', 'The clock does not use disk space.'],
          ['A blue screen at start-up', 'A slow clock does not crash Windows.'],
        ],
      },
      check: {
        q: 'On a shared front-desk PC, memory is nearly full, but the person at the keyboard has only one app open. Which tab do you check?',
        answer: 0,
        options: [
          ['Users', 'It shows each signed-in person’s session and what it is using.'],
          ['Startup apps', 'That tab lists what launches at sign-in, not who is signed in.'],
          ['Services', 'That tab lists background services, not people.'],
        ],
      },
      more: [
        {
          q: 'You are about to end a frozen app in Processes. What do you tell the user first?',
          answer: 1,
          options: [
            ['Their password will be reset', 'Ending an app has no effect on the account.'],
            ['Unsaved work in that app will be lost', 'Ending a process closes it without saving.'],
            ['The PC must be reimaged', 'Closing one app changes nothing else.'],
          ],
        },
      ],
    },
    {
      title: 'MMC and Its Snap-Ins', at: [4, 5, 6, 7, 8, 9, 10], swap: { 6: 'snapins', 7: 'shown' },
      check: {
        q: 'A report that should build itself every night did not appear this morning. Which snap-in shows whether the job ran?',
        answer: 1,
        options: [
          ['`certmgr.msc`', 'That one stores certificates.'],
          ['`taskschd.msc`', 'It shows each task’s status and Last Run Result.'],
          ['`diskmgmt.msc`', 'That one manages drives and partitions.'],
        ],
      },
      more: [
        {
          q: 'A task’s Last Run Result is `0x0`. What does that mean?',
          answer: 0,
          options: [
            ['It finished without an error', 'Zero is the success code.'],
            ['It has never run', 'A task that has not run yet shows a different code.'],
            ['It is disabled', 'Disabled is a status, not a run result.'],
          ],
        },
        {
          q: 'You need to see whether a laptop has any accounts that exist only on that laptop. Which snap-in do you open?',
          answer: 2,
          options: [
            ['`perfmon.msc`', 'That one records performance over time.'],
            ['`devmgmt.msc`', 'That one lists hardware.'],
            ['`lusrmgr.msc`', 'It lists the PC’s local accounts and groups.'],
          ],
        },
      ],
    },
    {
      title: 'Six More Tools', at: [11, 12, 13, 14, 15, 16], parts: ['showOrChange'],
      check: {
        q: 'Since a technician worked on it yesterday, Dana’s PC starts in Safe Mode every time. Which tool most likely holds the cause?',
        answer: 0,
        options: [
          ['System Configuration', 'Its Boot tab has a Safe boot box that stays on until cleared.'],
          ['Disk Cleanup', 'Removing temporary files doesn’t change how Windows starts.'],
          ['Certificate Manager', 'Certificates don’t choose the startup mode.'],
        ],
      },
      more: [
        {
          q: 'A file can’t be deleted because “it is open in another program,” and you can’t tell which program. Which tool finds it?',
          answer: 2,
          options: [
            ['Disk Defragment', 'It rearranges file pieces on an HDD.'],
            ['System Information', 'It summarizes the PC. It doesn’t track open files.'],
            ['Resource Monitor', 'It shows which process is holding a file open.'],
          ],
        },
        {
          q: 'A KB article tells you to change one registry value. What do you do first?',
          answer: 1,
          options: [
            ['Defragment the drive', 'That has nothing to do with the registry.'],
            ['Export the key', 'The export is your way back if the change goes wrong.'],
            ['Turn on Safe boot', 'That changes how Windows starts and protects nothing.'],
          ],
        },
      ],
    },
  ],
  7: [
    {
      title: 'Control Panel: The Twelve Applets', at: [0, 1, 2, 3, 4, 5, 6, 7], swap: { 2: 'applets', 3: 'shown', 4: 'shown', 5: 'shown' },
      warm: {
        q: 'Which Task Manager tab shows what launches by itself at sign-in?',
        answer: 0,
        options: [
          ['Startup apps', 'It lists each entry with its publisher and startup impact.'],
          ['Users', 'That tab shows who is signed in.'],
          ['Performance', 'That tab shows live graphs.'],
        ],
      },
      check: {
        q: 'On video calls, people can’t hear Keisha, but she hears them fine. Which applet and tab do you open?',
        answer: 1,
        options: [
          ['Sound › Playback', 'That tab chooses where sound comes out, and she hears fine.'],
          ['Sound › Recording', 'That tab chooses the default microphone.'],
          ['Mail › Profiles', 'That applet manages Outlook’s profiles.'],
        ],
      },
      more: [
        {
          q: 'Windows Search finds nothing in a folder that clearly holds matching files. Which applet helps?',
          answer: 0,
          options: [
            ['Indexing Options', 'You can add the folder or rebuild the index there.'],
            ['Internet Options', 'That applet holds web and proxy settings.'],
            ['Windows Defender Firewall', 'That applet controls network traffic, not search.'],
          ],
        },
        {
          q: 'One PC must use the company’s proxy server. Where is that set in Control Panel?',
          answer: 2,
          options: [
            ['Network and Sharing Center › Change adapter settings', 'Adapter settings hold IP addresses, not the proxy.'],
            ['System › Remote settings', 'Those control remote connections to the PC.'],
            ['Internet Options › Connections › LAN settings', 'The proxy server is entered there.'],
          ],
        },
      ],
    },
    {
      title: 'File Explorer Options', at: [8, 9, 10, 11], parts: ['extensions'],
      check: {
        q: 'A KB article tells you to open a user’s `AppData` folder, but you can’t see it in her profile folder. What do you change?',
        answer: 0,
        options: [
          ['Show hidden files, folders and drives', '`AppData` is a hidden folder.'],
          ['Single-click to open', 'That changes how items open, not which items appear.'],
          ['Clear File Explorer history', 'That removes the recent list only.'],
        ],
      },
      more: [
        {
          q: 'Why do help desks show file extensions on company PCs?',
          answer: 2,
          options: [
            ['Files open faster', 'The setting has no effect on speed.'],
            ['Files take less space', 'The setting changes the display only.'],
            ['A program can’t pose as a document', 'The real ending of every file is visible.'],
          ],
        },
      ],
    },
    {
      title: 'Power Options', at: [12, 13, 14, 15], parts: ['powerPicker'],
      check: {
        q: 'A barcode scanner stops responding whenever it sits unused for a few minutes, until it is unplugged and plugged back in. Which setting do you check?',
        answer: 1,
        options: [
          ['Fast startup', 'That setting acts at shut down, not while the PC is running.'],
          ['USB selective suspend', 'It cuts power to idle USB devices.'],
          ['Hide extensions', 'That is a File Explorer display setting.'],
        ],
      },
      more: [
        {
          q: 'Which state keeps open work safe with no battery power at all?',
          answer: 0,
          options: [
            ['Hibernate', 'The work is written to the drive before power-off.'],
            ['Sleep', 'That state keeps work in memory, which needs power.'],
            ['Modern Standby', 'That state also keeps drawing power.'],
          ],
        },
        {
          q: 'A user says, “I shut it down every night,” but the PC’s uptime is 19 days. What explains it?',
          answer: 2,
          options: [
            ['The clock has drifted', 'A wrong clock doesn’t stretch uptime to weeks.'],
            ['The lid action is set to Do nothing', 'That affects closing the lid, not Shut down.'],
            ['Fast startup is on', 'With it, Shut down doesn’t fully restart Windows.'],
          ],
        },
      ],
    },
    {
      title: 'The Settings App', at: [16, 17, 18, 19, 20, 21, 22], swap: { 18: 'settings', 19: 'shown', 20: 'shown', 21: 'shown' },
      check: {
        q: 'A user with low vision asks for larger text across Windows. Which category is it, by its exam name?',
        answer: 1,
        options: [
          ['Personalization', 'That category changes backgrounds and colors.'],
          ['Ease of Access', 'Text size and the magnifier are there.'],
          ['Gaming', 'That category is for the game overlay.'],
        ],
      },
      more: [
        {
          q: 'The webcam works in the Camera app but shows a black screen in one meeting app. Where do you look first?',
          answer: 0,
          options: [
            ['Privacy', 'That category decides which apps may use the camera.'],
            ['Time and Language', 'That category holds the clock and keyboards.'],
            ['Update and Security', 'Updates aren’t the first suspect when another app works.'],
          ],
        },
        {
          q: 'A user who writes in two languages needs a second keyboard layout. Which category?',
          answer: 2,
          options: [
            ['Accounts', 'That category is for sign-in and work accounts.'],
            ['Devices', 'That category pairs hardware. It doesn’t add layouts.'],
            ['Time and Language', 'Languages and keyboards are added there.'],
          ],
        },
      ],
    },
  ],
  8: [
    {
      title: 'Find Your Way and Ask for Help', at: [0, 1, 2, 3], parts: ['pickWay'],
      warm: {
        q: 'A laptop must keep running with its lid closed while it sits on a dock. Which Power Options setting do you change?',
        answer: 0,
        options: [
          ['Choose what closing the lid does', 'Set it to Do nothing when plugged in.'],
          ['USB selective suspend', 'That controls power to idle USB devices.'],
          ['Power plan name', 'Renaming a plan changes nothing about the lid.'],
        ],
      },
      check: {
        q: 'A ticket lists laptop NS-LT-0310, and you have just connected to a PC. Which command confirms it is the right one?',
        answer: 0,
        options: [
          ['`hostname`', 'It prints the PC’s name.'],
          ['`net user`', 'That lists accounts, not the PC’s name.'],
          ['`cd`', 'That changes folder.'],
        ],
      },
      more: [
        {
          q: 'You have never used a command before and need its switches. What do you type after its name?',
          answer: 2,
          options: [
            ['`help me`', 'That is not something a command understands.'],
            ['`dir`', 'That lists a folder’s contents.'],
            ['`/?`', 'In Command Prompt, `/?` after a command shows its help.'],
          ],
        },
        {
          q: 'Which command lists the accounts that exist on this PC?',
          answer: 1,
          options: [
            ['`whoami`', 'That shows only the person signed in now.'],
            ['`net user`', 'It lists the PC’s accounts.'],
            ['`winver`', 'That shows the Windows version.'],
          ],
        },
      ],
    },
    {
      title: 'Folders and Copies', at: [4, 5, 6, 7, 8, 9, 10], parts: ['summaryWalk'],
      check: {
        q: 'A robocopy summary shows Files: Total 480, Copied 471, FAILED 9. What do you do?',
        answer: 1,
        options: [
          ['Tell the user everything copied', 'Nine files did not arrive.'],
          ['Find out why nine files failed before the originals are removed', 'FAILED must be 0 first.'],
          ['Run `rmdir /s` on the source', 'That would delete the only good copies.'],
        ],
      },
      more: [
        {
          q: 'You type `rmdir Reports`, and Windows answers, “The directory is not empty.” What does that tell you?',
          answer: 0,
          options: [
            ['`rmdir` by itself removes only empty folders', 'That is a safety net.'],
            ['The drive is failing', 'The message is about the folder’s contents, not the drive.'],
            ['You must run `winver` first', 'The Windows version has nothing to do with it.'],
          ],
        },
        {
          q: 'Which robocopy switch can delete files at the destination?',
          answer: 2,
          options: [
            ['`/E`', 'That one only adds subfolders to the copy.'],
            ['`/?`', 'That one only shows help.'],
            ['`/MIR`', 'It makes the destination match the source and removes extras.'],
          ],
        },
      ],
    },
    {
      title: 'Network Commands', at: [11, 12], parts: ['pickNet'],
      check: {
        q: 'A user’s H: drive vanished after a restart. Which command shows the mapped drives and can map it again?',
        answer: 0,
        options: [
          ['`net use`', 'It lists mapped drives and maps new ones.'],
          ['`netstat`', 'That shows open connections and ports.'],
          ['`nslookup`', 'That tests name lookups.'],
        ],
      },
      more: [
        {
          q: '`ping` to a server works, but it is slow and some replies are lost. Which command shows where on the path the loss happens?',
          answer: 1,
          options: [
            ['`ipconfig`', 'That shows this PC’s settings only.'],
            ['`pathping`', 'It measures loss at every hop.'],
            ['`net user`', 'That lists accounts.'],
          ],
        },
        {
          q: 'Which command shows this PC’s default gateway?',
          answer: 2,
          options: [
            ['`hostname`', 'That shows only the PC’s name.'],
            ['`whoami`', 'That shows only who is signed in.'],
            ['`ipconfig`', 'The gateway is in its output.'],
          ],
        },
      ],
    },
    {
      title: 'Disk and System Commands', at: [13, 14, 15, 16], parts: ['runOrStop'],
      check: {
        q: 'A user was given a new policy an hour ago, and her PC doesn’t show it yet. Which command asks for it now?',
        answer: 0,
        options: [
          ['`gpupdate`', 'It fetches the newest policy right away.'],
          ['`gpresult`', 'That only reports what has already applied.'],
          ['`chkdsk`', 'That checks a drive.'],
        ],
      },
      more: [
        {
          q: 'Before you format a USB drive, how do you make sure you have the right drive?',
          answer: 2,
          options: [
            ['Assume it is E:', 'Letters change from PC to PC.'],
            ['Run `sfc /scannow`', 'That repairs Windows’ files and says nothing about drives.'],
            ['Run `diskpart`, then `list volume`, and match size and label', 'That lists every drive with its letter.'],
          ],
        },
        {
          q: 'Which command reports the policies that actually applied to this user and PC?',
          answer: 1,
          options: [
            ['`format`', 'That erases a drive.'],
            ['`gpresult`', 'It reports the applied policies.'],
            ['`pathping`', 'That tests a network path.'],
          ],
        },
      ],
    },
  ],
  9: [
    {
      title: 'Install and Remove Apps', at: [0, 1, 2, 3, 4], swap: { 1: 'fileTypes' },
      warm: {
        q: 'Which command copies a whole folder tree and ends with a summary of what copied and what failed?',
        answer: 0,
        options: [
          ['`robocopy`', 'Its summary table shows Copied and FAILED.'],
          ['`rmdir`', 'That removes a folder.'],
          ['`gpresult`', 'That reports applied policies.'],
        ],
      },
      check: {
        q: 'A designer downloads an app and gets a file ending in `.dmg`. What happens when she opens it?',
        answer: 0,
        options: [
          ['It opens like a small drive that holds the app', 'She drags the app to Applications, then ejects it.'],
          ['It starts an installer that asks questions', 'That describes a different file type.'],
          ['It plays as a video', 'A disk image is not a media file.'],
        ],
      },
      more: [
        {
          q: 'Where does macOS keep one person’s app settings?',
          answer: 2,
          options: [
            ['`/System`', 'That folder is macOS itself and is protected.'],
            ['`/Applications`', 'That folder holds the apps, not one person’s settings.'],
            ['The Library folder inside that person’s home folder', 'It is hidden by default.'],
          ],
        },
        {
          q: 'What is the standard way to uninstall a Mac app that has no uninstaller?',
          answer: 1,
          options: [
            ['Delete the `/System` folder', 'That would break macOS.'],
            ['Drag it from Applications to the Trash', 'Then empty the Trash.'],
            ['Run `format`', 'That erases a whole drive.'],
          ],
        },
      ],
    },
    {
      title: 'System Settings and Apple ID', at: [5, 6, 7, 8, 9, 10], swap: { 6: 'panes' },
      check: {
        q: 'A meeting app on a Mac says it can’t share the screen. Which pane do you check?',
        answer: 0,
        options: [
          ['Privacy & Security', 'Screen recording permission is granted there, app by app.'],
          ['Displays', 'That pane sets resolution and monitor layout.'],
          ['Time Machine', 'That pane is for backups.'],
        ],
      },
      more: [
        {
          q: 'On a company MacBook, the App Store is blocked, and a user asks you to “fix” it. What is the most likely explanation?',
          answer: 2,
          options: [
            ['The Mac has a failing drive', 'A hardware fault wouldn’t block one store.'],
            ['The user typed the wrong Wi-Fi password', 'Then nothing online would work.'],
            ['The company restricts it through device management', 'That is a policy, not a fault.'],
          ],
        },
      ],
    },
    {
      title: 'Everyday Features', at: [11, 12, 13, 14, 15, 16, 17], parts: ['macCards'],
      check: {
        q: 'A Mac user says all his windows vanished, and nothing has crashed. What is the most likely explanation?',
        answer: 1,
        options: [
          ['The drive was erased', 'Then the Mac would not be running normally.'],
          ['He switched to another desktop', 'Mission Control shows every desktop and window.'],
          ['FileVault turned off', 'Encryption doesn’t hide windows.'],
        ],
      },
      more: [
        {
          q: 'After a company password reset, a Mac keeps asking for a keychain password. Why?',
          answer: 0,
          options: [
            ['The login keychain is still locked with the old password', 'It didn’t change with the reset.'],
            ['The Dock is hidden', 'The Dock holds icons, not passwords.'],
            ['iMessage is signed out', 'Messages don’t unlock the keychain.'],
          ],
        },
        {
          q: 'Which feature lets a user copy text on an iPhone and paste it on a Mac?',
          answer: 2,
          options: [
            ['Disk Utility', 'That is for disks and partitions.'],
            ['Spotlight', 'That is search.'],
            ['Continuity', 'It links a person’s Apple devices.'],
          ],
        },
      ],
    },
    {
      title: 'Fix and Protect', at: [18, 19, 20, 21, 22], parts: ['macMatch'],
      check: {
        q: 'An app on a Mac shows a spinning wheel and won’t close. What do you tell the user to press?',
        answer: 1,
        options: [
          ['Command + Space', 'That opens search.'],
          ['Option + Command + Esc', 'That opens Force Quit.'],
          ['The power button for ten seconds', 'That cuts power to everything, including unsaved work in other apps.'],
        ],
      },
      more: [
        {
          q: 'A user deleted a file last week and emptied the Trash. Which feature can bring it back?',
          answer: 0,
          options: [
            ['Time Machine', 'It keeps older versions on the backup drive.'],
            ['FileVault', 'That encrypts the disk. It keeps no old copies.'],
            ['Mission Control', 'That shows open windows.'],
          ],
        },
        {
          q: 'What is a Rapid Security Response?',
          answer: 2,
          options: [
            ['A full new version of macOS', 'Those are large and arrive about once a year.'],
            ['A backup made every hour', 'That describes a different feature.'],
            ['A small security fix sent between full updates', 'It closes an urgent hole quickly.'],
          ],
        },
      ],
    },
  ],
  10: [
    {
      title: 'Look Around and Read', at: [0, 1, 2], parts: ['pickLook'],
      warm: {
        q: 'On a Mac, which tool does the job that BitLocker does on Windows?',
        answer: 0,
        options: [
          ['FileVault', 'Both encrypt the whole drive.'],
          ['Time Machine', 'That makes backups.'],
          ['Spotlight', 'That is search.'],
        ],
      },
      check: {
        q: 'You need every line that contains the word “denied” from a long log file. Which command?',
        answer: 0,
        options: [
          ['`grep`', 'It prints only the lines that match.'],
          ['`ls`', 'That lists files. It doesn’t read them.'],
          ['`pwd`', 'That prints the current folder.'],
        ],
      },
      more: [
        {
          q: 'Which command shows the folder you are in right now?',
          answer: 2,
          options: [
            ['`man`', 'That opens a manual page.'],
            ['`nano`', 'That opens a text editor.'],
            ['`pwd`', 'It prints the working directory.'],
          ],
        },
        {
          q: 'On Linux, are `Report.txt` and `report.txt` the same file?',
          answer: 1,
          options: [
            ['Yes, always', 'Linux treats capital and small letters as different.'],
            ['No, they are two files', 'Names are case-sensitive.'],
            ['Only inside `/home`', 'The rule is the same in every folder.'],
          ],
        },
      ],
    },
    {
      title: 'Files, Owners and Permissions', at: [3, 4, 5, 6, 7, 8, 9, 10, 11], parts: ['permWalk'],
      check: {
        q: 'A file’s permissions are `rw-r-----`. What can someone who is neither the owner nor in the group do with it?',
        answer: 2,
        options: [
          ['Read it', 'The last group of three has no `r`.'],
          ['Read and write it', 'The last group of three is all dashes.'],
          ['Nothing', 'Everyone else has no permissions at all.'],
        ],
      },
      more: [
        {
          q: 'Which command runs a single command as root and asks for your password?',
          answer: 0,
          options: [
            ['`sudo`', 'One command, logged, with your password.'],
            ['`su`', 'That switches accounts and asks for the other account’s password.'],
            ['`chown`', 'That changes a file’s owner.'],
          ],
        },
        {
          q: 'What happens to a file removed with `rm`?',
          answer: 1,
          options: [
            ['It goes to a Trash folder for 30 days', 'The terminal has no such folder.'],
            ['It is deleted at once', 'There is no Recycle Bin.'],
            ['It is renamed with `.old`', 'That is not what `rm` does.'],
          ],
        },
      ],
    },
    {
      title: 'The System Under the Hood', at: [12, 13, 14, 15, 16, 17, 18, 19], parts: ['boot'],
      check: {
        q: 'A kiosk reports “No space left on device.” Which command shows how full each disk is?',
        answer: 0,
        options: [
          ['`df`', 'It reports free space for each disk.'],
          ['`ps`', 'That lists running processes.'],
          ['`fsck`', 'That checks a file system for errors.'],
        ],
      },
      more: [
        {
          q: 'You must install a package on an Ubuntu PC. Which package manager do you use?',
          answer: 1,
          options: [
            ['`dnf`', 'That one belongs to the Fedora and Red Hat family.'],
            ['`apt`', 'It is the Debian and Ubuntu package manager.'],
            ['`mount`', 'That attaches file systems.'],
          ],
        },
        {
          q: 'Which part runs first when a Linux PC powers on?',
          answer: 2,
          options: [
            ['systemd', 'Something has to load the kernel before that can run.'],
            ['The kernel', 'Something has to find it and load it first.'],
            ['The bootloader', 'The firmware hands off to it.'],
          ],
        },
      ],
    },
    {
      title: 'Network and Configuration Files', at: [20, 21, 22, 23], parts: ['pickConfig'],
      check: {
        q: 'One Linux PC opens the intranet by IP address but reaches the wrong server by name. Every other PC is fine. Which file do you read first?',
        answer: 0,
        options: [
          ['`/etc/hosts`', 'A hand-made line there is used before DNS.'],
          ['`/etc/fstab`', 'That file lists what mounts at start-up.'],
          ['`/etc/shadow`', 'That file holds scrambled passwords.'],
        ],
      },
      more: [
        {
          q: 'Which file holds the scrambled passwords and can be read only by root?',
          answer: 1,
          options: [
            ['`/etc/passwd`', 'Despite its name, that file holds no passwords.'],
            ['`/etc/shadow`', 'Passwords are kept there, hashed.'],
            ['`/etc/resolv.conf`', 'That file lists DNS servers.'],
          ],
        },
        {
          q: 'Which Linux command does the job of `nslookup`?',
          answer: 2,
          options: [
            ['`curl`', 'That fetches a web address.'],
            ['`ip`', 'That shows this PC’s addresses.'],
            ['`dig`', 'It asks DNS about a name.'],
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

/* Lessons 5.4 to 5.10 (2026-12-27). */

// Lines the student answers one at a time, each with its own buttons; a pick
// says Right or Not quite, and why when there is a reason. Sorters and "Pick
// the Command". lines: [text, [choice, ...], the right choice, why].
function its03Lines(key, heading, lines) {
  const k = its03Kit();
  return `<div class="hdl-part"><p class="hdl-part-label">${k.text(heading)}</p>${lines.map(([line, choices, answer, why], i) => {
    const picked = k.ui(`${key}${i}`);
    return `<div class="hdl-sortline"><p>${k.text(line)}</p><div class="hdl-switch" role="group">${choices.map((choice) => k.button('set', `${key}${i}`, choice, picked === choice, 'hdl-switch-option', k.text(choice))).join('')}</div>
      <p class="hdl-verdict" data-live="${key}${i}" aria-live="polite">${picked === undefined ? '' : `<strong>${picked === answer ? 'Right.' : 'Not quite.'}</strong>${why ? ` ${k.text(why)}` : ''}`}</p></div>`;
  }).join('')}</div>`;
}
// One sorter: every line has the same two choices. lines: [text, right choice, why].
const its03Sort = (key, heading, choices, lines) => its03Lines(key, heading, lines.map(([line, answer, why]) => [line, choices, answer, why]));

// Steps that show one at a time, in order.
function its03Reveal(key, heading, items) {
  const k = its03Kit();
  const shown = Math.min(items.length, Math.max(1, Number(k.ui(key, '1')) || 1));
  return `<div class="hdl-part"><p class="hdl-part-label">${k.text(heading)}</p>
    <ol class="hdl-lines">${items.slice(0, shown).map((item) => `<li>${k.text(item)}</li>`).join('')}</ol>
    <p class="hdl-count" data-live="${key}" aria-live="polite">${shown} of ${items.length} steps</p>
    ${shown < items.length ? `<button type="button" class="hdl-continue" data-hdl-set="${key}" data-value="${shown + 1}" data-k="${key}-next">Show Step ${shown + 1}</button>` : ''}</div>`;
}

// One explorer for each table in `at` (a long table is filed as groups).
// extra: [heading, { first cell: text }] adds one more line to some rows.
function its03Explore(blocks, at, key, hint, noun, extra) {
  const k = its03Kit();
  return at.map((i) => {
    const t = blocks[i].table;
    const data = extra ? { caption: t.caption, head: t.head.concat(extra[0]), rows: t.rows.map((row) => row.concat(extra[1][row[0]] || '')) } : t;
    return k.explorer(`${key}${i}`, data, hint, noun);
  }).join('');
}

// The tables in `at`, with a button per line that highlights its row.
// finds: [button label, the row's first cell].
function its03Finder(blocks, at, key, prompt, finds) {
  const k = its03Kit();
  const current = k.ui(`${key}-current`);
  const lit = current === undefined ? null : finds[Number(current)];
  const found = k.seen(key);
  const cells = (row, tag) => row.map((cell) => `<${tag}${tag === 'th' ? ' scope="col"' : ''}>${k.text(cell)}</${tag}>`).join('');
  return `${at.map((i) => {
    const t = blocks[i].table;
    return `<div class="its10-table-wrap" tabindex="0" role="region" aria-label="${esc(t.caption)}"><table class="its10-table"><caption>${esc(t.caption)}</caption><thead><tr>${cells(t.head, 'th')}</tr></thead><tbody>${t.rows.map((row) => `<tr${lit && row[0] === lit[1] ? ' class="is-lit"' : ''}>${cells(row, 'td')}</tr>`).join('')}</tbody></table></div>`;
  }).join('')}
    <div class="hdl-part"><p class="hdl-part-label">${esc(prompt)} Each button highlights the matching table row.</p>
    <div class="hdl-finds">${finds.map(([name], i) => k.button('add', key, i, current === String(i), `hdl-find${found.includes(String(i)) ? ' is-seen' : ''}`, `${found.includes(String(i)) ? '<i class="ri-check-line" aria-hidden="true"></i> ' : ''}${esc(name)}`)).join('')}</div>
    <p class="hdl-count" data-live="${key}" aria-live="polite">${lit ? `${esc(lit[0])}: ${k.text(lit[1])}` : ''}</p></div>`;
}

const ITS03_FINDS = {
  tabs: [['One app is frozen', 'Processes'], ['Is the disk at 100%?', 'Performance'], ['Something launches at every sign-in', 'Startup apps'], ['Someone else is still signed in to this shared PC', 'Users'], ['A background service has stopped', 'Services']],
  settings: [['Make the text bigger', 'Ease of Access'], ['Add a Spanish keyboard', 'Time and Language'], ['One app can’t use the camera', 'Privacy'], ['Pair a Bluetooth mouse', 'Devices'], ['Which edition is this PC?', 'System']],
  panes: [['A meeting app can’t share the screen', 'Privacy & Security'], ['The second monitor shows the same picture as the first', 'Displays'], ['When was the last backup?', 'Time Machine'], ['The Mac reads everything aloud', 'Accessibility']],
};

const ITS03_TICKETS_FOR = {
  editions: {
    'Join a domain': '“My new laptop won’t join the company network. Check the edition first.”',
    'Be controlled with Remote Desktop (RDP)': '“I can’t remote into my home PC. Home edition can’t be controlled this way.”',
    'BitLocker drive encryption': '“There’s no BitLocker option on this laptop.”',
    'Group Policy Editor (`gpedit.msc`)': '“Windows cannot find gpedit.msc.”',
    'Most RAM it can use': '“The workstation has more memory installed than Windows shows.”',
  },
  snapins: {
    'Task Scheduler': '“The nightly report didn’t run.”',
    'Certificate Manager': '“One PC says a certificate has expired.”',
    'Local Users and Groups': '“Is there a leftover local administrator account on this laptop?”',
    'Performance Monitor': '“It slows down around 2 PM on some days.”',
    'Group Policy Editor': '“A setting is grayed out on this PC only.”',
    'Disk Management': '“The new drive has no letter.”',
  },
};

// Each takes the reading's blocks, so the text on screen is the reading's own.
const ITS03_PARTS = {
  workMobile() {
    return its03Sort('workMobile', 'Try it: workstation or mobile?', ['Workstation', 'Mobile'], [
      ['iPadOS', 'Mobile', 'iPadOS runs on the iPad.'],
      ['ChromeOS', 'Workstation', 'ChromeOS runs on Chromebook laptops.'],
      ['Linux', 'Workstation', 'Linux runs servers, developer PCs and kiosks.'],
      ['Android', 'Mobile', 'Android runs most phones that are not Apple’s.'],
    ]);
  },
  driveMatrix() {
    const k = its03Kit();
    const rows = [
      ['NTFS', 'Read and write', 'Read only'],
      ['exFAT', 'Read and write', 'Read and write'],
      ['FAT32', 'Read and write, files up to 4 GB', 'Read and write, files up to 4 GB'],
      ['APFS', 'Cannot read', 'Read and write'],
    ];
    const open = k.seen('matrix');
    return `<div class="hdl-part"><p class="hdl-part-label">Who can use this drive? Click a box.</p>
      <div class="its10-table-wrap" tabindex="0" role="region" aria-label="Who can use this drive?"><table class="its10-table"><thead><tr><th scope="col">File system</th><th scope="col">Windows</th><th scope="col">macOS</th></tr></thead>
      <tbody>${rows.map((row, r) => `<tr><th scope="row">${row[0]}</th>${row.slice(1).map((cell, c) => {
    const key = `${r}-${c}`;
    const shown = open.includes(key);
    return `<td>${k.button('add', 'matrix', key, shown, 'hdl-find', shown ? esc(cell) : 'Show', 'aria-expanded')}</td>`;
  }).join('')}</tr>`).join('')}</tbody></table></div>
      <p class="hdl-count" data-live="matrix" aria-live="polite">${open.length} of 8 boxes opened</p></div>`;
  },
  editions(blocks) {
    return its03Explore(blocks, [13], 'editions', 'Click a feature to see each edition’s answer.', 'features', ['A ticket it explains', ITS03_TICKETS_FOR.editions]);
  },
  upgradePath() {
    const stays = 'Have the UEFI settings checked: it may only be switched off. If the PC really doesn’t have it, it stays on Windows 10. Report it: Windows 10 is past end of support.';
    return its03Kit().verifyFlow('Can this PC move to Windows 11?', [
      { title: 'Question 1', text: 'Does it have TPM 2.0?' },
      { title: 'If No', text: stays, tone: 'stop' },
      { title: 'If Yes: Question 2', text: 'Does it have UEFI with Secure Boot?' },
      { title: 'If No', text: stays, tone: 'stop' },
      { title: 'If Yes: Question 3', text: 'Is it healthy, and must it keep its apps?' },
      { title: 'If Yes', text: 'In-place upgrade.', tone: 'go' },
      { title: 'If No', text: 'Back up, then clean install.', tone: 'go' },
    ]);
  },
  symptoms(blocks) {
    return its03Explore(blocks, [1], 'symptoms', 'Click a symptom to see what to do.', 'symptoms');
  },
  hddSort() {
    return its03Sort('hdd', 'Try it: only an HDD, or any drive?', ['HDD Only', 'Any Drive'], [
      ['A grinding noise', 'HDD Only', 'SSDs have no moving parts to grind.'],
      ['A S.M.A.R.T. warning', 'Any Drive', 'Both kinds run the self-check.'],
      ['A steady clicking', 'HDD Only', 'Clicking comes from moving parts.'],
      ['Opening files takes far longer than before', 'Any Drive', 'Either kind can slow down as it fails or fills.'],
    ]);
  },
  tabs(blocks) {
    return its03Finder(blocks, [1], 'tabs', 'Which tab answers this?', ITS03_FINDS.tabs);
  },
  snapins(blocks) {
    return its03Explore(blocks, [6, 7], 'snapins', 'Click a snap-in to see its command.', 'snap-ins', ['A ticket', ITS03_TICKETS_FOR.snapins]);
  },
  showOrChange() {
    return its03Sort('change', 'Try it: does it only show, or can it change the PC?', ['Only Shows', 'Can Change'], [
      ['System Information', 'Only Shows', 'It is a summary. Nothing in it can be edited.'],
      ['Registry Editor', 'Can Change', 'A wrong edit can stop Windows from starting.'],
      ['System Configuration', 'Can Change', 'It changes how Windows starts.'],
      ['Performance Monitor', 'Only Shows', 'It records what happens. It changes nothing.'],
    ]);
  },
  applets(blocks) {
    return its03Explore(blocks, [2, 3, 4, 5], 'applets', 'Click an applet to see its job.', 'applets');
  },
  extensions() {
    const k = its03Kit();
    const which = k.ui('ext', 'hidden');
    const names = which === 'shown' ? ['invoice.pdf.exe', 'notes.txt', 'budget.xlsx'] : ['invoice.pdf', 'notes', 'budget'];
    return `<div class="hdl-part"><p class="hdl-part-label">Try it: switch extensions on. Which one would you double-click now?</p>
      ${k.toggle('ext', [['hidden', 'Extensions hidden'], ['shown', 'Extensions shown']], which)}
      <ul class="hdl-lines" data-live="ext" aria-live="polite">${names.map((name) => `<li><code>${name}</code></li>`).join('')}</ul></div>`;
  },
  powerPicker() {
    const k = its03Kit();
    const picks = [
      ['Back in five minutes', 'Sleep'],
      ['A long flight, with no charger', 'Hibernate'],
      ['Updates need a fresh start', 'Restart, not Shut down'],
      ['Lid closed on a dock, working on outside monitors', 'Lid action: Do nothing, when plugged in'],
    ];
    const current = k.ui('power-current');
    const found = k.seen('power');
    return `<div class="hdl-part"><p class="hdl-part-label">Pick a situation to see the best choice.</p>
      <div class="hdl-finds">${picks.map(([name], i) => k.button('add', 'power', i, current === String(i), `hdl-find${found.includes(String(i)) ? ' is-seen' : ''}`, `${found.includes(String(i)) ? '<i class="ri-check-line" aria-hidden="true"></i> ' : ''}${esc(name)}`)).join('')}</div>
      <div class="hdl-detail" data-live="power" aria-live="polite">${current === undefined ? '' : `<p>${esc(picks[Number(current)][1])}</p>`}</div>
      <p class="hdl-count">${found.length} of ${picks.length} situations picked</p></div>`;
  },
  settings(blocks) {
    return its03Finder(blocks, [18, 19, 20, 21], 'settings', 'Where do you click?', ITS03_FINDS.settings);
  },
  pickWay() {
    return its03Lines('way', 'Pick the Command', [
      ['Which PC am I on?', ['`whoami`', '`hostname`', '`winver`'], '`hostname`'],
      ['Who is signed in?', ['`net user`', '`dir`', '`whoami`'], '`whoami`'],
      ['Which Windows edition is this?', ['`winver`', '`hostname`', '`cd`'], '`winver`'],
      ['What switches does robocopy have?', ['`dir robocopy`', '`robocopy /?`', '`net user robocopy`'], '`robocopy /?`'],
    ]);
  },
  summaryWalk() {
    return its03Reveal('summary', 'Try it: read the summary.', ['Find the Files row', 'Read Total (212)', 'Read Copied (212)', 'Read FAILED (0)', 'Now you can tell the user the copy is complete.']);
  },
  pickNet() {
    return its03Lines('net', 'Pick the Command', [
      ['A website’s name won’t open, but its IP address does.', ['`netstat`', '`net use`', '`nslookup`'], '`nslookup`'],
      ['Which hop on the way to the server is losing data?', ['`pathping`', '`ipconfig`', '`hostname`'], '`pathping`'],
      ['Is anything on this PC using port 3389?', ['`ping`', '`netstat`', '`tracert`'], '`netstat`'],
      ['The H: drive is missing.', ['`nslookup`', '`pathping`', '`net use`'], '`net use`'],
    ]);
  },
  runOrStop() {
    return its03Sort('run', 'Try it: run it now, or stop and check?', ['Run It', 'Stop and Check'], [
      ['`gpresult /r`', 'Run It', 'It only shows.'],
      ['`format E: /FS:exFAT`', 'Stop and Check', 'It erases the drive. Confirm the letter first.'],
      ['`sfc /scannow`', 'Run It', 'It repairs Windows’ files and erases nothing.'],
      ['`diskpart`, then `clean`', 'Stop and Check', 'It erases a whole disk with no warning.'],
      ['`diskpart`, then `list volume`', 'Run It', 'It only shows the drives.'],
    ]);
  },
  fileTypes(blocks) {
    return its03Explore(blocks, [1], 'types', 'Click a file type to see what it is and what you do.', 'file types');
  },
  panes(blocks) {
    return its03Finder(blocks, [6], 'panes', 'Where do you click?', ITS03_FINDS.panes);
  },
  // Six cards; each back is that feature's "What it is" cell (blocks 12 to 14).
  macCards(blocks) {
    const k = its03Kit();
    const what = Object.fromEntries([12, 13, 14].flatMap((i) => blocks[i].table.rows.map((row) => [row[0], row[1]])));
    const names = ['Spotlight', 'Mission Control', 'Multiple desktops', 'Keychain', 'iCloud', 'Continuity'];
    return k.cards('macfeatures', names.map((name) => ({ name: name === 'iCloud' ? 'iCloud Drive' : name, front: '', back: `<p>${k.text(what[name])}</p>` })), 'Click to see what it is');
  },
  macMatch() {
    return its03Lines('macmatch', 'Try it: which Mac tool does the same job?', [
      ['BitLocker', ['Keychain', 'FileVault'], 'FileVault', 'Both encrypt the whole drive.'],
      ['End task', ['Force Quit', 'Spotlight'], 'Force Quit', 'Both close a frozen app.'],
      ['Disk Management', ['Disk Utility', 'Mission Control'], 'Disk Utility', 'Both manage disks and partitions.'],
      ['Command Prompt', ['Finder', 'Terminal'], 'Terminal', 'Both are command lines.'],
    ]);
  },
  pickLook() {
    return its03Lines('look', 'Pick the Command', [
      ['Where am I?', ['`ls`', '`pwd`', '`man`'], '`pwd`'],
      ['Show the lines in app.log that contain “failed”.', ['`cat`', '`find`', '`grep`'], '`grep`'],
      ['How do I use the df command?', ['`man df`', '`cat df`', '`nano df`'], '`man df`'],
      ['Find every file ending in .log under /var.', ['`grep`', '`find`', '`pwd`'], '`find`'],
    ]);
  },
  permWalk() {
    return its03Reveal('perm', 'Try it: read the line `-rwxr-xr-- 1 gkim hr`.', [
      'The first character: `-` is a file, `d` is a folder',
      'The owner’s `rwx`',
      'The group’s `r-x`',
      'Everyone else’s `r--`',
      'The owner’s name `gkim`',
      'The group’s name `hr`',
    ]);
  },
  boot(blocks) {
    const [loader, kernel, systemd] = blocks[14].ol;
    return its03Kit().pipeline('boot', 'How Linux starts.', [
      { name: 'Firmware', detail: '' },
      { name: 'Bootloader (GRUB)', detail: loader },
      { name: 'Kernel', detail: kernel },
      { name: 'systemd', detail: systemd },
      { name: 'Services and sign-in', detail: '' },
    ]);
  },
  pickConfig() {
    return its03Lines('config', 'Pick the Command', [
      ['Names don’t resolve. Which file lists the DNS servers?', ['`/etc/fstab`', '`/etc/shadow`', '`/etc/resolv.conf`'], '`/etc/resolv.conf`'],
      ['What is this PC’s IP address?', ['`ip a`', '`dig`', '`curl`'], '`ip a`'],
      ['Does the intranet’s web address answer?', ['`chown`', '`curl`', '`du`'], '`curl`'],
      ['What does DNS return for this name?', ['`traceroute`', '`ls`', '`dig`'], '`dig`'],
    ]);
  },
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
