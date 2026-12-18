"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/content/projects";

type Row = Pick<Project, "slug" | "title" | "discipline" | "type" | "year" | "cover">;

const GAP = 28; // px between the pointer and the preview
const EDGE = 16; // px kept clear of the viewport edges

// Editorial project list. With a mouse, one preview frame follows the pointer with
// a little inertia, sitting above and to the right of it so the hovered row's own
// title and details stay uncovered; it flips side near the viewport edges and only
// crossfades its image when the pointer moves to another row. Keyboard focus shows
// the same preview, held still beside the focused row. On touch screens and narrow
// windows each row shows its image inline instead (CSS).
export function ProjectIndex({ rows }: { rows: Row[] }) {
  const [active, setActive] = useState<number | null>(null);
  const preview = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0, tx: 0, ty: 0, raf: 0, placed: false });

  const desk = () => matchMedia("(hover: hover) and (min-width: 1024px)").matches;

  const step = () => {
    const p = pos.current;
    p.x += (p.tx - p.x) * 0.16;
    p.y += (p.ty - p.y) * 0.16;
    if (preview.current) preview.current.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
    // stop the loop once settled, rather than running every frame
    p.raf = Math.abs(p.tx - p.x) + Math.abs(p.ty - p.y) > 0.5 ? requestAnimationFrame(step) : 0;
  };
  const aim = (x: number, y: number) => {
    const el = preview.current;
    if (!el) return;
    const p = pos.current;
    const w = el.offsetWidth;
    const h = el.offsetHeight;
    p.tx = Math.max(EDGE, x + GAP + w > innerWidth - EDGE ? x - GAP - w : x + GAP);
    p.ty = y - GAP - h < EDGE ? Math.min(y + GAP, innerHeight - h - EDGE) : y - GAP - h;
    if (!p.placed) {
      // first placement: appear in place instead of sliding in from the corner
      p.x = p.tx;
      p.y = p.ty;
      p.placed = true;
    }
    if (!p.raf) p.raf = requestAnimationFrame(step);
  };

  useEffect(() => {
    if (!desk()) return;
    const p = pos.current;
    const onMove = (e: PointerEvent) => e.pointerType === "mouse" && aim(e.clientX, e.clientY);
    addEventListener("pointermove", onMove, { passive: true });
    return () => {
      removeEventListener("pointermove", onMove);
      cancelAnimationFrame(p.raf);
    };
  }, []);

  const leave = () => {
    setActive(null);
    pos.current.placed = false;
  };
  // keyboard: a still preview beside the focused row, at its right end
  const focusRow = (i: number, e: React.FocusEvent<HTMLAnchorElement>) => {
    setActive(i);
    if (!desk() || !e.currentTarget.matches(":focus-visible")) return;
    const r = e.currentTarget.getBoundingClientRect();
    pos.current.placed = false;
    aim(r.left + r.width * 0.62, r.top);
  };

  return (
    <div className={`index${active !== null ? " has-active" : ""}`} onPointerLeave={leave}>
      <ol className="index-list" data-reveal="rule index">
        {rows.map((p, i) => (
          <li key={p.slug} className={active === i ? "active" : undefined}>
            <Link
              href={`/work/${p.slug}`}
              className="index-row"
              onPointerEnter={() => setActive(i)}
              onFocus={(e) => focusRow(i, e)}
              onBlur={leave}
            >
              <span className="index-thumb" aria-hidden="true" data-reveal="image to-top">
                <Image src={p.cover.src} alt="" width={p.cover.width} height={p.cover.height} sizes="92vw" />
              </span>
              <span className="index-no mono">{String(i + 1).padStart(2, "0")}</span>
              <span className="index-title">
                <span>{p.title}</span>
              </span>
              <span className="index-disc">{p.discipline}</span>
              <span className="index-type mono">{p.type}</span>
              <span className="index-year mono">
                {p.year ?? (
                  <>
                    <span aria-hidden="true">—</span>
                    <span className="visually-hidden">Year not listed</span>
                  </>
                )}
              </span>
              <span className="index-arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </li>
        ))}
      </ol>
      <div className={`index-preview${active !== null ? " on" : ""}`} ref={preview} aria-hidden="true">
        {rows.map((p, i) => (
          <div
            key={p.slug}
            className={`preview-card${active === i ? " on" : ""}`}
            data-vt-cover={p.slug}
            style={{ viewTransitionName: active === i ? `cover-${p.slug}` : undefined }}
          >
            <Image src={p.cover.src} alt="" width={p.cover.width} height={p.cover.height} sizes="400px" />
          </div>
        ))}
      </div>
    </div>
  );
}
