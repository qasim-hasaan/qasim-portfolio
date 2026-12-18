import { Fragment } from "react";

// Markup helpers for the reveal system in app/motion.css. They only add spans:
// without JS, or with reduced motion, the text renders exactly as written.

// A clipping mask whose content rises into place. `step` staggers masks in one heading.
export function M({ children, step = 0 }: { children: React.ReactNode; step?: number }) {
  return (
    <span className="m" style={step ? ({ "--j": step } as React.CSSProperties) : undefined}>
      <span>{children}</span>
    </span>
  );
}

// Words wrapped for the line reveal: Motion numbers each word by its visual line
// (recomputed when fonts load), so whole lines rise together without splitting letters.
export function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          <span className="w">
            <span>{w}</span>
          </span>
        </Fragment>
      ))}
    </>
  );
}

// Text rollover: the label slides up and an identical copy, hidden from assistive
// technology, rises in from below. The accessible name stays the plain label.
export function Roll({ children }: { children: string }) {
  return (
    <span className="roll">
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  );
}

// Digits that roll vertically when they change: each digit is keyed by its value,
// so only the digits that changed remount and play the roll.
export function Digits({ value, down }: { value: string; down?: boolean }) {
  return (
    <span className={down ? "digits down" : "digits"}>
      {[...value].map((c, i) => (
        <span key={`${i}${c}`} className="digit">
          {c}
        </span>
      ))}
    </span>
  );
}
