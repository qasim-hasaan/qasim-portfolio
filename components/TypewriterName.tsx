"use client";
import { useEffect, useRef } from "react";

// Fixed timing, so every first visit types the same deliberate way (ms).
// Uneven on purpose, like a person typing: quick runs and small hesitations.
const START = 250;
const FIRST = [170, 130, 215, 150]; // gaps between the letters of the first name
const GAP = 160; // after the last letter of a word
const PAUSE = 400; // before the surname; the cursor travels during it
const LAST = [165, 120, 200, 145, 230];
const HOLD = 420; // cursor blinks after the last letter
const GONE = 300; // cursor contracts and fades

// The homepage name. On the first visit of a session (html.type-intro, set in the
// head before paint) it types itself letter by letter with a thin accent cursor.
// The text is never split: each line is one text node revealed by a clip-path
// measured from the real glyph boundaries, so kerning, width and layout never
// change and screen readers get one plain heading. Scrolling, resizing or leaving
// finishes it at once; if this script never runs the CSS shows the name anyway.
export function TypewriterName({ first, last }: { first: string; last: string }) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    const h = ref.current;
    const endIntro = () => html.classList.remove("intro");
    if (!h || !html.classList.contains("type-intro")) return endIntro;

    const spans = [...h.querySelectorAll<HTMLElement>(".line > span")];
    const cursor = h.querySelector<HTMLElement>(".type-cursor")!;
    const timers: number[] = [];
    const at = (ms: number, fn: () => void) => timers.push(window.setTimeout(fn, ms));
    let done = false;

    const finish = () => {
      if (done) return;
      done = true;
      timers.forEach(clearTimeout);
      spans.forEach((s) => (s.style.clipPath = ""));
      html.classList.remove("type-intro");
      h.classList.add("typed");
      removeEventListener("scroll", finish);
      removeEventListener("resize", finish);
      removeEventListener("wheel", finish);
      removeEventListener("touchmove", finish);
    };
    addEventListener("scroll", finish, { passive: true });
    addEventListener("resize", finish, { passive: true });
    addEventListener("wheel", finish, { passive: true });
    addEventListener("touchmove", finish, { passive: true });
    h.classList.add("typing");
    try {
      sessionStorage.setItem("typed", "1");
    } catch {}

    const run = () => {
      if (done) return;
      // measured glyph positions are only valid in the final font
      if (document.fonts && document.fonts.status !== "loaded") return finish();
      const box = h.getBoundingClientRect();
      const range = document.createRange();
      const cs = getComputedStyle(spans[0]);
      const ctx = document.createElement("canvas").getContext("2d")!;
      ctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      const m = ctx.measureText("H");
      const em = parseFloat(cs.fontSize);
      const lines = spans.map((s) => {
        const t = s.firstChild as Text;
        const sr = s.getBoundingClientRect();
        range.setStart(t, 0);
        range.setEnd(t, 1);
        const r0 = range.getBoundingClientRect();
        const edges = [r0.left - sr.left];
        for (let i = 1; i <= t.length; i++) {
          range.setEnd(t, i);
          edges.push(range.getBoundingClientRect().right - sr.left);
        }
        // cap-height top of this line, from the font's own metrics
        const y = r0.top + m.fontBoundingBoxAscent - m.actualBoundingBoxAscent - box.top;
        return { s, w: sr.width, x: sr.left - box.left, y, edges };
      });
      const maxX = innerWidth - box.left - 6; // never past the viewport edge
      cursor.style.height = `${m.actualBoundingBoxAscent}px`;

      const show = (ln: number, n: number) => {
        const L = lines[ln];
        // a little allowance so the newest letter's ink is never shaved by tight tracking
        const edge = n ? L.edges[n] + em * 0.02 : 0;
        L.s.style.clipPath = `inset(-25% ${Math.max(0, L.w - edge)}px -25% -10%)`;
        const x = n ? L.edges[n] + em * 0.035 : L.edges[0] - em * 0.06;
        cursor.style.translate = `${Math.min(L.x + x, maxX)}px ${L.y}px`;
      };

      show(0, 0);
      show(1, 0);
      show(0, 0); // cursor waits at the start of the first line
      h.classList.add("cursor-on");
      let t = START;
      for (let n = 1; n <= lines[0].edges.length - 1; n++) {
        const k = n;
        at(t, () => show(0, k));
        t += FIRST[n - 1] ?? GAP;
      }
      t += PAUSE - GAP;
      at(t - PAUSE * 0.7, () => {
        h.classList.add("cursor-jump");
        show(1, 0);
      });
      at(t, () => h.classList.remove("cursor-jump"));
      for (let n = 1; n <= lines[1].edges.length - 1; n++) {
        const k = n;
        at(t, () => show(1, k));
        t += LAST[n - 1] ?? GAP;
      }
      at(t, () => h.classList.add("cursor-blink"));
      at(t + HOLD, () => h.classList.add("cursor-gone"));
      at(t + HOLD + GONE, finish);
    };

    // wait for the display font (preloaded, so normally instant), but never long
    let started = false;
    const go = () => {
      if (!started) {
        started = true;
        run();
      }
    };
    document.fonts?.ready.then(go);
    at(700, go);
    if (!document.fonts) go();

    return () => {
      finish();
      endIntro();
    };
  }, []);

  return (
    <h1 id="hero-name" className="hero-name" ref={ref}>
      <span className="line l1">
        <span>{first}</span>
      </span>{" "}
      <span className="line l2">
        <span>{last}</span>
      </span>
      <span className="type-cursor" aria-hidden="true" />
    </h1>
  );
}
