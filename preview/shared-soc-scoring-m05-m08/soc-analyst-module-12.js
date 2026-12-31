/* Module 12 — independent SOC Analyst capstone.
 * The only course module that exposes the integrated investigation range.
 * All people, hosts, addresses, hashes, and business details are synthetic.
 */

const MODULE_TWELVE_LAB_ID = 'm12-integrated-capstone-v1';
const MODULE_TWELVE_CATALOG_KEY = 'lab-capstone';
const MODULE_TWELVE_FLAG = 'M12-CAPSTONE-INVESTIGATION-PASSED';
const MODULE_TWELVE_PASSING_SCORE = 70;

// These are orientation materials for the independent range, not scored
// stages. The capstone deliberately keeps its single integrated assessment
// inside the range rather than splitting the experience into L→Q→L units.
const MODULE_TWELVE_PREPARATION_LECTURES = [
  {
    title: 'Scenario orientation',
    focus: 'Read the case as an analyst, not as a puzzle with a hidden answer.',
    script: 'Operation Amber Finch begins with a high-priority signal involving a user, a workstation, and a suspicious destination. Your job is to decide what the record proves, what it does not prove, and what action is safe. The expected outcome is a defensible incident record: a bounded scope, a reproducible timeline, proportionate response, and a clear recovery gate.',
    practice: 'Before opening a console, write a one-sentence working hypothesis and list the entities and time window you will test.',
  },
  {
    title: 'Environment architecture',
    focus: 'Understand how the synthetic range connects signals, evidence, and case work.',
    script: 'The range presents several analyst surfaces over one shared incident slice. Alert and message records establish the lead; process, endpoint, identity, and network records let you pivot and correlate; enrichment and exposure records add context; response and ITSM tickets capture decisions. Treat each surface as a source with a different purpose, then join observations by entity and time rather than by a convenient story.',
    practice: 'Use the console labels to predict the next useful pivot: alert → message → process → network/identity → scope and exposure → response → case.',
  },
  {
    title: 'Rules of engagement',
    focus: 'Operate within authorization, safety, and evidence-preservation boundaries.',
    script: 'This is a contained training environment. Use only the supplied synthetic records and authorized response choices. Do not broaden a response beyond verified scope, delete or alter evidence, treat an unfamiliar value as malicious by itself, or close the case before recovery is validated. When evidence is incomplete, say so and record the next bounded check instead of inventing certainty.',
    practice: 'For every proposed action, name its target, purpose, authorization, evidence impact, and validation condition.',
  },
  {
    title: 'Available tools',
    focus: 'Choose the least disruptive tool that answers the current question.',
    script: 'The alert queue helps prioritize; message evidence explains delivery and user action; query records support repeatable pivots; endpoint data exposes process ancestry and persistence; identity and network records establish session and connection scope; enrichment tests indicator confidence; exposure identifies contributing conditions; response and case surfaces preserve decisions. A good analyst moves between these tools with a question, not by collecting every row.',
    practice: 'Keep a short pivot log: question, source consulted, record identifier, observation, and the next question it creates.',
  },
  {
    title: 'Investigation methodology',
    focus: 'Build a timeline and test a hypothesis with independent evidence.',
    script: 'Start with the alert, normalize timestamps, and reconstruct the sequence from user action to execution, connection, and identity activity. Corroborate important claims across sources, distinguish observed facts from interpretation, and search for matching indicators outside the first host or account. Bound the result to the available telemetry: “no match found in this search” is useful, but it is not proof that no other activity exists.',
    practice: 'For each conclusion, retain one direct observation and one corroborating observation; record uncertainty beside the conclusion.',
  },
  {
    title: 'Documentation expectations',
    focus: 'Make another analyst able to reproduce and challenge your reasoning.',
    script: 'The final record should contain the verdict and priority, a time-ordered narrative, affected entities, evidence identifiers, query or pivot logic, response decisions, residual uncertainty, and accountable follow-up. Write the executive summary for a decision-maker and the technical narrative for an investigator. Use precise language: observed, correlated, assessed, contained, and verified are different claims.',
    practice: 'Draft notes while investigating. Do not wait until the end to reconstruct why a record mattered or why an action was chosen.',
  },
  {
    title: 'Incident-handling workflow',
    focus: 'Carry the case from triage through validated recovery and closure.',
    script: 'Move through a disciplined loop: triage the signal, investigate and scope it, preserve evidence, contain the confirmed entities, eradicate the cause, recover with validation, and communicate closure with follow-up ownership. Blocking an indicator is not the same as recovering a host or identity. The case is ready to close only when the recovery evidence, policy correction, owner validation, and monitoring plan are recorded.',
    practice: 'Before submitting, check that every response action has a target and every closure claim has a validation record.',
  },
];

// Review prompts cover capstone competencies without disclosing scenario
// determinations. These are optional preparation, not scored assessment work.
const MODULE_TWELVE_PREPARATION_REVIEW = [
  { title: 'Assess intelligence', prompt: 'What local evidence would you seek before treating an external indicator as relevant to an alert?' },
  { title: 'Build a repeatable query', prompt: 'How would you adjust a query that returns no results, while keeping the investigation bounded?' },
  { title: 'Turn analysis into detection', prompt: 'What would you check before scheduling a detection built from a successful historical search?' },
  { title: 'Separate alerts and incidents', prompt: 'What evidence would support linking two alerts to the same incident rather than keeping them separate?' },
  { title: 'Correlate across sources', prompt: 'How would you distinguish a delivered message from evidence that its attachment executed?' },
  { title: 'Build a timeline and scope', prompt: 'How would you describe a search that found no related activity on a second device?' },
  { title: 'Map demonstrated behavior', prompt: 'What should accompany an ATT&CK technique in a defensible investigation note?' },
  { title: 'Choose a safe response', prompt: 'What should an analyst verify before isolating a device or running an automated response?' },
  { title: 'Verify recovery', prompt: 'What evidence would you request before recommending that a recovered system return to service?' },
  { title: 'Communicate and hand off', prompt: 'How would your technical handoff and executive summary differ for the same investigation?' },
];

// Shared incident ticket core; assessment decisions stay on their console tabs.
const MODULE_TWELVE_CASE = {
  caseId: 'INC-4821',
  userOptions: [
    { id: 'acct-204', text: 'acct-204', tier: 'principal' },
    { id: 'system', text: 'system', tier: 'pivot' },
    { id: 'acct-091', text: 'acct-091', tier: 'noise' },
    { id: 'backup-job', text: 'backup-job', tier: 'noise' },
    { id: 'm.alvarez', text: 'm.alvarez', tier: 'noise' },
    { id: 'svc-mail', text: 'svc-mail', tier: 'noise' },
  ],
  deviceOptions: [
    { id: 'ws-204', text: 'WS-204', tier: 'principal' },
    { id: 'ws-118', text: 'WS-118', tier: 'pivot' },
    { id: 'mail-edge-02', text: 'mail-edge-02', tier: 'noise' },
    { id: 'srv-file-09', text: 'SRV-FILE-09', tier: 'noise' },
    { id: 'ws-091', text: 'WS-091', tier: 'noise' },
    { id: 'lap-233', text: 'LAP-233', tier: 'noise' },
  ],
  dispositionOptions: [
    { id: 'true-positive', text: 'True-positive incident' },
    { id: 'benign-close', text: 'Benign — close alert' },
  ],
  departmentOptions: [
    { id: 'tier2-soc', text: 'Tier 2 SOC — Incident Response', fit: 100 },
    { id: 'identity-response', text: 'Identity Response', fit: 60,
      note: 'Identity Response can act on acct-204, but the case also has confirmed endpoint execution on WS-204 it has no authority over — Tier 2 SOC owns both legs together.' },
    { id: 'endpoint-edr', text: 'Endpoint / EDR Team', fit: 55,
      note: 'EDR can isolate WS-204, but can’t revoke acct-204’s compromised session on its own — Tier 2 SOC coordinates both actions.' },
    { id: 'help-desk', text: 'Help Desk', fit: 5,
      bounce: 'Help Desk can’t act on a confirmed identity compromise with endpoint execution — this needs Tier 2 SOC’s incident-response authority.' },
  ],
  correctAffectedUser: 'acct-204',
  correctAffectedDevice: 'ws-204',
  correctDisposition: 'true-positive',
  correctSeverity: 'high',
  correctEscalateTo: 'tier2-soc',
};

