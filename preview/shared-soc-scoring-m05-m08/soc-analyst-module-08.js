/* Module 08 — vulnerability prioritization and exposure analysis.
 * The Guided Lab and Assessment Lab launch real imported Mission Next
 * training projects (portal/imported-labs/mission-next-labs/); this file tracks
 * completion and the assessment write-up only.
 */

const MODULE_EIGHT_LAB_ID = 'm08-exposure-prioritization-v1';
const MODULE_EIGHT_FLAG = 'M08-VULNERABILITY-PRIORITIZED';
const MODULE_EIGHT_PRIORITY_CATALOG_KEY = 'lab-vuln-prioritization';
const MODULE_EIGHT_QUEUE_CATALOG_KEY = 'lab-vuln-queue';
const MODULE_EIGHT_CATALOG_LAB_KEYS = [MODULE_EIGHT_PRIORITY_CATALOG_KEY, MODULE_EIGHT_QUEUE_CATALOG_KEY];

// Prove It case — a validated OpenVAS finding needing WSUS remediation,
// consistent with the imported WSUS (vm-5) and OpenVAS (vm-1) assessment
// projects (portal/imported-labs/mission-next-labs/src/data.js).
const MODULE_EIGHT_CASE_ID = 'CASE-080842';
const MODULE_EIGHT_ENTITY_ROSTER = {
  users: [
    { id: 'p.diallo', tier: 'principal' },
    { id: 'j.moreau', tier: 'pivot' },
    { id: 's.klein', tier: 'noise' },
    { id: 'a.batista', tier: 'noise' },
    { id: 'n.oyelaran', tier: 'noise' },
    { id: 'w.tran', tier: 'noise' },
    { id: 'ops-oncall', tier: 'noise' },
  ],
  devices: [
    { id: 'web-dmz-14', tier: 'principal' },
    { id: 'app-dmz-22', tier: 'pivot' },
    { id: 'wks-501', tier: 'noise' },
    { id: 'db-int-07', tier: 'noise' },
    { id: 'prt-ofc02', tier: 'noise' },
    { id: 'lap-330', tier: 'noise' },
  ],
};
const MODULE_EIGHT_DISPOSITION_OPTIONS = [
  { id: 'validated-exploitable', text: 'Validated — exploitable, confirmed internet-reachable finding' },
  { id: 'validated-not-reachable', text: 'Validated — exploitable but not internet-reachable (lower priority)' },
  { id: 'false-positive', text: 'False positive — scanner misidentified the version/configuration' },
  { id: 'accepted-risk', text: 'Accepted risk — documented exception with a compensating control' },
];
const MODULE_EIGHT_DEPARTMENT_OPTIONS = [
  { id: 'patch-ops', text: 'Patch & Remediation Operations', fit: 100, note: 'Owns WSUS remediation and scan-validated patch deployment.' },
  { id: 'appsec', text: 'Application Security', fit: 55, note: 'Owns app-layer findings, but not scan/patch operations for this host.' },
  { id: 'exec-risk', text: 'Executive Risk Acceptance Board', fit: 20, note: 'Only relevant for a formal risk-acceptance request, not first response.', bounce: 'Returned — this is an exploitable, reachable finding; route to Patch & Remediation Operations first.' },
  { id: 'helpdesk', text: 'Help Desk', fit: 10, note: 'Not equipped for vulnerability remediation.', bounce: 'Returned — escalate validated exploitable findings to Patch & Remediation Operations, not Help Desk.' },
];
// Answer key — kept in module data, never shown live in Prove It.
const MODULE_EIGHT_ANSWER_KEY = { severity: 'critical', disposition: 'validated-exploitable', escalateTo: 'patch-ops' };

const MODULE_EIGHT_QUIZ_BANKS = [
  {
    conceptId: 'contextual-risk-prioritization',
    conceptTitle: 'Contextual risk prioritization',
    questions: [
      {
        id: 'm08-q-ctx-1',
        prompt: 'Two findings have different CVSS scores. VM-A is CVSS 9.8 in an isolated admin VLAN with EDR and outbound deny-rules active. VM-B is CVSS 8.1 in a public-facing identity service with exploit traffic observed. Which is the correct prioritization?',
        options: [
          { id: 'a', text: 'VM-A first because it has the higher CVSS base score.' },
          { id: 'b', text: 'VM-B first because active exploitation, internet exposure, and weak prevention outweigh the raw severity difference.' },
          { id: 'c', text: 'Both have equal priority; they need parallel remediation.' },
          { id: 'd', text: 'Neither is urgent until they appear on a scan a second time.' },
        ],
        correctId: 'b',
        feedbackCorrect: 'Correct. Severity is input to priority, not the complete decision. Exploitability, exposure, business impact, and control strength matter more than base score alone.',
        feedbackIncorrect: 'Base score describes technical severity under standard assumptions. The actual priority requires validation of exposure, exploitability evidence, compensating controls, and business criticality.',
      },
      {
        id: 'm08-q-ctx-2',
        prompt: 'A staging environment has the same vulnerability as your production system, but staging contains only synthetic test data with no customer or operational data. How should their prioritization differ?',
        options: [
          { id: 'a', text: 'Production first, because the same vulnerability carries different risk when the asset holds different data.' },
          { id: 'b', text: 'Staging first, because staging usually has a faster change window.' },
          { id: 'c', text: 'They should be prioritized equally; the vulnerability is identical.' },
          { id: 'd', text: 'Staging should not be patched at all; it is not a business system.' },
        ],
        correctId: 'a',
        feedbackCorrect: 'Correct. Business impact depends on asset data and function, not vulnerability properties alone. Production systems holding customer data warrant faster response.',
        feedbackIncorrect: 'Asset criticality and data sensitivity are separate inputs to prioritization. A test or staging environment\'s patch window may be shorter, but the actual risk is lower.',
      },
      {
        id: 'm08-q-ctx-3',
        prompt: 'A third-party tool reports a high-severity vulnerability in a database engine on your network. Your database team says the affected code path is not used in your configuration. What is the next step before prioritizing remediation?',
        options: [
          { id: 'a', text: 'Treat it as-is and schedule it for the next standard maintenance window.' },
          { id: 'b', text: 'Validate whether the vulnerable code path is actually reached in your live configuration.' },
          { id: 'c', text: 'Assume the tool is correct and prioritize it as high regardless.' },
          { id: 'd', text: 'Ignore the database team\'s claim and escalate to management.' },
        ],
        correctId: 'b',
        feedbackCorrect: 'Correct. Validator findings against live evidence before accepting exposure. A vulnerability in unused code is lower priority than one in active execution paths.',
        feedbackIncorrect: 'Tool output requires context verification. A scanner cannot know your configuration details. Work with asset owners to confirm whether vulnerable code is actually active.',
      },
      {
        id: 'm08-q-ctx-4',
        prompt: 'Your organization just deployed a compensating control (network segmentation) for a critical vulnerability that has no patch available for 30 days. How should you track this?',
        options: [
          { id: 'a', text: 'Close the vulnerability finding; the control eliminates the risk.' },
          { id: 'b', text: 'Document the control, assign an owner, set an expiry, and retest on or before day 30.' },
          { id: 'c', text: 'Create a ticket but do not assign an owner or expiry.' },
          { id: 'd', text: 'Wait for the patch, then forget the control was ever in place.' },
        ],
        correctId: 'b',
        feedbackCorrect: 'Correct. Compensating controls must be accountable, time-bound, verified, and reviewed. An indefinite exception without monitoring is not a valid remediation path.',
        feedbackIncorrect: 'A control reduces risk but does not eliminate a vulnerability permanently. You must monitor, verify ownership, and expire the control when the permanent fix is in place.',
      },
    ],
  },
  {
    conceptId: 'false-positive-validation',
    conceptTitle: 'Validating scanner findings against live evidence',
    questions: [
      {
        id: 'm08-q-fpv-1',
        prompt: 'A scanner reports that a workstation is running vulnerable version 129.1 of an application. A current software inventory and package receipt both show version 131.0 (patched) is installed. What is the correct interpretation?',
        options: [
          { id: 'a', text: 'Both reports are valid; the system is running two versions simultaneously.' },
          { id: 'b', text: 'Close the finding as a validated false positive; your inventory and live check override the stale scan result.' },
          { id: 'c', text: 'Trust the scanner and schedule an emergency rebuild.' },
          { id: 'd', text: 'The scanner and inventory are both wrong; a manual check is needed.' },
        ],
        correctId: 'b',
        feedbackCorrect: 'Correct. A stale or inventory-join error is a common false-positive pattern. Live evidence from the affected system takes precedence over scan dates.',
        feedbackIncorrect: 'Scanners can report out-of-date inventory records. When live verification contradicts the scan, use the live evidence to close stale findings.',
      },
      {
        id: 'm08-q-fpv-2',
        prompt: 'An asset inventory feed shows a server is offline. A scanner still reports vulnerabilities on it, and remediation staff say they have not yet reached that server. How should you validate before closing these findings?',
        options: [
          { id: 'a', text: 'Close the findings based on the inventory feed showing offline status.' },
          { id: 'b', text: 'Verify offline status independently before closing; offline inventory data can lag behind reality.' },
          { id: 'c', text: 'Assume the scanner is more current than the inventory feed.' },
          { id: 'd', text: 'Open the findings in perpetuity until remediation staff confirm.' },
        ],
        correctId: 'b',
        feedbackCorrect: 'Correct. Inventory data can lag, especially in dynamic environments. Independent verification ensures you are not ignoring an active asset.',
        feedbackIncorrect: 'Multiple sources can disagree on asset state. Corroborate before deciding; an offline state must be verified, not just reported.',
      },
      {
        id: 'm08-q-fpv-3',
        prompt: 'A finding names a legacy device by an old asset ID, but your current inventory uses a different ID for the same physical device. The old scan reference cannot be matched to current ownership. What is the proportionate response?',
        options: [
          { id: 'a', text: 'Close the finding because the ID does not match current inventory.' },
          { id: 'b', text: 'Reconcile the old ID to the current asset record, assign it to the current owner, and treat it as a current finding.' },
          { id: 'c', text: 'Assume it is a false positive if you cannot instantly match the ID.' },
          { id: 'd', text: 'Escalate to the inventory team without taking action on the vulnerability.' },
        ],
        correctId: 'b',
        feedbackCorrect: 'Correct. A naming or ID mismatch requires reconciliation, not dismissal. Find the asset owner and proceed.',
        feedbackIncorrect: 'Do not discard findings because of ID mismatches. Reconcile them to current inventory; an old vulnerability can be a current exposure.',
      },
      {
        id: 'm08-q-fpv-4',
        prompt: 'A scanner reports a vulnerability in a service that exited the network 12 hours ago. The scan was run 8 hours ago, after the service was already decommissioned. Should this finding be investigated?',
        options: [
          { id: 'a', text: 'Yes; it is still a real vulnerability that could have been exploited.' },
          { id: 'b', text: 'No; the asset is gone, so the finding is moot.' },
          { id: 'c', text: 'Only if the service will return to the network in the future.' },
          { id: 'd', text: 'Investigate only if external threat intelligence confirms active exploitation.' },
        ],
        correctId: 'b',
        feedbackCorrect: 'Correct. A finding on a decommissioned asset has no remediation scope. Archive it without action.',
        feedbackIncorrect: 'Historical findings on removed assets do not require current action. Verify asset removal status before closing.',
      },
    ],
  },
  {
    conceptId: 'exposure-and-reachability',
    conceptTitle: 'Exposure and reachability context',
    questions: [
      {
        id: 'm08-q-reach-1',
        prompt: 'A security researcher publishes a new exploit for a vulnerability in a common library. Your organization uses the vulnerable version in a component that is reachable only from an isolated internal VLAN, behind two authenticated jump-host hops. How does exposure context change the priority versus the same version on an internet-facing API?',
        options: [
          { id: 'a', text: 'No difference; the base score is the same, so the priority is the same.' },
          { id: 'b', text: 'The internal component is lower priority because it has a smaller attack surface and requires more preconditions.' },
          { id: 'c', text: 'The internal component is higher priority because it is often overlooked.' },
          { id: 'd', text: 'Reachability does not affect priority; only patch availability matters.' },
        ],
        correctId: 'b',
        feedbackCorrect: 'Correct. Reachability and entry requirements are key inputs to likelihood. An internal system behind multiple authentication barriers has lower likelihood than a public endpoint.',
        feedbackIncorrect: 'CVSS base score assumes standard conditions. Real-world priority must account for actual exposure—how an attacker would reach the asset.',
      },
      {
        id: 'm08-q-reach-2',
        prompt: 'A network reachability test from outside your organization\'s perimeter fails to reach a system that a scanner marks as vulnerable. What is the correct next step?',
        options: [
          { id: 'a', text: 'Assume the test was wrong and prioritize the finding as if the system were reachable.' },
          { id: 'b', text: 'Close the finding because it is not internet-reachable.' },
          { id: 'c', text: 'Use the reachability evidence to lower the priority and verify the network control is actively maintained.' },
          { id: 'd', text: 'Ignore the reachability test and trust only the scanner result.' },
        ],
        correctId: 'c',
        feedbackCorrect: 'Correct. Failed external reachability lowers likelihood but does not eliminate the finding. Verify the network control is active and monitored.',
        feedbackIncorrect: 'A network control can fail unexpectedly. Verified non-reachability lowers priority but requires ongoing verification of the control itself.',
      },
      {
        id: 'm08-q-reach-3',
        prompt: 'Your organization recently disabled a load balancer that was the sole external route to a staging environment. Scan results from before the change still reference that route as active. How should you handle the old findings?',
        options: [
          { id: 'a', text: 'Keep them open in perpetuity because they were once reachable.' },
          { id: 'b', text: 'Close them immediately without verification of the load-balancer shutdown.' },
          { id: 'c', text: 'Verify the load-balancer shutdown independently, confirm no other external routes exist, and close the findings.' },
          { id: 'd', text: 'Escalate to management without taking action.' },
        ],
        correctId: 'c',
        feedbackCorrect: 'Correct. Verify the control change independently. Exposure context can change significantly, but you must confirm the change before closing.',
        feedbackIncorrect: 'Route changes must be validated. A documented shutdown is stronger than a scan report, but confirm both the change and the absence of alternate routes.',
      },
      {
        id: 'm08-q-reach-4',
        prompt: 'Two systems have identical vulnerabilities: one is on a guest WiFi network, the other is on a segregated industrial control system network. How should their prioritization differ, assuming both have applied the same compensating control?',
        options: [
          { id: 'a', text: 'Guest WiFi has lower priority because guests expect less privacy.' },
          { id: 'b', text: 'Industrial control is lower priority because downtime is expensive and less common.' },
          { id: 'c', text: 'Industrial control is higher priority because a compromise could affect physical operations and safety.' },
          { id: 'd', text: 'Priority is identical because the vulnerability is the same.' },
        ],
        correctId: 'c',
        feedbackCorrect: 'Correct. Business impact and consequences differ by asset type. Industrial systems carry higher operational risk.',
        feedbackIncorrect: 'Asset function and criticality are key context factors. An identical vulnerability in systems with different purposes has different impact.',
      },
    ],
  },
  {
    conceptId: 'compensating-controls-timeboxing',
    conceptTitle: 'Compensating controls and time-boxing',
    questions: [
      {
        id: 'm08-q-comp-1',
        prompt: 'A critical vulnerability in a legacy payment terminal has no vendor patch available for 45 days. Network segmentation and whitelisting of payment operations are verified and monitored. What is the proper way to record this?',
        options: [
          { id: 'a', text: 'Close the vulnerability; the controls are sufficient.' },
          { id: 'b', text: 'Document the control, the owner, the expiry date (patch date), verification steps, and retest schedule.' },
          { id: 'c', text: 'Leave it open forever as a "known issue."' },
          { id: 'd', text: 'Assume the vendor will extend the patch if needed.' },
        ],
        correctId: 'b',
        feedbackCorrect: 'Correct. Compensating controls require documented ownership, an accountable expiry, and planned verification.',
        feedbackIncorrect: 'A temporary control needs exit criteria and monitoring. Without a time-bound plan, the exception becomes permanent debt.',
      },
      {
        id: 'm08-q-comp-2',
        prompt: 'You document a compensating control with an expiry of "when the patch is released." The vendor misses the original timeline and reschedules the patch. Who should update the record, and what should the new expiry be?',
        options: [
          { id: 'a', text: 'The analyst who created it; the new expiry is the new vendor target date.' },
          { id: 'b', text: 'The control owner should update the record and commit to a revised expiry before the original expires.' },
          { id: 'c', text: 'No update is needed; assume the vendor will deliver.' },
          { id: 'd', text: 'Escalate to executive leadership.' },
        ],
        correctId: 'b',
        feedbackCorrect: 'Correct. The control owner is accountable for updating the exception before it expires.',
        feedbackIncorrect: 'Patch timelines slip. The owner must proactively refresh the exception commitment before the existing expiry passes.',
      },
      {
        id: 'm08-q-comp-3',
        prompt: 'A system with a compensating control has reached its documented expiry date. The vulnerability is still unpatched, and the control owner says they need another 30 days. What is the correct action?',
        options: [
          { id: 'a', text: 'Automatically extend the exception by 30 days.' },
          { id: 'b', text: 'Require a new formal exception request before extending; do not allow the old one to pass without review.' },
          { id: 'c', text: 'Remove the control and escalate as a breach.' },
          { id: 'd', text: 'Make it a permanent exception to avoid repeated reviews.' },
        ],
        correctId: 'b',
        feedbackCorrect: 'Correct. Time-bound exceptions must be renewed; do not extend by default.',
        feedbackIncorrect: 'An expired exception requires active renewal, not automatic extension. This ensures accountability and prevents indefinite drift.',
      },
      {
        id: 'm08-q-comp-4',
        prompt: 'An application team says their compensating control (restricted admin access) is so effective that patching is no longer necessary. How should you respond?',
        options: [
          { id: 'a', text: 'Close the vulnerability and remove it from the backlog.' },
          { id: 'b', text: 'Agree and mark the system as an exception perpetually.' },
          { id: 'c', text: 'Acknowledge the control reduces risk but explain that the goal is to apply the patch; the control is interim, not permanent.' },
          { id: 'd', text: 'Escalate to force an immediate patch regardless of the control.' },
        ],
        correctId: 'c',
        feedbackCorrect: 'Correct. Compensating controls are temporary measures. The long-term goal is permanent remediation via patching.',
        feedbackIncorrect: 'Controls reduce risk but do not eliminate vulnerabilities. A permanent exception is technical debt; the goal is resolution.',
      },
    ],
  },
  {
    conceptId: 'remediation-closure-verification',
    conceptTitle: 'Closing the remediation loop with ownership and verification',
    questions: [
      {
        id: 'm08-q-remed-1',
        prompt: 'An asset owner says "We patched the system yesterday. All done." without providing a test report. What should your remediation process do before marking the finding closed?',
        options: [
          { id: 'a', text: 'Accept the owner\'s statement and close the finding.' },
          { id: 'b', text: 'Perform an independent technical retest to verify the patch and absence of the vulnerability.' },
          { id: 'c', text: 'Re-scan only if the owner request a rescan.' },
          { id: 'd', text: 'Archive the finding and assume success.' },
        ],
        correctId: 'b',
        feedbackCorrect: 'Correct. Remediation is confirmed by technical verification, not by owner claim. Retest the version and the vulnerability state.',
        feedbackIncorrect: 'A report of a successful patch is not proof. Technical testing closes the loop; this prevents unverified "done" statuses.',
      },
      {
        id: 'm08-q-remed-2',
        prompt: 'A finding was assigned to the storage team three months ago with a due date. They now say the system will be retired in two weeks and they will not patch it. What should the remediation owner do?',
        options: [
          { id: 'a', text: 'Close the finding because the system is going away.' },
          { id: 'b', text: 'Verify the retirement is in progress and will actually occur, then document the closure reason and date.' },
          { id: 'c', text: 'Escalate to force an emergency patch before retirement.' },
          { id: 'd', text: 'Keep the finding open forever.' },
        ],
        correctId: 'b',
        feedbackCorrect: 'Correct. Verify the retirement is real and imminent; document the closure reason.',
        feedbackIncorrect: 'Retirement claims must be verified. However, an authentic retirement plan (with an actual decommission date) is a valid closure path.',
      },
      {
        id: 'm08-q-remed-3',
        prompt: 'After patching a system, the scanner still reports the same vulnerability. What is the first step before declaring failure?',
        options: [
          { id: 'a', text: 'Immediately re-patch the system.' },
          { id: 'b', text: 'Verify independently that the patch actually installed and the vulnerable code is no longer present.' },
          { id: 'c', text: 'Assume the scanner has a stale cache and wait for the next scan.' },
          { id: 'd', text: 'Report a false positive to the scanner vendor.' },
        ],
        correctId: 'b',
        feedbackCorrect: 'Correct. Live verification takes precedence. The scanner result could lag, or the patch could have failed silently.',
        feedbackIncorrect: 'Scanner results can be stale or incorrect. Always verify the actual state on the affected asset before assuming patching failed.',
      },
      {
        id: 'm08-q-remed-4',
        prompt: 'Your remediation process requires both a due date for the owner AND a planned verification date. Why is the verification date important?',
        options: [
          { id: 'a', text: 'It prevents the owner from delaying unnecessarily.' },
          { id: 'b', text: 'It ensures that a finding is not marked closed on the owner\'s word alone.' },
          { id: 'c', text: 'It is redundant; the due date is sufficient.' },
          { id: 'd', text: 'It allows the owner to extend the due date.' },
        ],
        correctId: 'b',
        feedbackCorrect: 'Correct. A separate verification date creates accountability for technical testing, not just ticket creation.',
        feedbackIncorrect: 'Due dates and verification dates serve different purposes. One commits to action; the other commits to proof.',
      },
    ],
  },
];

