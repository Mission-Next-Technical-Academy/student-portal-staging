/* MNT Academy portal — programme catalogue.
 *
 * This mirrors the shape of src/content/programs/<slug>.ts described in
 * PLATFORM_ARCHITECTURE.md §5A.2. One object per track, no cross-references,
 * so each track author owns exactly one entry.
 *
 * Published programme copy must follow the current governing curriculum
 * source for that track. Draft tracks may retain their existing catalogue
 * positioning, but must not inherit invented hour or lab estimates.
 */

/* ---------------------------------------------------------------------------
 * STANDARD MODULE LAYOUT — see docs/specs/MODULE_STANDARD.md
 *
 * Every module in every track carries the same keys. A field with no content
 * yet is present and empty, never absent — missing keys are what break shared
 * rendering components.
 *
 * All four programs run the same frame: 6 weeks, 12 modules, 2 per week,
 * module 11 = professional practice, module 12 = capstone.
 * ------------------------------------------------------------------------ */

const MODULE_DEFAULTS = {
  key: '',
  number: 0,
  week: 0,
  title: '',
  summary: '',
  hours: '',            // exact display duration when the curriculum is mapped
  lessons: 0,
  labs: 0,
  objectives: [],       // 3–6, measurable verbs
  topics: [],           // [{ label?, items: [] }] — flat list = one unnamed group
  handsOn: [],          // [{ title, steps?, note? }]
  skills: [],           // 4–6 résumé-grade nouns
  assessment: { knowledgeCheck: false, practicalLab: false, capstoneGate: false },
  prerequisites: [],
  isCapstone: false,
  status: 'draft',      // draft | authored | published
};

function mod(spec) {
  return {
    ...MODULE_DEFAULTS,
    ...spec,
    assessment: { ...MODULE_DEFAULTS.assessment, ...(spec.assessment || {}) },
  };
}

/* The six-week arc is identical across tracks; only the phase names are
 * domain-specific. Week 4 is the heavy week in every program. */
function weekGroups(labels, keyPrefix) {
  return labels.map((label, i) => ({
    number: i + 1,
    label: `Week ${i + 1} — ${label}`,
    modules: [
      `${keyPrefix}-${String(i * 2 + 1).padStart(2, '0')}`,
      `${keyPrefix}-${String(i * 2 + 2).padStart(2, '0')}`,
    ],
  }));
}

/* Turns a flat [number, week, title] list into a keyed, standard-shaped module
 * map. Used for tracks whose curriculum is skeletoned but not yet authored. */
function skeleton(keyPrefix, rows) {
  const out = {};
  rows.forEach(([number, week, title]) => {
    const key = `${keyPrefix}-${String(number).padStart(2, '0')}`;
    out[key] = mod({
      key, number, week, title,
      summary: 'Curriculum content for this module is being authored.',
      isCapstone: number === 12,
      status: 'draft',
    });
  });
  return out;
}

/* ---------------------------------------------------------------------------
 * SOC CURRICULUM COMPLIANCE MAP
 *
 * This is a developer-authored mapping derived from the 2026-08-28 LMS review
 * checklist. The controlling Form 301 and current catalogue are not stored in
 * this repository, so these item labels, minute allocations, and evaluation
 * methods remain pending curriculum and compliance review. Assessment activity
 * is embedded in each duration and must never be added to the clock-hour total
 * a second time.
 * ------------------------------------------------------------------------ */

const SOC_CURRICULUM_REVISION = '2026-08-28-developer-map-v1';

function curriculumItem(spec) {
  return {
    kind: 'lesson',
    classification: 'theory',
    learn: `Study the ${spec.title} instructional block and its worked examples.`,
    practice: `Apply ${spec.title.toLowerCase()} to the module's synthetic SOC scenario.`,
    prove: 'Explain the decision and cite the scenario evidence that supports it.',
    evidence: 'Saved knowledge check and written scenario rationale.',
    assessmentMethod: 'Embedded knowledge check and scenario response; assessment time is included in durationMinutes.',
    facultyEvaluation: 'Faculty reviews the saved response for technical accuracy, evidence use, and appropriate scope.',
    securityPlusTags: [],
    revision: SOC_CURRICULUM_REVISION,
    ...spec,
  };
}

function allocation(code, minutes) {
  return { code, minutes };
}

function m360Item(key, title, objective) {
  return {
    key,
    kind: 'career-readiness',
    title,
    durationMinutes: 90,
    classification: 'theory',
    parentAllocations: [allocation('M360-101', 90)],
    objective,
    learn: `Review Mission Next guidance and examples for ${title.toLowerCase()}.`,
    practice: `Draft or rehearse the ${title.toLowerCase()} activity using the learner's current career materials.`,
    prove: 'Submit the assigned career-readiness artifact or recorded practice reflection.',
    evidence: 'Saved M360 artifact or faculty-observed practice record.',
    assessmentMethod: 'Embedded artifact review or observed practice; assessment time is included in durationMinutes.',
    facultyEvaluation: 'Faculty evaluates completion, professional relevance, and required revision using the M360 activity criteria.',
    securityPlusTags: [],
    revision: SOC_CURRICULUM_REVISION,
  };
}

/* ---------------------------------------------------------------------------
 * IT HELP DESK CURRICULUM COMPLIANCE MAP
 *
 * Mapped from MNT_HelpDesk_Parent_Course_Hour_Mapping_ALL_12_MODULES.docx
 * (internal/admin reference; not for LMS or student distribution), which
 * reconciles 60.0 approved hours across 9 ITHD-101.x parent courses against
 * all 12 LMS modules with no gaps or double-counting. Lesson content and lab
 * design are sourced from each module's Student_Content.docx and, for
 * Modules 1 and 2, the matching Lab_Specifications.docx.
 * ------------------------------------------------------------------------ */

// Matches program_course_hours.curriculum_revision (20260925200000_hdesk_program_course_hours.sql).
const ITS_CURRICULUM_REVISION = '2026-09-25-ithd-hour-map-v1';

function itsItem(spec) {
  return curriculumItem({ revision: ITS_CURRICULUM_REVISION, ...spec });
}

function itsLab(spec) {
  return labRecord({ revision: ITS_CURRICULUM_REVISION, ...spec });
}