function moduleTwelveFreshDefaults() {
  return {
    learnItStep: 0,
    stageVisits: [], notes: '', breakdown: null, feedback: [],
    criticalErrors: [], validationError: '', lastSubmittedAt: '',
    // Standard case-record ticket fields (docs/specs/MODULE_STANDARD.md §7.2).
    submitted: false, status: '', severity: '', affectedUser: '', affectedDevice: '',
    disposition: '', escalation: '', escalateTo: '', findings: {}, actionHistory: [],
    showMissing: false, tools: {}, assessmentState: null, reviewPayload: null, checklist: [],
  };
}

let moduleTwelveState = null;
let moduleTwelveUser = null;
let moduleTwelveProgram = null;

function moduleTwelvePrerequisites(user, program) {
  return Array.from({ length: 11 }, (_, index) => {
    const key = `soc-${String(index + 1).padStart(2, '0')}`;
    const result = typeof moduleCompletion === 'function'
      ? moduleCompletion(program, key, user)
      : { complete: false };
    return { key, number: index + 1, title: program.modules[key].title, complete: result.complete === true };
  });
}

function moduleTwelveUnlocked(user, program) {
  return moduleTwelvePrerequisites(user, program).every((item) => item.complete);
}

// Unlock the capstone so it can be sent again: after a redo, or after a
// submit whose lab_attempts row never saved. An unsaved submit also gives back
// its attempt number, because moduleTwelveLoad() treats any counted attempt
// as submitted. A re-opened case is worked as the CASE with its incidents
// (rubric v3), like any unsubmitted capstone.
function moduleTwelveReopenCapstone({ unsaved = false } = {}) {
  moduleTwelveState.submitted = false;
  moduleTwelveState.completed = false;
  if (unsaved) moduleTwelveState.attempts = Math.max(0, (Number(moduleTwelveState.attempts) || 0) - 1);
  if (moduleTwelveState.assessmentState) moduleTwelveState.assessmentState.rubricVersion = 3;
  moduleTwelveSave();
}

function moduleTwelveLoad(user, program) {
  if (moduleTwelveUser?.email !== user?.email) moduleTwelveLearnViewed = null;
  moduleTwelveUser = user;
  moduleTwelveProgram = program;
  moduleTwelveState = LabRuntime.loadCaseState(MODULE_TWELVE_LAB_ID, 'soc-12', user, moduleTwelveFreshDefaults());
  moduleTwelvePracticeState = LabRuntime.loadCaseState(MODULE_TWELVE_PRACTICE_ID, 'soc-12', user, { answers: {}, checks: {} });
  if (!moduleTwelvePracticeState || typeof moduleTwelvePracticeState !== 'object') moduleTwelvePracticeState = { answers: {}, checks: {} };
  if (!moduleTwelvePracticeState.answers || typeof moduleTwelvePracticeState.answers !== 'object') moduleTwelvePracticeState.answers = {};
  if (!moduleTwelvePracticeState.checks || typeof moduleTwelvePracticeState.checks !== 'object') moduleTwelvePracticeState.checks = {};
  // Earlier capstone submissions displayed a live rubric breakdown. Preserve
  // those submissions as locked and show only the standard review status.
  if (moduleTwelveState.attempts > 0 || moduleTwelveState.breakdown) moduleTwelveState.submitted = true;
  moduleTwelveState.assessmentState = SocM12AssessmentState.load(user, SocM12AssessmentData);
  if (!moduleTwelveState.submitted) moduleTwelveState.assessmentState.rubricVersion = 3;
  if (!moduleTwelveState.tools || typeof moduleTwelveState.tools !== 'object') moduleTwelveState.tools = {};
  ['stageVisits', 'feedback', 'criticalErrors', 'flags'].forEach((key) => {
    if (!Array.isArray(moduleTwelveState[key])) moduleTwelveState[key] = [];
  });
  // Case-record migration: default any field an older saved attempt never
  // had. `notes` now carries the technical narrative that used to live in
  // `analystNarrative`; backfill it once so in-progress drafts are not
  // silently emptied.
  if (typeof moduleTwelveState.notes !== 'string') moduleTwelveState.notes = typeof moduleTwelveState.analystNarrative === 'string' ? moduleTwelveState.analystNarrative : '';
  if (!moduleTwelveState.findings || typeof moduleTwelveState.findings !== 'object') moduleTwelveState.findings = {};
  if (!Array.isArray(moduleTwelveState.actionHistory)) moduleTwelveState.actionHistory = [];
  ['status', 'severity', 'affectedUser', 'affectedDevice', 'disposition', 'escalation', 'escalateTo'].forEach((key) => {
    if (typeof moduleTwelveState[key] !== 'string') moduleTwelveState[key] = '';
  });
  moduleTwelveState.checklist = Array.isArray(moduleTwelveState.checklist)
    ? [...new Set(moduleTwelveState.checklist.filter((i) => Number.isInteger(i) && i >= 0 && i < MODULE_TWELVE_SHIFT_CHECKLIST.length))] : [];
  if (typeof moduleTwelveState.submitted !== 'boolean') moduleTwelveState.submitted = false;
  if (typeof moduleTwelveState.showMissing !== 'boolean') moduleTwelveState.showMissing = false;
  // Any already-completed old-form attempt keeps its pass and stays a
  // locked, submitted ticket — never re-opened by this migration. Backfill
  // the ticket fields from the legacy answers where possible so the locked
  // record reads sensibly instead of showing blank selects.
  if (moduleTwelveState.completed) {
    moduleTwelveState.submitted = true;
    const legacy = moduleTwelveState.answers || {};
    if (!moduleTwelveState.disposition && legacy.verdict) moduleTwelveState.disposition = legacy.verdict;
    if (!moduleTwelveState.severity && legacy.severity) moduleTwelveState.severity = legacy.severity;
    if (!moduleTwelveState.status) moduleTwelveState.status = 'resolved';
    const legacyScope = Array.isArray(legacy.scope) ? legacy.scope : [];
    if (!moduleTwelveState.affectedUser) moduleTwelveState.affectedUser = legacyScope.find((id) => id.startsWith('acct-')) || '';
    if (!moduleTwelveState.affectedDevice) moduleTwelveState.affectedDevice = legacyScope.find((id) => id.startsWith('ws-')) || '';
    if (!moduleTwelveState.escalation) moduleTwelveState.escalation = 'required';
    if (!moduleTwelveState.escalateTo) moduleTwelveState.escalateTo = 'tier2-soc';
  }
  // The old form answers are only needed for the one-time ticket backfill.
  // Do not carry the retired answer-key-shaped object into future saves.
  delete moduleTwelveState.answers;
  // A returned capstone, or a submit whose attempt never reached the database
  // (proveItLatchIsStale), re-opens the case so it can be sent again.
  const latest = user?.latestLabAttemptByKey?.[MODULE_TWELVE_CATALOG_KEY];
  if (moduleTwelveState.submitted === true
    && (latest?.redoRequested === true || (typeof proveItLatchIsStale === 'function' && proveItLatchIsStale(user, MODULE_TWELVE_CATALOG_KEY)))) {
    moduleTwelveReopenCapstone({ unsaved: !latest });
  }
  if (moduleTwelveUnlocked(user, program) && typeof markModuleContentOpened === 'function') {
    markModuleContentOpened(user, 'soc-analyst', 'soc-12');
  }
  return moduleTwelveState;
}

