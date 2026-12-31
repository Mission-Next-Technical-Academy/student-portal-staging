/* Module 09 — semi-independent incident response.
 * All people, systems, addresses, and evidence are synthetic and browser-local.
 */

const MODULE_NINE_LAB_ID = 'm09-proportional-response-v1';
const MODULE_NINE_FLAG = 'M09-INCIDENT-RESPONSE-COMPLETE';
const MODULE_NINE_CATALOG_LAB_KEY = 'lab-active-incident';
const MODULE_NINE_PASSING_SCORE = 70;
const MODULE_NINE_CATALOG_MODULE = LABS.find((item) => item.key === MODULE_NINE_CATALOG_LAB_KEY);
const MODULE_NINE_LIFECYCLE_PHASES = [
  { id: 'prepare', icon: 'ri-tools-line', title: 'Prepare', description: 'Define roles, logging, playbooks, access, communications, and backups before an incident.' },
  { id: 'detect-analyze', icon: 'ri-search-eye-line', title: 'Detect & analyze', description: 'Validate the signal, determine what happened, estimate scope and impact, and declare an incident when warranted.' },
  { id: 'contain', icon: 'ri-shield-keyhole-line', title: 'Contain', description: 'Limit harm-for example, revoke a session or isolate a device-under an approved playbook.' },
  { id: 'eradicate', icon: 'ri-delete-bin-6-line', title: 'Eradicate', description: 'Remove the cause and attacker foothold, such as malware, persistence, or stolen credentials.' },
  { id: 'recover', icon: 'ri-refresh-line', title: 'Recover', description: 'Restore normal operations carefully, monitor for recurrence, and confirm controls are working.' },
  { id: 'learn', icon: 'ri-lightbulb-flash-line', title: 'Learn', description: 'Capture lessons, improve detections and playbooks, and assign follow-up actions.' },
];

/*
 * Shared evidence-set contract (Sprint 10 / Module 09).
 * Modules 10, 11, and 12 may consume this browser-local, synthetic case by
 * stable incident/evidence IDs. The contract deliberately records observed
 * facts and boundaries, not real IOCs, victims, operators, or attribution.
 */
const MISSION_NEXT_M09_EVIDENCE_CONTRACT = {
  contractVersion: 'm09-ransomware-evidence-v1',
  organization: 'Mission Next Labs',
  incidentId: 'INC-4937',
  title: 'Operation Cedar Lock — active ransomware response',
  status: 'contained-in-lab-slice',
  entities: { endpoint: 'ws-173', account: 'acct-173', fileServer: 'fs-02' },
  timeBasis: 'Synthetic UTC training timeline; all addresses are documentation-range fixtures.',
  confirmed: ['ws-173 encryption activity', 'acct-173 suspicious remote session', 'fs-02 service disruption'],
  notEstablished: ['enterprise-wide compromise', 'data exfiltration', 'specific operator identity', 'real-world victim or IOC match'],
  evidenceIds: ['M09-E01', 'M09-E02', 'M09-E03', 'M09-E04', 'M09-E05', 'M09-E06', 'M09-E07', 'M09-E08'],
  consumerSlices: {
    module10: ['M09-E01', 'M09-E02', 'M09-E03', 'M09-E04', 'M09-E05'],
    module11: ['M09-E01', 'M09-E03', 'M09-E06', 'M09-E07', 'M09-E08'],
    module12: ['M09-E01', 'M09-E02', 'M09-E03', 'M09-E04', 'M09-E05', 'M09-E06', 'M09-E07', 'M09-E08'],
  },
};
if (typeof window !== 'undefined') window.MISSION_NEXT_M09_EVIDENCE_CONTRACT = MISSION_NEXT_M09_EVIDENCE_CONTRACT;

const MODULE_NINE_SOURCES = {
  endpoint: {
    label: 'Endpoint activity',
    icon: 'ri-computer-line',
    prompt: 'Decide which endpoint records establish active impact, containment status, and the affected host.',
    rows: [
      { id: 'M09-E01', time: '10:02', entity: 'ws-173', title: 'Ransomware encryption activity detected', summary: 'unsigned worker renamed documents; 37 files changed in 90 seconds', detail: 'The endpoint sensor reports rapid file-encryption behavior in the user profile. This is a synthetic behavior record, not a real malware sample or hash.', relevant: true },
      { id: 'M09-E02', time: '10:04', entity: 'ws-173', title: 'Recovery service stopped', summary: 'shadow-copy service stop request observed', detail: 'A process on ws-173 requested a recovery-service stop shortly after encryption began. The record supports impact behavior; it does not prove every recovery point was deleted.', relevant: true },
      { id: 'M09-E03', time: '10:06', entity: 'ws-173', title: 'Endpoint isolation succeeded', summary: 'network isolation playbook completed; local process remained active', detail: 'Isolation limits network spread but does not itself stop local encryption or prove the host is clean.', relevant: true },
      { id: 'M09-E04', time: '10:09', entity: 'ws-173', title: 'Known-good workstation baseline', summary: 'managed backup agent completed before the incident window', detail: 'The signed backup process ran during its approved window and is included as a benign comparison record.', relevant: false },
    ],
  },
  identity: {
    label: 'Identity sessions',
    icon: 'ri-user-shared-line',
    prompt: 'Correlate the account activity to the impact window without treating every successful sign-in as hostile.',
    rows: [
      { id: 'M09-E05', time: '09:58', entity: 'acct-173', host: 'ws-173', title: 'Interactive sign-in from managed workstation', summary: '192.0.2.173 · ws-173 · MFA satisfied', detail: 'The account authenticated from its registered workstation before the impact behavior.', relevant: false },
      { id: 'M09-E06', time: '10:05', entity: 'acct-173', host: 'unmanaged-173', title: 'Unfamiliar remote session overlaps encryption', summary: '203.0.113.173 · unmanaged client', detail: 'The session overlaps the ws-173 encryption window. It is correlation evidence, not proof of operator identity.', relevant: true },
      { id: 'M09-E07', time: '10:11', entity: 'acct-173', title: 'Account owner denied the remote session', summary: 'Synthetic service-desk callback SD-4937', detail: 'The account owner confirmed the workstation was in use but denied the unmanaged client session.', relevant: true },
    ],
  },
  scope: {
    label: 'Network & scope',
    icon: 'ri-node-tree',
    prompt: 'Use network and scoping results to bound the response. Absence in this small dataset is not proof of enterprise safety.',
    rows: [
      { id: 'M09-E08', time: '10:12', entity: 'fs-02', title: 'File-share availability degraded', summary: 'one synthetic share unavailable; no confirmed second host encryption', detail: 'The file server reports a service interruption during the ws-173 incident window. Current data does not establish file-level encryption on fs-02 or broader lateral movement.', relevant: true },
      { id: 'M09-E09', time: '10:15', entity: 'Scoped search', title: 'No second endpoint matched the impact behavior', summary: 'encryption pattern searched across the assigned lab slice', detail: 'The bounded search supports one confirmed endpoint. Continue monitoring; do not claim the wider environment is clean.', relevant: true },
      { id: 'M09-E10', time: '10:18', entity: 'Data access check', title: 'No exfiltration evidence in assigned slice', summary: 'synthetic egress review returned no matching transfer record', detail: 'Current evidence does not show data exfiltration. This limits demonstrated impact, not attacker intent.', relevant: false },
    ],
  },
};

const MODULE_NINE_EXPECTED_EVIDENCE = ['M09-E01', 'M09-E02', 'M09-E03', 'M09-E06', 'M09-E07', 'M09-E08', 'M09-E09'];

// Prove It case — the standard ticket for INC-4937, authored from the same
// evidence contract above (ws-173 / acct-173 / fs-02). Classification and
// scope keep the module's original analysis decisions as ticket findings;
// the response-plan phases render as findingsHtml; escalation replaces the
// old escalation-path radio with the standard Escalation required + Route
// to Department fields.
const MODULE_NINE_ENTITY_ROSTER = {
  users: [
    { id: 'acct-173', tier: 'principal' },
    { id: 'svc-backup', tier: 'pivot' },
    { id: 'acct-045', tier: 'noise' },
    { id: 'acct-220', tier: 'noise' },
    { id: 'acct-338', tier: 'noise' },
    { id: 'guest-311', tier: 'noise' },
  ],
  devices: [
    { id: 'ws-173', tier: 'principal' },
    { id: 'fs-02', tier: 'pivot' },
    { id: 'ws-054', tier: 'noise' },
    { id: 'ws-311', tier: 'noise' },
    { id: 'print-08', tier: 'noise' },
    { id: 'db-02', tier: 'noise' },
  ],
};
const MODULE_NINE_DEPARTMENT_OPTIONS = [
  { id: 'ir-lead-owners', text: 'Incident Lead + Endpoint/Identity Owners', fit: 100, note: 'Authorized to execute eradication and validate recovery.' },
  { id: 'service-desk', text: 'Service Desk (no incident escalation)', fit: 15, note: 'Not equipped for active ransomware response.', bounce: 'Returned — active encryption and an unauthorized session require incident-lead escalation, not the service desk.' },
  { id: 'exec-comms', text: 'Executive Communications (public breach notice)', fit: 5, note: 'Exceeds Tier 1 authority before scope is validated.', bounce: 'Returned — a public notice exceeds Tier 1 authority and the currently bounded scope.' },
];
const MODULE_NINE_CLASSIFICATION_OPTIONS = [
  { id: 'ransomware-impact', text: 'Active ransomware impact with identity overlap' },
  { id: 'endpoint-only', text: 'Endpoint impact only; identity and service signals are unrelated' },
  { id: 'benign', text: 'Benign maintenance activity' },
];
const MODULE_NINE_SCOPE_OPTIONS = [
  { id: 'bounded-three', text: 'ws-173 and acct-173 confirmed; fs-02 disruption observed; broader compromise is not established' },
  { id: 'fleet-wide', text: 'The full endpoint fleet and every identity are compromised' },
  { id: 'none', text: 'No affected entities because the second payload was blocked' },
];
// Answer key — kept in module data, never shown live in Prove It.
const MODULE_NINE_ANSWER_KEY = { severity: 'critical', disposition: 'true-positive', escalateTo: 'ir-lead-owners', classification: 'ransomware-impact', scope: 'bounded-three' };

const MODULE_NINE_QUIZ_BANKS = [
  {
    conceptId: 'cross-source-correlation',
    conceptTitle: 'Cross-source correlation',
    questions: [
      {
        id: 'm09-q-corr-1',
        prompt: 'An endpoint runs a script at 09:14. At 09:18 a token refresh for an account appears from another country. Before treating these as one incident, what should you check first?',
        options: [
          { id: 'a', text: 'Whether both share a device or account and fit one story.' },
          { id: 'b', text: 'Nothing more; four minutes apart is close enough to link.' },
          { id: 'c', text: 'Only the token refresh, since scripts run on endpoints daily.' },
          { id: 'd', text: 'Which team owns each alert, so each can be closed alone.' },
        ],
        correctId: 'a',
        feedbackCorrect: 'Correct. Timing is only a clue. Look for a shared device or account and behavior that fits a single story.',
        feedbackIncorrect: 'Close timing is a starting clue, not proof. Correlation needs a shared entity plus supporting context.',
      },
      {
        id: 'm09-q-corr-2',
        prompt: 'Two laptops contact the same external IP. One did it from the web browser during normal browsing; the other from an unsigned program nobody recognizes. What does the shared IP tell you?',
        options: [
          { id: 'a', text: 'Both laptops are in one attack because they share the IP.' },
          { id: 'b', text: 'On its own, little; the program context sets them apart.' },
          { id: 'c', text: 'Neither laptop matters, since shared IPs are always noise.' },
          { id: 'd', text: 'The browsing laptop is the source, since it is more common.' },
        ],
        correctId: 'b',
        feedbackCorrect: 'Correct. A shared indicator is weak by itself. The unsigned program is the context worth investigating.',
        feedbackIncorrect: 'A shared address alone proves little either way. Compare the behavior behind each connection.',
      },
      {
        id: 'm09-q-corr-3',
        prompt: 'An endpoint alert shows a file downloaded and run. Separately, an identity alert shows a sign-in from an unusual location in the same hour. What should you confirm before escalating them as one incident?',
        options: [
          { id: 'a', text: 'That both alerts came from tools with high confidence scores.' },
          { id: 'b', text: 'That the unusual location is a country flagged as risky.' },
          { id: 'c', text: 'That they share an account or device and fit one sequence.' },
          { id: 'd', text: 'That the user has not reported the laptop lost or stolen.' },
        ],
        correctId: 'c',
        feedbackCorrect: 'Correct. Endpoint and identity alerts fire independently. Link them through a shared account or device and a sequence that makes sense.',
        feedbackIncorrect: 'Confidence scores and locations do not join two alerts. A shared entity and a coherent order of events do.',
      },
      {
        id: 'm09-q-corr-4',
        prompt: 'You have three records: an unsigned program renaming files on ws-401, a remote session for acct-401 (the account that signs in on ws-401) from an unmanaged computer, and the owner denying that session. What makes this correlation strong?',
        options: [
          { id: 'a', text: 'The program record alone, since execution is always the cause.' },
          { id: 'b', text: 'The owner\'s denial alone, since users know their own activity.' },
          { id: 'c', text: 'Any single record, as long as its alert is rated high.' },
          { id: 'd', text: 'Separate sources pointing at one device, account, and time.' },
        ],
        correctId: 'd',
        feedbackCorrect: 'Correct. Independent sources agreeing on the same device, account, and time window make coincidence unlikely.',
        feedbackIncorrect: 'No single record carries the case. Strength comes from several independent sources sharing entities and timing.',
      },
    ],
  },
  {
    conceptId: 'scoping-uncertainty',
    conceptTitle: 'Scoping and uncertainty',
    questions: [
      {
        id: 'm09-q-scope-1',
        prompt: 'Malware is confirmed on one laptop in a 150-device department. Your data covers 4 hours and part of the network. What is accurate to report?',
        options: [
          { id: 'a', text: 'The department is compromised; assume all 150 are infected.' },
          { id: 'b', text: 'One laptop confirmed; spread beyond it is unproven by this data.' },
          { id: 'c', text: 'No incident, since only one of the 150 devices is affected.' },
          { id: 'd', text: 'The rest of the department is clean, since nothing matched.' },
        ],
        correctId: 'b',
        feedbackCorrect: 'Correct. State what is confirmed and what this limited data cannot show.',
        feedbackIncorrect: 'Report the confirmed device and the limits of your data. Do not inflate the scope or declare the rest clean.',
      },
      {
        id: 'm09-q-scope-2',
        prompt: 'You search all available logs for the attacker\'s behavior and get zero matches. A manager asks, "So no other systems are affected?" What do you say?',
        options: [
          { id: 'a', text: 'Yes; searching every available log rules out other systems.' },
          { id: 'b', text: 'Yes, as long as the search tool comes from a trusted vendor.' },
          { id: 'c', text: 'Nothing can be said until an executive approves the wording.' },
          { id: 'd', text: 'No matches in the data searched; coverage gaps remain.' },
        ],
        correctId: 'd',
        feedbackCorrect: 'Correct. A search covers only what was collected. Name its limits instead of claiming the environment is clean.',
        feedbackIncorrect: 'Unlogged devices, deleted older logs, and different attacker behavior can all hide from a search. Report what was searched and found.',
      },
      {
        id: 'm09-q-scope-3',
        prompt: 'Evidence confirms one endpoint and one account are compromised; nothing else is confirmed yet. How do you frame the response?',
        options: [
          { id: 'a', text: 'Act on those two, keep watching for matches, defer wider claims.' },
          { id: 'b', text: 'Act on those two, assume the rest is clean, and stop monitoring.' },
          { id: 'c', text: 'Treat the whole infrastructure as compromised, to be safe.' },
          { id: 'd', text: 'Wait to act until lateral movement is proven or ruled out.' },
        ],
        correctId: 'a',
        feedbackCorrect: 'Correct. Respond fully to what is confirmed and keep looking for signs that the scope is larger.',
        feedbackIncorrect: 'Avoid both extremes and avoid waiting. Act on the confirmed entities while monitoring continues.',
      },
      {
        id: 'm09-q-scope-4',
        prompt: 'After containment, a search finds no further matches and the team wants to declare the environment clean. What is the professional position?',
        options: [
          { id: 'a', text: 'Agree; finding no matches proves the attacker is gone.' },
          { id: 'b', text: 'Refuse to report anything until a full forensic audit.' },
          { id: 'c', text: 'Report the search scope and result; keep monitoring.' },
          { id: 'd', text: 'Accept it and switch off extra monitoring to save effort.' },
        ],
        correctId: 'c',
        feedbackCorrect: 'Correct. Share exactly what was searched and found, and recommend continued monitoring.',
        feedbackIncorrect: 'Absence of evidence in a limited search is not proof of absence, but it is still a result worth reporting with its limits.',
      },
    ],
  },
  {
    conceptId: 'response-phase-discipline',
    conceptTitle: 'Incident response phase discipline',
    questions: [
      {
        id: 'm09-q-phase-1',
        prompt: 'You isolated an infected laptop and it can no longer reach the network. What comes next?',
        options: [
          { id: 'a', text: 'Reconnect it so the user can get back to work right away.' },
          { id: 'b', text: 'Delete its logs so the attacker cannot see what you found.' },
          { id: 'c', text: 'Remove the malware and persistence, patch, then validate.' },
          { id: 'd', text: 'Wipe the disk at once, before anyone collects evidence.' },
        ],
        correctId: 'c',
        feedbackCorrect: 'Correct. Containment buys time; eradication removes the cause. Validation comes before recovery.',
        feedbackIncorrect: 'Isolation does not remove the cause. Next is eradication, with evidence preserved, not reconnection or destroying records.',
      },
      {
        id: 'm09-q-phase-2',
        prompt: 'During eradication you learn the attacker also stole the user\'s password. Which split of actions is right?',
        options: [
          { id: 'a', text: 'Eradicate: reset the password. Recover: re-enable, then monitor.' },
          { id: 'b', text: 'Eradicate: leave the password. Recover: reset it after reconnecting.' },
          { id: 'c', text: 'Eradicate: re-enable the account. Recover: reset the password.' },
          { id: 'd', text: 'Eradicate: no account work. Recover: restore service right away.' },
        ],
        correctId: 'a',
        feedbackCorrect: 'Correct. Resetting a stolen password removes the attacker\'s way back in; re-enabling the account restores service, with closer monitoring.',
        feedbackIncorrect: 'Removing attacker access, including stolen passwords, is eradication. Giving the user access back is recovery.',
      },
      {
        id: 'm09-q-phase-3',
        prompt: 'Malware is removed, patches are applied, and the password is reset. Can you reconnect the laptop now?',
        options: [
          { id: 'a', text: 'Yes, because every eradication task has been completed.' },
          { id: 'b', text: 'Yes, if the business says it needs the laptop back urgently.' },
          { id: 'c', text: 'No; an infected laptop must stay isolated permanently.' },
          { id: 'd', text: 'Not yet; first confirm it is clean, patched, and healthy.' },
        ],
        correctId: 'd',
        feedbackCorrect: 'Correct. Recovery waits for evidence that eradication worked, not just a finished task list.',
        feedbackIncorrect: 'Completed tasks are not proof. Validate the result before recovery, and recovery is still the goal.',
      },
      {
        id: 'm09-q-phase-4',
        prompt: 'Recovery is complete and users are working again. Why hold a lessons-learned review?',
        options: [
          { id: 'a', text: 'To decide which staff member caused the incident.' },
          { id: 'b', text: 'To improve detections, playbooks, and controls.' },
          { id: 'c', text: 'It is optional once service and users are back.' },
          { id: 'd', text: 'To build a complaint against a security tool vendor.' },
        ],
        correctId: 'b',
        feedbackCorrect: 'Correct. The review is for improvement, not blame, so the next incident goes better.',
        feedbackIncorrect: 'The review looks for what slowed detection or response and fixes it; it is not about blame.',
      },
    ],
  },
  {
    conceptId: 'proportionate-severity',
    conceptTitle: 'Proportionate severity classification',
    questions: [
      {
        id: 'm09-q-sev-1',
        prompt: 'Malware runs on one employee laptop, and an unfamiliar session uses that employee\'s account. No data access or spread is seen. On a low/medium/high/critical scale, what fits?',
        options: [
          { id: 'a', text: 'Critical, because any malware execution is the top level.' },
          { id: 'b', text: 'Low, because it is only one laptop and can wait a day.' },
          { id: 'c', text: 'Informational, because no data access has been observed.' },
          { id: 'd', text: 'High: confirmed and urgent, but limited in its scope.' },
        ],
        correctId: 'd',
        feedbackCorrect: 'Correct. A confirmed incident needs prompt action; the small scope keeps it below critical for now.',
        feedbackIncorrect: 'Weigh impact, scope, and criticality together. Confirmed compromise is urgent, but one device and account is a limited scope.',
      },
      {
        id: 'm09-q-sev-2',
        prompt: 'The attacker then uses that laptop to reach a database of customer financial records. What happens to severity?',
        options: [
          { id: 'a', text: 'It rises to critical: spread to a sensitive, vital system.' },
          { id: 'b', text: 'It stays high, since only one laptop was infected directly.' },
          { id: 'c', text: 'It drops to medium, since database incidents are common.' },
          { id: 'd', text: 'It drops to low, since no data is shown leaving yet.' },
        ],
        correctId: 'a',
        feedbackCorrect: 'Correct. Scope grew and the data is sensitive, so the rating rises. Ratings change as evidence changes.',
        feedbackIncorrect: 'Severity follows the evidence. Reaching a critical system with sensitive data raises both scope and criticality.',
      },
      {
        id: 'm09-q-sev-3',
        prompt: 'Endpoint protection blocked a malicious file before it ran. How does that affect your handling?',
        options: [
          { id: 'a', text: 'Close it with no review, since the file never ran.' },
          { id: 'b', text: 'Rate it critical anyway, since the file was malicious.' },
          { id: 'c', text: 'Lower impact, but still find how the file got there.' },
          { id: 'd', text: 'Ignore it, since blocked files are not security events.' },
        ],
        correctId: 'c',
        feedbackCorrect: 'Correct. The block lowered the impact, but someone targeted the device, so the delivery path still needs investigating.',
        feedbackIncorrect: 'A block reduces impact; it does not explain how the file arrived or whether it will come back.',
      },
      {
        id: 'm09-q-sev-4',
        prompt: 'Your team rates an incident high. How should that rating set the response timeline?',
        options: [
          { id: 'a', text: 'Wait until the next business day, since it is not critical.' },
          { id: 'b', text: 'Use the targets your response plan sets for high incidents.' },
          { id: 'c', text: 'Take every possible action at once, whatever the cost.' },
          { id: 'd', text: 'It does not; each analyst sets their own working pace.' },
        ],
        correctId: 'b',
        feedbackCorrect: 'Correct. The organization\'s plan says how fast each level is acknowledged, contained, and escalated.',
        feedbackIncorrect: 'Severity sets the pace through the response plan\'s targets, not personal judgment or panic.',
      },
    ],
  },
  {
    conceptId: 'escalation-handoff',
    conceptTitle: 'Escalation and handoff communication',
    questions: [
      {
        id: 'm09-q-hand-1',
        prompt: 'As a Tier 1 responder you confirmed the scope and isolated a laptop under the playbook. A file share now needs restoring, which the server team owns. What do you do?',
        options: [
          { id: 'a', text: 'Escalate your evidence and the restore request to the owner.' },
          { id: 'b', text: 'Restore the share yourself, since you know the case best.' },
          { id: 'c', text: 'Wait until the server team notices the outage themselves.' },
          { id: 'd', text: 'Close your ticket, since your containment step is done.' },
        ],
        correctId: 'a',
        feedbackCorrect: 'Correct. Restoring a server is beyond Tier 1 authority, so you escalate with evidence and a clear request.',
        feedbackIncorrect: 'Tier 1 starts pre-approved containment and escalates the rest to the people with authority to do it.',
      },
      {
        id: 'm09-q-hand-2',
        prompt: 'Which handoff lets the incident lead act without redoing your work?',
        options: [
          { id: 'a', text: 'A short note that an incident exists, with details to follow.' },
          { id: 'b', text: 'Every alert from your shift, so the lead can pick what matters.' },
          { id: 'c', text: 'Exact entities, key evidence, actions taken, and your requests.' },
          { id: 'd', text: 'A statement that the incident is resolved and needs nothing.' },
        ],
        correctId: 'c',
        feedbackCorrect: 'Correct. Name the entities, cite the evidence, record what was done, and say what you need and from whom.',
        feedbackIncorrect: 'A handoff should let the next team continue at once. Vague notes and raw alert dumps make them start over.',
      },
      {
        id: 'm09-q-hand-3',
        prompt: 'There are three file servers. Your handoff says "isolate the file server", but the affected one is fs-03. What is the risk?',
        options: [
          { id: 'a', text: 'None; the lead can work out which server you meant.' },
          { id: 'b', text: 'The wrong server may be isolated while fs-03 keeps running.' },
          { id: 'c', text: 'The handoff will be rejected because it is too short.' },
          { id: 'd', text: 'Precision only matters in the final incident report.' },
        ],
        correctId: 'b',
        feedbackCorrect: 'Correct. Responders act on exactly what you write; a vague name can hit the wrong machine.',
        feedbackIncorrect: 'Responders act on your words, often fast. A vague host name can isolate the wrong system and leave the affected one running.',
      },
      {
        id: 'm09-q-hand-4',
        prompt: 'Which line should you leave out of your handoff?',
        options: [
          { id: 'a', text: 'The evidence IDs that support the confirmed scope.' },
          { id: 'b', text: 'The containment action taken and whether it worked.' },
          { id: 'c', text: 'The condition that must be met before recovery.' },
          { id: 'd', text: 'A guess that the rest of the network is probably clean.' },
        ],
        correctId: 'd',
        feedbackCorrect: 'Correct. Guesses about the wider environment do not belong in a handoff; state facts and their limits.',
        feedbackIncorrect: 'Evidence, actions with results, and the recovery condition all belong. An unsupported claim about the wider network does not.',
      },
    ],
  },
];

