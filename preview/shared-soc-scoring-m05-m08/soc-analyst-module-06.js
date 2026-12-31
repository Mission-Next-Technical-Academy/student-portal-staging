/* Module 06 — assisted hypothesis-led threat hunt.
 * Every identity, host, indicator, and event is synthetic and browser-local.
 */

const MODULE_SIX_LAB_ID = 'm06-hypothesis-hunt-v1';
const MODULE_SIX_FLAG = 'M06-HUNT-SCOPE-COMPLETE';
const MODULE_SIX_CATALOG_LAB_KEY = 'lab-threat-hunt';
const MODULE_SIX_PASSING_SCORE = 70;

const MODULE_SIX_QUIZ_BANKS = [
  {
    conceptId: 'testable-hypothesis',
    conceptTitle: 'Frame a testable hypothesis',
    questions: [
      {
        id: 'm06-q-hyp-1',
        prompt: 'Which hypothesis can be effectively tested with available endpoint and sign-in data?',
        options: [
          { id: 'a', text: 'The entire enterprise is compromised and all users are affected.' },
          { id: 'b', text: 'The same suspicious script behavior recurred on another device.' },
          { id: 'c', text: 'Malware exists somewhere in the world.' },
          { id: 'd', text: 'File hashes are always reliable indicators of intent.' },
        ],
        correctId: 'b',
        feedbackCorrect: 'Testable hypotheses name a specific behavior, entities it may affect, and evidence that would support or weaken it. Broad or unfalsifiable claims cannot guide a hunt.',
        feedbackIncorrect: 'A testable hypothesis is narrow enough to evaluate with available data and falsifiable if the evidence does not support it.',
      },
      {
        id: 'm06-q-hyp-2',
        prompt: 'A hunt begins with observing unsigned script execution beneath a document reader, followed by a connection to an unusual address. What is the BEST hypothesis for a second pass through the data?',
        options: [
          { id: 'a', text: 'Every document reader is malicious.' },
          { id: 'b', text: 'The destination address is always used by attackers.' },
          { id: 'c', text: 'The same file fingerprint and destination combination may appear on other devices with different users.' },
          { id: 'd', text: 'Sign-in logs are unreliable and should not be consulted.' },
        ],
        correctId: 'c',
        feedbackCorrect: 'A good hypothesis narrows scope by naming specific indicators and asks whether they recur together under similar conditions. Testing this bounds the hunt and limits false positives.',
        feedbackIncorrect: 'Build the hypothesis by generalizing from the seed observation: what pattern, if repeated, would expand the evidence set while remaining testable?',
      },
      {
        id: 'm06-q-hyp-3',
        prompt: 'Why is a hypothesis valuable in threat hunting when you have access to all raw logs?',
        options: [
          { id: 'a', text: 'It eliminates the need to examine data; the hypothesis alone is proof.' },
          { id: 'b', text: 'It focuses the investigation on specific indicators and behaviors, avoiding false pivots and disconnected findings.' },
          { id: 'c', text: 'Raw logs are always incomplete, so the hypothesis must fill the gaps.' },
          { id: 'd', text: 'Hypotheses are required by regulation; they do not affect the hunt quality.' },
        ],
        correctId: 'b',
        feedbackCorrect: 'Hypotheses provide structure. They narrow the data set, define what evidence would be decisive, and prevent confirmation bias by stating falsifiability upfront.',
        feedbackIncorrect: 'A hypothesis is not evidence. It is a guide to focus your search and define which findings matter.',
      },
      {
        id: 'm06-q-hyp-4',
        prompt: 'A hypothesis states: "An unusual command-line script was launched from a productivity application on two devices by different users at a similar time." Which observation would MOST weaken this hypothesis?',
        options: [
          { id: 'a', text: 'The script uses encoding to obscure its arguments.' },
          { id: 'b', text: 'The application is signed and trusted by the vendor.' },
          { id: 'c', text: 'The same command-line script appears on a management server launched by a scheduled task during approved maintenance.' },
          { id: 'd', text: 'No network connections are observed from either device after the script runs.' },
        ],
        correctId: 'c',
        feedbackCorrect: 'A weakening observation shows the suspected behavior has a benign explanation in a different context. Alternative causation undermines the malicious interpretation.',
        feedbackIncorrect: 'Consider which finding would offer an alternative explanation for the same script execution pattern, reducing the likelihood of compromise.',
      },
    ],
  },
  {
    conceptId: 'indicator-pivot',
    conceptTitle: 'Use indicators as pivots',
    questions: [
      {
        id: 'm06-q-piv-1',
        prompt: 'In threat hunting, what is the BEST use of an indicator (file hash, IP address, domain)?',
        options: [
          { id: 'a', text: 'An indicator alone proves guilt; any match automatically confirms a compromise.' },
          { id: 'b', text: 'An indicator narrows results and provides a starting point; behavioral context must validate the match.' },
          { id: 'c', text: 'Indicators are always false positives and should be ignored.' },
          { id: 'd', text: 'An indicator is used only after all other analysis is complete.' },
        ],
        correctId: 'b',
        feedbackCorrect: 'Indicators are pivots, not verdicts. A file hash or address can narrow a large data set, but matching rows must be examined for timing, parent processes, user context, and other behavioral signals.',
        feedbackIncorrect: 'Think of an indicator as a search filter that reduces noise but does not replace behavioral analysis.',
      },
      {
        id: 'm06-q-piv-2',
        prompt: 'An unsigned file with hash "aaa..." launched from two different parent processes on two devices. What is the NEXT step?',
        options: [
          { id: 'a', text: 'Declare both devices compromised; no further analysis is needed.' },
          { id: 'b', text: 'Ignore the hash match because the parent processes differ.' },
          { id: 'c', text: 'Compare the parent processes, timing, user contexts, and network behavior to determine if the pattern is consistent.' },
          { id: 'd', text: 'Report only the first match and close the hunt.' },
        ],
        correctId: 'c',
        feedbackCorrect: 'The indicator matched twice; now evaluate whether the conditions around each match support a single malicious pattern or represent unrelated events.',
        feedbackIncorrect: 'A repeated indicator is valuable, but consistency of the surrounding behavior determines whether the matches are meaningful.',
      },
      {
        id: 'm06-q-piv-3',
        prompt: 'A destination IP address (203.0.113.77) appears in both an endpoint query and a sign-in query. Which claim is MOST justified?',
        options: [
          { id: 'a', text: 'The IP address alone proves an account compromise.' },
          { id: 'b', text: 'The shared IP suggests the endpoint activity and identity session may be part of the same event chain; verify the timing and user alignment.' },
          { id: 'c', text: 'The address match is coincidental and unrelated.' },
          { id: 'd', text: 'All sign-ins from this address are malicious.' },
        ],
        correctId: 'b',
        feedbackCorrect: 'Cross-source indicators strengthen an investigation. The shared destination suggests a coordinated event, but only behavioral correlation (timing, accounts, processes) confirms the link.',
        feedbackIncorrect: 'An indicator appearing in multiple sources is a signal worth investigating, not a proof of causation.',
      },
      {
        id: 'm06-q-piv-4',
        prompt: 'Why is it risky to rely on a single indicator (file hash) to scope an incident across the enterprise?',
        options: [
          { id: 'a', text: 'File hashes are random and never repeat.' },
          { id: 'b', text: 'The same bytes can be present for legitimate reasons (software updates, administrative tools) and malicious reasons. Behavioral context is required to distinguish them.' },
          { id: 'c', text: 'Hashes are always forged by attackers.' },
          { id: 'd', text: 'Scoping is not necessary in hunting.' },
        ],
        correctId: 'b',
        feedbackCorrect: 'A shared file hash proves the bytes are identical, but legitimate and malicious software can have the same hash. Context (parent process, user, execution time, network behavior) separates them.',
        feedbackIncorrect: 'An indicator is a narrow lens. Widen the view to include behavioral signals before scoping an entire organizational response.',
      },
    ],
  },
  {
    conceptId: 'scoped-query',
    conceptTitle: 'Construct a scoped query',
    questions: [
      {
        id: 'm06-q-qry-1',
        prompt: 'A KQL-style query is supposed to find every sign-in from IP 203.0.113.77. Which query has the correct structure?',
        options: [
          { id: 'a', text: 'SignInActivity | where SourceIp = 203.0.113.77 | sort by TimeGenerated asc' },
          { id: 'b', text: 'SignInActivity | where SourceIp == "203.0.113.77" | sort by TimeGenerated asc' },
          { id: 'c', text: 'SignInActivity | SourceIp "203.0.113.77"' },
          { id: 'd', text: 'where SourceIp == 203.0.113.77' },
        ],
        correctId: 'b',
        feedbackCorrect: 'Correct syntax: table name, pipe, where with == and quoted string value, pipe, sort by field ascending. The equality operator == and quoted value are required.',
        feedbackIncorrect: 'Queries require: a table, a where clause with == for equality, quoted string values, and a chronological sort. Use this template for consistent results.',
      },
      {
        id: 'm06-q-qry-2',
        prompt: 'After filtering endpoint activity by file hash, 12 rows remain. Why is sorting by time ascending a necessary step?',
        options: [
          { id: 'a', text: 'Sorting makes the results look organized; it does not affect investigation quality.' },
          { id: 'b', text: 'Time order reveals sequence and causation. Early executions may explain later ones, and clusters can indicate coordinated activity.' },
          { id: 'c', text: 'Sorting is never necessary.' },
          { id: 'd', text: 'Descending sort is better; ascending time is irrelevant.' },
        ],
        correctId: 'b',
        feedbackCorrect: 'Chronological order is critical. A timeline shows which action triggered which consequence and whether events cluster (suggesting automation) or spread (suggesting multiple independent incidents).',
        feedbackIncorrect: 'Time sequencing is part of the evidence. Sorted data tells a story; unsorted data is just noise.',
      },
      {
        id: 'm06-q-qry-3',
        prompt: 'You query endpoint activity and get 47 results. The hypothesis was to find "the same unsigned script on two devices." Which action is BEST?',
        options: [
          { id: 'a', text: 'Accept all 47 rows as evidence of enterprise-wide compromise.' },
          { id: 'b', text: 'Refine the query with additional filters (process parent, account, time window) to narrow to the most relevant rows.' },
          { id: 'c', text: 'Ignore all results and start over with a new hypothesis.' },
          { id: 'd', text: 'Accept the first row as sufficient proof and close the hunt.' },
        ],
        correctId: 'b',
        feedbackCorrect: 'Large result sets indicate the pivot is too broad. Add context filters (parent process, account, time proximity) to focus on rows that test the hypothesis.',
        feedbackIncorrect: 'A successful query reduces noise. If you are still seeing benign distractors, refine the filter to improve signal.',
      },
      {
        id: 'm06-q-qry-4',
        prompt: 'A sign-in query returns two rows: one from the seed source IP at 08:47, another from the same IP at 14:33 on a different day. For a hunt focused on a single incident window, what is the appropriate action?',
        options: [
          { id: 'a', text: 'Keep both rows; they are both matches.' },
          { id: 'b', text: 'Add a time filter to narrow to the incident window. The second match may be unrelated or from a different threat actor.' },
          { id: 'c', text: 'Discard both rows because they are not in the same hour.' },
          { id: 'd', text: 'Accept both rows without question.' },
        ],
        correctId: 'b',
        feedbackCorrect: 'Temporal scoping is part of hypothesis-led hunting. A match hours or days away may be coincidental or from a different campaign. Confine searches to the incident window.',
        feedbackIncorrect: 'Broaden temporal scope only if the hypothesis explicitly includes prolonged persistence or follow-on activity.',
      },
    ],
  },
  {
    conceptId: 'bookmark-discipline',
    conceptTitle: 'Practice bookmark discipline',
    questions: [
      {
        id: 'm06-q-bm-1',
        prompt: 'A hunt yields 13 matching rows. How many should be bookmarked for the final evidence set?',
        options: [
          { id: 'a', text: 'All 13; more evidence is always better.' },
          { id: 'b', text: 'Only the few rows that directly establish the hypothesis and scope; extra rows weaken the evidence set.' },
          { id: 'c', text: 'None; bookmarks are a waste of time.' },
          { id: 'd', text: 'At least 50 rows to meet a reporting standard.' },
        ],
        correctId: 'b',
        feedbackCorrect: 'Bookmark discipline: select only the decisive few. Unrelated benign rows create noise and distract from the core finding. Quality evidence over volume.',
        feedbackIncorrect: 'A tight evidence set is more persuasive than a large, diluted one. Each bookmark should directly test the hypothesis.',
      },
      {
        id: 'm06-q-bm-2',
        prompt: 'Two endpoint rows show the same unsigned script. One has an expected parent process; one has an unusual parent. Which should be bookmarked?',
        options: [
          { id: 'a', text: 'Both; the file hash is the same.' },
          { id: 'b', text: 'Only the benign match; it proves the script is safe.' },
          { id: 'c', text: 'Only the unusual match; it supports the malicious hypothesis.' },
          { id: 'd', text: 'Neither; evidence is unreliable.' },
        ],
        correctId: 'c',
        feedbackCorrect: 'Bookmark what tests the hypothesis. The unusual parent-child relationship is decisive; the expected one is a distractor. Exclude noise.',
        feedbackIncorrect: 'Each bookmark should move the investigation forward. Benign examples, even with the same hash, are not part of the evidence chain.',
      },
      {
        id: 'm06-q-bm-3',
        prompt: 'You have bookmarked four rows: two endpoints with the suspicious file and two sign-ins from the shared destination. An analyst reviews your findings. What question might they ask?',
        options: [
          { id: 'a', text: 'Why did you bookmark the endpoint rows but not the process names?' },
          { id: 'b', text: 'Do the sign-in times align with the endpoint execution times, and do the accounts match?' },
          { id: 'c', text: 'Why are the rows different table names?' },
          { id: 'd', text: 'Bookmarks are never questioned.' },
        ],
        correctId: 'b',
        feedbackCorrect: 'A strong evidence set connects rows across sources. The analyst expects bookmarks to form a coherent chain: same indicators, aligned timing, same entities.',
        feedbackIncorrect: 'Bookmarks should tell a story. If cross-source rows do not corroborate each other, the evidence is weak.',
      },
      {
        id: 'm06-q-bm-4',
        prompt: 'After running two scoped queries, you have 6 results total. The hypothesis predicted 2 rows per source. What is the BEST next step?',
        options: [
          { id: 'a', text: 'Bookmark all 6 and report enterprise-wide compromise.' },
          { id: 'b', text: 'Use additional context (time, account, process parent) to identify the most relevant 4 rows that test the hypothesis.' },
          { id: 'c', text: 'Discard all 6 and start a new hunt.' },
          { id: 'd', text: 'Bookmark only 1 row as a minimum.' },
        ],
        correctId: 'b',
        feedbackCorrect: 'Query results are a starting point. Bookmark the rows that best test the hypothesis. If you have more than expected, additional filters help identify the core signal.',
        feedbackIncorrect: 'Numbers matter. A hypothesis that predicted 2 + 2 but yielded 3 + 3 suggests scope drift or filter issues. Refine to align with the prediction.',
      },
    ],
  },
  {
    conceptId: 'attack-mapping',
    conceptTitle: 'Map ATT&CK behavior precisely',
    questions: [
      {
        id: 'm06-q-atk-1',
        prompt: 'Endpoint telemetry shows a script being executed with encoded arguments. The sign-in data shows an unfamiliar client refreshing a session from an unusual address. Which TWO techniques are DIRECTLY supported by this evidence?',
        options: [
          { id: 'a', text: 'T1059 (Command and Scripting Interpreter) and T1078 (Valid Accounts).' },
          { id: 'b', text: 'T1566 (Phishing) and T1204 (User Execution).' },
          { id: 'c', text: 'T1098 (Account Manipulation) and T1555 (Credentials from Password Stores).' },
          { id: 'd', text: 'T1082 (System Information Discovery) and T1010 (Application Window Discovery).' },
        ],
        correctId: 'a',
        feedbackCorrect: 'Script execution with arguments maps to T1059. Active session from an unfamiliar source maps to T1078 (using valid account credentials). Do not infer phishing or downloads not shown in logs.',
        feedbackIncorrect: 'Map only the techniques directly demonstrated by the telemetry. Avoid inferring delivery, download, or persistence behavior not present in the data.',
      },
      {
        id: 'm06-q-atk-2',
        prompt: 'A log shows an outbound connection from a host to an external IP. The data does NOT show what was transferred or whether a file was downloaded. Which technique should NOT be mapped?',
        options: [
          { id: 'a', text: 'T1071 (Application Layer Protocol) for the connection itself.' },
          { id: 'b', text: 'T1105 (Ingress Tool Transfer) for the file download.' },
          { id: 'c', text: 'T1203 (Exploitation for Client Execution) for the connection.' },
          { id: 'd', text: 'Both B and C should not be mapped.' },
        ],
        correctId: 'b',
        feedbackCorrect: 'The connection is observed; the payload transfer is not. T1105 requires evidence of file transfer, not just a network connection. Do not infer techniques absent from the logs.',
        feedbackIncorrect: 'ATT&CK mapping should stay inside the evidence boundary. A connection alone does not prove tool transfer, exploitation, or lateral movement.',
      },
      {
        id: 'm06-q-atk-3',
        prompt: 'Why is precise ATT&CK mapping important in a threat hunt?',
        options: [
          { id: 'a', text: 'It replaces the need for behavioral analysis; techniques are proof on their own.' },
          { id: 'b', text: 'It communicates to responders what specific behaviors were observed, enabling targeted detection and response.' },
          { id: 'c', text: 'ATT&CK techniques are rarely relevant to threat hunting.' },
          { id: 'd', text: 'Mapping ensures every possible technique is listed.' },
        ],
        correctId: 'b',
        feedbackCorrect: 'Precise mapping guides response. If you map only T1059, defenders focus on script-execution prevention. If you infer T1105, they may waste effort on network monitoring.',
        feedbackIncorrect: 'ATT&CK is a communication tool. Accurate mapping focuses the response team on the demonstrated threat, not on speculation.',
      },
      {
        id: 'm06-q-atk-4',
        prompt: 'Two instances of a malicious script appear on different devices, both with network connections to the same external address. Each device is from a different organizational unit. What is the minimal ATT&CK set justified by the evidence?',
        options: [
          { id: 'a', text: 'T1059, T1078, and T1105, because multiple devices are affected.' },
          { id: 'b', text: 'T1059 and T1078, because these are directly demonstrated. T1105 is not shown; the connection exists, but file transfer is not proven.' },
          { id: 'c', text: 'Only T1078, because valid accounts were used.' },
          { id: 'd', text: 'All techniques in the ATT&CK framework, because we cannot be certain.' },
        ],
        correctId: 'b',
        feedbackCorrect: 'Stick to the evidence. Script execution and valid-account usage are shown. Connection alone is not T1105. Avoid technique inflation.',
        feedbackIncorrect: 'Number of affected devices does not justify inferring new techniques. Map only what the telemetry supports.',
      },
    ],
  },
];

const MODULE_SIX_SOURCES_LIST = [
  {
    title: 'MITRE ATT&CK — Execution',
    org: 'MITRE',
    url: 'https://attack.mitre.org/tactics/TA0002/',
    note: 'Techniques including Command and Scripting Interpreter (T1059) directly referenced in threat-hunting queries and endpoint activity analysis.',
  },
  {
    title: 'MITRE ATT&CK — Privilege Escalation and Valid Accounts',
    org: 'MITRE',
    url: 'https://attack.mitre.org/tactics/TA0004/',
    note: 'Valid Accounts (T1078) technique relevant to identity-based pivots and cross-source correlation of endpoint and sign-in events.',
  },
  {
    title: 'Hunting Capabilities in Microsoft Sentinel',
    org: 'Microsoft Learn',
    url: 'https://learn.microsoft.com/en-us/azure/sentinel/hunting',
    note: 'Practical methodology for defining a hypothesis, running queries against log data, and bookmarking decisive evidence rows.',
  },
  {
    title: 'Technical Approaches to Uncovering and Remediating Malicious Activity (AA20-245A)',
    org: 'CISA',
    url: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa20-245a',
    note: 'Joint government advisory on indicator searching, frequency analysis, pattern recognition, and anomaly detection across host and network evidence — the technical backbone of a hunt like this one.',
  },
  {
    title: 'What Are Risk Detections? — Microsoft Entra ID Protection',
    org: 'Microsoft Learn',
    url: 'https://learn.microsoft.com/en-us/entra/id-protection/concept-identity-protection-risks',
    note: 'Identity-based hunting signals directly relevant to this lab\'s sign-in source: unfamiliar sign-in properties, atypical/impossible travel, and anomalous-token detection.',
  },
  {
    title: 'Introduction to Cyber Threat Hunting',
    org: 'CrowdStrike',
    url: 'https://www.crowdstrike.com/cybersecurity-101/threat-hunting/',
    note: 'Overview of hypothesis-driven hunting methodology — forming a testable hypothesis from known TTPs, then searching an environment for matching behavior.',
  },
  {
    title: 'CompTIA Security+ supplementary public reference (SY0-701): Threat Hunting and Monitoring',
    org: 'CompTIA',
    url: 'https://www.comptia.org/certifications/security',
    note: 'Supplementary public reference only. The §2 crosswalk is a developer draft pending curriculum, compliance, and faculty review; this study aid is not an approval, affiliation, endorsement, or pass guarantee.',
  },
];

