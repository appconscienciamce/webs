import type { Metadata } from "next";
import { cookies } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";
import { logout } from "@/app/roadmap/actions";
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

  if (!result.ok) {
    return (
      <main className="portal portal-center">
        <section className="portal-card">
          <p className="portal-lead">{copy.unavailable}</p>
          <Link href="/roadmap/mapa" className="portal-submit">
            {copy.retry}
          </Link>
        </section>
      </main>
    );
  }

  return (
    <div className="portal">
      <PortalView
        portal={result.portal}
        footer={
          <form action={logout}>
            <button type="submit" className="portal-link">
              {copy.logout}
            </button>
          </form>
        }
      />
    </div>
  );
}
