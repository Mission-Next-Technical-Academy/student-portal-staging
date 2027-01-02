/* Module 01 — beginner-first SOC foundations and a single guided triage.
 * All records and actions are fictional, browser-local simulations.
 */

const MODULE_ONE_LAB_ID = 'm01-first-soc-alert-v2';
const MODULE_ONE_FLAG = 'M01-FIRST-ALERT-TRIAGED';
const MODULE_ONE_CATALOG_LAB_KEY = 'lab-soc-environment';
const MODULE_ONE_ROUTE = '#/program/soc-analyst/module/1';
// Sign-in log pagination (moduleOneLogTable()) and the department-routing
// fit score below which routing is flagged `bounced` in the stored breakdown
// and the department's remediation note goes to the instructor. Prove It never
// blocks or kicks back a submit over routing (see moduleOneProveItPerformance()
// and MODULE_ONE_ESCALATION_LAB.departmentOptions in portal/data.js).
const MODULE_ONE_LOG_PAGE_SIZE = 10;
const MODULE_ONE_DEPARTMENT_BOUNCE_THRESHOLD = 40;
// Saved as lab_attempts.rubric_version on the Prove It; the server-side
// answer key for 'lab-soc-escalation' is loaded under this version.
const MODULE_ONE_PROVE_RUBRIC_VERSION = 'soc-m01-prove-v1';

const MODULE_ONE_SOURCES = [
  { title: 'Computer Security Incident Handling Guide (SP 800-61 Rev. 3)', org: 'NIST', url: 'https://csrc.nist.gov/pubs/sp/800/61/r3/final', note: 'Incident response preparation, detection, analysis, response, and improvement.' },
  { title: 'Cybersecurity Framework 2.0', org: 'NIST', url: 'https://www.nist.gov/cyberframework', note: 'A common vocabulary for managing cybersecurity risk and outcomes.' },
  { title: 'Incident Response Training', org: 'FIRST', url: 'https://www.first.org/education/training', note: 'Community education resources for incident response practice.' },
  { title: 'CompTIA Security+ exam objectives (public reference)', org: 'CompTIA', url: 'https://www.comptia.org/certifications/security', note: 'Supplementary public reference only. The §2 crosswalk is a developer draft pending curriculum, compliance, and faculty review; this study aid is not an approval, affiliation, endorsement, or pass guarantee.' },
];

const MODULE_ONE_DEFAULT_STATE = {
  reviewedEvidence: [],
  factTries: {},
  factWrong: [],
  factError: '',
  consoleStarted: false,
  consoleCompleted: false,
  guidedGuideStep: 0,
  guidedGuideDocked: false,
  workspaceSetupComplete: false,
  verdict: '',
  priority: '',
  phase: '',
  decision: '',
  rationale: '',
  notes: '',
  breakdown: null,
  feedback: [],
  validationError: '',
  lastSubmittedAt: '',
  attempts: 0,
  // Practice is deliberately the same job-shaped ITSM ticket as Prove It.
  // Its coaching reacts to what the learner opens and records, rather than
  // asking them to type facts back into a disguised quiz.
  practice: {
    status: 'in-progress', affectedUser: '', affectedDevice: '', severity: '',
    disposition: '', escalation: '', escalateTo: '', notes: '', actionHistory: [],
    viewedLogIds: [], expandedLogId: null, logPage: 1,
  },
  lessonWork: {},
  learnItStep: 0,
  sectionOpen: { checklist: false, foundations: true, lab: false, quiz: false, review: false, sources: false },
  quiz: { selectedQuestions: [], questionsByAnswer: {}, answers: {}, scored: false, attempts: 0, score: 0, bestScore: 0, feedback: [], passed: false },
  // Prove It: a fresh, minimal-guidance case worked in the same case-console
  // family as Practice It. The one graded artifact for Module 1.
  lab2: {
    completed: false, submitted: false, submittedAt: '',
    reviewedEvidence: [], intake: '', priority: '', containment: '', verdict: '',
    status: '', affectedUser: '', affectedDevice: '', escalation: '', escalateTo: '',
    notes: '', actionHistory: [], viewedLogIds: [], expandedLogId: null, logPage: 1,
    handoff: { observations: '', analysis: '', scope: '', nextAction: '' },
    validationError: '', attempts: 0, score: null, breakdown: null,
  },
};

let moduleOneState = null;
let moduleOneLearnView = null;
let moduleOneUser = null;
let moduleOneJustCorrect = '';
// Set when Submit Lab is pressed with items still missing, so the list is
// called out rather than the button silently refusing.
let moduleOneProveItShowMissing = false;
// True after a Prove It submit whose lab_attempts save failed, until the next try.
let moduleOneProveItSaveFailed = false;
// `email:evidence_key` already sent to module_completion_evidence this session.
const moduleOneEvidenceSent = new Set();
let moduleOneReviewMode = false;
let moduleOneLastSyncedDetail = null;

function moduleOneRemoteComplete() {
  return moduleOneUser?.remoteVerifiedModuleProgress?.['soc-01'] === true;
}

function moduleOneProveItRedoRequested() {
  return moduleOneUser?.openLabRedosByModuleKey?.['soc-01']?.labKey === 'lab-soc-escalation';
}

// '' until submitted; then 'review' while the latest attempt awaits faculty,
// 'graded' once an instructor has reviewed it without sending it back.
function moduleOneProveItReviewStatus() {
  if (!moduleOneState?.lab2?.submitted) return '';
  const attempt = moduleOneUser?.latestLabAttemptByKey?.['lab-soc-escalation'];
  return caseRecordAttemptStatus(attempt);
}

// Instructor per-item notes from a returned attempt, shown wherever the
// student works the case — not only on the program page's module card.
function moduleOneProveItRedoFeedback() {
  if (!moduleOneProveItRedoRequested()) return '';
  const items = moduleOneUser.openLabRedosByModuleKey['soc-01'].feedback || [];
  return `<div class="m01-redo-feedback" role="note">
    <strong><i class="ri-feedback-line" aria-hidden="true"></i> Instructor feedback</strong>
    ${items.length
      ? `<ul>${items.map((item) => `<li>${item.item_label ? `<strong>${esc(item.item_label)}:</strong> ` : ''}${esc(item.comment || '')}</li>`).join('')}</ul>`
      : '<p>Your instructor returned this case without written notes. Use Message Instructor if you are not sure what to change.</p>'}
    ${items.length && typeof markedLabLinkHtml === 'function' ? `<p>${markedLabLinkHtml('lab-soc-escalation', 'See these notes beside your answers')}</p>` : ''}
  </div>`;
}

// Prove It is Module 1's one graded artifact: a fresh case worked in the same
// case-console interface as Practice It, minimal guidance, submitted to the
// instructor. No live score is shown to the student — confirmation only.
function moduleOneFinalizeProveIt() {
  const performance = moduleOneProveItPerformance();
  if (moduleOneState.lab2.submitted) return;
  if (performance.missing.length) {
    moduleOneProveItShowMissing = true;
    moduleOneRenderReviewDynamic('m01-review-submission');
    return;
  }
  moduleOneProveItShowMissing = false;
  moduleOneProveItSaveFailed = false;
  moduleOneState.lab2.submitted = true;
  moduleOneState.lab2.submittedAt = new Date().toISOString();
  moduleOneState.lab2.completed = true;
  moduleOneState.lab2.score = performance.score;
  moduleOneState.lab2.breakdown = performance.breakdown;
  moduleOneState.lab2.actionHistory.push({ action: 'Submitted case for faculty review', at: moduleOneState.lab2.submittedAt });
  moduleOneSave();
  if (typeof recordProveItAttempt === 'function') {
    // case_display (2026-10-17, additive): the ticket rows with the labels the
    // student saw, so the instructor Submission Sheet never shows option ids.
    const scenario = MODULE_ONE_ESCALATION_LAB.scenario;
    const caseDisplay = typeof caseRecordDisplay === 'function'
      ? caseRecordDisplay(moduleOneState.lab2, { caseId: scenario.caseId || scenario.id, incidentIds: scenario.incidentId, dispositionOptions: MODULE_ONE_ESCALATION_LAB.verdictOptions, departmentOptions: MODULE_ONE_ESCALATION_LAB.departmentOptions })
      : undefined;
    // kind 'soc-prove' (2026-11-19): the database scores this work package
    // (case_record) against the lab's answer key at submit, as a staff-only
    // recommendation (migration 20261119204423). The rubric version names the
    // key it is scored with. recordProveItAttempt() (PR #79) passes these
    // fields to recordLabAttempt() unchanged and rolls the latch back on a
    // failed save.
    recordProveItAttempt(moduleOneUser, 'lab-soc-escalation', { state: 'complete', submittedAt: moduleOneState.lab2.submittedAt, score: performance.score, rubricVersion: MODULE_ONE_PROVE_RUBRIC_VERSION, result: { kind: 'soc-prove', breakdown: performance.breakdown, feedback: performance.feedback, critical_errors: performance.criticalErrors, case_record: moduleOneState.lab2, case_display: caseDisplay } }, () => {
      moduleOneState.lab2.submitted = false;
      moduleOneState.lab2.completed = false;
      moduleOneState.lab2.submittedAt = '';
      moduleOneState.lab2.actionHistory = moduleOneState.lab2.actionHistory.filter((item) => item.action !== 'Submitted case for faculty review');
      moduleOneProveItSaveFailed = true;
      moduleOneSave();
      moduleOneRenderReviewDynamic('m01-review-submission');
      moduleOneRefreshHeroProgress();
    }).then((saved) => {
      // The new append-only attempt supersedes the returned attempt in the
      // student UI. Faculty approval remains required by the server view.
      if (saved && moduleOneProveItRedoRequested()) delete moduleOneUser.openLabRedosByModuleKey['soc-01'];
      // Count the attempt and mark the lab complete only once the save landed.
      // recordProveItAttempt() resolves false after rolling back; no session
      // means nothing was sent, so there is nothing to roll back or wait for.
      if (saved) moduleOneCountProveItSubmit();
    });
    if (moduleOneUser?.userId && moduleOneUser?.trackCode) {
      moduleOneRenderReviewDynamic('m01-review-submission'); moduleOneRefreshHeroProgress();
      return;
    }
  }
  moduleOneCountProveItSubmit();
}

function moduleOneCountProveItSubmit() {
  moduleOneState.lab2.attempts = (moduleOneState.lab2.attempts || 0) + 1;
  moduleOneSave();
  if (typeof markModuleLabComplete === 'function') markModuleLabComplete(moduleOneUser, 'soc-analyst', 'soc-01', 'lab-soc-escalation');
  moduleOneSyncCompletion(); moduleOneRenderReviewDynamic('m01-review-submission'); moduleOneRefreshHeroProgress();
}

function moduleOneUnstickMissingAttempt(state, user) {
  if (!state?.lab2?.submitted || typeof proveItLatchIsStale !== 'function' || !proveItLatchIsStale(user, 'lab-soc-escalation')) return false;
  state.lab2.submitted = false;
  state.lab2.completed = false;
  state.lab2.submittedAt = '';
  return true;
}

function moduleOneLoad(user) {
  if (moduleOneUser?.email !== user?.email) moduleOneLearnView = null;
  moduleOneUser = user;
  moduleOneState = LabRuntime.loadCaseState(MODULE_ONE_LAB_ID, 'soc-01', user, MODULE_ONE_DEFAULT_STATE);
  if (!Array.isArray(moduleOneState.reviewedEvidence)) moduleOneState.reviewedEvidence = [];
  if (!Array.isArray(moduleOneState.factWrong)) moduleOneState.factWrong = [];
  if (!moduleOneState.factTries || typeof moduleOneState.factTries !== 'object') moduleOneState.factTries = {};
  if (!moduleOneState.lessonWork || typeof moduleOneState.lessonWork !== 'object') moduleOneState.lessonWork = {};
  if (!Number.isInteger(moduleOneState.guidedGuideStep) || moduleOneState.guidedGuideStep < 0) moduleOneState.guidedGuideStep = 0;
  if (typeof moduleOneState.guidedGuideDocked !== 'boolean') moduleOneState.guidedGuideDocked = false;
  if (moduleOneState.consoleCompleted) moduleOneState.guidedGuideDocked = true;
  if (!Number.isInteger(moduleOneState.learnItStep) || moduleOneState.learnItStep < 0) moduleOneState.learnItStep = 0;
  if (!moduleOneState.sectionOpen || typeof moduleOneState.sectionOpen !== 'object') moduleOneState.sectionOpen = { ...MODULE_ONE_DEFAULT_STATE.sectionOpen };
  Object.keys(MODULE_ONE_DEFAULT_STATE.sectionOpen).forEach((key) => { if (typeof moduleOneState.sectionOpen[key] !== 'boolean') moduleOneState.sectionOpen[key] = MODULE_ONE_DEFAULT_STATE.sectionOpen[key]; });
  if (!moduleOneState.quiz || typeof moduleOneState.quiz !== 'object') moduleOneState.quiz = JSON.parse(JSON.stringify(MODULE_ONE_DEFAULT_STATE.quiz));
  if (!moduleOneState.lab2 || typeof moduleOneState.lab2 !== 'object') moduleOneState.lab2 = JSON.parse(JSON.stringify(MODULE_ONE_DEFAULT_STATE.lab2));
  if (!moduleOneState.practice || typeof moduleOneState.practice !== 'object') moduleOneState.practice = JSON.parse(JSON.stringify(MODULE_ONE_DEFAULT_STATE.practice));
  ['status', 'affectedUser', 'affectedDevice', 'severity', 'disposition', 'escalation', 'escalateTo', 'notes'].forEach((key) => {
    if (typeof moduleOneState.practice[key] !== 'string') moduleOneState.practice[key] = MODULE_ONE_DEFAULT_STATE.practice[key] || '';
  });
  if (!Array.isArray(moduleOneState.practice.actionHistory)) moduleOneState.practice.actionHistory = [];
  if (!Array.isArray(moduleOneState.practice.viewedLogIds)) moduleOneState.practice.viewedLogIds = [];
  if (!Number.isFinite(moduleOneState.practice.logPage)) moduleOneState.practice.logPage = 1;
  if (typeof moduleOneState.lab2.completed !== 'boolean') moduleOneState.lab2.completed = false;
  if (typeof moduleOneState.lab2.submitted !== 'boolean') moduleOneState.lab2.submitted = false;
  // Local storage can retain an optimistic submission after its database
  // insert failed. Sign-in data is the database truth, so let the learner retry.
  if (moduleOneUnstickMissingAttempt(moduleOneState, user)) moduleOneSave();
  if (!Array.isArray(moduleOneState.lab2.reviewedEvidence)) moduleOneState.lab2.reviewedEvidence = [];
  if (!Array.isArray(moduleOneState.lab2.viewedLogIds)) moduleOneState.lab2.viewedLogIds = [];
  if (!Number.isFinite(moduleOneState.lab2.logPage)) moduleOneState.lab2.logPage = 1;
  // The phone-callback fact ('owner') has no log row — it's handed over,
  // not investigated (see MODULE_ONE_ESCALATION_LAB.scenario.evidence) — so
  // it can never be earned through the log-click mechanic below. Credit it
  // automatically so moduleOneProveItPerformance()'s "review every piece of
  // evidence" gate is actually satisfiable.
  if (!moduleOneState.lab2.reviewedEvidence.includes('owner')) moduleOneState.lab2.reviewedEvidence.push('owner');
  ['status', 'affectedUser', 'affectedDevice', 'escalation', 'escalateTo', 'notes'].forEach((key) => {
    if (typeof moduleOneState.lab2[key] !== 'string') moduleOneState.lab2[key] = MODULE_ONE_DEFAULT_STATE.lab2[key] || '';
  });
  if (!Array.isArray(moduleOneState.lab2.actionHistory)) moduleOneState.lab2.actionHistory = [];
  // Migrate untouched pre-Select Assessment Lab records. Do not alter a
  // learner's in-progress work, but a fresh case must require every choice.
  if (!moduleOneState.lab2.actionHistory.length && moduleOneState.lab2.status === 'in-progress') moduleOneState.lab2.status = '';
  if (!moduleOneState.lab2.handoff || typeof moduleOneState.lab2.handoff !== 'object') moduleOneState.lab2.handoff = { observations: '', analysis: '', scope: '', nextAction: '' };
  ['intake', 'priority', 'containment', 'verdict'].forEach((key) => { if (typeof moduleOneState.lab2[key] !== 'string') moduleOneState.lab2[key] = ''; });
  // The returned attempt remains immutable in lab_attempts, but its saved
  // case-state latch must not make the working case permanently unsubmitable.
  // Scope this reset to an open redo for this exact lab.
  if (moduleOneProveItRedoRequested() && moduleOneState.lab2.submitted === true) {
    moduleOneState.lab2.submitted = false;
    moduleOneState.lab2.submittedAt = '';
    moduleOneSave();
  }
  // `module_progress` historically recorded Module 01 as complete after a
  // coarse lab-only check. Do not manufacture the missing lesson, quiz, or
  // Lab 2 evidence from that record: the page must never show work complete
  // merely because another layer has a stale summary badge.
  const coachComplete = new URLSearchParams(location.search).get('coachComplete');
  if (coachComplete === 'm01-setup') {
    moduleOneState.workspaceSetupComplete = true;
    moduleOneSave();
    history.replaceState(null, '', location.pathname + location.hash);
  } else if (coachComplete === 'm01') {
    // Legacy external walkthrough completion is not an ITSM ticket submit.
    // Clear the old callback marker without completing the Guided Lab.
    history.replaceState(null, '', location.pathname + location.hash);
  }
  if (typeof markModuleContentOpened === 'function') markModuleContentOpened(user, 'soc-analyst', 'soc-01');
  return moduleOneState;
}

