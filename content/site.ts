// Copy is verbatim from docs/design/*.dc.html. Do not edit wording here without updating the design.

export const site = {
  name: "Richard Odhiambo",
  /** Shown in the favicon; the header logo is now the photo (Richard, 2026-11-30). */
  initials: "RO",
  role: "AI Engineer",
  title: "Richard Odhiambo, AI Engineer",
  email: "richardodhiambo1099@gmail.com",
  linkedin: "https://linkedin.com/in/richard-odhiambo",
  locality: "Nairobi",
  country: "Kenya",
  /** Production origin, used for canonical URLs, sitemap and OG tags */
  url: "https://odhiamboctrl.github.io/Richard_Odhiambo",
};

export const nav = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#case-studies", label: "Case studies" },
  { href: "#projects", label: "Projects" },
  { href: "#values", label: "Values" },
];
export const navCta = { href: "#contact", label: "Get in touch" };

export const hero = {
  eyebrow: "AI Engineer, Nairobi",
  title: "I build AI agents that regulated businesses can trust.",
  lead: "Agentic AI workflows, RAG pipelines, MCP integrations and evals, built for financial services, where every figure has to trace back to its source.",
  primaryCta: { href: "#contact", label: "Get in touch" },
  secondaryCta: { href: "#case-studies", label: "View case studies" },
  facts: [
    { term: "Experience", value: "3+ years in ML and AI" },
    { term: "Certified", value: "Claude Architect, ISO/IEC 42001" },
  ],
  /** Code rain columns (unique lines; components repeat them for a seamless loop) */
  codeColumns: [
    [
      "const run = await agent.plan(task)",
      "tools: [crm.query, drive.search]",
      "eval.trace(figure, source)  // pass",
      "await gate.approve(write)",
      'mcp.connect("jira", { mode: "read" })',
      "score = rules.apply(evidence)",
      "assert figures.every(hasSource)",
      'stream.on("tool_result", log)',
      "const plan = await claude.messages.create(...)",
      "for (const step of plan.steps) {",
      "  result = await tools[step.name](step.args)",
      "}",
    ],
    [
      "seeded = inject_defects(fixtures, n=12)",
      "caught = skill.run(seeded).flags",
      "recall = len(caught) / len(seeded)",
      "if not traced(figure): mark_unknown()",
      "draft = stage_write(record, changes)",
      "await human.review(draft)",
      "model = tf.keras.Sequential([...])",
      "risk = model.predict(features)",
      "SELECT period, SUM(vat) FROM returns",
      "GROUP BY taxpayer_id",
    ],
    [
      '{ "type": "tool_use", "name": "query" }',
      '{ "type": "tool_result", "ok": true }',
      "context.add(session_notes)",
      "citations.require(every_claim)",
      "output.workbook(findings)",
      "output.deck(readout)",
      "retry(backoff=2.0, max=3)",
      'log.span("eval", passed=True)',
    ],
  ],
};

export const consoleCopy = {
  title: "agent run",
  tablistLabel: "Choose an agent",
  running: "Running",
  complete: "Complete",
  footer: "Simplified trace of an agent I built. No client data.",
  replay: "Replay run",
};

export const about = {
  portraitPlaceholder: "[Portrait photo of Richard]",
  portraitAlt: "Portrait of Richard Odhiambo",
  caption: "Hi, that’s me.",
  eyebrow: "About me",
  title: "From fraud models to agents people can audit",
  paragraphs: [
    "I’m an AI and machine learning engineer with more than three years building data, machine learning and AI automation solutions, now focused on agentic AI and AI governance. Today I design and build AI workflows, retrieval-augmented generation (RAG) pipelines, Model Context Protocol (MCP) integrations and the evals that decide when they ship, for a consultancy serving financial services.",
    "I take each build through the full lifecycle: turning business requirements into architecture and automation logic, prototyping, automated test suites and evals, live end-to-end runs, deployment and refinement on user feedback. Where a process spans several tools, I automate it end to end with RAG pipelines and workflow platforms such as n8n and Zapier.",
    "Before LLMs, I designed and trained TensorFlow and PyTorch models for VAT fraud detection, taxpayer behaviour analysis and compliance risk scoring on national tax datasets at the Kenya Revenue Authority, and delivered the real-time monitoring dashboards compliance teams relied on. Before that, I built data pipelines and statistical models for health research, from malaria surveillance to programme monitoring and evaluation.",
    "The part I like most is the gap between a working demo and something a regulated business will rely on: seeded-defect evals, approval gates before any write, and outputs where every number cites its source.",
  ],
  /** `tint: "green"` chips use white-green, `"cool"` chips use white-purple */
  chips: [
    { label: "Claude", tint: "green" },
    { label: "Claude Code", tint: "green" },
    { label: "Model Context Protocol", tint: "green" },
    { label: "LLM evals", tint: "green" },
    { label: "Multi-agent orchestration", tint: "green" },
    // Added at Richard's request (2026-11-30), not in the original design:
    { label: "RAG pipelines", tint: "green" },
    { label: "AI workflow automation", tint: "green" },
    { label: "AI governance", tint: "green" },
    { label: "Python", tint: "cool" },
    { label: "SQL", tint: "cool" },
    { label: "TensorFlow", tint: "cool" },
    { label: "PyTorch", tint: "cool" },
    { label: "n8n", tint: "cool" },
    { label: "Zapier", tint: "cool" },
  ] as const,
};

