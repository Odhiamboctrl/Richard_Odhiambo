import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { ROUTES } from "./routes";

for (const route of ROUTES) {
  test(`axe: no serious or critical violations on ${route}`, async ({ page }) => {
    await page.goto(route);
    await page.waitForLoadState("networkidle");
    // Let entrance animations (console steps, panel fades) finish so contrast is measured at rest.
    if (route === "./") await page.getByText("Complete", { exact: true }).waitFor({ timeout: 10_000 });
    await page.waitForTimeout(600);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    const blocking = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
    expect(blocking.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)).toEqual([]);
  });
}

test("axe: open case summary and later role panel stay clean", async ({ page }) => {
  await page.goto("./");
  await page.locator("#case-studies article button[aria-expanded]").first().click();
  await page.getByRole("tab", { name: /Data Scientist/ }).click();
  const results = await new AxeBuilder({ page }).include("#case-studies").include("#experience").analyze();
  expect(results.violations.filter((v) => v.impact === "serious" || v.impact === "critical")).toEqual([]);
});

// Guardrails from HANDOFF section 11, checked against the exported HTML.
test("guardrails: no phone number, design links or placeholder hrefs in the export", () => {
  const files: string[] = [];
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      const p = join(dir, name);
      if (name === "proto") continue;
      if (statSync(p).isDirectory()) walk(p);
      else if (/\.(html|txt|xml)$/.test(name)) files.push(p);
    }
  };
  walk("out");
  expect(files.length).toBeGreaterThan(3);
  for (const f of files) {
    const text = readFileSync(f, "utf8").replace(/<script[\s\S]*?<\/script>/g, "");
    expect(text, f).not.toMatch(/\+254|\b0?7\d{2}[\s-]?\d{3}[\s-]?\d{3}\b|tel:/);
    expect(text, f).not.toMatch(/\.dc\.html|href="#cv"/);
  }
});
