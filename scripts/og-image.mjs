// Renders public/og-image.png (1200x630) from the built home hero.
// Usage: npm run build && node scripts/og-image.mjs   (serves out/ itself; needs Playwright's Chromium)
import { spawn } from "node:child_process";
import { chromium } from "@playwright/test";

const PORT = 4174;
const BASE = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, "");
const server = spawn(process.execPath, ["scripts/serve-out.mjs", String(PORT)], { stdio: "ignore" });

try {
  await new Promise((r) => setTimeout(r, 600));
  const browser = await chromium.launch();
  // Reduced motion shows the finished console run and a still background.
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: "reduce" });
  await page.goto(`http://localhost:${PORT}${BASE}/`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.addStyleTag({ content: "header{display:none!important} .ro-cur{display:none!important}" });
  await page.waitForTimeout(400);
  const hero = page.locator("#top");
  const box = await hero.boundingBox();
  // Frame the headline and console: crop 1200x630 from the top of the hero.
  await page.screenshot({ path: "public/og-image.png", clip: { x: 0, y: box.y, width: 1200, height: 630 } });
  await browser.close();
  console.log("Wrote public/og-image.png");
} finally {
  server.kill();
}