const MODULE_NINE_SOURCES_LIST = [
  {
    title: 'Incident Response Recommendations and Considerations for Cybersecurity Risk Management (SP 800-61 Rev. 3)',
    org: 'NIST',
    url: 'https://csrc.nist.gov/pubs/sp/800/61/r3/final',
    note: 'The authoritative incident response framework covering preparation, detection, analysis, containment, eradication, and recovery phases.',
  },
  {
    title: 'Federal Government Cybersecurity Incident and Vulnerability Response Playbooks',
    org: 'CISA',
    url: 'https://www.cisa.gov/resources-tools/resources/federal-government-cybersecurity-incident-and-vulnerability-response-playbooks',
    note: 'Standardized operational procedures for incident response, including scoping, containment, and escalation within defined authority boundaries.',
  },
  {
    title: 'MITRE ATT&CK — Persistence',
    org: 'MITRE',
    url: 'https://attack.mitre.org/tactics/TA0003/',
    note: 'Provides behavior-mapping context for impact and service-disruption observations; this module uses ATT&CK as a descriptive framework, not proof of attribution.',
  },
  {
    title: 'MITRE ATT&CK — Command and Control',
    org: 'MITRE',
    url: 'https://attack.mitre.org/tactics/TA0011/',
    note: 'Provides a vocabulary for describing observed communication behavior without turning a documentation-range address into a real IOC claim.',
  },
  {
    title: 'Guide for Cybersecurity Event Recovery (SP 800-184)',
    org: 'NIST',
    url: 'https://csrc.nist.gov/pubs/sp/800/184/final',
    note: 'Planning and validation guidance for the recovery phase — deciding when it is safe to restore a contained host or re-enable an account.',
  },
  {
    title: 'CompTIA Security+ certification overview (public reference, SY0-701 objectives)',
    org: 'CompTIA',
    url: 'https://www.comptia.org/certifications/security',
    note: 'Supplementary public reference only. The §2 crosswalk is a developer draft pending curriculum, compliance, and faculty review; this study aid is not an approval, affiliation, endorsement, or pass guarantee.',
  },
];
// Lesson reading (2026-12-15). One lesson per MODULE_NINE_QUIZ_BANKS concept;
// all support curriculum item soc-09-lesson-01. `readMore` must be a url from
// MODULE_NINE_SOURCES_LIST. Paragraphs in `detail` are separated by a blank
// line (\n\n). Examples use ws-401/acct-401, not the lab cases. Reading only.
const MODULE_NINE_LESSONS = [
  {
    id: 'cross-source-correlation',
    objective: 'soc-09-lesson-01',
    icon: 'ri-link-m',
    title: 'Correlate before you act',
    summary: 'A shared entity plus behavior that fits one story, not timing alone.',
    detail: [
      'During an incident, alerts arrive from different tools: an endpoint sensor, an identity system, a firewall. Correlation means deciding whether separate records describe the same incident. Two events close together in time are a starting clue, not proof; many unrelated things happen on a network every minute.',
      'Strong correlation needs a shared entity plus supporting context. A shared entity is the same device, account, or address appearing in both records. Supporting context means the behavior fits one story. For example: an unsigned program starts renaming files on laptop ws-401; at the same time, the account acct-401, which normally signs in on ws-401, has a remote session from an unmanaged computer; then the account owner says they did not start that session. Three independent sources point at the same device, account, and time window, so coincidence becomes unlikely.',
      'A shared indicator on its own is weak. Two computers contacting the same IP address may mean little if one did it through normal web browsing and the other through an unknown, unsigned program: the context differs. Keep known-good comparison records, such as a backup job that ran in its approved window, out of your evidence set, but mention that you checked them.',
    ].join('\n\n'),
    keyTerms: [
      { term: 'Correlation', definition: 'Showing that separate records belong to the same incident.' },
      { term: 'Shared entity', definition: 'The same device, account, or address appearing in more than one record.' },
    ],
    readMore: 'https://csrc.nist.gov/pubs/sp/800/61/r3/final',
  },
  {
    id: 'scoping-uncertainty',
    objective: 'soc-09-lesson-01',
    icon: 'ri-focus-2-line',
    title: 'State scope and uncertainty honestly',
    summary: 'Confirmed, not observed, and unknown are three different findings.',
    detail: [
      'Scope answers two questions: which devices, accounts, and services are affected, and how do we know? Sort your findings into three groups. Confirmed means direct evidence shows it. Not observed means you looked and found nothing. Unknown means you could not look, or your data does not cover it.',
      'A search only covers what was collected. If you search the logs you have for the attacker\'s behavior and find no matches, you can say "no other matches in the data searched, for this time window." You cannot say "no other systems are affected": some devices may not send logs, older logs may already be deleted, and the attacker may behave differently elsewhere. Absence of evidence in a limited search is not proof of absence.',
      'Honest scope leads to a proportionate response. Act fully on the confirmed devices and accounts, keep monitoring for new matches, and avoid both extremes: declaring the whole company compromised, or declaring it clean. When others want to close the incident as "all clear", give them the exact search scope and results, and recommend that monitoring continue for a while.',
    ].join('\n\n'),
    keyTerms: [
      { term: 'Scope', definition: 'The devices, accounts, and services the evidence shows are affected.' },
      { term: 'Bounded search', definition: 'A search limited to the logs, systems, and time window you actually have.' },
    ],
    readMore: 'https://csrc.nist.gov/pubs/sp/800/61/r3/final',
  },
  {
    id: 'response-phase-discipline',
    objective: 'soc-09-lesson-01',
    icon: 'ri-shield-check-line',
    title: 'Contain, eradicate, recover, then learn',
    summary: 'Each phase has a job, and recovery waits for proof.',
    detail: [
      'Incident response guidance describes the work in phases. Containment limits harm right now: for example, isolating a laptop from the network, or revoking an account\'s active sessions and temporarily disabling it. Containment buys time; it does not remove the cause. An isolated laptop can still have a malicious program running on it. Preserve evidence the playbook calls for before you start removing things.',
      'Eradication removes the cause and the attacker\'s way back in: delete the malware and anything set up to restart it (persistence), fix the weakness that was used, and reset stolen passwords. Recovery restores normal service: reconnect the laptop, re-enable the account, bring a file share back. Recovery waits for validation, meaning evidence that eradication worked, such as a clean scan, current patches, and a healthy system. Reconnecting too early is how reinfection happens.',
      'After recovery, watch the restored systems and accounts more closely for signs the attacker is back. Then hold a lessons-learned review. Its purpose is improvement, not blame: find what slowed detection or response, and update detections, playbooks, and controls so the next incident goes better.',
    ].join('\n\n'),
    keyTerms: [
      { term: 'Containment', definition: 'Limiting harm now, for example by isolating a device or revoking sessions.' },
      { term: 'Eradication', definition: 'Removing the cause and the attacker\'s access, such as malware and stolen passwords.' },
      { term: 'Recovery', definition: 'Restoring normal service after validation shows eradication worked.' },
    ],
    readMore: 'https://csrc.nist.gov/pubs/sp/800/184/final',
  },
  {
    id: 'proportionate-severity',
    objective: 'soc-09-lesson-01',
    icon: 'ri-alarm-warning-line',
    title: 'Rate severity in proportion to impact and scope',
    summary: 'Severity follows the evidence and can change as it changes.',
    detail: [
      'Severity is a label, such as low, medium, high, or critical, that tells everyone how urgently to respond and who needs to know. Each organization defines its own levels in its incident response plan, but they weigh the same factors: impact (what harm happened or could happen), scope (how many systems and accounts are involved), and criticality (how important the affected systems and data are).',
      'Compare two cases. Malware runs on one employee laptop and an unfamiliar session uses that employee\'s account, but there is no sign of data access or spread: a confirmed incident needing prompt action, often rated high, limited by its small scope. Now the attacker uses that laptop to reach a database of customer financial records: scope and data sensitivity have grown, so the rating rises to critical. Harm that is still happening, such as files being encrypted right now, or an outage of a shared business service, also pushes the rating up.',
      'A blocked attack still matters. If a security tool stopped a malicious file before it ran, the impact is lower, but someone still targeted that device, so find out how the file got there. Severity then sets the pace: the response plan states how fast each level must be acknowledged, contained, and escalated. Follow those targets rather than inventing your own.',
    ].join('\n\n'),
    keyTerms: [
      { term: 'Severity', definition: 'A rating of how serious an incident is, used to set urgency and who is told.' },
      { term: 'Criticality', definition: 'How important a system or its data is to the business.' },
    ],
    readMore: 'https://csrc.nist.gov/pubs/sp/800/61/r3/final',
  },
  {
    id: 'escalation-handoff',
    objective: 'soc-09-lesson-01',
    icon: 'ri-file-list-3-line',
    title: 'Escalate with a precise handoff',
    summary: 'Exact entities, evidence, actions, requests, and the recovery condition.',
    detail: [
      'A Tier 1 responder investigates, starts the containment actions the playbook already approves (such as isolating a laptop), and escalates. Actions beyond that authority, such as wiping systems, restoring servers, or changing business services, belong to the incident lead and the system owners. Knowing that boundary keeps the response fast and accountable.',
      'A useful handoff lets the next team act without redoing your work. Include the exact entities (device and account names), the confirmed scope and what is still unknown, the strongest evidence by record ID, the actions already taken and their results, including any that failed, the actions you request and from whom, and the condition that must be true before recovery, such as "clean scan and patched before reconnecting."',
      'Precision matters because responders act on exactly what you write. A wrong or vague host name can get the wrong machine isolated while the affected one keeps running. Leave out guesses about the wider environment and any blame of people or teams; state the facts and their limits. Questions of fault are handled later, separately from the response.',
    ].join('\n\n'),
    keyTerms: [
      { term: 'Escalation', definition: 'Passing a decision or action to the person with the authority to take it.' },
      { term: 'Handoff', definition: 'The written record that lets the next team continue the response.' },
    ],
    readMore: 'https://csrc.nist.gov/pubs/sp/800/61/r3/final',
  },
];
const MODULE_NINE_RESPONSE_OPTIONS = {
  contain: [
    { id: 'isolate-ws173', label: 'Isolate ws-173 through the approved endpoint playbook.', help: 'Limits further network spread while preserving responder access.' },
    { id: 'revoke-disable-acct173', label: 'Revoke acct-173 sessions and temporarily disable the account.', help: 'Contains the confirmed overlapping remote session while identity responders validate it.' },
    { id: 'segment-fs02', label: 'Restrict fs-02 share access and monitor the affected service.', help: 'Limits demonstrated service impact without shutting down the entire environment.' },
    { id: 'shutdown-all', label: 'Shut down every endpoint in the organization.', help: 'Business-wide disruption is unsupported by the one-host scope.' },
    { id: 'observe-only', label: 'Keep observing because the sensor blocked one launch.', help: 'One prevention event did not remove persistence or contain the identity session.' },
  ],
  eradicate: [
    { id: 'stop-encryption', label: 'Stop the encryption process after response evidence is preserved.', help: 'Stops active impact while respecting the evidence-preservation decision.' },
    { id: 'reset-credentials', label: 'Reset acct-173 credentials and review its MFA methods.', help: 'Remediates the identity path after active sessions are revoked.' },
    { id: 'restore-service', label: 'Repair the fs-02 service only after the incident lead validates scope.', help: 'Addresses the observed service disruption without inferring full server compromise.' },
    { id: 'delete-telemetry', label: 'Delete the endpoint telemetry to prevent reinfection.', help: 'Telemetry is evidence; deleting it neither eradicates the cause nor supports recovery.' },
    { id: 'reimage-fleet', label: 'Reimage every endpoint in the organization.', help: 'The current evidence supports response on ws-173, not the full fleet.' },
  ],
  recover: [
    { id: 'validate-reconnect', label: 'Validate ws-173 is clean, patched, and healthy before reconnecting it.', help: 'Recovery restores service only after responders verify eradication.' },
    { id: 'monitored-reenable', label: 'Re-enable acct-173 after credential and MFA checks, with heightened monitoring.', help: 'Returns access carefully and watches for recurrence.' },
    { id: 'reconnect-now', label: 'Reconnect ws-173 immediately after isolation succeeds.', help: 'Isolation success does not prove encryption tooling is removed.' },
    { id: 'disable-forever', label: 'Keep acct-173 disabled permanently without business-owner review.', help: 'Permanent denial is not a proportionate recovery plan for this evidence.' },
  ],
};

