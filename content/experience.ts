// Copy is verbatim from docs/design/Main.dc.html. Do not edit wording here without updating the design.
export type Fact = { value: string; label: string };
export type Role = {
  id: string;
  /** Index into `arc` */
  stage: number;
  role: string;
  org: string;
  dates: string;
  place: string;
  summary: string;
  facts: Fact[];
  bullets: string[];
  tools: string[];
};
export type ArcStage = { name: string; years: string };
export type Credential = { name: string; by: string };

export const roles: Role[] = [
  {
    id: "ai",
    stage: 3,
    role: "AI Business Analyst",
    org: "Zennify, a Salesforce and data consultancy for financial services",
    dates: "Mar 2026 to now",
    place: "Remote",
    summary:
      "I design, build and test the AI agents, integrations and internal tools that presales and delivery teams use, from solution design through evals, deployment and refinement.",
    facts: [
      {
        value: "36",
        label: "production AI workflows in the shared library I contribute to",
      },
      {
        value: "360+",
        label: "historical quotes analysed for the estimation app",
      },
      {
        value: "16,000+",
        label: "weekly schedule rows behind its staffing model",
      },
    ],
    bullets: [
      "Built and deployed an internal Salesforce estimation application on a governed scope-item data model, calculating staffing plans, project timelines, revenue, margin, contingency and role-based effort.",
      "Developed AI workflows and agentic solutions for presales and delivery, including risk and readiness assessment, Salesforce org assessments, proposal generation and presales documentation.",
      "Built and tested Model Context Protocol integrations connecting AI workflows to Salesforce, Jira, Google Workspace and estimation tools.",
      "Built a delivery intelligence workflow that turns project check-ins into structured lessons and remediation insights in a searchable repository.",
      "Ran AI-enabled research and prospecting to surface market intelligence, account insights and competitive signals for presales.",
      "Ran the full lifecycle on each build: solution design, prototyping, automated test suites, evals, live end-to-end runs, deployment and refinement on user feedback.",
    ],
    tools: [
      "Claude",
      "Claude Code",
      "MCP",
      "RAG pipelines",
      "n8n",
      "Zapier",
      "Python",
      "Salesforce",
      "Jira",
      "Google Workspace",
      "Git",
    ],
  },
  {
    id: "flyrank",
    stage: 3,
    role: "AI Intern (volunteer)",
    org: "FlyRank AI",
    dates: "Jul to Sep 2026",
    place: "Remote",
    summary: "A three-month remote volunteer AI internship, held alongside my main role.",
    facts: [],
    bullets: ["Volunteer AI intern from July to September 2026, working remotely."],
    tools: ["AI tooling"],
  },
  {
    id: "kra",
    stage: 2,
    role: "Data Scientist",
    org: "ICT Authority, deployed to the Kenya Revenue Authority",
    dates: "Jan 2025 to Feb 2026",
    place: "Nairobi",
    summary:
      "Machine learning for tax compliance on national-scale data, from model training to the dashboards compliance teams used every day.",
    facts: [
      {
        value: "National",
        label: "scale tax datasets",
      },
      {
        value: "2",
        label: "deep learning frameworks: TensorFlow and PyTorch",
      },
      {
        value: "Real-time",
        label: "fraud monitoring dashboards",
      },
    ],
    bullets: [
      "Designed, trained and optimised machine learning and deep learning models in TensorFlow and PyTorch for VAT fraud detection, taxpayer behaviour analysis and compliance risk scoring.",
      "Built SQL data pipelines and data models for large-scale compliance analytics.",
      "Used exploratory data analysis in Python to detect anomalies and behavioural patterns that indicate non-compliance.",
      "Delivered real-time fraud monitoring and risk assessment dashboards in Power BI and Apache Superset, used by compliance teams.",
      "Partnered with compliance and analytics teams to turn business questions into data science deliverables, improving fraud detection coverage and reporting turnaround.",
    ],
    tools: ["TensorFlow", "PyTorch", "Python", "SQL", "Power BI", "Apache Superset"],
  },
  {
    id: "alhp",
    stage: 1,
    role: "Data Analyst",
    org: "Association of Lung Health Practitioners",
    dates: "Apr to Dec 2024",
    place: "Nairobi",
    summary: "Data pipelines and reporting for a health programme’s monitoring, evaluation and learning.",
    facts: [],
    bullets: [
      "Built an automated ingestion, validation and reporting pipeline for medical abstracts that streamlined monitoring, evaluation and learning workflows.",
      "Cleaned, transformed and analysed programme data in Excel, R and SPSS.",
      "Built Power BI dashboards that improved visibility of health indicators and stakeholder reporting.",
      "Ran post-event surveys and presented findings to internal teams and donors, upholding data security and quality standards.",
    ],
    tools: ["R", "SPSS", "Excel", "Power BI"],
  },
  {
    id: "kemri",
    stage: 0,
    role: "Research Assistant",
    org: "Kenya Medical Research Institute",
    dates: "Sep 2023 to Mar 2024",
    place: "Kenya",
    summary: "Statistical analysis for malaria surveillance research.",
    facts: [],
    bullets: [
      "Cleaned, validated and analysed epidemiological and laboratory malaria datasets to support disease surveillance research.",
      "Performed statistical modelling, trend analysis and hypothesis testing with multidisciplinary teams to inform malaria transmission research and public health interventions.",
    ],
    tools: ["STATA", "SPSS"],
  },
];

export const arc: ArcStage[] = [
  {
    name: "Research",
    years: "2023",
  },
  {
    name: "Data analysis",
    years: "2024",
  },
  {
    name: "Machine learning",
    years: "2025",
  },
  {
    name: "AI engineering",
    years: "2026 to now",
  },
];

export const certifications: Credential[] = [
  {
    name: "Claude Certified Architect, Foundations",
    by: "Anthropic, 2026",
  },
  {
    name: "ISO/IEC 42001 AI Management Systems",
    by: "ISO",
  },
  {
    name: "Certified Cloud Practitioner",
    by: "AWS",
  },
  {
    name: "HCIA Cloud Services",
    by: "Huawei",
  },
  {
    name: "Data Analytics Professional",
    by: "Google",
  },
];

export const courses: Credential[] = [
  {
    name: "Claude Code in Action",
    by: "Anthropic Academy, 2026",
  },
  {
    name: "Generative AI Essentials",
    by: "Moringa School",
  },
  {
    name: "Python and Data Analytics Essentials",
    by: "Cisco",
  },
];

/** "Education and volunteering" card */
export const education: Credential[] = [
  {
    name: "BSc Statistics and Programming, Second Class Upper",
    by: "Machakos University, 2017 to 2023",
  },
  {
    name: "Volunteer",
    by: "Kenya Red Cross Society, 2018 to 2024",
  },
];