// Sprint 7 learning loops: four existing lesson allocations are reshaped,
// not expanded. The case is fictional Mission Next Labs content and is not a
// certification, affiliation, victim, or live-indicator claim.
const MODULE_SIX_LESSONS = [
  { number: 1, title: 'Start with a testable hypothesis', scenario: 'In a separate practice example, a scheduled task named ReviewSync runs weekly on training host ws-742, but no alert fired. It launches a script from a user-writable folder. Begin with a question the available telemetry can support or disprove.', theory: 'A useful hunt hypothesis names the behavior, likely entities, time window, and evidence that would weaken it. For the ReviewSync example, search for the same script path and unusual task author on other workstations within a defined period. A time window limits unrelated results and lets another analyst repeat the comparison. A documented maintenance request and a verified signed script can support a benign explanation; check that those records actually refer to the observed task. Scheduled tasks can also be used for recurring execution, but a task or missing alert alone does not establish malicious activity.', task: 'Write one sentence stating what you will test on ws-742 and what finding would weaken the backdoor hypothesis.', questions: [
    { id: 'm06-l1-q1', prompt: 'Which is the BEST first hypothesis?', options: ['Every scheduled task is malicious.', 'ReviewSync may recur on other workstations with the same script path and unusual author.', 'The organization is definitely compromised.', 'No alert means there is no threat.'], correct: 1, good: 'It is observable, bounded, and falsifiable.', bad: 'Name a behavior and a scope that telemetry can test.' },
    { id: 'm06-l1-q2', prompt: 'What would MOST weaken the hypothesis?', options: ['The task is documented and signed by the endpoint team.', 'The task runs weekly.', 'The task has a short name.', 'The host is online.'], correct: 0, good: 'A verified change record and signed script provide a plausible benign explanation.', bad: 'Look for evidence that explains the behavior without compromise.' },
    { id: 'm06-l1-q3', prompt: 'Why record a time window?', options: ['To make every result malicious.', 'To reduce unrelated matches and make recurrence comparable.', 'To avoid reviewing context.', 'To replace evidence.'], correct: 1, good: 'Temporal bounds reduce noise while retaining the testable question.', bad: 'A time window is a scope control, not proof.' },
  ] },
  { number: 2, title: 'Pivot from behavior to related evidence', scenario: 'In the separate practice example, a task points to a script in a user-writable folder. A second workstation has a similar task but a different owner. Pivot across task metadata, file path, host, account, and execution history.', theory: 'Indicators are pivots rather than verdicts. Search for the path to find related tasks, then compare creation time, author, parent process, signer, account, and execution history. A matching path may belong to approved maintenance on one host and an unexplained task on another. Check ownership and the change record before treating a match as suspicious. Prioritize hosts where the surrounding evidence supports further investigation, while keeping other matches as leads rather than declaring every host compromised.', task: 'List two pivots you would add after finding the same script path on a second host, and explain why each reduces uncertainty.', questions: [
    { id: 'm06-l2-q1', prompt: 'What is the BEST use of the script path?', options: ['Treat it as proof of compromise.', 'Use it to find related tasks, then compare owners and execution context.', 'Ignore it because paths are not evidence.', 'Delete every matching file.'], correct: 1, good: 'A path narrows the hunt; surrounding behavior determines meaning.', bad: 'Pivots narrow search; they do not establish a verdict alone.' },
    { id: 'm06-l2-q2', prompt: 'Which pivot most helps distinguish a dormant backdoor from approved maintenance?', options: ['Task color in the UI.', 'Task author plus change-ticket and script signer.', 'Number of browser tabs.', 'Hostname length.'], correct: 1, good: 'Ownership and authorization context test the benign alternative.', bad: 'Prefer pivots that establish provenance and authorization.' },
    { id: 'm06-l2-q3', prompt: 'A matching path appears on ten hosts but only two run it from a user-writable location. What is the BEST scope?', options: ['All ten are confirmed compromised.', 'The two executions are priority findings; keep the others as leads.', 'Ignore all ten.', 'Close the hunt.'], correct: 1, good: 'Execution context separates leads from supported findings.', bad: 'Do not turn a broad match into a broad verdict.' },
  ] },
  { number: 3, title: 'Preserve the reasoning chain', scenario: 'In a separate practice example, task metadata, a script event, and an account session are spread across three tables. A reviewer must reproduce the documented scope and understand any benign comparisons.', theory: 'A useful evidence set preserves decisive rows and the analyst reasoning that connects them. For each host, retain the task metadata, the related execution event, and the account or session record when available. Record the query and time window so another analyst can reproduce the search. Include a relevant benign comparison and explain why it was excluded; that shows the alternative explanation was tested. A bookmark is useful when it explains how a record supports or limits the hypothesis, not merely because it has a severe label.', task: 'Describe the minimum evidence set you would bookmark for the practice host and one comparison host, including the relationship between rows.', questions: [
    { id: 'm06-l3-q1', prompt: 'What belongs in the core evidence set?', options: ['Every row returned by the query.', 'Task metadata, execution event, related account/session, and a documented benign comparison.', 'Only the task name.', 'A screenshot with no query context.'], correct: 1, good: 'The chain is reproducible and includes a meaningful comparison.', bad: 'Evidence should connect behavior, scope, and reasoning.' },
    { id: 'm06-l3-q2', prompt: 'Why retain excluded benign matches?', options: ['To inflate the case.', 'To show the analyst tested an alternative explanation.', 'Because exclusions are always malicious.', 'They are required to prove attribution.'], correct: 1, good: 'A comparison supports a defensible disposition without overclaiming.', bad: 'Documented exclusions make the conclusion auditable.' },
    { id: 'm06-l3-q3', prompt: 'What makes a bookmark useful to another analyst?', options: ['It has the largest row count.', 'It records why the row matters and how it connects to the hypothesis.', 'It has a severe label.', 'It is the newest row.'], correct: 1, good: 'Reason and relationship matter more than volume or labels.', bad: 'A bookmark needs context, not just a timestamp.' },
  ] },
  { number: 4, title: 'Map only demonstrated behavior', scenario: 'The task runs a PowerShell script and opens an outbound session, but the available rows do not show delivery, credential theft, or lateral movement. Document what the telemetry proves and what remains unknown.', theory: 'Technique mapping communicates observed behavior. A recurring Windows task may support Scheduled Task (T1053.005), and an observed PowerShell script may support PowerShell (T1059.001). These techniques can also occur in legitimate administration, so explain the case context and the evidence behind the mapping. An outbound connection is a lead for network review; it does not by itself establish what was transferred or why. In the handoff, distinguish the supported host and task pairs from unknown delivery, credential theft, or impact, and preserve the records for authorized follow-up.', task: 'Write a two-line handoff: one demonstrated behavior and one unknown that requires follow-up.', questions: [
    { id: 'm06-l4-q1', prompt: 'Which technique is directly supported by a recurring task execution?', options: ['T1053.005 Scheduled Task/Job.', 'T1486 Data Encrypted for Impact.', 'T1566 Phishing.', 'T1190 Exploit Public-Facing Application.'], correct: 0, good: 'The task execution is directly observed.', bad: 'Map the mechanism shown, not an assumed delivery or impact stage.' },
    { id: 'm06-l4-q2', prompt: 'What is the MOST defensible statement about the outbound session?', options: ['It proves data theft.', 'It is a lead for network review; transfer and purpose are not shown.', 'It proves ransomware.', 'It should be ignored.'], correct: 1, good: 'A connection is evidence for follow-up, not proof of transfer or impact.', bad: 'Separate observed connection from unobserved content or intent.' },
    { id: 'm06-l4-q3', prompt: 'What is the BEST handoff disposition?', options: ['Escalate supported host-task pairs and preserve evidence.', 'Wipe the entire fleet immediately.', 'Close because no alert fired.', 'Publish an operator attribution.'], correct: 0, good: 'The response is proportionate to the supported scope.', bad: 'Hunting findings need bounded escalation and preserved evidence.' },
  ] },
];

const MODULE_SIX_ENDPOINT_ROWS = [
  { id: 'EP-601', time: '08:31', device: 'WS-214', account: 'acct-27', process: 'doc-reader.exe', parent: 'explorer.exe', fileHash: 'ddd…', remoteIp: 'None', action: 'Opened benefits-guide.pdf', detail: 'The signed document reader opened a locally downloaded PDF. No child process or network action followed.', relevant: false },
  { id: 'EP-602', time: '08:42', device: 'WS-214', account: 'acct-27', process: 'script-runner.exe', parent: 'doc-reader.exe', fileHash: 'aaa…', remoteIp: '203.0.113.77', action: 'Encoded command and outbound connection', detail: 'An unsigned script host started beneath the document reader, used an encoded argument, and contacted the seed destination.', relevant: true },
  { id: 'EP-603', time: '08:51', device: 'WS-105', account: 'system', process: 'update-agent.exe', parent: 'services.exe', fileHash: 'bbb…', remoteIp: '198.51.100.20', action: 'Approved updater check', detail: 'The signed update agent contacted its registered test endpoint during the approved maintenance window.', relevant: false },
  { id: 'EP-604', time: '09:06', device: 'WS-332', account: 'acct-41', process: 'script-runner.exe', parent: 'mail-viewer.exe', fileHash: 'aaa…', remoteIp: '203.0.113.77', action: 'Encoded command and outbound connection', detail: 'The same unsigned file fingerprint and destination appeared beneath a different content-viewing process on a second device.', relevant: true },
  { id: 'EP-605', time: '09:12', device: 'WS-406', account: 'acct-18', process: 'inventory-script.exe', parent: 'management-agent.exe', fileHash: 'ccc…', remoteIp: 'None', action: 'Hardware inventory collected', detail: 'A signed inventory script ran from the managed tools directory under the expected service parent.', relevant: false },
  { id: 'EP-606', time: '09:18', device: 'WS-214', account: 'acct-27', process: 'browser.exe', parent: 'explorer.exe', fileHash: 'eee…', remoteIp: '203.0.113.41', action: 'Training site opened', detail: 'The browser visited the organization training site. The destination differs from the seed indicator.', relevant: false },
  { id: 'EP-607', time: '09:24', device: 'WS-118', account: 'acct-52', process: 'sheet-app.exe', parent: 'explorer.exe', fileHash: 'fff…', remoteIp: 'None', action: 'Quarterly workbook opened', detail: 'A signed productivity application opened a local workbook without spawning unusual children.', relevant: false },
];

const MODULE_SIX_SIGNIN_ROWS = [
  { id: 'ID-610', time: '08:22', account: 'acct-52', device: 'WS-118', sourceIp: '198.51.100.34', result: 'Success', session: 'Managed browser', detail: 'Normal workday access from the account\'s registered device and office egress range.', relevant: false },
  { id: 'ID-611', time: '08:39', account: 'acct-27', device: 'WS-214', sourceIp: '192.0.2.44', result: 'Success', session: 'Managed desktop', detail: 'The account signed in from its registered workstation shortly before the endpoint event.', relevant: false },
  { id: 'ID-612', time: '08:47', account: 'acct-27', device: 'WS-214', sourceIp: '203.0.113.77', result: 'Token refresh', session: 'Unfamiliar client', detail: 'A new client refreshed the account session from the same seed address five minutes after the script activity.', relevant: true },
  { id: 'ID-613', time: '08:54', account: 'backup-job', device: 'SRV-008', sourceIp: '192.0.2.80', result: 'Success', session: 'Non-interactive', detail: 'The backup identity authenticated from its registered server during the normal archive window.', relevant: false },
  { id: 'ID-614', time: '09:10', account: 'acct-41', device: 'WS-332', sourceIp: '203.0.113.77', result: 'Token refresh', session: 'Unfamiliar client', detail: 'The same source address refreshed a second account session four minutes after the matching endpoint event.', relevant: true },
  { id: 'ID-615', time: '09:16', account: 'acct-18', device: 'WS-406', sourceIp: '198.51.100.61', result: 'Success', session: 'Managed desktop', detail: 'Routine access from the inventory operator\'s registered device and office egress range.', relevant: false },
];

const MODULE_SIX_SOURCES = {
  endpoint: {
    label: 'Endpoint activity', table: 'EndpointActivity', icon: 'ri-computer-line',
    prompt: 'Find every device that executed the seed file fingerprint.',
    expectedField: 'FileHash', expectedValue: 'aaa…', rows: MODULE_SIX_ENDPOINT_ROWS,
  },
  signin: {
    label: 'Sign-in activity', table: 'SignInActivity', icon: 'ri-user-follow-line',
    prompt: 'Find every identity session associated with the seed destination.',
    expectedField: 'SourceIp', expectedValue: '203.0.113.77', rows: MODULE_SIX_SIGNIN_ROWS,
  },
};

const MODULE_SIX_EXPECTED_BOOKMARKS = ['EP-602', 'EP-604', 'ID-612', 'ID-614'];

// Standard ITSM Incident Ticket (docs/specs/MODULE_STANDARD.md §7.2). Module 06 has
// two catalog-graded Prove It submissions — `m06-form` (catalog key
// MODULE_SIX_CATALOG_LAB_KEY, 'lab-threat-hunt') and `m06-independent-form`
// (catalog key 'lab-threat-hunt-independent') — both call recordLabAttempt()
// for a real catalog lab key (see LABS in data.js), so both are in scope.
// The Stage 1/2 hypothesis + two-source query workbench above the first
// ticket stay exactly as-is (they are evidence, not the graded artifact);
// only the two forms migrate.
const MODULE_SIX_INDEPENDENT_CATALOG_LAB_KEY = 'lab-threat-hunt-independent';
const MODULE_SIX_HUNT_CASE_ID = 'CASE-066214';
const MODULE_SIX_BACKDOOR_CASE_ID = 'CASE-066318';
const MODULE_SIX_DEPARTMENT_BOUNCE_THRESHOLD = 40;

const MODULE_SIX_HUNT_ENTITY_ROSTER = {
  users: [
    { id: 'acct-27', text: 'acct-27', tier: 'principal' },
    { id: 'acct-41', text: 'acct-41', tier: 'pivot' },
    { id: 'acct-18', text: 'acct-18', tier: 'noise' },
    { id: 'acct-52', text: 'acct-52', tier: 'noise' },
    { id: 'backup-job', text: 'backup-job', tier: 'noise' },
    { id: 'acct-63', text: 'acct-63', tier: 'noise' },
    { id: 'acct-77', text: 'acct-77', tier: 'noise' },
  ],
  devices: [
    { id: 'WS-214', text: 'WS-214', tier: 'principal' },
    { id: 'WS-332', text: 'WS-332', tier: 'pivot' },
    { id: 'WS-105', text: 'WS-105 (approved signed updater)', tier: 'noise' },
    { id: 'WS-406', text: 'WS-406 (managed inventory script)', tier: 'noise' },
    { id: 'WS-118', text: 'WS-118', tier: 'noise' },
    { id: 'SRV-008', text: 'SRV-008 (backup server)', tier: 'noise' },
    { id: 'WS-020', text: 'WS-020', tier: 'noise' },
  ],
};

const MODULE_SIX_HUNT_DEPARTMENT_OPTIONS = [
  { id: 'detection-engineering', text: 'Detection Engineering', fit: 100, note: 'Best fit — Detection Engineering issued the fleet-wide bulletin and owns the scoped hunt findings.' },
  { id: 'tier2-soc', text: 'Tier 2 SOC', fit: 65, note: 'Acceptable — Tier 2 can continue monitoring the scoped pairs, but Detection Engineering owns the bulletin follow-up.' },
  { id: 'identity-response', text: 'Identity Response', fit: 30, note: 'Weak fit — the unfamiliar sessions are a supporting signal, not the primary compromise vector here.', bounce: 'Identity Response is not the primary owner of a scoped script-execution hunt; route to Detection Engineering.' },
  { id: 'help-desk', text: 'IT Help Desk', fit: 10, note: 'Not a fit — this is a confirmed, scoped malicious pattern, not a routine help-desk ticket.', bounce: 'Help Desk cannot action a cross-device threat-hunt finding; this needs Detection Engineering.' },
];

const MODULE_SIX_BACKDOOR_ENTITY_ROSTER = {
  users: [
    { id: 'acct-184', text: 'acct-184', tier: 'principal' },
    { id: 'acct-271', text: 'acct-271', tier: 'pivot' },
    { id: 'acct-27', text: 'acct-27', tier: 'noise' },
    { id: 'acct-41', text: 'acct-41', tier: 'noise' },
    { id: 'acct-18', text: 'acct-18', tier: 'noise' },
    { id: 'acct-52', text: 'acct-52', tier: 'noise' },
  ],
  devices: [
    { id: 'ws-318', text: 'ws-318', tier: 'principal' },
    { id: 'ws-355', text: 'ws-355', tier: 'pivot' },
    { id: 'WS-214', text: 'ws-214', tier: 'noise' },
    { id: 'WS-332', text: 'ws-332', tier: 'noise' },
    { id: 'WS-105', text: 'ws-105', tier: 'noise' },
    { id: 'WS-406', text: 'ws-406', tier: 'noise' },
  ],
};

const MODULE_SIX_BACKDOOR_DEPARTMENT_OPTIONS = [
  { id: 'endpoint-response', text: 'Endpoint/EDR Response', fit: 100, note: 'Best fit — a dormant scheduled-task persistence mechanism needs to be contained and removed from the endpoint.' },
  { id: 'tier2-soc', text: 'Tier 2 SOC', fit: 65, note: 'Acceptable — Tier 2 can continue investigation, but endpoint containment still needs an EDR-focused owner.' },
  { id: 'identity-response', text: 'Identity Response', fit: 30, note: 'Weak fit — no credential compromise is evidenced; this is a persistence mechanism on one endpoint.', bounce: 'Identity Response cannot remove a scheduled-task persistence entry; route to Endpoint/EDR Response.' },
  { id: 'help-desk', text: 'IT Help Desk', fit: 10, note: 'Not a fit — this is a suspected dormant backdoor, not a routine help-desk ticket.', bounce: 'Help Desk cannot contain a scheduled-task backdoor; this needs Endpoint/EDR Response.' },
];

const MODULE_SIX_EVIDENCE_PRIORITY_FINDING_OPTIONS = [
  { id: 'task-metadata', text: 'Task author, trigger, path, signer, and creation time' },
  { id: 'all-logs', text: 'Every log row in the tenant' },
  { id: 'alert-only', text: 'Only generated alerts' },
];

const MODULE_SIX_SCOPE_ASSESSMENT_FINDING_OPTIONS = [
  { id: 'ws318-only', text: 'ws-318 is supported; the signed maintenance host is a comparison' },
  { id: 'fleet-wide', text: 'Every host with the task name is compromised' },
  { id: 'no-scope', text: 'No scope because no alert fired' },
];

const MODULE_SIX_RESPONSE_ACTION_FINDING_OPTIONS = [
  { id: 'escalate', text: 'Escalate ws-318 for approved containment and preserve the task/script evidence' },
  { id: 'wipe', text: 'Wipe every host immediately' },
  { id: 'close', text: 'Close as benign because no alert exists' },
];

function moduleSixHuntCaseSpec() {
  return {
    caseId: MODULE_SIX_HUNT_CASE_ID,
    userOptions: MODULE_SIX_HUNT_ENTITY_ROSTER.users,
    deviceOptions: MODULE_SIX_HUNT_ENTITY_ROSTER.devices,
    departmentOptions: MODULE_SIX_HUNT_DEPARTMENT_OPTIONS,
    notesMin: 120,
    notesPlaceholder: 'Hypothesis result: … Scope: … Evidence: … Recommended next step: …',
    findingsHtml: moduleSixHuntFindingsHtml(),
    extraMissing: moduleSixHuntExtraMissing(),
  };
}

// Stage 3-5 kept exactly as before (device/account scope, IOC
// interpretation, ATT&CK mapping, next action) — rendered as findingsHtml
// inside the same ticket form and wired through the existing change/click
// handlers in wireModuleSixGuidedLab, so no behavior changes here.
function moduleSixHuntFindingsHtml() {
  const devices = [
    { id: 'WS-214', label: 'WS-214', help: 'Seed device with the first matching process chain.' },
    { id: 'WS-332', label: 'WS-332', help: 'Second device with the same fingerprint and destination.' },
    { id: 'WS-105', label: 'WS-105', help: 'Approved signed updater activity.' },
    { id: 'WS-406', label: 'WS-406', help: 'Managed inventory script with a different fingerprint.' },
  ];
  const accounts = [
    { id: 'acct-27', label: 'acct-27', help: 'Session and endpoint activity align on WS-214.' },
    { id: 'acct-41', label: 'acct-41', help: 'Session and endpoint activity align on WS-332.' },
    { id: 'acct-18', label: 'acct-18', help: 'Routine access on an inventory workstation.' },
    { id: 'acct-52', label: 'acct-52', help: 'Normal document and sign-in activity.' },
  ];
  const techniques = [
    { id: 'T1059', label: 'T1059 · Command and Scripting Interpreter', help: 'Supported by the encoded script-host execution.' },
    { id: 'T1105', label: 'T1105 · Ingress Tool Transfer', help: 'The data proves a connection, but not a file transfer.' },
    { id: 'T1078', label: 'T1078 · Valid Accounts', help: 'Supported by active account sessions from the shared unusual source.' },
    { id: 'T1566', label: 'T1566 · Phishing', help: 'A content viewer is present, but message-delivery evidence is not in this lab.' },
  ];
  return `<fieldset class="m06-fieldset"><legend><span>1</span> Scope the affected devices</legend><p class="m06-help">Choose every device with the matching suspicious behavior.</p>${moduleSixCheckboxGroup('scopedDevices', devices, moduleSixState.scopedDevices)}</fieldset>
    <fieldset class="m06-fieldset"><legend><span>2</span> Scope the affected identities</legend><p class="m06-help">Choose every account supported by both timing and entity context.</p>${moduleSixCheckboxGroup('scopedAccounts', accounts, moduleSixState.scopedAccounts)}</fieldset>
    <fieldset class="m06-fieldset"><legend><span>3</span> Interpret the indicator relationship</legend><p class="m06-help">Indicators are pivots. Explain what their recurrence contributes.</p>${moduleSixRadioGroup('iocRelationship', [
      { id: 'corroborates', label: 'The shared fingerprint and destination corroborate one recurring behavior pattern.', help: 'The process, device, identity, and time context make the recurrence meaningful.' },
      { id: 'ip-proves', label: 'The destination alone proves every matching device is compromised.', help: 'An address match without behavior and context is not enough.' },
      { id: 'unrelated', label: 'The rows are unrelated because they occur on different devices.', help: 'Cross-device recurrence is exactly what this hunt is testing.' },
    ])}</fieldset>
    <fieldset class="m06-fieldset"><legend><span>4</span> Map demonstrated ATT&amp;CK behavior</legend><p class="m06-help">Choose the two techniques directly supported by these two sources; do not infer delivery or download behavior that is absent.</p>${moduleSixCheckboxGroup('techniques', techniques, moduleSixState.techniques)}</fieldset>
    <fieldset class="m06-fieldset"><legend><span>5</span> Recommend the next action</legend>${moduleSixRadioGroup('nextAction', [
      { id: 'scoped-escalation', label: 'Escalate the two pairs for approved containment, preserve bookmarks, and continue a scoped indicator-and-behavior hunt.', help: 'This is proportionate to the validated scope and keeps evidence available.' },
      { id: 'wipe-all', label: 'Immediately wipe every device in the dataset.', help: 'This exceeds the observed scope and analyst authority.' },
      { id: 'close', label: 'Close the hunt because no alert fired on WS-332.', help: 'Threat hunting exists to find relevant behavior beyond current alerts.' },
    ])}</fieldset>`;
}

function moduleSixHuntExtraMissing() {
  const missing = [];
  if (!moduleSixState.hypothesis) missing.push('Choose a testable hypothesis in Stage 1');
  if (!moduleSixState.queryRuns.endpoint || !moduleSixState.queryRuns.signin) missing.push('Run both source queries in Stage 2');
  if (!moduleSixState.bookmarks.length) missing.push('Bookmark the decisive evidence in Stage 2');
  if (!moduleSixState.scopedDevices.length || !moduleSixState.scopedAccounts.length) missing.push('Scope the affected devices and identities');
  if (!moduleSixState.iocRelationship) missing.push('Interpret the indicator relationship');
  if (!moduleSixState.techniques.length) missing.push('Map demonstrated ATT&CK behavior');
  if (!moduleSixState.nextAction) missing.push('Recommend the next action');
  return missing;
}

function moduleSixProveItRedoRequested() {
  return moduleSixUser?.openLabRedosByModuleKey?.['soc-06']?.labKey === MODULE_SIX_CATALOG_LAB_KEY;
}

function moduleSixProveItReviewStatus() {
  if (!moduleSixState?.caseRecord?.submitted) return '';
  const attempt = moduleSixUser?.latestLabAttemptByKey?.[MODULE_SIX_CATALOG_LAB_KEY];
  return caseRecordAttemptStatus(attempt);
}

function moduleSixProveItRedoFeedback() {
  if (!moduleSixProveItRedoRequested()) return '';
  const items = moduleSixUser.openLabRedosByModuleKey['soc-06'].feedback || [];
  return `<div class="m01-redo-feedback" role="note">
    <strong><i class="ri-feedback-line" aria-hidden="true"></i> Instructor feedback</strong>
    ${items.length
      ? `<ul>${items.map((item) => `<li>${item.item_label ? `<strong>${esc(item.item_label)}:</strong> ` : ''}${esc(item.comment || '')}</li>`).join('')}</ul>`
      : '<p>Your instructor returned this case without written notes. Use Message Instructor if you are not sure what to change.</p>'}
  </div>`;
}

// The Independent Assessment Lab ticket (m06-independent-form) has its own
// redo/review tracking under the second catalog key.
function moduleSixIndependentRedoRequested() {
  return moduleSixUser?.openLabRedosByModuleKey?.['soc-06']?.labKey === MODULE_SIX_INDEPENDENT_CATALOG_LAB_KEY;
}

function moduleSixIndependentReviewStatus() {
  if (!moduleSixState?.independentLab?.caseRecord?.submitted) return '';
  const attempt = moduleSixUser?.latestLabAttemptByKey?.[MODULE_SIX_INDEPENDENT_CATALOG_LAB_KEY];
  return caseRecordAttemptStatus(attempt);
}