const PROGRAMS = [
  {
    slug: 'it-support',
    // Live Lesson link shown on the dashboard card. Empty until Randy posts it.
    liveLessonUrl: '',
    category: 'Information Technology',
    icon: 'ri-customer-service-2-line',
    eyebrow: 'Mission Next',
    cardTitle: 'IT Help Desk & Career Accelerator',
    title: 'IT Help Desk & Career Accelerator',
    description:
      'Enterprise Windows Server networks, Active Directory management, and enterprise ticket lifecycle training for real-world IT environments.',
    badge: 'Launch into IT Support in 6 weeks',
    weeks: 6,
    moduleCount: 12,
    isPublished: true,
    // Opt-in for database-only module card states. SOC opt-in is pending
    // Alex's decision; see the 2026-10-12 entry in docs/handoffs/NEXT_SESSION.md.
    truthfulModuleStates: true,
    // Optional per-program card labels; any state not listed here uses the
    // STATE_STYLES label in portal/app.js.
    stateLabels: {
      not_started: 'Not Started',
      in_progress: 'In Progress',
      practice_submitted: 'Practice Submitted',
      awaiting_approval: 'Submitted for Faculty Review',
      complete: 'Passed',
      needs_redo: 'Returned for Revision',
    },
    compliance: {
      revision: ITS_CURRICULUM_REVISION,
      programName: 'IT Help Desk & Career Accelerator',
      credential: 'Diploma',
      delivery: 'Online / approved distance education',
      weeks: 6,
      technicalHours: 60,
      careerHours: 12,
      totalHours: 72,
      theoryHours: 37,
      // Help Desk theoryHours is technical only (M360 is counted separately),
      // so the program page must not subtract careerHours from it.
      technicalTheoryHours: 37,
      labHours: 23,
      passingPercent: 70,
      attendancePercent: 80,
      status: 'developer-mapped',
      sourceNotes: [
        'Mapped from MNT_HelpDesk_Parent_Course_Hour_Mapping_ALL_12_MODULES.docx (internal reference, not for LMS/student distribution).',
        'The controlling Form 301 and current catalogue are not present in this repository.',
        'All 12 modules have authored lesson content and a built lab. Modules 1-11 use guided-coach walkthroughs of real tickets in the IT Service Desk simulator (ui/helpdesk.js + ui/coach.js); Module 12 is a self-contained capstone scenario.',
      ],
    },
    parents: [
      { code: 'ITHD-101.1', title: 'Program Orientation, LMS Navigation, Technology Setup, IT Support Role Overview', hours: 3, theoryMinutes: 120, labMinutes: 60, reviewStatus: 'developer-mapped' },
      { code: 'ITHD-101.2', title: 'IT Ticket Lifecycle, Help Desk Workflow, Documentation, Escalation Procedures', hours: 7, theoryMinutes: 270, labMinutes: 150, reviewStatus: 'developer-mapped' },
      { code: 'ITHD-101.3', title: 'Virtualization Fundamentals & Lab Setup (Oracle VirtualBox)', hours: 8, theoryMinutes: 300, labMinutes: 180, reviewStatus: 'developer-mapped' },
      { code: 'ITHD-101.4', title: 'Windows Client OS Support & Endpoint Troubleshooting', hours: 8, theoryMinutes: 330, labMinutes: 150, reviewStatus: 'developer-mapped' },
      { code: 'ITHD-101.5', title: 'Windows Server Administration Fundamentals', hours: 8, theoryMinutes: 315, labMinutes: 165, reviewStatus: 'developer-mapped' },
      { code: 'ITHD-101.6', title: 'Active Directory Users, Groups, Permissions, Identity Management', hours: 10, theoryMinutes: 375, labMinutes: 225, reviewStatus: 'developer-mapped' },
      { code: 'ITHD-101.7', title: 'Networking Fundamentals, DNS, DHCP, Connectivity Testing, Domain Joining', hours: 8, theoryMinutes: 300, labMinutes: 180, reviewStatus: 'developer-mapped' },
      { code: 'ITHD-101.8', title: 'Remote Support Tools, Security Awareness, Troubleshooting Methodology', hours: 4, theoryMinutes: 180, labMinutes: 60, reviewStatus: 'developer-mapped' },
      { code: 'ITHD-101.9', title: 'Capstone: Simulated Help Desk Support Scenario & KB Documentation', hours: 4, theoryMinutes: 30, labMinutes: 210, reviewStatus: 'developer-mapped' },
    ],
    careerReadiness: {
      code: 'M360-101',
      title: 'Personal Branding, Career Positioning, LinkedIn Optimization, Resume Development, Interview Preparation, and Career Spotlight',
      durationMinutes: 720,
      hours: 12,
      classification: 'theory',
      boundary: 'Separate companion course; excluded from technical Help Desk module progress and the 60-hour technical roll-up.',
      progressNamespace: 'mnt.m360-101.progress.v1',
      status: 'developer-mapped',
      curriculumComplianceReview: 'pending',
      revision: ITS_CURRICULUM_REVISION,
      items: [
        m360Item('m360-101-personal-branding', 'Personal Branding', 'Define a consistent professional identity grounded in the learner\'s experience and target role.'),
        m360Item('m360-101-career-positioning', 'Career Positioning', 'Connect transferable experience and current training to an appropriate entry-level career target.'),
        m360Item('m360-101-linkedin-optimization', 'LinkedIn Optimization', 'Revise a professional profile so role focus, skills, and experience are clear and supportable.'),
        m360Item('m360-101-resume-development', 'Resume Development', 'Produce a role-focused resume that accurately presents relevant accomplishments and training.'),
        m360Item('m360-101-interview-preparation', 'Interview Preparation', 'Prepare and rehearse concise evidence-based responses to common interview questions.'),
        m360Item('m360-101-professional-follow-up', 'Professional Follow-Up', 'Draft timely and appropriate follow-up communication for recruiting and networking interactions.'),
        m360Item('m360-101-mentorship', 'Mentorship', 'Use structured mentor feedback to identify and complete a career-readiness improvement.'),
        m360Item('m360-101-career-spotlight', 'Career Spotlight', 'Present a concise career narrative and next-step plan for faculty or peer review.'),
      ],
    },
    stats: [
      { icon: 'ri-calendar-line', label: 'Duration', value: '6 Weeks' },
      { icon: 'ri-stack-line', label: 'Learning Experience', value: '12 Modules' },
      { icon: 'ri-time-line', label: 'Approved Program', value: '72 Clock Hours' },
      { icon: 'ri-flask-line', label: 'Lab Instruction', value: '23 Hours' },
      { icon: 'ri-global-line', label: 'Delivery', value: 'Online' },
      { icon: 'ri-award-line', label: 'Credential', value: 'Diploma' },
    ],
    skills: [
      'Service Desk Operations', 'Windows Client & Server Support', 'Active Directory',
      'Networking Fundamentals', 'Virtualization', 'Ticketing & SLAs', 'Customer Communication',
    ],
    capstone: {
      intro: 'A realistic multi-category L1 ticket queue worked end to end — prioritize, resolve or escalate, communicate, and document, then produce a knowledge-base article and an honest after-action review. This is the program\'s final, integrated Prove It, drawing on the competencies taught in Modules 01–11.',
      capabilities: [
        'Ticket triage', 'Priority sequencing', 'Endpoint troubleshooting', 'Identity & access',
        'Network diagnostics', 'Peripheral support', 'Security judgment', 'Escalation judgment',
        'Customer communication', 'Documentation', 'Knowledge base authoring', 'After-action review',
      ],
      rubricSummary: 'Seven scored domains (Triage & Prioritization 15, Technical Accuracy 20, Communication 15, Escalation Judgment 15, Security Judgment 10, KB Article Quality 15, After-Action Review 10) totaling 100 points. Pass requires 70 points.',
      priorTrace: 'Draws on competencies from all 11 prior modules: service desk fundamentals and the troubleshooting mindset (M01), ticketing and SLAs (M02), customer service and documentation (M03), lab environment and hardware/peripheral triage (M04), Windows OS support (M05), software and endpoint management (M06), Windows Server & Active Directory (M07), identity and access management (M08), networking fundamentals (M09), troubleshooting methodology (M10), and security fundamentals (M11).',
    },
    // Aligned to CompTIA A+ domains and ITIL 4 service management practice.
    // Written out, not built by weekGroups(): Help Desk modules run in the
    // rebuilt course order (ITHD-101.1 to 101.9), so each module's display
    // number and week differ from its key. Keys never change; the explicit
    // module entries below hold each module's number and week.
    weekGroups: [
      { number: 1, label: 'Week 1 — IT Support Foundations & Ticketing', modules: ['its-01', 'its-10'] },
      { number: 2, label: 'Week 2 — Communication, Virtualization & Hardware', modules: ['its-11', 'its-02'] },
      { number: 3, label: 'Week 3 — Windows Client & Software', modules: ['its-03', 'its-07'] },
      { number: 4, label: 'Week 4 — Server, Active Directory & Identity', modules: ['its-05', 'its-06'] },
      { number: 5, label: 'Week 5 — Networking & Remote Support', modules: ['its-04', 'its-08'] },
      { number: 6, label: 'Week 6 — Security & Capstone', modules: ['its-09', 'its-12'] },
    ],
    modules: {
      'its-01': { number: 1, week: 1, title: 'IT Support Fundamentals & Service Desk Operations', hours: '3 Hours', durationMinutes: 180, creditMinutes: 180, lessons: 2, labs: 3,
        status: 'authored',
        summary: 'Start with orientation, then learn what a Tier 1 technician does, the troubleshooting method, how to verify callers and search the knowledge base, and how to write clear ticket notes. Practice in two labs, then work a new ticket on your own.',
        curriculumItems: [
          itsItem({ key: 'its-01-lesson-01', title: 'Program Orientation, LMS Navigation & Professional Conduct', durationMinutes: 60, parentAllocations: [allocation('ITHD-101.1', 60)],
            objective: 'Get oriented: how the program runs, finding your way around the LMS, technology setup, the Acceptable Use Policy and how to get help.',
            learn: 'How the program runs; LMS navigation; technology setup; the Acceptable Use Policy; getting help and the chain of command; policies you need to know; the course calendar.',
            practice: 'Find it in the LMS (not graded), then take the orientation check.',
            prove: 'Acknowledge the Acceptable Use Policy and complete the orientation check.' }),
          itsItem({ key: 'its-01-lesson-02', title: 'The Help Desk Role: Workflow & the Troubleshooting Mindset', durationMinutes: 60, parentAllocations: [allocation('ITHD-101.1', 60)],
            objective: 'Three lessons: what a Tier 1 technician does, the troubleshooting method, and verifying callers with KB-0024 and searching the knowledge base.',
            learn: 'The Tier 1 role and the support tiers; the troubleshooting method; verifying a caller with KB-0024 and searching the knowledge base; writing Reported / Tried / Result notes.',
            practice: 'The Learn It and A+ checks, then Lab 1.5 · Guided Lab and Lab 1.6 · Practice tickets.',
            prove: 'Work a new ticket on your own in the Prove It, reviewed by your instructor.' }),
        ],
        skills: ['Service Desk Operations', 'Ticket Triage', 'Troubleshooting Mindset', 'Professional Conduct'] },
      // Module 4's page (it-support-module-02.js) shows the four filed lessons
      // as Lessons 4.1 to 4.4, and five labs: two VM labs and Lab 4.11 (coached),
      // Lab 4.12 (practice tickets) and the Prove It. The VMs are built in the
      // simulator; nothing is installed on the student's computer.
      'its-02': { number: 4, week: 2, title: 'Building Your Lab Environment & Supporting Hardware, Devices & Peripherals', hours: '11 Hours', durationMinutes: 660, creditMinutes: 660, lessons: 4, labs: 5,
        status: 'authored',
        summary: 'Learn what virtual machines and the cloud are and build two VMs in the simulator, then support docks, monitors, cameras, batteries and printers the way a Tier 1 technician does.',
        curriculumItems: [
          itsItem({ key: 'its-02-lesson-01', title: 'Virtualization Fundamentals & Building Your First VM', durationMinutes: 150, parentAllocations: [allocation('ITHD-101.3', 150)],
            objective: 'Explain what a virtual machine, a hypervisor and the cloud models are, and build a Windows client VM in the simulator with the program’s resource settings.',
            learn: 'Host and guest, Type 1 and Type 2 hypervisors, what a VM needs (RAM, CPU cores, disk), and the cloud models (IaaS, PaaS, SaaS).',
            practice: 'Sort three services into SaaS, IaaS and PaaS, then build NS-TEST-W11 in the simulator: 4 GB of memory, 2 CPU cores, a 64 GB dynamically allocated disk and NAT.',
            prove: 'Checked, not graded: the simulator checks the VM’s settings and saves a completion record.' }),
          itsItem({ key: 'its-02-lesson-02', title: 'VM Snapshots, Recovery & Building a Server Environment', durationMinutes: 150, parentAllocations: [allocation('ITHD-101.3', 150)],
            objective: 'Use a snapshot to undo a change, build a server VM, connect two VMs on an Internal network and confirm it with ping.',
            learn: 'Network modes (NAT, Bridged, Internal, Host-only), snapshots as a checkpoint and not a backup, what a server does, and your first PowerShell commands.',
            practice: 'Take the Before-change snapshot and restore it, build NS-TEST-SRV, ping both ways on Internal, then log off a user’s hung virtual desktop session.',
            prove: 'Checked, not graded: the simulator checks the snapshot, the server VM and both pings, and saves a completion record.' }),
          itsItem({ key: 'its-02-lesson-03', title: 'Windows Device & Storage Management', durationMinutes: 60, parentAllocations: [allocation('ITHD-101.4', 60)],
            objective: 'Triage a dead dock, a monitor with no signal, a failing webcam and a swollen battery in the right order.',
            learn: 'Dock power first, monitor input and Win + P, Device Manager status codes and Roll Back Driver, Bluetooth pairing, and battery safety.',
            practice: 'Roll back a camera driver in Device Manager and set up two monitors on a dock in the simulator (Lab 4.11).',
            prove: 'Work the module’s practice tickets with feedback, then the Prove It ticket, reviewed by your instructor.' }),
          itsItem({ key: 'its-02-lesson-04', title: 'Printer & Peripheral Triage', durationMinutes: 60, parentAllocations: [allocation('ITHD-101.4', 60)],
            objective: 'Clear a stuck print queue and an offline printer in the right order, add a printer by its address, and verify the fix.',
            learn: 'Print servers and Standard TCP/IP ports, drivers, the Print Spooler, the Use Printer Offline flag and the fix order.',
            practice: 'Clear a stuck 612-page job, put the printer back online and add a label printer by address in the simulator (Lab 4.11).',
            prove: 'Work the module’s practice tickets with feedback, then the Prove It ticket, reviewed by your instructor.' }),
        ],
        skills: ['Virtualization', 'Cloud Models', 'VM Snapshots', 'Device Manager', 'Driver Troubleshooting', 'Print Spooler'] },
      // Lesson 5.2 holds Readings 2 and 3 on the page; both share this lesson's
      // filed minutes (it-support-module-03.js).
      'its-03': { number: 5, week: 3, title: 'Windows Operating System Support', hours: '3 Hours', durationMinutes: 180, creditMinutes: 180, lessons: 2, labs: 3,
        status: 'authored',
        summary: 'Work a slow computer in the right order with Windows’ own tools, repair system files, and handle a temporary profile, a driver blue screen, a BitLocker recovery screen and an overheating laptop safely.',
        curriculumItems: [
          itsItem({ key: 'its-03-lesson-01', title: 'Navigation, User Profiles, Local Accounts & Support Utilities', durationMinutes: 60, parentAllocations: [allocation('ITHD-101.4', 60)],
            objective: 'Open the Windows support tools a ticket needs and tell an account problem from a profile problem.' }),
          itsItem({ key: 'its-03-lesson-02', title: 'Boot & Performance Troubleshooting, Command-Line Tools & Cross-Platform Awareness', durationMinutes: 60, parentAllocations: [allocation('ITHD-101.4', 60)],
            objective: 'Check a slow computer in the right order, choose the lightest repair that fits the evidence, and release a BitLocker recovery key only after verifying the caller and matching the Key ID.' }),
        ],
        skills: ['Windows Support', 'Task Manager', 'Event Viewer', 'System Repair', 'BitLocker Recovery'] },
      // Lesson 9.1 holds two readings on the page (it-support-module-04.js);
      // both share its-04-lesson-01's filed minutes.
      'its-04': { number: 9, week: 5, title: 'Networking Fundamentals for Support', hours: '8 Hours', durationMinutes: 480, creditMinutes: 480, lessons: 4, labs: 3,
        status: 'authored',
        summary: 'Trace a connection from the desk to the internet, work every “can’t connect” ticket with the same six-question checklist, join a laptop to the domain, and explain it all in plain language.',
        curriculumItems: [
          itsItem({ key: 'its-04-lesson-01', title: 'IP Addressing, Subnets & How Networks Talk', durationMinutes: 75, parentAllocations: [allocation('ITHD-101.7', 75)],
            objective: 'Name the hardware, cables, connectors, tools and connection types between a PC and the internet, and read a device’s address, mask, gateway and DNS servers.' }),
          itsItem({ key: 'its-04-lesson-02', title: 'Diagnostic Commands: ipconfig, ping, tracert & nslookup', durationMinutes: 75, parentAllocations: [allocation('ITHD-101.7', 75)],
            objective: 'Work the six-question connectivity checklist in order, read ipconfig, ping, tracert, nslookup and Test-NetConnection output, and say which service a port belongs to.' }),
          itsItem({ key: 'its-04-lesson-03', title: 'DHCP, DNS & Recognizing APIPA', durationMinutes: 75, parentAllocations: [allocation('ITHD-101.7', 75)],
            objective: 'Read a laptop’s Wi-Fi band and security, recognize an APIPA address, renew an address, and tell a stale DNS answer from a wrong DNS server.' }),
          itsItem({ key: 'its-04-lesson-04', title: 'Domain Joining & Explaining Network Issues in Plain Language', durationMinutes: 75, parentAllocations: [allocation('ITHD-101.7', 75)],
            objective: 'Explain what a VPN does for a remote worker, join a computer to the domain in the right OU with the provisioning account, and turn a network diagnosis into a plain-language customer note.' }),
        ],
        skills: ['Networking Fundamentals', 'IP Addressing', 'DNS', 'DHCP', 'Wi-Fi', 'VPN', 'Domain Join'] },
      // Lesson 7.2 holds two readings on the page (it-support-module-05.js);
      // both share its-05-lesson-02's filed minutes.
      'its-05': { number: 7, week: 4, title: 'Windows Server & Active Directory Administration', hours: '12 Hours', durationMinutes: 720, creditMinutes: 720, lessons: 4, labs: 3,
        status: 'authored',
        summary: 'Read a ready-built domain’s servers, shares, services, logs, change log, directory, DNS and DHCP from the Service Desk, and decide what Tier 1 may fix and what it hands on with evidence.',
        curriculumItems: [
          itsItem({ key: 'its-05-lesson-01', title: 'Windows Server Roles & Server Manager', durationMinutes: 120, parentAllocations: [allocation('ITHD-101.5', 120)],
            objective: 'Name what each server role and internet appliance does, say what breaks for users when it stops, and state where a Tier 1 technician’s job on a server stops.' }),
          itsItem({ key: 'its-05-lesson-02', title: 'File Sharing, Permissions & DNS/DHCP Role Awareness', durationMinutes: 120, parentAllocations: [allocation('ITHD-101.5', 120)],
            objective: 'Read a share’s two permission layers and say what a named person can do, read DNS records and DHCP scopes, and tell one person’s problem from everyone’s.' }),
          itsItem({ key: 'its-05-lesson-03', title: 'Logs, Services & Change Discipline', durationMinutes: 75, parentAllocations: [allocation('ITHD-101.5', 75)],
            objective: 'Read a server’s services, System log and change log as evidence, and decide between one runbook start and an escalation.' }),
          itsItem({ key: 'its-05-lesson-04', title: 'Active Directory Structure: Domains, OUs, Users, Groups & Computer Objects', durationMinutes: 150, parentAllocations: [allocation('ITHD-101.6', 150)],
            objective: 'Explain how domains, OUs, groups and computer objects relate, read where a computer object lives, and use gpresult /r and gpupdate /force to show which policies reached a machine.' }),
        ],
        skills: ['Windows Server', 'Active Directory', 'File Share Permissions', 'DNS and DHCP', 'Escalation Judgment'] },
      // Lesson 8.3 holds two readings on the page (it-support-module-06.js);
      // both share its-06-lesson-03's filed minutes.
      'its-06': { number: 8, week: 4, title: 'Identity, Accounts & Access Management', hours: '6 Hours', durationMinutes: 360, creditMinutes: 360, lessons: 3, labs: 3,
        status: 'authored',
        summary: 'Read an account’s status before you touch it, fix a lockout at its source, change groups the least-privilege way, and support sign-in, mail and phones in Microsoft 365 and Entra ID.',
        curriculumItems: [
          itsItem({ key: 'its-06-lesson-01', title: 'Password Resets, Account Unlocks & Reading Account Status Correctly', durationMinutes: 75, parentAllocations: [allocation('ITHD-101.6', 75)],
            objective: 'Read every status field on an account, verify the person as strongly as the action needs, find a repeat lockout’s source before unlocking, and reset a password only when self-service can’t be used.' }),
          itsItem({ key: 'its-06-lesson-02', title: 'Group Membership & Access Troubleshooting', durationMinutes: 75, parentAllocations: [allocation('ITHD-101.6', 75)],
            objective: 'Read a user’s groups, add and remove them against an approval the least-privilege way, and explain why a mover keeps the licence group.' }),
          itsItem({ key: 'its-06-lesson-03', title: 'Introductory Entra ID & M365 Identity Scenarios', durationMinutes: 75, parentAllocations: [allocation('ITHD-101.6', 75)],
            objective: 'Re-register MFA after strong verification, tell a shared mailbox from a distribution list, read a sign-in log, and get work mail onto a compliant company phone.' }),
        ],
        skills: ['Identity Management', 'Account Troubleshooting', 'Group Membership', 'Entra ID', 'Mobile Devices', 'Shared Mailboxes'] },
      // Lessons 6.2 and 6.3 share its-07-lesson-02 on the page; both share
      // that lesson's filed minutes (it-support-module-07.js).
      'its-07': { number: 6, week: 3, title: 'Software, Applications & Endpoint Management', hours: '2 Hours', durationMinutes: 120, creditMinutes: 120, lessons: 2, labs: 3,
        status: 'authored',
        summary: 'Install, update, repair and remove software the approved way, decline requests for admin rights, check a machine’s protection, and fix OneDrive sync problems.',
        curriculumItems: [
          itsItem({ key: 'its-07-lesson-01', title: 'Installing, Updating & Removing Software', durationMinutes: 45, parentAllocations: [allocation('ITHD-101.4', 45)],
            objective: 'Install, update and remove an app the approved way, and choose the lightest fix for one misbehaving app.' }),
          itsItem({ key: 'its-07-lesson-02', title: 'Diagnosing Application Problems & Endpoint Security Hygiene', durationMinutes: 45, parentAllocations: [allocation('ITHD-101.4', 45)],
            objective: 'Decline an admin-rights request and route it the approved way, tell an unwanted app from malware, and fix the cause of a OneDrive sync error.' }),
        ],
        skills: ['Software Management', 'Least Privilege', 'Endpoint Hygiene', 'OneDrive Sync'] },
      // Lessons 10.2 and 10.3 share its-08-lesson-02 on the page; both share
      // that lesson's filed minutes (it-support-module-08.js).
      'its-08': { number: 10, week: 5, title: 'Troubleshooting Methodology & Diagnostics', hours: '2 Hours', durationMinutes: 120, creditMinutes: 120, lessons: 2, labs: 3,
        status: 'authored',
        summary: 'Connect to a user\'s machine responsibly with the right remote tool, apply a consistent method to any problem you haven\'t seen before, and handle power, heat and display tickets at Tier 1.',
        curriculumItems: [
          itsItem({ key: 'its-08-lesson-01', title: 'Remote Support Etiquette & Tools', durationMinutes: 45, parentAllocations: [allocation('ITHD-101.8', 45)],
            objective: 'Choose the right remote tool, obtain proper consent, verify identity, and narrate actions clearly during a remote support session.' }),
          itsItem({ key: 'its-08-lesson-02', title: 'Structured Troubleshooting & Stop-and-Escalate Judgment', durationMinutes: 45, parentAllocations: [allocation('ITHD-101.8', 45)],
            objective: 'Apply the troubleshooting method one hypothesis at a time to an unfamiliar problem, recognize the point where escalation is the right call, and work power, heat and display tickets at Tier 1.' }),
        ],
        skills: ['Remote Support', 'Troubleshooting Methodology', 'Escalation Judgment', 'Display and Power Troubleshooting'] },
      // Lesson 11.1 holds Readings 1 and 2; Lesson 11.2 holds Readings 3, 4 and 5
      // and both checks (it-support-module-09.js). Each lesson keeps its filed minutes.
      'its-09': { number: 11, week: 6, title: 'Security Fundamentals for IT Support', hours: '2 Hours', durationMinutes: 120, creditMinutes: 120, lessons: 2, labs: 3,
        status: 'authored',
        summary: 'Build the judgment to recognize when something isn\'t right, report it the right way, and run the Service Desk side of a security incident or a major incident.',
        curriculumItems: [
          itsItem({ key: 'its-09-lesson-01', title: 'Recognizing Phishing & Social Engineering', durationMinutes: 45, parentAllocations: [allocation('ITHD-101.8', 45)],
            objective: 'Identify phishing, social-engineering and business email compromise indicators, read an email\'s headers, and follow the correct reporting and escalation response.' }),
          itsItem({ key: 'its-09-lesson-02', title: 'Credential Handling, Least Privilege & MFA Awareness', durationMinutes: 45, parentAllocations: [allocation('ITHD-101.8', 45)],
            objective: 'Apply credential-handling discipline, recognize the signs of a compromised account, run the first five minutes of a security incident with a warm handoff to Security Operations, and run the Service Desk side of a major incident.' }),
        ],
        skills: ['Security Awareness', 'Phishing Recognition', 'Credential Handling', 'MFA', 'Incident Escalation', 'Major Incident Handling'] },
      // Lesson 2.2 holds Readings 2 and 3 and the knowledge check on the page;
      // both share this lesson's filed minutes (it-support-module-10.js).
      'its-10': { number: 2, week: 1, title: 'Ticketing, Service Management & SLAs', hours: '3.5 Hours', durationMinutes: 210, creditMinutes: 210, lessons: 2, labs: 3,
        status: 'authored',
        summary: 'Log, categorize and prioritize tickets with Impact × Urgency, keep them inside their SLA, tell an incident from a request, and write work notes and customer notes to the Northstar standard.',
        curriculumItems: [
          itsItem({ key: 'its-10-lesson-01', title: 'Anatomy of a Ticket: Fields, Categories & Status', durationMinutes: 60, parentAllocations: [allocation('ITHD-101.2', 60)],
            objective: 'Fill in a ticket’s fields, tell an incident from a request, and move a ticket through its states, saying whose move each state is.' }),
          itsItem({ key: 'its-10-lesson-02', title: 'Impact, Urgency, Priority & SLAs', durationMinutes: 75, parentAllocations: [allocation('ITHD-101.2', 75)],
            objective: 'Set a ticket’s priority from Impact × Urgency, order a queue by priority and SLA time left, and write a work note and a customer note for the same ticket.' }),
        ],
        skills: ['Ticket Management', 'SLAs', 'Queue Prioritization'] },
      // Lesson 3.2 holds Readings 2 and 3 on the page; both share this lesson's
      // filed minutes (it-support-module-11.js).
      'its-11': { number: 3, week: 2, title: 'Customer Service, Documentation & Escalation', hours: '3.5 Hours', durationMinutes: 210, creditMinutes: 210, lessons: 2, labs: 3,
        status: 'authored',
        summary: 'Calm a frustrated user, explain a technical problem in plain words, hand a ticket off so nobody repeats work, and keep users updated without promising what you don’t control.',
        curriculumItems: [
          itsItem({ key: 'its-11-lesson-01', title: 'Writing Notes the Next Technician Can Actually Use', durationMinutes: 60, parentAllocations: [allocation('ITHD-101.2', 60)],
            objective: 'Use the four CALM moves to settle a stressed caller, and explain a technical problem in plain words, with no jargon and no blame.' }),
          itsItem({ key: 'its-11-lesson-02', title: 'Escalation Triggers, User Updates & Expectation Setting', durationMinutes: 75, parentAllocations: [allocation('ITHD-101.2', 75)],
            objective: 'Run a phone, chat or email conversation to the desk’s standard, recognize escalation triggers, write a handoff note a stranger can act on, and tell the user what happens next.' }),
        ],
        skills: ['Documentation', 'Knowledge Base', 'Escalation', 'Customer Communication'] },
      'its-12': { number: 12, week: 6, title: 'IT Support Capstone', hours: '4 Hours', durationMinutes: 240, creditMinutes: 240, lessons: 1, labs: 1, isCapstone: true,
        status: 'authored',
        summary: 'One full support shift worked end to end: rank a queue of tickets, resolve or escalate each, handle new tickets that arrive, then write a knowledge-base article and an after-action review. Everything from the previous eleven modules, integrated.',
        curriculumItems: [
          itsItem({ key: 'its-12-lesson-01', title: 'Your Capstone: What to Expect', durationMinutes: 30, parentAllocations: [allocation('ITHD-101.9', 30)],
            objective: 'Connect the hardware, display, network and printer symptoms from Modules 4 to 10 into one first-action method, and describe how the capstone shift works and how it is scored.' }),
        ],
        skills: ['Full Ticket Lifecycle', 'Prioritization', 'Resolve/Escalate Judgment', 'Knowledge Base Documentation'] },
    },
  },
  {
    slug: 'soc-analyst',
    category: 'Cybersecurity Operations',
    icon: 'ri-shield-keyhole-line',
    eyebrow: 'Mission Next',
    cardTitle: 'Mission Next: Security Operation Center (SOC) Analyst',
    title: 'Mission Next: Security Operation Center (SOC) Analyst',
    tagline: 'Learn to Investigate. Detect. Respond.',
    description:
      'Prepare for entry-level SOC Analyst roles through hands-on network operations, attack-method analysis, alert triage, SIEM and log review, incident response, and security monitoring workflows.',
    intro:
      'Build evidence-based investigation, detection, response, escalation, documentation, and analyst communication skills in focused fictional environments.',
    badge: 'Secure a role in Cybersecurity Ops',
    weeks: 6,
    moduleCount: 12,
    isPublished: true,
    compliance: {
      revision: SOC_CURRICULUM_REVISION,
      programName: 'Mission Next: Security Operation Center (SOC) Analyst',
      credential: 'Diploma',
      delivery: 'Online / approved distance education',
      weeks: 6,
      tuition: 3000,
      technicalHours: 70,
      careerHours: 12,
      totalHours: 82,
      theoryHours: 42,
      labHours: 40,
      passingPercent: 70,
      attendancePercent: 80,
      status: 'developer-mapped',
      sourceNotes: [
        'Mapped from the 2026-08-28 Mission Next SOC Analyst LMS Build Review checklist.',
        'The controlling Form 301 and current catalogue are not present in this repository.',
        'Curriculum labels, minute allocations, theory/lab allocations, and evaluation methods remain pending curriculum and compliance review.',
      ],
    },
    parents: [
      { code: 'SOC-101.1', title: 'Program Orientation, LMS Navigation, SOC Role Overview, and Security Operations Workflow', hours: 3, theoryMinutes: 180, labMinutes: 0, reviewStatus: 'developer-mapped' },
      { code: 'SOC-101.2', title: 'Network Operations Fundamentals, Protocols, Traffic Flow, and Security Architecture', hours: 10, theoryMinutes: 600, labMinutes: 0, reviewStatus: 'developer-mapped' },
      { code: 'SOC-101.3', title: 'Network Attack Methods, Common Threat Vectors, and Adversary Techniques', hours: 10, theoryMinutes: 165, labMinutes: 435, reviewStatus: 'developer-mapped' },
      { code: 'SOC-101.4', title: 'Detection Mechanisms, Alert Triage, Indicators of Compromise, and Event Review', hours: 12, theoryMinutes: 375, labMinutes: 345, reviewStatus: 'developer-mapped' },
      { code: 'SOC-101.5', title: 'Packet Capture, Log Review, IDS/IPS Concepts, and SIEM Scenario Analysis', hours: 14, theoryMinutes: 150, labMinutes: 690, reviewStatus: 'developer-mapped' },
      { code: 'SOC-101.6', title: 'Incident Response Fundamentals, Escalation, Documentation, and Case Handling', hours: 9, theoryMinutes: 150, labMinutes: 390, reviewStatus: 'developer-mapped' },
      { code: 'SOC-101.7', title: 'Automated Detection Tools, Security Monitoring Methodologies, and Analyst Workflow', hours: 8, theoryMinutes: 180, labMinutes: 300, reviewStatus: 'developer-mapped' },
      { code: 'SOC-101.8', title: 'Capstone: SOC Case Study, Threat Detection Scenario, and Analyst Report', hours: 4, theoryMinutes: 0, labMinutes: 240, reviewStatus: 'developer-mapped' },
    ],
    careerReadiness: {
      code: 'M360-101',
      title: 'Personal Branding, Career Positioning, LinkedIn Optimization, Resume Development, Interview Preparation, and Career Spotlight',
      durationMinutes: 720,
      hours: 12,
      classification: 'theory',
      boundary: 'Separate companion course; excluded from technical SOC module progress and the 70-hour technical roll-up.',
      progressNamespace: 'mnt.m360-101.progress.v1',
      status: 'developer-mapped',
      curriculumComplianceReview: 'pending',
      revision: SOC_CURRICULUM_REVISION,
      items: [
        m360Item('m360-101-personal-branding', 'Personal Branding', 'Define a consistent professional identity grounded in the learner\'s experience and target role.'),
        m360Item('m360-101-career-positioning', 'Career Positioning', 'Connect transferable experience and current training to an appropriate entry-level career target.'),
        m360Item('m360-101-linkedin-optimization', 'LinkedIn Optimization', 'Revise a professional profile so role focus, skills, and experience are clear and supportable.'),
        m360Item('m360-101-resume-development', 'Resume Development', 'Produce a role-focused resume that accurately presents relevant accomplishments and training.'),
        m360Item('m360-101-interview-preparation', 'Interview Preparation', 'Prepare and rehearse concise evidence-based responses to common interview questions.'),
        m360Item('m360-101-professional-follow-up', 'Professional Follow-Up', 'Draft timely and appropriate follow-up communication for recruiting and networking interactions.'),
        m360Item('m360-101-mentorship', 'Mentorship', 'Use structured mentor feedback to identify and complete a career-readiness improvement.'),
        m360Item('m360-101-career-spotlight', 'Career Spotlight', 'Present a concise career narrative and next-step plan for faculty or peer review.'),
      ],
    },
    stats: [
      { icon: 'ri-calendar-line', label: 'Duration', value: '6 Weeks' },
      { icon: 'ri-stack-line', label: 'Learning Experience', value: '12 Modules' },
      { icon: 'ri-time-line', label: 'Approved Program', value: '82 Clock Hours' },
      { icon: 'ri-flask-line', label: 'Lab Instruction', value: '40 Hours' },
      { icon: 'ri-global-line', label: 'Delivery', value: 'Online' },
      { icon: 'ri-award-line', label: 'Credential', value: 'Diploma' },
    ],
    skills: [
      'SIEM', 'XDR', 'Threat Detection', 'Incident Response', 'Threat Hunting',
      'Vulnerability Prioritization', 'Network Analysis', 'Email Security', 'Security Operations',
    ],
    capstone: {
      intro: 'A full security operations investigation in which you decide the path, reconstruct the attack, act within scope, and defend your final conclusion. This is the only Prove assessment and integrates all competencies taught in Modules 01–11.',
      capabilities: [
        'Alert triage', 'Email analysis', 'Identity analysis', 'Endpoint analysis',
        'Network analysis', 'Threat intelligence', 'Threat hunting', 'Exposure analysis',
        'Incident response', 'Evidence handling', 'ATT&CK mapping', 'Final reporting',
      ],
      rubricSummary: 'Ten scored domains (Triage, Query, Timeline, Scope, Enrichment, ATT&CK, Detection, Response, Reporting, Closure) at 10 points each. Pass requires 70% (70 points) plus no critical-error gate violations.',
      priorTrace: 'Draws on competencies from all 11 prior modules: SOC operations and analyst workflow (M01), network and identity foundations (M02), SIEM and log analysis (M03), detection rule tuning (M04), endpoint investigation (M05), threat hunting (M06), network and email analysis (M07), vulnerability prioritization (M08), incident response (M09), evidence handling (M10), and SOC metrics/reporting (M11).',
    },
    weekGroups: [
      { number: 1, label: 'Week 1 — SOC Operations, Network, Identity & Security Foundations', modules: ['soc-01', 'soc-02'] },
      { number: 2, label: 'Week 2 — SIEM, Detection Rules & Automated Monitoring', modules: ['soc-03', 'soc-04'] },
      { number: 3, label: 'Week 3 — Endpoint Investigation & Threat Hunting', modules: ['soc-05', 'soc-06'] },
      { number: 4, label: 'Week 4 — Network, Email & Vulnerability Prioritization', modules: ['soc-07', 'soc-08'] },
      { number: 5, label: 'Week 5 — Incident Response, Evidence & Case Documentation', modules: ['soc-09', 'soc-10'] },
      { number: 6, label: 'Week 6 — SOC Operations & Capstone', modules: ['soc-11', 'soc-12'] },
    ],
    modules: {
      'soc-01': { number: 1, week: 1, title: 'SOC Operations Foundations', hours: '8 Hours', durationMinutes: 480, creditMinutes: 480, lessons: 9, labs: 2,
        summary: 'Start from the beginning: learn what a SOC analyst does, how security signals become incidents, and where triage fits in the response lifecycle.',
        objectives: ['Explain the SOC analyst role and complete one coached, evidence-based alert triage and handoff.'],
        topics: [{ items: ['SOC purpose and analyst roles', 'Events, alerts, and incidents', 'SIEM, EDR, and XDR basics', 'Incident response lifecycle', 'Triage and escalation'] }],
        handsOn: [
          { title: 'Lab 1: Guided console walkthrough', steps: ['Open the alert and use only the available buttons.', 'Reveal and interpret the identity evidence in the sandbox.'] },
          { title: 'Lab 2: SIEM incident escalation & handoff', steps: ['Open the SIEM incident view and confirm the affected account.', 'Write the escalation handoff with the strongest evidence and your decision.'] },
        ],
        assessment: { knowledgeCheck: true, practicalLab: true, capstoneGate: false },
        curriculumItems: [
          curriculumItem({ key: 'soc-01-lesson-01', title: 'What is cybersecurity protecting?', durationMinutes: 60, parentAllocations: [allocation('SOC-101.2', 60)], objective: 'Explain how confidentiality, integrity, and availability support the systems and data monitored by a SOC.' }),
          curriculumItem({ key: 'soc-01-lesson-02', title: 'What is a SOC?', durationMinutes: 25, parentAllocations: [allocation('SOC-101.1', 25)], objective: 'Describe the SOC as an operating function that coordinates monitoring, investigation, and response.' }),
          curriculumItem({ key: 'soc-01-lesson-03', title: 'What does a SOC analyst do?', durationMinutes: 25, parentAllocations: [allocation('SOC-101.1', 25)], objective: 'Distinguish entry-level analyst responsibilities, decision boundaries, and escalation responsibilities.' }),
          curriculumItem({ key: 'soc-01-lesson-04', title: 'Event, alert, and incident', durationMinutes: 20, parentAllocations: [allocation('SOC-101.1', 20)], objective: 'Differentiate recorded events, detection alerts, and declared incidents in an analyst workflow.' }),
          curriculumItem({ key: 'soc-01-lesson-05', title: 'Where alerts come from', durationMinutes: 60, parentAllocations: [allocation('SOC-101.2', 60)], objective: 'Relate identity, endpoint, network, application, and cloud telemetry to the systems that generate it.' }),
          curriculumItem({ key: 'soc-01-lesson-06', title: 'How alert triage works', durationMinutes: 25, parentAllocations: [allocation('SOC-101.1', 25)], objective: 'Apply a repeatable read, verify, scope, decide, and document triage loop.' }),
          curriculumItem({ key: 'soc-01-lesson-07', title: 'Severity, priority, and escalation', durationMinutes: 30, parentAllocations: [allocation('SOC-101.1', 30)], objective: 'Use impact, confidence, scope, and authority to justify priority and escalation.' }),
          curriculumItem({ key: 'soc-01-lesson-08', title: 'Incident response lifecycle', durationMinutes: 25, parentAllocations: [allocation('SOC-101.1', 25)], objective: 'Place alert validation and analyst handoff within the incident response lifecycle.' }),
          curriculumItem({ key: 'soc-01-lesson-09', title: 'Document and escalate', durationMinutes: 30, parentAllocations: [allocation('SOC-101.1', 30)], objective: 'Write a concise handoff that separates observations, analysis, scope, and the requested next action.' }),
        ],
        skills: ['SOC Operations', 'SIEM', 'XDR', 'Alert Triage', 'Incident Response Lifecycle', 'Security Architecture'] },
      'soc-02': { number: 2, week: 1, title: 'Network, Identity & Security Foundations', hours: '11 Hours', durationMinutes: 660, creditMinutes: 660, lessons: 8, labs: 2,
        summary: 'Understand how networks, identities, access controls, and modern security architectures affect security operations.',
        curriculumItems: [
          curriculumItem({ key: 'soc-02-lesson-01', title: 'Network paths', durationMinutes: 60, parentAllocations: [allocation('SOC-101.2', 60)], objective: 'Interpret a connection using its source, destination, route, protocol, trust zone, and outcome.' }),
          curriculumItem({ key: 'soc-02-lesson-02', title: 'Identity and accounts', durationMinutes: 60, parentAllocations: [allocation('SOC-101.2', 60)], objective: 'Distinguish human, service, device, and workload identities when reviewing network and access activity.' }),
          curriculumItem({ key: 'soc-02-lesson-03', title: 'Authentication', durationMinutes: 60, parentAllocations: [allocation('SOC-101.2', 60)], objective: 'Interpret authentication methods and outcomes without treating a successful control decision as proof of authorization.' }),
          curriculumItem({ key: 'soc-02-lesson-04', title: 'Authorization', durationMinutes: 60, parentAllocations: [allocation('SOC-101.2', 60)], objective: 'Explain how roles and permissions govern resource access after authentication.' }),
          curriculumItem({ key: 'soc-02-lesson-05', title: 'MFA', durationMinutes: 60, parentAllocations: [allocation('SOC-101.2', 60)], objective: 'Use multi-factor results with device, route, and session context during analyst review.' }),
          curriculumItem({ key: 'soc-02-lesson-06', title: 'RBAC and least privilege', durationMinutes: 60, parentAllocations: [allocation('SOC-101.2', 60)], objective: 'Assess whether a role assignment has appropriate approval, purpose, and scope.' }),
          curriculumItem({ key: 'soc-02-lesson-07', title: 'PKI', durationMinutes: 60, parentAllocations: [allocation('SOC-101.2', 60)], objective: 'Interpret certificate subject, issuer, use, expiry, and workload context during security review.' }),
          curriculumItem({ key: 'soc-02-lesson-08', title: 'Zero Trust reasoning', durationMinutes: 60, parentAllocations: [allocation('SOC-101.2', 60)], objective: 'Combine identity, device, network, resource, and risk signals to recommend a proportionate control.' }),
        ],
        skills: ['IAM', 'Zero Trust', 'MFA', 'RBAC', 'PKI', 'Network Security'] },
      'soc-03': { number: 3, week: 2, title: 'SIEM & Log Analysis', hours: '7 Hours 45 Minutes', durationMinutes: 465, creditMinutes: 465, lessons: 4, labs: 2,
        summary: 'Learn how analysts use centralized security telemetry to identify and investigate suspicious activity.',
        curriculumItems: [
          curriculumItem({ key: 'soc-03-lesson-01', title: 'Read logs as linked observations', durationMinutes: 45, parentAllocations: [allocation('SOC-101.4', 45)], objective: 'Relate individual log observations to a detection claim while preserving source and time context.' }),
          curriculumItem({ key: 'soc-03-lesson-02', title: 'Normalized log explorer', durationMinutes: 60, parentAllocations: [allocation('SOC-101.5', 60)], objective: 'Compare normalized authentication, directory, application, and system log fields in one timeline.' }),
          curriculumItem({ key: 'soc-03-lesson-03', title: 'Correlation query workbench', durationMinutes: 60, parentAllocations: [allocation('SOC-101.4', 60)], objective: 'Use a bounded query to correlate related events by identity, host, address, and time.' }),
          curriculumItem({ key: 'soc-03-lesson-04', title: 'Build the analyst handoff', durationMinutes: 60, parentAllocations: [allocation('SOC-101.4', 60)], objective: 'Document a supported alert disposition, scope, evidence chain, and escalation request.' }),
        ],
        skills: ['SIEM', 'Log Analysis', 'Alert Triage', 'Event Correlation', 'Detection'] },
      'soc-04': { number: 4, week: 2, title: 'Detection Rules, Threat Intelligence & Automated Monitoring', hours: '5 Hours', durationMinutes: 300, creditMinutes: 300, lessons: 4, labs: 2,
        summary: 'Learn how detections are created, enriched, prioritized, and automated.',
        curriculumItems: [
          curriculumItem({ key: 'soc-04-lesson-01', title: 'Balance coverage, fidelity, and action', durationMinutes: 60, parentAllocations: [allocation('SOC-101.4', 60)], objective: 'Explain how detection coverage, false-positive cost, and response risk shape a rule decision.' }),
          curriculumItem({ key: 'soc-04-lesson-02', title: 'Detection logic desk', durationMinutes: 60, parentAllocations: [allocation('SOC-101.4', 60)], objective: 'Review detection conditions, thresholds, grouping, and exclusions against supplied event patterns.' }),
          curriculumItem({ key: 'soc-04-lesson-03', title: 'Threat intelligence desk', durationMinutes: 30, parentAllocations: [allocation('SOC-101.4', 30)], objective: 'Use source quality, recency, and observed context to enrich rather than replace the evidence.' }),
          curriculumItem({ key: 'soc-04-lesson-04', title: 'Automation boundary', durationMinutes: 30, parentAllocations: [allocation('SOC-101.7', 30)], objective: 'Choose a bounded automated action that preserves review and avoids unsupported disruption.' }),
        ],
        skills: ['Detection Rules', 'Threat Intelligence', 'SOAR', 'Automation', 'Regex'] },
      'soc-05': { number: 5, week: 3, title: 'Endpoint & Malware Investigation', hours: '4 Hours 30 Minutes', durationMinutes: 270, creditMinutes: 270, lessons: 10, labs: 2,
        summary: 'Investigate suspicious activity occurring on endpoints.',
        curriculumItems: [
          curriculumItem({ key: 'soc-05-lesson-01', title: 'Read endpoint telemetry', durationMinutes: 15, parentAllocations: [allocation('SOC-101.4', 15)], objective: 'Distinguish observed endpoint behavior from a product verdict or inferred intent.' }),
          curriculumItem({ key: 'soc-05-lesson-02', title: 'Follow parent and child processes', durationMinutes: 15, parentAllocations: [allocation('SOC-101.3', 15)], objective: 'Use process ancestry to explain how suspicious execution began.' }),
          curriculumItem({ key: 'soc-05-lesson-03', title: 'Inspect command context', durationMinutes: 15, parentAllocations: [allocation('SOC-101.3', 15)], objective: 'Assess executable path, arguments, user, and time as a combined behavior.' }),
          curriculumItem({ key: 'soc-05-lesson-04', title: 'Build an endpoint timeline', durationMinutes: 15, parentAllocations: [allocation('SOC-101.4', 15)], objective: 'Order endpoint observations to distinguish causal activity from nearby noise.' }),
          curriculumItem({ key: 'soc-05-lesson-05', title: 'Evaluate a file', durationMinutes: 15, parentAllocations: [allocation('SOC-101.3', 15)], objective: 'Combine signer, prevalence, reputation, and execution behavior in a file assessment.' }),
          curriculumItem({ key: 'soc-05-lesson-06', title: 'Use hashes carefully', durationMinutes: 15, parentAllocations: [allocation('SOC-101.3', 15)], objective: 'Use a hash to identify matching bytes without treating novelty as proof of maliciousness.' }),
          curriculumItem({ key: 'soc-05-lesson-07', title: 'Recognize persistence', durationMinutes: 15, parentAllocations: [allocation('SOC-101.4', 15)], objective: 'Relate an autostart change to its creating process, path, and surrounding activity.' }),
          curriculumItem({ key: 'soc-05-lesson-08', title: 'Separate prevention from cleanup', durationMinutes: 15, parentAllocations: [allocation('SOC-101.4', 15)], objective: 'Explain why a blocked artifact may not remove existing execution or persistence.' }),
          curriculumItem({ key: 'soc-05-lesson-09', title: 'Scope proportionally', durationMinutes: 15, parentAllocations: [allocation('SOC-101.6', 15)], objective: 'State the confirmed affected scope and the limits of the available endpoint evidence.' }),
          curriculumItem({ key: 'soc-05-lesson-10', title: 'Write a useful handoff', durationMinutes: 15, parentAllocations: [allocation('SOC-101.6', 15)], objective: 'Prepare an endpoint handoff that separates observation, interpretation, and requested action.' }),
        ],
        skills: ['EDR', 'XDR', 'Malware Analysis', 'Endpoint Investigation', 'Process Analysis'] },
      'soc-06': { number: 6, week: 3, title: 'Threat Hunting & Investigation', hours: '2 Hours 45 Minutes', durationMinutes: 165, creditMinutes: 165, lessons: 4, labs: 2,
        summary: 'Move beyond individual alerts and proactively search for evidence of malicious activity.',
        curriculumItems: [
          curriculumItem({ key: 'soc-06-lesson-01', title: 'Start with a testable hypothesis', durationMinutes: 15, parentAllocations: [allocation('SOC-101.7', 15)], objective: 'State an observable hunting hypothesis that available data can support or disprove.' }),
          curriculumItem({ key: 'soc-06-lesson-02', title: 'Use indicators as pivots', durationMinutes: 20, parentAllocations: [allocation('SOC-101.7', 20)], objective: 'Pivot from a seed indicator into related device, identity, time, and behavior context.' }),
          curriculumItem({ key: 'soc-06-lesson-03', title: 'Bookmark the reasoning chain', durationMinutes: 15, parentAllocations: [allocation('SOC-101.6', 15)], objective: 'Preserve the minimum evidence set that establishes behavior and current scope.' }),
          curriculumItem({ key: 'soc-06-lesson-04', title: 'Map behavior after validation', durationMinutes: 25, parentAllocations: [allocation('SOC-101.7', 10), allocation('SOC-101.6', 15)], objective: 'Map only demonstrated adversary behavior and document the investigation limits.' }),
        ],
        skills: ['Threat Hunting', 'IOC Analysis', 'Correlation', 'Investigation', 'Behavior Analytics'] },
      'soc-07': { number: 7, week: 4, title: 'Network & Email Analysis', hours: '10 Hours', durationMinutes: 600, creditMinutes: 600, lessons: 4, labs: 2,
        summary: 'Analyze network traffic and email evidence during security investigations.',
        curriculumItems: [
          curriculumItem({ key: 'soc-07-lesson-01', title: 'Follow identity, artifact, delivery, and session', durationMinutes: 30, parentAllocations: [allocation('SOC-101.3', 30)], objective: 'Relate sender identity, message artifacts, delivery, and subsequent network activity without assuming causation.' }),
          curriculumItem({ key: 'soc-07-lesson-02', title: 'Network session ledger', durationMinutes: 45, parentAllocations: [allocation('SOC-101.5', 45)], objective: 'Interpret DNS and TLS session records using time, device, destination, process, and outcome.' }),
          curriculumItem({ key: 'soc-07-lesson-03', title: 'Email evidence and delivery trace', durationMinutes: 45, parentAllocations: [allocation('SOC-101.3', 30), allocation('SOC-101.5', 15)], objective: 'Assess sender alignment, URL and attachment evidence, and delivery scope from the supplied trace.' }),
          curriculumItem({ key: 'soc-07-lesson-04', title: 'Correlation workbench', durationMinutes: 30, parentAllocations: [allocation('SOC-101.5', 30)], objective: 'Correlate the delivered message with associated network observations and state the bounded scope.' }),
        ],
        skills: ['Packet Analysis', 'DNS', 'Email Security', 'Phishing Analysis', 'Network Investigation'] },
      'soc-08': { number: 8, week: 4, title: 'Vulnerability Findings & SOC Prioritization', hours: '6 Hours 45 Minutes', durationMinutes: 405, creditMinutes: 405, lessons: 4, labs: 2,
        summary: 'Learn how a SOC analyst validates, prioritizes, and routes vulnerability findings for remediation ownership.',
        curriculumItems: [
          curriculumItem({ key: 'soc-08-lesson-01', title: 'Treat vulnerability data as a decision input', durationMinutes: 30, parentAllocations: [allocation('SOC-101.3', 30)], objective: 'Interpret CVE, CVSS, exploitability, asset role, and exposure as inputs to an analyst decision.' }),
          curriculumItem({ key: 'soc-08-lesson-02', title: 'Exposure-driven remediation priority', durationMinutes: 30, parentAllocations: [allocation('SOC-101.3', 15), allocation('SOC-101.7', 15)], objective: 'Prioritize a finding using exposure, evidence of activity, business context, and available controls.' }),
          curriculumItem({ key: 'soc-08-lesson-03', title: 'Validate before you rank', durationMinutes: 20, parentAllocations: [allocation('SOC-101.7', 20)], objective: 'Validate finding freshness, affected scope, compensating controls, and supporting telemetry before ranking.' }),
          curriculumItem({ key: 'soc-08-lesson-04', title: 'Close the decision loop', durationMinutes: 25, parentAllocations: [allocation('SOC-101.7', 25)], objective: 'Document the disposition, owner, next action, due point, and escalation condition for a finding.' }),
        ],
        skills: ['Vulnerability Prioritization', 'CVSS', 'CVE', 'Risk Prioritization', 'Remediation', 'Attack Surface Management'] },
      'soc-09': { number: 9, week: 5, title: 'Incident Response', hours: '2 Hours 30 Minutes', durationMinutes: 150, creditMinutes: 150, lessons: 1, labs: 2,
        summary: 'Manage security incidents from initial detection through containment and recovery.',
        curriculumItems: [
          curriculumItem({ key: 'soc-09-lesson-01', title: 'Act on evidence, not urgency alone', durationMinutes: 30, parentAllocations: [allocation('SOC-101.6', 30)], objective: 'Choose proportionate containment, eradication, recovery, and escalation steps from confirmed incident evidence.' }),
        ],
        skills: ['Incident Response', 'Containment', 'Eradication', 'Recovery', 'Escalation'] },
      'soc-10': { number: 10, week: 5, title: 'Incident Evidence Handling, Chain of Custody & Case Documentation', hours: '4 Hours 30 Minutes', durationMinutes: 270, creditMinutes: 270, lessons: 2, labs: 2,
        summary: 'Understand evidence handling, chain-of-custody concepts, and structured incident analysis.',
        curriculumItems: [
          curriculumItem({ key: 'soc-10-lesson-01', title: 'Post-containment evidence intake', durationMinutes: 15, parentAllocations: [allocation('SOC-101.6', 15)], objective: 'Record evidence source, acquisition context, integrity controls, custody, and specialist escalation boundaries.' }),
          curriculumItem({ key: 'soc-10-lesson-02', title: 'Attachment-to-persistence reconstruction', durationMinutes: 15, parentAllocations: [allocation('SOC-101.6', 15)], objective: 'Separate observed facts, supported causal analysis, framework mapping, and explicit unknowns in a case record.' }),
        ],
        skills: ['Chain of Custody', 'Evidence Handling', 'MITRE ATT&CK', 'Root Cause Analysis', 'Incident Analysis'] },
      'soc-11': { number: 11, week: 6, title: 'SOC Operations, Metrics, Reporting & Communication', hours: '3 Hours 15 Minutes', durationMinutes: 195, creditMinutes: 195, lessons: 3, labs: 2,
        summary: 'Turn technical findings into actionable information for security teams, leadership, and business stakeholders.',
        curriculumItems: [
          curriculumItem({ key: 'soc-11-lesson-01', title: 'SOC performance and queue health', durationMinutes: 25, parentAllocations: [allocation('SOC-101.7', 25)], objective: 'Interpret alert volume, false-positive rate, backlog, service levels, and response-time trends without overstating causation.' }),
          curriculumItem({ key: 'soc-11-lesson-02', title: 'Operations brief and shift handoff', durationMinutes: 25, parentAllocations: [allocation('SOC-101.6', 15), allocation('SOC-101.7', 10)], objective: 'Prepare an actionable shift handoff that names evidence, operational risk, owner, and next review point.' }),
          curriculumItem({ key: 'soc-11-lesson-03', title: 'Case note, executive report, escalation and closure', durationMinutes: 25, parentAllocations: [allocation('SOC-101.6', 15), allocation('SOC-101.7', 10)], objective: 'Adapt one bounded incident record for technical case, executive, escalation, and closure audiences.' }),
        ],
        skills: ['SOC Operations', 'Security Metrics', 'Reporting', 'Communication', 'Executive Briefing'] },
      'soc-12': { number: 12, week: 6, title: 'SOC Analyst Capstone', hours: '4 Hours', durationMinutes: 240, creditMinutes: 240, lessons: 0, labs: 1, isCapstone: true,
        summary: 'A realistic multi-stage security incident investigated end to end in the Mission Next security operations simulator.',
        curriculumItems: [],
        skills: ['SIEM Investigation', 'Threat Hunting', 'Incident Response', 'Evidence Handling', 'Security Reporting'] },
    },
  },
  {
    slug: 'ai-ml',
    category: 'Artificial Intelligence',
    icon: 'ri-robot-2-line',
    eyebrow: 'Mission Next',
    cardTitle: 'Foundations of AI & Machine Learning',
    title: 'Foundations of AI & Machine Learning',
    description:
      'Applied Python programming, data preparation, and machine learning model training using modern AI frameworks and tools.',
    badge: 'Pivot to the future of Data Science',
    weeks: 6,
    moduleCount: 12,
    isPublished: false,
    // Aligned to the CRISP-DM lifecycle and current MLOps practice.
    weekGroups: weekGroups([
      'Programming & Data Foundations',
      'Data Preparation & Exploration',
      'Core Machine Learning',
      'Model Quality & Deep Learning',
      'Applied AI & Deployment',
      'Professional Practice & Capstone',
    ], 'aim'),
    /* Authored from docs/other-tracks/AI_ML_ENGINEERING_CURRICULUM.md (2026-09-10). Key prefix
     * stays 'aim' (not the doc's 'aiml') to match the already-registered
     * module-lab slot (ai-ml-module-01.js's registerModuleLab call) and
     * weekGroups() above — docs/specs/MODULE_STANDARD.md: never rename a key. */
    modules: {
      'aim-01': mod({
        key: 'aim-01', number: 1, week: 1, title: 'Python Programming Foundations',
        summary: 'Write, run, and debug Python programs using the core language constructs and standard-library tools that every later module assumes — variables, control flow, functions, data structures, file I/O, and virtual environments.',
        hours: '6–8 Hours', durationMinutes: 420, creditMinutes: 420, lessons: 5, labs: 2,
        objectives: [
          'Write Python scripts using conditionals, loops, functions, and exceptions.',
          'Manipulate lists, dictionaries, tuples, and sets to model structured data.',
          'Read and write CSV/JSON files using the standard library.',
          'Configure an isolated Python environment with venv and pip.',
          'Debug a failing script using tracebacks and a debugger (pdb or an IDE debugger).',
        ],
        topics: [{ items: [
          'Python syntax, types, and operators; mutability vs. immutability',
          "Control flow: if/elif/else, for, while, comprehensions",
          'Functions: parameters, default args, *args/**kwargs, scope, closures',
          'Core data structures: list, dict, tuple, set and when to use each',
          'Exceptions: try/except/finally, raising custom exceptions',
          'File I/O: text files, csv module, json module',
          'Modules and packages; import mechanics; the standard library tour',
          'Virtual environments (venv), pip, requirements.txt',
          'Intro to numpy arrays as a preview of vectorized thinking (bridges to Module 02)',
        ] }],
        handsOn: [
          { title: 'Command-Line Data Utility', steps: [
            'Scaffold a venv and a requirements.txt.',
            'Write a script that reads a CSV of records, filters rows by a condition, and writes the filtered result to a new CSV.',
            "Add exception handling for malformed rows (log and skip, don't crash).",
            'Add a --summary flag that prints row counts before/after filtering.',
          ] },
          { title: 'Debugging Drill', steps: [
            'Given a script with three seeded bugs (an off-by-one loop, a mutable default argument, and an unhandled KeyError), reproduce each failure from its traceback.',
            'Fix each bug and add a regression check that would have caught it.',
          ] },
        ],
        skills: ['Python', 'Data Structures', 'Debugging', 'Virtual Environments', 'CLI Tooling'],
        assessment: { knowledgeCheck: true, practicalLab: true, capstoneGate: false },
        prerequisites: [], isCapstone: false, status: 'authored',
      }),
      'aim-02': mod({
        key: 'aim-02', number: 2, week: 1, title: 'Data Fundamentals, Mathematics & Statistics',
        summary: 'Build the quantitative reasoning that every ML algorithm sits on top of — linear algebra for representing data, probability for reasoning under uncertainty, and descriptive/inferential statistics for deciding whether a pattern in data is real.',
        hours: '7–9 Hours', durationMinutes: 480, creditMinutes: 480, lessons: 5, labs: 2,
        objectives: [
          'Represent data as vectors and matrices and perform core linear-algebra operations (dot product, matrix multiplication, transpose).',
          'Compute and interpret descriptive statistics (mean, median, variance, standard deviation, percentiles) for a dataset.',
          "Apply basic probability rules (conditional probability, Bayes' theorem) to a classification scenario.",
          'Distinguish correlation from causation and identify when a sample statistic likely reflects noise rather than signal.',
          'Use numpy to perform vectorized numerical computation instead of manual loops.',
        ],
        topics: [{ items: [
          'Vectors, matrices, dot products, matrix multiplication, transpose, norms',
          'Descriptive statistics: mean, median, mode, variance, standard deviation, quartiles, outliers',
          "Probability basics: independence, conditional probability, Bayes' theorem",
          'Distributions: normal, binomial, uniform — what each models',
          "Correlation vs. causation; Simpson's paradox as a cautionary example",
          'Sampling, sample size, and why small samples mislead',
          'Hypothesis testing at a conceptual level (null hypothesis, p-value, significance) — enough to read a result, not a full stats course',
          'numpy arrays: shape, broadcasting, vectorized operations vs. Python loops',
        ] }],
        handsOn: [
          { title: 'Vectorized Statistics with NumPy', steps: [
            'Load a numeric dataset into a numpy array.',
            'Compute mean, median, standard deviation, and IQR-based outlier bounds without Python-level loops.',
            'Re-implement the same computation with a manual loop and compare runtime on a large array.',
          ] },
          { title: "Bayes' Theorem on a Real Scenario", steps: [
            'Given a spam-classifier scenario with prior probabilities and observed word frequencies, compute the posterior probability a message is spam by hand and then in code.',
            'Explain, in writing, why a 99%-accurate test can still produce mostly false positives when the underlying condition is rare (base rate fallacy).',
          ] },
        ],
        skills: ['Linear Algebra', 'Probability', 'Statistics', 'NumPy', 'Data Reasoning'],
        assessment: { knowledgeCheck: true, practicalLab: true, capstoneGate: false },
        prerequisites: ['aim-01'], isCapstone: false, status: 'authored',
      }),
      'aim-03': mod({
        key: 'aim-03', number: 3, week: 2, title: 'Data Acquisition, Cleaning & Preparation',
        summary: 'Turn messy, real-world data into a clean, model-ready dataset — pulling data from files and APIs, handling missing and inconsistent values, and structuring the work using the CRISP-DM data-preparation phase.',
        hours: '7–9 Hours', durationMinutes: 480, creditMinutes: 480, lessons: 5, labs: 2,
        objectives: [
          'Acquire data from local files, a REST API, and a relational database.',
          'Identify and handle missing values, duplicates, and inconsistent types in a dataset using pandas.',
          'Apply the CRISP-DM data-preparation phase to justify each cleaning decision in writing.',
          'Detect and treat outliers using a defensible, documented method.',
          'Split a dataset into training and test sets without leaking information between them.',
        ],
        topics: [{ items: [
          'CRISP-DM overview and where data preparation sits in the lifecycle',
          'Acquiring data: flat files, REST APIs (requests), SQL queries',
          'pandas fundamentals: DataFrame, Series, indexing, filtering',
          'Missing data: detection (isna), strategies (drop, impute, flag) and when each is appropriate',
          'Duplicates and inconsistent categorical encodings (e.g., "NY" vs. "New York")',
          'Type coercion and schema validation',
          'Outlier detection: IQR method, z-score method',
          'Train/test split; why splitting before cleaning-derived statistics (e.g., imputation values) avoids data leakage',
          'Documenting cleaning decisions for reproducibility',
        ] }],
        handsOn: [
          { title: 'Multi-Source Data Pull', steps: [
            'Pull a dataset from a public REST API into a pandas.DataFrame.',
            'Merge it with a local CSV on a shared key.',
            'Validate the merge (row counts before/after, check for unexpected nulls introduced by the join).',
          ] },
          { title: 'Clean-and-Document Pipeline', steps: [
            'Given a deliberately messy dataset (missing values, duplicate rows, inconsistent category labels, a few extreme outliers), write a pandas cleaning script.',
            'For every transformation, write a one-line comment justifying the choice (why impute vs. drop, why this outlier bound).',
            'Split the cleaned data into train/test sets and confirm no row appears in both.',
          ] },
        ],
        skills: ['pandas', 'Data Cleaning', 'REST APIs', 'CRISP-DM', 'Data Validation'],
        assessment: { knowledgeCheck: true, practicalLab: true, capstoneGate: false },
        prerequisites: ['aim-01', 'aim-02'], isCapstone: false, status: 'authored',
      }),
      'aim-04': mod({
        key: 'aim-04', number: 4, week: 2, title: 'Exploratory Data Analysis & Visualization',
        summary: "Use exploratory data analysis (EDA) and visualization to understand a dataset's structure, relationships, and quality problems before any model is built — and to communicate those findings clearly.",
        hours: '6–8 Hours', durationMinutes: 420, creditMinutes: 420, lessons: 4, labs: 2,
        objectives: [
          'Profile a dataset\'s shape, types, and distributions before modeling.',
          'Choose the correct chart type for a given variable relationship (distribution, comparison, correlation, composition, trend over time).',
          'Detect multicollinearity and skew visually and numerically.',
          'Build a correlation matrix and interpret it without over-claiming causation.',
          'Produce an EDA summary a non-technical stakeholder can act on.',
        ],
        topics: [{ items: [
          "The purpose of EDA in CRISP-DM's data understanding phase",
          'Univariate analysis: histograms, box plots, summary statistics',
          'Bivariate/multivariate analysis: scatter plots, pair plots, correlation heatmaps',
          'Categorical analysis: bar charts, cross-tabulations',
          'Time-series visualization basics: trend, seasonality',
          'Choosing the right chart for the question being asked',
          'Multicollinearity: what it is, why it matters for later modeling',
          'Visualization libraries: matplotlib fundamentals, seaborn for statistical plots',
          'Communicating findings: a short written EDA summary for stakeholders',
        ] }],
        handsOn: [
          { title: 'Full Dataset Profile', steps: [
            'Given a cleaned dataset from Module 03, produce histograms for all numeric columns and bar charts for all categorical columns.',
            'Build a correlation heatmap and identify the three strongest relationships.',
            'Flag any variable pair with correlation above 0.85 as a multicollinearity risk for later modeling.',
          ] },
          { title: 'Stakeholder EDA Brief', steps: [
            "Write a one-page, non-technical summary of the dataset's key patterns, data-quality caveats, and one recommendation for modeling, backed by at most three charts.",
          ] },
        ],
        skills: ['EDA', 'matplotlib', 'seaborn', 'Data Visualization', 'Stakeholder Communication'],
        assessment: { knowledgeCheck: true, practicalLab: true, capstoneGate: false },
        prerequisites: ['aim-03'], isCapstone: false, status: 'authored',
      }),
      'aim-05': mod({
        key: 'aim-05', number: 5, week: 3, title: 'Supervised Learning: Regression & Classification',
        summary: 'Build, train, and interpret the core supervised-learning algorithms — linear and logistic regression, decision trees, and ensemble methods — and apply them to real regression and classification problems.',
        hours: '9–11 Hours', durationMinutes: 600, creditMinutes: 600, lessons: 6, labs: 3,
        objectives: [
          'Train a linear regression model and interpret its coefficients.',
          'Train a logistic regression model and interpret it as a probability estimator, not a hard rule.',
          'Build and prune a decision tree, explaining the bias/variance tradeoff at each depth.',
          'Train an ensemble model (random forest or gradient boosting) and compare it against a single-tree baseline.',
          'Select an appropriate algorithm for a given problem type and dataset size.',
        ],
        topics: [{ items: [
          'Supervised learning framing: features, target, training vs. inference',
          'Linear regression: assumptions, coefficients, residuals, R²',
          'Logistic regression: log-odds, sigmoid, decision threshold',
          'Decision trees: splits, impurity (Gini, entropy), overfitting via depth',
          'Ensembles: bagging (random forest) vs. boosting (gradient boosting) at a conceptual level',
          'Bias/variance tradeoff',
          'Regularization (L1/L2) as a way to control overfitting',
          "scikit-learn's estimator API: .fit(), .predict(), .score()",
          'Baseline models — why every project needs one before claiming "the model works"',
        ] }],
        handsOn: [
          { title: 'Regression: Predicting a Continuous Target', steps: [
            'Train a linear regression model on a numeric dataset from Module 04.',
            'Interpret at least three coefficients in plain language.',
            'Compare against a "predict the mean" baseline and report the improvement.',
          ] },
          { title: 'Classification: Binary Outcome', steps: [
            'Train a logistic regression and a decision tree on the same classification dataset.',
            'Compare predictions at the default 0.5 threshold and explain a case where a different threshold would be more appropriate (e.g., a cost-sensitive scenario).',
          ] },
          { title: 'Ensembles vs. a Single Tree', steps: [
            'Train a random forest on the same data as Lab 2.',
            'Compare accuracy, and explain in writing why the ensemble is more stable across different train/test splits.',
          ] },
        ],
        skills: ['scikit-learn', 'Regression', 'Classification', 'Decision Trees', 'Ensemble Methods'],
        assessment: { knowledgeCheck: true, practicalLab: true, capstoneGate: false },
        prerequisites: ['aim-04'], isCapstone: false, status: 'authored',
      }),
      'aim-06': mod({
        key: 'aim-06', number: 6, week: 3, title: 'Unsupervised Learning & Feature Engineering',
        summary: 'Find structure in unlabeled data with clustering and dimensionality reduction, and learn to engineer features that make any downstream model — supervised or unsupervised — more effective.',
        hours: '8–10 Hours', durationMinutes: 540, creditMinutes: 540, lessons: 5, labs: 2,
        objectives: [
          'Cluster a dataset using k-means and evaluate the result with an appropriate metric (e.g., silhouette score).',
          'Reduce dimensionality with PCA and explain what the retained components represent.',
          'Engineer new features from raw data (encoding, scaling, interaction terms) that improve model performance.',
          'Choose between one-hot encoding and other categorical-encoding strategies based on cardinality.',
          'Explain when unsupervised techniques are appropriate versus when labeled data and supervised learning are the better fit.',
        ],
        topics: [{ items: [
          'Unsupervised learning framing: no target label, finding structure',
          'K-means clustering: centroids, choosing k (elbow method, silhouette score)',
          'Hierarchical clustering at a conceptual level',
          'Dimensionality reduction: PCA — variance explained, component interpretation',
          'Feature engineering: scaling (standardization, min-max), encoding (one-hot, ordinal, target encoding), interaction and polynomial features',
          'Handling high-cardinality categorical features',
          'Feature selection: filter, wrapper, and embedded methods at a conceptual level',
          'Pipelines: chaining preprocessing and modeling steps reproducibly',
        ] }],
        handsOn: [
          { title: 'Customer Segmentation with K-Means', steps: [
            "Standardize a dataset's numeric features.",
            'Run k-means across a range of k values and select k using the elbow method and silhouette score.',
            'Profile each resulting cluster in plain language (who is in it, what makes it distinct).',
          ] },
          { title: 'Feature Engineering Pipeline', steps: [
            'Build a scikit-learn Pipeline that scales numeric features, one-hot encodes categorical features, and adds one interaction feature.',
            "Compare a downstream model's performance with and without the engineered features.",
          ] },
        ],
        skills: ['Clustering', 'PCA', 'Feature Engineering', 'scikit-learn Pipelines', 'Dimensionality Reduction'],
        assessment: { knowledgeCheck: true, practicalLab: true, capstoneGate: false },
        prerequisites: ['aim-05'], isCapstone: false, status: 'authored',
      }),
      'aim-07': mod({
        key: 'aim-07', number: 7, week: 4, title: 'Model Evaluation, Validation & Tuning',
        summary: 'Move past "accuracy" as the only metric — evaluate models with the right metric for the problem, validate results rigorously with cross-validation, and tune hyperparameters without overfitting to the test set.',
        hours: '8–10 Hours', durationMinutes: 540, creditMinutes: 540, lessons: 5, labs: 2,
        objectives: [
          'Select an evaluation metric appropriate to a given problem (e.g., precision/recall for imbalanced classification, RMSE for regression).',
          'Build and interpret a confusion matrix and an ROC curve.',
          'Apply k-fold cross-validation to get a stable estimate of model performance.',
          'Tune hyperparameters using grid search or randomized search without leaking test data into the tuning process.',
          "Explain a model's evaluation results to a non-technical stakeholder in terms of business impact.",
        ],
        topics: [{ items: [
          'Why accuracy alone is misleading on imbalanced data',
          'Confusion matrix: true/false positives/negatives',
          'Precision, recall, F1 score; the precision/recall tradeoff',
          'ROC curve and AUC',
          'Regression metrics: MAE, MSE, RMSE, R²',
          'k-fold cross-validation; stratified k-fold for classification',
          'Hyperparameter tuning: grid search vs. randomized search',
          'The three-way split (train/validation/test) and why the test set is touched only once',
          'Evaluation in CRISP-DM: what "does the model meet business requirements" actually means',
        ] }],
        handsOn: [
          { title: 'Metric Selection on Imbalanced Data', steps: [
            'Given a classification dataset where the positive class is 5% of rows, train a baseline model and report accuracy.',
            'Report precision, recall, F1, and AUC instead, and explain in writing why accuracy alone was misleading here.',
          ] },
          { title: 'Cross-Validated Hyperparameter Tuning', steps: [
            'Set up 5-fold cross-validation for a chosen model.',
            'Run a grid search over at least two hyperparameters.',
            'Report the best configuration and its cross-validated score, and confirm the held-out test set was touched only once, at the end.',
          ] },
        ],
        skills: ['Model Evaluation', 'Cross-Validation', 'Hyperparameter Tuning', 'Precision/Recall', 'ROC/AUC'],
        assessment: { knowledgeCheck: true, practicalLab: true, capstoneGate: false },
        prerequisites: ['aim-05', 'aim-06'], isCapstone: false, status: 'authored',
      }),
      'aim-08': mod({
        key: 'aim-08', number: 8, week: 4, title: 'Neural Networks & Deep Learning Foundations',
        summary: "The heaviest module in the program. Build a neural network from its components — neurons, layers, activation functions, backpropagation — and train one with a modern deep-learning framework.",
        hours: '9–12 Hours', durationMinutes: 630, creditMinutes: 630, lessons: 6, labs: 3,
        objectives: [
          'Explain how a single neuron and a multi-layer network compute a prediction (forward pass).',
          'Explain, at a conceptual and mathematical level, how backpropagation and gradient descent update weights.',
          'Choose an appropriate activation function and loss function for a given problem type.',
          'Train a feedforward neural network in PyTorch (or TensorFlow/Keras) on a real dataset.',
          'Diagnose and address overfitting in a neural network using dropout, regularization, or early stopping.',
        ],
        topics: [{ items: [
          'The perceptron; from a single neuron to a multi-layer network',
          'Activation functions: sigmoid, tanh, ReLU and its variants — why ReLU dominates modern hidden layers',
          'Forward pass, loss functions (cross-entropy, MSE), backpropagation',
          'Gradient descent and its variants (SGD, momentum, Adam) at a conceptual level',
          'Learning rate: too high vs. too low, learning-rate schedules',
          'Overfitting in deep nets: dropout, weight decay, early stopping, batch normalization',
          'Convolutional layers at an introductory level (why they suit images)',
          'Recurrent/sequence concepts at an introductory level (why order matters for text/time series) — sets up Module 09',
          "Framework tour: PyTorch tensors, nn.Module, the training loop; brief contrast with TensorFlow/Keras",
        ] }],
        handsOn: [
          { title: 'Neural Network From Scratch (NumPy)', steps: [
            'Implement forward propagation for a 2-layer network by hand with numpy (no framework).',
            'Implement backpropagation and gradient descent for the same network.',
            'Train it on a small synthetic dataset and confirm the loss decreases.',
          ] },
          { title: 'Framework Training Loop', steps: [
            'Rebuild the same architecture in PyTorch using nn.Module.',
            'Train it on a real image or tabular dataset, tracking training and validation loss per epoch.',
          ] },
          { title: 'Fighting Overfitting', steps: [
            'Train a deliberately over-parameterized network until validation loss diverges from training loss.',
            'Apply dropout and/or early stopping and show the corrected train/validation curves.',
          ] },
        ],
        skills: ['Neural Networks', 'PyTorch', 'Backpropagation', 'Deep Learning', 'Regularization'],
        assessment: { knowledgeCheck: true, practicalLab: true, capstoneGate: false },
        prerequisites: ['aim-05', 'aim-07'], isCapstone: false, status: 'authored',
      }),
      'aim-09': mod({
        key: 'aim-09', number: 9, week: 5, title: 'Applied AI: Language, Vision & Generative Models',
        summary: 'Apply deep learning to real modalities — computer vision with CNNs, language with transformers, and generative models — using pretrained models rather than training everything from scratch, the way this work happens in industry today.',
        hours: '8–10 Hours', durationMinutes: 540, creditMinutes: 540, lessons: 5, labs: 2,
        objectives: [
          'Explain how a convolutional neural network processes image data differently from a fully-connected network.',
          'Explain, at a conceptual level, how self-attention lets a transformer model relate distant tokens in a sequence.',
          'Use a pretrained model (vision or language) via transfer learning / fine-tuning on a new, smaller dataset.',
          'Build a basic application using a pretrained language model (e.g., classification or retrieval-augmented generation) via an API or local inference.',
          'Identify the main risks generative models introduce (hallucination, bias amplification, prompt injection) and one mitigation for each.',
        ],
        topics: [{ items: [
          'Convolutional neural networks: filters, pooling, feature maps; why CNNs suit images',
          'Transfer learning: fine-tuning a pretrained vision model on a small dataset',
          'The attention mechanism and the transformer architecture, conceptually ("Attention Is All You Need")',
          'Pretrained language models: tokenization, embeddings, fine-tuning vs. prompting',
          'Generative models at a survey level: autoencoders, GANs, diffusion models, and generative language models — what each is used for',
          'Practical LLM application patterns: prompting, retrieval-augmented generation (RAG), function/tool calling',
          'Risks specific to generative AI: hallucination, bias amplification, prompt injection, data leakage through prompts — and how they map onto the OWASP LLM Top 10',
        ] }],
        handsOn: [
          { title: 'Transfer Learning for Image Classification', steps: [
            'Load a pretrained CNN (e.g., a ResNet-family model) with frozen base layers.',
            'Fine-tune only the final layer(s) on a small, new image dataset.',
            'Compare accuracy and training time against training the same architecture from scratch.',
          ] },
          { title: 'Applied LLM Mini-Project', steps: [
            'Use a pretrained language model (via a hosted API or a local model through Hugging Face) to build a small classification or question-answering feature over a provided document set.',
            'Deliberately probe it with an ambiguous or adversarial input and document the failure mode observed (e.g., hallucinated fact, prompt injection attempt) and one mitigation.',
          ] },
        ],
        skills: ['CNNs', 'Transformers', 'Transfer Learning', 'Hugging Face', 'Generative AI Risk'],
        assessment: { knowledgeCheck: true, practicalLab: true, capstoneGate: false },
        prerequisites: ['aim-08'], isCapstone: false, status: 'authored',
      }),
      'aim-10': mod({
        key: 'aim-10', number: 10, week: 5, title: 'MLOps: Deployment, Pipelines & Monitoring',
        summary: "Take a trained model out of a notebook and into production — packaging it, serving predictions through an API, tracking experiments, building a repeatable pipeline, and monitoring for drift once it's live.",
        hours: '8–10 Hours', durationMinutes: 540, creditMinutes: 540, lessons: 5, labs: 2,
        objectives: [
          'Package a trained model and serve it behind a REST API for inference.',
          'Track experiments (parameters, metrics, artifacts) so any run is reproducible.',
          'Build a repeatable training pipeline instead of a one-off notebook run.',
          'Explain what model drift and data drift are and how to detect them in production.',
          'Describe a rollback plan for a model that degrades after deployment.',
        ],
        topics: [{ items: [
          "CRISP-DM's deployment phase in a modern, automated context",
          'Model packaging: serialization (e.g., pickling, ONNX at a conceptual level), versioning',
          'Serving predictions: a minimal REST API wrapping a trained model',
          'Experiment tracking: parameters, metrics, and artifacts with a tool like MLflow',
          'Building a pipeline: separating data prep, training, and evaluation into reproducible, orderable steps',
          'Model and data drift: what changes in production, how to detect it (statistical tests, monitoring dashboards)',
          'Monitoring: latency, prediction distribution, error rates, data-quality checks on incoming requests',
          'Rollback and champion/challenger deployment patterns at a conceptual level',
          'CI/CD concepts applied to ML (retraining triggers, automated evaluation gates before promotion)',
        ] }],
        handsOn: [
          { title: 'Track, Package, and Serve', steps: [
            'Use MLflow (or an equivalent) to log parameters, metrics, and the trained model artifact for at least three training runs.',
            "Package the best run's model and wrap it in a minimal REST API endpoint that accepts a JSON payload and returns a prediction.",
          ] },
          { title: 'Simulate Drift and Monitor', steps: [
            'Build a small monitoring script that compares the distribution of incoming inference requests against the training data distribution.',
            'Deliberately feed the endpoint out-of-distribution inputs and show the monitoring script flags the drift.',
            'Write a short rollback plan describing the trigger condition and the steps to revert to the previous model version.',
          ] },
        ],
        skills: ['MLOps', 'Model Deployment', 'MLflow', 'Model Monitoring', 'CI/CD for ML'],
        assessment: { knowledgeCheck: true, practicalLab: true, capstoneGate: false },
        prerequisites: ['aim-07', 'aim-08'], isCapstone: false, status: 'authored',
      }),
      'aim-11': mod({
        key: 'aim-11', number: 11, week: 6, title: 'Responsible AI, Ethics & Communicating Results',
        summary: 'Professional practice for this track: identifying bias and fairness problems in models, applying a risk framework, and explaining model behavior and limitations to both technical and non-technical audiences.',
        hours: '6–8 Hours', durationMinutes: 420, creditMinutes: 420, lessons: 4, labs: 1,
        objectives: [
          'Identify potential sources of bias in a dataset or model and describe their downstream impact on affected groups.',
          'Apply at least one model-interpretability technique to explain an individual prediction.',
          "Map a project's AI risks to a recognized framework (NIST AI RMF) and document mitigations.",
          "Write a model card / documentation artifact that communicates a model's purpose, limitations, and intended use.",
          'Present model results and limitations to a non-technical audience without overstating certainty.',
        ],
        topics: [{ items: [
          'Where bias enters an ML system: historical data, sampling, labeling, proxy variables, feedback loops',
          'Fairness at a conceptual level: what "fair" can mean across different, sometimes conflicting definitions',
          'Model interpretability: global vs. local explanations; feature importance; SHAP/LIME at a conceptual and applied level',
          'The NIST AI Risk Management Framework: govern, map, measure, manage',
          'Model documentation: model cards, limitations, intended use, out-of-scope use',
          'Privacy considerations: what training data a model can leak, and why that matters for deployment decisions',
          'Communicating uncertainty and limitations honestly to stakeholders, without either overselling or burying the caveats',
          "Generative-AI-specific responsible-use considerations (building on Module 09's risk topic)",
        ] }],
        handsOn: [
          { title: 'Explain, Document, and Present', steps: [
            'Take a model trained earlier in the program and apply a local interpretability technique (e.g., SHAP) to explain one individual prediction.',
            'Audit the training data for at least one plausible source of bias (e.g., an underrepresented group, a proxy variable) and document the finding.',
            'Write a one-page model card covering purpose, training data summary, performance by key subgroup, known limitations, and intended/out-of-scope use.',
            "Deliver a 5-minute plain-language summary of the model's results and limitations as if presenting to a non-technical stakeholder.",
          ] },
        ],
        skills: ['Responsible AI', 'Model Interpretability', 'Bias Auditing', 'Model Documentation', 'Technical Communication'],
        assessment: { knowledgeCheck: true, practicalLab: true, capstoneGate: false },
        prerequisites: ['aim-07', 'aim-09', 'aim-10'], isCapstone: false, status: 'authored',
      }),
      'aim-12': mod({
        key: 'aim-12', number: 12, week: 6, title: 'AI & Machine Learning Capstone',
        summary: 'Not a quiz — a single realistic, multi-stage project that requires most of the program\'s skills end to end, producing a portfolio-grade deliverable, mirroring the SOC track\'s 12-stage capstone pattern at a similar 8–12 stage scope.',
        hours: '10–12 Hours', durationMinutes: 660, creditMinutes: 660, lessons: 4, labs: 1,
        objectives: [
          'Scope a machine learning problem from a business question through the full CRISP-DM lifecycle.',
          'Acquire, clean, and explore a real or realistic dataset independently.',
          'Train, evaluate, and select a model using rigorous validation, not a single train/test split.',
          'Package and demonstrate the model behind a served interface (API or simple app).',
          "Document the project's limitations, risks, and intended use in a model card, and present the full project to a mixed technical/non-technical audience.",
        ],
        topics: [{ items: [
          'Business Understanding — problem statement, target variable, success metric',
          'Data Acquisition & Cleaning — documented transformations, as in Module 03',
          'Exploratory Data Analysis — signals and data-quality caveats, as in Module 04',
          'Feature Engineering — at least three justified engineered features, as in Module 06',
          'Modeling — at least two model types with cross-validation',
          'Evaluation & Selection — metrics appropriate to the problem, justified in writing, as in Module 07',
          'Deployment & Monitoring Plan — a served endpoint and a drift/monitoring plan, as in Module 10',
          'Responsible AI Review & Presentation — a model card and a final presentation, as in Module 11',
        ] }],
        handsOn: [
          { title: 'Integrated Capstone Scenario (8 stages)', steps: [
            'Business Understanding: write a one-page problem statement — the decision the model needs to support, the target variable, and the success metric.',
            'Data Acquisition & Cleaning: acquire the provided (or student-sourced, with instructor approval) dataset; clean and document every transformation.',
            'Exploratory Data Analysis: profile the dataset and produce a short EDA brief identifying the strongest signals and data-quality caveats.',
            'Feature Engineering: engineer and justify at least three features beyond the raw columns.',
            'Modeling: train at least two model types (e.g., a linear/logistic baseline and an ensemble or neural network), using cross-validation.',
            'Evaluation & Selection: select a final model using metrics appropriate to the problem (not just accuracy), and justify the choice in writing.',
            'Deployment & Monitoring Plan: package the chosen model behind a minimal served endpoint and write a monitoring/drift plan, even if full production monitoring is not implemented.',
            'Responsible AI Review & Presentation: produce a model card (purpose, data, performance by subgroup where feasible, limitations, intended/out-of-scope use) and deliver a final presentation to a mixed audience.',
          ] },
        ],
        skills: ['End-to-End ML Project Delivery', 'CRISP-DM', 'Model Deployment', 'Technical Communication', 'Portfolio Development'],
        assessment: { knowledgeCheck: false, practicalLab: true, capstoneGate: true },
        prerequisites: ['aim-01', 'aim-02', 'aim-03', 'aim-04', 'aim-05', 'aim-06', 'aim-07', 'aim-08', 'aim-09', 'aim-10', 'aim-11'],
        isCapstone: true, status: 'authored',
      }),
    },
  },
  {
    slug: 'electrical',
    category: 'Electrical Engineering',
    icon: 'ri-flashlight-line',
    eyebrow: 'Mission Next',
    cardTitle: 'Electrical Engineering Essentials',
    title: 'Electrical Engineering Essentials',
    description:
      "Learn circuit fundamentals, Ohm's Law, digital logic, and electrical troubleshooting techniques used in modern technical environments.",
    badge: 'Rapid entry into Technical Trades',
    weeks: 6,
    moduleCount: 12,
    isPublished: false,
    // Aligned to NCEES FE Electrical fundamentals and NFPA 70E / NEC safety practice.
    weekGroups: weekGroups([
      'Electrical Fundamentals & Safety',
      'AC Theory & Circuit Analysis',
      'Components & Power Electronics',
      'Digital Logic & Machines',
      'Measurement & Troubleshooting',
      'Professional Practice & Capstone',
    ], 'eee'),
    modules: skeleton('eee', [
      [1, 1, 'Electrical Fundamentals & Safety'],
      [2, 1, "DC Circuit Analysis & Ohm's Law"],
      [3, 2, 'AC Fundamentals & Waveforms'],
      [4, 2, 'Series, Parallel & Complex Circuits'],
      [5, 3, 'Components: Resistors, Capacitors & Inductors'],
      [6, 3, 'Semiconductors & Power Electronics'],
      [7, 4, 'Digital Logic & Boolean Algebra'],
      [8, 4, 'Motors, Generators & Transformers'],
      [9, 5, 'Test Equipment & Measurement'],
      [10, 5, 'Electrical Troubleshooting & Fault Isolation'],
      [11, 6, 'Codes, Standards, Schematics & Documentation'],
      [12, 6, 'Electrical Engineering Capstone'],
    ]),
  },
];

