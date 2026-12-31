/* Module 07 — semi-independent network and email investigation.
 * All messages, domains, addresses, identities, and telemetry are fictional.
 */

const MODULE_SEVEN_LAB_ID = 'm07-network-email-investigation-v1';
const MODULE_SEVEN_FLAG = 'M07-PHISH-NETWORK-CORRELATED';
const MODULE_SEVEN_CATALOG_LAB_KEYS = ['lab-email-triage', 'lab-network-investigation', 'lab-network-email-independent'];
/* Labs the Assessment Lab submit action gates on: both assessment labs plus
 * the required "additional" FTP log-analysis lab, so module completion
 * (this module's own completion action) requires every Guided, Assessment,
 * and additional/required lab to be individually marked complete first. */
const MODULE_SEVEN_COMPLETION_LAB_IDS = ['assessment-1', 'assessment-2', 'additional-ftp-log-analysis'];
// Recorded across all three MODULE_SEVEN_CATALOG_LAB_KEYS; review status is
// tracked against the last (this module's own independent-assessment key).
const MODULE_SEVEN_PRIMARY_CATALOG_KEY = MODULE_SEVEN_CATALOG_LAB_KEYS[MODULE_SEVEN_CATALOG_LAB_KEYS.length - 1];

// Prove It case — the QR-invoice phishing chain in soc-m07-assessment-data.js:
// a spoofed invoice (DMARC fail) delivered to acct-63 and blocked for acct-82;
// acct-63 opened it and clicked, then ws-517 resolved invoice-qr.example
// (203.0.113.88) and opened a TLS session to it. Endpoint execution and
// credential compromise are NOT established (expectedTruth.unconfirmed).
// (The imported GRE-tunnel / web-shell / FTP labs are separate catalog labs.)
const MODULE_SEVEN_CASE_ID = 'CASE-070731';
const MODULE_SEVEN_INCIDENT_ID = 'INC-071042';
// The ticket's entities are the M07 assessment case's own recipients and devices.
const MODULE_SEVEN_ENTITY_ROSTER = {
  users: [
    { id: 'acct-63', tier: 'principal' },
    { id: 'acct-82', tier: 'pivot' },
    { id: 'acct-17', tier: 'noise' },
  ],
  devices: [
    { id: 'ws-517', tier: 'principal' },
    { id: 'ws-204', tier: 'noise' },
  ],
};
// Entity identity contract: Module 07 hosts are lower-case. State saved before
// that change can hold the old upper-case ids (ticket Affected Device, embedded
// endpoint/hunt tool records); rewrite exact matches so they still resolve.
const MODULE_SEVEN_LEGACY_HOSTS = { 'WS-517': 'ws-517', 'WS-204': 'ws-204', 'WS-733': 'ws-733', 'WS-208': 'ws-208' };
function moduleSevenMigrateLegacyHosts(value) {
  if (typeof value === 'string') return Object.prototype.hasOwnProperty.call(MODULE_SEVEN_LEGACY_HOSTS, value) ? MODULE_SEVEN_LEGACY_HOSTS[value] : value;
  if (Array.isArray(value)) return value.map(moduleSevenMigrateLegacyHosts);
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, moduleSevenMigrateLegacyHosts(item)]));
  return value;
}
// Route fit for the QR-invoice case (never shown to the student; the ticket
// only shows each option's text). The open questions are whether anything ran
// on ws-517 after the click and whether acct-63 entered credentials, so the
// follow-up investigation belongs to Tier 2 SOC; Identity Response can act on
// the account as a precaution but cannot settle the endpoint question.
const MODULE_SEVEN_DEPARTMENT_OPTIONS = [
  { id: 'tier2-soc-net', text: 'Tier 2 SOC — Network Intrusion', fit: 100, note: 'Tier 2 SOC owns the follow-up: checking ws-517 for anything that ran after the click and acct-63 for credentials entered at the link domain.' },
  { id: 'app-sec', text: 'Application Security', fit: 20, note: 'No company application is involved: the link points to an outside site.', bounce: 'Returned — no company application is involved in this phishing case. Route it to Tier 2 SOC — Network Intrusion, who can check ws-517 and acct-63.' },
  { id: 'identity-response', text: 'Identity Response', fit: 60, note: 'Identity Response can reset acct-63 as a precaution, but stolen credentials are not established yet and nobody would check ws-517 for what ran after the click.' },
  { id: 'helpdesk', text: 'Help Desk', fit: 10, note: 'Help Desk is not equipped to investigate a clicked phishing link and a possible compromise.', bounce: 'Returned — a clicked phishing link followed by a connection to the phishing site needs Tier 2 SOC — Network Intrusion, not Help Desk.' },
];
// Answer key — kept in module data, never shown live in Prove It. High, not
// Critical: the click and the connection to the phishing site are confirmed,
// but no execution or credential theft is. Critical (over-rated) and Medium
// (under-rated) are partly right; Low is wrong.
const MODULE_SEVEN_ANSWER_KEY = { severity: 'high', severityPartial: ['critical', 'medium'], disposition: 'true-positive', escalateTo: 'tier2-soc-net' };

const MODULE_SEVEN_QUIZ_BANKS = [
  {
    conceptId: 'email-authentication',
    conceptTitle: 'Email authentication and identity alignment',
    questions: [
      {
        id: 'm07-q-auth-1',
        prompt: 'A message shows From: support@company.example, but its Return-Path is bounce@companyy-support.example. The header says SPF passed. What did that SPF pass actually check?',
        options: [
          { id: 'a', text: 'That companyy-support.example allows the server that sent it.' },
          { id: 'b', text: 'That support@company.example really wrote and sent the message.' },
          { id: 'c', text: 'That the message body was not changed after it was sent.' },
          { id: 'd', text: 'That the visible From domain matches the Return-Path domain.' },
        ],
        correctId: 'a',
        feedbackCorrect: 'Right. SPF checks the envelope sender (Return-Path) domain, here the lookalike companyy-support.example. It says nothing about the visible From address.',
        feedbackIncorrect: 'SPF checks the domain of the envelope sender, which is the Return-Path, not the From address the reader sees. Checking for changes is DKIM; comparing with the From is DMARC alignment.',
      },
      {
        id: 'm07-q-auth-2',
        prompt: 'SPF passes for mailer.example, DKIM is validly signed by mailer.example, and the visible From is billing@company.example. DMARC fails. Why?',
        options: [
          { id: 'a', text: 'Both checks passed, so the DMARC result must be a system error.' },
          { id: 'b', text: 'DMARC only looks at whether a DKIM signature exists at all.' },
          { id: 'c', text: 'Neither passing check was for the domain in the visible From.' },
          { id: 'd', text: 'DMARC always fails for mail sent from outside the organization.' },
        ],
        correctId: 'c',
        feedbackCorrect: 'Correct. DMARC needs SPF or DKIM to pass for a domain that aligns with the visible From. Both passed for mailer.example, not company.example, so nothing aligned.',
        feedbackIncorrect: 'DMARC asks whether a passing SPF or DKIM result belongs to the same domain the reader sees in From. Compare the domains: mailer.example versus company.example.',
      },
      {
        id: 'm07-q-auth-3',
        prompt: 'A message warns "Your mailbox closes in 2 hours" and asks the user to sign in through a link. SPF and DMARC both fail for the From domain. What is the best next step?',
        options: [
          { id: 'a', text: 'Treat the deadline as real and help the user sign in quickly.' },
          { id: 'b', text: 'Reply to the sender and ask them to confirm they sent it.' },
          { id: 'c', text: 'Close it as spam, since failed checks prove it is malicious.' },
          { id: 'd', text: 'Treat it as suspicious and check the sender, link, and delivery.' },
        ],
        correctId: 'd',
        feedbackCorrect: 'Correct. Urgency is meant to rush the reader, and failed checks are a warning. Slow down and gather the evidence before deciding.',
        feedbackIncorrect: 'Urgent wording is a pressure tactic, not a reason to act fast. Failed checks are a red flag, not proof on their own, and replying to the sender trusts the message you are testing.',
      },
      {
        id: 'm07-q-auth-4',
        prompt: 'A message from a long-time supplier passes SPF, DKIM, and DMARC for the supplier\'s real domain. It asks finance to change the supplier\'s bank details. What does the passing result tell you?',
        options: [
          { id: 'a', text: 'The supplier sent it, so finance can safely make the change.' },
          { id: 'b', text: 'It came from the supplier\'s domain; the request still needs checking.' },
          { id: 'c', text: 'Nothing, because authentication results are always faked.' },
          { id: 'd', text: 'Its link was scanned and approved by the supplier\'s server.' },
        ],
        correctId: 'b',
        feedbackCorrect: 'Correct. A pass shows the mail came through that domain. A supplier account can be taken over and still pass every check, so the request needs separate verification.',
        feedbackIncorrect: 'Authentication shows which domain the message came from, not whether the person or request is genuine. A taken-over account passes every check.',
      },
    ],
  },
  {
    conceptId: 'artifact-inspection',
    conceptTitle: 'Inspecting URLs and attachments safely',
    questions: [
      {
        id: 'm07-q-art-1',
        prompt: 'A button reads "Verify Account" and shows support.company.example. Your defanged copy of its target is hxxps[://]support-verify[.]net/login. What should your note say?',
        options: [
          { id: 'a', text: 'The link is safe because its visible text shows a company domain.' },
          { id: 'b', text: 'The link is malicious because the address has been defanged.' },
          { id: 'c', text: 'The real target is a different domain from the one it displays.' },
          { id: 'd', text: 'The link should be opened in a normal browser to confirm it.' },
        ],
        correctId: 'c',
        feedbackCorrect: 'Correct. The visible text is only a label; the target is support-verify.net. Defanging is just how you wrote it safely; it proves nothing by itself.',
        feedbackIncorrect: 'Compare the label with the real target. Defanging is a safety habit you applied, not evidence, and opening the link outside a sandbox is unsafe.',
      },
      {
        id: 'm07-q-art-2',
        prompt: 'In the approved sandbox, an HTML attachment looks up a domain and opens a TLS connection to an IP address. What can you write in the case?',
        options: [
          { id: 'a', text: 'The file is harmless, because it did not download another file.' },
          { id: 'b', text: 'The user opened this file on their own laptop and was compromised.' },
          { id: 'c', text: 'Sandbox results cannot be used as evidence in a case note.' },
          { id: 'd', text: 'When opened, the file tries to reach that external domain.' },
        ],
        correctId: 'd',
        feedbackCorrect: 'Correct. Record the behavior you observed. It shows what the file tries to do, not whether the user opened it on their own device.',
        feedbackIncorrect: 'Sandbox behavior is valid evidence of what the file does. It does not show what happened on the user\'s computer; that needs device or network records.',
      },
      {
        id: 'm07-q-art-3',
        prompt: 'An attachment\'s SHA-256 hash has no match in your threat intelligence sources. What does that tell you?',
        options: [
          { id: 'a', text: 'The file is safe, because known malware would have matched.' },
          { id: 'b', text: 'Only that this exact file has not been reported before.' },
          { id: 'c', text: 'The file is new malware, because unknown hashes are bad.' },
          { id: 'd', text: 'The hash was calculated wrongly and must be redone.' },
        ],
        correctId: 'b',
        feedbackCorrect: 'Correct. No match means "not seen before", nothing more. New or targeted files often have unknown hashes, so judge them by behavior and context.',
        feedbackIncorrect: 'A hash lookup only finds files already reported. No match proves neither safety nor danger.',
      },
      {
        id: 'm07-q-art-4',
        prompt: 'An attachment named Invoice.pdf turns out to contain HTML with script inside. What should you flag?',
        options: [
          { id: 'a', text: 'A file posing as a PDF, a common way to trick the reader.' },
          { id: 'b', text: 'Nothing, since PDF files normally contain HTML and script.' },
          { id: 'c', text: 'A damaged PDF that the user\'s reader will fail to open.' },
          { id: 'd', text: 'Proof that the sender\'s mail account has been taken over.' },
        ],
        correctId: 'a',
        feedbackCorrect: 'Correct. The name says PDF but the content is HTML with script: the file is pretending to be another type, a common phishing trick.',
        feedbackIncorrect: 'Compare the file name with its real content. A name that hides the true file type is a deliberate trick; it says nothing about the sender\'s account.',
      },
    ],
  },
  {
    conceptId: 'message-trace',
    conceptTitle: 'Using message trace to bound delivery scope',
    questions: [
      {
        id: 'm07-q-trace-1',
        prompt: 'Message trace shows one copy delivered to acct-15\'s inbox. The copy addressed to acct-27 was rejected at the gateway. Who was exposed?',
        options: [
          { id: 'a', text: 'Both, because the attacker addressed the message to both.' },
          { id: 'b', text: 'Only acct-15, because only that copy reached a mailbox.' },
          { id: 'c', text: 'Neither, because the gateway caught one of the copies.' },
          { id: 'd', text: 'Unknown, because trace cannot show delivery results.' },
        ],
        correctId: 'b',
        feedbackCorrect: 'Correct. Exposure follows delivery. acct-27\'s copy never arrived, so the gateway block protected that user.',
        feedbackIncorrect: 'Addressing a message is only an attempt. Look at each copy\'s delivery outcome: delivered means exposed, blocked means it never arrived.',
      },
      {
        id: 'm07-q-trace-2',
        prompt: 'A message reached 47 inboxes at 10:15. At 10:18 someone reports it as phishing. Which statement is accurate right now?',
        options: [
          { id: 'a', text: '47 users were exposed; whether any acted on it is not yet known.' },
          { id: 'b', text: '47 users are compromised, because the message reached them all.' },
          { id: 'c', text: 'No user is at risk, because the report came in three minutes.' },
          { id: 'd', text: 'Only the person who reported it needs to be investigated.' },
        ],
        correctId: 'a',
        feedbackCorrect: 'Correct. Delivery means exposure, not compromise. Whether anyone clicked needs other evidence.',
        feedbackIncorrect: 'Separate exposure (the message reached them) from interaction and compromise (what they did with it). A quick report does not undo delivery.',
      },
      {
        id: 'm07-q-trace-3',
        prompt: 'Trace confirms a malicious message was delivered to 200 mailboxes. You have no click, proxy, or sign-in data yet. What do you report as scope?',
        options: [
          { id: 'a', text: '200 users compromised, to be safe until shown otherwise.' },
          { id: 'b', text: 'Zero, because nobody has been shown to open the message.' },
          { id: 'c', text: 'About half of them, since that is a typical open rate.' },
          { id: 'd', text: '200 exposed by delivery; who opened or clicked is unknown.' },
        ],
        correctId: 'd',
        feedbackCorrect: 'Correct. Report the confirmed delivery count and say plainly that interaction is not yet known.',
        feedbackIncorrect: 'Trace confirms delivery, not interaction. Do not inflate scope to compromise, shrink it to zero, or guess a rate.',
      },
      {
        id: 'm07-q-trace-4',
        prompt: 'Trace shows 50 deliveries. One recipient\'s mailbox has a rule that may forward mail to a shared list of 200 addresses. How do you scope it?',
        options: [
          { id: 'a', text: 'Add all 250 addresses, since forwarding rules always run.' },
          { id: 'b', text: 'Count only the 50, since forwarded copies are not your concern.' },
          { id: 'c', text: 'Trace the forwarded copies to see which were delivered.' },
          { id: 'd', text: 'Delete the rule and close the case without more tracing.' },
        ],
        correctId: 'c',
        feedbackCorrect: 'Correct. Forwarded copies are their own records. Trace them instead of guessing how many were sent.',
        feedbackIncorrect: 'A forwarding rule may or may not have run. Check the forwarded copies with trace rather than assuming either answer.',
      },
    ],
  },
  {
    conceptId: 'cross-source-correlation',
    conceptTitle: 'Correlating DNS, TLS, and email artifacts by timing and destination',
    questions: [
      {
        id: 'm07-q-corr-1',
        prompt: 'acct-15 opens a message at 10:16. At 10:17 the same device looks up shipping-notice.example, and at 10:17:40 it opens a TLS session to the IP that lookup returned. What is the strongest supported claim?',
        options: [
          { id: 'a', text: 'The password was stolen, because the device reached the site.' },
          { id: 'b', text: 'The device likely followed the link; password theft is unproven.' },
          { id: 'c', text: 'The events are unrelated, because devices make many lookups.' },
          { id: 'd', text: 'The message was harmless, because the session was encrypted.' },
        ],
        correctId: 'b',
        feedbackCorrect: 'Correct. Same device, tight timing, matching destination, sensible order: a strong chain. It still shows only that the device reached the site.',
        feedbackIncorrect: 'Line up device, timing, destination, and order. Here they all agree, but network records cannot show what was typed on the page.',
      },
      {
        id: 'm07-q-corr-2',
        prompt: 'A message links to pay-portal.example. DNS on the user\'s device resolves it to 198.51.100.7, then a TLS session goes to 198.51.100.7 with SNI pay-portal.example. What does this chain show?',
        options: [
          { id: 'a', text: 'The device reached the destination named in the message.' },
          { id: 'b', text: 'The user typed a password into the page at that address.' },
          { id: 'c', text: 'The IP address alone proves who runs the website.' },
          { id: 'd', text: 'Nothing, because encrypted sessions cannot be linked.' },
        ],
        correctId: 'a',
        feedbackCorrect: 'Correct. Domain, DNS answer, and SNI agree, so the device reached that destination. What happened on the page is still unknown.',
        feedbackIncorrect: 'Encryption hides content, not destination. The matching domain, IP, and SNI link the session to the link; they do not show typing or ownership.',
      },
      {
        id: 'm07-q-corr-3',
        prompt: 'A message links to promo-site.example. DNS resolves it to 198.51.100.42, but the only TLS session afterward goes to 203.0.113.77, and no redirect is recorded. What is the best conclusion?',
        options: [
          { id: 'a', text: 'The session is part of the chain because the timing is close.' },
          { id: 'b', text: 'The mismatch proves the user never clicked the link.' },
          { id: 'c', text: 'Every connection from the device that hour came from it.' },
          { id: 'd', text: 'The session may be separate; the destinations do not match.' },
        ],
        correctId: 'd',
        feedbackCorrect: 'Correct. Timing alone is not enough. With different IPs and no redirect to explain it, treat the session as possibly unrelated.',
        feedbackIncorrect: 'A chain needs a matching destination, not just close timing. A mismatch weakens the link; it does not prove the opposite either.',
      },
      {
        id: 'm07-q-corr-4',
        prompt: 'A message containing a link written as a bare IP address, https://203.0.113.88/, is opened at 10:15. At 10:18 the same device opens TLS to 203.0.113.88. No DNS query is logged. What is accurate?',
        options: [
          { id: 'a', text: 'With no DNS record, the session cannot be tied to the message.' },
          { id: 'b', text: 'The missing record proves someone deleted the DNS logs.' },
          { id: 'c', text: 'The chain still fits; a bare IP link needs no DNS lookup.' },
          { id: 'd', text: 'The session never happened, since all connections use DNS.' },
        ],
        correctId: 'c',
        feedbackCorrect: 'Correct. A link to a bare IP address needs no lookup, and devices also cache answers. Device, timing, and destination still line up.',
        feedbackIncorrect: 'A missing DNS record does not break a chain by itself. Bare IP links need no lookup, and cached answers skip it too.',
      },
    ],
  },
  {
    conceptId: 'proportionate-scoping',
    conceptTitle: 'Proportionate investigation scoping and response',
    questions: [
      {
        id: 'm07-q-scope-1',
        prompt: 'A phishing message reached 500 inboxes. Click logs show one user, acct-27, clicked the link. What is the proportionate first response?',
        options: [
          { id: 'a', text: 'Disable all 500 accounts until each user is interviewed.' },
          { id: 'b', text: 'Take no action, since one click in 500 is a low rate.' },
          { id: 'c', text: 'Investigate acct-27 and its device; remove remaining copies.' },
          { id: 'd', text: 'Email all 500 users and ask whether they feel safe.' },
        ],
        correctId: 'c',
        feedbackCorrect: 'Correct. Act on the confirmed click, and remove the other copies so nobody else clicks. Mass disabling would disrupt the business without evidence.',
        feedbackIncorrect: 'Match the action to the confirmed layer: one user interacted, 500 were exposed. Neither overreact nor ignore the click.',
      },
      {
        id: 'm07-q-scope-2',
        prompt: 'A message reached acct-40 on ws-140 and was opened. The identical copy to acct-41 was blocked at the gateway. What should the containment focus be?',
        options: [
          { id: 'a', text: 'acct-40 and ws-140; record the blocked copy in the case.' },
          { id: 'b', text: 'acct-41 only, since the attacker clearly targeted that user.' },
          { id: 'c', text: 'Both accounts, because both were targeted by the sender.' },
          { id: 'd', text: 'Neither; archive it, since one of the copies was blocked.' },
        ],
        correctId: 'a',
        feedbackCorrect: 'Correct. acct-40 was exposed and interacted; acct-41 never received it. Note the blocked copy as part of the campaign.',
        feedbackIncorrect: 'Focus on the account and device the evidence shows were reached. A blocked copy needs no account action, but it belongs in the case record.',
      },
      {
        id: 'm07-q-scope-3',
        prompt: 'An outside news website served malware to about 10,000 visitors. Your proxy logs show 12 employees visited it during that time. What is your organization\'s scope?',
        options: [
          { id: 'a', text: 'All 10,000 visitors, since the site served all of them malware.' },
          { id: 'b', text: 'The 12 employees and their devices, checked for infection.' },
          { id: 'c', text: 'None, because the compromised website belongs to others.' },
          { id: 'd', text: 'Every device you own, since anyone could have visited.' },
        ],
        correctId: 'b',
        feedbackCorrect: 'Correct. Your scope is your exposure: the 12 employees the logs show visited the site.',
        feedbackIncorrect: 'Scope stops at your organization and follows your evidence: the proxy logs name 12 visitors.',
      },
      {
        id: 'm07-q-scope-4',
        prompt: 'An attacker phished one account, then used it to open files belonging to eight other accounts. How should you describe the scope?',
        options: [
          { id: 'a', text: 'One compromised account only, since phishing hit one user.' },
          { id: 'b', text: 'Nine equally compromised accounts needing identical action.' },
          { id: 'c', text: 'Only the files, since accounts are not part of the scope.' },
          { id: 'd', text: 'One entry account, plus eight accounts to investigate.' },
        ],
        correctId: 'd',
        feedbackCorrect: 'Correct. The phished account is the entry point; the eight are a new layer, each needing its own evidence.',
        feedbackIncorrect: 'Scope can grow. Separate the entry point from the accounts reached later, and investigate each layer on its own evidence.',
      },
    ],
  },
];

