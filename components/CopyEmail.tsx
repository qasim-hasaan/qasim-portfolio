"use client";
import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<"idle" | "done" | "failed">("idle");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setState("done");
    } catch {
      setState("failed");
    }
    setTimeout(() => setState("idle"), 2400);
  };
  return (
    <button type="button" className="copy-btn mono" onClick={copy} data-done={state === "done" ? "" : undefined}>
      <span aria-live="polite">{state === "done" ? "Copied ✓" : state === "failed" ? "Couldn’t copy" : "Copy email"}</span>
    </button>
  );
}
