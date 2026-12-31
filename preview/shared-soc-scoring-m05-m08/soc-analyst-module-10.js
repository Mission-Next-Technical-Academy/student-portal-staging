/* Module 10 — independent incident-evidence handling and case-reconstruction labs.
 * All cases, identifiers, people, systems, and artifacts are synthetic and local.
 */

const MODULE_TEN_GUIDED_LAB_ID = 'm10-guided-lab-v2';
const MODULE_TEN_ASSESSMENT_LAB_ID = 'm10-assessment-lab-v2';
const MODULE_TEN_GUIDED_KEY = 'lab-evidence-collection';
const MODULE_TEN_ASSESSMENT_KEY = 'lab-attack-mapping';
const MODULE_TEN_PASSING_SCORE = 70;

const MODULE_TEN_LEARN_PRACTICE_ID = 'm10-learn-evidence-practice-v1';
const MODULE_TEN_LEARN_PRACTICE = [
  ['m10e-01', 'A camera export has an acquisition time, source identifier, tool version, and operator. Which note is still needed?', ['The analyst’s favorite editor', 'The source and method used to acquire it', 'A prediction about the attacker', 'A final severity score'], 1, 'Acquisition metadata should identify where the item came from and how it was collected.'],
  ['m10e-02', 'A specialist creates a working copy of an original under legal hold. What should happen to the original?', ['Edit it to remove noise', 'Keep it preserved and unchanged', 'Delete it after hashing', 'Move it to the analyst laptop'], 1, 'The original remains preserved; analysis belongs on a controlled working copy.'],
  ['m10e-03', 'A working copy hash matches the original hash, but the transfer ledger is missing a receipt. What is supported?', ['Custody is complete', 'The bytes match, but custody has a gap', 'The copy is proven malicious', 'The original can be discarded'], 1, 'Hash integrity and custody provenance answer different questions.'],
  ['m10e-04', 'A sealed drive is handed to another custodian. Which transfer entry is most reviewable?', ['“Moved drive”', 'A photo only', 'Both custodians, UTC time, reason, and seal condition', 'The recipient’s initials only'], 2, 'A complete transfer records who released and received it, when, why, and its condition.'],
  ['m10e-05', 'A verification hash differs from the source hash. What should the analyst do first?', ['Use the newer copy', 'Pause use and escalate for acquisition review', 'Delete the failed copy', 'Assume the clock is wrong'], 1, 'A mismatch requires preserving the records and specialist review before relying on the copy.'],
  ['m10e-06', 'A legal hold covers a mailbox export. What does that require?', ['Suspend routine deletion of relevant material', 'Publish it to the whole team', 'Rewrite its timestamps', 'Keep only the analyst’s summary'], 0, 'A hold preserves potentially relevant information and suspends normal deletion.'],
  ['m10e-07', 'A file appears at 12:00Z and a process starts at 12:03Z. What may the timeline state?', ['The file caused the process', 'The events are correlated; a causal link needs evidence', 'The events are unrelated', 'The user intended the process'], 1, 'Close timing is correlation, not proof of cause or intent.'],
  ['m10e-08', 'Which is a fact rather than an inference?', ['The user intended theft', 'The log records a transfer at 14:02Z', 'The actor probably knew the system', 'The campaign was coordinated'], 1, 'A timestamped record is a fact; intent and broader explanations are inferences.'],
  ['m10e-09', 'A collection tool cannot read a volatile memory source. What belongs in the case record?', ['Silence about the failure', 'The failure time, reason, and attempted operator', 'A made-up dump', 'A claim that memory was clean'], 1, 'Failed collection attempts are evidence limits and must be documented.'],
  ['m10e-10', 'A question requires specialist imaging authority. What is the bounded handoff?', ['Guess the missing bytes', 'Route the item with its metadata, custody, and precise request', 'Change the original', 'Close the case as proven'], 1, 'Escalate with preserved context and a specific specialist request.'],
].map(([id, prompt, options, correct, explanation]) => ({ id, prompt, options, correct, explanation }));
let moduleTenLearnPracticeState = null;
let moduleTenLearnPracticeNote = '';
let moduleTenLearnPracticeChecking = false;

// Module quiz bank. Not mounted in the page since the 2026-10-03 Learn It
// rework (no #m10-quiz-form). Kept aligned with the lesson readings below so it
// can be re-mounted; question ids and concept ids are saved-progress keys.
const MODULE_TEN_QUIZ_BANKS = [
  {
    conceptId: 'chain-of-custody-framework',
    conceptTitle: 'Chain-of-custody documentation and defensible acquisition',
    questions: [
      {
        id: 'm10-q-coc-1',
        prompt: `An evidence drive passed from the on-call analyst to the forensics lead overnight. Which record lets a reviewer check that handoff later?`,
        options: [
          { id: 'a', text: `A case note saying the drive was handed over at some point last night.` },
          { id: 'b', text: `A matching SHA-256 value recorded for the drive and for its image.` },
          { id: 'c', text: `A custody entry naming both people, the UTC time, the reason and the seal.` },
          { id: 'd', text: `A photo of the sealed evidence bag taken on the analyst's own phone.` },
        ],
        correctId: 'c',
        feedbackCorrect: `Right. A chain-of-custody entry records who released and who received the item, when (UTC), why, and the seal condition. That is what makes a handoff reviewable.`,
        feedbackIncorrect: `A hash proves the bytes match, and a vague note or a photo leaves out who received the item and when. A custody entry needs both people, the UTC time, the reason and the seal condition.`,
      },
      {
        id: 'm10-q-coc-2',
        prompt: `Before imaging a suspect laptop's disk, the specialist attaches a write blocker. What does that step protect against?`,
        options: [
          { id: 'a', text: `The image being changed later while it sits in evidence storage.` },
          { id: 'b', text: `The source disk being altered while it is read and copied.` },
          { id: 'c', text: `Gaps in the custody log after the image is handed to someone.` },
          { id: 'd', text: `The need to hash the image once the copy has finished.` },
        ],
        correctId: 'b',
        feedbackCorrect: `Correct. A write blocker lets the disk be read while blocking any change to it during acquisition. You still hash the copy and still keep the custody log.`,
        feedbackIncorrect: `A write blocker works only during acquisition, on the source disk. It does not protect later storage, fill custody gaps, or replace hashing.`,
      },
      {
        id: 'm10-q-coc-3',
        prompt: `The Berlin team logged a handoff at 09:10 local time, and the New York team logged the next one at 03:20 local time. Why does the module ask for every entry in UTC?`,
        options: [
          { id: 'a', text: `So the entries can be put in the right order without time-zone guesswork.` },
          { id: 'b', text: `Because local time is never allowed in a custody log or a timeline.` },
          { id: 'c', text: `Because UTC timestamps make a separate hash check unnecessary.` },
          { id: 'd', text: `So the custody log can be closed and the evidence released sooner.` },
        ],
        correctId: 'a',
        feedbackCorrect: `Correct. One labelled clock lets every reader order the events the same way. Here 03:20 in New York is later than 09:10 in Berlin, which is easy to miss in local time.`,
        feedbackIncorrect: `Local time can be used if it is clearly labelled, and time has nothing to do with hashing or release. UTC is asked for so that entries from different places can be ordered without conversion mistakes.`,
      },
      {
        id: 'm10-q-coc-4',
        prompt: `At intake you find a USB stick holding a copy of the evidence. It has no label, no custodian and no receipt time, but its hash matches the original. What should you do?`,
        options: [
          { id: 'a', text: `Accept it into the evidence set, since the matching hash shows it is genuine.` },
          { id: 'b', text: `Wipe the stick at once so the unlabelled copy cannot contaminate the case.` },
          { id: 'c', text: `Add it to the original package so that all the copies stay together.` },
          { id: 'd', text: `Quarantine it, look into its history, and keep using the logged original.` },
        ],
        correctId: 'd',
        feedbackCorrect: `Correct. A matching hash does not repair missing custody. Keep the copy apart and unused while its history is checked, and rely on the original that has a complete record.`,
        feedbackIncorrect: `A hash shows the bytes match, not who handled the copy. Accepting or merging it brings an uncontrolled item into the case, and destroying possible evidence is beyond intake authority.`,
      },
    ],
  },
  {
    conceptId: 'hash-integrity-vs-provenance',
    conceptTitle: 'Distinguishing hash-integrity verification from proof of custody',
    questions: [
      {
        id: 'm10-q-hash-1',
        prompt: `The SHA-256 values of a source disk and of its image are identical. What can you now state?`,
        options: [
          { id: 'a', text: `Everyone who handled the image since acquisition did so correctly.` },
          { id: 'b', text: `The image will never need to be hashed or checked again later.` },
          { id: 'c', text: `The image matched the source byte for byte when the hashes were taken.` },
          { id: 'd', text: `No other copy of this data exists outside the evidence store.` },
        ],
        correctId: 'c',
        feedbackCorrect: `Correct. A matching hash shows the bytes were identical at that moment. Who handled the image afterwards is a custody question, answered by the custody log.`,
        feedbackIncorrect: `A hash is a point-in-time integrity check. It says nothing about later handling, future changes, or other copies.`,
      },
      {
        id: 'm10-q-hash-2',
        prompt: `Two images made from the same source disk produce different hashes. What should happen first?`,
        options: [
          { id: 'a', text: `Stop using both, and recheck the acquisition notes and tools to find the sound copy.` },
          { id: 'b', text: `Keep the image with the earlier timestamp, since the first copy is the original.` },
          { id: 'c', text: `Treat both images as valid, since they were made from the same source disk.` },
          { id: 'd', text: `Delete both images and their notes, then repeat the whole acquisition.` },
        ],
        correctId: 'a',
        feedbackCorrect: `Correct. Different hashes mean at least one copy is not identical to the source. Pause, and use the acquisition records to find out which copy can be trusted and why.`,
        feedbackIncorrect: `A mismatch means at least one image differs from the source, and timing alone does not tell you which. Deleting the notes also destroys the record you need to work it out.`,
      },
      {
        id: 'm10-q-hash-3',
        prompt: `A working copy has a matching hash, but the custody log has no receipt entry for the person who now holds it. How should a reviewer treat the copy?`,
        options: [
          { id: 'a', text: `As controlled evidence, because the matching hash settles custody.` },
          { id: 'b', text: `As controlled evidence, once the holder writes a receipt dated today.` },
          { id: 'c', text: `As destroyed evidence that must be removed from the case right away.` },
          { id: 'd', text: `As uncontrolled until the gap is investigated and its handling explained.` },
        ],
        correctId: 'd',
        feedbackCorrect: `Correct. Integrity and custody are separate questions. A missing receipt is a custody gap that has to be investigated before the copy counts as controlled evidence.`,
        feedbackIncorrect: `The hash answers only "are the bytes the same?" A receipt written after the fact does not show what happened in the gap, and removing the copy is not the reviewer's call.`,
      },
      {
        id: 'm10-q-hash-4',
        prompt: `Why do you hash both the original source and the acquired image, instead of only the image?`,
        options: [
          { id: 'a', text: `Two hashes of the image alone would give the same assurance faster.` },
          { id: 'b', text: `Only comparing the two values shows that the copy matches the source.` },
          { id: 'c', text: `Hashing the source stops anyone else from copying the evidence.` },
          { id: 'd', text: `Hashing the source records who handled the disk during acquisition.` },
        ],
        correctId: 'b',
        feedbackCorrect: `Correct. The source hash is the reference value. Only when the image's hash matches it do you know the copy is complete and unchanged.`,
        feedbackIncorrect: `Hashing the image twice only shows the image did not change between the two checks. A hash neither prevents copying nor records who handled anything.`,
      },
    ],
  },
  {
    conceptId: 'correlation-vs-causation-timeline',
    conceptTitle: 'Correlation vs. causation when reconstructing an incident timeline',
    questions: [
      {
        id: 'm10-q-corr-1',
        prompt: `On one workstation, an email attachment is saved at 10:14Z and PowerShell starts at 10:18Z. What can you write in the timeline right now?`,
        options: [
          { id: 'a', text: `The attachment launched PowerShell, since the events are four minutes apart.` },
          { id: 'b', text: `The events are correlated; a cause needs a link such as process ancestry.` },
          { id: 'c', text: `The events are unrelated, since timestamps alone never connect events.` },
          { id: 'd', text: `The user opened the attachment on purpose at 10:18Z to start PowerShell.` },
        ],
        correctId: 'b',
        feedbackCorrect: `Correct. Same host and close timing make the events correlated. To call it cause, you need a link such as PowerShell's parent process or a file-open event.`,
        feedbackIncorrect: `Closeness in time is a lead, not proof, and it is not proof of the opposite either. Nothing here shows what the user intended. Write the correlation and look for a link.`,
      },
      {
        id: 'm10-q-corr-2',
        prompt: `The same account name appears in three events spread across nine days. A teammate wants to call them one attack sequence. What is the right response?`,
        options: [
          { id: 'a', text: `Agree, because a shared account name shows the events are one sequence.` },
          { id: 'b', text: `Agree, as long as a senior analyst confirms that they look related.` },
          { id: 'c', text: `Discard them, because events days apart can never be related.` },
          { id: 'd', text: `Treat them as correlated, and look for evidence linking each step.` },
        ],
        correctId: 'd',
        feedbackCorrect: `Correct. A shared account is correlation. With days between the events, you need evidence connecting each step before calling it one sequence.`,
        feedbackIncorrect: `A matching identifier is a reason to look closer, not proof, and an opinion is not evidence. Events days apart can be related, so do not discard them either.`,
      },
      {
        id: 'm10-q-corr-3',
        prompt: `Event A (10:00Z) and Event B (10:15Z) happened on the same host. An analyst writes "A caused B." Which finding would support that claim?`,
        options: [
          { id: 'a', text: `A record showing that B's process was started by A's process.` },
          { id: 'b', text: `A second host where the same two events also happened in order.` },
          { id: 'c', text: `A note that A came first and happened on the same host as B.` },
          { id: 'd', text: `A dashboard that shows both events within the same 15 minutes.` },
        ],
        correctId: 'a',
        feedbackCorrect: `Correct. Process ancestry, A's process starting B's, is a direct link between the events. Order and timing only show correlation.`,
        feedbackIncorrect: `Order, timing, and a similar pattern elsewhere are all correlation. Causation needs a direct link, such as a parent-child process record.`,
      },
      {
        id: 'm10-q-corr-4',
        prompt: `Two service restarts fall inside the incident window, and both match an approved change ticket for scheduled maintenance. How should they appear in the timeline?`,
        options: [
          { id: 'a', text: `As part of the attack, since anything in the incident window is suspect.` },
          { id: 'b', text: `Removed entirely, since approved work has no place in an incident record.` },
          { id: 'c', text: `As labelled baseline activity, outside the causal chain unless linked.` },
          { id: 'd', text: `As part of the attack until a manager signs off on removing them.` },
        ],
        correctId: 'c',
        feedbackCorrect: `Correct. Approved, ticketed work is baseline activity. Keep it visible and labelled, but out of the causal chain unless evidence ties it to the hostile activity.`,
        feedbackIncorrect: `Timing alone does not make activity hostile, and a manager's sign-off is not evidence. Hiding the restarts entirely would also leave a reviewer wondering what they were.`,
      },
    ],
  },
  {
    conceptId: 'attack-as-behavior-framework',
    conceptTitle: 'Using ATT&CK as a behavior-mapping framework subordinate to evidence',
    questions: [
      {
        id: 'm10-q-attack-1',
        prompt: `Your timeline shows files being encrypted on a server and then its backup service being stopped. Which mapping fits the evidence?`,
        options: [
          { id: 'a', text: `T1486 Data Encrypted for Impact and T1489 Service Stop, nothing more.` },
          { id: 'b', text: `T1486 and T1489, plus initial access, since ransomware needs a way in.` },
          { id: 'c', text: `No mapping, because ATT&CK is meant for planning before an incident.` },
          { id: 'd', text: `Only the Impact tactic name, without naming any technique IDs.` },
        ],
        correctId: 'a',
        feedbackCorrect: `Correct. Both behaviors are shown in your records, so both techniques are supported. Initial access is not shown, so it stays unmapped and listed as unknown.`,
        feedbackIncorrect: `Map what the records demonstrate, by technique. Encryption and the service stop are shown; how the attacker got in is not, so it cannot be mapped.`,
      },
      {
        id: 'm10-q-attack-2',
        prompt: `A host connected to an unfamiliar IP address, but no record shows any file arriving. How do you handle Ingress Tool Transfer (T1105)?`,
        options: [
          { id: 'a', text: `Map it, since a connection to an unknown address is enough.` },
          { id: 'b', text: `Map it as provisional, and remove it later if it is disproved.` },
          { id: 'c', text: `Leave it unmapped, and list the possible transfer as an unknown.` },
          { id: 'd', text: `Stop using ATT&CK for this case, since the timeline has gaps.` },
        ],
        correctId: 'c',
        feedbackCorrect: `Correct. A connection is not a transfer. Without a record of a file arriving, T1105 is not demonstrated, so record it as an open question.`,
        feedbackIncorrect: `ATT&CK should label what the evidence shows, not what might have happened. Gaps are normal: keep mapping what is shown and list the rest as unknowns.`,
      },
      {
        id: 'm10-q-attack-3',
        prompt: `The ATT&CK page for one tactic lists a dozen techniques, and your evidence demonstrates two of them. What should your mapping include?`,
        options: [
          { id: 'a', text: `All of them, so the mapping gives full coverage of that tactic.` },
          { id: 'b', text: `The two demonstrated techniques, with other suspicions as unknowns.` },
          { id: 'c', text: `The tactic name only, to save time choosing individual techniques.` },
          { id: 'd', text: `All of them, with the ten unproven techniques marked "possible."` },
        ],
        correctId: 'b',
        feedbackCorrect: `Correct. Map only what the evidence demonstrates. Anything you suspect but cannot show goes in the unknowns, not the mapping.`,
        feedbackIncorrect: `Copying a whole tactic adds claims the evidence does not support, even when marked "possible." Map the demonstrated techniques and list suspicions separately.`,
      },
      {
        id: 'm10-q-attack-4',
        prompt: `A colleague says that, now the ATT&CK mapping is finished, it can serve as the incident record. What is wrong with that?`,
        options: [
          { id: 'a', text: `Nothing, because the mapping already summarizes the whole incident.` },
          { id: 'b', text: `Nothing, as long as the mapping uses the official technique names.` },
          { id: 'c', text: `ATT&CK has no place in incident response and should be left out.` },
          { id: 'd', text: `The mapping labels behavior; the timeline, impact, custody and unknowns are still needed.` },
        ],
        correctId: 'd',
        feedbackCorrect: `Correct. ATT&CK organizes behavior you already have evidence for. The case still needs its timeline, affected entities, impact, custody notes and stated uncertainty.`,
        feedbackIncorrect: `ATT&CK is useful, but it is a set of labels, not the record. The timeline, entities, impact, custody and unknowns must still be written down.`,
      },
    ],
  },
  {
    conceptId: 'bounded-conclusions-confidence',
    conceptTitle: 'Bounding conclusions and confidence appropriately',
    questions: [
      {
        id: 'm10-q-bound-1',
        prompt: `You confirmed one endpoint is compromised. A hash search of the other workstations found no matches, but the servers were not searched. What do you report?`,
        options: [
          { id: 'a', text: `The endpoint is compromised, and the rest of the network is clean.` },
          { id: 'b', text: `The endpoint might be compromised, and others might be as well.` },
          { id: 'c', text: `Nothing yet, since the search did not cover every system.` },
          { id: 'd', text: `Endpoint compromised; no workstation matches; servers not searched.` },
        ],
        correctId: 'd',
        feedbackCorrect: `Correct. State what is confirmed, what the search covered and found, and what was not searched. A clean search covers only what it searched.`,
        feedbackIncorrect: `Do not stretch a partial search into "clean," and do not hedge a confirmed finding or withhold it. Say what is confirmed, what was searched, and what was not.`,
      },
      {
        id: 'm10-q-bound-2',
        prompt: `Your evidence clearly shows how one host was compromised but covers nothing about data leaving the network or other hosts. How do you state your confidence?`,
        options: [
          { id: 'a', text: `Low confidence in everything, since no exfiltration was observed.` },
          { id: 'b', text: `High confidence in the host's sequence; exfiltration and spread not covered.` },
          { id: 'c', text: `Certain that no data left the network, since none was seen.` },
          { id: 'd', text: `No conclusion at all, since the data set is incomplete.` },
        ],
        correctId: 'b',
        feedbackCorrect: `Correct. Be confident where the evidence is strong, and say plainly which questions your data does not cover.`,
        feedbackIncorrect: `Missing data about one question does not weaken what you proved about another, and "not seen" is not "did not happen." Bound each claim to the data behind it.`,
      },
      {
        id: 'm10-q-bound-3',
        prompt: `In a report, when should you write "the host was compromised" rather than "the host may have been compromised"?`,
        options: [
          { id: 'a', text: `Always, because firm wording sounds more professional to readers.` },
          { id: 'b', text: `Whenever the alert came from a high-severity detection rule.` },
          { id: 'c', text: `Only when the evidence you collected actually shows the compromise.` },
          { id: 'd', text: `Never, because analysts should hedge every finding they report.` },
        ],
        correctId: 'c',
        feedbackCorrect: `Correct. Firm wording is for what the evidence proves; "may have been" marks a lead that is not yet proven.`,
        feedbackIncorrect: `Wording should match the evidence. An alert's severity is not proof, and hedging a proven finding hides it just as overclaiming overstates it.`,
      },
      {
        id: 'm10-q-bound-4',
        prompt: `You found how an attacker got in and confirmed containment, but nothing shows what they were after. What do you do with that gap?`,
        options: [
          { id: 'a', text: `Report it as an unknown that limits the impact assessment.` },
          { id: 'b', text: `Leave it out, so the response does not look incomplete.` },
          { id: 'c', text: `Mention it only if a manager asks about the attacker's goal.` },
          { id: 'd', text: `Fill in the most common goal for this kind of attack as probable.` },
        ],
        correctId: 'a',
        feedbackCorrect: `Correct. Stating the unknown tells decision-makers how far the findings reach. It is part of an honest, bounded conclusion.`,
        feedbackIncorrect: `Hiding or guessing a gap makes the report look more certain than the evidence is. Name the unknown and what it limits.`,
      },
    ],
  },
];

