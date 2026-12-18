"use client";
import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";

// Editorial page change through the View Transitions API: internal link clicks
// run the router navigation inside document.startViewTransition, so the old page
// lifts away while the new one comes in (styles in app/motion.css). A project
// cover that exists on both pages (view-transition-name "cover-<slug>") travels
// to its new place instead, and the page itself then only crossfades.
// Browsers without the API, reduced motion, modified clicks, new tabs, hash
// links and back/forward all keep the normal navigation.
export function PageTransitions() {
  const router = useRouter();
  const path = usePathname();
  const settle = useRef<(() => void) | null>(null);

  // the new route has committed: let the transition capture it
  useEffect(() => {
    settle.current?.();
    settle.current = null;
  }, [path]);

  useEffect(() => {
    if (!document.startViewTransition) return;
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const a = (e.target as Element).closest?.("a");
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      e.preventDefault(); // Next's Link skips its own navigation when the click is already handled

      const html = document.documentElement;
      const slug = (url.pathname.match(/^\/work\/([^/]+)/) ?? location.pathname.match(/^\/work\/([^/]+)/))?.[1];
      const cover = slug && document.querySelector(`[data-vt-cover="${slug}"]`);
      const shared = cover && cover.getBoundingClientRect().bottom > 0 && getComputedStyle(cover).opacity !== "0";
      html.dataset.vt = shared ? "shared" : "page";
      const t = document.startViewTransition(
        () =>
          new Promise<void>((resolve) => {
            settle.current = resolve;
            setTimeout(resolve, 2500); // never hold the page frozen on a slow network
            router.push(url.pathname + url.search + url.hash);
          }),
      );
      t.finished.finally(() => delete html.dataset.vt);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  return null;
}