// Learners with saved answers keep the exact version they started. These are
// the original lesson checks from master before the 2026-12-15 content rewrite.
const MODULE_ONE_LEGACY_LESSON_QUESTIONS = {
  1: [
    {"id":"l1-q1","prompt":"Which of these scenarios best demonstrates a threat to confidentiality?","options":[{"id":"a","text":"A server crashes and takes an hour to restart."},{"id":"b","text":"An unauthorized person reads sensitive financial reports in a shared folder."},{"id":"c","text":"A hard drive fails and must be replaced."}],"correctId":"b","feedbackCorrect":"Confidentiality means only the right people can access information. Unauthorized access violates confidentiality.","feedbackIncorrect":"Confidentiality is about unauthorized access to information. Look for a scenario where someone reads or sees something they should not."},
    {"id":"l1-q2","prompt":"If an attacker changes employee salary records in a payroll system without permission, which protection has been violated?","options":[{"id":"a","text":"Confidentiality"},{"id":"b","text":"Integrity"},{"id":"c","text":"Availability"}],"correctId":"b","feedbackCorrect":"Integrity means data is accurate and trustworthy. Unauthorized changes violate integrity.","feedbackIncorrect":"Integrity means you can trust data to be accurate and unaltered. Unauthorized modification breaks that trust."},
    {"id":"l1-q3","prompt":"A ransomware attack encrypts the company email servers. Employees cannot access their mail for three days. What is most affected?","options":[{"id":"a","text":"Confidentiality"},{"id":"b","text":"Integrity"},{"id":"c","text":"Availability"}],"correctId":"c","feedbackCorrect":"Availability means systems work when needed. An encryption attack prevents access and use, affecting availability.","feedbackIncorrect":"When services or data cannot be used or accessed, availability is at risk. Unavailable systems harm operations."},
    {"id":"l1-q4","prompt":"In the Mission Next Labs sign-in scenario, which of the three protections should the SOC team be most concerned about?","options":[{"id":"a","text":"Confidentiality — the attacker might read j.santos' email."},{"id":"b","text":"Integrity — the attacker might change j.santos' permissions."},{"id":"c","text":"All three — the attacker has access to j.santos' account and can do anything an employee can do."}],"correctId":"c","feedbackCorrect":"A compromised account is a critical risk to all three protections. The attacker can read, modify, and interfere with operations.","feedbackIncorrect":"A single compromised account threatens all three CIA protections. The attacker now acts as the legitimate user."}
  ],
  2: [
    {"id":"l2-q1","prompt":"What is the primary purpose of a SOC?","options":[{"id":"a","text":"To operate security tools and generate reports."},{"id":"b","text":"To monitor for threats, detect suspicious activity, investigate, and coordinate response."},{"id":"c","text":"To approve or deny all user access requests."}],"correctId":"b","feedbackCorrect":"A SOC watches security signals continuously and acts on them. Its job is to detect and respond, not just operate tools.","feedbackIncorrect":"The core purpose of a SOC is the function: continuous monitoring, detection, investigation, and coordinated response to threats."},
    {"id":"l2-q2","prompt":"If Mission Next Labs' SIEM generates an alert every time a user fails to sign in once, what problem would the SOC face?","options":[{"id":"a","text":"Too many alerts, making it hard to find the real threats (false positive overload)."},{"id":"b","text":"Not enough alerts to catch attacks."},{"id":"c","text":"The SIEM would run out of storage."}],"correctId":"a","feedbackCorrect":"Alert fatigue from too many low-quality alerts makes it hard for analysts to focus on real threats. A good SIEM rule is specific enough to catch real patterns but not so broad that it floods the queue.","feedbackIncorrect":"Too many alerts that are not real threats overwhelm analysts and make them miss actual security problems. This is called false positive overload."},
    {"id":"l2-q3","prompt":"Which of these is most likely a SOC responsibility in a typical organization?","options":[{"id":"a","text":"Installing patches on all servers."},{"id":"b","text":"Reading alerts, deciding if they represent real threats, and handing off confirmed incidents to response teams."},{"id":"c","text":"Approving hardware purchases."}],"correctId":"b","feedbackCorrect":"The SOC triages alerts and investigates to determine what is real. Once an incident is confirmed, it hands off to responders who may have different expertise and authority.","feedbackIncorrect":"The SOC is the operational team that watches and first-responds to alerts. Look for the option that describes monitoring, deciding, and handing work to others."},
    {"id":"l2-q4","prompt":"Why is a SOC an operating function, not just a tool?","options":[{"id":"a","text":"Because it requires people, processes, and technology working together continuously."},{"id":"b","text":"Because every organization is required to have one by law."},{"id":"c","text":"Because SOCs only use expensive tools."}],"correctId":"a","feedbackCorrect":"A SOC is a function: the combination of people (analysts), processes (how decisions are made), and tools (the SIEM, EDR, etc.) working as a system.","feedbackIncorrect":"A SOC is not just a tool; it is people, processes, and technology. Tools are one part, but the real work is the function of monitoring and responding."},
    {"id":"l2-q5","prompt":"In the j.santos scenario, which part of the SOC function handles the investigation after the alert is generated?","options":[{"id":"a","text":"The detection rule that flagged eight failures plus one success."},{"id":"b","text":"The SIEM tool that stores the sign-in logs."},{"id":"c","text":"The analyst who reads the alert, gathers context, and decides next steps."}],"correctId":"c","feedbackCorrect":"Tools detect and record; people investigate and decide. The analyst is the core of the SOC function.","feedbackIncorrect":"The SIEM and rules are tools. The SOC function is what people do with that information — reading, deciding, and coordinating."}
  ],
  3: [
    {"id":"l3-q1","prompt":"What is the primary job of an entry-level SOC analyst?","options":[{"id":"a","text":"Verify alerts, gather evidence, decide if they represent real threats, and escalate confirmed incidents."},{"id":"b","text":"Revoke access, reset passwords, isolate devices, and clean up malware."},{"id":"c","text":"Write detection rules and tune the SIEM."}],"correctId":"a","feedbackCorrect":"Entry-level analysts triage and investigate. They hand off confirmed threats to specialists (responders, hunters, engineers) who have deeper authority and expertise.","feedbackIncorrect":"Entry-level analysts are investigators and triage specialists, not responders. Look for the option that describes reading alerts, gathering evidence, and handing off to others."},
    {"id":"l3-q2","prompt":"Why is escalation a successful handoff, not a failure?","options":[{"id":"a","text":"Because the analyst did not solve the problem alone."},{"id":"b","text":"Because the analyst validated the threat and handed it off to someone with more expertise or authority to act on it."},{"id":"c","text":"Because the alert is automatically considered closed."}],"correctId":"b","feedbackCorrect":"Escalation is successful when the analyst has verified a real threat and handed it off to the right team with clear evidence and recommendations. That is the analyst's job.","feedbackIncorrect":"Escalation means the analyst has done their job — they found something real and handed it to the right team to act. It is a success, not a failure."},
    {"id":"l3-q3","prompt":"In the j.santos scenario, what does the analyst do that the Identity Response team cannot do, and what does the Identity Response team do that the analyst cannot?","options":[{"id":"a","text":"Analyst verifies and documents; responder revokes access and resets credentials."},{"id":"b","text":"Analyst revokes access; responder documents."},{"id":"c","text":"Both roles do the exact same thing."}],"correctId":"a","feedbackCorrect":"The analyst gathers evidence and investigates. The responder has higher authority and can take containment actions like revoking sessions and resetting passwords. Division of responsibility keeps everyone accountable.","feedbackIncorrect":"Analysts and responders have different roles. Look for the option that separates investigation and documentation (analyst) from response actions (responder)."},
    {"id":"l3-q4","prompt":"If an analyst suspects a widespread malware infection affecting 50 devices, should they try to clean the devices themselves?","options":[{"id":"a","text":"Yes, to save time and resolve the incident faster."},{"id":"b","text":"No, they should document the evidence and escalate to the incident response or endpoint team that has the tools and authority for large-scale remediation."},{"id":"c","text":"It depends on whether the analyst likes malware analysis."}],"correctId":"b","feedbackCorrect":"An analyst's job is to verify and escalate. Large-scale response requires specialists with the right tools and authorization. The analyst ensures the handoff is clear and evidence is preserved.","feedbackIncorrect":"Entry-level analysts investigate and document. Specialized teams handle large containment operations. Escalation is the analyst's responsibility."},
    {"id":"l3-q5","prompt":"Which of these is a sign that an analyst has understood the escalation boundary correctly?","options":[{"id":"a","text":"The analyst tries to fix every alert without asking for help."},{"id":"b","text":"The analyst verifies a threat, documents it clearly, and hands it to the right team with a clear recommendation."},{"id":"c","text":"The analyst closes every alert as \"false positive\" to reduce work for responders."}],"correctId":"b","feedbackCorrect":"Correct escalation is verification + documentation + handoff to the appropriate team. That is the analyst's scope and their full responsibility.","feedbackIncorrect":"Boundary awareness means knowing what you should do (verify and document) and what you should hand off (response actions). Clear escalation serves the mission."}
  ],
  4: [
    {"id":"l4-q1","prompt":"What is the main difference between an event and an alert?","options":[{"id":"a","text":"An event is recorded; an alert is the system flagging that event as worth reviewing."},{"id":"b","text":"Events only happen on important systems; alerts apply to any system."},{"id":"c","text":"Events are faster to detect than alerts."}],"correctId":"a","feedbackCorrect":"Exactly. An event is just a recorded action. An alert means a detection rule has evaluated that action and flagged it as potentially significant.","feedbackIncorrect":"Events are facts that were recorded. Alerts are the system saying \"this event may deserve attention.\" Look for the option that distinguishes the recorded fact from the system's judgment."},
    {"id":"l4-q2","prompt":"In the j.santos scenario, which of these is an event?","options":[{"id":"a","text":"The detection rule that flagged eight failures in a row."},{"id":"b","text":"Each individual sign-in attempt that failed or succeeded."},{"id":"c","text":"The final decision to escalate to the Identity Response team."}],"correctId":"b","feedbackCorrect":"Right. Each failed sign-in is a recorded action—an event. The detection rule evaluates those events and generates an alert.","feedbackIncorrect":"An event is what actually happened and was recorded. Look for the raw action that the SIEM captured, not the rule's decision about it."},
    {"id":"l4-q3","prompt":"When does an alert become an incident?","options":[{"id":"a","text":"Immediately when the detection rule fires."},{"id":"b","text":"After an analyst has investigated and confirmed harmful activity."},{"id":"c","text":"Only if it affects more than three users or devices."}],"correctId":"b","feedbackCorrect":"An incident means confirmed or strongly suspected harmful activity. Investigation converts an alert (a question) into an incident (a finding).","feedbackIncorrect":"An alert is a lead that may or may not be real. An incident is confirmed harmful activity. The analyst's investigation determines when that transition happens."},
    {"id":"l4-q4","prompt":"Why is \"an alert is a question\" a useful way to think about it?","options":[{"id":"a","text":"Because alerts are confusing."},{"id":"b","text":"Because alerts don't confirm anything by themselves—they point to something worth checking."},{"id":"c","text":"Because alerts always have multiple correct answers."}],"correctId":"b","feedbackCorrect":"Exactly. An alert says \"could this be harmful?\" Investigation answers that question with \"yes,\" \"no,\" or \"benign.\"","feedbackIncorrect":"Think of it this way: alert = \"something may be wrong here,\" investigation = \"I checked—is it actually wrong?\""}
  ],
  5: [
    {"id":"l5-q1","prompt":"What is the primary job of a SIEM?","options":[{"id":"a","text":"To replace all other security tools so you don't need them anymore."},{"id":"b","text":"To centralize, normalize, and analyze events from many sources so analysts can correlate activity across tools."},{"id":"c","text":"To automatically block all suspicious activity without analyst review."}],"correctId":"b","feedbackCorrect":"A SIEM is a hub. It connects the dots by making events from many tools searchable together.","feedbackIncorrect":"A SIEM doesn't replace other tools; it pulls data from them. Its job is to make patterns visible across multiple sources."},
    {"id":"l5-q2","prompt":"In the j.santos scenario, which sources would generate events about the sign-in attempts?","options":[{"id":"a","text":"Only the identity system."},{"id":"b","text":"Only the EDR on j.santos' workstation."},{"id":"c","text":"The identity system, possibly the EDR, and network sensors at the gateway."}],"correctId":"c","feedbackCorrect":"Multiple sources see the same activity from different angles. The SIEM pulls all those views together.","feedbackIncorrect":"Think about everywhere a sign-in attempt would be recorded: the identity provider logs it, the endpoint may see a failed login, and the network may see the connection attempt."},
    {"id":"l5-q3","prompt":"Why do analysts use a SIEM instead of logging into each tool separately to read logs?","options":[{"id":"a","text":"Because dashboards are prettier than text logs."},{"id":"b","text":"Because a SIEM can correlate events across tools and build detection rules on the complete picture, which no single tool alone would see."},{"id":"c","text":"Because analysts are required to by law."}],"correctId":"b","feedbackCorrect":"The value of a SIEM is connection. One source gives one perspective; a SIEM shows patterns across perspectives.","feedbackIncorrect":"A SIEM's real power is making patterns visible across tools. Look for the option that mentions correlation or connecting data."},
    {"id":"l5-q4","prompt":"What is the difference between EDR and a SIEM?","options":[{"id":"a","text":"EDR monitors endpoints; a SIEM centralizes events from many sources including endpoints, networks, identity, and applications."},{"id":"b","text":"EDR is more important than a SIEM because endpoints are where attacks happen."},{"id":"c","text":"They do the same thing; the two words are interchangeable."}],"correctId":"a","feedbackCorrect":"EDR is one source of telemetry. A SIEM is the hub that pulls from EDR and many other sources.","feedbackIncorrect":"EDR = endpoint detection (one source). SIEM = central hub for all detection sources. They are related but different."},
    {"id":"l5-q5","prompt":"If a detection rule could only see identity logs, what might it miss in the j.santos case?","options":[{"id":"a","text":"Context about whether the endpoint was registered or managed by the company."},{"id":"b","text":"Whether the source IP has been used in other attacks elsewhere on the network."},{"id":"c","text":"Both A and B."}],"correctId":"c","feedbackCorrect":"A single source is blindered. A SIEM pulls from all sources to paint a complete picture.","feedbackIncorrect":"A rule that only sees identity logs misses endpoint context, network history, and correlations with other activity. Look for the broader answer."}
  ],
  6: [
    {"id":"l6-q1","prompt":"What is the first step of the triage loop?","options":[{"id":"a","text":"Immediately escalate to the response team."},{"id":"b","text":"Read the alert and understand what it claims happened."},{"id":"c","text":"Isolate the affected device or revoke the user account."}],"correctId":"b","feedbackCorrect":"You cannot verify or scope what you don't understand. Reading the alert is always the first step.","feedbackIncorrect":"Triage starts with understanding the alert. Look for the step that means \"read and comprehend.\""},
    {"id":"l6-q2","prompt":"In the j.santos scenario, what observable facts would the Verify step check?","options":[{"id":"a","text":"The analyst checks whether j.santos' manager approves of foreign sign-ins."},{"id":"b","text":"The analyst checks the raw sign-in logs to confirm the failures and success actually occurred as the alert claimed."},{"id":"c","text":"The analyst runs a malware scan on j.santos' device."}],"correctId":"b","feedbackCorrect":"Verify means confirming against observable evidence. The sign-in log is the observable record.","feedbackIncorrect":"Verify focuses on facts in the logs and tools, not opinions. Look for the option that means \"check the actual recorded events.\""},
    {"id":"l6-q3","prompt":"Which is a Scope question in triage?","options":[{"id":"a","text":"How long has j.santos' account been active?"},{"id":"b","text":"Is j.santos a system administrator, or a regular user in one department?"},{"id":"c","text":"When is j.santos' next scheduled vacation?"}],"correctId":"b","feedbackCorrect":"Scope means \"how much is affected?\" The role of the account matters because an admin compromise affects more systems than a regular user compromise.","feedbackIncorrect":"Scope = the size and breadth of the harm. Look for the option about how many systems or what level of access is at risk."},
    {"id":"l6-q4","prompt":"What is the difference between a true positive, benign positive, and false positive?","options":[{"id":"a","text":"They all mean the same thing; the words are interchangeable."},{"id":"b","text":"True positive = real and harmful; benign positive = real but authorized; false positive = the alert logic or data is wrong."},{"id":"c","text":"True positives are faster to investigate than benign positives."}],"correctId":"b","feedbackCorrect":"These three cover all outcomes. Knowing which one applies is the entire point of triage.","feedbackIncorrect":"The three classifications distinguish whether the alert found something real (true or benign) or found nothing real (false)."},
    {"id":"l6-q5","prompt":"In the j.santos case, why is it classified as a true positive and not a benign positive?","options":[{"id":"a","text":"Because the user is an important employee in the company."},{"id":"b","text":"Because the activity is real, but the user confirms they did not authorize it—it was not an expected or approved event."},{"id":"c","text":"Because it happened from a geographic location outside the country."}],"correctId":"b","feedbackCorrect":"Benign means real and authorized. If the user denies it, it's unauthorized—that makes it true positive (real and harmful).","feedbackIncorrect":"Benign positive = real but expected/approved. True positive = real but unauthorized/harmful. User confirmation is key here."}
  ],
  7: [
    {"id":"l7-q1","prompt":"Which combination of factors should most heavily influence whether an alert gets high or low priority?","options":[{"id":"a","text":"The SIEM's severity label alone determines priority; the analyst should follow it exactly."},{"id":"b","text":"The outcome (did it succeed?), what was affected (one account or many?), and business impact (is the asset critical?) together determine priority."},{"id":"c","text":"Priority should always match severity, or the SIEM tuning is broken."}],"correctId":"b","feedbackCorrect":"Exactly. Severity is potential harm; priority is urgency. An alert might have medium severity but low priority if the scope is small and the asset is not critical.","feedbackIncorrect":"Labels are guides, not law. Real priority depends on what actually happened (outcome), the scope (how many were affected), and whether the affected asset matters (business criticality)."},
    {"id":"l7-q2","prompt":"In the dev-server scenario, why is it correct for the analyst to escalate rather than try to investigate the server logs themselves?","options":[{"id":"a","text":"Escalation is always faster than investigation, so efficiency requires it."},{"id":"b","text":"The analyst respects the authority boundary—server access and response belong to the infrastructure team, not the SOC."},{"id":"c","text":"The analyst is lazy and should not be rewarded for avoiding work."}],"correctId":"b","feedbackCorrect":"Right. An entry-level analyst confirms what happened and hands it to the team with authority and expertise to respond. That is not laziness; that is correct boundaries.","feedbackIncorrect":"Escalation based on clear authority boundaries is a sign of a mature SOC. The analyst did their job (verify and document), and the responder does theirs (investigate and fix)."},
    {"id":"l7-q3","prompt":"An alert shows that 50 user accounts attempted unusual file access from a single IP in the same minute. A different alert shows one account signed in from an unexpected country once, and the user confirmed they were traveling. Which should be higher priority?","options":[{"id":"a","text":"The one-account sign-in, because sign-in alerts are always more important than file-access alerts."},{"id":"b","text":"The 50-account file access, because scope (50 accounts) suggests a broader threat than one expected sign-in."},{"id":"c","text":"They are tied in priority, so it does not matter which the analyst works first."}],"correctId":"b","feedbackCorrect":"Scope matters. Fifty accounts affected beats one account, especially when that one is explained. Larger scope = higher priority.","feedbackIncorrect":"Priority reflects urgency and impact. Look for the alert that affects more people or assets, or represents unconfirmed harm."},
    {"id":"l7-q4","prompt":"What is the difference between severity and priority?","options":[{"id":"a","text":"Severity is the potential harm if the activity is real; priority is how urgently the SOC should respond based on what we know now."},{"id":"b","text":"Severity and priority are the same thing; using two words is just redundant."},{"id":"c","text":"Priority is assigned by the SIEM; severity is decided by the analyst."}],"correctId":"a","feedbackCorrect":"Yes. A high-severity alert (could cause real harm) might be low priority if it is isolated, explained, and not urgent. Priority is what the SOC should do now.","feedbackIncorrect":"Severity = potential damage. Priority = how fast we need to move. A benign positive might be high severity (if it were real, it would be bad) but low priority (it is not real)."}
  ],
  8: [
    {"id":"l8-q1","prompt":"What are the six phases of a typical incident response lifecycle?","options":[{"id":"a","text":"Report, verify, escalate, fix, close, archive."},{"id":"b","text":"Prepare, Detect & Analyze, Contain, Eradicate, Recover, Learn."},{"id":"c","text":"Alert, triage, response, remediation, follow-up."}],"correctId":"b","feedbackCorrect":"Correct. Those six phases cover before an incident (Prepare), during active response (Contain, Eradicate, Recover), and afterward (Learn).","feedbackIncorrect":"The standard framework is Prepare, Detect & Analyze, Contain, Eradicate, Recover, Learn. Different organizations may use slightly different names, but the work is the same."},
    {"id":"l8-q2","prompt":"Which phase or phases does triage primarily occur in?","options":[{"id":"a","text":"Only in the Prepare phase, before any incident happens."},{"id":"b","text":"Mainly during Detect & Analyze; the analyst verifies and decides whether response is needed, then hands off to responders."},{"id":"c","text":"During Eradicate and Recover, when the response team is actively fixing the problem."}],"correctId":"b","feedbackCorrect":"Exactly. Triage is the analytical work that determines whether an alert is real. Once it is confirmed, the incident moves into Contain and Eradicate phases.","feedbackIncorrect":"Triage is the SOC analyst's primary responsibility, and it happens during Detect & Analyze. Triage decides whether response is needed and gives responders a clear starting point."},
    {"id":"l8-q3","prompt":"In the database replication scenario, which phase was the SOC team in when they generated the alert?","options":[{"id":"a","text":"Prepare."},{"id":"b","text":"Detect & Analyze."},{"id":"c","text":"Contain."}],"correctId":"b","feedbackCorrect":"Right. Detecting the replication lag and analyzing whether it is real or significant is the Detect & Analyze phase.","feedbackIncorrect":"The SOC team detected the problem through the alert and began analyzing it. That is Detect & Analyze. The database team's investigation and fix work comes after."},
    {"id":"l8-q4","prompt":"Why does the Prepare phase matter if the incident has not happened yet?","options":[{"id":"a","text":"Preparation has no real impact; organizations should skip it and go straight to response when incidents happen."},{"id":"b","text":"Preparation establishes roles, runbooks, access, playbooks, and tooling so the team can respond faster and more reliably when an incident occurs."},{"id":"c","text":"Preparation is only for security experts; entry-level analysts do not participate."}],"correctId":"b","feedbackCorrect":"Correct. Good preparation means clear procedures, assigned roles, and tested tooling. Bad preparation means chaos and improvisation during an actual incident.","feedbackIncorrect":"Every part of the incident response lifecycle matters. Preparation is foundational—without it, Detect & Analyze is the first time the team coordinates, and that is too late."}
  ],
  9: [
    {"id":"l9-q1","prompt":"Which of these should always be included in a SOC case note?","options":[{"id":"a","text":"A story about how the analyst discovered the alert, personal opinions, and a guess about what the attacker wanted."},{"id":"b","text":"What happened (facts and timeline), who is affected, the strongest evidence, classification, priority, and recommended next action."},{"id":"c","text":"Only the verdict (true positive or false positive) and the name of the person who should investigate next."}],"correctId":"b","feedbackCorrect":"Exactly. A complete case note has facts, people, evidence, decision, urgency, and direction. The next person can read it and act without calling you back.","feedbackIncorrect":"A case note is a handoff document. It must have enough detail that someone else can understand what you found and act on it immediately without re-investigating."},
    {"id":"l9-q2","prompt":"In the j.santos case note, why is \"Assumption noted: the device ownership is unknown\" important?","options":[{"id":"a","text":"Because assumptions and facts should not be mixed—mixing them confuses responders and can lead to wrong actions."},{"id":"b","text":"Because the analyst is admitting they did not finish the job."},{"id":"c","text":"Because it is polite to apologize in a case note."}],"correctId":"a","feedbackCorrect":"Separating facts from assumptions lets the responder know what you verified and what still needs investigation. It builds confidence in the handoff.","feedbackIncorrect":"Clarity matters. Responders need to know: what did the analyst verify (facts), what is still uncertain (assumptions), and what should the responder investigate next."},
    {"id":"l9-q3","prompt":"What problem would happen if the j.santos case note did not include the specific times (09:02, 09:09:41, 09:14)?","options":[{"id":"a","text":"None; times are not necessary in case notes."},{"id":"b","text":"The responder would not know in what order events occurred, could confuse the timeline, and might make wrong containment decisions."},{"id":"c","text":"It would make the case note shorter and easier to read."}],"correctId":"b","feedbackCorrect":"Timeline is critical. The sequence and timing of events can change the meaning. Was the successful sign-in minutes after the failures (suggests an attacker), or hours later (suggests different causes)?","feedbackIncorrect":"Timestamps anchor a case note to reality. Without them, the responder might reconstruct the timeline wrong and respond incorrectly."},
    {"id":"l9-q4","prompt":"What is the purpose of stating the recommended next action (e.g., \"revoke the session and reset the password\") in the case note?","options":[{"id":"a","text":"To tell the responder exactly what to do and remove their need to think."},{"id":"b","text":"To give the responder a clear starting point based on your investigation, so they can act immediately without re-investigating or calling back for details."},{"id":"c","text":"To make the case note longer and more impressive."}],"correctId":"b","feedbackCorrect":"You investigated; you recommend based on your findings. The responder can execute immediately, overriding your recommendation only if they discover something new.","feedbackIncorrect":"Clear recommendations save time and reduce errors. The responder benefits from your investigation and can act on your evidence without starting from scratch."}
  ]
};

