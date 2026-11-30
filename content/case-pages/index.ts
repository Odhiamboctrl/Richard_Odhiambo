import { page as estimationApp } from "./estimation-app";
import { page as orgAssessmentAgent } from "./org-assessment-agent";
import { page as riskReadiness } from "./risk-readiness";
import type { CasePage } from "./types";

export type { CasePage } from "./types";

/** Order is the "Next case study" loop: org assessment, risk and readiness, estimator, back to org. */
export const casePages: CasePage[] = [orgAssessmentAgent, riskReadiness, estimationApp];

export function getCasePage(slug: string): CasePage | undefined {
  return casePages.find((p) => p.slug === slug);
}

export function nextCasePage(slug: string): CasePage {
  const i = casePages.findIndex((p) => p.slug === slug);
  return casePages[(i + 1) % casePages.length];
}