/* Module 08 lesson contract: the four catalog lessons retain their locked
 * minutes in portal/data.js. Scenario, theory, check, and applied response are
 * practice embedded inside those minutes; they do not add allocation. */
const MODULE_EIGHT_LESSON_LOOPS = [
  { id: 'decision-input', title: 'Treat vulnerability data as a decision input', minutes: 30,
    scenario: 'Mission Next Labs receives a scanner record for edge-gw-07. The record has a high CVSS, but the analyst cannot yet tell whether the vulnerable service is running or reachable.',
    theory: 'A CVE identifies a publicly disclosed vulnerability; a CVSS base score describes severity using a defined set of technical characteristics. Neither establishes that your particular asset runs the affected component or has been attacked. For edge-gw-07, check a current version record tied to that asset, identify the service and its role, and verify whether the relevant path is reachable. Compare the finding with the scan date and any controls. A current, attributable check gives a reviewer stronger evidence than an old export or copied title. Record what you could not verify before choosing a priority.',
    questions: [
      { prompt: 'What should be verified before ranking a scanner finding?', options: ['Affected version and active service path', 'Only the CVSS score', 'The scanner color'], correct: 0, good: 'Correct. Local exposure begins with proof that the affected component and path are present.', bad: 'A score is a decision input, not proof of local exposure. Verify the running version and service path.' },
      { prompt: 'What does a CVSS base score represent?', options: ['Technical severity under stated assumptions', 'Your organization’s final remediation deadline', 'Proof of active exploitation'], correct: 0, good: 'Correct. Base severity must be combined with local context and threat evidence.', bad: 'CVSS is not your deadline and does not prove exploitation. It describes technical severity under a defined model.' },
      { prompt: 'Which record is strongest for current state?', options: ['A signed live version check tied to the asset', 'A six-month-old scan export', 'A copied finding title'], correct: 0, good: 'Correct. Current, asset-specific evidence is more useful than stale labels.', bad: 'Prefer current, asset-specific evidence over stale exports or copied labels.' },
    ], task: 'Write two sentences naming the local evidence you would request for edge-gw-07 before accepting the finding as current.' },
  { id: 'exposure-priority', title: 'Exposure-driven remediation priority', minutes: 30,
    scenario: 'Two synthetic findings compete for the next response slot: a CVSS 9.8 build runner on an admin VLAN and a CVSS 8.1 customer identity gateway with exploit requests observed from the public edge.',
    theory: 'Prioritization combines technical severity with evidence about threat, exposure, impact, and controls. A publicly reachable identity gateway with observed exploit requests may need attention before a higher-scored internal build runner, depending on the validated facts and business consequences. A known-exploited catalog entry indicates exploitation has been observed; it does not prove that your asset is compromised. Confirm the affected component and reachable path, check whether controls actually work, and assign an owner for the decision. Verified segmentation or prevention can reduce the likelihood of exploitation, but a control that is assumed rather than tested may leave the exposure unchanged. Explain the ranking so it can be revisited if the evidence changes.',
    questions: [
      { prompt: 'Which finding should lead when evidence is otherwise complete?', options: ['The public identity gateway with active exploit evidence', 'Always the highest CVSS', 'The oldest record regardless of context'], correct: 0, good: 'Correct. Public reachability, active exploitation, and critical service impact raise priority.', bad: 'Do not let CVSS or age replace context. Compare exploit evidence, reachability, impact, and controls.' },
      { prompt: 'What is a known-exploited catalog signal?', options: ['Evidence that exploitation has been observed or documented', 'A guarantee that your asset is compromised', 'A patch approval'], correct: 0, good: 'Correct. It changes urgency, but local scope still requires validation.', bad: 'Known-exploited status is not proof of compromise or a patch approval. It is a threat-urgency signal.' },
      { prompt: 'What weakens priority most?', options: ['Verified segmentation and effective prevention', 'A critical service role', 'A reachable public listener'], correct: 0, good: 'Correct. Effective controls can reduce likelihood, though they must be verified and monitored.', bad: 'Verified controls reduce likelihood; critical role and public reachability increase it.' },
    ], task: 'Draft a short ranking rationale that names the exploitability, exposure, impact, and control evidence you would compare.' },
  { id: 'validate-rank', title: 'Validate before you rank', minutes: 20,
    scenario: 'The edge inventory says edge-gw-07 is decommissioned, yet an external probe still receives a service banner and the load balancer team cannot find a shutdown record.',
    theory: 'Conflicting sources require investigation, not immediate closure. If inventory says a gateway is retired but a probe receives a service banner, first check whether both records identify the same asset and route. Work with the owner to verify the current service and load-balancer path through an authorized test. Record each source, timestamp, method, and unresolved disagreement so the next analyst can reproduce the reasoning. A false-positive disposition needs current evidence explaining why the finding does not apply; an owner request or an old inventory entry alone is not enough.',
    questions: [
      { prompt: 'What is the safest next action?', options: ['Reconcile inventory and independently test reachability', 'Close because inventory says offline', 'Ignore the probe and trust the oldest record'], correct: 0, good: 'Correct. Conflicting evidence requires corroboration before closure or reprioritization.', bad: 'Do not close on one stale source. Reconcile identity and independently test the route.' },
      { prompt: 'What should the analyst record?', options: ['Source, timestamp, test method, and unresolved conflict', 'Only the preferred conclusion', 'A generic “scanner error” label'], correct: 0, good: 'Correct. The record must let another analyst reproduce the reasoning.', bad: 'Preserve the evidence chain, including dates, method, and what remains uncertain.' },
      { prompt: 'When may a false-positive disposition be defensible?', options: ['When current evidence explains why the finding no longer applies', 'Whenever an owner requests closure', 'When the score is below 9.0'], correct: 0, good: 'Correct. Closure depends on validated current state, not a request or threshold.', bad: 'A false positive needs current supporting evidence; owner preference or score alone is insufficient.' },
    ], task: 'Write the validation steps you would use to resolve the edge-gw-07 inventory-versus-reachability conflict.' },
  { id: 'decision-loop', title: 'Close the decision loop', minutes: 25,
    scenario: 'The SOC has selected a synthetic edge appliance for urgent treatment. The platform owner needs an actionable handoff that includes timing, interim controls, escalation, and proof of completion.',
    theory: 'A remediation handoff converts analysis into accountable work. Name the affected asset and finding, summarize the evidence and its limits, identify the responsible owner, and agree on a target date. If an interim control is needed, document its owner, monitoring, and expiry rather than recording only that the issue is mitigated. Test whether the control works for the affected path and repeat that check as conditions change or before the exception expires. Specify an authorized retest that checks the relevant version or exposure after treatment. Creating a ticket starts the work; evidence of the changed technical condition supports closure. Escalate when harmful activity, uncertain scope, or a decision outside your authority requires it.',
    questions: [
      { prompt: 'What makes a compensating control accountable?', options: ['Owner, expiry, monitoring, and retest', 'A note that says “mitigated”', 'An unassigned exception with no date'], correct: 0, good: 'Correct. Temporary risk treatment needs ownership, time bounds, monitoring, and proof.', bad: 'A temporary control is not complete without ownership, expiry, monitoring, and retest.' },
      { prompt: 'What closes a remediation item?', options: ['Technical verification that exposure or version changed', 'Ticket creation alone', 'An informal owner message'], correct: 0, good: 'Correct. Work starts with a ticket; evidence of changed risk closes it.', bad: 'A ticket or informal message is not proof that exposure changed. Retest the technical condition.' },
      { prompt: 'When should escalation be explicit?', options: ['When evidence supports harmful activity, uncertain scope, or action beyond analyst authority', 'Only after the patch window expires', 'Never, if the finding is high severity'], correct: 0, good: 'Correct. Escalation boundaries protect both response speed and analyst authority.', bad: 'Escalate when evidence, uncertainty, or authority requires it—not only after a deadline.' },
    ], task: 'Write a handoff sentence naming the edge appliance owner, target timing, interim control, escalation condition, and retest.' },
];

const MODULE_EIGHT_SOURCES_LIST = [
  {
    title: 'Common Vulnerability Scoring System v3.1: Specification Document',
    org: 'FIRST.org',
    url: 'https://www.first.org/cvss/v3.1/specification-document',
    note: 'Authoritative reference for CVSS scoring principles, including how context (exploitability, impact, scope) shapes the base score.',
  },
  {
    title: 'Known Exploited Vulnerabilities Catalog',
    org: 'CISA',
    url: 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog',
    note: 'Tracks vulnerabilities with active exploitation in the wild. Cross-reference findings against this list to prioritize active threats.',
  },
  {
    title: 'Guide to Enterprise Patch Management Planning: Preventive Maintenance for Technology (SP 800-40 Rev. 4)',
    org: 'NIST',
    url: 'https://csrc.nist.gov/pubs/sp/800/40/r4/final',
    note: 'Comprehensive patch and vulnerability management framework covering discovery, assessment, remediation, and compensating controls.',
  },
  {
    title: 'Common Weakness Enumeration (CWE)',
    org: 'MITRE',
    url: 'https://cwe.mitre.org/',
    note: 'Community-maintained catalog of software and hardware weakness types that underlie CVE-listed vulnerabilities and their classification.',
  },
  {
    title: 'Supplementary CompTIA Security+ domain crosswalk (developer draft)',
    org: 'CompTIA',
    url: 'https://www.comptia.org/certifications/security',
    note: 'Supplementary public reference only. The §2 crosswalk is a developer draft pending curriculum, compliance, and faculty review; this study aid is not an approval, affiliation, endorsement, or pass guarantee. The core lesson teaches transferable vulnerability-prioritization reasoning.',
  },
  {
    title: 'Stakeholder-Specific Vulnerability Categorization (SSVC)',
    org: 'CISA',
    url: 'https://www.cisa.gov/stakeholder-specific-vulnerability-categorization-ssvc',
    note: 'A real decision-tree prioritization methodology (exploitation status, technical impact, mission prevalence) — the formalized version of this lab\'s contextual-risk reasoning.',
  },
  {
    title: 'NIST Risk Management Framework (RMF)',
    org: 'NIST',
    url: 'https://csrc.nist.gov/projects/risk-management/about-rmf',
    note: 'Broader framework for risk assessment and treatment options (remediation, compensating controls, acceptance).',
  },
];