function moduleSixIndependentRedoFeedback() {
  if (!moduleSixIndependentRedoRequested()) return '';
  const items = moduleSixUser.openLabRedosByModuleKey['soc-06'].feedback || [];
  return `<div class="m01-redo-feedback" role="note">
    <strong><i class="ri-feedback-line" aria-hidden="true"></i> Instructor feedback</strong>
    ${items.length
      ? `<ul>${items.map((item) => `<li>${item.item_label ? `<strong>${esc(item.item_label)}:</strong> ` : ''}${esc(item.comment || '')}</li>`).join('')}</ul>`
      : '<p>Your instructor returned this case without written notes. Use Message Instructor if you are not sure what to change.</p>'}
  </div>`;
}

function moduleSixBackdoorCaseSpec() {
  return {
    caseId: MODULE_SIX_BACKDOOR_CASE_ID,
    userOptions: MODULE_SIX_BACKDOOR_ENTITY_ROSTER.users,
    deviceOptions: MODULE_SIX_BACKDOOR_ENTITY_ROSTER.devices,
    departmentOptions: MODULE_SIX_BACKDOOR_DEPARTMENT_OPTIONS,
    notesMin: 60,
    notesPlaceholder: 'Observed behavior… comparison… bounded next action…',
    findings: [
      { name: 'evidencePriority', label: 'Evidence to prioritize', options: MODULE_SIX_EVIDENCE_PRIORITY_FINDING_OPTIONS, missing: 'Choose the evidence to prioritize' },
      { name: 'scopeAssessment', label: 'Current scope', options: MODULE_SIX_SCOPE_ASSESSMENT_FINDING_OPTIONS, missing: 'Assess the current scope' },
      { name: 'responseAction', label: 'Recommended response action', options: MODULE_SIX_RESPONSE_ACTION_FINDING_OPTIONS, missing: 'Recommend a response action' },
    ],
    // Optional Labs never gate the assessment ticket.
    extraMissing: [],
  };
}

// Hunt Lab (m06-form) scoring: queries/bookmarks/hypothesis/scope/ioc/attack
// keep their pre-migration weights (observation 30 + analysis 30 = 60,
// unchanged); the remaining 40 points now cover the standard ticket fields
// that did not exist pre-migration (entity, severity, escalation) plus the
// pre-existing decision/communication content (disposition, next action,
// notes), rebalanced to fit.
function moduleSixHuntCaseScore() {
  const cr = moduleSixState.caseRecord;
  const queries = (moduleSixState.queryPassed.endpoint ? 5 : 0) + (moduleSixState.queryPassed.signin ? 5 : 0);
  const bookmarks = moduleSixExactSelection(moduleSixState.bookmarks, MODULE_SIX_EXPECTED_BOOKMARKS, 20);
  const hypothesis = moduleSixState.hypothesis === 'recurrence' ? 8 : 0;
  const deviceScope = moduleSixExactSelection(moduleSixState.scopedDevices, ['WS-214', 'WS-332'], 6);
  const accountScope = moduleSixExactSelection(moduleSixState.scopedAccounts, ['acct-27', 'acct-41'], 6);
  const scope = deviceScope + accountScope;
  const ioc = moduleSixState.iocRelationship === 'corroborates' ? 4 : 0;
  const attack = moduleSixExactSelection(moduleSixState.techniques, ['T1059', 'T1078'], 6);
  const observation = queries + bookmarks;
  const analysis = hypothesis + scope + ioc + attack;

  const roster = MODULE_SIX_HUNT_ENTITY_ROSTER;
  const userTier = roster.users.find((entry) => entry.id === cr.affectedUser)?.tier;
  const deviceTier = roster.devices.find((entry) => entry.id === cr.affectedDevice)?.tier;
  const tierFit = (tier) => (tier === 'principal' ? 1 : tier === 'pivot' ? 0.5 : 0);
  const entityPoints = Math.round((tierFit(userTier) + tierFit(deviceTier)) * 4); // 0-8

  const severity = caseRecordSeverity(cr);
  const severityPoints = severity === 'high' ? 4 : 0;

  const disposition = caseRecordDisposition(cr);
  const dispositionPoints = disposition === 'true-positive' ? 8 : 0;

  const department = MODULE_SIX_HUNT_DEPARTMENT_OPTIONS.find((option) => option.id === cr.escalateTo) || null;
  const escalationRequiredOk = cr.escalation === 'required';
  const bounced = escalationRequiredOk && department && department.fit < MODULE_SIX_DEPARTMENT_BOUNCE_THRESHOLD;
  const escalationPoints = escalationRequiredOk && department && !bounced ? Math.round((department.fit / 100) * 8) : 0;

  const action = moduleSixState.nextAction === 'scoped-escalation' ? 6 : 0;

  const notesLen = (cr.notes || '').trim().length;
  const notesPoints = notesLen >= 120 ? 6 : 0;

  const decision = dispositionPoints + escalationPoints + action;
  const communication = entityPoints + severityPoints + notesPoints;
  const score = observation + analysis + decision + communication;
  const criticalErrors = cr.escalation === 'not-required' ? ['escalation-not-required'] : [];

  return {
    score,
    breakdown: { observation, queries, bookmarks, analysis, hypothesis, scope, ioc, attack, entity: entityPoints, severity: severityPoints, disposition: dispositionPoints, escalation: escalationPoints, action, analyst_notes: notesPoints },
    department, bounced,
    feedback: [
      queries === 10 ? 'Queries: Both scoped pivots returned the two chronological matches expected.' : `Queries: ${queries}/10. Run the endpoint fingerprint query and sign-in source-address query with an ascending time sort.`,
      bookmarks === 20 ? 'Bookmarks: Correct. Four records preserve the two endpoint executions and their two identity-session correlations.' : `Bookmarks: ${bookmarks}/20. Keep EP-602, EP-604, ID-612, and ID-614; unrelated baseline rows weaken the evidence set.`,
      hypothesis ? 'Hypothesis: Testable and correctly framed around recurrence beyond the seed device.' : 'Hypothesis: Frame the hunt around whether the same suspicious script behavior recurred on another device.',
      scope === 12 ? 'Scope: Correctly limited to WS-214/acct-27 and WS-332/acct-41.' : `Scope: ${scope}/12. Select only the two device-account pairs supported by matching behavior and timing.`,
      ioc && attack === 6 ? 'IOC and ATT&CK analysis: Correct. The recurring indicators corroborate the pattern; scripting and valid-account use are directly demonstrated.' : `IOC and ATT&CK analysis: ${ioc + attack}/10. Correlate indicators with context and map only scripting plus valid-account use.`,
      entityPoints >= 8 ? 'Affected entity/scope: correct — acct-27 and WS-214 are the confirmed seed pair.' : 'Affected entity/scope: review — acct-27 and WS-214 are the confirmed seed pair; acct-41/WS-332 is the second pair, not the seed.',
      severityPoints ? 'Severity: correct — High.' : 'Severity: review — a recurring cross-device execution pattern with active sessions is High severity.',
      dispositionPoints ? 'Disposition: correct — confirmed malicious activity.' : 'Disposition: review — the recurring pattern is confirmed malicious activity, not a false positive.',
      escalationPoints >= 8 ? 'Routing: correct — Detection Engineering is the best-fit department for this bulletin follow-up.' : department ? `Routing: ${department.fit >= MODULE_SIX_DEPARTMENT_BOUNCE_THRESHOLD ? 'accepted, but not the best fit' : 'returned'} — ${department.bounce || department.note}` : 'Routing: review — this case needs a department routed with the recorded evidence.',
      action ? 'Decision: Proportionate. Escalate the scoped pairs, preserve evidence, and continue the focused hunt.' : 'Decision: Avoid enterprise-wide claims or destructive actions beyond the current evidence.',
      notesPoints ? 'Handoff: Notes meet the 120-character bar.' : 'Handoff: Include a conclusion, both device-account pairs, one validated indicator, and a proportionate recommendation in at least 120 characters.',
    ],
    criticalErrors,
  };
}

// Independent Assessment Lab (m06-independent-form) scoring: Module 01
// weights (entity 20, severity 15, disposition 15... rebalanced to include
// the three domain findings that replace the old free-form task/scope/
// disposition selects) — 100 total, unchanged 70% pass bar.
function moduleSixBackdoorCaseScore() {
  const cr = moduleSixState.independentLab.caseRecord;
  const roster = MODULE_SIX_BACKDOOR_ENTITY_ROSTER;
  const userTier = roster.users.find((entry) => entry.id === cr.affectedUser)?.tier;
  const deviceTier = roster.devices.find((entry) => entry.id === cr.affectedDevice)?.tier;
  const tierFit = (tier) => (tier === 'principal' ? 1 : tier === 'pivot' ? 0.5 : 0);
  const entityPoints = Math.round((tierFit(userTier) + tierFit(deviceTier)) * 10); // 0-20

  const severity = caseRecordSeverity(cr);
  const severityPoints = severity === 'high' ? 10 : 0;

  const disposition = caseRecordDisposition(cr);
  const dispositionPoints = disposition === 'true-positive' ? 15 : 0;

  const department = MODULE_SIX_BACKDOOR_DEPARTMENT_OPTIONS.find((option) => option.id === cr.escalateTo) || null;
  const escalationRequiredOk = cr.escalation === 'required';
  const bounced = escalationRequiredOk && department && department.fit < MODULE_SIX_DEPARTMENT_BOUNCE_THRESHOLD;
  const escalationPoints = escalationRequiredOk && department && !bounced ? Math.round((department.fit / 100) * 20) : 0;

  const findings = cr.findings || {};
  const evidencePoints = findings.evidencePriority === 'task-metadata' ? 5 : 0;
  const scopePoints = findings.scopeAssessment === 'ws318-only' ? 5 : 0;
  const responsePoints = findings.responseAction === 'escalate' ? 5 : 0;
  const domainFindingsPoints = evidencePoints + scopePoints + responsePoints;

  const notesLen = (cr.notes || '').trim().length;
  const notesPoints = Math.round(Math.min(1, notesLen / 60) * 20);

  const score = entityPoints + severityPoints + dispositionPoints + escalationPoints + domainFindingsPoints + notesPoints;
  const criticalErrors = cr.escalation === 'not-required' ? ['escalation-not-required'] : [];

  return {
    score,
    breakdown: { affected_entity: entityPoints, severity: severityPoints, disposition: dispositionPoints, escalation: escalationPoints, domain_findings: domainFindingsPoints, analyst_notes: notesPoints },
    department, bounced,
    feedback: [
      entityPoints >= 20 ? 'Affected entity/scope: correct — acct-184 and ws-318 are the confirmed pair.' : 'Affected entity/scope: review — acct-184 and ws-318 are the confirmed pair; svc-patch/ws-355 is the signed comparison, not the confirmed pair.',
      severityPoints ? 'Severity: correct — High.' : 'Severity: review — a dormant backdoor with active persistence is High severity.',
      dispositionPoints ? 'Disposition: correct — confirmed malicious activity.' : 'Disposition: review — the unsigned, user-writable, weekly-triggered task is confirmed malicious activity, not benign administration.',
      evidencePoints ? 'Evidence priority: correct.' : 'Evidence priority: prioritize task author, trigger, path, signer, and creation time.',
      scopePoints ? 'Scope: correct — ws-318 is supported; the signed maintenance host is a comparison, not a second confirmed host.' : 'Scope: review — ws-318 is supported; the signed maintenance host is a benign comparison, not fleet-wide compromise.',
      responsePoints ? 'Response action: correct — escalate ws-318 for approved containment and preserve evidence.' : 'Response action: escalate ws-318 for approved containment and preserve evidence; do not wipe broadly or close without review.',
      department ? (escalationPoints >= 20 ? 'Routing: correct — Endpoint/EDR Response is the best-fit department for this case.' : `Routing: ${department.fit >= MODULE_SIX_DEPARTMENT_BOUNCE_THRESHOLD ? 'accepted, but not the best fit' : 'returned'} — ${department.bounce || department.note}`) : 'Routing: review — this case needs a department routed with the recorded evidence.',
    ],
    criticalErrors,
  };
}

const MODULE_SIX_DEFAULT_STATE = {
  lessonWork: {},
  independentLab: {
    task: '', owner: '', scope: '', disposition: '', rationale: '', completed: false, score: 0,
    // Standard ITSM Incident Ticket for the m06-independent-form Prove It
    // submission (docs/specs/MODULE_STANDARD.md §7.2).
    caseRecord: { status: '', severity: '', affectedUser: '', affectedDevice: '', disposition: '', escalation: '', escalateTo: '', notes: '', findings: {}, submitted: false, submittedAt: '', actionHistory: [] },
  },
  hypothesis: '',
  activeSource: 'endpoint',
  queryDrafts: {
    endpoint: 'EndpointActivity\n| where FileHash == ""\n| sort by TimeGenerated asc',
    signin: 'SignInActivity\n| where SourceIp == ""\n| sort by TimeGenerated asc',
  },
  queryRuns: { endpoint: 0, signin: 0 },
  queryPassed: { endpoint: false, signin: false },
  queryResultIds: { endpoint: [], signin: [] },
  queryFeedback: { endpoint: '', signin: '' },
  selectedEvidence: [],
  bookmarks: [],
  detailEvent: '',
  scopedDevices: [],
  scopedAccounts: [],
  iocRelationship: '',
  techniques: [],
  disposition: '',
  nextAction: '',
  notes: '',
  breakdown: null,
  attempts: 0,
  score: 0,
  bestScore: 0,
  feedback: [],
  validationError: '',
  lastSubmittedAt: '',
  labProgress: {},
  // Standard ITSM Incident Ticket for the m06-form Prove It submission
  // (docs/specs/MODULE_STANDARD.md §7.2).
  caseRecord: { status: '', severity: '', affectedUser: '', affectedDevice: '', disposition: '', escalation: '', escalateTo: '', notes: '', findings: {}, submitted: false, submittedAt: '', actionHistory: [] },
};

let moduleSixState = null;
let moduleSixUser = null;
let moduleSixLearnItViewed = null;
let moduleSixReviewMode = false;
let moduleSixQuizState = null;
// Set when the learner explicitly asks to retake a knowledge check that the
// account already records as passed (see moduleSixQuizVerifiedElsewhere()).
let moduleSixQuizForceRetake = false;
let moduleSixProveItShowMissing = false;
let moduleSixIndependentProveItShowMissing = false;

function moduleSixFreshDefaults() {
  // LabRuntime intentionally performs a shallow merge. This lab has nested
  // query state, so clone its defaults to keep a reset truly pristine.
  return JSON.parse(JSON.stringify(MODULE_SIX_DEFAULT_STATE));
}

// A Prove It submit whose lab_attempts row never saved (recordProveItAttempt
// rollback, or proveItLatchIsStale on load): unlock the ticket so the student
// can send it again.
function moduleSixReopenUnsavedAssessment() {
  const lab = moduleSixState.independentLab;
  lab.caseRecord.submitted = false;
  lab.caseRecord.submittedAt = '';
  lab.completed = false;
  moduleSixSave();
}

function moduleSixLoad(user) {
  if (moduleSixUser?.email !== user?.email) moduleSixQuizForceRetake = false;
  if (moduleSixUser?.email !== user?.email) moduleSixLearnItViewed = null;
  moduleSixUser = user;
  const defaults = moduleSixFreshDefaults();
  moduleSixState = LabRuntime.loadCaseState(MODULE_SIX_LAB_ID, 'soc-06', user, defaults);
  moduleSixState.learnItStep = Number.isInteger(moduleSixState.learnItStep) ? Math.max(0, Math.min(moduleSixState.learnItStep, LearnItDecks['soc-06'].length)) : 0;
  moduleSixState.queryDrafts = { ...defaults.queryDrafts, ...(moduleSixState.queryDrafts || {}) };
  moduleSixState.queryRuns = { ...defaults.queryRuns, ...(moduleSixState.queryRuns || {}) };
  moduleSixState.queryPassed = { ...defaults.queryPassed, ...(moduleSixState.queryPassed || {}) };
  moduleSixState.queryResultIds = { ...defaults.queryResultIds, ...(moduleSixState.queryResultIds || {}) };
  moduleSixState.queryFeedback = { ...defaults.queryFeedback, ...(moduleSixState.queryFeedback || {}) };
  moduleSixState.lessonWork = { ...defaults.lessonWork, ...(moduleSixState.lessonWork || {}) };
  moduleSixState.independentLab = { ...defaults.independentLab, ...(moduleSixState.independentLab || {}) };
  if (typeof moduleSixState.notes !== 'string') moduleSixState.notes = '';
  if (!moduleSixState.labProgress || typeof moduleSixState.labProgress !== 'object') moduleSixState.labProgress = {};
  ['selectedEvidence', 'bookmarks', 'scopedDevices', 'scopedAccounts', 'techniques', 'feedback', 'flags'].forEach((key) => {
    if (!Array.isArray(moduleSixState[key])) moduleSixState[key] = [];
  });

  // Standard ITSM tickets — init/migrate both tickets; never crash on an
  // old saved shape.
  if (!moduleSixState.caseRecord || typeof moduleSixState.caseRecord !== 'object') {
    moduleSixState.caseRecord = JSON.parse(JSON.stringify(MODULE_SIX_DEFAULT_STATE.caseRecord));
  }
  if (!moduleSixState.independentLab.caseRecord || typeof moduleSixState.independentLab.caseRecord !== 'object') {
    moduleSixState.independentLab.caseRecord = JSON.parse(JSON.stringify(MODULE_SIX_DEFAULT_STATE.independentLab.caseRecord));
  }
  [moduleSixState.caseRecord, moduleSixState.independentLab.caseRecord].forEach((cr) => {
    ['status', 'severity', 'affectedUser', 'affectedDevice', 'disposition', 'escalation', 'escalateTo', 'notes'].forEach((key) => {
      if (typeof cr[key] !== 'string') cr[key] = '';
    });
    if (!cr.findings || typeof cr.findings !== 'object') cr.findings = {};
    if (!Array.isArray(cr.actionHistory)) cr.actionHistory = [];
    if (typeof cr.submitted !== 'boolean') cr.submitted = false;
  });
  // Backward compat: a pre-migration hunt submission recorded only
  // `attempts`/`completed` on the old free-form m06-form. Treat it as
  // already submitted so the student sees Lab Under Review / Lab Graded
  // instead of a blank ticket — never re-open work already sent to faculty.
  if (!moduleSixState.caseRecord.submitted && Number(moduleSixState.attempts) > 0) {
    moduleSixState.caseRecord.submitted = true;
    moduleSixState.caseRecord.submittedAt = moduleSixState.lastSubmittedAt || new Date().toISOString();
    if (!moduleSixState.caseRecord.notes) moduleSixState.caseRecord.notes = moduleSixState.notes || '';
  }
  // Same backward compat for the pre-migration m06-independent-form, which
  // only recorded `score`/`completed` (no `attempts` counter of its own —
  // any prior score means a submission happened).
  if (!moduleSixState.independentLab.caseRecord.submitted && Number(moduleSixState.independentLab.score) > 0) {
    moduleSixState.independentLab.caseRecord.submitted = true;
    moduleSixState.independentLab.caseRecord.submittedAt = moduleSixState.independentLab.submittedAt || new Date().toISOString();
    if (!moduleSixState.independentLab.caseRecord.notes) moduleSixState.independentLab.caseRecord.notes = moduleSixState.independentLab.rationale || '';
  }
  // The returned attempt remains immutable in lab_attempts; its saved
  // case-state latch must not make the working case permanently unsubmitable.
  // Scope this reset to an open redo for the exact lab (see Module 01).
  if (moduleSixProveItRedoRequested() && moduleSixState.caseRecord.submitted === true) {
    moduleSixState.caseRecord.submitted = false;
    moduleSixState.caseRecord.submittedAt = '';
    moduleSixSave();
  }
  if (moduleSixIndependentRedoRequested() && moduleSixState.independentLab.caseRecord.submitted === true) {
    moduleSixState.independentLab.caseRecord.submitted = false;
    moduleSixState.independentLab.caseRecord.submittedAt = '';
    moduleSixSave();
  } else if (moduleSixState.independentLab.caseRecord.submitted === true && (typeof proveItLatchIsStale === 'function' && proveItLatchIsStale(moduleSixUser, MODULE_SIX_INDEPENDENT_CATALOG_LAB_KEY))) {
    moduleSixReopenUnsavedAssessment();
  }

  // Initialize quiz state
  if (!moduleSixQuizState) {
    const previousQuestionIds = moduleSixState.lastQuizQuestionIds || [];
    moduleSixQuizState = createQuizAttempt(MODULE_SIX_QUIZ_BANKS, { previousQuestionIds, shuffleOptions: true });
  }

  if (typeof markModuleContentOpened === 'function') markModuleContentOpened(user, 'soc-analyst', 'soc-06');
  return moduleSixState;
}

function moduleSixSave() {
  if (moduleSixUser && moduleSixState) LabRuntime.saveCaseState(MODULE_SIX_LAB_ID, 'soc-06', moduleSixUser, moduleSixState, SocKnowledgeCheck.saveOptions());
}

function moduleSixGetSections() {
  // Server-verified modules (finished on another device, before the 09-27
  // lab rebuild, or by admin override) read complete instead of empty.
  const verified = moduleSixUser?.remoteVerifiedModuleProgress?.['soc-06'] === true;
  return [
    { id: 'lecture', title: 'Learn It', type: 'lecture', isComplete: MODULE_SIX_LESSONS.every((lesson) => moduleSixLessonComplete(lesson)), scrollId: 'm06-lecture' },
    { id: 'guided-lab', title: 'Guided Lab', type: 'lab', isComplete: verified || (moduleSixGuidedState.caseRecord.submitted || moduleSixGuidedState.legacyComplete), scrollId: 'm06-guided-lab' },
    { id: 'assessment-lab', title: 'Assessment Lab', type: 'review', isComplete: verified || moduleSixState.independentLab.completed, scrollId: 'm06-assessment-lab' },
    { id: 'review', title: 'Module Review', type: 'review', isComplete: true, scrollId: 'm06-review' },
    { id: 'sources', title: 'Sources & Further Reading', type: 'read', isComplete: null, scrollId: 'm06-sources', gated: false, supplemental: true },
  ];
}

function moduleSixGetQuickNavItems() {
  const items = [];
  MODULE_SIX_LESSONS.forEach((lesson) => {
    const isComplete = moduleSixLessonComplete(lesson);
    items.push({
      id: `m06-lesson-${String(lesson.number).padStart(2, '0')}`,
      title: lesson.title,
      kind: 'lesson',
      isComplete,
      scrollId: `m06-lesson-${String(lesson.number).padStart(2, '0')}`,
      lessonNumber: lesson.number,
    });
  });
  items.push({
    id: 'm06-guided-lab',
    title: 'Guided Lab',
    kind: 'lab',
    isComplete: moduleSixGuidedChecks().every((check) => check[2]),
    scrollId: 'm06-guided-lab',
  });
  items.push({
    id: 'm06-assessment-lab',
    title: 'Assessment Lab',
    kind: 'lab',
    isComplete: moduleSixState.independentLab.completed === true,
    scrollId: 'm06-assessment-lab',
  });
  return items;
}

function moduleSixLessonWork(number) {
  return moduleSixState.lessonWork[String(number)] || {};
}

function moduleSixLessonComplete(lesson) {
  const work = moduleSixLessonWork(lesson.number);
  return Boolean(work.taskDone && lesson.questions.every((question) => work.answers?.[question.id] === question.correct));
}

let moduleSixResetNote = null;

function moduleSixResettableLessons() {
  return MODULE_SIX_LESSONS.filter((lesson) => {
    const work = moduleSixState?.lessonWork?.[String(lesson.number)];
    return work && !work.taskDone && !moduleSixLessonCheckPassed(lesson, work)
      && (Object.keys(work.answers || {}).length > 0 || SocKnowledgeCheck.hasCheck(work) || work.checked === true);
  });
}

