"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { saveMap } from "@/app/(mce)/actions";
import { event, eventThanks, groupNotes, published } from "@/content/mce";
import { NamedTitle } from "./arrived";
import { GroupButton } from "./group-button";
import { Moon } from "./moon";
import { Bars } from "./parts";
import { recallSignup } from "./signup";
import { STILL } from "./stage";
import { AREAS, INSTRUCTION, OPTIONS, QUESTIONS, buildMap, toSave, type Answer, type AreaId, type AreaScore, type StartingMap } from "./starting-map";

const DAYS = ["lunes", "martes", "miércoles", "jueves", "viernes", "sábado", "domingo"];
/** The chosen moon stays lit this long before the next question. */
const CHOSEN_MS = 620;
const KEY = "mce:map";

type Answers = (Answer | undefined)[];

function suggestion({ lowest, allTied }: StartingMap) {
  const names = lowest.map((area) => area.name);
  if (names.length === 0) return "Cada luna tiene su primer paso. Elegí por cuál empezás.";
  if (allTied) return "Tus cuatro lunas brillan igual. Elegí la que quieras hacer crecer primero.";
  if (names.length === 1) return `${names[0]} es la luna con más lugar para crecer. Podés empezar por ahí o por otra.`;
  return `${names.slice(0, -1).join(", ")} y ${names.at(-1)} son las lunas con más lugar para crecer. Elegí por cuál empezás.`;
}

