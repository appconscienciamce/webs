"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { RoadmapFile } from "@/components/thanks/roadmap-file";
import { roadmapPage, thanks, thanksCurrent } from "@/content/thanks";

/**
 * The roadmap on its own page, and what the page turns into once it is sent:
 * a thank-you with the person's name, the sent file, and the last step (`next`).
 */
export function RoadmapAlone({ intro, next }: { intro: ReactNode; next: ReactNode }) {
  const [sentName, setSentName] = useState<string | null>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const { done } = roadmapPage;

  useEffect(() => {
    if (sentName === null) return;
    window.scrollTo({ top: 0 });
    titleRef.current?.focus();
  }, [sentName]);

  if (sentName === null) {
    return (
      <>
        {intro}
        <div className="thanks-roadmap-alone">
          <RoadmapFile copy={{ ...thanks.roadmap, ...thanksCurrent }} defaultOpen onSent={setSentName} />
        </div>
      </>
    );
  }

  const firstName = sentName.trim().split(/\s+/)[0];
  return (
    <div className="roadmap-done">
      <div className="thanks-hero">
        <p className="eyebrow roadmap-done-eyebrow">
          <span aria-hidden className="roadmap-done-check" />
          {done.eyebrow}
        </p>
        <h1 ref={titleRef} tabIndex={-1}>
          {firstName ? done.title.replace("{name}", firstName) : done.titleNoName}
        </h1>
        <p>{done.lead}</p>
      </div>

      <p className="roadmap-done-file">
        <span aria-hidden className="roadmap-file-icon" />
        <strong>{thanksCurrent.file.name}</strong>
        <span className="roadmap-done-stamp">{done.sent}</span>
      </p>

      {next}
    </div>
  );
}