function moduleSixResetBar() {
  const count = moduleSixResettableLessons().length;
  const note = moduleSixResetNote ? `<p role="${moduleSixResetNote.ok ? 'status' : 'alert'}">${esc(moduleSixResetNote.text)}</p>` : '';
  return `<div class="m01-reset-bar" id="m06-reset-bar"><button type="button" class="m01-lesson-check-btn" data-m06-reset-questions ${count ? '' : 'disabled'}>Reset questions</button><span>${count ? 'Clear answers in unfinished checks. Passed checks and written tasks are kept.' : 'No unfinished answers to reset.'}</span>${note}</div>`;
}

async function moduleSixResetQuestions() {
  await LabRuntime.flushAllCaseStateWrites();
  const targets = moduleSixResettableLessons();
  if (!targets.length || !moduleSixUser || !moduleSixState) return { ok: true, count: 0 };
  const fields = ['answers', 'checked', 'checkedAnswers', 'qFeedback', 'checkSummary', 'feedback'];
  const snapshot = targets.map((lesson) => {
    const work = moduleSixState.lessonWork[String(lesson.number)];
    const before = Object.fromEntries(fields.filter((key) => Object.prototype.hasOwnProperty.call(work, key)).map((key) => [key, work[key]]));
    work.answers = {};
    work.checked = false;
    delete work.checkedAnswers; delete work.qFeedback; delete work.checkSummary;
    work.feedback = [];
    return { work, before };
  });
  let ok = false;
  try {
    ok = await new Promise((resolve) => {
      LabRuntime.saveCaseState(MODULE_SIX_LAB_ID, 'soc-06', moduleSixUser, moduleSixState, { onResult: (result) => resolve(result === true) });
    });
  } catch (_) { ok = false; }
  if (!ok) {
    snapshot.forEach(({ work, before }) => fields.forEach((key) => {
      if (Object.prototype.hasOwnProperty.call(before, key)) work[key] = before[key]; else delete work[key];
    }));
    moduleSixSave();
  }
  return { ok, count: targets.length };
}

function moduleSixConfirmReset(trigger) {
  if (!moduleSixResettableLessons().length || typeof MntModal === 'undefined') return;
  const backdrop = document.createElement('div');
  backdrop.className = 'm01-reset-backdrop';
  backdrop.innerHTML = `<div class="m01-reset-dialog" role="dialog" aria-modal="true" aria-labelledby="m06-reset-title"><h3 id="m06-reset-title">Reset your lesson answers?</h3><p>Answers and check feedback in unfinished checks will be cleared. Passed checks and your written tasks will stay.</p><div class="m01-reset-actions"><button type="button" class="m01-lesson-check-btn" data-m06-reset-confirm>Reset questions</button><button type="button" class="m01-lesson-check-btn" data-m06-reset-cancel>Cancel</button></div></div>`;
  let busy = false;
  let layer;
  const close = () => { if (busy) return; backdrop.remove(); layer.close(false); if (trigger?.isConnected) trigger.focus(); };
  backdrop.addEventListener('click', async (event) => {
    if (busy) return;
    if (event.target === backdrop || event.target.closest('[data-m06-reset-cancel]')) { close(); return; }
    const button = event.target.closest('[data-m06-reset-confirm]');
    if (!button) return;
    busy = true;
    button.disabled = true;
    backdrop.querySelector('[data-m06-reset-cancel]').disabled = true;
    button.textContent = 'Saving...';
    let result;
    try { result = await moduleSixResetQuestions(); } catch (_) { result = { ok: false }; }
    moduleSixResetNote = result.ok ? { ok: true, text: 'Questions reset. You can answer them again.' } : { ok: false, text: 'Could not save the reset. Your earlier answers are kept; check your connection and try again.' };
    busy = false;
    close();
    const list = document.getElementById('m06-lessons');
    const open = list?.querySelector('[data-m06-lesson][open]')?.dataset.m06Lesson;
    moduleSixReplaceLessonLoops(list, open || 1);
    document.querySelector('[data-m06-reset-questions]')?.focus();
  });
  document.body.appendChild(backdrop);
  layer = MntModal.open(backdrop.querySelector('[role="dialog"]'), { onEscape: close, initialFocus: backdrop.querySelector('[data-m06-reset-cancel]'), restoreFocus: null });
}

function moduleSixLessonLoops(activeLesson = 1) {
  return `<div class="m06-lesson-grid mf-lesson-grid" id="m06-lessons">${moduleSixResetBar()}${MODULE_SIX_LESSONS.map((lesson) => {
    const work = moduleSixLessonWork(lesson.number);
    const complete = moduleSixLessonComplete(lesson);
    return `<details class="m06-lesson mf-lesson" ${lesson.number === Number(activeLesson) ? 'open' : ''} data-m06-lesson="${lesson.number}">
      <summary><span class="m06-lesson-number mf-lesson-number">${String(lesson.number).padStart(2, '0')}</span><span class="mf-lesson-icon"><i class="${esc(lesson.icon || 'ri-book-2-line')}" aria-hidden="true"></i></span><span class="mf-lesson-title"><strong>${esc(lesson.title)}</strong><small>${complete ? 'Complete' : 'Scenario → theory → check → applied task'}</small></span>${complete ? '<span class="mf-lesson-done" aria-label="Lesson complete"><i class="ri-check-line" aria-hidden="true"></i></span>' : ''}<i class="ri-arrow-down-s-line mf-chevron" aria-hidden="true"></i></summary>
      <div class="m06-lesson-body mf-lesson-body"><div class="m06-lesson-scenario"><p class="m06-kicker">Scenario</p><p>${esc(lesson.scenario)}</p></div><div class="m06-lesson-theory"><p class="m06-kicker">Theory</p><p>${esc(lesson.theory)}</p><p>Read more: <a href="https://attack.mitre.org/techniques/T1053/005/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK: Scheduled Task</a> · <a href="https://attack.mitre.org/techniques/T1059/001/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK: PowerShell</a></p></div>
      <div class="m06-lesson-check"><h4>Knowledge check</h4>${lesson.questions.map((question) => { const selected = work.answers?.[question.id]; const answered = selected !== undefined; return `<fieldset><legend>${esc(question.prompt)}</legend>${question.options.map((option, index) => `<label><input type="radio" name="m06-lesson-${lesson.number}-${question.id}" data-m06-lesson-answer data-lesson="${lesson.number}" data-question="${esc(question.id)}" value="${index}" ${selected === index ? 'checked' : ''} /><span>${esc(option)}</span></label>`).join('')}${answered ? `<p class="m06-lesson-feedback ${selected === question.correct ? 'is-pass' : 'is-remediate'}" role="status">${esc(selected === question.correct ? question.good : question.bad)}</p>` : ''}</fieldset>`; }).join('')}${moduleSixLessonRetryHtml(lesson, work)}</div>
      <div class="m06-lesson-task"><p class="m06-kicker">Applied task</p><p>${esc(lesson.task)}</p><textarea data-m06-lesson-task="${lesson.number}" rows="3" maxlength="600" placeholder="Apply the idea to this hunt…">${esc(work.taskText || '')}</textarea><button type="button" data-m06-lesson-submit="${lesson.number}">${complete ? 'Completed' : 'Mark task complete'}</button></div></div></details>`;
  }).join('')}</div>`;
}

function moduleSixReplaceLessonLoops(list, activeLesson) {
  if (list) list.outerHTML = moduleSixLessonLoops(activeLesson);
}

// Try again: clears this lesson's answers while its check is not passed (every answer correct)
// and the lesson is not complete. The feedback here is live, so there is no Check button.
function moduleSixLessonCheckPassed(lesson, work) {
  return lesson.questions.every((question) => work.answers?.[question.id] === question.correct);
}

function moduleSixLessonRetryHtml(lesson, work) {
  const anyAnswer = lesson.questions.some((question) => work.answers?.[question.id] !== undefined);
  return SocKnowledgeCheck.actionsHtml(work, { lessonId: String(lesson.number), showCheck: false, checkClass: 'm06-lesson-retry', canRetry: anyAnswer && !moduleSixLessonCheckPassed(lesson, work) && !work.taskDone });
}

function moduleSixQuizQuestion(selected, index) {
  const question = selected.question;
  const userAnswerId = moduleSixQuizState?.answers?.[question.id];
  const answered = userAnswerId !== undefined;
  return `<fieldset class="m06-quiz-question" data-question-id="${esc(question.id)}">
    <legend><span>${index + 1}</span> ${esc(selected.conceptTitle)}: ${esc(question.prompt)}</legend>
    <div class="m06-quiz-options">
      ${selected.shuffledOptions.map((option) => `<label>
        <input type="radio" name="q-${esc(question.id)}" value="${esc(option.id)}" ${userAnswerId === option.id ? 'checked' : ''} data-m06-quiz-answer />
        <span>${esc(option.text)}</span>
      </label>`).join('')}
    </div>
  </fieldset>`;
}

// A knowledge check can read complete on the account (server-verified module,
// synced quiz detail, or knowledge-check evidence) while this browser holds no
// answers — another device did the work, or an admin override set it. Show a
// verified summary instead of a blank 0/N form; never fabricate answers.
function moduleSixQuizVerifiedElsewhere() {
  if (moduleSixQuizForceRetake || !moduleSixQuizState || moduleSixQuizState.scored) return false;
  if (Object.keys(moduleSixQuizState.answers || {}).length > 0) return false;
  return moduleSixUser?.remoteVerifiedModuleProgress?.['soc-06'] === true
    || moduleSixUser?.remoteModuleDetail?.['soc-06']?.quizPassed === true
    || moduleSixUser?.remoteModuleEvidence?.['soc-06']?.['knowledge-check'] === true;
}

function moduleSixQuizPanel() {
  if (!moduleSixQuizState?.selectedQuestions || moduleSixQuizState.selectedQuestions.length === 0) {
    return `<div class="m06-quiz-empty" id="m06-quiz-feedback" role="status">Loading quiz...</div>`;
  }
  if (moduleSixQuizVerifiedElsewhere()) {
    return `<form class="m06-quiz-form mf-quiz-form" id="m06-quiz-form" novalidate><section class="mf-score is-pass" id="m06-quiz-feedback" tabindex="-1" aria-live="polite"><p class="mf-kicker">Module knowledge check</p><h3>Already verified complete</h3><p>This knowledge check is recorded as passed on your account. It is never re-answered automatically on a new device or browser, so nothing is shown here that wasn't actually submitted.</p><button type="button" class="mf-score-retake" data-m06-quiz-retake>Retake this knowledge check</button></section></form>`;
  }

  const selected = moduleSixQuizState.selectedQuestions;
  const answered = Object.keys(moduleSixQuizState.answers || {}).length;
  const total = selected.length;

  let feedbackHtml = '';
  if (moduleSixQuizState.scored) {
    const passed = moduleSixQuizState.score >= 70;
    feedbackHtml = `<section class="m06-quiz-score mf-score ${passed ? 'm06-quiz-pass is-pass' : 'm06-quiz-remediate is-remediate'}" id="m06-quiz-feedback" tabindex="-1" aria-live="polite">
      <div class="m06-quiz-score-heading">
        <div>
          <p class="m06-kicker">Attempt ${moduleSixQuizState.attempts} · best ${moduleSixQuizState.bestScore}/100</p>
          <h3>${moduleSixQuizState.score}/100 — ${passed ? 'Knowledge verified' : 'Use feedback and retry'}</h3>
        </div>
        <span>${moduleSixQuizState.score}</span>
      </div>
      <ul class="m06-quiz-feedback-list">
        ${(moduleSixQuizState.feedback || []).map((fb) => `<li class="${fb.correct ? 'm06-quiz-feedback-correct' : 'm06-quiz-feedback-incorrect'}">
          <i class="ri-${fb.correct ? 'checkbox-circle-fill' : 'information-line'}" aria-hidden="true"></i>
          <div>
            <strong>${fb.questionId}</strong>
            <p>${esc(fb.message)}</p>
          </div>
        </li>`).join('')}
      </ul>
      ${!passed ? `<div class="m06-quiz-actions"><button type="button" class="m06-quiz-retry" data-m06-quiz-retry><i class="ri-refresh-line" aria-hidden="true"></i> Try different questions</button></div>` : ''}
    </section>`;
  } else if (answered === total) {
    feedbackHtml = `<div class="m06-quiz-ready" id="m06-quiz-feedback" role="status">All questions answered. Submit to check your responses.</div>`;
  } else {
    feedbackHtml = `<div class="m06-quiz-empty" id="m06-quiz-feedback" role="status">Answer all ${total} questions to submit.</div>`;
  }

  return `<form class="m06-quiz-form mf-quiz-form" id="m06-quiz-form" novalidate>
    <div class="m06-panel-heading mf-panel-heading"><div><p class="m06-kicker mf-kicker">Knowledge check</p><h3 id="m06-quiz-title" tabindex="-1">Test your understanding of threat hunting</h3></div><span>${answered}/${total} answered</span></div>
    ${selected.map((sel, idx) => moduleSixQuizQuestion(sel, idx)).join('')}
    <div class="m06-quiz-actions">
      <button class="m06-quiz-submit" type="submit" ${answered < total ? 'disabled' : ''}>
        <i class="ri-checkbox-circle-line" aria-hidden="true"></i> Check my answers
      </button>
    </div>
    ${feedbackHtml}
  </form>`;
}

function moduleSixVideoScript() {
  return '';
}

function moduleSixReview() {
  return `<section class="m06-review-section">
    <h3>Module concepts at a glance</h3>
    <ul>
      <li><strong>Testable hypothesis:</strong> Name a specific behavior, entities affected, and evidence that would support or weaken it. Avoid unfalsifiable claims.</li>
      <li><strong>Indicators as pivots:</strong> File hashes, IP addresses, and domains narrow results but do not prove guilt. Context (timing, process, user, behavior) validates the match.</li>
      <li><strong>Scoped queries:</strong> Use KQL-style syntax with table name, where clause, and chronological sort. Refine if results are too broad.</li>
      <li><strong>Bookmark discipline:</strong> Select only the few rows that directly establish the hypothesis and scope. Quality evidence beats volume.</li>
      <li><strong>Demonstrated ATT&CK behavior:</strong> Map only techniques directly shown in telemetry. Avoid inferring delivery, download, or exploitation methods absent from logs.</li>
      <li><strong>Proportionate escalation:</strong> State the proven scope and recommend targeted response. This lab establishes two device-account pairs, not enterprise-wide compromise.</li>
    </ul>
    <h3>Before you continue</h3>
    <p>Form a testable hypothesis, query two sources with scoped filters, and correlate evidence across them. Communicate the supported scope and recommendation as you move into multi-stage investigations in Module 07.</p>
  </section>`;
}

function moduleSixConcepts() {
  const concepts = [
    ['ri-lightbulb-flash-line', 'Start with a testable hypothesis', 'State an observable behavior, the entities it may affect, and what evidence would support or weaken it. A hunt is not a search for proof at any cost.'],
    ['ri-filter-3-line', 'Use indicators as pivots', 'A file fingerprint or address can narrow a first query. Then compare time, process ancestry, device, identity, and known-good context before connecting records.'],
    ['ri-bookmark-3-line', 'Bookmark the reasoning chain', 'Keep the few records that establish the behavior and scope. A useful bookmark explains why a row matters; volume is not evidence quality.'],
    ['ri-node-tree', 'Map behavior after validation', 'ATT&CK technique labels describe observed behavior. Map only what the telemetry demonstrates, then state what remains unknown.'],
  ];
  return `<div class="m06-concept-grid">${concepts.map((item) => `<article><i class="${esc(item[0])}" aria-hidden="true"></i><h3>${esc(item[1])}</h3><p>${esc(item[2])}</p></article>`).join('')}</div>`;
}


function moduleSixHypothesis() {
  const options = [
    { id: 'recurrence', label: 'The same suspicious script behavior may have recurred on another device.', help: 'Test whether the file fingerprint and destination join endpoint and identity evidence beyond WS-214.' },
    { id: 'all-scripts', label: 'Every script execution in the environment is malicious.', help: 'This is too broad and cannot distinguish approved administration from misuse.' },
    { id: 'identity-only', label: 'The activity is limited to failed passwords on acct-27.', help: 'The seed observation is endpoint execution and a successful session pivot, not a failed-password pattern.' },
  ];
  return `<section class="m06-panel m06-hypothesis" aria-labelledby="m06-hypothesis-title">
    <div class="m06-panel-heading"><div><p class="m06-kicker">Stage 1 · Frame the hunt</p><h3 id="m06-hypothesis-title">Choose a testable hypothesis</h3></div><span class="m06-status-chip">Required</span></div>
    <div class="m06-bulletin"><i class="ri-file-shield-2-line" aria-hidden="true"></i><div><strong>Why this hunt opened</strong><p>Endpoint response confirmed a document-launched, unsigned-script loader chain on WS-LAB-27 (Module 05). Detection Engineering issued a fleet-wide hunt bulletin for the same behavior — document reader spawning an unsigned script host, followed by an outbound connection — before assuming that endpoint was the only one affected.</p></div></div>
    <div class="m06-seed"><i class="ri-radar-line" aria-hidden="true"></i><div><strong>Seed observation on WS-214</strong><p>At 08:42, an unsigned <code>script-runner.exe</code> with fingerprint <code>aaa…</code> started beneath a document reader and contacted <code>203.0.113.77</code>. Determine whether this behavior recurred and define the current scope.</p></div></div>
    <fieldset class="m06-fieldset m06-hypothesis-options"><legend class="m06-visually-hidden">Hunting hypothesis</legend>
      ${options.map((option) => `<label><input type="radio" name="hypothesis" value="${esc(option.id)}" ${moduleSixState.hypothesis === option.id ? 'checked' : ''} /><span><strong>${esc(option.label)}</strong><small>${esc(option.help)}</small></span></label>`).join('')}
    </fieldset>
    <details class="m06-hint"><summary>Need a hypothesis hint?</summary><p>A useful hypothesis can be tested with available data and can be disproved. Prefer the option that names a behavior and asks whether it appears elsewhere.</p></details>
  </section>`;
}

function moduleSixRunQuery(sourceKey, query) {
  const source = MODULE_SIX_SOURCES[sourceKey];
  const text = String(query || '');
  const tableOk = new RegExp(`^\\s*${source.table}\\b`, 'i').test(text);
  const whereMatch = text.match(/where\s+([A-Za-z][A-Za-z0-9_]*)\s*==\s*["']([^"']*)["']/i);
  const field = whereMatch ? whereMatch[1] : '';
  const value = whereMatch ? whereMatch[2] : '';
  const sortOk = /\|\s*(?:sort|order)\s+by\s+TimeGenerated\s+asc\b/i.test(text);
  const fieldMap = sourceKey === 'endpoint'
    ? { FileHash: 'fileHash', DeviceName: 'device', Account: 'account', RemoteIp: 'remoteIp' }
    : { SourceIp: 'sourceIp', DeviceName: 'device', Account: 'account', Result: 'result' };
  const canonicalField = Object.keys(fieldMap).find((item) => item.toLowerCase() === field.toLowerCase());
  let rows = tableOk ? source.rows.slice() : [];
  if (canonicalField) rows = rows.filter((row) => String(row[fieldMap[canonicalField]]).toLowerCase() === value.toLowerCase());
  else if (whereMatch) rows = [];
  if (sortOk) rows.sort((left, right) => left.time.localeCompare(right.time));
  const passed = tableOk && canonicalField === source.expectedField && value === source.expectedValue && sortOk && rows.length === 2;
  return { tableOk, canonicalField, value, sortOk, rows, passed };
}

function moduleSixEndpointTable(rows) {
  return `<div class="m06-table-wrap"><table class="m06-data-table">
    <caption class="m06-visually-hidden">Synthetic endpoint activity available for hunting and bookmarking</caption>
    <thead><tr><th scope="col">Bookmark</th><th scope="col">Time</th><th scope="col">Device</th><th scope="col">Account</th><th scope="col">Process chain</th><th scope="col">File hash</th><th scope="col">Remote IP</th><th scope="col">Activity</th></tr></thead>
    <tbody>${rows.map((row) => moduleSixEndpointRow(row)).join('')}</tbody></table></div>`;
}

function moduleSixEndpointRow(row) {
  const saved = moduleSixState.bookmarks.includes(row.id);
  return `<tr class="${saved ? 'is-bookmarked' : ''}">
    <td data-label="Bookmark"><button type="button" class="m06-bookmark" data-m06-bookmark="${esc(row.id)}" aria-pressed="${saved}" aria-label="${saved ? 'Remove' : 'Add'} bookmark ${esc(row.id)}"><i class="${saved ? 'ri-bookmark-fill' : 'ri-bookmark-line'}" aria-hidden="true"></i><span>${esc(row.id)}</span></button></td>
    <td data-label="Time"><time>${esc(row.time)}</time></td><td data-label="Device"><code>${esc(row.device)}</code></td><td data-label="Account"><code>${esc(row.account)}</code></td>
    <td data-label="Process chain"><button type="button" class="m06-detail-link" data-m06-detail="${esc(row.id)}">${esc(row.parent)} → ${esc(row.process)}</button></td>
    <td data-label="File hash"><code>${esc(row.fileHash)}</code></td><td data-label="Remote IP"><code>${esc(row.remoteIp)}</code></td><td data-label="Activity">${esc(row.action)}</td>
  </tr>`;
}

function moduleSixSigninTable(rows) {
  return `<div class="m06-table-wrap"><table class="m06-data-table">
    <caption class="m06-visually-hidden">Synthetic sign-in activity available for hunting and bookmarking</caption>
    <thead><tr><th scope="col">Bookmark</th><th scope="col">Time</th><th scope="col">Account</th><th scope="col">Device</th><th scope="col">Source IP</th><th scope="col">Result</th><th scope="col">Session</th></tr></thead>
    <tbody>${rows.map((row) => moduleSixSigninRow(row)).join('')}</tbody></table></div>`;
}

function moduleSixSigninRow(row) {
  const saved = moduleSixState.bookmarks.includes(row.id);
  return `<tr class="${saved ? 'is-bookmarked' : ''}">
    <td data-label="Bookmark"><button type="button" class="m06-bookmark" data-m06-bookmark="${esc(row.id)}" aria-pressed="${saved}" aria-label="${saved ? 'Remove' : 'Add'} bookmark ${esc(row.id)}"><i class="${saved ? 'ri-bookmark-fill' : 'ri-bookmark-line'}" aria-hidden="true"></i><span>${esc(row.id)}</span></button></td>
    <td data-label="Time"><time>${esc(row.time)}</time></td><td data-label="Account"><code>${esc(row.account)}</code></td><td data-label="Device"><code>${esc(row.device)}</code></td>
    <td data-label="Source IP"><button type="button" class="m06-detail-link" data-m06-detail="${esc(row.id)}"><code>${esc(row.sourceIp)}</code></button></td><td data-label="Result">${esc(row.result)}</td><td data-label="Session">${esc(row.session)}</td>
  </tr>`;
}