const MODULE_SEVEN_SOURCES_LIST = [
  {
    title: 'Overview',
    org: 'dmarc.org',
    url: 'https://dmarc.org/overview/',
    note: 'Explains how DMARC builds on SPF and DKIM to check alignment between the authenticated sending domain and the visible From address.',
  },
  {
    title: 'How Email Authentication Works in Microsoft 365',
    org: 'Microsoft Learn',
    url: 'https://learn.microsoft.com/en-us/defender-office-365/email-authentication-about',
    note: 'Official Microsoft documentation on SPF, DKIM, and DMARC configuration and authentication alignment principles.',
  },
  {
    title: 'Phishing and Credential Harvesting (T1566, T1598) — MITRE ATT&CK',
    org: 'MITRE',
    url: 'https://attack.mitre.org/techniques/T1566/',
    note: 'MITRE ATT&CK technique documentation on phishing delivery methods, email-based credential harvesting, and related TTPs.',
  },
  {
    title: 'Avoiding Social Engineering and Phishing Attacks',
    org: 'CISA',
    url: 'https://www.cisa.gov/tips/st04-014',
    note: 'CISA guidance on recognizing phishing red flags — the broader social-engineering context this lab\'s isolated message sits inside.',
  },
  {
    title: 'Message Trace FAQ in Exchange Online',
    org: 'Microsoft Learn',
    url: 'https://learn.microsoft.com/en-us/exchange/monitoring/trace-an-email-message/message-trace-faq',
    note: 'Official documentation on message trace, delivery status, and using search criteria to scope exactly which copies were delivered, blocked, or quarantined.',
  },
  {
    title: 'Guide to Integrating Forensic Techniques into Incident Response (SP 800-86)',
    org: 'NIST',
    url: 'https://csrc.nist.gov/pubs/sp/800/86/final',
    note: 'Standard reference for using network traffic and other data sources as forensic evidence during incident response — the network-correlation half of this lab.',
  },
  {
    title: 'Incident Response Recommendations and Considerations for Cybersecurity Risk Management (SP 800-61 Rev. 3)',
    org: 'NIST',
    url: 'https://csrc.nist.gov/pubs/sp/800/61/r3/final',
    note: 'NIST incident response guidance; background for scoping a response to confirmed evidence.',
  },
  {
    title: 'CompTIA Security+ supplementary public reference (SY0-701): Email Security and Threat Investigation',
    org: 'CompTIA',
    url: 'https://www.comptia.org/certifications/security',
    note: 'Supplementary public reference only. The §2 crosswalk is a developer draft pending curriculum, compliance, and faculty review; this study aid is not an approval, affiliation, endorsement, or pass guarantee.',
  },
];

// Lesson reading (2026-12-15). One lesson per MODULE_SEVEN_QUIZ_BANKS concept;
// `objective` names the soc-07 curriculumItems key it supports and `readMore`
// must be a url from MODULE_SEVEN_SOURCES_LIST. Paragraphs in `detail` are
// separated by a blank line (\n\n). Reading only: nothing here is scored.
const MODULE_SEVEN_LESSONS = [
  {
    id: 'email-authentication',
    objective: 'soc-07-lesson-01',
    icon: 'ri-mail-check-line',
    title: 'Who really sent it? SPF, DKIM, and DMARC',
    summary: 'The sender a reader sees is not the sender mail servers check.',
    detail: [
      'An email carries more than one sender address. The From address is the one the reader sees in their mail app. The envelope sender, also called the Return-Path or MAIL FROM, is what mail servers use to deliver the message and send back bounces. The two often match, but an attacker can make them differ, and a display name such as "IT Support" can be set to anything. So analysts never judge a sender by what the reader sees.',
      'Three checks help. SPF (Sender Policy Framework) lets a domain list the mail servers allowed to send for it; the receiving server checks the envelope sender\'s domain, not the visible From. DKIM (DomainKeys Identified Mail) adds a digital signature from a signing domain, showing the message was not changed after signing. DMARC ties these to what the reader sees: a message passes DMARC only when SPF or DKIM passes for a domain that aligns with (matches) the visible From domain.',
      'A pass is one fact, not a verdict. An attacker can register a lookalike domain, such as companyy-support.example, and pass SPF for it. A real partner\'s account can be taken over and send mail that passes every check. Urgent wording ("your account closes in 2 hours") is meant to rush the reader, so slow down: record the results, compare From, Return-Path, and Reply-To, then judge the content.',
    ].join('\n\n'),
    keyTerms: [
      { term: 'Envelope sender', definition: 'The Return-Path (MAIL FROM) address that mail servers use; SPF checks its domain.' },
      { term: 'Alignment', definition: 'The domain that passed SPF or DKIM matches the visible From domain; DMARC requires it.' },
    ],
    readMore: 'https://dmarc.org/overview/',
  },
  {
    id: 'artifact-inspection',
    objective: 'soc-07-lesson-03',
    icon: 'ri-link-unlink-m',
    title: 'Inspect links and attachments without opening them',
    summary: 'Link text and file names can lie; the target and the content do not.',
    detail: [
      'Phishing messages usually carry a link or an attachment. The words a reader sees on a link or button are only a label; the real destination is the link\'s target address. Analysts compare the two. A button that reads "support.company.example" but points to support-verify.net is a decoy. When analysts copy a suspicious address into notes, they defang it (hxxps, [.]) so nobody clicks it by accident. Defanging is a safety habit; it does not prove anything is malicious.',
      'File names can lie too. A file called Invoice.pdf whose content is really HTML with script is pretending to be another file type, a common phishing trick. A file hash, such as SHA-256, is a fingerprint you can look up in threat intelligence. A match to known malware is strong evidence. No match only means this exact file has not been reported before; new or targeted files often have unknown hashes.',
      'Open suspicious files only in an approved sandbox, an isolated system that records what a file does. If an attachment opened there looks up a domain and connects to it, write exactly that: the domain and the connection you observed. Sandbox behavior shows what the file tries to do. It does not show whether the user opened it on their own computer; that needs evidence from the user\'s device or network.',
    ].join('\n\n'),
    keyTerms: [
      { term: 'Defang', definition: 'Rewrite an address (hxxps, [.]) so it cannot be clicked by accident.' },
      { term: 'Sandbox', definition: 'An isolated system for opening a suspicious file and recording its behavior.' },
      { term: 'File hash', definition: 'A fingerprint of a file\'s exact content, used to look it up.' },
    ],
    readMore: 'https://attack.mitre.org/techniques/T1566/',
  },
  {
    id: 'message-trace',
    objective: 'soc-07-lesson-03',
    icon: 'ri-git-commit-line',
    title: 'Message trace: who actually received it',
    summary: 'Count exposure from delivery results, not from the To line.',
    detail: [
      'Message trace is a search in the mail system that shows what happened to each copy of a message. For every recipient it reports an outcome, such as delivered to the inbox, filtered to junk, quarantined, or blocked or rejected at the gateway. Addressing a message to a list of people is only an attempt. The delivery outcome is what matters for scope.',
      'A recipient whose copy reached the inbox or junk folder was exposed: the message was in front of them. A copy blocked at the gateway never arrived, so that person could not click it; the block is the control working. A quarantined copy is held for the security team and reaches the user only if someone releases it.',
      'Exposure is not compromise. If a message reached 200 inboxes, you know 200 people were exposed. Trace alone does not show who opened it, clicked, or typed a password; that needs other evidence such as click logs, proxy or DNS records, or sign-in logs. Report the two separately, for example "200 delivered; interaction not yet known." If a mailbox rule forwarded the message onward, trace those forwarded copies as their own records instead of guessing how many there were.',
    ].join('\n\n'),
    keyTerms: [
      { term: 'Message trace', definition: 'A mail-system search showing the delivery outcome of each copy of a message.' },
      { term: 'Exposed', definition: 'The message reached the person\'s mailbox, so they could have acted on it.' },
    ],
    readMore: 'https://learn.microsoft.com/en-us/exchange/monitoring/trace-an-email-message/message-trace-faq',
  },
  {
    id: 'cross-source-correlation',
    objective: 'soc-07-lesson-02',
    icon: 'ri-route-line',
    title: 'Connect the message to the network session',
    summary: 'Same device, tight timing, matching destination, sensible order.',
    detail: [
      'After a user interacts with a message, the next evidence is usually on the network. A DNS query record shows a device asking for the IP address of a domain name, and the answer it received. A TLS session record shows an encrypted connection from a device to an IP address; it often includes the SNI (Server Name Indication), the host name the device asked for. Encryption hides the content, so these records show where a device went and when, not what it saw or typed.',
      'To link a message to a session, line up four things: the same device and user, tight timing, a matching destination, and a sensible order. For example, a user opens a message at 09:40, the same device looks up parcel-update.example at 09:41 and gets 198.51.100.23, then opens a TLS session to 198.51.100.23 with SNI parcel-update.example. The domain, IP, and SNI agree, so the chain is strong.',
      'Watch for weak links. If DNS returned one IP but the session went to a different IP with no explanation such as a redirect, treat it as possibly separate activity. A missing DNS record does not break the chain by itself: devices cache answers, and a link written as a bare IP address needs no lookup at all. Even a strong chain shows the device reached the site, not that a password was stolen.',
    ].join('\n\n'),
    keyTerms: [
      { term: 'DNS query', definition: 'A device asking which IP address belongs to a domain name.' },
      { term: 'SNI', definition: 'The host name a device names when it opens a TLS (encrypted) session.' },
    ],
    readMore: 'https://csrc.nist.gov/pubs/sp/800/86/final',
  },
  {
    id: 'proportionate-scoping',
    objective: 'soc-07-lesson-04',
    icon: 'ri-focus-2-line',
    title: 'Scope the response to what you can prove',
    summary: 'Targeted, delivered, interacted, compromised: each layer needs evidence.',
    detail: [
      'Scope is the set of people, accounts, and devices the evidence shows are involved. Build it in layers: who was targeted, whose copy was delivered (exposed), who interacted (opened, clicked, or connected), and who shows signs of compromise, such as a sign-in by the attacker. Each layer is usually smaller than the one before, and each needs its own evidence.',
      'A proportionate response fits the confirmed layer. If 500 people received a message and one person clicked, investigate that user and device first: preserve evidence, reset sessions or the password if your playbook allows, and search mail and network data for the same indicator. Remove or quarantine the remaining copies so nobody else clicks. Disabling 500 accounts would disrupt the business without evidence; doing nothing would ignore a confirmed click. A person whose copy was blocked needs no account action.',
      'Scope can grow. If an attacker uses one stolen account to open files in eight other accounts, the first account is the entry point and the eight are a new layer to investigate, each with its own evidence. Scope also stops at your organization: if an outside website served malware to thousands of visitors, your job is the employees who visited it. Write down what is confirmed, what is not yet known, and what you will check next.',
    ].join('\n\n'),
    keyTerms: [
      { term: 'Scope', definition: 'The people, accounts, and devices the evidence shows are involved.' },
      { term: 'Proportionate response', definition: 'Action sized to the confirmed scope, not to fear or to the target list.' },
    ],
    readMore: 'https://csrc.nist.gov/pubs/sp/800/61/r3/final',
  },
];

// Separate formative practice: no assessment or module-completion state.
const MODULE_SEVEN_PRACTICE_ID = 'm07-learn-practice-v1';
const MODULE_SEVEN_PRACTICE = [
  { id: 'spf', prompt: 'A message visible From says payroll.example, but SPF passes for the envelope sender at mailer.example. What does the SPF result establish?', options: ['The envelope sender passed its SPF check; visible From still needs alignment review.', 'The visible From is authenticated by SPF.', 'The attachment is safe.', 'The recipient entered a password.'], correct: 0, explanation: 'SPF evaluates the envelope sender domain; a pass alone does not authenticate the visible From domain.' },
  { id: 'delivery', prompt: 'A notice reaches Priya’s inbox. There are no click or sign-in records. What is supported?', options: ['A password was stolen.', 'The notice was delivered; interaction is unknown.', 'Priya clicked the link.', 'The notice was blocked.'], correct: 1, explanation: 'Delivery establishes exposure, not a click or credential entry.' },
  { id: 'trace', prompt: 'A trace shows one copy delivered to Mateo and another blocked before delivery to Lian. How should scope be described?', options: ['Both copies reached inboxes.', 'Neither copy reached an inbox.', 'Mateo received a copy; Lian’s copy was blocked.', 'Both accounts are compromised.'], correct: 2, explanation: 'Per-recipient trace outcomes distinguish delivered copies from gateway blocks.' },
  { id: 'dns', prompt: 'A DNS log shows tablet-28 querying parcel-status.example. What does that record alone prove?', options: ['The tablet asked to resolve the name.', 'The user submitted credentials.', 'Malware executed.', 'The web page loaded completely.'], correct: 0, explanation: 'A DNS lookup is evidence of name resolution activity; it does not show web content or credential entry.' },
  { id: 'tls', prompt: 'A TLS record shows a connection to a site named in a suspicious message. What remains unknown from that record alone?', options: ['Whether a connection was recorded.', 'The session time.', 'The destination shown in the record.', 'What the user typed into the encrypted session.'], correct: 3, explanation: 'A TLS connection record can support correlation, but it does not reveal the encrypted form contents.' },
  { id: 'comparison', prompt: 'A message link resembles a company travel portal, while another matching browser session belongs to a documented booking workflow. How should the documented session be used?', options: ['As proof every session is malicious.', 'As a benign comparison while checking destination and timing.', 'As proof the suspicious message is safe.', 'As a reason to delete the logs.'], correct: 1, explanation: 'A relevant benign example helps test an alternative explanation without deciding the suspicious case by itself.' },
  { id: 'credentials', prompt: 'A user clicked a link and the device connected to its site, but no form or sign-in evidence is available. What should the handoff say?', options: ['Credential theft is confirmed.', 'No investigation is needed.', 'The connection is supported; credential theft remains unverified.', 'Every targeted account was compromised.'], correct: 2, explanation: 'A click and connection do not establish that credentials were entered or stolen; preserve evidence and investigate.' },
];
let moduleSevenPracticeState = null;
let moduleSevenPracticeNote = '';
let moduleSevenPracticeChecking = false;