/* Normalize EVERY module in EVERY track through the same factory. The SOC track
 * was authored before the standard existed, so this back-fills the keys it is
 * missing rather than requiring a rewrite — and guarantees all four tracks hand
 * the renderer an identical shape. */
/* Draft-track fallbacks intentionally omit hour and lab claims. Exact totals
 * belong on the individual program only after its governing source has been
 * mapped into the catalogue. */
const STANDARD_STATS = [
  { icon: 'ri-calendar-line', label: 'Duration', value: '6 Weeks' },
  { icon: 'ri-stack-line', label: 'Learning Experience', value: '12 Modules' },
  { icon: 'ri-global-line', label: 'Delivery', value: 'Online' },
  { icon: 'ri-tools-line', label: 'Status', value: 'In Development' },
];

PROGRAMS.forEach((p) => {
  if (!p.stats) p.stats = STANDARD_STATS;
  if (!p.skills) p.skills = [];
  if (!p.modules) return;
  Object.entries(p.modules).forEach(([key, m]) => {
    p.modules[key] = mod({ key, status: p.isPublished ? 'published' : 'draft', ...m });
  });
  // Keep the module map in display-number order, so every list built from
  // it (grades, exports, progress) runs in course order. Help Desk is the
  // only program whose numbers differ from key order (its-10 is Module 2);
  // the sort is stable, so the others keep their order exactly.
  p.modules = Object.fromEntries(Object.entries(p.modules)
    .sort(([, a], [, b]) => (a.number || 0) - (b.number || 0)));
});

