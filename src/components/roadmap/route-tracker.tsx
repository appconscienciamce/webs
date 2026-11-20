"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { RoadmapPlan } from "@/lib/roadmap-portal";

type Route = RoadmapPlan["route"];

/** Copy strings with {n}, {total}, {done} placeholders: functions can't cross from server components. */
export interface RouteCopy {
  progress: string;
  todayLabel: string;
  dayOf: string;
  minutes: string;
  didIt: string;
  undo: string;
  doneState: string;
  pending: string;
  today: string;
  weekLabel: string;
  weekDone: string;
  weekProgress: string;
  day: string;
  close: string;
  open: string;
  streak: string;
  streakOne: string;
  celebrate: string;
  seeRoute: string;
  seeToday: string;
  finishedTitle: string;
  finishedText: string;
  finishedCta: string;
  emptyTitle: string;
  emptyText: string;
}

/** Day index -> ISO timestamp of when it was ticked. */
type Done = Record<number, string>;

const PROGRESS_EVENT = "mce-roadmap-progress";
/** Days 1-7, 8-14, 15-21 and 22-30, as day indexes. */
const WEEK_RANGES: [number, number][] = [
  [0, 7],
  [7, 14],
  [14, 21],
  [21, 30],
];

/** Same key logic as ever: keyed by the roadmap's generation date so a regenerated one starts clean. */
export const routeStorageKey = (storageKey: string) => `mce-roadmap:${storageKey}`;

const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_, k: string) => String(values[k] ?? ""));

/** Reads `{ [dayIndex]: isoTimestamp }`. An old array value (previous format) is ignored. */
function readSaved(key: string): Done {
  try {
    const raw = window.localStorage.getItem(key);
    const parsed: unknown = raw ? JSON.parse(raw) : {};
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    const done: Done = {};
    for (const [k, v] of Object.entries(parsed)) {
      const i = Number(k);
      if (Number.isInteger(i) && i >= 0 && typeof v === "string") done[i] = v;
    }
    return done;
  } catch {
    return {};
  }
}

const localDate = (iso: string): string | null => {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
};