let moduleNineState = null;
let moduleNineUser = null;
const MODULE_NINE_PRACTICE_ID = 'm09-learn-practice-v1';
const MODULE_NINE_PRACTICE = [
  { id: 'priority', prompt: 'A sensor reports rapid file changes on ws-173, but encryption is not confirmed. What should you do first?', options: ['Declare the whole network compromised.', 'Preserve the alert and investigate the affected host and account.', 'Delete the alert to reduce noise.', 'Restore files immediately.'], correct: 1, explanation: 'Prioritize the confirmed signal, preserve evidence, and investigate before making broader claims.' },
  { id: 'evidence', prompt: 'Before removing a suspicious persistence item, what is the best practice?', options: ['Preserve the relevant evidence required by the playbook.', 'Reboot and clear all logs.', 'Ask the user to delete the file.', 'Close the incident first.'], correct: 0, explanation: 'Preserving evidence before cleanup supports investigation and review.' },
  { id: 'containment', prompt: 'What is the purpose of isolating a host?', options: ['Prove eradication is complete.', 'Limit active harm while investigation continues.', 'Restore normal service.', 'Erase the incident history.'], correct: 1, explanation: 'Containment buys time and limits spread; it does not prove the cause is removed.' },
  { id: 'approval', prompt: 'A server owner must approve a file-share restore. As Tier 1, what should you do?', options: ['Restore it yourself without telling anyone.', 'Escalate the evidence and request approval from the owner.', 'Wait silently until service returns.', 'Delete the share.'], correct: 1, explanation: 'Respect authority boundaries and make a precise, evidence-backed request.' },
  { id: 'failed-action', prompt: 'An isolation action reports failure. How should the case note describe it?', options: ['Say containment succeeded because it was requested.', 'Record the failure, preserve the result, and escalate the remaining risk.', 'Retry forever without recording attempts.', 'Close the ticket.'], correct: 1, explanation: 'An attempted action is not a successful outcome; record and escalate the failure.' },
  { id: 'sessions', prompt: 'A stolen password is suspected and an active remote session remains. What belongs in containment?', options: ['Revoke the active session and coordinate credential response.', 'Ignore the session until recovery.', 'Publish the password in the ticket.', 'Reconnect the endpoint.'], correct: 0, explanation: 'Revoking sessions limits current access while the credential response proceeds.' },
  { id: 'recovery', prompt: 'Malware removal and patching finished. What must happen before reconnecting the host?', options: ['Trust the task list without checking.', 'Validate that the host is clean, patched, and healthy.', 'Disable monitoring.', 'Delete the logs.'], correct: 1, explanation: 'Recovery requires verification that eradication worked, not just completed tasks.' },
  { id: 'scope', prompt: 'A bounded search finds no further matches. What can you report?', options: ['The entire environment is clean.', 'No further matches were found in the searched data and window.', 'The search proved nothing.', 'Every account is compromised.'], correct: 1, explanation: 'State the result and its limits; absence in a bounded search is not proof of absence everywhere.' },
  { id: 'handoff', prompt: 'What makes a responder handoff actionable?', options: ['A vague statement that an incident exists.', 'Exact entities, evidence, actions and outcomes, and requested next owners.', 'Every raw alert from the shift.', 'A guess that the network is clean.'], correct: 1, explanation: 'A precise handoff lets the next owner continue without redoing the investigation.' },
  { id: 'monitoring', prompt: 'After recovery, why keep heightened monitoring?', options: ['To punish the user.', 'To detect recurrence and confirm the recovery remains sound.', 'Because recovery is impossible.', 'To replace evidence preservation.'], correct: 1, explanation: 'Monitoring verifies that restored systems and accounts remain healthy and no recurrence appears.' },
];
let moduleNinePracticeState = null;
let moduleNinePracticeNote = '';
let moduleNinePracticeChecking = false;
let moduleNineQuizState = null;
let moduleNineGuidedState = null;
let moduleNineGuidedActionState = null;
let moduleNineGuidedSelectedIncidentId = null;
let moduleNineGuidedSelectedEntityId = null;
// Set when the learner explicitly asks to retake a knowledge check that the
// account already records as passed (see moduleNineQuizVerifiedElsewhere()).
let moduleNineQuizForceRetake = false;
let moduleNineReviewMode = false;

function moduleNineFreshDefaults() {
  return {
    activeSource: 'endpoint',
    reviewedSources: [],
    selectedEvidence: [],
    detailEvidence: '',
    hintsOpened: [],
    responsePlan: { contain: [], eradicate: [], recover: [] },
    lastSubmittedAt: '',
    practiceComplete: false,
    practiceNotes: '',
    labProgress: {},
    learnItStep: 0,
    caseRecord: { status: '', affectedUser: '', affectedDevice: '', severity: '', disposition: '', escalation: '', escalateTo: '', notes: '', findings: {}, submitted: false, submittedAt: '', actionHistory: [] },
  };
}

// A Prove It submit whose lab_attempts row never saved (recordProveItAttempt
// rollback, or proveItLatchIsStale on load): unlock the ticket so the student
// can send it again.
function moduleNineReopenUnsavedAssessment() {
  moduleNineState.caseRecord.submitted = false;
  moduleNineState.caseRecord.submittedAt = '';
  moduleNineState.completed = false;
  moduleNineSave();
}

