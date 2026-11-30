// Copy is verbatim from docs/design/*.dc.html. Do not edit wording here without updating the design.
export type StepKind = "plan" | "tool" | "compute" | "eval" | "gate" | "output";
export type AgentStep = { kind: StepKind; label: string; detail: string };
export type Agent = { id: string; label: string; steps: AgentStep[] };

export const agents: Agent[] = [
  {
    id: "org",
    label: "Org assessment",
    steps: [
      {
        kind: "plan",
        label: "assess org from scan + live connector",
        detail: "Scope the review and pick the checks",
      },
      {
        kind: "tool",
        label: "mcp.org_scan.read(files)",
        detail: "Load metadata, code and usage",
      },
      {
        kind: "tool",
        label: "mcp.salesforce.query(org)",
        detail: "Read live org state where allowed",
      },
      {
        kind: "compute",
        label: "python: findings and sizing",
        detail: "Numbers come from code, not the model",
      },
      {
        kind: "eval",
        label: "trace_check(figures, sources)",
        detail: "Every figure matched to its file",
      },
      {
        kind: "gate",
        label: "await reviewer approval",
        detail: "Nothing is shared before sign-off",
      },
      {
        kind: "output",
        label: "workbook, deck, command centre",
        detail: "Three deliverables from one run",
      },
    ],
  },
  {
    id: "risk",
    label: "Risk and readiness",
    steps: [
      {
        kind: "plan",
        label: "assess delivery risk",
        detail: "Pick the evidence each rule needs",
      },
      {
        kind: "tool",
        label: "mcp.crm.get(opportunity)",
        detail: "Deal, products and stakeholders",
      },
      {
        kind: "tool",
        label: "mcp.drive.search(discovery)",
        detail: "Session notes and documents",
      },
      {
        kind: "compute",
        label: "apply scripted rules",
        detail: "Rules decide, the model explains",
      },
      {
        kind: "eval",
        label: "cite_source(every rating)",
        detail: "Unsupported ratings marked unknown",
      },
      {
        kind: "gate",
        label: "stage results for approval",
        detail: "No write until the owner approves",
      },
      {
        kind: "output",
        label: "readiness assessment",
        detail: "Backtested on live opportunities",
      },
    ],
  },
  {
    id: "est",
    label: "Estimator",
    steps: [
      {
        kind: "plan",
        label: "estimate an implementation",
        detail: "Map scope to governed scope items",
      },
      {
        kind: "tool",
        label: "mcp.scope_library.search()",
        detail: "Query the scope library over MCP",
      },
      {
        kind: "compute",
        label: "staffing, timeline, margin",
        detail: "Role-based effort by week",
      },
      {
        kind: "eval",
        label: "compare(historical quotes)",
        detail: "360+ quotes, 16,000+ schedule rows",
      },
      {
        kind: "output",
        label: "estimate ready for review",
        detail: "Revenue, margin and staffing plan",
      },
    ],
  },
];
