// Copy is verbatim from docs/design/*.dc.html. Do not edit wording here without updating the design.
export type SystemNode = { id: string; name: string; kind: string; desc: string; access: string };

export const systems: SystemNode[] = [
  {
    id: "salesforce",
    name: "Salesforce",
    kind: "CRM and projects",
    desc: "Opportunities, projects and org metadata feed presales and delivery agents, from estimates to org assessments.",
    access: "Reads by default. Any write is staged for approval.",
  },
  {
    id: "jira",
    name: "Jira",
    kind: "Delivery backlog",
    desc: "Stories, sprints and defects let delivery agents work from the live backlog instead of a pasted export.",
    access: "Read only.",
  },
  {
    id: "google",
    name: "Google Workspace",
    kind: "Drive, Docs, Sheets",
    desc: "Project documents ground the agents, and approved outputs land back in Drive or Sheets.",
    access: "Reads freely. Writes only after approval.",
  },
  {
    id: "slack",
    name: "Slack",
    kind: "Team context",
    desc: "Channel and thread history gives status and catch-up workflows the context behind the numbers.",
    access: "Reads. Posts only as drafts.",
  },
  {
    id: "custom",
    name: "Custom MCP servers",
    kind: "Internal tools",
    desc: "MCP servers over internal data, such as a scope library, so agents query governed data directly instead of copies.",
    access: "Changes made only on request, never silently.",
  },
];
