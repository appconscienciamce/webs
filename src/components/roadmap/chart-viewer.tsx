"use client";

import { useRef, useState } from "react";

function isPdf(url: string): boolean {
  try {
    return new URL(url, "https://placeholder.invalid").pathname.toLowerCase().endsWith(".pdf");
  } catch {
    return /\.pdf($|[?#])/i.test(url);
  }
}

/**
 * The buyer's real Human Design chart, exactly as the MCE app generated it: a large image with a
 * full-screen view, or a PDF with an "open" button (and an inline preview on wide screens).
 * If the file can't be loaded it says so in text. Never a stand-in drawing.
 */
export function ChartViewer({
  imageUrl,
  alt,
  zoomLabel,
  closeLabel,
  openPdfLabel,
  pdfTitle,
  pdfFallback,
  missingLabel,
}: {
  imageUrl: string;
  alt: string;
  zoomLabel: string;
  closeLabel: string;
  openPdfLabel: string;
  pdfTitle: string;
  pdfFallback: string;
  /** Shown when the image fails to load. */
  missingLabel: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [failed, setFailed] = useState(false);

  if (isPdf(imageUrl)) {
    return (
      <div className="chart is-pdf">
        <object data={`${imageUrl}#toolbar=0&navpanes=0&view=FitH`} type="application/pdf" title={pdfTitle} className="chart-pdf">
          <p className="chart-pdf-fallback">{pdfFallback}</p>
        </object>
        <a href={imageUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary chart-open">
          {openPdfLabel}
        </a>
      </div>
    );
  }

  if (failed) {
    return (
      <div className="portal-card chart-empty" role="status">
        <p className="portal-status">
          <span className="portal-dot" aria-hidden="true" />
          {missingLabel}
        </p>
      </div>
    );
  }

  return (
    <div className="chart">
      <button type="button" className="chart-frame" onClick={() => dialogRef.current?.showModal()} aria-label={zoomLabel}>
        {/* Chart image from the MCE app's provider (or the demo file): plain img, no Next optimizer. */}
        <img src={imageUrl} alt={alt} onError={() => setFailed(true)} />
        <span className="chart-zoom">{zoomLabel}</span>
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
          <button type="submit" className="btn btn-secondary">
            {closeLabel}
          </button>
        </form>
      </dialog>
    </div>
  );
}