const MODULE_EIGHT_DEFAULT_STATE = {
  practiceComplete: false,
  practiceNotes: '',
  attempts: 0,
  score: 0,
  bestScore: 0,
  feedback: [],
  validationError: '',
  lastSubmittedAt: '',
  notes: '',
  lessonWork: {},
  labProgress: {},
  caseRecord: { status: '', affectedUser: '', affectedDevice: '', severity: '', disposition: '', escalation: '', escalateTo: '', notes: '', findings: {}, submitted: false, submittedAt: '', actionHistory: [] },
};

let moduleEightProveItShowMissing = false;

function moduleEightProveItRedoRequested() {
  return moduleEightUser?.openLabRedosByModuleKey?.['soc-08'] != null;
}

// '' until submitted; then 'review' while the latest attempt awaits faculty,
// 'graded' once an instructor has reviewed it without sending it back.
function moduleEightProveItReviewStatus() {
  if (!moduleEightState?.caseRecord?.submitted) return '';
  const attempt = moduleEightUser?.latestLabAttemptByKey?.[MODULE_EIGHT_PRIORITY_CATALOG_KEY];
  return caseRecordAttemptStatus(attempt);
}

function moduleEightProveItRedoFeedback() {
  if (!moduleEightProveItRedoRequested()) return '';
  const items = moduleEightUser.openLabRedosByModuleKey['soc-08'].feedback || [];
  return `<div class="m01-redo-feedback" role="note">
    <strong><i class="ri-feedback-line" aria-hidden="true"></i> Instructor feedback</strong>
    ${items.length
      ? `<ul>${items.map((item) => `<li>${item.item_label ? `<strong>${esc(item.item_label)}:</strong> ` : ''}${esc(item.comment || '')}</li>`).join('')}</ul>`
      : '<p>Your instructor returned this case without written notes. Use Message Instructor if you are not sure what to change.</p>'}
  </div>`;
}

function moduleEightProveItSpec() {
  return {
    formId: 'm08-assessment-form',
    panelId: 'm08-review-submission',
    caseId: MODULE_EIGHT_CASE_ID,
    userOptions: MODULE_EIGHT_ENTITY_ROSTER.users.map((entry) => ({ id: entry.id, text: entry.id })),
    deviceOptions: MODULE_EIGHT_ENTITY_ROSTER.devices.map((entry) => ({ id: entry.id, text: entry.id })),
    dispositionOptions: MODULE_EIGHT_DISPOSITION_OPTIONS,
    departmentOptions: MODULE_EIGHT_DEPARTMENT_OPTIONS,
    notesPlaceholder: 'Summarize which findings are current and applicable, what is reachable, the priority and why (not CVSS alone), owner and due date, and any accepted risk…',
    saveAttr: 'data-m08-save-proveit',
    submitAttr: 'data-m08-submit-proveit',
    lockedMessage: 'Module 9 stays locked until your instructor approves the submission.',
  };
}

// Prove It scoring: entity tiers 20, severity 15, disposition 20,
// escalation/routing up to 35, notes 10 — Module 01's weighting model. No
// extra domain findings existed on the old m08-assessment-form beyond the
// write-up, which is now the standard Analyst Work Notes field.
function moduleEightProveItPerformance() {
  const state = moduleEightState.caseRecord;
  const spec = moduleEightProveItSpec();
  const gateOk = missionNextAllLabsComplete(moduleEightState.labProgress, MODULE_EIGHT_ASSESSMENT_LAB_IDS);
  const missing = caseRecordMissing(state, { ...spec, extraMissing: gateOk ? [] : ['Mark both assessment labs and the required additional labs complete'] });

  const userTier = MODULE_EIGHT_ENTITY_ROSTER.users.find((entry) => entry.id === state.affectedUser)?.tier;
  const deviceTier = MODULE_EIGHT_ENTITY_ROSTER.devices.find((entry) => entry.id === state.affectedDevice)?.tier;
  const tierFit = (tier) => (tier === 'principal' ? 1 : tier === 'pivot' ? 0.5 : 0);
  const entityPoints = Math.round((tierFit(userTier) + tierFit(deviceTier)) * 10); // 0-20

  const severityOk = caseRecordSeverity(state) === MODULE_EIGHT_ANSWER_KEY.severity;
  const dispositionOk = caseRecordDisposition(state) === MODULE_EIGHT_ANSWER_KEY.disposition;
  const department = MODULE_EIGHT_DEPARTMENT_OPTIONS.find((option) => option.id === state.escalateTo) || null;
  const escalationRequiredOk = state.escalation === 'required';
  const bounced = escalationRequiredOk && department && department.fit < 40;
  const escalation = escalationRequiredOk && department && !bounced ? Math.round((department.fit / 100) * 35) : 0;
  const notesLen = (state.notes || '').trim().length;
  const notes = Math.round(Math.min(1, notesLen / 80) * 10);
  const score = entityPoints + (severityOk ? 15 : 0) + (dispositionOk ? 20 : 0) + escalation + notes;
  const criticalErrors = state.escalation === 'not-required' ? ['escalation-not-required'] : [];

  return {
    missing,
    score,
    breakdown: { affected_entity: entityPoints, severity: severityOk ? 15 : 0, disposition: dispositionOk ? 20 : 0, escalation, analyst_notes: notes },
    department, bounced,
    feedback: [
      entityPoints >= 20
        ? 'Affected entity/scope: correct — the validated internet-facing host and its owner.'
        : entityPoints > 0
          ? 'Affected entity/scope: partial credit — a related host/owner is supported by the evidence, but web-dmz-14 / p.diallo is the confirmed finding.'
          : 'Affected entity/scope: review the OpenVAS and WSUS evidence for the confirmed affected host and owner.',
      severityOk ? 'Severity: correct.' : 'Severity: review — a validated, internet-reachable, exploitable finding is Critical.',
      dispositionOk ? 'Disposition: correct.' : 'Disposition: review — the scan and patch-status evidence together validate an exploitable, reachable finding.',
      !escalationRequiredOk
        ? 'Routing: not applicable — escalation was set to not required.'
        : !department
          ? 'Routing: review — this case needs a department routed with the recorded evidence.'
          : department.fit >= 100
            ? `Routing: correct — ${department.text} is the best-fit department for this case.`
            : department.fit >= 40
              ? `Routing: accepted, but not the best fit — ${department.note}`
              : `Routing: returned — ${department.bounce || department.note}`,
    ],
    criticalErrors,
  };
}

let moduleEightState = null;
let moduleEightUser = null;
let moduleEightLearnItViewed = null;
let moduleEightQuizState = null;
let moduleEightAssessmentSelectedFindingId = '';
let moduleEightAssessmentState = null;
let moduleEightAssessmentFilters = {};
let moduleEightGuidedState = null;
let moduleEightGuidedAssessmentState = null;
let moduleEightGuidedSelectedFindingId = '';
let moduleEightGuidedFilters = {};
// Set when the learner explicitly asks to retake a knowledge check that the
// account already records as passed (see moduleEightQuizVerifiedElsewhere()).
let moduleEightQuizForceRetake = false;
let moduleEightReviewMode = false;

// A Prove It submit whose lab_attempts row never saved (recordProveItAttempt
// rollback, or proveItLatchIsStale on load): unlock the ticket so the student
// can send it again.
function moduleEightReopenUnsavedAssessment() {
  moduleEightState.caseRecord.submitted = false;
  moduleEightState.caseRecord.submittedAt = '';
  moduleEightState.completed = false;
  moduleEightSave();
}

