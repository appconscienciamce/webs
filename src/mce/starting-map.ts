/** The starting map of the 2027 class: questions, scoring and first steps. */

export type AreaId = "relaciones" | "proposito" | "riqueza" | "fisico";

type Question = {
  text: string;
  /** The same habit, ready to be named when the person does it often. */
  habit: string;
};

export type Area = {
  id: AreaId;
  name: string;
  questions: [Question, Question];
  firstStep: string;
  /** Completes "Esta semana voy a…". The person can rewrite it. */
  commitment: string;
  /** Question for the seventh day. */
  review: string;
};

export const INSTRUCTION = "Pensá en las últimas dos semanas. ¿Con qué frecuencia te pasó esto?";

export const OPTIONS = [
  { label: "Nunca", value: 0 },
  { label: "Casi nunca", value: 25 },
  { label: "A veces", value: 50 },
  { label: "Casi siempre", value: 75 },
  { label: "Siempre", value: 100 },
] as const;

/** From this value on, the person does it often. */
const OFTEN = 75;

export const AREAS: Area[] = [
  {
    id: "relaciones",
    name: "Relaciones",
    questions: [
      {
        text: "¿Pudiste estar presente al hablar con alguien importante para vos?",
        habit: "estar presente al hablar con alguien importante para vos",
      },
      {
        text: "¿Pudiste expresar algo que necesitabas con claridad?",
        habit: "expresar con claridad lo que necesitás",
      },
    ],
    firstStep: "Elegí una persona y proponé una conversación de 20 minutos sin pantallas.",
    commitment: "proponer una conversación de 20 minutos sin pantallas",
    review: "¿Qué escuchaste que antes se te pasaba?",
  },
  {
    id: "proposito",
    name: "Propósito",
    questions: [
      {
        text: "¿Tuviste claro qué era importante para vos al empezar el día?",
        habit: "tener claro qué es importante para vos al empezar el día",
      },
      {
        text: "¿Le dedicaste tiempo a algo que querés construir este año?",
        habit: "dedicarle tiempo a algo que querés construir este año",
      },
    ],
    firstStep: "Reservá 25 minutos para una tarea de ese proyecto que venís postergando.",
    commitment: "reservar 25 minutos para esa tarea que vengo postergando",
    review: "¿Qué parte querés repetir la semana próxima?",
  },
  {
    id: "riqueza",
    name: "Riqueza",
    questions: [
      {
        text: "¿Tuviste claro en qué estabas usando tu dinero?",
        habit: "tener claro en qué usás tu dinero",
      },
      {
        text: "¿Tomaste alguna decisión de gastos en función de tus prioridades?",
        habit: "decidir tus gastos en función de tus prioridades",
      },
    ],
    firstStep: "Anotá tus gastos durante tres días y marcá cuál refleja mejor una prioridad tuya.",
    commitment: "anotar mis gastos durante tres días",
    review: "¿Qué aprendiste sobre el destino de tu dinero?",
  },
  {
    id: "fisico",
    name: "Físico",
    questions: [
      {
        text: "¿Le diste a tu cuerpo el descanso que necesitabas?",
        habit: "darle a tu cuerpo el descanso que necesita",
      },
      {
        text: "¿Hiciste espacio para moverte de una forma que te hace bien?",
        habit: "hacer espacio para moverte de una forma que te hace bien",
      },
    ],
    firstStep:
      "Elegí una pausa o una forma de movimiento que te resulte cómoda y hacete tiempo en dos días de la semana.",
    commitment: "hacerme tiempo para una pausa o para moverme",
    review: "¿En qué momento te resultó más fácil hacerte ese espacio?",
  },
];

export const QUESTIONS = AREAS.flatMap((area) => area.questions);

/** `null` when the question was skipped. */
export type Answer = number | null;

/** `score` is the rounded average, or null when one of the two answers is missing: a gap is never a zero. */
export type AreaScore = { area: Area; score: number | null; phrase: string };

export type StartingMap = {
  areas: AreaScore[];
  habit: string | null;
  /** Areas sharing the lowest average. Empty with fewer than two complete areas: there is nothing to compare. */
  lowest: Area[];
  allTied: boolean;
};

function frequency(average: number) {
  const below = Math.floor(average / 25);
  if (average % 25 === 0) return OPTIONS[below].label;
  return `Entre ${OPTIONS[below].label.toLowerCase()} y ${OPTIONS[below + 1].label.toLowerCase()}`;
}

/** `answers` follows the order of QUESTIONS. */
export function buildMap(answers: Answer[]): StartingMap {
  const averages = AREAS.map((_, i) => {
    const first = answers[i * 2] ?? null;
    const second = answers[i * 2 + 1] ?? null;
    return first === null || second === null ? null : (first + second) / 2;
  });
  const complete = averages.filter((average) => average !== null);
  // Compared before rounding: 37.5 and 38 are not a tie.
  const minimum = Math.min(...complete);
  const lowest = complete.length < 2 ? [] : AREAS.filter((_, i) => averages[i] === minimum);

  const best = Math.max(...answers.map((answer) => answer ?? -1));
  return {
    areas: AREAS.map((area, i) => {
      const average = averages[i];
      return average === null
        ? { area, score: null, phrase: "Por completar" }
        : { area, score: Math.floor(average + 0.5), phrase: frequency(average) };
    }),
    habit: best >= OFTEN ? QUESTIONS[answers.indexOf(best)].habit : null,
    lowest,
    allTied: lowest.length > 0 && lowest.length === complete.length,
  };
}

/** What is stored with the registration. Each answer goes with its question, so changing the questions never rewrites the past. */
export type SavedMap = {
  answers: { area: AreaId; question: string; value: Answer }[];
  scores: Record<AreaId, number | null>;
  lowest: AreaId[];
  area: AreaId | null;
  commitment: string;
  day: string | null;
};

export function toSave(
  map: StartingMap,
  answers: (Answer | undefined)[],
  plan: Pick<SavedMap, "area" | "commitment" | "day">,
): SavedMap {
  return {
    answers: QUESTIONS.map((question, i) => ({ area: AREAS[Math.floor(i / 2)].id, question: question.text, value: answers[i] ?? null })),
    scores: Object.fromEntries(map.areas.map(({ area, score }) => [area.id, score])) as SavedMap["scores"],
    lowest: map.lowest.map((area) => area.id),
    ...plan,
  };
}
