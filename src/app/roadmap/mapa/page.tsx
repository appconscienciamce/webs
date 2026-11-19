import type { Metadata } from "next";
import { cookies } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";
import { logout } from "@/app/roadmap/actions";
import { AsciiBackground } from "@/components/roadmap/ascii-background";
import { portal } from "@/content/portal";
import { type Portal, SESSION_COOKIE, loadPortal } from "@/lib/roadmap-portal";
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
          <PortalContent portal={result.portal} />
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

function PortalContent({ portal: data }: { portal: Portal }) {
  const answers = data.roadmap?.answers;
  return (
    <>
      <section className="portal-intro">
        <h1 className="portal-title">{copy.greeting(data.name)}</h1>
        <p className="portal-lead">{copy.lead}</p>
        {data.tier === "vip" && <p className="portal-badge">{copy.vip}</p>}
      </section>

      <section className="portal-card" aria-labelledby="portal-roadmap">
        <h2 id="portal-roadmap" className="portal-heading">
          {copy.roadmapTitle}
        </h2>
        {answers ? (
          <>
            <p className="portal-status">
              <span className="portal-dot" aria-hidden="true" />
              {copy.preparing}
            </p>
            <p className="portal-lead">{copy.roadmapPending}</p>
            <details className="portal-answers">
              <summary>{copy.answersTitle}</summary>
              <dl>
                {portal.answers.map(([key, label]) => {
                  const value = answers[key];
                  if (!value) return null;
                  return (
                    <div key={key} className="portal-answer">
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  );
                })}
              </dl>
            </details>
          </>
        ) : (
          <>
            <p className="portal-lead">{copy.noAnswers}</p>
            <Link href={copy.noAnswersHref} className="portal-submit">
              {copy.noAnswersCta}
            </Link>
          </>
        )}
      </section>

      <section className="portal-card" aria-labelledby="portal-soul">
        <h2 id="portal-soul" className="portal-heading">
          {copy.soulTitle}
        </h2>
        <p className="portal-lead">{copy.soulPending}</p>
        <ul className="portal-charts">
          {copy.charts.map((chart) => (
            <li key={chart} className="portal-chart">
              <span>{chart}</span>
              <span className="portal-status">
                <span className="portal-dot" aria-hidden="true" />
                {copy.preparing}
              </span>
            </li>
          ))}
        </ul>
        {answers && (answers.birthDate || answers.birthTime || answers.birthPlace) && (
          <>
          <p className="portal-birth-title">{copy.birthTitle}</p>
          <dl className="portal-birth">
            {answers.birthDate && (
              <div>
                <dt>{copy.birthDate}</dt>
                <dd>{answers.birthDate}</dd>
              </div>
            )}
            {answers.birthTime && (
              <div>
                <dt>{copy.birthTime}</dt>
                <dd>{answers.birthTime}</dd>
              </div>
            )}
            {answers.birthPlace && (
              <div>
                <dt>{copy.birthPlace}</dt>
                <dd>{answers.birthPlace}</dd>
              </div>
            )}
          </dl>
          </>
        )}
      </section>
    </>
  );
}