function moduleEightLoad(user) {
  if (moduleEightUser?.email !== user?.email) moduleEightQuizForceRetake = false;
  if (moduleEightUser?.email !== user?.email) moduleEightLearnItViewed = null;
  moduleEightUser = user;
  moduleEightAssessmentState = SocM08AssessmentState.load(user, SocM08AssessmentData);
  moduleEightState = LabRuntime.loadCaseState(MODULE_EIGHT_LAB_ID, 'soc-08', user, MODULE_EIGHT_DEFAULT_STATE);
  moduleEightState.learnItStep = Number.isInteger(moduleEightState.learnItStep) ? Math.max(0, Math.min(moduleEightState.learnItStep, LearnItDecks['soc-08'].length)) : 0;
  moduleEightGuidedState = LabRuntime.loadCaseState('m08-guided-exposure-priority-v1', 'soc-08', user, {
    completed: false, caseRecord: { status: '', affectedUser: '', affectedDevice: '', severity: '', disposition: '', escalation: '', escalateTo: '', notes: '', findings: {}, submitted: false, submittedAt: '', actionHistory: [] },
  });
  if (moduleEightGuidedState.completed === true && !moduleEightGuidedState.caseRecord.submitted) { moduleEightGuidedState.caseRecord.submitted = true; moduleEightGuidedState.caseRecord.submittedAt ||= new Date().toISOString(); }
  moduleEightGuidedAssessmentState = SocM08AssessmentState.load(user, MODULE_EIGHT_GUIDED_FIXTURE);
  if (!Array.isArray(moduleEightState.feedback)) moduleEightState.feedback = [];
  if (!Array.isArray(moduleEightState.flags)) moduleEightState.flags = [];
  if (!moduleEightState.lessonWork || typeof moduleEightState.lessonWork !== 'object') moduleEightState.lessonWork = {};
  if (typeof moduleEightState.notes !== 'string') moduleEightState.notes = '';
  if (typeof moduleEightState.practiceNotes !== 'string') moduleEightState.practiceNotes = '';
  if (!moduleEightState.labProgress || typeof moduleEightState.labProgress !== 'object') moduleEightState.labProgress = {};
  // Backward compat: a pre-case-record submission only had `completed` +
  // `notes`. Preserve it as an already-submitted ITSM ticket so the student
  // still sees Lab Under Review / Lab Graded, never a reset or a crash.
  if (!moduleEightState.caseRecord || typeof moduleEightState.caseRecord !== 'object') {
    moduleEightState.caseRecord = {
      status: '', affectedUser: '', affectedDevice: '', severity: '', disposition: '', escalation: '', escalateTo: '',
      notes: moduleEightState.notes || '', findings: {}, submitted: Boolean(moduleEightState.completed),
      submittedAt: moduleEightState.lastSubmittedAt || '', actionHistory: [],
    };
  }
  ['status', 'affectedUser', 'affectedDevice', 'severity', 'disposition', 'escalation', 'escalateTo', 'notes'].forEach((key) => {
    if (typeof moduleEightState.caseRecord[key] !== 'string') moduleEightState.caseRecord[key] = '';
  });
  if (!moduleEightState.caseRecord.findings || typeof moduleEightState.caseRecord.findings !== 'object') moduleEightState.caseRecord.findings = {};
  if (!Array.isArray(moduleEightState.caseRecord.actionHistory)) moduleEightState.caseRecord.actionHistory = [];
  if (typeof moduleEightState.caseRecord.submitted !== 'boolean') moduleEightState.caseRecord.submitted = Boolean(moduleEightState.completed);
  // A returned attempt must not stay permanently unsubmittable.
  if (moduleEightProveItRedoRequested() && moduleEightState.caseRecord.submitted === true) {
    moduleEightState.caseRecord.submitted = false;
    moduleEightState.caseRecord.submittedAt = '';
    moduleEightSave();
  } else if (moduleEightState.caseRecord.submitted === true && (typeof proveItLatchIsStale === 'function' && proveItLatchIsStale(moduleEightUser, MODULE_EIGHT_CATALOG_LAB_KEYS))) {
    moduleEightReopenUnsavedAssessment();
  }

  // Initialize quiz state
  if (!moduleEightQuizState) {
    const previousQuestionIds = moduleEightState.lastQuizQuestionIds || [];
    const selection = selectQuizQuestions(MODULE_EIGHT_QUIZ_BANKS, { previousQuestionIds, shuffleOptions: true });
    moduleEightQuizState = {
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

  if (typeof markModuleContentOpened === 'function') markModuleContentOpened(user, 'soc-analyst', 'soc-08');
}

function moduleEightSave() {
  if (moduleEightUser && moduleEightState) LabRuntime.saveCaseState(MODULE_EIGHT_LAB_ID, 'soc-08', moduleEightUser, moduleEightState, SocKnowledgeCheck.saveOptions());
}

function moduleEightGuidedSave() {
  if (moduleEightUser && moduleEightGuidedState) LabRuntime.saveCaseState('m08-guided-exposure-priority-v1', 'soc-08', moduleEightUser, moduleEightGuidedState);
}

function moduleEightConcepts() {
  const topics = [
    ['ri-radar-line', 'Asset discovery', 'Start with an accountable inventory and ownership. An unknown or stale asset record weakens every later decision.'],
    ['ri-bug-line', 'Vulnerability assessment', 'Validate affected versions and scanner confidence before treating a finding as current exposure.'],
    ['ri-cloud-line', 'Environments', 'Internet reachability, identity boundaries, network paths, and business purpose change likelihood and impact.'],
    ['ri-scales-3-line', 'Analysis & prioritization', 'Combine severity with exploitability, exposure, asset criticality, controls, and threat evidence.'],
    ['ri-tools-line', 'Remediation', 'Assign an owner, due date, verification step, and safe exception path—not only a patch instruction.'],
    ['ri-code-box-line', 'Application security', 'Track vulnerable components into deployment and verify the running version, not merely the build manifest.'],
  ];
  return `<div class="m08-concept-grid">${topics.map((topic) => `<article><i class="${esc(topic[0])}" aria-hidden="true"></i><h3>${esc(topic[1])}</h3><p>${esc(topic[2])}</p></article>`).join('')}</div>
    <div class="m08-risk-model" aria-label="Contextual exposure prioritization model"><strong>Practical risk order</strong><span>Validate</span><i class="ri-arrow-right-line" aria-hidden="true"></i><span>Exploitability</span><i class="ri-add-line" aria-hidden="true"></i><span>Exposure</span><i class="ri-add-line" aria-hidden="true"></i><span>Business impact</span><i class="ri-subtract-line" aria-hidden="true"></i><span>Effective controls</span></div>`;
}

// The knowledge check counts as passed when the last Check had every answer right.
function moduleEightLessonCheckPassed(lesson, work) {
  return SocKnowledgeCheck.hasCheck(work) && lesson.questions.every((question, index) => Number(work.checkedAnswers[index]) === question.correct);
}

function moduleEightLessonLoop(lesson, index) {
  const work = moduleEightState.lessonWork[lesson.id] || { answers: {}, task: '', checked: false, taskComplete: false, feedback: [] };
  const kcKeys = SocKnowledgeCheck.indexKeys(lesson.questions);
  const kcPassed = moduleEightLessonCheckPassed(lesson, work);
  const feedback = SocKnowledgeCheck.summaryHtml(work, lesson.id, kcKeys, { passed: kcPassed, noticeClass: 'm08-lesson-feedback', noticePassed: work.checked === true });
  return `<details class="m08-lesson-loop mf-lesson" ${work.taskComplete ? '' : 'open'}><summary><span class="m08-lesson-number mf-lesson-number">${String(index + 1).padStart(2, '0')}</span><span class="mf-lesson-icon"><i class="${esc(lesson.icon || 'ri-book-2-line')}" aria-hidden="true"></i></span><span class="mf-lesson-title"><strong>${esc(lesson.title)}</strong><small>${lesson.minutes} minutes · ${work.taskComplete ? 'Complete — reopen to review' : 'Scenario → theory → check → applied task'}</small></span>${work.taskComplete ? '<span class="mf-lesson-done" aria-label="Lesson complete"><i class="ri-check-line" aria-hidden="true"></i></span>' : ''}<i class="ri-arrow-down-s-line mf-chevron" aria-hidden="true"></i></summary><div class="m08-lesson-loop-body mf-lesson-body"><section><p class="m08-kicker">Scenario</p><p>${esc(lesson.scenario)}</p></section><section><p class="m08-kicker">Theory</p><p>${esc(lesson.theory)}</p><p>Read more: <a href="https://www.first.org/cvss/v3.1/specification-document" target="_blank" rel="noopener noreferrer">FIRST: CVSS specification</a> · <a href="https://www.cisa.gov/known-exploited-vulnerabilities-catalog" target="_blank" rel="noopener noreferrer">CISA: Known Exploited Vulnerabilities Catalog</a></p></section><section><p class="m08-kicker">Knowledge check</p>${lesson.questions.map((question, qIndex) => `<fieldset class="m08-lesson-question"><legend>${qIndex + 1}. ${esc(question.prompt)}</legend>${question.options.map((option, optionIndex) => `<label><input type="radio" name="m08-lesson-${esc(lesson.id)}-${qIndex}" value="${optionIndex}" data-m08-lesson-answer data-lesson-id="${esc(lesson.id)}" data-question-index="${qIndex}" ${Number(work.answers?.[qIndex]) === optionIndex ? 'checked' : ''}><span>${esc(option)}</span></label>`).join('')}${SocKnowledgeCheck.slotHtml(work, lesson.id, String(qIndex))}</fieldset>`).join('')}${SocKnowledgeCheck.actionsHtml(work, { lessonId: lesson.id, checkAttr: 'data-m08-lesson-check="' + esc(lesson.id) + '"', checkClass: 'm08-lesson-check', firstLabel: 'Check this lesson', canRetry: SocKnowledgeCheck.hasCheck(work) && !kcPassed && !work.taskComplete })}${feedback}</section><section><p class="m08-kicker">Applied task</p><p>${esc(lesson.task)}</p><textarea rows="3" maxlength="500" data-m08-lesson-task="${esc(lesson.id)}" placeholder="Write a short analyst response…">${esc(work.task || '')}</textarea><button type="button" class="m08-lesson-task-button" data-m08-lesson-task-submit="${esc(lesson.id)}">${work.taskComplete ? 'Task saved' : 'Save applied task'}</button></section></div></details>`;
}

let moduleEightResetNote = null;

function moduleEightResettableLessons() {
  return MODULE_EIGHT_LESSON_LOOPS.filter((lesson) => {
    const work = moduleEightState?.lessonWork?.[lesson.id];
    // Before checkedAnswers existed, checked plus correct answers recorded a pass.
    const legacyPassed = work && work.checked === true && !SocKnowledgeCheck.hasCheck(work)
      && lesson.questions.every((question, index) => work.answers?.[index] !== undefined && Number(work.answers[index]) === question.correct);
    return work && !work.taskComplete && !legacyPassed && !moduleEightLessonCheckPassed(lesson, work)
      && (Object.keys(work.answers || {}).length > 0 || SocKnowledgeCheck.hasCheck(work) || work.checked === true);
  });
}

function moduleEightResetBar() {
  const count = moduleEightResettableLessons().length;
  const note = moduleEightResetNote ? `<p role="${moduleEightResetNote.ok ? 'status' : 'alert'}">${esc(moduleEightResetNote.text)}</p>` : '';
  return `<div class="m01-reset-bar" id="m08-reset-bar"><button type="button" class="m08-lesson-check" data-m08-reset-questions ${count ? '' : 'disabled'}>Reset questions</button><span>${count ? 'Clear answers in unfinished checks. Passed checks and applied task drafts are kept.' : 'No unfinished answers to reset.'}</span>${note}</div>`;
}

async function moduleEightResetQuestions() {
  // Settle previous writes first so an older snapshot cannot overwrite the reset.
  await LabRuntime.flushAllCaseStateWrites();
  const targets = moduleEightResettableLessons();
  if (!targets.length || !moduleEightUser || !moduleEightState) return { ok: true, count: 0 };
  const fields = ['answers', 'checked', 'checkedAnswers', 'qFeedback', 'checkSummary', 'feedback'];
  const snapshot = targets.map((lesson) => {
    const work = moduleEightState.lessonWork[lesson.id];
    const before = Object.fromEntries(fields.filter((key) => Object.prototype.hasOwnProperty.call(work, key)).map((key) => [key, work[key]]));
    SocKnowledgeCheck.retry(work, false);
    return { work, before };
  });
  let ok = false;
  try {
    ok = await new Promise((resolve) => {
      LabRuntime.saveCaseState(MODULE_EIGHT_LAB_ID, 'soc-08', moduleEightUser, moduleEightState, { onResult: (result) => resolve(result === true) });
    });
  } catch (_) { ok = false; }
  if (!ok) {
    snapshot.forEach(({ work, before }) => {
      fields.forEach((key) => { if (Object.prototype.hasOwnProperty.call(before, key)) work[key] = before[key]; else delete work[key]; });
    });
    moduleEightSave(); // Restore the local cache and queue the restored state for sync.
  }
  return { ok, count: targets.length };
}

function moduleEightConfirmReset(trigger) {
  if (!moduleEightResettableLessons().length || typeof MntModal === 'undefined') return;
  const backdrop = document.createElement('div');
  backdrop.className = 'm01-reset-backdrop';
  backdrop.innerHTML = `<div class="m01-reset-dialog" role="dialog" aria-modal="true" aria-labelledby="m08-reset-title"><h3 id="m08-reset-title">Reset your lesson answers?</h3><p>Answers and check feedback in unfinished checks will be cleared. Passed checks and your applied task drafts will stay.</p><div class="m01-reset-actions"><button type="button" class="m08-lesson-check" data-m08-reset-confirm>Reset questions</button><button type="button" class="m08-lesson-check" data-m08-reset-cancel>Cancel</button></div></div>`;
  let busy = false;
  let layer;
  const close = () => { if (busy) return; backdrop.remove(); layer.close(false); if (trigger?.isConnected) trigger.focus(); };
  backdrop.addEventListener('click', async (event) => {
    if (busy) return;
    if (event.target === backdrop || event.target.closest('[data-m08-reset-cancel]')) { close(); return; }
    const button = event.target.closest('[data-m08-reset-confirm]');
    if (!button) return;
    busy = true;
    button.disabled = true;
    backdrop.querySelector('[data-m08-reset-cancel]').disabled = true;
    button.textContent = 'Saving...';
    let result;
    try { result = await moduleEightResetQuestions(); } catch (_) { result = { ok: false }; }
    moduleEightResetNote = result.ok ? { ok: true, text: 'Questions reset. You can answer them again.' } : { ok: false, text: 'Could not save the reset. Your earlier answers are kept; check your connection and try again.' };
    busy = false;
    close();
    const lessons = document.getElementById('m08-lessons');
    if (lessons) lessons.outerHTML = moduleEightLessonLoopsView();
    document.querySelector('[data-m08-reset-questions]')?.focus();
  });
  document.body.appendChild(backdrop);
  layer = MntModal.open(backdrop.querySelector('[role="dialog"]'), { onEscape: close, initialFocus: backdrop.querySelector('[data-m08-reset-cancel]'), restoreFocus: null });
}

function moduleEightLessonLoopsView() {
  return `<section class="m08-lesson-loops" id="m08-lessons" aria-labelledby="m08-lessons-title"><div class="m08-panel-heading"><div><p class="m08-kicker">Four-part lesson loops · locked ledger preserved</p><h3 id="m08-lessons-title">Practice each vulnerability-prioritization skill</h3></div><span>4 lessons · 105 minutes</span></div>${moduleEightResetBar()}${MODULE_EIGHT_LESSON_LOOPS.map(moduleEightLessonLoop).join('')}</section>`;
}

function moduleEightGetSections() {
  // Server-verified modules (finished on another device, before the 09-27
  // lab rebuild, or by admin override) read complete instead of empty.
  const verified = moduleEightUser?.remoteVerifiedModuleProgress?.['soc-08'] === true;
  return [
    { id: 'lecture', title: 'Learn It', type: 'lecture', isComplete: true, scrollId: 'm08-lecture' },
    { id: 'guided-lab', title: 'Guided Lab', type: 'lab', isComplete: verified || moduleEightGuidedComplete(), scrollId: 'm08-guided-lab' },
    { id: 'assessment-lab', title: 'Assessment Lab', type: 'review', isComplete: verified || moduleEightState.completed, scrollId: 'm08-assessment-lab' },
    { id: 'review', title: 'Module Review', type: 'review', isComplete: true, scrollId: 'm08-review' },
    { id: 'sources', title: 'Sources & Further Reading', type: 'read', isComplete: null, scrollId: 'm08-sources', gated: false, supplemental: true },
  ];
}

function moduleEightGetQuickNavItems() {
  const items = [];
  MODULE_EIGHT_LESSON_LOOPS.forEach((lesson, index) => {
    const work = moduleEightState.lessonWork[lesson.id] || {};
    const isComplete = work.taskComplete === true;
    items.push({
      id: `m08-lesson-${esc(lesson.id)}`,
      title: lesson.title,
      kind: 'lesson',
      isComplete,
      scrollId: `m08-lesson-${esc(lesson.id)}`,
      lessonNumber: index + 1,
    });
  });
  items.push({
    id: 'm08-guided-lab',
    title: 'Guided Lab',
    kind: 'lab',
    isComplete: moduleEightGuidedComplete(),
    scrollId: 'm08-guided-lab',
  });
  items.push({
    id: 'm08-assessment-lab',
    title: 'Assessment Lab',
    kind: 'lab',
    isComplete: moduleEightState.completed === true,
    scrollId: 'm08-assessment-lab',
  });
  return items;
}

function moduleEightQuizQuestion(selected, index) {
  const question = selected.question;
  const userAnswerId = moduleEightQuizState?.answers?.[question.id];
  const answered = userAnswerId !== undefined;
  return `<fieldset class="m08-quiz-question" data-question-id="${esc(question.id)}">
    <legend><span>${index + 1}</span> ${esc(selected.conceptTitle)}: ${esc(question.prompt)}</legend>
    <div class="m08-quiz-options">
      ${selected.shuffledOptions.map((option) => `<label>
        <input type="radio" name="q-${esc(question.id)}" value="${esc(option.id)}" ${userAnswerId === option.id ? 'checked' : ''} data-m08-quiz-answer />
        <span>${esc(option.text)}</span>
      </label>`).join('')}
    </div>
  </fieldset>`;
}

// A knowledge check can read complete on the account (server-verified module,
// synced quiz detail, or knowledge-check evidence) while this browser holds no
// answers — another device did the work, or an admin override set it. Show a
// verified summary instead of a blank 0/N form; never fabricate answers.
function moduleEightQuizVerifiedElsewhere() {
  if (moduleEightQuizForceRetake || !moduleEightQuizState || moduleEightQuizState.scored) return false;
  if (Object.keys(moduleEightQuizState.answers || {}).length > 0) return false;
  return moduleEightUser?.remoteVerifiedModuleProgress?.['soc-08'] === true
    || moduleEightUser?.remoteModuleDetail?.['soc-08']?.quizPassed === true
    || moduleEightUser?.remoteModuleEvidence?.['soc-08']?.['knowledge-check'] === true;
}

function moduleEightQuizPanel() {
  if (!moduleEightQuizState?.selectedQuestions || moduleEightQuizState.selectedQuestions.length === 0) {
    return `<div class="m08-quiz-empty" id="m08-quiz-feedback" role="status">Loading quiz…</div>`;
  }
  if (moduleEightQuizVerifiedElsewhere()) {
    return `<form class="m08-quiz-form mf-quiz-form" id="m08-quiz-form" novalidate><section class="mf-score is-pass" id="m08-quiz-feedback" tabindex="-1" aria-live="polite"><p class="mf-kicker">Module knowledge check</p><h3>Already verified complete</h3><p>This knowledge check is recorded as passed on your account. It is never re-answered automatically on a new device or browser, so nothing is shown here that wasn't actually submitted.</p><button type="button" class="mf-score-retake" data-m08-quiz-retake>Retake this knowledge check</button></section></form>`;
  }

  const selected = moduleEightQuizState.selectedQuestions;
  const answered = Object.keys(moduleEightQuizState.answers || {}).length;
  const total = selected.length;

  let feedbackHtml = '';
  if (moduleEightQuizState.scored) {
    const passed = moduleEightQuizState.score >= 70;
    feedbackHtml = `<section class="m08-quiz-score mf-score ${passed ? 'm08-quiz-pass is-pass' : 'm08-quiz-remediate is-remediate'}" id="m08-quiz-feedback" tabindex="-1" aria-live="polite">
      <div class="m08-quiz-score-heading">
        <div>
          <p class="m08-kicker">Attempt ${moduleEightQuizState.attempts} · best ${moduleEightQuizState.bestScore}/100</p>
          <h3>${moduleEightQuizState.score}/100 — ${passed ? 'Knowledge verified' : 'Use feedback and retry'}</h3>
        </div>
        <span>${moduleEightQuizState.score}</span>
      </div>
      <ul class="m08-quiz-feedback-list">
        ${(moduleEightQuizState.feedback || []).map((fb) => `<li class="${fb.correct ? 'm08-quiz-feedback-correct' : 'm08-quiz-feedback-incorrect'}">
          <i class="ri-${fb.correct ? 'checkbox-circle-fill' : 'information-line'}" aria-hidden="true"></i>
          <div>
            <strong>${fb.questionId}</strong>
            <p>${esc(fb.message)}</p>
          </div>
        </li>`).join('')}
      </ul>
      ${!passed ? `<div class="m08-quiz-actions"><button type="button" class="m08-quiz-retry" data-m08-quiz-retry><i class="ri-refresh-line" aria-hidden="true"></i> Try different questions</button></div>` : ''}
    </section>`;
  } else if (answered === total) {
    feedbackHtml = `<div class="m08-quiz-ready" id="m08-quiz-feedback" role="status">All questions answered. Submit to check your responses.</div>`;
  } else {
    feedbackHtml = `<div class="m08-quiz-empty" id="m08-quiz-feedback" role="status">Answer all ${total} questions to submit.</div>`;
  }

  return `<form class="m08-quiz-form mf-quiz-form" id="m08-quiz-form" novalidate>
    <div class="m08-panel-heading mf-panel-heading"><div><p class="m08-kicker mf-kicker">Knowledge check</p><h3 id="m08-quiz-title" tabindex="-1">Test your understanding of vulnerability prioritization</h3></div><span>${answered}/${total} answered</span></div>
    ${selected.map((sel, idx) => moduleEightQuizQuestion(sel, idx)).join('')}
    <div class="m08-quiz-actions">
      <button class="m08-quiz-submit" type="submit" ${answered < total ? 'disabled' : ''}>
        <i class="ri-checkbox-circle-line" aria-hidden="true"></i> Check my answers
      </button>
    </div>
    ${feedbackHtml}
  </form>`;
}

function moduleEightVideoScript() {
  return '';
}

function moduleEightReview() {
  return `<section class="m08-review-section">
    <h3>Module concepts at a glance</h3>
    <ul>
      <li><strong>Contextual risk prioritization:</strong> Combine CVSS base score with exploitability evidence, reachability, business impact, and control strength. A higher base score is not automatically the highest priority.</li>
      <li><strong>False-positive validation:</strong> Live version verification on the affected asset takes precedence over scanner results. Confirm stale inventory joins, decommissioned systems, and unused code paths before accepting exposure.</li>
      <li><strong>Exposure and reachability:</strong> Internet-facing systems, systems accessible without authentication, and systems in production environments carry higher likelihood than isolated internal systems with compensating controls.</li>
      <li><strong>Compensating controls and time-boxing:</strong> Interim controls require an owner, a documented expiry date, and a planned retest. Without a defined exit, the exception becomes technical debt.</li>
      <li><strong>Remediation verification:</strong> An owner's claim or a ticket creation is not closure. Technical verification—retesting the version and confirming vulnerability absence—closes the loop.</li>
      <li><strong>Proportionate response:</strong> Remediation timeline should match risk. Active exploitation in a critical service warrants 24–48 hours; a staging environment with no customer data can use the standard patch window.</li>
    </ul>
    <h3>Before you continue</h3>
    <p>Assess findings using exploitability, exposure, and controls; validate scanner results against live evidence; and assign owners and expiry to compensating controls. Close findings with technical verification, then apply these skills in triage, tickets, and incident response.</p>
  </section>`;
}


const MODULE_EIGHT_ASSESSMENT_LAB_IDS = ['assessment-1', 'assessment-2', 'additional-1', 'additional-2'];

function moduleEightGuidedSteps() {
  return [
    { title: 'Read the ticket', body: 'Review the assigned asset and request before investigating.', lookFor: 'The case describes a scanner finding; local applicability still needs evidence.', lab: 'Confirm the case ID and requested prioritization handoff.', tab: 'case', target: '.m01-ticket-id' },
    { title: 'Start from the alert', body: 'Open the assigned finding and orient to its affected component and reported severity.', lookFor: 'The alert is a lead, not proof that the vulnerable service is exposed.', lab: 'Establish the starting finding.', tab: 'alerts', target: 'tr[data-m03e-select$=":alert:M08G-INCIDENT-001"]' },
    { title: 'Validate applicability', body: 'Check whether the affected version and service path exist on the named asset.', lookFor: 'Current component, version, and service evidence.', lab: 'A finding review tied to the case asset.', tab: 'alerts', target: '.m03e-table-wrap' },
    { title: 'Compare local risk', body: 'Weigh reachability, exploitability, business impact, and effective controls.', lookFor: 'Evidence that changes the urgency from what CVSS alone suggests.', lab: 'A proportionate remediation decision.', tab: 'evidence', target: '.m03e-table-wrap' },
    { title: 'Separate primary and contributing evidence', body: 'Identify which source directly establishes the affected service and which records only add context.', lookFor: 'A direct version or exposure record versus related asset or control context.', lab: 'Record findings with their evidentiary role.', tab: 'evidence', target: '.m03e-table-wrap' },
    { title: 'Set scope and decide', body: 'Choose the supported priority, disposition, escalation route, and responsible owner.', lookFor: 'A bounded conclusion that does not overstate scanner evidence.', lab: 'Complete the risk decision and handoff fields.', tab: 'case', target: '.m01-ticket-grid' },
    { title: 'Submit the ticket', body: 'Write the evidence and next action in the ITSM ticket, then submit to complete practice.', lookFor: 'A concise rationale, named owner, and verification step.', lab: 'Submit the ticket when your handoff is ready.', tab: 'case', target: '.m01-ticket-actions' },
  ];
}

function moduleEightGuidedLabPanel() {
  const s = MODULE_EIGHT_GUIDED_FIXTURE.scenario;
  const state = moduleEightGuidedAssessmentState || SocM08AssessmentState.normalize({}, MODULE_EIGHT_GUIDED_FIXTURE);
  const reviews = new Set((state.findingReviews || []).map((item) => item.findingId));
  const decisions = new Set((state.remediationDecisions || []).map((item) => item.findingId));
  const complete = moduleEightGuidedState?.caseRecord?.submitted === true;
  const steps = moduleEightGuidedSteps();
  // Move the console to the guide's tab only when the guide step changes; doing
  // it on every render yanked the learner off the tab they were working in.
  const guideStepIndex = Math.min(moduleEightGuidedState.guideStep || 0, steps.length - 1);
  if (!complete && m03eState('m08-guided').guideTabStep !== guideStepIndex) { m03eState('m08-guided').tab = steps[guideStepIndex].tab; m03eState('m08-guided').guideTabStep = guideStepIndex; moduleEightGuidedSave(); }
  const cr = moduleEightGuidedState.caseRecord;
  const quality = (value, expected, contributing = []) => !value ? 'missed' : value === expected ? 'captured' : contributing.includes(value) ? 'contributing' : 'missed';
  const noteQuality = (text) => { const n = (text || '').toLowerCase(); const direct = ['api-edge-31', 'n.owens'].some((v) => n.includes(v)); const evidence = /reach|expos|version|exploit|control|finding/.test(n); const action = /owner|patch|remediat|verify|due|retest/.test(n); return direct && evidence && action ? 'captured' : direct || evidence || action ? 'contributing' : 'missed'; };
  const debrief = complete ? guidedLabDebrief({ story: 'The case supports prioritizing the confirmed exposed service using current applicability, reachability, asset impact, and controls. A severity score alone does not establish local risk.', fields: [
    { name: 'Ticket status', status: quality(cr.status, 'in-progress', ['pending']), note: 'Keep the case active while remediation and verification remain open.' },
    { name: 'Affected user', status: quality(cr.affectedUser, 'n.owens', ['s.ivanov']), note: 'Name the accountable API service owner; the backend owner is supporting context.' },
    { name: 'Affected device', status: quality(cr.affectedDevice, 'api-edge-31', ['pay-api-09']), note: 'Name the exposed API edge; the restricted backend is contributing context.' },
    { name: 'Severity', status: quality(cr.severity, 'critical', ['high']), note: 'Base urgency on validated exposure and exploitability.' },
    { name: 'Disposition', status: quality(cr.disposition, 'validated-exploitable', ['validated-not-reachable']), note: 'State whether current evidence confirms applicability and reachability.' },
    { name: 'Escalation and department', status: cr.escalation === 'required' && cr.escalateTo === 'vulnerability-response' ? 'captured' : cr.escalation === 'required' && cr.escalateTo === 'service-owner-remediation' ? 'contributing' : 'missed', note: 'Route priority remediation to Vulnerability Response with service-owner coordination.' },
    { name: 'Evidence and handoff notes', status: noteQuality(cr.notes), note: 'Cite current version and exposure evidence, limits, owner, and technical verification.' },
  ], handoff: 'A strong handoff names the affected asset, cites current evidence, explains the risk decision and controls, assigns an owner and due date, and states what must be verified.' }) : '';
  const guide = guidedLabGuide('m08', steps, { step: moduleEightGuidedState.guideStep, docked: complete ? moduleEightGuidedState.guideDocked !== false : moduleEightGuidedState.guideDocked, prefix: 'm08-guided', submitted: complete, debriefHtml: debrief });
  const consoleHtml = moduleThreeConsoleHtml('m08-guided');
  return `<section class="m08-guided-case" id="m08-guided-lab-panel">
    <p class="m08-panel-instruction">Review the evidence, then decide which finding needs action first. Record your own priority and rationale in the case ticket.</p>
    ${complete ? '' : guide}
    <div class="m03e-console-host" id="m03e-console-m08-guided">${complete ? consoleHtml.replace('</header>', `${guide}</header>`) : consoleHtml}</div>
    <p class="m08-guided-case-status" role="status">${complete ? 'Practice submitted.' : `${moduleEightGuidedEvidenceReady() ? 'Finding review and decision captured. ' : 'Keep validating the evidence. '}Submit the ITSM ticket to complete this Guided Lab.`}</p>
  </section>`;
}

function moduleEightGuidedEvidenceReady() {
  const id = MODULE_EIGHT_GUIDED_FIXTURE.scenario.expectedPriority.findingId;
  const reviewed = (moduleEightGuidedAssessmentState?.findingReviews || []).some((item) => item.findingId === id);
  const decided = (moduleEightGuidedAssessmentState?.remediationDecisions || []).some((item) => item.findingId === id);
  return reviewed && decided;
}

// Instant Practice It score: each vulnerability-response competency counts equally.
function moduleEightGuidedScoreItems() {
  const state = moduleEightGuidedAssessmentState || {};
  const cr = moduleEightGuidedState.caseRecord;
  const id = MODULE_EIGHT_GUIDED_FIXTURE.scenario.expectedPriority.findingId;
  const reviewedIds = new Set((state.findingReviews || []).map((item) => item.findingId));
  const escalated = (state.actionHistory || []).some((item) => item.type === 'escalation' && item.details?.findingId === id);
  return [
    ['Validated the priority finding', reviewedIds.has(id)],
    ['Compared it with at least one other finding', reviewedIds.size >= 2],
    ['Recorded a remediation decision for it', (state.remediationDecisions || []).some((item) => item.findingId === id)],
    ['Routed it to an owner with a due date', escalated],
    ['Scoped the ticket to the exposed asset and its owner', cr.affectedDevice === MODULE_EIGHT_GUIDED_FIXTURE.scenario.expectedPriority.assetId && cr.affectedUser === MODULE_EIGHT_GUIDED_FIXTURE.scenario.expectedPriority.ownerId],
  ];
}
function moduleEightGuidedSubmit() {
  const cr = moduleEightGuidedState.caseRecord;
  if (cr.submitted) return;
  const at = new Date().toISOString();
  if (caseRecordMissing(cr, { departmentOptions: [{ id: 'vulnerability-response' }, { id: 'service-owner-remediation' }, { id: 'security-lead-review' }] }).length) {
    cr.showMissing = true;
  } else {
    const result = practiceResult(moduleEightGuidedScoreItems());
    cr.showMissing = false;
    cr.practiceResult = result;
    cr.actionHistory.push({ action: `Practice scored ${result.score}% (${result.passed ? 'pass' : 'not passed'})`, at });
    if (result.passed) {
      cr.submitted = true;
      cr.submittedAt = at;
      moduleEightGuidedState.completed = true; moduleEightGuidedState.guideStep = 3; moduleEightGuidedState.guideDocked = true;
    }
  }
  moduleEightGuidedSave();
  moduleEightRenderGuided();
}
function moduleEightGuidedComplete() {
  return moduleEightGuidedState?.caseRecord?.submitted === true;
}

function moduleEightGuidedRestart() {
  const cr = moduleEightGuidedState.caseRecord;
  moduleEightGuidedState.caseRecord = { ...cr, status: 'New', affectedUser: '', affectedDevice: '', severity: '', disposition: '', escalation: '', escalateTo: '', findings: {}, notes: '', submitted: false, submittedAt: '', practiceResult: null, showMissing: false, actionHistory: [] };
  moduleEightGuidedState.completed = false; moduleEightGuidedState.guideStep = 0; moduleEightGuidedState.guideDocked = false;
  moduleEightGuidedSave(); moduleEightRenderGuided();
}

function moduleEightRenderGuided() {
  const root = document.getElementById('m08-guided-lab-dynamic');
  if (!root) return;
  root.innerHTML = moduleEightGuidedLabPanel();
  MODULE_EIGHT_GUIDED_CONSOLE.wire(root);
  m03eAttachEditor('m08-guided');
  moduleEightPositionGuidedGuide(root);
}

function moduleEightPositionGuidedGuide(root = document.getElementById('m08-guided-lab-dynamic')) {
  const host = root?.querySelector('#m03e-console-m08-guided');
  const tip = root?.querySelector('#m08-guided-learn-tip');
  const workspace = host?.querySelector('.m03e-workspace');
  if (!host || !tip || !workspace) return;
  tip.classList.add('is-visible');
  if (moduleEightGuidedState.caseRecord.submitted || moduleEightGuidedState.guideDocked === true) {
    host.querySelector('header')?.append(tip);
    consoleGuidePosition(tip, workspace, null);
  } else {
    workspace.prepend(tip);
    consoleGuidePosition(tip, workspace, null);
  }
}
M03E_AFTER_RENDER['m08-guided'] = function () {
  const root = document.getElementById('m08-guided-lab-dynamic');
  const host = document.getElementById('m03e-console-m08-guided');
  if (!root || !host) return;
  if (!root.querySelector('#m08-guided-learn-tip')) {
    const complete = moduleEightGuidedState?.caseRecord?.submitted === true;
    const steps = moduleEightGuidedSteps();
    const cr = moduleEightGuidedState.caseRecord;
    const quality = (value, expected, contributing = []) => !value ? 'missed' : value === expected ? 'captured' : contributing.includes(value) ? 'contributing' : 'missed';
    const noteQuality = (text) => { const n = (text || '').toLowerCase(); const direct = ['api-edge-31', 'n.owens'].some((v) => n.includes(v)); const evidence = /reach|expos|version|exploit|control|finding/.test(n); const action = /owner|patch|remediat|verify|due|retest/.test(n); return direct && evidence && action ? 'captured' : direct || evidence || action ? 'contributing' : 'missed'; };
    const debrief = complete ? guidedLabDebrief({ story: 'The case supports prioritizing the confirmed exposed service using current applicability, reachability, asset impact, and controls. A severity score alone does not establish local risk.', fields: [
      { name: 'Ticket status', status: quality(cr.status, 'in-progress', ['pending']), note: 'Keep the case active while remediation and verification remain open.' },
      { name: 'Affected user', status: quality(cr.affectedUser, 'n.owens', ['s.ivanov']), note: 'Name the accountable API service owner; the backend owner is supporting context.' },
      { name: 'Affected device', status: quality(cr.affectedDevice, 'api-edge-31', ['pay-api-09']), note: 'Name the exposed API edge; the restricted backend is contributing context.' },
      { name: 'Severity', status: quality(cr.severity, 'critical', ['high']), note: 'Base urgency on validated exposure and exploitability.' },
      { name: 'Disposition', status: quality(cr.disposition, 'validated-exploitable', ['validated-not-reachable']), note: 'State whether current evidence confirms applicability and reachability.' },
      { name: 'Escalation and department', status: cr.escalation === 'required' && cr.escalateTo === 'vulnerability-response' ? 'captured' : cr.escalation === 'required' && cr.escalateTo === 'service-owner-remediation' ? 'contributing' : 'missed', note: 'Route priority remediation to Vulnerability Response with service-owner coordination.' },
      { name: 'Evidence and handoff notes', status: noteQuality(cr.notes), note: 'Cite current version and exposure evidence, limits, owner, and technical verification.' },
    ], handoff: 'A strong handoff names the affected asset, cites current evidence, explains the risk decision and controls, assigns an owner and due date, and states what must be verified.' }) : '';
    const guide = guidedLabGuide('m08', steps, { step: moduleEightGuidedState.guideStep, docked: complete ? moduleEightGuidedState.guideDocked !== false : moduleEightGuidedState.guideDocked, prefix: 'm08-guided', submitted: complete, debriefHtml: debrief });
    const tpl = document.createElement('template');
    tpl.innerHTML = guide;
    const fresh = tpl.content.querySelector('#m08-guided-learn-tip');
    if (fresh) root.prepend(fresh);
  }
  moduleEightPositionGuidedGuide(root);
};

const MODULE_EIGHT_GUIDED_CASE_ID = 'CASE-080849';

const MODULE_EIGHT_OPTIONAL_LABS = [
  { title: 'Patch Management and Vulnerability Remediation using WSUS', detail: 'Patch deployment and remediation practice', href: 'imported-labs/mission-next-labs/index.html#/track/vulnerability-management/project/vm-5/lab', labId: 'assessment-1' },
  { title: 'Network Vulnerability Scanning with OpenVAS', detail: 'OpenVAS scan interpretation and remediation', href: 'imported-labs/mission-next-labs/index.html#/track/vulnerability-management/project/vm-1/lab', labId: 'assessment-2' },
  { title: 'Web Application Vulnerability Detection with OWASP ZAP', detail: 'Web vulnerability discovery and review', href: 'imported-labs/mission-next-labs/index.html#/track/vulnerability-management/project/vm-4/lab', labId: 'additional-1' },
  { title: 'Web Application Security Assessment', detail: 'Application findings and risk assessment', href: 'imported-labs/mission-next-labs/index.html#/track/security-assessments/project/sa-3/lab', labId: 'additional-2' },
];

function moduleEightAdditionalLabs() {
  return `<div id="m08-additional-labs">${missionNextOptionalLabsSection(8, MODULE_EIGHT_OPTIONAL_LABS, moduleEightState.labProgress)}</div>`;
}

/* The Module 3 console carrying Modules 4–7 on this case, plus Exposure.
 * Findings and every kind of supporting evidence are Log Search tables. */
function moduleEightBuildConsoleData(fixture, caseId) {
  const s = fixture.scenario;
  const assetOf = (findingId) => s.findings.find((finding) => finding.id === findingId)?.assetId || '';
  const ownerOf = (assetId) => s.assetInventory.find((asset) => asset.assetId === assetId)?.ownerId || '';
  const row = (source, id, time, fields) => m03eRow(source, id, time.slice(0, 10), time.slice(11, 19), fields);
  const evidence = (source, item, assetId) => row(source, item.id, item.observedAt, {
    EventType: item.kind, Host: assetId, DeviceId: assetId, Account: ownerOf(assetId), FindingId: item.findingId || '', SourceNote: item.source, Result: item.kind, Detail: item.detail,
  });
  const events = [
    ...s.findings.map((f) => row('VulnerabilityFindings', f.id, f.observedAt, {
      EventType: 'vulnerability_finding', Host: f.assetId, DeviceId: f.assetId, Account: ownerOf(f.assetId), Product: f.product, Cve: f.cve, CvssScore: f.cvss.baseScore,
      CvssVector: f.cvss.vector, Scanner: f.scanner, Freshness: f.freshness.status, ScanAt: f.freshness.scanAt, Result: f.freshness.status, Detail: `${f.cve} · ${f.product} · CVSS ${f.cvss.baseScore}`,
    })),
    ...s.findingEvidence.map((e) => evidence('FindingEvidence', e, assetOf(e.findingId))),
    ...s.assetEvidence.map((e) => evidence('AssetEvidence', e, e.assetId)),
    ...s.incidentEvidence.map((e) => evidence('IncidentEvidence', e, assetOf(e.findingId))),
    ...s.riskAcceptanceEvidence.map((e) => evidence('RiskExceptionEvidence', e, assetOf(e.findingId))),
    // Scanner job context (native job log: scanner, mode, coverage, outcome) and remediation status (change tracker).
    ...(s.scanRuns || []).map((r) => row('ScanRuns', r.id, r.observedAt, { EventType: 'scan_run', Host: r.assetId, DeviceId: r.assetId, Account: ownerOf(r.assetId), Scanner: r.scanner, ScanMode: r.mode, Coverage: r.coverage, Result: r.outcome, Detail: r.detail })),
    ...(s.patchRecords || []).map((r) => row('PatchRecords', r.id, r.observedAt, { EventType: 'patch_status', Host: r.assetId, DeviceId: r.assetId, Account: ownerOf(r.assetId), ChangeId: r.changeId, Result: r.status, Detail: r.detail })),
  ];
  return {
    ...m03eBuildDataset({
      caseId,
      day: s.start.slice(0, 10),
      events,
      identities: [...new Set(s.assetInventory.map((asset) => asset.ownerId))].map((account) => ({ Account: account, DisplayName: account, Type: 'User', Department: 'Service owner', Owner: '—', Privileged: 'No', UsualSourceIp: '—', Notes: `Owns ${s.assetInventory.filter((asset) => asset.ownerId === account).map((asset) => asset.assetId).join(', ')}` })),
      ips: [],
      watchlists: {
        AssetInventory: { title: 'Asset inventory', rows: s.assetInventory.map((asset) => ({ AssetId: asset.assetId, Host: asset.hostname, Function: asset.function, Owner: asset.ownerId, Environment: asset.environment, Criticality: asset.criticality.tier, Zone: asset.reachability.zone })) },
      },
      alerts: [
        ...s.incidents.map((incident) => ({ id: incident.id, time: s.incidentEvidence.find((item) => item.incidentId === incident.id)?.observedAt || s.start, severity: 'High', title: incident.title, entities: [...new Set(incident.findingIds.map(assetOf))], rule: 'Open incident: validation and exposure review', query: 'VulnerabilityFindings\n| sort by CvssScore desc' })),
        ...(s.alertCandidates || []).map((alert) => ({ id: alert.id, time: alert.time, severity: alert.severity, title: alert.title, entities: alert.entities, rule: alert.rule, query: alert.query })),
      ],
    }),
    now: s.end,
  };
}
const MODULE_EIGHT_CONSOLE_DATA = moduleEightBuildConsoleData(SocM08AssessmentData, MODULE_EIGHT_CASE_ID);
const MODULE_EIGHT_GUIDED_CASE_MAP = {
  'M08-ASSESS-2026-09-27': 'M08-GUIDED-2026-09-27', 'm08-vulnerability-priority-assessment-v1': 'm08-guided-priority-actions-v1',
  'web-dmz-14': 'api-edge-31', 'web-dmz-14': 'api-edge-31', 'app-dmz-22': 'pay-api-09', 'app-dmz-22': 'pay-api-09',
  'p.diallo': 'n.owens', 'j.moreau': 's.ivanov', 'Apache HTTP Server': 'Northstar API Gateway', 'OpenSSL': 'Kestrel TLS Adapter', 'Microsoft SMBv1': 'Legacy Print Protocol',
  'CVE-2021-41773': 'LAB-VULN-041', 'CVE-2022-3786': 'LAB-VULN-052', 'CVE-2017-0144': 'LAB-VULN-063',
  'hr-portal-07': 'crm-int-12', 'hr-portal-07': 'crm-int-12', 'lab-build-03': 'dev-ci-04', 'lab-build-03': 'dev-ci-04', 'db-rep-11': 'db-anl-06', 'db-rep-11': 'db-anl-06',
  'a.okafor': 't.brandt', 'r.tanaka': 'l.mendes', 'm.haddad': 'k.osei', 'Employee self-service portal': 'Internal case-management portal', 'Isolated build runner': 'Sandboxed CI worker',
  'Reporting database replica': 'Analytics database replica', 'TLS configuration (legacy 3DES suites)': 'TLS configuration (legacy RC4 suites)', 'Jenkins': 'Foundry CI Server', 'PostgreSQL': 'Meridian SQL', 'OpenSSH': 'Harbor Shell Daemon',
  'CVE-2016-2183': 'LAB-VULN-071', 'CVE-2024-23897': 'LAB-VULN-072', 'CVE-2023-5868': 'LAB-VULN-073', 'CVE-2023-38408': 'LAB-VULN-074', 'CVE-2022-0778': 'LAB-VULN-075',
  'CHG-5521': 'CHG-6840', 'CHG-5530': 'CHG-6841', 'CHG-5533': 'CHG-6842', 'CHG-5538': 'CHG-6843', 'CHG-5540': 'CHG-6850', 'CHG-5541': 'CHG-6851', 'CHG-5542': 'CHG-6852', 'CHG-5543': 'CHG-6853', 'CHG-5544': 'CHG-6854', 'CHG-5545': 'CHG-6855', 'CHG-5546': 'CHG-6856', 'CHG-5547': 'CHG-6857', 'CHG-5548': 'CHG-6858', 'CHG-5549': 'CHG-6859', 'CHG-5550': 'CHG-6860', '2026-09-29': '2026-10-03', 'HR portal': 'case portal', '3DES': 'RC4', 'ssh-agent': 'key-agent', 'tcp/5432': 'tcp/3306', 'tcp/8080': 'tcp/9090', 'corp-vpn': 'staff-vpn', 'corp-lan': 'staff-lan',
  '2026-05-20': '2026-06-20',
  'M08-': 'M08G-', '2026-09-27': '2026-10-01', '2026-06-02': '2026-07-02',
};
function moduleEightGuidedClone(value) {
  if (typeof value === 'string') return Object.entries(MODULE_EIGHT_GUIDED_CASE_MAP).reduce((text, [from, to]) => text.split(from).join(to), value);
  if (Array.isArray(value)) return value.map(moduleEightGuidedClone);
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, moduleEightGuidedClone(item)]));
  return value;
}
const MODULE_EIGHT_GUIDED_FIXTURE = (() => {
  const fixture = moduleEightGuidedClone(SocM08AssessmentData);
  fixture.scenario.stateKey = 'm08-guided-priority-actions-v1';
  fixture.scenario.expectedPriority.findingId = 'M08G-FINDING-001';
  fixture.scenario.expectedPriority.assetId = 'api-edge-31';
  fixture.scenario.expectedPriority.ownerId = 'n.owens';
  fixture.scenario.expectedPriority.rationale = 'The guided case asks learners to validate a confirmed public API exposure and weigh asset impact, controls, and exploitability.';
  return fixture;
})();
const MODULE_EIGHT_GUIDED_CONSOLE_DATA = moduleEightBuildConsoleData(MODULE_EIGHT_GUIDED_FIXTURE, MODULE_EIGHT_GUIDED_CASE_ID);
const MODULE_EIGHT_DEVICES = SocM08AssessmentData.scenario.assetInventory.map((asset) => ({ id: asset.assetId, hostname: asset.hostname, platform: '—', role: asset.function, owner: asset.ownerId, zone: asset.reachability.zone, status: 'Online' }));
const MODULE_EIGHT_TOOL_FIXTURES = (() => {
  const s = SocM08AssessmentData.scenario;
  return {
    m04: SocConsoleTools.m04Fixture({ id: s.id, caseId: MODULE_EIGHT_CASE_ID, end: s.end, data: MODULE_EIGHT_CONSOLE_DATA }),
    m05: SocConsoleTools.m05Fixture({ id: s.id, stateKey: 'm08-endpoint-tools-v1', devices: MODULE_EIGHT_DEVICES, data: MODULE_EIGHT_CONSOLE_DATA }),
    m06: SocConsoleTools.m06Fixture({ id: s.id, lead: { id: 'M08-LEAD-001', type: 'vulnerability_findings', device: 'web-dmz-14', account: 'p.diallo', taskName: '—', observation: 'New scanner findings on production DMZ assets need validation and prioritization.' }, devices: MODULE_EIGHT_DEVICES.map((device) => device.id), data: MODULE_EIGHT_CONSOLE_DATA, timeStart: s.start, timeEnd: s.end }),
    m07: SocConsoleTools.m07Fixture({ id: s.id, stateKey: 'm08-mail-tools-v1', start: s.start, end: s.end }),
  };
})();
const MODULE_EIGHT_GUIDED_DEVICES = MODULE_EIGHT_GUIDED_FIXTURE.scenario.assetInventory.map((asset) => ({ id: asset.assetId, hostname: asset.hostname, platform: '—', role: asset.function, owner: asset.ownerId, zone: asset.reachability.zone, status: 'Online' }));
const MODULE_EIGHT_GUIDED_TOOL_FIXTURES = (() => {
  const s = MODULE_EIGHT_GUIDED_FIXTURE.scenario;
  return {
    m04: SocConsoleTools.m04Fixture({ id: s.id, caseId: MODULE_EIGHT_GUIDED_CASE_ID, end: s.end, data: MODULE_EIGHT_GUIDED_CONSOLE_DATA }),
    m05: SocConsoleTools.m05Fixture({ id: s.id, stateKey: 'm08-guided-endpoint-tools-v1', devices: MODULE_EIGHT_GUIDED_DEVICES, data: MODULE_EIGHT_GUIDED_CONSOLE_DATA }),
    m06: SocConsoleTools.m06Fixture({ id: s.id, lead: { id: 'M08G-LEAD-001', type: 'vulnerability_findings', device: 'api-edge-31', account: 'n.owens', taskName: '—', observation: 'A confirmed public API finding requires current evidence review and remediation prioritization.' }, devices: MODULE_EIGHT_GUIDED_DEVICES.map((device) => device.id), data: MODULE_EIGHT_GUIDED_CONSOLE_DATA, timeStart: s.start, timeEnd: s.end }),
    m07: SocConsoleTools.m07Fixture({ id: s.id, stateKey: 'm08-guided-mail-tools-v1', start: s.start, end: s.end }),
  };
})();

