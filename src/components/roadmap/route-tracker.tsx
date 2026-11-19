"use client";

import { useEffect, useState } from "react";
import type { RoadmapPlan } from "@/lib/roadmap-portal";

type Stage = RoadmapPlan["route"][number];

const PROGRESS_EVENT = "mce-roadmap-progress";

/** Same key logic as ever: keyed by the roadmap's generation date so a regenerated one starts clean. */
export const routeStorageKey = (storageKey: string) => `mce-roadmap:${storageKey}`;

function readSaved(key: string): string[] {
  try {
    const raw = window.localStorage.getItem(key);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === "string") : [];
  } catch {
    return [];
  }
}

/** How many moves are ticked in this browser. Follows the tracker live, so the sidebar can show it. */
export function useRouteCount(storageKey: string): number {
  const [count, setCount] = useState(0);
  const key = routeStorageKey(storageKey);
  useEffect(() => {
    const update = () => setCount(readSaved(key).length);
    update();
    window.addEventListener(PROGRESS_EVENT, update);
    window.addEventListener("storage", update);
    return () => {
      window.removeEventListener(PROGRESS_EVENT, update);
      window.removeEventListener("storage", update);
    };
  }, [key]);
  return count;
}

/**
 * The 30-day route as four weeks of moves the buyer can tick off. Progress lives in this
 * browser only (a convenience, not a record).
 */
export function RouteTracker({
  stages,
  storageKey,
  progressLabel,
}: {
  stages: Stage[];
  storageKey: string;
  /** Template with {done} and {total}. */
  progressLabel: string;
}) {
  const [done, setDone] = useState<Set<string>>(new Set());
  const key = routeStorageKey(storageKey);

  useEffect(() => setDone(new Set(readSaved(key))), [key]);

  const toggle = (id: string) => {
    const next = new Set(done);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setDone(next);
    try {
      window.localStorage.setItem(key, JSON.stringify([...next]));
    } catch {
      // Private mode or blocked storage: the ticks still work for this visit.
    }
    window.dispatchEvent(new Event(PROGRESS_EVENT));
  };

  const total = stages.reduce((sum, stage) => sum + stage.moves.length, 0);
  const count = stages.reduce(
    (sum, stage, s) => sum + stage.moves.filter((_, m) => done.has(`${s}-${m}`)).length,
    0,
  );
  const stageDoneCount = (s: number) => stages[s].moves.filter((_, m) => done.has(`${s}-${m}`)).length;
  const currentStage = stages.findIndex((_, s) => stageDoneCount(s) < stages[s].moves.length);

  return (
    <div className="route">
      <div className="route-progress" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={count} aria-label={progressLabel.replace("{done}", String(count)).replace("{total}", String(total))}>
        <div className="route-progress-bar" style={{ width: `${total ? (count / total) * 100 : 0}%` }} />
        <span className="route-progress-label">{progressLabel.replace("{done}", String(count)).replace("{total}", String(total))}</span>
      </div>
      <ol className="route-stages">
        {stages.map((stage, s) => {
          const doneHere = stageDoneCount(s);
          const stageDone = doneHere === stage.moves.length;
          return (
            <li key={stage.label} className={`route-stage${stageDone ? " is-done" : ""}${s === currentStage ? " is-current" : ""}`}>
              <div className="route-stage-head">
                <span className="route-stage-node" aria-hidden="true">
                  {stageDone ? "✓" : s + 1}
                </span>
                <div>
                  <p className="route-stage-label">
                    {stage.label}
                    <span>
                      {doneHere}/{stage.moves.length}
                    </span>
                  </p>
                  <h3 className="route-stage-title">{stage.title}</h3>
                </div>
              </div>
              <p className="route-stage-focus">{stage.focus}</p>
              <ul className="route-moves">
                {stage.moves.map((move, m) => {
                  const id = `${s}-${m}`;
                  return (
                    <li key={id}>
                      <label className={`route-move${done.has(id) ? " is-done" : ""}`}>
                        <input type="checkbox" checked={done.has(id)} onChange={() => toggle(id)} />
                        <span className="route-check" aria-hidden="true" />
                        <span>{move}</span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
