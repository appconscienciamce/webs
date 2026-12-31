"use client";

import Image from "next/image";
import type { Photo, TitleParts } from "@/content/mce";
import { Logo } from "./parts";
import { between, ease, piece, useStage } from "./stage";

/** Where the group stands in the photo, from its top left corner. The stylesheet grows the photo from the same point. */
const GROUP = 0.383;

function prepare(track: HTMLElement) {
  const [view, year, silver, light, negative, ground, body, brand, white] = ["view", "year", "silver", "light", "negative", "ground", "body", "brand", "white"].map((name) => piece(track, name));
  // The group ends up in the middle of the screen.
  const rise = view.offsetHeight * 0.54 - (ground.offsetTop + ground.offsetHeight * GROUP);

  return (go: number) => {
    // Only the photo moves: the camera walks up to the group.
    const walk = between(go, 0, 0.98);
    const near = ease(walk);
    ground.style.transform = `translateY(${(rise * near).toFixed(1)}px) scale(${(1 + near * 0.85).toFixed(4)})`;
    const gone = ease(between(go, 0.04, 0.36));
    for (const words of [year, silver, light, negative, body, brand]) {
      words.style.opacity = (1 - gone).toFixed(3);
      words.style.visibility = gone === 1 ? "hidden" : "visible";
    }
    white.style.opacity = between(walk, 0.62, 0.96).toFixed(3);
  };
}

/** The year is the negative of what is behind it: white against the night, dark over the sand. Scrolling walks up to the group. */
export function Dawn({ title, photo, children }: { title: TitleParts; photo: Photo; children: React.ReactNode }) {
  const track = useStage<HTMLElement>(prepare);
  return (
    <section className="dawn" ref={track}>
      <div className="dawn-view" data-part="view">
        <header className="dawn-brand" data-part="brand">
          <Logo sizes="(min-width: 900px) 260px, 40vw" priority />
        </header>
        <h1 className="dawn-title" data-part="year">
          <span>{title[0]}</span> <em>{title[1]}</em>
        </h1>
        <div className="dawn-ground" data-part="ground">
          <Image src={photo.src} alt={photo.alt} width={3000} height={2666} sizes="(min-width: 900px) 108vw, 230vw" priority />
        </div>
        {/* The same words in front of the mountain: two get the sand ready, and the last one turns it into its negative. */}
        {["silver", "light", "negative"].map((layer) => (
          <div key={layer} className={`dawn-title dawn-${layer}`} data-part={layer} aria-hidden="true">
            <span>{title[0]}</span> <em>{title[1]}</em>
          </div>
        ))}
        <div className="dawn-body" data-part="body">
          {children}
        </div>
        <i className="veil" data-part="white" />
      </div>
    </section>
  );
}