function moduleEightM04Tools() {
  moduleEightState.tools ||= {};
  if (!moduleEightState.tools.m04?.schemaVersion) moduleEightState.tools.m04 = SocM04AssessmentState.normalize({ assessment: moduleEightState.tools.m04 }, MODULE_EIGHT_TOOL_FIXTURES.m04).assessment;
  return moduleEightState.tools.m04;
}

const MODULE_EIGHT_CONSOLE = (() => {
  const save = () => moduleEightSave();
  const base = { save, rerender: () => moduleEightRenderAssessment(), console: () => m03eState('m08') };
  const fx = MODULE_EIGHT_TOOL_FIXTURES;
  return SocConsoleTools.mount('m08', {
    data: MODULE_EIGHT_CONSOLE_DATA,
    stateRoot: () => moduleEightState,
    save,
    title: 'SIEM & EXPOSURE PRIORITIZATION',
    ariaLabel: 'Module 08 vulnerability prioritization assessment console',
    sourceMappings: {
      VulnerabilityFindings: { native: 'Scanner findings export (JSON)', fields: [['observed', 'TimeGenerated'], ['asset', 'DeviceId'], ['product', 'Product'], ['cve', 'Cve'], ['cvss', 'CvssScore'], ['scanner', 'Scanner'], ['freshness', 'Freshness']] },
      FindingEvidence: { native: 'Finding validation records (JSON)', fields: [['observed', 'TimeGenerated'], ['finding', 'FindingId'], ['kind', 'EventType'], ['source', 'SourceNote'], ['detail', 'Detail']] },
      AssetEvidence: { native: 'Asset context records (JSON)', fields: [['observed', 'TimeGenerated'], ['asset', 'DeviceId'], ['kind', 'EventType'], ['source', 'SourceNote'], ['detail', 'Detail']] },
      ScanRuns: { native: 'Scanner job log (JSON)', fields: [['observed', 'TimeGenerated'], ['asset', 'DeviceId'], ['scanner', 'Scanner'], ['mode', 'ScanMode'], ['coverage', 'Coverage'], ['outcome', 'Result']] },
      PatchRecords: { native: 'Change tracker export (JSON)', fields: [['observed', 'TimeGenerated'], ['asset', 'DeviceId'], ['change', 'ChangeId'], ['status', 'Result']] },
      IncidentEvidence: { native: 'Incident triage records (JSON)', fields: [['observed', 'TimeGenerated'], ['finding', 'FindingId'], ['kind', 'EventType'], ['detail', 'Detail']] },
      RiskExceptionEvidence: { native: 'Risk review records (JSON)', fields: [['observed', 'TimeGenerated'], ['finding', 'FindingId'], ['kind', 'EventType'], ['detail', 'Detail']] },
    },
    packs: [
      { id: 'm04', ctx: { ...base, assessment: moduleEightM04Tools, fixture: fx.m04 } },
      { id: 'm05', ctx: { ...base, fixture: fx.m05, ...SocConsoleTools.embedded(() => moduleEightState, 'm05', SocM05AssessmentState.normalize, fx.m05, save) } },
      { id: 'm06', ctx: { ...base, fixture: fx.m06, ...SocConsoleTools.embedded(() => moduleEightState, 'm06', SocM06AssessmentState.normalize, fx.m06, save) } },
      { id: 'm07', ctx: { ...base, fixture: fx.m07, ui: {}, ...SocConsoleTools.embeddedBox(() => moduleEightState, 'm07', SocM07AssessmentState.normalize, fx.m07, save) } },
      { id: 'm08', ctx: {
        ...base, fixture: SocM08AssessmentData,
        ui: { get selectedFindingId() { return moduleEightAssessmentSelectedFindingId; }, set selectedFindingId(value) { moduleEightAssessmentSelectedFindingId = value; }, get filters() { return moduleEightAssessmentFilters; }, set filters(value) { moduleEightAssessmentFilters = value; } },
        box: { get state() { return moduleEightAssessmentState; }, set state(value) { moduleEightAssessmentState = value; } },
        store: (next) => SocM08AssessmentState.save(moduleEightUser, next, SocM08AssessmentData),
      } },
    ],
    caseView: () => moduleEightCaseTicket(),
    caseBadge: () => (moduleEightState.caseRecord.submitted ? ' <i class="ri-checkbox-circle-fill" aria-hidden="true"></i>' : ''),
  });
})();