const MODULE_TEN_SOURCES_LIST = [
  {
    id: 'nist-sp-800-86',
    title: `Guide to Integrating Forensic Techniques into Incident Response (SP 800-86)`,
    org: `NIST`,
    url: `https://csrc.nist.gov/pubs/sp/800/86/final`,
    note: `Authoritative guidance on forensic acquisition, chain of custody, and evidence preservation techniques—directly applicable to both labs in this module.`,
  },
  {
    id: 'rfc-3227',
    title: `Guidelines for Evidence Collection and Archiving (RFC 3227)`,
    org: `IETF`,
    url: `https://www.rfc-editor.org/rfc/rfc3227`,
    note: `Foundational, widely-cited guidance on evidence collection order, documentation, and chain-of-custody tracking during a security incident.`,
  },
  {
    id: 'mitre-attack-enterprise',
    title: `ATT&CK Matrix — Enterprise`,
    org: `MITRE`,
    url: `https://attack.mitre.org/matrices/enterprise/`,
    note: `The full set of tactics and techniques, each with its ID (for example T1486 Data Encrypted for Impact and T1489 Service Stop). Use it to label behavior your evidence demonstrates.`,
  },
  {
    id: 'mitre-attack-ta0001',
    title: `ATT&CK Matrix — Initial Access`,
    org: `MITRE`,
    url: `https://attack.mitre.org/tactics/TA0001/`,
    note: `Framework reference used for disciplined behavior mapping; this module's shared M09 slice does not establish initial access.`,
  },
  {
    id: 'mitre-attack-ta0002',
    title: `ATT&CK Matrix — Execution`,
    org: `MITRE`,
    url: `https://attack.mitre.org/tactics/TA0002/`,
    note: `Framework reference for behavior mapping; no command-interpreter behavior is claimed unless the assigned evidence supports it.`,
  },
  {
    id: 'nij-ecsi',
    title: `Electronic Crime Scene Investigation: A Guide for First Responders, Second Edition`,
    org: `National Institute of Justice`,
    url: `https://nij.ojp.gov/library/publications/electronic-crime-scene-investigation-guide-first-responders-second-edition`,
    note: `Practical guidance on recognizing, collecting, packaging, and transporting digital evidence — the physical-handling half of this module's custody lab.`,
  },
  {
    id: 'comptia-security-plus',
    title: `CompTIA Security+ certification overview (public reference, SY0-701 objectives)`,
    org: `CompTIA`,
    url: `https://www.comptia.org/certifications/security`,
    note: `Supplementary public reference only. The §2 crosswalk is a developer draft pending curriculum, compliance, and faculty review; this study aid is not an approval, affiliation, endorsement, or pass guarantee.`,
  },
];

// Lesson reading (2026-12-15): one reading per Learn It idea, in slide order,
// so the slide previews the idea and the reading teaches it. `lesson` is the
// curriculum lesson (soc-10-lesson-0N). Paragraphs are split on a blank line;
// readMore names a MODULE_TEN_SOURCES_LIST id.
const MODULE_TEN_LESSON_READINGS = [
  {
    id: 'm10-reading-01',
    lesson: 1,
    icon: 'ri-inbox-archive-line',
    title: 'Record evidence intake',
    summary: 'Write down where each item came from and who handled it, then work only on copies.',
    detail: [
      `After a host is contained, the incident team often hands the SOC a set of evidence to log: a disk image, exported event logs, registry files, or files recovered from the disk. Evidence intake is the moment that material enters the case record. A reviewer may read your record weeks later, so it has to answer simple questions without you in the room: what is this item, where did it come from, and how did it get here?`,
      `For every item, record its source (the host, account or system it came from), the acquisition context (how it was copied, with which tool, and whether a write blocker was used), the time on one labelled clock, ideally UTC, and the person who handled it. Collect only what the case assigns to you. Other material stays as background context and is not mixed into the evidence set.`,
      `Preserve the original and do your analysis on a copy, because simply opening files can change their timestamps. If you transform an item, for example by exporting logs to a spreadsheet or extracting one file from a disk image, record that step too. A reviewer should be able to trace every working copy back to the original.`,
    ].join('\n\n'),
    keyTerms: [
      { term: 'Provenance', definition: 'Where an item came from and how it reached you: its source, the copy method, the time, and the handler.' },
      { term: 'Write blocker', definition: 'A hardware or software control that lets you read a storage device while blocking any change to it.' },
      { term: 'UTC', definition: 'Coordinated Universal Time: one shared clock, so teams in different time zones record times the same way.' },
    ],
    readMore: 'nist-sp-800-86',
  },
  {
    id: 'm10-reading-02',
    lesson: 1,
    icon: 'ri-hashtag',
    title: 'Protect evidence integrity',
    summary: 'A hash shows the bytes are unchanged; the custody log shows who held them.',
    detail: [
      `A hash is a short fingerprint calculated from a file's contents by an algorithm such as SHA-256. Change even one byte and the hash changes completely. To check an acquisition, you hash the source and the copy (the image). If the two values match, the image is byte-for-byte identical to the source at that moment. If they differ, at least one copy is not identical: stop, recheck the acquisition notes and tools, and find out which copy is sound before anyone relies on it.`,
      `A hash answers only one question: are the bytes the same? It cannot tell you who held the evidence, where it was kept, or whether it could have been swapped. That is the job of the chain of custody, a log of every handoff that shows who released the item, who received it, the UTC time, the reason, and the condition of the seal on its container.`,
      `Keep the two questions apart. A copy with a matching hash but a missing custody entry is still uncontrolled: set it aside (quarantine it) and investigate the gap, rather than accepting it or destroying it. In the same way, a complete custody log does not prove the bytes are unchanged; only a hash comparison does that.`,
    ].join('\n\n'),
    keyTerms: [
      { term: 'Hash (SHA-256)', definition: 'A fingerprint of a file\'s contents; any change to the bytes produces a different value.' },
      { term: 'Chain of custody', definition: 'The record of every person who held the evidence, when, why, and in what condition.' },
      { term: 'Integrity vs. provenance', definition: 'Integrity asks whether the bytes are unchanged; provenance asks where the item came from and who handled it.' },
    ],
    readMore: 'rfc-3227',
  },
  {
    id: 'm10-reading-03',
    lesson: 2,
    icon: 'ri-time-line',
    title: 'Separate fact from cause',
    summary: 'Build the timeline from verified records, then test each link before calling it a cause.',
    detail: [
      `Once the evidence is controlled, you rebuild what happened as a timeline: events placed in order on one labelled time basis, usually UTC, with each line pointing to the record it came from. Start with observed facts, things a record shows directly, such as "outlook.exe saved invoice.zip to the Downloads folder at 10:02Z."`,
      `Next, look for relationships. Two events that share a host or account and happen close together are correlated: they might be connected. That is a lead, not a conclusion. Causation means one event led to the other, and it needs its own evidence, for example process ancestry (the second process was started by the first, its parent), a file-open event that links them, or network activity that ties them together. Without such a link, write "correlated; cause not shown." The same account name appearing in events days apart is also only correlation until something connects them.`,
      `Some activity in the window is normal. Work done under an approved change ticket, such as scheduled maintenance, is baseline activity: label it, and keep it out of the causal chain unless the evidence shows it touching the hostile activity. Where a step cannot be seen in the records, write it down as an unknown instead of filling the gap with what usually happens.`,
    ].join('\n\n'),
    keyTerms: [
      { term: 'Correlation', definition: 'Events that share an entity or time window and may be related.' },
      { term: 'Causation', definition: 'Evidence that one event directly led to another.' },
      { term: 'Process ancestry', definition: 'The parent-child chain that shows which process started which.' },
    ],
    readMore: 'nist-sp-800-86',
  },
  {
    id: 'm10-reading-04',
    lesson: 2,
    icon: 'ri-node-tree',
    title: 'Map demonstrated actions',
    summary: 'Use MITRE ATT&CK to name the behavior your evidence shows, and leave the rest unmapped.',
    detail: [
      `MITRE ATT&CK is a public knowledge base of attacker behavior. Tactics are the attacker's goals, such as Execution or Impact. Techniques are the ways those goals are reached, and each one has an ID: for example, T1486 is Data Encrypted for Impact and T1489 is Service Stop. Mapping your findings to ATT&CK gives every reader the same vocabulary for what happened.`,
      `Map a technique only when a record in your timeline demonstrates it. If the evidence shows files being encrypted and then a recovery service being stopped, T1486 and T1489 are supported. If you see a network connection but no file arriving, do not map Ingress Tool Transfer (T1105): a connection is not a transfer. Do not copy every technique listed under a tactic, and do not add initial access or an operator just because ransomware cases often include them. Each unproven stage stays unmapped and goes on the list of unknowns.`,
      `ATT&CK organizes behavior; it is not the incident record. The case still needs the timeline, the affected entities, the impact, the custody notes and the stated uncertainty. Treat the mapping as a label on evidence you already have, never as a source of new facts.`,
    ].join('\n\n'),
    keyTerms: [
      { term: 'Tactic', definition: 'The attacker\'s goal at a stage, such as Execution or Impact.' },
      { term: 'Technique', definition: 'How a goal is achieved, with an ID such as T1486.' },
      { term: 'Demonstrated', definition: 'Shown by a record in your own evidence, not inferred from a typical attack.' },
    ],
    readMore: 'mitre-attack-enterprise',
  },
  {
    id: 'm10-reading-05',
    lesson: 1,
    icon: 'ri-user-shared-line',
    title: 'Escalate specialist work',
    summary: 'Say what is confirmed and what is not known, and route deeper analysis to the right specialist.',
    detail: [
      `SOC analysts handle incident evidence, but full digital forensics, such as memory analysis, malware reverse engineering or recovering data from damaged disks, usually belongs to trained specialists with the right tools and authority. Your job is to make that handoff easy: record what was acquired, what is still missing, and the question the specialist needs to answer. Then route the request to a named owner, such as the digital forensics team or the incident lead, instead of attempting work beyond your training.`,
      `Write your conclusions with their limits. Separate three levels: confirmed (the evidence shows it), not observed in what you searched (for example, "a hash search of the other workstations found no matches"), and unknown (your data does not cover it, such as how the attacker first got in). A clean search covers only what it searched, so never turn it into "the whole network is clean."`,
      `Choose words that match the evidence. "The host was compromised" is a claim you must be able to prove; "the host may have been compromised" marks a lead that is not yet proven. Reporting an unknown, such as the attacker's goal, is not a weakness. It tells decision-makers how far your findings can be trusted.`,
    ].join('\n\n'),
    keyTerms: [
      { term: 'Bounded conclusion', definition: 'A finding stated together with the scope it covers and the gaps it does not.' },
      { term: 'Specialist handoff', definition: 'A request naming what was collected, what remains, and the question to answer.' },
    ],
    readMore: 'nist-sp-800-86',
  },
  {
    id: 'm10-reading-06',
    lesson: 1,
    icon: 'ri-archive-line',
    title: 'Preserve under hold',
    summary: 'Keep originals intact under legal hold, and record failed collections as openly as successful ones.',
    detail: [
      `A legal hold (also called a litigation hold) is an instruction, usually from legal counsel, to keep all information that may be relevant to a matter and to suspend normal deletion. While a case is under legal hold, the originals must be kept, even if storage is tight or the routine retention period ends. You do not decide on your own what can be thrown away.`,
      `Package the items the case requires together with their context: the source, how and when each item was acquired, its hash, and its custody record. Some evidence disappears quickly. Guidance such as RFC 3227 recommends collecting from the most volatile sources first, such as memory and running processes, before disks and archived data, because a reboot or shutdown erases what existed only in memory.`,
      `Sometimes a collection fails: a memory capture crashes, a log has already rolled over, or a disk cannot be read. Record that failure with the time, the reason and who attempted it. Leaving it out silently makes the evidence set look more complete than it is, and a reviewer may later assume something was checked when it was not.`,
    ].join('\n\n'),
    keyTerms: [
      { term: 'Legal hold', definition: 'An instruction to preserve relevant information and pause normal deletion.' },
      { term: 'Order of volatility', definition: 'Collecting the most short-lived evidence, such as memory, before longer-lasting evidence, such as disks.' },
    ],
    readMore: 'rfc-3227',
  },
];

