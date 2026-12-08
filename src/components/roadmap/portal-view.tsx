import Link from "next/link";
import type { ReactNode } from "react";
import { ChartViewer } from "@/components/roadmap/chart-viewer";
import { DaysProvider, type Mode } from "@/components/roadmap/days-provider";
import { Icon, type IconName } from "@/components/roadmap/icons";
import { PortalShell, type ShellSection } from "@/components/roadmap/portal-shell";
import { RouteCalendar, TodayCard, type RouteCopy } from "@/components/roadmap/route-tracker";
import { portal as content } from "@/content/portal";
import { authorityMeaning, definitionMeaning, profileLines, typeKey } from "@/lib/human-design";
import type { HumanDesign, Portal, RoadmapAnswers, RoadmapPlan } from "@/lib/roadmap-portal";

const copy = content.map;
const routeCopy: RouteCopy = copy.route;

/** Everything a buyer sees inside, as an app: one section at a time, chosen in the sidebar. */
export function PortalView({ portal, footer, mode = "remote" }: { portal: Portal; footer: ReactNode; mode?: Mode }) {
  const plan = portal.plan ?? null;
  const answers = portal.roadmap?.answers ?? null;
  const humanDesign = portal.humanDesign ?? null;

  const sections: ShellSection[] = [
    { id: "inicio", label: copy.nav.home, file: copy.files.inicio, content: <HomeSection portal={portal} plan={plan} /> },
  ];
  if (plan) {
    sections.push({ id: "partida", label: copy.nav.start, file: copy.files.partida, content: <StartSection plan={plan} /> });
  }
  sections.push({
    id: "jugador",
    label: copy.nav.player,
    file: copy.files.jugador,
    content: <PlayerSection humanDesign={humanDesign} plan={plan} answers={answers} />,
  });
  if (plan) {
    sections.push(
      { id: "posicion", label: copy.nav.position, file: copy.files.posicion, content: <PositionSection plan={plan} /> },
      { id: "juego", label: copy.nav.game, file: copy.files.juego, content: <GameSection plan={plan} /> },
    );
    // The 30-day route is published apart from the report: until then there is no section for it.
    if (plan.route) {
      sections.push({ id: "ruta", label: copy.nav.route, file: copy.files.ruta, content: <RouteSection plan={plan} route={plan.route} /> });
    }
  }
  if (answers) {
    sections.push({ id: "respuestas", label: copy.nav.answers, file: copy.files.respuestas, content: <AnswersSection answers={answers} /> });
  }
  sections.push({ id: "clases", label: copy.nav.classes, file: copy.files.clases, content: <ClassesSection /> });

  return (
    <DaysProvider mode={mode} total={plan?.route?.days.length ?? 0} initialDays={portal.days ?? []}>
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
        route={plan?.route ? { copy: routeCopy } : undefined}
      />
    </DaysProvider>
  );
}

const paragraphs = (text: string | null | undefined) => text?.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean) ?? [];

