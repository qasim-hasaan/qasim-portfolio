"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Number each word of a [data-reveal~=lines] block by its visual line.
function numberLines(el: HTMLElement) {
  let line = -1;
  let top = -Infinity;
  el.querySelectorAll<HTMLElement>(".w").forEach((w) => {
    if (w.offsetTop > top + 2) {
      line++;
      top = w.offsetTop;
    }
    w.style.setProperty("--l", String(line));
  });
}

// Drives the reveal system in app/motion.css: [data-reveal] elements get .in
// once, when about 12% of the viewport above the fold reaches them; anything
// already scrolled past (anchor jumps, fast scrolling) is resolved at once.
// [data-ambient] elements get .live only while on screen, so decorative loops
// stop off-screen. Without html.motion nothing here hides anything.
export function Motion() {
  const path = usePathname();
  useEffect(() => {
    (window as unknown as { __motion: number }).__motion = 1;
    const amb = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("live", e.isIntersecting)));
    document.querySelectorAll("[data-ambient]").forEach((el) => amb.observe(el));
    if (!document.documentElement.classList.contains("motion")) return () => amb.disconnect();

    const els = [...document.querySelectorAll<HTMLElement>("[data-reveal]:not(.in)")];
    els.forEach((el) => {
      if (el.matches("[data-reveal~=kids], [data-reveal~=rows], [data-reveal~=rule], [data-reveal~=flow]"))
        [...el.children].forEach((c, i) => (c as HTMLElement).style.setProperty("--i", String(i)));
    });
    const lines = () => els.forEach((el) => !el.classList.contains("in") && el.matches("[data-reveal~=lines]") && numberLines(el));
    lines();
    document.fonts?.ready.then(lines);

    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting || e.boundingClientRect.bottom < 0) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -12% 0px" },
    );
    els.forEach((el) => io.observe(el));
    // a jump to an anchor resolves everything above the destination
    const flush = () =>
      els.forEach((el) => {
        if (el.getBoundingClientRect().top < innerHeight) {
          el.classList.add("in");
          io.unobserve(el);
        }
      });
    addEventListener("hashchange", flush);
    addEventListener("resize", lines, { passive: true });
    return () => {
      io.disconnect();
      amb.disconnect();
      removeEventListener("hashchange", flush);
      removeEventListener("resize", lines);
    };
  }, [path]);
  return null;
}