// Saves lesson answers and reports a failed server write (the browser copy is
// kept either way) so a learner is never left thinking a lost save counted.
let moduleOneLessonSaveFailed = false;

function moduleOneLessonRecord(lessonNumber) {
  const key = String(lessonNumber);
  if (!moduleOneState.lessonWork[key]) moduleOneState.lessonWork[key] = {};
  return moduleOneState.lessonWork[key];
}

// Old saved answers have no version marker. Lock their lesson to its old
// questions before changing anything, including when a learner retries.
function moduleOneLessonQuestionVersion(work) {
  if (work.questionVersion === 1 || work.questionVersion === 2) return work.questionVersion;
  return work.checked === true || Object.keys(work.answers || {}).length || Object.keys(work.checkedAnswers || {}).length ? 1 : 2;
}

function moduleOneLessonQuestions(lesson, work) {
  return moduleOneLessonQuestionVersion(work) === 1
    ? (MODULE_ONE_LEGACY_LESSON_QUESTIONS[lesson.number] || lesson.knowledgeCheck?.questions || [])
    : (lesson.knowledgeCheck?.questions || []);
}

function moduleOneLessonSetAnswer(lessonNumber, questionId, value) {
  const work = moduleOneLessonRecord(lessonNumber);
  work.questionVersion = moduleOneLessonQuestionVersion(work);
  if (!work.answers) work.answers = {};
  work.answers[questionId] = value;
  moduleOneSaveLessonWork();
}

function moduleOneLessonCheck(lessonNumber) {
  const work = moduleOneLessonRecord(lessonNumber);
  work.questionVersion = moduleOneLessonQuestionVersion(work);
  work.checked = true;
  work.checkedAnswers = { ...(work.answers || {}) };
  work.open = true;
  moduleOneSaveLessonWork();
}

// Try again: clears this lesson's draft and last check, but only while the
// lesson does not count yet. A passed lesson is never reopened or cleared.
function moduleOneLessonRetry(lessonNumber) {
  const lesson = MODULE_ONE_ALERT_ORIENTATION.lessons.find((item) => String(item.number) === String(lessonNumber));
  if (!lesson || moduleOneLessonComplete(lesson)) return false;
  const work = moduleOneLessonRecord(lessonNumber);
  work.questionVersion = moduleOneLessonQuestionVersion(work);
  work.answers = {};
  work.checked = false;
  delete work.checkedAnswers;
  work.open = true;
  moduleOneSaveLessonWork();
  return true;
}
// Reset questions: clears the answers and last check of every lesson that does
// not count yet. Passed lessons, server evidence, the open/closed state of each
// lesson and the Learn It deck position are never touched. Resolves
// { ok, count } only after the save settles; a failed write puts the answers back.
let moduleOneResetNote = null;

function moduleOneLessonsResettable() {
  return (MODULE_ONE_ALERT_ORIENTATION.lessons || []).filter((lesson) => {
    if (moduleOneLessonComplete(lesson)) return false;
    const work = (moduleOneState?.lessonWork || {})[String(lesson.number)] || {};
    return work.checked === true || Object.keys(work.answers || {}).length > 0;
  });
}

function moduleOneResetQuestions() {
  const targets = moduleOneLessonsResettable();
  if (!targets.length || !moduleOneUser || !moduleOneState) return Promise.resolve({ ok: true, count: 0 });
  const snapshot = targets.map((lesson) => {
    const work = moduleOneLessonRecord(lesson.number);
    work.questionVersion = moduleOneLessonQuestionVersion(work);
    return { lesson, work, before: { answers: work.answers, checked: work.checked, checkedAnswers: work.checkedAnswers } };
  });
  snapshot.forEach(({ work }) => { work.answers = {}; work.checked = false; delete work.checkedAnswers; });
  return new Promise((resolve) => {
    LabRuntime.saveCaseState(MODULE_ONE_LAB_ID, 'soc-01', moduleOneUser, moduleOneState, {
      onResult: (ok) => {
        if (ok === true) { resolve({ ok: true, count: targets.length }); return; }
        snapshot.forEach(({ work, before }) => {
          if (before.answers === undefined) delete work.answers; else work.answers = before.answers;
          work.checked = before.checked;
          if (before.checkedAnswers === undefined) delete work.checkedAnswers; else work.checkedAnswers = before.checkedAnswers;
        });
        moduleOneSave();
        resolve({ ok: false, count: targets.length });
      },
    });
    moduleOneSyncDetailBeacon();
  });
}

function moduleOneResetBar() {
  return `<div class="m01-reset-bar" id="m01-reset-bar">${moduleOneResetBarInner()}</div>`;
}

// Answering a question updates the page in place (no re-render), so the bar
// is refreshed too: the button must enable as soon as there is something to reset.
function moduleOneRefreshResetBar() {
  const bar = document.getElementById('m01-reset-bar');
  if (bar) bar.innerHTML = moduleOneResetBarInner();
}

function moduleOneResetBarInner() {
  const count = moduleOneLessonsResettable().length;
  const note = moduleOneResetNote
    ? `<p class="m01-reset-note ${moduleOneResetNote.ok ? 'is-ok' : 'is-error'}" role="${moduleOneResetNote.ok ? 'status' : 'alert'}">${esc(moduleOneResetNote.text)}</p>`
    : '';
  return `<button type="button" class="m01-lesson-check-btn m01-lesson-retry-btn" id="m01-reset-questions" ${count ? '' : 'disabled'}>Reset questions</button>
    <span class="m01-reset-hint">${count
      ? `Clears your answers in the ${count} lesson${count === 1 ? '' : 's'} not completed yet. Completed lessons and the Learn It slides stay as they are.`
      : 'Nothing to reset: no unfinished lesson has answers yet.'}</span>
    ${note}`;
}

// Confirmation uses MntModal (focus trap, Escape, page behind inert), not window.confirm.
function moduleOneConfirmReset(trigger) {
  const count = moduleOneLessonsResettable().length;
  if (!count) return;
  document.getElementById('m01-reset-dialog')?.remove();
  const backdrop = document.createElement('div');
  backdrop.id = 'm01-reset-dialog';
  backdrop.className = 'm01-reset-backdrop';
  backdrop.innerHTML = `<div class="m01-reset-dialog" role="dialog" aria-modal="true" aria-labelledby="m01-reset-title">
    <h3 id="m01-reset-title">Reset your lesson answers?</h3>
    <p>This clears your answers in the ${count} lesson${count === 1 ? '' : 's'} you have not completed yet, so you can answer them again. Lessons you already completed and your place in the Learn It slides stay exactly as they are.</p>
    <div class="m01-reset-actions">
      <button type="button" class="m01-lesson-check-btn" data-m01-reset-confirm>Reset questions</button>
      <button type="button" class="m01-lesson-check-btn m01-lesson-retry-btn" data-m01-reset-cancel>Cancel</button>
    </div>
  </div>`;
  let layer = null;
  const close = () => {
    backdrop.remove();
    if (layer) layer.close(false);
    if (trigger && trigger.isConnected && typeof trigger.focus === 'function') trigger.focus();
  };
  backdrop.addEventListener('click', async (event) => {
    if (event.target === backdrop || event.target.closest('[data-m01-reset-cancel]')) { close(); return; }
    if (!event.target.closest('[data-m01-reset-confirm]')) return;
    const openLessons = Array.from(document.querySelectorAll('[data-m01-lesson]')).filter((el) => el.open).map((el) => el.dataset.m01Lesson);
    const confirmBtn = backdrop.querySelector('[data-m01-reset-confirm]');
    confirmBtn.disabled = true;
    confirmBtn.textContent = 'Saving...';
    const result = await moduleOneResetQuestions();
    moduleOneResetNote = result.ok
      ? { ok: true, text: `Questions reset. ${result.count} lesson${result.count === 1 ? '' : 's'} cleared; answer them again whenever you are ready.` }
      : { ok: false, text: 'Could not reset your questions because the save failed. Your earlier answers are back as they were. Check your connection and try again.' };
    backdrop.remove();
    if (layer) layer.close(false);
    await render();
    // render() folds every lesson card; put back the ones the learner had open.
    openLessons.forEach((n) => { const el = document.querySelector('[data-m01-lesson="' + n + '"]'); if (el) el.open = true; });
    document.getElementById('m01-reset-questions')?.focus();
  });
  document.body.appendChild(backdrop);
  if (typeof MntModal !== 'undefined') layer = MntModal.open(backdrop.querySelector('[role="dialog"]'), { onEscape: close, initialFocus: backdrop.querySelector('[data-m01-reset-cancel]'), restoreFocus: null });
  else backdrop.querySelector('[data-m01-reset-cancel]').focus();
}

function moduleOneSaveLessonWork() {
  if (!moduleOneUser || !moduleOneState) return;
  LabRuntime.saveCaseState(MODULE_ONE_LAB_ID, 'soc-01', moduleOneUser, moduleOneState, {
    onResult: (ok) => {
      moduleOneLessonSaveFailed = ok === false;
      document.querySelectorAll('[data-m01-save-note]').forEach((el) => { el.hidden = !moduleOneLessonSaveFailed; });
    },
  });
  moduleOneSyncDetailBeacon();
}

// Radio change: update just that question in place (no re-render, so focus
// and scroll stay put) and mark the old verdict as stale.
function moduleOneShowLessonChange(lessonNumber, questionId) {
  const work = moduleOneState.lessonWork[lessonNumber] || {};
  if (work.checked !== true) return;
  const lessonEl = document.querySelector('[data-m01-lesson="' + lessonNumber + '"]');
  const lesson = MODULE_ONE_ALERT_ORIENTATION.lessons.find((item) => String(item.number) === String(lessonNumber));
  if (!lessonEl || !lesson) return;
  const selected = (work.answers || {})[questionId];
  const input = lessonEl.querySelector('input[data-m01-lq-question="' + questionId + '"][value="' + selected + '"]');
  const box = input && input.closest('.m01-quiz-question');
  if (box) {
    let fb = box.querySelector('.m01-quiz-feedback');
    if (!fb) { fb = document.createElement('div'); box.appendChild(fb); }
    const same = moduleOneLessonScoredAnswers(work)[questionId] === selected;
    if (same) { fb.remove(); } else {
      fb.className = 'm01-quiz-feedback is-pending';
      fb.setAttribute('role', 'status');
      fb.textContent = 'Changed, not checked yet. Press Check again to see if this answer is right.';
    }
  }
  const summary = lessonEl.querySelector('.m01-quiz-summary');
  if (summary) summary.innerHTML = 'You changed an answer. <strong>Press Check again</strong> to update your score.';
}

function moduleOneSyncDetailBeacon() {
  if (!moduleOneUser || !moduleOneState) return;
  const lessonsComplete = (MODULE_ONE_ALERT_ORIENTATION.lessons || []).every((lesson) => {
    const work = (moduleOneState.lessonWork || {})[String(lesson.number)] || {};
    return work.checked === true && moduleOneLessonScorePassed(lesson, work);
  });
  // Ratchet, not overwrite: OR each field with whatever the server already
  // has (fetched once at login — buildUserFromSession's remoteModuleDetail,
  // no extra read here). A field only ever moves false -> true. Without
  // this, opening Module 01 on any browser/device with empty local state
  // (a new device, cleared storage, or an admin backfilling this same
  // field) silently flipped previously-true fields back to false on the
  // very next save, since this function used to write local state outright.
  const remoteDetail = moduleOneUser.remoteModuleDetail?.['soc-01'] || {};
  const detail = {
    quizPassed: moduleOneState.quiz?.passed === true || remoteDetail.quizPassed === true,
    consoleCompleted: (moduleOneState.completed === true && moduleOneState.consoleCompleted === true) || remoteDetail.consoleCompleted === true,
    lab2Completed: moduleOneState.lab2?.completed === true || remoteDetail.lab2Completed === true,
    lessonsComplete: lessonsComplete || remoteDetail.lessonsComplete === true,
  };
  const serializedDetail = JSON.stringify(detail);
  moduleOneSyncCompletionEvidence();
  if (serializedDetail === moduleOneLastSyncedDetail) return;
  upsertModuleProgress(moduleOneUser, 'soc-01', { detail });
  moduleOneLastSyncedDetail = serializedDetail;
  // Keep the in-memory baseline current so a second save this same session
  // (before a full page reload re-fetches remoteModuleDetail) still ratchets
  // against the value we just wrote, not the stale one from page load.
  moduleOneUser.remoteModuleDetail = { ...(moduleOneUser.remoteModuleDetail || {}), 'soc-01': detail };
}

// The backend needs each requirement, not a single aggregate boolean. Runs on
// every save (not only when `detail` changes) so each lesson's row is written
// when that lesson is completed. Idempotent: a key is sent once per session
// unless the write failed.
function moduleOneSyncCompletionEvidence() {
  if (typeof recordModuleCompletionEvidence !== 'function') return;
  const evidenceKeys = (MODULE_ONE_ALERT_ORIENTATION.lessons || [])
    .filter((lesson) => moduleOneLessonComplete(lesson))
    .map((lesson) => `lesson-${lesson.number}`);
  if (moduleOneState.quiz?.passed === true) evidenceKeys.push('knowledge-check');
  const user = moduleOneUser;
  const pending = evidenceKeys.filter((key) => !moduleOneEvidenceSent.has(`${user.email}:${key}`) && user.remoteModuleEvidence?.['soc-01']?.[key] !== true);
  if (!pending.length) return;
  pending.forEach((key) => moduleOneEvidenceSent.add(`${user.email}:${key}`));
  Promise.resolve(recordModuleCompletionEvidence(user, 'soc-01', pending)).then(() => {
    pending.forEach((key) => { if (user.remoteModuleEvidence?.['soc-01']?.[key] !== true) moduleOneEvidenceSent.delete(`${user.email}:${key}`); });
  });
}

// Name exactly what is still missing, so the learner is never left hunting
// for the one field (e.g. the route that appears only after Escalation =
// Required).
const MODULE_ONE_GUIDED_TODO_PREFIX = 'Almost there. Still to do: ';
function moduleOneGuidedTodo() {
  const practice = moduleOneState.practice;
  return [
    [!moduleOneState.reviewedEvidence.length, 'open the sign-in log'],
    [!practice.affectedUser, 'add the affected user'],
    [!practice.affectedDevice, 'add the affected device'],
    [!practice.priority, 'set Severity'],
    [!practice.verdict, 'set Disposition'],
    [!practice.escalation, 'set Escalation required'],
    [practice.escalation === 'required' && !practice.escalateTo, 'choose the Route to Department'],
    [!(practice.notes || '').trim(), 'write a work note'],
  ].filter(([isMissing]) => isMissing).map(([, label]) => label);
}

