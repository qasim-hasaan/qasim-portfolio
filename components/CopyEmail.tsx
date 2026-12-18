"use client";
import { useEffect, useRef, useState } from "react";

// Copies the address; says "Copied" only if the clipboard write really succeeded.
export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<"idle" | "done" | "failed">("idle");
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setState("done");
    } catch {
      setState("failed");
    }
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 1800);
  };
  return (
    <button type="button" className="copy-btn mono" onClick={copy} data-done={state === "done" ? "" : undefined}>
      <svg className="copy-icon" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
        <g className="copy-sheets" fill="none" stroke="currentColor" strokeWidth="1.3">
          <rect x="5" y="5" width="8.5" height="8.5" rx="1" />
          <path d="M3 10.5V3.5a1 1 0 0 1 1-1h6.5" />
        </g>
        <path className="copy-check" d="M3 8.5l3.2 3.2L13 4.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" pathLength="1" />
      </svg>
      <span aria-live="polite">{state === "done" ? "Copied" : state === "failed" ? "Couldn’t copy" : "Copy email"}</span>
    </button>
  );
}