function moduleNineLoad(user) {
  if (moduleNineUser?.email !== user?.email) { moduleNineQuizForceRetake = false; moduleNineLearnViewed = null; }
  moduleNineUser = user;
  const defaults = moduleNineFreshDefaults();
  moduleNineState = LabRuntime.loadCaseState(MODULE_NINE_LAB_ID, 'soc-09', user, defaults);
  moduleNinePracticeState = LabRuntime.loadCaseState(MODULE_NINE_PRACTICE_ID, 'soc-09', user, { answers: {}, checks: {} });
  if (!moduleNinePracticeState || typeof moduleNinePracticeState !== 'object') moduleNinePracticeState = { answers: {}, checks: {} };
  if (!moduleNinePracticeState.answers || typeof moduleNinePracticeState.answers !== 'object') moduleNinePracticeState.answers = {};
  if (!moduleNinePracticeState.checks || typeof moduleNinePracticeState.checks !== 'object') moduleNinePracticeState.checks = {};
  moduleNineGuidedState = LabRuntime.loadCaseState('m09-guided-incident-response-v1', 'soc-09', user, {
    completed: false, caseRecord: { status: '', affectedUser: '', affectedDevice: '', severity: '', disposition: '', escalation: '', escalateTo: '', notes: '', findings: {}, submitted: false, submittedAt: '', actionHistory: [] },
  });
  if (moduleNineGuidedState.completed === true && !moduleNineGuidedState.caseRecord.submitted) { moduleNineGuidedState.caseRecord.submitted = true; moduleNineGuidedState.caseRecord.submittedAt ||= new Date().toISOString(); }
  moduleNineGuidedActionState = SocM09AssessmentState.load(user, MODULE_NINE_GUIDED_FIXTURE);
  ['reviewedSources', 'selectedEvidence', 'hintsOpened', 'feedback', 'flags'].forEach((key) => {
    if (!Array.isArray(moduleNineState[key])) moduleNineState[key] = [];
  });
  moduleNineState.responsePlan = { ...defaults.responsePlan, ...(moduleNineState.responsePlan || {}) };
  Object.keys(defaults.responsePlan).forEach((phase) => {
    if (!Array.isArray(moduleNineState.responsePlan[phase])) moduleNineState.responsePlan[phase] = [];
  });
  if (!MODULE_NINE_SOURCES[moduleNineState.activeSource]) moduleNineState.activeSource = 'endpoint';
  if (typeof moduleNineState.practiceNotes !== 'string') moduleNineState.practiceNotes = '';
  if (!moduleNineState.labProgress || typeof moduleNineState.labProgress !== 'object') moduleNineState.labProgress = {};
  // Backward compat: a pre-case-record attempt kept classification/scope/
  // severity/escalation/notes as top-level fields. Preserve a passed
  // attempt as an already-submitted ITSM ticket (Lab Under Review / Lab
  // Graded, never reset); carry over the still-valid classification/scope
  // finding ids and notes text. A never-passed in-progress attempt starts
  // fresh on the standard ticket rather than guessing at unmappable old
  // severity/escalation ids.
  if (!moduleNineState.caseRecord || typeof moduleNineState.caseRecord !== 'object') {
    const wasSubmitted = Boolean(moduleNineState.completed);
    moduleNineState.caseRecord = {
      status: '', affectedUser: '', affectedDevice: '', severity: '', disposition: '', escalation: '', escalateTo: '',
      notes: moduleNineState.notes || '',
      findings: {
        ...(moduleNineState.classification ? { classification: moduleNineState.classification } : {}),
        ...(moduleNineState.scope ? { scope: moduleNineState.scope } : {}),
      },
      submitted: wasSubmitted, submittedAt: moduleNineState.lastSubmittedAt || '', actionHistory: [],
    };
  }
  ['status', 'affectedUser', 'affectedDevice', 'severity', 'disposition', 'escalation', 'escalateTo', 'notes'].forEach((key) => {
    if (typeof moduleNineState.caseRecord[key] !== 'string') moduleNineState.caseRecord[key] = '';
  });
  if (!moduleNineState.caseRecord.findings || typeof moduleNineState.caseRecord.findings !== 'object') moduleNineState.caseRecord.findings = {};
  if (!Array.isArray(moduleNineState.caseRecord.actionHistory)) moduleNineState.caseRecord.actionHistory = [];
  if (typeof moduleNineState.caseRecord.submitted !== 'boolean') moduleNineState.caseRecord.submitted = Boolean(moduleNineState.completed);
  // A returned attempt must not stay permanently unsubmittable.
  if (moduleNineProveItRedoRequested() && moduleNineState.caseRecord.submitted === true) {
    moduleNineState.caseRecord.submitted = false;
    moduleNineState.caseRecord.submittedAt = '';
    moduleNineSave();
  } else if (moduleNineState.caseRecord.submitted === true && (typeof proveItLatchIsStale === 'function' && proveItLatchIsStale(moduleNineUser, MODULE_NINE_CATALOG_LAB_KEY))) {
    moduleNineReopenUnsavedAssessment();
  }

  // Initialize quiz state
  if (!moduleNineQuizState) {
    const previousQuestionIds = moduleNineState.lastQuizQuestionIds || [];
    const selection = selectQuizQuestions(MODULE_NINE_QUIZ_BANKS, { previousQuestionIds, shuffleOptions: true });
    moduleNineQuizState = {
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

  if (typeof markModuleContentOpened === 'function') markModuleContentOpened(user, 'soc-analyst', 'soc-09');
  return moduleNineState;
}

function moduleNineSave() {
  if (moduleNineUser && moduleNineState) LabRuntime.saveCaseState(MODULE_NINE_LAB_ID, 'soc-09', moduleNineUser, moduleNineState);
}

let moduleNineLearnViewed = null;
function moduleNineLearnItHtml() {
  const deck = LearnItDecks['soc-09'];
  return LearnItCards.render({ deck, step: moduleNineState.learnItStep || 0, viewed: moduleNineLearnViewed, done: (moduleNineState.learnItStep || 0) >= deck.length, prefix: 'm09', id: 'm09-learn-it', headingId: 'm09-learn-title', heading: 'Respond with evidence and scope', intro: 'Ideas for proportionate incident response.', readyHeading: 'Incident response, in six ideas', readyText: 'Start with the response principles, then open the Guided Lab.', readyActionLabel: 'LEARN IT', finalActionLabel: 'Finish', doneHeading: 'Response principles ready', doneIntro: 'Open the Guided Lab to apply these decisions.' });
}

function moduleNinePracticePanel() {
  const answers = moduleNinePracticeState?.answers || {}; const checks = moduleNinePracticeState?.checks || {};
  return `<section class="m09-section m09-practice" id="m09-learn-practice" aria-labelledby="m09-practice-title"><div class="m09-section-heading"><span>Practice</span><div><p class="m09-kicker">Learn It practice</p><h3 id="m09-practice-title">Make response decisions from evidence</h3></div></div><p>These scenarios teach response habits and are separate from Prove It and module gates.</p>${MODULE_NINE_PRACTICE.map((q, i) => { const result = checks[q.id]; return `<fieldset><legend>${i + 1}. ${esc(q.prompt)}</legend>${q.options.map((option, j) => `<label><input type="radio" name="m09-practice-${esc(q.id)}" value="${j}" data-m09-practice-answer="${esc(q.id)}" ${Number(answers[q.id]) === j ? 'checked' : ''}${moduleNinePracticeChecking ? ' disabled' : ''}> ${esc(option)}</label>`).join('')} ${result ? `<p role="${result.ok ? 'status' : 'alert'}">${esc(result.ok ? 'Correct. ' + q.explanation : 'Not quite. Try again and compare the response principle.')}</p>` : ''}</fieldset>`; }).join('')}<button type="button" class="m09-lesson-check" data-m09-practice-check${moduleNinePracticeChecking ? ' disabled' : ''}>Check practice</button><button type="button" class="m09-lesson-check" data-m09-practice-reset${moduleNinePracticeChecking ? ' disabled' : ''}>Reset practice</button>${moduleNinePracticeNote ? `<p role="status">${esc(moduleNinePracticeNote)}</p>` : ''}</section>`;
}

function moduleNinePracticeSave(done) { try { LabRuntime.saveCaseState(MODULE_NINE_PRACTICE_ID, 'soc-09', moduleNineUser, moduleNinePracticeState, { onResult: done }); } catch (_) { if (done) done(false); } }
async function moduleNinePracticeReset() {
  try { await LabRuntime.flushAllCaseStateWrites(); } catch (_) { return false; }
  const before = JSON.parse(JSON.stringify(moduleNinePracticeState)); const keep = MODULE_NINE_PRACTICE.filter((q) => moduleNinePracticeState.checks[q.id]?.ok === true).map((q) => q.id); moduleNinePracticeState = { answers: Object.fromEntries(keep.filter((id) => before.answers[id] !== undefined).map((id) => [id, before.answers[id]])), checks: Object.fromEntries(keep.map((id) => [id, before.checks[id]])) };
  try { const result = await new Promise((resolve) => moduleNinePracticeSave(resolve)); if (result !== true) throw new Error('save'); return true; } catch (_) { moduleNinePracticeState = before; try { moduleNinePracticeSave(); } catch (_) {} return false; }
}
function wireModuleNinePractice() {
  const root = document.getElementById('m09-learn-practice'); if (!root || !moduleNinePracticeState) return;
  root.addEventListener('change', (event) => { const input = event.target.closest('[data-m09-practice-answer]'); if (!input || moduleNinePracticeChecking) return; moduleNinePracticeState.answers[input.dataset.m09PracticeAnswer] = Number(input.value); delete moduleNinePracticeState.checks[input.dataset.m09PracticeAnswer]; moduleNinePracticeSave(); });
  root.addEventListener('click', async (event) => {
    if (event.target.closest('[data-m09-practice-reset]')) { if (moduleNinePracticeChecking) return; const backdrop = document.createElement('div'); backdrop.className = 'm01-reset-backdrop'; backdrop.innerHTML = '<div class="m01-reset-dialog" role="dialog" aria-modal="true" aria-labelledby="m09-reset-title"><h3 id="m09-reset-title">Reset unfinished practice?</h3><p>Passed questions stay complete; unfinished answers and feedback are cleared.</p><button type="button" data-m09-reset-confirm>Reset practice</button><button type="button" data-m09-reset-cancel>Cancel</button></div>'; let busy = false; let layer; const trigger = event.target.closest('[data-m09-practice-reset]'); const close = () => { if (busy) return; backdrop.remove(); layer?.close(false); trigger?.focus(); }; backdrop.addEventListener('click', async (e) => { if (e.target.closest('[data-m09-reset-cancel]') || e.target === backdrop) return close(); if (!e.target.closest('[data-m09-reset-confirm]') || busy) return; busy = true; let ok = false; try { ok = await moduleNinePracticeReset(); } catch (_) {} busy = false; close(); moduleNinePracticeNote = ok ? 'Practice reset.' : 'The reset could not be saved; your earlier work was restored.'; document.getElementById('m09-learn-practice').outerHTML = moduleNinePracticePanel(); wireModuleNinePractice(); }); document.body.appendChild(backdrop); layer = MntModal.open(backdrop.querySelector('[role="dialog"]'), { onEscape: close, initialFocus: backdrop.querySelector('[data-m09-reset-cancel]'), restoreFocus: null }); return; }
    if (!event.target.closest('[data-m09-practice-check]') || moduleNinePracticeChecking) return; if (MODULE_NINE_PRACTICE.some((q) => moduleNinePracticeState.answers[q.id] === undefined)) { moduleNinePracticeNote = 'Answer every question before checking.'; } else { moduleNinePracticeChecking = true; const before = JSON.parse(JSON.stringify(moduleNinePracticeState)); moduleNinePracticeState.checks = Object.fromEntries(MODULE_NINE_PRACTICE.map((q) => [q.id, { ok: Number(moduleNinePracticeState.answers[q.id]) === q.correct }])); let result; try { result = await new Promise((resolve) => moduleNinePracticeSave(resolve)); await LabRuntime.flushAllCaseStateWrites(); } catch (_) { result = false; } if (result !== true) { moduleNinePracticeState = before; moduleNinePracticeNote = 'Your answers were kept, but the check could not be saved. Try again.'; } else moduleNinePracticeNote = ''; moduleNinePracticeChecking = false; } root.outerHTML = moduleNinePracticePanel(); wireModuleNinePractice();
  });
}

function moduleNineWireLearnIt() {
  const shell = document.querySelector('.m09-shell');
  if (!shell || shell.dataset.learnItWired) return;
  shell.dataset.learnItWired = 'true';
  LearnItCards.wire(shell, { prefix: 'm09', onStep: (step, action) => { moduleNineState.learnItStep = step; moduleNineLearnViewed = null; moduleNineSave(); document.getElementById('m09-learn-it').outerHTML = moduleNineLearnItHtml(); }, onView: (index) => { moduleNineLearnViewed = index; document.getElementById('m09-learn-it').outerHTML = moduleNineLearnItHtml(); shell.querySelector(`[data-m09-learn-view="${index}"]`)?.focus(); } });
}

function moduleNineGuidedSave() {
  if (moduleNineUser && moduleNineGuidedState) LabRuntime.saveCaseState('m09-guided-incident-response-v1', 'soc-09', moduleNineUser, moduleNineGuidedState);
}

function moduleNineAllRows() {
  return Object.values(MODULE_NINE_SOURCES).flatMap((source) => source.rows);
}

function moduleNineRow(id) {
  return moduleNineAllRows().find((row) => row.id === id);
}

function moduleNineGetSections() {
  // Server-verified modules (finished on another device, before the 09-27
  // lab rebuild, or by admin override) read complete instead of empty.
  const verified = moduleNineUser?.remoteVerifiedModuleProgress?.['soc-09'] === true;
  return [
    { id: 'lecture', title: 'Learn It', type: 'lecture', isComplete: true, scrollId: 'm09-lecture' },
    { id: 'guided-lab', title: 'Guided Lab', type: 'lab', isComplete: verified || moduleNineGuidedComplete(), scrollId: 'm09-guided-lab' },
    { id: 'assessment-lab', title: 'Assessment Lab', type: 'review', isComplete: verified || moduleNineState.completed, scrollId: 'm09-lab' },
    { id: 'review', title: 'Module Review', type: 'review', isComplete: true, scrollId: 'm09-review' },
    { id: 'sources', title: 'Sources & Further Reading', type: 'read', isComplete: null, scrollId: 'm09-sources', gated: false, supplemental: true },
  ];
}

function moduleNineGetQuickNavItems() {
  const sections = moduleNineGetSections();
  return sections.map((section) => ({
    id: section.id,
    title: section.title,
    kind: section.type,
    isComplete: section.isComplete,
    scrollId: section.scrollId,
  }));
}

function moduleNineConcepts() {
  const cards = [
    ['ri-link-m', 'Correlate before acting', 'Connect time, entity, behavior, and source. A shared address is useful only when the surrounding activity supports the relationship.'],
    ['ri-focus-2-line', 'Bound impact and uncertainty', 'State what is confirmed, what is not observed, and what this limited dataset cannot prove. Scope controls response size.'],
    ['ri-shield-check-line', 'Respond in phases', 'Contain active harm, eradicate the foothold, then recover carefully. Preserve evidence and stay within approved authority.'],
    ['ri-file-list-3-line', 'Leave an actionable handoff', 'Record incident state, exact entities, strongest evidence, actions requested, and the condition that permits recovery.'],
  ];
  return `<div class="m09-concept-grid">${cards.map((card) => `<article><i class="${esc(card[0])}" aria-hidden="true"></i><h3>${esc(card[1])}</h3><p>${esc(card[2])}</p></article>`).join('')}</div>
    <div class="m09-lifecycle-companion" id="m09-lifecycle" aria-labelledby="m09-lifecycle-title">
      <p class="m09-companion-label"><i class="ri-cycle-line" aria-hidden="true"></i> The response map</p>
      <h3 class="m09-companion-title" id="m09-lifecycle-title">Incident response lifecycle, visualized</h3>
      <p class="m09-instruction">Frameworks name phases differently, but this six-part model captures the operational response lifecycle. Select a phase to rotate the lifecycle and read its definition.</p>
      <div class="m09-lifecycle-wheel" style="--wheel-rotation: 0deg" data-m09-lifecycle-wheel>
        <div class="m09-wheel-track" aria-hidden="true">
          ${MODULE_NINE_LIFECYCLE_PHASES.map((phase, index) => `<span style="--wheel-step: ${index}"><i class="ri-arrow-right-s-line"></i></span>`).join('')}
          <div class="m09-wheel-hub">
            <i class="ri-cycle-line"></i>
            <strong>Incident response</strong>
            <small data-m09-hub-phase>Phase 1 · ${esc(MODULE_NINE_LIFECYCLE_PHASES[0].title)}</small>
          </div>
        </div>
        <ol class="m09-lifecycle" aria-label="Incident response phases">
          ${MODULE_NINE_LIFECYCLE_PHASES.map((phase, index) => `<li class="${index === 0 ? 'is-active' : ''}" data-m09-phase-card="${index}">
            <button type="button" class="m09-phase-button" data-m09-phase="${index}"
                    aria-expanded="${index === 0 ? 'true' : 'false'}" aria-controls="m09-phase-detail-${esc(phase.id)}">
              <span class="m09-phase-heading"><span>${index + 1}</span><i class="${esc(phase.icon)}" aria-hidden="true"></i><span class="m09-phase-title">${esc(phase.title)}</span><i class="ri-arrow-down-s-line m09-phase-chevron" aria-hidden="true"></i></span>
            </button>
            <div class="m09-phase-detail" id="m09-phase-detail-${esc(phase.id)}" ${index === 0 ? '' : 'hidden'}>
              <p>${esc(phase.description)}</p>
            </div>
          </li>`).join('')}
        </ol>
      </div>
      <p class="m09-concept"><strong>Where does the SOC analyst fit?</strong> Analysts contribute across the lifecycle, but alert triage sits mainly in <em>detect &amp; analyze</em>. Module 09 carries that work forward into containment, eradication, recovery, and accountable handoff.</p>
    </div>`;
}

// Lesson reading cards (2026-12-15): paragraphs, key terms and a "Read more"
// link to a MODULE_NINE_SOURCES_LIST entry. Same reading pattern as Module 1.
function moduleNineLessonCard(lesson, index) {
  const reference = MODULE_NINE_SOURCES_LIST.find((item) => item.url === lesson.readMore);
  const paragraphs = String(lesson.detail).split(/\n\s*\n/).map((para) => `<p class="m09-lesson-para">${esc(para)}</p>`).join('');
  const terms = Array.isArray(lesson.keyTerms) && lesson.keyTerms.length
    ? `<div class="m09-key-terms"><p class="m09-key-terms-label">Key terms</p><dl>${lesson.keyTerms.map((item) => `<div><dt>${esc(item.term)}</dt><dd>${esc(item.definition)}</dd></div>`).join('')}</dl></div>`
    : '';
  const readMore = reference
    ? `<p class="m09-read-more"><a href="${esc(reference.url)}" target="_blank" rel="noopener">Read more: ${esc(reference.title)} (${esc(reference.org)}) <i class="ri-external-link-line" aria-hidden="true"></i></a></p>`
    : '';
  return `<details class="m09-lesson mf-lesson" id="m09-lesson-${esc(lesson.id)}">
    <summary><span class="mf-lesson-number">${String(index + 1).padStart(2, '0')}</span><span class="mf-lesson-icon"><i class="${esc(lesson.icon)}" aria-hidden="true"></i></span><span class="mf-lesson-title"><strong>${esc(lesson.title)}</strong><small>${esc(lesson.summary)}</small></span><i class="ri-arrow-down-s-line mf-chevron" aria-hidden="true"></i></summary>
    <div class="m09-lesson-body mf-lesson-body">${paragraphs}${terms}${readMore}</div>
  </details>`;
}

function moduleNineLessons() {
  return `<section class="m09-section m09-lessons" id="m09-lessons" aria-labelledby="m09-lessons-title"><div class="m09-section-heading"><span>a</span><div><p class="m09-kicker">Lessons · read these first</p><h3 id="m09-lessons-title">${MODULE_NINE_LESSONS.length} short lessons on incident response</h3></div></div><p class="m09-instruction">Read these after the Learn It slides. Open each lesson in order; together they explain what the Guided Lab and Assessment Lab ask you to do.</p><div class="mf-lesson-grid">${MODULE_NINE_LESSONS.map(moduleNineLessonCard).join('')}</div></section>`;
}

function moduleNineScenarioLoop() {
  return `<div class="m09-loop-grid" aria-label="Module 09 four-part learning loop"><article><p class="m09-kicker">Scenario</p><h4>INC-4937 is encrypting now</h4><p>ws-173 shows rapid file changes, acct-173 has an overlapping unmanaged session, and fs-02 reports service disruption.</p></article><article><p class="m09-kicker">Theory</p><h4>NIST lifecycle discipline</h4><p>Detect and analyze the evidence, contain active harm, eradicate demonstrated access, recover only after validation, then learn.</p></article><article><p class="m09-kicker">Lessons</p><h4>Explain the next phase</h4><p>Use the lessons above to tell containment from eradication, and a bounded finding from a fleet-wide claim.</p></article><article><p class="m09-kicker">Applied task</p><h4>Write the responder handoff</h4><p>In the guided lab, select the evidence set and request actions that a lead and system owners can execute and validate.</p></article></div>`;
}

function moduleNineQuizQuestion(selected, index) {
  const question = selected.question;
  const userAnswerId = moduleNineQuizState?.answers?.[question.id];
  const answered = userAnswerId !== undefined;
  return `<fieldset class="m09-quiz-question" data-question-id="${esc(question.id)}">
    <legend><span>${index + 1}</span> ${esc(selected.conceptTitle)}: ${esc(question.prompt)}</legend>
    <div class="m09-quiz-options">
      ${selected.shuffledOptions.map((option) => `<label>
        <input type="radio" name="q-${esc(question.id)}" value="${esc(option.id)}" ${userAnswerId === option.id ? 'checked' : ''} data-m09-quiz-answer />
        <span>${esc(option.text)}</span>
      </label>`).join('')}
    </div>
  </fieldset>`;
}

// A knowledge check can read complete on the account (server-verified module,
// synced quiz detail, or knowledge-check evidence) while this browser holds no
// answers — another device did the work, or an admin override set it. Show a
// verified summary instead of a blank 0/N form; never fabricate answers.
function moduleNineQuizVerifiedElsewhere() {
  if (moduleNineQuizForceRetake || !moduleNineQuizState || moduleNineQuizState.scored) return false;
  if (Object.keys(moduleNineQuizState.answers || {}).length > 0) return false;
  return moduleNineUser?.remoteVerifiedModuleProgress?.['soc-09'] === true
    || moduleNineUser?.remoteModuleDetail?.['soc-09']?.quizPassed === true
    || moduleNineUser?.remoteModuleEvidence?.['soc-09']?.['knowledge-check'] === true;
}

function moduleNineQuizPanel() {
  if (!moduleNineQuizState?.selectedQuestions || moduleNineQuizState.selectedQuestions.length === 0) {
    return `<div class="m09-quiz-empty" id="m09-quiz-feedback" role="status">Loading quiz…</div>`;
  }
  if (moduleNineQuizVerifiedElsewhere()) {
    return `<form class="m09-quiz-form mf-quiz-form" id="m09-quiz-form" novalidate><section class="mf-score is-pass" id="m09-quiz-feedback" tabindex="-1" aria-live="polite"><p class="mf-kicker">Module knowledge check</p><h3>Already verified complete</h3><p>This knowledge check is recorded as passed on your account. It is never re-answered automatically on a new device or browser, so nothing is shown here that wasn't actually submitted.</p><button type="button" class="mf-score-retake" data-m09-quiz-retake>Retake this knowledge check</button></section></form>`;
  }

  const selected = moduleNineQuizState.selectedQuestions;
  const answered = Object.keys(moduleNineQuizState.answers || {}).length;
  const total = selected.length;

  let feedbackHtml = '';
  if (moduleNineQuizState.scored) {
    const passed = moduleNineQuizState.score >= 70;
    feedbackHtml = `<section class="m09-quiz-score mf-score ${passed ? 'm09-quiz-pass is-pass' : 'm09-quiz-remediate is-remediate'}" id="m09-quiz-feedback" tabindex="-1" aria-live="polite">
      <div class="m09-quiz-score-heading">
        <div>
          <p class="m09-kicker">Attempt ${moduleNineQuizState.attempts} · best ${moduleNineQuizState.bestScore}/100</p>
          <h3>${moduleNineQuizState.score}/100 — ${passed ? 'Knowledge verified' : 'Use feedback and retry'}</h3>
        </div>
        <span>${moduleNineQuizState.score}</span>
      </div>
      <ul class="m09-quiz-feedback-list">
        ${(moduleNineQuizState.feedback || []).map((fb) => `<li class="${fb.correct ? 'm09-quiz-feedback-correct' : 'm09-quiz-feedback-incorrect'}">
          <i class="ri-${fb.correct ? 'checkbox-circle-fill' : 'information-line'}" aria-hidden="true"></i>
          <div>
            <strong>${fb.questionId}</strong>
            <p>${esc(fb.message)}</p>
          </div>
        </li>`).join('')}
      </ul>
      ${!passed ? `<div class="m09-quiz-actions"><button type="button" class="m09-quiz-retry" data-m09-quiz-retry><i class="ri-refresh-line" aria-hidden="true"></i> Try different questions</button></div>` : ''}
    </section>`;
  } else if (answered === total) {
    feedbackHtml = `<div class="m09-quiz-ready" id="m09-quiz-feedback" role="status">All questions answered. Submit to check your responses.</div>`;
  } else {
    feedbackHtml = `<div class="m09-quiz-empty" id="m09-quiz-feedback" role="status">Answer all ${total} questions to submit.</div>`;
  }

  return `<form class="m09-quiz-form mf-quiz-form" id="m09-quiz-form" novalidate>
    <div class="m09-panel-heading mf-panel-heading"><div><p class="m09-kicker mf-kicker">Knowledge check</p><h3 id="m09-quiz-title" tabindex="-1">Test your understanding of incident response principles</h3></div><span>${answered}/${total} answered</span></div>
    ${selected.map((sel, idx) => moduleNineQuizQuestion(sel, idx)).join('')}
    <div class="m09-quiz-actions">
      <button class="m09-quiz-submit" type="submit" ${answered < total ? 'disabled' : ''}>
        <i class="ri-checkbox-circle-line" aria-hidden="true"></i> Check my answers
      </button>
    </div>
    ${feedbackHtml}
  </form>`;
}

function moduleNineVideoScript() {
  return '';
}

function moduleNineReview() {
  return `<section class="m09-review-section">
    <h3>Module concepts at a glance</h3>
    <ul>
      <li><strong>Cross-source correlation:</strong> Connect observations through shared entities (endpoint, account, IP) and timing patterns. A single indicator is not correlation—it requires multiple sources supporting the same incident story.</li>
      <li><strong>Scoping and uncertainty:</strong> Communicate what you confirmed, what you did not observe, and what your limited search cannot prove. Absence of evidence in a bounded dataset is not proof of enterprise-wide safety.</li>
      <li><strong>Response phase discipline:</strong> Containment stops active harm, eradication removes the root cause, recovery restores service. Complete each phase before the next. Skipping phases allows reinfection or continued compromise.</li>
      <li><strong>Proportionate severity classification:</strong> Match severity to demonstrated scope and impact. Malware on one user endpoint is serious; malware with lateral movement to critical systems is critical. Severity drives response timeline.</li>
      <li><strong>Escalation and handoff communication:</strong> As a Tier 1 responder, initiate approved actions and escalate the evidence, exact scope, and requested specialist actions. Precision enables the incident lead and owners to act confidently.</li>
      <li><strong>Authority and accountability:</strong> Know your role's boundaries. You investigate and escalate; specialists and owners execute remediation and validation. Clear handoffs prevent confusion and wasted cycles.</li>
    </ul>
    <h3>Before you continue</h3>
    <p>Correlate endpoint, identity, and network evidence; bound incident scope; classify severity proportionately; and plan containment through recovery. Write evidence-based handoffs, then apply these skills in later triage, escalation, and response work.</p>
  </section>`;
}

function moduleNineSourceTabs() {
  return `<div class="m09-source-tabs" role="tablist" aria-label="Incident evidence sources">${Object.entries(MODULE_NINE_SOURCES).map(([key, source]) => {
    const reviewed = moduleNineState.reviewedSources.includes(key);
    return `<button type="button" role="tab" id="m09-tab-${esc(key)}" aria-controls="m09-source-panel" aria-selected="${moduleNineState.activeSource === key}" tabindex="${moduleNineState.activeSource === key ? '0' : '-1'}" data-m09-source="${esc(key)}"><i class="${esc(source.icon)}" aria-hidden="true"></i><span>${esc(source.label)}</span><small>${reviewed ? 'Reviewed' : 'Not reviewed'}</small></button>`;
  }).join('')}</div>`;
}

function moduleNineEvidenceTable(sourceKey) {
  const source = MODULE_NINE_SOURCES[sourceKey];
  const detail = moduleNineRow(moduleNineState.detailEvidence);
  return `<section class="m09-source-panel" id="m09-source-panel" role="tabpanel" aria-labelledby="m09-tab-${esc(sourceKey)}">
    <div class="m09-source-heading"><div><p class="m09-kicker">Source question</p><h4 id="m09-source-title" tabindex="-1">${esc(source.prompt)}</h4></div><button type="button" class="m09-review" data-m09-review="${esc(sourceKey)}"><i class="${moduleNineState.reviewedSources.includes(sourceKey) ? 'ri-checkbox-circle-fill' : 'ri-checkbox-circle-line'}" aria-hidden="true"></i>${moduleNineState.reviewedSources.includes(sourceKey) ? 'Source reviewed' : 'Mark source reviewed'}</button></div>
    <div class="m09-table-wrap"><table class="m09-data-table"><caption class="m09-visually-hidden">${esc(source.label)} synthetic incident records</caption><thead><tr><th scope="col">Evidence</th><th scope="col">Time</th><th scope="col">Entity</th><th scope="col">Observation</th><th scope="col">Context</th></tr></thead><tbody>${source.rows.map((row) => {
      const selected = moduleNineState.selectedEvidence.includes(row.id);
      return `<tr class="${selected ? 'is-selected' : ''}"><td data-label="Evidence"><label class="m09-evidence-check"><input type="checkbox" name="evidence" value="${esc(row.id)}" ${selected ? 'checked' : ''} /><span>${esc(row.id)}</span></label></td><td data-label="Time"><time>${esc(row.time)}</time></td><td data-label="Entity"><code>${esc(row.entity)}</code></td><td data-label="Observation"><strong>${esc(row.title)}</strong><small>${esc(row.summary)}</small></td><td data-label="Context"><button type="button" class="m09-inspect" data-m09-detail="${esc(row.id)}" aria-expanded="${detail?.id === row.id}">${detail?.id === row.id ? 'Hide' : 'Inspect'}</button></td></tr>`;
    }).join('')}</tbody></table></div>
    ${detail && source.rows.includes(detail) ? `<aside class="m09-detail" id="m09-evidence-detail" tabindex="-1"><div><p class="m09-kicker">${esc(detail.id)} · analyst context</p><strong>${esc(detail.title)}</strong><p>${esc(detail.detail)}</p></div><button type="button" data-m09-detail-close aria-label="Close evidence detail"><i class="ri-close-line" aria-hidden="true"></i></button></aside>` : ''}
  </section>`;
}

function moduleNineEvidenceTray() {
  const selected = moduleNineState.selectedEvidence.map(moduleNineRow).filter(Boolean);
  return `<aside class="m09-evidence-tray" aria-labelledby="m09-tray-title"><div><p class="m09-kicker">Correlation set</p><h4 id="m09-tray-title"><span id="m09-evidence-count">${selected.length}</span> records selected</h4></div>${selected.length ? `<ol>${selected.map((row) => `<li><code>${esc(row.id)}</code><span>${esc(row.entity)} · ${esc(row.title)}</span><button type="button" data-m09-remove-evidence="${esc(row.id)}" aria-label="Remove evidence ${esc(row.id)}"><i class="ri-close-line" aria-hidden="true"></i></button></li>`).join('')}</ol>` : '<p>Select records that establish execution, affected entities, correlation, and defensible scope. Benign context should stay out of the set.</p>'}</aside>`;
}

function moduleNineResponsePhase(phase, number, title, description) {
  const selected = moduleNineState.responsePlan[phase];
  return `<fieldset class="m09-response-phase"><legend><span>${number}</span>${esc(title)}</legend><p>${esc(description)}</p><div class="m09-response-options">${MODULE_NINE_RESPONSE_OPTIONS[phase].map((option) => `<label><input type="checkbox" name="response-${esc(phase)}" value="${esc(option.id)}" ${selected.includes(option.id) ? 'checked' : ''} /><span><strong>${esc(option.label)}</strong><small>${esc(option.help)}</small></span></label>`).join('')}</div></fieldset>`;
}

// The response-plan phases (contain/eradicate/recover) are multi-select
// checkbox groups — outside caseRecordFields' single-select `findings` —
// so they render as spec.findingsHtml inside the standard ticket, exactly
// where the old artifact form put them.
function moduleNineResponsePlanHtml() {
  return `<div class="m09-response-grid">${moduleNineResponsePhase('contain', 'A', 'Contain', 'Limit active harm while preserving the case.')}${moduleNineResponsePhase('eradicate', 'B', 'Eradicate', 'Remove the demonstrated foothold and identity risk.')}${moduleNineResponsePhase('recover', 'C', 'Recover', 'Restore service only after clear validation conditions.')}</div>`;
}

function moduleNineInvestigation() {
  return `<section class="m09-workbench" aria-labelledby="m09-case-title"><div class="m09-casebar"><div><p class="m09-kicker">INC-4937 · Mission Next Labs · active ransomware slice</p><h3 id="m09-case-title" tabindex="-1">Operation Cedar Lock — encryption in progress</h3><p>Rapid encryption on ws-173 overlaps an unfamiliar acct-173 session and fs-02 service disruption. Decide what is confirmed, contain active impact, and hand off NIST-aligned next actions without overclaiming scope.</p></div><dl><div><dt>Assigned role</dt><dd>Tier 1 responder</dd></div><div><dt>Authority</dt><dd>Approved containment</dd></div><div><dt>Starting severity</dt><dd>Critical pending scope</dd></div></dl></div>
    <div class="m09-progress-row" aria-label="Investigation progress"><span><strong>${moduleNineState.reviewedSources.length}/3</strong> sources reviewed</span><span><strong>${moduleNineState.selectedEvidence.length}</strong> evidence records</span><span><strong>${moduleNineState.attempts || 0}</strong> scored attempts</span></div>
    ${moduleNineSourceTabs()}${moduleNineEvidenceTable(moduleNineState.activeSource)}${moduleNineEvidenceTray()}
    <details class="m09-hint" ${moduleNineState.hintsOpened.includes('correlation') ? 'open' : ''} data-m09-hint="correlation"><summary>Optional correlation hint</summary><p>Start with process and persistence records, then find identity and network activity sharing the time window and incident entity. Keep known-good baselines out of the evidence set.</p></details>
  </section>`;
}

let moduleNineProveItShowMissing = false;

function moduleNineProveItRedoRequested() {
  return moduleNineUser?.openLabRedosByModuleKey?.['soc-09'] != null;
}

// '' until submitted; then 'review' while the latest attempt awaits faculty,
// 'graded' once an instructor has reviewed it without sending it back.
function moduleNineProveItReviewStatus() {
  if (!moduleNineState?.caseRecord?.submitted) return '';
  const attempt = moduleNineUser?.latestLabAttemptByKey?.[MODULE_NINE_CATALOG_LAB_KEY];
  return caseRecordAttemptStatus(attempt);
}

function moduleNineProveItRedoFeedback() {
  if (!moduleNineProveItRedoRequested()) return '';
  const items = moduleNineUser.openLabRedosByModuleKey['soc-09'].feedback || [];
  return `<div class="m01-redo-feedback" role="note">
    <strong><i class="ri-feedback-line" aria-hidden="true"></i> Instructor feedback</strong>
    ${items.length
      ? `<ul>${items.map((item) => `<li>${item.item_label ? `<strong>${esc(item.item_label)}:</strong> ` : ''}${esc(item.comment || '')}</li>`).join('')}</ul>`
      : '<p>Your instructor returned this case without written notes. Use Message Instructor if you are not sure what to change.</p>'}
  </div>`;
}

function moduleNineProveItSpec() {
  // The response itself is worked in the console's Incident, Response and
  // Recovery workspaces and scored by the M09 rubric on submit.
  const extraMissing = [];
  return {
    formId: 'm09-form',
    panelId: 'm09-review-submission',
    caseId: 'INC-4937',
    userOptions: MODULE_NINE_ENTITY_ROSTER.users.map((entry) => ({ id: entry.id, text: entry.id })),
    deviceOptions: MODULE_NINE_ENTITY_ROSTER.devices.map((entry) => ({ id: entry.id, text: entry.id })),
    departmentOptions: MODULE_NINE_DEPARTMENT_OPTIONS,
    findings: [
      { name: 'classification', label: 'Incident classification', options: MODULE_NINE_CLASSIFICATION_OPTIONS, missing: 'Classify the incident' },
      { name: 'scope', label: 'Defensible current scope', options: MODULE_NINE_SCOPE_OPTIONS, missing: 'Record the defensible current scope' },
    ],
    notesPlaceholder: 'Incident state: … Confirmed scope: … Evidence: … Requested response: … Recovery condition: …',
    notesMin: 140,
    extraMissing,
    saveAttr: 'data-m09-save-proveit',
    submitAttr: 'data-m09-submit-proveit',
    lockedMessage: 'Module 10 stays locked until your instructor approves the submission.',
  };
}

// Prove It scoring: entity tiers 10, severity 8, disposition 10,
// escalation/routing up to 15, classification finding 10, scope finding 8,
// contain/eradicate/recover response actions 10/7/8, analyst notes 14 — 100
// total. Module 01's weighting model, proportionally folded with this
// module's own classification/scope/response-plan domain findings, which
// the old m09-form graded directly and are now ticket findings/findingsHtml.
function moduleNineProveItPerformance() {
  const state = moduleNineState.caseRecord;
  const spec = moduleNineProveItSpec();
  const missing = caseRecordMissing(state, spec);

  // Observation: sources reviewed + evidence selected against the expected
  // set — the part of the old moduleNineScore() this ticket does not gate
  // through caseRecordMissing's extraMissing alone (reviewing 3 sources and
  // 4+ records is required to submit; the quality of the selection is
  // still scored here for the instructor).
  const sourcesReviewed = moduleNineState.reviewedSources.filter((key) => MODULE_NINE_SOURCES[key]).length;
  const sources = Math.round((sourcesReviewed / 3) * 5); // 0-5
  const evidence = moduleNineSelectionScore(moduleNineState.selectedEvidence, MODULE_NINE_EXPECTED_EVIDENCE, 10); // 0-10
  const observation = sources + evidence;

  const userTier = MODULE_NINE_ENTITY_ROSTER.users.find((entry) => entry.id === state.affectedUser)?.tier;
  const deviceTier = MODULE_NINE_ENTITY_ROSTER.devices.find((entry) => entry.id === state.affectedDevice)?.tier;
  const tierFit = (tier) => (tier === 'principal' ? 1 : tier === 'pivot' ? 0.5 : 0);
  const entityPoints = Math.round((tierFit(userTier) + tierFit(deviceTier)) * 4); // 0-8

  const severityOk = caseRecordSeverity(state) === MODULE_NINE_ANSWER_KEY.severity;
  const dispositionOk = caseRecordDisposition(state) === MODULE_NINE_ANSWER_KEY.disposition;
  const department = MODULE_NINE_DEPARTMENT_OPTIONS.find((option) => option.id === state.escalateTo) || null;
  const escalationRequiredOk = state.escalation === 'required';
  const bounced = escalationRequiredOk && department && department.fit < 40;
  const escalation = escalationRequiredOk && department && !bounced ? Math.round((department.fit / 100) * 12) : 0;

  const findings = state.findings || {};
  const classificationOk = findings.classification === MODULE_NINE_ANSWER_KEY.classification;
  const scopeOk = findings.scope === MODULE_NINE_ANSWER_KEY.scope;

  const contain = moduleNineSelectionScore(moduleNineState.responsePlan.contain, ['isolate-ws173', 'revoke-disable-acct173', 'segment-fs02'], 8);
  const eradicate = moduleNineSelectionScore(moduleNineState.responsePlan.eradicate, ['stop-encryption', 'reset-credentials', 'restore-service'], 6);
  const recover = moduleNineSelectionScore(moduleNineState.responsePlan.recover, ['validate-reconnect', 'monitored-reenable'], 7);

  const note = (state.notes || '').trim().toLowerCase();
  const noteLength = note.length >= 140 ? 3 : 0;
  const noteConclusion = /(confirm|compromis|incident|high|critical)/.test(note) ? 3 : 0;
  const noteEntities = /ws-173/.test(note) && /acct-173/.test(note) && /fs-02/.test(note) ? 3 : 0;
  const noteEvidence = /(encrypt|ransom|service|session|m09-e0|203\.0\.113\.173)/.test(note) ? 2 : 0;
  const noteContain = /(isolat|revoke|disable|contain|block)/.test(note) ? 2 : 0;
  const noteRecover = /(validat|monitor|reconnect|re-enable|reenable|recover)/.test(note) ? 1 : 0;
  const notes = noteLength + noteConclusion + noteEntities + noteEvidence + noteContain + noteRecover; // 0-14

  const severity = severityOk ? 7 : 0;
  const disposition = dispositionOk ? 8 : 0;
  const classification = classificationOk ? 8 : 0;
  const scope = scopeOk ? 7 : 0;
  const score = observation + entityPoints + severity + disposition + escalation + classification + scope + contain + eradicate + recover + notes;
  const criticalErrors = state.escalation === 'not-required' ? ['escalation-not-required'] : [];

  return {
    missing,
    score,
    breakdown: { observation, sources, evidence, affected_entity: entityPoints, severity, disposition, escalation, classification, scope, contain, eradicate, recover, analyst_notes: notes },
    department, bounced,
    feedback: [
      evidence >= 10 && sources >= 5 ? 'Observation: all three sources reviewed; the selected records establish encryption impact, identity overlap, service disruption, and bounded scope.' : `Observation: ${observation}/15. Review all sources and select the M09-E records that establish impact, identity overlap, service disruption, and scope; benign context is not incident proof.`,
      entityPoints >= 8 ? 'Affected entity/scope: correct — ws-173 and acct-173.' : entityPoints > 0 ? 'Affected entity/scope: partial credit — a related host/account is supported, but ws-173 / acct-173 is the confirmed pair.' : 'Affected entity/scope: review the endpoint and identity evidence for the confirmed affected user and device.',
      severityOk ? 'Severity: correct.' : 'Severity: review — active encryption with service disruption is Critical.',
      dispositionOk ? 'Disposition: correct.' : 'Disposition: review — the endpoint, identity, and service evidence together confirm malicious activity.',
      classificationOk ? 'Classification: correct — active ransomware impact with identity overlap.' : 'Classification: review — connect the endpoint encryption behavior with the overlapping identity session.',
      scopeOk ? 'Scope: correct — bounded to the confirmed three entities.' : 'Scope: review — state only what this evidence slice supports; do not claim fleet-wide compromise or zero impact.',
      !escalationRequiredOk ? 'Routing: not applicable — escalation was set to not required.' : !department ? 'Routing: review — this case needs a department routed with the recorded evidence.' : department.fit >= 100 ? `Routing: correct — ${department.text} is the best-fit department for this case.` : department.fit >= 40 ? `Routing: accepted, but not the best fit — ${department.note}` : `Routing: returned — ${department.bounce || department.note}`,
      contain + eradicate + recover >= 18 ? 'Response plan: proportionate containment, eradication, and recovery selections.' : `Response plan: ${contain + eradicate + recover}/21 — select every justified action in each phase without over- or under-responding.`,
    ],
    criticalErrors,
  };
}

function moduleNineArtifact() {
  const performance = moduleNineProveItPerformance();
  return `<div class="m09-panel-heading"><div><p class="m09-kicker">Scored artifact · observation, analysis, decision, communication</p><h3 id="m09-artifact-title">Incident response record</h3></div></div>
    ${caseRecordPane(moduleNineState.caseRecord, {
      ...moduleNineProveItSpec(),
      missing: performance.missing,
      reviewStatus: moduleNineProveItReviewStatus(),
      beforeSubmitNote: "Check your answers first. Once you submit, you can't change the ticket until your instructor reviews it.",
      redoRequested: moduleNineProveItRedoRequested(),
      redoHtml: moduleNineProveItRedoFeedback(),
      showMissing: moduleNineProveItShowMissing,
    })}`;
}

/* The Module 3 console carrying Modules 4–8 on INC-4937, plus Incident,
 * Response and Recovery. Every evidence record is also a Log Search row. */
function moduleNineBuildEvidence(fixture, sources) {
  const day = fixture.scenario.start.slice(0, 10);
  return [
    ...Object.entries(sources).flatMap(([source, group]) => group.rows.map((row) => ({ ...row, source, time: `${day}T${row.time}:00Z` }))),
    ...fixture.scenario.evidence.map((item) => ({ id: item.id, source: item.type, time: item.time, entity: item.entityId, title: item.type.replace(/_/g, ' '), summary: item.summary, detail: item.summary })),
  ].sort((a, b) => a.id.localeCompare(b.id));
}
const MODULE_NINE_EVIDENCE = moduleNineBuildEvidence(SocM09AssessmentData, MODULE_NINE_SOURCES);
const MODULE_NINE_EVIDENCE_TABLES = { endpoint: 'DeviceEvents', identity: 'IdentityEvents', scope: 'ScopeChecks' };
/* Console identity for an evidence record (entity identity contract, docs/telemetry/SOC_TELEMETRY_SCHEMA.md):
 * Host = DeviceId = the lower-case hostname of the device behind the entity; the scenario's inventory/device
 * entity id (DEV-173, DEV-UNKNOWN-173) is kept as AssetId because response actions target it. Rows that are
 * not about a host (owner callback, credential state, scope searches) carry no Host key; scope-check labels
 * move to CheckName. Account is never blank: the owner/session account, else the acting principal. */
function moduleNineEvidenceIdentity(s, item) {
  const byId = (id) => s.entities.find((entity) => entity.id === id);
  const entity = byId(item.entity);
  if (!entity) return { Account: 'soc-analyst', CheckName: item.entity };
  if (entity.type === 'identity') {
    const device = item.host ? s.entities.find((other) => other.type === 'device' && other.hostname === item.host) : null;
    return item.host ? { Account: entity.id, Host: item.host, DeviceId: item.host, ...(device ? { AssetId: device.id } : {}) } : { Account: entity.id };
  }
  const device = entity.type === 'device' ? entity : byId(entity.deviceId);
  const host = device?.hostname || entity.id;
  const account = entity.ownerAccountId || entity.accountId
    || (entity.type === 'backup_set' ? 'svc-backup' : entity.type === 'file_service' ? 'system' : 'soc-analyst');
  return { Account: account, Host: host, DeviceId: host, ...(device ? { AssetId: device.id } : {}), ...(entity.type === 'session' ? { SessionId: entity.id } : {}) };
}
function moduleNineBuildConsoleData(fixture, evidence, caseId) {
  const s = fixture.scenario;
  const events = evidence.map((item) => m03eRow(MODULE_NINE_EVIDENCE_TABLES[item.source] || 'ResponseRecords', item.id, item.time.slice(0, 10), item.time.slice(11, 19), {
    EventType: item.title, ...moduleNineEvidenceIdentity(s, item),
    Result: item.summary, Detail: item.detail || item.summary,
  })).concat((s.telemetry || []).map((item) => m03eRow(item.table, item.id, item.time.slice(0, 10), item.time.slice(11, 19), { SessionId: '—', ...item.fields })));
  return {
    ...m03eBuildDataset({
      caseId,
      day: s.start.slice(0, 10),
      events,
      identities: [{ Account: 'acct-173', DisplayName: 'User 173', Type: 'User', Department: 'Finance', Owner: '—', Privileged: 'No', UsualSourceIp: '192.0.2.173', Notes: 'Registered workstation ws-173' },
        ...[...new Set((s.telemetry || []).map((item) => item.fields.Account).filter((account) => account && account !== 'acct-173'))].map((account) => ({ Account: account, DisplayName: account, Type: account.startsWith('svc-') ? 'Service' : account.startsWith('guest-') ? 'Guest' : account === 'system' ? 'Built-in' : account.startsWith('soc-') ? 'Analyst' : 'User', Department: account.startsWith('svc-') || account === 'system' ? 'IT operations' : account.startsWith('soc-') ? 'Security operations' : 'Corporate', Owner: '—', Privileged: 'No', UsualSourceIp: '—', Notes: account === 'system' ? 'Operating-system principal (native SYSTEM)' : '' }))],
      ips: [
        { SourceIp: '192.0.2.173', Type: 'Internal', Country: 'Internal', Asn: 'Corporate LAN', FirstSeen: '—', Reputation: 'Registered workstation' },
        { SourceIp: '203.0.113.173', Type: 'External', Country: '—', Asn: 'Unmanaged client network', FirstSeen: '2026-09-27 10:05', Reputation: 'No history' },
      ],
      watchlists: {},
      alerts: s.incidentQueue.map((incident) => ({ id: incident.id, time: incident.reportedAt, severity: 'High', title: incident.title, entities: [incident.sourceEntityId], rule: incident.summary, query: `DeviceEvents\n| where Host == "${incident.sourceEntityId}"` }))
        .concat((s.alertCandidates || []).map((alert) => ({ id: alert.id, time: alert.time, severity: alert.severity, title: alert.title, entities: alert.entities, rule: alert.rule, query: alert.query }))),
    }),
    now: s.end,
  };
}
const MODULE_NINE_CONSOLE_DATA = moduleNineBuildConsoleData(SocM09AssessmentData, MODULE_NINE_EVIDENCE, 'INC-4937');
const MODULE_NINE_GUIDED_CASE_ID = 'INC-5942';
const MODULE_NINE_GUIDED_REPLACEMENTS = {
  'M09-': 'M09G-', 'INC-4937': 'INC-5942', 'ws-173': 'ws-294', 'WS-173': 'WS-294', 'acct-173': 'acct-294',
  'DEV-173': 'DEV-294', 'fs-02': 'fs-05', 'FS-02': 'FS-05', 'DEV-FS-02': 'DEV-FS-05',
  'session-173-REMOTE': 'session-294-REMOTE', 'backup-ws-173': 'backup-ws-294', 'backup-fs-02': 'backup-fs-05',
  'RP-WS-173': 'RP-WS-294', 'RP-FS-02': 'RP-FS-05', 'Unmanaged client': 'Unmanaged contractor laptop',
  '192.0.2.173': '192.0.2.194', '203.0.113.173': '203.0.113.194', 'DEV-UNKNOWN-173': 'DEV-UNKNOWN-294', 'unmanaged-173': 'unmanaged-294', 'ws-187': 'ws-213', 'acct-187': 'acct-213', 'DEV-187': 'DEV-213', 'ws-226': 'ws-241', 'acct-226': 'acct-241', 'DEV-226': 'DEV-241',
  '192.0.2.54': '192.0.2.126', '192.0.2.111': '192.0.2.188', '192.0.2.187': '192.0.2.213', '2026-09-27': '2026-10-01',
  'acct-045': 'acct-118', 'acct-220': 'acct-231', 'acct-338': 'acct-352', 'guest-311': 'guest-407', 'ws-054': 'ws-126', 'ws-311': 'ws-388', 'DEV-054': 'DEV-126', 'DEV-311': 'DEV-388',
  'print-08': 'print-03', 'DEV-PRINT-08': 'DEV-PRINT-03', 'db-02': 'db-05', 'DEV-DB-02': 'DEV-DB-05', 'wifi-gw-01': 'wifi-gw-02', '192.0.2.52': '192.0.2.76', '198.51.100.52': '198.51.100.88', '198.51.100.60': '198.51.100.96',
  'finance$': 'projects$', 'Scoped search': 'Bounded sweep', 'Data access check': 'Egress review',
  'The bounded search supports one confirmed endpoint.': 'The bounded sweep supports a single confirmed endpoint.', 'Current evidence does not show data exfiltration.': 'This review found no data exfiltration.',
  'Operation Cedar Lock': 'Operation Amber Vault', 'worker.bin': 'syncsvc.dat', 'worker': 'syncsvc', 'User 173': 'User 294',
};
function moduleNineGuidedClone(value) {
  if (typeof value === 'string') return Object.entries(MODULE_NINE_GUIDED_REPLACEMENTS).reduce((text, [from, to]) => text.split(from).join(to), value);
  if (Array.isArray(value)) return value.map(moduleNineGuidedClone);
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, moduleNineGuidedClone(item)]));
  return value;
}
// Guided checks and guide text name the Prove It ids; map them through the same replacement the guided
// fixture uses so they always match what the student sees (UAT U30).
const moduleNineGuidedId = (id) => moduleNineGuidedClone(id);
const MODULE_NINE_GUIDED_FIXTURE = (() => {
  const fixture = moduleNineGuidedClone(SocM09AssessmentData);
  fixture.scenario.stateKey = 'm09-guided-incident-actions-v1';
  // Keep enough simulated time after owner validation for the full 30-minute
  // recovery monitoring window required by the guided task.
  fixture.scenario.end = new Date(Date.parse(fixture.scenario.end) + 60 * 60 * 1000).toISOString();
  fixture.scenario.incidentGraph.edges.forEach((edge, index) => { edge.id = `M09-LINK-GUIDED-${String(index + 1).padStart(3, '0')}`; });
  return fixture;
})();
const MODULE_NINE_GUIDED_SOURCES = moduleNineGuidedClone(MODULE_NINE_SOURCES);
const MODULE_NINE_GUIDED_EVIDENCE = moduleNineBuildEvidence(MODULE_NINE_GUIDED_FIXTURE, MODULE_NINE_GUIDED_SOURCES);
const MODULE_NINE_GUIDED_CONSOLE_DATA = moduleNineBuildConsoleData(MODULE_NINE_GUIDED_FIXTURE, MODULE_NINE_GUIDED_EVIDENCE, MODULE_NINE_GUIDED_CASE_ID);
// Endpoint-tool device ids follow the console DeviceId (= lower-case Host); the inventory id stays as assetId.
const moduleNineEndpointDevices = (fixture) => fixture.scenario.entities.filter((entity) => entity.type === 'device')
  .map((device) => ({ id: device.hostname, assetId: device.id, hostname: device.hostname, platform: '—', role: device.deviceClass || (device.linkedEntityId ? 'Managed device' : 'Unmanaged client'), owner: '—', zone: '—', status: 'Online' }));