function moduleSixSourceWorkspace() {
  const sourceKey = moduleSixState.activeSource;
  const source = MODULE_SIX_SOURCES[sourceKey];
  const runs = Number(moduleSixState.queryRuns[sourceKey]) || 0;
  const resultIds = Array.isArray(moduleSixState.queryResultIds[sourceKey]) ? moduleSixState.queryResultIds[sourceKey] : [];
  const visibleRows = runs ? source.rows.filter((row) => resultIds.includes(row.id)) : source.rows;
  const detail = moduleSixRowById(moduleSixState.detailEvent);
  const resultMessage = runs
    ? `<div class="m06-query-result ${moduleSixState.queryPassed[sourceKey] ? 'is-pass' : 'is-remediate'}" id="m06-query-feedback" role="status" tabindex="-1"><strong>${moduleSixState.queryPassed[sourceKey] ? 'Query objective met' : 'Query needs refinement'}</strong><p>${esc(moduleSixState.queryFeedback[sourceKey])}</p></div>`
    : `<div class="m06-query-empty" id="m06-query-feedback" role="status">The preview includes benign distractors. Run a query to reduce it to the two rows that test this pivot.</div>`;
  return `<section class="m06-panel m06-workspace" aria-labelledby="m06-workspace-title">
    <div class="m06-panel-heading"><div><p class="m06-kicker">Stage 2 · Test the hypothesis</p><h3 id="m06-workspace-title">Two-source hunt workbench</h3></div><span class="m06-status-chip">${moduleSixState.bookmarks.length}/4 bookmarks saved</span></div>
    <p class="m06-instruction">Choose either source first. Query both, inspect the matching context, and bookmark only the four rows that together establish behavior and scope.</p>
    <div class="m06-source-tabs" role="tablist" aria-label="Hunting data sources">
      ${Object.entries(MODULE_SIX_SOURCES).map(([key, item]) => `<button type="button" role="tab" data-m06-source="${esc(key)}" aria-selected="${sourceKey === key}" aria-controls="m06-source-panel"><i class="${esc(item.icon)}" aria-hidden="true"></i>${esc(item.label)}<span>${moduleSixState.queryPassed[key] ? '✓ queried' : `${moduleSixState.queryRuns[key] || 0} runs`}</span></button>`).join('')}
    </div>
    <div class="m06-source-panel" id="m06-source-panel" role="tabpanel">
      <div class="m06-query-layout">
        <div><p class="m06-query-prompt"><strong>${esc(source.prompt)}</strong> Use <code>${esc(source.expectedField)}</code> as the equality field and sort oldest first.</p>
          <label for="m06-query-editor">Local hunt query</label>
          <textarea id="m06-query-editor" name="queryDraft" rows="4" spellcheck="false" aria-describedby="m06-query-help">${esc(moduleSixState.queryDrafts[sourceKey])}</textarea>
          <p id="m06-query-help">Supported subset: table name, one <code>where Field == "value"</code>, and <code>sort by TimeGenerated asc</code>.</p>
          <button type="button" class="m06-run" data-m06-run><i class="ri-play-circle-line" aria-hidden="true"></i> Run ${esc(source.label.toLowerCase())} query</button>
        </div>
        <details class="m06-hint m06-query-hint"><summary>Need a query hint?</summary><p>Copy the matching seed value into the empty quotes: <code>${esc(source.expectedValue)}</code>. Keep the table and ascending sort already provided.</p></details>
      </div>
      ${resultMessage}
      <div class="m06-result-heading"><strong>${runs ? `${visibleRows.length} query result${visibleRows.length === 1 ? '' : 's'}` : `${visibleRows.length} rows in unfiltered preview`}</strong><span>All data is synthetic</span></div>
      ${sourceKey === 'endpoint' ? moduleSixEndpointTable(visibleRows) : moduleSixSigninTable(visibleRows)}
      ${detail && source.rows.includes(detail) ? `<aside class="m06-row-detail" id="m06-row-detail" tabindex="-1"><button type="button" data-m06-detail-close aria-label="Close event detail"><i class="ri-close-line" aria-hidden="true"></i></button><p class="m06-kicker">${esc(detail.id)} · context</p><strong>${esc(detail.action || detail.result)}</strong><p>${esc(detail.detail)}</p></aside>` : ''}
    </div>
    <aside class="m06-bookmark-tray" aria-labelledby="m06-bookmark-title"><div><p class="m06-kicker">Evidence tray</p><h4 id="m06-bookmark-title">Hunt bookmarks</h4></div>${moduleSixState.bookmarks.length ? `<ol>${moduleSixState.bookmarks.map((id) => { const row = moduleSixRowById(id); return `<li><code>${esc(id)}</code><span>${esc(row.device)} · ${esc(row.account)}</span><button type="button" data-m06-bookmark="${esc(id)}" aria-label="Remove bookmark ${esc(id)}"><i class="ri-close-line" aria-hidden="true"></i></button></li>`; }).join('')}</ol>` : '<p>No evidence bookmarked yet. Save the few rows that directly test the hypothesis.</p>'}</aside>
  </section>`;
}

function moduleSixCheckboxGroup(name, options, selected) {
  return `<div class="m06-check-grid">${options.map((option) => `<label><input type="checkbox" name="${esc(name)}" value="${esc(option.id)}" ${selected.includes(option.id) ? 'checked' : ''} /><span><strong>${esc(option.label)}</strong><small>${esc(option.help)}</small></span></label>`).join('')}</div>`;
}

function moduleSixRadioGroup(name, options) {
  return `<div class="m06-option-list">${options.map((option) => `<label><input type="radio" name="${esc(name)}" value="${esc(option.id)}" ${moduleSixState[name] === option.id ? 'checked' : ''} /><span><strong>${esc(option.label)}</strong><small>${esc(option.help)}</small></span></label>`).join('')}</div>`;
}

function moduleSixArtifact() {
  const cr = moduleSixState.caseRecord;
  const spec = moduleSixHuntCaseSpec();
  const missing = caseRecordMissing(cr, spec);
  return `<section class="m06-panel m06-artifact" aria-labelledby="m06-artifact-title">
    <div class="m06-panel-heading"><div><p class="m06-kicker">Stages 3–5 · Scope, decide, communicate</p><h3 id="m06-artifact-title">Hunt conclusion record</h3></div>${!cr.submitted ? `<button type="button" class="m06-reset" data-m06-reset><i class="ri-restart-line" aria-hidden="true"></i> Reset only this lab</button>` : ''}</div>
    <p class="m06-instruction">Turn the two-source findings into one reviewable incident ticket. Select only what the evidence supports.</p>
    ${caseRecordPane(cr, {
      ...spec,
      missing,
      formId: 'm06-form',
      saveAttr: 'data-m06-save-case',
      submitAttr: 'data-m06-submit-case',
      panelId: 'm06-case-panel',
      showMissing: moduleSixProveItShowMissing,
      redoRequested: moduleSixProveItRedoRequested(),
      redoHtml: moduleSixProveItRedoFeedback(),
      reviewStatus: moduleSixProveItReviewStatus(),
      beforeSubmitNote: "Check your answers first. Once you submit, you can't change the ticket until your instructor reviews it.",
      lockedMessage: 'The Assessment Lab stays locked until your instructor approves the submission.',
    })}
  </section>`;
}

function moduleSixGuidedLabPanel() {
  const complete = moduleSixGuidedState.caseRecord.submitted === true;
  return `${moduleSixGuidedGuide()}<div class="m03e-panel" id="m06-guided-prove-panel"><div class="m03e-brief"><p class="m03e-label">CASE-066411 · HUNT · PRACTICE IT · CROSS-DEVICE BEHAVIOR REVIEW</p><p>An unfamiliar script fingerprint appears beneath two document-viewing processes and contacts the same destination. Test recurrence across the endpoint and identity records, retain a focused evidence set, and write a scoped hunt conclusion with a response handoff.</p></div><div class="m03e-console-host" id="m03e-console-m06-guided">${moduleThreeConsoleHtml('m06-guided')}</div></div><p class="m06-guided-status" role="status">${complete ? 'Guided Lab complete: ticket submitted.' : 'Use the hunt console to test the lead; progress saves as you work.'}</p>`;
}

/* The Module 3 console carrying Module 4 and 5 tools on this hunt case, with
 * Module 6's Hunting and ATT&CK workspaces. */
const MODULE_SIX_HUNT_SOURCES = {
  scheduled_task: 'DeviceTaskEvents', process_start: 'DeviceProcessEvents', file_indicator: 'DeviceFileEvents',
  network_connection: 'DeviceNetworkEvents', identity_activity: 'IdentityEvents', sensor_health: 'DeviceSensorHealth',
};
const MODULE_SIX_CONSOLE_DATA = (function () {
  const s = SocM06AssessmentData.scenario;
  const events = s.telemetry.map((e) => m03eRow(MODULE_SIX_HUNT_SOURCES[e.eventType] || 'DeviceEvents', e.id, e.time.slice(0, 10), e.time.slice(11, 19), {
    EventType: e.eventType, Account: e.account, Host: e.host, DeviceId: e.device, ProcessId: e.processId || '', ParentProcessId: e.parentProcessId || '',
    Image: e.image || '', CommandLine: e.commandLine || '', ScriptPath: e.scriptPath || '', FilePath: e.path || '', Sha256: e.sha256 || '', Signer: e.signer || '',
    TaskName: e.taskName || '', TaskPath: e.taskPath || '', MaintenanceId: e.maintenanceId || '', SourceIp: '',
    DestinationIp: /^[\d.]+$/.test(e.destination || '') ? e.destination : '', Domain: /^[\d.]+$/.test(e.destination || '') ? '' : (e.destination || ''), DestinationPort: e.destinationPort || '',
    Action: e.action, Result: e.result, RelatedEventIds: e.relatedEventIds || [],
    EndpointEventType: e.eventType === 'file_indicator' ? 'file_hash' : e.eventType,
    Detail: e.commandLine || e.taskPath || e.path || (e.destination ? `${e.destination}:${e.destinationPort}` : e.action),
    ...(e.coverageStatus ? { CoverageStatus: e.coverageStatus } : {}),
  }));
  const user = (account, notes) => ({ Account: account, DisplayName: account, Type: 'User', Department: 'Operations', Owner: '—', Privileged: 'No', UsualSourceIp: '—', Notes: notes });
  return {
    ...m03eBuildDataset({
      caseId: MODULE_SIX_BACKDOOR_CASE_ID,
      day: s.end.slice(0, 10),
      events,
      identities: [user('acct-184', 'Signed in on ws-318'), user('acct-271', 'Signed in on ws-355'), user('acct-402', 'Signed in on ws-402'),
        { Account: 'acct-svc-health', DisplayName: 'Health agent service', Type: 'Service', Department: 'IT Operations', Owner: 'IT Operations', Privileged: 'No', UsualSourceIp: '—', Notes: 'Used by approved health-agent maintenance' },
        { Account: 'acct-sys', DisplayName: 'Local system', Type: 'Service', Department: 'IT Operations', Owner: 'Endpoint platform', Privileged: 'Yes', UsualSourceIp: '—', Notes: 'Scheduler and sensor context' }],
      ips: [{ SourceIp: '198.51.100.88', Type: 'External', Country: '—', Asn: 'Unclassified hosting', FirstSeen: '2026-09-27 09:04', Reputation: 'No reputation data' }],
      watchlists: {
        ChangeTickets: { title: 'Approved change tickets', rows: [
          { ChangeId: 'CHG-2048', Summary: 'Contoso health-agent maintenance run', Host: 'ws-355', Window: '2026-09-27 09:00–10:00', Status: 'Approved' },
          { ChangeId: 'CHG-2051', Summary: 'Browser cache cleanup script', Host: 'ws-402', Window: '2026-09-27 09:00–10:00', Status: 'Approved' },
          { ChangeId: 'CHG-2052', Summary: 'Endpoint sensor agent upgrade', Host: 'ws-402', Window: '2026-09-27 09:15–09:30', Status: 'Approved' },
        ] },
      },
      // Unrelated alert candidates: none concerns the UpdateHealth lead on ws-318, which remains alert-free.
      alerts: [
        { id: 'ALT-6320', time: '2026-09-27T09:05:33Z', severity: 'Medium', title: 'Scheduled task launched PowerShell with execution-policy bypass on ws-402', entities: ['ws-402', 'acct-sys'], rule: 'Scheduled task child process is powershell.exe with -ExecutionPolicy Bypass', query: 'DeviceProcessEvents\n| where DeviceId == "ws-402"' },
        { id: 'ALT-6321', time: '2026-09-27T09:21:05Z', severity: 'Low', title: 'Endpoint sensor service stopped on ws-402', entities: ['ws-402'], rule: 'Sensor service stopped outside a heartbeat interval', query: 'DeviceSensorHealth\n| where DeviceId == "ws-402"' },
        { id: 'ALT-6322', time: '2026-09-27T09:14:10Z', severity: 'Low', title: 'First-seen binary with outbound connection on ws-355', entities: ['ws-355', 'acct-271'], rule: 'Newly observed executable with an outbound TLS connection', query: 'DeviceNetworkEvents\n| where DeviceId == "ws-355"' },
        { id: 'ALT-6323', time: '2026-09-27T09:13:50Z', severity: 'Low', title: 'Service-account logon on ws-355', entities: ['ws-355', 'acct-svc-health'], rule: 'Service account logon on a user workstation', query: 'IdentityEvents\n| where DeviceId == "ws-355"' },
      ],
    }),
    now: s.end,
  };
}());
const MODULE_SIX_DEVICES = [
  { id: 'ws-318', hostname: 'ws-318', platform: 'Windows 11', role: 'User workstation', owner: 'acct-184', zone: 'CORP-USER', status: 'Online' },
  { id: 'ws-355', hostname: 'ws-355', platform: 'Windows 11', role: 'User workstation', owner: 'acct-271', zone: 'CORP-USER', status: 'Online' },
  { id: 'ws-402', hostname: 'ws-402', platform: 'Windows 11', role: 'User workstation', owner: 'acct-402', zone: 'CORP-USER', status: 'Online' },
];
const MODULE_SIX_M04_FIXTURE = SocConsoleTools.m04Fixture({ id: SocM06AssessmentData.scenario.id, caseId: MODULE_SIX_BACKDOOR_CASE_ID, end: SocM06AssessmentData.scenario.end, data: MODULE_SIX_CONSOLE_DATA });
const MODULE_SIX_M05_FIXTURE = SocConsoleTools.m05Fixture({ id: SocM06AssessmentData.scenario.id, stateKey: 'm06-endpoint-tools-v1', devices: MODULE_SIX_DEVICES, data: MODULE_SIX_CONSOLE_DATA });

function moduleSixM04Tools() {
  moduleSixState.tools ||= {};
  if (!moduleSixState.tools.m04?.schemaVersion) moduleSixState.tools.m04 = SocM04AssessmentState.normalize({ assessment: moduleSixState.tools.m04 }, MODULE_SIX_M04_FIXTURE).assessment;
  return moduleSixState.tools.m04;
}

const MODULE_SIX_CONSOLE = (() => {
  const base = { save: () => moduleSixSave(), rerender: () => moduleSixRenderAssessment(), console: () => m03eState('m06') };
  return SocConsoleTools.mount('m06', {
    data: MODULE_SIX_CONSOLE_DATA,
    stateRoot: () => moduleSixState,
    save: () => moduleSixSave(),
    title: 'SIEM & THREAT HUNTING',
    ariaLabel: 'Module 06 threat hunting assessment console',
    sourceMappings: {
      DeviceTaskEvents: { native: 'Task scheduler telemetry (JSON)', fields: [['timestamp', 'TimeGenerated'], ['device', 'DeviceId'], ['hostname', 'Host'], ['account', 'Account'], ['task_name', 'TaskName'], ['task_path', 'TaskPath'], ['change_ref', 'MaintenanceId'], ['result', 'Result']] },
      DeviceProcessEvents: { native: 'EDR process telemetry (JSON)', fields: [['timestamp', 'TimeGenerated'], ['device', 'DeviceId'], ['hostname', 'Host'], ['account', 'Account'], ['pid', 'ProcessId'], ['ppid', 'ParentProcessId'], ['image', 'Image'], ['command_line', 'CommandLine']] },
      DeviceFileEvents: { native: 'EDR file telemetry (JSON)', fields: [['timestamp', 'TimeGenerated'], ['device', 'DeviceId'], ['path', 'FilePath'], ['sha256', 'Sha256'], ['signer', 'Signer'], ['result', 'Result']] },
      DeviceNetworkEvents: { native: 'Host network connections (JSON)', fields: [['timestamp', 'TimeGenerated'], ['device', 'DeviceId'], ['pid', 'ProcessId'], ['destination', 'DestinationIp'], ['destination_host', 'Domain'], ['port', 'DestinationPort'], ['result', 'Result']] },
      IdentityEvents: { native: 'Identity session context (JSON)', fields: [['timestamp', 'TimeGenerated'], ['device', 'DeviceId'], ['identity', 'Account'], ['action', 'Action'], ['result', 'Result']] },
      DeviceSensorHealth: { native: 'EDR sensor health heartbeats (JSON)', fields: [['timestamp', 'TimeGenerated'], ['device', 'DeviceId'], ['status', 'Result'], ['coverage', 'CoverageStatus']] },
    },
    packs: [
      { id: 'm04', ctx: { ...base, assessment: moduleSixM04Tools, fixture: MODULE_SIX_M04_FIXTURE } },
      { id: 'm05', ctx: { ...base, fixture: MODULE_SIX_M05_FIXTURE, ...SocConsoleTools.embedded(() => moduleSixState, 'm05', SocM05AssessmentState.normalize, MODULE_SIX_M05_FIXTURE, () => moduleSixSave()) } },
      { id: 'm06', ctx: { ...base, fixture: SocM06AssessmentData, load: () => SocM06AssessmentState.load(moduleSixUser, SocM06AssessmentData), store: (next) => SocM06AssessmentState.save(moduleSixUser, next, SocM06AssessmentData) } },
    ],
    caseView: () => moduleSixCaseTicket(),
    caseBadge: () => (moduleSixState.independentLab.caseRecord.submitted ? ' <i class="ri-checkbox-circle-fill" aria-hidden="true"></i>' : ''),
  });
})();

