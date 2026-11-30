// Copy is verbatim from docs/design/*.dc.html. Do not edit wording here without updating the design.
export type Project = {
  title: string;
  when: string;
  problem: string;
  body: string;
  stack: string;
  code: string;
};

export const projects: Project[] = [
  {
    title: "Project lead AI command centre",
    when: "Agents and MCP, 2026",
    problem: "Project status lives across Salesforce, Slack and Google Drive.",
    body: "A read-only command centre that pulls all three together under each viewer’s own credentials, so nobody sees more than their access allows.",
    stack: "Salesforce, Slack, Google Drive, MCP",
    code: 'sources = [salesforce, slack, drive]\nauth = viewer.own_credentials()\nmode = "read_only"\nview = merge(sources, auth)',
  },
  {
    title: "Delivery lessons-learned workflow",
    when: "Agents, 2026",
    problem: "Lessons from project check-ins are hard to find when the next team needs them.",
    body: "Processes check-ins into structured lessons and remediation insights, kept in a searchable repository for future project teams.",
    stack: "Claude, structured extraction",
    code: "for checkin in project.checkins:\n    lesson = extract(checkin, schema)\n    lesson.remediation = suggest(lesson)\n    repo.index(lesson)",
  },
  {
    title: "VAT fraud detection models",
    when: "Machine learning, 2025",
    problem: "Fraud signals hide in national-scale tax data that compliance teams can’t review by hand.",
    body: "Deep learning models for VAT fraud detection, taxpayer behaviour analysis and compliance risk scoring, with real-time monitoring dashboards for compliance teams.",
    stack: "TensorFlow, PyTorch, SQL, Superset, Power BI",
    code: "model = build_classifier(features)\nmodel.fit(train, validation=holdout)\nrisk = model.predict(period)\nflag(risk, review_queue)",
  },
  {
    title: "Health programme data pipeline",
    when: "Data engineering, 2024",
    problem: "Programme reporting depended on manually cleaning medical abstract data.",
    body: "An automated ingestion, validation and reporting pipeline that streamlined monitoring, evaluation and learning, with Power BI dashboards for stakeholders.",
    stack: "R, SPSS, Excel, Power BI",
    code: "abstracts <- ingest(source)\nvalid <- validate(abstracts, rules)\nreport <- summarise(valid)\npublish(report, dashboard)",
  },
];