export function MapView() {
  const router = useRouter();
  const [answers, setAnswers] = useState<Answers>(() => QUESTIONS.map(() => undefined));
  const [step, setStep] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const [signupId, setSignupId] = useState<string | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  useEffect(() => {
    const id = recallSignup()?.id ?? null;
    // The map belongs to a registration: without one, the first step is to register.
    if (!id && published.masterclass) return router.replace("/2027#registro");
    setSignupId(id);
    try {
      // Phones drop the page while the person is in WhatsApp: coming back finds it as it was.
      const saved = JSON.parse(sessionStorage.getItem(KEY) ?? "null");
      if (saved?.id === id && saved.answers?.length === QUESTIONS.length) {
        setAnswers(saved.answers.map((value: Answer | "open") => (value === "open" ? undefined : value)));
        setStep(saved.step);
      }
    } catch {}
  }, [router]);

  // The question changes in place: move the focus so it gets read. Not on the first render.
  useEffect(() => {
    if (!moved.current) return;
    headingRef.current?.focus({ preventScroll: true });
    scrollTo({ top: 0, behavior: "instant" });
    try {
      sessionStorage.setItem(KEY, JSON.stringify({ id: signupId, step, answers: answers.map((value) => (value === undefined ? "open" : value)) }));
    } catch {}
    // Only when the step changes: the answers change just before it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  const go = (to: number) => {
    moved.current = true;
    setChosen(null);
    setStep(to);
  };
  const answer = (value: Answer) => {
    if (chosen !== null) return;
    setAnswers(answers.map((old, i) => (i === step ? value : old)));
    if (value === null || matchMedia(STILL).matches) return go(step + 1);
    setChosen(value);
    setTimeout(() => go(step + 1), CHOSEN_MS);
  };

  const finished = step === QUESTIONS.length;
  const map = useMemo(() => (finished ? buildMap(answers.map((value) => value ?? null)) : null), [finished, answers]);

  return (
    <>
      <div className="night" aria-hidden="true">
        <Image src="/mce/noche.webp" alt="" fill sizes="max(100vw, 67vh)" priority />
      </div>
      {map ? (
        <MapResult map={map} answers={answers} signupId={signupId} headingRef={headingRef} onBack={() => go(step - 1)} />
      ) : (
        <div className="quiz" data-chosen={chosen ?? undefined}>
          <ol className="quiz-areas" aria-hidden="true">
            {AREAS.map((area, i) => {
              const given = [answers[i * 2], answers[i * 2 + 1]].filter((value) => typeof value === "number");
              return (
                <li key={area.id} data-now={i === Math.floor(step / 2) || undefined}>
                  <Moon lit={given.reduce((sum, value) => sum + value, 0) / 100 / (given.length || 1)} />
                  <span>{area.name}</span>
                </li>
              );
            })}
          </ol>

          <div className="quiz-body" key={step}>
            <p className="quiz-step">
              {step + 1} de {QUESTIONS.length}
            </p>
            <h1 ref={headingRef} tabIndex={-1}>
              {QUESTIONS[step].text}
            </h1>
            <p className="quiz-instruction" id="instruction">
              {INSTRUCTION}
            </p>
            <div className="quiz-answers" role="group" aria-labelledby="instruction">
              {OPTIONS.map(({ label, value }) => (
                <button key={value} type="button" aria-pressed={(chosen ?? answers[step]) === value} onClick={() => answer(value)}>
                  <Moon lit={value / 100} />
                  <span>{label}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="quiz-nav">
            <button type="button" className="link" disabled={step === 0} onClick={() => go(step - 1)}>
              Volver
            </button>
            <button type="button" className="link" onClick={() => answer(null)}>
              Saltar pregunta
            </button>
          </div>
        </div>
      )}
    </>
  );
}

/** The moon of an area, growing from new to its score. */
function AreaMoon({ result, order, chosen, onChoose }: { result: AreaScore; order: number; chosen: boolean; onChoose: () => void }) {
  const { area, score, phrase } = result;
  const [shown, setShown] = useState(0);

  useEffect(() => {
    const target = score ?? 0;
    if (matchMedia(STILL).matches) return setShown(target);
    let frame = 0;
    const start = performance.now() + 500 + order * 260;
    const grow = (now: number) => {
      const go = Math.min(1, Math.max(0, (now - start) / 1700));
      setShown(target * (1 - (1 - go) ** 3));
      if (go < 1) frame = requestAnimationFrame(grow);
    };
    frame = requestAnimationFrame(grow);
    return () => cancelAnimationFrame(frame);
  }, [score, order]);

  return (
    <button type="button" className="area-moon" aria-pressed={chosen} onClick={onChoose} style={{ "--i": order } as React.CSSProperties}>
      <Moon lit={shown / 100} />
      <strong>{area.name}</strong>
      <span className="area-score">
        {/* The final figure for screen readers, the growing one to look at. */}
        <span className="unseen">{score === null ? "Sin completar" : `${score} de 100`}</span>
        <b aria-hidden="true">{score === null ? "–" : Math.round(shown)}</b>
      </span>
      <small>{phrase}</small>
      <span className="area-open" aria-hidden="true">
        {chosen ? "Lo estás viendo" : "Ver primer paso"}
      </span>
    </button>
  );
}

function MapResult({
  map,
  answers,
  signupId,
  headingRef,
  onBack,
}: {
  map: StartingMap;
  answers: Answers;
  signupId: string | null;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  onBack: () => void;
}) {
  /** The area on screen, or the four of them. */
  const [open, setOpen] = useState<AreaId | "all">(map.lowest.length === 1 ? map.lowest[0].id : "all");
  const area = AREAS.find(({ id }) => id === open);
  /** Looking at an area is not choosing it: that takes writing in it, picking a day or starting there. */
  const [picked, setPicked] = useState<AreaId | null>(null);
  const [written, setWritten] = useState<Partial<Record<AreaId, string>>>({});
  const [day, setDay] = useState<string | null>(null);
  const sheetRef = useRef<HTMLElement>(null);

  const commitmentOf = (one: (typeof AREAS)[number]) => written[one.id] ?? one.commitment;
  const saved = AREAS.find(({ id }) => id === (picked ?? open));
  const chosen = saved?.id ?? null;
  const commitment = saved ? commitmentOf(saved) : "";

  // Saved on arrival, and again a moment after each change.
  const first = useRef(true);
  useEffect(() => {
    if (!signupId) return;
    const later = setTimeout(
      () => {
        first.current = false;
        saveMap(signupId, toSave(map, answers, { area: chosen, commitment, day })).catch(() => {});
      },
      first.current ? 0 : 1200,
    );
    return () => clearTimeout(later);
  }, [signupId, map, answers, chosen, commitment, day]);

  /** From the sky, the answer is further down: go to it. */
  const show = (id: AreaId | "all") => {
    setOpen(id);
    sheetRef.current?.scrollIntoView({ behavior: matchMedia(STILL).matches ? "auto" : "smooth", block: "start" });
  };

  return (
    <div className="result">
      <section className="result-sky">
        <h1 ref={headingRef} tabIndex={-1}>
          <NamedTitle parts={event.map.title} />
        </h1>
        <p className="result-hint">Tocá una luna para ver su primer paso.</p>
        <div className="area-moons" role="group" aria-label="Tus cuatro áreas. Tocá una para ver su primer paso.">
          {map.areas.map((result, i) => (
            <AreaMoon key={result.area.id} result={result} order={i} chosen={open === result.area.id} onChoose={() => show(result.area.id)} />
          ))}
        </div>
        <button type="button" className="button button-quiet result-all" aria-pressed={open === "all"} onClick={() => show("all")}>
          Ver las cuatro
        </button>
        <Bars areas={map.areas} chosen={chosen} />
        {map.habit && (
          <p className="result-habit">
            Algo que ya hacés seguido: <strong>{map.habit}</strong>.
          </p>
        )}
      </section>

      <section className="result-sheet" ref={sheetRef}>
        <h2>
          Por dónde <em>empezar</em>
        </h2>
        <p className="result-why">{suggestion(map)}</p>

        <div className="area-tabs" role="group" aria-label="Qué área querés ver">
          {map.areas.map(({ area: one, score }) => (
            <button key={one.id} type="button" aria-pressed={open === one.id} onClick={() => setOpen(one.id)}>
              <Moon lit={(score ?? 0) / 100} />
              {one.name}
            </button>
          ))}
          <button type="button" aria-pressed={open === "all"} onClick={() => setOpen("all")}>
            Ver las cuatro
          </button>
        </div>

        {open === "all" && (
          <ul className="area-steps">
            {map.areas.map(({ area: one, score, phrase }) => (
              <li key={one.id}>
                <Moon lit={(score ?? 0) / 100} />
                <h3>
                  {one.name} <small>{score === null ? phrase : `${score} de 100`}</small>
                </h3>
                <p className="area-step">{one.firstStep}</p>
                <p className="area-review">En siete días: {one.review}</p>
                <button
                  type="button"
                  className="link"
                  aria-label={`Empezar por ${one.name}`}
                  onClick={() => {
                    setPicked(one.id);
                    show(one.id);
                  }}
                >
                  Empezar por acá
                </button>
              </li>
            ))}
          </ul>
        )}

        {area && (
          <div className="result-plan" key={area.id}>
            <div>
              <h3>Tu primer paso en {area.name}</h3>
              <p className="result-first">{area.firstStep}</p>
              <h3>En siete días, preguntate</h3>
              <p>{area.review}</p>
            </div>
            <div className="result-commitment">
              <label htmlFor="commitment">Esta semana voy a</label>
              <textarea id="commitment" rows={2} maxLength={160} value={commitmentOf(area)} onChange={(e) => {
                setPicked(area.id);
                setWritten({ ...written, [area.id]: e.target.value });
              }} />
              <p id="day">el día</p>
              <div className="result-days" role="group" aria-labelledby="day">
                {DAYS.map((name) => (
                  <button key={name} type="button" aria-pressed={day === name} aria-label={name} onClick={() => {
                    setPicked(area.id);
                    setDay(day === name ? null : name);
                  }}>
                    <span className="day-short">{name.slice(0, 3)}</span>
                    <span className="day-full">{name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="result-actions">
          <GroupButton href={eventThanks.group} label={groupNotes.action} pending={published.masterclass ? null : groupNotes.pending} />
          <button type="button" className="link" onClick={() => print()}>
            Guardar en PDF
          </button>
          <button type="button" className="link" onClick={onBack}>
            Cambiar mis respuestas
          </button>
        </div>
        {event.date && (
          <p className="result-class">
            <strong>Tu clase:</strong> {event.date}
          </p>
        )}
      </section>
    </div>
  );
}
