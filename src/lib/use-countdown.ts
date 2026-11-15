"use client";

import { useEffect, useState } from "react";
import { bootcamp } from "@/content/bootcamp";
import { eventMoment, timeLeft, type EventMoment, type TimeLeft } from "./countdown";

export type CountdownState =
  /** Before the first render on the client: the server cannot know the time. */
  | { phase: "pending" }
  | { phase: "before"; left: TimeLeft }
  | { phase: "live"; day: number }
  | { phase: "over" };

/** Where the bootcamp stands right now, refreshed every second. */
export function useCountdown(): CountdownState {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  if (!now) return { phase: "pending" };
  const dates = bootcamp.offer.eventDates;
  const left = timeLeft(dates.startsAt, now);
  if (left) return { phase: "before", left };
  const moment: EventMoment = eventMoment(dates, now);
  return moment.phase === "live" ? { phase: "live", day: moment.day } : { phase: "over" };
}

export const pad2 = (n: number) => String(n).padStart(2, "0");