const MODULE_ONE_ALERT_ORIENTATION = {
  id: 'M01-L01',
  title: 'Your First SOC Alert: A Guided Triage',
  minutes: 20,
  passingScore: 70,
  lessons: [
    {
      number: 1,
      icon: 'ri-shield-check-line',
      title: 'What is cybersecurity protecting?',
      summary: 'Cybersecurity reduces the chance that technology failures or attacks harm people, operations, data, and trust.',
      detail: 'Organizations depend on identities, devices, networks, applications, cloud services, and data. Security work protects confidentiality (only authorized access), integrity (accurate and trustworthy systems and data), and availability (services work when needed). A SOC focuses on detecting and responding when those protections may be failing.',
      takeaway: 'Security exists to protect the mission—not merely to operate security tools.',
      example: {
        scenario: 'Mission Next Labs operates a SIEM that monitors the sign-in activity of its 200 employees. One afternoon, j.santos@missionnextlabs.example attempts a sign-in from an IP address known to be in Eastern Europe, after eight failed attempts. The employee is a project coordinator in the New York office who has never traveled. Confidentiality (who can access accounts), integrity (sign-in records are authentic), and availability (accounts are usable only by their owners) are all at risk if an attacker has compromised the password.',
      },
      knowledgeCheck: {
        questions: [
          {
            id: 'l1-q1',
            prompt: 'Which of these scenarios best demonstrates a threat to confidentiality?',
            options: [
              { id: 'a', text: 'A server crashes and takes an hour to restart.' },
              { id: 'b', text: 'An unauthorized person reads sensitive financial reports in a shared folder.' },
              { id: 'c', text: 'A hard drive fails and must be replaced.' },
            ],
            correctId: 'b',
            feedbackCorrect: 'Confidentiality means only the right people can access information. Unauthorized access violates confidentiality.',
            feedbackIncorrect: 'Confidentiality is about unauthorized access to information. Look for a scenario where someone reads or sees something they should not.',
          },
          {
            id: 'l1-q2',
            prompt: 'If an attacker changes employee salary records in a payroll system without permission, which protection has been violated?',
            options: [
              { id: 'a', text: 'Confidentiality' },
              { id: 'b', text: 'Integrity' },
              { id: 'c', text: 'Availability' },
            ],
            correctId: 'b',
            feedbackCorrect: 'Integrity means data is accurate and trustworthy. Unauthorized changes violate integrity.',
            feedbackIncorrect: 'Integrity means you can trust data to be accurate and unaltered. Unauthorized modification breaks that trust.',
          },
          {
            id: 'l1-q3',
            prompt: 'A ransomware attack encrypts the company email servers. Employees cannot access their mail for three days. What is most affected?',
            options: [
              { id: 'a', text: 'Confidentiality' },
              { id: 'b', text: 'Integrity' },
              { id: 'c', text: 'Availability' },
            ],
            correctId: 'c',
            feedbackCorrect: 'Availability means systems work when needed. An encryption attack prevents access and use, affecting availability.',
            feedbackIncorrect: 'When services or data cannot be used or accessed, availability is at risk. Unavailable systems harm operations.',
          },
          {
            id: 'l1-q4',
            prompt: 'In the Mission Next Labs sign-in scenario, which of the three protections should the SOC team be most concerned about?',
            options: [
              { id: 'a', text: 'Confidentiality — the attacker might read j.santos\' email.' },
              { id: 'b', text: 'Integrity — the attacker might change j.santos\' permissions.' },
              { id: 'c', text: 'All three — the attacker has access to j.santos\' account and can do anything an employee can do.' },
            ],
            correctId: 'c',
            feedbackCorrect: 'A compromised account is a critical risk to all three protections. The attacker can read, modify, and interfere with operations.',
            feedbackIncorrect: 'A single compromised account threatens all three CIA protections. The attacker now acts as the legitimate user.',
          },
        ],
      },
    },
    {
      number: 2,
      icon: 'ri-building-2-line',
      title: 'What is a SOC?',
      summary: 'A Security Operations Center is the people, processes, and technology used to monitor, detect, investigate, and respond to security threats.',
      detail: 'A SOC may be a physical room, a distributed team, or a service provider. The important idea is the function: someone continuously watches the organization\'s security signals and coordinates action when something may be wrong.',
      takeaway: 'The SOC is a team and an operating function—not a single tool.',
      example: {
        scenario: 'Mission Next Labs runs a SIEM that receives thousands of events per day from servers, email systems, network appliances, and endpoint detection tools. Three analysts on the SOC team monitor this flow during business hours, triaging alerts and deciding which ones need investigation or escalation. When a suspicious pattern appears — like the eight failed sign-ins followed by a successful one for j.santos@missionnextlabs.example — the SIEM automatically generates an alert. The SOC analyst reads it, gathers context from identity logs and endpoint information, decides if it represents real harm, and either closes it or escalates it to a responder.',
      },
      knowledgeCheck: {
        questions: [
          {
            id: 'l2-q1',
            prompt: 'What is the primary purpose of a SOC?',
            options: [
              { id: 'a', text: 'To operate security tools and generate reports.' },
              { id: 'b', text: 'To monitor for threats, detect suspicious activity, investigate, and coordinate response.' },
              { id: 'c', text: 'To approve or deny all user access requests.' },
            ],
            correctId: 'b',
            feedbackCorrect: 'A SOC watches security signals continuously and acts on them. Its job is to detect and respond, not just operate tools.',
            feedbackIncorrect: 'The core purpose of a SOC is the function: continuous monitoring, detection, investigation, and coordinated response to threats.',
          },
          {
            id: 'l2-q2',
            prompt: 'If Mission Next Labs\' SIEM generates an alert every time a user fails to sign in once, what problem would the SOC face?',
            options: [
              { id: 'a', text: 'Too many alerts, making it hard to find the real threats (false positive overload).' },
              { id: 'b', text: 'Not enough alerts to catch attacks.' },
              { id: 'c', text: 'The SIEM would run out of storage.' },
            ],
            correctId: 'a',
            feedbackCorrect: 'Alert fatigue from too many low-quality alerts makes it hard for analysts to focus on real threats. A good SIEM rule is specific enough to catch real patterns but not so broad that it floods the queue.',
            feedbackIncorrect: 'Too many alerts that are not real threats overwhelm analysts and make them miss actual security problems. This is called false positive overload.',
          },
          {
            id: 'l2-q3',
            prompt: 'Which of these is most likely a SOC responsibility in a typical organization?',
            options: [
              { id: 'a', text: 'Installing patches on all servers.' },
              { id: 'b', text: 'Reading alerts, deciding if they represent real threats, and handing off confirmed incidents to response teams.' },
              { id: 'c', text: 'Approving hardware purchases.' },
            ],
            correctId: 'b',
            feedbackCorrect: 'The SOC triages alerts and investigates to determine what is real. Once an incident is confirmed, it hands off to responders who may have different expertise and authority.',
            feedbackIncorrect: 'The SOC is the operational team that watches and first-responds to alerts. Look for the option that describes monitoring, deciding, and handing work to others.',
          },
          {
            id: 'l2-q4',
            prompt: 'Why is a SOC an operating function, not just a tool?',
            options: [
              { id: 'a', text: 'Because it requires people, processes, and technology working together continuously.' },
              { id: 'b', text: 'Because every organization is required to have one by law.' },
              { id: 'c', text: 'Because SOCs only use expensive tools.' },
            ],
            correctId: 'a',
            feedbackCorrect: 'A SOC is a function: the combination of people (analysts), processes (how decisions are made), and tools (the SIEM, EDR, etc.) working as a system.',
            feedbackIncorrect: 'A SOC is not just a tool; it is people, processes, and technology. Tools are one part, but the real work is the function of monitoring and responding.',
          },
          {
            id: 'l2-q5',
            prompt: 'In the j.santos scenario, which part of the SOC function handles the investigation after the alert is generated?',
            options: [
              { id: 'a', text: 'The detection rule that flagged eight failures plus one success.' },
              { id: 'b', text: 'The SIEM tool that stores the sign-in logs.' },
              { id: 'c', text: 'The analyst who reads the alert, gathers context, and decides next steps.' },
            ],
            correctId: 'c',
            feedbackCorrect: 'Tools detect and record; people investigate and decide. The analyst is the core of the SOC function.',
            feedbackIncorrect: 'The SIEM and rules are tools. The SOC function is what people do with that information — reading, deciding, and coordinating.',
          },
        ],
      },
    },
    {
      number: 3,
      icon: 'ri-user-search-line',
      title: 'What does a SOC analyst do?',
      summary: 'A SOC analyst turns incomplete security signals into defensible decisions.',
      detail: 'An entry-level analyst monitors the alert queue, validates what happened, gathers context, estimates scope and impact, documents evidence, closes explained activity, and escalates credible threats. Tier 2 responders handle deeper cases; detection engineers improve alert logic; threat hunters search for missed activity; and SOC leads coordinate priorities and communication.',
      takeaway: 'The job is observe, verify, decide, document, and communicate. Escalation is a successful handoff—not a failure.',
      example: {
        scenario: 'An analyst at Mission Next Labs receives an alert about eight failed sign-ins followed by one successful sign-in for j.santos@missionnextlabs.example from an unfamiliar country. The analyst does not have authority to reset passwords or revoke sessions themselves. Instead, the analyst verifies the facts (the sign-ins are real, the user denies them, the location and device are unusual), documents the evidence in a case note, and escalates to the Identity Response team with a recommendation to revoke the session and reset the password. The escalation is not a failure; it is a successful handoff that allows the responder to act quickly without re-investigating.',
      },
      knowledgeCheck: {
        questions: [
          {
            id: 'l3-q1',
            prompt: 'What is the primary job of an entry-level SOC analyst?',
            options: [
              { id: 'a', text: 'Verify alerts, gather evidence, decide if they represent real threats, and escalate confirmed incidents.' },
              { id: 'b', text: 'Revoke access, reset passwords, isolate devices, and clean up malware.' },
              { id: 'c', text: 'Write detection rules and tune the SIEM.' },
            ],
            correctId: 'a',
            feedbackCorrect: 'Entry-level analysts triage and investigate. They hand off confirmed threats to specialists (responders, hunters, engineers) who have deeper authority and expertise.',
            feedbackIncorrect: 'Entry-level analysts are investigators and triage specialists, not responders. Look for the option that describes reading alerts, gathering evidence, and handing off to others.',
          },
          {
            id: 'l3-q2',
            prompt: 'Why is escalation a successful handoff, not a failure?',
            options: [
              { id: 'a', text: 'Because the analyst did not solve the problem alone.' },
              { id: 'b', text: 'Because the analyst validated the threat and handed it off to someone with more expertise or authority to act on it.' },
              { id: 'c', text: 'Because the alert is automatically considered closed.' },
            ],
            correctId: 'b',
            feedbackCorrect: 'Escalation is successful when the analyst has verified a real threat and handed it off to the right team with clear evidence and recommendations. That is the analyst\'s job.',
            feedbackIncorrect: 'Escalation means the analyst has done their job — they found something real and handed it to the right team to act. It is a success, not a failure.',
          },
          {
            id: 'l3-q3',
            prompt: 'In the j.santos scenario, what does the analyst do that the Identity Response team cannot do, and what does the Identity Response team do that the analyst cannot?',
            options: [
              { id: 'a', text: 'Analyst verifies and documents; responder revokes access and resets credentials.' },
              { id: 'b', text: 'Analyst revokes access; responder documents.' },
              { id: 'c', text: 'Both roles do the exact same thing.' },
            ],
            correctId: 'a',
            feedbackCorrect: 'The analyst gathers evidence and investigates. The responder has higher authority and can take containment actions like revoking sessions and resetting passwords. Division of responsibility keeps everyone accountable.',
            feedbackIncorrect: 'Analysts and responders have different roles. Look for the option that separates investigation and documentation (analyst) from response actions (responder).',
          },
          {
            id: 'l3-q4',
            prompt: 'If an analyst suspects a widespread malware infection affecting 50 devices, should they try to clean the devices themselves?',
            options: [
              { id: 'a', text: 'Yes, to save time and resolve the incident faster.' },
              { id: 'b', text: 'No, they should document the evidence and escalate to the incident response or endpoint team that has the tools and authority for large-scale remediation.' },
              { id: 'c', text: 'It depends on whether the analyst likes malware analysis.' },
            ],
            correctId: 'b',
            feedbackCorrect: 'An analyst\'s job is to verify and escalate. Large-scale response requires specialists with the right tools and authorization. The analyst ensures the handoff is clear and evidence is preserved.',
            feedbackIncorrect: 'Entry-level analysts investigate and document. Specialized teams handle large containment operations. Escalation is the analyst\'s responsibility.',
          },
          {
            id: 'l3-q5',
            prompt: 'Which of these is a sign that an analyst has understood the escalation boundary correctly?',
            options: [
              { id: 'a', text: 'The analyst tries to fix every alert without asking for help.' },
              { id: 'b', text: 'The analyst verifies a threat, documents it clearly, and hands it to the right team with a clear recommendation.' },
              { id: 'c', text: 'The analyst closes every alert as "false positive" to reduce work for responders.' },
            ],
            correctId: 'b',
            feedbackCorrect: 'Correct escalation is verification + documentation + handoff to the appropriate team. That is the analyst\'s scope and their full responsibility.',
            feedbackIncorrect: 'Boundary awareness means knowing what you should do (verify and document) and what you should hand off (response actions). Clear escalation serves the mission.',
          },
        ],
      },
    },
    {
      number: 4,
      icon: 'ri-pulse-line',
      title: 'Event, alert, and incident',
      summary: 'These words describe different levels of security meaning.',
      detail: 'An event is a recorded action, such as a sign-in. A signal is an event or pattern that may matter. A detection rule evaluates signals. An alert says the rule found something worth review. An incident is confirmed or strongly suspected harmful activity that requires coordinated response.',
      takeaway: 'An alert is a question. Investigation supplies the answer.',
      example: {
        scenario: 'The Mission Next Labs SIEM records thousands of sign-in events each day—most are routine and expected. When eight sign-in failures occur in rapid succession from Eastern Europe for j.santos@missionnextlabs.example, followed by one successful sign-in, the detection rule fires and generates an alert in the analyst queue. The alert asks: is this an attacker trying passwords, a mistyped password, or something else? Only after the analyst investigates and confirms the user did not attempt these sign-ins does the event become an incident requiring immediate coordinated response.',
      },
      knowledgeCheck: {
        questions: [
          {
            id: 'l4-q1',
            prompt: 'What is the main difference between an event and an alert?',
            options: [
              { id: 'a', text: 'An event is recorded; an alert is the system flagging that event as worth reviewing.' },
              { id: 'b', text: 'Events only happen on important systems; alerts apply to any system.' },
              { id: 'c', text: 'Events are faster to detect than alerts.' },
            ],
            correctId: 'a',
            feedbackCorrect: 'Exactly. An event is just a recorded action. An alert means a detection rule has evaluated that action and flagged it as potentially significant.',
            feedbackIncorrect: 'Events are facts that were recorded. Alerts are the system saying "this event may deserve attention." Look for the option that distinguishes the recorded fact from the system\'s judgment.',
          },
          {
            id: 'l4-q2',
            prompt: 'In the j.santos scenario, which of these is an event?',
            options: [
              { id: 'a', text: 'The detection rule that flagged eight failures in a row.' },
              { id: 'b', text: 'Each individual sign-in attempt that failed or succeeded.' },
              { id: 'c', text: 'The final decision to escalate to the Identity Response team.' },
            ],
            correctId: 'b',
            feedbackCorrect: 'Right. Each failed sign-in is a recorded action—an event. The detection rule evaluates those events and generates an alert.',
            feedbackIncorrect: 'An event is what actually happened and was recorded. Look for the raw action that the SIEM captured, not the rule\'s decision about it.',
          },
          {
            id: 'l4-q3',
            prompt: 'When does an alert become an incident?',
            options: [
              { id: 'a', text: 'Immediately when the detection rule fires.' },
              { id: 'b', text: 'After an analyst has investigated and confirmed harmful activity.' },
              { id: 'c', text: 'Only if it affects more than three users or devices.' },
            ],
            correctId: 'b',
            feedbackCorrect: 'An incident means confirmed or strongly suspected harmful activity. Investigation converts an alert (a question) into an incident (a finding).',
            feedbackIncorrect: 'An alert is a lead that may or may not be real. An incident is confirmed harmful activity. The analyst\'s investigation determines when that transition happens.',
          },
          {
            id: 'l4-q4',
            prompt: 'Why is "an alert is a question" a useful way to think about it?',
            options: [
              { id: 'a', text: 'Because alerts are confusing.' },
              { id: 'b', text: 'Because alerts don\'t confirm anything by themselves—they point to something worth checking.' },
              { id: 'c', text: 'Because alerts always have multiple correct answers.' },
            ],
            correctId: 'b',
            feedbackCorrect: 'Exactly. An alert says "could this be harmful?" Investigation answers that question with "yes," "no," or "benign."',
            feedbackIncorrect: 'Think of it this way: alert = "something may be wrong here," investigation = "I checked—is it actually wrong?"',
          },
        ],
      },
    },
    {
      number: 5,
      icon: 'ri-radar-line',
      title: 'Where alerts come from',
      summary: 'Security controls collect telemetry from identities, endpoints, networks, email, applications, and cloud services.',
      detail: 'A SIEM centralizes and analyzes events from many sources. EDR monitors endpoints. XDR connects evidence across several security domains. These tools help analysts see patterns, but tools do not replace evidence-based judgment.',
      takeaway: 'Telemetry is the raw material; context turns it into meaning.',
      example: {
        scenario: 'Mission Next Labs runs a SIEM that pulls events from five major sources: the identity system logs all sign-ins and password attempts; EDR monitors endpoints and records process execution and file access; network sensors at the company gateway log all connections; the email security appliance logs message delivery and blocks; and cloud services like Microsoft 365 report app access and admin actions. When j.santos@missionnextlabs.example attempts to sign in from an unusual IP eight times and then succeeds, the identity system records all nine events. The SIEM normalizes them into one searchable dataset, and the detection rule queries across all telemetry sources to find patterns no single tool alone would see.',
      },
      knowledgeCheck: {
        questions: [
          {
            id: 'l5-q1',
            prompt: 'What is the primary job of a SIEM?',
            options: [
              { id: 'a', text: 'To replace all other security tools so you don\'t need them anymore.' },
              { id: 'b', text: 'To centralize, normalize, and analyze events from many sources so analysts can correlate activity across tools.' },
              { id: 'c', text: 'To automatically block all suspicious activity without analyst review.' },
            ],
            correctId: 'b',
            feedbackCorrect: 'A SIEM is a hub. It connects the dots by making events from many tools searchable together.',
            feedbackIncorrect: 'A SIEM doesn\'t replace other tools; it pulls data from them. Its job is to make patterns visible across multiple sources.',
          },
          {
            id: 'l5-q2',
            prompt: 'In the j.santos scenario, which sources would generate events about the sign-in attempts?',
            options: [
              { id: 'a', text: 'Only the identity system.' },
              { id: 'b', text: 'Only the EDR on j.santos\' workstation.' },
              { id: 'c', text: 'The identity system, possibly the EDR, and network sensors at the gateway.' },
            ],
            correctId: 'c',
            feedbackCorrect: 'Multiple sources see the same activity from different angles. The SIEM pulls all those views together.',
            feedbackIncorrect: 'Think about everywhere a sign-in attempt would be recorded: the identity provider logs it, the endpoint may see a failed login, and the network may see the connection attempt.',
          },
          {
            id: 'l5-q3',
            prompt: 'Why do analysts use a SIEM instead of logging into each tool separately to read logs?',
            options: [
              { id: 'a', text: 'Because dashboards are prettier than text logs.' },
              { id: 'b', text: 'Because a SIEM can correlate events across tools and build detection rules on the complete picture, which no single tool alone would see.' },
              { id: 'c', text: 'Because analysts are required to by law.' },
            ],
            correctId: 'b',
            feedbackCorrect: 'The value of a SIEM is connection. One source gives one perspective; a SIEM shows patterns across perspectives.',
            feedbackIncorrect: 'A SIEM\'s real power is making patterns visible across tools. Look for the option that mentions correlation or connecting data.',
          },
          {
            id: 'l5-q4',
            prompt: 'What is the difference between EDR and a SIEM?',
            options: [
              { id: 'a', text: 'EDR monitors endpoints; a SIEM centralizes events from many sources including endpoints, networks, identity, and applications.' },
              { id: 'b', text: 'EDR is more important than a SIEM because endpoints are where attacks happen.' },
              { id: 'c', text: 'They do the same thing; the two words are interchangeable.' },
            ],
            correctId: 'a',
            feedbackCorrect: 'EDR is one source of telemetry. A SIEM is the hub that pulls from EDR and many other sources.',
            feedbackIncorrect: 'EDR = endpoint detection (one source). SIEM = central hub for all detection sources. They are related but different.',
          },
          {
            id: 'l5-q5',
            prompt: 'If a detection rule could only see identity logs, what might it miss in the j.santos case?',
            options: [
              { id: 'a', text: 'Context about whether the endpoint was registered or managed by the company.' },
              { id: 'b', text: 'Whether the source IP has been used in other attacks elsewhere on the network.' },
              { id: 'c', text: 'Both A and B.' },
            ],
            correctId: 'c',
            feedbackCorrect: 'A single source is blindered. A SIEM pulls from all sources to paint a complete picture.',
            feedbackIncorrect: 'A rule that only sees identity logs misses endpoint context, network history, and correlations with other activity. Look for the broader answer.',
          },
        ],
      },
    },
    {
      number: 6,
      icon: 'ri-filter-3-line',
      title: 'How alert triage works',
      summary: 'Triage is the fast, structured first review that decides whether an alert can close or needs investigation and response.',
      detail: 'Read the alert, verify observable facts, add user and asset context, check whether the action succeeded, estimate scope and impact, classify it, choose a proportional next step, and document why. A true positive is correctly detected harmful activity; a benign positive is real but authorized; a false positive is classified incorrectly.',
      takeaway: 'An alert is a lead. Triage tests that lead against evidence.',
      example: {
        scenario: 'An analyst at Mission Next Labs receives the j.santos alert. The triage process: Read (the alert claims eight failed sign-ins followed by a success from Eastern Europe). Verify (check the actual sign-in logs—are the events really there, is the IP correct, did the ninth attempt really succeed?). Scope (is j.santos a system administrator or a regular user? is this one account or part of a larger breach?). Decide (call the user: they deny the sign-ins entirely, so it\'s unauthorized access, not a typo, and it\'s harmful). Document (write a case note with the timeline, evidence, classification, and escalation reasoning). This entire triage takes 5–10 minutes and produces a clear true-positive classification: real, harmful, unauthorized activity requiring immediate escalation.',
      },
      knowledgeCheck: {
        questions: [
          {
            id: 'l6-q1',
            prompt: 'What is the first step of the triage loop?',
            options: [
              { id: 'a', text: 'Immediately escalate to the response team.' },
              { id: 'b', text: 'Read the alert and understand what it claims happened.' },
              { id: 'c', text: 'Isolate the affected device or revoke the user account.' },
            ],
            correctId: 'b',
            feedbackCorrect: 'You cannot verify or scope what you don\'t understand. Reading the alert is always the first step.',
            feedbackIncorrect: 'Triage starts with understanding the alert. Look for the step that means "read and comprehend."',
          },
          {
            id: 'l6-q2',
            prompt: 'In the j.santos scenario, what observable facts would the Verify step check?',
            options: [
              { id: 'a', text: 'The analyst checks whether j.santos\' manager approves of foreign sign-ins.' },
              { id: 'b', text: 'The analyst checks the raw sign-in logs to confirm the failures and success actually occurred as the alert claimed.' },
              { id: 'c', text: 'The analyst runs a malware scan on j.santos\' device.' },
            ],
            correctId: 'b',
            feedbackCorrect: 'Verify means confirming against observable evidence. The sign-in log is the observable record.',
            feedbackIncorrect: 'Verify focuses on facts in the logs and tools, not opinions. Look for the option that means "check the actual recorded events."',
          },
          {
            id: 'l6-q3',
            prompt: 'Which is a Scope question in triage?',
            options: [
              { id: 'a', text: 'How long has j.santos\' account been active?' },
              { id: 'b', text: 'Is j.santos a system administrator, or a regular user in one department?' },
              { id: 'c', text: 'When is j.santos\' next scheduled vacation?' },
            ],
            correctId: 'b',
            feedbackCorrect: 'Scope means "how much is affected?" The role of the account matters because an admin compromise affects more systems than a regular user compromise.',
            feedbackIncorrect: 'Scope = the size and breadth of the harm. Look for the option about how many systems or what level of access is at risk.',
          },
          {
            id: 'l6-q4',
            prompt: 'What is the difference between a true positive, benign positive, and false positive?',
            options: [
              { id: 'a', text: 'They all mean the same thing; the words are interchangeable.' },
              { id: 'b', text: 'True positive = real and harmful; benign positive = real but authorized; false positive = the alert logic or data is wrong.' },
              { id: 'c', text: 'True positives are faster to investigate than benign positives.' },
            ],
            correctId: 'b',
            feedbackCorrect: 'These three cover all outcomes. Knowing which one applies is the entire point of triage.',
            feedbackIncorrect: 'The three classifications distinguish whether the alert found something real (true or benign) or found nothing real (false).',
          },
          {
            id: 'l6-q5',
            prompt: 'In the j.santos case, why is it classified as a true positive and not a benign positive?',
            options: [
              { id: 'a', text: 'Because the user is an important employee in the company.' },
              { id: 'b', text: 'Because the activity is real, but the user confirms they did not authorize it—it was not an expected or approved event.' },
              { id: 'c', text: 'Because it happened from a geographic location outside the country.' },
            ],
            correctId: 'b',
            feedbackCorrect: 'Benign means real and authorized. If the user denies it, it\'s unauthorized—that makes it true positive (real and harmful).',
            feedbackIncorrect: 'Benign positive = real but expected/approved. True positive = real but unauthorized/harmful. User confirmation is key here.',
          },
        ],
      },
    },
    {
      number: 7,
      icon: 'ri-alarm-warning-line',
      title: 'Severity, priority, and escalation',
      summary: 'Severity estimates potential harm; priority determines how quickly the team should act.',
      detail: 'Analysts consider whether the action succeeded, what was affected, business criticality, confidence, scope, and available controls. They follow the organization\'s severity matrix and playbooks. Entry-level analysts should not invent containment actions or exceed their authority; they preserve evidence and hand off clearly.',
      takeaway: 'Outcome + context + impact determine priority; the alert label alone does not.',
      example: {
        scenario: 'A Mission Next Labs SIEM alert flags a script deleting files on a development server at 2:15 AM. The alert is labeled "Medium severity," but the analyst notes that the server is a non-critical development machine, the deletion happened outside business hours, the files have backups, and the analyst has no authority to investigate server access logs or determine who ran the script. The analyst respects the authority boundary, documents the facts, and escalates to the infrastructure team with a note saying "Non-critical files deleted from dev server—infrastructure team should verify intended activity." Severity (potential harm) is medium, but priority (how urgently the SOC must act) is low because the scope is small and the analyst is not the right person to respond.',
      },
      knowledgeCheck: {
        questions: [
          {
            id: 'l7-q1',
            prompt: 'Which combination of factors should most heavily influence whether an alert gets high or low priority?',
            options: [
              { id: 'a', text: 'The SIEM\'s severity label alone determines priority; the analyst should follow it exactly.' },
              { id: 'b', text: 'The outcome (did it succeed?), what was affected (one account or many?), and business impact (is the asset critical?) together determine priority.' },
              { id: 'c', text: 'Priority should always match severity, or the SIEM tuning is broken.' },
            ],
            correctId: 'b',
            feedbackCorrect: 'Exactly. Severity is potential harm; priority is urgency. An alert might have medium severity but low priority if the scope is small and the asset is not critical.',
            feedbackIncorrect: 'Labels are guides, not law. Real priority depends on what actually happened (outcome), the scope (how many were affected), and whether the affected asset matters (business criticality).',
          },
          {
            id: 'l7-q2',
            prompt: 'In the dev-server scenario, why is it correct for the analyst to escalate rather than try to investigate the server logs themselves?',
            options: [
              { id: 'a', text: 'Escalation is always faster than investigation, so efficiency requires it.' },
              { id: 'b', text: 'The analyst respects the authority boundary—server access and response belong to the infrastructure team, not the SOC.' },
              { id: 'c', text: 'The analyst is lazy and should not be rewarded for avoiding work.' },
            ],
            correctId: 'b',
            feedbackCorrect: 'Right. An entry-level analyst confirms what happened and hands it to the team with authority and expertise to respond. That is not laziness; that is correct boundaries.',
            feedbackIncorrect: 'Escalation based on clear authority boundaries is a sign of a mature SOC. The analyst did their job (verify and document), and the responder does theirs (investigate and fix).',
          },
          {
            id: 'l7-q3',
            prompt: 'An alert shows that 50 user accounts attempted unusual file access from a single IP in the same minute. A different alert shows one account signed in from an unexpected country once, and the user confirmed they were traveling. Which should be higher priority?',
            options: [
              { id: 'a', text: 'The one-account sign-in, because sign-in alerts are always more important than file-access alerts.' },
              { id: 'b', text: 'The 50-account file access, because scope (50 accounts) suggests a broader threat than one expected sign-in.' },
              { id: 'c', text: 'They are tied in priority, so it does not matter which the analyst works first.' },
            ],
            correctId: 'b',
            feedbackCorrect: 'Scope matters. Fifty accounts affected beats one account, especially when that one is explained. Larger scope = higher priority.',
            feedbackIncorrect: 'Priority reflects urgency and impact. Look for the alert that affects more people or assets, or represents unconfirmed harm.',
          },
          {
            id: 'l7-q4',
            prompt: 'What is the difference between severity and priority?',
            options: [
              { id: 'a', text: 'Severity is the potential harm if the activity is real; priority is how urgently the SOC should respond based on what we know now.' },
              { id: 'b', text: 'Severity and priority are the same thing; using two words is just redundant.' },
              { id: 'c', text: 'Priority is assigned by the SIEM; severity is decided by the analyst.' },
            ],
            correctId: 'a',
            feedbackCorrect: 'Yes. A high-severity alert (could cause real harm) might be low priority if it is isolated, explained, and not urgent. Priority is what the SOC should do now.',
            feedbackIncorrect: 'Severity = potential damage. Priority = how fast we need to move. A benign positive might be high severity (if it were real, it would be bad) but low priority (it is not real).',
          },
        ],
      },
    },
    {
      number: 8,
      icon: 'ri-cycle-line',
      title: 'Incident response lifecycle',
      summary: 'The lifecycle organizes work before, during, and after an incident.',
      detail: 'Organizations use slightly different frameworks, but the same work appears repeatedly: prepare; detect and analyze; contain; eradicate; recover; and learn. Triage occurs mainly during detection and analysis, then hands verified findings into response.',
      takeaway: 'Triage decides whether response is needed and gives responders a reliable starting point.',
      example: {
        scenario: 'Mission Next Labs\' database team discovers unusual replication lag between the primary and backup databases. The SIEM generates an alert: "Database replication lag exceeds threshold" (Detect & Analyze phase). The SOC analyst verifies the lag is real, checks when it began, reviews error logs, and determines that a database team needs to investigate further. The analyst escalates with a clear note describing the timeline and evidence. The database team begins root-cause analysis—did a malicious change cause this, or is it a network issue or configuration error? (Eradicate phase). Once identified, they fix the cause and restore replication (Recover phase). Later, the database and security teams meet to discuss why the replication monitor was not more sensitive earlier, and they improve the detection threshold and on-call procedures (Learn phase). Notice that the SOC finished its job during Detect & Analyze; the responders handled the rest.',
      },
      knowledgeCheck: {
        questions: [
          {
            id: 'l8-q1',
            prompt: 'What are the six phases of a typical incident response lifecycle?',
            options: [
              { id: 'a', text: 'Report, verify, escalate, fix, close, archive.' },
              { id: 'b', text: 'Prepare, Detect & Analyze, Contain, Eradicate, Recover, Learn.' },
              { id: 'c', text: 'Alert, triage, response, remediation, follow-up.' },
            ],
            correctId: 'b',
            feedbackCorrect: 'Correct. Those six phases cover before an incident (Prepare), during active response (Contain, Eradicate, Recover), and afterward (Learn).',
            feedbackIncorrect: 'The standard framework is Prepare, Detect & Analyze, Contain, Eradicate, Recover, Learn. Different organizations may use slightly different names, but the work is the same.',
          },
          {
            id: 'l8-q2',
            prompt: 'Which phase or phases does triage primarily occur in?',
            options: [
              { id: 'a', text: 'Only in the Prepare phase, before any incident happens.' },
              { id: 'b', text: 'Mainly during Detect & Analyze; the analyst verifies and decides whether response is needed, then hands off to responders.' },
              { id: 'c', text: 'During Eradicate and Recover, when the response team is actively fixing the problem.' },
            ],
            correctId: 'b',
            feedbackCorrect: 'Exactly. Triage is the analytical work that determines whether an alert is real. Once it is confirmed, the incident moves into Contain and Eradicate phases.',
            feedbackIncorrect: 'Triage is the SOC analyst\'s primary responsibility, and it happens during Detect & Analyze. Triage decides whether response is needed and gives responders a clear starting point.',
          },
          {
            id: 'l8-q3',
            prompt: 'In the database replication scenario, which phase was the SOC team in when they generated the alert?',
            options: [
              { id: 'a', text: 'Prepare.' },
              { id: 'b', text: 'Detect & Analyze.' },
              { id: 'c', text: 'Contain.' },
            ],
            correctId: 'b',
            feedbackCorrect: 'Right. Detecting the replication lag and analyzing whether it is real or significant is the Detect & Analyze phase.',
            feedbackIncorrect: 'The SOC team detected the problem through the alert and began analyzing it. That is Detect & Analyze. The database team\'s investigation and fix work comes after.',
          },
          {
            id: 'l8-q4',
            prompt: 'Why does the Prepare phase matter if the incident has not happened yet?',
            options: [
              { id: 'a', text: 'Preparation has no real impact; organizations should skip it and go straight to response when incidents happen.' },
              { id: 'b', text: 'Preparation establishes roles, runbooks, access, playbooks, and tooling so the team can respond faster and more reliably when an incident occurs.' },
              { id: 'c', text: 'Preparation is only for security experts; entry-level analysts do not participate.' },
            ],
            correctId: 'b',
            feedbackCorrect: 'Correct. Good preparation means clear procedures, assigned roles, and tested tooling. Bad preparation means chaos and improvisation during an actual incident.',
            feedbackIncorrect: 'Every part of the incident response lifecycle matters. Preparation is foundational—without it, Detect & Analyze is the first time the team coordinates, and that is too late.',
          },
        ],
      },
    },
    {
      number: 9,
      icon: 'ri-file-text-line',
      title: 'Document and escalate',
      summary: 'A useful case note lets the next person act without repeating your work.',
      detail: 'State what happened, name the affected entity, cite the strongest evidence, record your classification and priority, and recommend the next authorized action. Separate observed facts from assumptions and include timestamps when they matter.',
      takeaway: 'If it is not documented, the next analyst cannot safely rely on it.',
      example: {
        scenario: 'An analyst at Mission Next Labs detects the j.santos suspicious sign-in case. Here is a quality case note: "Observed: Eight failed sign-in attempts to j.santos@missionnextlabs.example from 185.220.101.24 between 09:02–09:08 UTC, followed by one successful sign-in at 09:09:41 UTC from the same IP. Location: Bucharest, RO. Device status: Managed: No, Join type: Not registered, Sign-in risk: High. User confirmation (09:14 UTC): Account owner called via service desk and confirms they did not authorize any of these attempts. Assumption noted: We cannot yet determine if the device is personally owned or compromised; device investigation is out of scope for this escalation. Classification: True positive—unauthorized account access. Priority: High. Recommended action: Identity Response team should immediately revoke the current session and reset the password. Recommend investigation for lateral movement and account recovery checklist." Notice: the note lists what happened (facts and times), who is affected (j.santos), the strongest evidence (user denial + geographic + device status), the classification (true positive), the priority (high), and the exact recommended next action (revoke + reset).',
      },
      knowledgeCheck: {
        questions: [
          {
            id: 'l9-q1',
            prompt: 'Which of these should always be included in a SOC case note?',
            options: [
              { id: 'a', text: 'A story about how the analyst discovered the alert, personal opinions, and a guess about what the attacker wanted.' },
              { id: 'b', text: 'What happened (facts and timeline), who is affected, the strongest evidence, classification, priority, and recommended next action.' },
              { id: 'c', text: 'Only the verdict (true positive or false positive) and the name of the person who should investigate next.' },
            ],
            correctId: 'b',
            feedbackCorrect: 'Exactly. A complete case note has facts, people, evidence, decision, urgency, and direction. The next person can read it and act without calling you back.',
            feedbackIncorrect: 'A case note is a handoff document. It must have enough detail that someone else can understand what you found and act on it immediately without re-investigating.',
          },
          {
            id: 'l9-q2',
            prompt: 'In the j.santos case note, why is "Assumption noted: the device ownership is unknown" important?',
            options: [
              { id: 'a', text: 'Because assumptions and facts should not be mixed—mixing them confuses responders and can lead to wrong actions.' },
              { id: 'b', text: 'Because the analyst is admitting they did not finish the job.' },
              { id: 'c', text: 'Because it is polite to apologize in a case note.' },
            ],
            correctId: 'a',
            feedbackCorrect: 'Separating facts from assumptions lets the responder know what you verified and what still needs investigation. It builds confidence in the handoff.',
            feedbackIncorrect: 'Clarity matters. Responders need to know: what did the analyst verify (facts), what is still uncertain (assumptions), and what should the responder investigate next.',
          },
          {
            id: 'l9-q3',
            prompt: 'What problem would happen if the j.santos case note did not include the specific times (09:02, 09:09:41, 09:14)?',
            options: [
              { id: 'a', text: 'None; times are not necessary in case notes.' },
              { id: 'b', text: 'The responder would not know in what order events occurred, could confuse the timeline, and might make wrong containment decisions.' },
              { id: 'c', text: 'It would make the case note shorter and easier to read.' },
            ],
            correctId: 'b',
            feedbackCorrect: 'Timeline is critical. The sequence and timing of events can change the meaning. Was the successful sign-in minutes after the failures (suggests an attacker), or hours later (suggests different causes)?',
            feedbackIncorrect: 'Timestamps anchor a case note to reality. Without them, the responder might reconstruct the timeline wrong and respond incorrectly.',
          },
          {
            id: 'l9-q4',
            prompt: 'What is the purpose of stating the recommended next action (e.g., "revoke the session and reset the password") in the case note?',
            options: [
              { id: 'a', text: 'To tell the responder exactly what to do and remove their need to think.' },
              { id: 'b', text: 'To give the responder a clear starting point based on your investigation, so they can act immediately without re-investigating or calling back for details.' },
              { id: 'c', text: 'To make the case note longer and more impressive.' },
            ],
            correctId: 'b',
            feedbackCorrect: 'You investigated; you recommend based on your findings. The responder can execute immediately, overriding your recommendation only if they discover something new.',
            feedbackIncorrect: 'Clear recommendations save time and reduce errors. The responder benefits from your investigation and can act on your evidence without starting from scratch.',
          },
        ],
      },
    },
  ],
  signalFlow: [
    { icon: 'ri-pulse-line', title: '1. Activity occurs', description: 'A user signs in, a process starts, or a network connection is made.' },
    { icon: 'ri-database-2-line', title: '2. Telemetry is recorded', description: 'A security control stores facts such as time, user, device, location, and outcome.' },
    { icon: 'ri-radar-line', title: '3. A rule detects a pattern', description: 'Detection logic finds activity that matches a suspicious behavior or known threat.' },
    { icon: 'ri-user-search-line', title: '4. The analyst investigates', description: 'The analyst verifies facts, adds context, decides what it means, and documents the next step.' },
  ],
  lifecycle: [
    { id: 'prepare', icon: 'ri-tools-line', title: 'Prepare', description: 'Define roles, logging, playbooks, access, communications, and backups before an incident.' },
    { id: 'detect-analyze', icon: 'ri-search-eye-line', title: 'Detect & analyze', description: 'Validate the signal, determine what happened, estimate scope and impact, and declare an incident when warranted.' },
    { id: 'contain', icon: 'ri-shield-keyhole-line', title: 'Contain', description: 'Limit harm—for example, revoke a session or isolate a device—under an approved playbook.' },
    { id: 'eradicate', icon: 'ri-delete-bin-6-line', title: 'Eradicate', description: 'Remove the cause and attacker foothold, such as malware, persistence, or stolen credentials.' },
    { id: 'recover', icon: 'ri-refresh-line', title: 'Recover', description: 'Restore normal operations carefully, monitor for recurrence, and confirm controls are working.' },
    { id: 'learn', icon: 'ri-lightbulb-flash-line', title: 'Learn', description: 'Capture lessons, improve detections and playbooks, and assign follow-up actions.' },
  ],
  triageLoop: [
    { title: 'Read', description: 'What does the alert claim happened?' },
    { title: 'Verify', description: 'Which observable facts support or weaken the claim?' },
    { title: 'Scope', description: 'Which users, devices, and systems are affected?' },
    { title: 'Decide', description: 'Is it harmful, how urgent is it, and what should happen next?' },
    { title: 'Document', description: 'Can another analyst understand and act on your reasoning?' },
  ],
  officialReferences: [
    {
      label: 'NIST NICE Workforce Framework',
      url: 'https://www.nist.gov/itl/applied-cybersecurity/nice/nice-framework-resource-center/about',
      description: 'Official work-role framework used to ground the analyst role in observable tasks, knowledge, and skills rather than a vendor product or job title.',
    },
    {
      label: 'U.S. O*NET — Information Security Analysts',
      url: 'https://www.onetonline.org/link/summary/15-1212.00',
      description: 'Official occupational reference covering monitoring security measures, assessing risk, documenting work, and responding to security breaches.',
    },
  ],
  scenario: {
    id: 'ALT-1001', alertId: 'ALR-011001', incidentId: 'INC-011318', caseId: 'CASE-011420',
    source: 'Identity protection',
    detectedBy: 'Repeated failures followed by success',
    initialSeverity: 'Medium',
    title: 'Successful sign-in after repeated failures',
    summary: 'Eight failed password attempts were followed by a successful sign-in to one employee account.',
    entity: 'j.santos',
    created: '09:10',
    // Facts 1-3 are recorded, not revealed: the student read them in the console
    // walkthrough and now writes them down from the log, which is what a case
    // note actually is. Canonical answers repeat the exact visible log values;
    // matching only relaxes letter case and harmless punctuation. Fact 4 arrives
    // by phone, so it is handed over rather than asked for.
    evidence: [
      { id: 'timeline', time: '09:02–09:08', icon: 'ri-close-circle-line', label: 'Eight failed sign-ins',
        detail: 'All eight Failure rows show j.santos@missionnextlabs.example and 185.220.101.24.',
        prompt: 'Between 09:02 and 09:08 the sign-in log recorded a burst of failures. Record what it showed.',
        template: '{count} failed sign-ins targeted {account} from {ip}.',
        blanks: [
          { key: 'count', label: 'How many failures', size: 4, answer: '8',
            accept: ['8', 'eight'], hint: 'Count the red Failure rows once the log is filtered to one account.' },
          { key: 'account', label: 'User (exactly as shown)', size: 30, answer: 'j.santos@missionnextlabs.example',
            accept: ['j.santos@missionnextlabs.example'],
            hint: 'Copy the full value from the User column, including the period and @domain.' },
          { key: 'ip', label: 'Source IP address', size: 16, answer: '185.220.101.24',
            accept: ['185.220.101.24'], hint: 'The IP address column, identical on every failure row.' },
        ] },
      { id: 'success', time: '09:09:41', icon: 'ri-login-box-line', label: 'A sign-in succeeded',
        detail: 'At 09:09:41 UTC, the same source row shows Success.',
        prompt: 'The ninth attempt is the one that changes the case. Record what happened to it.',
        template: 'At {time} the same source produced a {result}.',
        blanks: [
          { key: 'time', label: 'Date (UTC) time value', size: 10, answer: '09:09:41', showHelper: true,
            accept: ['09:09:41', '9:09:41'], hint: 'Copy the time including seconds from the Date (UTC) column.' },
          { key: 'result', label: 'Status (exactly as shown)', size: 12, answer: 'Success',
            accept: ['success'], hint: 'Copy the green one-word value from the Status column.' },
        ] },
      { id: 'context', time: '09:09:41', icon: 'ri-map-pin-line', label: 'The context is unfamiliar',
        detail: 'Location is Bucharest, RO. Device info shows Managed: No and Join type: Not registered. Sign-in risk is High.',
        prompt: 'Open the successful sign-in and copy the visible values from Location, Device info, and Basic info.',
        template: 'Location is {location}. Managed is {managed}, and Sign-in risk is {risk}.',
        blanks: [
          { key: 'location', label: 'Location (include comma)', size: 18, answer: 'Bucharest, RO',
            accept: ['Bucharest, RO'],
            hint: 'Copy the complete Location value, including the comma and two-letter country code.' },
          { key: 'managed', label: 'Managed field value', size: 8, answer: 'No',
            accept: ['No'], hint: 'In Device info, copy the value beside Managed.' },
          { key: 'risk', label: 'Sign-in risk value', size: 10, answer: 'High',
            accept: ['High'], hint: 'In Basic info, copy the value beside Sign-in risk.' },
        ] },
      { id: 'confirmation', time: '09:14', icon: 'ri-phone-line', label: 'The user denies the activity', detail: 'The service desk reached the account owner through the registered phone number. The user confirms they did not attempt the sign-ins.' },
    ],
    // Real log rows for the case-console's middle pane (docs/specs/MODULE_01_CASE_CONSOLE_SPEC.md
    // §3) — the same nine events narrated by `evidence` above, restated as a
    // readable table the student clicks through instead of a pre-summarized
    // card. `raw` is the expandable structured record for that row; `evidenceId`
    // is which of the four `evidence` facts opening this row counts toward
    // (the phone confirmation has no log row — it is handed over, not read).
    logEvents: [
      ...['09:02:11', '09:03:47', '09:04:22', '09:05:09', '09:06:33', '09:07:18', '09:07:52', '09:08:29'].map((time, i) => ({
        id: `evt-fail-${i + 1}`, time, type: 'LoginAttempt', user: 'j.santos', device: 'WKS-14 (unmanaged)',
        sourceIp: '185.220.101.24', result: 'Failed', evidenceId: 'timeline',
        raw: { timestamp: `2026-06-28T${time}Z`, event_type: 'authentication', user: 'j.santos@missionnextlabs.example', device: 'WKS-14', source_ip: '185.220.101.24', auth_method: 'password', result: 'failed', session_id: null },
      })),
      { id: 'evt-success', time: '09:09:41', type: 'LoginSuccess', user: 'j.santos', device: 'WKS-14 (unmanaged)',
        sourceIp: '185.220.101.24', result: 'Success', evidenceId: 'success',
        raw: { timestamp: '2026-06-28T09:09:41Z', event_type: 'authentication', user: 'j.santos@missionnextlabs.example', device: 'WKS-14', source_ip: '185.220.101.24', auth_method: 'password', result: 'success', session_id: '9c4a17e0',
          location: 'Bucharest, RO', managed: 'No', join_type: 'Not registered', sign_in_risk: 'High' } },
    ],
    scope: 'One employee identity is confirmed affected. No endpoint or additional account is yet linked.',
  },
  verdictOptions: [
    { id: 'true-positive', text: 'True positive — confirmed unauthorized account access', help: 'The activity is real, the sign-in succeeded, and the user denies it.' },
    { id: 'benign-positive', text: 'Benign positive — real but authorized activity', help: 'Use this only when the activity is expected and approved.' },
    { id: 'false-positive', text: 'False positive — the detection described the activity incorrectly', help: 'Use this when the alert logic or data is wrong.' },
  ],
  priorityOptions: [
    { id: 'high', text: 'High — begin the identity response path now' },
    { id: 'medium', text: 'Medium — leave it in the normal queue' },
    { id: 'low', text: 'Low — no prompt response is needed' },
  ],
  phaseOptions: [
    { id: 'detect-analyze', text: 'Detect & analyze — we are validating and classifying the alert' },
    { id: 'contain', text: 'Contain — all affected access has already been limited' },
    { id: 'recover', text: 'Recover — normal operation has already been restored and verified' },
  ],
  decisionOptions: [
    { id: 'escalate-identity', text: 'Create/escalate the incident with the evidence and follow the approved identity-containment playbook', help: 'A responder can revoke sessions, reset credentials, and check for follow-on activity according to authorization.' },
    { id: 'close-alert', text: 'Close the alert because only one user is affected', help: 'Small scope does not make confirmed unauthorized access safe.' },
    { id: 'isolate-network', text: 'Isolate every device on the company network', help: 'This is unsupported and far wider than the observed identity scope.' },
  ],
  correctVerdict: 'true-positive',
  correctPriority: 'high',
  correctPhase: 'detect-analyze',
  correctDecision: 'escalate-identity',
};

