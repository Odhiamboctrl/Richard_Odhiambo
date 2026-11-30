export type CasePage = {
  slug: string;
  /** Short id used by the design ("org" | "risk" | "est") */
  key: string;
  /** Label in the case-study nav */
  navLabel: string;
  /** Browser tab title, from the design <title> */
  docTitle: string;
  /** Hero flow path and two pulse nodes */
  accent: string;
  eyebrow: string;
  title: string;
  lead: string;
  meta: { k: string; v: string }[];
  stats: { value: string; label: string }[];
  problem: string;
  constraints: string;
  stages: { name: string; what: string; why: string }[];
  outEyebrow: string;
  outTitle: string;
  outputs: { tag: string; color: string; name: string; desc: string }[];
  evalTitle: string;
  evals: { check: string; appliedTo: string; how: string }[];
  outcome: string;
  lesson: string;
  codeA: string[];
  codeB: string[];
};