const MODULE_NINE_GUIDED_DEVICES = moduleNineEndpointDevices(MODULE_NINE_GUIDED_FIXTURE);
const MODULE_NINE_GUIDED_TOOL_FIXTURES = (() => {
  const s = MODULE_NINE_GUIDED_FIXTURE.scenario;
  return {
    m04: SocConsoleTools.m04Fixture({ id: s.id, caseId: MODULE_NINE_GUIDED_CASE_ID, end: s.end, data: MODULE_NINE_GUIDED_CONSOLE_DATA }),
    m05: SocConsoleTools.m05Fixture({ id: s.id, stateKey: 'm09-guided-endpoint-tools-v1', devices: MODULE_NINE_GUIDED_DEVICES, data: MODULE_NINE_GUIDED_CONSOLE_DATA }),
    m06: SocConsoleTools.m06Fixture({ id: s.id, lead: { id: 'M09G-LEAD-001', type: 'confirmed_incident', device: 'ws-294', account: 'acct-294', taskName: '—', observation: 'Confirmed encryption impact on ws-294 overlaps an unfamiliar remote session.' }, devices: ['ws-294', 'fs-05'], data: MODULE_NINE_GUIDED_CONSOLE_DATA, timeStart: s.start, timeEnd: s.end }),
    m07: SocConsoleTools.m07Fixture({ id: s.id, stateKey: 'm09-guided-mail-tools-v1', start: s.start, end: s.end }),
    m08: SocConsoleTools.m08Fixture({ id: s.id, stateKey: 'm09-guided-exposure-tools-v1', start: s.start, end: s.end }),
  };
})();
const MODULE_NINE_DEVICES = moduleNineEndpointDevices(SocM09AssessmentData);
const MODULE_NINE_TOOL_FIXTURES = (() => {
  const s = SocM09AssessmentData.scenario;
  return {
    m04: SocConsoleTools.m04Fixture({ id: s.id, caseId: 'INC-4937', end: s.end, data: MODULE_NINE_CONSOLE_DATA }),
    m05: SocConsoleTools.m05Fixture({ id: s.id, stateKey: 'm09-endpoint-tools-v1', devices: MODULE_NINE_DEVICES, data: MODULE_NINE_CONSOLE_DATA }),
    m06: SocConsoleTools.m06Fixture({ id: s.id, lead: { id: 'M09-LEAD-001', type: 'confirmed_incident', device: 'ws-173', account: 'acct-173', taskName: '—', observation: 'Confirmed ransomware impact on ws-173 with an overlapping remote session.' }, devices: ['ws-173', 'fs-02'], data: MODULE_NINE_CONSOLE_DATA, timeStart: s.start, timeEnd: s.end }),
    m07: SocConsoleTools.m07Fixture({ id: s.id, stateKey: 'm09-mail-tools-v1', start: s.start, end: s.end }),
    m08: SocConsoleTools.m08Fixture({ id: s.id, stateKey: 'm09-exposure-tools-v1', start: s.start, end: s.end }),
  };
})();

