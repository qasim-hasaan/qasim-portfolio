"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/content/projects";

type Row = Pick<Project, "slug" | "title" | "category" | "year" | "type" | "cover" | "theme">;

// Typographic project list. With a mouse, a preview follows the pointer;
// on touch screens each row shows its image inline instead (CSS).
export function ProjectIndex({ rows }: { rows: Row[] }) {
  const [active, setActive] = useState<number | null>(null);
  const preview = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!matchMedia("(hover: hover)").matches) return;
    const pos = { x: 0, y: 0 };
    let raf = 0;
    const onMove = (e: PointerEvent) => (target.current = { x: e.clientX, y: e.clientY });
    const loop = () => {
      const t = target.current;
      pos.x += (t.x - pos.x) * 0.16;
      pos.y += (t.y - pos.y) * 0.16;
      if (preview.current) preview.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    addEventListener("pointermove", onMove);
    raf = requestAnimationFrame(loop);
    return () => {
      removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className={`index${active !== null ? " has-active" : ""}`} onPointerLeave={() => setActive(null)}>
      <ol className="index-list">
        {rows.map((p, i) => (
          <li key={p.slug} className={active === i ? "active" : undefined}>
            <Link
              href={`/work/${p.slug}`}
              className="index-row"
              onPointerEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
            >
              <span className="index-no mono">{String(i + 1).padStart(2, "0")}</span>
              <span className="index-title">{p.title}</span>
              <span className="index-cat">{p.category}</span>
              <span className="index-meta mono">
                {p.type}
                <br />
                {p.year}
              </span>
              <span className={`index-thumb theme-${p.theme}`} aria-hidden="true">
                {p.cover ? (
                  <Image src={p.cover.src} alt="" width={p.cover.width} height={p.cover.height} sizes="92vw" />
                ) : (
                  <span className="thumb-type">{p.title}</span>
                )}
              </span>
            </Link>
          </li>
        ))}
      </ol>
      <div className="index-preview" ref={preview} aria-hidden="true">
        {rows.map((p, i) => (
          <div key={p.slug} className={`preview-card theme-${p.theme}${active === i ? " on" : ""}`}>
            {p.cover ? (
              <Image src={p.cover.src} alt="" width={p.cover.width} height={p.cover.height} sizes="420px" />
            ) : (
              <span className="thumb-type">{p.title}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
