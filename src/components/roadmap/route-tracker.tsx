"use client";

import { useEffect, useState } from "react";
import type { RoadmapPlan } from "@/lib/roadmap-portal";

type Stage = RoadmapPlan["route"][number];

function readSaved(key: string): string[] {
  try {
    const raw = window.localStorage.getItem(key);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === "string") : [];
  } catch {
    return [];
  }
}

/**
 * The 90-day route as three stages of moves the buyer can tick off. Progress lives in this
 * browser only (a convenience, not a record): it is keyed by the roadmap's generation date so a
 * regenerated roadmap starts clean.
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
  const key = `mce-roadmap:${storageKey}`;

  useEffect(() => setDone(new Set(readSaved(key))), [key]);

  const toggle = (id: string) => {
    setDone((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      try {
        window.localStorage.setItem(key, JSON.stringify([...next]));
      } catch {
        // Private mode or blocked storage: the ticks still work for this visit.
      }
      return next;
    });
  };

  const total = stages.reduce((sum, stage) => sum + stage.moves.length, 0);
  const count = stages.reduce(
    (sum, stage, s) => sum + stage.moves.filter((_, m) => done.has(`${s}-${m}`)).length,
    0,
  );

  return (
    <div className="portal-route">
      <div className="portal-progress" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={count}>
        <div className="portal-progress-bar" style={{ width: `${total ? (count / total) * 100 : 0}%` }} />
        <span className="portal-progress-label">{progressLabel.replace("{done}", String(count)).replace("{total}", String(total))}</span>
      </div>
      <ol className="portal-stages">
        {stages.map((stage, s) => {
          const stageDone = stage.moves.every((_, m) => done.has(`${s}-${m}`));
          return (
            <li key={stage.label} className={`portal-stage${stageDone ? " is-done" : ""}`}>
              <span className="portal-stage-node" aria-hidden="true">
                {s + 1}
              </span>
              <div className="portal-stage-body">
                <p className="portal-stage-label">{stage.label}</p>
                <h3 className="portal-stage-title">{stage.title}</h3>
                <p className="portal-stage-focus">{stage.focus}</p>
                <ul className="portal-moves">
                  {stage.moves.map((move, m) => {
                    const id = `${s}-${m}`;
                    return (
                      <li key={id}>
                        <label className={`portal-move${done.has(id) ? " is-done" : ""}`}>
                          <input type="checkbox" checked={done.has(id)} onChange={() => toggle(id)} />
                          <span className="portal-check" aria-hidden="true" />
                          <span>{move}</span>
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