function moduleSevenPracticePanel() {
  const answers = moduleSevenPracticeState?.answers || {};
  const checks = moduleSevenPracticeState?.checks || {};
  return `<section class="m07-section m07-practice" id="m07-learn-practice" aria-labelledby="m07-practice-title"><div class="m07-section-heading"><span>Practice</span><div><p class="m07-kicker">Learn It practice</p><h3 id="m07-practice-title">Separate evidence from assumptions</h3></div></div><p>Answer each scenario, then check your work. This practice is separate from the graded labs.</p>${MODULE_SEVEN_PRACTICE.map((q, i) => { const result = checks[q.id]; return `<fieldset><legend>${i + 1}. ${esc(q.prompt)}</legend>${q.options.map((option, j) => `<label><input type="radio" name="m07-practice-${esc(q.id)}" value="${j}" data-m07-practice-answer="${esc(q.id)}" ${Number(answers[q.id]) === j ? 'checked' : ''}${moduleSevenPracticeChecking ? ' disabled' : ''}> ${esc(option)}</label>`).join('')} ${result ? `<p role="${result.ok ? 'status' : 'alert'}">${esc(result.ok ? 'Correct. ' + q.explanation : 'Not quite. Try again and compare the evidence described in the question.')}</p>` : ''}</fieldset>`; }).join('')}<button type="button" class="m07-lesson-check" data-m07-practice-check${moduleSevenPracticeChecking ? ' disabled' : ''}>Check practice</button><button type="button" class="m07-lesson-check" data-m07-practice-reset${moduleSevenPracticeChecking ? ' disabled' : ''}>Reset practice</button>${moduleSevenPracticeNote ? `<p role="status">${esc(moduleSevenPracticeNote)}</p>` : ''}</section>`;
}

function moduleSevenPracticeSave(done) {
  try { LabRuntime.saveCaseState(MODULE_SEVEN_PRACTICE_ID, 'soc-07', moduleSevenUser, moduleSevenPracticeState, { onResult: done }); } catch (_) { if (done) done(false); }
}

async function moduleSevenPracticeReset() {
  try { await LabRuntime.flushAllCaseStateWrites(); } catch (_) { return false; }
  const before = { answers: { ...moduleSevenPracticeState.answers }, checks: { ...moduleSevenPracticeState.checks } };
  const keep = MODULE_SEVEN_PRACTICE.filter((q) => moduleSevenPracticeState.checks[q.id]?.ok === true).map((q) => q.id);
  moduleSevenPracticeState.answers = Object.fromEntries(keep.filter((id) => moduleSevenPracticeState.answers[id] !== undefined).map((id) => [id, moduleSevenPracticeState.answers[id]]));
  moduleSevenPracticeState.checks = Object.fromEntries(keep.map((id) => [id, moduleSevenPracticeState.checks[id]]));
  const restored = () => { moduleSevenPracticeState.answers = before.answers; moduleSevenPracticeState.checks = before.checks; };
  try {
    const result = await new Promise((resolve) => moduleSevenPracticeSave(resolve));
    if (result !== true) { restored(); try { moduleSevenPracticeSave(); } catch (_) {} return false; }
    return true;
  } catch (_) { restored(); try { moduleSevenPracticeSave(); } catch (_) {} return false; }
}

function wireModuleSevenPractice() {
  const root = document.getElementById('m07-learn-practice');
  if (!root || !moduleSevenPracticeState) return;
  root.addEventListener('change', (event) => {
    const input = event.target.closest('[data-m07-practice-answer]');
    if (!input || moduleSevenPracticeChecking) return;
    moduleSevenPracticeState.answers[input.dataset.m07PracticeAnswer] = Number(input.value);
    delete moduleSevenPracticeState.checks[input.dataset.m07PracticeAnswer];
    moduleSevenPracticeSave();
  });
  root.addEventListener('click', async (event) => {
    if (event.target.closest('[data-m07-practice-reset]') && !moduleSevenPracticeChecking) {
      const backdrop = document.createElement('div');
      backdrop.className = 'm01-reset-backdrop';
      backdrop.innerHTML = '<div class="m01-reset-dialog" role="dialog" aria-modal="true" aria-labelledby="m07-reset-title"><h3 id="m07-reset-title">Reset unfinished practice?</h3><p>Passed questions stay complete; unfinished answers and feedback are cleared.</p><button type="button" data-m07-reset-confirm>Reset practice</button><button type="button" data-m07-reset-cancel>Cancel</button></div>';
      let busy = false; let layer;
      const trigger = event.target.closest('[data-m07-practice-reset]');
      const close = () => { if (busy) return; backdrop.remove(); layer?.close(false); trigger?.focus(); };
      backdrop.addEventListener('click', async (e) => {
        if (e.target.closest('[data-m07-reset-cancel]') || e.target === backdrop) return close();
        if (!e.target.closest('[data-m07-reset-confirm]') || busy) return;
        busy = true; let ok = false; try { ok = await moduleSevenPracticeReset(); } catch (_) {} busy = false; close();
        moduleSevenPracticeNote = ok ? 'Practice reset.' : 'The reset could not be saved; your earlier work was restored.';
        root.outerHTML = moduleSevenPracticePanel(); wireModuleSevenPractice();
      });
      document.body.appendChild(backdrop);
      layer = MntModal.open(backdrop.querySelector('[role="dialog"]'), { onEscape: close, initialFocus: backdrop.querySelector('[data-m07-reset-cancel]'), restoreFocus: null });
      return;
    }
    if (!event.target.closest('[data-m07-practice-check]') || moduleSevenPracticeChecking) return;
    const missing = MODULE_SEVEN_PRACTICE.some((q) => moduleSevenPracticeState.answers[q.id] === undefined);
    if (missing) { moduleSevenPracticeNote = 'Answer every question before checking.'; root.outerHTML = moduleSevenPracticePanel(); wireModuleSevenPractice(); return; }
    const before = { ...moduleSevenPracticeState.checks }; moduleSevenPracticeChecking = true;
    moduleSevenPracticeState.checks = Object.fromEntries(MODULE_SEVEN_PRACTICE.map((q) => [q.id, { ok: Number(moduleSevenPracticeState.answers[q.id]) === q.correct }]));
    const result = await new Promise((resolve) => moduleSevenPracticeSave(resolve));
    if (result !== true) { moduleSevenPracticeState.checks = before; moduleSevenPracticeNote = 'Your answers were kept, but the check could not be saved. Try again.'; }
    else moduleSevenPracticeNote = '';
    moduleSevenPracticeChecking = false;
    root.outerHTML = moduleSevenPracticePanel(); wireModuleSevenPractice();
  });
}

let moduleSevenState = null;
let moduleSevenUser = null;
let moduleSevenLearnItViewed = null;
let moduleSevenAssessmentState = null;
let moduleSevenAssessmentNetworkFilters = { query: '', type: 'all', device: '' };
let moduleSevenReviewMode = false;
let moduleSevenQuizState = null;
// Set when the learner explicitly asks to retake a knowledge check that the
// account already records as passed (see moduleSevenQuizVerifiedElsewhere()).
let moduleSevenQuizForceRetake = false;

function moduleSevenFreshState() {
  return {
    practiceComplete: false, practiceNotes: '',
    attempts: 0, score: 0, bestScore: 0, flags: [], completed: false,
    feedback: [], validationError: '', lastSubmittedAt: '', notes: '',
    evidenceDesk: { exposure: '', correlation: '', action: '', note: '', checked: false, complete: false, feedback: '' },
    labProgress: {},
    caseRecord: { status: '', affectedUser: '', affectedDevice: '', severity: '', disposition: '', escalation: '', escalateTo: '', notes: '', findings: {}, submitted: false, submittedAt: '', actionHistory: [] },
  };
}

let moduleSevenProveItShowMissing = false;

function moduleSevenProveItRedoRequested() {
  return moduleSevenUser?.openLabRedosByModuleKey?.['soc-07'] != null;
}

// '' until submitted; then 'review' while the latest attempt awaits faculty,
// 'graded' once an instructor has reviewed it without sending it back.
function moduleSevenProveItReviewStatus() {
  if (!moduleSevenState?.caseRecord?.submitted) return '';
  const attempt = moduleSevenUser?.latestLabAttemptByKey?.[MODULE_SEVEN_PRIMARY_CATALOG_KEY];
  return caseRecordAttemptStatus(attempt);
}

function moduleSevenProveItRedoFeedback() {
  if (!moduleSevenProveItRedoRequested()) return '';
  const items = moduleSevenUser.openLabRedosByModuleKey['soc-07'].feedback || [];
  return `<div class="m01-redo-feedback" role="note">
    <strong><i class="ri-feedback-line" aria-hidden="true"></i> Instructor feedback</strong>
    ${items.length
      ? `<ul>${items.map((item) => `<li>${item.item_label ? `<strong>${esc(item.item_label)}:</strong> ` : ''}${esc(item.comment || '')}</li>`).join('')}</ul>`
      : '<p>Your instructor returned this case without written notes. Use Message Instructor if you are not sure what to change.</p>'}
  </div>`;
}

function moduleSevenProveItSpec() {
  return {
    formId: 'm07-assessment-form',
    panelId: 'm07-review-submission',
    caseId: MODULE_SEVEN_CASE_ID,
    incidentIds: [MODULE_SEVEN_INCIDENT_ID],
    userOptions: MODULE_SEVEN_ENTITY_ROSTER.users.map((entry) => ({ id: entry.id, text: entry.id })),
    deviceOptions: MODULE_SEVEN_ENTITY_ROSTER.devices.map((entry) => ({ id: entry.id, text: entry.id })),
    departmentOptions: MODULE_SEVEN_DEPARTMENT_OPTIONS,
    notesPlaceholder: 'Summarize the confirmed delivery chain, what remains unverified, the noise you excluded, and your recommended action…',
    saveAttr: 'data-m07-save-proveit',
    submitAttr: 'data-m07-submit-proveit',
    lockedMessage: 'Module 8 stays locked until your instructor approves the submission.',
  };
}

