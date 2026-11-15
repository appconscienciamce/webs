"use client";

import { useEffect, useState } from "react";
import type { OsCopy } from "@/content/types";
import { eventMoment, timeLeft } from "@/lib/countdown";
import { SystemClock } from "./system-clock";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Where the clock is: a live countdown to the first session, by the second. Once it has
 * started, which live day it is; after the last day, the clock again. Client only: a static
 * page would keep the time it was built.
 */
export function SystemCountdown({
  dates,
  copy,
}: {
  dates: { start: string; end: string; startsAt: string };
  copy: OsCopy["countdown"];
}) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const left = now ? timeLeft(dates.startsAt, now) : { days: 0, hours: 0, minutes: 0, seconds: 0 };

  if (left) {
    const { units } = copy;
    const parts: [string, string][] = [
      ...(left.days > 0 ? [[String(left.days), units.d] as [string, string]] : []),
      [pad(left.hours), units.h],
      [pad(left.minutes), units.m],
      [pad(left.seconds), units.s],
    ];
    // Read once a minute is enough for a screen reader: the seconds stay visual.
    const spoken = `${copy.startsIn} ${parts.slice(0, -1).map(([n, u]) => n + u).join(" ")}`;
    return (
      <span className="sys-pill sys-pill--count" role="timer" aria-label={now ? spoken : undefined} data-pending={now ? undefined : ""}>
        <span aria-hidden className="sys-pill-dot" />
        <span aria-hidden className="sys-pill-text">
          <span className="sys-pill-label">{copy.startsIn}</span>
          <span className="sys-pill-value">
            {parts.map(([n, u]) => (
              <span key={u} className="sys-pill-seg">
                {n}
                <span className="sys-pill-seg-unit">{u}</span>
              </span>
            ))}
          </span>
        </span>
      </span>
    );
  }

  const moment = eventMoment(dates, now!);
  if (moment.phase !== "live") return <SystemClock />;

  return (
    <span className="sys-pill" role="timer" aria-label={`${copy.today} ${copy.day} ${moment.day}`}>
      <span aria-hidden className="sys-pill-dot" />
      <span aria-hidden className="sys-pill-text">
        <span className="sys-pill-label">{copy.today}</span>
        <span className="sys-pill-value">{`${copy.day} ${moment.day}`}</span>
      </span>
    </span>
  );
}
