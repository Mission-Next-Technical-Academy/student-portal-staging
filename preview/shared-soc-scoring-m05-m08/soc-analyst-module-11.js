/* Module 11 — independent SOC operations and communication practice.
 * All metrics, people, systems, and incident evidence are synthetic and local.
 */

const MODULE_ELEVEN_METRICS_LAB_ID = 'm11-soc-metrics-v1';
const MODULE_ELEVEN_GUIDED_CASE_ID = 'OPS-6640';
const MODULE_ELEVEN_GUIDED_REPLACEMENTS = {
  'M11-': 'M11G-', 'Q-': 'GQ-', 'R-': 'GR-', 'OPS-5511': 'OPS-6640', 'INC-4937': 'INC-6240', 'INC-5020': 'INC-6242',
  'ws-173': 'ws-264', 'acct-173': 'acct-264', 'fs-02': 'fs-07', 'an-okafor': 'an-blake', 'an-ruiz': 'an-morgan',
  'an-chen': 'an-jordan', 'an-patel': 'an-silva', 'ir-lead-owners': 'response-leads', 'identity-owners': 'directory-owners',
  'detection-engineering': 'detection-content', 'fs02-service-owner': 'fs07-service-owner', 'SHIFT-0927-DAY': 'SHIFT-1004-EARLY',
  '2026-09-27': '2026-10-04', 'Analyst Okafor': 'Analyst Blake', 'Analyst Ruiz': 'Analyst Morgan',
  'Analyst Chen': 'Analyst Jordan', 'Analyst Patel': 'Analyst Silva', 'collector-01': 'collector-11', 'ticketing-01': 'ticketing-02',
  'siem-scheduler-01': 'siem-scheduler-02', 'paging-01': 'paging-02', 'PLT-3318': 'PLT-3402',
};
// Prior-day series dates (2026-09-17..26) shift by one week in a single pass so the guided case never shares them
// with the assessment; the shift day itself (2026-09-27) is mapped by the replacement table above.
const moduleElevenShiftSeriesDates = (text) => text.replace(/2026-09-(1[7-9]|2[0-6])/g, (_, d) => {
  const moved = new Date(Date.UTC(2026, 8, Number(d) + 7));
  return moved.toISOString().slice(0, 10);
});
function moduleElevenGuidedClone(value) {
  if (typeof value === 'string') return moduleElevenShiftSeriesDates(Object.entries(MODULE_ELEVEN_GUIDED_REPLACEMENTS).reduce((text, [from, to]) => text.split(from).join(to), value));
  if (Array.isArray(value)) return value.map(moduleElevenGuidedClone);
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, moduleElevenGuidedClone(item)]));
  return value;
}
const MODULE_ELEVEN_GUIDED_FIXTURE = (() => {
  const fixture = moduleElevenGuidedClone(SocM11AssessmentData);
  fixture.scenario.stateKey = 'm11-guided-operations-actions-v1';
  fixture.expectedTruth.dueBy = '2026-10-11';
  return fixture;
})();
// Module quiz bank. Not mounted in the page since the 2026-10-03 Learn It
// rework (no #m11-quiz-form). Kept aligned with the lesson readings below so it
// can be re-mounted; question ids and concept ids are saved-progress keys.
const MODULE_ELEVEN_QUIZ_BANKS = [
  {
    conceptId: 'shared-case-source-review',
    conceptTitle: 'Shared-case source review and evidence boundaries',
    questions: [
      {
        id: 'm11-q-source-1',
        prompt: `Your evidence shows encryption on one workstation, an unfamiliar session on its user's account at the same time, and a file-server outage. Nothing covers other hosts or who ran the attack. Which statement for executives fits?`,
        options: [
          { id: 'a', text: `Ransomware spread across the company, and the attacker has been identified.` },
          { id: 'b', text: `No incident occurred, because the workstation was isolated successfully.` },
          { id: 'c', text: `The account owner caused the encryption, since their session overlapped it.` },
          { id: 'd', text: `One workstation and a file server were affected; wider spread and the attacker are unknown.` },
        ],
        correctId: 'd',
        feedbackCorrect: `Correct. State the impact the evidence supports and keep the open questions visible. Nothing shows company-wide spread or who the attacker was.`,
        feedbackIncorrect: `Stay inside what the records show. They support impact on one workstation and one file server; spread, the attacker, and the account owner's role are not established.`,
      },
      {
        id: 'm11-q-source-2',
        prompt: `A dashboard shows an SLA dip in the same week as a ransomware case. Before you brief leadership, what should you do with that dip?`,
        options: [
          { id: 'a', text: `Report it as proof that every queued alert that week belonged to the case.` },
          { id: 'b', text: `Compare it with the case's tickets, and say any other cause is still unknown.` },
          { id: 'c', text: `Leave it out of the report so that the case closure looks successful.` },
          { id: 'd', text: `Name the analyst on duty as the cause without checking the queue data.` },
        ],
        correctId: 'b',
        feedbackCorrect: `Correct. The dip is an operating signal. Check it against the case records, and keep any cause you have not shown as an open question.`,
        feedbackIncorrect: `Metrics and case records answer different questions. Do not turn a dip into incident scope or blame, and do not hide it either.`,
      },
    ],
  },
  {
    conceptId: 'metrics-vs-incident-impact',
    conceptTitle: 'Operational metrics degradation vs. specific incident proof',
    questions: [
      {
        id: 'm11-q-metrics-1',
        prompt: `Over four weeks, the SOC's mean time to detect (MTTD) rose from 12 to 21 minutes. What does that tell you?`,
        options: [
          { id: 'a', text: `Detection got slower, and the reason still has to be found.` },
          { id: 'b', text: `An attacker is active somewhere inside the company network.` },
          { id: 'c', text: `The SIEM platform has stopped working the way it should.` },
          { id: 'd', text: `This month's incidents were less severe than in a usual month.` },
        ],
        correctId: 'a',
        feedbackCorrect: `Correct. A rising MTTD shows something moved, not why. Look at staffing, alert volume and rule quality before drawing a conclusion.`,
        feedbackIncorrect: `A metric trend is a signal to investigate. It is not proof of a breach, a broken tool, or a change in severity.`,
      },
      {
        id: 'm11-q-metrics-2',
        prompt: `High-priority SLA attainment fell from 96% to 78% while alert volume rose 36%. Which conclusion can you defend?`,
        options: [
          { id: 'a', text: `The company has suffered a confirmed data breach this month.` },
          { id: 'b', text: `Every user account in the company should be treated as compromised.` },
          { id: 'c', text: `The SLA miss is an operational risk, and the volume rise helps explain it.` },
          { id: 'd', text: `The two numbers are too inconsistent to be analyzed at all.` },
        ],
        correctId: 'c',
        feedbackCorrect: `Correct. Missing SLA is a risk to escalate, and more volume is a likely contributor. Neither number is evidence of a specific incident.`,
        feedbackIncorrect: `Queue metrics describe how the SOC is coping. They can be analyzed together, but they do not prove a breach or compromised accounts.`,
      },
      {
        id: 'm11-q-metrics-3',
        prompt: `After an access-control change, one rule produced 342 alerts in a week, and 287 of them were false positives. What is the best next step?`,
        options: [
          { id: 'a', text: `Disable the rule, since most of its alerts were false positives.` },
          { id: 'b', text: `Tune that rule for the new access condition so it keeps detecting.` },
          { id: 'c', text: `Open an incident for unauthorized access across the company.` },
          { id: 'd', text: `Retrain the analysts, since the false positives show weak skills.` },
        ],
        correctId: 'b',
        feedbackCorrect: `Correct. You traced the noise to one rule and a known change. A scoped tuning change cuts the noise and keeps the detection working.`,
        feedbackIncorrect: `False positives from one rule after a change point to that rule, not to an attack or the analysts. Disabling it would also remove its real detections.`,
      },
      {
        id: 'm11-q-metrics-4',
        prompt: `The backlog is 76 alerts, nine of them past SLA. The outgoing analyst's handoff says only "We have more to do." What is missing?`,
        options: [
          { id: 'a', text: `Nothing, since the handoff already shows that work remains.` },
          { id: 'b', text: `An instruction to close the oldest alerts and start fresh.` },
          { id: 'c', text: `Nothing, since backlog size is not part of a shift handoff.` },
          { id: 'd', text: `The counts, the at-risk items, their owners and a next review time.` },
        ],
        correctId: 'd',
        feedbackCorrect: `Correct. The incoming shift needs the risk in numbers, which items are at risk, who owns them, and when they will be checked next.`,
        feedbackIncorrect: `"More to do" tells the next shift nothing it can act on, and closing alerts unreviewed hides risk. A handoff gives counts, owners and a next review point.`,
      },
    ],
  },
  {
    conceptId: 'distinguishing-correlation-from-causation',
    conceptTitle: 'Distinguishing operational correlation from proof of causation',
    questions: [
      {
        id: 'm11-q-corr-1',
        prompt: `False positives began rising the day after a new remote-access policy took effect. What should you conclude?`,
        options: [
          { id: 'a', text: `The policy caused the rise, since the timing lines up exactly.` },
          { id: 'b', text: `Nothing at all, since policy changes never affect detection rules.` },
          { id: 'c', text: `It is a hypothesis: check whether the policy made a rule fire more.` },
          { id: 'd', text: `The policy caused it, but only if staff complained about the policy.` },
        ],
        correctId: 'c',
        feedbackCorrect: `Correct. Matching timing gives you a hypothesis. Look for the mechanism, such as a rule that now matches the new remote-access traffic.`,
        feedbackIncorrect: `Timing alone is correlation, and policy changes can affect rules. Test whether the change actually produced the extra alerts.`,
      },
      {
        id: 'm11-q-corr-2',
        prompt: `In Week 29 the team lost one analyst, and MTTD rose. Alert volume and one rule's noise also jumped that week. How do you explain the MTTD rise?`,
        options: [
          { id: 'a', text: `Staffing, volume and rule noise together, each one contributing.` },
          { id: 'b', text: `Staffing alone, since fewer analysts always means slower response.` },
          { id: 'c', text: `Not staffing, since team size has no effect on response time.` },
          { id: 'd', text: `Rule noise alone, since staffing is outside the SOC's control.` },
        ],
        correctId: 'a',
        feedbackCorrect: `Correct. Several factors changed at once and each adds pressure. Name all of them instead of picking one.`,
        feedbackIncorrect: `When several factors change in the same week, pinning the trend on one of them overstates what the data shows.`,
      },
      {
        id: 'm11-q-corr-3',
        prompt: `Mean time to respond (MTTR) rose from 98 to 171 minutes, and a colleague blames weaker analysts. Which question should you ask first?`,
        options: [
          { id: 'a', text: `Did the analysts miss any of their recent training sessions?` },
          { id: 'b', text: `Which analysts are working the slowest on each shift?` },
          { id: 'c', text: `Should the team be replaced before the next quarter starts?` },
          { id: 'd', text: `Did alert volume, case complexity or staffing change?` },
        ],
        correctId: 'd',
        feedbackCorrect: `Correct. Check the workload before judging skill. More alerts, harder cases or fewer people often explain slower response.`,
        feedbackIncorrect: `The other questions assume the cause is the people. Check whether the work itself changed first.`,
      },
      {
        id: 'm11-q-corr-4',
        prompt: `After recovery, a 24-hour monitoring window shows no repeat indicators. Is the case ready to close?`,
        options: [
          { id: 'a', text: `Yes, because a clean day shows that no risk remains.` },
          { id: 'b', text: `Not yet: verified recovery and a named control owner are also needed.` },
          { id: 'c', text: `Yes, as long as a manager approves the closure.` },
          { id: 'd', text: `Yes, because monitoring is optional once a host is restored.` },
        ],
        correctId: 'b',
        feedbackCorrect: `Correct. A clean window is necessary but not enough. Closure also needs verified recovery, the residual risk stated, and a named owner for the control fix.`,
        feedbackIncorrect: `One clean day is one condition, not closure. Approval does not replace the missing checks.`,
      },
    ],
  },
  {
    conceptId: 'audience-appropriate-communication',
    conceptTitle: 'Audience-appropriate communication—technical vs. executive framing',
    questions: [
      {
        id: 'm11-q-comm-1',
        prompt: `Your technical note reads: "ws-173 showed encryption activity while an unfamiliar acct-173 session overlapped the window." An executive asks, "Did we lose data?" What does that reader need?`,
        options: [
          { id: 'a', text: `Nothing new, since the technical note already serves every reader.` },
          { id: 'b', text: `Plain business impact: what was affected, what risk remains, what is unknown.` },
          { id: 'c', text: `More host names and timestamps, so the executive can check the logs.` },
          { id: 'd', text: `The same sentence, made shorter, with only the jargon removed.` },
        ],
        correctId: 'b',
        feedbackCorrect: `Correct. Executives need business effect in plain words, including what is still unknown, such as whether data was accessed.`,
        feedbackIncorrect: `More detail or a shorter sentence still does not answer the executive's question. Give the affected scope, remaining risk and unknowns in plain words.`,
      },
      {
        id: 'm11-q-comm-2',
        prompt: `A summary for leaders says "Laptop isolated due to data theft," but searches of the proxy and file-server logs found no sign of data leaving. How should it read?`,
        options: [
          { id: 'a', text: `Unchanged, since the stronger wording makes the risk clear to leaders.` },
          { id: 'b', text: `"Laptop isolated; no data was stolen from the company."` },
          { id: 'c', text: `With the sentence removed, since leaders should not hear about risk.` },
          { id: 'd', text: `"Laptop isolated; no sign of data leaving in the systems searched."` },
        ],
        correctId: 'd',
        feedbackCorrect: `Correct. State the action and the negative finding with its scope. That neither overclaims theft nor claims more certainty than the searches give.`,
        feedbackIncorrect: `"Due to data theft" claims something the evidence does not show, and "no data was stolen" claims more than the searches covered. Say what was searched and found.`,
      },
      {
        id: 'm11-q-comm-3',
        prompt: `A business manager will read this line: "Scheduled-task persistence removed; signature scan negative." Which rewrite suits that reader?`,
        options: [
          { id: 'a', text: `"The attacker's hidden restart item was removed, and a scan found no other malware."` },
          { id: 'b', text: `Keep it as written, since the technical terms are more precise.` },
          { id: 'c', text: `"Persistence vector remediated; AV telemetry returned zero detections."` },
          { id: 'd', text: `Leave it out, since business managers should not read case notes.` },
        ],
        correctId: 'a',
        feedbackCorrect: `Correct. Same facts, plain words. The manager learns what was removed and what the scan showed.`,
        feedbackIncorrect: `Swapping one set of jargon for another does not help, and leaving it out hides a real result. Translate the same facts into plain language.`,
      },
      {
        id: 'm11-q-comm-4',
        prompt: `You write: "Escalated to the incident manager, endpoint owner and identity owner." What would make this an accountable escalation?`,
        options: [
          { id: 'a', text: `Nothing more, since listing the roles is enough for an escalation.` },
          { id: 'b', text: `Copying the whole security team so that everyone is kept informed.` },
          { id: 'c', text: `Named people, the evidence, and a specific request with a deadline.` },
          { id: 'd', text: `Removing any request, since an escalation should only inform.` },
        ],
        correctId: 'c',
        feedbackCorrect: `Correct. Accountability needs a named person, the evidence behind the request, and a clear ask with a time.`,
        feedbackIncorrect: `Roles alone or a wide copy list leave nobody clearly responsible, and an escalation without a request gives the reader nothing to decide.`,
      },
    ],
  },
  {
    conceptId: 'escalation-with-ownership',
    conceptTitle: 'Escalation with named ownership and follow-up accountability',
    questions: [
      {
        id: 'm11-q-escal-1',
        prompt: `You spot an SLA miss and post about it in the SOC team chat. Has it been escalated?`,
        options: [
          { id: 'a', text: `Yes, because telling the team is the same as escalating it.` },
          { id: 'b', text: `Yes, because the team chat is the highest escalation level.` },
          { id: 'c', text: `No, because SLA misses are never raised outside the shift.` },
          { id: 'd', text: `No: it needs to go to the duty manager or rule owner with a request.` },
        ],
        correctId: 'd',
        feedbackCorrect: `Correct. Escalation goes up to someone who can decide, such as the duty manager or rule owner, with the risk and a specific request.`,
        feedbackIncorrect: `A team chat informs peers; it does not put the decision with anyone. SLA misses are exactly the kind of risk that gets escalated.`,
      },
      {
        id: 'm11-q-escal-2',
        prompt: `During an incident, an analyst sends the case details to an "all engineers" mailing list. What is the main problem?`,
        options: [
          { id: 'a', text: `No one in particular owns the decision, and unverified details spread widely.` },
          { id: 'b', text: `Nothing, since engineers are the right audience for every escalation.` },
          { id: 'c', text: `Nothing, since large mailing lists are the fastest route to a decision.` },
          { id: 'd', text: `Nothing, as long as the message is clearly marked as urgent.` },
        ],
        correctId: 'a',
        feedbackCorrect: `Correct. A broadcast spreads responsibility thin and sends unverified details to people who do not need them.`,
        feedbackIncorrect: `Sending to everyone is a broadcast, not an escalation. Marking it urgent does not give anyone ownership.`,
      },
      {
        id: 'm11-q-escal-3',
        prompt: `You tell the duty manager, "We missed SLA on several alerts today." What is missing for them to act?`,
        options: [
          { id: 'a', text: `Nothing, since the duty manager can work out what is needed.` },
          { id: 'b', text: `A copy of the same message for every analyst on the shift.` },
          { id: 'c', text: `A specific request, such as "approve a tuning change today."` },
          { id: 'd', text: `Nothing, since an escalation should never ask for a decision.` },
        ],
        correctId: 'c',
        feedbackCorrect: `Correct. Add the numbers, your best explanation, and a clear request, so the duty manager can decide straight away.`,
        feedbackIncorrect: `A report with no request leaves the decision-maker guessing. Say what you need from them.`,
      },
      {
        id: 'm11-q-escal-4',
        prompt: `The closure note lists the needed control change as "future work." Why is that a problem?`,
        options: [
          { id: 'a', text: `It is fine, since mentioning the improvement is enough for closure.` },
          { id: 'b', text: `No one owns it: it needs a named owner, the change and a due date.` },
          { id: 'c', text: `It is fine, since the whole team shares responsibility for it.` },
          { id: 'd', text: `Control changes should never appear in a closure note at all.` },
        ],
        correctId: 'b',
        feedbackCorrect: `Correct. "Future work" is not a commitment. Name who will make which change, and by when.`,
        feedbackIncorrect: `Shared or unnamed responsibility usually means nothing happens. A closure note names the owner, the specific control and the due date.`,
      },
    ],
  },
  {
    conceptId: 'closure-discipline',
    conceptTitle: 'Closure discipline—recovery verification, monitoring, and control ownership',
    questions: [
      {
        id: 'm11-q-closure-1',
        prompt: `A laptop was isolated, reimaged and restored, and every scan is clean. Can the case close today?`,
        options: [
          { id: 'a', text: `Yes, because clean scans prove the laptop and account are safe.` },
          { id: 'b', text: `Yes, as long as the laptop's user confirms it is working again.` },
          { id: 'c', text: `Not yet: credentials, a monitoring window and a control owner remain.` },
          { id: 'd', text: `No, because cases like this one should stay open indefinitely.` },
        ],
        correctId: 'c',
        feedbackCorrect: `Correct. Clean scans show the current state of one machine. Closure also needs reset credentials, a clean monitoring window, and a named control owner.`,
        feedbackIncorrect: `Scans and a working laptop show part of recovery. Stolen credentials, repeat activity, and the control fix still have to be covered before closure.`,
      },
      {
        id: 'm11-q-closure-2',
        prompt: `A case is closed right after the host is isolated, before the user's password and sessions are reset. What is the risk?`,
        options: [
          { id: 'a', text: `The attacker could come back in with the stolen credentials.` },
          { id: 'b', text: `None, because isolation alone completes the response.` },
          { id: 'c', text: `The host might stay isolated for longer than it needs to.` },
          { id: 'd', text: `The closure note would need a different reviewer to sign it.` },
        ],
        correctId: 'a',
        feedbackCorrect: `Correct. Isolation stops the current activity, but valid stolen credentials still let the attacker return. Recovery has to be verified before closure.`,
        feedbackIncorrect: `Containment is not recovery. Until the credentials are reset, the attacker may still be able to sign in.`,
      },
      {
        id: 'm11-q-closure-3',
        prompt: `Two weeks after closure, the same indicator appears again on the same endpoint. What does that suggest?`,
        options: [
          { id: 'a', text: `Some cases can simply never be fully closed.` },
          { id: 'b', text: `Repeat indicators are normal after any incident.` },
          { id: 'c', text: `It must be unrelated, since the case was closed.` },
          { id: 'd', text: `Recovery or the control fix was incomplete.` },
        ],
        correctId: 'd',
        feedbackCorrect: `Correct. The closure was premature. Reopen or link the case and find out what recovery or the control fix missed.`,
        feedbackIncorrect: `The same indicator on the same endpoint points back to the original case. Treat it as a sign that something was missed, and investigate.`,
      },
      {
        id: 'm11-q-closure-4',
        prompt: `The closure assigns K. Patel to "prevent similar incidents," with no specific control or date. What should the assignment say instead?`,
        options: [
          { id: 'a', text: `Nothing more, since naming an owner is already enough.` },
          { id: 'b', text: `A broader goal, so the owner is free to choose what to change.` },
          { id: 'c', text: `A specific control and a due date for K. Patel to meet.` },
          { id: 'd', text: `No owner at all, since controls belong to the whole team.` },
        ],
        correctId: 'c',
        feedbackCorrect: `Correct. Name the owner, the specific change (for example, limiting remote desktop to the VPN) and the date it is due.`,
        feedbackIncorrect: `An owner with a vague goal and no date has nothing to deliver. Add the specific control and a due date.`,
      },
    ],
  },
];

