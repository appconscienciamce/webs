"use client";

import { useEffect, useRef, useState } from "react";
import { DayEditor, type EditorCopy } from "@/components/roadmap/day-editor";
import { useDays } from "@/components/roadmap/days-provider";
import { Icon, KindIcon } from "@/components/roadmap/icons";
import type { RoadmapPlan } from "@/lib/roadmap-portal";

type Route = NonNullable<RoadmapPlan["route"]>;
type Kind = Route["days"][number]["kind"];

/** Copy strings with {n}, {total}, {done} placeholders: functions can't cross from server components. */
export interface RouteCopy {
  progress: string;
  todayLabel: string;
  dayOf: string;
  minutes: string;
  today: string;
  pending: string;
  doneState: string;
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
  calendarTitle: string;
  promptLabel: string;
  previousDay: string;
  nextDay: string;
  hasAnswer: string;
  kinds: Record<Kind, string>;
  editor: EditorCopy;
}

/** Days 1-7, 8-14, 15-21 and 22-30, as day indexes. */
const WEEK_RANGES: [number, number][] = [
  [0, 7],
  [7, 14],
  [14, 21],
  [21, 30],
];

const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_, k: string) => String(values[k] ?? ""));

const streakLabel = (copy: RouteCopy, n: number) => (n === 1 ? copy.streakOne : fill(copy.streak, { n }));