function moduleTwelveSave() {
  if (moduleTwelveState && !moduleTwelveState.submitted) {
    moduleTwelveState.assessmentState = SocM12ToolBridge.project(moduleTwelveState.tools, moduleTwelveState.console?.m12, moduleTwelveState.assessmentState, SocM12AssessmentData);
  }
  if (moduleTwelveUser && moduleTwelveState) {
    SocM12AssessmentState.save(moduleTwelveUser, moduleTwelveState.assessmentState || {}, SocM12AssessmentData);
    LabRuntime.saveCaseState(MODULE_TWELVE_LAB_ID, 'soc-12', moduleTwelveUser, moduleTwelveState);
  }
}
let moduleTwelveLearnViewed = null;
const MODULE_TWELVE_PRACTICE_ID = 'm12-learn-practice-v1';
const MODULE_TWELVE_PRACTICE = [
  { id: 'context', prompt: 'An external IP appears in a report. What should you do before treating it as malicious?', options: ['Use context, time, entity, and behavior to assess it.', 'Block it everywhere immediately.', 'Assume the report is proof.', 'Delete the indicator.'], correct: 0, explanation: 'An indicator needs context and corroboration before a response decision.' },
  { id: 'query', prompt: 'How do you make a pivot repeatable?', options: ['Record the query, time range, filters, and result identifiers.', 'Rely on memory.', 'Copy only the final conclusion.', 'Change filters until the story fits.'], correct: 0, explanation: 'A reproducible query lets another analyst validate the finding.' },
  { id: 'detection', prompt: 'A new detection fires on a test event. What validates it?', options: ['Compare expected behavior with controlled benign and relevant records.', 'Deploy it without review.', 'Count the alert as compromise.', 'Disable logging.'], correct: 0, explanation: 'Validation checks detection behavior against known context and alternatives.' },
  { id: 'correlation', prompt: 'Two alerts are five minutes apart. What supports correlation?', options: ['A shared entity and behavior that fit the same timeline.', 'The fact they are both high priority.', 'A guess that the same actor caused both.', 'Their different timestamps.'], correct: 0, explanation: 'Correlation needs shared entities and compatible behavior, not timing alone.' },
  { id: 'sources', prompt: 'A major conclusion should be based on what?', options: ['Independent sources that corroborate the same claim.', 'One convenient alert.', 'A familiar indicator alone.', 'An unrecorded conversation.'], correct: 0, explanation: 'Multiple sources reduce the risk of over-reading one record.' },
  { id: 'scope', prompt: 'A search found no matches in two days of endpoint logs. What can you state?', options: ['No matches in that searched dataset and window.', 'The enterprise is clean.', 'The search was useless.', 'Every host is affected.'], correct: 0, explanation: 'Bounded results are useful but do not prove facts outside the search boundary.' },
  { id: 'attack', prompt: 'When mapping behavior to ATT&CK, what is defensible?', options: ['Map only the behavior supported by the evidence.', 'Name the most famous technique.', 'Use a technique as proof of attribution.', 'Map every possible technique.'], correct: 0, explanation: 'ATT&CK describes supported behavior; it is not attribution by itself.' },
  { id: 'approval', prompt: 'Containment requires an owner approval. What belongs in the handoff?', options: ['Target, evidence, requested action, authority, and validation condition.', 'An instruction with no target.', 'A promise that it already worked.', 'A request to delete evidence.'], correct: 0, explanation: 'Clear authority and validation details make containment safe and actionable.' },
  { id: 'recovery', prompt: 'When is a recovered host ready for service?', options: ['After clean, patched, healthy status is independently verified.', 'As soon as isolation succeeds.', 'When the user asks.', 'When the alert is hidden.'], correct: 0, explanation: 'Recovery requires verification, not merely completion of a task.' },
  { id: 'handoff', prompt: 'What should both technical and executive handoffs share?', options: ['Accurate impact, scope limits, actions, outcomes, and next ownership.', 'Raw logs without a conclusion.', 'An unsupported all-clear.', 'Only the analyst’s opinion.'], correct: 0, explanation: 'Both audiences need truthful status and ownership, expressed at the right level of detail.' },
];
// Display positions vary, while radio values retain the original option IDs.
// Existing saved v1 answers and check snapshots therefore remain valid.
function moduleTwelvePracticeOptions(question, index) {
  const offset = index % question.options.length;
  return question.options.map((_, displayIndex) => (displayIndex + offset) % question.options.length);
}
let moduleTwelvePracticeState = null; let moduleTwelvePracticeNote = ''; let moduleTwelvePracticeChecking = false;
function moduleTwelvePracticePanel() { const a = moduleTwelvePracticeState?.answers || {}; const c = moduleTwelvePracticeState?.checks || {}; return `<section class="m12-section m12-practice" id="m12-learn-practice" aria-labelledby="m12-practice-title"><div class="m12-section-heading"><span>Practice</span><div><p class="m12-kicker">Learn It practice</p><h3 id="m12-practice-title">Build defensible investigation decisions</h3></div></div><p>These fictional scenarios teach response skills and are independent of the capstone assessment and gates.</p>${MODULE_TWELVE_PRACTICE.map((q,i) => { const r=c[q.id]; return `<fieldset><legend>${i+1}. ${esc(q.prompt)}</legend>${moduleTwelvePracticeOptions(q,i).map((j)=>`<label><input type="radio" name="m12-practice-${q.id}" value="${j}" data-m12-practice-answer="${q.id}" ${Number(a[q.id])===j?'checked':''}${moduleTwelvePracticeChecking?' disabled':''}> ${esc(q.options[j])}</label>`).join('')} ${r?`<p role="${r.ok?'status':'alert'}">${esc(r.ok?'Correct. '+q.explanation:'Not quite. Reconsider the evidence and scope.')}</p>`:''}</fieldset>`;}).join('')}<button type="button" data-m12-practice-check${moduleTwelvePracticeChecking?' disabled':''}>Check practice</button><button type="button" data-m12-practice-reset${moduleTwelvePracticeChecking?' disabled':''}>Reset practice</button>${moduleTwelvePracticeNote?`<p role="status">${esc(moduleTwelvePracticeNote)}</p>`:''}</section>`; }
function moduleTwelvePracticeSave(done) { try { LabRuntime.saveCaseState(MODULE_TWELVE_PRACTICE_ID,'soc-12',moduleTwelveUser,moduleTwelvePracticeState,{onResult:done}); } catch (_) { if(done) done(false); } }
async function moduleTwelvePracticeReset() { try { await LabRuntime.flushAllCaseStateWrites(); } catch (_) { return false; } const before=JSON.parse(JSON.stringify(moduleTwelvePracticeState)); const keep=MODULE_TWELVE_PRACTICE.filter(q=>moduleTwelvePracticeState.checks[q.id]?.ok).map(q=>q.id); moduleTwelvePracticeState={answers:Object.fromEntries(keep.filter(id=>before.answers[id]!==undefined).map(id=>[id,before.answers[id]])),checks:Object.fromEntries(keep.map(id=>[id,before.checks[id]]))}; try { const result=await new Promise(resolve=>moduleTwelvePracticeSave(resolve)); if(result!==true) throw new Error('save'); return true; } catch (_) { moduleTwelvePracticeState=before; try{moduleTwelvePracticeSave();}catch(__){} return false; } }
function moduleTwelveWirePractice() { const root=document.getElementById('m12-learn-practice'); if(!root||!moduleTwelvePracticeState)return; root.addEventListener('change',e=>{const i=e.target.closest('[data-m12-practice-answer]');if(!i||moduleTwelvePracticeChecking)return;moduleTwelvePracticeState.answers[i.dataset.m12PracticeAnswer]=Number(i.value);delete moduleTwelvePracticeState.checks[i.dataset.m12PracticeAnswer];moduleTwelvePracticeSave();}); root.addEventListener('click',async e=>{if(e.target.closest('[data-m12-practice-reset]')){if(moduleTwelvePracticeChecking)return;const b=document.createElement('div');b.className='m01-reset-backdrop';b.innerHTML='<div class="m01-reset-dialog" role="dialog" aria-modal="true" aria-labelledby="m12-reset-title"><h3 id="m12-reset-title">Reset unfinished practice?</h3><p>Passed questions stay complete; unfinished answers and feedback are cleared.</p><button type="button" data-m12-reset-confirm>Reset practice</button><button type="button" data-m12-reset-cancel>Cancel</button></div>';let busy=false;let layer;const t=e.target.closest('[data-m12-practice-reset]');const close=()=>{if(busy)return;b.remove();layer?.close(false);t?.focus();};b.addEventListener('click',async x=>{if(x.target.closest('[data-m12-reset-cancel]')||x.target===b)return close();if(!x.target.closest('[data-m12-reset-confirm]')||busy)return;busy=true;b.querySelector('[data-m12-reset-confirm]').disabled=true;b.querySelector('[data-m12-reset-cancel]').disabled=true;let ok=false;try{ok=await moduleTwelvePracticeReset();}catch(_){}busy=false;close();moduleTwelvePracticeNote=ok?'Practice reset.':'The reset could not be saved; your earlier work was restored.';document.getElementById('m12-learn-practice').outerHTML=moduleTwelvePracticePanel();moduleTwelveWirePractice();});document.body.appendChild(b);layer=MntModal.open(b.querySelector('[role="dialog"]'),{onEscape:close,initialFocus:b.querySelector('[data-m12-reset-cancel]'),restoreFocus:null});return;}if(!e.target.closest('[data-m12-practice-check]')||moduleTwelvePracticeChecking)return;if(MODULE_TWELVE_PRACTICE.some(q=>moduleTwelvePracticeState.answers[q.id]===undefined))moduleTwelvePracticeNote='Answer every question before checking.';else{moduleTwelvePracticeChecking=true;const before=JSON.parse(JSON.stringify(moduleTwelvePracticeState));moduleTwelvePracticeState.checks=Object.fromEntries(MODULE_TWELVE_PRACTICE.map(q=>[q.id,{ok:Number(moduleTwelvePracticeState.answers[q.id])===q.correct}]));let saved=false;try{saved=await new Promise(resolve=>moduleTwelvePracticeSave(resolve));await LabRuntime.flushAllCaseStateWrites();}catch(_){saved=false;}if(saved!==true){moduleTwelvePracticeState=before;moduleTwelvePracticeNote='Check could not be saved; your answers were kept. Try again.';}else moduleTwelvePracticeNote='';moduleTwelvePracticeChecking=false;}root.outerHTML=moduleTwelvePracticePanel();moduleTwelveWirePractice();}); }
function moduleTwelveLearnItHtml() { const deck = LearnItDecks['soc-12']; return LearnItCards.render({ deck, step: moduleTwelveState.learnItStep || 0, viewed: moduleTwelveLearnViewed, done: (moduleTwelveState.learnItStep || 0) >= deck.length, prefix: 'm12', id: 'm12-learn-it', headingId: 'm12-learn-title', heading: 'Integrate the investigation', intro: 'Six reminders for the independent capstone.', readyHeading: 'Capstone recap, in six ideas', readyText: 'Review the course skills before opening the integrated range.', readyActionLabel: 'LEARN IT', finalActionLabel: 'Finish', doneHeading: 'Capstone recap complete', doneIntro: 'Use these skills in the independent capstone.' }); }
function moduleTwelveWireLearnIt() { const shell = document.querySelector('.m12-shell'); if (!shell || shell.dataset.learnItWired) return; shell.dataset.learnItWired = 'true'; LearnItCards.wire(shell, { prefix: 'm12', onStep: (step) => { moduleTwelveState.learnItStep = step; moduleTwelveLearnViewed = null; moduleTwelveSave(); document.getElementById('m12-learn-it').outerHTML = moduleTwelveLearnItHtml(); }, onView: (index) => { moduleTwelveLearnViewed = index; document.getElementById('m12-learn-it').outerHTML = moduleTwelveLearnItHtml(); shell.querySelector(`[data-m12-learn-view="${index}"]`)?.focus(); } }); }

