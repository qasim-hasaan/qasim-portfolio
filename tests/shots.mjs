// Visual QA: full-page screenshots at several widths, plus console errors and failed requests.
// Usage: node tests/shots.mjs <baseUrl> <outDir> [widths]   (needs playwright-core and an installed Edge)
import { chromium } from "playwright-core";
const [base = "http://localhost:3100", out = "tests/shots", w = "1440,390"] = process.argv.slice(2);
const pages = ["/", "/work", "/info", "/work/carbon-customs", "/work/studyspot", "/work/pawpal"];
const browser = await chromium.launch({ channel: "msedge" });
let problems = 0;
// sizes: "390" (height picked for the width) or "1280x720"
for (const size of w.split(",")) {
  const [width, h] = size.split("x").map(Number);
  const height = h || (width < 800 ? 844 : 900);
  const ctx = await browser.newContext({ viewport: { width, height }, isMobile: width < 800, hasTouch: width < 800, reducedMotion: "reduce" });
  for (const path of pages) {
    const p = await ctx.newPage();
    p.on("console", (m) => m.type() === "error" && (problems++, console.log("console", size, path, m.text())));
    p.on("requestfailed", (r) => (problems++, console.log("failed", size, path, r.url())));
    p.on("response", (r) => r.status() >= 400 && path !== "/nope" && (problems++, console.log(r.status(), size, path, r.url())));
    await p.goto(base + path, { waitUntil: "networkidle" });
    const overflow = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    if (overflow > 0) (problems++, console.log("overflow", size, path, overflow));
    // scroll through so lazy images load before the full-page capture
    await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } scrollTo(0, 0); });
    await p.waitForLoadState("networkidle");
    const name = `${out}/${size}${path.replaceAll("/", "_") || "_"}`;
    await p.screenshot({ path: `${name}-top.png` });
    await p.screenshot({ path: `${name}-full.png`, fullPage: true });
    await p.close();
  }
  await ctx.close();
}
await browser.close();
console.log(problems ? `${problems} problem(s)` : "no console errors, failed requests or overflow");
process.exitCode = problems ? 1 : 0;