// UAT U2 (2026-11-02): the "Still to do" list from an empty Submit used to
// stay frozen (and was saved) after the learner filled those fields, so it
// told them to do work they had already done. Recompute it whenever the
// ticket renders; drop it once nothing is missing. Returns the current text.
function moduleOneRefreshGuidedTodo() {
  const current = moduleOneState.validationError || '';
  if (!current.startsWith(MODULE_ONE_GUIDED_TODO_PREFIX)) return current;
  const todo = moduleOneGuidedTodo();
  moduleOneState.validationError = todo.length ? `${MODULE_ONE_GUIDED_TODO_PREFIX}${todo.join(', ')}.` : '';
  return moduleOneState.validationError;
}

function moduleOneSave() {
  if (moduleOneUser && moduleOneState) {
    // The final case can span days and devices.  Keep the whole fixture state
    // (including reviewed records and a consequence already triggered) with
    // the module-progress row as well as in the local recovery copy.
    LabRuntime.saveCaseState(MODULE_ONE_LAB_ID, 'soc-01', moduleOneUser, moduleOneState);
    moduleOneSyncDetailBeacon();
  }
}

function moduleOneSeverityClass(severity) {
  return `m01-severity m01-severity-${String(severity).toLowerCase()}`;
}

/* Companion reading inserted inline right after the lesson it illustrates —
 * flow after L5 (where alerts/telemetry come from), the triage loop after L6
 * (how alert triage works), the lifecycle wheel after L8 (incident response
 * lifecycle). These have no completion state of their own; they are part of
 * the Foundations reading, not separate nav-rail sections. */
function moduleOneLessonCompanion(lesson, lab) {
  if (lesson.number === 5) {
    return `<div class="m01-companion" id="m01-flow" aria-labelledby="m01-flow-title">
      <p class="m01-companion-label"><i class="ri-route-line" aria-hidden="true"></i> Security architecture, without the jargon wall</p>
      <h3 class="m01-companion-title" id="m01-flow-title">How activity becomes analyst work</h3>
      <div class="m01-flow" aria-label="Activity-to-investigation flow">
        ${lab.signalFlow.map((step) => `<article><i class="${esc(step.icon)}" aria-hidden="true"></i><h3>${esc(step.title)}</h3><p>${esc(step.description)}</p></article>`).join('')}
      </div>
    </div>`;
  }
  if (lesson.number === 6) {
    return `<div class="m01-companion" id="m01-loop" aria-labelledby="m01-loop-title">
      <p class="m01-companion-label"><i class="ri-radar-line" aria-hidden="true"></i> The repeatable habit</p>
      <h3 class="m01-companion-title" id="m01-loop-title">Your five-step triage loop</h3>
      <p class="m01-instruction">Select each step to rotate the wheel and focus on the question an analyst should answer before moving forward.</p>
      <div class="m01-triage-wheel" style="--triage-wheel-rotation: 0deg" data-m01-triage-wheel>
        <div class="m01-triage-track" aria-hidden="true">
          ${lab.triageLoop.map((item, index) => `<span style="--triage-wheel-step: ${index}"><i class="ri-arrow-right-s-line"></i></span>`).join('')}
          <div class="m01-triage-hub">
            <i class="ri-radar-line"></i>
            <strong>Triage loop</strong>
            <small data-m01-triage-hub>Step 1 · ${esc(lab.triageLoop[0].title)}</small>
          </div>
        </div>
        <ol class="m01-triage-loop" aria-label="Five-step alert triage loop">
          ${lab.triageLoop.map((item, index) => `<li data-m01-triage-card="${index}">
            <button type="button" class="m01-triage-button" data-m01-triage-step="${index}"
                    aria-expanded="${index === 0 ? 'true' : 'false'}" aria-controls="m01-triage-detail-${index + 1}">
              <span class="m01-triage-heading"><span>${index + 1}</span><span class="m01-triage-title">${esc(item.title)}</span><i class="ri-arrow-down-s-line m01-triage-chevron" aria-hidden="true"></i></span>
            </button>
            <div class="m01-triage-detail" id="m01-triage-detail-${index + 1}" ${index === 0 ? '' : 'hidden'}>
              <p>${esc(item.description)}</p>
            </div>
          </li>`).join('')}
        </ol>
      </div>
      <div class="m01-boundary"><i class="ri-error-warning-line" aria-hidden="true"></i><p><strong>Beginner guardrail:</strong> Never take a disruptive response action just because a screen offers a button. Confirm the evidence, follow the organization's playbook, and stay inside your assigned authority.</p></div>
    </div>`;
  }
  if (lesson.number === 8) {
    return '';
  }
  return '';
}

// Lesson reading extras (2026-12-15): optional key terms, and a "Read more"
// link to the lab.officialReferences entry whose id the lesson names.
function moduleOneLessonKeyTerms(lesson) {
  if (!Array.isArray(lesson.keyTerms) || !lesson.keyTerms.length) return '';
  return `<div class="m01-key-terms"><p class="m01-key-terms-label">Key terms</p><dl>${lesson.keyTerms.map((item) => `<div><dt>${esc(item.term)}</dt><dd>${esc(item.definition)}</dd></div>`).join('')}</dl></div>`;
}

function moduleOneLessonReadMore(lesson, lab) {
  const reference = (lab.officialReferences || []).find((item) => item.id && item.id === lesson.readMore);
  if (!reference) return '';
  return `<p class="m01-read-more"><a href="${esc(reference.url)}" target="_blank" rel="noopener">Read more: ${esc(reference.label)} <i class="ri-external-link-line" aria-hidden="true"></i></a></p>`;
}

function moduleOneLessons(lab) {
  return `<div class="m01-lesson-grid" id="m01-lessons">
    ${lab.lessons.map((lesson) => {
      const work = moduleOneLessonWork(lesson.number);
      const questions = moduleOneLessonQuestions(lesson, work);
      const isOpen = work.open !== undefined ? work.open : (lesson.number === 1);
      const isComplete = moduleOneLessonComplete(lesson);
      return `<details class="m01-lesson" id="m01-lesson-${String(lesson.number).padStart(2, '0')}" ${isOpen ? 'open' : ''} data-m01-lesson="${lesson.number}">
        <summary>
          <span class="m01-lesson-number">${String(lesson.number).padStart(2, '0')}</span>
          <span class="m01-lesson-icon"><i class="${esc(lesson.icon)}" aria-hidden="true"></i></span>
          <span class="m01-lesson-title"><strong>${esc(lesson.title)}</strong><small>${esc(lesson.summary)}</small></span>
          ${isComplete ? '<span class="m01-lesson-complete-badge" aria-label="Lesson complete"><i class="ri-check-line" aria-hidden="true"></i></span>' : ''}
          <i class="ri-arrow-down-s-line m01-lesson-chevron" aria-hidden="true"></i>
        </summary>
        <div class="m01-lesson-body">
          ${String(lesson.detail).split(/\n\s*\n/).map((para) => `<p class="m01-lesson-para">${esc(para)}</p>`).join('')}
          ${moduleOneLessonKeyTerms(lesson)}
          <p class="m01-takeaway"><strong>Remember:</strong> ${esc(lesson.takeaway)}</p>
          ${lesson.example ? `
            <div class="m01-lesson-example">
              <p class="m01-lesson-example-label"><i class="ri-lightbulb-line" aria-hidden="true"></i> Worked example</p>
              <p>${esc(lesson.example.scenario)}</p>
            </div>
          ` : ''}
          ${moduleOneLessonReadMore(lesson, lab)}
          ${lesson.knowledgeCheck ? `
            <div class="m01-lesson-check">
              <h4>Knowledge check</h4>
              <p class="m01-help m01-answer-from-lesson">Answer from the lesson above.</p>
              ${moduleOneLessonQuestionVersion(work) === 1 ? '<p class="m01-help">These are the questions you started earlier, so your saved answers stay with the same questions.</p>' : ''}
              ${questions.map((question) => {
                const selectedAnswer = (work.answers || {})[question.id];
                const answerObj = selectedAnswer ? question.options.find((o) => o.id === selectedAnswer) : null;
                const isCorrect = selectedAnswer === question.correctId;
                const scored = moduleOneLessonScoredAnswers(work);
                const changedSinceCheck = work.checked === true && scored[question.id] !== selectedAnswer;
                return `
                  <div class="m01-quiz-question">
                    <p><strong>${esc(question.prompt)}</strong></p>
                    ${moduleOneLessonQuizOptions(lesson.number, question)}
                    ${changedSinceCheck ? `
                      <div class="m01-quiz-feedback is-pending" role="status">
                        <i class="ri-edit-line" aria-hidden="true"></i>
                        <span>${selectedAnswer ? 'Changed, not checked yet. Press Check again to see if this answer is right.' : 'No answer selected. Choose one, then press Check again.'}</span>
                      </div>
                    ` : work.checked ? `
                      <div class="m01-quiz-feedback ${isCorrect ? 'is-correct' : 'is-incorrect'}">
                        ${isCorrect ? `
                          <i class="ri-check-circle-fill" aria-hidden="true"></i>
                          <span>${esc(question.feedbackCorrect)}</span>
                        ` : `
                          <i class="ri-close-circle-fill" aria-hidden="true"></i>
                          <span>${esc(question.feedbackIncorrect)}</span>
                        `}
                      </div>
                    ` : ''}
                  </div>
                `;
              }).join('')}
              ${work.checked ? (() => {
                // Say plainly whether the lesson now counts (80% to pass).
                const total = questions.length;
                const scoredAnswers = moduleOneLessonScoredAnswers(work);
                const right = questions.filter((q) => scoredAnswers[q.id] === q.correctId).length;
                const needed = Math.ceil(total * 0.8);
                const dirty = questions.some((q) => scoredAnswers[q.id] !== (work.answers || {})[q.id]);
                if (dirty) return `<p class="m01-quiz-summary">You changed an answer. <strong>Press Check again</strong> to update your score (last check: ${right} of ${total} correct).</p>`;
                return right >= needed
                  ? `<p class="m01-quiz-summary">${right} of ${total} correct · <strong>Lesson complete</strong></p>`
                  : `<p class="m01-quiz-summary">${right} of ${total} correct · <strong>Not complete yet:</strong> you need ${needed} of ${total}. Change the answers marked in red, then press Check again.</p>`;
              })() : ''}
              <div class="m01-lesson-check-actions">
                <button type="button" class="m01-lesson-check-btn" data-m01-lesson-check="${lesson.number}">${work.checked ? 'Check again' : 'Check answers'}</button>
                ${work.checked && !isComplete ? `<button type="button" class="m01-lesson-check-btn m01-lesson-retry-btn" data-m01-lesson-retry="${lesson.number}">Try again</button>` : ''}
              </div>
              <p class="m01-lesson-save-note" role="alert" data-m01-save-note ${moduleOneLessonSaveFailed ? '' : 'hidden'}>Your answers could not be saved to your account yet. They are kept in this browser; stay on this page and try again.</p>
            </div>
          ` : ''}
        </div>
      </details>${moduleOneLessonCompanion(lesson, lab)}`;
    }).join('')}
  </div>`;
}

function moduleOneReferences(lab) {
  return `<aside class="m01-references" aria-labelledby="m01-reference-title">
    <div>
      <p class="m01-kicker">Role context</p>
      <h3 id="m01-reference-title">Analyst work, with a beginner bridge</h3>
      <p>This course starts with the role, vocabulary, and decision loop that a new SOC analyst needs before handling a larger investigation.</p>
    </div>
    <ul>
      ${lab.officialReferences.map((reference) => `<li>
        <a href="${esc(reference.url)}" target="_blank" rel="noopener">${esc(reference.label)} <i class="ri-external-link-line" aria-hidden="true"></i></a>
        <span>${esc(reference.description)}</span>
      </li>`).join('')}
    </ul>
  </aside>`;
}

function moduleOneOptionList(name, options, stateSlot) {
  const state = stateSlot || moduleOneState;
  return `<div class="m01-option-list">
    ${options.map((option) => `<label>
      <input type="radio" name="${esc(name)}" value="${esc(option.id)}" ${state[name] === option.id ? 'checked' : ''} />
      <span><strong>${esc(option.text)}</strong>${option.help ? `<small>${esc(option.help)}</small>` : ''}</span>
    </label>`).join('')}
  </div>`;
}

function moduleOneLessonWork(number) {
  return moduleOneState.lessonWork[String(number)] || {};
}

function moduleOneLessonQuizOptions(lessonNumber, question) {
  const work = moduleOneLessonWork(lessonNumber);
  const answers = work.answers || {};
  const selectedId = answers[question.id];
  return `<div class="m01-quiz-options">
    ${question.options.map((option) => `<label>
      <input type="radio" name="m01-lq-${lessonNumber}-${question.id}" value="${esc(option.id)}" data-m01-lq-lesson="${lessonNumber}" data-m01-lq-question="${question.id}" ${selectedId === option.id ? 'checked' : ''} />
      <span>${esc(option.text)}</span>
    </label>`).join('')}
  </div>`;
}

// The answers the learner last pressed "Check answers" on. A radio changed
// after that is a draft until it is checked again, so it is never scored.
function moduleOneLessonScoredAnswers(work) {
  return (work.checkedAnswers && typeof work.checkedAnswers === 'object') ? work.checkedAnswers : (work.answers || {});
}

function moduleOneLessonScorePassed(lesson, work) {
  const questions = moduleOneLessonQuestions(lesson, work);
  if (!questions.length) return true;
  const answers = moduleOneLessonScoredAnswers(work);
  const correct = questions.filter((q) => answers[q.id] === q.correctId).length;
  return (correct / questions.length) >= 0.8;
}

function moduleOneLessonComplete(lesson) {
  const work = moduleOneLessonWork(lesson.number);
  return (work.checked === true && moduleOneLessonScorePassed(lesson, work))
    || moduleOneUser?.remoteModuleEvidence?.['soc-01']?.[`lesson-${lesson.number}`] === true;
}

function moduleOneProgress() {
  const lessonsTotal = MODULE_ONE_ALERT_ORIENTATION.lessons.length;
  const lessonsComplete = MODULE_ONE_ALERT_ORIENTATION.lessons.filter(moduleOneLessonComplete).length;
  const verified = moduleOneRemoteComplete();
  const guidedLabComplete = verified || Boolean(moduleOneState?.consoleCompleted);
  const guidedLabStarted = guidedLabComplete || Boolean(moduleOneState?.consoleStarted);
  const assessmentLabComplete = verified || Boolean(moduleOneState?.lab2?.completed);
  const assessmentLabStarted = assessmentLabComplete || Boolean(
    moduleOneState?.lab2 && (moduleOneState.lab2.reviewedEvidence?.some((id) => id !== 'owner') || moduleOneState.lab2.intake
      || moduleOneState.lab2.priority || moduleOneState.lab2.containment || moduleOneState.lab2.verdict),
  );
  const complete = verified || (lessonsComplete === lessonsTotal && guidedLabComplete && assessmentLabComplete);
  return {
    lessonsTotal,
    lessonsComplete,
    guidedLabComplete,
    guidedLabStarted,
    assessmentLabComplete,
    assessmentLabStarted,
    complete,
    remoteRecord: verified,
  };
}

function moduleOneRefreshHeroProgress() {
  const progress = moduleOneProgress();
  const labCount = document.getElementById('m01-lab-count');
  const status = document.getElementById('m01-status');
  if (labCount) labCount.textContent = progress.guidedLabComplete ? 'Complete' : progress.guidedLabStarted ? 'In progress' : 'Not started';
  if (status) status.textContent = progress.complete ? 'Complete' : 'In progress';
}

function moduleOneSyncCompletion() {
  if (moduleOneProgress().complete && typeof markModuleCompleteRemote === 'function') {
    markModuleCompleteRemote(moduleOneUser, 'soc-01');
  }
}

// Prove It scoring: MODULE_ONE_ESCALATION_LAB (NST-2407 / a.chen / LAP-442) —
// a fresh case from Practice It's ALT-1001/j.santos, worked with minimal
// guidance in the same case-console UI. `missing` gates the submit button;
// `score`/`breakdown` are always computed (for the instructor) but the
// student never sees them — no live score, per the program's Day-1 model.
function moduleOneProveItPerformance() {
  const lab = MODULE_ONE_ESCALATION_LAB;
  const state = moduleOneState.lab2;
  const roster = lab.scenario.entityRoster;
  const department = (lab.departmentOptions || []).find((option) => option.id === state.escalateTo) || null;
  const escalationRequiredOk = state.escalation === 'required';
  const bounced = escalationRequiredOk && department && department.fit < MODULE_ONE_DEPARTMENT_BOUNCE_THRESHOLD;

  const missing = [];
  if ((state.reviewedEvidence || []).length < lab.scenario.evidence.length) missing.push('Review every piece of evidence');
  if (!state.status) missing.push('Set the status');
  if (!state.affectedUser || !state.affectedDevice) missing.push('Add the affected user and device');
  if (!state.priority) missing.push('Set the severity');
  if (!state.verdict) missing.push('Record a disposition');
  if (!state.escalation) missing.push('Set whether escalation is required');
  // Check `department` (resolved against the current departmentOptions),
  // not just state.escalateTo's truthiness — a stale value saved under an
  // older option set (e.g. a since-removed department id) must still read
  // as unrouted, not silently pass with zero escalation credit.
  if (escalationRequiredOk && !department) missing.push('Route the case to a department');
  // A low-fit department is NOT added to `missing` — per the program's
  // no-live-score Prove It model, submission is never blocked by routing
  // quality. `bounced`/`routingFeedback` below still reach the instructor
  // through the stored breakdown, and faculty can return the case with the
  // department's remediation note if a redo is warranted. Live per-choice
  // accept/partial/bounce feedback is Practice It's job, not Prove It's.
  if ((state.notes || '').trim().length < 80) missing.push('Write an analyst work note');

  // Percentage-based, tiered scope credit: naming the confirmed entity earns
  // full credit, naming a supported pivot (touches the case's evidence but
  // isn't the principal) earns half credit, and an unrelated noise entity
  // pulled from the log volume earns none. See entityRoster in
  // portal/data.js and docs/specs/MODULE_01_CASE_CONSOLE_SPEC.md's grading philosophy.
  const userTier = roster.users.find((entry) => entry.id === state.affectedUser)?.tier;
  const deviceTier = roster.devices.find((entry) => entry.id === state.affectedDevice)?.tier;
  const tierFit = (tier) => (tier === 'principal' ? 1 : tier === 'pivot' ? 0.5 : 0);
  const entityPoints = Math.round((tierFit(userTier) + tierFit(deviceTier)) * 10); // 0-20

  const priority = state.priority === lab.correctPriority ? 15 : 0;
  const verdict = state.verdict === lab.correctVerdict ? 20 : 0;
  // Department-routing credit scales with how good a fit the chosen
  // department actually is for this case — not binary correct/incorrect —
  // so a plausible-but-not-best department (e.g. IAM instead of Tier 2 SOC)
  // still earns most of the points, per department.fit in portal/data.js.
  const escalation = escalationRequiredOk && department && !bounced ? Math.round((department.fit / 100) * 35) : 0;
  const notesLen = (state.notes || '').trim().length;
  const notes = Math.round(Math.min(1, notesLen / 80) * 10);
  const score = entityPoints + priority + verdict + escalation + notes;
  const criticalErrors = state.escalation === 'not-required' ? ['escalation-not-required'] : [];

  const entityFeedback = entityPoints >= 20
    ? 'Affected entity/scope: correct — the confirmed user and device.'
    : entityPoints > 0
      ? `Affected entity/scope: partial credit — a related entity is supported by the evidence, but ${lab.scenario.entity} is the confirmed affected user/device.`
      : `Affected entity/scope: review — ${lab.scenario.entity} is the confirmed affected user/device, supported by the log evidence.`;
  const routingFeedback = !escalationRequiredOk
    ? 'Routing: not applicable — escalation was set to not required.'
    : !department
      ? 'Routing: review — this case needs a department routed with the recorded evidence.'
      : department.fit >= 100
        ? `Routing: correct — ${department.text} is the best-fit department for this case.`
        : department.fit >= MODULE_ONE_DEPARTMENT_BOUNCE_THRESHOLD
          ? `Routing: accepted, but not the best fit — ${department.note}`
          : `Routing: returned — ${department.bounce || department.note}`;

  return {
    missing,
    score,
    breakdown: { affected_entity: entityPoints, severity: priority, disposition: verdict, escalation, analyst_notes: notes },
    department, bounced,
    feedback: [
      entityFeedback,
      priority ? 'Severity: correct.' : `Severity: review — ${lab.priorityOptions.find((o) => o.id === lab.correctPriority)?.text}`,
      verdict ? 'Disposition: correct.' : `Disposition: review — ${lab.verdictOptions.find((o) => o.id === lab.correctVerdict)?.text}`,
      routingFeedback,
    ],
    criticalErrors,
  };
}
// Shown in the submission panel beside Submit Lab (the page-top banner from
// app.js sits above the fold once the student has scrolled to the ticket).
function moduleOneProveItSaveFailedHtml() {
  if (!moduleOneProveItSaveFailed || moduleOneState?.lab2?.submitted) return '';
  const refused = typeof labAttemptRefusals !== 'undefined' && moduleOneUser && labAttemptRefusals.get(`${moduleOneUser.userId}:lab-soc-escalation`);
  if (refused) return `<p class="m01-help" role="alert"><strong>Your submission was not saved.</strong> ${esc(refused)}</p>`;
  return '<p class="m01-help" role="alert"><strong>Your submission did not reach your instructor.</strong> Nothing was lost: check your connection and press Submit Lab again. If it keeps happening, use Message Instructor.</p>';
}