function moduleTwelveScore() {
  const score = SocM12AssessmentScorer.score(moduleTwelveState.assessmentState, SocM12AssessmentData);
  const criticalErrors = score.unsafeExecution ? ['An unsafe state-changing action executed outside approved scope.'] : [];
  return {
    score: score.score, raw: score.rawScore, criticalErrors, scorePayload: score,
    breakdown: score.criteria.map((item) => ({ label: item.label, score: item.points, max: item.max, evidence: item.supportingEvidence, misses: item.misses })),
    feedback: score.review.feedback, hintPenalty: 0,
  };
}

function moduleTwelveHeader(user, program) {
  return moduleTopbar(user, program);
}

function moduleTwelveLockedView(user, program) {
  const prerequisites = moduleTwelvePrerequisites(user, program);
  const complete = prerequisites.filter((item) => item.complete).length;
  const module = program.modules['soc-12'];
  return `<div class="m12-shell">${moduleTwelveHeader(user, program)}<main class="m12-main mf-frame">
    <section class="m12-hero m12-hero-locked mf-hero" aria-labelledby="m12-title">
      <div><p class="m12-kicker mf-kicker">Module 12 · ${formatHandsOnDuration(module.durationMinutes)} · Independent capstone</p><h1 id="m12-title">${esc(module.title)}</h1>
      <p class="mf-lede">The integrated range stays sealed until every preceding module is complete. This prevents future evidence and the end-to-end scenario from bypassing the course sequence.</p></div>
      <div class="m12-lock-mark"><i class="ri-lock-2-line" aria-hidden="true"></i><strong>${complete}/11</strong><span>prerequisites complete</span></div>
    </section>
    ${moduleTwelveLearnItHtml()}${moduleTwelvePracticePanel()}
    <section class="m12-section mf-section" aria-labelledby="m12-gate-title"><div class="m12-section-heading mf-section-heading"><span class="mf-section-badge"><i class="ri-git-merge-line" aria-hidden="true"></i></span><div><p class="m12-kicker">Prerequisite gate</p><h2 id="m12-gate-title">Complete Modules 01–11 to unlock the incident</h2></div></div>
      <p class="m12-muted">Only completion status is shown. Incident evidence, investigation consoles, hints, and the simulator launch remain unavailable while the gate is closed.</p>
      <div class="m12-prereq-grid">${prerequisites.map((item) => `<a href="#/program/soc-analyst/module/${item.number}" class="m12-prereq ${item.complete ? 'is-complete' : ''}"><span>${String(item.number).padStart(2, '0')}</span><div><strong>${esc(item.title)}</strong><small>${item.complete ? 'Complete' : 'Required'}</small></div><i class="${item.complete ? 'ri-checkbox-circle-fill' : 'ri-lock-line'}" aria-hidden="true"></i></a>`).join('')}</div>
    </section>
  </main></div>`;
}

function moduleTwelveConsole() {
  return `<div class="m03e-console-host" id="m03e-console-m12">${moduleThreeConsoleHtml('m12')}</div>`;
}

const MODULE_TWELVE_TICKET_FINDINGS = [
  { name: 'priorityRationale', label: 'Priority rationale', type: 'textarea', minLength: 80, maxLength: 1000 },
  { name: 'scopeStatement', label: 'Scope statement', type: 'textarea', minLength: 100, maxLength: 1000 },
  { name: 'executiveSummary', label: 'Executive summary', type: 'textarea', minLength: 180 },
  { name: 'closureNote', label: 'Closure note', type: 'textarea', minLength: 100, maxLength: 2000 },
];

// Attempts submitted under rubric v1/v2 keep the single-incident ticket they
// were graded on; everything else works the parent CASE and its incidents.
function moduleTwelveCaseMode() {
  return !(moduleTwelveState.submitted && (moduleTwelveState.assessmentState?.rubricVersion || 1) < 3);
}

const MODULE_TWELVE_INCIDENT_STATUS = [['in-progress', 'In Progress'], ['pending', 'Pending'], ['resolved', 'Resolved']];
const MODULE_TWELVE_INCIDENT_DISPOSITIONS = [['true-positive', 'True positive'], ['benign-positive', 'Benign positive'], ['false-positive', 'False positive'], ['needs-investigation', 'Needs investigation']];

