import { expect, test, type Page } from "@playwright/test";
import { ROUTES } from "./routes";

function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on("console", (m) => {
    // Formspree is never called in these tests; ignore third-party noise only.
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("pageerror", (e) => errors.push(e.message));
  return errors;
}

for (const route of ROUTES) {
  test(`${route} renders: 200, one h1, no console errors`, async ({ page }) => {
    const errors = collectErrors(page);
    const res = await page.goto(route);
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await page.waitForLoadState("networkidle");
    expect(errors).toEqual([]);
  });
}

test("unknown route serves the 404 page", async ({ page }) => {
  const res = await page.goto("does-not-exist/");
  expect(res?.status()).toBe(404);
  await expect(page.locator("h1")).toHaveText("Page not found");
});

test("static assets resolve under the base path", async ({ request }) => {
  for (const path of [
    "cv.pdf",
    "images/richard-portrait.jpg",
    "images/richard-portrait-480.jpg",
    "images/richard-avatar.jpg",
    "og-image.png",
    "sitemap.xml",
    "robots.txt",
    ".nojekyll",
  ]) {
    const res = await request.get(path);
    expect(res.status(), path).toBe(200);
  }
});

test("every internal link and asset on every route resolves", async ({ page, request }) => {
  const seen = new Set<string>();
  for (const route of ROUTES) {
    await page.goto(route);
    const urls = await page.$$eval("a[href], img[src], link[rel=icon]", (els) =>
      els.map((e) => (e as HTMLAnchorElement).href || (e as HTMLImageElement).src),
    );
    for (const u of urls) {
      const url = new URL(u);
      if (url.origin !== new URL(page.url()).origin || seen.has(url.pathname)) continue;
      seen.add(url.pathname);
      const res = await request.get(url.pathname);
      expect(res.status(), `${route} -> ${url.pathname}`).toBe(200);
    }
  }
  expect(seen.size).toBeGreaterThan(5);
});

test("agent console: runs on view, tabs switch with arrow keys, replay restarts", async ({ page }) => {
  await page.goto("./");
  const steps = page.locator("#agent-run-panel li.ro-step");
  await expect(steps).toHaveCount(7, { timeout: 10_000 });
  await expect(page.getByText("Complete", { exact: true })).toBeVisible();
  const tab = page.getByRole("tab", { name: "Org assessment" });
  await tab.focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("tab", { name: "Risk and readiness" })).toBeFocused();
  await expect(page.getByRole("tab", { name: "Risk and readiness" })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await page.getByRole("button", { name: "Replay run" }).click();
  await expect(page.getByText("Running", { exact: true })).toBeVisible();
});

test("experience: vertical tablist with up/down keys updates the panel", async ({ page }) => {
  await page.goto("./");
  const first = page.getByRole("tab", { name: /AI Business Analyst/ });
  await first.focus();
  await page.keyboard.press("ArrowDown");
  await expect(page.getByRole("tab", { name: /AI Intern/ })).toHaveAttribute("aria-selected", "true");
  await expect(page.locator("#role-panel h3")).toHaveText("AI Intern (volunteer)");
});

test("case cards: one open at a time", async ({ page }) => {
  await page.goto("./");
  const toggles = page.locator("#case-studies article button[aria-expanded]");
  await toggles.nth(0).click();
  await expect(toggles.nth(0)).toHaveAttribute("aria-expanded", "true");
  await toggles.nth(1).click();
  await expect(toggles.nth(0)).toHaveAttribute("aria-expanded", "false");
  await expect(toggles.nth(1)).toHaveAttribute("aria-expanded", "true");
});

test("systems map shows the selected system", async ({ page }) => {
  await page.goto("./");
  await page.getByRole("button", { name: /Jira/ }).click();
  await expect(page.locator("#system-detail")).toContainText("mcp://jira");
  await expect(page.getByRole("button", { name: /Jira/ })).toHaveAttribute("aria-pressed", "true");
});

test("project carousel wraps and supports arrow keys", async ({ page }) => {
  await page.goto("./");
  const label = page
    .locator("#projects")
    .getByText(/^\d of 4$/)
    .first();
  await expect(label).toHaveText("1 of 4");
  await page.getByRole("button", { name: "Previous project" }).click();
  await expect(label).toHaveText("4 of 4");
  await page.keyboard.press("ArrowRight");
  await expect(label).toHaveText("1 of 4");
});

test("build stepper defaults to stage 2 and loops next case studies", async ({ page }) => {
  await page.goto("work/org-assessment-agent/");
  await expect(page.getByRole("tab", { name: /step 2/ })).toHaveAttribute("aria-selected", "true");
  await expect(page.getByRole("link", { name: "Org assessment" })).toHaveAttribute("aria-current", "page");
  await page.getByRole("link", { name: /Next case study/ }).click();
  await expect(page).toHaveURL(/work\/risk-readiness\/$/);
});

test("contact form posts to Formspree and shows success", async ({ page }) => {
  await page.route("https://formspree.io/**", (route) =>
    route.fulfill({ status: 200, contentType: "application/json", body: '{"ok":true}' }),
  );
  await page.goto("./");
  await page.getByLabel("Your name").fill("Test Person");
  await page.getByLabel("Email address").fill("test@example.com");
  await page.getByLabel("Your message").fill("Hello");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByRole("heading", { name: "Message sent" })).toBeFocused();
  await page.getByRole("button", { name: "Send another" }).click();
  await expect(page.getByLabel("Your name")).toBeFocused();
});

test("contact form failure offers the email address", async ({ page }) => {
  await page.route("https://formspree.io/**", (route) => route.fulfill({ status: 500, body: "" }));
  await page.goto("./");
  await page.getByLabel("Your name").fill("Test Person");
  await page.getByLabel("Email address").fill("test@example.com");
  await page.getByLabel("Your message").fill("Hello");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.locator("form [role=alert]")).toContainText("richardodhiambo1099@gmail.com");
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });
  test("console shows every step at once and animations stop", async ({ page }) => {
    await page.goto("./");
    await expect(page.locator("#agent-run-panel li.ro-step")).toHaveCount(7);
    const anim = await page.locator(".ro-marq").evaluate((e) => getComputedStyle(e).animationName);
    expect(anim).toBe("none");
  });

  test("static marquee shows every fact at 375px", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto("./");
    const items = page.locator(".ro-marq > li:not([aria-hidden])");
    await expect(items).toHaveCount(8);
    for (const li of await items.all()) {
      const box = await li.boundingBox();
      expect(box!.x).toBeGreaterThanOrEqual(0);
      expect(box!.x + box!.width).toBeLessThanOrEqual(375);
    }
  });
});

for (const width of [320, 375, 768, 1280, 1920]) {
  test(`no horizontal scroll at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const route of ROUTES) {
      await page.goto(route);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, `${route} at ${width}px`).toBeLessThanOrEqual(0);
    }
  });
}