function moduleTenLessonReadings() {
  const sources = Object.fromEntries(MODULE_TEN_SOURCES_LIST.map((source) => [source.id, source]));
  return `<section class="m10-readings" id="m10-readings" aria-labelledby="m10-readings-title">
    <p class="m10-kicker mf-kicker">Lesson reading</p>
    <h3 class="m10-readings-title" id="m10-readings-title">Read each idea in full</h3>
    <p class="m10-readings-intro">The slides above preview ${MODULE_TEN_LESSON_READINGS.length} ideas. Open each reading below, in order, before you start the Guided Lab.</p>
    <div class="mf-lesson-grid">
      ${MODULE_TEN_LESSON_READINGS.map((reading, index) => {
        const source = sources[reading.readMore];
        return `<details class="mf-lesson m10-reading" id="${esc(reading.id)}">
          <summary><span class="mf-lesson-number">${String(index + 1).padStart(2, '0')}</span><span class="mf-lesson-icon"><i class="${esc(reading.icon)}" aria-hidden="true"></i></span><span class="mf-lesson-title"><strong>${esc(reading.title)}</strong><small>Lesson ${reading.lesson} · ${esc(reading.summary)}</small></span><i class="ri-arrow-down-s-line mf-chevron" aria-hidden="true"></i></summary>
          <div class="mf-lesson-body m10-reading-body">
            ${String(reading.detail).split(/\n\s*\n/).map((para) => `<p class="m10-reading-para">${esc(para)}</p>`).join('')}
            ${reading.keyTerms?.length ? `<div class="m10-key-terms"><p class="m10-key-terms-label">Key terms</p><dl>${reading.keyTerms.map((item) => `<div><dt>${esc(item.term)}</dt><dd>${esc(item.definition)}</dd></div>`).join('')}</dl></div>` : ''}
            ${source ? `<p class="m10-read-more"><a href="${esc(source.url)}" target="_blank" rel="noopener">Read more: ${esc(source.title)} (${esc(source.org)}) <i class="ri-external-link-line" aria-hidden="true"></i></a></p>` : ''}
          </div>
        </details>`;
      }).join('')}
    </div>
  </section>`;
}

// Standard ITSM Incident Ticket (docs/specs/MODULE_STANDARD.md §7.2) for the
// Assessment Lab's Prove It submission. Authored from the imported
// windows-forensics scenarios this module assigns: wf-1's event-log
// intrusion sequence (j.sanders / wkstn-19, failed logons -> success ->
// PowerShell execution) and wf-5's deleted-file staging on jdoe's desktop
// (portal/imported-labs/mission-next-labs/src/data/labs/windows-forensics.labs.js).
// Answer key stays here, never shown live in Prove It.
const MODULE_TEN_CASE = {
  caseId: 'CASE-105510',
  userOptions: [
    { id: 'j.sanders', text: 'j.sanders', tier: 'principal' },
    { id: 'jdoe', text: 'jdoe', tier: 'pivot' },
    { id: 'm.alvarez', text: 'm.alvarez', tier: 'noise' },
    { id: 't.nguyen', text: 't.nguyen', tier: 'noise' },
    { id: 'svc-backup', text: 'svc-backup', tier: 'noise' },
    { id: 'r.patel', text: 'r.patel', tier: 'noise' },
  ],
  deviceOptions: [
    { id: 'wkstn-19', text: 'wkstn-19', tier: 'principal' },
    { id: 'wks-desk-07', text: 'wks-desk-07 (jdoe desktop)', tier: 'pivot' },
    { id: 'wkstn-42', text: 'wkstn-42', tier: 'noise' },
    { id: 'srv-file-02', text: 'srv-file-02', tier: 'noise' },
    { id: 'lap-233', text: 'lap-233', tier: 'noise' },
    { id: 'wkstn-08', text: 'wkstn-08', tier: 'noise' },
  ],
  departmentOptions: [
    { id: 'tier2-soc', text: 'Tier 2 SOC — Incident Response', fit: 100 },
    { id: 'digital-forensics', text: 'Digital Forensics Team', fit: 70,
      note: 'Forensics can image and preserve wkstn-19 and the recovered files, but this case also needs the account-compromise leg contained — Tier 2 SOC owns both together.' },
    { id: 'identity-response', text: 'Identity Response', fit: 55,
      note: 'Identity Response can reset j.sanders, but has no authority over the endpoint evidence and deleted-file staging — Tier 2 SOC coordinates both.' },
    { id: 'help-desk', text: 'Help Desk', fit: 10,
      bounce: 'Help Desk can’t act on a confirmed intrusion with evidence-preservation needs — route to Tier 2 SOC.' },
  ],
  correctStatus: 'in-progress',
  correctSeverity: 'high',
  correctAffectedUser: 'j.sanders',
  correctAffectedDevice: 'wkstn-19',
  correctDisposition: 'true-positive',
  correctEscalation: 'required',
  correctEscalateTo: 'tier2-soc',
  departmentBounceThreshold: 40,
};

// Prove It scoring: same weighting model as Module 01 (entity tiers 20,
// severity 15, disposition 20, escalation/routing up to 35, notes 10).
// `missing` gates the submit button; score/breakdown are always computed
// for the instructor.
function moduleTenCasePerformance() {
  const state = moduleTenAssessmentState;
  const lab = MODULE_TEN_CASE;
  const spec = moduleTenCaseSpec();
  const department = lab.departmentOptions.find((option) => option.id === state.escalateTo) || null;
  const escalationRequiredOk = state.escalation === 'required';
  const bounced = escalationRequiredOk && department && department.fit < lab.departmentBounceThreshold;

  const missing = caseRecordMissing(state, spec);

  const userTier = lab.userOptions.find((entry) => entry.id === state.affectedUser)?.tier;
  // Hostnames are case-insensitive: a ticket saved before the lower-case host migration (WKSTN-19) scores as wkstn-19.
  const deviceTier = lab.deviceOptions.find((entry) => entry.id === String(state.affectedDevice || '').toLowerCase())?.tier;
  const tierFit = (tier) => (tier === 'principal' ? 1 : tier === 'pivot' ? 0.5 : 0);
  const entityPoints = Math.round((tierFit(userTier) + tierFit(deviceTier)) * 10); // 0-20

  const severity = caseRecordSeverity(state) === lab.correctSeverity ? 15 : 0;
  const disposition = caseRecordDisposition(state) === lab.correctDisposition ? 20 : 0;
  const escalation = escalationRequiredOk && department && !bounced ? Math.round((department.fit / 100) * 35) : 0;
  const notesLen = (state.notes || '').trim().length;
  const notes = Math.round(Math.min(1, notesLen / 80) * 10);
  const score = entityPoints + severity + disposition + escalation + notes;
  const criticalErrors = state.escalation === 'not-required' ? ['escalation-not-required'] : [];

  const entityFeedback = entityPoints >= 20
    ? 'Affected entity/scope: correct — the confirmed user and device.'
    : entityPoints > 0
      ? 'Affected entity/scope: partial credit — a related entity is supported by the evidence, but j.sanders/wkstn-19 is the confirmed affected user/device.'
      : 'Affected entity/scope: review — j.sanders/wkstn-19 is the confirmed affected user/device, supported by the event-log evidence.';
  const routingFeedback = !escalationRequiredOk
    ? 'Routing: not applicable — escalation was set to not required.'
    : !department
      ? 'Routing: review — this case needs a department routed with the recorded evidence.'
      : department.fit >= 100
        ? `Routing: correct — ${department.text} is the best-fit department for this case.`
        : department.fit >= lab.departmentBounceThreshold
          ? `Routing: accepted, but not the best fit — ${department.note}`
          : `Routing: returned — ${department.bounce || department.note}`;

  return {
    missing,
    score,
    breakdown: { affected_entity: entityPoints, severity, disposition, escalation, analyst_notes: notes },
    department, bounced,
    feedback: [
      entityFeedback,
      severity ? 'Severity: correct.' : 'Severity: review — this intrusion sequence supports High severity.',
      disposition ? 'Disposition: correct.' : 'Disposition: review — the evidence supports confirmed malicious activity.',
      routingFeedback,
    ],
    criticalErrors,
  };
}

// spec shared by rendering, missing-item, and scoring code. `extraMissing`
// keeps the "mark both imported labs complete first" gate this module
// already had.
function moduleTenCaseSpec() {
  const bucket = moduleTenAssessmentState.labProgress;
  const labsReady = missionNextAllLabsComplete(bucket, MODULE_TEN_ASSESSMENT_LAB_IDS);
  return {
    caseId: MODULE_TEN_CASE.caseId,
    userOptions: MODULE_TEN_CASE.userOptions,
    deviceOptions: MODULE_TEN_CASE.deviceOptions,
    departmentOptions: MODULE_TEN_CASE.departmentOptions,
    notesPlaceholder: 'Summarize the evidence package and custody, the reconstructed chain, what is not established, and the specialist handoff…',
    // Optional Labs never gate the ticket; the locker and reconstruction are scored on submit.
    extraMissing: [],
    disabled: moduleTenAssessmentState.submitted === true,
  };
}

// '' until submitted; then 'review' while the latest attempt awaits faculty,
// 'graded' once an instructor has reviewed it without sending it back.
function moduleTenCaseReviewStatus() {
  if (!moduleTenAssessmentState?.submitted) return '';
  const attempt = moduleTenUser?.latestLabAttemptByKey?.[MODULE_TEN_ASSESSMENT_KEY];
  return caseRecordAttemptStatus(attempt);
}

function moduleTenCaseRedoRequested() {
  return moduleTenUser?.openLabRedosByModuleKey?.['soc-10']?.labKey === MODULE_TEN_ASSESSMENT_KEY;
}

function moduleTenCaseRedoFeedback() {
  if (!moduleTenCaseRedoRequested()) return '';
  const items = moduleTenUser.openLabRedosByModuleKey['soc-10'].feedback || [];
  return `<div class="m01-redo-feedback" role="note">
    <strong><i class="ri-feedback-line" aria-hidden="true"></i> Instructor feedback</strong>
    ${items.length
      ? `<ul>${items.map((item) => `<li>${item.item_label ? `<strong>${esc(item.item_label)}:</strong> ` : ''}${esc(item.comment || '')}</li>`).join('')}</ul>`
      : '<p>Your instructor returned this case without written notes. Use Message Instructor if you are not sure what to change.</p>'}
  </div>`;
}

let moduleTenQuizState = null;
// Set when the learner explicitly asks to retake a knowledge check that the
// account already records as passed (see moduleTenQuizVerifiedElsewhere()).
let moduleTenQuizForceRetake = false;
let moduleTenReviewMode = false;
let moduleTenUser = null;

const MODULE_TEN_GUIDED_DEFAULT_STATE = { practiceComplete: false, practiceNotes: '', lastQuizQuestionIds: [], labProgress: {}, learnItStep: 0, caseRecord: { status: '', affectedUser: '', affectedDevice: '', severity: '', disposition: '', escalation: '', escalateTo: '', notes: '', findings: {}, submitted: false, submittedAt: '', actionHistory: [] } };
const MODULE_TEN_ASSESSMENT_DEFAULT_STATE = {
  completed: false, attempts: 0, feedback: [], validationError: '', lastSubmittedAt: '', notes: '', flags: [], labProgress: {},
  // Standard case-record ticket fields (docs/specs/MODULE_STANDARD.md §7.2).
  submitted: false, status: '', severity: '', affectedUser: '', affectedDevice: '',
  disposition: '', escalation: '', escalateTo: '', findings: {}, actionHistory: [],
  score: null, breakdown: null, showMissing: false,
};

const MODULE_TEN_GUIDED_LAB_IDS = ['guided-1', 'guided-2'];
const MODULE_TEN_ASSESSMENT_LAB_IDS = ['assessment-1', 'assessment-2', 'additional-1', 'additional-2'];

let moduleTenGuidedState = null;
let moduleTenAssessmentState = null;
let moduleTenGuidedEvidenceState = null;

// Unlock the Assessment Lab ticket so it can be sent again: after a redo, or
// after a submit whose lab_attempts row never saved. `completed` clears too,
// or moduleTenLoad() would mark the ticket submitted again.
function moduleTenReopenAssessment() {
  moduleTenAssessmentState.submitted = false;
  moduleTenAssessmentState.completed = false;
  moduleTenSaveAssessment();
}

function moduleTenLoad(user) {
  if (moduleTenUser?.email !== user?.email) { moduleTenQuizForceRetake = false; moduleTenLearnViewed = null; }
  moduleTenUser = user;
  moduleTenLearnPracticeState = LabRuntime.loadCaseState(MODULE_TEN_LEARN_PRACTICE_ID, 'soc-10', user, { answers: {}, checks: {} });
  if (!moduleTenLearnPracticeState.answers || typeof moduleTenLearnPracticeState.answers !== 'object') moduleTenLearnPracticeState.answers = {};
  if (!moduleTenLearnPracticeState.checks || typeof moduleTenLearnPracticeState.checks !== 'object') moduleTenLearnPracticeState.checks = {};
  moduleTenGuidedState = LabRuntime.loadCaseState(MODULE_TEN_GUIDED_LAB_ID, 'soc-10', user, MODULE_TEN_GUIDED_DEFAULT_STATE);
  if (moduleTenGuidedState.practiceComplete === true && !moduleTenGuidedState.caseRecord?.submitted) { moduleTenGuidedState.caseRecord.submitted = true; moduleTenGuidedState.caseRecord.submittedAt ||= new Date().toISOString(); }
  moduleTenGuidedEvidenceState = SocM10AssessmentState.load(user, MODULE_TEN_GUIDED_FIXTURE);
  moduleTenAssessmentState = LabRuntime.loadCaseState(MODULE_TEN_ASSESSMENT_LAB_ID, 'soc-10', user, MODULE_TEN_ASSESSMENT_DEFAULT_STATE);
  if (typeof moduleTenGuidedState.practiceNotes !== 'string') moduleTenGuidedState.practiceNotes = '';
  if (!Array.isArray(moduleTenGuidedState.lastQuizQuestionIds)) moduleTenGuidedState.lastQuizQuestionIds = [];
  if (typeof moduleTenAssessmentState.notes !== 'string') moduleTenAssessmentState.notes = '';
  if (!Array.isArray(moduleTenAssessmentState.feedback)) moduleTenAssessmentState.feedback = [];
  if (!Array.isArray(moduleTenAssessmentState.flags)) moduleTenAssessmentState.flags = [];
  if (!moduleTenGuidedState.labProgress || typeof moduleTenGuidedState.labProgress !== 'object') moduleTenGuidedState.labProgress = {};
  if (!moduleTenAssessmentState.labProgress || typeof moduleTenAssessmentState.labProgress !== 'object') moduleTenAssessmentState.labProgress = {};
  // Case-record migration: default any field an older saved attempt never
  // had, and treat any already-completed old-form attempt as submitted so
  // it keeps rendering "Lab Under Review" / "Lab Graded" rather than
  // re-opening a blank ticket.
  if (!moduleTenAssessmentState.findings || typeof moduleTenAssessmentState.findings !== 'object') moduleTenAssessmentState.findings = {};
  if (!Array.isArray(moduleTenAssessmentState.actionHistory)) moduleTenAssessmentState.actionHistory = [];
  ['status', 'severity', 'affectedUser', 'affectedDevice', 'disposition', 'escalation', 'escalateTo'].forEach((key) => {
    if (typeof moduleTenAssessmentState[key] !== 'string') moduleTenAssessmentState[key] = '';
  });
  if (typeof moduleTenAssessmentState.submitted !== 'boolean') moduleTenAssessmentState.submitted = false;
  if (typeof moduleTenAssessmentState.showMissing !== 'boolean') moduleTenAssessmentState.showMissing = false;
  if (moduleTenAssessmentState.completed && !moduleTenAssessmentState.submitted) moduleTenAssessmentState.submitted = true;
  // A returned attempt, or a submit whose attempt never reached the database
  // (proveItLatchIsStale), re-opens the ticket so it can be sent again.
  if (moduleTenAssessmentState.submitted === true
    && (moduleTenCaseRedoRequested() || (typeof proveItLatchIsStale === 'function' && proveItLatchIsStale(user, MODULE_TEN_ASSESSMENT_KEY)))) {
    moduleTenReopenAssessment();
  }
  // Hostnames moved to lower case (entity identity contract); keep tickets saved with the old upper-case
  // device id selected in the dropdown. Only values that match a current option ignoring case are rewritten.
  moduleTenAssessmentState.affectedDevice = moduleTenCanonicalDevice(moduleTenAssessmentState.affectedDevice, MODULE_TEN_CASE.deviceOptions);
  if (moduleTenGuidedState.caseRecord && typeof moduleTenGuidedState.caseRecord.affectedDevice === 'string') {
    moduleTenGuidedState.caseRecord.affectedDevice = moduleTenCanonicalDevice(moduleTenGuidedState.caseRecord.affectedDevice, MODULE_TEN_GUIDED_DEVICE_OPTIONS);
  }
  // Carried tool workspaces (endpoint device selection, hunt query scope) may hold the old upper-case host ids.
  if (moduleTenAssessmentState.tools) moduleTenAssessmentState.tools = moduleTenLowerHostRefs(moduleTenAssessmentState.tools, MODULE_TEN_CONSOLE_DATA);
  if (moduleTenGuidedState.tools) moduleTenGuidedState.tools = moduleTenLowerHostRefs(moduleTenGuidedState.tools, MODULE_TEN_GUIDED_CONSOLE_DATA);

  // Initialize quiz state
  if (!moduleTenQuizState) {
    const previousQuestionIds = moduleTenGuidedState.lastQuizQuestionIds || [];
    const selection = selectQuizQuestions(MODULE_TEN_QUIZ_BANKS, { previousQuestionIds, shuffleOptions: true });
    moduleTenQuizState = {
      selectedQuestions: selection.selectedQuestions,
      questionsByAnswer: selection.questionsByAnswer,
      answers: {},
      scored: false,
      attempts: 0,
      score: 0,
      bestScore: 0,
      feedback: [],
      passed: false,
    };
  }

  if (typeof markModuleContentOpened === 'function') markModuleContentOpened(user, 'soc-analyst', 'soc-10');
}

