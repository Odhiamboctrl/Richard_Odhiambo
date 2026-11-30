import { expect, test } from "@playwright/test";

// Phase 1 smoke test; Phase 6 extends this to every route plus axe checks.
test("home renders with an h1 and no console errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));

  const res = await page.goto("./");
  expect(res?.status()).toBe(200);
  await expect(page.locator("h1")).toHaveCount(1);
  expect(errors).toEqual([]);
});

test("static assets resolve under the base path", async ({ request }) => {
  for (const path of ["cv.pdf", "images/richard-portrait.jpg", ".nojekyll"]) {
    const res = await request.get(path);
    expect(res.status(), path).toBe(200);
  }
});