/* Prove It's NST-2407 log pane deliberately mixes ~40 unrelated-user rows in
 * with the ~10 that actually matter, paginated in moduleOneLogTable() so the
 * learner has to filter signal from noise across multiple pages instead of
 * reading eight rows top to bottom. Same fixed data for every learner. */
function moduleOneNoiseLogRows() {
  const routineUsers = [
    { user: 'd.williams', device: 'WKS-14', ip: '10.40.6.12' },
    { user: 'r.patel', device: 'SRV-DB01', ip: '10.40.6.31' },
    { user: 'm.diaz', device: 'LAP-118', ip: '10.40.6.45' },
    { user: 'k.osei', device: 'MBP-27', ip: '10.40.6.58' },
    { user: 't.brooks', device: 'WKS-31', ip: '10.40.6.63' },
    { user: 'n.ibrahim', device: 'LAP-205', ip: '10.40.6.77' },
  ];
  const shifts = [
    { type: 'LoginSuccess', result: 'Success', minute: 3 },
    { type: 'ResourceAccess', result: 'Allowed', minute: 19 },
    { type: 'FileOpen', result: 'Allowed', minute: 32 },
    { type: 'MFAChallenge', result: 'Success', minute: 44 },
    { type: 'PrintJob', result: 'Allowed', minute: 57 },
    { type: 'LogOff', result: 'Success', minute: 71 },
  ];
  const rows = [];
  routineUsers.forEach((person, personIndex) => {
    shifts.forEach((shift, shiftIndex) => {
      const minutesFromEight = 8 * 60 + shift.minute + personIndex * 5;
      const hh = String(Math.floor(minutesFromEight / 60)).padStart(2, '0');
      const mm = String(minutesFromEight % 60).padStart(2, '0');
      rows.push({
        id: `evt-noise-${person.user}-${shiftIndex}`, time: `Mon ${hh}:${mm}:00`,
        type: shift.type, user: person.user, device: person.device, sourceIp: person.ip, result: shift.result,
        raw: { timestamp: `2026-06-29T${hh}:${mm}:00Z`, event_type: shift.type.toLowerCase(), user: `${person.user}@missionnextlabs.example`, device: person.device, source_ip: person.ip, result: shift.result.toLowerCase() },
      });
    });
  });
  return rows;
}