function moduleTenCanonicalDevice(value, options) {
  const match = (options || []).find((option) => option.id.toLowerCase() === String(value || '').toLowerCase());
  return match ? match.id : value;
}
// Rewrites any saved string that is exactly a dataset host written in another case (WKSTN-19 -> wkstn-19); nothing else changes.
function moduleTenLowerHostRefs(value, data) {
  const hosts = new Set(Object.values(data.tables || {}).flat().map((row) => String(row.Host || '').toLowerCase()).filter(Boolean));
  const walk = (node) => {
    if (typeof node === 'string') return node !== node.toLowerCase() && hosts.has(node.toLowerCase()) ? node.toLowerCase() : node;
    if (Array.isArray(node)) return node.map(walk);
    if (node && typeof node === 'object') return Object.fromEntries(Object.entries(node).map(([key, item]) => [key, walk(item)]));
    return node;
  };
  return walk(value);
}

function moduleTenSaveGuided() { if (moduleTenUser && moduleTenGuidedState) LabRuntime.saveCaseState(MODULE_TEN_GUIDED_LAB_ID, 'soc-10', moduleTenUser, moduleTenGuidedState); }
let moduleTenLearnViewed = null;
function moduleTenLearnItHtml() { const deck = LearnItDecks['soc-10']; return LearnItCards.render({ deck, step: moduleTenGuidedState.learnItStep || 0, viewed: moduleTenLearnViewed, done: (moduleTenGuidedState.learnItStep || 0) >= deck.length, prefix: 'm10', id: 'm10-learn-it', headingId: 'm10-learn-title', heading: 'Preserve and explain evidence', intro: 'Seven ideas for careful evidence handling.', readyHeading: 'Evidence handling, in seven ideas', readyText: 'Start with the evidence principles, then open the Guided Lab.', readyActionLabel: 'LEARN IT', finalActionLabel: 'Finish', doneHeading: 'Evidence principles ready', doneIntro: 'Open the Guided Lab to practice a bounded case.' }); }
function moduleTenWireLearnIt() { const shell = document.querySelector('.m10-shell'); if (!shell || shell.dataset.learnItWired) return; shell.dataset.learnItWired = 'true'; LearnItCards.wire(shell, { prefix: 'm10', onStep: (step) => { moduleTenGuidedState.learnItStep = step; moduleTenLearnViewed = null; moduleTenSaveGuided(); document.getElementById('m10-learn-it').outerHTML = moduleTenLearnItHtml(); }, onView: (index) => { moduleTenLearnViewed = index; document.getElementById('m10-learn-it').outerHTML = moduleTenLearnItHtml(); shell.querySelector(`[data-m10-learn-view="${index}"]`)?.focus(); } }); }
function moduleTenSaveGuidedEvidence(next = moduleTenGuidedEvidenceState) { if (moduleTenUser && next) moduleTenGuidedEvidenceState = SocM10AssessmentState.save(moduleTenUser, next, MODULE_TEN_GUIDED_FIXTURE); }
function moduleTenSaveAssessment() { if (moduleTenUser && moduleTenAssessmentState) LabRuntime.saveCaseState(MODULE_TEN_ASSESSMENT_LAB_ID, 'soc-10', moduleTenUser, moduleTenAssessmentState); }


function moduleTenGuidedSteps() {
  return [
    { title: 'Read the ticket', body: 'Review the collection request, incident context, and authorized work boundaries.', lookFor: 'The request asks for defensible evidence handling and a bounded conclusion.', lab: 'Confirm the assigned case and handoff objective.', tab: 'case', target: '.m01-ticket-id' },
    { title: 'Start from the lead', body: 'Open the collection request and the system or user it names.', lookFor: 'A lead identifies what to examine; it does not prove every proposed impact.', lab: 'Orient to the evidence request.', tab: 'alerts', target: 'tr[data-m03e-select$=":alert:REQ-6620"]' },
    { title: 'Acquire and verify artifacts', body: 'Collect relevant artifacts and preserve their source identifiers, hashes, and custody records.', lookFor: 'Acquisition details and custody events tied to each artifact.', lab: 'Build a traceable evidence set.', tab: 'evidence', target: '.m03e-table-wrap' },
    { title: 'Reconstruct the chronology', body: 'Compare timestamps and provenance, resolving conflicts before drawing conclusions.', lookFor: 'Corroborating artifacts and documented source limitations.', lab: 'Establish the supported sequence of events.', tab: 'timeline', target: '.m03e-timeline-head' },
    { title: 'Separate primary and contributing evidence', body: 'Identify which artifact directly supports a finding and which only corroborates or adds context.', lookFor: 'A direct event record versus related artifacts that support chronology.', lab: 'State the evidentiary role of each finding.', tab: 'evidence', target: '.m03e-table-wrap' },
    { title: 'Set scope and decide', body: 'State supported impact and uncertainty; assign specialist work and the next verification.', lookFor: 'Integrity is not provenance, and neither alone proves exfiltration.', lab: 'Complete the bounded case decision.', tab: 'case', target: '.m01-ticket-grid' },
    { title: 'Submit the ticket', body: 'Document custody, chronology, limits, and next owner in the ITSM ticket, then submit.', lookFor: 'A traceable handoff with a specific verification step.', lab: 'Submit the ticket when the handoff is ready.', tab: 'case', target: '.m01-ticket-actions' },
  ];
}

function moduleTenGuidedLabPanel() {
  const evidence = moduleTenGuidedEvidenceState || {};
  const complete = moduleTenGuidedState.caseRecord.submitted === true;
  const cr = moduleTenGuidedState.caseRecord;
  const steps = moduleTenGuidedSteps();
  // Move the console to the guide's tab only when the guide step changes; doing
  // it on every render yanked the learner off the tab they were working in.
  const guideStepIndex = Math.min(moduleTenGuidedState.guideStep || 0, steps.length - 1);
  if (!complete && m03eState('m10-guided').guideTabStep !== guideStepIndex) { m03eState('m10-guided').tab = steps[guideStepIndex].tab; m03eState('m10-guided').guideTabStep = guideStepIndex; moduleTenSaveGuided(); }
  const quality = (value, expected, contributing = []) => !value ? 'missed' : value === expected ? 'captured' : contributing.includes(value) ? 'contributing' : 'missed';
  const locker = Object.values(evidence.locker || {}); const timeline = evidence.timeline || []; const held = evidence.legalHold?.artifactIds || [];
  const note = (cr.notes || '').toLowerCase(); const entities = note.includes('wkstn-42') && note.includes('m.chen'); const custody = /custod|hash|integrity|provenance/.test(note); const chronology = /chronolog|timeline|event|timestamp/.test(note); const bounded = /exfiltration|unknown|unproven|limit|verify|owner/.test(note);
  const artifactQuality = locker.filter((item) => item.integrity === 'verified').length >= 4 && timeline.length >= 3 && held.length >= 2 ? 'captured' : locker.length || timeline.length || held.length ? 'contributing' : 'missed';
  const debrief = complete ? guidedLabDebrief({ story: 'The case supports a bounded chronology from acquired artifacts whose integrity and custody can be verified. Hash integrity supports that an artifact has not changed since hashing; it does not establish provenance or prove exfiltration.', fields: [
    { name: 'Ticket status', status: quality(cr.status, 'in-progress', ['pending']), note: 'Keep evidence work open until specialist verification is complete.' },
    { name: 'Affected user', status: quality(cr.affectedUser, 'm.chen', ['a.rivera']), note: 'Identify the affected user; the unopened recipient is related context.' },
    { name: 'Affected device', status: quality(cr.affectedDevice, 'wkstn-42', ['wks-fin-12']), note: 'Name the acquired workstation; the comparison device is contributing context.' },
    { name: 'Severity', status: quality(cr.severity, 'high', ['medium']), note: 'Reflect verified impact without overstating scope.' },
    { name: 'Disposition', status: quality(cr.disposition, 'true-positive', ['false-negative']), note: 'Classify the supported incident finding.' },
    { name: 'Evidence custody and chronology', status: artifactQuality, note: 'Use verified artifacts, a corroborated timeline, and documented legal hold.' },
    { name: 'Escalation and department', status: cr.escalation === 'required' && cr.escalateTo === 'guided-digital-forensics' ? 'captured' : cr.escalation === 'required' && cr.escalateTo === 'legal-hold' ? 'contributing' : 'missed', note: 'Route specialist analysis with legal hold support.' },
    { name: 'Evidence and handoff notes', status: entities && custody && chronology && bounded ? 'captured' : entities || custody || chronology || bounded ? 'contributing' : 'missed', note: 'Describe the system, custody, supported chronology, owner, and limits.' },
  ], handoff: 'A strong handoff preserves artifact identifiers and custody, distinguishes integrity from provenance, states only supported events, assigns specialist follow-up, and names the next verification.' }) : '';
  const guide = guidedLabGuide('m10', steps, { step: moduleTenGuidedState.guideStep, docked: complete ? moduleTenGuidedState.guideDocked !== false : moduleTenGuidedState.guideDocked, prefix: 'm10-guided', submitted: complete, debriefHtml: debrief });
  const consoleHtml = moduleThreeConsoleHtml('m10-guided');
  return `<section class="m10-guided-case"><p class="m10-panel-instruction">Preserve a defensible evidence set and write what its chronology supports.</p>
    ${complete ? '' : guide}
    <div class="m03e-console-host" id="m03e-console-m10-guided">${complete ? consoleHtml.replace('</header>', `${guide}</header>`) : consoleHtml}</div>
    <p class="m10-guided-status" role="status">${complete ? 'Practice submitted.' : `${moduleTenGuidedEvidenceReady() ? 'Evidence custody and chronology captured. ' : 'Continue preserving and correlating the evidence. '}Submit the ITSM ticket to complete this Guided Lab.`}</p>
  </section>`;
}

/* The Module 3 console carrying Modules 4–9 on EVD-5510, plus the Evidence
 * Locker and Reconstruction. Every artifact is a Log Search row; pinning it
 * queues it for locker intake. */
const MODULE_TEN_ARTIFACT_TABLES = {
  email_message: 'EmailEvents', mail_trace: 'EmailEvents', file: 'DeviceFileEvents', process_log: 'DeviceProcessEvents',
  registry: 'DeviceRegistryEvents', network_log: 'ProxyEvents', memory_image: 'ForensicAcquisitions', system_log: 'SystemLog',
};
// Well-known OS principals (normalized Account form) are not people: no IdentityInfo row, never the primary user.
const MODULE_TEN_BUILTIN_ACCOUNTS = new Set(['system', 'local-service', 'network-service']);
function moduleTenBuildConsoleData(fixture, caseId) {
  const s = fixture.scenario;
  const identities = [...new Set(s.artifacts.map((artifact) => artifact.account).filter((account) => account && !MODULE_TEN_BUILTIN_ACCOUNTS.has(account)))]
    .map((account) => ({ Account: account, DisplayName: account, Type: 'User', Department: 'Service owner', Owner: '—', Privileged: 'No', UsualSourceIp: '—', Notes: `Identity represented in case ${s.caseId}` }));
  const workstation = s.artifacts.find((artifact) => artifact.type === 'process_log')?.host || s.artifacts[0]?.host || '';
  const primaryUser = s.artifacts.find((artifact) => artifact.host === workstation && !MODULE_TEN_BUILTIN_ACCOUNTS.has(artifact.account))?.account || '';
  const events = s.artifacts.map((a) => m03eRow(MODULE_TEN_ARTIFACT_TABLES[a.type] || 'CaseArtifacts', a.id, a.time.slice(0, 10), a.time.slice(11, 19), {
    EventType: a.type, Account: a.account, ...(a.accountNative ? { AccountNative: a.accountNative } : {}), Host: a.host, DeviceId: a.host, Result: a.title, SourceSystem: a.source, SourceSha256: a.sourceHash, Detail: `${a.title}. ${a.detail}`,
    ...(a.acquisitionTime ? { AcquisitionTime: a.acquisitionTime } : {}), ...(a.ingestionTime ? { IngestionTime: a.ingestionTime } : {}),
  })).concat(moduleTenSourceEventRows(s), moduleTenProvenanceRows(s));
  return {
    ...m03eBuildDataset({
      caseId,
      day: s.start.slice(0, 10),
      events,
      identities,
      ips: [],
      watchlists: { Custodians: { title: 'Evidence custodians', rows: s.custodians.map((item) => ({ Custodian: item.id, Role: item.label })) } },
      alerts: [{ id: s.request.id, time: s.request.receivedAt, severity: 'High', title: `Evidence collection request for contained ${workstation}`, entities: [workstation, primaryUser], rule: s.request.text, query: `UnifiedEvents\n| where Host == "${workstation}"\n| sort by TimeGenerated asc` }],
    }),
    now: s.end,
  };
}

/* Background source/system events (fixture.scenario.sourceEvents) become rows in their native tables. */
function moduleTenSourceEventRows(s) {
  const hashes = new Map(s.artifacts.map((a) => [a.id, a.sourceHash]));
  return (s.sourceEvents || []).map((e) => m03eRow(e.table, e.id, e.time.slice(0, 10), e.time.slice(11, 19), {
    EventType: e.type, Account: e.account, ...(e.accountNative ? { AccountNative: e.accountNative } : {}), Host: e.host, DeviceId: e.host, Result: e.result, Detail: e.detail,
    ...(e.ingestionTime ? { IngestionTime: e.ingestionTime } : {}), ...(e.hashOf ? { SourceSha256: hashes.get(e.hashOf) } : {}),
  }));
}
/* Source-side provenance ledger derived from the artifacts so hashes and times can never drift apart: one export
 * record and one hash-verification record per artifact, a repeat verification for the artifacts the reconstruction
 * relies on, and the staging-to-analyst release. Event time, ingestion time and acquisition time stay distinct
 * fields. These are not the learner's actions; those live in the locker history. */