// Prove It scoring: entity tiers 20, severity 15, disposition 20,
// escalation/routing up to 35, notes 10 — Module 01's weighting model. No
// extra domain findings existed on the old m07-assessment-form beyond the
// write-up, which is now the standard Analyst Work Notes field.
function moduleSevenProveItPerformance() {
  const state = moduleSevenState.caseRecord;
  const spec = moduleSevenProveItSpec();
  const gateOk = missionNextAllLabsComplete(moduleSevenState.labProgress, MODULE_SEVEN_COMPLETION_LAB_IDS);
  const missing = caseRecordMissing(state, { ...spec, extraMissing: gateOk ? [] : ['Mark both assessment labs and the required FTP log analysis lab complete'] });

  const userTier = MODULE_SEVEN_ENTITY_ROSTER.users.find((entry) => entry.id === state.affectedUser)?.tier;
  const deviceTier = MODULE_SEVEN_ENTITY_ROSTER.devices.find((entry) => entry.id === String(state.affectedDevice || '').toLowerCase())?.tier;
  const tierFit = (tier) => (tier === 'principal' ? 1 : tier === 'pivot' ? 0.5 : 0);
  const entityPoints = Math.round((tierFit(userTier) + tierFit(deviceTier)) * 10); // 0-20

  const severityOk = caseRecordSeverity(state) === MODULE_SEVEN_ANSWER_KEY.severity;
  const dispositionOk = caseRecordDisposition(state) === MODULE_SEVEN_ANSWER_KEY.disposition;
  const department = MODULE_SEVEN_DEPARTMENT_OPTIONS.find((option) => option.id === state.escalateTo) || null;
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
        ? 'Affected entity/scope: correct — acct-63 received and clicked the invoice, and ws-517 contacted the link domain.'
        : entityPoints > 0
          ? 'Affected entity/scope: partial credit — acct-82 was a recipient, but its copy was blocked at the gateway; acct-63 on ws-517 received and clicked it.'
          : 'Affected entity/scope: review the delivery trace and the DNS/TLS records for the recipient and workstation that clicked.',
      severityOk ? 'Severity: correct.' : 'Severity: review — a confirmed click and connection to the phishing site, with execution and credential theft not yet established, is High.',
      dispositionOk ? 'Disposition: correct.' : 'Disposition: review — the spoofed invoice was delivered, clicked, and followed by a connection to the phishing site.',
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

// A Prove It submit whose lab_attempts row never saved (recordProveItAttempt
// rollback, or proveItLatchIsStale on load): unlock the ticket so the student
// can send it again.
function moduleSevenReopenUnsavedAssessment() {
  moduleSevenState.caseRecord.submitted = false;
  moduleSevenState.caseRecord.submittedAt = '';
  moduleSevenState.completed = false;
  moduleSevenSave();
}

function moduleSevenLoad(user) {
  if (moduleSevenUser?.email !== user?.email) moduleSevenQuizForceRetake = false;
  if (moduleSevenUser?.email !== user?.email) moduleSevenLearnItViewed = null;
  moduleSevenUser = user;
  moduleSevenPracticeState = LabRuntime.loadCaseState(MODULE_SEVEN_PRACTICE_ID, 'soc-07', user, { answers: {}, checks: {} });
  if (!moduleSevenPracticeState.answers || typeof moduleSevenPracticeState.answers !== 'object') moduleSevenPracticeState.answers = {};
  if (!moduleSevenPracticeState.checks || typeof moduleSevenPracticeState.checks !== 'object') moduleSevenPracticeState.checks = {};
  moduleSevenPracticeNote = '';
  if (typeof SocM07AssessmentState !== 'undefined' && typeof SocM07AssessmentData !== 'undefined') {
    moduleSevenAssessmentState = SocM07AssessmentState.load(user, SocM07AssessmentData);
  }
  const defaults = moduleSevenFreshState();
  moduleSevenState = LabRuntime.loadCaseState(MODULE_SEVEN_LAB_ID, 'soc-07', user, defaults);
  moduleSevenState.learnItStep = Number.isInteger(moduleSevenState.learnItStep) ? Math.max(0, Math.min(moduleSevenState.learnItStep, LearnItDecks['soc-07'].length)) : 0;
  ['feedback', 'flags'].forEach((key) => {
    if (!Array.isArray(moduleSevenState[key])) moduleSevenState[key] = [];
  });
  if (typeof moduleSevenState.notes !== 'string') moduleSevenState.notes = '';
  if (typeof moduleSevenState.practiceNotes !== 'string') moduleSevenState.practiceNotes = '';
  if (!moduleSevenState.evidenceDesk || typeof moduleSevenState.evidenceDesk !== 'object') {
    moduleSevenState.evidenceDesk = moduleSevenFreshState().evidenceDesk;
  }
  if (!moduleSevenState.labProgress || typeof moduleSevenState.labProgress !== 'object') moduleSevenState.labProgress = {};
  // Backward compat: a pre-case-record submission only had `completed` +
  // `notes`. Preserve it as an already-submitted ITSM ticket so the student
  // still sees Lab Under Review / Lab Graded, never a reset or a crash.
  if (!moduleSevenState.caseRecord || typeof moduleSevenState.caseRecord !== 'object') {
    moduleSevenState.caseRecord = {
      status: '', affectedUser: '', affectedDevice: '', severity: '', disposition: '', escalation: '', escalateTo: '',
      notes: moduleSevenState.notes || '', findings: {}, submitted: Boolean(moduleSevenState.completed),
      submittedAt: moduleSevenState.lastSubmittedAt || '', actionHistory: [],
    };
  }
  ['status', 'affectedUser', 'affectedDevice', 'severity', 'disposition', 'escalation', 'escalateTo', 'notes'].forEach((key) => {
    if (typeof moduleSevenState.caseRecord[key] !== 'string') moduleSevenState.caseRecord[key] = '';
  });
  moduleSevenState.caseRecord.affectedDevice = moduleSevenMigrateLegacyHosts(moduleSevenState.caseRecord.affectedDevice);
  if (moduleSevenState.tools && typeof moduleSevenState.tools === 'object') moduleSevenState.tools = moduleSevenMigrateLegacyHosts(moduleSevenState.tools);
  if (!moduleSevenState.caseRecord.findings || typeof moduleSevenState.caseRecord.findings !== 'object') moduleSevenState.caseRecord.findings = {};
  if (!Array.isArray(moduleSevenState.caseRecord.actionHistory)) moduleSevenState.caseRecord.actionHistory = [];
  if (typeof moduleSevenState.caseRecord.submitted !== 'boolean') moduleSevenState.caseRecord.submitted = Boolean(moduleSevenState.completed);
  // A returned attempt must not stay permanently unsubmittable.
  if (moduleSevenProveItRedoRequested() && moduleSevenState.caseRecord.submitted === true) {
    moduleSevenState.caseRecord.submitted = false;
    moduleSevenState.caseRecord.submittedAt = '';
    moduleSevenSave();
  } else if (moduleSevenState.caseRecord.submitted === true && (typeof proveItLatchIsStale === 'function' && proveItLatchIsStale(moduleSevenUser, MODULE_SEVEN_CATALOG_LAB_KEYS))) {
    moduleSevenReopenUnsavedAssessment();
  }

  // Initialize quiz state
  if (!moduleSevenQuizState) {
    const previousQuestionIds = moduleSevenState.lastQuizQuestionIds || [];
    const selection = selectQuizQuestions(MODULE_SEVEN_QUIZ_BANKS, { previousQuestionIds, shuffleOptions: true });
    moduleSevenQuizState = {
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

  if (typeof markModuleContentOpened === 'function') markModuleContentOpened(user, 'soc-analyst', 'soc-07');
  return moduleSevenState;
}

function moduleSevenSave() {
  if (moduleSevenUser && moduleSevenState) LabRuntime.saveCaseState(MODULE_SEVEN_LAB_ID, 'soc-07', moduleSevenUser, moduleSevenState);
}

function moduleSevenMarkCatalogLabs(completed) {
  if (typeof markModuleLabComplete !== 'function') return;
  MODULE_SEVEN_CATALOG_LAB_KEYS.forEach((labKey) => {
    markModuleLabComplete(moduleSevenUser, 'soc-analyst', 'soc-07', labKey, completed);
  });
}

function moduleSevenConcepts() {
  const items = [
    ['ri-route-line', 'Read sessions as sequences', 'DNS, destination, timing, direction, and byte counts gain meaning when they form a coherent sequence. A large transfer can still be an approved backup.'],
    ['ri-mail-check-line', 'Separate identity from authentication', 'Display names are presentation. Compare From, Return-Path, SPF identity, DKIM signing, and DMARC alignment before trusting a sender.'],
    ['ri-link-unlink-m', 'Defang and resolve artifacts', 'Inspect the actual URL target and file type without opening them. Correlate sandbox behavior and hashes with observed network telemetry.'],
    ['ri-git-commit-line', 'Use trace to bound delivery', 'Message trace distinguishes delivered, blocked, redirected, and quarantined copies. Scope exposure by delivery outcome, not recipient count alone.'],
  ];
  return `<div class="m07-concepts">${items.map((item) => `<article><i class="${esc(item[0])}" aria-hidden="true"></i><h3>${esc(item[1])}</h3><p>${esc(item[2])}</p></article>`).join('')}</div>`;
}

// Lesson reading cards (2026-12-15): paragraphs, key terms and a "Read more"
// link to a MODULE_SEVEN_SOURCES_LIST entry. Same reading pattern as Module 1.
function moduleSevenLessonCard(lesson, index) {
  const reference = MODULE_SEVEN_SOURCES_LIST.find((item) => item.url === lesson.readMore);
  const paragraphs = String(lesson.detail).split(/\n\s*\n/).map((para) => `<p class="m07-lesson-para">${esc(para)}</p>`).join('');
  const terms = Array.isArray(lesson.keyTerms) && lesson.keyTerms.length
    ? `<div class="m07-key-terms"><p class="m07-key-terms-label">Key terms</p><dl>${lesson.keyTerms.map((item) => `<div><dt>${esc(item.term)}</dt><dd>${esc(item.definition)}</dd></div>`).join('')}</dl></div>`
    : '';
  const readMore = reference
    ? `<p class="m07-read-more"><a href="${esc(reference.url)}" target="_blank" rel="noopener">Read more: ${esc(reference.title)} (${esc(reference.org)}) <i class="ri-external-link-line" aria-hidden="true"></i></a></p>`
    : '';
  return `<details class="m07-lesson mf-lesson" id="m07-lesson-${esc(lesson.id)}">
    <summary><span class="mf-lesson-number">${String(index + 1).padStart(2, '0')}</span><span class="mf-lesson-icon"><i class="${esc(lesson.icon)}" aria-hidden="true"></i></span><span class="mf-lesson-title"><strong>${esc(lesson.title)}</strong><small>${esc(lesson.summary)}</small></span><i class="ri-arrow-down-s-line mf-chevron" aria-hidden="true"></i></summary>
    <div class="m07-lesson-body mf-lesson-body">${paragraphs}${terms}${readMore}</div>
  </details>`;
}

function moduleSevenLessons() {
  return `<section class="m07-section m07-lessons" id="m07-lessons" aria-labelledby="m07-lessons-title"><div class="m07-section-heading"><span>a</span><div><p class="m07-kicker">Lessons · read these first</p><h3 id="m07-lessons-title">${MODULE_SEVEN_LESSONS.length} short lessons on email and network evidence</h3></div></div><p class="m07-instruction">Read these after the Learn It slides. Open each lesson in order; together they explain what the Guided Lab and Assessment Lab ask you to do.</p><div class="mf-lesson-grid">${MODULE_SEVEN_LESSONS.map(moduleSevenLessonCard).join('')}</div></section>`;
}

function moduleSevenEvidenceDesk() {
  const desk = moduleSevenState.evidenceDesk;
  const feedback = desk.feedback
    ? `<div class="m07-evidence-feedback ${desk.complete ? 'is-complete' : 'is-retry'}" role="status">${esc(desk.feedback)}</div>`
    : '';
  return `<section class="m07-evidence-desk" aria-labelledby="m07-evidence-desk-title">
    <div class="m07-panel-heading"><div><p class="m07-kicker">Analyst desk · formative practice</p><h3 id="m07-evidence-desk-title">Make the bounded call</h3></div><span class="m07-chip">Case M07-QR-014</span></div>
    <p class="m07-instruction">You are the analyst on queue. Use the evidence slice below; separate delivery, interaction, and compromise instead of collapsing them into one verdict.</p>
    <div class="m07-evidence-grid">
      <div class="m07-evidence-card"><strong>Email and trace</strong><dl><div><dt>Recipient</dt><dd>acct-63 · ws-517</dd></div><div><dt>Message trace</dt><dd>Delivered to Inbox at 10:15 UTC</dd></div><div><dt>Second copy</dt><dd>acct-82 · blocked at gateway</dd></div></dl></div>
      <div class="m07-evidence-card"><strong>Network pivot</strong><dl><div><dt>10:16 UTC</dt><dd>User opened the QR-invoice message</dd></div><div><dt>10:17 UTC</dt><dd>DNS: invoice-qr.example → 203.0.113.88</dd></div><div><dt>10:17:37 UTC</dt><dd>TLS SNI: invoice-qr.example → 203.0.113.88</dd></div></dl></div>
    </div>
    <form class="m07-evidence-form" data-m07-evidence-form>
      <fieldset><legend>1. What exposure is confirmed?</legend><label><input type="radio" name="m07-exposure" value="acct-63" ${desk.exposure === 'acct-63' ? 'checked' : ''}> acct-63 / ws-517 received the message; acct-82 was protected by the gateway</label><label><input type="radio" name="m07-exposure" value="all" ${desk.exposure === 'all' ? 'checked' : ''}> Both accounts were exposed because both were targeted</label></fieldset>
      <fieldset><legend>2. How strong is the email-to-network correlation?</legend><label><input type="radio" name="m07-correlation" value="corroborated" ${desk.correlation === 'corroborated' ? 'checked' : ''}> Strong corroboration of interaction with the message artifact; it does not prove credential compromise</label><label><input type="radio" name="m07-correlation" value="proof" ${desk.correlation === 'proof' ? 'checked' : ''}> Proof that the user entered credentials and the endpoint is compromised</label></fieldset>
      <label class="m07-evidence-select">3. Choose the next authorized action<select name="m07-action"><option value="">Select an action…</option><option value="scope" ${desk.action === 'scope' ? 'selected' : ''}>Investigate acct-63 / ws-517, preserve evidence, reset sessions, and search for the indicator</option><option value="disable-all" ${desk.action === 'disable-all' ? 'selected' : ''}>Disable both accounts immediately and close the case</option><option value="close" ${desk.action === 'close' ? 'selected' : ''}>Close the case because DNS and TLS alone are not a verdict</option></select></label>
      <label class="m07-evidence-note">Analyst note <textarea name="m07-evidence-note" rows="3" maxlength="500" placeholder="State what is known, what is not proven, and what you will do next…">${esc(desk.note || '')}</textarea></label>
      <div class="m07-actions"><button type="submit" class="m07-submit">${desk.complete ? 'Review analyst call' : 'Record analyst call'}</button><p class="m07-form-help">Formative only — this does not alter module completion.</p></div>
      ${feedback}
    </form>
  </section>`;
}

function moduleSevenGetSections() {
  // Server-verified modules (finished on another device, before the 09-27
  // lab rebuild, or by admin override) read complete instead of empty.
  const verified = moduleSevenUser?.remoteVerifiedModuleProgress?.['soc-07'] === true;
  return [
    { id: 'lecture', title: 'Learn It', type: 'lecture', isComplete: true, scrollId: 'm07-lecture' },
    { id: 'guided-lab', title: 'Guided Lab', type: 'lab', isComplete: verified || (moduleSevenGuidedState.caseRecord.submitted || moduleSevenGuidedState.legacyComplete), scrollId: 'm07-guided-lab' },
    { id: 'assessment-lab', title: 'Assessment Lab', type: 'review', isComplete: verified || moduleSevenState.completed, scrollId: 'm07-assessment-lab' },
    { id: 'review', title: 'Module Review', type: 'review', isComplete: true, scrollId: 'm07-review' },
    { id: 'sources', title: 'Sources & Further Reading', type: 'read', isComplete: null, scrollId: 'm07-sources', gated: false, supplemental: true },
  ];
}

function moduleSevenGetQuickNavItems() {
  const sections = moduleSevenGetSections();
  return sections.map((section) => ({
    id: section.id,
    title: section.title,
    kind: section.type,
    isComplete: section.isComplete,
    scrollId: section.scrollId,
  }));
}

function moduleSevenQuizQuestion(selected, index) {
  const question = selected.question;
  const userAnswerId = moduleSevenQuizState?.answers?.[question.id];
  const answered = userAnswerId !== undefined;
  return `<fieldset class="m07-quiz-question" data-question-id="${esc(question.id)}">
    <legend><span>${index + 1}</span> ${esc(selected.conceptTitle)}: ${esc(question.prompt)}</legend>
    <div class="m07-quiz-options">
      ${selected.shuffledOptions.map((option) => `<label>
        <input type="radio" name="q-${esc(question.id)}" value="${esc(option.id)}" ${userAnswerId === option.id ? 'checked' : ''} data-m07-quiz-answer />
        <span>${esc(option.text)}</span>
      </label>`).join('')}
    </div>
  </fieldset>`;
}

// A knowledge check can read complete on the account (server-verified module,
// synced quiz detail, or knowledge-check evidence) while this browser holds no
// answers — another device did the work, or an admin override set it. Show a
// verified summary instead of a blank 0/N form; never fabricate answers.
function moduleSevenQuizVerifiedElsewhere() {
  if (moduleSevenQuizForceRetake || !moduleSevenQuizState || moduleSevenQuizState.scored) return false;
  if (Object.keys(moduleSevenQuizState.answers || {}).length > 0) return false;
  return moduleSevenUser?.remoteVerifiedModuleProgress?.['soc-07'] === true
    || moduleSevenUser?.remoteModuleDetail?.['soc-07']?.quizPassed === true
    || moduleSevenUser?.remoteModuleEvidence?.['soc-07']?.['knowledge-check'] === true;
}

function moduleSevenQuizPanel() {
  if (!moduleSevenQuizState?.selectedQuestions || moduleSevenQuizState.selectedQuestions.length === 0) {
    return `<div class="m07-quiz-empty" id="m07-quiz-feedback" role="status">Loading quiz...</div>`;
  }
  if (moduleSevenQuizVerifiedElsewhere()) {
    return `<form class="m07-quiz-form mf-quiz-form" id="m07-quiz-form" novalidate><section class="mf-score is-pass" id="m07-quiz-feedback" tabindex="-1" aria-live="polite"><p class="mf-kicker">Module knowledge check</p><h3>Already verified complete</h3><p>This knowledge check is recorded as passed on your account. It is never re-answered automatically on a new device or browser, so nothing is shown here that wasn't actually submitted.</p><button type="button" class="mf-score-retake" data-m07-quiz-retake>Retake this knowledge check</button></section></form>`;
  }

  const selected = moduleSevenQuizState.selectedQuestions;
  const answered = Object.keys(moduleSevenQuizState.answers || {}).length;
  const total = selected.length;

  let feedbackHtml = '';
  if (moduleSevenQuizState.scored) {
    const passed = moduleSevenQuizState.score >= 70;
    feedbackHtml = `<section class="m07-quiz-score mf-score ${passed ? 'm07-quiz-pass is-pass' : 'm07-quiz-remediate is-remediate'}" id="m07-quiz-feedback" tabindex="-1" aria-live="polite">
      <div class="m07-quiz-score-heading">
        <div>
          <p class="m07-kicker">Attempt ${moduleSevenQuizState.attempts} · best ${moduleSevenQuizState.bestScore}/100</p>
          <h3>${moduleSevenQuizState.score}/100 — ${passed ? 'Knowledge verified' : 'Use feedback and retry'}</h3>
        </div>
        <span>${moduleSevenQuizState.score}</span>
      </div>
      <ul class="m07-quiz-feedback-list">
        ${(moduleSevenQuizState.feedback || []).map((fb) => `<li class="${fb.correct ? 'm07-quiz-feedback-correct' : 'm07-quiz-feedback-incorrect'}">
          <i class="ri-${fb.correct ? 'checkbox-circle-fill' : 'information-line'}" aria-hidden="true"></i>
          <div>
            <strong>${fb.questionId}</strong>
            <p>${esc(fb.message)}</p>
          </div>
        </li>`).join('')}
      </ul>
      ${!passed ? `<div class="m07-quiz-actions"><button type="button" class="m07-quiz-retry" data-m07-quiz-retry><i class="ri-refresh-line" aria-hidden="true"></i> Try different questions</button></div>` : ''}
    </section>`;
  } else if (answered === total) {
    feedbackHtml = `<div class="m07-quiz-ready" id="m07-quiz-feedback" role="status">All questions answered. Submit to check your responses.</div>`;
  } else {
    feedbackHtml = `<div class="m07-quiz-empty" id="m07-quiz-feedback" role="status">Answer all ${total} questions to submit.</div>`;
  }

  return `<form class="m07-quiz-form mf-quiz-form" id="m07-quiz-form" novalidate>
    <div class="m07-panel-heading mf-panel-heading"><div><p class="m07-kicker mf-kicker">Knowledge check</p><h3 id="m07-quiz-title" tabindex="-1">Test your understanding of email and network analysis</h3></div><span>${answered}/${total} answered</span></div>
    ${selected.map((sel, idx) => moduleSevenQuizQuestion(sel, idx)).join('')}
    <div class="m07-quiz-actions">
      <button class="m07-quiz-submit" type="submit" ${answered < total ? 'disabled' : ''}>
        <i class="ri-checkbox-circle-line" aria-hidden="true"></i> Check my answers
      </button>
    </div>
    ${feedbackHtml}
  </form>`;
}

function moduleSevenVideoScript() {
  return '';
}

function moduleSevenReview() {
  return `<section class="m07-review-section">
    <h3>Module concepts at a glance</h3>
    <ul>
      <li><strong>Email authentication alignment:</strong> SPF checks the envelope sender (Return-Path) domain; DKIM signs the message for a signing domain; DMARC passes only when SPF or DKIM passes for a domain that aligns with the visible From. Alignment failure is a red flag; a pass is one fact, not a verdict.</li>
      <li><strong>Artifact inspection:</strong> Defang URLs and files before analysis. Compare displayed text to actual targets. Sandbox attachments to observe behavior (domain resolution, network connections, file operations).</li>
      <li><strong>Message trace scope:</strong> Delivery status determines exposure: delivered to inbox or junk = exposed; quarantined = held unless released; blocked at the gateway = protected. Count exposure by delivery outcome, not by recipient count.</li>
      <li><strong>Cross-source correlation:</strong> Tight timing, matching destinations (email artifact domain → DNS answer → TLS SNI), and device alignment form a coherent chain from message to network session.</li>
      <li><strong>Baseline vs. signal:</strong> Approved services, updates, internal DNS, and backups create noise. A meaningful chain requires matching destinations across email and network, not single indicator matches.</li>
      <li><strong>Proportionate response:</strong> Scope containment to confirmed exposure. If 1 user clicked, investigate that user. Search for related artifacts and indicators, but do not assume enterprise-wide compromise from limited evidence.</li>
    </ul>
    <h3>Before you continue</h3>
    <p>Read email authentication, inspect artifacts safely, use delivery trace to bound exposure, and correlate email indicators with network sessions. Communicate a proportionate scope and response; Module 09 applies these skills in incident response.</p>
  </section>`;
}


function moduleSevenGuidedLabPanel() {
  const complete = moduleSevenGuidedState.caseRecord.submitted === true;
  return `${moduleSevenGuidedGuide()}<div class="m03e-panel" id="m07-guided-prove-panel"><div class="m03e-brief"><p class="m03e-label">CASE-070748 · INC-071056 · PRACTICE IT · SHARED-FILE MESSAGE REVIEW</p><p>A shared-file expiry notice reached two mailboxes with different gateway outcomes. Determine who was exposed, correlate the click with DNS and TLS records, separate the legitimate HR portal, and document what remains unverified.</p></div><div class="m03e-console-host" id="m03e-console-m07-guided">${moduleThreeConsoleHtml('m07-guided')}</div></div><p class="m07-guided-status" role="status">${complete ? 'Guided Lab complete: ticket submitted.' : 'Use the console to establish exposure and correlate the network trail; progress saves as you work.'}</p>`;
}

/* The Module 3 console carrying Modules 4–6 on this case, plus Email and
 * Network. Mail, DNS, TLS, firewall, proxy and process records are also
 * normalized into Log Search tables. */
const MODULE_SEVEN_CONSOLE_DATA = (function () {
  const s = SocM07AssessmentData.scenario;
  const message = s.messages[0];
  const row = (source, id, time, fields) => m03eRow(source, id, time.slice(0, 10), time.slice(11, 19), fields);
  const related = (e) => [e.relatedRecipientEventId, e.relatedDnsEventId, e.relatedTlsEventId, e.relatedProxyEventId].filter(Boolean);
  const events = [
    ...s.deliveryEvents.map((e) => row('EmailEvents', e.id, e.timestamp, {
      EventType: 'message_delivery', Account: e.recipientId, Subject: message.subject, Sender: message.from.address, ReturnPath: message.returnPath, ReplyTo: message.replyTo,
      Spf: message.authentication.spf, Dkim: message.authentication.dkim, Dmarc: message.authentication.dmarc, Result: e.status, NetworkMessageId: e.messageId, Detail: `${message.subject} from ${message.from.address}`,
    })),
    ...s.recipientEvents.map((e) => row('EmailInteractionEvents', e.id, e.timestamp, {
      EventType: e.type, Account: e.recipientId, Host: e.deviceId, DeviceId: e.deviceId, NetworkMessageId: e.messageId, UrlId: e.urlId, Result: 'observed', Detail: `${e.type} on ${e.deviceId}`,
    })),
    ...s.networkEvents.map((e) => row({ dns_query: 'DnsEvents', tls_session: 'TlsEvents', firewall_flow: 'FirewallEvents', proxy_request: 'ProxyEvents' }[e.type] || 'NetworkEvents', e.id, e.timestamp, {
      EventType: e.type, Account: e.recipientId, Host: e.deviceId, DeviceId: e.deviceId, Domain: e.domain || e.sni || '', Answers: (e.answers || []).join(', '),
      SourceIp: e.sourceIp || '', DestinationIp: e.destinationIp || '', DestinationPort: e.destinationPort || '', Url: e.url || '', Result: e.action || e.status || 'observed',
      RelatedEventIds: related(e), Detail: e.url || (e.domain ? `${e.domain} → ${(e.answers || []).join(', ')}` : `${e.destinationIp}:${e.destinationPort}`),
    })),
    ...s.endpointProcessEvents.map((e) => row('DeviceProcessEvents', e.id, e.timestamp, {
      EventType: e.type, Account: e.recipientId, Host: e.deviceId, DeviceId: e.deviceId, Image: e.imagePath, CommandLine: e.commandLine, ParentProcess: e.parentProcessName,
      ProcessId: e.processName, ParentProcessId: e.parentProcessName,
      Result: 'success', RelatedEventIds: related(e), Detail: e.commandLine,
    })),
    // Background mail/network/endpoint telemetry (benign context, retries, similar-brand senders).
    ...(s.backgroundEvents || []).map((e) => row(e.table, e.id, e.timestamp, e.fields)),
  ];
  return {
    ...m03eBuildDataset({
      caseId: MODULE_SEVEN_CASE_ID,
      day: s.start.slice(0, 10),
      events,
      identities: ['acct-63', 'acct-82', 'acct-17', ...s.backgroundContext.accounts.filter((account) => account !== 'acct-17')].map((account) => ({ Account: account, DisplayName: account, Type: 'User', Department: 'Finance', Owner: '—', Privileged: 'No', UsualSourceIp: '—', Notes: '' })),
      ips: [
        { SourceIp: '203.0.113.88', Type: 'External', Country: '—', Asn: 'Unclassified hosting', FirstSeen: '2026-09-27 10:08', Reputation: 'No reputation data' },
        { SourceIp: '198.51.100.24', Type: 'External', Country: '—', Asn: 'Northwind payroll SaaS', FirstSeen: '2025-02-01 08:00', Reputation: 'Known business service' },
        ...s.backgroundContext.ips,
      ],
      watchlists: {},
      alerts: [
        { id: 'ALT-7101', time: '2026-09-27T10:03:05Z', severity: 'Medium', title: 'Inbound message failed DMARC alignment', entities: [message.from.address], rule: 'Mail gateway: DMARC fail on an external message', query: 'EmailEvents\n| where Dmarc == "fail"' },
        ...s.backgroundContext.alerts,
      ],
    }),
    now: s.end,
  };
}());
const MODULE_SEVEN_DEVICES = [
  { id: 'ws-517', hostname: 'ws-517', platform: 'Windows 11', role: 'User workstation', owner: 'acct-63', zone: 'CORP-USER', status: 'Online' },
  { id: 'ws-204', hostname: 'ws-204', platform: 'Windows 11', role: 'User workstation', owner: 'acct-17', zone: 'CORP-USER', status: 'Online' },
];
const MODULE_SEVEN_TOOL_FIXTURES = {
  m04: SocConsoleTools.m04Fixture({ id: SocM07AssessmentData.scenario.id, caseId: MODULE_SEVEN_CASE_ID, end: SocM07AssessmentData.scenario.end, data: MODULE_SEVEN_CONSOLE_DATA }),
  m05: SocConsoleTools.m05Fixture({ id: SocM07AssessmentData.scenario.id, stateKey: 'm07-endpoint-tools-v1', devices: MODULE_SEVEN_DEVICES, data: MODULE_SEVEN_CONSOLE_DATA }),
  m06: SocConsoleTools.m06Fixture({
    id: SocM07AssessmentData.scenario.id,
    lead: { id: 'M07-LEAD-001', type: 'suspected_delivery_chain', device: 'ws-517', account: 'acct-63', taskName: '—', observation: 'An external invoice message failed DMARC alignment and may have reached a user.' },
    devices: ['ws-517', 'ws-204'], data: MODULE_SEVEN_CONSOLE_DATA, timeStart: SocM07AssessmentData.scenario.start, timeEnd: SocM07AssessmentData.scenario.end,
  }),
};

function moduleSevenM04Tools() {
  moduleSevenState.tools ||= {};
  if (!moduleSevenState.tools.m04?.schemaVersion) moduleSevenState.tools.m04 = SocM04AssessmentState.normalize({ assessment: moduleSevenState.tools.m04 }, MODULE_SEVEN_TOOL_FIXTURES.m04).assessment;
  return moduleSevenState.tools.m04;
}

const MODULE_SEVEN_CONSOLE = (() => {
  const base = { save: () => moduleSevenSave(), rerender: () => moduleSevenRenderAssessmentPanel(), console: () => m03eState('m07') };
  const tool = (key, normalize) => SocConsoleTools.embedded(() => moduleSevenState, key, normalize, MODULE_SEVEN_TOOL_FIXTURES[key], () => moduleSevenSave());
  return SocConsoleTools.mount('m07', {
    data: MODULE_SEVEN_CONSOLE_DATA,
    stateRoot: () => moduleSevenState,
    save: () => moduleSevenSave(),
    title: 'SIEM & NETWORK / EMAIL ANALYSIS',
    ariaLabel: 'Module 07 network and email assessment console',
    sourceMappings: {
      EmailEvents: { native: 'Mail gateway message trace (JSON)', fields: [['received', 'TimeGenerated'], ['recipient', 'Account'], ['subject', 'Subject'], ['from', 'Sender'], ['return_path', 'ReturnPath'], ['reply_to', 'ReplyTo'], ['spf', 'Spf'], ['dkim', 'Dkim'], ['dmarc', 'Dmarc'], ['delivery', 'Result']] },
      EmailInteractionEvents: { native: 'Mailbox interaction audit (JSON)', fields: [['timestamp', 'TimeGenerated'], ['recipient', 'Account'], ['device', 'DeviceId'], ['action', 'EventType'], ['url_id', 'UrlId']] },
      DnsEvents: { native: 'Resolver query log (text)', fields: [['ts', 'TimeGenerated'], ['client', 'DeviceId'], ['query', 'Domain'], ['answers', 'Answers']] },
      TlsEvents: { native: 'TLS session log (JSON)', fields: [['ts', 'TimeGenerated'], ['client', 'DeviceId'], ['server_ip', 'DestinationIp'], ['port', 'DestinationPort'], ['sni', 'Domain']] },
      FirewallEvents: { native: 'Perimeter firewall flows (key=value)', fields: [['ts', 'TimeGenerated'], ['src', 'SourceIp'], ['dst', 'DestinationIp'], ['dport', 'DestinationPort'], ['action', 'Result']] },
      ProxyEvents: { native: 'Web proxy access log (text)', fields: [['ts', 'TimeGenerated'], ['client', 'DeviceId'], ['url', 'Url'], ['status', 'Result']] },
      DeviceProcessEvents: { native: 'EDR process telemetry (JSON)', fields: [['timestamp', 'TimeGenerated'], ['device', 'DeviceId'], ['user', 'Account'], ['image', 'Image'], ['command_line', 'CommandLine'], ['parent', 'ParentProcess']] },
      EmailUrlEvents: { native: 'URL-protection verdict log (JSON)', fields: [['ts', 'TimeGenerated'], ['recipient', 'Account'], ['url', 'Url'], ['verdict', 'Verdict'], ['category', 'Category']] },
      EmailAttachmentEvents: { native: 'Attachment scan verdicts (JSON)', fields: [['ts', 'TimeGenerated'], ['recipient', 'Account'], ['file', 'FileName'], ['verdict', 'Verdict']] },
    },
    packs: [
      { id: 'm04', ctx: { ...base, assessment: moduleSevenM04Tools, fixture: MODULE_SEVEN_TOOL_FIXTURES.m04 } },
      { id: 'm05', ctx: { ...base, fixture: MODULE_SEVEN_TOOL_FIXTURES.m05, ...tool('m05', SocM05AssessmentState.normalize) } },
      { id: 'm06', ctx: { ...base, fixture: MODULE_SEVEN_TOOL_FIXTURES.m06, ...tool('m06', SocM06AssessmentState.normalize) } },
      { id: 'm07', ctx: {
        ...base, fixture: SocM07AssessmentData, ui: { networkFilters: moduleSevenAssessmentNetworkFilters },
        box: { get state() { return moduleSevenAssessmentState; }, set state(value) { moduleSevenAssessmentState = value; } },
        store: (next) => SocM07AssessmentState.save(moduleSevenUser, next, SocM07AssessmentData),
      } },
    ],
    caseView: () => moduleSevenCaseTicket(),
    caseBadge: () => (moduleSevenState.caseRecord.submitted ? ' <i class="ri-checkbox-circle-fill" aria-hidden="true"></i>' : ''),
  });
})();

// Practice It uses a distinct message/network case and a separate action
// store, while retaining the same mail, network, SIEM, endpoint, and hunt tools.
const MODULE_SEVEN_GUIDED_LAB_ID = 'm07-guided-shared-file-case-v1';
const MODULE_SEVEN_GUIDED_REPLACEMENTS = {
  'M07-ASSESS-2026-09-27': 'M07-GUIDED-2026-09-27', 'm07-network-email-assessment-v1': 'm07-guided-mail-network-actions-v1',
  'M07-GROUP-DELIVERED': 'M07-GL-GROUP-DELIVERED', 'M07-GROUP-BLOCKED': 'M07-GL-GROUP-BLOCKED',
  'M07-MSG-001': 'M07-GL-MSG-301', 'M07-URL-001': 'M07-GL-URL-302', 'M07-REDIRECT-001': 'M07-GL-REDIRECT-303', 'M07-REDIRECT-002': 'M07-GL-REDIRECT-304', 'M07-ATTACH-001': 'M07-GL-ATTACH-305',
  'M07-DELIVERY-001': 'M07-GL-DELIVERY-311', 'M07-DELIVERY-002': 'M07-GL-DELIVERY-312', 'M07-QR-014': 'M07-GL-RECIPIENT-313',
  'M07-DNS-001': 'M07-GL-DNS-321', 'M07-TLS-001': 'M07-GL-TLS-331', 'M07-FW-001': 'M07-GL-FW-341', 'M07-PROXY-001': 'M07-GL-PROXY-351',
  'M07-DNS-002': 'M07-GL-DNS-322', 'M07-TLS-002': 'M07-GL-TLS-332', 'M07-FW-002': 'M07-GL-FW-342', 'M07-PROXY-002': 'M07-GL-PROXY-352',
  'M07-PROC-001': 'M07-GL-PROC-361', 'M07-PROC-002': 'M07-GL-PROC-362',
  'acct-63': 'acct-91', 'acct-82': 'acct-97', 'acct-17': 'acct-55', 'ws-517': 'ws-733', 'ws-204': 'ws-208',
  '203.0.113.88': '192.0.2.211', '198.51.100.24': '203.0.113.65', '192.0.2.57': '10.20.4.20', '192.0.2.84': '10.20.4.88',
  'invoice-qr.example': 'doc-access.example', 'payroll.northwind.example': 'hr.paperless-share.example', 'northwind-billing.example': 'paperless-share.example',
  'mailer.northwind-billing.example': 'notify.paperless-share.example', 'billing@northwind-billing.example': 'notice@paperless-share.example',
  'bounce@mailer.northwind-billing.example': 'bounce@notify.paperless-share.example', '7f3a': 'c91d',
  ['a'.repeat(64)]: 'd'.repeat(64), ['b'.repeat(64)]: 'e'.repeat(64), ['c'.repeat(64)]: 'f'.repeat(64),
  '2026-09-27T10:': '2026-09-27T11:',
};
function moduleSevenGuidedReplace(value) {
  if (typeof value === 'string') return Object.entries(MODULE_SEVEN_GUIDED_REPLACEMENTS).reduce((result, [from, to]) => result.split(from).join(to), value);
  if (Array.isArray(value)) return value.map(moduleSevenGuidedReplace);
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([key, item]) => [moduleSevenGuidedReplace(key), moduleSevenGuidedReplace(item)]));
  return value;
}
const MODULE_SEVEN_GUIDED_FIXTURE = moduleSevenGuidedReplace(JSON.parse(JSON.stringify(SocM07AssessmentData)));
MODULE_SEVEN_GUIDED_FIXTURE.scenario.stateKey = 'm07-guided-mail-network-actions-v1';
MODULE_SEVEN_GUIDED_FIXTURE.scenario.start = '2026-09-27T11:00:00Z';
MODULE_SEVEN_GUIDED_FIXTURE.scenario.end = '2026-09-27T11:20:00Z';
MODULE_SEVEN_GUIDED_FIXTURE.scenario.fixedAt = '2026-09-27T11:20:00Z';
Object.assign(MODULE_SEVEN_GUIDED_FIXTURE.scenario.messages[0], {
  subject: 'Shared file expires today',
  from: { displayName: 'Paperless Share', address: 'notice@paperless-share.example' },
  replyTo: 'help@paperless-share.example', returnPath: 'bounce@notify.paperless-share.example',
  headerMessageId: '<share-notice-301@notify.paperless-share.example>',
  authentication: { spf: 'fail', dkim: 'pass', dmarc: 'fail', aligned: false },
});
MODULE_SEVEN_GUIDED_FIXTURE.scenario.messages[0].urls[0].original = 'https://document-view.example/notice/c91d';
MODULE_SEVEN_GUIDED_FIXTURE.scenario.messages[0].urls[0].redirects = [
  { id: 'M07-GL-REDIRECT-303', status: 302, url: 'https://document-view.example/r/c91d' },
  { id: 'M07-GL-REDIRECT-304', status: 200, url: 'https://doc-access.example/shared/c91d' },
];
Object.assign(MODULE_SEVEN_GUIDED_FIXTURE.scenario.messages[0].attachments[0], { fileName: 'shared-file-notice.html', mediaType: 'text/html', sizeBytes: 24576, sha256: 'd'.repeat(64) });
MODULE_SEVEN_GUIDED_FIXTURE.scenario.networkEvents.find((event) => event.id === 'M07-GL-DNS-321').domain = 'doc-access.example';
MODULE_SEVEN_GUIDED_FIXTURE.scenario.networkEvents.find((event) => event.id === 'M07-GL-TLS-331').sni = 'doc-access.example';
MODULE_SEVEN_GUIDED_FIXTURE.scenario.networkEvents.find((event) => event.id === 'M07-GL-PROXY-351').url = 'https://doc-access.example/shared/c91d';
MODULE_SEVEN_GUIDED_FIXTURE.scenario.networkEvents.find((event) => event.id === 'M07-GL-DNS-322').domain = 'hr.paperless-share.example';
MODULE_SEVEN_GUIDED_FIXTURE.scenario.networkEvents.find((event) => event.id === 'M07-GL-TLS-332').sni = 'hr.paperless-share.example';
MODULE_SEVEN_GUIDED_FIXTURE.scenario.networkEvents.find((event) => event.id === 'M07-GL-PROXY-352').url = 'https://hr.paperless-share.example/portal';
MODULE_SEVEN_GUIDED_FIXTURE.scenario.endpointProcessEvents[0].commandLine = 'chrome.exe https://doc-access.example/shared/c91d';
MODULE_SEVEN_GUIDED_FIXTURE.scenario.endpointProcessEvents[1].commandLine = 'msedge.exe https://hr.paperless-share.example/portal';
MODULE_SEVEN_GUIDED_FIXTURE.scenario.packetSamples.forEach((sample) => { sample.sampleText = sample.sampleText.replaceAll('invoice-qr.example', 'doc-access.example').replaceAll('203.0.113.88', '192.0.2.211').replaceAll('/invoice/c91d', '/shared/c91d'); });
MODULE_SEVEN_GUIDED_FIXTURE.scenario.expectedTruth.confirmed = [
  'The shared-file expiry notice reached acct-91 on ws-733; the copy addressed to acct-97 was blocked by the gateway.',
  'acct-91 opened the message. The subsequent lookup for doc-access.example resolved to 192.0.2.211, followed by TLS with matching SNI.',
];
MODULE_SEVEN_GUIDED_FIXTURE.scenario.expectedTruth.unconfirmed = [
  'Endpoint execution is not established by the available browser process record.',
  'Credential entry or credential compromise is not established by the mail and network evidence.',
];
MODULE_SEVEN_GUIDED_FIXTURE.scenario.expectedTruth.incidentChain = [
  { step: 'message_delivery', status: 'confirmed', recipientIds: ['acct-91'], evidence: 'M07-GL-DELIVERY-311' },
  { step: 'recipient_open', status: 'confirmed', recipientIds: ['acct-91'], evidence: 'M07-GL-RECIPIENT-313' },
  { step: 'dns_resolution', status: 'confirmed', domain: 'doc-access.example', address: '192.0.2.211', evidence: 'M07-GL-DNS-321' },
  { step: 'tls_connection', status: 'confirmed', address: '192.0.2.211', sni: 'doc-access.example', evidence: 'M07-GL-TLS-331' },
  { step: 'endpoint_execution', status: 'unverified', evidence: null },
  { step: 'credential_compromise', status: 'unverified', evidence: null },
];
// Practice It background telemetry is generated from its own world (people, devices, domains, addresses, hour),
// not from the assessment rows, so no EventId, entity or indicator is shared between the two cases.
const MODULE_SEVEN_GUIDED_BACKGROUND = SocM07AssessmentData.buildBackground(SocM07AssessmentData.guidedBackgroundWorld);
MODULE_SEVEN_GUIDED_FIXTURE.scenario.backgroundEvents = MODULE_SEVEN_GUIDED_BACKGROUND.events;
MODULE_SEVEN_GUIDED_FIXTURE.scenario.backgroundContext = { accounts: MODULE_SEVEN_GUIDED_BACKGROUND.accounts, ips: MODULE_SEVEN_GUIDED_BACKGROUND.ips, alerts: MODULE_SEVEN_GUIDED_BACKGROUND.alerts };
MODULE_SEVEN_GUIDED_FIXTURE.scenario.expectedTruth.benignBackgroundEventIds = MODULE_SEVEN_GUIDED_BACKGROUND.truth.benignBackgroundEventIds;
MODULE_SEVEN_GUIDED_FIXTURE.scenario.expectedTruth.alertDispositions = MODULE_SEVEN_GUIDED_BACKGROUND.truth.alertDispositions;


function moduleSevenGuidedBuildConsoleData() {
  const s = MODULE_SEVEN_GUIDED_FIXTURE.scenario;
  const message = s.messages[0];
  const row = (source, id, time, fields) => m03eRow(source, id, time.slice(0, 10), time.slice(11, 19), fields);
  const related = (event) => [event.relatedRecipientEventId, event.relatedDnsEventId, event.relatedTlsEventId, event.relatedProxyEventId].filter(Boolean);
  const events = [
    ...s.deliveryEvents.map((event) => row('EmailEvents', event.id, event.timestamp, { EventType: 'message_delivery', Account: event.recipientId, Subject: message.subject, Sender: message.from.address, ReturnPath: message.returnPath, ReplyTo: message.replyTo, Spf: message.authentication.spf, Dkim: message.authentication.dkim, Dmarc: message.authentication.dmarc, Result: event.status, NetworkMessageId: event.messageId, Detail: `${message.subject} from ${message.from.address}` })),
    ...s.recipientEvents.map((event) => row('EmailInteractionEvents', event.id, event.timestamp, { EventType: event.type, Account: event.recipientId, Host: event.deviceId, DeviceId: event.deviceId, NetworkMessageId: event.messageId, UrlId: event.urlId, Result: 'observed', Detail: `${event.type} on ${event.deviceId}` })),
    ...s.networkEvents.map((event) => row({ dns_query: 'DnsEvents', tls_session: 'TlsEvents', firewall_flow: 'FirewallEvents', proxy_request: 'ProxyEvents' }[event.type] || 'NetworkEvents', event.id, event.timestamp, { EventType: event.type, Account: event.recipientId, Host: event.deviceId, DeviceId: event.deviceId, Domain: event.domain || event.sni || '', Answers: (event.answers || []).join(', '), SourceIp: event.sourceIp || '', DestinationIp: event.destinationIp || '', DestinationPort: event.destinationPort || '', Url: event.url || '', Result: event.action || event.status || 'observed', RelatedEventIds: related(event), Detail: event.url || (event.domain ? `${event.domain} → ${(event.answers || []).join(', ')}` : `${event.destinationIp}:${event.destinationPort}`) })),
    ...s.endpointProcessEvents.map((event) => row('DeviceProcessEvents', event.id, event.timestamp, { EventType: event.type, Account: event.recipientId, Host: event.deviceId, DeviceId: event.deviceId, Image: event.imagePath, CommandLine: event.commandLine, ParentProcess: event.parentProcessName, ProcessId: event.processName, ParentProcessId: event.parentProcessName, Result: 'success', RelatedEventIds: related(event), Detail: event.commandLine })),
    ...(s.backgroundEvents || []).map((event) => row(event.table, event.id, event.timestamp, event.fields)),
  ];
  const person = (account) => ({ Account: account, DisplayName: account, Type: 'User', Department: 'Finance', Owner: '—', Privileged: 'No', UsualSourceIp: '—', Notes: '' });
  return { ...m03eBuildDataset({ caseId: 'CASE-070748', day: s.start.slice(0, 10), events,
    identities: ['acct-91', 'acct-97', 'acct-55', ...s.backgroundContext.accounts.filter((account) => account !== 'acct-55')].map(person),
    ips: [{ SourceIp: '192.0.2.211', Type: 'External', Country: '—', Asn: 'Unclassified file-hosting test range', FirstSeen: '2026-09-27 11:08', Reputation: 'No reputation data' }, { SourceIp: '203.0.113.65', Type: 'External', Country: '—', Asn: 'Paperless Share HR portal', FirstSeen: '2025-02-01 08:00', Reputation: 'Known business service' }, ...s.backgroundContext.ips],
    watchlists: {}, alerts: [{ id: 'ALT-7481', time: '2026-09-27T11:03:05Z', severity: 'Medium', title: 'Shared-file notice failed DMARC alignment', entities: ['notice@paperless-share.example'], rule: 'Mail gateway: DMARC fail on an external message', query: 'EmailEvents\n| where Dmarc == "fail"' }, ...s.backgroundContext.alerts],
  }), now: s.end };
}
const MODULE_SEVEN_GUIDED_CONSOLE_DATA = moduleSevenGuidedBuildConsoleData();
const MODULE_SEVEN_GUIDED_DEVICES = [
  { id: 'ws-733', hostname: 'ws-733', platform: 'Windows 11', role: 'User workstation', owner: 'acct-91', zone: 'CORP-USER', status: 'Online' },
  { id: 'ws-208', hostname: 'ws-208', platform: 'Windows 11', role: 'User workstation', owner: 'acct-55', zone: 'CORP-USER', status: 'Online' },
];
const MODULE_SEVEN_GUIDED_TOOL_FIXTURES = {
  m04: SocConsoleTools.m04Fixture({ id: MODULE_SEVEN_GUIDED_FIXTURE.scenario.id, caseId: 'CASE-070748', end: MODULE_SEVEN_GUIDED_FIXTURE.scenario.end, data: MODULE_SEVEN_GUIDED_CONSOLE_DATA }),
  m05: SocConsoleTools.m05Fixture({ id: MODULE_SEVEN_GUIDED_FIXTURE.scenario.id, stateKey: 'm07-guided-endpoint-tools-v1', devices: MODULE_SEVEN_GUIDED_DEVICES, data: MODULE_SEVEN_GUIDED_CONSOLE_DATA }),
  m06: SocConsoleTools.m06Fixture({ id: MODULE_SEVEN_GUIDED_FIXTURE.scenario.id, lead: { id: 'M07-GUIDED-LEAD-001', type: 'suspected_delivery_chain', device: 'ws-733', account: 'acct-91', taskName: '—', observation: 'An external shared-file message failed DMARC alignment and may have reached a user.' }, devices: ['ws-733', 'ws-208'], data: MODULE_SEVEN_GUIDED_CONSOLE_DATA, timeStart: MODULE_SEVEN_GUIDED_FIXTURE.scenario.start, timeEnd: MODULE_SEVEN_GUIDED_FIXTURE.scenario.end }),
};
let moduleSevenGuidedState = null;
let moduleSevenGuidedAssessmentState = null;
let moduleSevenGuidedUser = null;
let moduleSevenGuidedNetworkFilters = {};
function moduleSevenGuidedLoad(user) {
  moduleSevenGuidedUser = user;
  const defaults = { console: {}, tools: {}, caseRecord: { caseId: 'CASE-070748', scenarioId: MODULE_SEVEN_GUIDED_FIXTURE.scenario.id, status: 'New', affectedUser: '', affectedDevice: '', severity: '', disposition: '', escalation: '', escalateTo: '', notes: '', findings: {}, submitted: false, actionHistory: [] }, guideOpen: true };
  moduleSevenGuidedState = LabRuntime.loadCaseState(MODULE_SEVEN_GUIDED_LAB_ID, 'soc-07', user, defaults);
  moduleSevenGuidedState.caseRecord = { ...defaults.caseRecord, ...(moduleSevenGuidedState.caseRecord || {}) };
  if (moduleSevenGuidedState.guideStep == null) moduleSevenGuidedState.guideStep = 0;
  moduleSevenGuidedState.tools = moduleSevenMigrateLegacyHosts(moduleSevenGuidedState.tools || {});
  moduleSevenGuidedState.caseRecord.affectedDevice = moduleSevenMigrateLegacyHosts(moduleSevenGuidedState.caseRecord.affectedDevice);
  moduleSevenGuidedState.tools.m04 = SocM04AssessmentState.normalize({ assessment: moduleSevenGuidedState.tools.m04 }, MODULE_SEVEN_GUIDED_TOOL_FIXTURES.m04).assessment;
  moduleSevenGuidedState.tools.m05 = SocM05AssessmentState.normalize(moduleSevenGuidedState.tools.m05, MODULE_SEVEN_GUIDED_TOOL_FIXTURES.m05);
  moduleSevenGuidedState.tools.m06 = SocM06AssessmentState.normalize(moduleSevenGuidedState.tools.m06, MODULE_SEVEN_GUIDED_TOOL_FIXTURES.m06);
  moduleSevenGuidedAssessmentState = SocM07AssessmentState.load(user, MODULE_SEVEN_GUIDED_FIXTURE);
  if (moduleSevenGuidedState.legacyComplete == null) moduleSevenGuidedState.legacyComplete = moduleSevenGuidedChecks().every((check) => check[2]);
}
function moduleSevenGuidedSave() { if (moduleSevenGuidedUser && moduleSevenGuidedState) LabRuntime.saveCaseState(MODULE_SEVEN_GUIDED_LAB_ID, 'soc-07', moduleSevenGuidedUser, moduleSevenGuidedState); }
function moduleSevenGuidedM04Tools() { return moduleSevenGuidedState.tools.m04; }
function moduleSevenGuidedM07Store(state) { moduleSevenGuidedAssessmentState = SocM07AssessmentState.save(moduleSevenGuidedUser, state, MODULE_SEVEN_GUIDED_FIXTURE); moduleSevenGuidedSave(); }
function moduleSevenGuidedCaseSpec() {
  return { caseId: 'CASE-070748', incidentIds: ['INC-071056'], ticketType: 'Shared-file phishing exposure · Messaging Security', userOptions: [{ id: 'acct-91', text: 'acct-91 · delivered/clicked' }, { id: 'acct-97', text: 'acct-97 · gateway blocked' }, { id: 'acct-55', text: 'acct-55 · HR baseline' }], deviceOptions: [{ id: 'ws-733', text: 'ws-733 · clicked user device' }, { id: 'ws-208', text: 'ws-208 · HR portal baseline' }], departmentOptions: [{ id: 'messaging-security', text: 'Messaging Security' }, { id: 'tier2-soc', text: 'Tier 2 SOC' }, { id: 'identity-response', text: 'Identity Response' }], formId: 'm07-guided-case', saveAttr: 'data-m07-guided-save-case', submitAttr: 'data-m07-guided-submit-case', panelId: 'm07-guided-case-panel', notesPlaceholder: 'Document message authentication, delivery scope, click-to-network correlation, and unverified endpoint/credential outcomes.' };
}
// Instant Practice It score: each analyst competency counts equally.
function moduleSevenGuidedScoreItems() {
  const action = moduleSevenGuidedAssessmentState;
  const cr = moduleSevenGuidedState.caseRecord;
  const selected = new Set((action.evidenceChanges || []).filter((entry) => entry.operation === 'add').map((entry) => entry.eventId));
  const network = MODULE_SEVEN_GUIDED_FIXTURE.scenario.networkEvents;
  const reviewed = new Set(action.reviewedNetworkEventIds || []);
  const incident = (action.incidentLinks || []).at(-1);
  return [
    ['Reviewed the reported message', (action.reviewedMessageIds || []).includes('M07-GL-MSG-301')],
    ['Confirmed delivered versus blocked recipients', (action.actionHistory || []).some((entry) => entry.type === 'recipient_search')],
    ['Correlated the click with its DNS and TLS records', ['M07-GL-RECIPIENT-313', 'M07-GL-DNS-321', 'M07-GL-TLS-331'].every((id) => selected.has(id) || reviewed.has(id))],
    ['Ruled out the HR lookalike traffic', [...reviewed].some((id) => network.find((event) => event.id === id)?.benignLookalike === true)],
    ['Linked only supported evidence to the incident', Boolean(incident && !incident.eventIds.some((id) => network.find((event) => event.id === id)?.benignLookalike))],
    ['Scoped the ticket to the clicked user and device', cr.affectedUser === 'acct-91' && cr.affectedDevice === 'ws-733'],
  ];
}
function moduleSevenGuidedSubmit() {
  const cr = moduleSevenGuidedState.caseRecord;
  if (cr.submitted) return;
  const at = new Date().toISOString();
  if (caseRecordMissing(cr, moduleSevenGuidedCaseSpec()).length) {
    cr.showMissing = true;
  } else {
    const result = practiceResult(moduleSevenGuidedScoreItems());
    cr.showMissing = false;
    cr.practiceResult = result;
    cr.actionHistory.push({ action: `Practice scored ${result.score}% (${result.passed ? 'pass' : 'not passed'})`, at });
    if (result.passed) {
      cr.submitted = true;
      cr.submittedAt = at;
      moduleSevenGuidedState.guideCollapsed = true;
    }
  }
  moduleSevenGuidedSave();
  moduleSevenRenderGuidedPanel();
  requestAnimationFrame(() => document.querySelector('[id$="m07-guided-case-panel"]')?.focus());
}
function moduleSevenGuidedChecks() {
  const action = moduleSevenGuidedAssessmentState;
  const selected = new Set((action.evidenceChanges || []).filter((entry) => entry.operation === 'add').map((entry) => entry.eventId));
  const network = MODULE_SEVEN_GUIDED_FIXTURE.scenario.networkEvents;
  const benignReviewed = (action.reviewedNetworkEventIds || []).some((id) => network.find((event) => event.id === id)?.benignLookalike === true);
  const incident = (action.incidentLinks || []).at(-1);
  return [
    ['exposure', 'Review the message and confirm the delivered versus blocked recipient scope.', (action.reviewedMessageIds || []).includes('M07-GL-MSG-301') && (action.actionHistory || []).some((entry) => entry.type === 'recipient_search')],
    ['network', 'Correlate the click with the matching DNS and TLS destination; review the HR lookalike.', ['M07-GL-RECIPIENT-313', 'M07-GL-DNS-321', 'M07-GL-TLS-331'].every((id) => selected.has(id) || (action.reviewedNetworkEventIds || []).includes(id)) && benignReviewed],
    ['case', 'Link the supported evidence to an incident and state what remains unverified in your ticket.', Boolean(incident && !incident.eventIds.some((id) => network.find((event) => event.id === id)?.benignLookalike) && moduleSevenGuidedState.caseRecord.notes?.trim())],
  ];
}
function moduleSevenGuidedSteps() {
  return [
    { title: 'Read the ITSM ticket', body: 'Open the ITSM tab and review the fields this investigation needs you to resolve.', lookFor: 'The affected user and device, severity, disposition, escalation, findings, and work notes.', lab: 'Ticket fields: scope and handoff', tab: 'case', target: '.m01-ticket-id' },
    { title: 'Start from the lead', body: 'Treat the alert or seed observation as a lead to test, not a verdict.', lookFor: 'What the initial signal establishes and what it leaves open.', lab: 'Ticket field: Findings', target: 'tr[data-m03e-select$=":alert:ALT-7481"], [data-m07-assessment-email] .m07-assessment-message, .m01-ticket-notes' },
    { title: 'Correlate the records', body: 'Follow the related records across the console and compare the suspicious activity with its baseline.', lookFor: 'Which source identifies the activity and which records corroborate timing, scope, or context.', lab: 'Ticket fields: Affected User, Affected Device, Findings', target: '.m07-assessment-network-results, .m07-assessment-delivery, .m03e-table-wrap, .m01-ticket-grid' },
    { title: 'Separate source from contributing evidence', body: 'A correlated record can strengthen the timeline even when it is not the originating source.', lookFor: 'Whether each record shows where activity began or only confirms that it happened.', lab: 'Ticket field: Findings', target: '[data-m07-evidence-tray], .m03e-table-wrap, .m01-ticket-notes' },
    { title: 'Scope and decide', body: 'Choose a severity, disposition, and escalation that match the evidence and confirmed scope.', lookFor: 'The difference between confirmed impact and unresolved questions.', lab: 'Ticket fields: Severity, Disposition, Escalation, Department', tab: 'case', target: '.m01-ticket-grid' },
    { title: 'Write the handoff and submit', body: 'Summarize the evidence, scope, uncertainty, and next action in work notes, then submit the ITSM ticket.', lookFor: 'A concise record another analyst can act on.', lab: 'Ticket field: Work Notes · Submit completes this Guided Lab', tab: 'case', target: '.m01-ticket-actions' },
  ];
}
function moduleSevenGuidedDebrief() {
  const cr = moduleSevenGuidedState.caseRecord;
  const fields = [['Affected User', cr.affectedUser], ['Affected Device', cr.affectedDevice], ['Severity', cr.severity], ['Disposition', cr.disposition], ['Escalation', cr.escalation], ['Department', cr.escalateTo], ['Findings', Object.keys(cr.findings || {}).length], ['Work Notes', cr.notes]].map(([name, value]) => ({ name, status: !value ? 'missed' : name === 'Findings' || name === 'Affected Device' ? 'contributing' : 'captured', note: !value ? 'Not recorded in the submitted ticket.' : name === 'Findings' || name === 'Affected Device' ? 'Contributes context to the case timeline.' : 'Recorded in the submitted ticket.' }));
  return guidedLabDebrief({ story: 'The message trace supports exposure for the delivered and clicked mailbox while the second recipient was blocked. Matching the message URL with DNS and TLS supports the network trail; the HR portal is a benign comparison, and endpoint or credential impact remains unverified.', fields, handoff: 'Include the primary evidence, corroborating records, confirmed scope, unresolved questions, and a proportionate next action.' });
}
function moduleSevenGuidedGuide() {
  const item = moduleSevenGuidedSteps()[Math.min(moduleSevenGuidedState.guideStep, moduleSevenGuidedSteps().length - 1)] || {};
  const consoleState = m03eState('m07-guided');
  const tabLabel = item.tab === 'case' ? 'ITSM Ticket' : item.tab || '';
  const moveTab = !moduleSevenGuidedState.caseRecord.submitted && item.tab && consoleState.tab !== item.tab;
  return `${guidedLabGuide('m07g', moduleSevenGuidedSteps(), { step: moduleSevenGuidedState.guideStep, docked: moduleSevenGuidedState.caseRecord.submitted ? moduleSevenGuidedState.guideCollapsed !== false : (moduleSevenGuidedState.guideCollapsed === true || moduleSevenGuidedState.guideOpen === false), prefix: 'm07g', submitted: moduleSevenGuidedState.caseRecord.submitted, debriefHtml: moduleSevenGuidedDebrief() })}
    ${moveTab || moduleSevenGuidedState.caseRecord.submitted ? `<div class="m03e-guide-controls" role="status">${moveTab ? `<button type="button" class="m03e-guide-go" data-m07g-guide-tab="${esc(item.tab)}">Go to ${esc(tabLabel)}</button>` : ''}${moduleSevenGuidedState.caseRecord.submitted ? '<span>Ticket submitted — practice complete</span>' : ''}</div>` : ''}`;
}
function moduleSevenGuidedRestart() {
  const cr = moduleSevenGuidedState.caseRecord;
  moduleSevenGuidedState.caseRecord = { ...cr, status: 'New', affectedUser: '', affectedDevice: '', severity: '', disposition: '', escalation: '', escalateTo: '', findings: {}, notes: '', submitted: false, submittedAt: '', practiceResult: null, showMissing: false, actionHistory: [] };
  moduleSevenGuidedState.guideStep = 0;
  moduleSevenGuidedState.guideCollapsed = false;
  moduleSevenGuidedState.guideOpen = true;
  moduleSevenGuidedSave();
  moduleSevenRenderGuidedPanel();
}
function moduleSevenPositionGuidedGuide(root, host) {
  const tip = root?.querySelector('#m07g-learn-tip');
  const workspace = host?.querySelector('.m03e-workspace');
  if (!tip || !workspace) return;
  if (moduleSevenGuidedState.caseRecord.submitted || moduleSevenGuidedState.guideCollapsed === true || moduleSevenGuidedState.guideOpen === false) {
    host.querySelector('header')?.append(tip);
    consoleGuidePosition(tip, workspace, null);
  } else {
    workspace.prepend(tip);
    consoleGuidePosition(tip, workspace, null);
  }
}
M03E_AFTER_RENDER['m07-guided'] = function () {
  const root = document.getElementById('m07-guided-lab-dynamic');
  const host = document.getElementById('m03e-console-m07-guided');
  if (!root || !host) return;
  if (!root.querySelector('#m07g-learn-tip')) {
    const tpl = document.createElement('template');
    tpl.innerHTML = moduleSevenGuidedGuide();
    const fresh = tpl.content.querySelector('#m07g-learn-tip');
    if (fresh) root.prepend(fresh);
  }
  moduleSevenPositionGuidedGuide(root, host);
};

const MODULE_SEVEN_GUIDED_CONSOLE = (() => {
  const base = { save: moduleSevenGuidedSave, rerender: () => moduleSevenRenderGuidedPanel(), console: () => m03eState('m07-guided') };
  const tool = (key, normalize) => SocConsoleTools.embedded(() => moduleSevenGuidedState, key, normalize, MODULE_SEVEN_GUIDED_TOOL_FIXTURES[key], moduleSevenGuidedSave);
  return SocConsoleTools.mount('m07-guided', {
    data: MODULE_SEVEN_GUIDED_CONSOLE_DATA, stateRoot: () => moduleSevenGuidedState, save: moduleSevenGuidedSave,
    title: 'SIEM & NETWORK / EMAIL ANALYSIS · PRACTICE', ariaLabel: 'Module 07 guided email and network console', idPrefix: 'guided-m07',
    sourceMappings: {
      EmailEvents: { native: 'Mail gateway message trace (JSON)', fields: [['received', 'TimeGenerated'], ['recipient', 'Account'], ['subject', 'Subject'], ['from', 'Sender'], ['spf', 'Spf'], ['dkim', 'Dkim'], ['dmarc', 'Dmarc'], ['delivery', 'Result']] },
      EmailInteractionEvents: { native: 'Mailbox interaction audit (JSON)', fields: [['timestamp', 'TimeGenerated'], ['recipient', 'Account'], ['device', 'DeviceId'], ['action', 'EventType'], ['url_id', 'UrlId']] },
      DnsEvents: { native: 'Resolver query log (text)', fields: [['ts', 'TimeGenerated'], ['client', 'DeviceId'], ['query', 'Domain'], ['answers', 'Answers']] },
      TlsEvents: { native: 'TLS session log (JSON)', fields: [['ts', 'TimeGenerated'], ['client', 'DeviceId'], ['server_ip', 'DestinationIp'], ['port', 'DestinationPort'], ['sni', 'Domain']] },
      FirewallEvents: { native: 'Perimeter firewall flows (key=value)', fields: [['ts', 'TimeGenerated'], ['src', 'SourceIp'], ['dst', 'DestinationIp'], ['dport', 'DestinationPort'], ['action', 'Result']] },
      ProxyEvents: { native: 'Web proxy access log (text)', fields: [['ts', 'TimeGenerated'], ['client', 'DeviceId'], ['url', 'Url'], ['status', 'Result']] },
      DeviceProcessEvents: { native: 'EDR process telemetry (JSON)', fields: [['timestamp', 'TimeGenerated'], ['device', 'DeviceId'], ['user', 'Account'], ['image', 'Image'], ['command_line', 'CommandLine'], ['parent', 'ParentProcess']] },
      EmailUrlEvents: { native: 'URL-protection verdict log (JSON)', fields: [['ts', 'TimeGenerated'], ['recipient', 'Account'], ['url', 'Url'], ['verdict', 'Verdict'], ['category', 'Category']] },
      EmailAttachmentEvents: { native: 'Attachment scan verdicts (JSON)', fields: [['ts', 'TimeGenerated'], ['recipient', 'Account'], ['file', 'FileName'], ['verdict', 'Verdict']] },
    },
    packs: [
      { id: 'm04', ctx: { ...base, assessment: moduleSevenGuidedM04Tools, fixture: MODULE_SEVEN_GUIDED_TOOL_FIXTURES.m04 } },
      { id: 'm05', ctx: { ...base, fixture: MODULE_SEVEN_GUIDED_TOOL_FIXTURES.m05, ...tool('m05', SocM05AssessmentState.normalize) } },
      { id: 'm06', ctx: { ...base, fixture: MODULE_SEVEN_GUIDED_TOOL_FIXTURES.m06, ...tool('m06', SocM06AssessmentState.normalize) } },
      { id: 'm07', ctx: { ...base, fixture: MODULE_SEVEN_GUIDED_FIXTURE, ui: { get networkFilters() { return moduleSevenGuidedNetworkFilters; }, set networkFilters(value) { moduleSevenGuidedNetworkFilters = value; } }, box: { get state() { return moduleSevenGuidedAssessmentState; }, set state(value) { moduleSevenGuidedAssessmentState = value; } }, store: moduleSevenGuidedM07Store } },
    ],
    caseView: () => { const cr = moduleSevenGuidedState.caseRecord; const html = caseRecordPane(cr, { ...moduleSevenGuidedCaseSpec(), practiceSubmitted: true, practiceScored: true, practiceResult: cr.practiceResult, showMissing: cr.showMissing === true }); return cr.submitted ? html + '<button type="button" class="m01-reset" data-m07-guided-restart>Restart Guided Lab</button>' : html; },
  });
})();

function moduleSevenCaseTicket() {
  const cr = moduleSevenState.caseRecord;
  const spec = moduleSevenProveItSpec();
  return `${caseRecordPane(cr, {
    ...spec,
    missing: caseRecordMissing(cr, spec),
    reviewStatus: moduleSevenProveItReviewStatus(),
    beforeSubmitNote: "Check your answers first. Once you submit, you can't change the ticket until your instructor reviews it.",
    redoRequested: moduleSevenProveItRedoRequested(),
    redoHtml: moduleSevenProveItRedoFeedback(),
    showMissing: moduleSevenProveItShowMissing,
  })}`;
}

function moduleSevenAssessmentLabPanel() {
  return `<div class="m03e-panel" id="m07-prove-panel">
    <div class="m03e-brief"><p class="m03e-label">${caseRecordBriefLabel({ caseId: MODULE_SEVEN_CASE_ID, incidentIds: [MODULE_SEVEN_INCIDENT_ID] }, 'SUSPECTED DELIVERY CHAIN')}</p><p>The gateway flagged an external invoice; determine who received it, what they did, and what their device did next. Validate sender and URL, bound delivery, correlate endpoint and network evidence, separate noise, preserve artifacts, and complete the incident ticket.</p></div>
    <div class="m03e-console-host" id="m03e-console-m07">${moduleThreeConsoleHtml('m07')}</div>
  </div>`;
}

const MODULE_SEVEN_OPTIONAL_LABS = [
  { title: 'Tunnel Log Analysis — GRE Covert Channel Detection', detail: 'Independent tunnel/GRE log analysis', href: 'imported-labs/mission-next-labs/index.html#/track/splunk/module/gre-tunnel-log-analysis', labId: 'assessment-1' },
  { title: 'HTTP Log Analysis', detail: 'Web attack detection in HTTP access logs', href: 'imported-labs/mission-next-labs/index.html#/track/splunk/module/http-log-analysis', labId: 'assessment-2' },
  { title: 'FTP Log Analysis — Anonymous Access & Data Exfiltration', detail: 'Supplementary log-analysis practice', href: 'imported-labs/mission-next-labs/index.html#/track/splunk/module/ftp-log-analysis', labId: 'additional-ftp-log-analysis' },
];

function moduleSevenAdditionalLabs() {
  return `<div id="m07-additional-lab-dynamic">${missionNextOptionalLabsSection(7, MODULE_SEVEN_OPTIONAL_LABS, moduleSevenState.labProgress)}</div>`;
}

function moduleSevenLearnItMarkup() {
  return LearnItCards.render({ deck: LearnItDecks['soc-07'], step: moduleSevenState.learnItStep || 0, done: moduleSevenState.learnItStep >= LearnItDecks['soc-07'].length, viewed: moduleSevenLearnItViewed, prefix: 'm07', id: 'm07-learn-it', headingId: 'm07-learn-it-title', heading: 'Learn the key ideas', intro: 'Move through the ideas you will use in the lab.', readyText: 'Build the mental model one idea at a time.', label: 'LEARN IT', countLabel: 'ideas', readyCountLabel: `${LearnItDecks['soc-07'].length} QUICK IDEAS`, nextActionLabel: 'NEXT', finalActionLabel: 'FINISH' });
}

function viewModuleSeven(user, program) {
  moduleSevenLoad(user);
  moduleSevenGuidedLoad(user);
  const module = program.modules['soc-07'];
  const sections = moduleSevenGetSections();
  const lectureOpen = moduleSevenReviewMode || !sections[0].isComplete || moduleSevenState.learnItStep < LearnItDecks['soc-07'].length;
  const guidedLabOpen = moduleSevenReviewMode || !sections[1].isComplete;
  const assessmentLabOpen = moduleSevenReviewMode || !sections[2].isComplete;
  const reviewOpen = moduleSevenReviewMode;
  const quickNavItems = moduleSevenGetQuickNavItems();

  return `<div class="m07-shell">
    ${moduleTopbar(user, program)}
    <div class="mquick-nav-layout">
      ${moduleProgressShell(sections, { reviewMode: moduleSevenReviewMode })}
      <main class="m07-main mf-frame">
      <section class="m07-hero mf-hero" aria-labelledby="m07-title"><div><p class="m07-kicker mf-kicker">Module 07 · ${formatHandsOnDuration(module.durationMinutes)} · analysis practice</p><h1 id="m07-title">${esc(module.title)}</h1><p class="m07-lede mf-lede">Trace a suspicious shared-file notice from mail authentication and delivery through the user's network session, while keeping unverified endpoint and credential outcomes explicit.</p></div><dl class="m07-progress mf-stats" aria-label="Saved lab progress"><div><dt>Curriculum items</dt><dd>${module.lessons}</dd></div><div><dt>Guided Lab</dt><dd id="m07-guided-status">${moduleSevenGuidedState.caseRecord.submitted || moduleSevenGuidedState.legacyComplete ? 'Complete' : moduleSevenGuidedState.caseRecord.actionHistory.length ? 'In progress' : 'Not started'}</dd></div><div><dt>Assessment Lab</dt><dd id="m07-status">${moduleSevenState.completed ? 'Complete' : moduleSevenState.attempts ? 'In progress' : 'Not started'}</dd></div></dl></section>

      <details class="m07-section-collapsible mf-section" ${lectureOpen ? 'open' : ''}>
        <summary class="m07-section"><div class="m07-section-heading mf-section-heading"><span class="m07-section-badge mf-section-badge">1</span><div><p class="m07-kicker mf-kicker">Learn It</p><h2 id="m07-lecture">Email authentication and network correlation</h2></div><span class="mf-section-toggle" aria-hidden="true"><i class="ri-arrow-down-s-line"></i></span></div></summary>
        <div class="m07-section-body mf-section-body">
          <div id="m07-learn-it-root">${moduleSevenLearnItMarkup()}</div><details class="m07-deep-dive mf-deep-dive"><summary>Deep Dive · 5 lessons to read, plus reference notes and practice</summary>
          <section class="m07-objective" aria-labelledby="m07-objective-title"><i class="ri-focus-3-line" aria-hidden="true"></i><div><p class="m07-kicker">Measurable objective</p><h3 id="m07-objective-title">Analyze real-world-style network and log data and justify a defensible triage decision in your assessment write-up.</h3></div></section>
          ${moduleSevenLessons()}
          <section class="m07-section" id="m07-field-guide" aria-labelledby="m07-guide-title"><div class="m07-section-heading"><span>b</span><div><p class="m07-kicker">Field guide</p><h3 id="m07-guide-title">Follow identity, artifact, delivery, and session</h3></div></div>${moduleSevenConcepts()}<div class="m07-analysis-chain" aria-label="Email and network analysis sequence"><span>Sender identity</span><i class="ri-arrow-right-line" aria-hidden="true"></i><span>URL &amp; file</span><i class="ri-arrow-right-line" aria-hidden="true"></i><span>Delivery trace</span><i class="ri-arrow-right-line" aria-hidden="true"></i><span>DNS &amp; TLS</span><i class="ri-arrow-right-line" aria-hidden="true"></i><span>Scope &amp; response</span></div></section>
          ${moduleSevenEvidenceDesk()}
          ${moduleSevenPracticePanel()}
          ${moduleSevenVideoScript()}
          </details>
        </div>
      </details>

      <details class="m07-section-collapsible mf-section mf-lab-section" ${guidedLabOpen ? 'open' : ''}>
        <summary class="m07-section"><div class="m07-section-heading mf-section-heading"><span class="m07-section-badge mf-section-badge">2</span><div><p class="m07-kicker mf-kicker">Practice It · Guided Lab</p><h2 id="m07-guided-lab">Shared-file message and network investigation</h2></div><span class="mf-section-toggle" aria-hidden="true"><i class="ri-arrow-down-s-line"></i></span></div></summary>
        <div class="m07-section-body mf-section-body">
          <div id="m07-guided-lab-dynamic">${moduleSevenGuidedLabPanel()}</div>
        </div>
      </details>

      <details class="m07-section-collapsible mf-section" ${assessmentLabOpen ? 'open' : ''}>
        <summary class="m07-section"><div class="m07-section-heading mf-section-heading"><span class="m07-section-badge mf-section-badge">3</span><div><p class="m07-kicker mf-kicker">Prove It · Assessment Labs</p><h2 id="m07-assessment-lab">Independent tunnel and HTTP log analysis review</h2></div><span class="mf-section-toggle" aria-hidden="true"><i class="ri-arrow-down-s-line"></i></span></div></summary>
        <div class="m07-section-body mf-section-body">
          <div id="m07-assessment-lab-dynamic">${moduleSevenAssessmentLabPanel()}</div>
        </div>
      </details>

      ${moduleSevenAdditionalLabs()}

      <details class="m07-section-collapsible mf-section" ${reviewOpen ? 'open' : ''}>
        <summary class="m07-section"><div class="m07-section-heading mf-section-heading"><span class="m07-section-badge mf-section-badge">5</span><div><p class="m07-kicker mf-kicker">Module Review</p><h2 id="m07-review">Key concepts and takeaways</h2></div><span class="mf-section-toggle" aria-hidden="true"><i class="ri-arrow-down-s-line"></i></span></div></summary>
        <div class="m07-section-body mf-section-body">${moduleSevenReview()}</div>
      </details>

      <details class="m07-section-collapsible mf-section mf-section-supplemental" ${moduleSevenReviewMode ? 'open' : ''}>
        <summary class="m07-section"><div class="m07-section-heading mf-section-heading"><span class="m07-section-badge mf-section-badge"><i class="ri-book-open-line" aria-hidden="true"></i></span><div><p class="m07-kicker mf-kicker">Sources &amp; Further Reading</p><h2 id="m07-sources">Authoritative references</h2></div><span class="mf-section-toggle" aria-hidden="true"><i class="ri-arrow-down-s-line"></i></span></div></summary>
        <div class="m07-section-body mf-section-body">${moduleSourcesBlock(MODULE_SEVEN_SOURCES_LIST)}</div>
      </details>
    </main>
    </div>
  </div>`;
}

function moduleSevenRenderQuiz(focusId) {
  const form = document.getElementById('m07-quiz-form');
  if (!form) return;
  form.innerHTML = moduleSevenQuizPanel();
  if (focusId) requestAnimationFrame(() => document.getElementById(focusId)?.focus());
}

function wireModuleSevenQuiz() {
  const form = document.getElementById('m07-quiz-form');
  if (!form || !moduleSevenQuizState) return;

  form.addEventListener('change', (event) => {
    if (!event.target.hasAttribute('data-m07-quiz-answer')) return;
    const questionId = event.target.closest('[data-question-id]')?.dataset.questionId;
    if (questionId) {
      moduleSevenQuizState.answers[questionId] = event.target.value;
      moduleSevenRenderQuiz();
    }
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const answers = moduleSevenQuizState.answers;
    const feedback = [];
    let correctCount = 0;

    moduleSevenQuizState.selectedQuestions.forEach((selected) => {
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

    moduleSevenQuizState.score = Math.round((correctCount / moduleSevenQuizState.selectedQuestions.length) * 100);
    moduleSevenQuizState.attempts += 1;
    moduleSevenQuizState.bestScore = Math.max(moduleSevenQuizState.bestScore || 0, moduleSevenQuizState.score);
    moduleSevenQuizState.feedback = feedback;
    moduleSevenQuizState.scored = true;
    const passed = moduleSevenQuizState.score >= 70;
    moduleSevenQuizState.passed = passed;

    if (!passed) {
      moduleSevenState.lastQuizQuestionIds = moduleSevenQuizState.selectedQuestions.map((s) => s.question.id);
    }

    moduleSevenSave();
    moduleSevenRenderQuiz('m07-quiz-feedback');
  });

  form.addEventListener('click', (event) => {
    if (event.target.closest('[data-m07-quiz-retake]')) {
      event.preventDefault();
      moduleSevenQuizForceRetake = true;
      form.innerHTML = moduleSevenQuizPanel();
      return;
    }
    if (!event.target.closest('[data-m07-quiz-retry]')) return;
    event.preventDefault();
    const previousQuestionIds = moduleSevenQuizState.selectedQuestions.map((s) => s.question.id);
    const selection = selectQuizQuestions(MODULE_SEVEN_QUIZ_BANKS, { previousQuestionIds, shuffleOptions: true });
    moduleSevenQuizState = {
      selectedQuestions: selection.selectedQuestions,
      questionsByAnswer: selection.questionsByAnswer,
      answers: {},
      scored: false,
      attempts: moduleSevenQuizState.attempts,
      score: 0,
      bestScore: moduleSevenQuizState.bestScore,
      feedback: [],
      passed: false,
    };
    moduleSevenRenderQuiz();
  });
}

function moduleSevenRenderGuidedPanel() {
  const root = document.getElementById('m07-guided-lab-dynamic');
  if (!root) return;
  root.innerHTML = moduleSevenGuidedLabPanel();
  const host = root.querySelector('#m03e-console-m07-guided');
  if (host) { MODULE_SEVEN_GUIDED_CONSOLE.wire(host); m03eAttachEditor('m07-guided'); }
  moduleSevenPositionGuidedGuide(root, host);
}

function wireModuleSevenGuidedLab() {
  const root = document.getElementById('m07-guided-lab-dynamic');
  if (!root || !moduleSevenGuidedState) return;
  const host = root.querySelector('#m03e-console-m07-guided');
  if (host) { MODULE_SEVEN_GUIDED_CONSOLE.wire(host); m03eAttachEditor('m07-guided'); }
  moduleSevenPositionGuidedGuide(root, host);
  root.addEventListener('input', (event) => {
    if (event.target.matches('#guided-m07-m07-guided-case [name="notes"]')) moduleSevenGuidedState.caseRecord.notes = event.target.value;
  });
  root.addEventListener('change', (event) => {
    const field = event.target.closest('#guided-m07-m07-guided-case [name]');
    if (!field) return;
    if (field.name.startsWith('finding:')) moduleSevenGuidedState.caseRecord.findings[field.name.slice(8)] = field.value;
    else moduleSevenGuidedState.caseRecord[field.name] = field.value;
    moduleSevenGuidedSave();
  });
  root.addEventListener('click', (event) => {
    if (event.target.closest('[data-m07-guided-restart]')) { event.preventDefault(); moduleSevenGuidedRestart(); return; }
    if (event.target.closest('[data-m07g-guide-next]')) { event.preventDefault(); if (moduleSevenGuidedState.caseRecord.submitted) { moduleSevenGuidedRestart(); return; } moduleSevenGuidedState.guideStep = (moduleSevenGuidedState.guideStep + 1) % moduleSevenGuidedSteps().length; moduleSevenGuidedSave(); moduleSevenRenderGuidedPanel(); return; }
    if (event.target.closest('[data-m07g-guide-tab]')) { event.preventDefault(); const tab = event.target.closest('[data-m07g-guide-tab]').dataset.m07gGuideTab; m03eState('m07-guided').tab = tab; m03eSave('m07-guided'); m03eRender('m07-guided'); return; }
    if (event.target.closest('[data-m07g-guide-collapse]')) { event.preventDefault(); moduleSevenGuidedState.guideCollapsed = !moduleSevenGuidedState.guideCollapsed; moduleSevenGuidedSave(); moduleSevenRenderGuidedPanel(); return; }
    if (event.target.closest('[data-m07-guided-submit-case]')) { event.preventDefault(); moduleSevenGuidedSubmit(); return; }
    if (event.target.closest('[data-m07-guided-save-case]')) {
      event.preventDefault();
      moduleSevenGuidedState.caseRecord.actionHistory.push({ action: 'Ticket updated', at: new Date().toISOString() });
      moduleSevenGuidedSave();
      m03eRender('m07-guided');
      return;
    }

  });
}

function wireModuleSevenAdditionalLabGating() {
  const root = document.getElementById('m07-additional-lab-dynamic');
  if (!root || !moduleSevenState) return;
  wireMissionNextLabGating(root, moduleSevenState.labProgress, () => {
    moduleSevenSave();
    root.outerHTML = moduleSevenAdditionalLabs();
    wireModuleSevenAdditionalLabGating();
  });
}

function wireModuleSevenAssessmentLabGating() {}

function moduleSevenRenderAssessmentPanel(focusId) {
  const root = document.getElementById('m07-assessment-lab-dynamic');
  if (!root) return;
  root.innerHTML = moduleSevenAssessmentLabPanel();
  m03eAttachEditor('m07');
  if (focusId) requestAnimationFrame(() => document.getElementById(focusId)?.focus());
}

// Snapshot of the investigation the student recorded in the Prove It console,
// saved with the attempt for the instructor sheet. Built from the audited
// action history (every review/pivot/evidence action in order) plus the
// current scope and incident records; nothing here feeds the score.
function moduleSevenAssessmentWork(state) {
  const copy = (value) => JSON.parse(JSON.stringify(value ?? null));
  const list = (value) => (Array.isArray(value) ? value : []);
  const actions = (type) => list(state.actionHistory).filter((item) => item && item.type === type && item.details).map((item) => copy(item.details));
  return {
    messageReviews: actions('message_review'),
    artifactReviews: actions('artifact_review'),
    networkReviews: actions('network_review'),
    pivots: actions('pivot'),
    evidenceChanges: actions('evidence_change'),
    // The evidence tray at submit (adds net of removals), with each kept record's reason.
    evidenceSet: copy(list(state.evidenceChanges)),
    scope: copy(state.scope),
    recipientSearch: copy(state.recipientSearch),
    incidentLinks: copy(list(state.incidentLinks)),
  };
}

function moduleSevenFinalizeProveIt() {
  if (moduleSevenState.caseRecord.submitted) return;
  const missing = caseRecordMissing(moduleSevenState.caseRecord, moduleSevenProveItSpec());
  const huntState = SocM07AssessmentState.load(moduleSevenUser, SocM07AssessmentData);
  const scored = SocM07AssessmentScorer.score(huntState, SocM07AssessmentData);
  const performance = { missing, score: scored.score, breakdown: scored.criteria, feedback: scored.review.feedback, criticalErrors: scored.criticalMisses || [] };
  if (performance.missing.length) {
    moduleSevenProveItShowMissing = true;
    moduleSevenRenderAssessmentPanel('m07-review-submission');
    return;
  }
  moduleSevenProveItShowMissing = false;
  const now = new Date().toISOString();
  moduleSevenState.caseRecord.submitted = true;
  moduleSevenState.caseRecord.submittedAt = now;
  moduleSevenState.caseRecord.caseId = MODULE_SEVEN_CASE_ID;
  moduleSevenState.caseRecord.scenarioId = SocM07AssessmentData.scenario.id;
  moduleSevenState.caseRecord.reviewPayload = { ...JSON.parse(JSON.stringify(scored)), caseId: MODULE_SEVEN_CASE_ID, scenarioId: SocM07AssessmentData.scenario.id };
  moduleSevenState.score = scored.score;
  moduleSevenState.caseRecord.actionHistory.push({ action: 'Submitted case for faculty review', at: now });
  moduleSevenState.attempts = (moduleSevenState.attempts || 0) + 1;
  moduleSevenState.lastSubmittedAt = now;
  moduleSevenState.completed = true;
  moduleSevenState.notes = moduleSevenState.caseRecord.notes;
  if (!moduleSevenState.flags.includes(MODULE_SEVEN_FLAG)) moduleSevenState.flags.push(MODULE_SEVEN_FLAG);
  moduleSevenSave();
  if (typeof recordProveItAttempt === 'function') {
    const caseSpec = moduleSevenProveItSpec();
    const attemptFields = {
      state: 'complete',
      rubricVersion: 'soc-m07-prove-v1',
      score: performance.score,
      submittedAt: now,
      result: {
        kind: 'soc-prove',
        work: JSON.parse(JSON.stringify(huntState)),
        rubric_version: scored.rubricVersion,
        breakdown: performance.breakdown,
        feedback: performance.feedback,
        review_payload: moduleSevenState.caseRecord.reviewPayload,
        critical_errors: performance.criticalErrors,
        case_record: moduleSevenState.caseRecord,
        case_display: caseRecordDisplay(moduleSevenState.caseRecord, caseSpec),
        case_summary: caseRecordSummary(moduleSevenState.caseRecord, caseSpec),
        // Additive (admin Submission Sheet, 2026-10-17): the student's own review
        // notes, pivots, evidence and incident record. Never read by scoring.
        assessment_work: moduleSevenAssessmentWork(huntState),
      },
    };
    recordProveItAttempt(moduleSevenUser, MODULE_SEVEN_CATALOG_LAB_KEYS, attemptFields, () => {
      moduleSevenReopenUnsavedAssessment();
      const status = document.getElementById('m07-status');
      if (status) status.textContent = 'In progress';
      moduleSevenRenderAssessmentPanel();
    });
  }
  moduleSevenMarkCatalogLabs(true);
  const status = document.getElementById('m07-status');
  if (status) status.textContent = 'Complete';
  moduleSevenRenderAssessmentPanel();
}

function wireModuleSevenAssessmentLab() {
  const root = document.getElementById('m07-assessment-lab-dynamic');
  if (!root || !moduleSevenState) return;
  MODULE_SEVEN_CONSOLE.wire(root);
  root.addEventListener('click', (event) => {
    if (event.target.closest('[data-m07-submit-proveit]')) { moduleSevenFinalizeProveIt(); return; }
    if (event.target.closest('[data-m07-save-proveit]')) {
      moduleSevenState.caseRecord.actionHistory.push({ action: 'Saved case', at: new Date().toISOString() });
      moduleSevenSave();
      moduleSevenRenderAssessmentPanel();
    }
  });
  root.addEventListener('change', (event) => {
    const input = event.target;
    // Only the ITSM ticket form writes ticket fields.
    if (!input.name || !input.closest('#m07-assessment-form') || moduleSevenState.caseRecord.submitted) return;
    if (caseRecordApply(moduleSevenState.caseRecord, input.name, input.value)) {
      moduleSevenState.caseRecord.actionHistory.push({ action: `Updated ${input.name}`, at: new Date().toISOString() });
      moduleSevenSave();
      moduleSevenRenderAssessmentPanel();
    }
  });
  root.addEventListener('input', (event) => {
    const field = event.target;
    if (field.tagName === 'TEXTAREA' && field.name === 'notes' && field.closest('#m07-assessment-form') && !moduleSevenState.caseRecord.submitted) {
      moduleSevenState.caseRecord.notes = field.value;
      moduleSevenSave();
      caseRecordRefreshPanel(moduleSevenCaseTicket());
    }
  });
}

function wireModuleSevenEvidenceDesk() {
  const form = document.querySelector('[data-m07-evidence-form]');
  if (!form || !moduleSevenState?.evidenceDesk) return;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const desk = moduleSevenState.evidenceDesk;
    desk.exposure = form.querySelector('[name="m07-exposure"]:checked')?.value || '';
    desk.correlation = form.querySelector('[name="m07-correlation"]:checked')?.value || '';
    desk.action = form.querySelector('[name="m07-action"]')?.value || '';
    desk.note = form.querySelector('[name="m07-evidence-note"]')?.value || '';
    const valid = desk.exposure === 'acct-63' && desk.correlation === 'corroborated' && desk.action === 'scope' && desk.note.trim().length >= 40;
    desk.checked = true;
    desk.complete = valid;
    desk.feedback = valid
      ? 'Recorded. You separated confirmed delivery from interaction evidence and kept compromise as an open verification question.'
      : 'Revise the call: identify the delivered account, describe correlation without claiming compromise, choose proportionate follow-up, and write at least 40 characters.';
    moduleSevenSave();
    const root = form.closest('.m07-evidence-desk');
    if (root) root.outerHTML = moduleSevenEvidenceDesk();
    wireModuleSevenEvidenceDesk();
  });
}

function wireModuleSeven() {
  const learnRoot = document.querySelector('.m07-shell');
  if (learnRoot) LearnItCards.wire(learnRoot, { prefix: 'm07', onStep: (step, action) => {
    moduleSevenState.learnItStep = step;
    moduleSevenLearnItViewed = null;
    moduleSevenSave();
    const target = document.getElementById('m07-learn-it-root');
    if (target) target.innerHTML = moduleSevenLearnItMarkup();
  }, onView: (index) => {
    moduleSevenLearnItViewed = index;
    const target = document.getElementById('m07-learn-it-root');
    if (target) target.innerHTML = moduleSevenLearnItMarkup();
  } });
  const reviewToggle = document.querySelector('[data-mnav-review-toggle]');
  if (reviewToggle) {
    reviewToggle.addEventListener('click', () => {
      moduleSevenReviewMode = !moduleSevenReviewMode;
      const isOpen = moduleSevenReviewMode;
      reviewToggle.setAttribute('aria-pressed', isOpen);
      reviewToggle.querySelector('i').className = isOpen ? 'ri-close-line' : 'ri-file-list-line';
      const label = reviewToggle.querySelector('span');
      if (label) label.textContent = isOpen ? 'Close review' : 'Review module';
      document.querySelectorAll('.m07-section-collapsible').forEach((details) => {
        if (isOpen) details.setAttribute('open', '');
        else details.removeAttribute('open');
      });
    });
  }
  wireModuleSevenQuiz();
  wireModuleSevenEvidenceDesk();
  wireModuleSevenPractice();
  wireModuleSevenGuidedLab();
  wireModuleSevenAssessmentLab();
  wireModuleSevenAdditionalLabGating();
}

registerModuleLab({ program: 'soc-analyst', moduleNumber: 7, moduleKey: 'soc-07', view: viewModuleSeven, wire: wireModuleSeven, sections: moduleSevenGetSections });
