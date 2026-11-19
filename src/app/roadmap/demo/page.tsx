import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AsciiBackground } from "@/components/roadmap/ascii-background";
import { PortalView } from "@/components/roadmap/portal-view";
import { portal } from "@/content/portal";
import { demoPortal } from "@/content/portal-demo";
import "../portal.css";

export const metadata: Metadata = {
  title: portal.seo.title,
  robots: { index: false, follow: false },
};

/** The portal filled with made-up data, to review the design. Development only. */
export default function RoadmapDemoPage() {
  if (process.env.NODE_ENV === "production") notFound();
  return (
    <main className="portal">
      <AsciiBackground />
      <div className="portal-page">
        <header className="portal-header">
          <p className="portal-eyebrow">{portal.map.eyebrow}</p>
        </header>
        <PortalView portal={demoPortal} demo />
      </div>
    </main>
  );
}