// s.kim/FS-02 briefly reaches the same external destination LAP-442 uploaded
// to, a few minutes after a.chen's proxy upload — a real but weaker pivot.
// s.kim is not the interactive user on LAP-442 and denies initiating it, so
// naming s.kim/FS-02 instead of a.chen/LAP-442 earns partial, not full,
// scope credit (see moduleOneProveItPerformance()'s entityRoster scoring).
const MODULE_ONE_PIVOT_LOG_ROWS = [
  { id: 'evt-pivot-fs02-access', time: 'Mon 09:19:40', type: 'ResourceAccess', user: 's.kim', device: 'FS-02', sourceIp: '10.40.2.14', result: 'Allowed',
    raw: { timestamp: '2026-06-29T09:19:40Z', event_type: 'resource_access', user: 's.kim@missionnextlabs.example', device: 'FS-02', source_ip: '10.40.2.14', resource: '\\\\FS-02\\Finance\\shared', result: 'allowed' } },
  { id: 'evt-pivot-fs02-outbound', time: 'Mon 09:31:12', type: 'NetworkConnection', user: 's.kim', device: 'FS-02', sourceIp: '198.51.100.24', result: 'Allowed',
    raw: { timestamp: '2026-06-29T09:31:12Z', event_type: 'network_connection', device: 'FS-02', process: 'explorer.exe', destination_ip: '198.51.100.24', destination_port: 443, result: 'allowed', note: 'FS-02 briefly reached the same destination LAP-442 uploaded to. s.kim was not the interactive user on LAP-442 and denies initiating this connection.' } },
];

/* Module 01's fixed, multi-sitting assessment fixture.  The same records,
 * entities, and timestamps are used for every learner so an instructor can
 * assess a decision and its downstream consequence accurately. */
const MODULE_ONE_ESCALATION_LAB = {
  id: 'M01-DAY1-CASE',
  title: 'Mission Next Labs: multi-day incident triage',
  minutes: 480,
  passingScore: 70,
  scenario: {
    id: 'NST-2407', alertId: 'ALR-012401', incidentId: 'INC-012716', caseId: 'CASE-012407', source: 'Microsoft Sentinel correlation', detectedBy: 'Impossible-travel sign-in plus endpoint execution', initialSeverity: 'High',
    title: 'Possible account takeover followed by endpoint execution',
    summary: 'An identity sign-in and a workstation process chain may be connected. Establish the supported scope before asking an authorized responder to contain anything.',
    entity: 'a.chen / LAP-442', created: 'Mon 09:18 UTC',
    evidence: [
      { id: 'identity', time: 'Mon 09:18', icon: 'ri-shield-user-line', label: 'Entra sign-in', detail: 'a.chen authenticated from 198.51.100.24. The managed-device claim is absent; MFA was approved after three denied prompts.' },
      { id: 'endpoint', time: 'Mon 09:24', icon: 'ri-terminal-box-line', label: 'Endpoint process chain', detail: 'LAP-442 ran mshta.exe from the Downloads folder, then PowerShell contacted 198.51.100.24. a.chen was the interactive user.' },
      { id: 'proxy', time: 'Mon 09:27', icon: 'ri-global-line', label: 'Proxy telemetry', detail: 'LAP-442 uploaded 34 MB to the same address. No other host has contacted it in the available time window.' },
      { id: 'owner', time: 'Mon 09:41', icon: 'ri-phone-line', label: 'User callback', detail: 'a.chen confirms the laptop is in their possession but denies approving the MFA prompts or running the downloaded file.' },
    ],
    // Real log rows for the case-console's middle pane, same idea as
    // ALT-1001's logEvents (docs/specs/MODULE_01_CASE_CONSOLE_SPEC.md §3) — one small
    // table mixing the identity/endpoint/proxy sources this case actually
    // correlates, not three separate simulators. The phone callback has no
    // row — it is handed over, not logged.
    logEvents: [
      { id: 'evt-mfa-deny-1', time: 'Mon 09:15:02', type: 'MFAChallenge', user: 'a.chen', device: '—', sourceIp: '198.51.100.24', result: 'Denied', evidenceId: 'identity',
        raw: { timestamp: '2026-06-29T09:15:02Z', event_type: 'mfa_challenge', user: 'a.chen@missionnextlabs.example', source_ip: '198.51.100.24', result: 'denied' } },
      { id: 'evt-mfa-deny-2', time: 'Mon 09:16:19', type: 'MFAChallenge', user: 'a.chen', device: '—', sourceIp: '198.51.100.24', result: 'Denied', evidenceId: 'identity',
        raw: { timestamp: '2026-06-29T09:16:19Z', event_type: 'mfa_challenge', user: 'a.chen@missionnextlabs.example', source_ip: '198.51.100.24', result: 'denied' } },
      { id: 'evt-mfa-deny-3', time: 'Mon 09:17:04', type: 'MFAChallenge', user: 'a.chen', device: '—', sourceIp: '198.51.100.24', result: 'Denied', evidenceId: 'identity',
        raw: { timestamp: '2026-06-29T09:17:04Z', event_type: 'mfa_challenge', user: 'a.chen@missionnextlabs.example', source_ip: '198.51.100.24', result: 'denied' } },
      { id: 'evt-mfa-approve', time: 'Mon 09:17:51', type: 'MFAChallenge', user: 'a.chen', device: '—', sourceIp: '198.51.100.24', result: 'Approved', evidenceId: 'identity',
        raw: { timestamp: '2026-06-29T09:17:51Z', event_type: 'mfa_challenge', user: 'a.chen@missionnextlabs.example', source_ip: '198.51.100.24', result: 'approved' } },
      { id: 'evt-login-success', time: 'Mon 09:18:03', type: 'LoginSuccess', user: 'a.chen', device: 'LAP-442', sourceIp: '198.51.100.24', result: 'Success', evidenceId: 'identity',
        raw: { timestamp: '2026-06-29T09:18:03Z', event_type: 'authentication', user: 'a.chen@missionnextlabs.example', device: 'LAP-442', source_ip: '198.51.100.24', auth_method: 'mfa', result: 'success', managed_device_claim: 'absent' } },
      { id: 'evt-process', time: 'Mon 09:24:11', type: 'ProcessCreate', user: 'a.chen', device: 'LAP-442', sourceIp: '—', result: 'Allowed', evidenceId: 'endpoint',
        raw: { timestamp: '2026-06-29T09:24:11Z', event_type: 'process_create', user: 'a.chen@missionnextlabs.example', device: 'LAP-442', process: 'mshta.exe', parent_path: 'Downloads\\invoice_2407.hta', result: 'allowed' } },
      { id: 'evt-network', time: 'Mon 09:24:47', type: 'NetworkConnection', user: 'a.chen', device: 'LAP-442', sourceIp: '198.51.100.24', result: 'Allowed', evidenceId: 'endpoint',
        raw: { timestamp: '2026-06-29T09:24:47Z', event_type: 'network_connection', device: 'LAP-442', process: 'powershell.exe', destination_ip: '198.51.100.24', destination_port: 443, result: 'allowed' } },
      { id: 'evt-proxy', time: 'Mon 09:27:30', type: 'ProxyUpload', user: 'a.chen', device: 'LAP-442', sourceIp: '198.51.100.24', result: 'Allowed', evidenceId: 'proxy',
        raw: { timestamp: '2026-06-29T09:27:30Z', event_type: 'proxy_upload', device: 'LAP-442', destination_ip: '198.51.100.24', bytes_out: 34_000_000, result: 'allowed', other_hosts_contacting_destination: 0 } },
      ...MODULE_ONE_PIVOT_LOG_ROWS,
      ...moduleOneNoiseLogRows(),
    ].sort((a, b) => a.time.localeCompare(b.time)),
    scope: 'One identity and LAP-442 are confirmed involved. The available data does not establish lateral movement.',
    // Dropdown rosters for the Incident/Case Record's Affected User/Device
    // selects. `tier` drives partial credit in moduleOneProveItPerformance():
    // principal = the confirmed entity (full credit), pivot = touches the
    // case's evidence but isn't the principal (partial credit), noise = an
    // unrelated identity/device mixed into the log volume (no credit).
    entityRoster: {
      users: [
        { id: 'a.chen', tier: 'principal' },
        { id: 's.kim', tier: 'pivot' },
        { id: 'd.williams', tier: 'noise' },
        { id: 'r.patel', tier: 'noise' },
        { id: 'm.diaz', tier: 'noise' },
        { id: 'k.osei', tier: 'noise' },
        { id: 't.brooks', tier: 'noise' },
        { id: 'n.ibrahim', tier: 'noise' },
      ],
      devices: [
        { id: 'LAP-442', tier: 'principal' },
        { id: 'FS-02', tier: 'pivot' },
        { id: 'WKS-14', tier: 'noise' },
        { id: 'SRV-DB01', tier: 'noise' },
        { id: 'LAP-118', tier: 'noise' },
        { id: 'MBP-27', tier: 'noise' },
        { id: 'WKS-31', tier: 'noise' },
        { id: 'LAP-205', tier: 'noise' },
      ],
    },
  },
  intakeOptions: [
    { id: 'identity-and-laptop', text: 'a.chen and LAP-442 are confirmed involved; wider spread is unknown.' },
    { id: 'laptop-only', text: 'Only LAP-442 is affected; the identity signal is unrelated.' },
    { id: 'finance-wide', text: 'Every Finance device and identity is compromised.' },
  ],
  priorityOptions: [
    { id: 'high', text: 'High — confirmed account misuse and active endpoint execution need prompt response.' },
    { id: 'medium', text: 'Medium — wait for more alerts before involving responders.' },
    { id: 'low', text: 'Low — close after noting the user callback.' },
  ],
  containmentOptions: [
    { id: 'authorized-containment', text: 'Escalate with the evidence: revoke a.chen’s sessions and isolate LAP-442 while preserving the endpoint.' },
    { id: 'isolate-wrong-host', text: 'Isolate the shared file server FS-02 because Finance data may be at risk.' },
    { id: 'warn-user', text: 'Email a.chen a detailed warning and wait for a reply before escalating.' },
  ],
  verdictOptions: [
    { id: 'true-positive', text: 'True Positive — confirmed account takeover with endpoint compromise on the supported entities.' },
    { id: 'false-positive', text: 'False Positive — the alert fired, but the activity is benign or expected (the user still has the laptop).' },
    { id: 'false-negative', text: 'False Negative — real malicious activity occurred that this alert did not fully capture.' },
    { id: 'true-negative', text: 'True Negative — reviewed activity is normal; there is no supported security concern here.' },
  ],
  // Departments the case can be routed to (the ticket's "Route to Department"
  // field, moduleOneTicketFields()'s escalateTo select). `fit` is the 0-100
  // realism score moduleOneProveItPerformance() scales the escalation points
  // by. `note` explains a partial-fit acceptance; `bounce` explains why a
  // low-fit department kicks the ticket back to the student unsubmitted (see
  // MODULE_ONE_DEPARTMENT_BOUNCE_THRESHOLD).
  departmentOptions: [
    { id: 'tier2-soc', text: 'Tier 2 SOC — Incident Response', fit: 100 },
    { id: 'iam-department', text: 'IAM Department', fit: 65,
      note: 'IAM can revoke a.chen’s session and reset credentials, but this case also has confirmed endpoint execution on LAP-442 that IAM has no authority to contain — Tier 2 SOC owns both legs together.' },
    { id: 'endpoint-edr', text: 'Endpoint / EDR Team', fit: 55,
      note: 'EDR can isolate LAP-442 and preserve the endpoint, but can’t revoke a.chen’s compromised session on its own — Tier 2 SOC coordinates both actions.' },
    { id: 'network-security', text: 'Network Security', fit: 30,
      bounce: 'Network Security can review the proxy destination, but has no authority to revoke sessions or isolate an endpoint. Route to Tier 2 SOC, which owns both.' },
    { id: 'cloud-administration', text: 'Cloud Administration', fit: 10,
      bounce: 'There is no cloud infrastructure evidenced in this case — Cloud Administration has nothing to act on here. Route to Tier 2 SOC.' },
    { id: 'help-desk', text: 'Help Desk', fit: 5,
      bounce: 'Help Desk can’t act on a confirmed identity compromise with endpoint execution — this needs Tier 2 SOC’s incident-response authority, not general support.' },
  ],
  correctIntake: 'identity-and-laptop',
  correctPriority: 'high',
  correctContainment: 'authorized-containment', correctVerdict: 'true-positive',
  criticalErrors: ['isolate-wrong-host', 'warn-user'],
  rubric: [
    'Observations cite specific evidence from the timeline, not a general summary.',
    'Analysis separates what was observed from what it means.',
    'Scope states clearly what is — and is not — confirmed affected.',
    'The requested next action is specific and stays inside an analyst\'s authority (no containment action performed directly).',
  ],
  handoffFields: [
    { key: 'observations', label: 'Observations', help: 'What did you observe? Cite the strongest evidence.', minLength: 40,
      placeholder: 'At 09:18 a.chen approved MFA after repeated prompts; at 09:24 LAP-442 executed...' },
    { key: 'analysis', label: 'Analysis', help: 'What does this mean? Separate fact from conclusion.', minLength: 40,
      placeholder: 'This pattern is consistent with a compromise following a phishing click because...' },
    { key: 'scope', label: 'Scope', help: 'What is confirmed affected, and what is not?', minLength: 20,
      placeholder: 'Confirmed affected: ... Not yet confirmed: ...' },
    { key: 'nextAction', label: 'Requested next action', help: 'Name one specific, in-authority next step for the responder.', minLength: 20,
      placeholder: 'Recommend the endpoint response team...' },
  ],
};

/* The SOC Analyst lab catalogue. `simEntry` is the ONLY place the portal knows
 * a simulator route — see PLATFORM_ARCHITECTURE.md §7.3. */
function labRecord(spec) {
  return {
    kind: spec.isCapstone ? 'capstone' : 'lab',
    classification: 'lab',
    instructionalMinutes: spec.minutes,
    startingState: `A reset, isolated synthetic ${spec.title.toLowerCase()} scenario with the evidence and controls required for the assigned task.`,
    task: spec.description,
    successCondition: `Submit the ${spec.title} performance artifact with a supported decision, complete evidence, and at least the 70% program passing standard.`,
    escalationCondition: 'Escalate when the evidence supports harmful activity, the scope is uncertain, or the required action exceeds the entry-level analyst role.',
    evidence: 'Saved investigation selections, written rationale, submitted artifact, score, attempt history, and completion record.',
    assessmentMethod: 'Performance-based scenario and scored artifact; briefing, practice, submission, and embedded assessment time are included in instructionalMinutes.',
    facultyEvaluation: 'Faculty reviews the saved artifact, evidence chain, decision, scope, and escalation against the lab criteria.',
    securityPlusTags: [],
    revision: SOC_CURRICULUM_REVISION,
    ...spec,
  };
}

