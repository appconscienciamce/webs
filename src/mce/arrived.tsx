"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { TitleParts } from "@/content/mce";
import { Moon } from "./moon";
import { Brand, Title } from "./parts";
import { recallSignup } from "./signup";

/** The title, said to the person by name when this device knows it. */
export function NamedTitle({ parts }: { parts: TitleParts }) {
  const [name, setName] = useState("");
  useEffect(() => setName(recallSignup()?.name ?? ""), []);
  const [first, second] = parts;
  return <Title parts={[name ? `${name}, ${first[0].toLowerCase()}${first.slice(1)}` : first, second]} />;
}

/** One turn of the infinity, as a path. */
const INFINITY = `M${Array.from({ length: 97 }, (_, i) => {
  const t = (i / 96) * 2 * Math.PI + Math.PI / 2;
  const d = 1 + Math.sin(t) ** 2;
  return `${((190 * Math.cos(t)) / d).toFixed(1)} ${((190 * Math.sin(t) * Math.cos(t)) / d).toFixed(1)}`;
}).join("L")}Z`;

/** The symbol of the brand comes out of a line of light. */
function Sign() {
  return (
    <div className="sign" aria-hidden="true">
      <svg viewBox="-210 -90 420 180" fill="none">
        <path className="sign-glow" d={INFINITY} pathLength={1} />
        <path className="sign-line" d={INFINITY} pathLength={1} />
        <path className="sign-spark" d={INFINITY} pathLength={1} />
      </svg>
      <i className="sign-burst" />
      <Image src="/media/brand/atlas-sticker.webp" alt="" width={560} height={549} sizes="200px" priority />
    </div>
  );
}

/** What waits on the other side of a form. `scene`: the symbol lights up, the moon rises, or the photo speaks by itself. */
export function Arrived({
  title,
  text,
  photo,
  scene,
  children,
}: {
  title: TitleParts;
  text?: string;
  /** `front`: what stands before the moon, cut out of the same photo. */
  photo: { src: string; upright?: string; front?: string };
  scene?: "sign" | "moon";
  children?: React.ReactNode;
}) {
  return (
    <main className="arrived" data-scene={scene}>
      <div className="arrived-photo">
        {photo.upright && <Image className="only-upright" src={photo.upright} alt="" fill sizes="max(100vw, 67vh)" priority />}
        <Image className={photo.upright && "only-wide"} src={photo.src} alt="" fill sizes="max(100vw, 67vh)" priority />
        {scene === "moon" && (
          <div className="arrived-moon">
            <Moon lit={1} />
          </div>
        )}
        {photo.front && <Image className="arrived-front" src={photo.front} alt="" fill sizes="max(100vw, 67vh)" priority />}
      </div>
      {scene && (
        <div className="sparks" aria-hidden="true">
          {Array.from({ length: 18 }, (_, i) => (
            <i key={i} style={{ "--x": (i * 53 + 7) % 100, "--n": i, "--big": 1 + (i % 3) } as React.CSSProperties} />
          ))}
        </div>
      )}
      <Brand />
      <div className="arrived-body">
        {scene === "sign" && <Sign />}
        <h1>
          <NamedTitle parts={title} />
        </h1>
        {text && <p className="lead">{text}</p>}
        {children}
      </div>
    </main>
  );
}