function moduleTenProvenanceRows(s) {
  const at = (iso, plusSeconds) => new Date(Date.parse(iso) + plusSeconds * 1000).toISOString().replace('.000Z', 'Z');
  const row = (id, iso, fields) => m03eRow('EvidenceCustodyLog', id, iso.slice(0, 10), iso.slice(11, 19), fields);
  const repeat = new Set(s.repeatVerificationIds || []);
  const rows = [];
  const prefix = s.id.split('-')[0];
  let n = 0;
  const custodian = s.stagingCustodian || 'ir-collection-team';
  const stagingHost = s.stagingHost || 'evidence-staging';
  s.artifacts.forEach((a, index) => {
    const coc = `COC-${s.caseId}-${a.id}`;
    const base = { Host: a.host, DeviceId: a.host, CustodyId: coc, ArtifactId: a.id, AcquisitionTime: a.acquisitionTime, EventTime: a.time, ...(a.ingestionTime ? { IngestionTime: a.ingestionTime } : {}) };
    rows.push(row(`${prefix}-CUS-${String(++n).padStart(3, '0')}`, a.acquisitionTime, { ...base, EventType: 'ArtifactExported', Account: custodian, Result: 'Exported', SourceSha256: a.sourceHash,
      CustodyFrom: 'source-system', CustodyTo: custodian, Detail: `${a.id} exported from ${a.source} by ${custodian}; source-reported SHA-256 recorded. ${coc}.` }));
    const ok = a.verificationHash === a.sourceHash;
    rows.push(row(`${prefix}-CUS-${String(++n).padStart(3, '0')}`, at(a.acquisitionTime, 120), { ...base, EventType: 'HashVerification', Account: custodian, Result: ok ? 'Match' : 'Mismatch', SourceSha256: a.verificationHash,
      Detail: ok ? `${a.id}: re-hash of the staged copy matches the source-reported hash (pass 1). ${coc}.` : `${a.id}: re-hash of the staged copy does NOT match the source-reported ${a.sourceHash.slice(0, 8)}... (pass 1); the staged copy is not reliable. ${coc}.` }));
    if (repeat.has(a.id)) {
      rows.push(row(`${prefix}-CUS-${String(++n).padStart(3, '0')}`, at(a.acquisitionTime, 480), { ...base, EventType: 'HashVerification', Account: custodian, Result: ok ? 'Match' : 'Mismatch', SourceSha256: a.verificationHash,
        Detail: ok ? `${a.id}: repeat hash check before release matches the source-reported hash (pass 2). ${coc}.` : `${a.id}: repeat hash check before release still differs from the source-reported hash (pass 2); the staged copy was not replaced. ${coc}.` }));
    }
  });
  rows.push(row(`${prefix}-CUS-${String(++n).padStart(3, '0')}`, s.stagingReleasedAt || s.request.receivedAt, { Host: stagingHost, DeviceId: stagingHost, EventType: 'CustodyRelease', Account: custodian, Result: 'Released',
    CustodyFrom: custodian, CustodyTo: 'soc-analyst', Detail: `${s.artifacts.length} staged artifacts released from ${custodian} to the SOC analyst for case ${s.caseId}; the analyst's own intake, verification, transfers and legal hold are recorded in the evidence locker.` }));
  return rows;
}
const MODULE_TEN_CONSOLE_DATA = moduleTenBuildConsoleData(SocM10AssessmentData, SocM10AssessmentData.scenario.caseId);
const MODULE_TEN_GUIDED_CASE_ID = 'CASE-106620';
const MODULE_TEN_GUIDED_REPLACEMENTS = {
  'M10-': 'M10G-', 'ART-': 'PRACT-', 'CASE-105510': 'CASE-106620', 'INC-5510': 'INC-6620', 'REQ-5510': 'REQ-6620', 'wkstn-19': 'wkstn-42',
  'DEV-WKSTN-19': 'DEV-WKSTN-42', 'mail-gw-01': 'mail-gw-02', 'proxy-01': 'proxy-02', 'j.sanders': 'm.chen',
  'wks-desk-07': 'wks-fin-12', 'jdoe': 'a.rivera', '2026-09-27': '2026-10-02', 'Q3 remittance': 'Vendor contract renewal',
  'Q3_Remittance.docm': 'Vendor_Renewal.docm', 'Q3_Payables_Summary': 'Vendor_Statement_Aug', 'Q3 payables summary': 'Vendor statement',
  'backup-srv-02': 'backup-srv-05', 'svc-backup': 'svc-vaultsync', 'm.okoye': 't.lindqvist', 'p.nair': 'd.osei', 'northwind-supply.example': 'cobaltparts.example',
  'backup.cloudvault.example': 'vault.stor-sync.example', 'erp.finance.example': 'erp.ops.example', 'edr-mgmt-01': 'edr-mgmt-02', 'news.example': 'press.example',
  'KB-2026-09': 'KB-2026-10', 'PO 4471': 'PO 3308', 'svc-memcapture': 'svc-memtool', 'svc-evidence-export': 'svc-export-agent', 'ir-collection-team': 'ir-staging-team', 'evidence-staging': 'evidence-stage-2', 'svchelp.exe': 'syncagent.exe', 'svchelp': 'syncagent', 'q3.zip': 'vendor_records.zip',
};
function moduleTenGuidedClone(value) {
  if (typeof value === 'string') return Object.entries(MODULE_TEN_GUIDED_REPLACEMENTS).reduce((text, [from, to]) => text.split(from).join(to), value);
  if (Array.isArray(value)) return value.map(moduleTenGuidedClone);
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, moduleTenGuidedClone(item)]));
  return value;
}
const MODULE_TEN_GUIDED_FIXTURE = (() => {
  const fixture = moduleTenGuidedClone(SocM10AssessmentData);
  fixture.scenario.stateKey = 'm10-guided-evidence-actions-v1';
  // Independence: the practice case must not share principals with the assessment (which uses `system`), so its
  // OS-initiated background rows run under the LOCAL SERVICE built-in instead. Account-only change; no ids or hashes.
  [...fixture.scenario.artifacts, ...fixture.scenario.sourceEvents].forEach((item) => {
    if (item.account === 'system') Object.assign(item, { account: 'local-service', accountNative: 'NT AUTHORITY\\LOCAL SERVICE' });
  });
  fixture.scenario.artifacts.forEach((artifact, index) => {
    artifact.sourceHash = String(index + 1).padStart(2, '0').repeat(32);
    artifact.verificationHash = index === 2 ? 'ee'.repeat(32) : artifact.sourceHash;
    if (artifact.reacquiredVerificationHash) artifact.reacquiredVerificationHash = artifact.sourceHash;
  });
  fixture.expectedTruth.requiredArtifactIds = ['PRACT-01', 'PRACT-02', 'PRACT-03', 'PRACT-04', 'PRACT-05', 'PRACT-07'];
  fixture.expectedTruth.mismatchArtifactId = 'PRACT-03';
  fixture.expectedTruth.specialistArtifactId = 'PRACT-09';
  fixture.expectedTruth.originalsForHold = ['PRACT-01', 'PRACT-02', 'PRACT-04', 'PRACT-07'];
  fixture.expectedTruth.chain = [...fixture.expectedTruth.requiredArtifactIds];
  fixture.expectedTruth.rootCauseArtifactIds = ['PRACT-01', 'PRACT-02', 'PRACT-03'];
  return fixture;
})();
const MODULE_TEN_DEVICES = [
  { id: 'wkstn-19', hostname: 'wkstn-19', platform: 'Windows 11', role: 'User workstation (isolated)', owner: 'j.sanders', zone: 'CORP-USER', status: 'Isolated' },
];
const MODULE_TEN_TOOL_FIXTURES = (() => {
  const s = SocM10AssessmentData.scenario;
  return {
    m04: SocConsoleTools.m04Fixture({ id: s.id, caseId: s.caseId, end: s.end, data: MODULE_TEN_CONSOLE_DATA }),
    m05: SocConsoleTools.m05Fixture({ id: s.id, stateKey: 'm10-endpoint-tools-v1', devices: MODULE_TEN_DEVICES, data: MODULE_TEN_CONSOLE_DATA }),
    m06: SocConsoleTools.m06Fixture({ id: s.id, lead: { id: 'M10-LEAD-001', type: 'evidence_request', device: 'wkstn-19', account: 'j.sanders', taskName: '—', observation: s.request.text }, devices: ['wkstn-19', 'mail-gw-01', 'proxy-01'], data: MODULE_TEN_CONSOLE_DATA, timeStart: s.start, timeEnd: s.end }),
    m07: SocConsoleTools.m07Fixture({ id: s.id, stateKey: 'm10-mail-tools-v1', start: s.start, end: s.end }),
    m08: SocConsoleTools.m08Fixture({ id: s.id, stateKey: 'm10-exposure-tools-v1', start: s.start, end: s.end }),
    m09: SocConsoleTools.m09Fixture({
      id: s.id, stateKey: 'm10-response-tools-v1', start: s.start, end: s.end,
      incident: { id: s.incidentId, title: 'wkstn-19 macro intrusion (contained)', reportedAt: '2026-09-27T09:10:00Z', sourceEntityId: 'wkstn-19', sourceEvidenceId: 'ART-03', summary: 'Macro-enabled attachment led to PowerShell execution and persistence on wkstn-19; the host is isolated.' },
      entities: [
        { id: 'wkstn-19', type: 'endpoint', hostname: 'wkstn-19', ownerAccountId: 'j.sanders', deviceId: 'DEV-WKSTN-19', status: 'isolated' },
        { id: 'j.sanders', type: 'identity', displayName: 'J. Sanders', registeredDeviceId: 'DEV-WKSTN-19', status: 'active' },
        { id: 'DEV-WKSTN-19', type: 'device', hostname: 'wkstn-19', linkedEntityId: 'wkstn-19' },
        { id: 'file-svchelp-19', type: 'file', linkedEntityId: 'wkstn-19', path: 'C:\\Users\\j.sanders\\AppData\\Roaming\\svchelp.exe' },
        { id: 'persist-svchelp-19', type: 'persistence', linkedEntityId: 'wkstn-19', name: 'svchelp' },
      ],
      edges: [
        { id: 'M10-LINK-001', from: s.incidentId, to: 'wkstn-19', relation: 'confirmed_execution', evidenceId: 'ART-03' },
        { id: 'M10-LINK-002', from: s.incidentId, to: 'j.sanders', relation: 'opened_attachment', evidenceId: 'ART-02' },
      ],
      evidence: s.artifacts.map((a) => ({ id: a.id, type: a.type, time: a.time, entityId: a.host === 'wkstn-19' ? 'wkstn-19' : 'j.sanders', summary: a.title })),
    }),
  };
})();
const MODULE_TEN_GUIDED_CONSOLE_DATA = moduleTenBuildConsoleData(MODULE_TEN_GUIDED_FIXTURE, MODULE_TEN_GUIDED_CASE_ID);
const MODULE_TEN_GUIDED_DEVICE_OPTIONS = [{ id: 'wkstn-42', text: 'wkstn-42 · isolated endpoint' }, { id: 'wks-fin-12', text: 'wks-fin-12 · unaffected comparison' }];
const MODULE_TEN_GUIDED_DEVICES = [{ id: 'wkstn-42', hostname: 'wkstn-42', platform: 'Windows 11', role: 'User workstation (isolated)', owner: 'm.chen', zone: 'CORP-FINANCE', status: 'Isolated' }];
const MODULE_TEN_GUIDED_TOOL_FIXTURES = (() => {
  const s = MODULE_TEN_GUIDED_FIXTURE.scenario;
  return {
    m04: SocConsoleTools.m04Fixture({ id: s.id, caseId: s.caseId, end: s.end, data: MODULE_TEN_GUIDED_CONSOLE_DATA }),
    m05: SocConsoleTools.m05Fixture({ id: s.id, stateKey: 'm10-guided-endpoint-tools-v1', devices: MODULE_TEN_GUIDED_DEVICES, data: MODULE_TEN_GUIDED_CONSOLE_DATA }),
    m06: SocConsoleTools.m06Fixture({ id: s.id, lead: { id: 'M10G-LEAD-001', type: 'evidence_request', device: 'wkstn-42', account: 'm.chen', taskName: '—', observation: s.request.text }, devices: ['wkstn-42', 'mail-gw-02', 'proxy-02'], data: MODULE_TEN_GUIDED_CONSOLE_DATA, timeStart: s.start, timeEnd: s.end }),
    m07: SocConsoleTools.m07Fixture({ id: s.id, stateKey: 'm10-guided-mail-tools-v1', start: s.start, end: s.end }),
    m08: SocConsoleTools.m08Fixture({ id: s.id, stateKey: 'm10-guided-exposure-tools-v1', start: s.start, end: s.end }),
    m09: SocConsoleTools.m09Fixture({
      id: s.id, stateKey: 'm10-guided-response-tools-v1', start: s.start, end: s.end,
      incident: { id: s.incidentId, title: 'wkstn-42 document intrusion (contained)', reportedAt: s.containedAt, sourceEntityId: 'wkstn-42', sourceEvidenceId: 'PRACT-03', summary: 'A document attachment led to script execution and persistence on wkstn-42; the host is isolated.' },
      entities: [
        { id: 'wkstn-42', type: 'endpoint', hostname: 'wkstn-42', ownerAccountId: 'm.chen', deviceId: 'DEV-WKSTN-42', status: 'isolated' },
        { id: 'm.chen', type: 'identity', displayName: 'M. Chen', registeredDeviceId: 'DEV-WKSTN-42', status: 'active' },
        { id: 'DEV-WKSTN-42', type: 'device', hostname: 'wkstn-42', linkedEntityId: 'wkstn-42' },
        { id: 'file-syncagent-42', type: 'file', linkedEntityId: 'wkstn-42', path: 'C:\\Users\\m.chen\\AppData\\Roaming\\syncagent.exe' },
        { id: 'persist-syncagent-42', type: 'persistence', linkedEntityId: 'wkstn-42', name: 'syncagent' },
      ],
      edges: [{ id: 'M10-LINK-GUIDED-01', from: s.incidentId, to: 'wkstn-42', relation: 'confirmed_execution', evidenceId: 'PRACT-03' }],
      evidence: s.artifacts.map((a) => ({ id: a.id, type: a.type, time: a.time, entityId: a.host === 'wkstn-42' ? 'wkstn-42' : 'm.chen', summary: a.title })),
    }),
  };
})();

function moduleTenM04Tools() {
  moduleTenAssessmentState.tools ||= {};
  if (!moduleTenAssessmentState.tools.m04?.schemaVersion) moduleTenAssessmentState.tools.m04 = SocM04AssessmentState.normalize({ assessment: moduleTenAssessmentState.tools.m04 }, MODULE_TEN_TOOL_FIXTURES.m04).assessment;
  return moduleTenAssessmentState.tools.m04;
}

// The carried ATT&CK workspace's mappings are graded against this case.
function moduleTenAttackMappings() {
  return SocM06AssessmentState.normalize(JSON.parse(JSON.stringify(moduleTenAssessmentState.tools?.m06 || {})), MODULE_TEN_TOOL_FIXTURES.m06).mappings;
}

const MODULE_TEN_CONSOLE = (() => {
  const save = () => moduleTenSaveAssessment();
  const base = { save, rerender: () => moduleTenRenderAssessment(), console: () => m03eState('m10') };
  const fx = MODULE_TEN_TOOL_FIXTURES;
  const root = () => moduleTenAssessmentState;
  return SocConsoleTools.mount('m10', {
    data: MODULE_TEN_CONSOLE_DATA,
    stateRoot: root,
    save,
    title: 'SIEM & EVIDENCE HANDLING',
    ariaLabel: 'Module 10 evidence handling assessment console',
    sourceMappings: {
      EmailEvents: { native: 'Mail gateway export (JSON)', fields: [['received', 'TimeGenerated'], ['recipient', 'Account'], ['gateway', 'Host'], ['summary', 'Detail']] },
      DeviceFileEvents: { native: 'Disk image file listing (JSON)', fields: [['time', 'TimeGenerated'], ['host', 'Host'], ['user', 'Account'], ['sha256', 'SourceSha256']] },
      DeviceProcessEvents: { native: 'Endpoint sensor process log (JSON)', fields: [['time', 'TimeGenerated'], ['host', 'Host'], ['user', 'Account'], ['summary', 'Detail']] },
      DeviceRegistryEvents: { native: 'Registry hive extract (JSON)', fields: [['time', 'TimeGenerated'], ['host', 'Host'], ['summary', 'Detail']] },
      ProxyEvents: { native: 'Web proxy log (text)', fields: [['time', 'TimeGenerated'], ['client', 'Host'], ['summary', 'Detail']] },
      ForensicAcquisitions: { native: 'Forensic acquisition record (JSON)', fields: [['time', 'TimeGenerated'], ['host', 'Host'], ['sha256', 'SourceSha256']] },
      EvidenceCustodyLog: { native: 'Evidence custody ledger (JSON)', fields: [['recorded', 'TimeGenerated'], ['custodian', 'Account'], ['system', 'Host'], ['record', 'EventType'], ['outcome', 'Result'], ['sha256', 'SourceSha256'], ['note', 'Detail']] },
    },
    packs: [
      { id: 'm04', ctx: { ...base, assessment: moduleTenM04Tools, fixture: fx.m04 } },
      { id: 'm05', ctx: { ...base, fixture: fx.m05, ...SocConsoleTools.embedded(root, 'm05', SocM05AssessmentState.normalize, fx.m05, save) } },
      { id: 'm06', ctx: { ...base, fixture: fx.m06, ...SocConsoleTools.embedded(root, 'm06', SocM06AssessmentState.normalize, fx.m06, save) } },
      { id: 'm07', ctx: { ...base, fixture: fx.m07, ui: {}, ...SocConsoleTools.embeddedBox(root, 'm07', SocM07AssessmentState.normalize, fx.m07, save) } },
      { id: 'm08', ctx: { ...base, fixture: fx.m08, ui: {}, ...SocConsoleTools.embeddedBox(root, 'm08', SocM08AssessmentState.normalize, fx.m08, save) } },
      { id: 'm09', ctx: {
        ...base, fixture: fx.m09, evidence: SocM10AssessmentData.scenario.artifacts.map((a) => ({ id: a.id, time: a.time, title: a.title, summary: a.detail })),
        routes: MODULE_TEN_CASE.departmentOptions, ...SocConsoleTools.embedded(root, 'm09', SocM09AssessmentState.normalize, fx.m09, save),
      } },
      { id: 'm10', ctx: { ...base, fixture: SocM10AssessmentData, load: () => SocM10AssessmentState.load(moduleTenUser, SocM10AssessmentData), store: (next) => SocM10AssessmentState.save(moduleTenUser, next, SocM10AssessmentData) } },
    ],
    caseView: () => moduleTenCaseTicket(),
    caseBadge: () => (moduleTenAssessmentState.submitted ? ' <i class="ri-checkbox-circle-fill" aria-hidden="true"></i>' : ''),
  });
})();

