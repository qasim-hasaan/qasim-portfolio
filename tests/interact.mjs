// Interaction, accessibility and web-vitals checks against a running build.
// Usage: node tests/interact.mjs <baseUrl>
import { chromium } from "playwright-core";
import AxeBuilder from "@axe-core/playwright";
import assert from "node:assert/strict";
const base = process.argv[2] ?? "http://localhost:3100";
const browser = await chromium.launch({ channel: "msedge" });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, permissions: ["clipboard-read", "clipboard-write"] });
const p = await ctx.newPage();
const errors = [];
p.on("pageerror", (e) => errors.push(e.message));
p.on("console", (m) => m.type() === "error" && errors.push(m.text()));
await p.goto(base, { waitUntil: "networkidle" });

const count = () => p.locator(".stack-count").textContent();
const topHref = () => p.locator(".print.top a").getAttribute("href");

// 1. stack: next, previous, and only the top print is focusable
assert.equal((await count()).replace(/\s/g, ""), "01/04");
assert.equal(await p.locator(".print:not([inert])").count(), 1, "only the top print is interactive");
await p.getByRole("button", { name: "Next print" }).click();
await p.waitForTimeout(700);
assert.equal((await count()).replace(/\s/g, ""), "02/04");
await p.getByRole("button", { name: "Previous print" }).click();
await p.waitForTimeout(700);
assert.equal((await count()).replace(/\s/g, ""), "01/04");
console.log("ok  stack: next and previous update the counter; one focusable print");

// 2. rapid input cannot corrupt the deck: ten fast clicks leave a valid, single top print
for (let i = 0; i < 10; i++) await p.getByRole("button", { name: "Next print" }).click({ delay: 10 });
await p.waitForTimeout(900);
assert.match((await count()).replace(/\s/g, ""), /^0[1-4]\/04$/);
assert.equal(await p.locator(".print.top").count(), 1);
assert.equal(await p.locator(".print.to-back, .print.to-front").count(), 0);
console.log("ok  rapid clicks: deck consistent at", (await count()).replace(/\s/g, ""));

// 3. keyboard arrows on the focused print, focus follows the new top print
await p.locator(".print.top a").focus();
const k0 = await count();
await p.keyboard.press("ArrowRight");
await p.waitForTimeout(800);
assert.notEqual(await count(), k0);
assert.ok(await p.evaluate(() => document.activeElement.closest(".print.top") !== null), "focus stays on the top print");
console.log("ok  arrow keys move the stack and keep focus on the top print");

// 4. a short drag springs back without navigating; a long drag sends the print on
const box = await p.locator(".print.top").boundingBox();
const c0 = await count();
await p.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
await p.mouse.down();
await p.mouse.move(box.x + box.width / 2 - 30, box.y + box.height / 2, { steps: 5 });
await p.mouse.up();
await p.waitForTimeout(700);
assert.equal(new URL(p.url()).pathname, "/");
assert.equal(await count(), c0);
await p.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
await p.mouse.down();
await p.mouse.move(box.x + box.width / 2 - 200, box.y + box.height / 2 + 20, { steps: 8 });
await p.mouse.up();
await p.waitForTimeout(900);
assert.equal(new URL(p.url()).pathname, "/", "drag must not navigate");
assert.notEqual(await count(), c0);
console.log("ok  short drag springs back, long drag sends the print on, neither navigates");

// 5. clicking the top print opens its page
const href = await topHref();
await p.locator(".print.top").click();
await p.waitForURL((u) => u.pathname === href);
console.log("ok  click opens", href);

