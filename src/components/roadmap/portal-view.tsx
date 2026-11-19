import Link from "next/link";
import { ChartViewer } from "@/components/roadmap/chart-viewer";
import { Reveal } from "@/components/roadmap/reveal";
import { RouteTracker } from "@/components/roadmap/route-tracker";
import { type NavItem, SectionNav } from "@/components/roadmap/section-nav";
import { portal as content } from "@/content/portal";
import { authorityMeaning, definitionMeaning, profileLines, typeKey } from "@/lib/human-design";
import type { HumanDesign, Portal, RoadmapAnswers, RoadmapPlan } from "@/lib/roadmap-portal";

const copy = content.map;

/** Everything a buyer sees inside: hero, sticky menu, soul map, roadmap and their answers. */
export function PortalView({ portal, demo = false }: { portal: Portal; demo?: boolean }) {
  const plan = portal.plan ?? null;
  const answers = portal.roadmap?.answers ?? null;

  const nav: NavItem[] = plan
    ? [
        { id: "partida", label: copy.nav.start },
        { id: "jugador", label: copy.nav.player },
        { id: "posicion", label: copy.nav.position },
        { id: "juego", label: copy.nav.game },
        { id: "ruta", label: copy.nav.route },
      ]
    : [
        { id: "jugador", label: copy.nav.player },
        { id: "roadmap", label: copy.nav.roadmap },
      ];

  return (
    <>
      {demo && <p className="portal-demo">{copy.demoBanner}</p>}

      <section className="portal-hero">
        <h1 className="portal-title">{copy.greeting(portal.name)}</h1>
        {plan ? (
          <>
            <p className="portal-kicker">{copy.headlineKicker}</p>
            <p className="portal-headline">{plan.headline}</p>
          </>
        ) : (
          <p className="portal-lead">{copy.lead}</p>
        )}
        {portal.tier === "vip" && <p className="portal-badge">{copy.vip}</p>}
      </section>

      <SectionNav items={nav} />

      {plan && <StartSection plan={plan} />}
      <PlayerSection humanDesign={portal.humanDesign ?? null} plan={plan} answers={answers} />
      {plan ? <PlanSections plan={plan} storageKey={`${portal.email}:${plan.generatedAt}`} /> : <PendingRoadmap hasAnswers={!!answers} />}

      {answers && <AnswersSection answers={answers} />}
    </>
  );
}

function SectionHead({ kicker, title, lead }: { kicker: string; title: string; lead?: string }) {
  return (
    <header className="portal-section-head">
      <p className="portal-kicker">{kicker}</p>
      <h2 className="portal-heading">{title}</h2>
      {lead && <p className="portal-lead">{lead}</p>}
    </header>
  );
}

function StartSection({ plan }: { plan: RoadmapPlan }) {
  const c = copy.start;
  return (
    <section id="partida" className="portal-section">
      <SectionHead kicker={c.kicker} title={c.title} />
      <Reveal className="portal-split">
        <article className="portal-card">
          <p className="portal-card-label">{c.today}</p>
          <p className="portal-card-text">{plan.startingPoint.today}</p>
        </article>
        <article className="portal-card is-alert">
          <p className="portal-card-label">{c.bottleneck}</p>
          <p className="portal-card-text">{plan.startingPoint.bottleneck}</p>
        </article>
      </Reveal>
    </section>
  );
}

