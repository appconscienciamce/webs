"use client";

import Image from "next/image";
import type { TitleParts } from "@/content/mce";
import { EgyptMap, alongRoute } from "./egypt-map";
import { MAP_WIDTH, PLACES } from "./egypt-route";
import { Title } from "./parts";
import { between, ease, piece, useStage } from "./stage";

/** Share of the scroll for the walk itself. Before it comes the title, and after it the whole map. */
const WALK_FROM = 0.09;
const WALK_TO = 0.83;
/** Part of each leg spent moving. The rest is for reading. */
const MOVING = 0.58;

function prepare(track: HTMLElement) {
  const [camera, anchor, whole, heading, ending, shade] = ["camera", "anchor", "whole", "heading", "ending", "shade"].map((name) => piece(track, name));
  const map = camera.firstElementChild as HTMLElement;
  const head = map.querySelector<HTMLElement>(".map-head")!;
  const [glow, walked] = map.querySelectorAll<SVGPathElement>(".map-glow, .map-walked");
  const places = [...map.querySelectorAll<HTMLElement>(".map-place")];
  const steps = [...track.querySelectorAll<HTMLElement>(".route-steps li")];
  const total = walked.getTotalLength();
  const unit = map.offsetWidth / MAP_WIDTH;
  // On a phone the frame of the map starts further in.
  const shift = map.offsetLeft;
  const eye = { x: anchor.offsetLeft, y: anchor.offsetTop };
  const frame = { x: whole.offsetLeft + whole.offsetWidth / 2, y: whole.offsetTop + whole.offsetHeight / 2 };
  // The whole route, with room for the names.
  const from = walked.getPointAtLength(0);
  const last = PLACES[PLACES.length - 1];
  const middle = { x: 610, y: (from.y + last.y) / 2 + 20 };
  const far = Math.min(1, whole.offsetHeight / ((last.y - from.y + 130) * unit), whole.offsetWidth / (330 * unit));

  return (go: number, enter: number) => {
    const legs = between(go, WALK_FROM, WALK_TO) * PLACES.length;
    const leg = Math.min(PLACES.length - 1, Math.floor(legs));
    const rest = legs - leg;
    const reached = leg + ease(between(rest, 0, MOVING));
    const along = alongRoute(reached);
    const point = walked.getPointAtLength(along * total);
    glow.style.strokeDashoffset = walked.style.strokeDashoffset = (1 - along).toFixed(5);

    // The camera walks with the light, and at the end rises until the whole route fits.
    const rise = ease(between(go, WALK_TO + 0.01, 0.95));
    const zoom = 1 + (far - 1) * rise;
    const mix = (a: number, b: number) => a + (b - a) * rise;
    const x = mix(eye.x, frame.x) - (mix(point.x, middle.x) * unit + shift) * zoom;
    const y = mix(eye.y, frame.y) - mix(point.y, middle.y) * unit * zoom;
    camera.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${zoom.toFixed(4)})`;
    camera.style.setProperty("--back", (1 / zoom).toFixed(3));
    camera.style.opacity = between(enter, 0.4, 1).toFixed(3);
    head.style.transform = `translate(${(point.x * unit).toFixed(1)}px,${(point.y * unit).toFixed(1)}px)`;
    places.forEach((place, i) => place.toggleAttribute("data-reached", reached >= i + 0.98));

    // The title leaves for the walk, and comes back with the whole map.
    const end = between(go, 0.92, 0.98);
    const title = 1 - between(legs, 0.02, 0.4) + end;
    heading.style.opacity = title.toFixed(3);
    heading.style.transform = `translateY(${((1 - title) * (end > 0 ? 24 : -60)).toFixed(1)}px)`;
    heading.style.visibility = title === 0 ? "hidden" : "visible";

    steps.forEach((step, i) => {
      // Each one opens as the light gets there, and closes when it leaves.
      const open = ease(between(legs, i + MOVING * 0.72, i + MOVING + 0.12));
      const shut = i === steps.length - 1 ? between(rise, 0, 0.3) : between(legs, i + 1.02, i + 1.2);
      step.style.setProperty("--open", (open * (1 - shut)).toFixed(3));
      step.style.visibility = open === 0 || shut === 1 ? "hidden" : "visible";
    });
    shade.style.opacity = (1 - rise * 0.85).toFixed(3);

    // Still transparent: it must not take clicks or the keyboard focus.
    ending.style.visibility = end === 0 ? "hidden" : "visible";
  };
}

/** The starting map as a real one: scrolling walks the Nile, and each stop is one step. */
export function Route({
  title,
  text,
  steps,
  children,
}: {
  title: TitleParts;
  text: string;
  steps: { text: string; photo: string }[];
  children: React.ReactNode;
}) {
  const track = useStage<HTMLElement>(prepare);
  return (
    <section className="route" ref={track}>
      <div className="route-view">
        <div className="route-camera" data-part="camera">
          <EgyptMap legs={PLACES.length} />
        </div>
        <i className="route-shade" data-part="shade" />
        <i className="route-anchor" data-part="anchor" />
        <i className="route-whole" data-part="whole" />
        <div className="route-heading" data-part="heading">
          <h2>
            <Title parts={title} />
          </h2>
          <p>{text}</p>
          <div className="route-ending" data-part="ending">
            {children}
          </div>
        </div>
        <ol className="route-steps">
          {steps.map((step, i) => (
            <li key={step.text}>
              <span className="route-door">
                <Image src={step.photo} alt="" width={480} height={682} sizes="(min-width: 900px) 300px, 40vw" />
              </span>
              <div>
                <span className="route-place">{PLACES[i].name}</span>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