/** Consecutive calendar dates with at least one tick, counted back from today (or yesterday). */
export function streakOf(done: Done, now = new Date()): number {
  const dates = new Set(Object.values(done).map(localDate).filter((d): d is string => d !== null));
  const cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const key = (d: Date) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
  if (!dates.has(key(cursor))) cursor.setDate(cursor.getDate() - 1);
  let streak = 0;
  while (dates.has(key(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

interface Progress {
  done: Done;
  count: number;
  /** First day not completed yet, or -1 when all are done. */
  current: number;
  streak: number;
  percent: number;
  toggle: (index: number) => string | null;
}

/** Progress of the route in this browser. Follows changes live, so the sidebar can show it. */
function useRouteProgress(storageKey: string, total: number): Progress {
  const key = routeStorageKey(storageKey);
  const [done, setDone] = useState<Done>({});

  useEffect(() => {
    const update = () => setDone(readSaved(key));
    update();
    window.addEventListener(PROGRESS_EVENT, update);
    window.addEventListener("storage", update);
    return () => {
      window.removeEventListener(PROGRESS_EVENT, update);
      window.removeEventListener("storage", update);
    };
  }, [key]);

  /** Returns the timestamp when a day was just ticked, null when it was unticked. */
  const toggle = useCallback(
    (index: number) => {
      const next = readSaved(key);
      let stamp: string | null = null;
      if (next[index]) delete next[index];
      else {
        stamp = new Date().toISOString();
        next[index] = stamp;
      }
      setDone(next);
      try {
        window.localStorage.setItem(key, JSON.stringify(next));
      } catch {
        // Private mode or blocked storage: the ticks still work for this visit.
      }
      window.dispatchEvent(new Event(PROGRESS_EVENT));
      return stamp;
    },
    [key],
  );

  const count = Array.from({ length: total }, (_, i) => i).filter((i) => done[i]).length;
  let current = -1;
  for (let i = 0; i < total; i += 1) {
    if (!done[i]) {
      current = i;
      break;
    }
  }
  return { done, count, current, streak: streakOf(done), percent: total ? Math.round((count / total) * 100) : 0, toggle };
}

export function ProgressRing({ percent, size = 84, label }: { percent: number; size?: number; label: string }) {
  const stroke = Math.max(5, Math.round(size / 12));
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div className="ring" style={{ width: size, height: size }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent} aria-label={label}>
      <svg viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        <circle className="ring-track" cx={size / 2} cy={size / 2} r={r} strokeWidth={stroke} />
        {/* At 0% a round-capped zero-length stroke still paints a dot (and its glow): draw nothing. */}
        {percent > 0 && (
        <circle
          className="ring-bar"
          cx={size / 2}
          cy={size / 2}
          r={r}
          strokeWidth={stroke}
          strokeDasharray={c}
          strokeDashoffset={c * (1 - percent / 100)}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
        )}
      </svg>
      <span className="ring-value" aria-hidden="true">
        {percent}
        <small>%</small>
      </span>
    </div>
  );
}

const streakLabel = (copy: RouteCopy, n: number) => (n === 1 ? copy.streakOne : fill(copy.streak, { n }));

/** Sidebar meter: ring, days done and streak. */
export function RouteMeter({ storageKey, total, copy, title }: { storageKey: string; total: number; copy: RouteCopy; title: string }) {
  const { count, percent, streak } = useRouteProgress(storageKey, total);
  const label = fill(copy.progress, { done: count, total });
  return (
    <div className="app-meter">
      <p className="app-meter-title">{title}</p>
      <div className="app-meter-body">
        <ProgressRing percent={percent} size={64} label={label} />
        <div>
          <p className="app-meter-label">{label}</p>
          {streak > 0 && <p className="app-meter-streak">{streakLabel(copy, streak)}</p>}
        </div>
      </div>
    </div>
  );
}

/** Home block: today's action, the first day not completed yet, with a big "Lo hice" button. */
export function TodayCard({ route, storageKey, copy }: { route: Route; storageKey: string; copy: RouteCopy }) {
  const total = route.days.length;
  const { done, count, current, streak, percent, toggle } = useRouteProgress(storageKey, total);
  const [burst, setBurst] = useState<{ n: number; week: boolean } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => void (timer.current && clearTimeout(timer.current)), []);

  const finished = total > 0 && current === -1;
  const day = current >= 0 ? route.days[current] : null;
  const label = fill(copy.progress, { done: count, total });

  const markDone = () => {
    if (current < 0) return;
    const stamp = toggle(current);
    if (!stamp) return;
    const range = WEEK_RANGES.find(([a, b]) => current >= a && current < b);
    const weekDone = !!range && Array.from({ length: range[1] - range[0] }, (_, k) => range[0] + k).every((i) => i === current || done[i]);
    setBurst({ n: current + 1, week: weekDone });
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setBurst(null), 2600);
  };

  if (total === 0) {
    return (
      <article className="portal-card today is-empty">
        <p className="today-empty-title">{copy.emptyTitle}</p>
        <p className="portal-card-text">{copy.emptyText}</p>
      </article>
    );
  }

  return (
    <article className={`portal-card today${finished ? " is-finished" : ""}`} aria-live="polite">
      <div className="today-main">
        <p className="portal-card-label">{finished ? copy.finishedTitle : `${copy.todayLabel} · ${fill(copy.dayOf, { n: current + 1, total })}`}</p>
        {burst && (
          <p className="today-burst" role="status">
            <span className="burst-dots" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
            </span>
            {fill(copy.celebrate, { n: burst.n })}
            {burst.week && <strong> · {copy.weekDone}</strong>}
          </p>
        )}
        {finished ? (
          <>
            <p className="today-big">{copy.finishedTitle}</p>
            <p className="portal-card-text">{copy.finishedText}</p>
            <a href="#ruta" className="btn btn-primary">
              {copy.finishedCta}
            </a>
          </>
        ) : (
          day && (
            <>
              <h2 className="today-title">{day.title}</h2>
              <p className="today-action">{day.action}</p>
              <p className="today-minutes">{fill(copy.minutes, { n: day.minutes })}</p>
              <div className="today-actions">
                <button type="button" className="btn btn-primary btn-big" onClick={markDone}>
                  {copy.didIt}
                </button>
                <a href="#ruta" className="btn btn-secondary">
                  {copy.seeRoute}
                </a>
              </div>
            </>
          )
        )}
      </div>
      <div className="today-side">
        <span className="today-numeral" aria-hidden="true">
          {String(finished ? total : current + 1).padStart(2, "0")}
        </span>
        <ProgressRing percent={percent} size={96} label={label} />
        <p className="today-count">{label}</p>
        {streak > 0 && <p className="streak-chip">{streakLabel(copy, streak)}</p>}
      </div>
    </article>
  );
}

/** The 30 days as four weeks of day tiles; tap a day to open it. */
export function RouteMap({ route, storageKey, copy }: { route: Route; storageKey: string; copy: RouteCopy }) {
  const total = route.days.length;
  const { done, count, current, streak, percent, toggle } = useRouteProgress(storageKey, total);
  const [open, setOpen] = useState<number | null>(null);
  const [popped, setPopped] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const label = fill(copy.progress, { done: count, total });

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open !== null && !dialog.open) dialog.showModal();
    if (open === null && dialog.open) dialog.close();
  }, [open]);

  if (total === 0) {
    return (
      <article className="portal-card today is-empty">
        <p className="today-empty-title">{copy.emptyTitle}</p>
        <p className="portal-card-text">{copy.emptyText}</p>
      </article>
    );
  }

  const openDay = open !== null ? route.days[open] : null;
  const tick = (index: number) => {
    const stamp = toggle(index);
    if (stamp) {
      setPopped(index);
      setTimeout(() => setPopped((p) => (p === index ? null : p)), 1200);
    }
  };

  return (
    <div className="route">
      <div className="route-summary portal-card">
        <ProgressRing percent={percent} size={92} label={label} />
        <div>
          <p className="route-summary-count">{label}</p>
          {streak > 0 && <p className="streak-chip">{streakLabel(copy, streak)}</p>}
          {current >= 0 ? (
            <button type="button" className="btn btn-secondary" onClick={() => setOpen(current)}>
              {copy.seeToday} · {fill(copy.day, { n: current + 1 })}
            </button>
          ) : (
            <p className="route-finished">{copy.finishedTitle}</p>
          )}
        </div>
      </div>

      {WEEK_RANGES.map(([from, to], w) => {
        const indexes = Array.from({ length: to - from }, (_, k) => from + k);
        const doneHere = indexes.filter((i) => done[i]).length;
        const complete = doneHere === indexes.length;
        const week = route.weeks[w];
        return (
          <section key={from} className={`week${complete ? " is-complete" : ""}`} aria-labelledby={`week-${w}`}>
            <header className="week-head">
              <div>
                <p className="portal-card-label">{fill(copy.weekLabel, { n: w + 1 })}</p>
                <h3 className="week-title" id={`week-${w}`}>
                  {week?.title}
                </h3>
                {week?.focus && <p className="week-focus">{week.focus}</p>}
              </div>
              <p className={`week-badge${complete ? " is-on" : ""}`}>
                {complete ? `✓ ${copy.weekDone}` : fill(copy.weekProgress, { done: doneHere, total: indexes.length })}
              </p>
            </header>
            <ol className="days">
              {indexes.map((i) => {
                const isDone = !!done[i];
                const isCurrent = i === current;
                const status = isDone ? copy.doneState : isCurrent ? copy.today : copy.pending;
                return (
                  <li key={i}>
                    <button
                      type="button"
                      className={`day${isDone ? " is-done" : ""}${isCurrent ? " is-current" : ""}${!isDone && !isCurrent ? " is-future" : ""}${popped === i ? " is-pop" : ""}`}
                      onClick={() => setOpen(i)}
                      aria-current={isCurrent ? "step" : undefined}
                      aria-label={`${fill(copy.open, { n: i + 1 })}: ${route.days[i].title}. ${status}`}
                    >
                      <span className="day-num" aria-hidden="true">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="day-title">{route.days[i].title}</span>
                      <span className="day-meta">
                        {isDone ? `✓ ${copy.doneState}` : fill(copy.minutes, { n: route.days[i].minutes })}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </section>
        );
      })}

      <dialog ref={dialogRef} className="day-dialog" onClose={() => setOpen(null)} onClick={(e) => e.target === e.currentTarget && setOpen(null)}>
        {open !== null && openDay && (
          <div className="day-dialog-body">
            <span className="day-dialog-num" aria-hidden="true">
              {String(open + 1).padStart(2, "0")}
            </span>
            <p className="portal-card-label">
              {fill(copy.dayOf, { n: open + 1, total })} · {fill(copy.minutes, { n: openDay.minutes })}
            </p>
            <h3 className="today-title">{openDay.title}</h3>
            <p className="today-action">{openDay.action}</p>
            <div className="today-actions">
              {done[open] ? (
                <button type="button" className="btn btn-secondary" onClick={() => tick(open)}>
                  {copy.undo}
                </button>
              ) : (
                <button
                  type="button"
                  className="btn btn-primary btn-big"
                  onClick={() => {
                    tick(open);
                    setOpen(null);
                  }}
                >
                  {copy.didIt}
                </button>
              )}
              <button type="button" className="btn btn-ghost" onClick={() => setOpen(null)}>
                {copy.close}
              </button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