function moduleOneProveItSubmissionPanel() {
  return caseRecordPanel({
    panelId: 'm01-review-submission',
    missing: moduleOneProveItPerformance().missing,
    submitted: moduleOneState.lab2.submitted,
    reviewStatus: moduleOneProveItReviewStatus(),
    lockedMessage: 'Waiting for your instructor\u2019s review. You can\u2019t change it while it\u2019s being reviewed. If your instructor sends it back, you can edit and resubmit. Module 2 opens when it\u2019s approved.',
    redoRequested: moduleOneProveItRedoRequested(),
    redoHtml: moduleOneProveItSaveFailedHtml() + moduleOneProveItRedoFeedback(),
    showMissing: moduleOneProveItShowMissing,
  });
}

function moduleOneGuidedLabFeedback() {
  if (!moduleOneState.consoleCompleted) return '';
  const practice = moduleOneState.practice;
  const field = (name, value, note, statusWhenPresent = 'captured') => ({ name, status: value ? statusWhenPresent : 'missed', note: value ? note : 'Not recorded in the submitted ticket.' });
  return guidedLabDebrief({
    story: 'The sign-in succeeded from a device and location outside the user’s normal pattern, and the account owner denied the activity. Together, those facts support confirmed unauthorized access and a prompt identity response.',
    fields: [
      field('Status', practice.status, 'Keep the case in progress while the response team acts.'),
      field('Affected user', practice.affectedUser, 'The sign-in record identifies the account involved.'),
      field('Affected device', practice.affectedDevice, 'Device context contributes to the account activity timeline.', 'contributing'),
      field('Severity', practice.priority, 'State the urgency supported by the confirmed scope.'),
      field('Disposition', practice.verdict, 'Record the conclusion supported by the evidence.'),
      field('Escalation', practice.escalation, 'Record whether another response team must act.'),
      field('Route to', practice.escalateTo, 'Name the team responsible for the next action.'),
      field('Analyst work notes', (practice.notes || '').trim(), 'Record the evidence and recommended handoff.'),
    ],
    handoff: 'A strong handoff states that the sign-in succeeded, names the unusual device or location and the account owner’s denial, keeps the incident open, and asks Identity Response to contain the account under the approved process.',
  });
}

function moduleOneScorePanel() {
  if (moduleOneState.validationError) {
    return `<div class="m01-validation" id="m01-feedback" role="alert" tabindex="-1">
      <i class="ri-information-line" aria-hidden="true"></i>
      <div><strong>One more step</strong><p>${esc(moduleOneState.validationError)}</p></div>
    </div>`;
  }

  if (!moduleOneState.attempts || !moduleOneState.breakdown) {
    return `<div class="m01-score-empty" id="m01-feedback" role="status" aria-live="polite">
      Your first attempt is coached, not timed. Submit when every decision has a selection.
    </div>`;
  }

  const b = moduleOneState.breakdown;
  const passed = moduleOneState.score >= MODULE_ONE_ALERT_ORIENTATION.passingScore;
  return `<section class="m01-score ${passed ? 'is-pass' : 'is-remediate'}" id="m01-feedback"
                   tabindex="-1" aria-labelledby="m01-score-title" aria-live="polite">
    <div class="m01-score-summary">
      <div>
        <p class="m01-kicker">Attempt ${moduleOneState.attempts} · coached result</p>
        <h3 id="m01-score-title">${moduleOneState.score}/100 — ${passed ? 'First alert triaged' : 'Review the coaching and retry'}</h3>
      </div>
      <span class="m01-score-number">${moduleOneState.score}</span>
    </div>
    <div class="m01-score-grid" aria-label="Score breakdown">
      <div><strong>${b.verdict}/25</strong><span>Verdict</span></div>
      <div><strong>${b.priority}/20</strong><span>Priority</span></div>
      <div><strong>${b.lifecycle}/15</strong><span>Lifecycle</span></div>
      <div><strong>${b.action}/20</strong><span>Next action</span></div>
      <div><strong>${b.rationale}/20</strong><span>Rationale</span></div>
    </div>
    <ul class="m01-feedback-list">
      ${moduleOneState.feedback.map((item) => `<li>${esc(item)}</li>`).join('')}
    </ul>
    <div class="m01-model-reasoning">
      <strong>Expert reasoning, in plain language</strong>
      <p>The sign-in succeeded from a device and location outside the user's normal pattern, and the user denied the activity. Treat this as confirmed unauthorized access: preserve the evidence, assign prompt priority, and use the approved identity-response process.</p>
    </div>
  </section>`;
}

