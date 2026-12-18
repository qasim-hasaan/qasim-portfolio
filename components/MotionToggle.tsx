"use client";
import { useEffect, useState } from "react";

// Pauses the site's looping decorative motion (the availability dot) and the
// pointer and scroll effects; remembered on this device. The class is applied in
// the head before paint, so a paused preference never flashes motion.
export function MotionToggle() {
  const [calm, setCalm] = useState(false);
  useEffect(() => setCalm(document.documentElement.classList.contains("calm")), []);
  const toggle = () => {
    const v = !calm;
    setCalm(v);
    document.documentElement.classList.toggle("calm", v);
    try {
      localStorage.setItem("calm", v ? "1" : "");
    } catch {}
  };
  return (
    <button type="button" className="calm-btn" aria-pressed={calm} onClick={toggle}>
      Pause decorative motion
    </button>
  );
}