function moduleTenGuidedM04Tools() {
  moduleTenGuidedState.tools ||= {};
  if (!moduleTenGuidedState.tools.m04?.schemaVersion) moduleTenGuidedState.tools.m04 = SocM04AssessmentState.normalize({ assessment: moduleTenGuidedState.tools.m04 }, MODULE_TEN_GUIDED_TOOL_FIXTURES.m04).assessment;
  return moduleTenGuidedState.tools.m04;
}
const MODULE_TEN_GUIDED_CONSOLE = (() => {
  const save = () => moduleTenSaveGuided();
  const base = { save, rerender: () => moduleTenRenderGuided(), console: () => m03eState('m10-guided') };
  const fx = MODULE_TEN_GUIDED_TOOL_FIXTURES;
  const root = () => moduleTenGuidedState;
  return SocConsoleTools.mount('m10-guided', {
    data: MODULE_TEN_GUIDED_CONSOLE_DATA, stateRoot: root, save, idPrefix: 'guided-m10',
    title: 'SIEM & EVIDENCE HANDLING · PRACTICE', ariaLabel: 'Module 10 guided evidence handling console',
    sourceMappings: {
      EmailEvents: { native: 'Mail gateway export (JSON)', fields: [['received', 'TimeGenerated'], ['recipient', 'Account'], ['summary', 'Detail']] },
      DeviceFileEvents: { native: 'Disk image file listing (JSON)', fields: [['time', 'TimeGenerated'], ['host', 'Host'], ['user', 'Account'], ['sha256', 'SourceSha256']] },
      DeviceProcessEvents: { native: 'Endpoint sensor process log (JSON)', fields: [['time', 'TimeGenerated'], ['host', 'Host'], ['user', 'Account'], ['summary', 'Detail']] },
      DeviceRegistryEvents: { native: 'Registry hive extract (JSON)', fields: [['time', 'TimeGenerated'], ['host', 'Host'], ['summary', 'Detail']] },
      ProxyEvents: { native: 'Web proxy log (text)', fields: [['time', 'TimeGenerated'], ['client', 'Host'], ['summary', 'Detail']] },
      ForensicAcquisitions: { native: 'Forensic acquisition record (JSON)', fields: [['time', 'TimeGenerated'], ['host', 'Host'], ['sha256', 'SourceSha256']] },
      EvidenceCustodyLog: { native: 'Evidence custody ledger (JSON)', fields: [['recorded', 'TimeGenerated'], ['custodian', 'Account'], ['system', 'Host'], ['record', 'EventType'], ['outcome', 'Result'], ['sha256', 'SourceSha256'], ['note', 'Detail']] },
    },
    packs: [
      { id: 'm04', ctx: { ...base, assessment: moduleTenGuidedM04Tools, fixture: fx.m04 } },
      { id: 'm05', ctx: { ...base, fixture: fx.m05, ...SocConsoleTools.embedded(root, 'm05', SocM05AssessmentState.normalize, fx.m05, save) } },
      { id: 'm06', ctx: { ...base, fixture: fx.m06, ...SocConsoleTools.embedded(root, 'm06', SocM06AssessmentState.normalize, fx.m06, save) } },
      { id: 'm07', ctx: { ...base, fixture: fx.m07, ui: {}, ...SocConsoleTools.embeddedBox(root, 'm07', SocM07AssessmentState.normalize, fx.m07, save) } },
      { id: 'm08', ctx: { ...base, fixture: fx.m08, ui: {}, ...SocConsoleTools.embeddedBox(root, 'm08', SocM08AssessmentState.normalize, fx.m08, save) } },
      { id: 'm09', ctx: { ...base, fixture: fx.m09, evidence: MODULE_TEN_GUIDED_FIXTURE.scenario.artifacts.map((a) => ({ id: a.id, type: a.type, time: a.time, entityId: a.host === 'wkstn-42' ? 'wkstn-42' : 'm.chen', title: a.title, summary: a.detail })), routes: [{ id: 'guided-digital-forensics', text: 'Digital Forensics + Incident Lead', fit: 100 }], ...SocConsoleTools.embedded(root, 'm09', SocM09AssessmentState.normalize, fx.m09, save) } },
      { id: 'm10', ctx: { ...base, fixture: MODULE_TEN_GUIDED_FIXTURE, load: () => moduleTenGuidedEvidenceState, store: moduleTenSaveGuidedEvidence } },
    ],
    caseView: () => { const html = caseRecordPane(moduleTenGuidedState.caseRecord, {
      caseId: MODULE_TEN_GUIDED_CASE_ID, ticketType: 'Forensic evidence preservation · Incident Response',
      userOptions: [{ id: 'm.chen', text: 'm.chen · affected user' }, { id: 'a.rivera', text: 'a.rivera · delivered, unopened recipient' }],
      deviceOptions: MODULE_TEN_GUIDED_DEVICE_OPTIONS,
      departmentOptions: [{ id: 'guided-digital-forensics', text: 'Digital Forensics + Incident Lead' }, { id: 'legal-hold', text: 'Legal Hold Repository' }],
      formId: 'm10-guided-case-form', saveAttr: 'data-m10-guided-save-case', submitAttr: 'data-m10-guided-submit-case', panelId: 'm10-guided-case-panel',
      notesPlaceholder: 'Document the acquired evidence and custody, supported chronology, specialist work, and limits such as unproven exfiltration.', practiceSubmitted: true, practiceScored: true,
      practiceResult: moduleTenGuidedState.caseRecord.practiceResult, showMissing: moduleTenGuidedState.caseRecord.showMissing === true,
    }); return moduleTenGuidedState.caseRecord.submitted ? `${html}<button type="button" class="m01-reset" data-m10-guided-restart>Restart Guided Lab</button>` : html; },
  });
})();

// Instant Practice It score: each evidence-handling competency counts equally.
function moduleTenGuidedScoreItems() {
  const state = moduleTenGuidedEvidenceState || {};
  const locker = Object.values(state.locker || {});
  const cr = moduleTenGuidedState.caseRecord;
  return [
    ['Acquired at least four artifacts into the evidence locker', locker.length >= 4],
    ['Verified the integrity of every acquired artifact', locker.length > 0 && locker.every((item) => item.integrity === 'verified')],
    ['Built a supported chronology of at least three entries', (state.timeline || []).length >= 3],
    ['Placed the key artifacts on legal hold', (state.legalHold?.artifactIds || []).length >= 2],
    ['Scoped the ticket to the affected user and device', cr.affectedUser === 'm.chen' && cr.affectedDevice === 'wkstn-42'],
  ];
}
function moduleTenGuidedSubmit() {
  const cr = moduleTenGuidedState.caseRecord;
  if (cr.submitted) return;
  const at = new Date().toISOString();
  if (caseRecordMissing(cr, { departmentOptions: [{ id: 'guided-digital-forensics' }, { id: 'legal-hold' }] }).length) {
    cr.showMissing = true;
  } else {
    const result = practiceResult(moduleTenGuidedScoreItems());
    cr.showMissing = false;
    cr.practiceResult = result;
    cr.actionHistory.push({ action: `Practice scored ${result.score}% (${result.passed ? 'pass' : 'not passed'})`, at });
    if (result.passed) {
      cr.submitted = true;
      cr.submittedAt = at;
      moduleTenGuidedState.practiceComplete = true; moduleTenGuidedState.guideStep = 3; moduleTenGuidedState.guideDocked = true;
    }
  }
  moduleTenSaveGuided();
  moduleTenRenderGuided();
}
function moduleTenGuidedComplete() {
  return moduleTenGuidedState?.caseRecord?.submitted === true;
}

function moduleTenGuidedRestart() {
  const cr = moduleTenGuidedState.caseRecord;
  moduleTenGuidedState.caseRecord = { ...cr, status: 'New', affectedUser: '', affectedDevice: '', severity: '', disposition: '', escalation: '', escalateTo: '', findings: {}, notes: '', submitted: false, submittedAt: '', practiceResult: null, showMissing: false, actionHistory: [] };
  moduleTenGuidedState.practiceComplete = false; moduleTenGuidedState.guideStep = 0; moduleTenGuidedState.guideDocked = false;
  moduleTenSaveGuided(); moduleTenRenderGuided();
}

function moduleTenGuidedEvidenceReady() {
  const state = moduleTenGuidedEvidenceState || {};
  const locker = Object.values(state.locker || {});
  const held = state.legalHold?.artifactIds || [];
  const cr = moduleTenGuidedState?.caseRecord || {};
  return locker.length >= 4 && locker.every((item) => item.integrity === 'verified') && (state.timeline || []).length >= 3
    && held.length >= 2 && Boolean(cr.status && cr.affectedUser && cr.affectedDevice && cr.severity && cr.disposition && cr.escalateTo && cr.notes?.trim().length >= 40);
}

function moduleTenRenderGuided() {
  const root = document.getElementById('m10-guided-lab-dynamic');
  if (!root) return;
  root.innerHTML = moduleTenGuidedLabPanel();
  MODULE_TEN_GUIDED_CONSOLE.wire(root);
  m03eAttachEditor('m10-guided');
  moduleTenPositionGuidedGuide(root);
}

function moduleTenPositionGuidedGuide(root = document.getElementById('m10-guided-lab-dynamic')) {
  const host = root?.querySelector('#m03e-console-m10-guided');
  const tip = root?.querySelector('#m10-guided-learn-tip');
  const workspace = host?.querySelector('.m03e-workspace');
  if (!host || !tip || !workspace) return;
  tip.classList.add('is-visible');
  if (moduleTenGuidedState.caseRecord.submitted || moduleTenGuidedState.guideDocked === true) {
    host.querySelector('header')?.append(tip);
    consoleGuidePosition(tip, workspace, null);
  } else {
    workspace.prepend(tip);
    consoleGuidePosition(tip, workspace, null);
  }
}
M03E_AFTER_RENDER['m10-guided'] = function () {
  const root = document.getElementById('m10-guided-lab-dynamic');
  const host = document.getElementById('m03e-console-m10-guided');
  if (!root || !host) return;
  if (!root.querySelector('#m10-guided-learn-tip')) {
    const evidence = moduleTenGuidedEvidenceState || {};
    const complete = moduleTenGuidedState.caseRecord.submitted === true;
    const cr = moduleTenGuidedState.caseRecord;
    const steps = moduleTenGuidedSteps();
    const quality = (value, expected, contributing = []) => !value ? 'missed' : value === expected ? 'captured' : contributing.includes(value) ? 'contributing' : 'missed';
    const locker = Object.values(evidence.locker || {}); const timeline = evidence.timeline || []; const held = evidence.legalHold?.artifactIds || [];
    const note = (cr.notes || '').toLowerCase(); const entities = note.includes('wkstn-42') && note.includes('m.chen'); const custody = /custod|hash|integrity|provenance/.test(note); const chronology = /chronolog|timeline|event|timestamp/.test(note); const bounded = /exfiltration|unknown|unproven|limit|verify|owner/.test(note);
    const artifactQuality = locker.filter((item) => item.integrity === 'verified').length >= 4 && timeline.length >= 3 && held.length >= 2 ? 'captured' : locker.length || timeline.length || held.length ? 'contributing' : 'missed';
    const debrief = complete ? guidedLabDebrief({ story: 'The case supports a bounded chronology from acquired artifacts whose integrity and custody can be verified. Hash integrity supports that an artifact has not changed since hashing; it does not establish provenance or prove exfiltration.', fields: [
      { name: 'Ticket status', status: quality(cr.status, 'in-progress', ['pending']), note: 'Keep evidence work open until specialist verification is complete.' },
      { name: 'Affected user', status: quality(cr.affectedUser, 'm.chen', ['a.rivera']), note: 'Identify the affected user; the unopened recipient is related context.' },
      { name: 'Affected device', status: quality(cr.affectedDevice, 'wkstn-42', ['wks-fin-12']), note: 'Name the acquired workstation; the comparison device is contributing context.' },
      { name: 'Severity', status: quality(cr.severity, 'high', ['medium']), note: 'Reflect verified impact without overstating scope.' },
      { name: 'Disposition', status: quality(cr.disposition, 'true-positive', ['false-negative']), note: 'Classify the supported incident finding.' },
      { name: 'Evidence custody and chronology', status: artifactQuality, note: 'Use verified artifacts, a corroborated timeline, and documented legal hold.' },
      { name: 'Escalation and department', status: cr.escalation === 'required' && cr.escalateTo === 'guided-digital-forensics' ? 'captured' : cr.escalation === 'required' && cr.escalateTo === 'legal-hold' ? 'contributing' : 'missed', note: 'Route specialist analysis with legal hold support.' },
      { name: 'Evidence and handoff notes', status: entities && custody && chronology && bounded ? 'captured' : entities || custody || chronology || bounded ? 'contributing' : 'missed', note: 'Describe the system, custody, supported chronology, owner, and limits.' },
    ], handoff: 'A strong handoff preserves artifact identifiers and custody, distinguishes integrity from provenance, states only supported events, assigns specialist follow-up, and names the next verification.' }) : '';
    const guide = guidedLabGuide('m10', steps, { step: moduleTenGuidedState.guideStep, docked: complete ? moduleTenGuidedState.guideDocked !== false : moduleTenGuidedState.guideDocked, prefix: 'm10-guided', submitted: complete, debriefHtml: debrief });
    const tpl = document.createElement('template');
    tpl.innerHTML = guide;
    const fresh = tpl.content.querySelector('#m10-guided-learn-tip');
    if (fresh) root.prepend(fresh);
  }
  moduleTenPositionGuidedGuide(root);
};

function moduleTenCaseTicket() {
  const spec = moduleTenCaseSpec();
  return `${caseRecordPane(moduleTenAssessmentState, {
    ...spec,
    missing: caseRecordMissing(moduleTenAssessmentState, spec),
    formId: 'm10-assessment-form',
    saveAttr: 'data-m10-save-case',
    submitAttr: 'data-m10-submit-case',
    panelId: 'm10-case-panel',
    reviewStatus: moduleTenCaseReviewStatus(),
    beforeSubmitNote: "Check your answers first. Once you submit, you can't change the ticket until your instructor reviews it.",
    redoRequested: moduleTenCaseRedoRequested(),
    redoHtml: moduleTenCaseRedoFeedback(),
    showMissing: moduleTenAssessmentState.showMissing === true,
    lockedMessage: 'Your ticket is waiting for instructor review. You cannot change it while it is under review. If your instructor sends it back, update and resubmit it.',
  })}`;
}

function moduleTenAssessmentLabPanel() {
  return `<div class="m03e-panel" id="m10-prove-panel">
    <div class="m03e-brief"><p class="m03e-label">${caseRecordBriefLabel({ caseId: SocM10AssessmentData.scenario.caseId }, 'POST-CONTAINMENT EVIDENCE REQUEST')}</p><p>Build a defensible package for wkstn-19: preserve originals under legal hold and record source, acquisition, hashes, and custody. Reconstruct the timeline, separate fact from analysis, support root cause, map evidenced behavior to ATT&amp;CK, record unknowns, and complete the ticket.</p></div>
    <div class="m03e-console-host" id="m03e-console-m10">${moduleThreeConsoleHtml('m10')}</div>
  </div>`;
}

function moduleTenRenderAssessment() {
  const root = document.getElementById('m10-assessment-lab-dynamic');
  if (!root) return;
  root.innerHTML = moduleTenAssessmentLabPanel();
  m03eAttachEditor('m10');
}

const MODULE_TEN_OPTIONAL_LABS = [
  { title: 'Recovering and Analyzing Deleted Files on Windows Systems', detail: 'Deleted-file recovery practice', href: 'imported-labs/mission-next-labs/index.html#/track/windows-forensics/project/wf-5/lab', labId: 'assessment-1' },
  { title: 'Investigating Windows Event Logs for Security Incidents', detail: 'Windows event evidence and account activity', href: 'imported-labs/mission-next-labs/index.html#/track/windows-forensics/project/wf-1/lab', labId: 'assessment-2' },
  { title: 'Extracting and Interpreting Browser Artifacts on Windows', detail: 'Browser history and user-activity evidence', href: 'imported-labs/mission-next-labs/index.html#/track/windows-forensics/project/wf-4/lab', labId: 'additional-1' },
  { title: 'File System Security Assessment', detail: 'Permissions and file-integrity evidence', href: 'imported-labs/mission-next-labs/index.html#/track/security-assessments/project/sa-2/lab', labId: 'additional-2' },
];

function moduleTenAdditionalLabs() {
  return `<div id="m10-additional-labs">${missionNextOptionalLabsSection(10, MODULE_TEN_OPTIONAL_LABS, moduleTenAssessmentState.labProgress)}</div>`;
}

function moduleTenGetSections() {
  // Server-verified modules (finished on another device, before the 09-27
  // lab rebuild, or by admin override) read complete instead of empty.
  const verified = moduleTenUser?.remoteVerifiedModuleProgress?.['soc-10'] === true;
  return [
    { id: 'lecture', title: 'Learn It', type: 'lecture', isComplete: true, scrollId: 'm10-lecture' },
    { id: 'guided-lab', title: 'Guided Lab', type: 'lab', isComplete: verified || moduleTenGuidedComplete(), scrollId: 'm10-guided-lab' },
    { id: 'assessment-lab', title: 'Assessment Lab', type: 'review', isComplete: verified || moduleTenAssessmentState.completed, scrollId: 'm10-assessment-lab' },
    { id: 'review', title: 'Module Review', type: 'review', isComplete: true, scrollId: 'm10-review' },
    { id: 'sources', title: 'Sources & Further Reading', type: 'read', isComplete: null, scrollId: 'm10-sources', gated: false, supplemental: true },
  ];
}

function moduleTenGetQuickNavItems() {
  const sections = moduleTenGetSections();
  return sections.map((section) => ({
    id: section.id,
    title: section.title,
    kind: section.type,
    isComplete: section.isComplete,
    scrollId: section.scrollId,
  }));
}

function moduleTenQuizQuestion(selected, index) {
  const question = selected.question;
  const userAnswerId = moduleTenQuizState?.answers?.[question.id];
  const answered = userAnswerId !== undefined;
  return `<fieldset class="m10-quiz-question" data-question-id="${esc(question.id)}">
    <legend><span>${index + 1}</span> ${esc(selected.conceptTitle)}: ${esc(question.prompt)}</legend>
    <div class="m10-quiz-options">
      ${selected.shuffledOptions.map((option) => `<label>
        <input type="radio" name="q-${esc(question.id)}" value="${esc(option.id)}" ${userAnswerId === option.id ? 'checked' : ''} data-m10-quiz-answer />
        <span>${esc(option.text)}</span>
      </label>`).join('')}
    </div>
  </fieldset>`;
}

// A knowledge check can read complete on the account (server-verified module,
// synced quiz detail, or knowledge-check evidence) while this browser holds no
// answers — another device did the work, or an admin override set it. Show a
// verified summary instead of a blank 0/N form; never fabricate answers.
function moduleTenQuizVerifiedElsewhere() {
  if (moduleTenQuizForceRetake || !moduleTenQuizState || moduleTenQuizState.scored) return false;
  if (Object.keys(moduleTenQuizState.answers || {}).length > 0) return false;
  return moduleTenUser?.remoteVerifiedModuleProgress?.['soc-10'] === true
    || moduleTenUser?.remoteModuleDetail?.['soc-10']?.quizPassed === true
    || moduleTenUser?.remoteModuleEvidence?.['soc-10']?.['knowledge-check'] === true;
}

