"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";

type Props = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  className?: string;
  label?: string; // accessible name of the button; must start with its visible text
  reveal?: string; // data-reveal tokens for the thumbnail frame (motion.css)
  children: React.ReactNode; // the thumbnail (image with alt="") or a short text
};

const OPEN = 480;
const CLOSE = 380;
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// Wraps a thumbnail in a button that opens the full image in a native modal
// <dialog> (Escape, focus containment, focus return and inert background come
// with it; motion.css locks page scroll while it is open). The image grows out of
// the thumbnail and, if the thumbnail is still on screen, returns into it.
export function Zoomable({ src, alt, width, height, caption, className, label, reveal, children }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const closing = useRef(false);

  // transform that puts the dialog's image over the thumbnail
  const fromThumb = () => {
    const d = dialog.current;
    const img = d?.querySelector("img");
    const thumb = button.current?.querySelector("img") ?? button.current;
    if (!d || !img || !thumb) return null;
    const t = thumb.getBoundingClientRect();
    if (t.bottom < 0 || t.top > innerHeight || !t.width) return null;
    const i = img.getBoundingClientRect();
    if (i.width < 40) return null; // not laid out: fall back to a plain fade
    const dr = d.getBoundingClientRect();
    const s = t.width / i.width;
    // scale about the dialog's top-left, then line the image up with the thumbnail
    return `translate(${t.left - (dr.left + (i.left - dr.left) * s)}px, ${t.top - (dr.top + (i.top - dr.top) * s)}px) scale(${s})`;
  };

  const show = () => {
    // render the image first, so the dialog can be measured before its first frame
    flushSync(() => setOpen(true));
    dialog.current?.showModal();
    if (reduced()) return;
    {
      const d = dialog.current;
      const from = fromThumb();
      if (!d) return;
      d.animate(
        from ? [{ transform: from, transformOrigin: "0 0" }, { transform: "none", transformOrigin: "0 0" }] : [{ opacity: 0, transform: "scale(0.96)" }, { opacity: 1, transform: "none" }],
        { duration: OPEN, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
      );
      d.querySelector("figcaption")?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, delay: OPEN * 0.6, fill: "backwards" });
    }
  };

  const close = () => {
    const d = dialog.current;
    if (!d?.open || closing.current) return;
    if (reduced()) return d.close();
    closing.current = true;
    d.classList.add("closing");
    const to = fromThumb();
    d.querySelector("figcaption")?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 120, fill: "forwards" });
    const a = d.animate(
      to ? [{ transform: "none", transformOrigin: "0 0" }, { transform: to, transformOrigin: "0 0" }] : [{ opacity: 1 }, { opacity: 0, transform: "scale(0.97)" }],
      { duration: CLOSE, easing: "cubic-bezier(0.65, 0, 0.35, 1)", fill: "forwards" },
    );
    const done = () => {
      a.cancel();
      d.classList.remove("closing");
      closing.current = false;
      d.close();
    };
    a.onfinish = done;
    a.oncancel = () => closing.current && done();
  };

  return (
    <>
      <button
        ref={button}
        type="button"
        className={`zoom ${className ?? ""}`}
        aria-label={label ?? `Enlarge image: ${alt}`}
        data-reveal={reveal}
        onClick={show}
      >
        {children}
      </button>
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label={alt}
        onClose={() => setOpen(false)}
        onCancel={(e) => {
          e.preventDefault(); // Escape: close with the same motion as the button
          close();
        }}
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        {open && (
          <figure>
            <Image
              src={src}
              alt={alt}
              width={width}
              height={height}
              sizes="96vw"
              quality={90}
              loading="eager"
              // sized from its proportions before it loads, so the dialog never resizes and can be measured
              style={{ width: `min(96vw, 1600px, calc((94vh - 52px) * ${(width / height).toFixed(4)}))`, aspectRatio: `${width} / ${height}` }}
            />
            <figcaption className="mono">
              <span>{caption ?? ""}</span>
              <button type="button" onClick={close} autoFocus>
                Close <span aria-hidden="true">✕</span>
              </button>
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  );
}
