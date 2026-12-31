"use client";

import { useEffect, useRef, useState } from "react";
import { event } from "@/content/mce";
import { EgyptMap } from "./egypt-map";
import { Bars, Title } from "./parts";
import { AREAS, INSTRUCTION, OPTIONS, QUESTIONS, buildMap, type Answer, type AreaId, type StartingMap } from "./starting-map";

const DAYS = ["lunes", "martes", "miércoles", "jueves", "viernes", "sábado", "domingo"];

function suggestion({ lowest, allTied }: StartingMap) {
  const names = lowest.map((area) => area.name);
  if (names.length === 0) return "Elegí el área por la que querés empezar.";
  if (allTied) return "Tus áreas quedaron con el mismo puntaje. ¿A cuál le querés dar prioridad?";
  if (names.length === 1) return `${names[0]} es hoy el puntaje más bajo de tu mapa. Podés empezar por ahí o elegir otra.`;
  return `${names.slice(0, -1).join(", ")} y ${names.at(-1)} comparten el puntaje más bajo. ¿Por cuál querés empezar?`;
}

export function MapView() {
  const [answers, setAnswers] = useState<(Answer | undefined)[]>(() => QUESTIONS.map(() => undefined));
  const [step, setStep] = useState(0);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  // The question changes in place: move the focus so it gets read. Not on the first render.
  useEffect(() => {
    if (!moved.current) return;
    headingRef.current?.focus({ preventScroll: true });
    scrollTo(0, 0);
  }, [step]);

  const go = (to: number) => {
    moved.current = true;
    setStep(to);
  };
  const answer = (value: Answer) => {
    setAnswers(answers.map((old, i) => (i === step ? value : old)));
    go(step + 1);
  };

  if (step === QUESTIONS.length) {
    return (
      <MapResult
        map={buildMap(answers.map((value) => value ?? null))}
        headingRef={headingRef}
        onBack={() => go(step - 1)}
      />
    );
  }

  return (
    <div className="quiz">
      {/* Two questions for each stretch of the route. */}
      <div className="quiz-map">
        <EgyptMap legs={step / 2} />
      </div>
      <div className="quiz-body">
        <p className="quiz-step">
          {step + 1} de {QUESTIONS.length}
        </p>
        <h1 key={step} ref={headingRef} tabIndex={-1}>
          {QUESTIONS[step].text}
        </h1>
        <p className="quiz-instruction" id="instruction">
          {INSTRUCTION}
        </p>
        <div className="quiz-answers" role="group" aria-labelledby="instruction">
          {OPTIONS.map(({ label, value }) => (
            <button key={value} type="button" aria-pressed={answers[step] === value} onClick={() => answer(value)}>
              {label}
            </button>
          ))}
        </div>
        <div className="quiz-nav">
          <button type="button" className="link" disabled={step === 0} onClick={() => go(step - 1)}>
            Volver a la anterior
          </button>
          <button type="button" className="link" onClick={() => answer(null)}>
            Saltar pregunta
          </button>
        </div>
      </div>
    </div>
  );
}

function MapResult({
  map,
  headingRef,
  onBack,
}: {
  map: StartingMap;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  onBack: () => void;
}) {
  const [chosen, setChosen] = useState<AreaId | null>(map.lowest.length === 1 ? map.lowest[0].id : null);
  const area = AREAS.find(({ id }) => id === chosen);

  return (
    <div className="result">
      <section className="result-map">
        <h1 ref={headingRef} tabIndex={-1}>
          <Title parts={event.map.title} />
        </h1>
        <Bars areas={map.areas} chosen={chosen} />
        {map.habit && (
          <p className="result-habit">
            Algo que ya hacés seguido: <strong>{map.habit}</strong>.
          </p>
        )}
        <p className="result-note">Este mapa refleja tus propias respuestas sobre las últimas dos semanas.</p>
      </section>

      <section className="result-step">
        <h2>
          Por dónde <em>empezar</em>
        </h2>
        <p>{suggestion(map)}</p>
        <div className="result-areas" role="group" aria-label="Área para empezar">
          {AREAS.map(({ id, name }) => (
            <button key={id} type="button" aria-pressed={chosen === id} onClick={() => setChosen(id)}>
              {name}
            </button>
          ))}
        </div>

        {area && (
          <div className="result-plan" key={area.id}>
            <h3>Tu primer paso</h3>
            <p className="result-first">{area.firstStep}</p>
            <p className="result-commitment">
              <label htmlFor="commitment">Esta semana voy a</label>
              <textarea id="commitment" rows={2} maxLength={160} defaultValue={area.commitment} />
              <label htmlFor="day">el día</label>
              <select id="day" defaultValue="">
                <option value="" disabled>
                  elegí un día
                </option>
                {DAYS.map((day) => (
                  <option key={day}>{day}</option>
                ))}
              </select>
            </p>
            <h3>En siete días, preguntate</h3>
            <p>{area.review}</p>
          </div>
        )}

        <div className="result-actions">
          <button type="button" className="button" onClick={() => window.print()}>
            <span className="btn-label">Guardar en PDF</span>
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