const moduleTwelveIncidentStatus = (record) => MODULE_TWELVE_INCIDENT_STATUS.find(([id]) => id === record?.status)?.[1] || 'New';
const moduleTwelveIncidentAlerts = (incidentId) => [...new Set((moduleTwelveState.assessmentState?.incidentLinks || []).filter((link) => link.incidentId === incidentId).map((link) => link.alertId))];

// Related-records tab strip at the top of the CASE and of each child incident:
// CASE-… | INC-… · status. Links come only from the analyst's Alerts-tab
// associations; each incident keeps its own record.
function moduleTwelveRecordTabs(activeId) {
  const parent = SocM12AssessmentData.scenario.parentCase;
  const incidents = moduleTwelveState.assessmentState?.incidents || {};
  const tab = (id, label) => `<button type="button" role="tab" aria-selected="${activeId === id}" class="${activeId === id ? 'is-active' : ''}" data-m12-open-incident="${esc(id === parent.id ? '' : id)}">${label}</button>`;
  return `<div class="m12-record-tabs"><nav role="tablist" aria-label="Related incidents">${tab(parent.id, esc(parent.id))}${parent.incidents.map((incident) => tab(incident.id, `${esc(incident.id)} · ${esc(moduleTwelveIncidentStatus(incidents[incident.id]))}`)).join('')}</nav>
    <p class="m03e-muted">Resolve each incident on its own evidence.</p></div>`;
}

// One child incident's record: parent, status, linked alerts (each opens in
// the Alerts tab), cited evidence, its own activity history, and its update form.
function moduleTwelveIncidentRecord(incidentId) {
  const parent = SocM12AssessmentData.scenario.parentCase;
  const incident = parent.incidents.find((item) => item.id === incidentId);
  const state = moduleTwelveState.assessmentState || {};
  const record = state.incidents?.[incidentId] || {};
  const alerts = moduleTwelveIncidentAlerts(incidentId);
  const disabled = moduleTwelveState.submitted ? 'disabled' : '';
  const option = (current) => ([id, text]) => `<option value="${esc(id)}" ${current === id ? 'selected' : ''}>${esc(text)}</option>`;
  const activity = (state.actionHistory || []).filter((action) => action.details?.incidentId === incidentId).reverse()
    .map((action) => `<li>#${esc(action.sequence)} · ${action.type === 'incident-link' ? `Linked ${esc(action.details.alertId)}` : `Set ${esc(moduleTwelveIncidentStatus(action.details))}${action.details.disposition ? ` · ${esc(action.details.disposition)}` : ''}`}</li>`).join('');
  return `${moduleTwelveRecordTabs(incidentId)}<section class="m01-console-pane m01-console-ticket" aria-label="Incident ${esc(incidentId)}">
    <div class="m01-ticket-case"><div class="m01-ticket-id"><span>ITSM Incident</span><strong>${esc(incidentId)}</strong><small>${esc(incident.title)}</small><small>Parent case: ${esc(parent.id)} · ${esc(parent.title)}</small></div></div>
    <p class="m03e-muted">Status: <strong>${esc(moduleTwelveIncidentStatus(record))}</strong>${record.disposition ? ` · ${esc(record.disposition)}` : ''}${record.evidenceIds?.length ? ` · Cited: ${esc(record.evidenceIds.join(', '))}` : ''}</p>
    <p class="m01-console-pane-title">Linked alerts</p>
    ${alerts.length ? `<div class="m03e-listing">${alerts.map((id) => { const alert = SocM12AssessmentData.scenario.queue.find((item) => item.id === id); return `<button type="button" data-m12-open-alert="${esc(id)}"><strong>${esc(id)}</strong><span>${esc(alert?.signal || 'Query-generated alert')} · open in Alerts</span></button>`; }).join('')}</div>` : '<p class="m03e-muted">None yet. Link alerts to this incident from the Alerts tab.</p>'}
    <form class="m01-ticket-form" data-m12-action="incident-update" data-incident-id="${esc(incidentId)}"><div class="m01-ticket-grid">
      <label class="m01-ticket-field"><span>Status</span><select name="status" required ${disabled}><option value="">Select…</option>${MODULE_TWELVE_INCIDENT_STATUS.map(option(record.status)).join('')}</select></label>
      <label class="m01-ticket-field"><span>Disposition</span><select name="disposition" ${disabled}><option value="">Select…</option>${MODULE_TWELVE_INCIDENT_DISPOSITIONS.map(option(record.disposition)).join('')}</select></label></div>
      <label class="m01-ticket-field m01-ticket-notes"><span>Incident note · cite the records that support it</span><textarea name="note" rows="4" required minlength="30" maxlength="1000" ${disabled}>${esc(record.note || '')}</textarea></label>
      <div class="m01-ticket-actions"><button type="submit" class="m01-submit" ${disabled}>Update ${esc(incidentId)}</button></div></form>
    ${activity ? `<details class="m01-action-history" open><summary>Incident activity</summary><ul>${activity}</ul></details>` : ''}
  </section>`;
}

function moduleTwelveCaseSpec() {
  return {
    ...(moduleTwelveCaseMode()
      ? { caseId: SocM12AssessmentData.scenario.parentCase.id, incidentIds: SocM12AssessmentData.scenario.parentCase.incidents.map((item) => item.id) }
      : { caseId: MODULE_TWELVE_CASE.caseId }),
    ticketType: 'Independent capstone · Operation Amber Finch',
    userOptions: MODULE_TWELVE_CASE.userOptions,
    deviceOptions: MODULE_TWELVE_CASE.deviceOptions,
    dispositionOptions: MODULE_TWELVE_CASE.dispositionOptions,
    departmentOptions: MODULE_TWELVE_CASE.departmentOptions,
    findings: MODULE_TWELVE_TICKET_FINDINGS,
    notesPlaceholder: 'Record your technical findings, supporting records, scope, response decisions, and remaining uncertainty.',
    notesMin: 260, notesMax: 5000,
    disabled: moduleTwelveState.submitted === true,
  };
}

function moduleTwelveTicketView() {
  const openIncident = moduleTwelveCaseMode() && typeof m03eState === 'function' && m03eState('m12').openIncident;
  if (openIncident && SocM12AssessmentData.scenario.parentCase.incidents.some((item) => item.id === openIncident)) return moduleTwelveIncidentRecord(openIncident);
  return `${moduleTwelveCaseMode() ? moduleTwelveRecordTabs(SocM12AssessmentData.scenario.parentCase.id) : ''}${caseRecordPane(moduleTwelveState, {
    ...moduleTwelveCaseSpec(), formId: 'm12-case-form',
    saveAttr: 'data-m12-save-case', submitAttr: 'data-m12-submit-case',
    panelId: 'm12-case-panel', compactRequirements: true,
    reviewStatus: caseRecordAttemptStatus(moduleTwelveUser?.latestLabAttemptByKey?.[MODULE_TWELVE_CATALOG_KEY]),
    beforeSubmitNote: "Check your answers first. Once you submit, you can't change the ticket until your instructor reviews it.",
    lockedMessage: 'Your incident ticket and range actions are waiting for instructor review. You cannot change the submitted ticket while it is under review. If your instructor sends it back, update and resubmit it.',
  })}`;
}