function PlayerSection({
  humanDesign,
  plan,
  answers,
}: {
  humanDesign: HumanDesign | null;
  plan: RoadmapPlan | null;
  answers: RoadmapAnswers | null;
}) {
  const c = copy.player;
  const ready = humanDesign && (humanDesign.status === "ready" || humanDesign.status === "partial");
  const key = typeKey(humanDesign?.type ?? null);
  const authority = authorityMeaning(humanDesign?.authority ?? null);
  const lines = profileLines(humanDesign?.profile ?? null);
  const definition = definitionMeaning(humanDesign?.definition ?? null);
  const stats = humanDesign
    ? [
        { label: c.stats.type, value: humanDesign.type, hint: key?.energy },
        { label: c.stats.authority, value: humanDesign.authority, hint: authority?.text },
        { label: c.stats.profile, value: humanDesign.profile, hint: lines.join(" ") || undefined },
        { label: c.stats.definition, value: humanDesign.definition, hint: definition ?? undefined },
      ].filter((s) => s.value)
    : [];
  const reading = humanDesign?.summary?.split(/\n\s*\n/).filter(Boolean) ?? [];

  return (
    <section id="jugador" className="portal-section">
      <SectionHead kicker={c.kicker} title={c.title} lead={c.lead} />
      <Reveal className="portal-player">
        <div className="portal-player-chart">
          <ChartViewer
            imageUrl={ready ? humanDesign.imageUrl : null}
            alt={c.chartAlt}
            zoomLabel={c.zoom}
            closeLabel={c.close}
          />
          {!ready && (
            <p className="portal-status">
              <span className="portal-dot" aria-hidden="true" />
              {humanDesign?.status === "failed" ? c.failed : c.pending}
            </p>
          )}
          {!ready && answers && <BirthData answers={answers} />}
        </div>

        {ready && (
          <div className="portal-player-stats">
            <dl className="portal-stats">
              {stats.map((stat) => (
                <div key={stat.label} className="portal-stat">
                  <dt>{stat.label}</dt>
                  <dd>
                    <strong>{stat.value}</strong>
                    {stat.hint && <span>{stat.hint}</span>}
                  </dd>
                </div>
              ))}
            </dl>
            {key && (
              <div className="portal-keys">
                <p>
                  <span>{c.strategy}</span>
                  {key.strategy}
                </p>
                <p>
                  <span>{c.signature}</span>
                  {key.signature}
                </p>
                <p>
                  <span>{c.notSelf}</span>
                  {key.notSelf}
                </p>
              </div>
            )}
          </div>
        )}
      </Reveal>

      {plan && (
        <Reveal className="portal-split">
          <article className="portal-card is-wide">
            <p className="portal-card-label">{c.essence}</p>
            <p className="portal-quote">{plan.player.essence}</p>
          </article>
          <article className="portal-card">
            <p className="portal-card-label">{c.strengths}</p>
            <ul className="portal-list is-plus">
              {plan.player.strengths.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </article>
          <article className="portal-card">
            <p className="portal-card-label">{c.watchOut}</p>
            <ul className="portal-list is-minus">
              {plan.player.watchOut.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </article>
        </Reveal>
      )}

      {ready && reading.length > 0 && (
        <Reveal>
          <details className="portal-card portal-reading" open={!plan}>
            <summary>{c.reading}</summary>
            {reading.map((block) => (
              <p key={block}>{block}</p>
            ))}
          </details>
        </Reveal>
      )}
    </section>
  );
}

function BirthData({ answers }: { answers: RoadmapAnswers }) {
  if (!answers.birthDate && !answers.birthTime && !answers.birthPlace) return null;
  return (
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
  );
}

function PlanSections({ plan, storageKey }: { plan: RoadmapPlan; storageKey: string }) {
  return (
    <>
      <section id="posicion" className="portal-section">
        <SectionHead kicker={copy.position.kicker} title={copy.position.title} />
        <Reveal className="portal-split">
          <article className="portal-card is-wide">
            <p className="portal-card-label">{copy.position.represent}</p>
            <p className="portal-quote">{plan.position.represent}</p>
          </article>
          <article className="portal-card is-wide is-light">
            <p className="portal-card-label">{copy.position.message}</p>
            <p className="portal-quote">«{plan.position.message}»</p>
          </article>
        </Reveal>
      </section>

      <section id="juego" className="portal-section">
        <SectionHead kicker={copy.game.kicker} title={copy.game.title} />
        <Reveal className="portal-split">
          <article className="portal-card">
            <p className="portal-card-label">{copy.game.create}</p>
            <ol className="portal-list is-numbered">
              {plan.game.create.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </article>
          <article className="portal-card">
            <p className="portal-card-label">{copy.game.sell}</p>
            <ol className="portal-list is-numbered">
              {plan.game.sell.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </article>
        </Reveal>
      </section>

      <section id="ruta" className="portal-section">
        <SectionHead kicker={copy.route.kicker} title={copy.route.title} lead={copy.route.lead} />
        <RouteTracker stages={plan.route} storageKey={storageKey} progressLabel={copy.route.progress} />
        <Reveal>
          <article className="portal-card portal-next">
            <p className="portal-card-label">{copy.nextMove}</p>
            <p className="portal-quote">{plan.nextMove}</p>
          </article>
        </Reveal>
        {plan.answer && (
          <Reveal>
            <article className="portal-card">
              <p className="portal-card-label">{copy.answerTitle}</p>
              <p className="portal-card-question">{plan.answer.question}</p>
              <p className="portal-card-text">{plan.answer.response}</p>
            </article>
          </Reveal>
        )}
      </section>
    </>
  );
}

function PendingRoadmap({ hasAnswers }: { hasAnswers: boolean }) {
  return (
    <section id="roadmap" className="portal-section">
      <SectionHead kicker="01" title={copy.roadmapTitle} />
      <article className="portal-card">
        {hasAnswers ? (
          <>
            <p className="portal-status">
              <span className="portal-dot" aria-hidden="true" />
              {copy.preparing}
            </p>
            <p className="portal-card-text">{copy.roadmapPending}</p>
          </>
        ) : (
          <>
            <p className="portal-card-text">{copy.noAnswers}</p>
            <Link href={copy.noAnswersHref} className="portal-submit">
              {copy.noAnswersCta}
            </Link>
          </>
        )}
      </article>
    </section>
  );
}

function AnswersSection({ answers }: { answers: RoadmapAnswers }) {
  return (
    <section className="portal-section">
      <details className="portal-card portal-answers">
        <summary>{copy.answersTitle}</summary>
        <dl>
          {content.answers.map(([key, label]) => {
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
    </section>
  );
}