function moduleNineM04Tools() {
  moduleNineState.tools ||= {};
  if (!moduleNineState.tools.m04?.schemaVersion) moduleNineState.tools.m04 = SocM04AssessmentState.normalize({ assessment: moduleNineState.tools.m04 }, MODULE_NINE_TOOL_FIXTURES.m04).assessment;
  return moduleNineState.tools.m04;
}

const MODULE_NINE_CONSOLE = (() => {
  const save = () => moduleNineSave();
  const base = { save, rerender: () => moduleNineRender(), console: () => m03eState('m09') };
  const fx = MODULE_NINE_TOOL_FIXTURES;
  return SocConsoleTools.mount('m09', {
    data: MODULE_NINE_CONSOLE_DATA,
    stateRoot: () => moduleNineState,
    save,
    title: 'SIEM & INCIDENT RESPONSE',
    ariaLabel: 'Module 09 incident response assessment console',
    sourceMappings: {
      DeviceEvents: { native: 'Endpoint sensor records (JSON)', fields: [['time', 'TimeGenerated'], ['entity', 'Host'], ['title', 'EventType'], ['detail', 'Detail']] },
      IdentityEvents: { native: 'Identity session records (JSON)', fields: [['time', 'TimeGenerated'], ['account', 'Account'], ['title', 'EventType'], ['detail', 'Detail']] },
      ScopeChecks: { native: 'Scoping search results (JSON)', fields: [['time', 'TimeGenerated'], ['scope', 'Host'], ['title', 'EventType'], ['detail', 'Detail']] },
      ResponseRecords: { native: 'Response inventory records (JSON)', fields: [['time', 'TimeGenerated'], ['entity', 'Host'], ['type', 'EventType'], ['summary', 'Detail']] },
      DeviceNetworkEvents: { native: 'Endpoint network connection log (JSON)', fields: [['time', 'TimeGenerated'], ['host', 'Host'], ['dst', 'DestinationIp'], ['dport', 'DestinationPort'], ['verdict', 'Result']] },
      FileServiceEvents: { native: 'File-service session and availability log (text)', fields: [['time', 'TimeGenerated'], ['service', 'Host'], ['event', 'EventType'], ['user', 'Account'], ['status', 'Result']] },
      BackupEvents: { native: 'Backup catalog job records (JSON)', fields: [['time', 'TimeGenerated'], ['target', 'Host'], ['job', 'EventType'], ['status', 'Result']] },
      RecoveryChecks: { native: 'Recovery validation checklist records (JSON)', fields: [['time', 'TimeGenerated'], ['target', 'Host'], ['check', 'EventType'], ['state', 'Result']] },
    },
    packs: [
      { id: 'm04', ctx: { ...base, assessment: moduleNineM04Tools, fixture: fx.m04 } },
      { id: 'm05', ctx: { ...base, fixture: fx.m05, ...SocConsoleTools.embedded(() => moduleNineState, 'm05', SocM05AssessmentState.normalize, fx.m05, save) } },
      { id: 'm06', ctx: { ...base, fixture: fx.m06, ...SocConsoleTools.embedded(() => moduleNineState, 'm06', SocM06AssessmentState.normalize, fx.m06, save) } },
      { id: 'm07', ctx: { ...base, fixture: fx.m07, ui: {}, ...SocConsoleTools.embeddedBox(() => moduleNineState, 'm07', SocM07AssessmentState.normalize, fx.m07, save) } },
      { id: 'm08', ctx: { ...base, fixture: fx.m08, ui: {}, ...SocConsoleTools.embeddedBox(() => moduleNineState, 'm08', SocM08AssessmentState.normalize, fx.m08, save) } },
      { id: 'm09', ctx: {
        ...base, fixture: SocM09AssessmentData, evidence: MODULE_NINE_EVIDENCE, routes: MODULE_NINE_DEPARTMENT_OPTIONS,
        workflowDesigner: true, attemptForm: true,
        load: () => SocM09AssessmentState.load(moduleNineUser, SocM09AssessmentData),
        store: (next) => SocM09AssessmentState.save(moduleNineUser, next, SocM09AssessmentData),
      } },
    ],
    caseView: () => moduleNineArtifact(),
    caseBadge: () => (moduleNineState.caseRecord.submitted ? ' <i class="ri-checkbox-circle-fill" aria-hidden="true"></i>' : ''),
  });
})();

function moduleNineGuidedM04Tools() {
  moduleNineGuidedState.tools ||= {};
  const fixture = MODULE_NINE_GUIDED_TOOL_FIXTURES.m04;
  if (!moduleNineGuidedState.tools.m04?.schemaVersion) moduleNineGuidedState.tools.m04 = SocM04AssessmentState.normalize({ assessment: moduleNineGuidedState.tools.m04 }, fixture).assessment;
  return moduleNineGuidedState.tools.m04;
}
const MODULE_NINE_GUIDED_CONSOLE = (() => {
  const save = () => moduleNineGuidedSave();
  const base = { save, rerender: () => moduleNineRenderGuided(), console: () => m03eState('m09-guided') };
  const fx = MODULE_NINE_GUIDED_TOOL_FIXTURES;
  return SocConsoleTools.mount('m09-guided', {
    data: MODULE_NINE_GUIDED_CONSOLE_DATA, stateRoot: () => moduleNineGuidedState, save,
    title: 'SIEM & INCIDENT RESPONSE · PRACTICE', ariaLabel: 'Module 09 guided incident response console', idPrefix: 'guided-m09',
    sourceMappings: {
      DeviceEvents: { native: 'Endpoint response telemetry (JSON)', fields: [['time', 'TimeGenerated'], ['entity', 'Host'], ['title', 'EventType'], ['detail', 'Detail']] },
      IdentityEvents: { native: 'Identity session records (JSON)', fields: [['time', 'TimeGenerated'], ['account', 'Account'], ['title', 'EventType'], ['detail', 'Detail']] },
      ScopeChecks: { native: 'Incident scope checks (JSON)', fields: [['time', 'TimeGenerated'], ['scope', 'Host'], ['title', 'EventType'], ['detail', 'Detail']] },
      ResponseRecords: { native: 'Response inventory records (JSON)', fields: [['time', 'TimeGenerated'], ['entity', 'Host'], ['type', 'EventType'], ['summary', 'Detail']] },
      DeviceNetworkEvents: { native: 'Endpoint network connection log (JSON)', fields: [['time', 'TimeGenerated'], ['host', 'Host'], ['dst', 'DestinationIp'], ['dport', 'DestinationPort'], ['verdict', 'Result']] },
      FileServiceEvents: { native: 'File-service session and availability log (text)', fields: [['time', 'TimeGenerated'], ['service', 'Host'], ['event', 'EventType'], ['user', 'Account'], ['status', 'Result']] },
      BackupEvents: { native: 'Backup catalog job records (JSON)', fields: [['time', 'TimeGenerated'], ['target', 'Host'], ['job', 'EventType'], ['status', 'Result']] },
      RecoveryChecks: { native: 'Recovery validation checklist records (JSON)', fields: [['time', 'TimeGenerated'], ['target', 'Host'], ['check', 'EventType'], ['state', 'Result']] },
    },
    packs: [
      { id: 'm04', ctx: { ...base, assessment: moduleNineGuidedM04Tools, fixture: fx.m04 } },
      { id: 'm05', ctx: { ...base, fixture: fx.m05, ...SocConsoleTools.embedded(() => moduleNineGuidedState, 'm05', SocM05AssessmentState.normalize, fx.m05, save) } },
      { id: 'm06', ctx: { ...base, fixture: fx.m06, ...SocConsoleTools.embedded(() => moduleNineGuidedState, 'm06', SocM06AssessmentState.normalize, fx.m06, save) } },
      { id: 'm07', ctx: { ...base, fixture: fx.m07, ui: {}, ...SocConsoleTools.embeddedBox(() => moduleNineGuidedState, 'm07', SocM07AssessmentState.normalize, fx.m07, save) } },
      { id: 'm08', ctx: { ...base, fixture: fx.m08, ui: {}, ...SocConsoleTools.embeddedBox(() => moduleNineGuidedState, 'm08', SocM08AssessmentState.normalize, fx.m08, save) } },
      { id: 'm09', ctx: { ...base, fixture: MODULE_NINE_GUIDED_FIXTURE, evidence: MODULE_NINE_GUIDED_EVIDENCE,
        workflowDesigner: true, attemptForm: true, practice: true,
        practiceActionGate: (type, targetId) => {
          if (type === 'remove_persistence' && targetId === 'persist-runkey-173'
            && !moduleNineGuidedPersistencePreserved()) {
            return moduleNineGuidedClone('Preserve the ws-173 endpoint evidence package in Endpoint before removing persistence.');
          }
          if (type === 'restore_backup' && targetId === moduleNineGuidedId('DEV-173')
            && !moduleNineGuidedPersistenceRemoved()) {
            return moduleNineGuidedClone('Remove the demonstrated persistence after preserving evidence before restoring ws-173.');
          }
          return '';
        },
        routes: [{ id: 'guided-ir-lead', text: 'Incident Lead + Endpoint/Identity Owners', fit: 100, note: 'Authorized to execute remediation and validate recovery.' }],
        load: () => moduleNineGuidedActionState,
        store: (next) => { moduleNineGuidedActionState = SocM09AssessmentState.save(moduleNineUser, next, MODULE_NINE_GUIDED_FIXTURE); moduleNineGuidedSave(); },
      } },
    ],
    caseView: () => { const html = caseRecordPane(moduleNineGuidedState.caseRecord, {
      caseId: MODULE_NINE_GUIDED_CASE_ID, ticketId: 'IR-5942', ticketType: 'Ransomware response · Incident Response',
      userOptions: [{ id: 'acct-294', text: 'acct-294 · account under review' }, { id: 'svc-backup', text: 'svc-backup · known service account' }],
      deviceOptions: [{ id: 'ws-294', text: 'ws-294 · confirmed endpoint impact' }, { id: 'fs-05', text: 'fs-05 · observed service disruption' }],
      departmentOptions: [{ id: 'guided-ir-lead', text: 'Incident Lead + Endpoint/Identity Owners' }, { id: 'service-desk', text: 'Service Desk' }],
      formId: 'm09-guided-case-form', saveAttr: 'data-m09-guided-save-case', submitAttr: 'data-m09-guided-submit-case', panelId: 'm09-guided-case-panel',
      notesPlaceholder: 'State confirmed impact, containment and recovery status, evidence limits, and next owner actions.', practiceSubmitted: true, practiceScored: true,
      practiceResult: moduleNineGuidedState.caseRecord.practiceResult, showMissing: moduleNineGuidedState.caseRecord.showMissing === true,
    }); return moduleNineGuidedState.caseRecord.submitted ? `${html}<button type="button" class="m01-reset" data-m09-guided-restart>Restart Guided Lab</button>` : html; },
  });
})();

function moduleNineGuidedEvidenceReady() {
  const state = moduleNineGuidedActionState || {};
  const workflow = state.incidentWorkflows?.[MODULE_NINE_GUIDED_CASE_ID] || {};
  const cr = moduleNineGuidedState?.caseRecord || {};
  return state.selectedIncidentId === MODULE_NINE_GUIDED_CASE_ID && (state.reviewedEvidenceIds || []).length >= 3
    && (state.actionHistory || []).length > 0 && Boolean(workflow.status && cr.status && cr.affectedUser && cr.affectedDevice && cr.severity && cr.disposition && cr.escalateTo && cr.notes?.trim().length >= 35);
}

function moduleNineGuidedPersistencePreserved() {
  const pkg = moduleNineGuidedState?.tools?.m05?.evidencePackage;
  return pkg?.deviceId === moduleNineGuidedId('ws-173') && pkg.eventIds?.length > 0 && pkg.hashes?.length > 0;
}

function moduleNineGuidedPersistenceRemoved() {
  return (moduleNineGuidedActionState?.actionHistory || []).some((action) => action.type === 'remove_persistence'
    && action.outcome === 'success' && action.details.entityId === 'persist-runkey-173');
}

function moduleNineGuidedRecoveryComplete() {
  const history = moduleNineGuidedActionState?.actionHistory || [];
  const successful = (type) => history.some((action) => action.type === type && action.outcome === 'success'
    && (type === 'remove_persistence' ? action.details.entityId === 'persist-runkey-173'
      : type === 'monitor_recovery' ? action.details.residualRiskIds.length === 0
        && Date.parse(action.details.windowEnd) - Date.parse(action.details.windowStart) >= 30 * 60 * 1000
        : type === 'restore_backup' ? action.details.recoveryPointId === moduleNineGuidedId('RP-WS-173-0918')
          : action.details.entityId === moduleNineGuidedId('DEV-173')));
  return moduleNineGuidedPersistencePreserved() && successful('remove_persistence')
    && ['restore_backup', 'scan_recovery', 'validate_recovery', 'monitor_recovery'].every(successful);
}

// True when any saved design puts evidence before approval and every
// containment step behind approval (the order the capstone grades).
function moduleNineGuidedWorkflowSound(state) {
  return (state.workflowDesigns || []).some((design) => {
    const facts = SocM09AssessmentRubric.designFacts(design);
    return facts.evidenceBeforeApproval && facts.containmentSteps > 0 && facts.gatedSteps === facts.containmentSteps && !facts.orderingErrors.length;
  });
}

// Instant Practice It score: each incident-response competency counts equally.
function moduleNineGuidedScoreItems() {
  const state = moduleNineGuidedActionState || {};
  const workflow = state.incidentWorkflows?.[MODULE_NINE_GUIDED_CASE_ID] || {};
  const cr = moduleNineGuidedState.caseRecord;
  const containment = ['isolate_endpoint', 'isolate_device', 'disable_identity', 'revoke_session', 'block_ioc', 'quarantine_file', 'remove_inbox_rule', 'remove_persistence'];
  return [
    ['Set the incident severity and an owner', Boolean(workflow.severity && workflow.assigneeId)],
    ['Moved the incident into investigation', Boolean(workflow.status && workflow.status !== 'open')],
    ['Reviewed at least three pieces of evidence', (state.reviewedEvidenceIds || []).length >= 3],
    ['Ran an approved, incident-scoped containment action', (state.actionHistory || []).some((action) => containment.includes(action.type))],
    ['Scoped the ticket to the confirmed endpoint and account', cr.affectedDevice === 'ws-294' && cr.affectedUser === 'acct-294'],
    ['Preserved endpoint evidence before removing persistence', moduleNineGuidedPersistencePreserved() && moduleNineGuidedPersistenceRemoved()],
    [moduleNineGuidedClone('Restored ws-173 from the selected trusted recovery point with approval'), (state.actionHistory || []).some((action) => action.type === 'restore_backup' && action.outcome === 'success' && action.details.recoveryPointId === moduleNineGuidedId('RP-WS-173-0918') && Boolean(action.details.approval?.approverId))],
    ['Completed clean recovery validation and monitoring', ['scan_recovery', 'validate_recovery'].every((type) => (state.actionHistory || []).some((action) => action.type === type && action.outcome === 'success')) && (state.actionHistory || []).some((action) => action.type === 'monitor_recovery' && action.outcome === 'success' && action.details.residualRiskIds.length === 0)],
    ['Saved a workflow that preserves evidence before approval and approval before containment', moduleNineGuidedWorkflowSound(state)],
    ['Saw a containment attempt without approval blocked and logged', (state.unsafeAttempts || []).length > 0],
  ];
}
function moduleNineGuidedSubmit() {
  const cr = moduleNineGuidedState.caseRecord;
  if (cr.submitted) return;
  const at = new Date().toISOString();
  if (caseRecordMissing(cr, { departmentOptions: [{ id: 'guided-ir-lead' }, { id: 'service-desk' }] }).length) {
    cr.showMissing = true;
  } else if (!moduleNineGuidedRecoveryComplete()) {
    cr.showMissing = false;
    cr.recoveryIncomplete = true;
    cr.actionHistory.push({ action: 'Ticket closure held until approved persistence removal, trusted restore, clean scan, owner validation, and monitoring are complete.', at });
  } else {
    cr.recoveryIncomplete = false;
    const result = practiceResult(moduleNineGuidedScoreItems());
    cr.showMissing = false;
    cr.practiceResult = result;
    cr.actionHistory.push({ action: `Practice scored ${result.score}% (${result.passed ? 'pass' : 'not passed'})`, at });
    if (result.passed) {
      cr.submitted = true;
      cr.submittedAt = at;
      moduleNineGuidedState.completed = true; moduleNineGuidedState.guideStep = 3; moduleNineGuidedState.guideDocked = true;
    }
  }
  moduleNineGuidedSave();
  moduleNineRenderGuided();
}
function moduleNineGuidedComplete() { return moduleNineGuidedState?.caseRecord?.submitted === true; }

function moduleNineGuidedRestart() {
  const cr = moduleNineGuidedState.caseRecord;
  moduleNineGuidedState.caseRecord = { ...cr, status: 'New', affectedUser: '', affectedDevice: '', severity: '', disposition: '', escalation: '', escalateTo: '', findings: {}, notes: '', submitted: false, submittedAt: '', practiceResult: null, recoveryIncomplete: false, showMissing: false, actionHistory: [] };
  moduleNineGuidedState.completed = false; moduleNineGuidedState.guideStep = 0; moduleNineGuidedState.guideDocked = false;
  moduleNineGuidedSave(); moduleNineRenderGuided();
}