const LABS = [
  labRecord({ key: 'lab-soc-environment', module: 'soc-01', title: 'Your First SOC Alert: A Guided Triage', difficulty: 'Foundational', minutes: 120,
    parentAllocations: [allocation('SOC-101.4', 120)], objective: 'Validate one identity alert, classify it from visible evidence, and document a proportionate triage decision.',
    description: 'Learn what a SOC analyst does, follow the incident response lifecycle, and triage one clear identity alert with step-by-step coaching.',
    skills: ['SOC Operations', 'Incident Response Lifecycle', 'Alert Triage', 'Case Notes'], portalEntry: '#/program/soc-analyst/module/1' }),
  labRecord({ key: 'lab-soc-escalation', module: 'soc-01', title: 'Mission Next Labs: Independent Case Ticket', difficulty: 'Foundational', minutes: 480,
    parentAllocations: [allocation('SOC-101.4', 180), allocation('SOC-101.5', 180), allocation('SOC-101.6', 120)], objective: 'Correlate fixed identity, endpoint, and proxy evidence with little guidance; request proportionate containment; and produce a defensible handoff.',
    description: 'Work a freshly assigned case in the SOC ticketing console — review the evidence, complete the ticket, and submit a defensible disposition and handoff for faculty review.',
    skills: ['Case Ticketing', 'Identity Investigation', 'Endpoint Triage', 'Incident Escalation', 'Case Notes'] }),
  labRecord({ key: 'lab-identity-investigation', module: 'soc-02', title: 'Investigate HR file authorization', difficulty: 'Foundational', minutes: 180,
    parentAllocations: [allocation('SOC-101.4', 60), allocation('SOC-101.5', 120)], objective: 'Correlate authentication, network, and access-change records to identify and escalate one risky identity pattern.',
    description: 'Review user sign-in events, analyze privilege changes, and identify risky identity behavior.',
    skills: ['IAM', 'Sign-in Analysis', 'Privilege Escalation'], simEntry: '#/entra/risky-users' }),
  labRecord({ key: 'lab-siem-triage', module: 'soc-03', title: 'SIEM Alert Triage', difficulty: 'Intermediate', minutes: 240,
    parentAllocations: [allocation('SOC-101.4', 60), allocation('SOC-101.5', 180)], objective: 'Correlate normalized log sources into a supported timeline, alert disposition, and analyst handoff.',
    description: 'Open and triage security alerts, correlate events across multiple sources, and identify suspicious patterns.',
    skills: ['SIEM', 'Alert Triage', 'Event Correlation'], simEntry: '#/sentinel/incidents' }),
  labRecord({ key: 'lab-detection-rule', module: 'soc-04', title: 'Detection Rule Review & Enrichment', difficulty: 'Intermediate', minutes: 120,
    parentAllocations: [allocation('SOC-101.4', 60), allocation('SOC-101.7', 60)], objective: 'Tune one detection rule, justify threat-intelligence enrichment, and select a bounded automated monitoring action.',
    description: 'Review a detection rule, investigate matched indicators, enrich an alert with threat intelligence, and run an automated response.',
    skills: ['Detection Rules', 'Threat Intelligence', 'SOAR'], simEntry: '#/sentinel/analytics' }),
  labRecord({ key: 'lab-endpoint-investigation', module: 'soc-05', title: 'Infected Workstation Investigation', difficulty: 'Intermediate', minutes: 120,
    parentAllocations: [allocation('SOC-101.3', 45), allocation('SOC-101.4', 45), allocation('SOC-101.6', 30)], objective: 'Build an endpoint execution chain, assess the file and persistence evidence, and prepare a containment handoff.',
    description: 'Follow a process tree, review file and registry activity, validate file reputation, and isolate a compromised endpoint.',
    skills: ['EDR', 'Process Analysis', 'Endpoint Containment'], simEntry: '#/defender/devices' }),
  labRecord({ key: 'lab-endpoint-independent', module: 'soc-05', title: 'Independent CAPTCHA-to-Persistence Review', difficulty: 'Intermediate', minutes: 0,
    parentAllocations: [], objective: 'Apply endpoint chain, LOLBin, persistence, scope, and handoff reasoning to a fresh fictional case within the existing lab allocation.',
    description: 'Independent fictional case using a fake CAPTCHA delivery chain; embedded in the existing 120-minute lab allocation and adds no instructional minutes.',
    skills: ['Endpoint Investigation', 'PowerShell Context', 'Persistence', 'Evidence Handoff'], simEntry: '#/defender/devices' }),
  labRecord({ key: 'lab-threat-hunt', module: 'soc-06', title: 'Cross-Device Threat Hunt', difficulty: 'Advanced', minutes: 90,
    parentAllocations: [allocation('SOC-101.7', 60), allocation('SOC-101.6', 30)], objective: 'Test a scoped hypothesis across endpoint and identity data, preserve the reasoning chain, and report the supported scope.',
    description: 'Develop a hunting hypothesis, hunt across multiple endpoints, and pivot between users, hosts, IP addresses, and files.',
    skills: ['Threat Hunting', 'IOC Analysis', 'Pivoting'], simEntry: '#/defender/hunting' }),
  labRecord({ key: 'lab-threat-hunt-independent', module: 'soc-06', title: 'Independent Dormant Task Backdoor Review', difficulty: 'Advanced', minutes: 0,
    parentAllocations: [], objective: 'Apply hypothesis, provenance, evidence-preservation, scope, and proportionate escalation reasoning to a fresh scheduled-task case within the existing 90-minute lab allocation.',
    description: 'Independent fictional Mission Next Labs case: compare an unsigned dormant scheduled-task script with an approved signed maintenance task and document a bounded escalation.',
    skills: ['Threat Hunting', 'Scheduled Task Analysis', 'Evidence Handoff'], simEntry: '#/defender/hunting' }),
  labRecord({ key: 'lab-email-triage', module: 'soc-07', title: 'QR Invoice Email Investigation', difficulty: 'Intermediate', minutes: 210,
    parentAllocations: [allocation('SOC-101.3', 60), allocation('SOC-101.5', 150)], objective: 'Assess sender alignment, URLs, attachments, delivery, and recipient interaction to reach a bounded email verdict.',
    description: 'Analyze a fictional QR-phishing vendor invoice, inspect authentication controls, trace the redirect, and determine whether the message represents a security threat.',
    skills: ['Email Headers', 'SPF', 'DKIM', 'DMARC', 'Threat Intelligence'], simEntry: '#/defender/email' }),
  labRecord({ key: 'lab-network-investigation', module: 'soc-07', title: 'Network Investigation', difficulty: 'Intermediate', minutes: 240,
    parentAllocations: [allocation('SOC-101.5', 240)], objective: 'Analyze DNS and connection telemetry, correlate suspicious sessions to an endpoint, and document current network scope.',
    description: 'Review connection telemetry, analyze DNS activity, identify suspicious traffic, and correlate it back to an endpoint.',
    skills: ['Packet Analysis', 'DNS', 'Network Investigation'], simEntry: '#/defender/hunting' }),
  labRecord({ key: 'lab-network-email-independent', module: 'soc-07', title: 'Independent Vendor-Fraud Correlation Review', difficulty: 'Advanced', minutes: 0,
    parentAllocations: [], objective: 'Apply email-authentication, QR-artifact, DNS-beaconing, delivery-scope, and proportionate-handoff reasoning to a fresh fictional vendor-invoice case within the existing Module 07 allocation.',
    description: 'Independent fictional second case embedded in the existing Module 07 investigation allocation; adds no instructional minutes and uses no live indicators or external actions.',
    skills: ['Email Analysis', 'DNS Correlation', 'BEC Triage', 'Evidence Handoff'], simEntry: '#/defender/email' }),
  labRecord({ key: 'lab-vuln-prioritization', module: 'soc-08', title: 'Vulnerability Prioritization', difficulty: 'Intermediate', minutes: 150,
    parentAllocations: [allocation('SOC-101.3', 90), allocation('SOC-101.7', 60)], objective: 'Prioritize a vulnerability finding using exploitability, exposure, asset role, telemetry, and compensating controls.',
    description: 'Review a scan, assess CVE and CVSS data, weigh asset criticality and exploitability, and prioritize remediation.',
    skills: ['CVE', 'CVSS', 'Risk Prioritization'], simEntry: '#/defender/vuln-management' }),
  labRecord({ key: 'lab-vuln-queue', module: 'soc-08', title: 'Independent Edge-Appliance Mass-Exploitation Queue', difficulty: 'Advanced', minutes: 150,
    parentAllocations: [allocation('SOC-101.3', 90), allocation('SOC-101.7', 60)], objective: 'Disposition a queue of vulnerability findings and document owners, next actions, and escalation conditions.',
    description: 'Work a fresh fictional internet-facing edge-appliance queue during a mass-exploitation window; use CVSS, EPSS-style likelihood, known-exploited context, reachability, impact, and controls to choose fix, schedule, compensating control, or validated false positive.',
    skills: ['Vulnerability Prioritization', 'CVSS', 'Exploitability', 'Risk Decisions', 'Remediation'], simEntry: '#/defender/vuln-management' }),
  labRecord({ key: 'lab-active-incident', module: 'soc-09', title: 'Active Ransomware Response · Operation Cedar Lock', difficulty: 'Advanced', minutes: 75,
    parentAllocations: [allocation('SOC-101.6', 75)], objective: 'Validate and scope an incident, recommend proportionate response actions, and produce a complete escalation handoff.',
    description: 'Work the shared synthetic INC-4937 ransomware slice: validate encryption impact, contain ws-173 and acct-173, bound fs-02 disruption, and hand off NIST-aligned recovery conditions.',
    skills: ['Incident Response', 'Containment', 'Recovery'], simEntry: '#/defender/incidents' }),
  labRecord({ key: 'lab-independent-response', module: 'soc-09', title: 'Independent Response Drill · INC-4942', difficulty: 'Advanced', minutes: 45,
    parentAllocations: [allocation('SOC-101.6', 45)], objective: 'Make a proportionate first-response decision from a fresh ransomware-adjacent evidence slice and document the escalation owner.',
    description: 'Use a separate synthetic endpoint case to choose containment, evidence preservation, scope language, and accountable escalation without reusing the guided incident path.',
    skills: ['Incident Response', 'Evidence Preservation', 'Escalation'], simEntry: '#/defender/incidents' }),
  labRecord({ key: 'lab-evidence-collection', module: 'soc-10', title: 'Evidence Collection & Chain of Custody', difficulty: 'Intermediate', minutes: 90,
    parentAllocations: [allocation('SOC-101.6', 90)], objective: 'Select appropriate incident evidence and complete an integrity and chain-of-custody record for specialist review.',
    description: 'Identify and acquire evidence, generate a hash, record acquisition time, and complete a chain-of-custody record.',
    skills: ['Evidence Handling', 'Hash Validation', 'Chain of Custody'], simEntry: '#/defender/incidents' }),
  labRecord({ key: 'lab-attack-mapping', module: 'soc-10', title: 'ATT&CK Attack Mapping', difficulty: 'Intermediate', minutes: 150,
    parentAllocations: [allocation('SOC-101.3', 150)], objective: 'Reconstruct a supported incident timeline and use ATT&CK as a framework for demonstrated adversary behavior.',
    description: 'Map observed attacker behavior to attack stage, ATT&CK tactic and technique, supporting evidence, and analyst conclusion.',
    skills: ['MITRE ATT&CK', 'Incident Analysis'], simEntry: '#/defender/incidents' }),
  labRecord({ key: 'lab-exec-report', module: 'soc-11', title: 'Executive Incident Report', difficulty: 'Advanced', minutes: 60,
    parentAllocations: [allocation('SOC-101.6', 60)], objective: 'Translate a bounded technical incident record into accurate case, escalation, executive, and closure communication.',
    description: 'Transform technical evidence into an executive summary, timeline, impact assessment, root cause, and recommendations.',
    skills: ['Reporting', 'Executive Briefing', 'Communication'], simEntry: '#/defender/incidents' }),
  labRecord({ key: 'lab-soc-metrics', module: 'soc-11', title: 'SOC Metrics Dashboard', difficulty: 'Intermediate', minutes: 60,
    parentAllocations: [allocation('SOC-101.7', 60)], objective: 'Interpret SOC workload and response metrics, identify an operational risk, and prepare an actionable shift handoff.',
    description: 'Review alert volume, false-positive rate, vulnerability backlog, MTTD and MTTR, and identify areas requiring improvement.',
    skills: ['Security Metrics', 'SOC Operations'], simEntry: '#/sentinel/workbooks' }),
  labRecord({ key: 'lab-capstone', module: 'soc-12', title: 'SOC Analyst Capstone', difficulty: 'Advanced', minutes: 240, isCapstone: true,
    parentAllocations: [allocation('SOC-101.8', 240)], objective: 'Produce a defensible end-to-end incident record by applying competencies taught in Modules 01–11.',
    startingState: 'A reset, isolated synthetic incident with twelve assessment stages and no new instructional content.',
    successCondition: 'Complete the integrated investigation and scored analyst report at or above the 70% program standard with no critical safety error.',
    escalationCondition: 'Escalate within the case record when evidence supports harmful activity, scope remains uncertain, or action requires incident-owner authority.',
    evidence: 'Saved twelve-stage investigation state, selected evidence, queries, timeline, scope, response plan, final report, rubric score, attempts, and completion record.',
    assessmentMethod: 'One integrated Prove assessment; all briefing, execution, submission, and scoring activity is included in the 240 instructional minutes.',
    facultyEvaluation: 'Faculty applies the capstone rubric to investigation, technical execution, triage, evidence handling, documentation, escalation, analysis, and reporting.',
    description: 'A twelve-stage security investigation spanning email, identity, endpoint, network, threat intelligence, hunting, vulnerability analysis, response, evidence, and reporting.',
    skills: ['Full Investigation Lifecycle'], simEntry: '#/defender/home' }),
  labRecord({ key: 'lab-capstone-simulator-practice', module: 'soc-12', title: 'Legacy Capstone Simulator Practice (Optional)', difficulty: 'Advanced', minutes: 60, optional: true, isCapstone: false,
    objective: 'Explore the retained standalone capstone simulator as optional practice.',
    description: 'Supplementary simulator practice. This activity is separate from the cumulative Assessment Lab and never gates module progress.',
    skills: ['SOC Investigation Practice'], simEntry: '#/defender/home' }),

  /* IT Help Desk lab catalogue: every module's Practice It labs and its
   * Prove It (Module 12: the capstone). Keys never change; titles may. */
  // Retired 2026-11-10: the Module 1 page no longer offers it. The record
  // stays so past attempts keep their title and module (Lab Attempts, the
  // instructor sheet, notices). Retired labs leave the program's lab lists
  // (programLabs, portal/app.js) and carry no minutes; its 15 minutes moved
  // to the practice tickets below.
  itsLab({ key: 'lab-its-01-lms-validation', module: 'its-01', title: 'LMS & Environment Validation', difficulty: 'Foundational', minutes: 0, phase: 'practice', retired: true,
    parentAllocations: [], objective: 'Confirm LMS and lab-environment access, submit a test file through the evidence workflow, and acknowledge the Acceptable Use Policy.',
    description: 'Log into both the LMS and the separate lab-sandbox environment, upload a test file as evidence, and formally acknowledge the Acceptable Use Policy.',
    skills: ['LMS Navigation', 'Credential Discipline', 'Policy Acknowledgment'], portalEntry: '#/program/it-support/module/1' }),
  itsLab({ key: 'lab-its-01-ticket-triage', module: 'its-01', title: 'Lab 1.5 · Guided Lab: A Day in the Life of an L1 Technician', difficulty: 'Foundational', minutes: 25, phase: 'practice',
    parentAllocations: [allocation('ITHD-101.1', 25)], objective: 'Work a first account-lockout ticket end to end: verify the caller with KB-0024, unlock the account, confirm the user can sign in, tell them what to do if it happens again, and document it.',
    description: 'A coach-guided first ticket in the IT Service Desk simulator: Sam Rivera is locked out. Verify the caller with KB-0024, unlock the account, confirm with Sam that it works, then write the work note and the customer note.',
    skills: ['Ticket Triage', 'Troubleshooting Mindset', 'Resolve/Escalate Judgment'], portalEntry: '#/program/it-support/module/1' }),
  // Module 1's unguided practice tickets (HD-2151, HD-2152, SEC-2153, HD-2154):
  // not graded, no score. The simulator reports when all four are finished and the
  // course page saves a completion record (it-support-module-01.js). No
  // course_module_labs row: it never gates completion.
  itsLab({ key: 'lab-its-01-practice-tickets', module: 'its-01', title: 'Lab 1.6 · Practice tickets', difficulty: 'Foundational', minutes: 15, phase: 'practice',
    parentAllocations: [allocation('ITHD-101.1', 15)], objective: 'Work four tickets on your own: a forgotten password, a cracked laptop screen, a caller who can\'t be verified and a new printer to add. Verify callers with KB-0024, choose who owns each ticket and document it.',
    description: 'Four unguided tickets in the IT Service Desk simulator, with "Check my work" feedback and no score. Finish all four (resolve, escalate or route each one) and a completion record is saved to your account.',
    skills: ['Identity Verification', 'Resolve/Escalate Judgment', 'Documentation'], portalEntry: '#/program/it-support/module/1' }),
  // Module 1's Prove It, the only lab that gates its completion
  // (course_module_labs.gates_completion). The simulator's Submit saves it
  // (itsProveReceiveMessage, it-support-shared.js).
  itsLab({ key: 'lab-its-01-prove-it', module: 'its-01', title: 'Module 1 · Prove It: Independent Ticket', difficulty: 'Foundational', minutes: 20,
    parentAllocations: [allocation('ITHD-101.1', 20)], objective: 'Independently work a new service desk ticket end to end: decide and act within policy, document the work, and explain the outcome to the user.',
    description: 'An independent Prove It on a ticket you have not seen in practice, with no coach, hints or feedback before you submit. Your instructor reviews it.',
    skills: ['Ticket Triage', 'Policy Judgment', 'Documentation'], portalEntry: '#/program/it-support/module/1' }),
  // Module 4's labs. Students see them as Labs 4.9 to 4.12 and the Prove It
  // (it-support-module-02.js). The keys and the two VM labs' filed titles are
  // older than that numbering. Since 2026-11-23 Module 4's Prove It gates
  // completion (the its02 Prove It migration) and these four are Practice It.
  itsLab({ key: 'lab-its-02-vm-build', module: 'its-02', title: 'Build Your Windows Client VM', difficulty: 'Foundational', minutes: 90, phase: 'practice',
    parentAllocations: [allocation('ITHD-101.3', 90)], objective: 'Build a Windows 11 client VM in the simulator with 4 GB of memory, 2 CPU cores, a 64 GB dynamically allocated disk and NAT, and start it.',
    description: 'A coach-guided build on the simulator’s VM screen. The VM is simulated: nothing is installed on your computer. Checked, not graded: a completion record is saved when the build is right.',
    skills: ['Virtualization', 'VM Resource Allocation', 'VM Networking'], portalEntry: '#/program/it-support/module/4' }),
  itsLab({ key: 'lab-its-02-vm-snapshot-server', module: 'its-02', title: 'Snapshot, Recover & Connect Client to Server', difficulty: 'Foundational', minutes: 90, phase: 'practice',
    parentAllocations: [allocation('ITHD-101.3', 90)], objective: 'Snapshot and restore the client VM, build a server VM, ping both ways on an Internal network, and log off a user’s hung virtual desktop session with consent.',
    description: 'A coach-guided lab on the simulator’s VM screen, then one virtual desktop ticket. Checked, not graded: a completion record is saved when every step is done.',
    skills: ['VM Snapshots', 'Windows Server', 'VM Networking', 'Virtual Desktops'], portalEntry: '#/program/it-support/module/4' }),
  itsLab({ key: 'lab-its-02-device-manager', module: 'its-02', title: 'Lab 4.11 · Guided Lab: printers and peripherals', difficulty: 'Foundational', minutes: 25, phase: 'practice',
    parentAllocations: [allocation('ITHD-101.4', 25)], objective: 'Clear a stuck print queue and an offline printer in the right order, add a printer by its address, roll back a camera driver and set up two monitors on a dock.',
    description: 'A coach-guided printer and peripherals ticket in the IT Service Desk simulator, each step with a why and what success looks like. Feedback only, no score.',
    skills: ['Print Spooler', 'Driver Troubleshooting', 'Docks and Displays'], portalEntry: '#/program/it-support/module/4' }),
  itsLab({ key: 'lab-its-02-print-spooler', module: 'its-02', title: 'Lab 4.12 · Practice tickets (not graded)', difficulty: 'Foundational', minutes: 15, phase: 'practice',
    parentAllocations: [allocation('ITHD-101.4', 15)], objective: 'Work four tickets on your own: dead monitors on a dock, a battery that may be swelling, a badge printer with a guest waiting and a virtual desktop stuck on a black screen.',
    description: 'Four unguided tickets in the IT Service Desk simulator, with "Check my work" feedback and no score. Finish all four and a completion record is saved to your account.',
    skills: ['Peripheral Triage', 'Battery Safety', 'Print Queue Triage', 'Virtual Desktops'], portalEntry: '#/program/it-support/module/4' }),
  // Module 4's Prove It: one ticket (?prove=its-02), scored on the server and
  // graded by the instructor. It gates Module 4's completion.
  itsLab({ key: 'lab-its-02-prove-it', module: 'its-02', title: 'Module 4 · Prove It: Independent Ticket', difficulty: 'Foundational', minutes: 20,
    parentAllocations: [allocation('ITHD-101.4', 20)], objective: 'Independently work a new hardware ticket: find what is wrong, fix it in the right order, verify it with the user, and write for both the next technician and the user.',
    description: 'An independent Prove It on a ticket you have not seen in practice, with no coach, hints or feedback before you submit. Your instructor reviews it.',
    skills: ['Hardware Triage', 'Evidence-Based Diagnosis', 'Documentation'], portalEntry: '#/program/it-support/module/4' }),
  // Module 5's guided lab. Students see it as Lab 5.5; the key is older than
  // that numbering. Since 2026-11-24 Module 5's Prove It gates completion (the
  // its03 Prove It migration) and Lab 5.5 is Practice It.
  itsLab({ key: 'lab-its-03-blank-desktop', module: 'its-03', title: 'Lab 5.5 · Guided Lab: the slow-computer sequence and system repair', difficulty: 'Foundational', minutes: 25, phase: 'practice',
    parentAllocations: [allocation('ITHD-101.4', 25)], objective: 'Work a slow desk PC in the right order with Windows’ tool screens, free space safely, run the system-file repairs, restart to finish an update, and prove the fix with the boot time.',
    description: 'A coach-guided ticket in the IT Service Desk simulator, each step with a why and what success looks like. Feedback only, no score.',
    skills: ['Windows Performance', 'System Repair', 'Evidence-Based Diagnosis'], portalEntry: '#/program/it-support/module/5' }),
  // Module 5's four unguided practice tickets: not graded, no score. The
  // simulator reports when all four are done and the course page saves a
  // completion record (it-support-module-03.js). No course_module_labs row:
  // it never gates completion.
  itsLab({ key: 'lab-its-03-practice-tickets', module: 'its-03', title: 'Lab 5.6 · Practice tickets (not graded)', difficulty: 'Foundational', minutes: 15, phase: 'practice',
    parentAllocations: [allocation('ITHD-101.4', 15)], objective: 'Work four tickets on your own: a temporary profile, a driver blue screen on a dock, a BitLocker recovery screen and a laptop that shuts off from heat.',
    description: 'Four unguided tickets in the IT Service Desk simulator, with "Check my work" feedback and no score. Finish all four and a completion record is saved to your account.',
    skills: ['Windows Profiles', 'Driver Troubleshooting', 'BitLocker Recovery', 'Hardware Triage'], portalEntry: '#/program/it-support/module/5' }),
  // Module 5's Prove It: one ticket (?prove=its-03), scored on the server and
  // graded by the instructor. It gates Module 5's completion.
  itsLab({ key: 'lab-its-03-prove-it', module: 'its-03', title: 'Module 5 · Prove It: Independent Ticket', difficulty: 'Foundational', minutes: 20,
    parentAllocations: [allocation('ITHD-101.4', 20)], objective: 'Independently work a new Windows ticket: find what is wrong from the tool screens, fix it, verify it, and write for both the next technician and the user.',
    description: 'An independent Prove It on a ticket you have not seen in practice, with no coach, hints or feedback before you submit. Your instructor reviews it.',
    skills: ['Windows Support', 'Evidence-Based Diagnosis', 'Documentation'], portalEntry: '#/program/it-support/module/5' }),
  // Module 9's guided lab. Students see it as Lab 9.8; the key is older than
  // that numbering. Since 2026-11-27 Module 9's Prove It gates completion (the
  // its04 Prove It migration) and Lab 9.8 is Practice It. Its 180 filed
  // minutes are split 75 / 70 / 35 across the three labs; ITHD-101.7 keeps
  // all 180.
  itsLab({ key: 'lab-its-04-connectivity', module: 'its-04', title: 'Lab 9.8 · Guided Lab: the connectivity checklist', difficulty: 'Foundational', minutes: 75, phase: 'practice',
    parentAllocations: [allocation('ITHD-101.7', 75)], objective: 'Work the connectivity checklist on two calls and a request: find a dead wall jack and renew the address it left, clear a stale name lookup after a change, and join a new starter’s laptop to the domain in the right OU.',
    description: 'Two coach-guided tickets and a request in the IT Service Desk simulator, each step with a why and what success looks like. Feedback only, no score.',
    skills: ['Networking Fundamentals', 'DHCP', 'DNS', 'Domain Join'], portalEntry: '#/program/it-support/module/9' }),
  // Module 9's five unguided practice tickets: not graded, no score. The
  // simulator reports when all five are done and the course page saves a
  // completion record (it-support-module-04.js). No course_module_labs row:
  // it never gates completion.
  itsLab({ key: 'lab-its-04-practice-tickets', module: 'its-04', title: 'Lab 9.9 · Practice tickets (not graded)', difficulty: 'Foundational', minutes: 70, phase: 'practice',
    parentAllocations: [allocation('ITHD-101.7', 70)], objective: 'Work five tickets on your own: Teams calls that keep breaking up, a whole site on slow internet, a new laptop that won’t join the domain, a phone that won’t connect to the work Wi-Fi, and a remote worker who can’t reach company files.',
    description: 'Five unguided tickets in the IT Service Desk simulator, with "Check my work" feedback and no score. Finish all five and a completion record is saved to your account.',
    skills: ['Networking Fundamentals', 'Wi-Fi', 'VPN', 'Escalation Judgment'], portalEntry: '#/program/it-support/module/9' }),
  // Module 9's Prove It: one ticket (?prove=its-04), scored on the server and
  // graded by the instructor. It gates Module 9's completion. Coaching time
  // box: 35 minutes.
  itsLab({ key: 'lab-its-04-prove-it', module: 'its-04', title: 'Module 9 · Prove It: Independent Ticket', difficulty: 'Foundational', minutes: 35,
    parentAllocations: [allocation('ITHD-101.7', 35)], objective: 'Independently work a new connectivity ticket: run the checklist, find the cause from the evidence, fix what is Tier 1’s, verify it, and write for both the next technician and the user.',
    description: 'An independent Prove It on a ticket you have not seen in practice, with no coach, hints or feedback before you submit. Your instructor reviews it.',
    skills: ['Networking Fundamentals', 'Evidence-Based Diagnosis', 'Documentation'], portalEntry: '#/program/it-support/module/9' }),
  // Module 7's guided lab. Students see it as Lab 7.8; the key is older than
  // that numbering. Since 2026-11-25 Module 7's Prove It gates completion (the
  // its05 Prove It migration) and Lab 7.8 is Practice It. Its 255 filed
  // minutes are split 120 / 90 / 45 across the three labs; the parents keep
  // ITHD-101.5 165 and ITHD-101.6 90 (90 + 50 + 25 and 30 + 40 + 20).
  itsLab({ key: 'lab-its-05-server-ad', module: 'its-05', title: 'Lab 7.8 · Guided Lab: the morning server check', difficulty: 'Foundational', minutes: 120, phase: 'practice',
    parentAllocations: [allocation('ITHD-101.5', 90), allocation('ITHD-101.6', 30)], objective: 'Work a scheduled server check read-only: servers, services, logs, the change log, a share’s permissions, Active Directory, Group Policy, DNS and DHCP, and raise a ticket for what another team owns.',
    description: 'A coach-guided ticket in the IT Service Desk simulator, each step with a why and what success looks like, and a second ticket you raise yourself. Feedback only, no score.',
    skills: ['Server Manager', 'Active Directory', 'Group Policy', 'DNS and DHCP'], portalEntry: '#/program/it-support/module/7' }),
  // Module 7's five unguided practice tickets: not graded, no score. The
  // simulator reports when all five are done and the course page saves a
  // completion record (it-support-module-05.js). No course_module_labs row:
  // it never gates completion.
  itsLab({ key: 'lab-its-05-practice-tickets', module: 'its-05', title: 'Lab 7.9 · Practice tickets (not graded)', difficulty: 'Foundational', minutes: 90, phase: 'practice',
    parentAllocations: [allocation('ITHD-101.5', 50), allocation('ITHD-101.6', 40)], objective: 'Work five tickets on your own: a computer object in the wrong place, a stopped print service, a server volume filling fast, a file server offline for a department and a device with no DHCP reservation.',
    description: 'Five unguided tickets in the IT Service Desk simulator, with "Check my work" feedback and no score. Finish all five and a completion record is saved to your account.',
    skills: ['Group Policy', 'Windows Services', 'Escalation Judgment', 'DHCP'], portalEntry: '#/program/it-support/module/7' }),
  // Module 7's Prove It: one ticket (?prove=its-05), scored on the server and
  // graded by the instructor. It gates Module 7's completion. Coaching time
  // box: 45 minutes.
  itsLab({ key: 'lab-its-05-prove-it', module: 'its-05', title: 'Module 7 · Prove It: Independent Ticket', difficulty: 'Foundational', minutes: 45,
    parentAllocations: [allocation('ITHD-101.5', 25), allocation('ITHD-101.6', 20)], objective: 'Independently work a new server ticket: read the evidence on the server screens, decide who owns the fix, and write for both the next tier and the user.',
    description: 'An independent Prove It on a ticket you have not seen in practice, with no coach, hints or feedback before you submit. Your instructor reviews it.',
    skills: ['Escalation Judgment', 'Evidence-Based Diagnosis', 'Documentation'], portalEntry: '#/program/it-support/module/7' }),
  // Module 8's guided lab. Students see it as Lab 8.7; the key is older than
  // that numbering. Since 2026-11-26 Module 8's Prove It gates completion (the
  // its06 Prove It migration) and Lab 8.7 is Practice It. Its 135 filed
  // minutes are split 55 / 50 / 30 across the three labs; ITHD-101.6 keeps
  // all 135.
  itsLab({ key: 'lab-its-06-identity-access', module: 'its-06', title: 'Lab 8.7 · Guided Lab: an identity morning', difficulty: 'Foundational', minutes: 55, phase: 'practice',
    parentAllocations: [allocation('ITHD-101.6', 55)], objective: 'Find and fix the source of a lockout that keeps coming back, then set up a replacement work phone: sign-in approvals, enrolment, mail, OneDrive, a headset and Send as on a shared mailbox.',
    description: 'Two coach-guided tickets and a request in the IT Service Desk simulator, each step with a why and what success looks like, and an optional extension that is not part of the record. Feedback only, no score.',
    skills: ['Account Troubleshooting', 'Entra ID', 'Mobile Devices', 'Shared Mailboxes'], portalEntry: '#/program/it-support/module/8' }),
  // Module 8's four unguided practice tickets: not graded, no score. The
  // simulator reports when all four are done and the course page saves a
  // completion record (it-support-module-06.js). No course_module_labs row:
  // it never gates completion.
  itsLab({ key: 'lab-its-06-practice-tickets', module: 'its-06', title: 'Lab 8.8 · Practice tickets (not graded)', difficulty: 'Foundational', minutes: 50, phase: 'practice',
    parentAllocations: [allocation('ITHD-101.6', 50)], objective: 'Work four tickets on your own: an account disabled for leave, an MFA reset asked for from a personal email, a mover missing a folder and a licence, and a company phone with no work mail.',
    description: 'Four unguided tickets in the IT Service Desk simulator, with "Check my work" feedback and no score. Finish all four and a completion record is saved to your account.',
    skills: ['Account Troubleshooting', 'Group Membership', 'Entra ID', 'Mobile Devices'], portalEntry: '#/program/it-support/module/8' }),
  // Module 8's Prove It: one ticket (?prove=its-06), scored on the server and
  // graded by the instructor. It gates Module 8's completion. Coaching time
  // box: 30 minutes.
  itsLab({ key: 'lab-its-06-prove-it', module: 'its-06', title: 'Module 8 · Prove It: Independent Ticket', difficulty: 'Foundational', minutes: 30,
    parentAllocations: [allocation('ITHD-101.6', 30)], objective: 'Independently work a new identity ticket: check who is asking, read the account, decide what Tier 1 may do, and write for both the next team and the user.',
    description: 'An independent Prove It on a ticket you have not seen in practice, with no coach, hints or feedback before you submit. Your instructor reviews it.',
    skills: ['Security Hygiene', 'Evidence-Based Diagnosis', 'Documentation'], portalEntry: '#/program/it-support/module/8' }),
  // Module 6's guided lab. Students see it as Lab 6.5; the key is older than
  // that numbering. Since 2026-11-25 Module 6's Prove It gates completion (the
  // its07 Prove It migration) and Lab 6.5 is Practice It.
  itsLab({ key: 'lab-its-07-app-cert', module: 'its-07', title: 'Lab 6.5 · Guided Lab: Endpoint Check', difficulty: 'Foundational', minutes: 12, phase: 'practice',
    parentAllocations: [allocation('ITHD-101.4', 12)], objective: 'Install, update and remove apps with winget, repair an app, check a PC’s protection, remove an extension that isn’t approved, decline an admin password, and fix a OneDrive file that won’t sync.',
    description: 'A coach-guided ticket in the IT Service Desk simulator, each step with a why and what success looks like. Feedback only, no score.',
    skills: ['Software Management', 'Endpoint Hygiene', 'OneDrive Sync'], portalEntry: '#/program/it-support/module/6' }),
  // Module 6's three unguided practice tickets: not graded, no score. The
  // simulator reports when all three are done and the course page saves a
  // completion record (it-support-module-07.js). No course_module_labs row:
  // it never gates completion.
  itsLab({ key: 'lab-its-07-practice-tickets', module: 'its-07', title: 'Lab 6.6 · Practice tickets (not graded)', difficulty: 'Foundational', minutes: 8, phase: 'practice',
    parentAllocations: [allocation('ITHD-101.4', 8)], objective: 'Work three tickets on your own: a OneDrive file whose path is too long, an admin prompt for an app in the Software Catalog, and a failed update that broke an app and its default.',
    description: 'Three unguided tickets in the IT Service Desk simulator, with "Check my work" feedback and no score. Finish all three and a completion record is saved to your account.',
    skills: ['OneDrive Sync', 'Least Privilege', 'Application Troubleshooting'], portalEntry: '#/program/it-support/module/6' }),
  // Module 6's Prove It: one ticket (?prove=its-07), scored on the server and
  // graded by the instructor. It gates Module 6's completion.
  itsLab({ key: 'lab-its-07-prove-it', module: 'its-07', title: 'Module 6 · Prove It: Independent Ticket', difficulty: 'Foundational', minutes: 10,
    parentAllocations: [allocation('ITHD-101.4', 10)], objective: 'Independently work a new software ticket: find the cause from the tool screens, fix it the approved way, verify it, and write for both the next technician and the user.',
    description: 'An independent Prove It on a ticket you have not seen in practice, with no coach, hints or feedback before you submit. Your instructor reviews it.',
    skills: ['Endpoint Hygiene', 'Evidence-Based Diagnosis', 'Documentation'], portalEntry: '#/program/it-support/module/6' }),
  // Module 10's guided lab. Students see it as Lab 10.6 (its step on Module
  // Home); the key is older than that numbering. Since 2026-11-27 Module 10's
  // Prove It gates completion (the its08 Prove It migration) and Lab 10.6 is
  // Practice It. Its 30 filed
  // minutes are split 12 / 8 / 10 across the three labs; ITHD-101.8 keeps all 30.
  itsLab({ key: 'lab-its-08-unfamiliar-problems', module: 'its-08', title: 'Lab 10.6 · Guided Lab: two remote sessions', difficulty: 'Foundational', minutes: 12, phase: 'practice',
    parentAllocations: [allocation('ITHD-101.8', 12)], objective: 'Run two remote sessions: fix a headset that went silent after docking over Quick Assist, then reach a laptop stuck at the sign-in screen with Remote Support, rule things out one at a time and hand it to Desktop Support.',
    description: 'Two coach-guided tickets in the IT Service Desk simulator, each step with a why and what success looks like. Feedback only, no score.',
    skills: ['Remote Support', 'Troubleshooting Methodology', 'Escalation Judgment'], portalEntry: '#/program/it-support/module/10' }),
  // Module 10's three unguided practice tickets: not graded, no score. The
  // simulator reports when all three are done and the course page saves a
  // completion record (it-support-module-08.js). No course_module_labs row:
  // it never gates completion.
  itsLab({ key: 'lab-its-08-practice-tickets', module: 'its-08', title: 'Lab 10.7 · Practice tickets (not graded)', difficulty: 'Foundational', minutes: 8, phase: 'practice',
    parentAllocations: [allocation('ITHD-101.8', 8)], objective: 'Work three tickets on your own: an Outlook search that finds nothing before a board meeting, a fuzzy and cropped projector picture, and a PC that beeps and stays black.',
    description: 'Three unguided tickets in the IT Service Desk simulator, with "Check my work" feedback and no score. Finish all three and a completion record is saved to your account.',
    skills: ['Remote Support', 'Display Troubleshooting', 'Escalation Judgment'], portalEntry: '#/program/it-support/module/10' }),
  // Module 10's Prove It: one ticket (?prove=its-08), scored on the server and
  // graded by the instructor. It gates Module 10's completion (the its08
  // Prove It migration). Coaching time box: 25 minutes.
  itsLab({ key: 'lab-its-08-prove-it', module: 'its-08', title: 'Module 10 · Prove It: Independent Ticket', difficulty: 'Foundational', minutes: 10,
    parentAllocations: [allocation('ITHD-101.8', 10)], objective: 'Independently work a new remote-support ticket: reach the user the right way, find the cause from the evidence, fix what is Tier 1’s, verify it, and write for both the next technician and the user.',
    description: 'An independent Prove It on a ticket you have not seen in practice, with no coach, hints or feedback before you submit. Your instructor reviews it.',
    skills: ['Remote Support', 'Evidence-Based Diagnosis', 'Documentation'], portalEntry: '#/program/it-support/module/10' }),
  // Module 11's guided lab. Students see it as Lab 11.8; the key is older than
  // that numbering. Since 2026-11-29 Module 11's Prove It gates completion (the
  // its09 Prove It migration) and Lab 11.8 is Practice It. Its 30 filed minutes
  // are split 12 / 8 / 10 across the three labs; ITHD-101.8 keeps all 30.
  itsLab({ key: 'lab-its-09-security-incidents', module: 'its-09', title: 'Lab 11.8 · Guided Lab: report it, lock it, run the major incident', difficulty: 'Foundational', minutes: 12, phase: 'practice',
    parentAllocations: [allocation('ITHD-101.8', 12)], objective: 'Report a phishing email and hand it to Security Operations, lock a stolen company phone and leave the wipe to Security Operations, and run the Service Desk side of a major incident on one floor.',
    description: 'Three coach-guided tickets in the IT Service Desk simulator, each step with a why and what success looks like: a reported phish, a stolen company phone, and a floor with no network. Feedback only, no score.',
    skills: ['Security Awareness', 'Phishing Recognition', 'Incident Escalation'], portalEntry: '#/program/it-support/module/11' }),
  // Module 11's five unguided practice tickets: not graded, no score. The
  // simulator reports when all five are done and the course page saves a
  // completion record (it-support-module-09.js). No course_module_labs row:
  // it never gates completion.
  itsLab({ key: 'lab-its-09-practice-tickets', module: 'its-09', title: 'Lab 11.9 · Practice tickets (not graded)', difficulty: 'Foundational', minutes: 8, phase: 'practice',
    parentAllocations: [allocation('ITHD-101.8', 8)], objective: 'Work five tickets on your own: a found USB drive, a payroll phish that someone clicked, a tech-support scam, company email bouncing, and the VPN failing for remote staff.',
    description: 'Five unguided tickets in the IT Service Desk simulator, with "Check my work" feedback and no score. Finish all five and a completion record is saved to your account.',
    skills: ['Security Awareness', 'Incident Escalation', 'Major Incident Handling'], portalEntry: '#/program/it-support/module/11' }),
  // Module 11's Prove It: one ticket (?prove=its-09), scored on the server and
  // graded by the instructor. It gates Module 11's completion (the its09
  // Prove It migration). Coaching time box: 20 minutes.
  itsLab({ key: 'lab-its-09-prove-it', module: 'its-09', title: 'Module 11 · Prove It: Independent Ticket', difficulty: 'Foundational', minutes: 10,
    parentAllocations: [allocation('ITHD-101.8', 10)], objective: 'Independently work a new security ticket: read the evidence, take the safe first steps, change nothing that belongs to Security Operations, and hand it off with a complete work note.',
    description: 'An independent Prove It on a ticket you have not seen in practice, with no coach, hints or feedback before you submit. Your instructor reviews it.',
    skills: ['Security Awareness', 'Evidence-Based Diagnosis', 'Documentation'], portalEntry: '#/program/it-support/module/11' }),
  // Module 2's guided lab. Students see it as Lab 2.5; the key is older than
  // that numbering. Since 2026-11-20 Module 2's Prove It gates completion
  // (20261120213000_hdesk_its10_prove_queue.sql) and this lab is Practice It.
  itsLab({ key: 'lab-its-10-priority-queue', module: 'its-10', title: 'Lab 2.5 · Guided Lab: Queue Shift', difficulty: 'Foundational', minutes: 35, phase: 'practice',
    parentAllocations: [allocation('ITHD-101.2', 35)], objective: 'Work a six-ticket morning queue: set Impact and Urgency on every ticket, convert a request, link two tickets about one outage, order the queue, route a security ticket, pause a ticket while waiting on the caller, and write for two audiences.',
    description: 'A coach-guided queue shift in the IT Service Desk simulator: six practice tickets, each step with a why and what success looks like. Feedback only, no score.',
    skills: ['Ticket Management', 'Prioritization', 'SLAs'], portalEntry: '#/program/it-support/module/2' }),
  // Module 2's unguided practice tickets (2-A to 2-C): not graded, no score.
  // The simulator reports when all three are closed and the course page saves
  // a completion record (it-support-module-10.js). No course_module_labs row:
  // it never gates completion.
  itsLab({ key: 'lab-its-10-practice-tickets', module: 'its-10', title: 'Lab 2.6 · Practice Tickets', difficulty: 'Foundational', minutes: 20, phase: 'practice',
    parentAllocations: [allocation('ITHD-101.2', 20)], objective: 'Work three tickets on your own: convert a request and wait for the owner’s approval, reopen a ticket and link the related ones, and follow the three-attempt contact policy before closing.',
    description: 'Three unguided tickets in the IT Service Desk simulator, with "Check my work" feedback and no score. Finish all three and a completion record is saved to your account.',
    skills: ['Incident vs Request', 'Ticket States', 'Documentation'], portalEntry: '#/program/it-support/module/2' }),
  // Module 2's Prove It: the queue shift (?prove=its-10), scored on the
  // server and graded by the instructor. It gates Module 2's completion.
  itsLab({ key: 'lab-its-10-prove-it', module: 'its-10', title: 'Prove It: Queue Shift', difficulty: 'Foundational', minutes: 20,
    parentAllocations: [allocation('ITHD-101.2', 20)], objective: 'Independently work a new ticket queue: classify and prioritize every ticket, link tickets about one outage, order the queue by priority and SLA time left, and document the work.',
    description: 'An independent Prove It on a queue you have not seen in practice, with no coach, hints or feedback before you submit. Your instructor reviews it.',
    skills: ['Ticket Triage', 'Prioritization', 'Documentation'], portalEntry: '#/program/it-support/module/2' }),
  // Module 3's guided lab. Students see it as Lab 3.5; the key is older than
  // that numbering. Since 2026-11-22 Module 3's Prove It gates completion
  // (the its11 Prove It migration) and this lab is Practice It.
  itsLab({ key: 'lab-its-11-handoff-documentation', module: 'its-11', title: 'Lab 3.5 · Guided Lab: a frustrated caller', difficulty: 'Foundational', minutes: 25, phase: 'practice',
    parentAllocations: [allocation('ITHD-101.2', 25)], objective: 'Take a call from a frustrated user: let him finish, ask the questions that set the priority, explain the next step in plain words, hand the ticket to the right team with a note they can act on, and keep the update time you promised.',
    description: 'A coach-guided phone call in the IT Service Desk simulator, each step with a why and what success looks like. Feedback only, no score.',
    skills: ['Documentation', 'Escalation', 'Customer Communication'], portalEntry: '#/program/it-support/module/3' }),
  // Module 3's three unguided practice tickets: not graded, no score. The
  // simulator reports when all three are done and the course page saves a
  // completion record (it-support-module-11.js). No course_module_labs row:
  // it never gates completion.
  itsLab({ key: 'lab-its-11-practice-tickets', module: 'its-11', title: 'Lab 3.6 · Practice tickets', difficulty: 'Foundational', minutes: 20, phase: 'practice',
    parentAllocations: [allocation('ITHD-101.2', 20)], objective: 'Work three tickets on your own: settle an upset caller and fix the problem, set an honest expectation on a VIP request that needs approval, and chase a stalled ticket with the team that owns it.',
    description: 'Three unguided tickets in the IT Service Desk simulator, with "Check my work" feedback and no score. Finish all three and a completion record is saved to your account.',
    skills: ['Customer Communication', 'Escalation', 'Expectation Setting'], portalEntry: '#/program/it-support/module/3' }),
  // Module 3's Prove It: one ticket (?prove=its-11), scored on the server and
  // graded by the instructor. It gates Module 3's completion.
  itsLab({ key: 'lab-its-11-prove-it', module: 'its-11', title: 'Module 3 · Prove It: Independent Ticket', difficulty: 'Foundational', minutes: 30,
    parentAllocations: [allocation('ITHD-101.2', 30)], objective: 'Independently work a new ticket: find what is wrong, decide what to do with it, and write for both the next technician and the user.',
    description: 'An independent Prove It on a ticket you have not seen in practice, with no coach, hints or feedback before you submit. Your instructor reviews it.',
    skills: ['Triage', 'Customer Communication', 'Documentation'], portalEntry: '#/program/it-support/module/3' }),
  itsLab({ key: 'lab-its-12-capstone', module: 'its-12', title: 'IT Support Capstone', difficulty: 'Advanced', minutes: 210, isCapstone: true,
    parentAllocations: [allocation('ITHD-101.9', 210)], objective: 'Rank a queue of seven tickets, plus up to three that arrive during the shift, work each one on a support shift, link new tickets to the right parent, then write a KB article and an after-action review.',
    description: 'One independent support shift in the IT Service Desk simulator, with no coach, hints or feedback before you submit: seven tickets, plus up to three that arrive during the shift, covering the work of the Help Desk, a KB article and an after-action review. Your instructor reviews it.',
    skills: ['Full Ticket Lifecycle', 'Prioritization', 'Resolve/Escalate Judgment', 'Knowledge Base Documentation'], portalEntry: '#/program/it-support/module/12' }),

  /* AI & Machine Learning lab catalogue, from docs/other-tracks/AI_ML_ENGINEERING_CURRICULUM.md
   * (2026-09-10). Labs run in the student's own real Python environment (no
   * in-portal execution sandbox exists), so each module bundles its
   * curriculum hands-on labs into one guided, checklist-and-reflection
   * portal entry rather than a simEntry console. */
  labRecord({ key: 'lab-aim-01-cli-utility', module: 'aim-01', title: 'Command-Line Data Utility & Debugging Drill', difficulty: 'Foundational', minutes: 150,
    objective: 'Build a CSV-filtering CLI tool with error handling, then diagnose and fix three seeded bugs from their tracebacks.',
    description: 'Scaffold a venv, write a CSV-filtering utility with exception handling and a --summary flag, then reproduce and fix an off-by-one loop, a mutable default argument, and an unhandled KeyError.',
    skills: ['Python', 'CLI Tooling', 'Debugging'], portalEntry: '#/program/ai-ml/module/1' }),
  labRecord({ key: 'lab-aim-02-numpy-bayes', module: 'aim-02', title: 'Vectorized Statistics & Bayes\' Theorem', difficulty: 'Foundational', minutes: 180,
    objective: 'Compute descriptive statistics with vectorized NumPy, then apply Bayes\' theorem to a spam-classifier scenario and explain the base rate fallacy.',
    description: 'Compute mean, median, standard deviation, and IQR outlier bounds on a NumPy array without loops, then work a spam-classifier Bayes\' theorem problem by hand and in code.',
    skills: ['NumPy', 'Probability', 'Statistics'], portalEntry: '#/program/ai-ml/module/2' }),
  labRecord({ key: 'lab-aim-03-data-pipeline', module: 'aim-03', title: 'Multi-Source Data Pull & Clean-and-Document Pipeline', difficulty: 'Foundational', minutes: 180,
    objective: 'Pull and merge data from a REST API and a local CSV, then clean a messy dataset with documented, justified transformations and a leak-free train/test split.',
    description: 'Merge an API pull with a local CSV and validate the join, then write a pandas cleaning script with a justification comment per transformation and confirm no row leaks across the train/test split.',
    skills: ['pandas', 'REST APIs', 'Data Cleaning', 'CRISP-DM'], portalEntry: '#/program/ai-ml/module/3' }),
  labRecord({ key: 'lab-aim-04-eda-brief', module: 'aim-04', title: 'Full Dataset Profile & Stakeholder EDA Brief', difficulty: 'Foundational', minutes: 150,
    objective: 'Profile a cleaned dataset with univariate and correlation visualizations, flag multicollinearity risk, and write a non-technical EDA summary.',
    description: 'Produce histograms, bar charts, and a correlation heatmap; flag pairs above 0.85 correlation; then write a one-page, chart-backed EDA brief for a non-technical stakeholder.',
    skills: ['EDA', 'matplotlib', 'seaborn', 'Stakeholder Communication'], portalEntry: '#/program/ai-ml/module/4' }),
  labRecord({ key: 'lab-aim-05-supervised-models', module: 'aim-05', title: 'Regression, Classification & Ensembles', difficulty: 'Intermediate', minutes: 240,
    objective: 'Train and interpret a linear regression, a logistic regression and decision tree, and a random forest, comparing each against a baseline.',
    description: 'Train a linear regression against a mean-prediction baseline, compare logistic regression and decision tree threshold behavior, and compare a random forest against a single tree across different splits.',
    skills: ['scikit-learn', 'Regression', 'Classification', 'Ensemble Methods'], portalEntry: '#/program/ai-ml/module/5' }),
  labRecord({ key: 'lab-aim-06-clustering-features', module: 'aim-06', title: 'Customer Segmentation & Feature Engineering Pipeline', difficulty: 'Intermediate', minutes: 180,
    objective: 'Segment customers with k-means using the elbow method and silhouette score, then build a reusable scikit-learn preprocessing-and-modeling pipeline.',
    description: 'Standardize features, choose k for k-means, and profile each cluster in plain language; then build a Pipeline that scales, one-hot encodes, and adds an interaction feature, comparing performance with and without it.',
    skills: ['Clustering', 'PCA', 'Feature Engineering', 'scikit-learn Pipelines'], portalEntry: '#/program/ai-ml/module/6' }),
  labRecord({ key: 'lab-aim-07-eval-tuning', module: 'aim-07', title: 'Metric Selection on Imbalanced Data & Cross-Validated Tuning', difficulty: 'Intermediate', minutes: 180,
    objective: 'Show why accuracy misleads on imbalanced data using precision/recall/F1/AUC, then tune hyperparameters with cross-validation without leaking the test set.',
    description: 'Report precision, recall, F1, and AUC on a 5%-positive-class dataset instead of accuracy alone, then run 5-fold cross-validated grid search and confirm the held-out test set is touched only once.',
    skills: ['Model Evaluation', 'Cross-Validation', 'Hyperparameter Tuning'], portalEntry: '#/program/ai-ml/module/7' }),
  labRecord({ key: 'lab-aim-08-neural-network', module: 'aim-08', title: 'Neural Network From Scratch, Framework Training Loop & Overfitting', difficulty: 'Advanced', minutes: 240,
    objective: 'Implement forward propagation and backpropagation by hand in NumPy, rebuild the network in PyTorch, then diagnose and fix overfitting.',
    description: 'Hand-implement a 2-layer network\'s forward pass and backprop, retrain the same architecture in PyTorch tracking train/validation loss, then apply dropout or early stopping to correct a diverging validation curve.',
    skills: ['Neural Networks', 'PyTorch', 'Backpropagation', 'Regularization'], portalEntry: '#/program/ai-ml/module/8' }),
  labRecord({ key: 'lab-aim-09-applied-ai', module: 'aim-09', title: 'Transfer Learning & Applied LLM Mini-Project', difficulty: 'Advanced', minutes: 180,
    objective: 'Fine-tune a pretrained CNN on a small image dataset, then build an LLM-powered feature and document one adversarial failure mode and its mitigation.',
    description: 'Fine-tune the final layers of a frozen pretrained CNN and compare against training from scratch; then build a small LLM classification or QA feature, probe it adversarially, and document the failure observed.',
    skills: ['CNNs', 'Transfer Learning', 'Hugging Face', 'Generative AI Risk'], portalEntry: '#/program/ai-ml/module/9' }),
  labRecord({ key: 'lab-aim-10-mlops', module: 'aim-10', title: 'Track, Package, Serve & Monitor for Drift', difficulty: 'Advanced', minutes: 180,
    objective: 'Track experiment runs, serve the best model behind a REST API, then build a drift-monitoring script and a rollback plan.',
    description: 'Log parameters, metrics, and artifacts for at least three runs and wrap the best model in a REST endpoint; then build a monitoring script that flags out-of-distribution inputs and write a rollback plan.',
    skills: ['MLOps', 'MLflow', 'Model Monitoring', 'CI/CD for ML'], portalEntry: '#/program/ai-ml/module/10' }),
  labRecord({ key: 'lab-aim-11-responsible-ai', module: 'aim-11', title: 'Explain, Document, and Present', difficulty: 'Intermediate', minutes: 120,
    objective: 'Apply a local interpretability technique, audit for a bias source, write a model card, and deliver a plain-language stakeholder summary.',
    description: 'Explain one prediction with a local interpretability technique, audit training data for a plausible bias source, write a one-page model card, and deliver a 5-minute non-technical results summary.',
    skills: ['Model Interpretability', 'Bias Auditing', 'Model Documentation'], portalEntry: '#/program/ai-ml/module/11' }),
  labRecord({ key: 'lab-aim-12-capstone', module: 'aim-12', title: 'AI & Machine Learning Capstone', difficulty: 'Advanced', minutes: 660, isCapstone: true,
    objective: 'Scope, build, evaluate, deploy, and document a complete ML project end to end and present it to a mixed technical/non-technical audience.',
    description: 'An eight-stage integrated project spanning business understanding, data acquisition and cleaning, EDA, feature engineering, modeling, evaluation and selection, a deployment and monitoring plan, and a responsible-AI review and presentation.',
    skills: ['End-to-End ML Project Delivery', 'CRISP-DM', 'Model Deployment', 'Portfolio Development'], portalEntry: '#/program/ai-ml/module/12' }),
];

