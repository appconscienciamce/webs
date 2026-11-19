"use client";

import { useRef } from "react";

/**
 * The Human Design chart: the image from the MCE app with a full-screen view, or a drawn
 * bodygraph outline while the chart is not there yet.
 */
export function ChartViewer({
  imageUrl,
  alt,
  zoomLabel,
  closeLabel,
}: {
  imageUrl: string | null;
  alt: string;
  zoomLabel: string;
  closeLabel: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  if (!imageUrl) {
    return (
      <div className="portal-chart-frame is-empty">
        <Bodygraph />
      </div>
    );
  }

  return (
    <>
      <button type="button" className="portal-chart-frame" onClick={() => dialogRef.current?.showModal()}>
        {/* External chart image from the MCE app's provider: plain img, no Next optimizer. */}
        <img src={imageUrl} alt={alt} loading="lazy" />
        <span className="portal-chart-zoom">{zoomLabel}</span>
      </button>
      <dialog
        ref={dialogRef}
        className="portal-lightbox"
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        <img src={imageUrl} alt={alt} />
        <form method="dialog">
          <button type="submit" className="portal-link">
            {closeLabel}
          </button>
        </form>
      </dialog>
    </>
  );
}

/** The nine centres and their channels, drawn as a line figure. */
function Bodygraph() {
  const centres = [
    "M100 18 L122 52 L78 52 Z", // head
    "M78 64 L122 64 L100 98 Z", // ajna
    "M84 112 h32 v32 h-32 Z", // throat
    "M100 158 L124 182 L100 206 L76 182 Z", // identity (G)
    "M134 190 L156 204 L134 218 Z", // heart
    "M84 226 h32 v32 h-32 Z", // sacral
    "M30 214 L64 240 L30 266 Z", // spleen
    "M170 214 L136 240 L170 266 Z", // solar plexus
    "M84 274 h32 v32 h-32 Z", // root
  ];
  const channels = [
    "M100 52 V64",
    "M100 98 V112",
    "M100 144 V158",
    "M100 206 V226",
    "M100 258 V274",
    "M84 136 L48 222",
    "M116 136 L152 222",
    "M124 182 L134 200",
    "M84 290 L48 258",
    "M116 290 L152 258",
    "M84 242 L64 240",
    "M116 242 L136 240",
  ];
  return (
    <svg viewBox="0 0 200 320" className="portal-bodygraph" aria-hidden="true">
      {channels.map((d) => (
        <path key={d} d={d} className="portal-bodygraph-channel" />
      ))}
      {centres.map((d, i) => (
        <path key={d} d={d} className="portal-bodygraph-centre" style={{ animationDelay: `${i * 0.25}s` }} />
      ))}
    </svg>
  );
}
