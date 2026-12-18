"use client";
import Image from "next/image";
import { useRef, useState } from "react";

type Props = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  className?: string;
  label?: string; // accessible name of the button; must start with its visible text
  children: React.ReactNode; // the thumbnail (image with alt="") or a short text
};

// Wraps a thumbnail in a button that opens the full image in a native <dialog>
// (Escape, focus return and inert background come with it).
export function Zoomable({ src, alt, width, height, caption, className, label, children }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const close = () => dialog.current?.close();

  return (
    <>
      <button
        type="button"
        className={`zoom ${className ?? ""}`}
        aria-label={label ?? `Enlarge image: ${alt}`}
        onClick={() => {
          setOpen(true);
          dialog.current?.showModal();
        }}
      >
        {children}
      </button>
      <dialog ref={dialog} className="lightbox" aria-label={alt} onClose={() => setOpen(false)} onClick={(e) => e.target === e.currentTarget && close()}>
        {open && (
          <figure>
            <Image src={src} alt={alt} width={width} height={height} sizes="96vw" quality={90} loading="eager" />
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
