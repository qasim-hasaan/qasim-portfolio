"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export type Print = {
  href: string;
  title: string;
  caption: string;
  portrait?: boolean;
  image: { src: string; width: number; height: number };
};

// Each print keeps its own small offset and rotation as it moves through the deck.
const ROT = [-4, 3, -2, 4.5, -3];
const OFF: [number, number][] = [[-6, 4], [8, -6], [-3, -8], [10, 6], [-8, -2]];
const SPEED = 500; // matches --t-stack
const FLING = 60; // px of horizontal drag that counts as a swipe

// A deck of photographic prints. prints[0] starts on top. Next sends the top
// print to the back, previous brings the bottom one forward; drag or swipe the
// top print to send it on. Only the top print is focusable and clickable.
export function PrintStack({ prints }: { prints: Print[] }) {
  const n = prints.length;
  const [cur, setCur] = useState(0);
  const [anim, setAnim] = useState<{ i: number; kind: "leaving" | "entering" | "settling"; dir?: number } | null>(null);
  const [drag, setDrag] = useState<{ dx: number; dy: number } | null>(null);
  const [said, setSaid] = useState("");
  const busy = useRef(false);
  const start = useRef<{ x: number; y: number; moved: boolean } | null>(null);
  const refocus = useRef(false);
  const links = useRef<(HTMLAnchorElement | null)[]>([]);

  const reduce = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const announce = (i: number) => setSaid(`Print ${i + 1} of ${n}: ${prints[i].title}, ${prints[i].caption}`);

  // depth 0 = top
  const depth = (i: number) => (i - cur + n) % n;

  const finish = (fn: () => void, ms: number) =>
    setTimeout(() => {
      fn();
      busy.current = false;
    }, ms);

  const next = (dir = 1) => {
    if (busy.current) return; // ignore input while a print is moving
    busy.current = true;
    const top = cur;
    const nextI = (cur + 1) % n;
    refocus.current = links.current[top] === document.activeElement || refocus.current;
    if (reduce()) {
      setDrag(null);
      setCur(nextI);
      announce(nextI);
      busy.current = false;
      return;
    }
    setAnim({ i: top, kind: "leaving", dir });
    finish(() => {
      setDrag(null);
      setCur(nextI);
      setAnim({ i: top, kind: "settling" });
      announce(nextI);
    }, SPEED);
  };

  const prev = () => {
    if (busy.current) return;
    busy.current = true;
    const p = (cur - 1 + n) % n;
    refocus.current = links.current[cur] === document.activeElement || refocus.current;
    setCur(p);
    announce(p);
    if (reduce()) {
      busy.current = false;
      return;
    }
    setAnim({ i: p, kind: "entering" });
    finish(() => setAnim(null), SPEED);
  };

  // keep keyboard focus on whichever print is now on top
  useEffect(() => {
    if (refocus.current) {
      links.current[cur]?.focus({ preventScroll: true });
      refocus.current = false;
    }
  }, [cur]);

  // pointer: drag the top print; a long enough horizontal drag sends it on
  const onDown = (e: React.PointerEvent) => {
    if (e.button !== 0 || busy.current) return;
    start.current = { x: e.clientX, y: e.clientY, moved: false };
  };
  const onMove = (e: React.PointerEvent) => {
    const s = start.current;
    if (!s) return;
    const dx = e.clientX - s.x;
    const dy = e.clientY - s.y;
    if (!s.moved) {
      if (Math.hypot(dx, dy) < 6) return;
      // a mostly vertical touch drag is a scroll, not a swipe
      if (e.pointerType !== "mouse" && Math.abs(dy) > Math.abs(dx)) {
        start.current = null;
        return;
      }
      s.moved = true;
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    }
    setDrag({ dx, dy: dy * 0.4 });
  };
  const onUp = (e: React.PointerEvent) => {
    const s = start.current;
    if (!s?.moved) {
      start.current = null;
      return;
    }
    const dx = e.clientX - s.x;
    if (Math.abs(dx) > FLING) next(Math.sign(dx));
    else setDrag(null);
    // keep `moved` until the click event has been cancelled
    setTimeout(() => (start.current = null), 0);
  };
  const onClick = (e: React.MouseEvent) => {
    if (start.current?.moved) e.preventDefault();
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    }
  };

  return (
    <div className="stack" role="group" aria-roledescription="carousel" aria-label="Prints of my work" onKeyDown={onKey}>
      <ul className="stack-prints">
        {prints.map((p, i) => {
          const d = depth(i);
          const top = d === 0;
          const a = anim?.i === i ? anim : null;
          const style = {
            "--x": `${OFF[i % OFF.length][0]}px`,
            "--y": `${OFF[i % OFF.length][1]}px`,
            "--r": `${ROT[i % ROT.length]}deg`,
            "--dir": a?.dir ?? 1,
            ...(top && drag ? { "--dx": `${drag.dx}px`, "--dy": `${drag.dy}px` } : {}),
            zIndex: n - d,
          } as React.CSSProperties;
          return (
            <li
              key={p.image.src}
              className={["print", p.portrait && "portrait", top && "top", top && drag && !a && "dragging", a?.kind].filter(Boolean).join(" ")}
              style={style}
              inert={!top}
              {...(top ? { onPointerDown: onDown, onPointerMove: onMove, onPointerUp: onUp, onPointerCancel: onUp } : {})}
            >
              <Link
                href={p.href}
                ref={(el) => {
                  links.current[i] = el;
                }}
                onClick={onClick}
                draggable={false}
                aria-label={`${p.title}: ${p.caption}. Print ${i + 1} of ${n}`}
              >
                <Image
                  src={p.image.src}
                  alt=""
                  width={p.image.width}
                  height={p.image.height}
                  sizes={p.portrait ? "(max-width: 600px) 40vw, 16vw" : "(max-width: 600px) 80vw, (max-width: 1200px) 40vw, 26vw"}
                  // every print is visible in the hero, so none is lazy; only the top one is high priority
                  {...(i === 0 ? { priority: true } : { loading: "eager" as const })}
                  draggable={false}
                />
                <span className="print-caption mono" aria-hidden="true">
                  {p.title} — {p.caption}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="stack-ctrl mono">
        <p className="stack-count" aria-hidden="true">
          <b>{String(cur + 1).padStart(2, "0")}</b> / {String(n).padStart(2, "0")}
        </p>
        <div className="stack-btns">
          <button type="button" onClick={prev} aria-label="Previous print">
            ←
          </button>
          <button type="button" onClick={() => next()} aria-label="Next print">
            →
          </button>
        </div>
        <p className="visually-hidden" aria-live="polite">
          {said}
        </p>
      </div>
    </div>
  );
}