const MODULE_ELEVEN_SOURCES_LIST = [
  {
    id: 'nist-sp-800-61r3',
    title: `Incident Response Recommendations and Considerations for Cybersecurity Risk Management (SP 800-61 Rev. 3)`,
    org: `NIST`,
    url: `https://csrc.nist.gov/pubs/sp/800/61/r3/final`,
    note: `Foundational incident-response guidance covering classification, escalation, case closure, and lessons-learned documentation — directly applicable to this module's escalation and closure workflows.`,
  },
  {
    id: 'nist-sp-800-55v1',
    title: `Measurement Guide for Information Security, Volume 1: Identifying and Selecting Measures (SP 800-55 Vol. 1)`,
    org: `NIST`,
    url: `https://csrc.nist.gov/pubs/sp/800/55/v1/final`,
    note: `How to choose and define security measures so they can be compared and acted on — background for this module's queue-health metrics.`,
  },
  {
    id: 'cisa-ir-playbooks',
    title: `Federal Government Cybersecurity Incident and Vulnerability Response Playbooks`,
    org: `CISA`,
    url: `https://www.cisa.gov/resources-tools/resources/federal-government-cybersecurity-incident-and-vulnerability-response-playbooks`,
    note: `Standardized operational procedures for escalating and reporting incidents within defined authority boundaries — the reporting half of this module's closure lab.`,
  },
  {
    id: 'first-training',
    title: `Education & Training`,
    org: `FIRST.org`,
    url: `https://www.first.org/education/trainings`,
    note: `CSIRT/SOC operations training catalog covering incident-handling fundamentals and reporting practice for security operations teams.`,
  },
  {
    id: 'nist-csf-2',
    title: `Cybersecurity Framework (CSF) 2.0`,
    org: `NIST`,
    url: `https://www.nist.gov/cyberframework`,
    note: `Includes the GOVERN function, which frames how organizations communicate cybersecurity risk and operational metrics to leadership.`,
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
// curriculum lesson (soc-11-lesson-0N). Paragraphs are split on a blank line;
// readMore names a MODULE_ELEVEN_SOURCES_LIST id.
const MODULE_ELEVEN_LESSON_READINGS = [
  {
    id: 'm11-reading-01',
    lesson: 1,
    icon: 'ri-dashboard-3-line',
    title: 'Read queue health',
    summary: 'Read the core SOC measures together, and treat any single change as a question.',
    detail: [
      `A SOC tracks a few numbers to see whether its work is under control. Alert volume is how many alerts arrive in a period. The false-positive rate is the share of reviewed alerts that turned out to be harmless. The backlog is the number of alerts still open, and aged items are those open longer than their target time. A service level agreement (SLA) sets that target, for example "acknowledge high-priority alerts within 15 minutes." Mean time to detect (MTTD) and mean time to respond (MTTR) are the average times the SOC takes to notice a problem and to act on it.`,
      `Read these measures together. Rising volume with a steady false-positive rate means more work of the same kind. Rising volume driven by false positives points to a noisy detection rule. A growing backlog together with more SLA misses means the queue is not keeping up.`,
      `A change in one measure tells you that something moved, not why. If MTTD rises from 10 to 18 minutes, that is a signal to look at staffing, alert volume and rule quality. It is not proof of a breach, a failed tool, or a weaker team.`,
    ].join('\n\n'),
    keyTerms: [
      { term: 'SLA', definition: 'A target time for handling work, such as acknowledging high-priority alerts within 15 minutes.' },
      { term: 'MTTD / MTTR', definition: 'Average time to detect a problem / average time to respond to it.' },
      { term: 'False-positive rate', definition: 'The share of reviewed alerts that turned out to be harmless.' },
    ],
    readMore: 'nist-sp-800-55v1',
  },
  {
    id: 'm11-reading-02',
    lesson: 1,
    icon: 'ri-scales-3-line',
    title: 'Make metrics comparable',
    summary: 'Check the time window, the denominator and the case mix before comparing two numbers.',
    detail: [
      `Two numbers can be compared only when they were measured the same way. First, check the time window: a week that includes a holiday or a major incident is not a normal week. Next, check the denominator, the total that a rate is divided by. Twenty false positives out of 40 alerts is a 50% rate; twenty out of 400 is 5%. A count can rise while the rate falls, so always ask "out of how many?"`,
      `Then check the case mix. A team that handles mostly high-severity cases will have longer response times than a team that closes simple phishing reports, even if both work well, so comparing their MTTR without that context is misleading. Definitions matter too. If one shift counts an alert as "responded" when it is acknowledged and another counts it when it is closed, their numbers measure different things.`,
      `When the data cannot support a comparison, say so. "Week 29 shows a higher MTTR, but it included two major incidents, so it cannot be compared directly with Week 28" is more useful than a confident chart that hides the difference.`,
    ].join('\n\n'),
    keyTerms: [
      { term: 'Denominator', definition: 'The total a rate is divided by; the "out of how many" behind a percentage.' },
      { term: 'Case mix', definition: 'The kinds and severities of cases a team handled in a period.' },
      { term: 'Time window', definition: 'The period a measure covers, which should match when comparing.' },
    ],
    readMore: 'nist-sp-800-55v1',
  },
  {
    id: 'm11-reading-03',
    lesson: 1,
    icon: 'ri-git-branch-line',
    title: 'Separate metrics from work',
    summary: 'Metrics describe how the SOC is running; they are not evidence about a specific incident.',
    detail: [
      `SOC metrics and incident evidence answer different questions. Metrics describe operating conditions: how busy the queue is and how fast the team responds. Incident evidence, such as logs, tickets and case records, describes what happened to particular hosts and accounts. An SLA dip in the same week as an incident does not mean every queued alert belonged to that incident, and a slower MTTD is not proof that a breach is under way.`,
      `Correlation is common in metrics. A trend that starts right after a policy change is correlated with it in time. That gives you a hypothesis to test, not a cause: look for the mechanism, such as a rule that now fires on the new kind of traffic. Often several factors add up. A smaller shift, a jump in alert volume and a noisy rule can together slow response, so do not pin the trend on one factor, or on the analysts' skill, before checking the workload.`,
      `When you find the driver, keep the fix narrow. If one rule began producing most of the week's false positives after a VPN change, tune that rule for the new condition rather than switching it off. A scoped fix reduces the noise and keeps the detection working.`,
    ].join('\n\n'),
    keyTerms: [
      { term: 'Operational signal', definition: 'A metric change that shows how the SOC is coping, not what an attacker did.' },
      { term: 'Hypothesis', definition: 'A possible explanation you still need to test with evidence.' },
      { term: 'Controllable driver', definition: 'A specific cause you can change, such as one noisy rule.' },
    ],
    readMore: 'nist-sp-800-55v1',
  },
  {
    id: 'm11-reading-04',
    lesson: 2,
    icon: 'ri-arrow-left-right-line',
    title: 'Hand off operational risk',
    summary: 'A shift handoff names the evidence, the risk, the owner and when it will be checked next.',
    detail: [
      `A SOC runs around the clock, so work passes from one shift to the next. A shift handoff is the short written briefing that lets the incoming team carry on without starting over. "We have more to do" is not a handoff. A useful handoff is specific enough that someone who was not there can act on it.`,
      `Cover four things. Evidence: what you saw, with ticket or alert IDs. Current risk, in numbers where possible: "58 open alerts, 6 past their response SLA, 2 of them high priority." Owner: the named person or team responsible for each open item. Next review point: when and how each item will be checked again, such as "recheck the VPN rule at 14:00 UTC after tuning."`,
      `Make pending actions visible. If you asked another team for something, say who, what, and when you expect an answer. If an item is close to breaching its SLA, put it at the top instead of burying it. The incoming analyst should be able to read the handoff in a couple of minutes and know exactly what to pick up first.`,
    ].join('\n\n'),
    keyTerms: [
      { term: 'Shift handoff', definition: 'A written briefing that passes open work and risk to the next shift.' },
      { term: 'Next review point', definition: 'A set time and check for when an open item will be looked at again.' },
      { term: 'Pending action', definition: 'Something requested but not yet done, with who owes it.' },
    ],
    readMore: 'cisa-ir-playbooks',
  },
  {
    id: 'm11-reading-05',
    lesson: 3,
    icon: 'ri-team-line',
    title: 'Fit the audience',
    summary: 'Keep one set of facts, and change only the detail and the language for each reader.',
    detail: [
      `One incident produces several documents, each for a different reader. The technical case note is for analysts: hosts, accounts, timestamps, evidence IDs and the actions taken. An escalation asks a decision-maker for something specific. The executive summary is for leaders who decide on money, risk and communication. The closure note records why the case can be closed.`,
      `All of them come from the same factual record; only the level of detail and the language change. Executives need the business effect in plain words: what was affected, whether service was disrupted, what risk remains, and what happens next. Translate jargon: "credential-dumping tool executed" becomes "the attacker ran a tool that tries to steal saved passwords." Name what you do not know, such as whether other systems were reached.`,
      `Changing the audience never changes the facts. Do not add claims to make a summary sound more serious, and do not drop limits to make it sound finished. If searches of the mail and VPN logs found no sign of the attacker elsewhere, write "no sign of further access in the logs searched," not "the attacker reached other systems" and not "no other system was affected."`,
    ].join('\n\n'),
    keyTerms: [
      { term: 'Case note', definition: 'The technical record for analysts: entities, times, evidence and actions.' },
      { term: 'Executive summary', definition: 'A plain-language account of business effect, remaining risk and next steps.' },
      { term: 'Negative finding', definition: 'A search that found nothing, stated together with what was searched.' },
    ],
    readMore: 'nist-sp-800-61r3',
  },
  {
    id: 'm11-reading-06',
    lesson: 3,
    icon: 'ri-checkbox-circle-line',
    title: 'Close with ownership',
    summary: 'Containment is not closure; close only when recovery is verified and the follow-up has an owner.',
    detail: [
      `Containment stops an attack from spreading, for example by isolating a laptop. It does not mean the problem is solved. Before a case can close, recovery must be verified: anything the attacker left to regain access (persistence, such as a hidden scheduled task) is removed, affected passwords and sessions are reset, and the system is restored and working. A clean antivirus scan shows the current state of one machine; it does not show that stolen credentials can no longer be used.`,
      `Next comes a monitoring window, a set period of watching for the same indicators after recovery. A clean window is necessary but not enough on its own. The closure note also states the impact, the supported cause, any residual risk, and a control improvement with a named owner, a specific change and a due date, such as "J. Ortiz enables MFA on VPN accounts by 30 June." "Future work" or "prevent similar incidents" is not an assignment.`,
      `If the same indicator returns after closure, the case was closed too early: something in recovery or the control fix was incomplete. Reopen or link the case and find out what was missed. Incident response guidance such as NIST SP 800-61 treats this review as lessons learned, which is how the next incident is prevented.`,
    ].join('\n\n'),
    keyTerms: [
      { term: 'Containment', definition: 'Stopping the attack from spreading, such as isolating a host.' },
      { term: 'Recovery', definition: 'Removing what the attacker left, resetting access and restoring service.' },
      { term: 'Residual risk', definition: 'The risk that remains after the response is finished.' },
      { term: 'Control owner', definition: 'The named person responsible for a specific improvement by a due date.' },
    ],
    readMore: 'nist-sp-800-61r3',
  },
  {
    id: 'm11-reading-07',
    lesson: 2,
    icon: 'ri-route-line',
    title: 'Run the shift',
    summary: 'Work the queue by impact and SLA, and escalate to a named decision-maker with a clear request.',
    detail: [
      `At the start of a shift, sort the queue by impact and time. High-impact items and items close to breaching their SLA come first. For each at-risk item, either act on it now or assign it to a named owner with a time. An item that has already breached its SLA still needs a next action and an owner in the handoff; it does not disappear because the target was missed.`,
      `Some problems are bigger than your authority, such as a rule that floods the queue or too few analysts for the volume. That is when you escalate: you report upward to the person who can decide, such as the duty manager or the owner of the detection rule. Posting in the team chat or emailing every engineer is a broadcast, not an escalation. It spreads responsibility thin and can send unverified details to people who do not need them.`,
      `A good escalation has three parts: the risk in numbers, your best explanation, and a specific request. For example: "Seven high-priority alerts are past SLA because the VPN rule has produced mostly false positives since Monday's change. Please approve a scoped tuning change today." A named recipient and a clear request let the decision-maker act at once.`,
    ].join('\n\n'),
    keyTerms: [
      { term: 'Escalation', definition: 'Raising a risk to the person with authority to decide, with a specific request.' },
      { term: 'At-risk item', definition: 'Open work close to missing its SLA.' },
      { term: 'Duty manager', definition: 'The person in charge of the shift who can approve changes and assign people.' },
    ],
    readMore: 'cisa-ir-playbooks',
  },
];

function moduleElevenLessonReadings() {
  const sources = Object.fromEntries(MODULE_ELEVEN_SOURCES_LIST.map((source) => [source.id, source]));
  return `<section class="m11-readings" id="m11-readings" aria-labelledby="m11-readings-title">
    <p class="m11-kicker mf-kicker">Lesson reading</p>
    <h3 class="m11-readings-title" id="m11-readings-title">Read each idea in full</h3>
    <p class="m11-readings-intro">The slides above preview ${MODULE_ELEVEN_LESSON_READINGS.length} ideas. Open each reading below, in order, before you start the Guided Lab.</p>
    <div class="mf-lesson-grid">
      ${MODULE_ELEVEN_LESSON_READINGS.map((reading, index) => {
        const source = sources[reading.readMore];
        return `<details class="mf-lesson m11-reading" id="${esc(reading.id)}">
          <summary><span class="mf-lesson-number">${String(index + 1).padStart(2, '0')}</span><span class="mf-lesson-icon"><i class="${esc(reading.icon)}" aria-hidden="true"></i></span><span class="mf-lesson-title"><strong>${esc(reading.title)}</strong><small>Lesson ${reading.lesson} · ${esc(reading.summary)}</small></span><i class="ri-arrow-down-s-line mf-chevron" aria-hidden="true"></i></summary>
          <div class="mf-lesson-body m11-reading-body">
            ${String(reading.detail).split(/\n\s*\n/).map((para) => `<p class="m11-reading-para">${esc(para)}</p>`).join('')}
            ${reading.keyTerms?.length ? `<div class="m11-key-terms"><p class="m11-key-terms-label">Key terms</p><dl>${reading.keyTerms.map((item) => `<div><dt>${esc(item.term)}</dt><dd>${esc(item.definition)}</dd></div>`).join('')}</dl></div>` : ''}
            ${source ? `<p class="m11-read-more"><a href="${esc(source.url)}" target="_blank" rel="noopener">Read more: ${esc(source.title)} (${esc(source.org)}) <i class="ri-external-link-line" aria-hidden="true"></i></a></p>` : ''}
          </div>
        </details>`;
      }).join('')}
    </div>
  </section>`;
}

const MODULE_ELEVEN_REPORT_LAB_ID = 'm11-executive-report-v1';
const MODULE_ELEVEN_METRICS_CATALOG_KEY = 'lab-soc-metrics';
const MODULE_ELEVEN_REPORT_CATALOG_KEY = 'lab-exec-report';
const MODULE_ELEVEN_METRICS_FLAG = 'M11-SOC-METRICS-BRIEFED';
const MODULE_ELEVEN_REPORT_FLAG = 'M11-EXECUTIVE-REPORT-COMPLETE';

// M09 is the source of truth for the shared fictional case. This fallback
// keeps Module 11 renderable in isolation while preserving the same IDs and
// explicit evidence boundaries used when the portal loads Module 09 first.
const MODULE_ELEVEN_SHARED_CASE = (typeof window !== 'undefined' && window.MISSION_NEXT_M09_EVIDENCE_CONTRACT)
  || { contractVersion: 'm09-ransomware-evidence-v1', organization: 'Mission Next Labs', incidentId: 'INC-4937', title: 'Operation Cedar Lock — active ransomware response', status: 'contained-in-lab-slice', entities: { endpoint: 'ws-173', account: 'acct-173', fileServer: 'fs-02' }, timeBasis: 'Synthetic UTC training timeline; all addresses are documentation-range fixtures.', notEstablished: ['enterprise-wide compromise', 'data exfiltration', 'specific operator identity'], consumerSlices: { module11: ['M09-E01', 'M09-E03', 'M09-E06', 'M09-E07', 'M09-E08'] } };
const MODULE_ELEVEN_SHARED_SLICE_IDS = MODULE_ELEVEN_SHARED_CASE.consumerSlices?.module11 || ['M09-E01', 'M09-E03', 'M09-E06', 'M09-E07', 'M09-E08'];

// Standard ITSM Incident Ticket (docs/specs/MODULE_STANDARD.md §7.2) for the
// Assessment Lab's Prove It submission. Authored from the shared M09
// evidence contract this module consumes (MODULE_ELEVEN_SHARED_CASE):
// INC-4937, the ws-173/acct-173 endpoint-and-identity compromise, with
// fs-02 as the bounded file-server impact. Answer key stays here, never
// shown live in Prove It.
const MODULE_ELEVEN_CASE = {
  caseId: 'OPS-5511',
  userOptions: [
    { id: 'acct-173', text: 'acct-173', tier: 'principal' },
    { id: 'svc-fs02', text: 'svc-fs02', tier: 'pivot' },
    { id: 'acct-091', text: 'acct-091', tier: 'noise' },
    { id: 'acct-204', text: 'acct-204', tier: 'noise' },
    { id: 'm.reyes', text: 'm.reyes', tier: 'noise' },
    { id: 'svc-backup', text: 'svc-backup', tier: 'noise' },
  ],
  deviceOptions: [
    { id: 'ws-173', text: 'ws-173', tier: 'principal' },
    { id: 'fs-02', text: 'fs-02', tier: 'pivot' },
    { id: 'ws-118', text: 'ws-118', tier: 'noise' },
    { id: 'ws-204', text: 'ws-204', tier: 'noise' },
    { id: 'srv-print-01', text: 'srv-print-01', tier: 'noise' },
    { id: 'ws-091', text: 'ws-091', tier: 'noise' },
  ],
  departmentOptions: [
    { id: 'tier2-soc', text: 'Tier 2 SOC — Incident Response', fit: 100 },
    { id: 'identity-response', text: 'Identity Response', fit: 60,
      note: 'Identity Response can act on acct-173, but the shared slice also shows fs-02 service disruption it has no authority over — Tier 2 SOC owns both legs together.' },
    { id: 'endpoint-edr', text: 'Endpoint / EDR Team', fit: 55,
      note: 'EDR can act on ws-173, but can’t revoke the overlapping acct-173 session on its own — Tier 2 SOC coordinates both actions.' },
    { id: 'help-desk', text: 'Help Desk', fit: 5,
      bounce: 'Help Desk can’t act on a confirmed incident with service impact — this needs Tier 2 SOC’s incident-response authority.' },
  ],
  correctStatus: 'in-progress',
  correctSeverity: 'high',
  correctAffectedUser: 'acct-173',
  correctAffectedDevice: 'ws-173',
  correctDisposition: 'true-positive',
  correctEscalation: 'required',
  correctEscalateTo: 'tier2-soc',
  departmentBounceThreshold: 40,
};

function moduleElevenCaseSpec() {
  return {
    caseId: MODULE_ELEVEN_CASE.caseId,
    userOptions: MODULE_ELEVEN_CASE.userOptions,
    deviceOptions: MODULE_ELEVEN_CASE.deviceOptions,
    departmentOptions: MODULE_ELEVEN_CASE.departmentOptions,
    notesPlaceholder: 'Summarize the operational-metrics signal, the shared-case evidence it corresponds to, and your recommended escalation/closure…',
    disabled: moduleElevenReportState.submitted === true,
  };
}

// Prove It scoring: same weighting model as Module 01/10 (entity tiers 20,
// severity 15, disposition 20, escalation/routing up to 35, notes 10).
function moduleElevenCasePerformance() {
  const state = moduleElevenReportState;
  const lab = MODULE_ELEVEN_CASE;
  const spec = moduleElevenCaseSpec();
  const department = lab.departmentOptions.find((option) => option.id === state.escalateTo) || null;
  const escalationRequiredOk = state.escalation === 'required';
  const bounced = escalationRequiredOk && department && department.fit < lab.departmentBounceThreshold;

  const missing = caseRecordMissing(state, spec);

  const userTier = lab.userOptions.find((entry) => entry.id === state.affectedUser)?.tier;
  const deviceTier = lab.deviceOptions.find((entry) => entry.id === state.affectedDevice)?.tier;
  const tierFit = (tier) => (tier === 'principal' ? 1 : tier === 'pivot' ? 0.5 : 0);
  const entityPoints = Math.round((tierFit(userTier) + tierFit(deviceTier)) * 10);

  const severity = caseRecordSeverity(state) === lab.correctSeverity ? 15 : 0;
  const disposition = caseRecordDisposition(state) === lab.correctDisposition ? 20 : 0;
  const escalation = escalationRequiredOk && department && !bounced ? Math.round((department.fit / 100) * 35) : 0;
  const notesLen = (state.notes || '').trim().length;
  const notes = Math.round(Math.min(1, notesLen / 80) * 10);
  const score = entityPoints + severity + disposition + escalation + notes;
  const criticalErrors = state.escalation === 'not-required' ? ['escalation-not-required'] : [];

  const entityFeedback = entityPoints >= 20
    ? 'Affected entity/scope: correct — the confirmed account and endpoint.'
    : entityPoints > 0
      ? 'Affected entity/scope: partial credit — a related entity is supported by the shared case slice, but acct-173/ws-173 is the confirmed affected user/device.'
      : 'Affected entity/scope: review — acct-173/ws-173 is the confirmed affected user/device, per the shared M09 evidence contract.';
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
      severity ? 'Severity: correct.' : 'Severity: review — the bounded impact statement supports High severity.',
      disposition ? 'Disposition: correct.' : 'Disposition: review — the shared slice supports confirmed malicious activity.',
      routingFeedback,
    ],
    criticalErrors,
  };
}

