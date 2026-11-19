import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PortalView } from "@/components/roadmap/portal-view";
import { portal } from "@/content/portal";
import { demoPortal } from "@/content/portal-demo";
import "../portal.css";

export const metadata: Metadata = {
  title: portal.seo.title,
  description: portal.seo.description,
  openGraph: { title: portal.seo.title, description: portal.seo.description },
  twitter: { title: portal.seo.title, description: portal.seo.description },
  robots: { index: false, follow: false },
};

/** The portal filled with made-up data, to review the design. Development only. */
export default function RoadmapDemoPage() {
  if (process.env.NODE_ENV === "production") notFound();
  return (
    <div className="portal">
      <PortalView portal={demoPortal} footer={<p className="portal-demo">{portal.map.demoBanner}</p>} />
    </div>
  );
}
