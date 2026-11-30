// Copy is verbatim from docs/design/*.dc.html. Do not edit wording here without updating the design.
export type CaseSummary = {
  id: string;
  slug: string;
  meta: string;
  stack: string;
  title: string;
  summary: string;
  stats: string[];
  problem: string;
  constraints: string;
  did: string[];
  outcome: string;
  lesson: string;
};

export const cases: CaseSummary[] = [
  {
    id: "org",
    slug: "org-assessment-agent",
    meta: "Agents, MCP and evals, 2026",
    stack: "Claude, MCP, Python",
    title: "A Salesforce org assessment agent that traces every figure",
    summary:
      "Turns org scan files and a live MCP connector into a scope assessment workbook, an interactive readout deck and an org command centre.",
    stats: ["Tested across 7 org scans", "3 deliverables from one run", "Every figure traced to its source"],
    problem:
      "Assessing an inherited Salesforce org means turning a large scan export into findings, sizing and a readout for the client. Done by hand it is slow, and one wrong number undermines the whole assessment.",
    constraints:
      "Every figure had to come from the scan files, never from the model, and no client org data could leave the engagement.",
    did: [
      "Built a Claude agent that reads org scan files and, where available, a live MCP connector",
      "Moved every count and score into Python so the model writes findings, not numbers",
      "Added a QA layer that checks each figure against the source it names",
      "Shipped three outputs from one run: a scope workbook, a readout deck and an org command centre",
    ],
    outcome:
      "One repeatable run produces all three assessment deliverables, and every number in them traces back to the scan it came from.",
    lesson:
      "Keep the numbers out of the model. Once every count lived in code and every figure had to name its source, review shifted from checking arithmetic to judging findings.",
  },
  {
    id: "risk",
    slug: "risk-readiness",
    meta: "Agents and evals, 2026",
    stack: "Claude, MCP, scripted rules",
    title: "Presales risk and readiness, grounded in evidence",
    summary:
      "An evidence-grounded assessment of delivery risk for presales opportunities, with scripted rules, approval gates and a cited source for every rating.",
    stats: [
      "Backtested on live opportunities",
      "Accuracy, latency and token cost measured",
      "Demoed to the sales team",
    ],
    problem:
      "Delivery risk on a new deal is easy to miss when the evidence is scattered across CRM records, discovery notes and documents.",
    constraints:
      "Ratings had to rest on evidence already on file, and nothing could be written back without the owner’s approval.",
    did: [
      "Encoded the readiness rules as scripts, with the model writing the rationale",
      "Pulled evidence from the CRM and discovery notes, citing a source for every rating",
      "Added an approval gate before any result is recorded",
      "Backtested on live opportunities, measuring accuracy, latency and token usage",
    ],
    outcome:
      "A repeatable assessment that the sales team has seen demoed, with every rating linked to the evidence behind it.",
    lesson:
      "Rules should decide and the model should explain. Scripted rules made results consistent, and the model’s job became making them readable.",
  },
  {
    id: "est",
    slug: "estimation-app",
    meta: "Data and MCP, 2026",
    stack: "Salesforce, data modelling, MCP",
    title: "An estimation app built on how past projects actually ran",
    summary:
      "Calculates staffing plans, timelines, revenue, margin, contingency and role-based effort from a governed library of scope items.",
    stats: [
      "360+ historical quotes analysed",
      "16,000+ weekly schedule rows",
      "Revenue, margin and staffing per estimate",
    ],
    problem:
      "Estimates built from a blank spreadsheet depend on whoever builds them, and rarely reflect how similar projects actually ran.",
    constraints: "Estimates had to start from governed scope items and real delivery history.",
    did: [
      "Analysed 360+ historical quotes and 16,000+ weekly schedule rows",
      "Designed a governed scope-item data model",
      "Calculated staffing, timelines, revenue, margin, contingency and role-based effort",
      "Connected it to agents through an MCP integration",
    ],
    outcome:
      "A deployed estimation application where every estimate starts from governed scope items and historical delivery data.",
    lesson:
      "Good data modelling did more for estimate quality than any formula. Once scope items were governed, the calculations became straightforward.",
  },
];
