"use client";

import { createContext, type ReactNode, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { type DayPatch, type DayResult, deleteDay, saveDay } from "@/app/(bootcamp)/roadmap/actions";
import type { PortalDay } from "@/lib/roadmap-portal";

export type SaveState = "idle" | "saving" | "saved" | "error";
export type Mode = "remote" | "demo";

interface DaysApi {
  save: (day: number, patch: DayPatch) => Promise<DayResult>;
  remove: (day: number) => Promise<DayResult>;
}

/** Real buyers: server actions that talk to the backend with the httpOnly cookie. */
const remoteApi: DaysApi = { save: saveDay, remove: deleteDay };

// ---------- Demo: no backend, everything stays in this browser ----------

const DEMO_KEY = "mce-roadmap-demo-days:v1";
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function readDemo(): Record<number, PortalDay> {
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(DEMO_KEY) ?? "{}");
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    return parsed as Record<number, PortalDay>;
  } catch {
    return {};
  }
}

function writeDemo(days: Record<number, PortalDay>) {
  try {
    window.localStorage.setItem(DEMO_KEY, JSON.stringify(days));
  } catch {
    // Private mode: the demo keeps working for this visit.
  }
}

const merge = (prev: PortalDay | undefined, day: number, patch: DayPatch): PortalDay => {
  const now = new Date().toISOString();
  return {
    day,
    text: patch.text !== undefined ? patch.text.trim() || null : (prev?.text ?? null),
    doneAt: patch.done === undefined ? (prev?.doneAt ?? null) : patch.done ? (prev?.doneAt ?? now) : null,
    updatedAt: now,
  };
};

const demoApi: DaysApi = {
  async save(day, patch) {
    await wait(280);
    const all = readDemo();
    const next = merge(all[day], day, patch);
    all[day] = next;
    writeDemo(all);
    return { ok: true, day: next };
  },
  async remove(day) {
    await wait(280);
    const all = readDemo();
    delete all[day];
    writeDemo(all);
    return { ok: true, day: { day, text: null, doneAt: null, updatedAt: new Date().toISOString() } };
  },
};

// ---------- Streak ----------

const dateKey = (d: Date) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;

