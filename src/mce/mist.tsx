"use client";

import type { TitleParts } from "@/content/mce";
import { Title } from "./parts";
import { between, ease, piece, useStage } from "./stage";

const FIRST = 0.03;
const EACH = 0.2;

function prepare(track: HTMLElement) {
  const [white, heading, near, far] = ["white", "heading", "near", "far"].map((name) => piece(track, name));
  const items = [...track.querySelectorAll<HTMLElement>("li")].map((item) => ({ words: item.firstElementChild as HTMLElement, cloud: item.lastElementChild as HTMLElement }));

  const clear = (words: HTMLElement, seen: number) => {
    words.style.opacity = seen.toFixed(3);
    words.style.filter = seen === 1 ? "" : `blur(${((1 - seen) * 18).toFixed(1)}px)`;
    words.style.transform = `translateY(${((1 - seen) * 22).toFixed(1)}px) scale(${(1.1 - seen * 0.1).toFixed(4)})`;
  };

  return (go: number, enter: number) => {
    white.style.opacity = (1 - between(enter, 0.3, 1) + between(go, 0.9, 1)).toFixed(3);
    near.style.transform = `translate3d(${(18 - go * 46).toFixed(2)}%,0,0)`;
    far.style.transform = `translate3d(${(-22 + go * 34).toFixed(2)}%,0,0)`;
    clear(heading, ease(between(enter, 0.42, 1)));
    items.forEach(({ words, cloud }, i) => {
      const seen = ease(between(go, FIRST + i * EACH, FIRST + (i + 1) * EACH));
      clear(words, seen);
      // The cloud in front of it drifts away as the words come through.
      cloud.style.opacity = (1 - seen).toFixed(3);
      cloud.style.transform = `translate3d(${(seen * (i % 2 ? -34 : 34)).toFixed(1)}%,${(seen * -12).toFixed(1)}%,0) scale(${(1 + seen * 0.35).toFixed(3)})`;
    });
  };
}

/** Inside the light: each part of life comes out from behind a cloud as the page moves. */
export function Mist({ title, items }: { title: TitleParts; items: { name: string; question: string }[] }) {
  const track = useStage<HTMLElement>(prepare);
  return (
    <section className="mist sheet" ref={track}>
      <div className="mist-view">
        <i className="cloud mist-far" data-part="far" />
        <div className="mist-body">
          <h2 data-part="heading">
            <Title parts={title} />
          </h2>
          <ul>
            {items.map((item, i) => (
              // The first ones stand in front: what is already clear stays clear of the clouds still to go.
              <li key={item.name} style={{ "--layer": 2 * (items.length - i) } as React.CSSProperties}>
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.question}</p>
                </div>
                <i className="cloud mist-puff" />
              </li>
            ))}
          </ul>
        </div>
        <i className="cloud mist-near" data-part="near" />
        <i className="veil" data-part="white" />
      </div>
    </section>
  );
}
