// Interaction, accessibility and web-vitals checks against a running build.
// Usage: node tests/interact.mjs <baseUrl>
import { chromium } from "playwright-core";
import AxeBuilder from "@axe-core/playwright";
import assert from "node:assert/strict";
const base = process.argv[2] ?? "http://localhost:3100";
const browser = await chromium.launch({ channel: "msedge" });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const p = await ctx.newPage();
await p.goto(base, { waitUntil: "networkidle" });

// 1. dragging a print moves it and does not navigate
const top = p.locator(".print").last();
const before = await top.boundingBox();
await p.mouse.move(before.x + before.width / 2, before.y + before.height / 2);
await p.mouse.down();
await p.mouse.move(before.x - 200, before.y + 160, { steps: 8 });
await p.mouse.up();
await p.waitForTimeout(300);
const after = await top.boundingBox();
assert.equal(new URL(p.url()).pathname, "/", "drag must not navigate");
assert.ok(Math.abs(after.x - before.x) > 150, "print moved with the pointer");
console.log("ok  drag moves a print without opening it");

// 2. "Next print" changes the top print
const label = () => p.locator(".stack-bar a").textContent();
const first = await label();
await p.getByRole("button", { name: "Next print" }).click();
await p.waitForTimeout(700);
assert.notEqual(await label(), first);
console.log("ok  next print:", first.trim(), "→", (await label()).trim());

// 3. clicking a print opens its page
await p.locator(".print").last().click();
await p.waitForURL((u) => u.pathname !== "/");
console.log("ok  click opens", new URL(p.url()).pathname);

// 4. hover preview in the project index
await p.goto(base + "/work", { waitUntil: "networkidle" });
await p.locator(".index-row").first().hover();
await p.waitForTimeout(500);
assert.equal(await p.locator(".preview-card.on").count(), 1);
console.log("ok  hover shows one preview");

// 5. keyboard: skip link first, then the nav is reachable
await p.goto(base, { waitUntil: "networkidle" });
await p.keyboard.press("Tab");
assert.equal(await p.evaluate(() => document.activeElement.textContent), "Skip to content");
console.log("ok  first tab stop is the skip link");

// 5b. certificate viewer opens with the image and closes with Escape
await p.goto(base + "/info", { waitUntil: "networkidle" });
await p.getByRole("button", { name: /View certificate/ }).first().click();
assert.ok(await p.locator("dialog.cert-dialog[open] img").isVisible());
await p.keyboard.press("Escape");
assert.equal(await p.locator("dialog.cert-dialog[open]").count(), 0);
console.log("ok  certificate viewer opens and closes");

// 6. axe on every page
for (const path of ["/", "/work", "/info", "/work/carbon-customs", "/work/studyspot", "/work/pawpal"]) {
  await p.goto(base + path, { waitUntil: "networkidle" });
  await p.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((e) => e.classList.add("in")));
  await p.waitForTimeout(1100);
  const { violations } = await new AxeBuilder({ page: p }).withTags(["wcag2a", "wcag2aa"]).analyze();
  violations.forEach((v) => console.log("axe", path, v.id, v.nodes.length, v.nodes[0].target.join(" ")));
  console.log(violations.length ? "FAIL" : "ok ", "axe", path);
}

// 7. LCP and CLS per page (fresh, throttled-free load)
for (const path of ["/", "/info", "/work/carbon-customs"]) {
  const q = await ctx.newPage();
  await q.goto(base + path, { waitUntil: "networkidle" });
  await q.waitForTimeout(1500);
  const v = await q.evaluate(() => new Promise((res) => {
    let lcp = 0, cls = 0;
    new PerformanceObserver((l) => l.getEntries().forEach((e) => (lcp = e.startTime))).observe({ type: "largest-contentful-paint", buffered: true });
    new PerformanceObserver((l) => l.getEntries().forEach((e) => !e.hadRecentInput && (cls += e.value))).observe({ type: "layout-shift", buffered: true });
    setTimeout(() => res({ lcp: Math.round(lcp), cls: +cls.toFixed(3) }), 300);
  }));
  console.log("vitals", path, v);
  await q.close();
}
await browser.close();