/** Consecutive calendar days with a `doneAt`, counted back from today (or yesterday if today has none yet). */
export function streakOf(doneAts: string[], now: Date): number {
  const dates = new Set<string>();
  for (const iso of doneAts) {
    const d = new Date(iso);
    if (!Number.isNaN(d.getTime())) dates.add(dateKey(d));
  }
  const cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (!dates.has(dateKey(cursor))) cursor.setDate(cursor.getDate() - 1);
  let streak = 0;
  while (dates.has(dateKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

// ---------- Context ----------

interface DaysValue {
  total: number;
  /** Saved work of a day (1-30), or undefined when nothing was written or ticked. */
  get: (day: number) => PortalDay | undefined;
  isDone: (day: number) => boolean;
  status: (day: number) => SaveState;
  save: (day: number, patch: DayPatch) => Promise<boolean>;
  remove: (day: number) => Promise<boolean>;
  /** Repeats the last change that failed for this day. */
  retry: (day: number) => Promise<boolean>;
  count: number;
  percent: number;
  /** First day (1-30) not done yet, or 0 when all are done. */
  current: number;
  streak: number;
  isDemo: boolean;
}

const DaysContext = createContext<DaysValue | null>(null);

export function useDays(): DaysValue {
  const value = useContext(DaysContext);
  if (!value) throw new Error("useDays must be used inside <DaysProvider>");
  return value;
}

type Pending = { kind: "save"; patch: DayPatch } | { kind: "remove" };

/**
 * The buyer's saved work for the 30 days. Changes show up at once (optimistic) and roll back if
 * the backend refuses them. Changes to the same day go out one after another, in order.
 */
export function DaysProvider({
  mode,
  total,
  initialDays,
  children,
}: {
  mode: Mode;
  total: number;
  initialDays: PortalDay[];
  children: ReactNode;
}) {
  const api = mode === "demo" ? demoApi : remoteApi;
  const [days, setDays] = useState<Record<number, PortalDay>>(() => Object.fromEntries(initialDays.map((d) => [d.day, d])));
  const [statuses, setStatuses] = useState<Record<number, SaveState>>({});
  const [now, setNow] = useState<Date | null>(null);
  const confirmed = useRef<Record<number, PortalDay | undefined>>(Object.fromEntries(initialDays.map((d) => [d.day, d])));
  const latest = useRef<Record<number, number>>({});
  const queue = useRef<Record<number, Promise<unknown>>>({});
  const failed = useRef<Record<number, Pending | undefined>>({});
  const timers = useRef<Record<number, ReturnType<typeof setTimeout>>>({});
  const daysRef = useRef(days);
  daysRef.current = days;

  // The date and the demo storage only exist in the browser: read them after the first render.
  useEffect(() => {
    setNow(new Date());
    if (mode === "demo") {
      const stored = readDemo();
      confirmed.current = { ...stored };
      setDays(stored);
    }
  }, [mode]);

  useEffect(
    () => () => {
      for (const t of Object.values(timers.current)) clearTimeout(t);
    },
    [],
  );

  const setStatus = useCallback((day: number, state: SaveState) => {
    setStatuses((prev) => ({ ...prev, [day]: state }));
    clearTimeout(timers.current[day]);
    if (state === "saved") timers.current[day] = setTimeout(() => setStatuses((prev) => (prev[day] === "saved" ? { ...prev, [day]: "idle" } : prev)), 2600);
  }, []);

  const run = useCallback(
    (day: number, pending: Pending): Promise<boolean> => {
      const ticket = (latest.current[day] ?? 0) + 1;
      latest.current[day] = ticket;

      // Optimistic: show the change now.
      const optimistic = pending.kind === "remove" ? undefined : merge(daysRef.current[day], day, pending.patch);
      setDays((prev) => {
        const next = { ...prev };
        if (optimistic) next[day] = optimistic;
        else delete next[day];
        return next;
      });
      setStatus(day, "saving");

      const job = (queue.current[day] ?? Promise.resolve()).then(async (): Promise<boolean> => {
        let result: DayResult;
        try {
          result = pending.kind === "remove" ? await api.remove(day) : await api.save(day, pending.patch);
        } catch {
          result = { ok: false, reason: "unavailable" };
        }
        const mine = latest.current[day] === ticket;

        if (result.ok) {
          const saved = pending.kind === "remove" ? undefined : result.day;
          confirmed.current[day] = saved;
          if (mine) {
            failed.current[day] = undefined;
            setDays((prev) => {
              const next = { ...prev };
              if (saved) next[day] = saved;
              else delete next[day];
              return next;
            });
            setStatus(day, "saved");
          }
          return true;
        }

        if (result.reason === "unauthorized") {
          window.location.assign("/roadmap/login?vencida=1");
          return false;
        }
        if (mine) {
          // Roll back to what the backend last confirmed.
          failed.current[day] = pending;
          setDays((prev) => {
            const next = { ...prev };
            const back = confirmed.current[day];
            if (back) next[day] = back;
            else delete next[day];
            return next;
          });
          setStatus(day, "error");
        }
        return false;
      });
      queue.current[day] = job;
      return job;
    },
    [api, setStatus],
  );

  const value = useMemo<DaysValue>(() => {
    const isDone = (day: number) => !!days[day]?.doneAt;
    let count = 0;
    let current = 0;
    for (let d = 1; d <= total; d += 1) {
      if (isDone(d)) count += 1;
      else if (!current) current = d;
    }
    const doneAts = Object.values(days)
      .map((d) => d.doneAt)
      .filter((v): v is string => !!v);
    return {
      total,
      get: (day) => days[day],
      isDone,
      status: (day) => statuses[day] ?? "idle",
      save: (day, patch) => run(day, { kind: "save", patch }),
      remove: (day) => run(day, { kind: "remove" }),
      retry: (day) => {
        const pending = failed.current[day];
        return pending ? run(day, pending) : Promise.resolve(false);
      },
      count,
      percent: total ? Math.round((count / total) * 100) : 0,
      current,
      streak: now ? streakOf(doneAts, now) : 0,
      isDemo: mode === "demo",
    };
  }, [days, statuses, total, now, mode, run]);

  return <DaysContext.Provider value={value}>{children}</DaysContext.Provider>;
}