/** Neutral text block: a titled card with paragraphs, no author. */
function TextBlock({ title, text, className = "" }: { title: string; text: string; className?: string }) {
  return (
    <article className={`portal-card portal-prose ${className}`}>
      <p className="portal-card-label">{title}</p>
      <div className="portal-prose-text">
        {paragraphs(text).map((block) => (
          <p key={block}>{block}</p>
        ))}
      </div>
    </article>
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

const TILE_ICONS: Record<string, IconName> = { partida: "flag", jugador: "user", posicion: "compass", juego: "gamepad", ruta: "calendar" };

function HomeSection({ portal, plan }: { portal: Portal; plan: RoadmapPlan | null }) {
  const hd = portal.humanDesign;
  const cards = plan
    ? [
        { id: "partida", title: copy.nav.start, text: plan.startingPoint.bottleneck },
        {
          id: "jugador",
          title: copy.nav.player,
          text: [hd?.type, hd?.authority, hd?.profile].filter(Boolean).join(" · ") || plan.player.essence,
        },
        { id: "posicion", title: copy.nav.position, text: plan.position.represent },
        { id: "juego", title: copy.nav.game, text: plan.game.create[0]?.title ?? "" },
        ...(plan.route ? [{ id: "ruta", title: copy.nav.route, text: copy.home.routeTeaser }] : []),
      ]
    : [];
  const q = copy.home.question;

  return (
    <>
      <header className="portal-section-head">
        <p className="portal-kicker">{copy.home.kicker}</p>
        <h1 className="portal-title">{copy.greeting(portal.name)}</h1>
        {plan ? <p className="portal-headline">{plan.headline}</p> : <p className="portal-lead">{copy.lead}</p>}
      </header>

      {plan ? (
        <>
          {plan.route && <TodayCard route={plan.route} copy={routeCopy} />}
          <TextBlock title={copy.home.introTitle} text={plan.opening} className="portal-intro" />
          <article className="portal-card portal-next">
            <p className="portal-card-label">
              <Icon name="sparkle" />
              {copy.nextMove}
            </p>
            <p className="portal-quote">{plan.nextMove}</p>
          </article>
          {plan.answer && (
            <article className="question-note" aria-labelledby="question-title">
              <span className="tape" aria-hidden="true" />
              <header className="question-head">
                <span className="question-icon">
                  <Icon name="question" />
                </span>
                <div>
                  <h2 className="question-title" id="question-title">
                    {q.title}
                  </h2>
                  <p className="question-lead">{q.lead}</p>
                </div>
              </header>
              <p className="question-label">{q.questionLabel}</p>
              <blockquote className="question-quote">{plan.answer.question}</blockquote>
              <p className="question-label">{q.answerLabel}</p>
              <p className="question-answer">{plan.answer.response}</p>
            </article>
          )}
          <p className="portal-subhead">{copy.home.tilesTitle}</p>
          <ul className="portal-tiles">
            {cards.map((card) => (
              <li key={card.id}>
                <a href={`#${card.id}`} className="portal-tile">
                  <span className="portal-tile-icon">
                    <Icon name={TILE_ICONS[card.id]} />
                  </span>
                  <strong>{card.title}</strong>
                  <span className="portal-tile-text">{card.text}</span>
                  <span className="portal-tile-arrow" aria-hidden="true">
                    <Icon name="arrowRight" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
          {/* Without the route its closing words live here, so the report still ends with them. */}
          {!plan.route && plan.closing && <TextBlock title={copy.closingTitle} text={plan.closing} />}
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
              <Link href={copy.noAnswersHref} className="btn btn-primary">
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
          <p className="portal-card-label">
            <Icon name="target" />
            {c.today}
          </p>
          <p className="portal-card-text">{plan.startingPoint.today}</p>
        </article>
        <article className="portal-card is-alert">
          <p className="portal-card-label">
            <Icon name="alert" />
            {c.bottleneck}
          </p>
          <p className="portal-card-text">{plan.startingPoint.bottleneck}</p>
        </article>
      </div>
    </>
  );
}

const STAT_ICONS: Record<string, IconName> = { type: "bolt", authority: "compass", profile: "layers", definition: "link" };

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
        { id: "type", label: c.stats.type, value: humanDesign.type, hint: key?.energy },
        { id: "authority", label: c.stats.authority, value: humanDesign.authority, hint: authority?.text },
        { id: "profile", label: c.stats.profile, value: humanDesign.profile, hint: lines.join(" ") || undefined },
        { id: "definition", label: c.stats.definition, value: humanDesign.definition, hint: definition ?? undefined },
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
            <div className="chart-sheet">
              <span className="tape" aria-hidden="true" />
              <p className="chart-sheet-label">{c.chartTitle}</p>
              <ChartViewer
                imageUrl={chartUrl}
                alt={c.chartAlt}
                zoomLabel={c.zoom}
                closeLabel={c.close}
                openPdfLabel={c.openPdf}
                pdfTitle={c.pdfTitle}
                pdfFallback={c.pdfFallback}
                missingLabel={chartUrl.startsWith("/demo/") ? c.chartMissingDemo : c.noChart}
              />
            </div>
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
            <p className="portal-subhead is-flush">{c.statsTitle}</p>
            <dl className="portal-stats">
              {stats.map((stat) => (
                <div key={stat.id} className="portal-stat">
                  <span className="portal-stat-icon">
                    <Icon name={STAT_ICONS[stat.id]} />
                  </span>
                  <dt>{stat.label}</dt>
                  <dd>
                    <strong>{stat.value}</strong>
                    {stat.hint && <span>{stat.hint}</span>}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </div>

      {ready && key && (
        <>
          <p className="portal-subhead">{c.keysTitle}</p>
          <ul className="portal-keys">
            <li>
              <span>{c.strategy}</span>
              <p>{key.strategy}</p>
            </li>
            <li>
              <span>{c.signature}</span>
              <p>{key.signature}</p>
            </li>
            <li>
              <span>{c.notSelf}</span>
              <p>{key.notSelf}</p>
            </li>
          </ul>
        </>
      )}

      {plan && (
        <>
          <article className="portal-card portal-essence">
            <p className="portal-card-label">
              <Icon name="sparkle" />
              {c.essence}
            </p>
            <p className="portal-quote">{plan.player.essence}</p>
          </article>
          {plan.player.reading && <TextBlock title={c.readingTitle} text={plan.player.reading} />}
          <div className="portal-columns">
            <article className="portal-card is-plus">
              <p className="portal-card-label">
                <Icon name="plus" />
                {c.strengths}
              </p>
              <ul className="portal-list is-plus">
                {plan.player.strengths.map((s) => (
                  <li key={s}>
                    <Icon name="check" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </article>
            <article className="portal-card is-minus">
              <p className="portal-card-label">
                <Icon name="alert" />
                {c.watchOut}
              </p>
              <ul className="portal-list is-minus">
                {plan.player.watchOut.map((s) => (
                  <li key={s}>
                    <Icon name="alert" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
          {plan.player.gifts && plan.player.gifts.length > 0 && (
            <>
              <p className="portal-subhead">{c.gifts}</p>
              <p className="portal-lead gifts-lead">{c.giftsLead}</p>
              <ul className="pillars gifts">
                {plan.player.gifts.map((gift) => (
                  <li key={gift.channel} className="pillar">
                    <span className="gift-channel">
                      {c.channel} {gift.channel}
                    </span>
                    <strong>{gift.title}</strong>
                    <p>{gift.text}</p>
                  </li>
                ))}
              </ul>
            </>
          )}
        </>
      )}

      {ready && summary.length > 0 && (
        <details className="portal-card portal-reading" open={!plan}>
          <summary>
            {c.reading}
            <Icon name="chevron" className="portal-chevron" />
          </summary>
          <div className="portal-prose-text">
            {summary.map((block) => (
              <p key={block}>{block}</p>
            ))}
          </div>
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
  const c = copy.position;
  const p = plan.position;
  return (
    <>
      <SectionHead kicker={c.kicker} title={c.title} lead={c.lead} />
      <div className="position-hero">
        <article className="portal-card">
          <p className="portal-card-label">
            <Icon name="tag" />
            {c.represent}
          </p>
          <p className="portal-quote">{p.represent}</p>
        </article>
        <article className="portal-card is-light">
          <p className="portal-card-label">
            <Icon name="quote" />
            {c.message}
          </p>
          <p className="portal-quote">«{p.message}»</p>
        </article>
      </div>
      {p.purpose && (
        <article className="portal-card portal-prose purpose-card">
          <p className="portal-card-label">
            <Icon name="sparkle" />
            {c.purpose}
          </p>
          <p className="purpose-source">
            {c.purposeSource} {p.purpose.gate}
          </p>
          <p className="portal-quote">{p.purpose.title}</p>
          <div className="portal-prose-text">
            {paragraphs(p.purpose.text).map((block) => (
              <p key={block}>{block}</p>
            ))}
          </div>
        </article>
      )}
      <article className="portal-card portal-prose">
        <p className="portal-card-label">
          <Icon name="question" />
          {c.why}
        </p>
        <div className="portal-prose-text">
          {paragraphs(p.why).map((block) => (
            <p key={block}>{block}</p>
          ))}
        </div>
      </article>
      <p className="portal-subhead">{c.pillars}</p>
      <ol className="pillars">
        {p.pillars.map((pillar, i) => (
          <li key={pillar.title} className="pillar">
            <span className="pillar-num">{i + 1}</span>
            <strong>{pillar.title}</strong>
            <p>{pillar.text}</p>
          </li>
        ))}
      </ol>
      <article className="portal-card is-minus">
        <p className="portal-card-label">
          <Icon name="alert" />
          {c.avoid}
        </p>
        <ul className="portal-list is-minus">
          {p.avoid.map((item) => (
            <li key={item}>
              <Icon name="close" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </article>
    </>
  );
}

function GameList({ title, lead, icon, items }: { title: string; lead: string; icon: IconName; items: { title: string; detail: string }[] }) {
  return (
    <section className="portal-card game-list">
      <header className="game-head">
        <span className="portal-tile-icon">
          <Icon name={icon} />
        </span>
        <div>
          <h2 className="game-title">{title}</h2>
          <p className="game-lead">{lead}</p>
        </div>
      </header>
      <ol className="game-items">
        {items.map((item, i) => (
          <li key={item.title}>
            <span className="game-num">{i + 1}</span>
            <div>
              <strong>{item.title}</strong>
              <p>{item.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function GameSection({ plan }: { plan: RoadmapPlan }) {
  const c = copy.game;
  return (
    <>
      <SectionHead kicker={c.kicker} title={c.title} lead={c.lead} />
      <div className="portal-split">
        <GameList title={c.create} lead={c.createLead} icon="pencil" items={plan.game.create} />
        <GameList title={c.sell} lead={c.sellLead} icon="tag" items={plan.game.sell} />
      </div>
    </>
  );
}

function RouteSection({ plan, route }: { plan: RoadmapPlan; route: NonNullable<RoadmapPlan["route"]> }) {
  return (
    <>
      <SectionHead kicker={copy.route.kicker} title={copy.route.title} lead={copy.route.lead} />
      <RouteCalendar route={route} copy={routeCopy} />
      {plan.closing && <TextBlock title={copy.closingTitle} text={plan.closing} />}
    </>
  );
}

function AnswersSection({ answers }: { answers: RoadmapAnswers }) {
  const items = content.answers.filter(([key]) => answers[key]);
  return (
    <>
      <SectionHead kicker={copy.answersKicker} title={copy.answersTitle} lead={copy.answersLead} />
      <div className="accordion">
        {items.map(([key, label], i) => (
          <details key={key} className="accordion-item" open={i === 0}>
            <summary>
              <span className="accordion-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="accordion-q">{label}</span>
              <Icon name="chevron" className="accordion-chevron" />
            </summary>
            <p className="accordion-a">{answers[key]}</p>
          </details>
        ))}
      </div>
    </>
  );
}

/** The bootcamp recordings, embedded from Fathom so buyers can watch them again inside the portal. */
function ClassesSection() {
  const classes = copy.classes;
  return (
    <>
      <SectionHead kicker={classes.kicker} title={classes.title} lead={classes.lead} />
      <div className="portal-classes">
        {classes.items.map((item) => (
          <article key={item.id} className="portal-card portal-class">
            <p className="portal-card-label">{item.title}</p>
            <div className="portal-video">
              <iframe
                src={`https://fathom.video/embed/${item.fathomId}`}
                title={`${classes.title} · ${item.title}`}
                loading="lazy"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
              />
            </div>
            <a
              href={`https://fathom.video/share/${item.fathomId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="portal-class-link"
            >
              {classes.open}
              <Icon name="expand" />
            </a>
          </article>
        ))}
      </div>
    </>
  );
}