// Record the student's authored ticket findings into the same replayable log
// used by the range. Repeated saves with unchanged text add no actions.
function moduleTwelveSyncTicket() {
  if (moduleTwelveState.submitted) return;
  const fixture = SocM12AssessmentData;
  let state = moduleTwelveState.assessmentState;
  const citations = (text) => fixture.scenario.evidence.filter((item) => new RegExp(`\\b${item.id}\\b`, 'i').test(text)).map((item) => item.id);
  const record = (type, key, details) => {
    const last = [...state.actionHistory].reverse().find((action) => action.details?.ticketField === key);
    if (last && Object.keys(details).every((key) => JSON.stringify(last.details[key]) === JSON.stringify(details[key]))) return;
    state = SocM12AssessmentState.record(state, fixture, type, { ...details, ticketField: key });
  };
  // The ticket only fills a report/closure the student has not written on the Reporting tab; it never
  // overwrites one (UAT U40: Update Ticket replaced the technical/executive reports and cost evidence points).
  const authoredElsewhere = (entry) => Boolean(entry && !entry.ticketField);
  const fields = moduleTwelveState.findings;
  const ticketCore = Object.fromEntries(['status','severity','affectedUser','affectedDevice','disposition','escalation','escalateTo'].map((key) => [key, moduleTwelveState[key]]));
  ticketCore.priorityRationale = fields.priorityRationale || '';
  if (fields.scopeStatement?.trim()) record('investigation', 'scopeStatement', { domain: 'scope', finding: fields.scopeStatement.trim(), ticketCore, evidenceIds: citations(fields.scopeStatement), entityIds: [moduleTwelveState.affectedUser, moduleTwelveState.affectedDevice].filter(Boolean) });
  if (moduleTwelveState.notes.trim() && !authoredElsewhere(state.reports?.technical)) record('report', 'notes', { kind: 'technical', text: moduleTwelveState.notes.trim(), ticketCore, evidenceIds: citations(moduleTwelveState.notes) });
  if (fields.executiveSummary?.trim() && !authoredElsewhere(state.reports?.executive)) record('report', 'executiveSummary', { kind: 'executive', text: fields.executiveSummary.trim(), ticketCore, evidenceIds: citations(fields.executiveSummary) });
  if (fields.closureNote?.trim() && moduleTwelveState.status && !authoredElsewhere(state.closure)) record('closure', 'closureNote', { decision: moduleTwelveState.status === 'resolved' ? 'close' : 'retain', rationale: fields.closureNote.trim(), ticketCore });
  moduleTwelveState.assessmentState = state;
}

function moduleTwelveReviewStatus() {
  const attempt = moduleTwelveUser?.latestLabAttemptByKey?.[MODULE_TWELVE_CATALOG_KEY];
  return attempt?.redoRequested ? 'Returned for remediation' : attempt?.reviewedAt ? 'Lab graded' : 'Submitted for faculty review';
}

// Practice It for the capstone: the shift's required actions, in working
// order. It names where each action happens, never what the answer is, and is
// not scored.
const MODULE_TWELVE_SHIFT_CHECKLIST = [
  ['Open your CASE', 'ITSM Ticket', 'Read its incidents and open work.', 'M01'],
  ['Triage alerts', 'Alerts', 'Disposition each; link it to its incident.', 'M01 · M03'],
  ['Judge indicators', 'Threat Intelligence', 'Malicious, benign, or unknown, from case records.', 'M04'],
  ['Investigate', 'Log Search · Email · Endpoint · Network · Exposure', 'Findings from each source; pin the evidence.', 'M03 · M05 · M07 · M08'],
  ['Timeline and scope', 'Timeline · Evidence', 'Order events; name affected hosts and accounts.', 'M03 · M05 · M07 · M10'],
  ['Map ATT&CK', 'ATT&CK', 'Only behavior a record shows.', 'M06 · M10'],
  ['Build detection', 'Log Search · Analytics Rules', 'Test, save, and schedule a rule.', 'M03 · M04'],
  ['Contain', 'Response', 'Preserve, approve, then contain.', 'M09'],
  ['Recover', 'Recovery', 'Remove persistence, restore, scan, monitor.', 'M09'],
  ['Resolve incidents', 'ITSM Ticket', 'Status and disposition, each on its own evidence.', 'M03 · M11'],
  ['Fill the ticket', 'ITSM Ticket', 'Severity, affected user and device, rationale, scope, work notes.', 'M01 · M10'],
  ['Report and hand off', 'Reporting · Operations', 'Technical, executive, lessons; handoff with owners.', 'M11'],
  ['Close and submit', 'ITSM Ticket', 'Resolve the CASE only when every incident is; then Submit Lab.', 'M01–M11'],
];

function moduleTwelvePracticeChecklist() {
  return `<details id="m12-section-practice" class="m12-section-collapsible mf-section"><summary><div class="m12-section-heading mf-section-heading"><span class="mf-section-badge">3</span><div><p class="m12-kicker mf-kicker">Practice It · shift checklist</p><h2 id="m12-practice-title">Work the shift in this order</h2></div><span class="mf-section-toggle" aria-hidden="true"><i class="ri-arrow-down-s-line"></i></span></div></summary><section class="m12-section mf-section-body" id="m12-practice">
    <p class="m12-muted">Tick each step as you finish it. Your ticks save to your account, so your progress follows you across sessions and devices. Not scored. <span id="m12-checklist-count">${moduleTwelveState.checklist.length} of ${MODULE_TWELVE_SHIFT_CHECKLIST.length} done.</span></p>
    <div class="m12-requirements">${MODULE_TWELVE_SHIFT_CHECKLIST.map(([label, where, detail, modules], index) => `<div><span>${String(index + 1).padStart(2, '0')}</span><input type="checkbox" data-m12-checklist="${index}" aria-label="${esc(label)}"${moduleTwelveState.checklist.includes(index) ? ' checked' : ''}><p><strong>${esc(label)}</strong><small>${esc(detail)}</small><em>${esc(where)} · ${esc(modules)}</em></p></div>`).join('')}</div>
  </section></details>`;
}

function moduleTwelvePreparation() {
  return `<details id="m12-section-preparation" class="m12-section-collapsible mf-section" open><summary><div class="m12-section-heading mf-section-heading"><span class="mf-section-badge">1</span><div><p class="m12-kicker mf-kicker">Learn It · capstone recap</p><h2 id="m12-preparation-title">Briefing before the independent range</h2></div><span class="mf-section-toggle" aria-hidden="true"><i class="ri-arrow-down-s-line"></i></span></div></summary><section class="m12-section mf-section-body" id="m12-preparation" aria-labelledby="m12-preparation-title">
    ${moduleTwelveLearnItHtml()}${moduleTwelvePracticePanel()}
    <details class="m12-deep-dive mf-deep-dive"><summary>Deep Dive · capstone preparation notes</summary>
    <p class="m12-muted">These short briefings establish the operating model for the capstone. Review them before investigating; they are guidance, not additional scored stages.</p>
    <div class="mf-lesson-grid">${MODULE_TWELVE_PREPARATION_LECTURES.map((lecture, index) => `<details class="mf-lesson"><summary><span class="mf-lesson-number">${String(index + 1).padStart(2, '0')}</span><span class="mf-lesson-icon"><i class="${esc(lecture.icon || 'ri-book-2-line')}" aria-hidden="true"></i></span><span class="mf-lesson-title"><strong>${esc(lecture.title)}</strong><small>${esc(lecture.focus)}</small></span><i class="ri-arrow-down-s-line mf-chevron" aria-hidden="true"></i></summary><div class="mf-lesson-body"><p>${esc(lecture.script)}</p><p class="mf-takeaway"><strong>Analyst prompt:</strong> ${esc(lecture.practice)}</p></div></details>`).join('')}</div>
    <h3>Capstone knowledge review</h3>
    <p class="m12-muted">Consider each question before entering the independent range. These optional prompts are not scored or submitted.</p>
    <div class="mf-lesson-grid">${MODULE_TWELVE_PREPARATION_REVIEW.map((item, index) => `<details class="mf-lesson"><summary><span class="mf-lesson-number">${String(index + 1).padStart(2, '0')}</span><span class="mf-lesson-title"><strong>${esc(item.title)}</strong></span><i class="ri-arrow-down-s-line mf-chevron" aria-hidden="true"></i></summary><div class="mf-lesson-body"><p class="mf-takeaway"><strong>Consider:</strong> ${esc(item.prompt)}</p></div></details>`).join('')}</div>
    </details>
  </section></details>`;
}

