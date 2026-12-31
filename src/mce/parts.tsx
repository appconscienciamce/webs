import Image from "next/image";
import Link from "next/link";
import type { TitleParts } from "@/content/mce";
import type { AreaId, AreaScore } from "./starting-map";

export function Title({ parts }: { parts: TitleParts }) {
  return (
    <>
      {parts[0]} <em>{parts[1]}</em>
    </>
  );
}

export function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

/** The official wordmark, redrawn at a larger size from the brand's own files. */
export function Logo({ sizes, priority }: { sizes: string; priority?: boolean }) {
  return <Image className="logo" src="/mce/logotipo.webp" alt="Consciencia MCE" width={1387} height={91} sizes={sizes} priority={priority} />;
}

/** An offer that exists and is closed: a sealed plate, with nothing to press. */
export function Sealed({ name, status }: { name: TitleParts; status: string }) {
  return (
    <div className="sealed">
      <div className="sealed-plate">
        <svg className="sealed-lock" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <path d="M8 11V7.5a4 4 0 0 1 8 0V11" />
          <rect x="5" y="11" width="14" height="9.5" rx="2" />
          <path d="M12 14.6v2.4" />
        </svg>
        <p>
          <strong>
            <Title parts={name} />
          </strong>
          <span>{status}</span>
        </p>
      </div>
    </div>
  );
}

/** Header of the inner pages. Without `back` it leads nowhere: the class page asks for one thing only. */
export function Brand({ back }: { back?: string }) {
  return (
    <header className="brand">
      {back && (
        <Link href={back}>
          <Arrow />
          <span>Volver</span>
        </Link>
      )}
      <Logo sizes="260px" priority />
    </header>
  );
}

/** One line per area, as long as its score. */
export function Bars({ areas, chosen }: { areas: AreaScore[]; chosen?: AreaId | null }) {
  return (
    <ul className="bars">
      {areas.map(({ area, score, phrase }, i) => (
        <li key={area.id} data-chosen={area.id === chosen || undefined}>
          <span className="bar-name">{area.name}</span>
          <span className="bar-score">{score === null ? "–" : `${score}/100`}</span>
          <span className="bar" aria-hidden="true">
            <i style={{ "--score": (score ?? 0) / 100, "--i": i } as React.CSSProperties} />
          </span>
          <span className="bar-phrase">{phrase}</span>
        </li>
      ))}
    </ul>
  );
}