function moduleElevenCaseReviewStatus() {
  if (!moduleElevenReportState?.submitted) return '';
  const attempt = moduleElevenUser?.latestLabAttemptByKey?.[MODULE_ELEVEN_REPORT_CATALOG_KEY];
  return caseRecordAttemptStatus(attempt);
}

function moduleElevenCaseRedoRequested() {
  return moduleElevenUser?.openLabRedosByModuleKey?.['soc-11']?.labKey === MODULE_ELEVEN_REPORT_CATALOG_KEY;
}

function moduleElevenCaseRedoFeedback() {
  if (!moduleElevenCaseRedoRequested()) return '';
  const items = moduleElevenUser.openLabRedosByModuleKey['soc-11'].feedback || [];
  return `<div class="m01-redo-feedback" role="note">
    <strong><i class="ri-feedback-line" aria-hidden="true"></i> Instructor feedback</strong>
    ${items.length
      ? `<ul>${items.map((item) => `<li>${item.item_label ? `<strong>${esc(item.item_label)}:</strong> ` : ''}${esc(item.comment || '')}</li>`).join('')}</ul>`
      : '<p>Your instructor returned this case without written notes. Use Message Instructor if you are not sure what to change.</p>'}
  </div>`;
}

let moduleElevenQuizState = null;
const MODULE_ELEVEN_FORMATIVE_ID = 'm11-learn-formative-v1';
const MODULE_ELEVEN_FORMATIVE_QUESTIONS = [
  ['queue-priority','A P1 alert is nearing its SLA while five P3 alerts wait. What comes first?',['The P1 review','The newest P3','A random alert','All alerts at once'],0,'Priority follows impact and SLA risk; record why.'],
  ['sla-signal','SLA attainment falls during a volume spike. What is safest to say?',['It proves a breach','It is an operating risk needing investigation','The SIEM is down','Nothing changed'],1,'A metric signals a condition, not incident proof.'],
  ['alert-context','Alert volume doubles after a rule change. First compare volume with:',['The rule change and false-positive rate','Executive titles','Password length','Weather'],0,'Context and the change point identify a controllable driver.'],
  ['noisy-rule','A rule is noisy but catches some true positives. Best action?',['Disable it','Tune its scope and validate coverage','Ignore all alerts','Blame the analyst'],1,'Scoped tuning preserves detection coverage.'],
  ['coverage','After tuning a rule, what confirms coverage?',['A quieter queue only','Test events and reviewed detections','A shorter report','No alerts ever'],1,'Noise reduction alone cannot show retained coverage.'],
  ['handoff','A useful shift handoff includes:',['“More to do”','Counts, owners, risks and next check time','Only closed cases','A guess at root cause'],1,'Incoming staff need actionable ownership and timing.'],
  ['executive','An executive update should lead with:',['Raw query syntax','Business impact, scope and residual risk','Every analyst action','Unverified attribution'],1,'Translate evidence into decisions without overclaiming.'],
  ['uncertainty','When wider impact is not established, write:',['It definitely spread','No incident occurred','Affected scope is known; wider impact remains unknown','The attacker was probably X'],2,'Name the boundary of the evidence.'],
  ['owner','A recommendation is actionable when it names:',['A vague team','An owner, action and due/check point','Only a severity','No deadline'],1,'Ownership and timing make follow-up executable.'],
  ['handoff-lab','A handoff says “monitor later.” What should be added?',['A named next reviewer and time','Nothing','A new severity','A broad broadcast'],0,'A concrete reviewer and time prevent dropped work.'],
].map(([id,prompt,options,correct,explanation])=>({id,prompt,options,correct,explanation}));
let moduleElevenFormativeState = null;
let moduleElevenFormativeNote = '';
let moduleElevenFormativeChecking = false;
function moduleElevenFormativeFresh() { return { answers: {}, checks: {}, passed: {}, attempts: 0 }; }
function moduleElevenFormativeSave(done) { try { LabRuntime.saveCaseState(MODULE_ELEVEN_FORMATIVE_ID,'soc-11',moduleElevenUser,moduleElevenFormativeState,{ onResult: done }); } catch (_) { if (done) done(false); } }
async function moduleElevenFormativeReset() {
  try { await LabRuntime.flushAllCaseStateWrites(); } catch (_) { return false; }
  const before = JSON.parse(JSON.stringify(moduleElevenFormativeState));
  const passed = Object.fromEntries(Object.entries(before.checks || {}).filter(([, result]) => result.ok));
  const answers = Object.fromEntries(Object.keys(passed).map((id) => [id, before.answers[id]]));
  moduleElevenFormativeState = { ...moduleElevenFormativeFresh(), checks: passed, answers, attempts: before.attempts || 0 };
  try { const ok = await new Promise(resolve => moduleElevenFormativeSave(resolve)); if (ok !== true) throw new Error('save'); await LabRuntime.flushAllCaseStateWrites(); return true; }
  catch (_) { moduleElevenFormativeState = before; try { moduleElevenFormativeSave(); } catch (_) {} return false; }
}
function moduleElevenFormativePanel() { const s=moduleElevenFormativeState||moduleElevenFormativeFresh(); return `<section class="m11-quiz" id="m11-formative" aria-labelledby="m11-formative-title"><h3 id="m11-formative-title">Learn It practice: SOC operations decisions</h3>${MODULE_ELEVEN_FORMATIVE_QUESTIONS.map((q,i)=>`<fieldset><legend>${i+1}. ${esc(q.prompt)}</legend>${q.options.map((o,j)=>`<label><input type="radio" name="m11f-${q.id}" value="${j}" data-m11f-answer="${q.id}" ${Number(s.answers[q.id])===j?'checked':''}${moduleElevenFormativeChecking?' disabled':''}> ${esc(o)}</label>`).join('')}${s.checks[q.id]?`<p role="${s.checks[q.id].ok?'status':'alert'}">${esc(s.checks[q.id].ok?q.explanation:'Not quite. Try again and compare the scenario evidence.')}</p>`:''}</fieldset>`).join('')}<button type="button" data-m11f-check ${moduleElevenFormativeChecking?'disabled':''}>Check answers</button><button type="button" data-m11f-reset ${moduleElevenFormativeChecking?'disabled':''}>Reset practice</button>${moduleElevenFormativeNote?`<p role="alert">${esc(moduleElevenFormativeNote)}</p>`:''}</section>`; }
function wireModuleElevenFormative() { const root=document.getElementById('m11-formative'); if(!root)return; root.addEventListener('change',e=>{if(e.target.dataset.m11fAnswer&&!moduleElevenFormativeChecking){moduleElevenFormativeState.answers[e.target.dataset.m11fAnswer]=Number(e.target.value);delete moduleElevenFormativeState.checks[e.target.dataset.m11fAnswer];moduleElevenFormativeNote='';moduleElevenFormativeSave();}}); root.addEventListener('click',async e=>{if(e.target.closest('[data-m11f-check]')){if(moduleElevenFormativeChecking)return;const missing=MODULE_ELEVEN_FORMATIVE_QUESTIONS.some(q=>moduleElevenFormativeState.answers[q.id]===undefined);if(missing){moduleElevenFormativeNote='Answer every question before checking.';root.outerHTML=moduleElevenFormativePanel();wireModuleElevenFormative();return;}moduleElevenFormativeChecking=true;const before=JSON.parse(JSON.stringify(moduleElevenFormativeState));moduleElevenFormativeState.checks=Object.fromEntries(MODULE_ELEVEN_FORMATIVE_QUESTIONS.map(q=>[q.id,{ok:Number(moduleElevenFormativeState.answers[q.id])===q.correct,explanation:q.explanation}]));moduleElevenFormativeState.attempts=(before.attempts||0)+1;let saved=false;try{saved=await new Promise(resolve=>moduleElevenFormativeSave(resolve));await LabRuntime.flushAllCaseStateWrites();}catch(_){saved=false;}if(saved!==true){moduleElevenFormativeState=before;moduleElevenFormativeNote='Check could not be saved; your answers were kept. Try again.';}else moduleElevenFormativeNote='';moduleElevenFormativeChecking=false;root.outerHTML=moduleElevenFormativePanel();wireModuleElevenFormative();return;} if(e.target.closest('[data-m11f-reset]')){if(moduleElevenFormativeChecking)return;const backdrop=document.createElement('div');backdrop.className='m01-reset-backdrop';backdrop.innerHTML='<div role="dialog" aria-modal="true" aria-labelledby="m11-reset-title"><h3 id="m11-reset-title">Reset practice?</h3><p>Passed questions stay complete; unfinished work is cleared.</p><button type="button" data-m11f-confirm>Reset practice</button><button type="button" data-m11f-cancel>Cancel</button></div>';document.body.appendChild(backdrop);const trigger=e.target.closest('[data-m11f-reset]');let busy=false;let layer;const close=()=>{if(busy)return;backdrop.remove();layer?.close(false);trigger?.focus();};backdrop.addEventListener('click',async ev=>{if(ev.target.closest('[data-m11f-cancel]')||ev.target===backdrop)return close();if(!ev.target.closest('[data-m11f-confirm]')||busy)return;busy=true;const confirm=backdrop.querySelector('[data-m11f-confirm]');const cancel=backdrop.querySelector('[data-m11f-cancel]');confirm.disabled=true;cancel.disabled=true;let ok=false;try{ok=await moduleElevenFormativeReset();}catch(_){ok=false;}busy=false;close();moduleElevenFormativeNote=ok?'Practice reset.':'Reset could not be saved; your earlier work was restored.';root.outerHTML=moduleElevenFormativePanel();wireModuleElevenFormative();});layer=MntModal.open(backdrop.querySelector('[role="dialog"]'),{onEscape:close,initialFocus:backdrop.querySelector('[data-m11f-cancel]'),restoreFocus:null});}}); }
// Set when the learner explicitly asks to retake a knowledge check that the
// account already records as passed (see moduleElevenQuizVerifiedElsewhere()).
let moduleElevenQuizForceRetake = false;
let moduleElevenMetricsState = null;
let moduleElevenReportState = null;
let moduleElevenUser = null;
let moduleElevenReviewMode = false;

function moduleElevenMetricsFreshDefaults() {
  return {
    practiceComplete: false, practiceNotes: '', feedback: [], validationError: '', lastSubmittedAt: '', labProgress: {}, learnItStep: 0,
  };
}

function moduleElevenReportFreshDefaults() {
  return {
    notes: '', attempts: 0, completed: false, feedback: [], validationError: '', lastSubmittedAt: '', labProgress: {},
    // Standard case-record ticket fields (docs/specs/MODULE_STANDARD.md §7.2).
    submitted: false, status: '', severity: '', affectedUser: '', affectedDevice: '',
    disposition: '', escalation: '', escalateTo: '', findings: {}, actionHistory: [],
    score: null, breakdown: null, showMissing: false,
  };
}

