import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ChartViewer } from "@/components/roadmap/chart-viewer";
import { PortalShell, type ShellSection } from "@/components/roadmap/portal-shell";
import { RouteTracker } from "@/components/roadmap/route-tracker";
import { Win } from "@/components/roadmap/win";
import { portal as content } from "@/content/portal";
import { authorityMeaning, definitionMeaning, profileLines, typeKey } from "@/lib/human-design";
import type { HumanDesign, Portal, RoadmapAnswers, RoadmapPlan } from "@/lib/roadmap-portal";

const copy = content.map;

/** Everything a buyer sees inside, as an app: one section at a time, chosen in the sidebar. */
export function PortalView({ portal, footer }: { portal: Portal; footer: ReactNode }) {
  const plan = portal.plan ?? null;
  const answers = portal.roadmap?.answers ?? null;
  const humanDesign = portal.humanDesign ?? null;

  const storageKey = plan ? `${portal.email}:${plan.generatedAt}` : "";
  const sections: ShellSection[] = [
    { id: "inicio", mark: "◎", label: copy.nav.home, file: copy.files.inicio, content: <HomeSection portal={portal} plan={plan} /> },
  ];
  if (plan) {
    sections.push({ id: "partida", mark: "01", label: copy.nav.start, file: copy.files.partida, content: <StartSection plan={plan} /> });
  }
  sections.push({
    id: "jugador",
    mark: plan ? "02" : "01",
    label: copy.nav.player,
    file: copy.files.jugador,
    content: <PlayerSection humanDesign={humanDesign} plan={plan} answers={answers} />,
  });
  if (plan) {
    sections.push(
      { id: "posicion", mark: "03", label: copy.nav.position, file: copy.files.posicion, content: <PositionSection plan={plan} /> },
      { id: "juego", mark: "04", label: copy.nav.game, file: copy.files.juego, content: <GameSection plan={plan} /> },
      {
        id: "ruta",
        mark: "05",
        label: copy.nav.route,
        file: copy.files.ruta,
        content: <RouteSection plan={plan} storageKey={storageKey} />,
      },
    );
  }
  if (answers) {
    sections.push({ id: "respuestas", mark: "··", label: copy.nav.answers, file: copy.files.respuestas, content: <AnswersSection answers={answers} /> });
  }

  return (
    <PortalShell
      sections={sections}
      brand={copy.eyebrow}
      person={
        <>
          <p className="app-person-name">{portal.name ?? portal.email}</p>
          {portal.tier === "vip" && <p className="portal-badge">{copy.vip}</p>}
        </>
      }
      footer={footer}
      copy={copy.shell}
      route={plan ? { storageKey, total: plan.route.reduce((sum, week) => sum + week.moves.length, 0) } : undefined}
    />
  );
}

const paragraphs = (text: string | null | undefined) => text?.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean) ?? [];

/** Santiago's sign-off, with his photo small beside it. */
function Signature() {
  return (
    <div className="sign">
      <Image src="/media/santiago/santiago.webp" alt="" width={112} height={140} sizes="56px" className="sign-photo" />
      <div>
        <p className="sign-name">— {copy.home.letterSignature}</p>
        <p className="sign-role">{copy.home.letterAuthor}</p>
      </div>
    </div>
  );
}

/** A paper note written by Santiago in the first person. */
function Letter({ file, text, label }: { file: string; text: string; label?: string }) {
  return (
    <Win file={file} paper className="letter" as="article">
      {label && <p className="letter-label">{label}</p>}
      <div className="letter-text">
        {paragraphs(text).map((block) => (
          <p key={block}>{block}</p>
        ))}
      </div>
      <Signature />
    </Win>
  );
}

function SectionHead({ kicker, title, lead }: { kicker: string; title: string; lead?: string }) {
  return (
    <header className="portal-section-head">
      <p className="portal-kicker">{kicker}</p>
      <h1 className="portal-heading">{title}</h1>
      {lead && <p className="portal-lead">{lead}</p>}
    </header>
  );
}

