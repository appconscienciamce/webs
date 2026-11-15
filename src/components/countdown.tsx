"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { bootcamp } from "@/content/bootcamp";
import { pad2, useCountdown } from "@/lib/use-countdown";

/**
 * While this panel is on screen, the countdown in the system bar steps aside
 * (`html[data-cd-hero]`), so the page shows one countdown at a time.
 */
function useHidesBarCountdown(enabled: boolean, shape: string) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!enabled || !el) return;
    const root = document.documentElement;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) root.dataset.cdHero = "";
      else delete root.dataset.cdHero;
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      delete root.dataset.cdHero;
    };
  }, [enabled, shape]);
  return ref;
}

/**
 * The time left until the first live session, by the second. Real, never simulated:
 * it counts to `offer.eventDates.startsAt`, says which live day it is during the event,
 * and disappears once it is over. `zones` goes under the tiles (the hour in each country);
 * the head then says the date alone.
 */
export function CountdownPanel({
  className = "",
  zones,
  hidesBar = false,
}: {
  className?: string;
  zones?: ReactNode;
  hidesBar?: boolean;
}) {
  const state = useCountdown();
  const copy = bootcamp.os.countdown;
  const { panel } = copy;
  const ref = useHidesBarCountdown(hidesBar, state.phase === "live" ? "live" : "count");

  if (state.phase === "over") return null;

  if (state.phase === "live") {
    return (
      <div ref={ref} className={`cd cd-live ${className}`} role="timer" aria-label={`${panel.live} · ${copy.day} ${state.day}`}>
        <p className="cd-head">
          <span aria-hidden className="cd-dot" />
          <span>{panel.live}</span>
        </p>
        <p className="cd-live-day">{`${copy.day} ${state.day} ${panel.of}`}</p>
      </div>
    );
  }

  const left = state.phase === "before" ? state.left : { days: 0, hours: 0, minutes: 0, seconds: 0 };
  const tiles = [
    { value: pad2(left.days), unit: left.days === 1 ? panel.units.dOne : panel.units.d },
    { value: pad2(left.hours), unit: panel.units.h },
    { value: pad2(left.minutes), unit: panel.units.m },
    { value: pad2(left.seconds), unit: panel.units.s },
  ];
  const spoken = `${panel.title} ${tiles
    .slice(0, 3)
    .map((t) => `${Number(t.value)} ${t.unit}`)
    .join(", ")}`;

  return (
    <div
      ref={ref}
      className={`cd ${className}`}
      role="timer"
      aria-label={state.phase === "pending" ? undefined : spoken}
      data-pending={state.phase === "pending" ? "" : undefined}
    >
      <p className="cd-head" aria-hidden>
        <span className="cd-dot" />
        <span>{panel.title}</span>
        <span className="cd-when">{zones ? panel.date : panel.when}</span>
      </p>
      <ol className="cd-tiles" aria-hidden>
        {tiles.map((tile) => (
          <li key={tile.unit} className="cd-tile">
            {/* A new key on every change replays the tick. */}
            <b key={tile.value}>{tile.value}</b>
            <span>{tile.unit}</span>
          </li>
        ))}
      </ol>
      {zones}
    </div>
  );
}

/** One line of the same countdown, for the sticky bar and the ticket. */
export function CountdownStrip({ className = "" }: { className?: string }) {
  const state = useCountdown();
  const copy = bootcamp.os.countdown;

  if (state.phase === "over") return null;

  if (state.phase === "live") {
    return (
      <p className={`cd-strip ${className}`}>
        <span aria-hidden className="cd-dot" />
        <span>{`${copy.panel.live} · ${copy.day} ${state.day}`}</span>
      </p>
    );
  }

  const left = state.phase === "before" ? state.left : { days: 0, hours: 0, minutes: 0, seconds: 0 };
  const { units } = copy;
  const value = [
    left.days > 0 ? `${left.days}${units.d}` : null,
    `${pad2(left.hours)}${units.h}`,
    `${pad2(left.minutes)}${units.m}`,
    `${pad2(left.seconds)}${units.s}`,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <p className={`cd-strip ${className}`} data-pending={state.phase === "pending" ? "" : undefined}>
      <span aria-hidden className="cd-dot" />
      <span>{copy.startsIn}</span>
      {/* The seconds are visual only: a screen reader gets the minutes. */}
      <span className="cd-strip-value" aria-hidden>
        {value}
      </span>
      <span className="sr-only">{value.split(" ").slice(0, -1).join(" ")}</span>
    </p>
  );
}
