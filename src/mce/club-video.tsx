"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Photo } from "@/content/mce";
import { hush } from "./music";

function Play() {
  return (
    <svg className="screen-play" viewBox="0 0 68 48" aria-hidden="true">
      <defs>
        <linearGradient id="play-metal" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#fff" />
          <stop offset="0.55" stopColor="#ecece9" />
          <stop offset="1" stopColor="#bcbcb8" />
        </linearGradient>
      </defs>
      <path
        d="M66.5 7.7c-.8-2.9-2.5-5.4-5.4-6.2C55.8.1 34 0 34 0S12.2.1 6.9 1.6C4 2.3 2.3 4.8 1.5 7.7.1 13 0 24 0 24s.1 11 1.5 16.3c.8 2.9 2.5 5.4 5.4 6.2C12.2 47.9 34 48 34 48s21.8-.1 27.1-1.6c2.9-.7 4.6-3.2 5.4-6.1C67.9 35 68 24 68 24s-.1-11-1.5-16.3z"
        fill="url(#play-metal)"
      />
      <path d="M45 24 27 14v20z" fill="#0b0b0b" />
    </svg>
  );
}

/**
 * The video as a screen that is on: the photo out of focus behind the play button, and its light spilling over the page.
 * The player is only loaded when it is pressed. Without a video, `pending` shows the same screen with a note; without
 * either, the photo is shown sharp, because a play button that opens nothing is a broken promise.
 */
export function ClubVideo({ src, title, poster, pending }: { src: string | null; title: string; poster: Photo; pending: string | null }) {
  const [playing, setPlaying] = useState(false);
  const player = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (playing) player.current?.focus();
  }, [playing]);

  const start = () => {
    const url = new URL(src!);
    url.searchParams.set("autoplay", "1");
    return url.href;
  };
  const photo = <Image src={poster.src} alt={src || pending ? "" : poster.alt} fill sizes="(min-width: 900px) 58vw, 100vw" priority />;

  return (
    <div className="screen" data-still={!src && !pending ? "" : undefined}>
      <div className="screen-light" aria-hidden="true">
        <Image src={poster.src} alt="" fill sizes="64px" />
      </div>
      <div className="screen-frame">
        {src && playing ? (
          <iframe ref={player} src={start()} title={title} allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowFullScreen />
        ) : src ? (
          // A link, so it also opens where scripts do not run.
          <a
            href={src}
            aria-label={`Ver el video: ${title}`}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey) return;
              e.preventDefault();
              hush();
              setPlaying(true);
            }}
          >
            {photo}
            <Play />
          </a>
        ) : (
          <>
            {photo}
            {pending && <Play />}
            {pending && <p>{pending}</p>}
          </>
        )}
      </div>
    </div>
  );
}