function moduleTenQuizPanel() {
  if (!moduleTenQuizState?.selectedQuestions || moduleTenQuizState.selectedQuestions.length === 0) {
    return `<div class="m10-quiz-empty" id="m10-quiz-feedback" role="status">Loading quiz…</div>`;
  }
  if (moduleTenQuizVerifiedElsewhere()) {
    return `<form class="m10-quiz-form mf-quiz-form" id="m10-quiz-form" novalidate><section class="mf-score is-pass" id="m10-quiz-feedback" tabindex="-1" aria-live="polite"><p class="mf-kicker">Module knowledge check</p><h3>Already verified complete</h3><p>This knowledge check is recorded as passed on your account. It is never re-answered automatically on a new device or browser, so nothing is shown here that wasn't actually submitted.</p><button type="button" class="mf-score-retake" data-m10-quiz-retake>Retake this knowledge check</button></section></form>`;
  }

  const selected = moduleTenQuizState.selectedQuestions;
  const answered = Object.keys(moduleTenQuizState.answers || {}).length;
  const total = selected.length;

  let feedbackHtml = '';
  if (moduleTenQuizState.scored) {
    const passed = moduleTenQuizState.score >= 70;
    feedbackHtml = `<section class="m10-quiz-score mf-score ${passed ? 'm10-quiz-pass is-pass' : 'm10-quiz-remediate is-remediate'}" id="m10-quiz-feedback" tabindex="-1" aria-live="polite">
      <div class="m10-quiz-score-heading">
        <div>
          <p class="m10-kicker">Attempt ${moduleTenQuizState.attempts} · best ${moduleTenQuizState.bestScore}/100</p>
          <h3>${moduleTenQuizState.score}/100 — ${passed ? 'Knowledge verified' : 'Use feedback and retry'}</h3>
        </div>
        <span>${moduleTenQuizState.score}</span>
      </div>
      <ul class="m10-quiz-feedback-list">
        ${(moduleTenQuizState.feedback || []).map((fb) => `<li class="${fb.correct ? 'm10-quiz-feedback-correct' : 'm10-quiz-feedback-incorrect'}">
          <i class="ri-${fb.correct ? 'checkbox-circle-fill' : 'information-line'}" aria-hidden="true"></i>
          <div>
            <strong>${fb.questionId}</strong>
            <p>${esc(fb.message)}</p>
          </div>
        </li>`).join('')}
      </ul>
      ${!passed ? `<div class="m10-quiz-actions"><button type="button" class="m10-quiz-retry" data-m10-quiz-retry><i class="ri-refresh-line" aria-hidden="true"></i> Try different questions</button></div>` : ''}
    </section>`;
  } else if (answered === total) {
    feedbackHtml = `<div class="m10-quiz-ready" id="m10-quiz-feedback" role="status">All questions answered. Submit to check your responses.</div>`;
  } else {
    feedbackHtml = `<div class="m10-quiz-empty" id="m10-quiz-feedback" role="status">Answer all ${total} questions to submit.</div>`;
  }

  return `<form class="m10-quiz-form mf-quiz-form" id="m10-quiz-form" novalidate>
    <div class="m10-panel-heading mf-panel-heading"><div><p class="m10-kicker mf-kicker">Knowledge check</p><h3 id="m10-quiz-title" tabindex="-1">Test your understanding of evidence handling and timeline reconstruction</h3></div><span>${answered}/${total} answered</span></div>
    ${selected.map((sel, idx) => moduleTenQuizQuestion(sel, idx)).join('')}
    <div class="m10-quiz-actions">
      <button class="m10-quiz-submit" type="submit" ${answered < total ? 'disabled' : ''}>
        <i class="ri-checkbox-circle-line" aria-hidden="true"></i> Check my answers
      </button>
    </div>
    ${feedbackHtml}
  </form>`;
}

const MODULE_TEN_HANDLING_STEPS = [
  { title: 'Select', q: 'Which artifacts are assigned evidence?', detail: 'Collect only what the case assigns; unassigned material stays baseline context.', gate: '' },
  { title: 'Acquire', q: 'How was it copied, and by whom?', detail: 'Record source, method, write protection, and the handler at the moment of copy.', gate: 'provenance' },
  { title: 'Verify hash', q: 'Does the image hash match the source?', detail: 'Hash source and image; a match shows the bytes are unchanged at that moment only.', gate: 'integrity' },
  { title: 'Record custody', q: 'Who held it, when, and why?', detail: 'Log each handoff with both custodians, a UTC timestamp, and seal status.', gate: 'provenance' },
  { title: 'Reconstruct timeline', q: 'What order do verified records show?', detail: 'Order events from controlled artifacts on one labelled time basis.', gate: '' },
  { title: 'State conclusion', q: 'What is supported, and what is not?', detail: 'Claim only what the controlled evidence shows; list gaps and the specialist handoff.', gate: '' }
];

function moduleTenHandlingChain() {
  const gateLabel = { provenance: 'Provenance check', integrity: 'Integrity check' };
  const gateIcon = { provenance: 'ri-user-search-line', integrity: 'ri-hashtag' };
  return `<figure class="m10-handling" id="m10-handling" aria-labelledby="m10-handling-title">
    <p class="m10-kicker">Evidence handling sequence</p>
    <h3 class="m10-handling-title" id="m10-handling-title">From selected artifact to supported conclusion</h3>
    <p class="m10-handling-note">Select a step for detail. Two different questions are checked along the way, and passing one never answers the other.</p>
    <ol class="m10-handling-chain" aria-label="Six-step evidence handling chain">
      ${MODULE_TEN_HANDLING_STEPS.map((step, index) => `<li class="m10-handling-step${step.gate ? ` m10-handling-step-${step.gate}` : ''}">
        <details>
          <summary><span class="m10-handling-num" aria-hidden="true">${index + 1}</span><span class="m10-handling-text"><strong>${esc(step.title)}</strong><span>${esc(step.q)}</span></span><i class="ri-arrow-down-s-line m10-handling-chevron" aria-hidden="true"></i></summary>
          <p>${esc(step.detail)}</p>
        </details>
        ${step.gate ? `<span class="m10-handling-chip m10-handling-chip-${step.gate}"><i class="${gateIcon[step.gate]}" aria-hidden="true"></i>${gateLabel[step.gate]}</span>` : ''}
      </li>`).join('')}
    </ol>
    <div class="m10-handling-gates">
      <div class="m10-handling-gate m10-handling-chip-provenance"><i class="ri-user-search-line" aria-hidden="true"></i><div><strong>Provenance: where did it come from, who handled it?</strong><span>Answered by acquisition notes and the custody ledger (steps 2 and 4).</span></div></div>
      <div class="m10-handling-gate m10-handling-chip-integrity"><i class="ri-hashtag" aria-hidden="true"></i><div><strong>Integrity: does the hash still match?</strong><span>Answered only by comparing hashes (step 3).</span></div></div>
    </div>
    <figcaption class="m10-sr-only">Six steps in order: select, acquire, verify hash, record custody, reconstruct timeline, state a supported conclusion. Provenance is checked at acquire and record custody. Integrity is checked at verify hash. They are separate checks: a matching hash does not prove custody, and a complete ledger does not prove the bytes are unchanged.</figcaption>
  </figure>`;
}

function moduleTenScenarioLoops() {
  return `<div class="m10-loop-grid" aria-label="Module 10 four-part learning loops">
    <article><p class="m10-kicker">Lesson 1 · Scenario</p><h4>Receive a post-containment evidence intake</h4><p>A synthetic Windows endpoint has been isolated. Registry, file-system, and deleted-file artifacts are available for intake.</p></article>
    <article><p class="m10-kicker">Lesson 1 · Theory</p><h4>Integrity, provenance, custody</h4><p>Hash meaning, UTC basis, acquisition controls, and documented handoffs answer different review questions.</p></article>
    <article><p class="m10-kicker">Lesson 1 · Knowledge check</p><h4>Choose what can be preserved</h4><p>Explain which artifacts are assigned evidence and which remain baseline context.</p></article>
    <article><p class="m10-kicker">Lesson 1 · Applied task</p><h4>Complete the Guided Lab</h4><p>Build a preserved evidence set, resolve its integrity checks, and hand off a bounded reconstruction.</p></article>
    <article><p class="m10-kicker">Lesson 2 · Scenario</p><h4>Reconstruct the impact sequence</h4><p>Compare endpoint, service-control, isolation, and baseline records from the same synthetic incident.</p></article>
    <article><p class="m10-kicker">Lesson 2 · Theory</p><h4>Map behavior only when demonstrated</h4><p>ATT&amp;CK organizes observed behavior; it does not supply missing access, operator, or lateral-movement facts.</p></article>
    <article><p class="m10-kicker">Lesson 2 · Knowledge check</p><h4>Separate fact from inference</h4><p>Use source review to test whether a relationship or technique is supported, not merely plausible.</p></article>
    <article><p class="m10-kicker">Lesson 2 · Applied task</p><h4>Complete the Assessment Lab</h4><p>Work the imported deleted-file recovery project, then write up your findings and recommended action for instructor review.</p></article>
  </div>`;
}

function moduleTenLearnPracticePanel() {
  const s = moduleTenLearnPracticeState || { answers: {}, checks: {} };
  return `<section class="m10-formative-practice" id="m10-learn-evidence-practice" aria-labelledby="m10-learn-practice-title"><p class="m10-kicker">Learn It · formative practice</p><h3 id="m10-learn-practice-title">Handle evidence with a bounded claim</h3><p>Choose the best response in each synthetic scenario. This practice is independent of both labs; passed questions stay passed when you reset unfinished work.</p>${MODULE_TEN_LEARN_PRACTICE.map((q, i) => `<fieldset><legend>${i + 1}. ${esc(q.prompt)}</legend>${q.options.map((o, j) => `<label><input type="radio" name="m10e-${q.id}" value="${j}" data-m10e-answer="${q.id}" ${Number(s.answers[q.id]) === j ? 'checked' : ''}${moduleTenLearnPracticeChecking ? ' disabled' : ''}> ${esc(o)}</label>`).join('')}${s.checks[q.id] ? `<p role="${s.checks[q.id].ok ? 'status' : 'alert'}">${esc(s.checks[q.id].ok ? `Correct. ${q.explanation}` : 'Not quite. Re-read the evidence described in the scenario and try again.')}</p>` : ''}</fieldset>`).join('')}<button type="button" data-m10e-check${moduleTenLearnPracticeChecking ? ' disabled' : ''}>Check answers</button><button type="button" data-m10e-reset${moduleTenLearnPracticeChecking ? ' disabled' : ''}>Reset unfinished practice</button>${moduleTenLearnPracticeNote ? `<p role="status">${esc(moduleTenLearnPracticeNote)}</p>` : ''}</section>`;
}
function moduleTenLearnPracticeSave(done) { try { LabRuntime.saveCaseState(MODULE_TEN_LEARN_PRACTICE_ID, 'soc-10', moduleTenUser, moduleTenLearnPracticeState, { onResult: done }); } catch (_) { if (done) done(false); } }
async function moduleTenLearnPracticeReset() {
  try { await LabRuntime.flushAllCaseStateWrites(); } catch (_) { return false; }
  const before = JSON.parse(JSON.stringify(moduleTenLearnPracticeState));
  const keep = MODULE_TEN_LEARN_PRACTICE.filter((q) => moduleTenLearnPracticeState.checks[q.id]?.ok).map((q) => q.id);
  moduleTenLearnPracticeState.answers = Object.fromEntries(keep.filter((id) => moduleTenLearnPracticeState.answers[id] !== undefined).map((id) => [id, moduleTenLearnPracticeState.answers[id]]));
  moduleTenLearnPracticeState.checks = Object.fromEntries(keep.map((id) => [id, moduleTenLearnPracticeState.checks[id]]));
  const restore = () => { moduleTenLearnPracticeState = before; };
  try { const result = await new Promise((resolve) => moduleTenLearnPracticeSave(resolve)); if (result !== true) { restore(); try { moduleTenLearnPracticeSave(); } catch (_) {} return false; } return true; } catch (_) { restore(); try { moduleTenLearnPracticeSave(); } catch (_) {} return false; }
}
function moduleTenWireLearnPractice() {
  const root = document.getElementById('m10-learn-evidence-practice'); if (!root || root.dataset.wired) return; root.dataset.wired = 'true';
  root.addEventListener('change', (event) => { const input = event.target.closest('[data-m10e-answer]'); if (!input || moduleTenLearnPracticeChecking) return; moduleTenLearnPracticeState.answers[input.dataset.m10eAnswer] = Number(input.value); delete moduleTenLearnPracticeState.checks[input.dataset.m10eAnswer]; moduleTenLearnPracticeSave(); });
  root.addEventListener('click', async (event) => {
    if (event.target.closest('[data-m10e-reset]')) { if (moduleTenLearnPracticeChecking) return; const trigger = event.target.closest('[data-m10e-reset]'); const backdrop = document.createElement('div'); backdrop.className = 'm01-reset-backdrop'; backdrop.innerHTML = '<div class="m01-reset-dialog" role="dialog" aria-modal="true" aria-labelledby="m10e-reset-title"><h3 id="m10e-reset-title">Reset unfinished practice?</h3><p>Passed questions stay complete; unfinished answers and feedback are cleared.</p><button type="button" data-m10e-confirm>Reset practice</button><button type="button" data-m10e-cancel>Cancel</button></div>'; let busy = false; let layer; const close = () => { if (busy) return; backdrop.remove(); layer?.close(false); trigger.focus(); }; backdrop.addEventListener('click', async (e) => { if (e.target.closest('[data-m10e-cancel]') || e.target === backdrop) return close(); if (!e.target.closest('[data-m10e-confirm]') || busy) return; busy = true; const ok = await moduleTenLearnPracticeReset(); busy = false; close(); moduleTenLearnPracticeNote = ok ? 'Practice reset.' : 'Reset could not be saved; your earlier work was restored.'; root.outerHTML = moduleTenLearnPracticePanel(); moduleTenWireLearnPractice(); }); document.body.appendChild(backdrop); layer = MntModal.open(backdrop.querySelector('[role="dialog"]'), { onEscape: close, initialFocus: backdrop.querySelector('[data-m10e-cancel]'), restoreFocus: null }); return; }
    if (!event.target.closest('[data-m10e-check]') || moduleTenLearnPracticeChecking) return; const missing = MODULE_TEN_LEARN_PRACTICE.some((q) => moduleTenLearnPracticeState.answers[q.id] === undefined); if (missing) { moduleTenLearnPracticeNote = 'Answer every question before checking.'; root.outerHTML = moduleTenLearnPracticePanel(); moduleTenWireLearnPractice(); return; } moduleTenLearnPracticeChecking = true; const before = JSON.parse(JSON.stringify(moduleTenLearnPracticeState)); moduleTenLearnPracticeState.checks = Object.fromEntries(MODULE_TEN_LEARN_PRACTICE.map((q) => [q.id, { ok: Number(moduleTenLearnPracticeState.answers[q.id]) === q.correct }])); let result; try { result = await new Promise((resolve) => moduleTenLearnPracticeSave(resolve)); await LabRuntime.flushAllCaseStateWrites(); } catch (_) { result = false; } if (result !== true) { moduleTenLearnPracticeState = before; moduleTenLearnPracticeNote = 'Your answers were kept, but the check could not be saved. Try again.'; } else moduleTenLearnPracticeNote = ''; moduleTenLearnPracticeChecking = false; root.outerHTML = moduleTenLearnPracticePanel(); moduleTenWireLearnPractice();
  });
}

function moduleTenVideoScript() {
  return '';
}

function moduleTenReview() {
  return `<section class="m10-review-section">
    <h3>Module concepts at a glance</h3>
    <ul>
      <li><strong>Chain-of-custody documentation:</strong> Preserved evidence requires validated acquisition controls, UTC timestamps, matching cryptographic hashes on source and image, and a complete transfer ledger with release/receipt signatures and seal condition from each custodian.</li>
      <li><strong>Hash integrity vs. provenance:</strong> Matching source and image hashes prove byte-identical sameness at acquisition. They do not establish later custody events or repair missing transfer records. Integrity and provenance are related but distinct concerns.</li>
      <li><strong>Correlation and causation:</strong> Events sharing entity and timing are correlated. Causation requires direct behavioral connection: does the source event's activity lead to the target event? Connect only evidenced relationships; separate approved baseline activity.</li>
      <li><strong>ATT&CK as a framework:</strong> Map only demonstrated techniques from your timeline. ATT&CK organizes observed behavior; it does not complete incident documentation or fill evidentiary gaps. It remains subordinate to evidence, not authoritative.</li>
      <li><strong>Bounded conclusions:</strong> State confirmed scope, observations, and unknowns explicitly. High confidence in proven facts within your dataset; high-bounded confidence for inferences; clear notes on unobserved or unmeasured segments.</li>
      <li><strong>Evidence intake authority:</strong> Accept logged originals with complete custody. Quarantine uncontrolled copies pending provenance review. Do not merge evidence without documented handoffs or destroy material beyond your authority.</li>
    </ul>
    <h3>Before you continue</h3>
    <p>Acquire evidence with validated controls, document custody, and distinguish hash integrity from provenance. Build a supported timeline, map only observed behavior to ATT&CK, and state confirmed facts, bounded conclusions, and unknowns in later investigations.</p>
  </section>`;
}

