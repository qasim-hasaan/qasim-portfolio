"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import type { recognition } from "@/content/profile";

type Item = (typeof recognition)[number];

// Recognition list with each certificate shown as a print; clicking opens it
// full size in a native <dialog> (Esc, focus return and backdrop come for free).
export function Certificates({ items }: { items: Item[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<Item | null>(null);
  const show = (r: Item) => {
    setOpen(r);
    dialog.current?.showModal();
  };

  return (
    <>
      <ul className="certs">
        {items.map((r, i) => (
          <li key={r.title + r.detail} data-reveal>
            <button type="button" className="cert-print" onClick={() => show(r)} style={{ "--r": `${i % 2 ? 1.5 : -1.5}deg` } as React.CSSProperties}>
              <Image src={r.image.src} alt="" width={r.image.width} height={r.image.height} sizes="(max-width: 600px) 90vw, 300px" />
              <span className="visually-hidden">View certificate: {r.detail}</span>
            </button>
            <div className="cert-text">
              <p className="row-title">{r.detail}</p>
              <p>
                <em>{r.title}</em>
              </p>
              <p>{r.issuer}</p>
              <p className="mono dim">
                {r.year} · {r.category}
              </p>
              <button type="button" className="mono text-link cert-open" onClick={() => show(r)}>
                View certificate ↗
              </button>
            </div>
          </li>
        ))}
      </ul>
      <dialog ref={dialog} className="cert-dialog" onClose={() => setOpen(null)} onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}>
        {open && (
          <figure>
            <Image src={open.image.src} alt={`${open.title}: ${open.detail}, ${open.issuer}, ${open.year}`} width={open.image.width} height={open.image.height} sizes="92vw" />
            <figcaption className="mono">
              <span>
                {open.title} — {open.detail}, {open.year}
              </span>
              <button type="button" onClick={() => dialog.current?.close()} autoFocus>
                Close ✕
              </button>
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  );
}
