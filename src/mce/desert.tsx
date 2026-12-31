"use client";

import { getImageProps } from "next/image";
import { between, ease, piece, useStage } from "./stage";

const WIDE = "118vw";
const {
  props: { srcSet: wideCamp },
} = getImageProps({ src: "/mce/campamento-montana-ancha.webp", alt: "", width: 3200, height: 2304, sizes: WIDE });

function prepare(track: HTMLElement) {
  const [photo, left, right, white, words, night] = ["photo", "left", "right", "white", "words", "night"].map((name) => piece(track, name));
  return (go: number, enter: number) => {
    photo.style.transform = `scale(${(1.18 - 0.18 * between(go, 0, 0.9)).toFixed(4)})`;
    // The mist parts in the middle, and the desert is there.
    const open = ease(between(enter, 0.45, 1) * 0.4 + between(go, 0, 0.4) * 0.6);
    white.style.opacity = (1 - between(enter, 0.25, 1) * 0.8 - between(go, 0, 0.18) * 0.2).toFixed(3);
    left.style.transform = `translate3d(${(-open * 105).toFixed(2)}vw,0,0)`;
    right.style.transform = `translate3d(${(open * 105).toFixed(2)}vw,0,0)`;
    left.style.opacity = right.style.opacity = (1 - between(go, 0.18, 0.42)).toFixed(3);
    const seen = ease(between(go, 0.02, 0.24));
    words.style.opacity = (seen - between(go, 0.7, 0.8)).toFixed(3);
    words.style.filter = seen === 1 ? "" : `blur(${((1 - seen) * 14).toFixed(1)}px)`;
    night.style.opacity = between(go, 0.72, 0.98).toFixed(3);
  };
}

/** The mist opens on the camp in the desert, and then night falls on it. */
export function Desert({ alt, children }: { alt: string; children: React.ReactNode }) {
  const track = useStage<HTMLElement>(prepare);
  const { props } = getImageProps({ src: "/mce/campamento-montana.webp", alt, width: 2400, height: 3600, sizes: "max(100vw, 72vh)" });
  return (
    <section className="desert sheet" ref={track}>
      <div className="desert-view">
        <picture>
          <source media="(min-aspect-ratio: 1)" srcSet={wideCamp} sizes={WIDE} />
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
          <img {...props} data-part="photo" className="desert-photo" />
        </picture>
        <i className="desert-haze" />
        <div className="desert-words" data-part="words">
          {children}
        </div>
        <i className="cloud desert-left" data-part="left" />
        <i className="cloud desert-right" data-part="right" />
        <i className="veil" data-part="white" />
        <i className="desert-night" data-part="night" />
      </div>
    </section>
  );
}