function moduleTwelveGetQuickNavItems() {
  return [
    { id: 'preparation', title: 'Preparation', kind: 'lecture', isComplete: true, scrollId: 'm12-hero' },
    { id: 'mission', title: 'Mission Requirements', kind: 'lab', isComplete: false, scrollId: 'm12-mission-title' },
    { id: 'investigation', title: 'Investigation Consoles', kind: 'lab', isComplete: false, scrollId: 'm12-range' },
    { id: 'assessment', title: 'Assessment', kind: 'lab', isComplete: false, scrollId: 'm12-ticket' },
  ];
}

function moduleTwelveGetSections() {
  const complete = Boolean(moduleTwelveState.completed);
  return [
    // This is an integrated capstone, not a sequential course flow. Keep all
    // sections reachable while the single cumulative assessment is in progress.
    { id: 'preparation', title: 'Capstone preparation', type: 'lecture', isComplete: true, scrollId: 'm12-preparation', gated: false },
    { id: 'mission', title: 'Mission requirements', type: 'read', isComplete: complete, scrollId: 'm12-mission-title', gated: false },
    // Practice It is a read-only shift checklist; the console below is the one
    // independent Assessment Lab, so it is not listed a second time.
    { id: 'practice', title: 'Shift checklist', type: 'read', phase: 'practice', isComplete: complete, scrollId: 'm12-practice-title', gated: false },
    { id: 'assessment', title: 'Assessment Lab', type: 'review', isComplete: complete, scrollId: 'm12-ticket', gated: false },
  ];
}

function viewModuleTwelve(user, program) {
  moduleTwelveLoad(user, program);
  if (!moduleTwelveUnlocked(user, program)) return moduleTwelveLockedView(user, program);
  SocM12AssessmentConsole.mount(null);
  const module = program.modules['soc-12'];
  const sections = moduleTwelveGetSections();
  return `<div class="m12-shell">${moduleTwelveHeader(user, program)}<div class="mquick-nav-layout">${moduleUnifiedNav(sections, { moduleKey: 'm12' })}<main class="m12-main mf-frame">
    <section class="m12-hero mf-hero" aria-labelledby="m12-title"><div><p class="m12-kicker mf-kicker">Module 12 · ${formatHandsOnDuration(module.durationMinutes)} · Final Assessment</p><h1 id="m12-title">${esc(module.title)}</h1><p class="m12-kicker mf-kicker">Case scenario · Operation Amber Finch</p><p class="mf-lede">Investigate a synthetic high-priority signal across the security operations range: discover what happened, bound impact, improve detection, and direct response. Close the case with a portfolio-grade report integrating competencies from Modules 01–11.</p>
      <div class="m12-hero-actions"><a class="m12-secondary" href="#m12-range"><i class="ri-arrow-down-line" aria-hidden="true"></i> Investigate here</a><a class="m12-primary" href="#m12-range" data-m12-open-ticket><i class="ri-file-check-line" aria-hidden="true"></i> Open ITSM Ticket</a></div></div>
      <dl class="mf-stats"><div><dt>Case</dt><dd>${esc(moduleTwelveCaseMode() ? SocM12AssessmentData.scenario.parentCase.id : MODULE_TWELVE_CASE.caseId)}</dd></div><div><dt>Mode</dt><dd>Independent assessment</dd></div><div><dt>Review</dt><dd>Faculty review</dd></div></dl></section>
    <section class="m12-objective"><div><i class="ri-focus-3-line" aria-hidden="true"></i></div><div><p class="m12-kicker">Assessment focus</p><h2>Demonstrate preparation, cross-source investigation, scoped response, verified recovery, and clear reporting across the integrated incident.</h2></div></section>
    <section class="m12-objective"><div><i class="ri-git-merge-line" aria-hidden="true"></i></div><div><p class="m12-kicker">Prior instruction</p><h2>This capstone draws on skills from all 11 prior modules: SOC operations foundations (M01), network and identity foundations (M02), SIEM and log analysis (M03), detection rule tuning (M04), endpoint investigation (M05), threat hunting (M06), network and email analysis (M07), vulnerability prioritization (M08), incident response (M09), evidence handling and case documentation (M10), and SOC metrics and communication (M11).</h2></div></section>
    ${moduleTwelvePreparation()}
    <details id="m12-section-mission" class="m12-section-collapsible mf-section" open><summary><div class="m12-section-heading mf-section-heading"><span class="mf-section-badge">2</span><div><p class="m12-kicker mf-kicker">Mission requirements</p><h2 id="m12-mission-title">Outcomes, not a prescribed attack path</h2></div><span class="mf-section-toggle" aria-hidden="true"><i class="ri-arrow-down-s-line"></i></span></div></summary><section class="m12-section mf-section-body"><p class="m12-muted">Let the evidence set the timeline. Your deliverables are the steps in the Shift Checklist below.</p></section></details>
    ${moduleTwelvePracticeChecklist()}
    <details id="m12-section-range" class="m12-section-collapsible mf-section mf-lab-section" data-lab-maximize><summary><div class="m12-section-heading mf-section-heading"><span class="mf-section-badge">4</span><div><p class="m12-kicker mf-kicker">Complete integrated range</p><h2 id="m12-range-title">Investigation consoles</h2></div><span class="mf-section-toggle" aria-hidden="true"><i class="ri-arrow-down-s-line"></i></span></div></summary><section class="m12-section m12-range-section mf-section-body" id="m12-range"><div id="m12-ticket"><div id="m12-console-root">${moduleTwelveConsole()}</div></div></section></details>

  </main></div></div>`;
}

function moduleTwelveRender(focusId) {
  const root = document.getElementById('app');
  if (!root || !moduleTwelveUser || !moduleTwelveProgram) return;
  SocM12AssessmentConsole.mount(null); // register M03 mount before rendering its shell
  root.innerHTML = viewModuleTwelve(moduleTwelveUser, moduleTwelveProgram);
  wireCommon();
  // This helper replaces the whole app shell, so restore this module's own
  // delegated listeners in addition to the shared portal listeners.
  wireModuleTwelveLab();
  if (focusId) requestAnimationFrame(() => { const target = document.getElementById(focusId); if (target) target.focus(); });
}

