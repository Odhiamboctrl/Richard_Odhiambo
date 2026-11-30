// Copy is verbatim from docs/design/*.dc.html. Do not edit wording here without updating the design.
import type { CasePage } from "./types";

export const page: CasePage = {
  slug: "org-assessment-agent",
  key: "org",
  navLabel: "Org assessment",
  docTitle: "Case study: Salesforce org assessment agent",
  accent: "#62d7b8",
  eyebrow: "Case study: agents, MCP and evals",
  title: "A Salesforce org assessment agent that traces every figure",
  lead: "Scan files and a live MCP connector in; a scope workbook, an interactive readout deck and an org command centre out.",
  meta: [
    {
      k: "Year",
      v: "2026",
    },
    {
      k: "Stack",
      v: "Claude, MCP, Python",
    },
    {
      k: "Tested on",
      v: "7 org scans",
    },
    {
      k: "Outputs",
      v: "3 per run",
    },
  ],
  stats: [
    {
      value: "7",
      label: "org scans used for testing",
    },
    {
      value: "3",
      label: "deliverables from one run",
    },
    {
      value: "Every",
      label: "figure traced to its source file",
    },
  ],
  problem:
    "Assessing an inherited Salesforce org means turning a large scan export into findings, sizing and a readout for the client. Done by hand it is slow, and one wrong number undermines the whole assessment.",
  constraints:
    "Every figure had to come from the scan files, never from the model, and no client org data could leave the engagement.",
  stages: [
    {
      name: "Ingest",
      what: "Reads the scan export and, where available, the live org through an MCP connector.",
      why: "Two sources, one model of the org: the scan is the record, the connector fills gaps.",
    },
    {
      name: "Compute",
      what: "Python computes every count, size and score from the files.",
      why: "The model writes findings, never numbers, so figures cannot drift.",
    },
    {
      name: "Trace",
      what: "A QA layer checks each figure in the output against the source it names.",
      why: "A figure that cannot be traced is flagged, not shipped.",
    },
    {
      name: "Approve",
      what: "A reviewer checks the draft before anything leaves the engagement.",
      why: "Human sign-off before any client-facing output.",
    },
    {
      name: "Deliver",
      what: "Scope assessment workbook, interactive readout deck and org command centre.",
      why: "One run, three audiences: scoping, executives and the delivery team.",
    },
  ],
  outEyebrow: "Outputs",
  outTitle: "What one run produces",
  outputs: [
    {
      tag: "workbook",
      color: "#62d7b8",
      name: "Scope assessment workbook",
      desc: "Findings and sizing for scoping, each figure linked to the scan file it came from.",
    },
    {
      tag: "deck",
      color: "#ffcb99",
      name: "Interactive readout deck",
      desc: "The client-facing story of the assessment, built from the same checked figures.",
    },
    {
      tag: "command centre",
      color: "#a5c6ff",
      name: "Org command centre",
      desc: "A working view of the org for the team that will deliver the project.",
    },
  ],
  evalTitle: "How it was checked",
  evals: [
    {
      check: "Every figure traces to a scan file",
      appliedTo: "7 org scans",
      how: "QA layer matches each figure to the source it names",
    },
    {
      check: "Numbers computed in code",
      appliedTo: "All three outputs",
      how: "Python produces counts and scores; the model writes findings only",
    },
    {
      check: "Human review before sharing",
      appliedTo: "Every run",
      how: "A reviewer signs off before anything leaves the engagement",
    },
  ],
  outcome:
    "One repeatable run produces all three assessment deliverables, and every number in them traces back to the scan it came from.",
  lesson:
    "Keep the numbers out of the model. Once every count lived in code and every figure had to name its source, review shifted from checking arithmetic to judging findings.",
  codeA: [
    "scan = load_export(path)",
    "org = mcp.salesforce.describe()",
    "objects = count(scan.metadata)",
    "flows = scan.automation.active()",
    "findings = analyse(scan, org)",
    "for f in report.figures:",
    "    assert f.source in scan.files",
    "deck = build_readout(findings)",
  ],
  codeB: [
    '{ "check": "trace", "status": "pass" }',
    "workbook.write(findings)",
    "await reviewer.approve(draft)",
    "sizing = estimate(findings)",
    "mark_unknown(untraced)",
    "command_centre.publish(org)",
    'log.span("qa", passed=True)',
    "retry(backoff=2.0, max=3)",
  ],
};
