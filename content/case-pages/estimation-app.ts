// Copy is verbatim from docs/design/*.dc.html. Do not edit wording here without updating the design.
import type { CasePage } from "./types";

export const page: CasePage = {
  slug: "estimation-app",
  key: "est",
  navLabel: "Estimator",
  docTitle: "Case study: Estimation application",
  accent: "#a5c6ff",
  eyebrow: "Case study: data and MCP",
  title: "An estimation app built on how past projects actually ran",
  lead: "A deployed estimation application that calculates staffing, timelines, revenue, margin and contingency from a governed library of scope items.",
  meta: [
    {
      k: "Year",
      v: "2026",
    },
    {
      k: "Stack",
      v: "Salesforce, data modelling, MCP",
    },
    {
      k: "Built on",
      v: "360+ quotes",
    },
    {
      k: "Plus",
      v: "16,000+ schedule rows",
    },
  ],
  stats: [
    {
      value: "360+",
      label: "historical quotes analysed",
    },
    {
      value: "16,000+",
      label: "weekly schedule rows behind the staffing model",
    },
    {
      value: "5",
      label: "outputs per estimate: staffing, timeline, revenue, margin, contingency",
    },
  ],
  problem:
    "Estimates built from a blank spreadsheet depend on whoever builds them, and rarely reflect how similar projects actually ran.",
  constraints: "Estimates had to start from governed scope items and real delivery history.",
  stages: [
    {
      name: "Analyse",
      what: "Studied 360+ historical quotes and 16,000+ weekly schedule rows.",
      why: "Start from how past projects actually ran, not from assumptions.",
    },
    {
      name: "Model",
      what: "Designed a governed scope-item data model.",
      why: "Every estimate line points to an approved scope item.",
    },
    {
      name: "Calculate",
      what: "Computes staffing plans, timelines, revenue, margin, contingency and role-based effort.",
      why: "Calculations live in the application, so results are consistent.",
    },
    {
      name: "Connect",
      what: "Exposes the scope library to agents through an MCP integration.",
      why: "Agents query governed data directly instead of copies.",
    },
    {
      name: "Deploy",
      what: "Built and deployed as an internal application for presales teams.",
      why: "One source of truth for every estimate.",
    },
  ],
  outEyebrow: "Outputs",
  outTitle: "What every estimate includes",
  outputs: [
    {
      tag: "staffing",
      color: "#a5c6ff",
      name: "Staffing plan",
      desc: "Role-based effort laid out week by week.",
    },
    {
      tag: "timeline",
      color: "#62d7b8",
      name: "Project timeline",
      desc: "The delivery schedule implied by the scope and staffing.",
    },
    {
      tag: "financials",
      color: "#ffcb99",
      name: "Revenue, margin and contingency",
      desc: "The commercial view of the estimate, calculated from the same data.",
    },
  ],
  evalTitle: "How it is grounded",
  evals: [
    {
      check: "Historical quotes",
      appliedTo: "360+ quotes",
      how: "Analysed to shape the scope items and effort",
    },
    {
      check: "Delivery history",
      appliedTo: "16,000+ weekly schedule rows",
      how: "Used to ground the staffing model in how projects ran",
    },
    {
      check: "Governed scope items",
      appliedTo: "Every estimate line",
      how: "Estimates can only use approved scope items",
    },
  ],
  outcome:
    "A deployed estimation application where every estimate starts from governed scope items and historical delivery data.",
  lesson:
    "Good data modelling did more for estimate quality than any formula. Once scope items were governed, the calculations became straightforward.",
  codeA: [
    "quotes = load(historical_quotes)",
    "rows = load(weekly_schedules)",
    "items = scope_library.governed()",
    "for line in estimate.lines:",
    "    assert line.item in items",
    "staffing = plan(effort_by_role)",
    "timeline = schedule(staffing)",
    "margin = revenue - cost",
  ],
  codeB: [
    '{ "tool": "scope_library.search" }',
    "contingency = risk_buffer(scope)",
    "revision = estimate.save()",
    "mcp.serve(scope_library)",
    "effort = sum(role.hours)",
    "compare(estimate, quotes)",
    'log.span("calc", ok=True)',
    "report.render(estimate)",
  ],
};