function wireModuleTwelveLab() {
  moduleTwelveWireLearnIt();
  moduleTwelveWirePractice();
  const shell = document.querySelector('.m12-shell');
  if (!shell || !moduleTwelveState || !moduleTwelveUnlocked(moduleTwelveUser, moduleTwelveProgram)) return;
  // The console must be wired on the first route render too, not only after
  // moduleTwelveRender(); otherwise its tabs are inert until some other
  // action re-renders the page. mount() is idempotent per console root.
  const consoleRoot = document.getElementById('m03e-console-m12');
  if (consoleRoot) SocM12AssessmentConsole.mount(consoleRoot);
  // wireCommon() dispatches registered-module wiring itself. Keep this guard
  // because moduleTwelveRender() also calls us explicitly after a full-shell
  // replacement; without it one click could produce two scored attempts.
  if (shell.dataset.m12Wired === 'true') return;
  shell.dataset.m12Wired = 'true';
  // Capture the Academy nav target before its shared scroll listener runs.
  shell.addEventListener('click', (event) => {
    if (event.target.closest('[data-m12-open-ticket], [data-mnav-chip-scroll="m12-ticket"]')) {
      event.preventDefault(); event.stopPropagation();
      m03eState('m12').tab = 'case'; moduleTwelveSave(); moduleTwelveRender('m12-case-panel');
      const target = document.getElementById('m12-ticket');
      target?.closest('details')?.setAttribute('open', '');
      target?.scrollIntoView({ behavior: 'smooth' });
    }
  }, true);
  shell.addEventListener('submit', (event) => {
    if (event.target.closest('#m12-case-form')) event.preventDefault();
  });
  shell.addEventListener('click', (event) => {
    if (moduleTwelveState.submitted) return;
    if (event.target.closest('[data-m12-save-case]')) {
      moduleTwelveSyncTicket();
      moduleTwelveState.actionHistory.push({ action: 'Updated incident ticket', at: new Date().toISOString() });
      moduleTwelveSave(); moduleTwelveRender('m12-case-panel'); return;
    }
    if (event.target.closest('[data-m12-submit-case]')) moduleTwelveFinalize();
  });
  shell.addEventListener('input', (event) => {
    const field = event.target;
    if (moduleTwelveState.submitted || !field.closest('#m12-case-form')) return;
    if (caseRecordApply(moduleTwelveState, field.name, field.value)) { moduleTwelveSave(); if (field.tagName === 'TEXTAREA') caseRecordRefreshPanel(moduleTwelveTicketView()); }
  });
  shell.addEventListener('change', (event) => {
    const field = event.target;
    if (field.dataset?.m12Checklist !== undefined) {
      const index = Number(field.dataset.m12Checklist);
      const ticked = new Set(moduleTwelveState.checklist);
      if (field.checked) ticked.add(index); else ticked.delete(index);
      moduleTwelveState.checklist = [...ticked].sort((a, b) => a - b);
      moduleTwelveSave();
      const count = shell.querySelector('#m12-checklist-count');
      if (count) count.textContent = `${moduleTwelveState.checklist.length} of ${MODULE_TWELVE_SHIFT_CHECKLIST.length} done.`;
      return;
    }
    if (moduleTwelveState.submitted || !field.closest('#m12-case-form')) return;
    if (!caseRecordApply(moduleTwelveState, field.name, field.value)) return;
    moduleTwelveSyncTicket(); moduleTwelveSave();
    if (field.tagName === 'SELECT') moduleTwelveRender('m12-case-panel');
  });
  function moduleTwelveFinalize() {
    if (moduleTwelveState.submitted) return;
    moduleTwelveSyncTicket(); moduleTwelveSave();
    const spec = moduleTwelveCaseSpec();
    if (!moduleTwelveState.stageVisits.includes('submission')) moduleTwelveState.stageVisits.push('submission');
    const result = moduleTwelveScore();
    moduleTwelveState.attempts = (moduleTwelveState.attempts || 0) + 1;
    moduleTwelveState.score = result.score;
    moduleTwelveState.bestScore = Math.max(moduleTwelveState.bestScore || 0, result.score);
    moduleTwelveState.breakdown = result.breakdown;
    moduleTwelveState.feedback = result.feedback;
    moduleTwelveState.criticalErrors = result.criticalErrors;
    moduleTwelveState.reviewPayload = result.scorePayload;
    moduleTwelveState.lastSubmittedAt = new Date().toISOString();
    moduleTwelveState.completed = result.score >= MODULE_TWELVE_PASSING_SCORE && result.criticalErrors.length === 0;
    // Every capstone Submit is a faculty submission. The internal rubric
    // recommendation remains in the instructor payload, never the student UI.
    moduleTwelveState.submitted = true;
    moduleTwelveState.actionHistory.push({ action: 'Submitted capstone for faculty review', at: moduleTwelveState.lastSubmittedAt });
    if (typeof recordProveItAttempt === 'function') {
      recordProveItAttempt(moduleTwelveUser, MODULE_TWELVE_CATALOG_KEY, {
        state: 'complete',
        submittedAt: moduleTwelveState.lastSubmittedAt,
        rubricVersion: 'soc-m12-prove-v3',
        score: result.score,
        result: {
          kind: 'soc-prove',
          breakdown: result.breakdown,
          feedback: result.feedback,
          criticalErrors: result.criticalErrors,
          critical_errors: result.criticalErrors,
          hintPenalty: result.hintPenalty,
          attempts: moduleTwelveState.attempts,
          case_record: moduleTwelveState,
          case_display: caseRecordDisplay(moduleTwelveState, spec),
          case_summary: caseRecordSummary(moduleTwelveState, spec),
          // Practice is not scored, but preserve the learner's saved shift
          // checklist alongside the assessment so faculty can see what was
          // ticked at submission time.
          shiftChecklist: {
            completed: [...moduleTwelveState.checklist],
            items: MODULE_TWELVE_SHIFT_CHECKLIST.map(([label, where, detail, modules], index) => ({
              label, where, detail, modules, checked: moduleTwelveState.checklist.includes(index),
            })),
          },
          notes: moduleTwelveState.notes,
          studentResponses: moduleTwelveState.assessmentState.reports,
          selectedEvidence: moduleTwelveState.assessmentState.selectedEvidence,
          actionHistory: moduleTwelveState.assessmentState.actionHistory,
          reviewPayload: result.scorePayload,
        },
      }, () => {
        moduleTwelveReopenCapstone({ unsaved: true });
        moduleTwelveRender('m12-case-panel');
      });
    }
    const artifactContent = {
      responses: moduleTwelveState.assessmentState.reports,
      studentResponses: moduleTwelveState.assessmentState.reports,
      actionHistory: moduleTwelveState.assessmentState.actionHistory,
      selectedEvidence: moduleTwelveState.assessmentState.selectedEvidence,
      determinations: moduleTwelveState.assessmentState.investigations,
      actions: [...moduleTwelveState.assessmentState.executions, ...moduleTwelveState.assessmentState.recovery],
      executiveSummary: moduleTwelveState.assessmentState.reports.executive?.text || '',
      analystNarrative: moduleTwelveState.assessmentState.reports.technical?.text || '',
      closureNote: moduleTwelveState.assessmentState.closure?.rationale || '',
      caseRecord: { status: moduleTwelveState.status, severity: moduleTwelveState.severity, affectedUser: moduleTwelveState.affectedUser, affectedDevice: moduleTwelveState.affectedDevice, disposition: moduleTwelveState.disposition, escalation: moduleTwelveState.escalation, escalateTo: moduleTwelveState.escalateTo },
      score: result.score,
      breakdown: result.breakdown,
      reviewPayload: result.scorePayload,
      feedback: result.feedback,
      criticalErrors: result.criticalErrors,
      hintPenalty: result.hintPenalty,
      attemptNumber: moduleTwelveState.attempts,
      passedAutomatedGate: moduleTwelveState.completed,
    };
    if (typeof persistPortfolioArtifact === 'function') {
      persistPortfolioArtifact(moduleTwelveUser, {
        moduleKey: 'soc-12', labKey: MODULE_TWELVE_CATALOG_KEY,
        kind: 'capstone_report', title: `SOC Analyst Capstone — attempt ${moduleTwelveState.attempts}`,
        content: artifactContent, rubricVersion: `m12-cumulative-capstone-v${result.scorePayload.rubricVersion}`,
      });
    }
    if (moduleTwelveState.completed) {
      if (!moduleTwelveState.flags.includes(MODULE_TWELVE_FLAG)) moduleTwelveState.flags.push(MODULE_TWELVE_FLAG);
      if (typeof markModuleLabComplete === 'function') markModuleLabComplete(moduleTwelveUser, 'soc-analyst', 'soc-12', MODULE_TWELVE_CATALOG_KEY);
      // docs/specs/architecture.md §3 Sprint 4 / docs/specs/CURRICULUM_ALIGNMENT_ARCHITECTURE.md §5:
      // Module 12 IS the capstone (one Prove assessment, not a 12-stage flow),
      // so this writes the student's single capstone_submissions row (stage
      // is always the constant 12) only on an actual pass — a failed attempt
      // is already captured by the recordLabAttempt() call above and does not
      // get a capstone_submissions row (that table has no in-progress state).
      if (typeof recordCapstoneSubmission === 'function') {
        recordCapstoneSubmission(moduleTwelveUser, {
          score: result.score,
          answers: artifactContent,
          criticalErrorCount: result.criticalErrors.length,
        });
      }
    } else if (typeof markModuleLabComplete === 'function') {
      markModuleLabComplete(moduleTwelveUser, 'soc-analyst', 'soc-12', MODULE_TWELVE_CATALOG_KEY, false);
    }
    moduleTwelveSave(); moduleTwelveRender('m12-case-panel');
  }
}

registerModuleLab({ program: 'soc-analyst', moduleNumber: 12, moduleKey: 'soc-12', view: viewModuleTwelve, wire: wireModuleTwelveLab });
