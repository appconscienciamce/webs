"use client";

import Image, { getImageProps } from "next/image";
import { between, piece, useStage } from "./stage";

/** How far into the walk the light hides everything. */
const BLINDED = 0.55;

// It enters enlarged and fills the screen: each shape of screen gets the cut and the width that keep it sharp.
const WIDE = "115vw";
const {
  props: { srcSet: wideDesert },
} = getImageProps({ src: "/mce/ronda-desierto-ancha.webp", alt: "", width: 3200, height: 2133, sizes: WIDE });
const { props: desertProps } = getImageProps({
  src: "/mce/ronda-desierto.webp",
  alt: "El grupo reunido en el desierto",
  width: 2400,
  height: 3600,
  sizes: "max(100vw, 67vh)",
});

function prepare(track: HTMLElement) {
  const [door, inside, desert, glare, heading, arrival] = ["door", "inside", "desert", "glare", "heading", "arrival"].map((name) => piece(track, name));
  return (go: number) => {
    const walk = between(go, 0, 0.72);
    // Exponential growth reads as a steady walking pace.
    door.style.transform = `scale(${Math.exp(walk * 2.3).toFixed(4)})`;
    door.style.visibility = walk === 1 ? "hidden" : "visible";
    inside.style.transform = `scale(${Math.exp(walk * 1.7).toFixed(4)})`;
    // The chamber fills with light, and the desert takes its place behind it.
    const lit = walk < BLINDED;
    inside.style.visibility = lit ? "visible" : "hidden";
    glare.style.opacity = (lit ? between(walk, 0.18, BLINDED) : 1 - between(walk, BLINDED, 0.98)).toFixed(3);
    desert.style.transform = `scale(${(1.35 - 0.35 * between(go, 0.2, 1)).toFixed(4)})`;
    heading.style.opacity = (1 - between(walk, 0.12, 0.4)).toFixed(3);
    const arrived = between(go, 0.66, 0.86);
    arrival.style.opacity = arrived.toFixed(3);
    arrival.style.transform = `translateY(${((1 - arrived) * 24).toFixed(1)}px)`;
    // Still transparent: it must not take clicks or the keyboard focus.
    arrival.style.visibility = arrived === 0 ? "hidden" : "visible";
  };
}

/** Scrolling walks through the door of the temple and out into the desert, where the group is. With motion off, only the desert is shown. */
export function Passage({ title, children }: { title: React.ReactNode; children: React.ReactNode }) {
  const trackRef = useStage<HTMLDivElement>(prepare);

  return (
    <div className="passage" ref={trackRef}>
      <div className="passage-view">
        <picture>
          <source media="(min-aspect-ratio: 1)" srcSet={wideDesert} sizes={WIDE} />
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
          <img {...desertProps} data-part="desert" className="passage-desert" />
        </picture>
        {/* Two photos of the same moment: the frame from outside, and the chamber from within. */}
        <div data-part="inside" className="passage-door passage-chamber">
          <Image src="/mce/santuario.webp" alt="" fill sizes="80vh" />
        </div>
        <i data-part="glare" className="passage-glare" />
        <div data-part="door" className="passage-door passage-wall">
          <Image src="/mce/santuario-marco.webp" alt="" fill sizes="80vh" />
        </div>
        <div data-part="heading" className="passage-heading">
          {title}
        </div>
        <div data-part="arrival" className="passage-arrival">
          {children}
        </div>
      </div>
    </div>
  );
}
