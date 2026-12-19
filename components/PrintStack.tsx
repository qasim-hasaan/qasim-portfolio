"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Digits } from "./Reveal";

export type Print = {
  href: string;
  title: string;
  portrait?: boolean; // pinned, with no caption
  image: { src: string; width: number; height: number };
};

// Each print keeps its own small offset and rotation as it moves through the deck.
const ROT = [-4, 3, -2, 4.5, -3];
const OFF: [number, number][] = [[-6, 4], [8, -6], [-3, -8], [10, 6], [-8, -2]];
const SPEED = 700; // matches --d-print in motion.css
const SWAP = 0.55; // the moving print passes behind (or in front of) the deck here
const DEAL = 2400; // the opening deal is over by then
const FLING = 60; // px of horizontal drag that counts as a swipe
const TILT = 2.5; // max pointer tilt, degrees

// A deck of photographic prints on a desk. prints[0] starts on top. Next lifts the
// top print, slides it aside and tucks it under the deck; previous draws the
// bottom one out and lays it on top. Drag or swipe the top print to send it on.
// Only the top print is focusable and clickable. Input during a move is ignored,
// so rapid clicks can never scramble the order.
export function PrintStack({ prints }: { prints: Print[] }) {
  const n = prints.length;
  const [cur, setCur] = useState(0);
  const [back, setBack] = useState(false); // last move was "previous": digits roll down
  const [dealt, setDealt] = useState(false);
  const [anim, setAnim] = useState<{ i: number; kind: "to-back" | "to-front"; dir: number } | null>(null);
  const [drag, setDrag] = useState<{ dx: number; dy: number } | null>(null);
  const [said, setSaid] = useState("");
  const busy = useRef(false);
  const start = useRef<{ x: number; y: number; moved: boolean } | null>(null);
  const refocus = useRef(false);
  const links = useRef<(HTMLAnchorElement | null)[]>([]);
  const deck = useRef<HTMLUListElement>(null);
  const timers = useRef<number[]>([]);

  const reduce = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const announce = (i: number) => setSaid(`Print ${i + 1} of ${n}: ${prints[i].title}`);
  const later = (ms: number, fn: () => void) => timers.current.push(window.setTimeout(fn, ms));

  // depth 0 = top
  const depth = (i: number) => (i - cur + n) % n;

  useEffect(() => {
    const t = timers.current;
    const id = window.setTimeout(() => setDealt(true), DEAL);
    return () => {
      clearTimeout(id);
      t.forEach(clearTimeout);
    };
  }, []);

  const move = (to: number, kind: "to-back" | "to-front", i: number, dir: number) => {
    busy.current = true;
    setDealt(true);
    setBack(kind === "to-front");
    refocus.current = links.current[cur] === document.activeElement || refocus.current;
    if (reduce()) {
      setDrag(null);
      setCur(to);
      announce(to);
      busy.current = false;
      return;
    }
    setAnim({ i, kind, dir });
    // the order changes mid-move, while the print is beside the deck
    later(kind === "to-back" ? SPEED * SWAP : 0, () => {
      setDrag(null);
      setCur(to);
      announce(to);
    });
    later(SPEED, () => {
      setAnim(null);
      busy.current = false;
    });
  };

  const next = (dir = 1) => {
    if (busy.current) return; // ignore input while a print is moving
    move((cur + 1) % n, "to-back", cur, dir);
  };
  const prev = () => {
    if (busy.current) return;
    const p = (cur - 1 + n) % n;
    move(p, "to-front", p, -1);
  };

  // keep keyboard focus on whichever print is now on top
  useEffect(() => {
    if (refocus.current) {
      links.current[cur]?.focus({ preventScroll: true });
      refocus.current = false;
    }
  }, [cur]);

  // mouse only: the deck opens a little and tilts toward the pointer (rAF, no re-renders)
  const tilt = useRef({ raf: 0, x: 0, y: 0 });
  const fine = () => matchMedia("(hover: hover) and (pointer: fine)").matches && !reduce() && !document.documentElement.classList.contains("calm");
  const onEnter = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse" && fine()) deck.current?.classList.add("spread");
  };
  const onHover = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !fine() || !deck.current) return;
    const r = deck.current.getBoundingClientRect();
    tilt.current.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
    tilt.current.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
    if (!tilt.current.raf)
      tilt.current.raf = requestAnimationFrame(() => {
        tilt.current.raf = 0;
        const el = deck.current;
        if (!el) return;
        el.style.setProperty("--ry", `${(tilt.current.x * TILT).toFixed(2)}deg`);
        el.style.setProperty("--rx", `${(-tilt.current.y * TILT * 0.8).toFixed(2)}deg`);
      });
  };
  const onExit = () => {
    cancelAnimationFrame(tilt.current.raf);
    tilt.current.raf = 0;
    deck.current?.classList.remove("spread");
    deck.current?.style.removeProperty("--rx");
    deck.current?.style.removeProperty("--ry");
  };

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
      setDealt(true);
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
    else setDrag(null); // a partial swipe springs back (CSS transition)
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
    <div
      className={dealt ? "stack" : "stack deal"}
      role="group"
      aria-roledescription="carousel"
      aria-label="Prints of my work"
      onKeyDown={onKey}
    >
      <ul className="stack-prints" ref={deck} onPointerEnter={onEnter} onPointerMove={onHover} onPointerLeave={onExit}>
        {prints.map((p, i) => {
          const d = depth(i);
          const top = d === 0;
          const a = anim?.i === i ? anim : null;
          const style = {
            "--x": `${OFF[i % OFF.length][0]}px`,
            "--y": `${OFF[i % OFF.length][1]}px`,
            "--r": `${ROT[i % ROT.length]}deg`,
            "--d": d,
            "--k": n - 1 - i, // deal order: the bottom print lands first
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
                aria-label={`${p.title}. Print ${i + 1} of ${n}`}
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
                {!p.portrait && (
                  <span className="print-caption mono" aria-hidden="true">
                    {p.title}
                  </span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="stack-ctrl mono">
        <p className="stack-count" aria-hidden="true">
          <b>
            <Digits value={String(cur + 1).padStart(2, "0")} down={back} />
          </b>{" "}
          / {String(n).padStart(2, "0")}
        </p>
        <div className="stack-btns">
          <button type="button" onClick={prev} aria-label="Previous print">
            <span>←</span>
          </button>
          <button type="button" onClick={() => next()} aria-label="Next print">
            <span>→</span>
          </button>
        </div>
        <p className="visually-hidden" aria-live="polite">
          {said}
        </p>
      </div>
    </div>
  );
}
