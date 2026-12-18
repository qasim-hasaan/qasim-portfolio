"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/content/projects";

type Row = Pick<Project, "slug" | "title" | "discipline" | "type" | "year" | "cover">;

// Editorial project list. With a mouse, a preview follows the pointer but is
// kept inside the viewport, flipping to the left of the cursor near the edge.
// On touch screens and narrow windows each row shows its image inline (CSS).
export function ProjectIndex({ rows }: { rows: Row[] }) {
  const [active, setActive] = useState<number | null>(null);
  const preview = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0, tx: 0, ty: 0, raf: 0, placed: false });

  useEffect(() => {
    if (!matchMedia("(hover: hover) and (min-width: 1024px)").matches) return;
    const p = pos.current;
    const step = () => {
      p.x += (p.tx - p.x) * 0.2;
      p.y += (p.ty - p.y) * 0.2;
      if (preview.current) preview.current.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
      // stop the loop once settled, rather than running every frame
      p.raf = Math.abs(p.tx - p.x) + Math.abs(p.ty - p.y) > 0.5 ? requestAnimationFrame(step) : 0;
    };
    const onMove = (e: PointerEvent) => {
      const el = preview.current;
      if (!el) return;
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      const gap = 24;
      const x = e.clientX + gap + w > innerWidth - 16 ? e.clientX - gap - w : e.clientX + gap;
      p.tx = Math.max(16, x);
      p.ty = Math.min(Math.max(16, e.clientY - h / 2), innerHeight - h - 16);
      if (!p.placed) {
        // first move: appear in place instead of sliding in from the corner
        p.x = p.tx;
        p.y = p.ty;
        p.placed = true;
      }
      if (!p.raf) p.raf = requestAnimationFrame(step);
    };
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

  return (
    <div className={`index${active !== null ? " has-active" : ""}`} onPointerLeave={leave}>
      <ol className="index-list">
        {rows.map((p, i) => (
          <li key={p.slug} className={active === i ? "active" : undefined}>
            <Link href={`/work/${p.slug}`} className="index-row" onPointerEnter={() => setActive(i)}>
              <span className="index-thumb" aria-hidden="true">
                <Image src={p.cover.src} alt="" width={p.cover.width} height={p.cover.height} sizes="92vw" />
              </span>
              <span className="index-no mono">{String(i + 1).padStart(2, "0")}</span>
              <span className="index-title">{p.title}</span>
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
      <div className="index-preview" ref={preview} aria-hidden="true">
        {rows.map((p, i) => (
          <div key={p.slug} className={`preview-card${active === i ? " on" : ""}`}>
            <Image src={p.cover.src} alt="" width={p.cover.width} height={p.cover.height} sizes="400px" />
          </div>
        ))}
      </div>
    </div>
  );
}
