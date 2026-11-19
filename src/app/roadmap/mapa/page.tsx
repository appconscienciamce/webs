import type { Metadata } from "next";
import { cookies } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";
import { logout } from "@/app/roadmap/actions";
import { AsciiBackground } from "@/components/roadmap/ascii-background";
import { PortalView } from "@/components/roadmap/portal-view";
import { portal } from "@/content/portal";
import { SESSION_COOKIE, loadPortal } from "@/lib/roadmap-portal";
import "../portal.css";

export const metadata: Metadata = {
  title: portal.seo.title,
  robots: { index: false, follow: false },
};

const copy = portal.map;

export default async function RoadmapMapPage() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) redirect("/roadmap/login");

  const result = await loadPortal(token);
  if (!result.ok && result.reason === "unauthorized") redirect("/roadmap/login?vencida=1");

  return (
    <main className="portal">
      <AsciiBackground />
      <div className="portal-page">
        <header className="portal-header">
          <p className="portal-eyebrow">{copy.eyebrow}</p>
          <form action={logout}>
            <button type="submit" className="portal-link">
              {copy.logout}
            </button>
          </form>
        </header>
        {result.ok ? (
          <PortalView portal={result.portal} />
        ) : (
          <section className="portal-card">
            <p className="portal-lead">{copy.unavailable}</p>
            <Link href="/roadmap/mapa" className="portal-submit">
              {copy.retry}
            </Link>
          </section>
        )}
      </div>
    </main>
  );
}