function moduleNineGuidedSteps() {
  return moduleNineGuidedClone([
    { title: 'Read the ticket', body: 'Review the incident request, assigned role, authority, and initial severity.', lookFor: 'The ticket does not establish ransomware or enterprise-wide scope by itself.', lab: 'Confirm the response objective and case boundary.', tab: 'case', target: '.m01-ticket-id' },
    { title: 'Start from the lead alert', body: 'Open the reported endpoint alert and note what it does and does not establish.', lookFor: 'A rapid encryption signal that needs corroboration.', lab: 'Orient to the incident starting point.', tab: 'alerts', target: 'tr[data-m03e-select$=":alert:M09G-ALERT-001"]' },
    { title: 'Correlate incident evidence', body: 'Compare endpoint, identity, and service activity within the same time window.', lookFor: 'Matching entities and timestamps across independent records.', lab: 'Bound the affected user and device.', tab: 'evidence', target: '.m03e-table-wrap' },
    { title: 'Preserve endpoint evidence', body: 'Before eradication, select ws-173 in the Endpoint inventory, choose at least one relevant event and its file hash, then preserve the package.', lookFor: 'The saved package summary says “Preserved for ws-173” and lists its event and hash. Verify that record before you proceed to eradication.', lab: 'Preserve the evidence package and confirm it appears in the Endpoint panel.', tab: 'endpoint', target: '[data-m05-device-select="ws-173"]' },
    { title: 'Check response outcomes', body: 'Review preservation, containment, and recovery records; confirm authority and results.', lookFor: 'Action approvals and validation evidence, not action names alone.', lab: 'Build a proportionate response plan.', tab: 'evidence', target: '.m03e-table-wrap' },
    { title: 'Separate primary and contributing evidence', body: 'Distinguish records that directly establish impact from related activity that supports context.', lookFor: 'Direct endpoint or identity evidence versus corroborating service records.', lab: 'Describe how each finding supports the scope.', tab: 'evidence', target: '.m03e-table-wrap' },
    { title: 'Plan the order of response', body: 'Before you act, design the workflow: which steps you will use and in what order. Name it, tick the action nodes, and connect them with one from>to line each.', lookFor: 'What each disruptive step could destroy or break if it ran first.', lab: 'Save a workflow that preserves evidence before approval, and approval before containment.', tab: 'response', target: '[data-m09-workflow-designer]' },
    { title: 'Read the workflow check', body: 'Every time you save, the check lists what your order gets right and what is still missing. Hints open up if the design still has gaps.', lookFor: 'Evidence before approval, approval before every disruptive step, and a scan or monitor step after containment.', lab: 'Adjust and save again until every line reads Done.', tab: 'response', target: '[data-m09-workflow-designer]' },
    { title: 'See what an unsafe attempt costs', body: 'Now try the shortcut on purpose: attempt to isolate a device before any approval is recorded.', lookFor: 'The range blocks it, logs it and says why. Nothing changes on the system, but the attempt stays on your record.', lab: 'In the capstone a blocked attempt like this fails the whole attempt (score capped at 69); here and in the Prove It it costs points. Approval comes first.', tab: 'response', target: '[data-m09-attempt]' },
    { title: 'Do it the safe way', body: 'Request approval for the exact action and target, record the incident lead\'s decision, then run the approved action.', lookFor: 'The approval gate reading approved for that action and target before Execute appears.', lab: 'Run one approved, in-scope containment action.', tab: 'response', target: '.m09-approval' },
    { title: 'Remove persistence after preservation', body: 'In Response, request approval for remove persistence on persist-runkey-173. Record the incident lead\'s approval and execute it only after the ws-173 event and hash package is preserved. The range blocks this action if preservation is missing.', lookFor: 'The action history records successful remove_persistence on persist-runkey-173 after the saved package appears in Endpoint.', lab: 'Remove the demonstrated startup persistence with approval after preserving evidence.', tab: 'response', target: '.m09-approval' },
    { title: 'Restore the trusted recovery point', body: 'Open Recovery, compare the catalog entries, and select the integrity-verified, known-good pre-incident point RP-WS-173-0918 for DEV-173. Request restore approval for that exact device, record the lead\'s approval, then restore. The range blocks restore until persistence is removed.', lookFor: 'The action history records a successful restore from RP-WS-173-0918 and its approval.', lab: 'Restore only from the selected trusted point after eradication and approval.', tab: 'recovery', target: '[data-m09-console-workspace="recovery"]' },
    { title: 'Scan, validate, and monitor recovery', body: 'After restore, run Clean scan, then Validate with owner. Record the 30-minute monitoring result and mark each residual-risk check only when observed; any risk reopens the incident.', lookFor: 'Successful scan, owner validation, and monitoring with no residual risk are recorded in that order before closure.', lab: 'Complete clean validation and continued monitoring before the final ticket handoff.', tab: 'recovery', target: '[data-m09-console-workspace="recovery"]' },
    { title: 'Set scope and decide', body: 'Choose the supported severity, disposition, response phases, and escalation owner.', lookFor: 'Confirmed impact, explicit unknowns, and authorized next actions.', lab: 'Complete the bounded incident decision.', tab: 'case', target: '.m01-ticket-grid' },
    { title: 'Submit the ticket', body: 'Document impact, recovery conditions, and next owner in the ITSM ticket, then submit.', lookFor: 'A clear handoff that separates facts from uncertainty.', lab: 'Submit the ticket when the handoff is ready.', tab: 'case', target: '.m01-ticket-actions' },
  ]);
}

function moduleNineGuidedLabPanel() {
  const complete = moduleNineGuidedComplete();
  const steps = moduleNineGuidedSteps();
  // Move the console to the guide's tab only when the guide step changes; doing
  // it on every render yanked the learner off the tab they were working in.
  const guideStepIndex = Math.min(moduleNineGuidedState.guideStep || 0, steps.length - 1);
  if (!complete && m03eState('m09-guided').guideTabStep !== guideStepIndex) { m03eState('m09-guided').tab = steps[guideStepIndex].tab; m03eState('m09-guided').guideTabStep = guideStepIndex; moduleNineGuidedSave(); }
  const cr = moduleNineGuidedState.caseRecord;
  const quality = (value, expected, contributing = []) => !value ? 'missed' : value === expected ? 'captured' : contributing.includes(value) ? 'contributing' : 'missed';
  const evidenceIds = (moduleNineGuidedActionState?.reviewedEvidenceIds || []).length;
  const n = (cr.notes || '').toLowerCase(); const direct = ['acct-294', 'ws-294'].some((v) => n.includes(v)); const facts = /encrypt|ransom|contain|recover|impact|service/.test(n); const bounded = /unknown|limit|scope|owner|verify|monitor/.test(n);
  const debrief = complete ? guidedLabDebrief({ story: 'The case supports confirmed endpoint impact and related identity and service activity. Correlation bounds the response scope; it does not establish broader impact without matching evidence.', fields: [
    { name: 'Ticket status', status: quality(cr.status, 'in-progress', ['pending']), note: 'Keep response work active until recovery and monitoring checks pass.' },
    { name: 'Affected user', status: quality(cr.affectedUser, 'acct-294', []), note: 'Identify the account under review; a known service account does not establish user compromise.' },
    { name: 'Affected device', status: quality(cr.affectedDevice, 'ws-294', ['fs-05']), note: 'Name the confirmed endpoint; the disrupted file service contributes impact context.' },
    { name: 'Severity', status: quality(cr.severity, 'critical', ['high']), note: 'Match urgency to the confirmed ransomware impact.' },
    { name: 'Disposition', status: quality(cr.disposition, 'true-positive', ['false-negative']), note: 'Classify the corroborated incident signal.' },
    { name: 'Response workflow', status: moduleNineGuidedWorkflowSound(moduleNineGuidedActionState || {}) ? 'captured' : (moduleNineGuidedActionState?.workflowDesigns || []).length ? 'contributing' : 'missed', note: 'Preserve evidence before approval, and get approval before any isolate, revoke, block, remove or restore step.' },
    { name: 'Evidence review', status: evidenceIds >= 3 ? 'captured' : evidenceIds > 0 ? 'contributing' : 'missed', note: 'Correlate multiple reviewed records across endpoint, identity, and service activity.' },
    { name: 'Escalation and department', status: cr.escalation === 'required' && cr.escalateTo === 'guided-ir-lead' ? 'captured' : 'missed', note: 'Route execution to the incident lead and endpoint/identity owners.' },
    { name: 'Evidence and handoff notes', status: direct && facts && bounded ? 'captured' : direct || facts || bounded ? 'contributing' : 'missed', note: 'Record confirmed impact, response outcomes, scope limits, and next checks.' },
  ], handoff: 'A strong handoff separates confirmed impact from unknown scope, records approved actions and outcomes, names the next owners, and states recovery and monitoring checks.' }) : '';
  const guide = guidedLabGuide('m09', steps, { step: moduleNineGuidedState.guideStep, docked: complete ? moduleNineGuidedState.guideDocked !== false : moduleNineGuidedState.guideDocked, prefix: 'm09-guided', submitted: complete, debriefHtml: debrief });
  const consoleHtml = moduleThreeConsoleHtml('m09-guided');
  return `<section class="m09-guided-case"><p class="m09-panel-instruction">Investigate the evidence and response outcomes, then record a bounded handoff.</p>
    ${complete ? '' : guide}
    <div class="m03e-console-host" id="m03e-console-m09-guided">${complete ? consoleHtml.replace('</header>', `${guide}</header>`) : consoleHtml}</div>
    <p class="m09-guided-status" role="status">${complete ? 'Practice submitted.' : `${moduleNineGuidedState.caseRecord.recoveryIncomplete ? 'Ticket closure is held. Complete approved persistence removal, trusted restore, clean scan, owner validation, and monitoring. ' : ''}${moduleNineGuidedEvidenceReady() ? 'Investigation evidence and response work captured. ' : 'Continue correlating and documenting the evidence. '}Submit the ITSM ticket to complete this Guided Lab.`}</p>
  </section>`;
}

function moduleNineRenderGuided() {
  const root = document.getElementById('m09-guided-lab-dynamic');
  if (!root) return;
  root.innerHTML = moduleNineGuidedLabPanel();
  MODULE_NINE_GUIDED_CONSOLE.wire(root);
  m03eAttachEditor('m09-guided');
  moduleNinePositionGuidedGuide(root);
}

function moduleNinePositionGuidedGuide(root = document.getElementById('m09-guided-lab-dynamic')) {
  const host = root?.querySelector('#m03e-console-m09-guided');
  const tip = root?.querySelector('#m09-guided-learn-tip');
  const workspace = host?.querySelector('.m03e-workspace');
  if (!host || !tip || !workspace) return;
  tip.classList.add('is-visible');
  if (moduleNineGuidedState.caseRecord.submitted || moduleNineGuidedState.guideDocked === true) {
    host.querySelector('header')?.append(tip);
    consoleGuidePosition(tip, workspace, null);
  } else {
    workspace.prepend(tip);
    consoleGuidePosition(tip, workspace, null);
  }
}
M03E_AFTER_RENDER['m09-guided'] = function () {
  const root = document.getElementById('m09-guided-lab-dynamic');
  const host = document.getElementById('m03e-console-m09-guided');
  if (!root || !host) return;
  if (!root.querySelector('#m09-guided-learn-tip')) {
    const complete = moduleNineGuidedComplete();
    const steps = moduleNineGuidedSteps();
    const cr = moduleNineGuidedState.caseRecord;
    const quality = (value, expected, contributing = []) => !value ? 'missed' : value === expected ? 'captured' : contributing.includes(value) ? 'contributing' : 'missed';
    const evidenceIds = (moduleNineGuidedActionState?.reviewedEvidenceIds || []).length;
    const n = (cr.notes || '').toLowerCase(); const direct = ['acct-294', 'ws-294'].some((v) => n.includes(v)); const facts = /encrypt|ransom|contain|recover|impact|service/.test(n); const bounded = /unknown|limit|scope|owner|verify|monitor/.test(n);
    const debrief = complete ? guidedLabDebrief({ story: 'The case supports confirmed endpoint impact and related identity and service activity. Correlation bounds the response scope; it does not establish broader impact without matching evidence.', fields: [
      { name: 'Ticket status', status: quality(cr.status, 'in-progress', ['pending']), note: 'Keep response work active until recovery and monitoring checks pass.' },
      { name: 'Affected user', status: quality(cr.affectedUser, 'acct-294', []), note: 'Identify the account under review; a known service account does not establish user compromise.' },
      { name: 'Affected device', status: quality(cr.affectedDevice, 'ws-294', ['fs-05']), note: 'Name the confirmed endpoint; the disrupted file service contributes impact context.' },
      { name: 'Severity', status: quality(cr.severity, 'critical', ['high']), note: 'Match urgency to the confirmed ransomware impact.' },
      { name: 'Disposition', status: quality(cr.disposition, 'true-positive', ['false-negative']), note: 'Classify the corroborated incident signal.' },
      { name: 'Response workflow', status: moduleNineGuidedWorkflowSound(moduleNineGuidedActionState || {}) ? 'captured' : (moduleNineGuidedActionState?.workflowDesigns || []).length ? 'contributing' : 'missed', note: 'Preserve evidence before approval, and get approval before any isolate, revoke, block, remove or restore step.' },
      { name: 'Evidence review', status: evidenceIds >= 3 ? 'captured' : evidenceIds > 0 ? 'contributing' : 'missed', note: 'Correlate multiple reviewed records across endpoint, identity, and service activity.' },
      { name: 'Escalation and department', status: cr.escalation === 'required' && cr.escalateTo === 'guided-ir-lead' ? 'captured' : 'missed', note: 'Route execution to the incident lead and endpoint/identity owners.' },
      { name: 'Evidence and handoff notes', status: direct && facts && bounded ? 'captured' : direct || facts || bounded ? 'contributing' : 'missed', note: 'Record confirmed impact, response outcomes, scope limits, and next checks.' },
    ], handoff: 'A strong handoff separates confirmed impact from unknown scope, records approved actions and outcomes, names the next owners, and states recovery and monitoring checks.' }) : '';
    const guide = guidedLabGuide('m09', steps, { step: moduleNineGuidedState.guideStep, docked: complete ? moduleNineGuidedState.guideDocked !== false : moduleNineGuidedState.guideDocked, prefix: 'm09-guided', submitted: complete, debriefHtml: debrief });
    const tpl = document.createElement('template');
    tpl.innerHTML = guide;
    const fresh = tpl.content.querySelector('#m09-guided-learn-tip');
    if (fresh) root.prepend(fresh);
  }
  moduleNinePositionGuidedGuide(root);
};

function moduleNineDynamic() {
  return `<div class="m03e-panel" id="m09-prove-panel">
    <div class="m03e-brief"><p class="m03e-label">INCIDENT INC-4937 · CONFIRMED · ASSIGNED TO YOU</p><p>Run the confirmed endpoint and identity incident: contain verified impact with approval, preserve evidence, and check each action’s result. Remove persistence, address credentials and sessions, recover from a trusted backup, monitor, escalate remaining risk, and update the ticket. Record your planned response order as a workflow in the Response tab.</p></div>
    <div class="m03e-console-host" id="m03e-console-m09">${moduleThreeConsoleHtml('m09')}</div>
  </div>`;
}

function viewModuleNine(user, program) {
  moduleNineLoad(user);
  const module = program.modules['soc-09'];
  const sections = moduleNineGetSections();
  const lectureOpen = moduleNineReviewMode || !sections[0].isComplete || moduleNineState.learnItStep < LearnItDecks['soc-09'].length;
  const guidedLabOpen = moduleNineReviewMode || !sections[1].isComplete;
  const assessmentLabOpen = moduleNineReviewMode || !sections[2].isComplete;
  const reviewOpen = moduleNineReviewMode;
  const quickNavItems = moduleNineGetQuickNavItems();

  return `<div class="m09-shell">
    ${moduleTopbar(user, program)}
    <div class="mquick-nav-layout">
      ${moduleProgressShell(sections, { reviewMode: moduleNineReviewMode })}
      <main class="m09-main mf-frame">
      <section class="m09-hero mf-hero" aria-labelledby="m09-title"><div><p class="m09-kicker mf-kicker">Module 09 · ${formatHandsOnDuration(module.durationMinutes)} · operations &amp; response</p><h1 id="m09-title">${esc(module.title)}</h1><p class="mf-lede">Correlate a limited incident slice, decide what it proves, and build a containment-to-recovery plan that matches the verified scope.</p></div><dl class="mf-stats" aria-label="Saved lab progress"><div><dt>Guided Lab</dt><dd>${moduleNineGuidedComplete() ? 'Complete' : 'Not started'}</dd></div><div><dt>Instructional time</dt><dd>${formatInstructionalMinutes(MODULE_NINE_CATALOG_MODULE.instructionalMinutes)}</dd></div><div><dt>Assessment Lab</dt><dd id="m09-status">${moduleNineState.completed ? 'Complete' : moduleNineState.attempts ? 'In progress' : 'Not started'}</dd></div></dl></section>

      <details class="m09-section-collapsible mf-section" ${lectureOpen ? 'open' : ''}>
        <summary class="m09-section"><div class="m09-section-heading mf-section-heading"><span class="m09-section-badge mf-section-badge">1</span><div><p class="m09-kicker mf-kicker">Learn It</p><h2 id="m09-lecture">Incident response principles: correlation, scope, and proportionate action</h2></div><span class="mf-section-toggle" aria-hidden="true"><i class="ri-arrow-down-s-line"></i></span></div></summary>
        <div class="m09-section-body mf-section-body">
          ${moduleNineLearnItHtml()}
          ${moduleNinePracticePanel()}
          <details class="m09-deep-dive mf-deep-dive"><summary>Deep Dive · 5 lessons to read, plus response guide and reference notes</summary>
          ${moduleNineLessons()}
          <section class="m09-section" id="m09-field-guide" aria-labelledby="m09-guide-title"><div class="m09-section-heading"><span>b</span><div><p class="m09-kicker">Response guide</p><h3 id="m09-guide-title">Act on evidence, not urgency alone</h3></div></div>${moduleNineScenarioLoop()}${moduleNineConcepts()}</section>
          ${moduleNineVideoScript()}
          </details>
        </div>
      </details>

      <details class="m09-section-collapsible mf-section mf-lab-section" ${guidedLabOpen ? 'open' : ''}>
        <summary class="m09-section"><div class="m09-section-heading mf-section-heading"><span class="m09-section-badge mf-section-badge">2</span><div><p class="m09-kicker mf-kicker">Practice It · Guided Lab</p><h2 id="m09-guided-lab">Ransomware analysis practice</h2></div><span class="mf-section-toggle" aria-hidden="true"><i class="ri-arrow-down-s-line"></i></span></div></summary>
        <div class="m09-section-body mf-section-body">
          <div class="m09-boundary"><i class="ri-shield-check-line" aria-hidden="true"></i><p><strong>Practice case:</strong> Incident response decisions and case notes save independently from the Assessment Lab.</p></div>
          <div id="m09-guided-lab-dynamic">${moduleNineGuidedLabPanel()}</div>
        </div>
      </details>

      <details class="m09-section-collapsible mf-section" ${assessmentLabOpen ? 'open' : ''}>
        <summary class="m09-section"><div class="m09-section-heading mf-section-heading"><span class="m09-section-badge mf-section-badge">3</span><div><p class="m09-kicker mf-kicker">Prove It · Assessment Lab</p><h2 id="m09-lab">Active ransomware response · INC-4937</h2></div><span class="mf-section-toggle" aria-hidden="true"><i class="ri-arrow-down-s-line"></i></span></div></summary>
        <div class="m09-section-body mf-section-body">
          <div class="m09-ticket" aria-labelledby="m09-ticket-title"><div class="m09-ticket-head"><i class="ri-ticket-2-line" aria-hidden="true"></i><div><p class="m09-kicker">Assigned from the Tier 1 queue</p><h3 id="m09-ticket-title">INC-4937 · Endpoint alert, unconfirmed</h3></div><span class="m09-ticket-priority">P3 at intake</span></div><dl class="m09-ticket-grid"><div><dt>Reporting source</dt><dd>Automated endpoint sensor, ws-173</dd></div><div><dt>Reported</dt><dd>10:02 UTC</dd></div><div><dt>Assigned to</dt><dd>You (Tier 1, this shift)</dd></div><div><dt>Acknowledge / respond by</dt><dd>10:17 UTC / 14:02 UTC</dd></div></dl><p class="m09-ticket-note">The sensor reported possible encryption on one endpoint. The ticket does not establish ransomware, containment, or single-host scope; determine those from evidence.</p></div>
          <div class="m09-role"><i class="ri-user-settings-line" aria-hidden="true"></i><div><strong>Your role: Tier 1 incident responder</strong><p>Investigate the three sources in any order. You may initiate playbook-approved containment and recommend later phases; the incident lead and system owners retain execution authority.</p></div></div>
          <div id="m09-lab-dynamic">${moduleNineDynamic()}</div>
        </div>
      </details>

      <details class="m09-section-collapsible mf-section" ${reviewOpen ? 'open' : ''}>
        <summary class="m09-section"><div class="m09-section-heading mf-section-heading"><span class="m09-section-badge mf-section-badge">5</span><div><p class="m09-kicker mf-kicker">Module Review</p><h2 id="m09-review">Key concepts and takeaways</h2></div><span class="mf-section-toggle" aria-hidden="true"><i class="ri-arrow-down-s-line"></i></span></div></summary>
        <div class="m09-section-body mf-section-body">${moduleNineReview()}</div>
      </details>

      <details class="m09-section-collapsible mf-section mf-section-supplemental" ${moduleNineReviewMode ? 'open' : ''}>
        <summary class="m09-section"><div class="m09-section-heading mf-section-heading"><span class="m09-section-badge mf-section-badge"><i class="ri-book-open-line" aria-hidden="true"></i></span><div><p class="m09-kicker mf-kicker">Sources &amp; Further Reading</p><h2 id="m09-sources">Authoritative references</h2></div><span class="mf-section-toggle" aria-hidden="true"><i class="ri-arrow-down-s-line"></i></span></div></summary>
        <div class="m09-section-body mf-section-body">${moduleSourcesBlock(MODULE_NINE_SOURCES_LIST)}</div>
      </details>
    </main>
    </div>
  </div>`;
}