// A Prove It submit whose lab_attempts row never saved (recordProveItAttempt
// rollback, or proveItLatchIsStale on load): unlock it so the student can
// send it again.
function moduleElevenReopenUnsavedReport() {
  moduleElevenReportState.submitted = false;
  moduleElevenReportState.completed = false;
  moduleElevenSaveReport();
}

function moduleElevenLoad(user) {
  if (moduleElevenUser?.email !== user?.email) { moduleElevenQuizForceRetake = false; moduleElevenLearnViewed = null; }
  moduleElevenUser = user;
  moduleElevenFormativeState = LabRuntime.loadCaseState(MODULE_ELEVEN_FORMATIVE_ID, 'soc-11', user, moduleElevenFormativeFresh());
  moduleElevenMetricsState = LabRuntime.loadCaseState(MODULE_ELEVEN_METRICS_LAB_ID, 'soc-11', user, moduleElevenMetricsFreshDefaults());
  moduleElevenReportState = LabRuntime.loadCaseState(MODULE_ELEVEN_REPORT_LAB_ID, 'soc-11', user, moduleElevenReportFreshDefaults());
  moduleElevenGuidedState = LabRuntime.loadCaseState('m11-guided-operations-v1', 'soc-11', user, {
    completed: false, caseRecord: { status: '', affectedUser: '', affectedDevice: '', severity: '', disposition: '', escalation: '', escalateTo: '', notes: '', findings: {}, submitted: false, submittedAt: '', actionHistory: [] },
  });
  if (moduleElevenGuidedState.completed === true && !moduleElevenGuidedState.caseRecord.submitted) { moduleElevenGuidedState.caseRecord.submitted = true; moduleElevenGuidedState.caseRecord.submittedAt ||= new Date().toISOString(); }
  moduleElevenGuidedOpsState = SocM11AssessmentState.load(user, MODULE_ELEVEN_GUIDED_FIXTURE);
  ['feedback', 'flags'].forEach((key) => {
    if (!Array.isArray(moduleElevenMetricsState[key])) moduleElevenMetricsState[key] = [];
  });
  ['feedback', 'flags'].forEach((key) => {
    if (!Array.isArray(moduleElevenReportState[key])) moduleElevenReportState[key] = [];
  });
  if (typeof moduleElevenMetricsState.practiceNotes !== 'string') moduleElevenMetricsState.practiceNotes = '';
  if (typeof moduleElevenReportState.notes !== 'string') moduleElevenReportState.notes = '';
  if (!moduleElevenMetricsState.labProgress || typeof moduleElevenMetricsState.labProgress !== 'object') moduleElevenMetricsState.labProgress = {};
  if (!moduleElevenReportState.labProgress || typeof moduleElevenReportState.labProgress !== 'object') moduleElevenReportState.labProgress = {};
  // Case-record migration: default any field an older saved attempt never
  // had, and treat any already-completed old-form attempt as submitted so
  // it keeps rendering "Lab Under Review" / "Lab Graded" rather than
  // re-opening a blank ticket.
  if (!moduleElevenReportState.findings || typeof moduleElevenReportState.findings !== 'object') moduleElevenReportState.findings = {};
  if (!Array.isArray(moduleElevenReportState.actionHistory)) moduleElevenReportState.actionHistory = [];
  ['status', 'severity', 'affectedUser', 'affectedDevice', 'disposition', 'escalation', 'escalateTo'].forEach((key) => {
    if (typeof moduleElevenReportState[key] !== 'string') moduleElevenReportState[key] = '';
  });
  if (typeof moduleElevenReportState.submitted !== 'boolean') moduleElevenReportState.submitted = false;
  if (typeof moduleElevenReportState.showMissing !== 'boolean') moduleElevenReportState.showMissing = false;
  if (moduleElevenReportState.completed && !moduleElevenReportState.submitted) moduleElevenReportState.submitted = true;
  // A submit whose attempt never reached the database: re-open it to resend.
  if (moduleElevenReportState.submitted === true && typeof proveItLatchIsStale === 'function' && proveItLatchIsStale(user, MODULE_ELEVEN_REPORT_CATALOG_KEY)) {
    moduleElevenReopenUnsavedReport();
  }

  // Initialize quiz state
  if (!moduleElevenQuizState) {
    const previousQuestionIds = moduleElevenMetricsState.lastQuizQuestionIds || [];
    const selection = selectQuizQuestions(MODULE_ELEVEN_QUIZ_BANKS, { previousQuestionIds, shuffleOptions: true });
    moduleElevenQuizState = {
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

  if (typeof markModuleContentOpened === 'function') markModuleContentOpened(user, 'soc-analyst', 'soc-11');
}

function moduleElevenSaveMetrics() {
  if (moduleElevenUser && moduleElevenMetricsState) LabRuntime.saveCaseState(MODULE_ELEVEN_METRICS_LAB_ID, 'soc-11', moduleElevenUser, moduleElevenMetricsState);
}
let moduleElevenLearnViewed = null;
function moduleElevenLearnItHtml() { const deck = LearnItDecks['soc-11']; return LearnItCards.render({ deck, step: moduleElevenMetricsState.learnItStep || 0, viewed: moduleElevenLearnViewed, done: (moduleElevenMetricsState.learnItStep || 0) >= deck.length, prefix: 'm11', id: 'm11-learn-it', headingId: 'm11-learn-title', heading: 'Turn operations into decisions', intro: `${deck.length} ideas for queue health, handoffs, and reporting.`, readyHeading: `SOC operations, in ${deck.length} ideas`, readyText: 'Start with the operating principles, then open the Guided Lab.', readyActionLabel: 'LEARN IT', finalActionLabel: 'Finish', doneHeading: 'Operations principles ready', doneIntro: 'Open the Guided Lab to apply these decisions.' }); }
function moduleElevenWireLearnIt() { const shell = document.querySelector('.m11-shell'); if (!shell || shell.dataset.learnItWired) return; shell.dataset.learnItWired = 'true'; LearnItCards.wire(shell, { prefix: 'm11', onStep: (step) => { moduleElevenMetricsState.learnItStep = step; moduleElevenLearnViewed = null; moduleElevenSaveMetrics(); document.getElementById('m11-learn-it').outerHTML = moduleElevenLearnItHtml(); }, onView: (index) => { moduleElevenLearnViewed = index; document.getElementById('m11-learn-it').outerHTML = moduleElevenLearnItHtml(); shell.querySelector(`[data-m11-learn-view="${index}"]`)?.focus(); } }); }

function moduleElevenGuidedSave() {
  if (moduleElevenUser && moduleElevenGuidedState) LabRuntime.saveCaseState('m11-guided-operations-v1', 'soc-11', moduleElevenUser, moduleElevenGuidedState);
}

function moduleElevenMaybeCompleteGuided() {
  if (!moduleElevenGuidedComplete()) return false;
  if (!moduleElevenGuidedState.completed) {
    moduleElevenGuidedState.completed = true;
    if (typeof markModuleLabComplete === 'function') markModuleLabComplete(moduleElevenUser, 'soc-analyst', 'soc-11', MODULE_ELEVEN_METRICS_CATALOG_KEY);
  }
  moduleElevenGuidedSave();
  return true;
}

function moduleElevenUpdateGuidedProgress() {
  const complete = moduleElevenMaybeCompleteGuided();
  const status = document.querySelector('#m11-guided-lab-dynamic .m11-guided-status');
  if (status) status.textContent = complete ? 'Practice shift record complete.' : 'Progress saved. Finish the operations and reporting handoff.';
}

function moduleElevenSaveReport() {
  if (moduleElevenUser && moduleElevenReportState) LabRuntime.saveCaseState(MODULE_ELEVEN_REPORT_LAB_ID, 'soc-11', moduleElevenUser, moduleElevenReportState);
}

function moduleElevenSaveQuiz() {
  if (moduleElevenUser && moduleElevenQuizState && moduleElevenMetricsState) {
    moduleElevenMetricsState.lastQuizQuestionIds = moduleElevenQuizState.selectedQuestions.map((s) => s.question.id);
    LabRuntime.saveCaseState(MODULE_ELEVEN_METRICS_LAB_ID, 'soc-11', moduleElevenUser, moduleElevenMetricsState);
  }
}

function moduleElevenQuizQuestion(selected, index) {
  const question = selected.question;
  const userAnswerId = moduleElevenQuizState?.answers?.[question.id];
  return `<fieldset class="m11-quiz-question" data-question-id="${esc(question.id)}">
    <legend><span>${index + 1}</span> ${esc(selected.conceptTitle)}: ${esc(question.prompt)}</legend>
    <div class="m11-quiz-options">
      ${selected.shuffledOptions.map((option) => `<label>
        <input type="radio" name="q-${esc(question.id)}" value="${esc(option.id)}" ${userAnswerId === option.id ? 'checked' : ''} data-m11-quiz-answer />
        <span>${esc(option.text)}</span>
      </label>`).join('')}
    </div>
  </fieldset>`;
}

// A knowledge check can read complete on the account (server-verified module,
// synced quiz detail, or knowledge-check evidence) while this browser holds no
// answers — another device did the work, or an admin override set it. Show a
// verified summary instead of a blank 0/N form; never fabricate answers.
function moduleElevenQuizVerifiedElsewhere() {
  if (moduleElevenQuizForceRetake || !moduleElevenQuizState || moduleElevenQuizState.scored) return false;
  if (Object.keys(moduleElevenQuizState.answers || {}).length > 0) return false;
  return moduleElevenUser?.remoteVerifiedModuleProgress?.['soc-11'] === true
    || moduleElevenUser?.remoteModuleDetail?.['soc-11']?.quizPassed === true
    || moduleElevenUser?.remoteModuleEvidence?.['soc-11']?.['knowledge-check'] === true;
}

function moduleElevenQuizPanel() {
  if (!moduleElevenQuizState?.selectedQuestions || moduleElevenQuizState.selectedQuestions.length === 0) {
    return `<div class="m11-quiz-empty" id="m11-quiz-feedback" role="status">Loading quiz…</div>`;
  }
  if (moduleElevenQuizVerifiedElsewhere()) {
    return `<form class="m11-quiz-form mf-quiz-form" id="m11-quiz-form" novalidate><section class="mf-score is-pass" id="m11-quiz-feedback" tabindex="-1" aria-live="polite"><p class="mf-kicker">Module knowledge check</p><h3>Already verified complete</h3><p>This knowledge check is recorded as passed on your account. It is never re-answered automatically on a new device or browser, so nothing is shown here that wasn't actually submitted.</p><button type="button" class="mf-score-retake" data-m11-quiz-retake>Retake this knowledge check</button></section></form>`;
  }

  const selected = moduleElevenQuizState.selectedQuestions;
  const answered = Object.keys(moduleElevenQuizState.answers || {}).length;
  const total = selected.length;

  let feedbackHtml = '';
  if (moduleElevenQuizState.scored) {
    const passed = moduleElevenQuizState.score >= 70;
    feedbackHtml = `<section class="m11-quiz-score mf-score ${passed ? 'm11-quiz-pass is-pass' : 'm11-quiz-remediate is-remediate'}" id="m11-quiz-feedback" tabindex="-1" aria-live="polite">
      <div class="m11-quiz-score-heading">
        <div>
          <p class="m11-kicker">Attempt ${moduleElevenQuizState.attempts} · best ${moduleElevenQuizState.bestScore}/100</p>
          <h3>${moduleElevenQuizState.score}/100 — ${passed ? 'Knowledge check passed' : 'Review and retry'}</h3>
        </div>
        <span>${moduleElevenQuizState.score}</span>
      </div>
      <ul class="m11-quiz-feedback-list">
        ${(moduleElevenQuizState.feedback || []).map((fb) => `<li class="${fb.correct ? 'm11-quiz-feedback-correct' : 'm11-quiz-feedback-incorrect'}">
          <i class="ri-${fb.correct ? 'checkbox-circle-fill' : 'information-line'}" aria-hidden="true"></i>
          <div>
            <strong>${fb.questionId}</strong>
            <p>${esc(fb.message)}</p>
          </div>
        </li>`).join('')}
      </ul>
      ${!passed ? `<div class="m11-quiz-actions"><button type="button" class="m11-quiz-retry" data-m11-quiz-retry><i class="ri-refresh-line" aria-hidden="true"></i> Try different questions</button></div>` : ''}
    </section>`;
  } else if (answered === total) {
    feedbackHtml = `<div class="m11-quiz-ready" id="m11-quiz-feedback" role="status">All questions answered. Submit to check your responses.</div>`;
  } else {
    feedbackHtml = `<div class="m11-quiz-empty" id="m11-quiz-feedback" role="status">Answer all ${total} questions to submit.</div>`;
  }

  return `<form class="m11-quiz-form mf-quiz-form" id="m11-quiz-form" novalidate>
    <div class="m11-panel-heading mf-panel-heading"><div><p class="m11-kicker mf-kicker">Knowledge check</p><h3 id="m11-quiz-title" tabindex="-1">Test your understanding of SOC operations and reporting</h3></div><span>${answered}/${total} answered</span></div>
    ${selected.map((sel, idx) => moduleElevenQuizQuestion(sel, idx)).join('')}
    <div class="m11-quiz-actions">
      <button class="m11-quiz-submit" type="submit" ${answered < total ? 'disabled' : ''}>
        <i class="ri-checkbox-circle-line" aria-hidden="true"></i> Check my answers
      </button>
    </div>
    ${feedbackHtml}
  </form>`;
}

function moduleElevenRenderQuiz(focusId) {
  const form = document.getElementById('m11-quiz-form');
  if (!form) return;
  form.innerHTML = moduleElevenQuizPanel();
  if (focusId) requestAnimationFrame(() => document.getElementById(focusId)?.focus());
}

function wireModuleElevenQuiz() {
  const form = document.getElementById('m11-quiz-form');
  if (!form || !moduleElevenQuizState) return;

  form.addEventListener('change', (event) => {
    if (!event.target.hasAttribute('data-m11-quiz-answer')) return;
    const questionId = event.target.closest('[data-question-id]')?.dataset.questionId;
    if (questionId) {
      moduleElevenQuizState.answers[questionId] = event.target.value;
      moduleElevenSaveQuiz();
      moduleElevenRenderQuiz();
    }
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const result = scoreQuizAttempt(moduleElevenQuizState.selectedQuestions, moduleElevenQuizState.questionsByAnswer, moduleElevenQuizState.answers);
    moduleElevenQuizState.attempts += 1;
    moduleElevenQuizState.score = result.score;
    moduleElevenQuizState.bestScore = Math.max(moduleElevenQuizState.bestScore || 0, result.score);
    moduleElevenQuizState.feedback = result.feedback;
    moduleElevenQuizState.passed = result.score >= 70;
    moduleElevenQuizState.scored = true;
    if (typeof recordLabAttempt === 'function') {
      recordLabAttempt(moduleElevenUser, 'soc-11-knowledge-check', {
        state: moduleElevenQuizState.passed ? 'complete' : 'in_progress',
        score: result.score,
      });
    }
    moduleElevenSaveQuiz();
    moduleElevenRenderQuiz('m11-quiz-feedback');
  });

  form.addEventListener('click', (event) => {
    if (event.target.closest('[data-m11-quiz-retake]')) {
      event.preventDefault();
      moduleElevenQuizForceRetake = true;
      form.innerHTML = moduleElevenQuizPanel();
      return;
    }
    if (!event.target.closest('[data-m11-quiz-retry]')) return;
    event.preventDefault();
    const previousQuestionIds = moduleElevenQuizState.selectedQuestions.map((s) => s.question.id);
    const selection = selectQuizQuestions(MODULE_ELEVEN_QUIZ_BANKS, { previousQuestionIds, shuffleOptions: true });
    moduleElevenQuizState.selectedQuestions = selection.selectedQuestions;
    moduleElevenQuizState.questionsByAnswer = selection.questionsByAnswer;
    moduleElevenQuizState.answers = {};
    moduleElevenQuizState.scored = false;
    moduleElevenSaveQuiz();
    moduleElevenRenderQuiz('m11-quiz-title');
  });
}

function moduleElevenScenarioLoops() {
  return `<section class="m11-loop-grid" aria-label="Module 11 four-part lesson loops">
    <article><p class="m11-kicker">Lesson 1 · Scenario</p><h4>Review health after ${esc(MODULE_ELEVEN_SHARED_CASE.incidentId)} closes</h4><p>Post-closure queue snapshots sit beside the declared ${esc(MODULE_ELEVEN_SHARED_SLICE_IDS.join(', '))} case slice. Decide which signals describe SOC health and which describe incident scope.</p></article>
    <article><p class="m11-kicker">Lesson 1 · Theory</p><h4>Metrics are signals, not proof</h4><p>MTTD, MTTR, SLA, backlog, staffing, and false-positive rate describe operating conditions. Trace trends to a supported driver before connecting them to incident impact.</p></article>
    <article><p class="m11-kicker">Lesson 1 · Knowledge check</p><h4>Source-review reasoning</h4><p>Use the source-review question bank to test whether a metric relationship is supported, correlated, or still unknown.</p></article>
    <article><p class="m11-kicker">Lesson 1 · Applied task</p><h4>Brief the incoming shift</h4><p>Choose the material signals, propose a scoped improvement, name the escalation owner, and write the next verification point.</p></article>
    <article><p class="m11-kicker">Lesson 2 · Scenario</p><h4>Turn the shared slice into an executive brief</h4><p>Read ${esc(MODULE_ELEVEN_SHARED_CASE.incidentId)} through ${esc(MODULE_ELEVEN_SHARED_SLICE_IDS.join(', '))}; the briefing must preserve the bounded impact on ${esc(MODULE_ELEVEN_SHARED_CASE.entities.endpoint)} and the unresolved wider-scope questions.</p></article>
    <article><p class="m11-kicker">Lesson 2 · Theory</p><h4>Audience and accountability</h4><p>Technical notes retain entities and evidence. Executive language states business effect, residual risk, ownership, and next action without attribution or unsupported certainty.</p></article>
    <article><p class="m11-kicker">Lesson 2 · Knowledge check</p><h4>Separate observation from inference</h4><p>Review each shared-ITSM ticket before selecting it. The quiz and evidence table reward bounded statements, not a complete story invented from typical ransomware behavior.</p></article>
    <article><p class="m11-kicker">Lesson 2 · Applied task</p><h4>Deliver the independent report</h4><p>Write the case note, executive summary, escalation request, and closure conditions from the shared slice. Keep unknowns and the monitoring owner visible.</p></article>
    <article><p class="m11-kicker">Lesson 3 · Scenario</p><h4>Close the communication loop</h4><p>Leadership needs a concise status after containment, while the SOC needs a measurable control-improvement handoff.</p></article>
    <article><p class="m11-kicker">Lesson 3 · Theory</p><h4>Closure needs verification and ownership</h4><p>Containment is not closure. Confirm recovery, review monitoring results, record residual uncertainty, and assign a named control owner with a due point.</p></article>
    <article><p class="m11-kicker">Lesson 3 · Knowledge check</p><h4>Test the closure claim</h4><p>Use the lesson material and source list to reject premature closure, unsupported exfiltration claims, and role-only escalation.</p></article>
    <article><p class="m11-kicker">Lesson 3 · Applied task</p><h4>State the decision and next review</h4><p>Translate the same bounded facts into an audience-appropriate closure note with a condition that can be checked on the next review.</p></article>
    <p class="m11-crosswalk-note"><strong>Supplementary draft crosswalk:</strong> this module primarily relates to CompTIA Security+ (SY0-701) Domain 5 (Security Program Management) with secondary Domain 4 (Security Operations). It is a developer-authored mapping pending curriculum/compliance/faculty review, not an approval, certification, affiliation, or pass guarantee.</p>
  </section>`;
}

function moduleElevenVideoScript() {
  return '';
}

function moduleElevenReview() {
  return `<section class="m11-review-section"><h3>Module concepts at a glance</h3><ul><li><strong>Operational metrics vs. incident proof:</strong> A rising MTTD or SLA miss is an operational signal, not direct evidence of a breach. Investigate the signal's root cause before linking it to incident scope.</li><li><strong>Traceability:</strong> When a metric trend occurs, trace it to a specific controllable driver—a rule change, staffing change, or alert-generation threshold. Targeted fixes preserve coverage better than broad disables.</li><li><strong>Audience-appropriate communication:</strong> Technical case notes document entities, actions, and evidence. Executive summaries state business impact, affected scope, residual risk, and next steps in plain language. Write both.</li><li><strong>Escalation accountability:</strong> Escalate upward with quantified risk, a hypothesis, and a specific request to named decision-makers. Broadcast to peers or uncontrolled groups is not escalation.</li><li><strong>Closure discipline:</strong> Close only after verified recovery, a clean monitoring window, and an assigned control owner with a deadline. Closure on containment alone is premature.</li></ul><h3>Before you continue</h3><p>For Module 12, be ready to distinguish metrics from incident findings, trace trends to controllable drivers, and summarize technical evidence in business language. Practice named escalation, clear requests, and closure plans with monitoring and control ownership in your labs.</p></section>`;
}

function moduleElevenGetSections() {
  // Server-verified modules (finished on another device, before the 09-27
  // lab rebuild, or by admin override) read complete instead of empty.
  const verified = moduleElevenUser?.remoteVerifiedModuleProgress?.['soc-11'] === true;
  return [
    { id: 'lecture', title: 'Learn It', type: 'lecture', isComplete: true, scrollId: 'm11-lecture' },
    { id: 'guided-lab', title: 'Guided Lab', type: 'lab', isComplete: verified || moduleElevenGuidedComplete(), scrollId: 'm11-guided-lab' },
    { id: 'assessment-lab', title: 'Assessment Lab', type: 'review', isComplete: verified || moduleElevenReportState.completed, scrollId: 'm11-assessment-lab' },
    { id: 'review', title: 'Module Review', type: 'review', isComplete: true, scrollId: 'm11-review' },
    { id: 'sources', title: 'Sources & Further Reading', type: 'read', isComplete: null, scrollId: 'm11-sources-section', gated: false, supplemental: true },
  ];
}

function moduleElevenGetQuickNavItems() {
  const sections = moduleElevenGetSections();
  return sections.map((section) => ({
    id: section.id,
    title: section.title,
    kind: section.type,
    isComplete: section.isComplete,
    scrollId: section.scrollId,
  }));
}


// Instant Practice It score: each SOC-operations competency counts equally.
function moduleElevenGuidedScoreItems() {
  const ops = moduleElevenGuidedOpsState || {};
  const cr = moduleElevenGuidedState.caseRecord;
  return [
    ['Prioritized the alert queue', (ops.priorityOrder || []).length > 0],
    ['Interpreted the shift metrics', (ops.interpretations || []).length > 0],
    ['Wrote a shift handoff with a follow-up owner', (ops.handoffs || []).length > 0],
    ['Wrote both the executive and the technical report', Boolean(ops.reports?.executive?.summary && ops.reports?.technical?.summary)],
    ['Documented queue risk and next verification in the ticket', (cr.notes || '').trim().length >= 80],
  ];
}
function moduleElevenGuidedSubmit() {
  const cr = moduleElevenGuidedState.caseRecord;
  if (cr.submitted) return;
  const at = new Date().toISOString();
  const routes = MODULE_ELEVEN_GUIDED_FIXTURE.scenario.escalationRoutes.map((route) => ({ id: route.id }));
  if (caseRecordMissing(cr, { departmentOptions: routes }).length) {
    cr.showMissing = true;
  } else {
    const result = practiceResult(moduleElevenGuidedScoreItems());
    cr.showMissing = false;
    cr.practiceResult = result;
    cr.actionHistory.push({ action: `Practice scored ${result.score}% (${result.passed ? 'pass' : 'not passed'})`, at });
    if (result.passed) {
      cr.submitted = true;
      cr.submittedAt = at;
      moduleElevenGuidedState.completed = true; moduleElevenGuidedState.guideStep = 3; moduleElevenGuidedState.guideDocked = true;
    }
  }
  moduleElevenGuidedSave();
  moduleElevenUpdateGuidedProgress();
  moduleElevenRenderGuided();
}
function moduleElevenGuidedComplete() {
  return moduleElevenGuidedState?.caseRecord?.submitted === true;
}

function moduleElevenGuidedEvidenceReady() {
  const ops = moduleElevenGuidedOpsState || {};
  const cr = moduleElevenGuidedState?.caseRecord || {};
  return (ops.priorityOrder || []).length > 0 && (ops.interpretations || []).length > 0 && (ops.handoffs || []).length > 0
    && Boolean(ops.reports?.executive?.summary && ops.reports?.technical?.summary && cr.status && cr.affectedUser && cr.affectedDevice && cr.severity && cr.disposition && cr.escalateTo && cr.notes?.trim().length >= 35);
}

function moduleElevenGuidedCaseTicket() {
  const s = MODULE_ELEVEN_GUIDED_FIXTURE.scenario;
  const endpoint = s.incident.entities.find((id) => id.startsWith('ws-'));
  const user = s.incident.entities.find((id) => id.startsWith('acct-'));
  const routes = s.escalationRoutes.map((route) => ({ id: route.id, text: route.label }));
  const html = caseRecordPane(moduleElevenGuidedState.caseRecord, {
    caseId: MODULE_ELEVEN_GUIDED_CASE_ID, ticketId: 'INC-6240', ticketType: 'SOC Operations & Shift Handoff',
    userOptions: [{ id: user, text: `${user} · affected incident account` }], deviceOptions: [{ id: endpoint, text: `${endpoint} · confirmed impact endpoint` }],
    departmentOptions: routes, formId: 'm11-guided-case-form', saveAttr: 'data-m11-guided-save-case', submitAttr: 'data-m11-guided-submit-case', panelId: 'm11-guided-case-panel',
    notesPlaceholder: 'Summarize the queue risk, case scope, named follow-up owner, and next verification time.', practiceSubmitted: true, practiceScored: true,
    practiceResult: moduleElevenGuidedState.caseRecord.practiceResult, showMissing: moduleElevenGuidedState.caseRecord.showMissing === true,
  });
  return moduleElevenGuidedState.caseRecord.submitted ? `${html}<button type="button" class="m01-reset" data-m11-guided-restart>Restart Guided Lab</button>` : html;
}

function moduleElevenGuidedRestart() {
  const cr = moduleElevenGuidedState.caseRecord;
  moduleElevenGuidedState.caseRecord = { ...cr, status: 'New', affectedUser: '', affectedDevice: '', severity: '', disposition: '', escalation: '', escalateTo: '', findings: {}, notes: '', submitted: false, submittedAt: '', practiceResult: null, showMissing: false, actionHistory: [] };
  moduleElevenGuidedState.completed = false; moduleElevenGuidedState.guideStep = 0; moduleElevenGuidedState.guideDocked = false;
  moduleElevenGuidedSave(); moduleElevenRenderGuided();
}

function moduleElevenGuidedSteps() {
  return [
    { title: 'Read the ticket', body: 'Review the shift context, affected case, and expected decision or handoff.', lookFor: 'The ticket describes the work to resolve; queue metrics alone do not prove an incident.', lab: 'Confirm the case scope and audience.', tab: 'case', target: '.m01-ticket-id' },
    { title: 'Start from the lead', body: 'Open the highest-priority alert or shift lead and check its age and stated impact.', lookFor: 'The current queue and service context behind the assigned work.', lab: 'Orient to the operational starting point.', tab: 'alerts', target: 'tr[data-m03e-select$=":alert:GQ-01"]' },
    { title: 'Prioritize the queue', body: 'Compare severity, business impact, and SLA age to select the work needing attention first.', lookFor: 'A measurable reason for urgency and any competing queue risk.', lab: 'Set a defensible priority order.', tab: 'operations', target: 'form[data-m11-operation="priority"]' },
    { title: 'Trace the signal and handoff', body: 'Connect a metrics trend to a controllable driver and write a clear owner request.', lookFor: 'A rule, staffing, or threshold change and an actionable next step.', lab: 'Prepare technical and audience-appropriate reporting.', tab: 'reporting', target: 'form[data-m11-report="escalation"]' },
    { title: 'Separate primary and contributing evidence', body: 'Distinguish direct incident findings from operational indicators that provide context but do not prove compromise.', lookFor: 'Case evidence versus queue, response-time, or SLA metrics.', lab: 'State what the shift evidence does and does not establish.', tab: 'reporting', target: 'form[data-m11-report="technical"]' },
    { title: 'Set scope and decide', body: 'Choose disposition and escalation based on verified case facts, residual risk, and accountable owners.', lookFor: 'A specific decision, request, and verification deadline.', lab: 'Complete the bounded shift handoff.', tab: 'case', target: '.m01-ticket-grid' },
    { title: 'Record a lesson and detection improvement', body: 'Use the repeated GR-04 DNS alerts and their recorded false-positive or benign dispositions to identify the evidenced control gap. Flag the rule with a rationale tied to that queue evidence and propose a scoped improvement for detection-content.', lookFor: 'A control gap supported by the queue pattern, plus a detection change that can be tested without suppressing useful alerts.', lab: 'In Operations, use Flag rule for GR-04 and record the lesson and proposed detection improvement as owned follow-up actions.', tab: 'operations', target: 'form[data-m11-operation="noise"]' },
    { title: 'Assign the lesson and detection follow-up', body: 'Turn the control gap and proposed rule change into separate owned actions so the lesson is documented and the detection improvement can be tested.', lookFor: 'One Lesson learned action and one Detection improvement action, both assigned to detection-content with a due date; reference GR-04 in each title.', lab: 'Add the two actions in Operations after recording the evidence-based rule finding.', tab: 'operations', target: 'form[data-m11-operation="followup"]' },
    { title: 'Submit the ticket', body: 'Record residual risk, next owner, and verification time in the ITSM ticket, then submit.', lookFor: 'A concise handoff that separates metrics from incident proof.', lab: 'Submit the ticket when the handoff is ready.', tab: 'case', target: '.m01-ticket-actions' },
  ];
}

function moduleElevenGuidedLabPanel() {
  const complete = moduleElevenGuidedComplete();
  const cr = moduleElevenGuidedState.caseRecord;
  const steps = moduleElevenGuidedSteps();
  // Move the console to the guide's tab only when the guide step changes; doing
  // it on every render yanked the learner off the tab they were working in.
  const guideStepIndex = Math.min(moduleElevenGuidedState.guideStep || 0, steps.length - 1);
  if (!complete && m03eState('m11-guided').guideTabStep !== guideStepIndex) { m03eState('m11-guided').tab = steps[guideStepIndex].tab; m03eState('m11-guided').guideTabStep = guideStepIndex; moduleElevenGuidedSave(); }
  const quality = (value, expected, contributing = []) => !value ? 'missed' : value === expected ? 'captured' : contributing.includes(value) ? 'contributing' : 'missed';
  const ops = moduleElevenGuidedOpsState || {}; const reports = ops.reports || {};
  const opsCount = (ops.priorityOrder || []).length + (ops.interpretations || []).length + (ops.handoffs || []).length + (reports.executive?.summary ? 1 : 0) + (reports.technical?.summary ? 1 : 0);
  const notes = (cr.notes || '').toLowerCase(); const entities = /acct-264/.test(notes) && /ws-264/.test(notes); const bounded = /residual|risk|owner|verify|deadline|follow/.test(notes); const metric = /sla|response|queue|metric|trend/.test(notes);
  const debrief = complete ? guidedLabDebrief({ story: 'The shift evidence supports an operational queue and service health decision. Metrics such as response time or SLA age are operational signals; they do not by themselves prove a security incident.', fields: [
    { name: 'Ticket status', status: quality(cr.status, 'in-progress', ['pending']), note: 'Keep follow-up active until the named owner verifies the change.' },
    { name: 'Affected user', status: quality(cr.affectedUser, MODULE_ELEVEN_GUIDED_FIXTURE.scenario.incident.entities.find((id) => id.startsWith('acct-')), []), note: 'Name the account directly tied to the assigned case.' },
    { name: 'Affected device', status: quality(cr.affectedDevice, MODULE_ELEVEN_GUIDED_FIXTURE.scenario.incident.entities.find((id) => id.startsWith('ws-')), []), note: 'Name the endpoint directly tied to the assigned case.' },
    { name: 'Severity', status: quality(cr.severity, 'High', ['Critical']), note: 'Reflect verified incident context; queue severity alone is not proof.' },
    { name: 'Disposition', status: quality(cr.disposition, 'true-positive', ['false-negative']), note: 'Classify the supported case findings.' },
    { name: 'Queue and reporting evidence', status: opsCount >= 5 ? 'captured' : opsCount > 0 ? 'contributing' : 'missed', note: 'Use a priority rationale, signal interpretation, actionable handoff, and both report audiences.' },
    { name: 'Escalation and department', status: cr.escalation === 'required' && cr.escalateTo === 'response-leads' ? 'captured' : cr.escalation === 'required' && cr.escalateTo === 'directory-owners' ? 'contributing' : 'missed', note: 'Assign the shift response lead; directory owners may contribute to follow-up.' },
    { name: 'Evidence and handoff notes', status: entities && bounded && metric ? 'captured' : entities || bounded || metric ? 'contributing' : 'missed', note: 'Quantify operational context, keep incident scope bounded, and name owner and verification.' },
  ], handoff: 'A strong handoff quantifies the queue or case risk, separates metrics from incident proof, names the decision maker and action owner, and sets a verification deadline.' }) : '';
  const guide = guidedLabGuide('m11', steps, { step: moduleElevenGuidedState.guideStep, docked: complete ? moduleElevenGuidedState.guideDocked !== false : moduleElevenGuidedState.guideDocked, prefix: 'm11-guided', submitted: complete, debriefHtml: debrief });
  const consoleHtml = moduleThreeConsoleHtml('m11-guided');
  return `<section class="m11-guided-case"><p class="m11-panel-instruction">Run this synthetic shift, leave a bounded handoff, and write the audience reports.</p>
    ${complete ? '' : guide}
    <div class="m03e-console-host" id="m03e-console-m11-guided">${complete ? consoleHtml.replace('</header>', `${guide}</header>`) : consoleHtml}</div>
    <p class="m11-guided-status" role="status">${complete ? 'Practice submitted.' : `${moduleElevenGuidedEvidenceReady() ? 'Queue and reporting handoff captured. ' : 'Continue reviewing the shift evidence and reporting needs. '}Submit the ITSM ticket to complete this Guided Lab.`}</p>
  </section>`;
}

function moduleElevenAssessmentLabPanel() {
  // A returned shift must show the instructor's notes and accept a resubmission;
  // this panel has no case ticket to carry the redo state like other modules.
  const redo = moduleElevenCaseRedoRequested();
  const submitted = moduleElevenReportState.submitted === true && !redo;
  const reviewStatus = moduleElevenCaseReviewStatus();
  const graded = reviewStatus === 'graded';
  const notPassed = reviewStatus === 'not-passed';
  return `<section class="m11-external-lab" id="m11-assessment-lab-panel">
    <p class="m11-panel-instruction">Complete the shift assessment in the Operations and Reporting tabs, then submit for faculty review. Imported practice is listed separately under Optional Labs.</p>
    ${redo ? `<p role="status"><strong>Returned for remediation.</strong> Review your instructor's feedback, update the Operations and Reporting tabs, then resubmit.</p>${moduleElevenCaseRedoFeedback()}` : ''}
    ${submitted ? `<p role="status">${graded ? 'Lab graded' : notPassed ? `<strong>Reviewed — not passed yet.</strong> ${CASE_RECORD_NOT_PASSED_BODY}` : 'Submitted for faculty review. Your instructor will review your work; if it is sent back, update and resubmit it.'}</p>${graded || notPassed ? caseRecordGradedFeedbackHtml() : ''}` : `<p>Check your work before submitting. Your instructor will review your submission.</p><p><button type="button" data-m11-submit-score>${redo ? 'Resubmit shift assessment' : 'Submit shift assessment'}</button></p>`}
  </section>`;
}

function moduleElevenPositionGuidedGuide(root = document.getElementById('m11-guided-lab-dynamic')) {
  const host = root?.querySelector('#m03e-console-m11-guided');
  const tip = root?.querySelector('#m11-guided-learn-tip');
  const workspace = host?.querySelector('.m03e-workspace');
  if (!host || !tip || !workspace) return;
  tip.classList.add('is-visible');
  if (moduleElevenGuidedState.caseRecord.submitted || moduleElevenGuidedState.guideDocked === true) {
    host.querySelector('header')?.append(tip);
    consoleGuidePosition(tip, workspace, null);
  } else {
    workspace.prepend(tip);
    consoleGuidePosition(tip, workspace, null);
  }
}
M03E_AFTER_RENDER['m11-guided'] = function () {
  const root = document.getElementById('m11-guided-lab-dynamic');
  const host = document.getElementById('m03e-console-m11-guided');
  if (!root || !host) return;
  if (!root.querySelector('#m11-guided-learn-tip')) {
    const complete = moduleElevenGuidedComplete();
    const cr = moduleElevenGuidedState.caseRecord;
    const steps = moduleElevenGuidedSteps();
    const quality = (value, expected, contributing = []) => !value ? 'missed' : value === expected ? 'captured' : contributing.includes(value) ? 'contributing' : 'missed';
    const ops = moduleElevenGuidedOpsState || {}; const reports = ops.reports || {};
    const opsCount = (ops.priorityOrder || []).length + (ops.interpretations || []).length + (ops.handoffs || []).length + (reports.executive?.summary ? 1 : 0) + (reports.technical?.summary ? 1 : 0);
    const notes = (cr.notes || '').toLowerCase(); const entities = /acct-264/.test(notes) && /ws-264/.test(notes); const bounded = /residual|risk|owner|verify|deadline|follow/.test(notes); const metric = /sla|response|queue|metric|trend/.test(notes);
    const debrief = complete ? guidedLabDebrief({ story: 'The shift evidence supports an operational queue and service health decision. Metrics such as response time or SLA age are operational signals; they do not by themselves prove a security incident.', fields: [
      { name: 'Ticket status', status: quality(cr.status, 'in-progress', ['pending']), note: 'Keep follow-up active until the named owner verifies the change.' },
      { name: 'Affected user', status: quality(cr.affectedUser, MODULE_ELEVEN_GUIDED_FIXTURE.scenario.incident.entities.find((id) => id.startsWith('acct-')), []), note: 'Name the account directly tied to the assigned case.' },
      { name: 'Affected device', status: quality(cr.affectedDevice, MODULE_ELEVEN_GUIDED_FIXTURE.scenario.incident.entities.find((id) => id.startsWith('ws-')), []), note: 'Name the endpoint directly tied to the assigned case.' },
      { name: 'Severity', status: quality(cr.severity, 'High', ['Critical']), note: 'Reflect verified incident context; queue severity alone is not proof.' },
      { name: 'Disposition', status: quality(cr.disposition, 'true-positive', ['false-negative']), note: 'Classify the supported case findings.' },
      { name: 'Queue and reporting evidence', status: opsCount >= 5 ? 'captured' : opsCount > 0 ? 'contributing' : 'missed', note: 'Use a priority rationale, signal interpretation, actionable handoff, and both report audiences.' },
      { name: 'Escalation and department', status: cr.escalation === 'required' && cr.escalateTo === 'response-leads' ? 'captured' : cr.escalation === 'required' && cr.escalateTo === 'directory-owners' ? 'contributing' : 'missed', note: 'Assign the shift response lead; directory owners may contribute to follow-up.' },
      { name: 'Evidence and handoff notes', status: entities && bounded && metric ? 'captured' : entities || bounded || metric ? 'contributing' : 'missed', note: 'Quantify operational context, keep incident scope bounded, and name owner and verification.' },
    ], handoff: 'A strong handoff quantifies the queue or case risk, separates metrics from incident proof, names the decision maker and action owner, and sets a verification deadline.' }) : '';
    const guide = guidedLabGuide('m11', steps, { step: moduleElevenGuidedState.guideStep, docked: complete ? moduleElevenGuidedState.guideDocked !== false : moduleElevenGuidedState.guideDocked, prefix: 'm11-guided', submitted: complete, debriefHtml: debrief });
    const tpl = document.createElement('template');
    tpl.innerHTML = guide;
    const fresh = tpl.content.querySelector('#m11-guided-learn-tip');
    if (fresh) root.prepend(fresh);
  }
  moduleElevenPositionGuidedGuide(root);
};

function moduleElevenRenderGuided() {
  const root = document.getElementById('m11-guided-lab-dynamic');
  if (!root) return;
  root.innerHTML = moduleElevenGuidedLabPanel();
  const consoleRoot = root.querySelector('#m03e-console-m11-guided');
  moduleElevenWireConsole(consoleRoot, MODULE_ELEVEN_GUIDED_FIXTURE, () => moduleElevenGuidedOpsState,
    (next) => { moduleElevenGuidedOpsState = next; },
    (next) => { moduleElevenGuidedOpsState = SocM11AssessmentState.save(moduleElevenUser, next, MODULE_ELEVEN_GUIDED_FIXTURE); moduleElevenGuidedSave(); },
    moduleElevenGuidedConsole);
  moduleElevenPositionGuidedGuide(root);
}

// Imported practice only: shown in the shared Optional Labs section (like
// Modules 04-10) and never gates the SIEM Guided/Assessment Labs.
function moduleElevenAdditionalLabs() {
  return missionNextOptionalLabsSection(11, [
    { title: 'Visualizing Active Directory Performance Metrics with Cacti', detail: 'Optional dashboard and reporting practice', href: 'imported-labs/mission-next-labs/index.html#/track/active-directory/project/ad-7/lab', labId: 'assessment-1' },
    { title: 'Real-time Active Directory Metrics with Datadog', detail: 'Operational monitoring and metric context', href: 'imported-labs/mission-next-labs/index.html#/track/active-directory/project/ad-3/lab', labId: 'additional-1' },
    { title: 'Active Directory Performance Monitoring with Checkmk', detail: 'Service checks and monitoring ownership', href: 'imported-labs/mission-next-labs/index.html#/track/active-directory/project/ad-5/lab', labId: 'additional-2' },
  ], moduleElevenReportState.labProgress);
}

function wireModuleElevenOptionalLabs() {
  const root = document.getElementById('m11-additional-labs-dynamic');
  if (!root || !moduleElevenReportState) return;
  wireMissionNextLabGating(root, moduleElevenReportState.labProgress, () => {
    moduleElevenSaveReport();
    root.innerHTML = moduleElevenAdditionalLabs();
    wireModuleElevenOptionalLabs();
  });
}

// The shift assessment uses the same Module 3 console shell as the earlier
// investigations. Operational actions and audience-specific reporting live
// in dedicated console tabs and are persisted by the append-only M11 engine.
function moduleElevenConsoleData(fixture = SocM11AssessmentData) {
  const s = fixture.scenario;
  const events = s.queue.map((item, index) => m03eRow('AlertQueue', item.id, item.createdAt.slice(0, 10), item.createdAt.slice(11, 19), {
    // Entity identity contract: Host is the system the alert fired on (never the title); Account is the principal
    // that raised the queue record (the rule engine, as in QueueActivity AlertCreated); the owner is AssigneeId,
    // null while unassigned.
    EventType: item.kind, AlertTitle: item.title, Host: item.host, Account: 'siem-rules', AssigneeId: item.assigneeId || null, Result: item.status,
    Severity: item.severity, RuleId: item.ruleId, BusinessImpact: item.businessImpact,
    Detail: `SLA ${item.slaMinutes} minutes; queue position ${index + 1}${item.evidenceNote ? `. ${item.evidenceNote}` : ''}`,
  })).concat(s.incident.recoveryEvidence.map((e) => m03eRow('RecoveryRecords', e.id, e.time.slice(0, 10), e.time.slice(11, 19), {
    EventType: 'RecoveryValidation', Host: /file-share/i.test(e.summary) ? s.incident.entities.find((id) => id.startsWith('fs-')) : s.incident.entities.find((id) => id.startsWith('ws-')), Account: 'soc-analyst', Result: e.status, Detail: e.summary,
  }))).concat(moduleElevenOperationalRows(s));
  const ops = s.operations || { dailyMetrics: [], shiftMetrics: [], ruleVolume: [], ruleChanges: [] };
  return m03eBuildDataset({ caseId: s.caseId, day: s.start.slice(0, 10), events,
    identities: s.analysts.map((a) => ({ Account: a.id, DisplayName: a.name, Type: a.role, Department: 'SOC', Owner: a.name, Privileged: 'No', UsualSourceIp: '—' })),
    ips: [], watchlists: { Rules: { title: 'Detection rules', rows: s.rules.map((r) => ({ RuleId: r.id, Rule: r.name, Owner: r.owner })) },
      RecoveryEvidence: { title: 'Recovery evidence', rows: s.incident.recoveryEvidence.map((e) => ({ EvidenceId: e.id, Time: e.time, Status: e.status, Summary: e.summary })) },
      // Operational metrics are aggregates over a stated window (WindowStart/WindowEnd). They are not events and not incident proof.
      DailyOpsMetrics: { title: 'Daily SOC metrics (operational)', rows: ops.dailyMetrics.map((m) => ({ MetricId: m.id, WindowStart: m.windowStart, WindowEnd: m.windowEnd, WindowType: m.windowType, AlertVolume: m.alertVolume, AnalystsOnShift: m.analystsOnShift, MttaMinutes: m.mttaMinutes, MttContainMinutes: m.mttcMinutes, SlaAttainmentPct: m.slaAttainmentPct, BacklogAtWindowEnd: m.backlogAtWindowEnd, Note: m.note })) },
      ShiftOpsMetrics: { title: 'Same-shift metrics, 08:00-12:00 UTC (operational)', rows: ops.shiftMetrics.map((m) => ({ MetricId: m.id, WindowStart: m.windowStart, WindowEnd: m.windowEnd, AlertVolume: m.alertVolume, R04Alerts: m.r04Alerts, OtherRuleAlerts: m.otherRuleAlerts, AnalystsOnShift: m.analystsOnShift, MttaMinutes: m.mttaMinutes, AcknowledgedWithinSlaPct: m.acknowledgedWithinSlaPct })) },
      RuleAlertVolume: { title: 'Alerts per rule per day (operational)', rows: ops.ruleVolume.map((m) => ({ MetricId: m.id, RuleId: m.ruleId, WindowStart: m.windowStart, WindowEnd: m.windowEnd, Alerts: m.alerts })) },
      RuleChanges: { title: 'Detection rule change records', rows: ops.ruleChanges.map((c) => ({ ChangeId: c.id, ChangeTime: c.changeTime, RuleId: c.ruleId, Author: c.author, ChangeType: c.type, Summary: c.summary, Approval: c.approval, Status: c.status })) } },
    alerts: s.queue.map((item) => ({ id: item.id, time: item.createdAt, severity: item.severity, title: item.title, entities: s.incident.entities, rule: item.ruleId, query: `AlertQueue\n| where EventId == "${item.id}"` })), now: s.end,
  });
}
/* Operational event rows around the shift: ticket lifecycle, on-call pages, rule execution windows, collector
 * health and the shift log. Each row's TimeGenerated is event time; IngestionTime (where present) is SIEM receipt;
 * RuleRuns carry the aggregation window as WindowStart/WindowEnd. Queue-derived rows always agree with the queue. */
function moduleElevenOperationalRows(s) {
  const ops = s.operations;
  if (!ops) return [];
  const prefix = s.id.split('-')[0];
  const iso = (ms) => new Date(ms).toISOString().replace('.000Z', 'Z');
  const plus = (value, seconds) => iso(Date.parse(value) + seconds * 1000);
  const row = (table, id, iso, fields) => m03eRow(table, id, iso.slice(0, 10), iso.slice(11, 19), fields);
  const rows = [];
  let n = 0;
  const nextId = (code) => `${prefix}-${code}-${String(++n).padStart(3, '0')}`;
  const queue = s.queue.slice().sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  // Items added after the original fixture (lateAdded) are emitted last so every earlier generated EventId, and any
  // evidence a learner already pinned, keeps its meaning.
  const queueRows = (item, base) => {
    const out = [];
    out.push(row('QueueActivity', nextId('QA'), item.createdAt, { ...base, EventType: 'AlertCreated', Account: 'siem-rules', Result: 'new', IngestionTime: plus(item.createdAt, 15), Detail: `${item.id} created by rule ${item.ruleId}; SLA ${item.slaMinutes} minutes.` }));
    if (item.acknowledgedAt) out.push(row('QueueActivity', nextId('QA'), item.acknowledgedAt, { ...base, EventType: 'AlertAcknowledged', Account: item.assigneeId || 'soc-analyst', Result: 'acknowledged', IngestionTime: plus(item.acknowledgedAt, 15), Detail: `${item.id} acknowledged ${Math.round((Date.parse(item.acknowledgedAt) - Date.parse(item.createdAt)) / 60000)} minutes after creation.` }));
    if (item.containedAt) out.push(row('QueueActivity', nextId('QA'), item.containedAt, { ...base, EventType: 'ContainmentRecorded', Account: item.assigneeId || 'soc-analyst', Result: 'contained', IngestionTime: plus(item.containedAt, 15), Detail: `Containment timestamp recorded for ${item.id}.` }));
    if (item.severity === 'critical' || item.severity === 'high') {
      out.push(row('OnCallPages', nextId('PG'), plus(item.createdAt, 30), { Host: 'paging-01', RuleId: item.ruleId, QueueId: item.id, EventType: 'PageSent', Account: 'on-call-router', Result: 'delivered', Detail: `${item.severity} alert ${item.id} paged to the on-call analyst group.` }));
    }
    return out;
  };
  const lateQueue = queue.filter((item) => item.lateAdded);
  const appendLateQueueRows = () => lateQueue.forEach((item) => {
    const base = { Host: 'ticketing-01', RuleId: item.ruleId, QueueId: item.id, Severity: item.severity };
    rows.push(...queueRows(item, base));
    if (item.assigneeId && item.acknowledgedAt) {
      rows.push(row('QueueActivity', nextId('QA'), plus(item.acknowledgedAt, -60), { ...base, EventType: 'AlertAssigned', Account: item.assigneeId, Result: 'assigned', IngestionTime: plus(item.acknowledgedAt, -45), Detail: `${item.id} assigned to ${item.assigneeId}.` }));
    }
  });
  queue.filter((item) => !item.lateAdded).forEach((item) => {
    const base = { Host: 'ticketing-01', RuleId: item.ruleId, QueueId: item.id, Severity: item.severity };
    rows.push(...queueRows(item, base));
  });
  // Rule execution windows (30 minutes). AlertsRaised is counted from the queue; evaluated volume is stable per rule.
  // Seven full 30-minute windows from shift start plus a final partial window that closes with the last queued alert.
  const lastQueued = Math.max(...s.queue.map((q) => Date.parse(q.createdAt)));
  const windows = Array.from({ length: 7 }, (_, i) => [Date.parse(s.start) + i * 30 * 60000, Date.parse(s.start) + (i + 1) * 30 * 60000]).concat([[Date.parse(s.start) + 7 * 30 * 60000, lastQueued]]);
  ops.rules.forEach((ruleId, ri) => {
    const base = ops.ruleRunBase.find((item) => item.ruleId === ruleId);
    const evaluated = base.evaluated; const duration = base.durationMs;
    windows.forEach(([from, to], wi) => {
      const last = wi === windows.length - 1;
      const raised = s.queue.filter((q) => q.ruleId === ruleId && Date.parse(q.createdAt) >= from && (last ? Date.parse(q.createdAt) <= to : Date.parse(q.createdAt) < to)).length;
      const share = last ? (to - from) / (30 * 60000) : 1;
      rows.push(row('RuleRuns', nextId('RX'), iso(to), { Host: 'siem-scheduler-01', RuleId: ruleId, EventType: 'RuleRun', Account: 'siem-rules', Result: last ? 'completed (partial window)' : 'completed',
        WindowStart: iso(from), WindowEnd: iso(to), EventsEvaluated: Math.round((evaluated + ((wi * 37 + ri * 11) % 90)) * share), AlertsRaised: raised, RunDurationMs: duration + ((wi * 13 + ri * 7) % 60),
        Detail: `${ruleId} evaluated its ${last ? 'partial ' : '30-minute '}window and raised ${raised} alert${raised === 1 ? '' : 's'}.` }));
    });
  });
  ops.collectors.forEach((c) => {
    rows.push(row('SourceHealth', nextId('SH'), c.time, { Host: c.host, EventType: 'CollectorHeartbeat', Account: 'siem-collector', Result: c.status, IngestionTime: plus(c.time, c.ingestionLagSeconds),
      Collector: c.collector, IngestionLagSeconds: c.ingestionLagSeconds, EventsPerMinute: c.eventsPerMinute,
      Detail: `${c.collector}: ${c.status}; ingestion lag ${c.ingestionLagSeconds} seconds; ${c.eventsPerMinute} events per minute.` }));
  });
  ops.shiftLog.forEach((e) => rows.push(row('ShiftLog', nextId('SL'), e.time, { Host: 'soc-console', EventType: e.type, Account: e.actor, Result: 'recorded', Detail: e.detail })));
  // Sprint 7 density: supplemental background, appended so the rows above keep their EventIds. Purpose tags stay in the fixture.
  const extra = ops.supplemental;
  if (!extra) { appendLateQueueRows(); return rows; }
  queue.filter((item) => item.assigneeId && item.acknowledgedAt && !item.lateAdded).forEach((item) => {
    rows.push(row('QueueActivity', nextId('QA'), plus(item.acknowledgedAt, -60), { Host: 'ticketing-01', RuleId: item.ruleId, QueueId: item.id, Severity: item.severity, EventType: 'AlertAssigned', Account: item.assigneeId, Result: 'assigned', IngestionTime: plus(item.acknowledgedAt, -45), Detail: `${item.id} assigned to ${item.assigneeId}.` }));
  });
  extra.pageAcknowledgements.forEach((p) => {
    const item = s.queue.find((q) => q.id === p.queueId);
    rows.push(row('OnCallPages', nextId('PG'), p.time, { Host: 'paging-01', RuleId: item.ruleId, QueueId: item.id, EventType: 'PageAcknowledged', Account: p.actor, Result: 'acknowledged', Detail: `On-call page for ${item.id} acknowledged on the pager; the queue item is acknowledged separately in QueueActivity.` }));
  });
  extra.heartbeats.forEach((c) => {
    rows.push(row('SourceHealth', nextId('SH'), c.time, { Host: c.host, EventType: 'CollectorHeartbeat', Account: 'siem-collector', Result: c.status, IngestionTime: plus(c.time, c.ingestionLagSeconds),
      Collector: c.collector, IngestionLagSeconds: c.ingestionLagSeconds, EventsPerMinute: c.eventsPerMinute,
      Detail: `${c.collector}: ${c.status}; ingestion lag ${c.ingestionLagSeconds} seconds; ${c.eventsPerMinute} events per minute.` }));
  });
  extra.shiftLog.forEach((e) => rows.push(row('ShiftLog', nextId('SL'), e.time, { Host: 'soc-console', EventType: e.type, Account: e.actor, Result: 'recorded', Detail: e.detail })));
  appendLateQueueRows();
  return rows;
}
function moduleElevenToolFixtures(data, fixture = SocM11AssessmentData) {
  const s = fixture.scenario;
  const endpoint = s.incident.entities.find((id) => id.startsWith('ws-'));
  const account = s.incident.entities.find((id) => id.startsWith('acct-'));
  const service = s.incident.entities.find((id) => id.startsWith('fs-'));
  const evidence = s.incident.recoveryEvidence.map((e) => ({ id: e.id, type: 'recovery_record', time: e.time, entityId: /file-share/i.test(e.summary) ? service : endpoint, summary: e.summary }));
  const m10Artifacts = s.incident.recoveryEvidence.map((e, i) => ({ id: e.id, type: 'recovery_record', time: e.time, host: /file-share/i.test(e.summary) ? service : endpoint, account: 'soc-analyst', title: e.summary, source: 'Recovery validation record', methods: ['log_export'], sourceHash: String(i + 1).repeat(64), verificationHash: String(i + 1).repeat(64), detail: e.summary }));
  return {
    m04: SocConsoleTools.m04Fixture({ id: s.id, caseId: s.caseId, end: s.end, data }),
    m05: SocConsoleTools.m05Fixture({ id: s.id, stateKey: 'm11-endpoint-tools-v1', devices: s.incident.entities.filter((x) => x.startsWith('ws-') || x.startsWith('fs-')).map((id) => ({ id, hostname: id, platform: 'Windows', role: id.startsWith('fs-') ? 'File service' : 'Workstation', owner: 'SOC', zone: 'CORP', status: 'Recovered / validation pending' })), data }),
    m06: SocConsoleTools.m06Fixture({ id: s.id, lead: { id: 'M11-LEAD-001', type: 'recovery_review', device: endpoint, account, taskName: 'Recovery validation', observation: s.incident.containment }, devices: [endpoint, service], data, timeStart: s.start, timeEnd: s.end }),
    m07: SocConsoleTools.m07Fixture({ id: s.id, stateKey: 'm11-mail-tools-v1', start: s.start, end: s.end }),
    m08: SocConsoleTools.m08Fixture({ id: s.id, stateKey: 'm11-exposure-tools-v1', start: s.start, end: s.end }),
    m09: SocConsoleTools.m09Fixture({ id: s.id, stateKey: 'm11-response-tools-v1', start: s.start, end: s.end,
      incident: { id: s.incident.id, title: s.incident.title, reportedAt: s.start, sourceEntityId: endpoint, sourceEvidenceId: s.incident.recoveryEvidence[0].id, summary: s.incident.containment },
      entities: [{ id: endpoint, type: 'endpoint', hostname: endpoint, ownerAccountId: account, status: 'isolated' }, { id: account, type: 'identity', displayName: account, status: 'active' }, { id: service, type: 'file_service', hostname: service, status: 'validation_pending' }],
      edges: [{ from: s.incident.id, to: endpoint, relation: 'contained', evidenceId: s.incident.recoveryEvidence[0].id }, { from: s.incident.id, to: account, relation: 'session_overlap', evidenceId: s.incident.recoveryEvidence[4].id }], evidence }),
    m10: { schemaVersion: 1, scenario: { id: s.id, caseId: s.caseId, incidentId: s.incident.id, stateKey: 'm11-evidence-locker-v1', start: s.start, end: s.end, fixedAt: s.end, containedAt: s.start,
      request: { id: `REQ-${s.incident.id}`, from: 'Incident lead', receivedAt: s.start, text: 'Preserve recovery and scope records with defensible custody; distinguish completed recovery checks from pending owner validation.' },
      custodians: [{ id: 'soc-analyst', label: 'SOC analyst' }, { id: 'service-owner', label: 'Service owner' }, { id: 'identity-owner', label: 'Identity owner' }], artifacts: m10Artifacts } },
  };
}

function moduleElevenOpsHtml(fixture = SocM11AssessmentData, state = moduleElevenOpsState) {
  const s = fixture.scenario;
  const metrics = SocM11AssessmentMetrics.compute(fixture, state);
  const itemOptions = s.queue.map((x) => `<option value="${esc(x.id)}">${esc(x.id)} · ${esc(x.title)}</option>`).join('');
  const openItems = s.queue.filter((x) => x.status !== 'closed');
  const dispositionItemOptions = openItems.map((x) => `<option value="${esc(x.id)}">${esc(x.id)} · ${esc(x.title)}</option>`).join('');
  const dispositionOptions = SocM11AssessmentState.DISPOSITIONS.map((id) => `<option value="${esc(id)}">${esc(SocM11AssessmentState.DISPOSITION_LABELS[id])}</option>`).join('');
  const recordedDispositions = Object.entries(state.dispositions || {});
  const analystOptions = s.analysts.map((x) => `<option value="${esc(x.id)}">${esc(x.name)}</option>`).join('');
  const ownerOptions = [...s.analysts.map((x) => ({ id: x.id, name: x.name })), ...s.ownerIds.map((id) => ({ id, name: id }))].map((x) => `<option value="${esc(x.id)}">${esc(x.name)}</option>`).join('');
  return `<section class="m03-console-extra"><h3>Shift Operations</h3><p>Prioritize the live queue, assign work, and record the handoff for the incoming shift.</p>
    <form data-m11-operation="priority"><label>Priority order (highest first)<input name="order" required placeholder="${esc(s.queue.slice(1, 4).map((item) => item.id).join(', '))}"></label><button>Save order</button></form>
    <form data-m11-operation="disposition"><h4>Alert disposition</h4><label>Queue item<select name="itemId">${dispositionItemOptions}</select></label><label>Disposition<select name="disposition">${dispositionOptions}</select></label><label>Evidence and reasoning<textarea name="reason" required minlength="10" maxlength="1000"></textarea></label><button>Record disposition</button>${recordedDispositions.length ? `<ul class="m11-recorded-dispositions" aria-label="Dispositions you have recorded">${recordedDispositions.map(([id, d]) => `<li><strong>${esc(id)}</strong> · ${esc(SocM11AssessmentState.DISPOSITION_LABELS[d.disposition] || d.disposition)}: ${esc(d.reason)}</li>`).join('')}</ul>` : ''}</form>
    <form data-m11-operation="assign"><label>Queue item<select name="itemId">${itemOptions}</select></label><label>Assign to<select name="analystId">${analystOptions}</select></label><button>Assign</button></form>
    <form data-m11-operation="escalate"><label>Queue item<select name="itemId">${itemOptions}</select></label><label>Route<select name="route">${s.escalationRoutes.map((r) => `<option value="${esc(r.id)}">${esc(r.label)}</option>`).join('')}</select></label><label>Reason<textarea name="reason" required minlength="10"></textarea></label><button>Escalate</button></form>
    <form data-m11-operation="metrics"><label>Metric interpretation<textarea name="text" required minlength="40"></textarea></label><button>Record interpretation</button></form>
    <form data-m11-operation="noise"><label>Rule<select name="ruleId">${s.rules.map((r) => `<option value="${esc(r.id)}">${esc(r.id)} · ${esc(r.name)}</option>`).join('')}</select></label><label>Rationale<textarea name="rationale" required minlength="10"></textarea></label><label>Improvement<textarea name="improvement" required minlength="20"></textarea></label><button>Flag rule</button></form>
    <form data-m11-operation="handoff"><label>Summary<textarea name="summary" required minlength="40"></textarea></label><label>Open items (comma separated IDs)<input name="openItems" required placeholder="${esc(s.queue.filter((item) => item.status !== 'closed').slice(0, 4).map((item) => item.id).join(', '))}"></label><label>Risks<textarea name="risks" required></textarea></label><label>Next actions<textarea name="nextActions" required></textarea></label><button>Save handoff</button></form>
    <form data-m11-operation="followup"><label>Title<input name="title" required minlength="5"></label><label>Kind<select name="kind"><option value="follow_up">Follow up</option><option value="lesson">Lesson learned</option><option value="detection">Detection improvement</option></select></label><label>Owner<select name="ownerId">${ownerOptions}</select></label><label>Due date<input name="dueDate" type="date" min="${esc(s.start.slice(0, 10))}" max="${esc(fixture.expectedTruth?.dueBy || s.end.slice(0, 10))}" required></label><label>Evidence<select name="evidenceId"><option value="">None</option>${s.incident.recoveryEvidence.map((e) => `<option value="${esc(e.id)}">${esc(e.id)}</option>`).join('')}</select></label><button>Add action</button></form>
    <h4>Shift metrics · ${esc(metrics.at)}</h4><div class="m03e-table-wrap"><table class="m03e-table"><thead><tr><th>Measure</th><th>Value</th><th>Interpretation boundary</th></tr></thead><tbody>
      <tr><td>Alert volume</td><td>${esc(metrics.alertVolume)}</td><td>One fixed synthetic shift</td></tr>
      <tr><td>Mean time to acknowledge</td><td>${esc(metrics.mttaMinutes)} min</td><td>Dispositioned/acknowledged items only</td></tr>
      <tr><td>Mean time to contain</td><td>${esc(metrics.mttrMinutes)} min</td><td>Recorded containment timestamps only</td></tr>
      <tr><td>Open backlog</td><td>${esc(metrics.backlog)}</td><td>Closed records excluded</td></tr>
      <tr><td>Unassigned open work</td><td>${esc(metrics.unassigned)}</td><td>Assignment updates reflect in workload below</td></tr></tbody></table></div>
    <h4>SLA and queue</h4><div class="m03e-table-wrap"><table class="m03e-table"><thead><tr><th>Item</th><th>Priority / impact</th><th>Assignee</th><th>Elapsed / SLA</th><th>Status</th></tr></thead><tbody>${metrics.queue.map((item) => `<tr><td>${esc(item.id)} · ${esc(item.title)}</td><td>${esc(item.severity)} / ${esc(item.businessImpact)}</td><td>${esc(item.assigneeId || 'Unassigned')}</td><td>${esc(item.ageMinutes)} / ${esc(item.slaMinutes)} min</td><td>${esc(item.sla)}</td></tr>`).join('')}</tbody></table></div>
    <h4>Rule noise and analyst workload</h4><div class="m03e-table-wrap"><table class="m03e-table"><thead><tr><th>Rule</th><th>Alerts</th><th>Dispositioned</th><th>Non-true-positive rate</th></tr></thead><tbody>${metrics.ruleNoise.map((item) => `<tr><td>${esc(item.ruleId)} · ${esc(item.name)}</td><td>${esc(item.alerts)}</td><td>${esc(item.dispositioned)}</td><td>${item.nonTruePositiveRate === null ? 'Not enough dispositions' : `${esc(Math.round(item.nonTruePositiveRate * 100))}%`}</td></tr>`).join('')}</tbody></table></div>
    <ul>${metrics.workload.map((item) => `<li>${esc(item.name)}: ${esc(item.openItems)}/${esc(item.capacity)} open${item.overCapacity ? ' · over capacity' : ''}</li>`).join('')}</ul>
    <p>${metrics.caveats.map(esc).join(' ')}</p><p role="status">${state.actionHistory.length} operational actions saved.</p></section>`;
}

function moduleElevenReportingHtml(fixture = SocM11AssessmentData, state = moduleElevenOpsState) {
  const s = fixture.scenario;
  const fieldNames = [['summary','Summary'],['confirmedScope','Confirmed scope'],['unknowns','Unknowns'],['businessImpact','Business impact'],['containmentStatus','Containment status'],['recoveryStatus','Recovery status'],['residualRisk','Residual risk']];
  return `<section class="m03-console-extra"><h3>Reporting and Closure</h3><p>Write a bounded report for each audience. Include recovery limits and named follow-up owners before deciding whether the incident can close.</p>
    ${['technical','executive','escalation','closure'].map((kind) => `<form data-m11-report="${kind}"><h4>${kind[0].toUpperCase()+kind.slice(1)} report</h4>${fieldNames.map(([name,label]) => `<label>${label}<textarea name="${name}" ${name === 'summary' ? 'required minlength="20"' : ''}>${esc(state.reports?.[kind]?.[name] || '')}</textarea></label>`).join('')}<button>Save ${kind} report</button></form>`).join('')}
    <form data-m11-operation="closure"><label>Decision<select name="decision"><option value="retain">Retain open</option><option value="close">Close</option></select></label><label>Rationale<textarea name="rationale" required minlength="30"></textarea></label><label>Recovery evidence<input name="evidenceIds" placeholder="${esc(s.incident.recoveryEvidence.slice(-2).map((e) => e.id).join(', '))}"></label><button>Record closure decision</button></form>
    <p role="status">${state.actionHistory.length} actions saved. Assessment scoring occurs when the ticket is submitted.</p></section>`;
}

let moduleElevenOpsState = null;
let moduleElevenGuidedOpsState = null;
let moduleElevenGuidedState = null;
let moduleElevenConsole = null;
let moduleElevenGuidedConsole = null;
function moduleElevenMountConsole() {
  const save = () => { moduleElevenMetricsState.console ||= {}; moduleElevenMetricsState.console.m11 = m03eState('m11'); moduleElevenSaveMetrics(); };
  const data = moduleElevenConsoleData();
  const fx = moduleElevenToolFixtures(data); const root = () => moduleElevenMetricsState;
  const packs = [
    { id: 'm04', ctx: { fixture: fx.m04, assessment: () => { moduleElevenMetricsState.tools ||= {}; if (!moduleElevenMetricsState.tools.m04) moduleElevenMetricsState.tools.m04 = SocM04AssessmentState.normalize({}, fx.m04).assessment; return moduleElevenMetricsState.tools.m04; }, console: () => m03eState('m11'), save, rerender: () => m03eRender('m11') } },
    { id: 'm05', ctx: { fixture: fx.m05, ...SocConsoleTools.embedded(root, 'm05', SocM05AssessmentState.normalize, fx.m05, save) } },
    { id: 'm06', ctx: { fixture: fx.m06, ...SocConsoleTools.embedded(root, 'm06', SocM06AssessmentState.normalize, fx.m06, save) } },
    { id: 'm07', ctx: { fixture: fx.m07, ui: {}, ...SocConsoleTools.embeddedBox(root, 'm07', SocM07AssessmentState.normalize, fx.m07, save) } },
    { id: 'm08', ctx: { fixture: fx.m08, ui: {}, ...SocConsoleTools.embeddedBox(root, 'm08', SocM08AssessmentState.normalize, fx.m08, save) } },
    { id: 'm09', ctx: { fixture: fx.m09, evidence: fx.m09.scenario.evidence, routes: SocM11AssessmentData.scenario.escalationRoutes.map((route) => ({ id: route.id, text: route.label })), ...SocConsoleTools.embedded(root, 'm09', SocM09AssessmentState.normalize, fx.m09, save) } },
    { id: 'm10', ctx: { fixture: fx.m10, console: () => m03eState('m11'), load: () => SocM10AssessmentState.normalize(moduleElevenMetricsState.tools?.m10 || {}, fx.m10), store: (next) => { moduleElevenMetricsState.tools ||= {}; moduleElevenMetricsState.tools.m10 = SocM10AssessmentState.normalize(next, fx.m10); save(); } } },
  ];
  moduleElevenConsole = SocConsoleTools.mount('m11', { data, stateRoot: () => moduleElevenMetricsState, save, packs,
    title: 'SOC OPERATIONS & REPORTING', ariaLabel: 'Module 11 SOC operations and reporting console',
    extraTabs: [['operations', 'Operations'], ['reporting', 'Reporting']],
    views: { operations: moduleElevenOpsHtml, reporting: moduleElevenReportingHtml },
    // The shift assessment has no ticket of its own; it is submitted below the console.
    caseView: () => `<p class="m03e-muted">${esc(data.caseId)} · Record the shift in the Operations and Reporting tabs, then use <strong>Submit shift assessment</strong> below the console.</p>`,
  });
}

function moduleElevenMountGuidedConsole() {
  const save = () => { moduleElevenGuidedState.console ||= {}; moduleElevenGuidedState.console['m11-guided'] = m03eState('m11-guided'); moduleElevenGuidedSave(); };
  const data = moduleElevenConsoleData(MODULE_ELEVEN_GUIDED_FIXTURE);
  const fx = moduleElevenToolFixtures(data, MODULE_ELEVEN_GUIDED_FIXTURE);
  const root = () => moduleElevenGuidedState;
  const packs = [
    { id: 'm04', ctx: { fixture: fx.m04, assessment: () => { moduleElevenGuidedState.tools ||= {}; if (!moduleElevenGuidedState.tools.m04) moduleElevenGuidedState.tools.m04 = SocM04AssessmentState.normalize({}, fx.m04).assessment; return moduleElevenGuidedState.tools.m04; }, console: () => m03eState('m11-guided'), save, rerender: () => m03eRender('m11-guided') } },
    { id: 'm05', ctx: { fixture: fx.m05, ...SocConsoleTools.embedded(root, 'm05', SocM05AssessmentState.normalize, fx.m05, save) } },
    { id: 'm06', ctx: { fixture: fx.m06, ...SocConsoleTools.embedded(root, 'm06', SocM06AssessmentState.normalize, fx.m06, save) } },
    { id: 'm07', ctx: { fixture: fx.m07, ui: {}, ...SocConsoleTools.embeddedBox(root, 'm07', SocM07AssessmentState.normalize, fx.m07, save) } },
    { id: 'm08', ctx: { fixture: fx.m08, ui: {}, ...SocConsoleTools.embeddedBox(root, 'm08', SocM08AssessmentState.normalize, fx.m08, save) } },
    { id: 'm09', ctx: { fixture: fx.m09, evidence: fx.m09.scenario.evidence, routes: MODULE_ELEVEN_GUIDED_FIXTURE.scenario.escalationRoutes.map((route) => ({ id: route.id, text: route.label })), ...SocConsoleTools.embedded(root, 'm09', SocM09AssessmentState.normalize, fx.m09, save) } },
    { id: 'm10', ctx: { fixture: fx.m10, console: () => m03eState('m11-guided'), load: () => SocM10AssessmentState.normalize(moduleElevenGuidedState.tools?.m10 || {}, fx.m10), store: (next) => { moduleElevenGuidedState.tools ||= {}; moduleElevenGuidedState.tools.m10 = SocM10AssessmentState.normalize(next, fx.m10); save(); } } },
  ];
  moduleElevenGuidedConsole = SocConsoleTools.mount('m11-guided', { data, stateRoot: root, save, packs,
    title: 'SOC OPERATIONS & REPORTING · PRACTICE', ariaLabel: 'Module 11 guided SOC operations and reporting console', idPrefix: 'guided-m11',
    extraTabs: [['operations', 'Operations'], ['reporting', 'Reporting']],
    views: { operations: () => moduleElevenOpsHtml(MODULE_ELEVEN_GUIDED_FIXTURE, moduleElevenGuidedOpsState), reporting: () => moduleElevenReportingHtml(MODULE_ELEVEN_GUIDED_FIXTURE, moduleElevenGuidedOpsState) },
    caseView: () => moduleElevenGuidedCaseTicket(),
  });
}

function moduleElevenWireConsole(root = document.getElementById('m03e-console-m11'), fixture = SocM11AssessmentData,
  getState = () => moduleElevenOpsState, setState = (next) => { moduleElevenOpsState = next; },
  saveState = (state) => SocM11AssessmentState.save(moduleElevenUser, state, SocM11AssessmentData), consoleMount = moduleElevenConsole) {
  if (!root) return;
  root.addEventListener('submit', (event) => {
    const form = event.target.closest('[data-m11-operation], [data-m11-report]'); if (!form) return;
    event.preventDefault(); const d = Object.fromEntries(new FormData(form)); const at = fixture.scenario.fixedAt;
    let state = getState();
    try {
      if (form.dataset.m11Report) state = SocM11AssessmentState.report(state, fixture, form.dataset.m11Report, d, at);
      else switch (form.dataset.m11Operation) {
        case 'priority': state = SocM11AssessmentState.setPriority(state, fixture, d.order.split(',').map((x) => x.trim()).filter(Boolean), at); break;
        case 'disposition': state = SocM11AssessmentState.recordDisposition(state, fixture, d.itemId, d.disposition, d.reason, at); break;
        case 'assign': state = SocM11AssessmentState.assign(state, fixture, d.itemId, d.analystId, at); break;
        case 'escalate': state = SocM11AssessmentState.escalate(state, fixture, d.itemId, d.route, d.reason, at); break;
        case 'metrics': state = SocM11AssessmentState.recordMetricInterpretation(state, fixture, d.text, at); break;
        case 'noise': state = SocM11AssessmentState.flagNoisyRule(state, fixture, d.ruleId, d.rationale, d.improvement, at); break;
        case 'handoff': state = SocM11AssessmentState.handoff(state, fixture, { summary: d.summary, openItems: d.openItems.split(',').map((x) => x.trim()).filter(Boolean), risks: d.risks.split('\n').map((x) => x.trim()).filter(Boolean), nextActions: d.nextActions.split('\n').map((x) => x.trim()).filter(Boolean) }, at); break;
        case 'followup': state = SocM11AssessmentState.improvementAction(state, fixture, d, at); break;
        case 'closure': state = SocM11AssessmentState.closureDecision(state, fixture, { ...d, evidenceIds: (d.evidenceIds || '').split(',').map((x) => x.trim()).filter(Boolean) }, at); break;
      }
      setState(state); saveState(state); m03eRender(fixture === SocM11AssessmentData ? 'm11' : 'm11-guided');
      if (fixture === MODULE_ELEVEN_GUIDED_FIXTURE) moduleElevenUpdateGuidedProgress();
    } catch (error) { const status = form.parentElement.querySelector('[role="status"]'); if (status) status.textContent = error.message; }
  });
  // A native constraint failure (e.g. a due date outside the case window) cancels
  // submit, so say why in the form's status line instead of failing silently (U38).
  root.addEventListener('invalid', (event) => {
    const field = event.target; const form = field.closest?.('[data-m11-operation]'); if (!form) return;
    const status = form.parentElement.querySelector('[role="status"]');
    if (status) status.textContent = field.name === 'dueDate' && field.min && field.max
      ? `Due date must be between ${field.min} and ${field.max}.` : (field.validationMessage || 'Complete the highlighted field.');
  }, true);
  consoleMount?.wire(root);
}

function viewModuleEleven(user, program) {
  moduleElevenLoad(user);
  moduleElevenOpsState = SocM11AssessmentState.load(user, SocM11AssessmentData);
  moduleElevenMetricsState.console = { ...(moduleElevenMetricsState.console || {}), m11: moduleElevenMetricsState.console?.m11 || {} };
  moduleElevenMountConsole();
  moduleElevenGuidedState.console = { ...(moduleElevenGuidedState.console || {}), 'm11-guided': moduleElevenGuidedState.console?.['m11-guided'] || {} };
  moduleElevenMountGuidedConsole();
  const module = program.modules['soc-11'];
  const sections = moduleElevenGetSections();
  const lectureOpen = moduleElevenReviewMode || !sections[0].isComplete || moduleElevenMetricsState.learnItStep < LearnItDecks['soc-11'].length;
  const guidedLabOpen = moduleElevenReviewMode || !sections[1].isComplete;
  const assessmentLabOpen = moduleElevenReviewMode || !sections[2].isComplete;
  const reviewOpen = moduleElevenReviewMode;
  const quickNavItems = moduleElevenGetQuickNavItems();

  const html = `<div class="m11-shell">${moduleTopbar(user, program)}<div class="mquick-nav-layout">${moduleProgressShell(sections, { moduleKey: 'm11', reviewMode: moduleElevenReviewMode })}<main class="m11-main mf-frame">
<section class="m11-hero mf-hero" aria-labelledby="m11-title"><div><p class="m11-kicker mf-kicker">Module 11 · ${formatHandsOnDuration(module.durationMinutes)} · Week 6</p><h1 id="m11-title">${esc(module.title)}</h1><p class="mf-lede">Turn operating signals and technical evidence into decisions that analysts, incident owners, and leaders can act on.</p></div><dl class="mf-stats" aria-label="Saved lab progress"><div><dt>Guided Lab</dt><dd>${sections[1].isComplete ? 'Complete' : 'Not started'}</dd></div><div><dt>Assessment Lab</dt><dd>${moduleElevenCaseRedoRequested() ? 'Returned for redo' : sections[2].isComplete ? 'Complete' : moduleElevenReportState?.submitted ? 'In review' : 'Not started'}</dd></div></dl></section>
<details class="m11-section-collapsible mf-section" id="m11-lecture-section" ${lectureOpen ? 'open' : ''}><summary><div class="mf-section-heading"><span class="m11-section-badge mf-section-badge">1</span><div><p class="m11-kicker mf-kicker">Learn It</p><h2>Learn It</h2></div><span class="mf-section-toggle" aria-hidden="true"><i class="ri-arrow-down-s-line"></i></span></div></summary><div class="m11-section-body mf-section-body" id="m11-lecture">
  ${moduleElevenLearnItHtml()}
  ${moduleElevenFormativePanel()}
  ${moduleElevenLessonReadings()}
  <details class="m11-deep-dive mf-deep-dive"><summary>Deep Dive · operating guide and reference notes</summary>
  <section class="m11-practice-note"><i class="ri-compass-3-line" aria-hidden="true"></i><div><p class="m11-kicker">Independent practice</p><h2>Read the objective and dataset, then choose your own working order.</h2><p>No prescribed sequence or pre-submission hints are provided. Scoring feedback and a reference model appear after you submit.</p></div></section>
  ${moduleElevenScenarioLoops()}
  ${moduleElevenVideoScript()}
  </details>
</div></details>
<details class="m11-section-collapsible mf-section mf-lab-section" id="m11-guided-lab-section" ${guidedLabOpen ? 'open' : ''}><summary><div class="mf-section-heading"><span class="m11-section-badge mf-section-badge">2</span><div><p class="m11-kicker mf-kicker">Practice It · Guided Lab</p><h2>Guided Lab</h2></div><span class="mf-section-toggle" aria-hidden="true"><i class="ri-arrow-down-s-line"></i></span></div></summary><div class="m11-section-body mf-section-body" id="m11-guided-lab">
  <div class="m11-boundary"><i class="ri-shield-check-line" aria-hidden="true"></i><p><strong>Practice shift:</strong> Queue, reporting, tool, and case state are saved separately from the scored Assessment Lab.</p></div>
  <div id="m11-guided-lab-dynamic">${moduleElevenGuidedLabPanel()}</div>
</div></details>
<details class="m11-section-collapsible mf-section" id="m11-assessment-lab-section" ${assessmentLabOpen ? 'open' : ''}><summary><div class="mf-section-heading"><span class="m11-section-badge mf-section-badge">3</span><div><p class="m11-kicker mf-kicker">Prove It · Assessment Lab</p><h2>Assessment Lab</h2></div><span class="mf-section-toggle" aria-hidden="true"><i class="ri-arrow-down-s-line"></i></span></div></summary><div class="m11-section-body mf-section-body" id="m11-assessment-lab">
  <div id="m11-assessment-lab-dynamic">${moduleElevenAssessmentLabPanel()}<div class="m03e-console-host" id="m03e-console-m11">${moduleThreeConsoleHtml('m11')}</div></div>
</div></details>
<div id="m11-additional-labs-dynamic">${moduleElevenAdditionalLabs()}</div>
<details class="m11-section-collapsible mf-section" id="m11-review-section" ${reviewOpen ? 'open' : ''}><summary><div class="mf-section-heading"><span class="m11-section-badge mf-section-badge">4</span><div><p class="m11-kicker mf-kicker">Concept recap</p><h2>Module Review</h2></div><span class="mf-section-toggle" aria-hidden="true"><i class="ri-arrow-down-s-line"></i></span></div></summary><div class="m11-section-body mf-section-body" id="m11-review">
  ${moduleElevenReview()}
</div></details>
<details class="m11-section-collapsible mf-section mf-section-supplemental" id="m11-sources-section" ${moduleElevenReviewMode ? 'open' : ''}><summary><div class="mf-section-heading"><span class="m11-section-badge mf-section-badge"><i class="ri-book-open-line" aria-hidden="true"></i></span><div><p class="m11-kicker mf-kicker">Reference — not a graded step</p><h2>Sources &amp; Further Reading</h2></div><span class="mf-section-toggle" aria-hidden="true"><i class="ri-arrow-down-s-line"></i></span></div></summary><div class="m11-section-body mf-section-body">
  ${moduleSourcesBlock(MODULE_ELEVEN_SOURCES_LIST)}
</div></details>
</main></div></div>`;
  return html;
}

function wireModuleElevenGuidedLab() {
  const root = document.getElementById('m11-guided-lab-dynamic');
  if (!root || !moduleElevenGuidedState) return;
  const consoleRoot = document.getElementById('m03e-console-m11-guided');
  moduleElevenWireConsole(consoleRoot, MODULE_ELEVEN_GUIDED_FIXTURE, () => moduleElevenGuidedOpsState,
    (next) => { moduleElevenGuidedOpsState = next; },
    (next) => { moduleElevenGuidedOpsState = SocM11AssessmentState.save(moduleElevenUser, next, MODULE_ELEVEN_GUIDED_FIXTURE); moduleElevenGuidedSave(); },
    moduleElevenGuidedConsole);
  moduleElevenPositionGuidedGuide(root);
  root.addEventListener('change', (event) => {
    const field = event.target.closest('[id$="m11-guided-case-form"] [name]');
    if (!field) return;
    if (field.name.startsWith('finding:')) moduleElevenGuidedState.caseRecord.findings[field.name.slice(8)] = field.value;
    else moduleElevenGuidedState.caseRecord[field.name] = field.value;
    moduleElevenGuidedState.completed = moduleElevenGuidedComplete();
    moduleElevenGuidedSave();
    moduleElevenUpdateGuidedProgress();
  });
  root.addEventListener('click', (event) => {
    if (event.target.closest('[data-m11-guided-restart]')) { event.preventDefault(); moduleElevenGuidedRestart(); return; }
    if (event.target.closest('[data-m11-guided-submit-case]')) { event.preventDefault(); moduleElevenGuidedSubmit(); return; }
    if (event.target.closest('[data-m11-guided-guide-next]')) { moduleElevenGuidedState.guideStep = ((moduleElevenGuidedState.guideStep || 0) + 1) % moduleElevenGuidedSteps().length; moduleElevenGuidedSave(); const tab = moduleElevenGuidedSteps()[moduleElevenGuidedState.guideStep].tab; document.querySelector(`[data-m03e-tab="m11-guided:${tab}"]`)?.click(); moduleElevenRenderGuided(); return; }
    if (event.target.closest('[data-m11-guided-guide-collapse]')) { moduleElevenGuidedState.guideDocked = !moduleElevenGuidedState.guideDocked; moduleElevenGuidedSave(); moduleElevenRenderGuided(); return; }
    if (event.target.closest('[data-m11-guided-save-case]')) {
      event.preventDefault();
      moduleElevenGuidedState.caseRecord.actionHistory.push({ action: 'Ticket updated', at: new Date().toISOString() });
      moduleElevenGuidedState.completed = moduleElevenGuidedComplete();
      moduleElevenGuidedSave();
      m03eRender('m11-guided');
      moduleElevenUpdateGuidedProgress();
    }
  });
}

function moduleElevenFinalizeCase(root) {
  if (moduleElevenReportState.submitted && !moduleElevenCaseRedoRequested()) return;
  const scored = SocM11AssessmentScorer.score(moduleElevenOpsState, SocM11AssessmentData);
  moduleElevenReportState.showMissing = false;
  moduleElevenReportState.submitted = true;
  moduleElevenReportState.completed = true;
  moduleElevenReportState.attempts = (moduleElevenReportState.attempts || 0) + 1;
  moduleElevenReportState.lastSubmittedAt = new Date().toISOString();
  moduleElevenReportState.score = scored.score;
  moduleElevenReportState.assessmentScore = scored;
  moduleElevenReportState.breakdown = scored.criteria;
  moduleElevenReportState.actionHistory.push({ action: 'Submitted case for faculty review', at: moduleElevenReportState.lastSubmittedAt });
  if (!moduleElevenReportState.flags.includes(MODULE_ELEVEN_REPORT_FLAG)) moduleElevenReportState.flags.push(MODULE_ELEVEN_REPORT_FLAG);
  moduleElevenSaveReport();
  // Clear the returned state now so the panel shows the resubmission at once;
  // put it back only if the attempt fails to save.
  const openRedo = moduleElevenCaseRedoRequested() ? moduleElevenUser.openLabRedosByModuleKey['soc-11'] : null;
  if (openRedo) delete moduleElevenUser.openLabRedosByModuleKey['soc-11'];
  if (typeof recordProveItAttempt === 'function') {
    recordProveItAttempt(moduleElevenUser, MODULE_ELEVEN_REPORT_CATALOG_KEY, {
      state: 'complete',
      submittedAt: moduleElevenReportState.lastSubmittedAt,
      rubricVersion: 'soc-m11-prove-v2',
      score: scored.score,
      result: {
        ...scored,
        kind: 'soc-prove',
        work: JSON.parse(JSON.stringify(moduleElevenOpsState)),
        action_history: moduleElevenOpsState.actionHistory,
      },
    }, () => {
      if (openRedo) moduleElevenUser.openLabRedosByModuleKey['soc-11'] = openRedo;
      moduleElevenReopenUnsavedReport();
      root.innerHTML = moduleElevenAssessmentLabPanel();
    });
  }
  if (typeof markModuleLabComplete === 'function') markModuleLabComplete(moduleElevenUser, 'soc-analyst', 'soc-11', MODULE_ELEVEN_REPORT_CATALOG_KEY);
  root.innerHTML = moduleElevenAssessmentLabPanel();
}

function wireModuleElevenAssessmentLab() {
  const root = document.getElementById('m11-assessment-lab-dynamic');
  if (!root || !moduleElevenReportState) return;
  root.addEventListener('click', (event) => {
    if (event.target.closest('[data-m11-submit-score]')) { moduleElevenFinalizeCase(root); return; }

  });

}

function wireModuleEleven() {
  wireModuleElevenFormative();
  moduleElevenWireLearnIt();
  moduleElevenWireConsole();
  wireModuleElevenOptionalLabs();
  // Wire review toggle
  const reviewToggle = document.querySelector('[data-mnav-review-toggle]');
  if (reviewToggle) {
    reviewToggle.addEventListener('click', () => {
      moduleElevenReviewMode = !moduleElevenReviewMode;
      reviewToggle.setAttribute('aria-pressed', String(moduleElevenReviewMode));
      const icon = reviewToggle.querySelector('i');
      if (icon) icon.className = moduleElevenReviewMode ? 'ri-eye-line' : 'ri-eye-off-line';
      const sections = document.querySelectorAll('.m11-section-collapsible');
      sections.forEach((section) => {
        section.open = moduleElevenReviewMode;
      });
    });
  }

  // Wire quiz
  wireModuleElevenQuiz();

  // Wire labs
  wireModuleElevenGuidedLab();
  wireModuleElevenAssessmentLab();
  // Imported additional labs are practice only and do not gate module progress.
}

registerModuleLab({ program: 'soc-analyst', moduleNumber: 11, moduleKey: 'soc-11', view: viewModuleEleven, wire: wireModuleEleven, sections: moduleElevenGetSections });
