"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { Door } from "@/content/mce";
import { buildCurve } from "./curve";
import { Title } from "./parts";
import { PortalLink } from "./portal";
import { STILL } from "./stage";

/** A multiple of the trip photos, so the list closes without two equal cards side by side. */
const CARDS = 24;
const LAP_SECONDS = 75;
const INTRO_MS = 1500;
/** Same width as the layout change in mce.css: below it the symbol stands upright. */
const UPRIGHT = "(max-width: 799px)";

const settle = (x: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 4);

// What the server draws, and what stays when motion is off: the same symbol, standing still.
const resting = buildCurve(1.8);

type Side = "club" | "trip";

export function PhotoInfinity({ club, trip, photos }: { club: Door; trip: Door; photos: Record<Side, string[]> }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const sizeRef = useRef<HTMLElement>(null);
  const eagleRef = useRef<HTMLDivElement>(null);
  const focus = useRef<Side | null>(null);

  useEffect(() => {
    const root = rootRef.current!;
    const scene = sceneRef.current!;
    const size = sizeRef.current!;
    const eagle = eagleRef.current!;
    if (matchMedia(STILL).matches) return;

    const cards = [...scene.querySelectorAll<HTMLElement>("[data-card]")].map((card) => ({
      card,
      club: card.children[0].firstElementChild as HTMLElement,
      trip: card.children[1].firstElementChild as HTMLElement,
    }));
    const upright = matchMedia(UPRIGHT);
    let length = 0;
    let width = 0;
    let curve = resting;
    const measure = () => {
      length = size.offsetWidth;
      width = size.offsetHeight;
      if (length && width) curve = buildCurve(length / width);
    };
    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(size);

    let progress = 0;
    let push = 0;
    let calm = 1;
    const light = { club: 1, trip: 1 };
    const lean = { x: 0, y: 0, toX: 0, toY: 0 };
    // Where the eagle looks, from -1 to 1 on each axis: 0 is straight ahead.
    const gaze = { x: 0, y: 0, toX: 0, toY: 0 };
    let started = 0;
    let last = 0;
    let request = 0;

    const draw = (now: number) => {
      started ||= now;
      const seconds = Math.min(0.05, (now - (last || now)) / 1000);
      last = now;
      const ease = 1 - Math.exp(-seconds * 5);

      calm += ((focus.current ? 0.25 : 1) - calm) * ease;
      light.club += ((focus.current === "trip" ? 0.22 : 1) - light.club) * ease;
      light.trip += ((focus.current === "club" ? 0.22 : 1) - light.trip) * ease;
      push *= Math.exp(-seconds * 2.4);
      const intro = settle((now - started) / INTRO_MS);
      progress += seconds * (calm / LAP_SECONDS + push + (1 - intro) * 0.35);
      lean.x += (lean.toX - lean.x) * ease;
      lean.y += (lean.toY - lean.y) * ease;
      scene.style.transform = `rotateX(${lean.x.toFixed(2)}deg) rotateY(${lean.y.toFixed(2)}deg)`;
      gaze.x += (gaze.toX - gaze.x) * ease;
      gaze.y += (gaze.toY - gaze.y) * ease;
      // It turns towards the pointer and leans a few pixels to it, without leaving its place.
      eagle.style.transform =
        `perspective(800px) translate3d(${(gaze.x * 20).toFixed(2)}px,${(gaze.y * 14).toFixed(2)}px,0) ` +
        `rotateX(${(gaze.y * -13).toFixed(2)}deg) rotateY(${(gaze.x * 20).toFixed(2)}deg)`;
      eagle.style.setProperty("--light-x", `${(50 + gaze.x * 45).toFixed(1)}%`);
      eagle.style.setProperty("--light-y", `${(45 + gaze.y * 45).toFixed(1)}%`);

      const stands = upright.matches;
      const deep = Math.min(length, 520) * 0.34;
      cards.forEach((item, i) => {
        const spot = curve(progress + i / CARDS);
        const out = settle((now - started - i * 16) / INTRO_MS);
        const along = spot.along * length * out;
        const across = spot.across * width * out;
        const x = stands ? across : along;
        const y = stands ? along : across;
        const bend = -22 * spot.along;
        item.card.style.transform =
          `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,${(spot.depth * deep * out).toFixed(1)}px) ` +
          `rotate${stands ? "X" : "Y"}(${(stands ? -bend : bend).toFixed(1)}deg) ` +
          `rotateY(${spot.turn.toFixed(1)}deg) scale(${(0.35 + 0.65 * out).toFixed(3)})`;
        const shade = (0.62 + 0.38 * spot.depth) * out;
        const near = 0.4 + 0.6 * shade;
        item.club.style.opacity = (near * light.club * out).toFixed(3);
        item.trip.style.opacity = (near * light.trip * out).toFixed(3);
      });
      root.dataset.live = "";
      request = requestAnimationFrame(draw);
    };

    const watch = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(request);
      last = 0;
      if (entry.isIntersecting) request = requestAnimationFrame(draw);
    });
    watch.observe(root);

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      lean.toY = (e.clientX / innerWidth - 0.5) * 14;
      lean.toX = (0.5 - e.clientY / innerHeight) * 10;
      const { left, top, width: wide, height: tall } = root.getBoundingClientRect();
      const reach = (distance: number, whole: number) => Math.min(1, Math.max(-1, distance / (whole / 2)));
      gaze.toX = reach(e.clientX - left - wide / 2, wide);
      gaze.toY = reach(e.clientY - top - tall / 2, tall);
      eagle.dataset.lit = "";
    };
    const onLeave = () => {
      lean.toX = lean.toY = gaze.toX = gaze.toY = 0;
      delete eagle.dataset.lit;
    };
    let scrolled = scrollY;
    const onScroll = () => {
      push = Math.min(0.22, push + Math.abs(scrollY - scrolled) * 0.00035);
      scrolled = scrollY;
    };
    addEventListener("pointermove", onPointer, { passive: true });
    addEventListener("scroll", onScroll, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(request);
      resize.disconnect();
      watch.disconnect();
      removeEventListener("pointermove", onPointer);
      removeEventListener("scroll", onScroll);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const loop = (side: Side, door: Door) => (
    // Coming near lights up its photos. Only the button is pressed.
    <div
      className={`loop loop-${side}`}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") focus.current = side;
      }}
      onPointerLeave={() => (focus.current = null)}
      onFocus={() => (focus.current = side)}
      onBlur={() => (focus.current = null)}
    >
      <p className="loop-status">{door.status}</p>
      <h2 className="loop-name" id={`loop-${side}`}>
        <Title parts={door.name} />
      </h2>
      <PortalLink href={door.href} photo={door.photo} label={door.action} aria-describedby={`loop-${side}`} />
    </div>
  );

  return (
    <div className="infinity" ref={rootRef}>
      <div className="infinity-stage" aria-hidden="true">
        <i className="infinity-size" ref={sizeRef} />
        <div className="infinity-scene" ref={sceneRef}>
          {Array.from({ length: CARDS }, (_, i) => {
            const spot = resting(i / CARDS);
            return (
              <div
                key={i}
                data-card
                className="card"
                style={
                  {
                    "--along": spot.along.toFixed(4),
                    "--across": spot.across.toFixed(4),
                    "--depth": spot.depth.toFixed(4),
                    "--turn": `${spot.turn.toFixed(1)}deg`,
                  } as React.CSSProperties
                }
              >
                {(["club", "trip"] as const).map((side) => (
                  <span key={side} className="card-side">
                    {/* Already cropped to its display size, and moving all the time: the optimizer adds nothing. */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={photos[side][i % photos[side].length]} alt="" width={330} height={440} decoding="async" />
                  </span>
                ))}
              </div>
            );
          })}
        </div>
        {/* Outside the scene on purpose: the photos cross behind it. Always the whole logo: never cut the eagle from its infinity. */}
        <i className="mark mark-shade" />
      </div>
      {loop("club", club)}
      {loop("trip", trip)}
      <div className="mark">
        <div className="eagle" ref={eagleRef}>
          <Image src="/media/brand/atlas-sticker.webp" alt="" width={560} height={549} priority />
          <i className="eagle-light" />
        </div>
      </div>
    </div>
  );
}