function moduleEightGuidedM04Tools() {
  moduleEightGuidedState.tools ||= {};
  if (!moduleEightGuidedState.tools.m04?.schemaVersion) moduleEightGuidedState.tools.m04 = SocM04AssessmentState.normalize({ assessment: moduleEightGuidedState.tools.m04 }, MODULE_EIGHT_GUIDED_TOOL_FIXTURES.m04).assessment;
  return moduleEightGuidedState.tools.m04;
}
const MODULE_EIGHT_GUIDED_CONSOLE = (() => {
  const save = () => moduleEightGuidedSave();
  const base = { save, rerender: () => moduleEightRenderGuided(), console: () => m03eState('m08-guided') };
  const fx = MODULE_EIGHT_GUIDED_TOOL_FIXTURES;
  return SocConsoleTools.mount('m08-guided', {
    data: MODULE_EIGHT_GUIDED_CONSOLE_DATA, stateRoot: () => moduleEightGuidedState, save,
    title: 'GUIDED VULNERABILITY PRIORITIZATION', ariaLabel: 'Module 08 guided vulnerability prioritization console',
    packs: [
      { id: 'm04', ctx: { ...base, assessment: moduleEightGuidedM04Tools, fixture: fx.m04 } },
      { id: 'm05', ctx: { ...base, fixture: fx.m05, ...SocConsoleTools.embedded(() => moduleEightGuidedState, 'm05', SocM05AssessmentState.normalize, fx.m05, save) } },
      { id: 'm06', ctx: { ...base, fixture: fx.m06, ...SocConsoleTools.embedded(() => moduleEightGuidedState, 'm06', SocM06AssessmentState.normalize, fx.m06, save) } },
      { id: 'm07', ctx: { ...base, fixture: fx.m07, ui: {}, ...SocConsoleTools.embeddedBox(() => moduleEightGuidedState, 'm07', SocM07AssessmentState.normalize, fx.m07, save) } },
      { id: 'm08', ctx: { ...base, fixture: MODULE_EIGHT_GUIDED_FIXTURE,
        ui: { get selectedFindingId() { return moduleEightGuidedSelectedFindingId; }, set selectedFindingId(value) { moduleEightGuidedSelectedFindingId = value; }, get filters() { return moduleEightGuidedFilters; }, set filters(value) { moduleEightGuidedFilters = value; } },
        box: { get state() { return moduleEightGuidedAssessmentState; }, set state(value) { moduleEightGuidedAssessmentState = value; } },
        store: (next) => SocM08AssessmentState.save(moduleEightUser, next, MODULE_EIGHT_GUIDED_FIXTURE) } },
    ],
    caseView: () => { const html = caseRecordPane(moduleEightGuidedState.caseRecord, {
      caseId: MODULE_EIGHT_GUIDED_CASE_ID, ticketType: 'Exposure prioritization · Vulnerability Response',
      userOptions: [{ id: 'n.owens', text: 'n.owens · API service owner' }, { id: 's.ivanov', text: 's.ivanov · backend owner' }],
      deviceOptions: [{ id: 'api-edge-31', text: 'api-edge-31 · public API edge' }, { id: 'pay-api-09', text: 'pay-api-09 · restricted backend' }],
      dispositionOptions: MODULE_EIGHT_DISPOSITION_OPTIONS,
      departmentOptions: [{ id: 'vulnerability-response', text: 'Vulnerability Response' }, { id: 'service-owner-remediation', text: 'Service Owner Remediation' }, { id: 'security-lead-review', text: 'Security Lead Review' }],
      formId: 'm08-guided-case-form', saveAttr: 'data-m08-guided-save-case', submitAttr: 'data-m08-guided-submit-case', panelId: 'm08-guided-case-panel',
      notesPlaceholder: 'Explain finding validity, exposure and business context, remediation priority, owner, and the limit of any risk exception.',
      submitted: false, practiceSubmitted: true, practiceScored: true,
      practiceResult: moduleEightGuidedState.caseRecord.practiceResult, showMissing: moduleEightGuidedState.caseRecord.showMissing === true,
    }); return moduleEightGuidedState.caseRecord.submitted ? `${html}<button type="button" class="m01-reset" data-m08-guided-restart>Restart Guided Lab</button>` : html; },
  });
})();