function HomeSection({ portal, plan }: { portal: Portal; plan: RoadmapPlan | null }) {
  const hd = portal.humanDesign;
  const moves = plan?.route.reduce((sum, week) => sum + week.moves.length, 0) ?? 0;
  const cards = plan
    ? [
        { id: "partida", mark: "01", title: copy.nav.start, text: plan.startingPoint.bottleneck },
        {
          id: "jugador",
          mark: "02",
          title: copy.nav.player,
          text: [hd?.type, hd?.authority, hd?.profile].filter(Boolean).join(" · ") || plan.player.essence,
        },
        { id: "posicion", mark: "03", title: copy.nav.position, text: plan.position.represent },
        { id: "juego", mark: "04", title: copy.nav.game, text: plan.game.create[0] ?? "" },
        { id: "ruta", mark: "05", title: copy.nav.route, text: copy.home.routeTeaser(plan.route.length, moves) },
      ]
    : [];

  return (
    <>
      <header className="portal-section-head">
        <p className="portal-kicker">{copy.home.kicker}</p>
        <h1 className="portal-title">{copy.greeting(portal.name)}</h1>
        {plan ? <p className="portal-headline">{plan.headline}</p> : <p className="portal-lead">{copy.lead}</p>}
      </header>

      {plan ? (
        <>
          <Letter file={copy.home.letterFile} text={plan.opening} />
          <article className="portal-card portal-next">
            <p className="portal-card-label">{copy.nextMove}</p>
            <p className="portal-quote">{plan.nextMove}</p>
          </article>
          <p className="portal-subhead">{copy.home.tilesTitle}</p>
          <ul className="portal-tiles">
            {cards.map((card) => (
              <li key={card.id}>
                <a href={`#${card.id}`} className="portal-tile">
                  <span className="portal-tile-mark">{card.mark}</span>
                  <strong>{card.title}</strong>
                  <span className="portal-tile-text">{card.text}</span>
                  <span className="portal-tile-arrow" aria-hidden="true">
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>
          {plan.answer && (
            <article className="portal-card">
              <p className="portal-card-label">{copy.answerTitle}</p>
              <p className="portal-card-question">{plan.answer.question}</p>
              <p className="portal-card-text">{plan.answer.response}</p>
            </article>
          )}
        </>
      ) : (
        <article className="portal-card">
          {portal.roadmap ? (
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
      )}
    </>
  );
}

function StartSection({ plan }: { plan: RoadmapPlan }) {
  const c = copy.start;
  return (
    <>
      <SectionHead kicker={c.kicker} title={c.title} />
      <div className="portal-split">
        <article className="portal-card">
          <p className="portal-card-label">{c.today}</p>
          <p className="portal-card-text">{plan.startingPoint.today}</p>
        </article>
        <article className="portal-card is-alert">
          <p className="portal-card-label">{c.bottleneck}</p>
          <p className="portal-card-text">{plan.startingPoint.bottleneck}</p>
        </article>
      </div>
    </>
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
  const summary = paragraphs(humanDesign?.summary);
  const chartUrl = ready ? humanDesign.imageUrl : null;

  return (
    <>
      <SectionHead kicker={plan ? c.kicker : c.kickerAlone} title={c.title} lead={c.lead} />
      <div className="portal-player">
        <div className="portal-player-chart">
          {chartUrl ? (
            <ChartViewer
              imageUrl={chartUrl}
              alt={c.chartAlt}
              zoomLabel={c.zoom}
              closeLabel={c.close}
              openPdfLabel={c.openPdf}
              pdfTitle={c.pdfTitle}
              pdfFallback={c.pdfFallback}
            />
          ) : (
            <div className="portal-card chart-empty">
              <p className="portal-status">
                <span className="portal-dot" aria-hidden="true" />
                {humanDesign?.status === "failed" ? c.failed : ready ? c.noChart : c.pending}
              </p>
              {!ready && answers && <BirthData answers={answers} />}
            </div>
          )}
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
      </div>

      {plan && (
        <div className="portal-split">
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
        </div>
      )}

      {plan?.player.reading && <Letter file={c.readingFile} text={plan.player.reading} label={c.readingBy} />}

      {ready && summary.length > 0 && (
        <details className="portal-card portal-reading" open={!plan}>
          <summary>{c.reading}</summary>
          {summary.map((block) => (
            <p key={block}>{block}</p>
          ))}
        </details>
      )}
    </>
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

function PositionSection({ plan }: { plan: RoadmapPlan }) {
  return (
    <>
      <SectionHead kicker={copy.position.kicker} title={copy.position.title} />
      <div className="portal-split">
        <article className="portal-card is-wide">
          <p className="portal-card-label">{copy.position.represent}</p>
          <p className="portal-quote">{plan.position.represent}</p>
        </article>
        <article className="portal-card is-wide is-light">
          <p className="portal-card-label">{copy.position.message}</p>
          <p className="portal-quote">«{plan.position.message}»</p>
        </article>
      </div>
    </>
  );
}

function GameSection({ plan }: { plan: RoadmapPlan }) {
  return (
    <>
      <SectionHead kicker={copy.game.kicker} title={copy.game.title} />
      <div className="portal-split">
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
      </div>
    </>
  );
}

function RouteSection({ plan, storageKey }: { plan: RoadmapPlan; storageKey: string }) {
  return (
    <>
      <SectionHead kicker={copy.route.kicker} title={copy.route.title} lead={copy.route.lead} />
      <RouteTracker stages={plan.route} storageKey={storageKey} progressLabel={copy.route.progress} />
      {plan.closing && <Letter file={copy.closingFile} text={plan.closing} />}
    </>
  );
}

function AnswersSection({ answers }: { answers: RoadmapAnswers }) {
  return (
    <>
      <SectionHead kicker={copy.answersKicker} title={copy.answersTitle} lead={copy.answersLead} />
      <dl className="portal-card portal-answers">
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
    </>
  );
}
