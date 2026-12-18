"use client";
import { useEffect, useState } from "react";
import { profile } from "@/content/profile";
import { Digits } from "./Reveal";

const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: profile.timeZone });

// Bangkok time. Only the digits that change roll, once a minute at most.
export function Clock() {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, []);
  // Rendered only on the client so server and browser HTML never disagree.
  return (
    <time className="clock" suppressHydrationWarning>
      {now ? <Digits value={now} /> : "--:--"}
    </time>
  );
}