/* ---------------------------------------------------------------------------
 * QUIZ BANK ENGINE — randomized question selection for quizzes
 *
 * Data shape: each concept bank is an array of 3-5 questions, each question
 * has options, correctId, and feedback. Selection function picks one question
 * per concept on first attempt; on retry, prefers a different question.
 * Answer options may be shuffled, with a tracking index for scoring.
 * ------------------------------------------------------------------------ */

/**
 * Shuffle an array using Fisher-Yates. Returns [shuffledArray, originalIndices].
 * originalIndices[shuffledIndex] = original index in the input array.
 */
function shuffleArray(arr) {
  const indices = arr.map((_, i) => i);
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  return { shuffled, indices };
}

/**
 * Select one question per concept from a quiz bank.
 * @param {Object[]} bank - Array of concept banks: [{ conceptId, questions: [{id, prompt, options, correctId, ...}] }]
 * @param {Object} options - Selection options
 * @param {string[]} options.previousQuestionIds - Question IDs from the previous attempt (for retry detection)
 * @param {boolean} options.shuffleOptions - Whether to shuffle answer options
 * @returns {Object} { selectedQuestions: [{conceptId, question, shuffledOptions, correctIndex}], questionsByAnswer: {}}
 */
function selectQuizQuestions(bank, options = {}) {
  const { previousQuestionIds = [], shuffleOptions = true } = options;
  const selectedQuestions = [];
  const questionsByAnswer = {}; // track selected questions by id for replay

  for (const conceptBank of bank) {
    if (!conceptBank.questions || conceptBank.questions.length === 0) continue;

    let selectedQuestion = null;

    // On retry, prefer a question not in previousQuestionIds
    const untriedQuestions = conceptBank.questions.filter(
      (q) => !previousQuestionIds.includes(q.id)
    );
    if (untriedQuestions.length > 0) {
      selectedQuestion = untriedQuestions[Math.floor(Math.random() * untriedQuestions.length)];
    } else {
      // Fall back to any question if all have been tried
      selectedQuestion = conceptBank.questions[Math.floor(Math.random() * conceptBank.questions.length)];
    }

    if (!selectedQuestion) continue;

    let shuffledOptions = selectedQuestion.options;
    let correctIndex = selectedQuestion.options.findIndex((opt) => opt.id === selectedQuestion.correctId);

    // Optionally shuffle the answer options
    if (shuffleOptions) {
      const shuffleResult = shuffleArray(selectedQuestion.options);
      shuffledOptions = shuffleResult.shuffled;
      // Find the new index of the correct answer after shuffling
      const originalCorrectIndex = selectedQuestion.options.findIndex((opt) => opt.id === selectedQuestion.correctId);
      correctIndex = shuffleResult.indices.indexOf(originalCorrectIndex);
    }

    selectedQuestions.push({
      conceptId: conceptBank.conceptId,
      conceptTitle: conceptBank.conceptTitle,
      question: selectedQuestion,
      shuffledOptions,
      correctIndex,
    });

    questionsByAnswer[selectedQuestion.id] = selectedQuestion;
  }

  return { selectedQuestions, questionsByAnswer };
}

/**
 * Score a quiz attempt.
 * @param {Object} selectedQuestions - From selectQuizQuestions() result
 * @param {Object} questionsByAnswer - From selectQuizQuestions() result
 * @param {Object} answers - { questionId: selectedOptionId }
 * @returns {Object} { score, breakdown, feedback }
 */
function scoreQuizAttempt(selectedQuestions, questionsByAnswer, answers) {
  let correct = 0;
  const feedback = [];

  for (const selected of selectedQuestions) {
    const question = selected.question;
    const userAnswerId = answers[question.id];
    const isCorrect = userAnswerId === question.correctId;

    if (isCorrect) {
      correct += 1;
      feedback.push({
        questionId: question.id,
        correct: true,
        message: question.feedbackCorrect,
      });
    } else {
      feedback.push({
        questionId: question.id,
        correct: false,
        message: question.feedbackIncorrect,
      });
    }
  }

  const totalQuestions = selectedQuestions.length;
  const score = totalQuestions > 0 ? Math.round((correct / totalQuestions) * 100) : 0;

  return {
    score,
    correct,
    total: totalQuestions,
    feedback,
  };
}
