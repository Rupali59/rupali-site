// Content source of truth: Rupali59/README.md (profile README). Every claim here
// restates a claim there; do not add anything that is not in that README.

export interface Link {
  label: string;
  href: string;
}

export interface Header {
  name: string;
  role: string;
  location: string;
  email: string;
  links: Link[];
}

export interface Summary {
  paragraphs: string[];
}

export interface Snapshot {
  now: string;
  before: string;
  focus: string;
}

export interface Bullet {
  text: string;
  /** Text inside `text` that is rendered as bold. */
  strong?: string[];
}

export interface SelectedWork {
  title: string;
  url?: string;
  tagline: string;
  intro?: string;
  bullets: Bullet[];
  meta: string[];
}

export interface Principle {
  lead: string;
  body: string;
}

export interface ExperienceBullet {
  label: string;
  href?: string;
  text: string;
}

export interface Role {
  company: string;
  title: string;
  dates: string;
  place: string;
  note?: string;
  intro?: string;
  bullets: ExperienceBullet[];
}

export interface EarlierProject {
  name: string;
  href?: string;
  text: string;
  stack: string;
}

export interface SkillGroup {
  group: string;
  items: string;
}

export interface Degree {
  degree: string;
  institution: string;
  grade: string;
  years: string;
}

export interface Certifications {
  ai: { lead: string; anthropic: string; google: string };
  awards: string[];
  earlier: string;
}

export interface Profile {
  header: Header;
  summary: Summary;
  snapshot: Snapshot;
  selectedWorkHeading: string;
  selectedWork: SelectedWork[];
  currentlyCompleting: string;
  alsoBuilt: string;
  clientNote: string;
  howIWork: Principle[];
  experience: Role[];
  earlierRolesSummary: string;
  earlierRoles: Role[];
  earlierProjects: EarlierProject[];
  skills: SkillGroup[];
  education: Degree[];
  certifications: Certifications;
  footer: string;
}