function viewModuleTen(user, program) {
  moduleTenLoad(user);
  const complete = moduleTenAssessmentState.completed === true;
  const module = program.modules['soc-10'];
  const sections = moduleTenGetSections();
  const lectureOpen = moduleTenReviewMode || !sections[0].isComplete || moduleTenGuidedState.learnItStep < LearnItDecks['soc-10'].length;
  const guidedLabOpen = moduleTenReviewMode || !sections[1].isComplete;
  const assessmentLabOpen = moduleTenReviewMode || !sections[2].isComplete;
  const reviewOpen = moduleTenReviewMode;
  const quickNavItems = moduleTenGetQuickNavItems();

  return `<div class="m10-shell">
    ${moduleTopbar(user, program)}
    <div class="mquick-nav-layout">
      ${moduleProgressShell(sections, { reviewMode: moduleTenReviewMode })}
      <main class="m10-main mf-frame">
      <section class="m10-hero mf-hero" aria-labelledby="m10-title"><div><p class="m10-kicker mf-kicker">Module 10 · ${formatHandsOnDuration(module.durationMinutes)} · independent</p><h1 id="m10-title">${esc(module.title)}</h1><p class="mf-lede">Preserve incident evidence, document custody, and reconstruct a separate case from chronology and demonstrated behavior. ATT&CK remains subordinate to the evidence as a behavior framework; it does not replace the ITSM ticket.</p></div><dl class="mf-stats" aria-label="Module lab progress"><div><dt>Guided Lab</dt><dd>${moduleTenGuidedComplete() ? 'Complete' : 'Not started'}</dd></div><div><dt>Assessment Lab</dt><dd id="m10-status">${complete ? 'Complete' : moduleTenAssessmentState.attempts ? 'In progress' : 'Not started'}</dd></div></dl></section>

      <details class="m10-section-collapsible mf-section" ${lectureOpen ? 'open' : ''}>
        <summary class="m10-section"><div class="m10-section-heading mf-section-heading"><span class="m10-section-badge mf-section-badge">1</span><div><p class="m10-kicker mf-kicker">Learn It</p><h2 id="m10-lecture">Evidence acquisition, custody, timeline reconstruction, and bounded conclusions</h2></div><span class="mf-section-toggle" aria-hidden="true"><i class="ri-arrow-down-s-line"></i></span></div></summary>
        <div class="m10-section-body mf-section-body">
          ${moduleTenLearnItHtml()}
          ${moduleTenLessonReadings()}
          ${moduleTenLearnPracticePanel()}
          <details class="m10-deep-dive mf-deep-dive"><summary>Deep Dive · evidence guide and reference notes</summary>
          <section class="m10-boundary"><i class="ri-lock-2-line" aria-hidden="true"></i><p><strong>Bounded practice:</strong> this is incident evidence handling and case documentation, not a full digital-forensics program. Acquisition and specialist examination remain with authorized specialists; each exercise contains only its assigned synthetic case dataset.</p></section>
          ${moduleTenScenarioLoops()}
          ${moduleTenHandlingChain()}
          ${moduleTenVideoScript()}
          </details>
        </div>
      </details>

      <details class="m10-section-collapsible mf-section mf-lab-section" ${guidedLabOpen ? 'open' : ''}>
        <summary class="m10-section"><div class="m10-section-heading mf-section-heading"><span class="m10-section-badge mf-section-badge">2</span><div><p class="m10-kicker mf-kicker">Practice It · Guided Lab</p><h2 id="m10-guided-lab">Forensic evidence handling practice</h2></div><span class="mf-section-toggle" aria-hidden="true"><i class="ri-arrow-down-s-line"></i></span></div></summary>
        <div class="m10-section-body mf-section-body">
          <div class="m10-boundary"><i class="ri-shield-check-line" aria-hidden="true"></i><p><strong>Practice case:</strong> Guided evidence actions and the forensic ticket save independently from the assessment.</p></div>
          <div id="m10-guided-lab-dynamic">${moduleTenGuidedLabPanel()}</div>
        </div>
      </details>

      <details class="m10-section-collapsible mf-section" ${assessmentLabOpen ? 'open' : ''}>
        <summary class="m10-section"><div class="m10-section-heading mf-section-heading"><span class="m10-section-badge mf-section-badge">3</span><div><p class="m10-kicker mf-kicker">Prove It · Assessment Lab</p><h2 id="m10-assessment-lab">Independent Windows forensics review</h2></div><span class="mf-section-toggle" aria-hidden="true"><i class="ri-arrow-down-s-line"></i></span></div></summary>
        <div class="m10-section-body mf-section-body">
          <div id="m10-assessment-lab-dynamic">${moduleTenAssessmentLabPanel()}</div>
        </div>
      </details>
      ${moduleTenAdditionalLabs()}

      <details class="m10-section-collapsible mf-section" ${reviewOpen ? 'open' : ''}>
        <summary class="m10-section"><div class="m10-section-heading mf-section-heading"><span class="m10-section-badge mf-section-badge">5</span><div><p class="m10-kicker mf-kicker">Review</p><h2 id="m10-review">Module Review</h2></div><span class="mf-section-toggle" aria-hidden="true"><i class="ri-arrow-down-s-line"></i></span></div></summary>
        <div class="m10-section-body mf-section-body">
          ${moduleTenReview()}
        </div>
      </details>

      <details class="m10-section-collapsible mf-section mf-section-supplemental" ${reviewOpen ? 'open' : ''}>
        <summary class="m10-section"><div class="m10-section-heading mf-section-heading"><span class="m10-section-badge mf-section-badge"><i class="ri-book-open-line" aria-hidden="true"></i></span><div><p class="m10-kicker mf-kicker">Sources</p><h2 id="m10-sources">Further Reading & Citation</h2></div><span class="mf-section-toggle" aria-hidden="true"><i class="ri-arrow-down-s-line"></i></span></div></summary>
        <div class="m10-section-body mf-section-body">
          ${moduleSourcesBlock(MODULE_TEN_SOURCES_LIST)}
        </div>
      </details>
    </main>
    </div>
  </div>`;
}

function moduleTenRenderQuiz() {
  const root = document.getElementById('m10-quiz-form');
  if (!root) return;
  root.innerHTML = moduleTenQuizPanel();
}

function moduleTenScoreQuiz() {
  if (!moduleTenQuizState?.selectedQuestions) return;
  const answers = moduleTenQuizState.answers || {};
  const result = scoreQuizAttempt(moduleTenQuizState.selectedQuestions, moduleTenQuizState.questionsByAnswer, answers);
  moduleTenQuizState.attempts = (moduleTenQuizState.attempts || 0) + 1;
  moduleTenQuizState.score = result.score;
  moduleTenQuizState.bestScore = Math.max(moduleTenQuizState.bestScore || 0, result.score);
  moduleTenQuizState.feedback = result.feedback;
  moduleTenQuizState.scored = true;
  moduleTenQuizState.passed = result.score >= MODULE_TEN_PASSING_SCORE;
  moduleTenGuidedState.lastQuizQuestionIds = moduleTenQuizState.selectedQuestions.map((q) => q.question.id);
  moduleTenSaveGuided();
}

function wireModuleTen() {
  moduleTenWireLearnIt();
  moduleTenWireLearnPractice();
  // Review mode toggle wiring
  const reviewToggle = document.querySelector('[data-mnav-review-toggle]');
  if (reviewToggle) {
    reviewToggle.addEventListener('click', () => {
      moduleTenReviewMode = !moduleTenReviewMode;
      const sections = moduleTenGetSections();
      const lectureOpen = moduleTenReviewMode || !sections[0].isComplete || moduleTenGuidedState.learnItStep < LearnItDecks['soc-10'].length;
      const guidedLabOpen = moduleTenReviewMode || !sections[1].isComplete;
      const assessmentLabOpen = moduleTenReviewMode || !sections[2].isComplete;
      const reviewOpen = moduleTenReviewMode;
      document.querySelectorAll('.m10-section-collapsible').forEach((details, idx) => {
        const shouldOpen = idx === 0 ? lectureOpen : idx === 1 ? guidedLabOpen : idx === 2 ? assessmentLabOpen : reviewOpen;
        details.open = shouldOpen;
      });
      reviewToggle.setAttribute('aria-pressed', moduleTenReviewMode ? 'true' : 'false');
      reviewToggle.querySelector('i').className = moduleTenReviewMode ? 'ri-eye-off-line' : 'ri-eye-line';
    });
  }

  wireModuleTenQuiz();
  wireModuleTenGuidedLab();
  wireModuleTenAssessmentLab();
}

function wireModuleTenQuiz() {
  const form = document.getElementById('m10-quiz-form');
  if (!form) return;

  form.addEventListener('change', (event) => {
    if (event.target.dataset.m10QuizAnswer) {
      const questionId = event.target.name.replace('q-', '');
      moduleTenQuizState.answers[questionId] = event.target.value;
      moduleTenRenderQuiz();
    }
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    moduleTenScoreQuiz();
    moduleTenRenderQuiz();
  });

  form.addEventListener('click', (event) => {
    if (event.target.closest('[data-m10-quiz-retake]')) {
      event.preventDefault();
      moduleTenQuizForceRetake = true;
      form.innerHTML = moduleTenQuizPanel();
      return;
    }
    if (!event.target.closest('[data-m10-quiz-retry]')) return;
    moduleTenQuizState = {
      selectedQuestions: moduleTenQuizState.selectedQuestions.map((sq) => ({ ...sq })),
      questionsByAnswer: { ...moduleTenQuizState.questionsByAnswer },
      answers: {},
      scored: false,
      attempts: moduleTenQuizState.attempts,
      score: 0,
      bestScore: moduleTenQuizState.bestScore,
      feedback: [],
      passed: false,
    };
    moduleTenRenderQuiz();
  });
}

function moduleTenRewireGuidedLabGating() {
  const root = document.getElementById('m10-guided-lab-dynamic');
  if (!root || !moduleTenGuidedState) return;
  wireMissionNextLabGating(root, moduleTenGuidedState.labProgress, () => {
    moduleTenSaveGuided();
    root.innerHTML = moduleTenGuidedLabPanel();
    moduleTenRewireGuidedLabGating();
  });
}

function moduleTenRewireAssessmentLabGating() {
  m03eAttachEditor('m10');
}

function wireModuleTenGuidedLab() {
  const root = document.getElementById('m10-guided-lab-dynamic');
  if (!root || !moduleTenGuidedState) return;
  MODULE_TEN_GUIDED_CONSOLE.wire(root);
  moduleTenPositionGuidedGuide(root);
  root.addEventListener('change', (event) => {
    const field = event.target.closest('[id$="m10-guided-case-form"] [name]');
    if (!field) return;
    if (field.name.startsWith('finding:')) moduleTenGuidedState.caseRecord.findings[field.name.slice(8)] = field.value;
    else moduleTenGuidedState.caseRecord[field.name] = field.value;
    moduleTenGuidedState.practiceComplete = moduleTenGuidedComplete();
    moduleTenSaveGuided();
  });
  root.addEventListener('click', (event) => {
    if (event.target.closest('[data-m10-guided-restart]')) { event.preventDefault(); moduleTenGuidedRestart(); return; }
    if (event.target.closest('[data-m10-guided-submit-case]')) { event.preventDefault(); moduleTenGuidedSubmit(); return; }
    if (event.target.closest('[data-m10-guided-guide-next]')) { moduleTenGuidedState.guideStep = ((moduleTenGuidedState.guideStep || 0) + 1) % moduleTenGuidedSteps().length; moduleTenSaveGuided(); const tab = moduleTenGuidedSteps()[moduleTenGuidedState.guideStep].tab; document.querySelector(`[data-m03e-tab="m10-guided:${tab}"]`)?.click(); moduleTenRenderGuided(); return; }
    if (event.target.closest('[data-m10-guided-guide-collapse]')) { moduleTenGuidedState.guideDocked = !moduleTenGuidedState.guideDocked; moduleTenSaveGuided(); moduleTenRenderGuided(); return; }
    if (event.target.closest('[data-m10-guided-save-case]')) {
      event.preventDefault();
      moduleTenGuidedState.caseRecord.actionHistory.push({ action: 'Ticket updated', at: new Date().toISOString() });
      moduleTenGuidedState.practiceComplete = moduleTenGuidedComplete();
      moduleTenSaveGuided();
      moduleTenRenderGuided();
    }
  });
}

function moduleTenFinalizeCase(root) {
  if (moduleTenAssessmentState.submitted) return;
  // Evidence locker + reconstruction live in their own case state (not in moduleTenAssessmentState); keep a copy for the instructor sheet.
  const evidenceRecord = SocM10AssessmentState.load(moduleTenUser, SocM10AssessmentData);
  const attackMappings = moduleTenAttackMappings();
  const scored = SocM10AssessmentScorer.score(evidenceRecord, SocM10AssessmentData, { mappings: attackMappings });
  const performance = { missing: caseRecordMissing(moduleTenAssessmentState, moduleTenCaseSpec()), score: scored.score, breakdown: scored.criteria, feedback: scored.review.feedback, criticalErrors: scored.criticalMisses };
  if (performance.missing.length) {
    moduleTenAssessmentState.showMissing = true;
    moduleTenSaveAssessment();
    moduleTenRenderAssessment();
    return;
  }
  moduleTenAssessmentState.showMissing = false;
  moduleTenAssessmentState.submitted = true;
  moduleTenAssessmentState.completed = true;
  moduleTenAssessmentState.attempts = (moduleTenAssessmentState.attempts || 0) + 1;
  moduleTenAssessmentState.lastSubmittedAt = new Date().toISOString();
  moduleTenAssessmentState.score = performance.score;
  moduleTenAssessmentState.breakdown = performance.breakdown;
  moduleTenAssessmentState.caseId = SocM10AssessmentData.scenario.caseId;
  moduleTenAssessmentState.scenarioId = SocM10AssessmentData.scenario.id;
  moduleTenAssessmentState.reviewPayload = { ...JSON.parse(JSON.stringify(scored)), caseId: SocM10AssessmentData.scenario.caseId, scenarioId: SocM10AssessmentData.scenario.id };
  moduleTenAssessmentState.actionHistory.push({ action: 'Submitted case for faculty review', at: moduleTenAssessmentState.lastSubmittedAt });
  if (!moduleTenAssessmentState.flags.includes('M10-ASSESSMENT-LAB-COMPLETE')) moduleTenAssessmentState.flags.push('M10-ASSESSMENT-LAB-COMPLETE');
  moduleTenSaveAssessment();
  const spec = moduleTenCaseSpec();
  if (typeof recordProveItAttempt === 'function') {
    recordProveItAttempt(moduleTenUser, MODULE_TEN_ASSESSMENT_KEY, {
      state: 'complete',
      submittedAt: moduleTenAssessmentState.lastSubmittedAt,
      rubricVersion: 'soc-m10-prove-v1',
      score: performance.score,
      result: {
        kind: 'soc-prove',
        rubric_version: scored.rubricVersion,
        breakdown: performance.breakdown,
        feedback: performance.feedback,
        review_payload: moduleTenAssessmentState.reviewPayload,
        critical_errors: performance.criticalErrors,
        case_record: moduleTenAssessmentState,
        case_display: caseRecordDisplay(moduleTenAssessmentState, spec),
        // Additive (2026-10-17, admin Submission Sheet): what the student built in the evidence locker and the ATT&CK workspace.
        evidence_record: JSON.parse(JSON.stringify(evidenceRecord)),
        attack_mappings: JSON.parse(JSON.stringify(attackMappings)),
        case_summary: caseRecordSummary(moduleTenAssessmentState, spec),
        notes: moduleTenAssessmentState.notes,
      },
    }, () => {
      moduleTenReopenAssessment();
      const status = document.getElementById('m10-status');
      if (status) status.textContent = 'In progress';
      moduleTenRenderAssessment();
    }).then((saved) => {
      if (saved && moduleTenCaseRedoRequested()) delete moduleTenUser.openLabRedosByModuleKey['soc-10'];
    });
  }
  if (typeof markModuleLabComplete === 'function') markModuleLabComplete(moduleTenUser, 'soc-analyst', 'soc-10', MODULE_TEN_ASSESSMENT_KEY);
  const status = document.getElementById('m10-status');
  if (status) status.textContent = 'Complete';
  moduleTenRenderAssessment();
}

function wireModuleTenAssessmentLab() {
  const root = document.getElementById('m10-assessment-lab-dynamic');
  if (!root || !moduleTenAssessmentState) return;
  MODULE_TEN_CONSOLE.wire(root);
  moduleTenRewireAssessmentLabGating();
  const wireOptional = () => {
    const optional = document.getElementById('m10-additional-labs');
    if (optional) wireMissionNextLabGating(optional, moduleTenAssessmentState.labProgress, () => {
      moduleTenSaveAssessment();
      optional.outerHTML = moduleTenAdditionalLabs();
      wireOptional();
    });
  };
  wireOptional();
  root.addEventListener('click', (event) => {
    if (event.target.closest('[data-m10-submit-case]')) { moduleTenFinalizeCase(root); return; }
    if (event.target.closest('[data-m10-save-case]')) {
      moduleTenAssessmentState.actionHistory.push({ action: 'Saved case', at: new Date().toISOString() });
      moduleTenSaveAssessment();
      moduleTenRenderAssessment();
    }
  });
  root.addEventListener('change', (event) => {
    if (event.target.id !== 'm10-assessment-form' && !event.target.closest('#m10-assessment-form')) return;
    const { name, value } = event.target;
    if (!name || !caseRecordApply(moduleTenAssessmentState, name, value)) return;
    moduleTenAssessmentState.actionHistory.push({ action: `Updated ${name}`, at: new Date().toISOString() });
    moduleTenSaveAssessment();
    moduleTenRenderAssessment();
  });
  root.addEventListener('input', (event) => {
    if (event.target.tagName === 'TEXTAREA' && event.target.name === 'notes' && event.target.closest('#m10-assessment-form')) {
      caseRecordApply(moduleTenAssessmentState, 'notes', event.target.value);
      moduleTenSaveAssessment();
      caseRecordRefreshPanel(moduleTenCaseTicket());
    }
  });
}

registerModuleLab({ program: 'soc-analyst', moduleNumber: 10, moduleKey: 'soc-10', view: viewModuleTen, wire: wireModuleTen, sections: moduleTenGetSections });