// Practice It: a separate cross-device script recurrence fixture and console
// state, using the same cumulative packs and evidence mechanics as Prove It.
const MODULE_SIX_GUIDED_LAB_ID = 'm06-guided-cross-device-hunt-v1';
// Background-row builders for the Practice It hunt (Sprint 3). Same event shape as the authored rows.
const moduleSixGuidedSha = (seed) => seed.repeat(Math.ceil(64 / seed.length)).slice(0, 64);
const moduleSixGuidedEv = (n, time, eventType, device, account, o) => ({
  id: `M06-GUIDE-${n}`, time: `2026-09-27T${time}Z`, eventType, device, host: device, account,
  processId: null, parentProcessId: null, action: 'process_start', result: 'success', source: 'SyntheticEndpoint', ...o,
});
const moduleSixGuidedProc = (n, time, device, account, pid, ppid, image, commandLine, o = {}) => moduleSixGuidedEv(n, time, 'process_start', device, account, { processId: pid, parentProcessId: ppid, image, commandLine, ...o });
const moduleSixGuidedNet = (n, time, device, account, pid, ppid, destination, result = 'allowed', o = {}) => moduleSixGuidedEv(n, time, 'network_connection', device, account, { processId: pid, parentProcessId: ppid, destination, destinationPort: 443, protocol: 'tcp', action: 'outbound_connection', result, source: 'SyntheticNetwork', ...o });
const moduleSixGuidedTask = (n, time, device, account, pid, taskName, taskPath, o = {}) => moduleSixGuidedEv(n, time, 'scheduled_task', device, account, { processId: pid, taskName, taskPath, action: 'task_execution', result: 'started', source: 'SyntheticTaskScheduler', ...o });
const moduleSixGuidedHealth = (n, time, device, o = {}) => moduleSixGuidedEv(n, time, 'sensor_health', device, 'acct-localsys', { action: 'sensor_heartbeat', result: 'healthy', coverageStatus: 'Full', source: 'SyntheticSensorHealth', ...o });
const moduleSixGuidedFile = (n, time, device, account, pid, ppid, path, seed, signer, result, o = {}) => moduleSixGuidedEv(n, time, 'file_indicator', device, account, { processId: pid, parentProcessId: ppid, path, sha256: moduleSixGuidedSha(seed), signer, action: 'file_observed', result, source: 'SyntheticFileTelemetry', ...o });
const MODULE_SIX_GUIDED_SVCHOST = 'C:\\Windows\\System32\\svchost.exe';
const MODULE_SIX_GUIDED_PS = 'C:\\Windows\\System32\\WindowsPowerShell\\v1.0\\powershell.exe';
const MODULE_SIX_GUIDED_FIREFOX = 'C:\\Program Files\\Mozilla Firefox\\firefox.exe';
const MODULE_SIX_GUIDED_BACKGROUND = [
  // ws-421: routine browser/update activity and the signed viewer identity beside the unsigned script.
  moduleSixGuidedHealth(213, '10:00:10', 'ws-421'),
  moduleSixGuidedProc(214, '10:01:20', 'ws-421', 'acct-602', '4200', null, MODULE_SIX_GUIDED_FIREFOX, 'firefox.exe', { signer: 'CN=Mozilla Corporation', relatedEventIds: ['M06-GUIDE-215'] }),
  moduleSixGuidedNet(215, '10:01:31', 'ws-421', 'acct-602', '4200', null, 'intranet.northstar.example', 'allowed', { relatedEventIds: ['M06-GUIDE-214'] }),
  moduleSixGuidedProc(216, '10:02:00', 'ws-421', 'acct-localsys', '4205', null, MODULE_SIX_GUIDED_SVCHOST, 'svchost.exe -k netsvcs -p -s Schedule', { relatedEventIds: ['M06-GUIDE-217'] }),
  moduleSixGuidedTask(217, '10:02:15', 'ws-421', 'acct-localsys', '4205', 'Adobe Acrobat Update Task', '\\Adobe Acrobat Update Task', { relatedEventIds: ['M06-GUIDE-216', 'M06-GUIDE-218'] }),
  moduleSixGuidedProc(218, '10:02:18', 'ws-421', 'acct-602', '4231', '4205', 'C:\\Program Files (x86)\\Common Files\\Adobe\\ARM\\1.0\\AdobeARMHelper.exe', 'AdobeARMHelper.exe', { signer: 'CN=Adobe Inc.', relatedEventIds: ['M06-GUIDE-217', 'M06-GUIDE-219'] }),
  moduleSixGuidedNet(219, '10:02:24', 'ws-421', 'acct-602', '4231', '4205', 'armmf.adobe.com', 'allowed', { relatedEventIds: ['M06-GUIDE-218'] }),
  moduleSixGuidedFile(220, '10:04:05', 'ws-421', 'acct-602', '4210', null, 'C:\\Program Files\\Northstar\\DocPreview.exe', '6c2e90', 'CN=Northstar Software', 'signed_binary', { relatedEventIds: ['M06-GUIDE-201'] }),
  moduleSixGuidedHealth(221, '10:34:50', 'ws-421'),
  // ws-537: second seed host baseline, a connection retry and the signed mail viewer identity.
  moduleSixGuidedHealth(222, '10:00:12', 'ws-537'),
  moduleSixGuidedProc(223, '10:10:00', 'ws-537', 'acct-684', '5300', null, 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', 'msedge.exe --profile-directory=Default', { signer: 'CN=Microsoft Corporation', relatedEventIds: ['M06-GUIDE-224', 'M06-GUIDE-225'] }),
  moduleSixGuidedNet(224, '10:10:21', 'ws-537', 'acct-684', '5300', null, 'intranet.northstar.example', 'timed_out', { relatedEventIds: ['M06-GUIDE-223', 'M06-GUIDE-225'] }),
  moduleSixGuidedNet(225, '10:10:25', 'ws-537', 'acct-684', '5300', null, 'intranet.northstar.example', 'allowed', { relatedEventIds: ['M06-GUIDE-223', 'M06-GUIDE-224'] }),
  moduleSixGuidedFile(226, '10:18:05', 'ws-537', 'acct-684', '5370', null, 'C:\\Program Files\\Northstar\\MailViewer.exe', '9b41d7', 'CN=Northstar Software', 'signed_binary', { relatedEventIds: ['M06-GUIDE-206'] }),
  moduleSixGuidedEv(227, '10:12:40', 'identity_activity', 'ws-537', 'acct-684', { identity: 'acct-684', identityType: 'user', authentication: 'unlock', action: 'session_unlock', source: 'SyntheticIdentity' }),
  moduleSixGuidedHealth(228, '10:34:52', 'ws-537'),
  // ws-612: signed baseline host with a retry, an approved update task and sensor heartbeats.
  moduleSixGuidedHealth(229, '10:00:08', 'ws-612'),
  moduleSixGuidedFile(230, '10:25:03', 'ws-612', 'acct-712', '6120', null, 'C:\\Program Files\\Nimbus\\Sync\\NimbusSync.exe', 'f05a38', 'CN=Nimbus Software', 'signed_binary', { relatedEventIds: ['M06-GUIDE-211'] }),
  moduleSixGuidedNet(231, '10:25:40', 'ws-612', 'acct-712', '6120', null, 'updates.nimbus.example', 'allowed', { relatedEventIds: ['M06-GUIDE-211', 'M06-GUIDE-212'] }),
  moduleSixGuidedTask(232, '10:24:55', 'ws-612', 'acct-localsys', null, 'NimbusSyncUpdate', '\\Nimbus\\NimbusSyncUpdate', { result: 'approved_maintenance', maintenanceId: 'CHG-6104', relatedEventIds: ['M06-GUIDE-211'] }),
  moduleSixGuidedEv(233, '10:20:10', 'identity_activity', 'ws-612', 'acct-712', { identity: 'acct-712', identityType: 'user', authentication: 'existing_session', action: 'session_refresh', source: 'SyntheticIdentity' }),
  moduleSixGuidedHealth(234, '10:34:51', 'ws-612'),
  // ws-655: neighbor host. Signed inventory scan resembles the seed behavior, a bounded sensor gap, and no benefits_form.ps1.
  moduleSixGuidedHealth(235, '10:00:09', 'ws-655'),
  moduleSixGuidedProc(236, '10:03:00', 'ws-655', 'acct-655', '6550', null, MODULE_SIX_GUIDED_FIREFOX, 'firefox.exe', { signer: 'CN=Mozilla Corporation', relatedEventIds: ['M06-GUIDE-237'] }),
  moduleSixGuidedNet(237, '10:03:12', 'ws-655', 'acct-655', '6550', null, 'intranet.northstar.example', 'allowed', { relatedEventIds: ['M06-GUIDE-236'] }),
  moduleSixGuidedProc(238, '10:08:00', 'ws-655', 'acct-localsys', '6500', null, MODULE_SIX_GUIDED_SVCHOST, 'svchost.exe -k netsvcs -p -s Schedule', { relatedEventIds: ['M06-GUIDE-239'] }),
  moduleSixGuidedTask(239, '10:08:20', 'ws-655', 'acct-localsys', '6500', 'WeeklyInventoryScan', '\\Northstar\\WeeklyInventoryScan', { result: 'approved_maintenance', maintenanceId: 'CHG-6107', relatedEventIds: ['M06-GUIDE-238', 'M06-GUIDE-240'] }),
  moduleSixGuidedProc(240, '10:08:23', 'ws-655', 'acct-localsys', '6544', '6500', MODULE_SIX_GUIDED_PS, 'powershell.exe -NoProfile -ExecutionPolicy Bypass -File "C:\\Program Files\\Northstar\\Inventory\\Scan-Inventory.ps1"', { scriptPath: 'C:\\Program Files\\Northstar\\Inventory\\Scan-Inventory.ps1', relatedEventIds: ['M06-GUIDE-239', 'M06-GUIDE-241'] }),
  moduleSixGuidedFile(241, '10:08:26', 'ws-655', 'acct-localsys', '6544', '6500', 'C:\\Program Files\\Northstar\\Inventory\\Scan-Inventory.ps1', '2d7f64', 'CN=Northstar IT', 'signed_script', { relatedEventIds: ['M06-GUIDE-240'] }),
  moduleSixGuidedHealth(242, '10:20:00', 'ws-655', { action: 'sensor_service_stopped', result: 'stopped_for_agent_upgrade', coverageStatus: 'Gap', maintenanceId: 'CHG-6108', relatedEventIds: ['M06-GUIDE-243'] }),
  moduleSixGuidedHealth(243, '10:26:40', 'ws-655', { action: 'sensor_service_started', result: 'reporting_resumed', coverageStatus: 'Partial', maintenanceId: 'CHG-6108', relatedEventIds: ['M06-GUIDE-242'] }),
  moduleSixGuidedProc(244, '10:29:00', 'ws-655', 'acct-655', '6580', null, 'C:\\Windows\\System32\\notepad.exe', 'notepad.exe'),
  moduleSixGuidedHealth(245, '10:34:53', 'ws-655'),
  // Periodic signed-browser polling (regular interval, signed client) and routine office work.
  moduleSixGuidedNet(246, '10:11:31', 'ws-421', 'acct-602', '4200', null, 'intranet.northstar.example', 'allowed', { relatedEventIds: ['M06-GUIDE-214', 'M06-GUIDE-215'] }),
  moduleSixGuidedNet(247, '10:21:31', 'ws-421', 'acct-602', '4200', null, 'intranet.northstar.example', 'allowed', { relatedEventIds: ['M06-GUIDE-214', 'M06-GUIDE-215'] }),
  moduleSixGuidedProc(248, '10:14:00', 'ws-612', 'acct-712', '6140', null, 'C:\\Program Files\\Microsoft Office\\root\\Office16\\EXCEL.EXE', 'EXCEL.EXE', { signer: 'CN=Microsoft Corporation', relatedEventIds: ['M06-GUIDE-249'] }),
  moduleSixGuidedNet(249, '10:14:20', 'ws-612', 'acct-712', '6140', null, 'files.northstar.example', 'allowed', { relatedEventIds: ['M06-GUIDE-248'] }),
  moduleSixGuidedEv(250, '10:30:00', 'identity_activity', 'ws-537', 'acct-684', { identity: 'acct-684', identityType: 'user', authentication: 'existing_session', action: 'session_refresh', source: 'SyntheticIdentity' }),
  // Sprint 7 density: routine signed scheduled tasks, mid-window heartbeats before the ws-655 gap, signed Office identity on the baseline host.
  moduleSixGuidedHealth(251, '10:17:30', 'ws-421'),
  moduleSixGuidedHealth(252, '10:17:31', 'ws-537'),
  moduleSixGuidedHealth(253, '10:17:32', 'ws-612'),
  moduleSixGuidedHealth(254, '10:17:33', 'ws-655'),
  moduleSixGuidedTask(255, '10:22:00', 'ws-537', 'acct-localsys', null, 'MicrosoftEdgeUpdateTaskMachineUA', '\\MicrosoftEdgeUpdateTaskMachineUA', { relatedEventIds: ['M06-GUIDE-256'] }),
  moduleSixGuidedProc(256, '10:22:03', 'ws-537', 'acct-localsys', '5395', null, 'C:\\Program Files (x86)\\Microsoft\\EdgeUpdate\\MicrosoftEdgeUpdate.exe', 'MicrosoftEdgeUpdate.exe /ua /installsource scheduler', { signer: 'CN=Microsoft Corporation', relatedEventIds: ['M06-GUIDE-255'] }),
  moduleSixGuidedTask(257, '10:28:00', 'ws-421', 'acct-localsys', '4205', 'Microsoft Compatibility Appraiser', '\\Microsoft\\Windows\\Application Experience\\Microsoft Compatibility Appraiser', { relatedEventIds: ['M06-GUIDE-258'] }),
  moduleSixGuidedProc(258, '10:28:03', 'ws-421', 'acct-localsys', '4290', '4205', 'C:\\Windows\\System32\\CompatTelRunner.exe', 'CompatTelRunner.exe -m:appraiser.dll', { signer: 'CN=Microsoft Windows', relatedEventIds: ['M06-GUIDE-257'] }),
  moduleSixGuidedTask(259, '10:12:00', 'ws-655', 'acct-localsys', '6500', 'GoogleUpdateTaskMachineCore', '\\GoogleUpdateTaskMachineCore', { relatedEventIds: ['M06-GUIDE-260'] }),
  moduleSixGuidedProc(260, '10:12:03', 'ws-655', 'acct-localsys', '6560', '6500', 'C:\\Program Files (x86)\\Google\\Update\\GoogleUpdate.exe', 'GoogleUpdate.exe /c', { signer: 'CN=Google LLC', relatedEventIds: ['M06-GUIDE-259'] }),
  moduleSixGuidedFile(261, '10:14:02', 'ws-612', 'acct-712', '6140', null, 'C:\\Program Files\\Microsoft Office\\root\\Office16\\EXCEL.EXE', 'b52e84', 'CN=Microsoft Corporation', 'signed_binary', { relatedEventIds: ['M06-GUIDE-248'] }),
];
const MODULE_SIX_GUIDED_FIXTURE = {
  schemaVersion: 1,
  scenario: {
    id: 'M06-GUIDED-2026-09-27', stateKey: 'm06-guided-hunt-actions-v1', fixedAt: '2026-09-27T10:35:00Z',
    start: '2026-09-27T10:00:00Z', end: '2026-09-27T10:35:00Z',
    seedLead: { id: 'M06-GUIDE-LEAD-001', type: 'cross_device_script_indicator', device: 'ws-421', account: 'acct-602', artifactLabel: 'Seed indicator', artifact: 'Unsigned PowerShell script hash a…', observation: 'An unsigned script and the same unfamiliar destination recur beneath document-viewing processes on two workstations. No alert was raised.' },
    scope: { devices: ['ws-421', 'ws-537', 'ws-612', 'ws-655'], accounts: ['acct-602', 'acct-684', 'acct-712'], timeStart: '2026-09-27T10:00:00Z', timeEnd: '2026-09-27T10:35:00Z', note: 'ws-612 provides a signed software baseline; the two seed workstations have different users and parent processes. ws-655 is a neighboring workstation used for baseline and bounded negative checks.' },
    telemetrySchema: { required: ['id', 'time', 'eventType', 'device', 'host', 'account', 'processId', 'parentProcessId', 'action', 'result', 'source'], eventTypes: ['process_start', 'file_indicator', 'network_connection', 'identity_activity', 'scheduled_task', 'sensor_health'], references: 'Process IDs and related event IDs are scenario-local.' },
    telemetry: [
      { id: 'M06-GUIDE-201', time: '2026-09-27T10:04:02Z', eventType: 'process_start', device: 'ws-421', host: 'ws-421', account: 'acct-602', processId: '4210', parentProcessId: null, image: 'C:\\Program Files\\Northstar\\DocPreview.exe', commandLine: 'DocPreview.exe "C:\\Users\\acct-602\\Downloads\\benefits.pdf"', action: 'document_opened', result: 'success', source: 'SyntheticEndpoint', relatedEventIds: ['M06-GUIDE-202'] },
      { id: 'M06-GUIDE-202', time: '2026-09-27T10:04:08Z', eventType: 'process_start', device: 'ws-421', host: 'ws-421', account: 'acct-602', processId: '4218', parentProcessId: '4210', image: 'C:\\Windows\\System32\\WindowsPowerShell\\v1.0\\powershell.exe', commandLine: 'powershell.exe -NoProfile -File C:\\Users\\acct-602\\Downloads\\benefits_form.ps1', scriptPath: 'C:\\Users\\acct-602\\Downloads\\benefits_form.ps1', action: 'process_start', result: 'success', source: 'SyntheticEndpoint', relatedEventIds: ['M06-GUIDE-201', 'M06-GUIDE-203', 'M06-GUIDE-204'] },
      { id: 'M06-GUIDE-203', time: '2026-09-27T10:04:11Z', eventType: 'file_indicator', device: 'ws-421', host: 'ws-421', account: 'acct-602', processId: '4218', parentProcessId: '4210', path: 'C:\\Users\\acct-602\\Downloads\\benefits_form.ps1', sha256: 'a'.repeat(64), signer: 'Unsigned', action: 'file_observed', result: 'unsigned_low_prevalence_script', source: 'SyntheticFileTelemetry', relatedEventIds: ['M06-GUIDE-202', 'M06-GUIDE-204'] },
      { id: 'M06-GUIDE-204', time: '2026-09-27T10:04:16Z', eventType: 'network_connection', device: 'ws-421', host: 'ws-421', account: 'acct-602', processId: '4218', parentProcessId: '4210', destination: '192.0.2.145', destinationPort: 443, protocol: 'tcp', action: 'outbound_connection', result: 'allowed', source: 'SyntheticNetwork', relatedEventIds: ['M06-GUIDE-202', 'M06-GUIDE-203', 'M06-GUIDE-205'] },
      { id: 'M06-GUIDE-205', time: '2026-09-27T10:05:01Z', eventType: 'identity_activity', device: 'ws-421', host: 'ws-421', account: 'acct-602', identity: 'acct-602', identityType: 'user', authentication: 'existing_session', action: 'session_refresh', result: 'success', source: 'SyntheticIdentity', relatedEventIds: ['M06-GUIDE-204'] },
      { id: 'M06-GUIDE-206', time: '2026-09-27T10:18:02Z', eventType: 'process_start', device: 'ws-537', host: 'ws-537', account: 'acct-684', processId: '5370', parentProcessId: null, image: 'C:\\Program Files\\Northstar\\MailViewer.exe', commandLine: 'MailViewer.exe /open benefits.pdf', action: 'document_opened', result: 'success', source: 'SyntheticEndpoint', relatedEventIds: ['M06-GUIDE-207'] },
      { id: 'M06-GUIDE-207', time: '2026-09-27T10:18:10Z', eventType: 'process_start', device: 'ws-537', host: 'ws-537', account: 'acct-684', processId: '5378', parentProcessId: '5370', image: 'C:\\Windows\\System32\\WindowsPowerShell\\v1.0\\powershell.exe', commandLine: 'powershell.exe -NoProfile -File C:\\Users\\acct-684\\Downloads\\benefits_form.ps1', scriptPath: 'C:\\Users\\acct-684\\Downloads\\benefits_form.ps1', action: 'process_start', result: 'success', source: 'SyntheticEndpoint', relatedEventIds: ['M06-GUIDE-206', 'M06-GUIDE-208', 'M06-GUIDE-209'] },
      { id: 'M06-GUIDE-208', time: '2026-09-27T10:18:13Z', eventType: 'file_indicator', device: 'ws-537', host: 'ws-537', account: 'acct-684', processId: '5378', parentProcessId: '5370', path: 'C:\\Users\\acct-684\\Downloads\\benefits_form.ps1', sha256: 'a'.repeat(64), signer: 'Unsigned', action: 'file_observed', result: 'unsigned_low_prevalence_script', source: 'SyntheticFileTelemetry', relatedEventIds: ['M06-GUIDE-207', 'M06-GUIDE-209'] },
      { id: 'M06-GUIDE-209', time: '2026-09-27T10:18:19Z', eventType: 'network_connection', device: 'ws-537', host: 'ws-537', account: 'acct-684', processId: '5378', parentProcessId: '5370', destination: '192.0.2.145', destinationPort: 443, protocol: 'tcp', action: 'outbound_connection', result: 'allowed', source: 'SyntheticNetwork', relatedEventIds: ['M06-GUIDE-207', 'M06-GUIDE-208', 'M06-GUIDE-210'] },
      { id: 'M06-GUIDE-210', time: '2026-09-27T10:19:02Z', eventType: 'identity_activity', device: 'ws-537', host: 'ws-537', account: 'acct-684', identity: 'acct-684', identityType: 'user', authentication: 'existing_session', action: 'session_refresh', result: 'success', source: 'SyntheticIdentity', relatedEventIds: ['M06-GUIDE-209'] },
      { id: 'M06-GUIDE-211', time: '2026-09-27T10:25:00Z', eventType: 'process_start', device: 'ws-612', host: 'ws-612', account: 'acct-712', processId: '6120', parentProcessId: null, image: 'C:\\Program Files\\Nimbus\\Sync\\NimbusSync.exe', commandLine: 'NimbusSync.exe /update /silent', signer: 'CN=Nimbus Software', action: 'approved_update_check', result: 'signed_binary', source: 'SyntheticEndpoint', relatedEventIds: ['M06-GUIDE-212'] },
      { id: 'M06-GUIDE-212', time: '2026-09-27T10:25:12Z', eventType: 'network_connection', device: 'ws-612', host: 'ws-612', account: 'acct-712', processId: '6120', parentProcessId: null, destination: 'updates.nimbus.example', destinationPort: 443, protocol: 'tcp', action: 'outbound_connection', result: 'approved_service', source: 'SyntheticNetwork', relatedEventIds: ['M06-GUIDE-211'] },
      ...MODULE_SIX_GUIDED_BACKGROUND,
    ],
    fixtureNotes: {
      eventPurposes: {
        'M06-GUIDE-251..261': 'Sprint 7 density: mid-window heartbeats before the ws-655 gap (coverage), routine signed scheduled tasks and children on ws-421/ws-537/ws-655 (background and scope check: ws-655 has other task activity so the bounded no-match stays meaningful), signed Office binary identity on the baseline host.',
      },
    },
    expectedTruth: {
      benignBackground: [
        { device: 'ws-421', eventIds: ['M06-GUIDE-214', 'M06-GUIDE-215', 'M06-GUIDE-216', 'M06-GUIDE-217', 'M06-GUIDE-218', 'M06-GUIDE-219', 'M06-GUIDE-220', 'M06-GUIDE-246', 'M06-GUIDE-247', 'M06-GUIDE-251', 'M06-GUIDE-257', 'M06-GUIDE-258'] },
        { device: 'ws-537', eventIds: ['M06-GUIDE-223', 'M06-GUIDE-224', 'M06-GUIDE-225', 'M06-GUIDE-226', 'M06-GUIDE-227', 'M06-GUIDE-250', 'M06-GUIDE-252', 'M06-GUIDE-255', 'M06-GUIDE-256'] },
        { device: 'ws-612', eventIds: ['M06-GUIDE-230', 'M06-GUIDE-231', 'M06-GUIDE-232', 'M06-GUIDE-233', 'M06-GUIDE-248', 'M06-GUIDE-249', 'M06-GUIDE-253', 'M06-GUIDE-261'] },
        { device: 'ws-655', eventIds: ['M06-GUIDE-236', 'M06-GUIDE-237', 'M06-GUIDE-238', 'M06-GUIDE-239', 'M06-GUIDE-240', 'M06-GUIDE-241', 'M06-GUIDE-244', 'M06-GUIDE-254', 'M06-GUIDE-259', 'M06-GUIDE-260'] },
      ],
      coverageGaps: [
        { device: 'ws-655', windowStart: '2026-09-27T10:20:00Z', windowEnd: '2026-09-27T10:26:40Z', eventIds: ['M06-GUIDE-242', 'M06-GUIDE-243'], note: 'Planned sensor upgrade under CHG-6108: no endpoint telemetry exists for ws-655 in this interval.' },
        { device: 'all', coverageEventIds: ['M06-GUIDE-213', 'M06-GUIDE-221', 'M06-GUIDE-222', 'M06-GUIDE-228', 'M06-GUIDE-229', 'M06-GUIDE-234', 'M06-GUIDE-235', 'M06-GUIDE-245'], note: 'Start and end heartbeats record Full coverage for the four workstations (ws-655 outside its gap).' },
      ],
      negativeEvidence: {
        statement: 'No benefits_form.ps1 execution or connection to 192.0.2.145 is recorded on ws-655 between 10:00:00Z and 10:35:00Z, except that ws-655 has no telemetry from 10:20:00Z to 10:26:40Z. The finding is bounded to this device, these sources and the covered time.',
        device: 'ws-655', result: 'no_match', coverageEventIds: ['M06-GUIDE-235', 'M06-GUIDE-242', 'M06-GUIDE-243', 'M06-GUIDE-245'],
      },
      hypothesis: 'The same unsigned PowerShell script hash and unfamiliar destination recur on ws-421 and ws-537 beneath different document viewers. The evidence supports a bounded cross-device execution pattern but does not establish payload transfer, web-protocol use, or enterprise-wide scope.',
      supportedTechniques: [{ id: 'T1059.001', name: 'PowerShell', evidenceEventIds: ['M06-GUIDE-202', 'M06-GUIDE-207'], rationale: 'Process telemetry records PowerShell running the same unsigned low-prevalence script on two endpoints.' }],
      unsupportedTechniques: [
        { id: 'T1105', name: 'Ingress Tool Transfer', evidenceEventIds: ['M06-GUIDE-202', 'M06-GUIDE-204', 'M06-GUIDE-207', 'M06-GUIDE-209'], missingEvidence: ['No downloaded-file event or transfer command is recorded.'], contradictoryEvidence: [], rationale: 'A subsequent outbound connection does not prove that a tool was transferred onto either host.' },
        { id: 'T1071.001', name: 'Web Protocols', evidenceEventIds: ['M06-GUIDE-204', 'M06-GUIDE-209'], missingEvidence: ['The records show TCP port 443 but no HTTP(S) application-layer evidence.'], contradictoryEvidence: [], rationale: 'Port 443 alone does not establish web protocol or command-and-control use.' },
      ],
    },
  },
};
const MODULE_SIX_GUIDED_DEVICES = [
  { id: 'ws-421', hostname: 'ws-421', platform: 'Windows 11', role: 'User workstation', owner: 'acct-602', zone: 'CORP-USER', status: 'Online' },
  { id: 'ws-537', hostname: 'ws-537', platform: 'Windows 11', role: 'User workstation', owner: 'acct-684', zone: 'CORP-USER', status: 'Online' },
  { id: 'ws-612', hostname: 'ws-612', platform: 'Windows 11', role: 'User workstation', owner: 'acct-712', zone: 'CORP-USER', status: 'Online' },
  { id: 'ws-655', hostname: 'ws-655', platform: 'Windows 11', role: 'User workstation', owner: 'acct-655', zone: 'CORP-USER', status: 'Online' },
];
const MODULE_SIX_GUIDED_HUNT_SOURCES = { process_start: 'DeviceProcessEvents', file_indicator: 'DeviceFileEvents', network_connection: 'DeviceNetworkEvents', identity_activity: 'IdentityEvents', scheduled_task: 'DeviceTaskEvents', sensor_health: 'DeviceSensorHealth' };
const MODULE_SIX_GUIDED_CONSOLE_DATA = (() => {
  const s = MODULE_SIX_GUIDED_FIXTURE.scenario;
  const events = s.telemetry.map((event) => m03eRow(MODULE_SIX_GUIDED_HUNT_SOURCES[event.eventType], event.id, event.time.slice(0, 10), event.time.slice(11, 19), {
    EventType: event.eventType, EndpointEventType: event.eventType === 'file_indicator' ? 'file_hash' : event.eventType,
    Account: event.account, Host: event.host, DeviceId: event.device, ProcessId: event.processId || '', ParentProcessId: event.parentProcessId || '',
    Image: event.image || '', CommandLine: event.commandLine || '', ScriptPath: event.scriptPath || '', FilePath: event.path || event.scriptPath || '',
    Sha256: event.sha256 || '', Signer: event.signer || '', DestinationIp: /^[\d.]+$/.test(event.destination || '') ? event.destination : '',
    Domain: /^[\d.]+$/.test(event.destination || '') ? '' : (event.destination || ''), DestinationPort: event.destinationPort || '',
    Action: event.action, Result: event.result, RelatedEventIds: event.relatedEventIds || [], Detail: event.commandLine || event.path || event.destination || event.taskName || event.action,
    ...(event.taskName ? { TaskName: event.taskName, TaskPath: event.taskPath || '', MaintenanceId: event.maintenanceId || '' } : {}),
    ...(event.coverageStatus ? { CoverageStatus: event.coverageStatus } : {}),
  }));
  const person = (account, name) => ({ Account: account, DisplayName: name, Type: 'User', Department: 'Operations', Owner: '—', Privileged: 'No', UsualSourceIp: '—', Notes: '' });
  return { ...m03eBuildDataset({ caseId: 'CASE-066411', day: s.end.slice(0, 10), events,
    identities: [person('acct-602', 'Analyst Seed User'), person('acct-684', 'Comparison User'), person('acct-712', 'Nimbus Service User'), person('acct-655', 'Neighbor User'), { Account: 'acct-localsys', DisplayName: 'Local system', Type: 'Service', Department: 'IT Operations', Owner: 'Endpoint platform', Privileged: 'Yes', UsualSourceIp: '—', Notes: 'Scheduler and sensor context' }],
    ips: [{ SourceIp: '192.0.2.145', Type: 'External', Country: '—', Asn: 'Unclassified test network', FirstSeen: '2026-09-27 10:04', Reputation: 'No reputation data' }],
    watchlists: {
      ApprovedSoftware: { title: 'Approved software inventory', rows: [{ Product: 'NimbusSync', Publisher: 'CN=Nimbus Software', Path: 'C:\\Program Files\\Nimbus\\Sync\\NimbusSync.exe', Deployment: 'Managed workstations', Status: 'Approved' }] },
      ChangeTickets: { title: 'Approved change tickets', rows: [
        { ChangeId: 'CHG-6104', Summary: 'NimbusSync update window', Host: 'ws-612', Window: '2026-09-27 10:00–11:00', Status: 'Approved' },
        { ChangeId: 'CHG-6107', Summary: 'Weekly inventory scan script', Host: 'ws-655', Window: '2026-09-27 10:00–11:00', Status: 'Approved' },
        { ChangeId: 'CHG-6108', Summary: 'Endpoint sensor agent upgrade', Host: 'ws-655', Window: '2026-09-27 10:15–10:30', Status: 'Approved' },
      ] },
    },
    alerts: [{ id: 'ALT-6411', time: '2026-09-27T10:04:16Z', severity: 'Medium', title: 'Repeated script indicator across endpoints', entities: ['ws-421', 'ws-537', 'acct-602', 'acct-684'], rule: 'Unfamiliar destination correlated with unsigned script execution', query: 'DeviceNetworkEvents\n| where DestinationIp == "192.0.2.145"' },
      { id: 'ALT-6412', time: '2026-09-27T10:08:23Z', severity: 'Medium', title: 'Scheduled task launched PowerShell with execution-policy bypass on ws-655', entities: ['ws-655', 'acct-localsys'], rule: 'Scheduled task child process is powershell.exe with -ExecutionPolicy Bypass', query: 'DeviceProcessEvents\n| where DeviceId == "ws-655"' },
      { id: 'ALT-6413', time: '2026-09-27T10:20:05Z', severity: 'Low', title: 'Endpoint sensor service stopped on ws-655', entities: ['ws-655'], rule: 'Sensor service stopped outside a heartbeat interval', query: 'DeviceSensorHealth\n| where DeviceId == "ws-655"' },
      { id: 'ALT-6414', time: '2026-09-27T10:24:55Z', severity: 'Low', title: 'Scheduled updater task on ws-612', entities: ['ws-612', 'acct-712'], rule: 'Scheduled task started a vendor updater', query: 'DeviceTaskEvents\n| where DeviceId == "ws-612"' }],
  }), now: s.end };
})();
const MODULE_SIX_GUIDED_M04_FIXTURE = SocConsoleTools.m04Fixture({ id: MODULE_SIX_GUIDED_FIXTURE.scenario.id, caseId: 'CASE-066411', end: MODULE_SIX_GUIDED_FIXTURE.scenario.end, data: MODULE_SIX_GUIDED_CONSOLE_DATA });
const MODULE_SIX_GUIDED_M05_FIXTURE = SocConsoleTools.m05Fixture({ id: MODULE_SIX_GUIDED_FIXTURE.scenario.id, stateKey: 'm06-guided-endpoint-tools-v1', devices: MODULE_SIX_GUIDED_DEVICES, data: MODULE_SIX_GUIDED_CONSOLE_DATA });
let moduleSixGuidedState = null;
let moduleSixGuidedUser = null;
function moduleSixGuidedLoad(user) {
  moduleSixGuidedUser = user;
  const defaults = { console: {}, tools: {}, caseRecord: { caseId: 'CASE-066411', scenarioId: MODULE_SIX_GUIDED_FIXTURE.scenario.id, status: 'New', severity: '', affectedUser: '', affectedDevice: '', disposition: '', escalation: '', escalateTo: '', notes: '', findings: {}, submitted: false, actionHistory: [] }, guideOpen: true };
  moduleSixGuidedState = LabRuntime.loadCaseState(MODULE_SIX_GUIDED_LAB_ID, 'soc-06', user, defaults);
  moduleSixGuidedState.caseRecord = { ...defaults.caseRecord, ...(moduleSixGuidedState.caseRecord || {}) };
  if (moduleSixGuidedState.guideStep == null) moduleSixGuidedState.guideStep = 0;
  moduleSixGuidedState.tools ||= {};
  moduleSixGuidedState.tools.m04 = SocM04AssessmentState.normalize({ assessment: moduleSixGuidedState.tools.m04 }, MODULE_SIX_GUIDED_M04_FIXTURE).assessment;
  moduleSixGuidedState.tools.m05 = SocM05AssessmentState.normalize(moduleSixGuidedState.tools.m05, MODULE_SIX_GUIDED_M05_FIXTURE);
  if (moduleSixGuidedState.legacyComplete == null) moduleSixGuidedState.legacyComplete = moduleSixGuidedChecks().every((check) => check[2]);
}
function moduleSixGuidedSave() { if (moduleSixGuidedUser && moduleSixGuidedState) LabRuntime.saveCaseState(MODULE_SIX_GUIDED_LAB_ID, 'soc-06', moduleSixGuidedUser, moduleSixGuidedState); }
function moduleSixGuidedM04Tools() { return moduleSixGuidedState.tools.m04; }
function moduleSixGuidedM06Load() { return SocM06AssessmentState.load(moduleSixGuidedUser, MODULE_SIX_GUIDED_FIXTURE); }
function moduleSixGuidedM06Store(state) { SocM06AssessmentState.save(moduleSixGuidedUser, state, MODULE_SIX_GUIDED_FIXTURE); moduleSixGuidedSave(); }
function moduleSixGuidedChecks() {
  const state = moduleSixGuidedM06Load();
  const deviceByEvent = new Map(MODULE_SIX_GUIDED_FIXTURE.scenario.telemetry.map((event) => [event.id, event.device]));
  const bookmarkedDevices = new Set((state.bookmarks || []).map((id) => deviceByEvent.get(id)).filter(Boolean));
  return [
    ['hypothesis', 'Save a testable hypothesis tied to this lead.', (state.hypotheses || []).some((item) => item.seedLeadId === MODULE_SIX_GUIDED_FIXTURE.scenario.seedLead.id)],
    ['hunt', 'Search the scoped records and bookmark the recurring evidence.', (state.queryHistory || []).length >= 2 && bookmarkedDevices.size >= 2],
    ['conclusion', 'Record the supported ATT&CK mapping, conclusion, and case handoff.', (state.mappings || []).length > 0 && (state.conclusions || []).length > 0 && Boolean(moduleSixGuidedState.caseRecord.notes?.trim())],
  ];
}
// Hunt actions count as progress too, not only ticket edits.
function moduleSixGuidedStatusText() {
  if (moduleSixGuidedState.caseRecord.submitted || moduleSixGuidedState.legacyComplete) return 'Complete';
  const hunt = moduleSixGuidedM06Load();
  const started = moduleSixGuidedState.caseRecord.actionHistory.length || (hunt.hypotheses || []).length || (hunt.queryHistory || []).length || (hunt.bookmarks || []).length;
  return started ? 'In progress' : 'Not started';
}
function moduleSixGuidedCaseSpec() {
  return { caseId: 'CASE-066411', ticketType: 'Threat hunt findings · Detection Engineering', userOptions: [{ id: 'acct-602', text: 'acct-602' }, { id: 'acct-684', text: 'acct-684' }, { id: 'acct-712', text: 'acct-712' }], deviceOptions: MODULE_SIX_GUIDED_DEVICES.map((device) => ({ id: device.id, text: `${device.hostname} · ${device.role}` })), departmentOptions: [{ id: 'detection-engineering', text: 'Detection Engineering' }, { id: 'tier2-soc', text: 'Tier 2 SOC' }, { id: 'identity-response', text: 'Identity Response' }], formId: 'm06-guided-case', saveAttr: 'data-m06-guided-save-case', submitAttr: 'data-m06-guided-submit-case', panelId: 'm06-guided-case-panel', notesPlaceholder: 'State the repeated behavior, two-device scope, evidence limit, and recommended detection or response follow-up.' };
}
// Instant Practice It score: each hunt competency counts equally.
function moduleSixGuidedScoreItems() {
  const state = moduleSixGuidedM06Load();
  const cr = moduleSixGuidedState.caseRecord;
  const deviceByEvent = new Map(MODULE_SIX_GUIDED_FIXTURE.scenario.telemetry.map((event) => [event.id, event.device]));
  const bookmarkedDevices = new Set((state.bookmarks || []).map((id) => deviceByEvent.get(id)).filter(Boolean));
  return [
    ['Saved a testable hypothesis tied to the lead', (state.hypotheses || []).some((item) => item.seedLeadId === MODULE_SIX_GUIDED_FIXTURE.scenario.seedLead.id)],
    ['Ran at least two scoped searches', (state.queryHistory || []).length >= 2],
    ['Bookmarked the recurring evidence on two devices', bookmarkedDevices.size >= 2],
    ['Mapped the behavior to ATT&CK', (state.mappings || []).length > 0],
    ['Recorded a hunt conclusion', (state.conclusions || []).length > 0],
    ['Scoped the ticket to a hunted user and device', ['acct-602', 'acct-684'].includes(cr.affectedUser) && ['ws-421', 'ws-537'].includes(cr.affectedDevice)],
  ];
}
function moduleSixGuidedSubmit() {
  const cr = moduleSixGuidedState.caseRecord;
  if (cr.submitted) return;
  const at = new Date().toISOString();
  if (caseRecordMissing(cr, moduleSixGuidedCaseSpec()).length) {
    cr.showMissing = true;
  } else {
    const result = practiceResult(moduleSixGuidedScoreItems());
    cr.showMissing = false;
    cr.practiceResult = result;
    cr.actionHistory.push({ action: `Practice scored ${result.score}% (${result.passed ? 'pass' : 'not passed'})`, at });
    if (result.passed) {
      cr.submitted = true;
      cr.submittedAt = at;
      moduleSixGuidedState.guideCollapsed = true;
    }
  }
  moduleSixGuidedSave();
  moduleSixRenderGuidedLab();
  requestAnimationFrame(() => document.getElementById('m06-guided-case-panel')?.focus());
}
function moduleSixGuidedSteps() {
  return [
    { title: 'Read the ITSM ticket', body: 'Open the ITSM tab and review the fields this investigation needs you to resolve.', lookFor: 'The affected user and device, severity, disposition, escalation, findings, and work notes.', lab: 'Ticket fields: scope and handoff', tab: 'case', target: '.m01-ticket-case' },
    { title: 'Start from the lead', body: 'Treat the alert or seed observation as a lead to test, not a verdict.', lookFor: 'What the initial signal establishes and what it leaves open.', lab: 'Ticket field: Findings', tab: 'hunting', target: '.m06-seed-review' },
    { title: 'Correlate the records', body: 'Follow the related records across the console and compare the suspicious activity with its baseline.', lookFor: 'Which source identifies the activity and which records corroborate timing, scope, or context.', lab: 'Ticket fields: Affected User, Affected Device, Findings', tab: 'timeline', target: '.m03e-timeline' },
    { title: 'Separate source from contributing evidence', body: 'A correlated record can strengthen the timeline even when it is not the originating source.', lookFor: 'Whether each record shows where activity began or only confirms that it happened.', lab: 'Ticket field: Findings', tab: 'sources', target: '[data-m03e-select="m06-guided:source:DeviceProcessEvents"]' },
    { title: 'Map only demonstrated behavior', body: 'In ATT&CK, choose a technique only when the observed behavior matches it, then cite the record that shows that behavior. For this case, M06-GUIDE-202 and M06-GUIDE-203 show PowerShell running an unsigned script, supporting a PowerShell execution mapping. M06-GUIDE-204 shows an allowed connection on port 443, but no transferred tool or payload; do not claim tool transfer from that connection alone. Record that claim as unsupported and explain the evidence limit.', lookFor: 'A supported technique linked to the process/file records, and an unsupported technique linked to the connection record with a rationale explaining what is missing.', lab: 'ATT&CK mappings: status, evidence, and rationale', tab: 'attack', target: '[data-m06-mapping-panel]' },
    { title: 'Scope and decide', body: 'Choose a severity, disposition, and escalation that match the evidence and confirmed scope.', lookFor: 'The difference between confirmed impact and unresolved questions.', lab: 'Ticket fields: Severity, Disposition, Escalation, Department', tab: 'case', target: '.m01-ticket-grid' },
    { title: 'Write the handoff and submit', body: 'Summarize the evidence, scope, uncertainty, and next action in work notes, then submit the ITSM ticket.', lookFor: 'A concise record another analyst can act on.', lab: 'Ticket field: Work Notes · Submit completes this Guided Lab', tab: 'case', target: '.m01-ticket-notes' },
  ];
}
function moduleSixGuidedDebrief() {
  const cr = moduleSixGuidedState.caseRecord;
  const fields = [['Affected User', cr.affectedUser], ['Affected Device', cr.affectedDevice], ['Severity', cr.severity], ['Disposition', cr.disposition], ['Escalation', cr.escalation], ['Department', cr.escalateTo], ['Findings', Object.keys(cr.findings || {}).length], ['Work Notes', cr.notes]].map(([name, value]) => ({ name, status: !value ? 'missed' : name === 'Findings' || name === 'Affected Device' ? 'contributing' : 'captured', note: !value ? 'Not recorded in the submitted ticket.' : name === 'Findings' || name === 'Affected Device' ? 'Contributes context to the case timeline.' : 'Recorded in the submitted ticket.' }));
  return guidedLabDebrief({ story: 'The hunt supports repeated script behavior across two devices through matching process and file evidence. The shared destination contributes to correlation, while port 443 alone does not establish protocol or payload transfer; preserve that limit in the handoff.', fields, handoff: 'Include the primary evidence, corroborating records, confirmed scope, unresolved questions, and a proportionate next action.' });
}
function moduleSixGuidedGuide() {
  const item = moduleSixGuidedSteps()[Math.min(moduleSixGuidedState.guideStep, moduleSixGuidedSteps().length - 1)] || {};
  const consoleState = m03eState('m06-guided');
  const tabLabel = item.tab === 'case' ? 'ITSM Ticket' : item.tab || '';
  const moveTab = !moduleSixGuidedState.caseRecord.submitted && item.tab && consoleState.tab !== item.tab;
  return `${guidedLabGuide('m06g', moduleSixGuidedSteps(), { step: moduleSixGuidedState.guideStep, docked: moduleSixGuidedState.caseRecord.submitted ? moduleSixGuidedState.guideCollapsed !== false : (moduleSixGuidedState.guideCollapsed === true || moduleSixGuidedState.guideOpen === false), prefix: 'm06g', submitted: moduleSixGuidedState.caseRecord.submitted, debriefHtml: moduleSixGuidedDebrief() })}
    ${moveTab || moduleSixGuidedState.caseRecord.submitted ? `<div class="m03e-guide-controls" role="status">${moveTab ? `<button type="button" class="m03e-guide-go" data-m06g-guide-tab="${esc(item.tab)}">Go to ${esc(tabLabel)}</button>` : ''}${moduleSixGuidedState.caseRecord.submitted ? '<span>Ticket submitted — practice complete</span>' : ''}</div>` : ''}`;
}
function moduleSixGuidedRestart() {
  const cr = moduleSixGuidedState.caseRecord;
  moduleSixGuidedState.caseRecord = { ...cr, status: 'New', affectedUser: '', affectedDevice: '', severity: '', disposition: '', escalation: '', escalateTo: '', findings: {}, notes: '', submitted: false, submittedAt: '', practiceResult: null, showMissing: false, actionHistory: [] };
  moduleSixGuidedState.guideStep = 0;
  moduleSixGuidedState.guideCollapsed = false;
  moduleSixGuidedState.guideOpen = true;
  moduleSixGuidedSave();
  moduleSixRenderGuidedLab();
}
function moduleSixPositionGuidedGuide(root, host) {
  const tip = root?.querySelector('#m06g-learn-tip');
  const workspace = host?.querySelector('.m03e-workspace');
  if (!tip || !workspace) return;
  if (moduleSixGuidedState.caseRecord.submitted || moduleSixGuidedState.guideCollapsed === true || moduleSixGuidedState.guideOpen === false) {
    host.querySelector('header')?.append(tip);
    consoleGuidePosition(tip, workspace, null);
  } else {
    workspace.prepend(tip);
    consoleGuidePosition(tip, workspace, null);
  }
}
M03E_AFTER_RENDER['m06-guided'] = function () {
  const root = document.getElementById('m06-guided-lab-dynamic');
  const host = document.getElementById('m03e-console-m06-guided');
  if (!root || !host) return;
  if (!root.querySelector('#m06g-learn-tip')) {
    const tpl = document.createElement('template');
    tpl.innerHTML = moduleSixGuidedGuide();
    const fresh = tpl.content.querySelector('#m06g-learn-tip');
    if (fresh) root.prepend(fresh);
  }
  moduleSixPositionGuidedGuide(root, host);
};

const MODULE_SIX_GUIDED_CONSOLE = SocConsoleTools.mount('m06-guided', {
  data: MODULE_SIX_GUIDED_CONSOLE_DATA, stateRoot: () => moduleSixGuidedState, save: moduleSixGuidedSave,
  title: 'SIEM & THREAT HUNTING · PRACTICE', ariaLabel: 'Module 06 guided hunt console', idPrefix: 'guided-m06',
  sourceMappings: {
    DeviceProcessEvents: { native: 'EDR process telemetry (JSON)', fields: [['timestamp', 'TimeGenerated'], ['device', 'DeviceId'], ['hostname', 'Host'], ['account', 'Account'], ['pid', 'ProcessId'], ['ppid', 'ParentProcessId'], ['image', 'Image'], ['command_line', 'CommandLine']] },
    DeviceFileEvents: { native: 'EDR file telemetry (JSON)', fields: [['timestamp', 'TimeGenerated'], ['device', 'DeviceId'], ['path', 'FilePath'], ['sha256', 'Sha256'], ['signer', 'Signer'], ['result', 'Result']] },
    DeviceNetworkEvents: { native: 'Host network connections (JSON)', fields: [['timestamp', 'TimeGenerated'], ['device', 'DeviceId'], ['pid', 'ProcessId'], ['destination', 'DestinationIp'], ['destination_host', 'Domain'], ['port', 'DestinationPort'], ['result', 'Result']] },
    IdentityEvents: { native: 'Identity session context (JSON)', fields: [['timestamp', 'TimeGenerated'], ['device', 'DeviceId'], ['identity', 'Account'], ['action', 'Action'], ['result', 'Result']] },
  },
  packs: [
    { id: 'm04', ctx: { assessment: moduleSixGuidedM04Tools, fixture: MODULE_SIX_GUIDED_M04_FIXTURE, save: moduleSixGuidedSave, rerender: () => moduleSixRenderGuidedLab(), console: () => m03eState('m06-guided') } },
    { id: 'm05', ctx: { fixture: MODULE_SIX_GUIDED_M05_FIXTURE, ...SocConsoleTools.embedded(() => moduleSixGuidedState, 'm05', SocM05AssessmentState.normalize, MODULE_SIX_GUIDED_M05_FIXTURE, moduleSixGuidedSave), save: moduleSixGuidedSave, rerender: () => moduleSixRenderGuidedLab(), console: () => m03eState('m06-guided') } },
    { id: 'm06', ctx: { fixture: MODULE_SIX_GUIDED_FIXTURE, load: moduleSixGuidedM06Load, store: moduleSixGuidedM06Store, save: moduleSixGuidedSave, rerender: () => moduleSixRenderGuidedLab(), console: () => m03eState('m06-guided') } },
  ],
    caseView: () => { const cr = moduleSixGuidedState.caseRecord; const html = caseRecordPane(cr, { ...moduleSixGuidedCaseSpec(), practiceSubmitted: true, practiceScored: true, practiceResult: cr.practiceResult, showMissing: cr.showMissing === true }); return cr.submitted ? html + '<button type="button" class="m01-reset" data-m06-guided-restart>Restart Guided Lab</button>' : html; },
});

function moduleSixCaseTicket() {
  const lab = moduleSixState.independentLab;
  const cr = lab.caseRecord;
  const spec = moduleSixBackdoorCaseSpec();
  return `${caseRecordPane(cr, {
    ...spec,
    missing: caseRecordMissing(cr, spec),
    formId: 'm06-independent-form',
    saveAttr: 'data-m06-independent-save-case',
    submitAttr: 'data-m06-independent-submit-case',
    panelId: 'm06-independent-case-panel',
    showMissing: moduleSixIndependentProveItShowMissing,
    redoRequested: moduleSixIndependentRedoRequested(),
    redoHtml: moduleSixIndependentRedoFeedback(),
    reviewStatus: moduleSixIndependentReviewStatus(),
    beforeSubmitNote: "Check your answers first. Once you submit, you can't change the ticket until your instructor reviews it.",
    lockedMessage: 'Module 7 stays locked until your instructor approves the submission.',
  })}`;
}

function moduleSixAssessmentLabPanel() {
  return `<div class="m03e-panel" id="m06-prove-panel">
    <div class="m03e-brief"><p class="m03e-label">${caseRecordBriefLabel(moduleSixBackdoorCaseSpec(), 'HUNT · NO ALERT')}</p><p>There is no alert — only a lead: a weekly scheduled task named <code>UpdateHealth</code> on <code>ws-318</code> runs a script from a user-writable folder. Your lead’s request: <em>“Find out whether this is something, and prove only what the evidence shows.”</em> Write a testable hypothesis, choose a bounded time and entity scope, search and pivot through related activity, bookmark the minimum evidence chain, decide whether the hypothesis is supported, map only demonstrated behavior to ATT&amp;CK, propose a detection improvement, and complete the ITSM ticket with your limits and next steps.</p></div>
    <div class="m03e-console-host" id="m03e-console-m06">${moduleThreeConsoleHtml('m06')}</div>
  </div>`;
}

function moduleSixRenderAssessment() {
  const root = document.getElementById('m06-assessment-lab-dynamic');
  if (!root) return;
  root.innerHTML = moduleSixAssessmentLabPanel();
  m03eAttachEditor('m06');
}

// Snapshot of what the student built in the Prove It hunt console, saved with
// the attempt so the instructor sheet can show it (hypothesis text, searches,
// pivots, evidence set, ATT&CK mappings, handoff, conclusion). Read-only copy
// of the saved hunt state; nothing here feeds the score.
function moduleSixAssessmentWork(state) {
  const copy = (value) => JSON.parse(JSON.stringify(value ?? null));
  const list = (value) => (Array.isArray(value) ? value : []);
  const techniques = typeof SocM06AssessmentRelatedSearch !== 'undefined' ? SocM06AssessmentRelatedSearch.TECHNIQUES : {};
  return {
    hypotheses: copy(list(state.hypotheses).map((item) => ({ text: item.text, rationale: item.rationale, confidence: item.confidence, relatedEventIds: item.relatedEventIds }))),
    queryHistory: copy(list(state.queryHistory).map((item) => ({ entityType: item.entityType, entityValue: item.entityValue, startTime: item.startTime, endTime: item.endTime, query: item.query, resultEventIds: item.resultEventIds }))),
    savedQueries: copy(list(state.savedQueries)),
    savedQueryRuns: copy(list(state.savedQueryRuns).map((item) => ({ savedQueryId: item.savedQueryId, name: item.name, query: item.query, resultEventIds: item.resultEventIds }))),
    pivots: copy(list(state.pivots).map((item) => ({ fromEventId: item.fromEventId, toEventId: item.toEventId }))),
    bookmarks: copy(list(state.bookmarks)),
    collections: copy(list(state.collections)),
    mappings: copy(list(state.mappings).map((item) => ({ tacticId: item.tacticId, techniqueId: item.techniqueId, techniqueName: techniques[item.techniqueId]?.name || '', status: item.status, confidence: item.confidence, eventIds: item.eventIds, rationale: item.rationale }))),
    // statusHistory (added 2026-10-17): each "Update status" with the student's Analyst note.
    handoffs: copy(list(state.handoffs).map((item) => ({ id: item.id, destination: item.destination, eventIds: item.eventIds, rationale: item.rationale, recommendation: item.recommendation, status: item.status,
      statusHistory: list(item.statusHistory).map((entry) => ({ fromStatus: entry.fromStatus, status: entry.status, timestamp: entry.timestamp, note: entry.note || '' })) }))),
    conclusions: copy(list(state.conclusions).map((item) => ({ text: item.text, eventIds: item.eventIds, disposition: item.disposition }))),
  };
}

function moduleSixExactSelection(selected, expected, points) {
  const chosen = new Set(selected);
  const correct = expected.filter((item) => chosen.has(item)).length;
  const extras = selected.filter((item) => !expected.includes(item)).length;
  return Math.max(0, Math.round((correct / expected.length) * points) - (extras * Math.ceil(points / expected.length)));
}

function moduleSixAllRows() {
  return [...MODULE_SIX_ENDPOINT_ROWS, ...MODULE_SIX_SIGNIN_ROWS];
}

function moduleSixRowById(id) {
  return moduleSixAllRows().find((row) => row.id === id);
}

function moduleSixAdditionalLabs() {
  return missionNextOptionalLabsSection(6, [
    { title: 'DNS Log Analysis — C2 Beaconing & Tunneling', detail: 'Splunk-style DNS query telemetry practice', href: 'imported-labs/mission-next-labs/index.html#/track/splunk/module/dns-log-analysis', labId: 'additional-1', requireNote: true },
    { title: 'SSH Log Analysis — Brute Force & Credential Stuffing', detail: 'Splunk-style SSH auth-log practice', href: 'imported-labs/mission-next-labs/index.html#/track/splunk/module/ssh-log-analysis', labId: 'additional-2', requireNote: true },
    { title: 'Network Traffic Analysis of a Trojan', detail: 'Network IOCs and threat-hunting pivots', href: 'imported-labs/mission-next-labs/index.html#/track/malware-analysis/project/ma-5/lab', labId: 'additional-3', requireNote: true },
  ], moduleSixState.labProgress);
}

function wireModuleSixAdditionalLabsGating(root) {
  if (!root || !moduleSixState) return;
  wireMissionNextLabGating(root, moduleSixState.labProgress, () => {
    moduleSixSave();
    root.innerHTML = moduleSixAdditionalLabs();
    wireModuleSixAdditionalLabsGating(root);
  });
}

function moduleSixLearnItMarkup() {
  return LearnItCards.render({ deck: LearnItDecks['soc-06'], step: moduleSixState.learnItStep || 0, done: moduleSixState.learnItStep >= LearnItDecks['soc-06'].length, viewed: moduleSixLearnItViewed, prefix: 'm06', id: 'm06-learn-it', headingId: 'm06-learn-it-title', heading: 'Learn the key ideas', intro: 'Move through the ideas you will use in the lab.', readyText: 'Build the mental model one idea at a time.', label: 'LEARN IT', countLabel: 'ideas', readyCountLabel: `${LearnItDecks['soc-06'].length} QUICK IDEAS`, nextActionLabel: 'NEXT', finalActionLabel: 'FINISH' });
}

function viewModuleSix(user, program) {
  moduleSixLoad(user);
  moduleSixGuidedLoad(user);
  const module = program.modules['soc-06'];
  const sections = moduleSixGetSections();
  const lectureOpen = moduleSixReviewMode || !sections[0].isComplete || moduleSixState.learnItStep < LearnItDecks['soc-06'].length;
  const guidedLabOpen = moduleSixReviewMode || !sections[1].isComplete;
  const assessmentLabOpen = moduleSixReviewMode || !sections[2].isComplete;
  const reviewOpen = moduleSixReviewMode;
  const quickNavItems = moduleSixGetQuickNavItems();

  return `<div class="m06-shell">
    ${moduleTopbar(user, program)}
    <div class="mquick-nav-layout">
      ${moduleProgressShell(sections, { reviewMode: moduleSixReviewMode })}
      <main class="m06-main mf-frame">
      <section class="m06-hero mf-hero" aria-labelledby="m06-title"><div><p class="m06-kicker mf-kicker">Module 06 · ${formatHandsOnDuration(module.durationMinutes)} · guided threat hunt</p><h1 id="m06-title">${esc(module.title)}</h1><p class="m06-lede mf-lede">Move from a suspicious seed observation to a tested hypothesis, a defensible two-source evidence set, and a scoped analyst handoff. This is a guided monitoring workflow within the SOC analyst role, not training for a separate Threat Hunter occupation.</p></div><dl class="m06-progress mf-stats" aria-label="Saved lab progress"><div><dt>Guided Lab</dt><dd id="m06-status">${moduleSixGuidedStatusText()}</dd></div><div><dt>Assessment Lab</dt><dd>${moduleSixState.independentLab.completed ? 'Complete' : 'Not started'}</dd></div></dl></section>

      <details class="m06-section-collapsible mf-section" ${lectureOpen ? 'open' : ''}>
        <summary class="m06-section"><div class="m06-section-heading mf-section-heading"><span class="m06-section-badge mf-section-badge">1</span><div><p class="m06-kicker mf-kicker">Learn It</p><h2 id="m06-lecture">Hypothesis-led hunting foundations</h2></div><span class="mf-section-toggle" aria-hidden="true"><i class="ri-arrow-down-s-line"></i></span></div></summary>
        <div class="m06-section-body mf-section-body">
          <div id="m06-learn-it-root">${moduleSixLearnItMarkup()}</div><details class="m06-deep-dive mf-deep-dive"><summary>Deep Dive · reference notes and practice</summary>
          <div class="m06-objective" aria-labelledby="m06-objective-title"><div class="m06-objective-icon"><i class="ri-focus-3-line" aria-hidden="true"></i></div><div><p class="m06-kicker">Measurable objective</p><h3 id="m06-objective-title">Test one cross-device execution hypothesis with two scoped queries, bookmark the four records that establish behavior and scope, and communicate a supported disposition.</h3></div></div>
          <section class="m06-section" id="m06-field-guide" aria-labelledby="m06-guide-title"><div class="m06-section-heading"><span>a</span><div><p class="m06-kicker">Field guide</p><h3 id="m06-guide-title">Hunt for evidence, not confirmation</h3></div></div>${moduleSixLessonLoops()}${moduleSixConcepts()}<div class="m06-hunt-loop" aria-label="Hypothesis-led hunting loop"><span>Hypothesis</span><i class="ri-arrow-right-line" aria-hidden="true"></i><span>Query</span><i class="ri-arrow-right-line" aria-hidden="true"></i><span>Bookmark</span><i class="ri-bookmark-line" aria-hidden="true"></i><span>Preserve</span><i class="ri-arrow-right-line" aria-hidden="true"></i><span>Scope &amp; decide</span></div></section>
          ${moduleSixVideoScript()}
          </details>
          ${SocFormativePractice.render('soc-06', MODULE_SIX_QUIZ_BANKS)}
        </div>
      </details>

      <details class="m06-section-collapsible mf-section mf-lab-section" ${guidedLabOpen ? 'open' : ''}>
        <summary class="m06-section"><div class="m06-section-heading mf-section-heading"><span class="m06-section-badge mf-section-badge">2</span><div><p class="m06-kicker mf-kicker">Practice It · Guided Lab</p><h2 id="m06-guided-lab">Threat Hunt Lab — cross-device script recurrence</h2></div><span class="mf-section-toggle" aria-hidden="true"><i class="ri-arrow-down-s-line"></i></span></div></summary>
        <div class="m06-section-body mf-section-body">
    <div class="m06-role"><i class="ri-user-search-line" aria-hidden="true"></i><div><strong>Your role: SOC analyst conducting a guided hunt</strong><p>Investigate endpoint and sign-in activity in either order, using hints when useful. Test the stated lead within the assigned monitoring workflow and leave unrelated systems out of scope.</p></div></div>
          <div id="m06-guided-lab-dynamic">${moduleSixGuidedLabPanel()}</div>
        </div>
      </details>

      <details class="m06-section-collapsible mf-section" ${assessmentLabOpen ? 'open' : ''}>
        <summary class="m06-section"><div class="m06-section-heading mf-section-heading"><span class="m06-section-badge mf-section-badge">3</span><div><p class="m06-kicker mf-kicker">Prove It · Assessment Lab</p><h2 id="m06-assessment-lab">Independent case: dormant task backdoor review</h2></div><span class="mf-section-toggle" aria-hidden="true"><i class="ri-arrow-down-s-line"></i></span></div></summary>
        <div class="m06-section-body mf-section-body">
          <div id="m06-assessment-lab-dynamic">${moduleSixAssessmentLabPanel()}</div>
        </div>
      </details>
      <div id="m06-additional-labs-dynamic">${moduleSixAdditionalLabs()}</div>

      <details class="m06-section-collapsible mf-section" ${reviewOpen ? 'open' : ''}>
        <summary class="m06-section"><div class="m06-section-heading mf-section-heading"><span class="m06-section-badge mf-section-badge">5</span><div><p class="m06-kicker mf-kicker">Module Review</p><h2 id="m06-review">Key concepts and takeaways</h2></div><span class="mf-section-toggle" aria-hidden="true"><i class="ri-arrow-down-s-line"></i></span></div></summary>
        <div class="m06-section-body mf-section-body">${moduleSixReview()}</div>
      </details>

      <details class="m06-section-collapsible mf-section mf-section-supplemental" ${moduleSixReviewMode ? 'open' : ''}>
        <summary class="m06-section"><div class="m06-section-heading mf-section-heading"><span class="m06-section-badge mf-section-badge"><i class="ri-book-open-line" aria-hidden="true"></i></span><div><p class="m06-kicker mf-kicker">Sources &amp; Further Reading</p><h2 id="m06-sources">Authoritative references on threat hunting</h2></div><span class="mf-section-toggle" aria-hidden="true"><i class="ri-arrow-down-s-line"></i></span></div></summary>
        <div class="m06-section-body mf-section-body">${moduleSourcesBlock(MODULE_SIX_SOURCES_LIST)}</div>
      </details>
    </main>
    </div>
  </div>`;
}

function moduleSixRenderGuidedLab(focusId) {
  const root = document.getElementById('m06-guided-lab-dynamic');
  if (!root) return;
  root.innerHTML = moduleSixGuidedLabPanel();
  const host = root.querySelector('#m03e-console-m06-guided');
  if (host) { MODULE_SIX_GUIDED_CONSOLE.wire(host); m03eAttachEditor('m06-guided'); }
  moduleSixPositionGuidedGuide(root, host);
  const status = document.getElementById('m06-status');
  if (status) status.textContent = moduleSixGuidedStatusText();
  if (focusId) requestAnimationFrame(() => document.getElementById(focusId)?.focus());
}

function wireModuleSixGuidedLab() {
  const root = document.getElementById('m06-guided-lab-dynamic');
  if (!root || !moduleSixGuidedState) return;
  const host = root.querySelector('#m03e-console-m06-guided');
  if (host) { MODULE_SIX_GUIDED_CONSOLE.wire(host); m03eAttachEditor('m06-guided'); }
  moduleSixPositionGuidedGuide(root, host);
  root.addEventListener('input', (event) => {
    if (event.target.matches('#guided-m06-m06-guided-case [name="notes"]')) moduleSixGuidedState.caseRecord.notes = event.target.value;
  });
  root.addEventListener('change', (event) => {
    const field = event.target.closest('#guided-m06-m06-guided-case [name]');
    if (!field) return;
    if (field.name.startsWith('finding:')) moduleSixGuidedState.caseRecord.findings[field.name.slice(8)] = field.value;
    else moduleSixGuidedState.caseRecord[field.name] = field.value;
    moduleSixGuidedSave();
  });
  root.addEventListener('click', (event) => {
    if (event.target.closest('[data-m06-guided-restart]')) { event.preventDefault(); moduleSixGuidedRestart(); return; }
    if (event.target.closest('[data-m06g-guide-next]')) { event.preventDefault(); if (moduleSixGuidedState.caseRecord.submitted) { moduleSixGuidedRestart(); return; } moduleSixGuidedState.guideStep = (moduleSixGuidedState.guideStep + 1) % moduleSixGuidedSteps().length; { const nextTab = moduleSixGuidedSteps()[moduleSixGuidedState.guideStep]?.tab; if (nextTab) { m03eState('m06-guided').tab = nextTab; m03eSave('m06-guided'); } } moduleSixGuidedSave(); moduleSixRenderGuidedLab(); return; }
    if (event.target.closest('[data-m06g-guide-tab]')) { event.preventDefault(); const tab = event.target.closest('[data-m06g-guide-tab]').dataset.m06gGuideTab; m03eState('m06-guided').tab = tab; m03eSave('m06-guided'); m03eRender('m06-guided'); return; }
    if (event.target.closest('[data-m06g-guide-collapse]')) { event.preventDefault(); moduleSixGuidedState.guideCollapsed = !moduleSixGuidedState.guideCollapsed; moduleSixGuidedSave(); moduleSixRenderGuidedLab(); return; }
    if (event.target.closest('[data-m06-guided-submit-case]')) { event.preventDefault(); moduleSixGuidedSubmit(); return; }
    if (event.target.closest('[data-m06-guided-save-case]')) {
      event.preventDefault();
      moduleSixGuidedState.caseRecord.actionHistory.push({ action: 'Ticket updated', at: new Date().toISOString() });
      moduleSixGuidedSave();
      m03eRender('m06-guided');
      return;
    }

  });
}

function wireModuleSixAssessmentLab() {
  const root = document.getElementById('m06-assessment-lab-dynamic');
  if (!root || !moduleSixState) return;
  MODULE_SIX_CONSOLE.wire(root);

  root.addEventListener('change', (event) => {
    const input = event.target;
    if (input.closest('#m06-independent-form') && caseRecordApply(moduleSixState.independentLab.caseRecord, input.name, input.value)) {
      moduleSixState.independentLab.caseRecord.actionHistory.push({ action: `Updated ${input.name}`, at: new Date().toISOString() });
      moduleSixSave();
    }
  });

  root.addEventListener('input', (event) => {
    if (event.target.name === 'notes' && event.target.closest('#m06-independent-form')) {
      caseRecordApply(moduleSixState.independentLab.caseRecord, 'notes', event.target.value);
      moduleSixSave();
      caseRecordRefreshPanel(moduleSixCaseTicket());
    }
  });

  root.addEventListener('click', (event) => {
    if (event.target.closest('[data-m06-independent-save-case]')) {
      moduleSixState.independentLab.caseRecord.actionHistory.push({ action: 'Saved case', at: new Date().toISOString() });
      moduleSixSave();
      moduleSixRenderAssessment();
      return;
    }

    if (event.target.closest('[data-m06-independent-submit-case]')) {
      const lab = moduleSixState.independentLab;
      if (lab.caseRecord.submitted) return;
      const spec = moduleSixBackdoorCaseSpec();
      const missing = caseRecordMissing(lab.caseRecord, spec);
      if (missing.length) {
        moduleSixIndependentProveItShowMissing = true;
        moduleSixSave();
        moduleSixRenderAssessment();
        return;
      }
      moduleSixIndependentProveItShowMissing = false;
      const huntState = SocM06AssessmentState.load(moduleSixUser, SocM06AssessmentData);
      const result = SocM06AssessmentScorer.score(huntState, SocM06AssessmentData);
      const submittedAt = new Date().toISOString();
      lab.caseRecord.submitted = true;
      lab.caseRecord.submittedAt = submittedAt;
      lab.caseRecord.caseId = MODULE_SIX_BACKDOOR_CASE_ID;
      lab.caseRecord.scenarioId = SocM06AssessmentData.scenario.id;
      lab.caseRecord.reviewPayload = { ...JSON.parse(JSON.stringify(result)), caseId: MODULE_SIX_BACKDOOR_CASE_ID, scenarioId: SocM06AssessmentData.scenario.id };
      lab.caseRecord.actionHistory.push({ action: 'Submitted case for faculty review', at: submittedAt });
      lab.score = result.score;
      // Submitted = complete pending faculty review (Module 01 model); the
      // 70% bar is applied by instructor review, not by locking the student out.
      lab.completed = true;
      moduleSixSave();
      if (typeof recordProveItAttempt === 'function') {
        recordProveItAttempt(moduleSixUser, MODULE_SIX_INDEPENDENT_CATALOG_LAB_KEY, {
          state: 'complete',
          submittedAt,
          rubricVersion: 'soc-m06-prove-v1',
          score: result.score,
          result: {
            kind: 'soc-prove',
            work: JSON.parse(JSON.stringify(huntState)),
            rubric_version: result.rubricVersion,
            breakdown: result.criteria,
            feedback: result.review.feedback,
            review_payload: lab.caseRecord.reviewPayload,
            critical_errors: result.criticalMisses,
            case_record: lab.caseRecord,
            case_display: caseRecordDisplay(lab.caseRecord, spec),
            case_summary: caseRecordSummary(lab.caseRecord, spec),
            // Additive (admin Submission Sheet, 2026-10-17): the student's own hunt
            // work, which the scorer only reports as event ids. Never read by scoring.
            assessment_work: moduleSixAssessmentWork(huntState),
          },
        }, () => {
          moduleSixReopenUnsavedAssessment();
          moduleSixRenderAssessment();
        }).then((saved) => { if (saved && moduleSixIndependentRedoRequested()) delete moduleSixUser.openLabRedosByModuleKey['soc-06']; });
      }
      if (typeof markModuleLabComplete === 'function') markModuleLabComplete(moduleSixUser, 'soc-analyst', 'soc-06', MODULE_SIX_INDEPENDENT_CATALOG_LAB_KEY);
      moduleSixRenderAssessment();
    }
  });
}

function wireModuleSixQuiz() {
  const form = document.getElementById('m06-quiz-form');
  if (!form || !moduleSixQuizState) return;

  form.addEventListener('change', (event) => {
    if (!event.target.hasAttribute('data-m06-quiz-answer')) return;
    const questionId = event.target.closest('[data-question-id]')?.dataset.questionId;
    if (questionId) {
      moduleSixQuizState.answers[questionId] = event.target.value;
      const form = document.getElementById('m06-quiz-form');
      if (form) form.innerHTML = moduleSixQuizPanel();
    }
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const answers = moduleSixQuizState.answers;
    const feedback = [];
    let correctCount = 0;

    moduleSixQuizState.selectedQuestions.forEach((selected) => {
      const question = selected.question;
      const userAnswerId = answers[question.id];
      const correctOption = selected.shuffledOptions.find((o) => o.id === question.correctId);
      const isCorrect = userAnswerId === question.correctId;
      if (isCorrect) correctCount++;
      feedback.push({
        questionId: question.id,
        correct: isCorrect,
        message: isCorrect ? question.feedbackCorrect : question.feedbackIncorrect,
      });
    });

    moduleSixQuizState.score = Math.round((correctCount / moduleSixQuizState.selectedQuestions.length) * 100);
    moduleSixQuizState.attempts += 1;
    moduleSixQuizState.bestScore = Math.max(moduleSixQuizState.bestScore || 0, moduleSixQuizState.score);
    moduleSixQuizState.feedback = feedback;
    moduleSixQuizState.scored = true;
    const passed = moduleSixQuizState.score >= 70;
    moduleSixQuizState.passed = passed;

    if (!passed) {
      moduleSixState.lastQuizQuestionIds = moduleSixQuizState.selectedQuestions.map((s) => s.question.id);
    }

    moduleSixSave();
    const quizPanel = document.getElementById('m06-quiz-form');
    if (quizPanel) quizPanel.innerHTML = moduleSixQuizPanel();
  });

  form.addEventListener('click', (event) => {
    if (event.target.closest('[data-m06-quiz-retake]')) {
      event.preventDefault();
      moduleSixQuizForceRetake = true;
      form.innerHTML = moduleSixQuizPanel();
      return;
    }
    if (!event.target.closest('[data-m06-quiz-retry]')) return;
    event.preventDefault();
    const previousQuestionIds = moduleSixQuizState.selectedQuestions.map((s) => s.question.id);
    moduleSixQuizState = resetQuizAttempt(moduleSixQuizState, MODULE_SIX_QUIZ_BANKS, { previousQuestionIds, shuffleOptions: true });
    form.innerHTML = moduleSixQuizPanel();
  });
}

function wireModuleSix() {
  const learnRoot = document.querySelector('.m06-shell');
  if (learnRoot) LearnItCards.wire(learnRoot, { prefix: 'm06', onStep: (step, action) => {
    moduleSixState.learnItStep = step;
    moduleSixLearnItViewed = null;
    moduleSixSave();
    const target = document.getElementById('m06-learn-it-root');
    if (target) target.innerHTML = moduleSixLearnItMarkup();
  }, onView: (index) => {
    moduleSixLearnItViewed = index;
    const target = document.getElementById('m06-learn-it-root');
    if (target) target.innerHTML = moduleSixLearnItMarkup();
  } });
  const reviewToggle = document.querySelector('[data-mnav-review-toggle]');
  wireReviewToggle({ button: reviewToggle, sectionSelector: '.m06-section-collapsible', getReviewMode: () => moduleSixReviewMode, setReviewMode: (value) => { moduleSixReviewMode = value; }, enabledLabel: 'Close review', disabledLabel: 'Review module', enabledIcon: 'ri-close-line', disabledIcon: 'ri-file-list-line' });
  wireModuleSixQuiz();
  wireModuleSixGuidedLab();
  wireModuleSixAssessmentLab();
  wireModuleSixAdditionalLabsGating(document.getElementById('m06-additional-labs-dynamic'));

  const shell = document.querySelector('.m06-shell');
  if (!shell) return;
  shell.addEventListener('change', (event) => {
    const answer = event.target.closest('[data-m06-lesson-answer]');
    if (answer) {
      const number = answer.dataset.lesson;
      const work = moduleSixState.lessonWork[number] || (moduleSixState.lessonWork[number] = { answers: {}, taskText: '', taskDone: false });
      work.answers = { ...(work.answers || {}), [answer.dataset.question]: Number(answer.value) };
      moduleSixSave();
      moduleSixReplaceLessonLoops(shell.querySelector('#m06-lessons'), number);
    }
  });
  shell.addEventListener('input', (event) => {
    const task = event.target.closest('[data-m06-lesson-task]');
    if (task) {
      const work = moduleSixState.lessonWork[task.dataset.m06LessonTask] || (moduleSixState.lessonWork[task.dataset.m06LessonTask] = { answers: {}, taskText: '', taskDone: false });
      work.taskText = task.value;
      moduleSixSave();
    }
  });
  shell.addEventListener('click', (event) => {
    const resetQuestions = event.target.closest('[data-m06-reset-questions]');
    if (resetQuestions) { moduleSixConfirmReset(resetQuestions); return; }
    const retryLesson = event.target.closest('[data-soc-kc-retry]');
    if (retryLesson) {
      const number = retryLesson.dataset.socKcRetry;
      const lesson = MODULE_SIX_LESSONS.find((item) => item.number === Number(number));
      const work = moduleSixLessonWork(number);
      if (lesson && moduleSixState.lessonWork[String(number)] && SocKnowledgeCheck.retry(work, moduleSixLessonCheckPassed(lesson, work) || work.taskDone === true)) {
        moduleSixSave();
        moduleSixReplaceLessonLoops(shell.querySelector('#m06-lessons'), number);
      }
      return;
    }
    const submitLesson = event.target.closest('[data-m06-lesson-submit]');
    if (submitLesson) {
      const number = submitLesson.dataset.m06LessonSubmit;
      const lesson = MODULE_SIX_LESSONS.find((item) => item.number === Number(number));
      const work = moduleSixLessonWork(number);
      if (!lesson || !work.taskText?.trim() || !lesson.questions.every((question) => work.answers?.[question.id] === question.correct)) {
        submitLesson.textContent = 'Complete the check and task first';
        return;
      }
      work.taskDone = true;
      moduleSixSave();
      moduleSixReplaceLessonLoops(shell.querySelector('#m06-lessons'), number);
    }
  });
}

registerModuleLab({ program: 'soc-analyst', moduleNumber: 6, moduleKey: 'soc-06',
  view: viewModuleSix, wire: wireModuleSix, sections: moduleSixGetSections });