export const experienceCopy = {
  eyebrow: "Experience",
  title: "Research to data to machine learning to AI engineering",
  lead: "Pick a role to see what I did there, the numbers behind it and the tools I used.",
  arcLabel: "Career arc",
  rolesLabel: "Roles",
  didHeading: "What I did",
  toolsHeading: "Tools",
  certificationsHeading: "Certifications",
  coursesHeading: "Courses",
  educationHeading: "Education and volunteering",
};

export const casesCopy = {
  eyebrow: "Case studies",
  title: "Selected work",
  lead: "The summary is the short version. Open one for the problem, the constraints and what I actually did, or read the full page. Client details are left out.",
  open: "Read the summary",
  close: "Show less",
  full: "Open the full case study",
  problem: "Problem",
  constraints: "Constraints",
  did: "What I did",
  outcome: "Outcome",
  lesson: "What I took from it",
};

export const systemsCopy = {
  eyebrow: "Integrations",
  title: "The systems my agents work in",
  lead: "I build and test MCP integrations so agents work from live enterprise data, not pasted context. Pick a system to see what the agents do there and what they’re allowed to change.",
  agentName: "Claude agent",
  agentDesc: "Tool use, scripted rules, approval gates and evals",
  allowed: "Allowed: ",
};

export const projectsCopy = {
  eyebrow: "More projects",
  title: "Agents, pipelines and models",
  prev: "Previous project",
  next: "Next project",
  problem: "The problem",
  dotsLabel: "Choose a project",
};

export const values = {
  eyebrow: "Values",
  title: "How I build every agent",
  items: [
    {
      icon: "check",
      title: "Evals decide when it ships",
      body: "Seeded-defect evals, backtests and crosswalks against real project files before a workflow reaches anyone.",
    },
    {
      icon: "shield",
      title: "A person approves every write",
      body: "Agents stage changes. Nothing reaches a CRM, a backlog or a client file until someone approves that exact write.",
    },
    {
      icon: "link",
      title: "Every figure has a source",
      body: "Outputs cite the record, file or transcript moment behind each number. If it can’t be traced, it’s marked unknown.",
    },
    {
      icon: "lock",
      title: "Client data stays out",
      body: "Every package is swept for client information before release, following ISO/IEC 42001 practice.",
    },
  ] as const,
};

export const contact = {
  eyebrow: "Get in touch",
  title: "Building agents for a regulated business? Let’s talk.",
  lead: "Hiring for agentic AI, MCP or evals, or want a careful second opinion on an AI workflow? Tell me what you’re working on.",
  emailPrompt: "Prefer email?",
  linkedin: "LinkedIn",
  cv: "Download CV",
  form: {
    name: "Your name",
    email: "Email address",
    topic: "What it’s about (optional)",
    topics: [
      "Select a topic",
      "Full-time role",
      "Contract or freelance",
      "AI workflow review",
      "Speaking",
      "Something else",
    ],
    message: "Your message",
    submit: "Send message",
    sentTitle: "Message sent",
    sentBody: "Thanks. I’ll reply by email.",
    sendAnother: "Send another",
  },
};

export const footer = {
  line: "Richard Odhiambo, AI engineer in Nairobi.",
  backHome: "Back to home",
};

export const caseStudyCopy = {
  navLabel: "Case studies",
  back: "All case studies",
  problem: "The problem",
  constraints: "Constraints",
  stepperEyebrow: "What I did",
  stepperTitle: "How it’s built",
  stepperLead: "Select a stage to see what it does and the design decision behind it.",
  stagesLabel: "Build stages",
  stepPrefix: "step",
  decision: "design decision",
  evalEyebrow: "Evaluation",
  evalHeaders: ["Check", "Applied to", "How"],
  outcome: "Outcome",
  lesson: "What I took from it",
  next: "Next case study",
  contact: "Get in touch",
};