// 6. hover preview stays inside the viewport and the active nav item is marked
await p.goto(base, { waitUntil: "networkidle" });
const row = p.locator(".index-row").first();
await row.scrollIntoViewIfNeeded();
await p.waitForTimeout(1000); // let smooth scrolling finish
assert.equal(await p.locator(".index-thumb:visible").count(), 0, "with a mouse, images show only on hover");
assert.equal(await p.locator(".preview-card.on").count(), 0);
const rb = await row.boundingBox();
await p.mouse.move(rb.x + rb.width - 15, rb.y + 10, { steps: 4 }); // near the right edge: the preview must flip inside
await p.mouse.move(rb.x + rb.width - 10, rb.y + 12, { steps: 4 });
await p.waitForTimeout(600);
assert.equal(await p.locator(".preview-card.on").count(), 1);
const pb = await p.locator(".index-preview").boundingBox();
assert.ok(pb.x >= 0 && pb.x + pb.width <= 1440 && pb.y >= 0 && pb.y + pb.height <= 900, `preview inside viewport: ${JSON.stringify(pb)}`);
console.log("ok  hover preview shows one card, kept inside the viewport near the edge");
await p.goto(base + "/work/studyspot", { waitUntil: "networkidle" });
assert.equal(await p.locator('nav a[aria-current]').getAttribute("href"), "/work");
console.log("ok  nav marks Work on a case study");

// 7. contact anchor from a case study, copy email
await p.getByRole("link", { name: "Contact" }).click();
await p.waitForTimeout(1200);
assert.ok(await p.locator("#contact-title").isVisible());
await p.getByRole("button", { name: "Copy email" }).click();
// the label changes after the async clipboard write, so wait for it
await p.locator(".copy-btn", { hasText: "Copied" }).waitFor({ timeout: 2000 });
assert.equal(await p.evaluate(() => navigator.clipboard.readText()), "qasimhasaan1@gmail.com");
console.log("ok  contact anchor scrolls to the footer; copy email works");

// 8. keyboard: skip link first
await p.goto(base, { waitUntil: "networkidle" });
await p.keyboard.press("Tab");
assert.equal(await p.evaluate(() => document.activeElement.textContent), "Skip to content");
console.log("ok  first tab stop is the skip link");

// 9. image viewers open and close with Escape, focus returns
await p.goto(base + "/info", { waitUntil: "networkidle" });
const cert = p.getByRole("button", { name: /View certificate/ }).first();
await cert.click();
await p.locator("dialog.lightbox[open] img").waitFor({ timeout: 5000 });
await p.keyboard.press("Escape");
await p.waitForFunction(() => !document.querySelector("dialog.lightbox[open]"), null, { timeout: 2000 }); // the close is animated
assert.ok(await cert.evaluate((el) => el === document.activeElement), "focus returns to the button");
await p.goto(base + "/work/carbon-customs", { waitUntil: "networkidle" });
await p.getByRole("button", { name: /Enlarge image/ }).first().click();
await p.locator("dialog.lightbox[open] img").waitFor({ timeout: 5000 });
await p.getByRole("button", { name: /Close/ }).click();
await p.waitForFunction(() => !document.querySelector("dialog.lightbox[open]"), null, { timeout: 2000 }); // the close is animated
console.log("ok  certificate and screenshot viewers open and close");

// 10. back/forward and 404
await p.goto(base + "/work", { waitUntil: "networkidle" });
await p.locator(".feature-title a").first().click();
await p.waitForURL("**/work/carbon-customs");
await p.goBack();
await p.waitForURL((u) => u.pathname === "/work");
await p.goForward();
await p.waitForURL("**/work/carbon-customs");
const r404 = await p.goto(base + "/work/nope", { waitUntil: "networkidle" });
assert.equal(r404.status(), 404);
assert.ok(await p.getByText("Nothing").isVisible());
console.log("ok  back/forward work; unknown route returns 404");

assert.deepEqual(errors.filter((e) => !/404/.test(e)), [], "no page errors");
console.log("ok  no page or console errors");

// 11. axe on every page
for (const path of ["/", "/work", "/info", "/work/carbon-customs", "/work/studyspot", "/work/pawpal", "/nope"]) {
  await p.goto(base + path, { waitUntil: "networkidle" });
  await p.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((e) => e.classList.add("in")));
  await p.waitForTimeout(2200); // staggered entrances (footer links, captions) finish by ~1.5s
  const { violations } = await new AxeBuilder({ page: p }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
  violations.forEach((v) => console.log("axe", path, v.id, v.nodes.length, v.nodes[0].target.join(" ")));
  console.log(violations.length ? "FAIL" : "ok ", "axe", path);
}

// 12. LCP and CLS per page (fresh load, no throttling)
for (const path of ["/", "/work", "/info", "/work/carbon-customs"]) {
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
