import type { Metadata } from "next";
import { KnotBackground } from "@/components/roadmap/knot-background";
import { LoginForm } from "@/components/roadmap/login-form";
import { Win } from "@/components/roadmap/win";
import { portal } from "@/content/portal";
import "../portal.css";

export const metadata: Metadata = {
  title: portal.seo.title,
  description: portal.seo.description,
  openGraph: { title: portal.seo.title, description: portal.seo.description },
  twitter: { title: portal.seo.title, description: portal.seo.description },
  // Only for buyers: not for search results.
  robots: { index: false, follow: false },
};

const copy = portal.login;

export default async function RoadmapLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ vencida?: string }>;
}) {
  const { vencida } = await searchParams;
  return (
    <main className="portal portal-center">
      <KnotBackground />
      <Win file={copy.file} className="login-win">
        <p className="portal-eyebrow">{copy.eyebrow}</p>
        <h1 className="portal-title">{copy.title}</h1>
        <p className="portal-lead">{copy.lead}</p>
        <LoginForm expired={vencida === "1"} />
      </Win>
    </main>
  );
}