export function ProgressRing({ percent, size = 84, label, tone = "light" }: { percent: number; size?: number; label: string; tone?: "light" | "ink" }) {
  const stroke = Math.max(5, Math.round(size / 11));
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div className={`pring is-${tone}`} style={{ width: size, height: size }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent} aria-label={label}>
      <svg viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        <circle className="pring-track" cx={size / 2} cy={size / 2} r={r} strokeWidth={stroke} />
        {/* At 0% a round-capped zero-length stroke still paints a dot: draw nothing. */}
        {percent > 0 && (
          <circle
            className="pring-bar"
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
      <span className="pring-value" aria-hidden="true">
        {percent}
        <small>%</small>
      </span>
    </div>
  );
}

/** Sidebar tracker: a paper note taped to the panel, with the ring, the days done and the streak. */
export function RouteMeter({ copy, title }: { copy: RouteCopy; title: string }) {
  const { count, percent, streak, total } = useDays();
  const label = fill(copy.progress, { done: count, total });
  return (
    <div className="note-meter">
      <span className="tape" aria-hidden="true" />
      <p className="note-meter-title">{title}</p>
      <div className="note-meter-body">
        <ProgressRing percent={percent} size={58} label={label} tone="ink" />
        <div>
          <p className="note-meter-label">{label}</p>
          {streak > 0 && (
            <p className="note-meter-streak">
              <Icon name="flame" />
              {streakLabel(copy, streak)}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function Empty({ copy }: { copy: RouteCopy }) {
  return (
    <article className="portal-card today is-empty">
      <p className="today-empty-title">{copy.emptyTitle}</p>
      <p className="portal-card-text">{copy.emptyText}</p>
    </article>
  );
}

/** The exercise sheet: the day's prompt on ruled paper. */
function PromptSheet({ label, prompt }: { label: string; prompt: string }) {
  return (
    <div className="prompt-sheet">
      <span className="tape is-small" aria-hidden="true" />
      <p className="prompt-sheet-label">{label}</p>
      <p className="prompt-sheet-text">{prompt}</p>
    </div>
  );
}

/** Home block: today's exercise (the first day not done yet), written and saved right here. */
export function TodayCard({ route, copy }: { route: Route; copy: RouteCopy }) {
  const days = useDays();
  const { total, count, current, streak, percent } = days;
  const [burst, setBurst] = useState<{ n: number; week: boolean } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => void (timer.current && clearTimeout(timer.current)), []);

  if (total === 0) return <Empty copy={copy} />;

  const finished = current === 0;
  const day = finished ? null : route.days[current - 1];
  const label = fill(copy.progress, { done: count, total });

  const celebrate = (n: number) => {
    const range = WEEK_RANGES.find(([a, b]) => n - 1 >= a && n - 1 < b);
    const weekDone = !!range && Array.from({ length: range[1] - range[0] }, (_, k) => range[0] + k + 1).every((d) => d === n || days.isDone(d));
    setBurst({ n, week: weekDone });
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setBurst(null), 3200);
  };

  return (
    <article className={`portal-card today${finished ? " is-finished" : ""}`}>
      <div className="today-side">
        <span className="today-numeral" aria-hidden="true">
          {String(finished ? total : current).padStart(2, "0")}
        </span>
        <ProgressRing percent={percent} size={92} label={label} />
        <p className="today-count">{label}</p>
        {streak > 0 && (
          <p className="streak-chip">
            <Icon name="flame" />
            {streakLabel(copy, streak)}
          </p>
        )}
      </div>

      <div className="today-main">
        <p className="portal-card-label">{finished ? copy.finishedTitle : `${copy.todayLabel} · ${fill(copy.dayOf, { n: current, total })}`}</p>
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
        {finished || !day ? (
          <>
            <h2 className="today-title">{copy.finishedTitle}</h2>
            <p className="portal-card-text">{copy.finishedText}</p>
            <a href="#ruta" className="btn btn-primary">
              {copy.finishedCta}
              <Icon name="arrowRight" />
            </a>
          </>
        ) : (
          <>
            <h2 className="today-title">{day.title}</h2>
            <p className="today-chips">
              <span className="chip">
                <KindIcon kind={day.kind} />
                {copy.kinds[day.kind]}
              </span>
              <span className="chip">{fill(copy.minutes, { n: day.minutes })}</span>
            </p>
            <p className="today-action">{day.action}</p>
            <PromptSheet label={copy.promptLabel} prompt={day.prompt} />
            <DayEditor key={current} day={current} copy={copy.editor} onDone={() => celebrate(current)} />
            <a href="#ruta" className="today-link">
              {copy.seeRoute}
              <Icon name="arrowRight" />
            </a>
          </>
        )}
      </div>
    </article>
  );
}

/** The 30 days as an iPhone-style calendar. Tap a day: a centred sheet opens with its exercise. */
export function RouteCalendar({ route, copy }: { route: Route; copy: RouteCopy }) {
  const days = useDays();
  const { total, count, current, streak, percent } = days;
  const [open, setOpen] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const label = fill(copy.progress, { done: count, total });

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open !== null && !dialog.open) dialog.showModal();
    if (open === null && dialog.open) dialog.close();
  }, [open]);

  // Scroll lock while the sheet is open.
  useEffect(() => {
    if (open === null) return;
    const html = document.documentElement;
    const previous = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = previous;
    };
  }, [open]);

  if (total === 0) return <Empty copy={copy} />;

  const openDay = open !== null ? route.days[open - 1] : null;

  return (
    <div className="route">
      <section className="calendar" aria-labelledby="calendar-title">
        <header className="calendar-head">
          <ProgressRing percent={percent} size={76} label={label} />
          <div className="calendar-head-text">
            <h2 className="calendar-title" id="calendar-title">
              {copy.calendarTitle}
            </h2>
            <p className="calendar-count">{label}</p>
            {streak > 0 && (
              <p className="streak-chip">
                <Icon name="flame" />
                {streakLabel(copy, streak)}
              </p>
            )}
          </div>
          {current > 0 ? (
            <button type="button" className="btn btn-secondary btn-small calendar-today" onClick={() => setOpen(current)}>
              <Icon name="calendar" />
              {copy.seeToday} · {fill(copy.day, { n: current })}
            </button>
          ) : (
            <p className="route-finished">{copy.finishedTitle}</p>
          )}
        </header>

        {WEEK_RANGES.map(([from, to], w) => {
          const indexes = Array.from({ length: to - from }, (_, k) => from + k + 1);
          const doneHere = indexes.filter((d) => days.isDone(d)).length;
          const complete = doneHere === indexes.length;
          const week = route.weeks[w];
          return (
            <section key={from} className={`week${complete ? " is-complete" : ""}`} aria-labelledby={`week-${w}`}>
              <header className="week-head">
                <div>
                  <p className="week-label">{fill(copy.weekLabel, { n: w + 1 })}</p>
                  <h3 className="week-title" id={`week-${w}`}>
                    {week?.title}
                  </h3>
                  {week?.focus && <p className="week-focus">{week.focus}</p>}
                </div>
                <p className={`week-badge${complete ? " is-on" : ""}`}>
                  {complete && <Icon name="check" />}
                  {complete ? copy.weekDone : fill(copy.weekProgress, { done: doneHere, total: indexes.length })}
                </p>
              </header>
              <ol className="cal-grid">
                {indexes.map((d) => {
                  const item = route.days[d - 1];
                  const isDone = days.isDone(d);
                  const isCurrent = d === current;
                  const hasText = !!days.get(d)?.text;
                  const state = isDone ? copy.doneState : isCurrent ? copy.today : copy.pending;
                  return (
                    <li key={d}>
                      <button
                        type="button"
                        className={`cal-day${isDone ? " is-done" : ""}${isCurrent ? " is-current" : ""}`}
                        onClick={() => setOpen(d)}
                        aria-current={isCurrent ? "date" : undefined}
                        aria-label={`${fill(copy.open, { n: d })}: ${item?.title}. ${copy.kinds[item?.kind ?? "write"]}. ${state}${hasText ? `. ${copy.hasAnswer}` : ""}`}
                      >
                        <span className="cal-num" aria-hidden="true">
                          {d}
                        </span>
                        {item && <KindIcon kind={item.kind} className="cal-kind" />}
                        <span className="cal-title" aria-hidden="true">
                          {item?.title}
                        </span>
                        {isDone && (
                          <span className="cal-check" aria-hidden="true">
                            <Icon name="check" />
                          </span>
                        )}
                        {hasText && !isDone && <span className="cal-dot" aria-hidden="true" />}
                      </button>
                    </li>
                  );
                })}
              </ol>
            </section>
          );
        })}
      </section>

      <dialog
        ref={dialogRef}
        className="day-dialog"
        aria-labelledby="day-dialog-title"
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === e.currentTarget && setOpen(null)}
      >
        {open !== null && openDay && (
          <div className="day-sheet">
            <div className="day-sheet-bar">
              <button type="button" className="icon-button" onClick={() => setOpen(open - 1)} disabled={open <= 1} aria-label={copy.previousDay}>
                <Icon name="arrowLeft" />
              </button>
              <p className="day-sheet-count">{fill(copy.dayOf, { n: open, total })}</p>
              <button type="button" className="icon-button" onClick={() => setOpen(open + 1)} disabled={open >= total} aria-label={copy.nextDay}>
                <Icon name="arrowRight" />
              </button>
              <button type="button" className="icon-button is-close" onClick={() => setOpen(null)} aria-label={copy.close}>
                <Icon name="close" />
              </button>
            </div>
            <div className="day-sheet-body">
              <h3 className="day-sheet-title" id="day-dialog-title">
                {openDay.title}
              </h3>
              <p className="today-chips">
                <span className="chip">
                  <KindIcon kind={openDay.kind} />
                  {copy.kinds[openDay.kind]}
                </span>
                <span className="chip">{fill(copy.minutes, { n: openDay.minutes })}</span>
                {days.isDone(open) && (
                  <span className="chip is-done">
                    <Icon name="check" />
                    {copy.doneState}
                  </span>
                )}
              </p>
              <p className="today-action">{openDay.action}</p>
              <PromptSheet label={copy.promptLabel} prompt={openDay.prompt} />
              <DayEditor key={open} day={open} copy={copy.editor} />
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
