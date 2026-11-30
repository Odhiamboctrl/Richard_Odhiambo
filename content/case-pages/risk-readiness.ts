// Copy is verbatim from docs/design/*.dc.html. Do not edit wording here without updating the design.
import type { CasePage } from "./types";

export const page: CasePage = {
  slug: "risk-readiness",
  key: "risk",
  navLabel: "Risk and readiness",
  docTitle: "Case study: Presales risk and readiness",
  accent: "#ffcb99",
  eyebrow: "Case study: agents and evals",
  title: "Presales risk and readiness, grounded in evidence",
  lead: "An assessment of delivery risk for presales opportunities, where scripted rules decide, the model explains, and every rating cites its evidence.",
  meta: [
    {
      k: "Year",
      v: "2026",
    },
    {
      k: "Stack",
      v: "Claude, MCP, scripted rules",
    },
    {
      k: "Tested on",
      v: "Live opportunities",
    },
    {
      k: "Measured",
      v: "Accuracy, latency, tokens",
    },
  ],
  stats: [
    {
      value: "Backtested",
      label: "on live opportunities",
    },
    {
      value: "3",
      label: "measures tracked: accuracy, latency and token usage",
    },
    {
      value: "Every",
      label: "rating linked to its evidence",
    },
  ],
  problem:
    "Delivery risk on a new deal is easy to miss when the evidence is scattered across CRM records, discovery notes and documents.",
  constraints:
    "Ratings had to rest on evidence already on file, and nothing could be written back without the owner’s approval.",
  stages: [
    {
      name: "Gather",
      what: "Pulls the opportunity from the CRM and searches discovery notes and documents for evidence.",
      why: "Agents read live records over MCP instead of relying on pasted context.",
    },
    {
      name: "Rate",
      what: "Scripted readiness rules score each area from the evidence found.",
      why: "Rules decide, so the same evidence always gives the same rating.",
    },
    {
      name: "Explain",
      what: "The model writes the rationale for each rating and cites its source.",
      why: "A rating without evidence is marked unknown, not guessed.",
    },
    {
      name: "Approve",
      what: "Results are staged for the opportunity owner to review.",
      why: "Nothing is written back until a person approves that exact write.",
    },
    {
      name: "Measure",
      what: "Each version is backtested on live opportunities for accuracy, latency and token usage.",
      why: "Changes ship only when the backtest holds up.",
    },
  ],
  outEyebrow: "Outputs",
  outTitle: "What the assessment gives a deal team",
  outputs: [
    {
      tag: "ratings",
      color: "#ffcb99",
      name: "Readiness ratings",
      desc: "A rating for each area of delivery risk, produced by scripted rules from the evidence on file.",
    },
    {
      tag: "rationale",
      color: "#62d7b8",
      name: "Cited rationale",
      desc: "A short explanation for every rating, with a link to the record or note behind it.",
    },
    {
      tag: "unknowns",
      color: "#a5c6ff",
      name: "Open questions",
      desc: "Areas with no evidence, flagged for the team to cover in discovery.",
    },
  ],
  evalTitle: "How it was checked",
  evals: [
    {
      check: "Backtest",
      appliedTo: "Live opportunities",
      how: "Ratings compared against how the opportunities were assessed",
    },
    {
      check: "Accuracy, latency and token usage",
      appliedTo: "Every version",
      how: "Measured on each backtest run",
    },
    {
      check: "Source citation",
      appliedTo: "Every rating",
      how: "A rating without a cited source is marked unknown",
    },
  ],
  outcome:
    "A repeatable assessment that the sales team has seen demoed, with every rating linked to the evidence behind it.",
  lesson:
    "Rules should decide and the model should explain. Scripted rules made results consistent, and the model’s job became making them readable.",
  codeA: [
    "opp = mcp.crm.get(opportunity_id)",
    "notes = mcp.drive.search(discovery)",
    "evidence = collect(opp, notes)",
    "for area in readiness.areas:",
    "    rating = rules.apply(area, evidence)",
    "    rating.source = cite(evidence)",
    "draft = stage(results)",
    "await owner.approve(draft)",
  ],
  codeB: [
    '{ "rating": "unknown", "source": null }',
    "backtest(opportunities)",
    "metrics = [accuracy, latency, tokens]",
    "rationale = claude.explain(rating)",
    'log.span("eval", passed=True)',
    "if not rating.source: mark_unknown()",
    "report.render(ratings)",
    "retry(backoff=2.0, max=3)",
  ],
};