function moduleEightCaseTicket() {
  const cr = moduleEightState.caseRecord;
  const spec = moduleEightProveItSpec();
  return `${caseRecordPane(cr, {
    ...spec,
    missing: caseRecordMissing(cr, spec),
    reviewStatus: moduleEightProveItReviewStatus(),
    beforeSubmitNote: "Check your answers first. Once you submit, you can't change the ticket until your instructor reviews it.",
    redoRequested: moduleEightProveItRedoRequested(),
    redoHtml: moduleEightProveItRedoFeedback(),
    showMissing: moduleEightProveItShowMissing,
  })}`;
}

function moduleEightAssessmentLabPanel() {
  return `<div class="m03e-panel" id="m08-prove-panel">
    <div class="m03e-brief"><p class="m03e-label">${caseRecordBriefLabel({ caseId: MODULE_EIGHT_CASE_ID }, 'FINDINGS REVIEW')}</p><p>Prioritize scanner findings by current applicability, reachability, asset value, incident evidence, and controls, not CVSS alone. Separate urgent work, assign owners and due dates, escalate or link supported incidents, and complete the ticket.</p></div>
    <div class="m03e-console-host" id="m03e-console-m08">${moduleThreeConsoleHtml('m08')}</div>
  </div>`;
}

function moduleEightRenderAssessment() {
  const root = document.getElementById('m08-assessment-lab-dynamic');
  if (!root) return;
  root.innerHTML = moduleEightAssessmentLabPanel();
  m03eAttachEditor('m08');
}

function moduleEightLearnItMarkup() {
  return LearnItCards.render({ deck: LearnItDecks['soc-08'], step: moduleEightState.learnItStep || 0, done: moduleEightState.learnItStep >= LearnItDecks['soc-08'].length, viewed: moduleEightLearnItViewed, prefix: 'm08', id: 'm08-learn-it', headingId: 'm08-learn-it-title', heading: 'Learn the key ideas', intro: 'Move through the ideas you will use in the lab.', readyText: 'Build the mental model one idea at a time.', label: 'LEARN IT', countLabel: 'ideas', readyCountLabel: `${LearnItDecks['soc-08'].length} QUICK IDEAS`, nextActionLabel: 'NEXT', finalActionLabel: 'FINISH' });
}

function viewModuleEight(user, program) {
  moduleEightLoad(user);
  const complete = moduleEightState.completed === true;
  const module = program.modules['soc-08'];
  const sections = moduleEightGetSections();
  const lectureOpen = moduleEightReviewMode || !sections[0].isComplete || moduleEightState.learnItStep < LearnItDecks['soc-08'].length;
  const guidedLabOpen = moduleEightReviewMode || !sections[1].isComplete;
  const assessmentLabOpen = moduleEightReviewMode || !sections[2].isComplete;
  const reviewOpen = moduleEightReviewMode;
  const quickNavItems = moduleEightGetQuickNavItems();

  return `<div class="m08-shell">
    ${moduleTopbar(user, program)}
    <div class="mquick-nav-layout">
      ${moduleProgressShell(sections, { reviewMode: moduleEightReviewMode })}
      <main class="m08-main mf-frame">
      <section class="m08-hero mf-hero" aria-labelledby="m08-title"><div><p class="m08-kicker mf-kicker">Module 08 · ${formatHandsOnDuration(module.durationMinutes)} · SOC prioritization</p><h1 id="m08-title">${esc(module.title)}</h1><p class="m08-lede mf-lede">Validate assigned findings, weigh exploitability, reachability, business impact, and controls, then prioritize and escalate them through the SOC workflow. Enterprise scanning governance, remediation-program ownership, and risk acceptance remain outside this module.</p></div><dl class="m08-progress mf-stats" aria-label="Saved Module 08 progress"><div><dt>Guided Lab</dt><dd>${moduleEightGuidedComplete() ? 'Complete' : 'Not started'}</dd></div><div><dt>Assessment Lab</dt><dd id="m08-status">${complete ? 'Complete' : moduleEightState.attempts ? 'In progress' : 'Not started'}</dd></div></dl></section>

      <details class="m08-section-collapsible mf-section" ${lectureOpen ? 'open' : ''}>
        <summary class="m08-section"><div class="m08-section-heading mf-section-heading"><span class="m08-section-badge mf-section-badge">1</span><div><p class="m08-kicker mf-kicker">Learn It</p><h2 id="m08-lecture">Vulnerability prioritization using contextual risk</h2></div><span class="mf-section-toggle" aria-hidden="true"><i class="ri-arrow-down-s-line"></i></span></div></summary>
        <div class="m08-section-body mf-section-body">
          <div id="m08-learn-it-root">${moduleEightLearnItMarkup()}</div><details class="m08-deep-dive mf-deep-dive"><summary>Deep Dive · reference notes and practice</summary>
          <section class="m08-section" id="m08-field-guide" aria-labelledby="m08-guide-title"><div class="m08-section-heading"><span>a</span><div><p class="m08-kicker">Field guide</p><h3 id="m08-guide-title">Treat vulnerability data as a decision input</h3></div></div><p class="m08-intro">The base score describes technical severity under standard assumptions. Your priority must also explain whether this instance is actually affected, reachable, exploitable, important, and protected.</p>${moduleEightConcepts()}${moduleEightLessonLoopsView()}</section>
          ${moduleEightVideoScript()}
          </details>
          ${SocFormativePractice.render('soc-08', MODULE_EIGHT_QUIZ_BANKS)}
        </div>
      </details>

      <details class="m08-section-collapsible mf-section mf-lab-section" ${guidedLabOpen ? 'open' : ''}>
        <summary class="m08-section"><div class="m08-section-heading mf-section-heading"><span class="m08-section-badge mf-section-badge">2</span><div><p class="m08-kicker mf-kicker">Practice It · Guided Lab</p><h2 id="m08-guided-lab">Vulnerability management practice</h2></div><span class="mf-section-toggle" aria-hidden="true"><i class="ri-arrow-down-s-line"></i></span></div></summary>
        <div class="m08-section-body mf-section-body">
          <div id="m08-guided-lab-dynamic">${moduleEightGuidedLabPanel()}</div>
        </div>
      </details>

      <details class="m08-section-collapsible mf-section" ${assessmentLabOpen ? 'open' : ''}>
        <summary class="m08-section"><div class="m08-section-heading mf-section-heading"><span class="m08-section-badge mf-section-badge">3</span><div><p class="m08-kicker mf-kicker">Prove It · Assessment Lab</p><h2 id="m08-assessment-lab">Independent vulnerability remediation review</h2></div><span class="mf-section-toggle" aria-hidden="true"><i class="ri-arrow-down-s-line"></i></span></div></summary>
        <div class="m08-section-body mf-section-body">
          <div id="m08-assessment-lab-dynamic">${moduleEightAssessmentLabPanel()}</div>
        </div>
      </details>
      ${moduleEightAdditionalLabs()}

      <details class="m08-section-collapsible mf-section" ${reviewOpen ? 'open' : ''}>
        <summary class="m08-section"><div class="m08-section-heading mf-section-heading"><span class="m08-section-badge mf-section-badge">5</span><div><p class="m08-kicker mf-kicker">Module Review</p><h2 id="m08-review">Key concepts and takeaways</h2></div><span class="mf-section-toggle" aria-hidden="true"><i class="ri-arrow-down-s-line"></i></span></div></summary>
        <div class="m08-section-body mf-section-body">${moduleEightReview()}</div>
      </details>

      <details class="m08-section-collapsible mf-section mf-section-supplemental" ${moduleEightReviewMode ? 'open' : ''}>
        <summary class="m08-section"><div class="m08-section-heading mf-section-heading"><span class="m08-section-badge mf-section-badge"><i class="ri-book-open-line" aria-hidden="true"></i></span><div><p class="m08-kicker mf-kicker">Sources &amp; Further Reading</p><h2 id="m08-sources">Authoritative references</h2></div><span class="mf-section-toggle" aria-hidden="true"><i class="ri-arrow-down-s-line"></i></span></div></summary>
        <div class="m08-section-body mf-section-body">${moduleSourcesBlock(MODULE_EIGHT_SOURCES_LIST)}</div>
      </details>
    </main>
    </div>
  </div>`;
}

function moduleEightHandleLabProgressChange() {
  moduleEightSave();
  moduleEightRender();
}

function moduleEightRender(focusId) {
  const lessonsRoot = document.getElementById('m08-lessons');
  if (lessonsRoot) lessonsRoot.outerHTML = moduleEightLessonLoopsView();
  const guidedRoot = document.getElementById('m08-guided-lab-dynamic');
  if (guidedRoot) {
    guidedRoot.innerHTML = moduleEightGuidedLabPanel();
    MODULE_EIGHT_GUIDED_CONSOLE.wire(guidedRoot);
    m03eAttachEditor('m08-guided');
    moduleEightPositionGuidedGuide(guidedRoot);
  }
  moduleEightRenderAssessment();
  const optionalRoot = document.getElementById('m08-additional-labs');
  if (optionalRoot) {
    optionalRoot.outerHTML = moduleEightAdditionalLabs();
    wireMissionNextLabGating(document.getElementById('m08-additional-labs'), moduleEightState.labProgress, moduleEightHandleLabProgressChange);
  }
  if (focusId) requestAnimationFrame(() => document.getElementById(focusId)?.focus());
  const status = document.getElementById('m08-status');
  if (status) status.textContent = moduleEightState.completed ? 'Complete' : 'In progress';
}

function moduleEightRenderQuiz(focusId) {
  const form = document.getElementById('m08-quiz-form');
  if (!form) return;
  form.innerHTML = moduleEightQuizPanel();
  if (focusId) requestAnimationFrame(() => document.getElementById(focusId)?.focus());
}

