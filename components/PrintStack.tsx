"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";

export type Print = {
  href: string;
  title: string;
  caption: string;
  image?: { src: string; alt: string; width: number; height: number };
  figures?: string[]; // typographic print for projects without screenshots
};

const ROTATIONS = [-7, 5, -3, 8, -5, 3];
const OFFSETS: [number, number][] = [[-18, 10], [22, -14], [-6, -26], [30, 18], [4, 6], [-26, -6]];

// A stack of photographic prints: drag any print, click one to open it,
// or deal the top print to the back. Every print is a plain link underneath.
export function PrintStack({ prints }: { prints: Print[] }) {
  // order[i] = index into prints; the last one is on top
  const [order, setOrder] = useState(() => prints.map((_, i) => i));
  const [moved, setMoved] = useState<Record<number, [number, number]>>({});
  const [dealing, setDealing] = useState<number | null>(null);
  const drag = useRef<{ i: number; x: number; y: number; ox: number; oy: number; dist: number } | null>(null);
  const top = order[order.length - 1];

  const raise = (i: number) => setOrder((o) => [...o.filter((n) => n !== i), i]);

  const onDown = (i: number) => (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    const [ox, oy] = moved[i] ?? [0, 0];
    drag.current = { i, x: e.clientX, y: e.clientY, ox, oy, dist: 0 };
    raise(i);
  };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    d.dist = Math.max(d.dist, Math.hypot(dx, dy));
    if (d.dist < 4) return;
    // capture only once it is a real drag, so a plain click still reaches the link
    const el = e.currentTarget as HTMLElement;
    if (!el.hasPointerCapture(e.pointerId)) el.setPointerCapture(e.pointerId);
    setMoved((m) => ({ ...m, [d.i]: [d.ox + dx, d.oy + dy] }));
  };
  const onUp = () => {
    // keep drag info until the click event decides whether this was a drag
    setTimeout(() => (drag.current = null), 0);
  };
  const onClick = (e: React.MouseEvent) => {
    if (drag.current && drag.current.dist > 6) e.preventDefault();
  };

  const deal = () => {
    if (dealing !== null) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    setDealing(top);
    setTimeout(
      () => {
        setOrder((o) => [o[o.length - 1], ...o.slice(0, -1)]);
        setDealing(null);
      },
      reduce ? 0 : 420,
    );
  };

  return (
    <div className="stack" aria-label="Selected work, as a stack of prints">
      <ul className="stack-prints">
        {prints.map((p, i) => {
          const [mx, my] = moved[i] ?? [0, 0];
          const [ox, oy] = OFFSETS[i % OFFSETS.length];
          const style = {
            "--x": `${ox + mx}px`,
            "--y": `${oy + my}px`,
            "--r": `${ROTATIONS[i % ROTATIONS.length]}deg`,
            zIndex: order.indexOf(i) + 1,
          } as React.CSSProperties;
          return (
            <li
              key={p.href + i}
              className={`print${dealing === i ? " dealing" : ""}${drag.current?.i === i ? " dragging" : ""}`}
              style={style}
              onPointerDown={onDown(i)}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onUp}
            >
              <Link href={p.href} onClick={onClick} draggable={false} aria-label={`${p.title}: ${p.caption}`}>
                <span className="print-face">
                  {p.image ? (
                    <Image
                      src={p.image.src}
                      alt=""
                      width={p.image.width}
                      height={p.image.height}
                      sizes="(max-width: 700px) 60vw, 26vw"
                      priority={i === prints.length - 1}
                      draggable={false}
                    />
                  ) : (
                    <span className="print-type" aria-hidden="true">
                      <span>{p.title}</span>
                      {p.figures?.map((f) => <b key={f}>{f}</b>)}
                    </span>
                  )}
                </span>
                <span className="print-caption mono" aria-hidden="true">
                  {p.title} — {p.caption}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="stack-bar mono">
        <p aria-live="polite">
          <span className="dim">On top: </span>
          <Link href={prints[top].href}>{prints[top].title} ↗</Link>
        </p>
        <button type="button" onClick={deal}>
          Next print
        </button>
      </div>
    </div>
  );
}
