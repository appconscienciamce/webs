"use client";

import { useRef } from "react";

function isPdf(url: string): boolean {
  try {
    return new URL(url, "https://placeholder.invalid").pathname.toLowerCase().endsWith(".pdf");
  } catch {
    return /\.pdf($|[?#])/i.test(url);
  }
}

/**
 * The buyer's real Human Design chart, exactly as the MCE app generated it: an image with a
 * full-screen view, or a PDF with an "open" button (and an inline preview on wide screens).
 * With no chart yet it shows nothing: the caller explains the state in text. Never a stand-in drawing.
 */
export function ChartViewer({
  imageUrl,
  alt,
  zoomLabel,
  closeLabel,
  openPdfLabel,
  pdfTitle,
  pdfFallback,
}: {
  imageUrl: string;
  alt: string;
  zoomLabel: string;
  closeLabel: string;
  openPdfLabel: string;
  pdfTitle: string;
  pdfFallback: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  if (isPdf(imageUrl)) {
    return (
      <div className="chart is-pdf">
        <object data={`${imageUrl}#toolbar=0&navpanes=0&view=FitH`} type="application/pdf" title={pdfTitle} className="chart-pdf">
          <p className="chart-pdf-fallback">{pdfFallback}</p>
        </object>
        <a href={imageUrl} target="_blank" rel="noopener noreferrer" className="portal-submit chart-open">
          {openPdfLabel}
        </a>
      </div>
    );
  }

  return (
    <div className="chart">
      <button type="button" className="chart-frame" onClick={() => dialogRef.current?.showModal()}>
        {/* External chart image from the MCE app's provider: plain img, no Next optimizer. */}
        <img src={imageUrl} alt={alt} loading="lazy" />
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
          <button type="submit" className="portal-link">
            {closeLabel}
          </button>
        </form>
      </dialog>
    </div>
  );
}