export const profile: Profile = {
  header: {
    name: 'Rupali Bhatnagar',
    role: 'Senior Software Engineer · AI-assisted engineering',
    location: 'India · open to relocation',
    email: 'rupalibhatnagar0509@gmail.com',
    links: [
      { label: 'Résumé (PDF)', href: '/Rupali_Bhatnagar_Resume.pdf' },
      { label: 'GitHub', href: 'https://github.com/Rupali59' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rupali-bhatnagar-b4864957/' },
      { label: 'Credly', href: 'https://www.credly.com/users/rupali-bhatnagar-59' },
    ],
  },
  summary: {
    paragraphs: [
      'Nine-plus years building high-scale backend and platform systems, six of them at ServiceNow across Security Operations and Vulnerability Response, shipping engines that route 1M+ vulnerable items a day and dashboards used by 50+ enterprise security teams.',
      "Since June 2025 I've been an independent software consultant, working with AI agents in the loop: Claude Code plugins, hooks and skills, MCP, schema-constrained LLM output and eval fixtures drawn from real failures — built so that tools propose and explain, and a person decides.",
    ],
  },
  snapshot: {
    now: 'Independent Software Consultant · platform and AI-tooling engineering',
    before: 'ServiceNow · Security Operations & Vulnerability Response · 2019–2025',
    focus: 'Developer tooling · distributed systems · keeping large codebases honest',
  },
  selectedWorkHeading: 'Selected work · 2025 – present',
  selectedWork: [
    {
      title: 'propagate',
      url: 'https://github.com/Rupali59/propagate',
      tagline: 'Claude Code plugin & CLI',
      intro:
        'Open-source tool that keeps files which must agree across many repositories from silently drifting.',
      bullets: [
        {
          text: '770+ declared file couplings (1,380 file pairs once globs expand), with drift derived from file content on demand rather than from a stored baseline.',
          strong: ['770+ declared file couplings'],
        },
        {
          text: 'Pre-tool hooks put the matching known hazard in front of an agent before it runs a risky command.',
          strong: ['Pre-tool hooks'],
        },
        {
          text: 'Never edits a downstream file — it finds and explains, a person approves, and the decision lands in an append-only ledger.',
          strong: ['Never edits a downstream file'],
        },
        {
          text: 'Every detector ships a selftest proving it can fire, because a check that cannot fail reports success.',
        },
      ],
      meta: ['v0.20.0, released continuously', '~400 test files', 'Node', 'ESM', 'Claude Code plugin API'],
    },
    {
      title: 'Manuscript',
      tagline: 'Claude-assisted editorial plugin for Obsidian',
      bullets: [
        {
          text: 'Findings tracked in a Postgres review ledger; the author decides each one.',
          strong: ['Postgres review ledger'],
        },
        {
          text: 'The agent side ships as a Claude Code plugin with a hook and a skill, so every request carries a stable, versioned instruction set.',
          strong: ['Claude Code plugin with a hook and a skill'],
        },
      ],
      meta: ['1.0.4 released (private)', '220+ test files', 'second contributor onboarding', 'TypeScript', 'Postgres'],
    },
    {
      title: 'Legacy desktop software revival',
      tagline: '',
      intro: 'A discontinued astrology product whose vendor is unreachable, brought back and rebuilt.',
      bullets: [
        {
          text: 'Replaced its dead Flash dependency with a stub control; built an installer verified end to end on clean Windows 11 ARM.',
        },
        {
          text: 'Decoded its proprietary chart format (350/350 round-trip) and migrated its database to SQLite.',
          strong: ['350/350 round-trip'],
        },
        {
          text: "Re-implemented the calculation engine in C#, validated against the original's output — now the spec for a Flutter rebuild for iOS, Android, macOS and Windows.",
        },
      ],
      meta: ['C#', 'Windows', 'SQLite', 'Flutter'],
    },
    {
      title: 'Motherboard',
      tagline: 'multi-tenant API gateway',
      bullets: [
        {
          text: '21 Go modules; client services register as plugins and publish their own routes.',
          strong: ['21 Go modules'],
        },
        {
          text: 'Tenant → authentication → RBAC path working end to end behind a fail-closed entitlement gate, with scoped per-request tokens.',
          strong: ['fail-closed entitlement gate'],
        },
        { text: 'Notification hub live on Telegram.' },
      ],
      meta: ['Go 1.25', 'Docker'],
    },
    {
      title: 'Workflow engine cutover',
      tagline: '',
      intro: 'For a service-business CRM with a database-driven, runtime-editable RBAC/ACL engine.',
      bullets: [
        {
          text: 'Six-phase cutover that deleted the legacy passes only after freezing their outcomes as a golden test — surfacing five defects that existed only because the new graph had never executed.',
          strong: ['golden test'],
        },
        {
          text: 'Test suite cut from 104s to 28s: one shared mongod instead of 89, then per-suite index scoping.',
          strong: ['104s to 28s'],
        },
      ],
      meta: ['Express', 'BullMQ', 'Redis', 'MongoDB', 'Next.js'],
    },
    {
      title: 'LLM classification pipeline',
      tagline: '',
      bullets: [
        {
          text: 'Gemini under enforced response schemas at temperature: 0; determinism rests on cache-on-first-write rather than on the model.',
        },
        {
          text: 'Keyword-classifier fallback, so a provider outage degrades quality instead of stopping ingestion.',
        },
        {
          text: 'Model-proposed sources are existence-checked against the live API; an inconclusive check is flagged, never guessed.',
          strong: ['existence-checked against the live API'],
        },
      ],
      meta: ['TypeScript', 'Gemini', 'MongoDB'],
    },
    {
      title: 'Trading research',
      tagline: '',
      intro:
        "Contributed the research layer — edge estimators and a hypothesis framework — and a design-drift ratchet with canaries to a team's algorithmic trading system.",
      bullets: [],
      meta: ['Python', 'Next.js'],
    },
  ],
  currentlyCompleting:
    "Manuscript's next release · the cross-platform Flutter suite (design approved) · Motherboard platform v1 · a release gate for propagate.",
  alsoBuilt:
    'four production portfolio sites (Next.js, Playwright, WCAG 2.2 AA gates; a video codec ladder from 9.9 MB to 2.3 MB) · a Shopify storefront with an embedded Remix admin · a FastAPI astronomical-calculation service (965 tests) · a classical-text ingestion pipeline publishing Sanskrit-texts · a job-radar Claude Cowork skill · the public rtistic site · recovery of 154 unreachable git commits from a live repository.',
  clientNote:
    'Client work is described by what was built rather than by client name. Those repositories are private.',
  howIWork: [
    {
      lead: 'Deterministic where it can be, model where it must be.',
      body: 'Schemas, caches and fallbacks carry the reliability; the model gets only the part that genuinely needs judgement.',
    },
    {
      lead: 'Hallucinations treated as invisible absences.',
      body: 'A made-up source reads as coverage, so every model-proposed source is checked against the real API before it is accepted.',
    },
    {
      lead: 'Checks that prove they can fail.',
      body: 'Detectors and guardrails ship a selftest against a known-positive, and negative cases they must not match.',
    },
    {
      lead: 'Human-in-the-loop by construction.',
      body: 'Agents propose; a person disposes. "Found nothing" and "looked at nothing" are different outputs, because only one of them is a pass.',
    },
  ],
  experience: [
    {
      company: 'Independent',
      title: 'Software Consultant',
      dates: 'Jun 2025 – present',
      place: 'Remote',
      intro:
        'Platform and AI-tooling engineering for small businesses; building open-source developer tools alongside client work. See Selected work.',
      bullets: [],
    },
    {
      company: 'ServiceNow',
      title: 'Senior Software Engineer',
      dates: 'Mar 2022 – May 2025',
      place: 'Security Operations & Vulnerability Response · Remote',
      bullets: [
        {
          label: 'Dynamic Approval Rule Engine',
          href: 'https://www.servicenow.com/docs/r/washingtondc/servicenow-platform/approvals/c_ApprovalEngines.html',
          text: 'multi-level approval workflow for vulnerability deferment and exception requests, built on Flow Designer to stay configurable across differing enterprise policies. 40% faster approvals.',
        },
        {
          label: 'Background Job Processing Framework',
          href: 'https://www.servicenow.com/docs/r/security-management/vulnerability-response/vr-background-framework.html',
          text: 'multithreaded framework for long-running work that previously strained system resources, with job status tracking, cancellation and ETA visibility. Up to 60% performance gain, 1M+ tasks/month.',
        },
        {
          label: 'Penetration Testing Request Catalog & Workflow Automation',
          href: 'https://www.servicenow.com/docs/r/security-management/application-vulnerability-response/pen-test-config-v16-1.html',
          text: 'catalog and automated workflows for pen-test requests across 50+ subsystems, cutting manual intervention by 30%.',
        },
        {
          label: 'Real-Time Data Aggregation Engine',
          text: 'near real-time multi-dimensional analytics, processing 100K+ records per 8-hour cycle to power internal dashboards.',
        },
      ],
    },
    {
      company: 'ServiceNow',
      title: 'Software Engineer',
      dates: 'Apr 2019 – Mar 2022',
      place: 'Security Operations & Vulnerability Response · Hybrid',
      bullets: [
        {
          label: 'Assignment Rule Engine',
          href: 'https://www.servicenow.com/docs/r/security-management/configuration-compliance/cc-assignment-rules.html',
          text: 'cache-optimised engine prioritising infrastructure vulnerabilities and policy violations and routing them to the right remediation groups. Runs daily over 1M+ vulnerable items.',
        },
        {
          label: 'ML-Based Assignment Recommendations',
          href: 'https://www.servicenow.com/docs/r/security-management/vulnerability-response/ml_view_assignment_recommendations.html',
          text: 'classification-based recommendations with feature engineering and a user-facing review interface. +20% task allocation accuracy.',
        },
        {
          label: 'CISO & Vulnerability Dashboards',
          href: 'https://www.servicenow.com/docs/r/security-management/vulnerability-response/vulnerability-mgmnt-CISO-dashboard.html',
          text: 'led design and development of the executive CISO dashboard and its supporting dashboards, defining the metrics and the data pipeline behind them. Adopted by 50+ organisations.',
        },
        {
          label: 'Vulnerability Source Integrations',
          href: 'https://www.servicenow.com/docs/r/security-management/vulnerability-response/vulnerability-response-common-content-pack.html',
          text: 'Veracode, Qualys, Tenable and Microsoft TVM, standardising 500K+ vulnerability records/day into a common model for downstream remediation.',
        },
        {
          label: 'POA&M generator',
          text: 'auto-generated Plans of Action & Milestones (required under NIST SP 800-53 and FedRAMP) from vulnerability findings. Built at an internal hackathon and adopted by the Now on Now support team, who ran it against ServiceNow\'s own instance.',
        },
        {
          label: 'Hackathon projects',
          text: 'Diagnostic Framework (40% less debugging time) · Predictive Intelligence clustering and time-to-remediate regression · high-volume data generator (100M+ records across 20–30 tables, adopted by the performance team).',
        },
      ],
    },
  ],
  earlierRolesSummary: 'Earlier roles — Darwinbox · NowFloats · Finomena · Babajob (2016–2019)',
  earlierRoles: [
    {
      company: 'Darwinbox',
      title: 'Software Developer',
      dates: 'Aug 2018 – Mar 2019',
      place: 'Hyderabad',
      bullets: [
        {
          label: '',
          text: 'Audit-trail microservice capturing every client data modification — PHP/Yii tailing MongoDB oplogs and publishing to AWS SQS for downstream processing.',
        },
        {
          label: '',
          text: 'Oplog diff processor in Node.js resolving changes across strings, arrays and nested documents into human-readable audit entries.',
        },
      ],
    },
    {
      company: 'NowFloats',
      title: 'Software Engineer',
      dates: 'Jun 2017 – Jul 2018',
      place: 'Hyderabad',
      bullets: [
        {
          label: '',
          text: "Boost merchant portal's customer-relationship surface — enquiries, call logs and call tracking — serving 50,000+ merchant websites (C#, JavaScript, Knockout.js).",
        },
        {
          label: 'Appointment-scheduling system',
          text: 'across merchant sites — per-staff availability, slot modelling, booking — in Node.js and C#, generic across clinic, salon, restaurant and hotel verticals.',
        },
        {
          label: 'SPIDER',
          text: 'sales-prediction model — per-representative revenue forecasting at 84% accuracy; won the internal hackathon.',
        },
        {
          label: '',
          text: 'Facebook Graph API integration for merchant product sharing; order management dashboard (AngularJS, C#).',
        },
      ],
    },
    {
      company: 'Finomena',
      title: 'Software Developer',
      dates: 'Feb 2017 – May 2017',
      place: 'Bengaluru',
      note: 'company wound down 2017',
      bullets: [
        {
          label: '',
          text: 'Loan management, mandate and collections dashboards for a small-ticket lending platform in PHP/Laravel, at 8,000+ loan applications/month.',
        },
        {
          label: 'Message categorisation service',
          text: 'turning SMS content into structured credit signal, for a lender scoring borrowers with no credit history.',
        },
      ],
    },
    {
      company: 'Babajob',
      title: 'Software Engineer',
      dates: 'May 2016 – Jan 2017',
      place: 'Bengaluru',
      note: 'acquired by Quikr, Jun 2017',
      bullets: [
        {
          label: 'TelephonySystem',
          text: "the Go service behind the missed-call job channel: a first call created the jobseeker's profile and later calls enriched it. 10,000+ inbound calls and 20,000+ outbound SMS per day on RabbitMQ, Redis and MongoDB.",
        },
        {
          label: 'Automated matching pipeline',
          text: 'each call published the profile for matching against open roles through Elasticsearch, with the shortlist sent by SMS.',
        },
        {
          label: '',
          text: 'Search subsystem in Java over Elasticsearch, with dynamic query generation via Mustache templates.',
        },
      ],
    },
  ],
  earlierProjects: [
    {
      name: 'HIMK',
      href: 'https://github.com/Rupali59/himk-implementation',
      text: 'human activity recognition with an HMM-based Intermediate Matching Kernel. M.Tech thesis, re-implemented in 2026 as a containerised Python pipeline',
      stack: 'Python · scikit-learn · hmmlearn · OpenCV · Docker',
    },
    {
      name: 'MIS',
      href: 'https://github.com/Rupali59/MIS',
      text: 'institute management platform for students, faculty and administration',
      stack: 'Next.js · MongoDB',
    },
    {
      name: 'Parking Lot',
      href: 'https://github.com/Rupali59/parking_lot',
      text: 'system-design allocation problem',
      stack: 'Go',
    },
    {
      name: 'WorkTracker',
      href: 'https://rupali59.github.io/WorkTracker/',
      text: 'personal work dashboard and digital garden',
      stack: 'TypeScript',
    },
    {
      name: 'Voice Transcriber',
      text: 'dockerised real-time speech-to-text (private)',
      stack: 'Python · Docker',
    },
  ],
  skills: [
    {
      group: 'AI & agent tooling',
      items:
        'Claude Code plugins, hooks and skills · MCP · schema-constrained LLM output · eval harnesses and fixture-based regression suites · graceful degradation · human-in-the-loop design',
    },
    { group: 'Languages', items: 'Go · TypeScript · JavaScript · Python · C# · Java · PHP · C++' },
    { group: 'Web', items: 'Next.js · React · Node.js · Express · FastAPI · Remix · Laravel · Tailwind' },
    {
      group: 'Data & messaging',
      items: 'PostgreSQL · MongoDB · MySQL · Redis · Elasticsearch · RabbitMQ · BullMQ · AWS SQS',
    },
    { group: 'Cloud & tooling', items: 'AWS · Vercel · Fly.io · Docker · GitHub Actions · Linux' },
    { group: 'ML', items: 'scikit-learn · hmmlearn · OpenCV · ServiceNow Predictive Intelligence' },
    { group: 'Platforms', items: 'ServiceNow SecOps · Vulnerability Response · Flow Designer · Shopify' },
  ],
  education: [
    {
      degree: 'M.Tech, Computer Science & Engineering — Pattern Recognition & Machine Learning',
      institution: 'NIT Goa',
      grade: '8.42 CGPA',
      years: '2014–2016',
    },
    {
      degree: 'B.E., Computer Science & Engineering · Honours',
      institution: 'LNCT Bhopal (RGPV)',
      grade: '8.58 CGPA',
      years: '2010–2014',
    },
  ],
  certifications: {
    ai: {
      lead: 'AI, 2026',
      anthropic: '5 certifications across Claude, Claude Code and Claude Cowork.',
      google:
        'Gemini Enterprise Agent Ready · Create Your First Gemini Enterprise Application · Google Cloud Innovator · Developer Program Premium Tier · AI Fundamentals.',
    },
    awards: [
      'Geektrust GOLD — 95.8 on the Metro Card backend challenge; Readability and Maintainability assessed at ADVANCED.',
      'Winner, NowFloats hackathon — the SPIDER sales-prediction module · 2018',
      "Chancellor's Scholarship — top 10 students statewide, RGPV Bhopal · 2012 and 2013",
      'Silver Medal, Persistent Systems Programming Contest · 2013',
      'Teaching Assistant and Vice President, CSE Department — NIT Goa · 2014–2016',
    ],
    earlier:
      'WhatsApp API Expert, Wati (2024) · Ultimate JavaScript: Fundamentals, Code With Mosh (2025) · Neural Networks & Deep Learning, Coursera (2020) · JavaScript Algorithms & Data Structures, freeCodeCamp (2020) · Git Essential Training, LinkedIn Learning (2020)',
  },
  footer: 'Open to senior software engineering roles with an AI focus',
};