// ---------- recorded facts ----------
//
// The timeline is filled in, not revealed: the student has just read these
// values in the console, and writing them down is the first half of a case
// note. Matching is deliberately forgiving — trimmed, lower-cased, punctuation
// and interior spacing ignored — because the skill being practised is reading
// a log, not typing an exact string.
function moduleOneNormalize(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/[.,;:'"]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function moduleOneBlankCorrect(blank, value) {
  const given = moduleOneNormalize(value);
  if (!given) return false;
  return blank.accept.some((accepted) => moduleOneNormalize(accepted) === given);
}

function moduleOneFactTries(factId) {
  return Number(moduleOneState.factTries[factId] || 0);
}

function moduleOneRecordedSentence(fact) {
  return fact.template.replace(/\{(\w+)\}/g, (_, key) => {
    const blank = fact.blanks.find((item) => item.key === key);
    return blank ? blank.answer : '';
  });
}

function moduleOneMaskIsEditable(character) {
  return /[\p{L}\p{N}]/u.test(character);
}

function moduleOneMaskedBlank(blank, isWrong) {
  const characters = Array.from(blank.answer);
  const editableCount = characters.filter(moduleOneMaskIsEditable).length;
  const inputMode = characters.every((character) => !moduleOneMaskIsEditable(character) || /\d/.test(character))
    ? 'numeric'
    : 'text';
  let editableIndex = 0;
  const parts = characters.map((character) => {
    if (!moduleOneMaskIsEditable(character)) {
      const spaceClass = /\s/.test(character) ? ' is-space' : '';
      return `<span class="m01-mask-literal${spaceClass}" data-m01-mask-part data-m01-mask-literal="${esc(character)}" aria-hidden="true">${esc(character)}</span>`;
    }

    editableIndex += 1;
    return `<input class="m01-mask-slot" type="text" size="1" maxlength="1" inputmode="${inputMode}"
                   autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="_"
                   data-m01-mask-part data-m01-mask-slot aria-label="${esc(blank.label)}, character ${editableIndex} of ${editableCount}"
                   aria-invalid="${isWrong ? 'true' : 'false'}" />`;
  }).join('');

  const helper = blank.showHelper === true
    ? `<small>${esc(blank.label)} · ${characters.length}-character value · ${editableCount} to type</small>`
    : '';

  return `<span class="m01-mask" data-m01-mask role="group"
                aria-label="${esc(blank.label)}. ${characters.length}-character format; ${editableCount} characters to type. Punctuation is prefilled.">
      ${parts}
    </span>
    <input type="hidden" name="${esc(blank.key)}" value="" data-m01-mask-value />
    ${helper}`;
}

function moduleOneMaskSlots(mask) {
  return Array.from(mask.querySelectorAll('[data-m01-mask-slot]'));
}

function moduleOneSyncMask(mask) {
  const blank = mask.closest('.m01-blank');
  const valueInput = blank?.querySelector('[data-m01-mask-value]');
  if (!valueInput) return;
  valueInput.value = Array.from(mask.querySelectorAll('[data-m01-mask-part]'))
    .map((part) => part.matches('[data-m01-mask-slot]') ? part.value : part.dataset.m01MaskLiteral)
    .join('');
}

function moduleOneFillMask(mask, startSlot, text) {
  const slots = moduleOneMaskSlots(mask);
  const startIndex = Math.max(0, slots.indexOf(startSlot));
  const characters = Array.from(String(text || '')).filter(moduleOneMaskIsEditable);
  slots.slice(startIndex).forEach((slot) => { slot.value = ''; });
  characters.slice(0, slots.length - startIndex).forEach((character, offset) => {
    slots[startIndex + offset].value = character;
  });
  moduleOneSyncMask(mask);

  const nextSlot = slots[Math.min(startIndex + characters.length, slots.length - 1)];
  if (nextSlot) {
    nextSlot.focus();
    nextSlot.select();
  }
}

function moduleOneBlankForm(fact) {
  const wrong = new Set(moduleOneState.factWrong);
  const tries = moduleOneFactTries(fact.id);
  const showHints = tries >= 1;
  const sentence = fact.template.split(/(\{\w+\})/).map((piece) => {
    const match = piece.match(/^\{(\w+)\}$/);
    if (!match) return esc(piece);
    const blank = fact.blanks.find((item) => item.key === match[1]);
    if (!blank) return '';
    const isWrong = wrong.has(blank.key);
    return `<span class="m01-blank ${isWrong ? 'is-wrong' : ''}">
      ${moduleOneMaskedBlank(blank, isWrong)}
    </span>`;
  }).join('');

  return `<form class="m01-fact-form" data-m01-fact="${esc(fact.id)}" novalidate>
    <p class="m01-fact-prompt">${esc(fact.prompt)}</p>
    <p class="m01-fact-sentence">${sentence}</p>
    ${moduleOneState.factError ? `<p class="m01-fact-error" role="alert">${esc(moduleOneState.factError)}</p>` : ''}
    ${showHints ? `<ul class="m01-fact-hints">
      ${fact.blanks.filter((blank) => wrong.has(blank.key) || tries >= 2).map((blank) =>
        `<li><strong>${esc(blank.label)}:</strong> ${esc(blank.hint)}</li>`).join('')}
    </ul>` : ''}
    <div class="m01-fact-actions">
      <button type="submit" class="m01-reveal"><i class="ri-check-line" aria-hidden="true"></i> Record this fact</button>
      <a class="m01-fact-reopen" href="${esc(SIM_ORIGIN)}?coach=m01&amp;restart=1#/entra/sign-in-logs" target="_blank" rel="opener">
        <i class="ri-external-link-line" aria-hidden="true"></i> Reopen the log</a>
    </div>
  </form>`;
}

function moduleOneEvidenceList(scenario, reviewed, attribute, disabled = false) {
  return `<p class="m01-console-pane-title">Evidence <span class="muted">${reviewed.size}/${scenario.evidence.length} reviewed</span></p>
    <ul class="m01-console-evidence">${scenario.evidence.map((item) => `<li class="${reviewed.has(item.id) ? 'is-reviewed' : ''}">
      <button type="button" ${attribute}="${esc(item.id)}" ${disabled ? 'disabled' : ''}><i class="${esc(item.icon)}" aria-hidden="true"></i>
        <span><time>${esc(item.time)}</time><strong>${esc(item.label)}</strong><p>${esc(item.detail)}</p></span>
        <i class="${reviewed.has(item.id) ? 'ri-checkbox-circle-fill' : 'ri-checkbox-blank-circle-line'}" aria-hidden="true"></i>
      </button></li>`).join('')}</ul>`;
}

// Thin wrappers over the shared ITSM Incident Ticket (portal/case-record.js).
// Module 01 is the reference the shared renderer was lifted from.
function moduleOneTicketFields(state, spec) {
  // Practice It (CASE-011420) keeps the small fixed roster/department list it
  // always had; Prove It (CASE-012407) passes its own larger entityRoster and
  // departmentOptions (portal/data.js) through spec.
  return caseRecordFields(state, {
    caseId: spec.caseId,
    incidentIds: spec.incidentIds,
    dispositionOptions: spec.dispositionOptions,
    userOptions: spec.userOptions || [{ id: 'a.chen', text: 'a.chen' }, { id: 's.kim', text: 's.kim' }, { id: 'd.williams', text: 'd.williams' }],
    deviceOptions: spec.deviceOptions || [{ id: 'LAP-442', text: 'LAP-442' }, { id: 'FS-02', text: 'FS-02' }, { id: 'WKS-14', text: 'WKS-14' }],
    departmentOptions: spec.departmentOptions,
    disabled: spec.disabled,
    entityButtons: spec.entitySelects !== true,
    correct: spec.guided ? { status: 'in-progress', severity: 'high', affectedUser: 'j.santos', affectedDevice: 'WKS-14', disposition: 'true-positive', escalation: 'required', escalateTo: 'identity-response' } : null,
  });
}

// Inline Practice It console. It remains a focused, vendor-neutral workspace
// scoped to this case; the shared guide explains its evidence and ticket flow.
const MODULE_ONE_GUIDED_STEPS = [
  { title: 'Read the incident ticket', body: 'Start with the ticket fields the analyst must resolve and the open case request.', lookFor: 'Affected user and device, severity, disposition, escalation, and work notes.', lab: 'Use the ITSM ticket inside this Guided Lab.', target: '.m01-console-ticket' },
  { title: 'Start from the alert', body: 'Read the alert summary and confirm which account and activity need attention. The alert is a lead, not a verdict.', lookFor: 'The alert identity, detection source, and event time.', lab: 'Use the log rows to verify the lead before you document a conclusion.', target: '.m01-console-detail .m01-console-meta' },
  { title: 'Inspect sign-in evidence', body: 'Open the relevant log rows and compare the device, location, and result with the account owner’s report.', lookFor: 'A successful sign-in from an unfamiliar device or location, plus the owner’s denial.', lab: 'Ticket fields: affected user, device, and findings.', target: '.m01cc-log-table' },
  { title: 'Separate source and context', body: 'The authentication record establishes the sign-in. Device and location context contribute to the timeline but do not independently establish who initiated it.', lookFor: 'Which record proves the authentication event and which observations corroborate the scope.', lab: 'Ticket field: Findings', target: '.m01cc-phone-note' },
  { title: 'Scope and decide', body: 'Record the affected user and device, choose a proportionate severity and disposition, and route the response.', lookFor: 'A case that stays In Progress while the response team acts.', lab: 'Ticket fields: severity, disposition, escalation, and department.', target: '.m01-ticket-grid' },
  { title: 'Write the handoff and submit', body: 'Summarize the evidence, scope, uncertainty, and next action in work notes, then submit the ITSM ticket.', lookFor: 'A concise evidence-based handoff another analyst can act on.', lab: 'Submitting the ticket completes this Guided Lab.', target: '.m01-ticket-notes' },
];

function moduleOneLabDynamic() {
  return `<div class="m01cc-inline" id="m01cc-app" style="position:relative">
    <div id="m01cc-console-slot">${moduleOneCaseConsolePane()}</div>
  </div>`;
}

// Log/evidence pane (docs/specs/MODULE_01_CASE_CONSOLE_SPEC.md §3): real rows, not
// pre-summarized cards. Opening a row is the "read the evidence" action —
// see wireModuleOneCaseConsole()'s data-m01cc-log-row handler — which marks
// it viewed and expands its raw structured record underneath.
function moduleOneLogTable(scenario, state) {
  const viewed = new Set(state.viewedLogIds || []);
  const expandedId = state.expandedLogId || null;
  const total = scenario.logEvents.length;
  const totalPages = Math.max(1, Math.ceil(total / MODULE_ONE_LOG_PAGE_SIZE));
  const page = Math.min(Math.max(1, state.logPage || 1), totalPages);
  const pageRows = scenario.logEvents.slice((page - 1) * MODULE_ONE_LOG_PAGE_SIZE, page * MODULE_ONE_LOG_PAGE_SIZE);
  return `<p class="m01cc-pane-title">Sign-in log <span class="muted">${viewed.size}/${total} opened</span></p>
    <table class="m01cc-log-table">
      <thead><tr><th>Time</th><th>Event type</th><th>User</th><th>Device</th><th>Source IP</th><th>Result</th></tr></thead>
      <tbody>${pageRows.map((row) => `
        <tr class="m01cc-log-row ${viewed.has(row.id) ? 'is-viewed' : ''} ${expandedId === row.id ? 'is-expanded' : ''}"
            data-m01cc-log-row="${esc(row.id)}" tabindex="0" role="button" aria-expanded="${expandedId === row.id}">
          <td>${esc(row.time)}</td><td>${esc(row.type)}</td><td>${esc(row.user)}</td><td>${esc(row.device)}</td>
          <td>${esc(row.sourceIp)}</td><td><span class="m01cc-result m01cc-result-${esc(row.result.toLowerCase())}">${esc(row.result)}</span></td>
        </tr>${expandedId === row.id ? `<tr class="m01cc-raw-row"><td colspan="6"><pre class="m01cc-raw">${esc(Object.entries(row.raw)
          .filter(([, v]) => v !== null && v !== undefined)
          .map(([k, v]) => `${k}=${v}`).join('\n'))}</pre></td></tr>` : ''}
      `).join('')}</tbody>
    </table>
    ${totalPages > 1 ? `<div class="m01cc-log-pager">
      <button type="button" data-m01cc-log-page="${page - 1}" ${page <= 1 ? 'disabled' : ''}><i class="ri-arrow-left-s-line" aria-hidden="true"></i> Prev</button>
      <span class="muted">Page ${page} of ${totalPages} · ${total} events</span>
      <button type="button" data-m01cc-log-page="${page + 1}" ${page >= totalPages ? 'disabled' : ''}>Next <i class="ri-arrow-right-s-line" aria-hidden="true"></i></button>
    </div>` : ''}`;
}

// The three-pane case console body (docs/specs/MODULE_01_CASE_CONSOLE_SPEC.md §2):
// Alert Queue / Logs+Evidence / ITSM Ticket. Reuses the same
// moduleOneState.practice record and moduleOneTicketFields() the LMS-side
// card used to render inline — only the log pane and the shell around it
// are new.
function moduleOneCaseConsolePane() {
  const lab = MODULE_ONE_ALERT_ORIENTATION;
  const scenario = lab.scenario;
  const state = moduleOneState.practice;
  const guide = guidedLabGuide('m01', MODULE_ONE_GUIDED_STEPS, { step: moduleOneState.guidedGuideStep, docked: moduleOneState.guidedGuideDocked, prefix: 'm01-guided', submitted: moduleOneState.consoleCompleted, debriefHtml: moduleOneGuidedLabFeedback() });
  if (!moduleOneState.consoleStarted) {
    return `${guide}<div class="m01-shift-start" aria-labelledby="m01cc-shift-start-title">
      <i class="ri-shield-user-line" aria-hidden="true"></i>
      <div><p class="m01-kicker">SOC analyst shift</p><h3 id="m01cc-shift-start-title">An alert is waiting in your queue</h3>
      <p>Open the assigned alert, read the sign-in log, and record what you find in the case.</p>
      <button type="button" class="m01-submit" data-m01cc-console-launch><i class="ri-play-circle-line" aria-hidden="true"></i> Open the alert</button></div>
    </div>`;
  }
  const reviewed = new Set(moduleOneState.reviewedEvidence);
  const step = !reviewed.size ? 'Step 1: Read the alert, then open the sign-in log rows below it.'
    : (!state.affectedUser || !state.affectedDevice) ? 'Step 2: Determine scope. Add the affected user and device to the case.'
      : 'Step 3: Set severity and disposition, write your work note, then update or submit the ticket.';
  const phoneNote = scenario.evidence.find((item) => item.id === 'confirmation');
  const guideDocked = moduleOneState.guidedGuideDocked || moduleOneState.consoleCompleted;
  const guidedLocked = moduleOneState.consoleCompleted && !moduleOneState.guidedReopened;
  return `${guideDocked ? '' : guide}<div class="m01-console" aria-labelledby="m01cc-console-title">
    <header class="m01-console-header">
      <span class="m01-console-badge">Security Operations</span>
      <h3 id="m01cc-console-title">Practice It — guided case</h3>
      <p>${esc(step)}</p>
      ${guideDocked ? guide : ''}
    </header>
    <div class="m01-console-body">
      <aside class="m01-console-pane m01-console-queue" aria-label="Alert queue">
        <p class="m01-console-pane-title">Alert Queue</p>
        <div class="m01-console-queue-item is-active">
          <span class="${moduleOneSeverityClass(scenario.initialSeverity)}">${esc(scenario.initialSeverity)}</span>
          <strong>${esc(scenario.title)}</strong><span class="muted">${esc(scenario.alertId || scenario.id)}</span>
        </div>
      </aside>
      <section class="m01-console-pane m01-console-detail" aria-label="Logs and evidence">
        <p class="m01-console-pane-title">Alert Details</p>
        <dl class="m01-console-meta">
          <div><dt>Entity</dt><dd>${esc(scenario.entity)}</dd></div>
          <div><dt>Detected by</dt><dd>${esc(scenario.detectedBy)}</dd></div>
          <div><dt>Created</dt><dd>${esc(scenario.created)}</dd></div>
        </dl>
        <p class="m01-console-summary">${esc(scenario.summary)}</p>
        ${moduleOneLogTable(scenario, state)}
        ${phoneNote ? `<p class="m01cc-phone-note"><i class="ri-phone-line" aria-hidden="true"></i> ${esc(phoneNote.detail)}</p>` : ''}
      </section>
      <section class="m01-console-pane m01-console-ticket" aria-label="ITSM incident ticket">
        <p class="m01-console-pane-title">ITSM Incident Ticket</p>
        <form id="m01-practice-form" class="m01-ticket-form">${moduleOneTicketFields(state, { caseId: scenario.caseId || scenario.id, incidentIds: scenario.incidentId, severityOptions: lab.priorityOptions, dispositionOptions: lab.verdictOptions, disabled: guidedLocked })}
          ${guidedLocked ? '' : '<div class="m01-ticket-actions"><button type="button" class="m01-reset" data-m01-practice-save>Update Ticket</button><button type="button" class="m01-submit" data-m01-practice-check>Submit Lab</button></div>'}
        </form>
        ${guidedLocked
          ? `${caseRecordPanel({ panelId: 'm01-practice-submission', submitted: true, practiceSubmitted: true })}<div class="m01-ticket-actions"><button type="button" class="m01-reset" data-m01-practice-retry>Retry the Guided Lab</button></div><p class="m01-help">Your Guided Lab stays complete. Retry only reopens the ticket so you can edit it and submit again.</p>`
          : moduleOneState.consoleCompleted && moduleOneState.guidedReopened
            ? `${moduleOneRefreshGuidedTodo() ? `<div class="m01cc-feedback is-error" id="m01cc-feedback" tabindex="-1" role="alert">${esc(moduleOneState.validationError)}</div>` : ''}<p class="m01-help" role="status">Ticket reopened. Your Guided Lab is still complete. Edit the ticket, then press Submit Lab to save your changes.</p>`
            : moduleOneRefreshGuidedTodo()
            ? `<div class="m01cc-feedback is-error" id="m01cc-feedback" tabindex="-1" role="alert">${esc(moduleOneState.validationError)}</div>`
            : ''}
      </section>
    </div>
  </div>`;
}

// Prove It: a fresh case (NST-2407 / a.chen / LAP-442), same case-console
// interface family as Practice It, minimal guidance — the option lists below
// carry no `.help` text in the data, and evidence is read plainly rather
// than filled in. This is Module 1's one graded artifact.
// Prove It renders inline inside its Assessment Lab section card.
function moduleOneProveItCaseConsolePane() {
  const lab = MODULE_ONE_ESCALATION_LAB;
  const scenario = lab.scenario;
  const state = moduleOneState.lab2;
  const submitted = state.submitted;
  const requirements = moduleOneProveItPerformance().missing;
  const reviewStatus = moduleOneProveItReviewStatus();
  const phoneNote = scenario.evidence.find((item) => item.id === 'owner');

  return `<div class="m01-console" aria-labelledby="m01-console-prove-title">
    <div class="m01-console-header">
      <span class="m01-console-badge">Security Operations</span>
      <h3 id="m01-console-prove-title">Prove It — independent case</h3>
      <p>An alert has been assigned to you. Investigate the activity, determine the appropriate disposition, and document what should happen next.</p>
    </div>
    <div class="m01-console-body">
      <aside class="m01-console-pane m01-console-queue" aria-label="Alert queue">
        <p class="m01-console-pane-title">Alert Queue</p>
        <div class="m01-console-queue-item is-active">
          <span class="${moduleOneSeverityClass(scenario.initialSeverity)}">${esc(scenario.initialSeverity)}</span>
          <strong>${esc(scenario.title)}</strong>
          <span class="muted">${esc(scenario.alertId || scenario.id)}</span>
        </div>
      </aside>
      <section class="m01-console-pane m01-console-detail" aria-label="Logs and evidence">
        <p class="m01-console-pane-title">Alert Details</p>
        <dl class="m01-console-meta">
          <div><dt>Entity</dt><dd>${esc(scenario.entity)}</dd></div>
          <div><dt>Detected by</dt><dd>${esc(scenario.detectedBy)}</dd></div>
          <div><dt>Created</dt><dd>${esc(scenario.created)}</dd></div>
        </dl>
        <p class="m01-console-summary">${esc(scenario.summary)}</p>
        ${moduleOneLogTable(scenario, state)}
        ${phoneNote ? `<p class="m01cc-phone-note"><i class="ri-phone-line" aria-hidden="true"></i> ${esc(phoneNote.detail)}</p>` : ''}
      </section>
      <section class="m01-console-pane m01-console-ticket" aria-label="ITSM incident ticket">
        <p class="m01-console-pane-title">ITSM Incident Ticket</p>
        <form id="m01-lab2-form" class="m01-ticket-form">${moduleOneTicketFields(state, { caseId: scenario.caseId || scenario.id, incidentIds: scenario.incidentId, severityOptions: lab.priorityOptions, dispositionOptions: lab.verdictOptions, disabled: submitted, entitySelects: true,
          userOptions: scenario.entityRoster.users.map((entry) => ({ id: entry.id, text: entry.id })),
          deviceOptions: scenario.entityRoster.devices.map((entry) => ({ id: entry.id, text: entry.id })),
          departmentOptions: lab.departmentOptions })}
          ${caseRecordActions({ submitted, reviewStatus, saveAttr: 'data-m01-save-proveit', submitAttr: 'data-m01-submit-proveit', panelId: 'm01-review-submission', hasMissing: requirements.length > 0, beforeSubmitNote: 'Check your answers first. Once you submit, you can\u2019t change them until your instructor reviews it.' })}
        </form>
        ${moduleOneProveItSubmissionPanel()}
      </section>
    </div>
  </div>`;
}

function moduleOneReview() {
  return `<div id="m01-review"><p class="m01-instruction">Work the independent case from the evidence, then document a clear, proportionate handoff.</p>
    <div id="m01pc-app"><div id="m01pc-console-slot">${moduleOneProveItCaseConsolePane()}</div></div></div>`;
}

function moduleOneRenderReviewDynamic(focusId) {
  const root = document.getElementById('m01pc-console-slot');
  if (!root) return;
  root.innerHTML = moduleOneProveItCaseConsolePane();
  if (focusId) requestAnimationFrame(() => document.getElementById(focusId)?.focus());
}

function moduleOneGetQuickNavItems() {
  const lab = MODULE_ONE_ALERT_ORIENTATION;
  const moduleLabs = LABS.filter((item) => item.module === 'm01');
  const items = [];

  // Add lessons
  lab.lessons.forEach((lesson, index) => {
    const isComplete = moduleOneLessonComplete(lesson);
    items.push({
      id: `m01-lesson-${String(lesson.number).padStart(2, '0')}`,
      title: lesson.title,
      kind: 'lesson',
      isComplete,
      scrollId: `m01-lesson-${String(lesson.number).padStart(2, '0')}`,
      lessonNumber: lesson.number,
    });
  });

  // Add labs
  moduleLabs.forEach((lab) => {
    const isComplete = lab.key === 'm01-first-soc-alert-v2'
      ? Boolean(moduleOneState.completed && moduleOneState.consoleCompleted)
      : Boolean(moduleOneState.lab2?.completed);
    items.push({
      id: `m01-lab-${esc(lab.key)}`,
      title: lab.title,
      kind: 'lab',
      isComplete,
      scrollId: 'm01-guided-lab',
    });
  });

  return items;
}

/* The student flow is Learn It, Practice It, and Prove It. The separate
 * module-level quiz was redundant with Prove It; lesson checks remain within
 * Learn It. Sources stay supplemental and never block progress. */
function moduleOneGetNavSections() {
  const progress = moduleOneProgress();
  const quickNavItems = moduleOneGetQuickNavItems();
  return [
    { id: 'foundations', title: 'Foundations', type: 'lecture', isComplete: progress.lessonsComplete === progress.lessonsTotal, scrollId: 'm01-foundations', items: quickNavItems.filter((i) => i.kind === 'lesson') },
    { id: 'guided-lab', title: 'Guided Lab', type: 'lab', isComplete: progress.guidedLabComplete, scrollId: 'm01-guided-lab' },
    { id: 'review', title: 'Assessment Lab', type: 'review', isComplete: progress.assessmentLabComplete, scrollId: 'm01-review' },
    { id: 'sources', title: 'Sources & Further Reading', type: 'read', isComplete: null, scrollId: 'm01-sources-section', gated: false, supplemental: true },
  ];
}

function moduleOneLearnIt() {
  const deck = window.LearnItDecks?.['soc-01'] || [];
  if (!deck.length || !window.LearnItCards) return '';
  return window.LearnItCards.render({ deck, step: moduleOneState.learnItStep, viewed: moduleOneLearnView, done: moduleOneState.learnItStep >= deck.length, prefix: 'm01', id: 'm01-learn-it', headingId: 'm01-learn-it-title', heading: 'Start with the security outcome', readyHeading: 'Build your SOC foundation', intro: 'A few focused ideas will prepare you for the lessons and first triage case.', doneHeading: 'Foundation ideas complete', doneIntro: 'Revisit any idea above, then continue through the foundation lessons.', readyText: 'Begin with the three properties security teams protect.', label: 'LEARN IT', countLabel: 'ideas', readyCountLabel: `${deck.length} QUICK IDEAS`, progressCopy: ({ step, total }) => `${step} of ${total} ideas explored · continue to the foundation lessons below.`, slideLabel: 'Idea', readyActionLabel: 'LEARN IT', nextActionLabel: 'NEXT', finalActionLabel: 'Complete Learn It', restartLabel: 'Restart Learn It' });
}

function viewModuleOne(user, program) {
  moduleOneLoad(user);
  // Old launch URLs now resolve to the inline module view.
  if (new URLSearchParams(location.search).has('console')) history.replaceState(null, '', location.pathname + location.hash);
  const lab = MODULE_ONE_ALERT_ORIENTATION;
  const module = program.modules['soc-01'];
  const moduleLabs = LABS.filter((item) => item.module === module.key);
  const moduleLabMinutes = moduleLabs.reduce((total, item) => total + item.instructionalMinutes, 0);
  const sectionOpen = moduleOneState.sectionOpen || {};
  const activeSectionKey = Object.keys(MODULE_ONE_DEFAULT_STATE.sectionOpen).find((key) => key !== 'checklist' && sectionOpen[key] === true) || 'foundations';
  const openFor = (key) => !moduleOneReviewMode && key === activeSectionKey;
  const progress = moduleOneProgress();

  return `<div class="m01-shell">
    ${moduleTopbar(user, program)}

    <div class="mquick-nav-layout">
      ${moduleUnifiedNav(moduleOneGetNavSections(), { moduleKey: 'm01', reviewMode: moduleOneReviewMode })}
      <main class="m01-main">
      <section class="m01-hero" aria-labelledby="m01-title">
        <div>
          <p class="m01-kicker">Module 01 · ${formatHandsOnDuration(module.durationMinutes)} · Start here</p>
          <h1 id="m01-title">${esc(module.title)}</h1>
          <p class="m01-lede">Meet the team that watches for security threats, learn the language of alerts and incidents, follow the incident response lifecycle, and triage one clear alert with a coach beside you.</p>
        </div>
        <dl class="m01-progress" aria-label="Saved lab progress">
          <div><dt>Foundation lessons</dt><dd>${module.lessons}</dd></div>
          <div><dt>Guided Lab</dt><dd id="m01-lab-count">${progress.guidedLabComplete ? 'Complete' : progress.guidedLabStarted ? 'In progress' : 'Not started'}</dd></div>
          <div><dt>Module status</dt><dd id="m01-status">${progress.complete ? 'Complete' : 'In progress'}</dd></div>
        </dl>
      </section>

      ${progress.remoteRecord && !progress.complete ? '<p class="m01-progress-notice" role="status">A prior module-completion record exists, but this device does not contain the detailed lesson, knowledge-check, and lab evidence needed to display this module as complete. Continue or review the required work below.</p>' : ''}

      <section class="m01-checklist m01-section-collapsible" aria-labelledby="m01-checklist-title">
        <div class="m01-section-heading">
          <div><p class="m01-kicker">Module progress checklist</p><h2 id="m01-checklist-title">Every required block, with its duration and status</h2></div>
          <button class="m01-section-collapse" type="button" data-m01-section-toggle data-m01-section-key="checklist" data-m01-section-label="module progress checklist" aria-expanded="${openFor('checklist')}" aria-controls="m01-checklist-body" aria-label="${openFor('checklist') ? 'Collapse' : 'Expand'} module progress checklist">
            <i class="ri-arrow-down-s-line" aria-hidden="true"></i>
          </button>
        </div>
        <div class="m01-section-body" id="m01-checklist-body" ${openFor('checklist') ? '' : 'hidden'}>
        <ul class="m01-checklist-list">
          ${module.curriculumItems.map((item, index) => {
            const lesson = MODULE_ONE_ALERT_ORIENTATION.lessons[index];
            const isComplete = lesson && moduleOneLessonComplete(lesson);
            const work = lesson ? moduleOneLessonWork(lesson.number) : {};
            const hasStarted = work.checked;
            const status = isComplete ? 'Complete' : (hasStarted ? 'In progress' : 'Not started');
            const statusClass = isComplete ? 'is-complete' : (hasStarted ? 'is-in-progress' : 'is-not-started');
            return `<li class="m01-checklist-item ${statusClass}">
              <span class="m01-checklist-number">${String(index + 1).padStart(2, '0')}</span>
              <div class="m01-checklist-content">
                <strong>${esc(item.title)}</strong>
                <span class="m01-checklist-status" aria-label="${esc(status)}">${esc(status)}</span>
              </div>
              <span class="m01-checklist-duration">${typeof formatInstructionalMinutes === 'function' ? formatInstructionalMinutes(item.durationMinutes) : item.durationMinutes}</span>
            </li>`;
          }).join('')}
          ${moduleLabs.map((lab) => {
            // The Guided Lab gates Prove It (prove-it-gate.js), so it reads the
            // same status as the header's Guided Lab count, never "Optional".
            const isWalkthrough = lab.key === MODULE_ONE_CATALOG_LAB_KEY;
            const isComplete = isWalkthrough ? progress.guidedLabComplete : Boolean(moduleOneState.lab2?.completed);
            const hasStarted = isWalkthrough && progress.guidedLabStarted;
            const status = isComplete ? 'Complete' : (hasStarted ? 'In progress' : 'Not started');
            const statusClass = isComplete ? 'is-complete' : (hasStarted ? 'is-in-progress' : 'is-not-started');
            return `<li class="m01-checklist-item ${statusClass}">
              <span class="m01-checklist-number" style="opacity: 0;">--</span>
              <div class="m01-checklist-content">
                <strong>${esc(lab.title)}</strong>
                <span class="m01-checklist-status" aria-label="${esc(status)}">${esc(status)}</span>
              </div>
              <span class="m01-checklist-duration">${typeof formatInstructionalMinutes === 'function' ? formatInstructionalMinutes(lab.instructionalMinutes) : lab.instructionalMinutes}</span>
            </li>`;
          }).join('')}
        </ul>
        <p class="m01-checklist-total">Total instructional time: <strong>${typeof formatInstructionalMinutes === 'function' ? formatInstructionalMinutes(module.curriculumItems.reduce((total, item) => total + item.durationMinutes, 0) + moduleLabs.reduce((total, lab) => total + lab.instructionalMinutes, 0)) : '480 Minutes'}</strong></p>
        </div>
      </section>

      <section class="m01-objective" aria-labelledby="m01-objective-title">
        <div class="m01-objective-icon"><i class="ri-compass-3-line" aria-hidden="true"></i></div>
        <div>
          <p class="m01-kicker" id="m01-objective-title" tabindex="-1">Your starting point</p>
          <p>By the end, you will be able to explain what a SOC analyst does, distinguish an event from an alert and incident, place triage in the response lifecycle, and create a simple evidence-based handoff.</p>
        </div>
      </section>

      <section class="m01-section m01-section-collapsible" id="m01-foundations" aria-labelledby="m01-foundations-title">
        <div class="m01-section-heading">
          <span>1</span>
          <div><p class="m01-kicker">Nine short foundation lessons</p><h2 id="m01-foundations-title">Meet security operations from the beginning</h2></div>
          <button class="m01-section-collapse" type="button" data-m01-section-toggle data-m01-section-key="foundations" data-m01-section-label="foundation lessons" aria-expanded="${openFor('foundations')}" aria-controls="m01-foundations-body" aria-label="${openFor('foundations') ? 'Collapse' : 'Expand'} foundation lessons">
            <i class="ri-arrow-down-s-line" aria-hidden="true"></i>
          </button>
        </div>
        <div class="m01-section-body" id="m01-foundations-body" ${openFor('foundations') ? '' : 'hidden'}>
          ${moduleOneLearnIt()}
          <details class="learn-it-deep-dive mf-deep-dive" ${progress.lessonsComplete < progress.lessonsTotal ? 'open' : ''}><summary>Required · ${progress.lessonsTotal} foundation lessons (${progress.lessonsComplete} of ${progress.lessonsTotal} complete)</summary>
          <p class="m01-instruction">Do these in order. Module 1 is complete only when all ${progress.lessonsTotal} lessons are done.</p>
          <ol class="m01-instruction m01-steps-list"><li>Flip through the Learn It slides.</li><li>Open each lesson and read it.</li><li>Answer its questions.</li></ol>
          <div class="m01-tool-translation">
            <strong>Tool translation</strong>
            <dl>
              <div><dt>SIEM</dt><dd><strong>Security Information and Event Management.</strong> Collects and analyzes security events from many sources.</dd></div>
              <div><dt>EDR</dt><dd><strong>Endpoint Detection and Response.</strong> Records endpoint behavior and supports device investigation and response.</dd></div>
              <div><dt>XDR</dt><dd><strong>Extended Detection and Response.</strong> Connects evidence across domains such as identity, endpoint, email, and cloud.</dd></div>
            </dl>
            <p>Products organize facts; the analyst decides what those facts support. Refer back to these terms as you work through the lessons.</p>
          </div>
          ${moduleOneResetBar()}
          ${moduleOneLessons(lab)}
          ${moduleOneReferences(lab)}
          </details>
        </div>
      </section>

      <section class="m01-section m01-section-collapsible m01-lab-section" id="m01-guided-lab" aria-labelledby="m01-lab-title">
        <div class="m01-section-heading">
          <span>2</span>
          <div><p class="m01-kicker">Practice It · Guided Lab</p><h2 id="m01-lab-title">Your first SOC alert</h2></div>
          <button class="m01-section-collapse" type="button" data-m01-section-toggle data-m01-section-key="lab" data-m01-section-label="guided lab" aria-expanded="${openFor('lab')}" aria-controls="m01-guided-lab-body" aria-label="${openFor('lab') ? 'Collapse' : 'Expand'} guided lab">
            <i class="ri-arrow-down-s-line" aria-hidden="true"></i>
          </button>
        </div>
        <div class="m01-lab-body" id="m01-guided-lab-body" ${openFor('lab') ? '' : 'hidden'}>
          <div class="m01-lab-brief">
            <i class="ri-user-star-line" aria-hidden="true"></i>
            <div><strong>Required: Guided Lab</strong><p>Work this coached case and submit its ticket to unlock the Assessment Lab in Prove It. It is not graded and you can retry it. A passing grade on the Assessment Lab unlocks Module 2.</p></div>
          </div>
          <div id="m01-lab-dynamic">${moduleOneLabDynamic()}</div>
        </div>
      </section>

      <section class="m01-section m01-section-collapsible" id="m01-review-section" aria-labelledby="m01-review-title">
        <div class="m01-section-heading"><span>3</span><div><p class="m01-kicker">Prove It · Assessment Lab</p><h2 id="m01-review-title">Independent alert assessment</h2></div><button class="m01-section-collapse" type="button" data-m01-section-toggle data-m01-section-key="review" data-m01-section-label="assessment lab" aria-expanded="${openFor('review')}" aria-controls="m01-review-body" aria-label="${openFor('review') ? 'Collapse' : 'Expand'} assessment lab"><i class="ri-arrow-down-s-line" aria-hidden="true"></i></button></div>
        <div class="m01-section-body" id="m01-review-body" ${openFor('review') ? '' : 'hidden'}>${moduleOneReview()}</div>
      </section>

      <!-- Deliberately separate from the numbered Learn/Practice/Prove flow above: this is reference material, not a graded step,
           so it gets its own card below that sequence rather than a "5". -->
      <section class="m01-section m01-section-collapsible m01-section-supplemental" id="m01-sources-section" aria-labelledby="m01-sources-title">
        <div class="m01-section-heading"><span><i class="ri-book-open-line" aria-hidden="true"></i></span><div><p class="m01-kicker">Reference — not a graded step</p><h2 id="m01-sources-title">Sources &amp; Further Reading</h2></div><button class="m01-section-collapse" type="button" data-m01-section-toggle data-m01-section-key="sources" data-m01-section-label="sources and further reading" aria-expanded="${openFor('sources')}" aria-controls="m01-sources-body" aria-label="${openFor('sources') ? 'Collapse' : 'Expand'} sources and further reading"><i class="ri-arrow-down-s-line" aria-hidden="true"></i></button></div>
        <div class="m01-section-body" id="m01-sources-body" ${openFor('sources') ? '' : 'hidden'}>${moduleSourcesBlock(MODULE_ONE_SOURCES)}</div>
      </section>
    </main>
    </div>
  </div>`;
}

function moduleOneScore() {
  const lab = MODULE_ONE_ALERT_ORIENTATION;
  const verdict = moduleOneState.verdict === lab.correctVerdict ? 25 : 0;
  const priority = moduleOneState.priority === lab.correctPriority ? 20 : 0;
  const lifecycle = moduleOneState.phase === lab.correctPhase ? 15 : 0;
  const action = moduleOneState.decision === lab.correctDecision ? 20 : 0;
  const rationale = (moduleOneState.rationale || '').trim().length >= 40 ? 20 : 0;
  const score = verdict + priority + lifecycle + action + rationale;

  return {
    score,
    breakdown: { verdict, priority, lifecycle, action, rationale },
    feedback: [
      verdict ? "Verdict: Correct. Successful access plus the account owner's denial confirms a true positive." : "Verdict: Choose true positive. The sign-in succeeded and the account owner independently denied it.",
      priority ? 'Priority: Correct. Confirmed unauthorized access needs prompt response even though only one identity is currently in scope.' : 'Priority: Use High. Confidence is strong and the attacker obtained an active session.',
      lifecycle ? 'Lifecycle: Correct. You are in detection and analysis; containment is the next response activity, not a completed one.' : 'Lifecycle: Triage belongs in detect and analyze. The evidence has been validated, but access has not yet been contained.',
      action ? 'Next action: Correct. The handoff preserves evidence and invokes an authorized, proportionate identity response.' : 'Next action: Escalate with evidence and follow the identity-containment playbook. Do not close the case or disrupt unrelated systems.',
      rationale ? 'Rationale: Your reasoning clearly connects evidence to your priority and action choices.' : 'Rationale: Explain how the evidence supports your priority and recommended next action.',
    ],
  };
}

function moduleOneRenderDynamic(focusId) {
  const root = document.getElementById('m01-lab-dynamic');
  if (!root) return;
  root.innerHTML = moduleOneLabDynamic();
  moduleOneJustCorrect = '';
  if (focusId) requestAnimationFrame(() => document.getElementById(focusId)?.focus());
}

// Case console wiring (docs/specs/MODULE_01_CASE_CONSOLE_SPEC.md). Scoped to its own
// #m01cc-app root, called from wireModuleOneLab() below — that function
// runs on every render (module-registry.js's wireRegisteredModuleLabs()),
// so this is a no-op whenever the console page isn't the current render.
function wireModuleOneCaseConsole() {
  const root = document.getElementById('m01cc-app');
  if (!root) return;
  const lab = MODULE_ONE_ALERT_ORIENTATION;
  const scenario = lab.scenario;

  function rerender(focusId) {
    const slot = document.getElementById('m01cc-console-slot');
    if (slot) slot.innerHTML = moduleOneCaseConsolePane();
    const tip = document.getElementById('m01-guided-learn-tip');
    const target = root.querySelector('.m01cc-log-row.is-expanded, .m01cc-log-row.is-viewed, .m01-console-ticket') || document.getElementById('m01cc-console-title') || document.getElementById('m01cc-shift-start-title');
    if (tip && typeof consoleGuidePosition === 'function') consoleGuidePosition(tip, root, target, { alignLeft: true });
    if (focusId) requestAnimationFrame(() => document.getElementById(focusId)?.focus());
  }
  requestAnimationFrame(() => {
    const tip = document.getElementById('m01-guided-learn-tip');
    const target = root.querySelector('.m01cc-log-row.is-expanded, .m01cc-log-row.is-viewed, .m01-console-ticket') || document.getElementById('m01cc-console-title') || document.getElementById('m01cc-shift-start-title');
    if (tip && typeof consoleGuidePosition === 'function') consoleGuidePosition(tip, root, target, { alignLeft: true });
  });

  root.addEventListener('click', (event) => {
    if (event.target.closest('[data-m01-guided-guide-next]')) {
      moduleOneState.guidedGuideStep = moduleOneState.consoleCompleted
        ? 0
        : (moduleOneState.guidedGuideStep + 1) % MODULE_ONE_GUIDED_STEPS.length;
      moduleOneSave(); rerender(); return;
    }
    if (event.target.closest('[data-m01-guided-guide-collapse]')) {
      moduleOneState.guidedGuideDocked = !moduleOneState.guidedGuideDocked;
      moduleOneSave(); rerender(); return;
    }
    if (event.target.closest('[data-m01cc-console-launch]')) {
      moduleOneState.consoleStarted = true;
      moduleOneState.practice.actionHistory.push({ action: 'Opened assigned alert', at: new Date().toISOString() });
      moduleOneSave(); rerender(); return;
    }

    const pageBtn = event.target.closest('[data-m01cc-log-page]');
    if (pageBtn) {
      const nextPage = Number(pageBtn.dataset.m01ccLogPage);
      if (Number.isFinite(nextPage) && nextPage >= 1) {
        moduleOneState.practice.logPage = nextPage;
        moduleOneSave(); rerender();
      }
      return;
    }

    const logRow = event.target.closest('[data-m01cc-log-row]');
    if (logRow) {
      const id = logRow.dataset.m01ccLogRow;
      const row = scenario.logEvents.find((item) => item.id === id);
      if (!row) return;
      const state = moduleOneState.practice;
      state.expandedLogId = state.expandedLogId === id ? null : id;
      if (!state.viewedLogIds.includes(id)) {
        state.viewedLogIds.push(id);
        state.actionHistory.push({ action: `Opened log record ${id} (${row.time})`, at: new Date().toISOString() });
        if (row.evidenceId && !moduleOneState.reviewedEvidence.includes(row.evidenceId)) {
          moduleOneState.reviewedEvidence.push(row.evidenceId);
        }
      }
      moduleOneSave(); rerender(); return;
    }

    const entity = event.target.closest('#m01-practice-form [data-m01-entity]');
    if (entity) {
      const field = entity.dataset.m01Entity === 'user' ? 'affectedUser' : 'affectedDevice';
      moduleOneState.practice[field] = field === 'affectedUser' ? 'j.santos' : 'WKS-14';
      moduleOneState.practice.actionHistory.push({ action: `Added affected ${entity.dataset.m01Entity}`, at: new Date().toISOString() });
      moduleOneSave(); rerender(); return;
    }

    if (event.target.closest('[data-m01-practice-save]')) {
      moduleOneState.practice.actionHistory.push({ action: 'Saved case', at: new Date().toISOString() });
      moduleOneSave(); rerender(); return;
    }

    if (event.target.closest('[data-m01-practice-retry]')) {
      // Reopen editing only. consoleCompleted/completed stay true, so the lab
      // and every unlock that depends on it are untouched.
      moduleOneState.guidedReopened = true;
      moduleOneState.practice.actionHistory.push({ action: 'Reopened Guided Lab ticket', at: new Date().toISOString() });
      moduleOneSave(); rerender();
      return;
    }

    if (event.target.closest('[data-m01-practice-check]')) {
      const practice = moduleOneState.practice;
      const todo = moduleOneGuidedTodo();
      const missing = todo.length > 0;
      moduleOneState.validationError = missing ? `${MODULE_ONE_GUIDED_TODO_PREFIX}${todo.join(', ')}.` : '';
      if (!missing) {
        moduleOneState.guidedReopened = false;
        moduleOneState.completed = true;
        moduleOneState.consoleCompleted = true;
        moduleOneState.guidedGuideDocked = true;
        practice.actionHistory.push({ action: 'Submitted case', at: new Date().toISOString() });
        if (typeof markModuleLabComplete === 'function') markModuleLabComplete(moduleOneUser, 'soc-analyst', 'soc-01', MODULE_ONE_CATALOG_LAB_KEY);
        moduleOneSyncCompletion();
      }
      moduleOneSave(); rerender('m01cc-feedback');
      moduleOneRefreshHeroProgress();
      return;
    }
  });

  root.addEventListener('change', (event) => {
    const input = event.target;
    if (input.closest('#m01-practice-form') && ['status', 'severity', 'disposition', 'escalation', 'escalateTo'].includes(input.name)) {
      const key = input.name === 'severity' ? 'priority' : input.name === 'disposition' ? 'verdict' : input.name;
      moduleOneState.practice[key] = input.value;
      if (input.name === 'severity') moduleOneState.practice.severity = input.value;
      if (input.name === 'disposition') moduleOneState.practice.disposition = input.value;
      moduleOneState.practice.actionHistory.push({ action: `Updated ${input.name}`, at: new Date().toISOString() });
      moduleOneSave(); rerender();
    }
  });

  root.addEventListener('input', (event) => {
    const field = event.target;
    if (field.tagName === 'TEXTAREA' && field.name === 'notes') {
      moduleOneState.practice.notes = field.value;
      moduleOneSave();
    }
  });
}

// Prove It's console wiring — same pattern as wireModuleOneCaseConsole(),
// scoped to its own #m01pc-app root (the Prove It case console page).
function wireModuleOneProveItCaseConsole() {
  const root = document.getElementById('m01pc-app');
  if (!root) return;
  const lab = MODULE_ONE_ESCALATION_LAB;
  const scenario = lab.scenario;

  root.addEventListener('click', (event) => {
    if (event.target.closest('[data-m01-submit-proveit]')) { moduleOneFinalizeProveIt(); return; }
    if (event.target.closest('[data-m01-save-proveit]')) {
      moduleOneState.lab2.actionHistory.push({ action: 'Saved case', at: new Date().toISOString() });
      moduleOneSave(); moduleOneRenderReviewDynamic(); return;
    }

    const pageBtn = event.target.closest('[data-m01cc-log-page]');
    if (pageBtn) {
      const nextPage = Number(pageBtn.dataset.m01ccLogPage);
      if (Number.isFinite(nextPage) && nextPage >= 1) {
        moduleOneState.lab2.logPage = nextPage;
        moduleOneSave(); moduleOneRenderReviewDynamic();
      }
      return;
    }

    const logRow = event.target.closest('[data-m01cc-log-row]');
    if (logRow) {
      const id = logRow.dataset.m01ccLogRow;
      const row = scenario.logEvents.find((item) => item.id === id);
      if (!row) return;
      const state = moduleOneState.lab2;
      state.expandedLogId = state.expandedLogId === id ? null : id;
      if (!state.viewedLogIds.includes(id)) {
        state.viewedLogIds.push(id);
        state.actionHistory.push({ action: `Opened log record ${id} (${row.time})`, at: new Date().toISOString() });
        if (row.evidenceId && !state.reviewedEvidence.includes(row.evidenceId)) {
          state.reviewedEvidence.push(row.evidenceId);
        }
      }
      moduleOneSave(); moduleOneRenderReviewDynamic(); return;
    }

    const entity = event.target.closest('[data-m01-entity]');
    if (entity && !moduleOneState.lab2.submitted) {
      const field = entity.dataset.m01Entity === 'user' ? 'affectedUser' : 'affectedDevice';
      moduleOneState.lab2[field] = field === 'affectedUser' ? 'a.chen' : 'LAP-442';
      moduleOneState.lab2.intake = moduleOneState.lab2.affectedUser && moduleOneState.lab2.affectedDevice ? 'identity-and-laptop' : '';
      moduleOneState.lab2.actionHistory.push({ action: `Added affected ${entity.dataset.m01Entity}`, at: new Date().toISOString() });
      moduleOneSave(); moduleOneRenderReviewDynamic();
    }
  });
  root.addEventListener('change', (event) => {
    const input = event.target;
    if (['status', 'severity', 'affectedUser', 'affectedDevice', 'disposition', 'escalation', 'escalateTo'].includes(input.name)) {
      const key = input.name === 'severity' ? 'priority' : input.name === 'disposition' ? 'verdict' : input.name;
      moduleOneState.lab2[key] = input.value;
      if (input.name === 'severity') moduleOneState.lab2.severity = input.value;
      if (input.name === 'disposition') moduleOneState.lab2.disposition = input.value;
      if (input.name === 'affectedUser' || input.name === 'affectedDevice') {
        moduleOneState.lab2.intake = moduleOneState.lab2.affectedUser && moduleOneState.lab2.affectedDevice ? 'identity-and-laptop' : '';
      }
      moduleOneState.lab2.actionHistory.push({ action: `Updated ${input.name}`, at: new Date().toISOString() });
      moduleOneSave();
      // Keep the "still required" checklist and submit gating honest —
      // a discrete radio pick, unlike typing, is safe to re-render on.
      moduleOneRenderReviewDynamic();
    }
  });
  root.addEventListener('input', (event) => {
    const field = event.target;
    if (field.tagName === 'TEXTAREA' && field.name === 'notes') {
      moduleOneState.lab2.notes = field.value;
      moduleOneSave();
      caseRecordRefreshPanel(moduleOneProveItSubmissionPanel());
    }
  });
}

function wireModuleOneLab() {
  // Every registered module's wire() runs after each render. Module 02 also
  // carries .m01-shell (shared styling), so key on Module 1's own heading and
  // leave every other page alone: the Review Module toggle there belongs to
  // that module.
  if (!document.getElementById('m01-title')) return;
  wireModuleOneCaseConsole();
  wireModuleOneProveItCaseConsole();
  const reviewToggle = document.querySelector('[data-mnav-review-toggle]');
  if (reviewToggle) {
    reviewToggle.addEventListener('click', () => {
      moduleOneReviewMode = !moduleOneReviewMode;
      document.querySelectorAll('.m01-section-collapsible').forEach((section) => {
        const button = section.querySelector('[data-m01-section-toggle]');
        const body = button ? document.getElementById(button.getAttribute('aria-controls')) : null;
        if (!button || !body) return;
        const isOpen = moduleOneReviewMode || moduleOneState.sectionOpen[button.dataset.m01SectionKey] === true;
        button.setAttribute('aria-expanded', String(isOpen));
        button.setAttribute('aria-label', `${isOpen ? 'Collapse' : 'Expand'} ${button.dataset.m01SectionLabel || 'section'}`);
        body.hidden = !isOpen;
      });
      reviewToggle.setAttribute('aria-pressed', String(moduleOneReviewMode));
    });
  }
  const learnRoot = document.querySelector('.m01-shell');
  if (learnRoot) window.LearnItCards?.wire(learnRoot, { prefix: 'm01', onStep: (step) => { moduleOneState.learnItStep = step; moduleOneLearnView = null; moduleOneSave(); const deck = document.getElementById('m01-learn-it'); if (deck) deck.outerHTML = moduleOneLearnIt(); }, onView: (index) => { moduleOneLearnView = index; const deck = document.getElementById('m01-learn-it'); if (deck) deck.outerHTML = moduleOneLearnIt(); } });
  document.querySelectorAll('[data-m01-section-toggle]').forEach((sectionToggle) => {
    const sectionBody = document.getElementById(sectionToggle.getAttribute('aria-controls'));
    if (!sectionBody) return;

    sectionToggle.addEventListener('click', () => {
      const isExpanded = sectionToggle.getAttribute('aria-expanded') === 'true';
      const sectionLabel = sectionToggle.dataset.m01SectionLabel || 'section';
      sectionToggle.setAttribute('aria-expanded', String(!isExpanded));
      sectionToggle.setAttribute('aria-label', `${isExpanded ? 'Expand' : 'Collapse'} ${sectionLabel}`);
      sectionBody.hidden = isExpanded;
      const sectionKey = sectionToggle.dataset.m01SectionKey;
      if (sectionKey) {
        Object.keys(moduleOneState.sectionOpen).forEach((key) => { moduleOneState.sectionOpen[key] = false; });
        moduleOneState.sectionOpen[sectionKey] = !isExpanded;
        moduleOneSave();
      }
    });
  });

  const lifecycleWheel = document.querySelector('[data-m01-lifecycle-wheel]');
  if (lifecycleWheel) {
    lifecycleWheel.addEventListener('click', (event) => {
      const phaseButton = event.target.closest('[data-m01-phase]');
      if (!phaseButton || !lifecycleWheel.contains(phaseButton)) return;

      const activeIndex = Number(phaseButton.dataset.m01Phase);
      const phases = lifecycleWheel.querySelectorAll('[data-m01-phase]');
    phases.forEach((button, index) => {
        const isActive = index === activeIndex;
        button.setAttribute('aria-expanded', String(isActive));
        const detail = document.getElementById(button.getAttribute('aria-controls'));
        if (detail) detail.hidden = !isActive;
      });

      lifecycleWheel.style.setProperty('--wheel-rotation', `${activeIndex * -60}deg`);
      const selectedPhase = MODULE_ONE_ALERT_ORIENTATION.lifecycle[activeIndex];
      const hubPhase = lifecycleWheel.querySelector('[data-m01-hub-phase]');
      if (hubPhase && selectedPhase) hubPhase.textContent = `Phase ${activeIndex + 1} · ${selectedPhase.title}`;
    });
  }

  const triageWheel = document.querySelector('[data-m01-triage-wheel]');
  if (triageWheel) {
    triageWheel.addEventListener('click', (event) => {
      const stepButton = event.target.closest('[data-m01-triage-step]');
      if (!stepButton || !triageWheel.contains(stepButton)) return;

      const activeIndex = Number(stepButton.dataset.m01TriageStep);
      const steps = triageWheel.querySelectorAll('[data-m01-triage-step]');
      steps.forEach((button, index) => {
        const isActive = index === activeIndex;
        button.setAttribute('aria-expanded', String(isActive));
        const detail = document.getElementById(button.getAttribute('aria-controls'));
        if (detail) detail.hidden = !isActive;
      });

      triageWheel.style.setProperty('--triage-wheel-rotation', `${activeIndex * -72}deg`);
      const selectedStep = MODULE_ONE_ALERT_ORIENTATION.triageLoop[activeIndex];
      const hubLabel = triageWheel.querySelector('[data-m01-triage-hub]');
      if (hubLabel && selectedStep) hubLabel.textContent = `Step ${activeIndex + 1} · ${selectedStep.title}`;
    });
  }

  const root = document.getElementById('m01-lab-dynamic');
  if (!root || !moduleOneState) return;
  // The case console (#m01cc-app) handles its own events and re-renders, which
  // detaches the clicked node before this outer listener sees it; then
  // event.target.closest('#m01cc-app') is null, the legacy handlers below ran
  // too (device overwritten with "No device linked") and rebuilt the whole
  // console without its listeners. The event path is fixed at dispatch time.
  const fromCaseConsole = (event) => event.composedPath().some((node) => node && node.id === 'm01cc-app');

  root.addEventListener('click', (event) => {
    if (fromCaseConsole(event)) return;
    if (event.target.closest('[data-m01-console-launch]')) {
      moduleOneState.consoleStarted = true;
      moduleOneSave();
      moduleOneRenderDynamic('m01-console-practice-title');
      return;
    }

    const practiceEvidence = event.target.closest('[data-m01-practice-evidence]');
    if (practiceEvidence) {
      const id = practiceEvidence.dataset.m01PracticeEvidence;
      if (!moduleOneState.reviewedEvidence.includes(id)) {
        moduleOneState.reviewedEvidence.push(id);
        moduleOneState.practice.actionHistory.push({ action: `Reviewed evidence: ${id}`, at: new Date().toISOString() });
      }
      moduleOneSave(); moduleOneRenderDynamic(); return;
    }

    const practiceEntity = event.target.closest('#m01-practice-form [data-m01-entity]');
    if (practiceEntity) {
      const field = practiceEntity.dataset.m01Entity === 'user' ? 'affectedUser' : 'affectedDevice';
      moduleOneState.practice[field] = field === 'affectedUser' ? 'j.santos' : 'No device linked';
      moduleOneState.practice.actionHistory.push({ action: `Added affected ${practiceEntity.dataset.m01Entity}`, at: new Date().toISOString() });
      moduleOneSave(); moduleOneRenderDynamic(); return;
    }

    if (event.target.closest('[data-m01-practice-save]')) {
      moduleOneState.practice.actionHistory.push({ action: 'Saved case', at: new Date().toISOString() });
      moduleOneSave(); return;
    }

    if (event.target.closest('[data-m01-practice-check]')) {
      const practice = moduleOneState.practice;
      const missing = !moduleOneState.reviewedEvidence.length || !practice.affectedUser || !practice.affectedDevice || !practice.priority || !practice.verdict || !practice.escalation || !(practice.notes || '').trim();
      moduleOneState.validationError = missing ? 'Keep working the case: review evidence, add both affected entities, set the ticket fields, and leave a work note.' : 'Coaching check complete. Your ticket records an evidence-based decision; compare your choices with the hint text as you continue practicing.';
      moduleOneSave(); moduleOneRenderDynamic('m01-feedback'); return;
    }

    const reveal = event.target.closest('[data-m01-reveal]');
    if (reveal) {
      const evidenceId = reveal.dataset.m01Reveal;
      if (!moduleOneState.reviewedEvidence.includes(evidenceId)) moduleOneState.reviewedEvidence.push(evidenceId);
      moduleOneState.validationError = '';
      moduleOneJustCorrect = evidenceId;
      moduleOneSave();
      moduleOneRenderDynamic('m01-fact-success');
      return;
    }

    if (event.target.closest('[data-m01-reset]')) {
      moduleOneState = LabRuntime.resetCaseState(MODULE_ONE_LAB_ID, 'soc-01', moduleOneUser, MODULE_ONE_DEFAULT_STATE);
      if (typeof markModuleLabComplete === 'function') {
        markModuleLabComplete(moduleOneUser, 'soc-analyst', 'soc-01', MODULE_ONE_CATALOG_LAB_KEY, false);
        markModuleLabComplete(moduleOneUser, 'soc-analyst', 'soc-01', 'lab-soc-escalation', false);
      }
      moduleOneRenderDynamic('m01-scenario-title');
    }
  });

  root.addEventListener('change', (event) => {
    if (fromCaseConsole(event)) return;
    const input = event.target;
    if (input.closest('#m01-practice-form') && ['status', 'severity', 'disposition', 'escalation', 'escalateTo'].includes(input.name)) {
      const key = input.name === 'severity' ? 'priority' : input.name === 'disposition' ? 'verdict' : input.name;
      moduleOneState.practice[key] = input.value;
      if (input.name === 'severity') moduleOneState.practice.severity = input.value;
      if (input.name === 'disposition') moduleOneState.practice.disposition = input.value;
      moduleOneState.practice.actionHistory.push({ action: `Updated ${input.name}`, at: new Date().toISOString() });
      moduleOneSave(); moduleOneRenderDynamic(); return;
    }
    if (['verdict', 'priority', 'phase', 'decision'].includes(input.name)) {
      moduleOneState[input.name] = input.value;
      moduleOneState.validationError = '';
      moduleOneSave();
    }
  });

  root.addEventListener('input', (event) => {
    if (fromCaseConsole(event)) return;
    if (event.target.closest('#m01-practice-form') && event.target.name === 'notes') {
      moduleOneState.practice.notes = event.target.value;
      moduleOneSave(); return;
    }
    const slot = event.target.closest('[data-m01-mask-slot]');
    if (slot) {
      const mask = slot.closest('[data-m01-mask]');
      if (!mask) return;
      const characters = Array.from(slot.value).filter(moduleOneMaskIsEditable);
      slot.value = characters[0] || '';
      moduleOneSyncMask(mask);
      if (slot.value) {
        const slots = moduleOneMaskSlots(mask);
        const nextSlot = slots[slots.indexOf(slot) + 1];
        if (nextSlot) nextSlot.focus();
      }
      return;
    }

    if (event.target.id === 'm01-rationale') {
      moduleOneState.rationale = event.target.value;
      moduleOneSave();
      return;
    }

    if (event.target.name !== 'notes') return;
    moduleOneState.notes = event.target.value;
    const count = root.querySelector('#m01-note-count span');
    if (count) count.textContent = String(event.target.value.length);
    moduleOneSave();
  });

  root.addEventListener('keydown', (event) => {
    const slot = event.target.closest('[data-m01-mask-slot]');
    if (!slot) return;
    const mask = slot.closest('[data-m01-mask]');
    if (!mask) return;
    const slots = moduleOneMaskSlots(mask);
    const index = slots.indexOf(slot);

    if (event.key === 'ArrowLeft' && slots[index - 1]) {
      event.preventDefault();
      slots[index - 1].focus();
      return;
    }
    if (event.key === 'ArrowRight' && slots[index + 1]) {
      event.preventDefault();
      slots[index + 1].focus();
      return;
    }
    if (event.key === 'Home') {
      event.preventDefault();
      slots[0]?.focus();
      return;
    }
    if (event.key === 'End') {
      event.preventDefault();
      slots[slots.length - 1]?.focus();
      return;
    }
    if (event.key === 'Backspace' && !slot.value && slots[index - 1]) {
      event.preventDefault();
      slots[index - 1].value = '';
      slots[index - 1].focus();
      moduleOneSyncMask(mask);
      return;
    }

    // Separators are visible, fixed mask characters. If a learner types one
    // while copying a value, ignore it and leave the next editable slot ready.
    if (event.key.length === 1 && !moduleOneMaskIsEditable(event.key)) {
      event.preventDefault();
    }
  });

  root.addEventListener('paste', (event) => {
    const slot = event.target.closest('[data-m01-mask-slot]');
    if (!slot) return;
    const mask = slot.closest('[data-m01-mask]');
    if (!mask) return;
    event.preventDefault();
    moduleOneFillMask(mask, slot, event.clipboardData?.getData('text/plain') || '');
  });

  root.addEventListener('submit', (event) => {
    const factForm = event.target.closest('[data-m01-fact]');
    if (factForm) {
      event.preventDefault();
      factForm.querySelectorAll('[data-m01-mask]').forEach(moduleOneSyncMask);
      const fact = MODULE_ONE_ALERT_ORIENTATION.scenario.evidence
        .find((item) => item.id === factForm.dataset.m01Fact);
      if (!fact || !fact.blanks) return;
      const wrong = fact.blanks
        .filter((blank) => !moduleOneBlankCorrect(blank, factForm.elements[blank.key].value))
        .map((blank) => blank.key);

      if (!wrong.length) {
        if (!moduleOneState.reviewedEvidence.includes(fact.id)) moduleOneState.reviewedEvidence.push(fact.id);
        moduleOneState.factWrong = [];
        moduleOneState.factError = '';
        moduleOneJustCorrect = fact.id;
        moduleOneSave();
        moduleOneRenderDynamic('m01-fact-success');
        return;
      }

      const tries = moduleOneFactTries(fact.id) + 1;
      moduleOneState.factTries[fact.id] = tries;
      moduleOneState.factWrong = wrong;
      moduleOneState.factError = wrong.length === fact.blanks.length
        ? 'Not yet — none of these match the log. Go back to the sign-in log and read the row again.'
        : `Close. ${wrong.length} of ${fact.blanks.length} still do not match the log — the marked fields.`;
      moduleOneSave();
      moduleOneRenderDynamic('m01-evidence-title');
      return;
    }

    if (event.target.id === 'm01-form') {
      event.preventDefault();
      const missing = ['verdict', 'priority', 'phase', 'decision'].filter((name) => !moduleOneState[name]);
      if (missing.length) {
        moduleOneState.validationError = 'Choose an answer for each numbered decision.';
        moduleOneSave();
        moduleOneRenderDynamic('m01-feedback');
        return;
      }

      const rationaleLength = (moduleOneState.rationale || '').trim().length;
      if (rationaleLength < 40) {
        moduleOneState.validationError = 'Explain your reasoning in at least 40 characters. Why did you choose this priority and next action?';
        moduleOneSave();
        moduleOneRenderDynamic('m01-feedback');
        return;
      }

      const result = moduleOneScore();
      moduleOneState.attempts += 1;
      moduleOneState.score = result.score;
      moduleOneState.bestScore = Math.max(moduleOneState.bestScore || 0, result.score);
      moduleOneState.breakdown = result.breakdown;
      moduleOneState.feedback = result.feedback;
      moduleOneState.validationError = '';
      moduleOneState.lastSubmittedAt = new Date().toISOString();
      // Coached practice, not the graded artifact — no recordLabAttempt here.
      // Sending this to the faculty grading queue would recreate exactly the
      // "two things need review" problem Prove It is meant to avoid; only
      // Prove It's submission (moduleOneFinalizeProveIt) goes to faculty.
      const passed = result.score >= MODULE_ONE_ALERT_ORIENTATION.passingScore;
      if (passed) {
        moduleOneState.completed = true;
        if (!moduleOneState.flags.includes(MODULE_ONE_FLAG)) moduleOneState.flags.push(MODULE_ONE_FLAG);
      }
      moduleOneSave();
      if (passed && typeof markModuleLabComplete === 'function') {
        markModuleLabComplete(moduleOneUser, 'soc-analyst', 'soc-01', MODULE_ONE_CATALOG_LAB_KEY);
      }
      moduleOneSyncCompletion();
      moduleOneRenderDynamic('m01-feedback');
      moduleOneRefreshHeroProgress();
      return;
    }

  });

  // Lesson work event listeners. Delegated on #m01-lessons rather than
  // `document` because that element is part of moduleOneLessons()'s output
  // and is discarded and recreated on every render() — unlike `document`,
  // which persists, so a listener attached there would double up every time
  // wireModuleOneLab() runs again (it runs after every render()).
  document.getElementById('m01-reset-bar')?.addEventListener('click', (event) => {
    const btn = event.target.closest('#m01-reset-questions');
    if (!btn || btn.disabled) return;
    moduleOneResetNote = null;
    moduleOneConfirmReset(btn);
  });
  document.querySelectorAll('[data-m01-lesson]').forEach((lessonDetails) => {
    lessonDetails.addEventListener('toggle', () => {
      const lessonNumber = String(lessonDetails.dataset.m01Lesson);
      if (!moduleOneState.lessonWork[lessonNumber]) {
        moduleOneState.lessonWork[lessonNumber] = {};
      }
      moduleOneState.lessonWork[lessonNumber].open = lessonDetails.open;
      moduleOneSave();
    });
  });

  const lessonsRoot = document.getElementById('m01-lessons');
  if (lessonsRoot) {
    lessonsRoot.addEventListener('change', (event) => {
      const input = event.target;
      if (input.dataset.m01LqLesson) {
        const lessonNumber = String(input.dataset.m01LqLesson);
        const questionId = input.dataset.m01LqQuestion;
        moduleOneLessonSetAnswer(lessonNumber, questionId, input.value);
        moduleOneShowLessonChange(lessonNumber, questionId);
        moduleOneRefreshResetBar();
      }
    });

    lessonsRoot.addEventListener('click', async (event) => {
      const retryBtn = event.target.closest('[data-m01-lesson-retry]');
      if (retryBtn) {
        const lessonNumber = String(retryBtn.dataset.m01LessonRetry);
        // moduleOneLessonRetry() refuses a lesson that already counts.
        moduleOneLessonRetry(lessonNumber);
        await render();
        const lessonEl = document.querySelector('[data-m01-lesson="' + lessonNumber + '"]');
        if (lessonEl) lessonEl.open = true;
        return;
      }
      const checkBtn = event.target.closest('[data-m01-lesson-check]');
      if (checkBtn) {
        const lessonNumber = String(checkBtn.dataset.m01LessonCheck);
        moduleOneLessonCheck(lessonNumber);
        moduleOneSyncCompletion();
        // render() is async, rebuilds the page and closes every lesson card
        // (collapseCourseCardsByDefault): wait for it, reopen this lesson and
        // show the learner their per-question feedback and score.
        await render();
        const lessonEl = document.querySelector('[data-m01-lesson="' + lessonNumber + '"]');
        if (lessonEl) {
          lessonEl.open = true;
          const result = lessonEl.querySelector('.m01-quiz-summary') || lessonEl;
          requestAnimationFrame(() => result.scrollIntoView({ block: 'center' }));
        }
      }
    });
  }
}

async function moduleOneReceiveCoachCompletion(event) {
  if (!event.data || event.data.type !== 'mnt-coach-complete' || event.data.id !== 'm01') return;
  if (event.origin !== new URL(SIM_ORIGIN).origin) return;
  // Legacy simulator completion does not submit the inline ITSM ticket.
  // Leave the current Module 01 state and the separate Day-1 orientation tour
  // untouched; only the Guided Lab ticket Submit handler records completion.
}

registerModuleLab({
  program: 'soc-analyst',
  moduleNumber: 1,
  moduleKey: 'soc-01',
  view: viewModuleOne,
  sections: moduleOneGetNavSections,
  wire: wireModuleOneLab,
  onMessage: moduleOneReceiveCoachCompletion,
});