function wireModuleEightQuiz() {
  const form = document.getElementById('m08-quiz-form');
  if (!form || !moduleEightQuizState) return;

  form.addEventListener('change', (event) => {
    if (!event.target.hasAttribute('data-m08-quiz-answer')) return;
    const questionId = event.target.closest('[data-question-id]')?.dataset.questionId;
    if (questionId) {
      moduleEightQuizState.answers[questionId] = event.target.value;
      moduleEightRenderQuiz();
    }
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const answers = moduleEightQuizState.answers;
    const feedback = [];
    let correctCount = 0;

    moduleEightQuizState.selectedQuestions.forEach((selected) => {
      const question = selected.question;
      const userAnswerId = answers[question.id];
      const isCorrect = userAnswerId === question.correctId;
      if (isCorrect) correctCount++;
      feedback.push({
        questionId: question.id,
        correct: isCorrect,
        message: isCorrect ? question.feedbackCorrect : question.feedbackIncorrect,
      });
    });

    moduleEightQuizState.score = Math.round((correctCount / moduleEightQuizState.selectedQuestions.length) * 100);
    moduleEightQuizState.attempts += 1;
    moduleEightQuizState.bestScore = Math.max(moduleEightQuizState.bestScore || 0, moduleEightQuizState.score);
    moduleEightQuizState.feedback = feedback;
    moduleEightQuizState.scored = true;
    const passed = moduleEightQuizState.score >= 70;
    moduleEightQuizState.passed = passed;

    if (!passed) {
      moduleEightState.lastQuizQuestionIds = moduleEightQuizState.selectedQuestions.map((s) => s.question.id);
    }

    moduleEightSave();
    moduleEightRenderQuiz('m08-quiz-feedback');
  });

  form.addEventListener('click', (event) => {
    if (event.target.closest('[data-m08-quiz-retake]')) {
      event.preventDefault();
      moduleEightQuizForceRetake = true;
      form.innerHTML = moduleEightQuizPanel();
      return;
    }
    if (!event.target.closest('[data-m08-quiz-retry]')) return;
    event.preventDefault();
    const previousQuestionIds = moduleEightQuizState.selectedQuestions.map((s) => s.question.id);
    const selection = selectQuizQuestions(MODULE_EIGHT_QUIZ_BANKS, { previousQuestionIds, shuffleOptions: true });
    moduleEightQuizState = {
      selectedQuestions: selection.selectedQuestions,
      questionsByAnswer: selection.questionsByAnswer,
      answers: {},
      scored: false,
      attempts: moduleEightQuizState.attempts,
      score: 0,
      bestScore: moduleEightQuizState.bestScore,
      feedback: [],
      passed: false,
    };
    moduleEightRenderQuiz();
  });
}

function wireModuleEightLab() {
  const root = document.querySelector('.m08-shell');
  if (!root || !moduleEightState) return;

  const guidedRoot = document.getElementById('m08-guided-lab-dynamic');
  if (guidedRoot) { MODULE_EIGHT_GUIDED_CONSOLE.wire(guidedRoot); moduleEightPositionGuidedGuide(guidedRoot); }
  const assessmentRoot = document.getElementById('m08-assessment-lab-dynamic');
  if (assessmentRoot) MODULE_EIGHT_CONSOLE.wire(assessmentRoot);
  const additionalRoot = document.getElementById('m08-additional-labs');
  if (additionalRoot) wireMissionNextLabGating(additionalRoot, moduleEightState.labProgress, moduleEightHandleLabProgressChange);

  root.addEventListener('click', (event) => {
    if (event.target.closest('[data-m08-guided-restart]')) { event.preventDefault(); moduleEightGuidedRestart(); return; }
    if (event.target.closest('[data-m08-submit-proveit]')) { moduleEightFinalizeProveIt(); return; }
    if (event.target.closest('[data-m08-guided-submit-case]')) { event.preventDefault(); moduleEightGuidedSubmit(); return; }
    if (event.target.closest('[data-m08-guided-guide-next]')) { moduleEightGuidedState.guideStep = ((moduleEightGuidedState.guideStep || 0) + 1) % moduleEightGuidedSteps().length; moduleEightGuidedSave(); const tab = moduleEightGuidedSteps()[moduleEightGuidedState.guideStep].tab; document.querySelector(`[data-m03e-tab="m08-guided:${tab}"]`)?.click(); moduleEightRenderGuided(); return; }
    if (event.target.closest('[data-m08-guided-guide-collapse]')) { moduleEightGuidedState.guideDocked = !moduleEightGuidedState.guideDocked; moduleEightGuidedSave(); moduleEightRenderGuided(); return; }
    if (event.target.closest('[data-m08-guided-save-case]')) {
      event.preventDefault();
      moduleEightGuidedState.caseRecord.actionHistory.push({ action: 'Ticket updated', at: new Date().toISOString() });
      moduleEightGuidedState.completed = moduleEightGuidedComplete();
      moduleEightGuidedSave();
      moduleEightRenderGuided();
      return;
    }
    if (event.target.closest('[data-m08-save-proveit]')) {
      moduleEightState.caseRecord.actionHistory.push({ action: 'Saved case', at: new Date().toISOString() });
      moduleEightSave();
      moduleEightRender();
      return;
    }
    const resetQuestions = event.target.closest('[data-m08-reset-questions]');
    if (resetQuestions) { moduleEightConfirmReset(resetQuestions); return; }
    const lessonCheck = event.target.closest('[data-m08-lesson-check]');
    if (lessonCheck) {
      const lesson = MODULE_EIGHT_LESSON_LOOPS.find((item) => item.id === lessonCheck.dataset.m08LessonCheck);
      if (!lesson) return;
      const work = moduleEightState.lessonWork[lesson.id] ||= { answers: {}, task: '', checked: false, taskComplete: false, feedback: [] };
      const correct = lesson.questions.filter((question, index) => Number(work.answers[index]) === question.correct).length;
      work.checked = true;
      SocKnowledgeCheck.record(work, lesson.questions.map((question, index) => {
        const right = Number(work.answers[index]) === question.correct;
        return { key: String(index), ok: right, text: right ? question.good : question.bad };
      }), `${correct}/${lesson.questions.length} correct. ${correct === lesson.questions.length ? 'Now complete the applied task.' : 'Change the answers marked in red, then press Check again.'}`);
      moduleEightSave();
      moduleEightRender('m08-lessons');
      return;
    }
    const lessonRetry = event.target.closest('[data-soc-kc-retry]');
    if (lessonRetry) {
      const lesson = MODULE_EIGHT_LESSON_LOOPS.find((item) => item.id === lessonRetry.dataset.socKcRetry);
      const work = lesson && moduleEightState.lessonWork[lesson.id];
      if (work && SocKnowledgeCheck.retry(work, moduleEightLessonCheckPassed(lesson, work) || work.taskComplete === true)) {
        moduleEightSave();
        moduleEightRender('m08-lessons');
      }
      return;
    }
    const lessonTaskButton = event.target.closest('[data-m08-lesson-task-submit]');
    if (lessonTaskButton) {
      const lesson = MODULE_EIGHT_LESSON_LOOPS.find((item) => item.id === lessonTaskButton.dataset.m08LessonTaskSubmit);
      if (!lesson) return;
      const work = moduleEightState.lessonWork[lesson.id] ||= { answers: {}, task: '', checked: false, taskComplete: false, feedback: [] };
      const field = root.querySelector(`[data-m08-lesson-task="${lesson.id}"]`);
      work.task = field ? field.value : work.task;
      const correct = lesson.questions.every((question, index) => Number(work.answers[index]) === question.correct);
      if (!correct || work.task.trim().length < 35) {
        work.feedback = [`Finish the check with all ${lesson.questions.length} answers correct and write at least 35 characters for the applied task.`];
        work.checked = false;
      } else {
        work.taskComplete = true;
        work.feedback = ['Lesson complete. Your applied response is saved with this learner record.'];
        work.checked = true;
      }
      moduleEightSave();
      moduleEightRender('m08-lessons');
      return;
    }
  });

  root.addEventListener('input', (event) => {
    const lessonField = event.target.closest('[data-m08-lesson-task]');
    if (lessonField) {
      const lessonId = lessonField.dataset.m08LessonTask;
      const work = moduleEightState.lessonWork[lessonId] ||= { answers: {}, task: '', checked: false, taskComplete: false, feedback: [] };
      work.task = lessonField.value;
      moduleEightSave();
      return;
    }
    if (event.target.tagName === 'TEXTAREA' && event.target.name === 'notes' && event.target.closest('#m08-assessment-form') && !moduleEightState.caseRecord.submitted) {
      moduleEightState.caseRecord.notes = event.target.value;
      moduleEightSave();
      caseRecordRefreshPanel(moduleEightCaseTicket());
    }
  });

  root.addEventListener('change', (event) => {
    const input = event.target;
    const guidedTicketField = input.closest('[id$="m08-guided-case-form"] [name]');
    if (guidedTicketField && caseRecordApply(moduleEightGuidedState.caseRecord, guidedTicketField.name, guidedTicketField.value)) {
      moduleEightGuidedState.completed = moduleEightGuidedComplete();
      moduleEightGuidedSave();
      return;
    }
    if (input.matches('[data-m08-lesson-answer]')) {
      const work = moduleEightState.lessonWork[input.dataset.lessonId] ||= { answers: {}, task: '', checked: false, taskComplete: false, feedback: [] };
      work.answers[input.dataset.questionIndex] = Number(input.value);
      work.checked = false;
      moduleEightSave();
      const lessonDef = MODULE_EIGHT_LESSON_LOOPS.find((item) => item.id === input.dataset.lessonId);
      if (lessonDef) SocKnowledgeCheck.refresh(input.closest('details'), lessonDef.id, work, SocKnowledgeCheck.indexKeys(lessonDef.questions), { passed: moduleEightLessonCheckPassed(lessonDef, work), noticeClass: 'm08-lesson-feedback', noticePassed: false });
      const resetBar = document.getElementById('m08-reset-bar');
      if (resetBar) resetBar.outerHTML = moduleEightResetBar();
      return;
    }
    // Only the ITSM ticket form writes ticket fields (the Exposure forms reuse names like status/notes).
    if (input.name && input.closest('#m08-assessment-form') && !moduleEightState.caseRecord.submitted && caseRecordApply(moduleEightState.caseRecord, input.name, input.value)) {
      moduleEightState.caseRecord.actionHistory.push({ action: `Updated ${input.name}`, at: new Date().toISOString() });
      moduleEightSave();
      moduleEightRender();
    }
  });
}

// Snapshot of the records the student saved in the Prove It console, saved with
// the attempt for the instructor sheet. Read-only copy of the saved state;
// nothing here feeds the score.
function moduleEightAssessmentWork(state) {
  const copy = (value) => JSON.parse(JSON.stringify(value ?? null));
  const list = (value) => (Array.isArray(value) ? value : []);
  return {
    findingReviews: copy(list(state.findingReviews)),
    incidentLinks: copy(list(state.incidentLinks)),
    riskAcceptances: copy(list(state.riskAcceptances)),
    escalations: copy(list(state.escalations)),
    remediationDecisions: copy(list(state.remediationDecisions)),
    remediationTransitions: copy(list(state.remediationTransitions)),
  };
}

function moduleEightFinalizeProveIt() {
  if (moduleEightState.caseRecord.submitted) return;
  const missing = caseRecordMissing(moduleEightState.caseRecord, moduleEightProveItSpec());
  const huntState = SocM08AssessmentState.load(moduleEightUser, SocM08AssessmentData);
  const scored = SocM08AssessmentScorer.score(huntState, SocM08AssessmentData);
  const performance = { missing, score: scored.score, breakdown: scored.criteria, feedback: scored.review.feedback, criticalErrors: scored.criticalMisses || [] };
  if (performance.missing.length) {
    moduleEightProveItShowMissing = true;
    moduleEightRender('m08-review-submission');
    return;
  }
  moduleEightProveItShowMissing = false;
  const now = new Date().toISOString();
  moduleEightState.caseRecord.submitted = true;
  moduleEightState.caseRecord.submittedAt = now;
  moduleEightState.caseRecord.caseId = MODULE_EIGHT_CASE_ID;
  moduleEightState.caseRecord.scenarioId = SocM08AssessmentData.scenario.id;
  moduleEightState.caseRecord.reviewPayload = { ...JSON.parse(JSON.stringify(scored)), caseId: MODULE_EIGHT_CASE_ID, scenarioId: SocM08AssessmentData.scenario.id };
  moduleEightState.score = scored.score;
  moduleEightState.caseRecord.actionHistory.push({ action: 'Submitted case for faculty review', at: now });
  moduleEightState.attempts = (moduleEightState.attempts || 0) + 1;
  moduleEightState.lastSubmittedAt = now;
  moduleEightState.completed = true;
  moduleEightState.notes = moduleEightState.caseRecord.notes;
  if (!moduleEightState.flags.includes(MODULE_EIGHT_FLAG)) moduleEightState.flags.push(MODULE_EIGHT_FLAG);
  moduleEightSave();
  if (typeof recordProveItAttempt === 'function') {
    const caseSpec = moduleEightProveItSpec();
    const attemptFields = {
      state: 'complete',
      rubricVersion: 'soc-m08-prove-v1',
      score: performance.score,
      submittedAt: now,
      result: {
        kind: 'soc-prove',
        work: JSON.parse(JSON.stringify(huntState)),
        rubric_version: scored.rubricVersion,
        breakdown: performance.breakdown,
        feedback: performance.feedback,
        review_payload: moduleEightState.caseRecord.reviewPayload,
        critical_errors: performance.criticalErrors,
        case_record: moduleEightState.caseRecord,
        case_display: caseRecordDisplay(moduleEightState.caseRecord, caseSpec),
        case_summary: caseRecordSummary(moduleEightState.caseRecord, caseSpec),
        // Additive (admin Submission Sheet, 2026-10-17): the student's own finding
        // reviews, incident link, risk acceptance, escalation and remediation
        // decision. Never read by scoring.
        assessment_work: moduleEightAssessmentWork(huntState),
      },
    };
    recordProveItAttempt(moduleEightUser, MODULE_EIGHT_CATALOG_LAB_KEYS, attemptFields, () => {
      moduleEightReopenUnsavedAssessment();
      const status = document.getElementById('m08-status');
      if (status) status.textContent = 'In progress';
      moduleEightRender();
    });
  }
  if (typeof markModuleLabComplete === 'function') {
    MODULE_EIGHT_CATALOG_LAB_KEYS.forEach((labKey) => markModuleLabComplete(moduleEightUser, 'soc-analyst', 'soc-08', labKey));
  }
  const status = document.getElementById('m08-status');
  if (status) status.textContent = 'Complete';
  moduleEightRender();
}

function wireModuleEight() {
  const learnRoot = document.querySelector('.m08-shell');
  if (learnRoot) LearnItCards.wire(learnRoot, { prefix: 'm08', onStep: (step, action) => {
    moduleEightState.learnItStep = step;
    moduleEightLearnItViewed = null;
    moduleEightSave();
    const target = document.getElementById('m08-learn-it-root');
    if (target) target.innerHTML = moduleEightLearnItMarkup();
  }, onView: (index) => {
    moduleEightLearnItViewed = index;
    const target = document.getElementById('m08-learn-it-root');
    if (target) target.innerHTML = moduleEightLearnItMarkup();
  } });
  const reviewToggle = document.querySelector('[data-mnav-review-toggle]');
  if (reviewToggle) {
    reviewToggle.addEventListener('click', () => {
      moduleEightReviewMode = !moduleEightReviewMode;
      const isOpen = moduleEightReviewMode;
      reviewToggle.setAttribute('aria-pressed', isOpen);
      reviewToggle.querySelector('i').className = isOpen ? 'ri-close-line' : 'ri-file-list-line';
      const label = reviewToggle.querySelector('span');
      if (label) label.textContent = isOpen ? 'Close review' : 'Review module';
      document.querySelectorAll('.m08-section-collapsible').forEach((details) => {
        if (isOpen) details.setAttribute('open', '');
        else details.removeAttribute('open');
      });
    });
  }
  wireModuleEightQuiz();
  wireModuleEightLab();
}

registerModuleLab({ program: 'soc-analyst', moduleNumber: 8, moduleKey: 'soc-08', view: viewModuleEight, wire: wireModuleEight, sections: moduleEightGetSections });