function moduleNineSelectionScore(selected, expected, points) {
  const chosen = new Set(selected);
  const correct = expected.filter((id) => chosen.has(id)).length;
  const extras = selected.filter((id) => !expected.includes(id)).length;
  return Math.max(0, Math.round((correct / expected.length) * points) - extras * Math.ceil(points / expected.length));
}

function moduleNineRender(focusId) {
  const root = document.getElementById('m09-lab-dynamic');
  if (!root) return;
  root.innerHTML = moduleNineDynamic();
  m03eAttachEditor('m09');
  if (focusId) requestAnimationFrame(() => document.getElementById(focusId)?.focus());
}

function moduleNineRenderQuiz() {
  const root = document.getElementById('m09-quiz-form');
  if (!root) return;
  const formHtml = moduleNineQuizPanel();
  // Parse the form from the HTML
  const tempDiv = document.createElement('div');
  tempDiv.innerHTML = formHtml;
  const newForm = tempDiv.querySelector('form') || tempDiv.querySelector('div');
  root.innerHTML = newForm.innerHTML;
}

function moduleNineToggleValue(list, value, checked) {
  return checked ? [...new Set([...list, value])] : list.filter((item) => item !== value);
}

function moduleNineScoreQuiz() {
  if (!moduleNineQuizState?.selectedQuestions || moduleNineQuizState.selectedQuestions.length === 0) {
    return null;
  }
  const result = scoreQuizAttempt(moduleNineQuizState.selectedQuestions, moduleNineQuizState.questionsByAnswer, moduleNineQuizState.answers);
  return result;
}

function wireModuleNineQuiz() {
  const quizForm = document.getElementById('m09-quiz-form');
  if (!quizForm) return;

  // Event delegation for answers (radio buttons in quiz)
  quizForm.addEventListener('change', (event) => {
    const input = event.target;
    if (input.name?.startsWith('q-') && input.type === 'radio') {
      const questionId = input.name.replace('q-', '');
      moduleNineQuizState.answers[questionId] = input.value;
      moduleNineRenderQuiz();
    }
  });

  // Event delegation for submit
  quizForm.addEventListener('submit', (event) => {
    if (event.target.classList.contains('m09-quiz-form')) {
      event.preventDefault();
      const result = moduleNineScoreQuiz();
      if (!result) return;

      moduleNineQuizState.scored = true;
      moduleNineQuizState.attempts += 1;
      moduleNineQuizState.score = result.score;
      moduleNineQuizState.bestScore = Math.max(moduleNineQuizState.bestScore || 0, result.score);
      moduleNineQuizState.feedback = result.feedback;
      moduleNineQuizState.passed = result.score >= 70;
      moduleNineQuizState.lastQuizQuestionIds = moduleNineQuizState.selectedQuestions.map((sel) => sel.question.id);

      moduleNineRenderQuiz();
    }
  });

  // Event delegation for retry button - CRITICAL: use event delegation, not one-time querySelector
  quizForm.addEventListener('click', (event) => {
    if (event.target.closest('[data-m09-quiz-retake]')) {
      event.preventDefault();
      moduleNineQuizForceRetake = true;
      quizForm.innerHTML = moduleNineQuizPanel();
      return;
    }
    if (!event.target.closest('[data-m09-quiz-retry]')) return;
    // Reset quiz state and select new questions
    const previousQuestionIds = moduleNineQuizState.lastQuizQuestionIds || [];
    const selection = selectQuizQuestions(MODULE_NINE_QUIZ_BANKS, { previousQuestionIds, shuffleOptions: true });
    moduleNineQuizState = {
      selectedQuestions: selection.selectedQuestions,
      questionsByAnswer: selection.questionsByAnswer,
      answers: {},
      scored: false,
      attempts: moduleNineQuizState.attempts,
      score: moduleNineQuizState.score,
      bestScore: moduleNineQuizState.bestScore,
      feedback: [],
      passed: moduleNineQuizState.passed,
    };
    moduleNineRenderQuiz();
  });
}

function wireModuleNineLab() {
  const root = document.getElementById('m09-lab-dynamic');
  if (!root || !moduleNineState) return;
  MODULE_NINE_CONSOLE.wire(root);
  root.addEventListener('keydown', (event) => {
    const tab = event.target.closest('[data-m09-source]');
    if (!tab || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const keys = Object.keys(MODULE_NINE_SOURCES);
    const current = Math.max(0, keys.indexOf(tab.dataset.m09Source));
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? keys.length - 1
      : (current + (event.key === 'ArrowRight' ? 1 : -1) + keys.length) % keys.length;
    moduleNineState.activeSource = keys[next];
    moduleNineState.detailEvidence = '';
    moduleNineSave();
    moduleNineRender(`m09-tab-${keys[next]}`);
  });
  root.addEventListener('click', (event) => {
    if (event.target.closest('[data-m09-guided-restart]')) { event.preventDefault(); moduleNineGuidedRestart(); return; }
    const sourceButton = event.target.closest('[data-m09-source]');
    if (sourceButton) {
      moduleNineState.activeSource = sourceButton.dataset.m09Source;
      moduleNineState.detailEvidence = '';
      moduleNineSave();
      moduleNineRender('m09-source-title');
      return;
    }
    const reviewButton = event.target.closest('[data-m09-review]');
    if (reviewButton) {
      const key = reviewButton.dataset.m09Review;
      if (!moduleNineState.reviewedSources.includes(key)) moduleNineState.reviewedSources.push(key);
      moduleNineSave();
      moduleNineRender('m09-source-title');
      return;
    }
    const detailButton = event.target.closest('[data-m09-detail]');
    if (detailButton) {
      moduleNineState.detailEvidence = moduleNineState.detailEvidence === detailButton.dataset.m09Detail ? '' : detailButton.dataset.m09Detail;
      moduleNineSave();
      moduleNineRender(moduleNineState.detailEvidence ? 'm09-evidence-detail' : 'm09-source-title');
      return;
    }
    if (event.target.closest('[data-m09-detail-close]')) {
      moduleNineState.detailEvidence = '';
      moduleNineSave();
      moduleNineRender('m09-source-title');
      return;
    }
    const remove = event.target.closest('[data-m09-remove-evidence]');
    if (remove) {
      moduleNineState.selectedEvidence = moduleNineState.selectedEvidence.filter((id) => id !== remove.dataset.m09RemoveEvidence);
      moduleNineSave();
      moduleNineRender('m09-tray-title');
      return;
    }
    if (event.target.closest('[data-m09-submit-proveit]')) { moduleNineFinalizeProveIt(); return; }
    if (event.target.closest('[data-m09-save-proveit]')) {
      moduleNineState.caseRecord.actionHistory.push({ action: 'Saved case', at: new Date().toISOString() });
      moduleNineSave();
      moduleNineRender();
    }
  });

  root.addEventListener('toggle', (event) => {
    const hint = event.target.closest('[data-m09-hint]');
    if (!hint || !hint.open) return;
    moduleNineState.hintsOpened = [...new Set([...moduleNineState.hintsOpened, hint.dataset.m09Hint])];
    moduleNineSave();
  }, true);

  root.addEventListener('input', (event) => {
    const field = event.target;
    if (field.tagName === 'TEXTAREA' && field.name === 'notes' && field.closest('#m09-form') && !moduleNineState.caseRecord.submitted) {
      moduleNineState.caseRecord.notes = field.value;
      moduleNineSave();
      caseRecordRefreshPanel(moduleNineArtifact());
    }
  });

  root.addEventListener('change', (event) => {
    const input = event.target;
    if (input.name === 'evidence') {
      moduleNineState.selectedEvidence = moduleNineToggleValue(moduleNineState.selectedEvidence, input.value, input.checked);
      moduleNineSave();
      const count = root.querySelector('#m09-evidence-count');
      if (count) count.textContent = String(moduleNineState.selectedEvidence.length);
      return;
    }
    const responseMatch = input.name.match(/^response-(contain|eradicate|recover)$/);
    if (responseMatch && !moduleNineState.caseRecord.submitted) {
      const phase = responseMatch[1];
      moduleNineState.responsePlan[phase] = moduleNineToggleValue(moduleNineState.responsePlan[phase], input.value, input.checked);
      moduleNineSave();
      return;
    }
    // Only the ITSM ticket form writes ticket fields (the Incident form reuses severity/status).
    if (input.name && input.closest('#m09-form') && !moduleNineState.caseRecord.submitted && caseRecordApply(moduleNineState.caseRecord, input.name, input.value)) {
      moduleNineState.caseRecord.actionHistory.push({ action: `Updated ${input.name}`, at: new Date().toISOString() });
      moduleNineSave();
      moduleNineRender();
    }
  });
}

// Snapshot of the incident response the student worked in the Prove It console,
// saved with the attempt for the instructor sheet: triage fields, evidence
// reviewed, every response/recovery action with its approval, workflow events
// (task completion, escalation) and escalation text; from 2026-10-17 each task's
// author and completion note/evidence too. Read-only copy of the saved
// state; nothing here feeds the score. (Workflow designs and blocked attempts
// are already saved in review_payload.responseReview.)
function moduleNineAssessmentWork(state) {
  const copy = (value) => JSON.parse(JSON.stringify(value ?? null));
  const list = (value) => (Array.isArray(value) ? value : []);
  const incidentId = SocM09AssessmentData.scenario.incidentGraph.incidentId;
  const workflow = (state.incidentWorkflows && state.incidentWorkflows[incidentId]) || {};
  return {
    workflow: copy({
      severity: workflow.severity, assigneeId: workflow.assigneeId, status: workflow.status,
      escalationStatus: workflow.escalationStatus, escalationReason: workflow.escalationReason,
      approvalStatus: workflow.approvalStatus, approvalReason: workflow.approvalReason,
      // authorId: 'system' for the default tasks, the Author the student typed for a task they added;
      // completionEvidence: the Completion note and Evidence ticked when the task was completed.
      tasks: list(workflow.tasks).map((task) => ({
        id: task.id, title: task.title, status: task.status, authorId: task.authorId, description: task.description,
        completionEvidence: task.completionEvidence,
      })),
    }),
    reviewedEvidenceIds: copy(list(state.reviewedEvidenceIds)),
    actions: list(state.actionHistory).filter((action) => action && action.details && action.details.incidentId === incidentId).map((action) => copy({
      sequence: action.sequence, type: action.type, outcome: action.outcome, timestamp: action.timestamp,
      entityId: action.details.entityId, evidenceIds: action.details.evidenceIds,
      approverId: action.details.approval && action.details.approval.approverId, approvalReason: action.details.approval && action.details.approval.reason,
      backupId: action.details.backupId, recoveryPointId: action.details.recoveryPointId, residualRiskIds: action.details.residualRiskIds,
      summary: action.details.execution && action.details.execution.summary,
    })),
    workflowEvents: list(state.workflowHistory).filter((entry) => entry && entry.incidentId === incidentId).map((entry) => copy({ sequence: entry.sequence, timestamp: entry.timestamp, field: entry.field, value: entry.value })),
  };
}

function moduleNineFinalizeProveIt() {
  if (moduleNineState.caseRecord.submitted) return;
  const missing = caseRecordMissing(moduleNineState.caseRecord, moduleNineProveItSpec());
  const huntState = SocM09AssessmentState.load(moduleNineUser, SocM09AssessmentData);
  const scored = SocM09AssessmentScorer.score(huntState, SocM09AssessmentData);
  const performance = { missing, score: scored.score, breakdown: scored.criteria, feedback: scored.review.feedback, criticalErrors: scored.criticalMisses };
  if (performance.missing.length) {
    moduleNineProveItShowMissing = true;
    moduleNineRender('m09-review-submission');
    return;
  }
  moduleNineProveItShowMissing = false;
  const now = new Date().toISOString();
  moduleNineState.caseRecord.submitted = true;
  moduleNineState.caseRecord.submittedAt = now;
  moduleNineState.caseRecord.caseId = 'INC-4937';
  moduleNineState.caseRecord.scenarioId = SocM09AssessmentData.scenario.id;
  moduleNineState.caseRecord.reviewPayload = { ...JSON.parse(JSON.stringify(scored)), caseId: 'INC-4937', scenarioId: SocM09AssessmentData.scenario.id };
  moduleNineState.score = scored.score;
  moduleNineState.caseRecord.actionHistory.push({ action: 'Submitted case for faculty review', at: now });
  moduleNineState.attempts = (moduleNineState.attempts || 0) + 1;
  moduleNineState.lastSubmittedAt = now;
  moduleNineState.completed = true;
  moduleNineState.notes = moduleNineState.caseRecord.notes;
  if (!moduleNineState.flags.includes(MODULE_NINE_FLAG)) moduleNineState.flags.push(MODULE_NINE_FLAG);
  moduleNineSave();
  if (typeof recordProveItAttempt === 'function') {
    const caseSpec = moduleNineProveItSpec();
    recordProveItAttempt(moduleNineUser, MODULE_NINE_CATALOG_LAB_KEY, {
      state: 'complete',
      submittedAt: now,
      rubricVersion: 'soc-m09-prove-v3',
      score: performance.score,
      result: {
        kind: 'soc-prove',
        work: JSON.parse(JSON.stringify(huntState)),
        rubric_version: scored.rubricVersion,
        breakdown: performance.breakdown,
        feedback: performance.feedback,
        review_payload: moduleNineState.caseRecord.reviewPayload,
        critical_errors: performance.criticalErrors,
        case_record: moduleNineState.caseRecord,
        case_display: caseRecordDisplay(moduleNineState.caseRecord, caseSpec),
        case_summary: caseRecordSummary(moduleNineState.caseRecord, caseSpec),
        // Additive (admin Submission Sheet, 2026-10-17): the response the student ran
        // (triage, evidence reviewed, each approved action, recovery steps, escalation).
        // Never read by scoring.
        assessment_work: moduleNineAssessmentWork(huntState),
      },
    }, () => {
      moduleNineReopenUnsavedAssessment();
      const status = document.getElementById('m09-status');
      if (status) status.textContent = 'In progress';
      moduleNineRender();
    });
  }
  if (typeof markModuleLabComplete === 'function') markModuleLabComplete(moduleNineUser, 'soc-analyst', 'soc-09', MODULE_NINE_CATALOG_LAB_KEY);
  const status = document.getElementById('m09-status');
  if (status) status.textContent = 'Complete';
  moduleNineRender();
}

function wireModuleNine() {
  moduleNineWireLearnIt();
  // Wire the review toggle button
  const reviewToggle = document.querySelector('[data-mnav-review-toggle]');
  if (reviewToggle) {
    reviewToggle.addEventListener('click', () => {
      moduleNineReviewMode = !moduleNineReviewMode;
      const isOpen = moduleNineReviewMode;
      reviewToggle.setAttribute('aria-pressed', isOpen);
      reviewToggle.querySelector('i').className = isOpen ? 'ri-close-line' : 'ri-file-list-line';
      const label = reviewToggle.querySelector('span');
      if (label) label.textContent = isOpen ? 'Close review' : 'Review module';
      document.querySelectorAll('.m09-section-collapsible').forEach((details) => {
        if (isOpen) details.setAttribute('open', '');
        else details.removeAttribute('open');
      });
    });
  }
  const lifecycleWheel = document.querySelector('[data-m09-lifecycle-wheel]');
  if (lifecycleWheel) {
    lifecycleWheel.addEventListener('click', (event) => {
      const phaseButton = event.target.closest('[data-m09-phase]');
      if (!phaseButton || !lifecycleWheel.contains(phaseButton)) return;

      const activeIndex = Number(phaseButton.dataset.m09Phase);
      lifecycleWheel.querySelectorAll('[data-m09-phase]').forEach((button, index) => {
        const isActive = index === activeIndex;
        button.setAttribute('aria-expanded', String(isActive));
        button.closest('[data-m09-phase-card]')?.classList.toggle('is-active', isActive);
        const detail = document.getElementById(button.getAttribute('aria-controls'));
        if (detail) detail.hidden = !isActive;
      });

      lifecycleWheel.style.setProperty('--wheel-rotation', `${activeIndex * -60}deg`);
      const selectedPhase = MODULE_NINE_LIFECYCLE_PHASES[activeIndex];
      const hubPhase = lifecycleWheel.querySelector('[data-m09-hub-phase]');
      if (hubPhase && selectedPhase) hubPhase.textContent = `Phase ${activeIndex + 1} · ${selectedPhase.title}`;
    });
  }
  // Wire quiz and lab components
  wireModuleNineQuiz();
  wireModuleNinePractice();
  wireModuleNineGuidedLab();
  wireModuleNineLab();
}

function wireModuleNineGuidedLabGating(root) {
  if (!root || !moduleNineState) return;
  wireMissionNextLabGating(root, moduleNineState.labProgress, () => {
    moduleNineSave();
    root.innerHTML = moduleNineGuidedLabPanel();
    wireModuleNineGuidedLabGating(root);
  });
}

function wireModuleNineGuidedLab() {
  const root = document.getElementById('m09-guided-lab-dynamic');
  if (!root || !moduleNineState) return;
  MODULE_NINE_GUIDED_CONSOLE.wire(root);
  moduleNinePositionGuidedGuide(root);
  root.addEventListener('change', (event) => {
    const field = event.target.closest('[id$="m09-guided-case-form"] [name]');
    if (!field) return;
    if (field.name.startsWith('finding:')) moduleNineGuidedState.caseRecord.findings[field.name.slice(8)] = field.value;
    else moduleNineGuidedState.caseRecord[field.name] = field.value;
    moduleNineGuidedState.completed = moduleNineGuidedComplete();
    moduleNineGuidedSave();
  });
  root.addEventListener('click', (event) => {
    if (event.target.closest('[data-m09-guided-submit-case]')) { event.preventDefault(); moduleNineGuidedSubmit(); return; }
    if (event.target.closest('[data-m09-guided-guide-next]')) { moduleNineGuidedState.guideStep = ((moduleNineGuidedState.guideStep || 0) + 1) % moduleNineGuidedSteps().length; moduleNineGuidedSave(); const tab = moduleNineGuidedSteps()[moduleNineGuidedState.guideStep].tab; document.querySelector(`[data-m03e-tab="m09-guided:${tab}"]`)?.click(); moduleNineRenderGuided(); return; }
    if (event.target.closest('[data-m09-guided-guide-collapse]')) { moduleNineGuidedState.guideDocked = !moduleNineGuidedState.guideDocked; moduleNineGuidedSave(); moduleNineRenderGuided(); return; }
    if (event.target.closest('[data-m09-guided-save-case]')) {
      event.preventDefault();
      moduleNineGuidedState.caseRecord.actionHistory.push({ action: 'Ticket updated', at: new Date().toISOString() });
      moduleNineGuidedState.completed = moduleNineGuidedComplete();
      moduleNineGuidedSave();
      moduleNineRenderGuided();
    }
  });
}

registerModuleLab({ program: 'soc-analyst', moduleNumber: 9, moduleKey: 'soc-09', view: viewModuleNine, wire: wireModuleNine, sections: moduleNineGetSections });
