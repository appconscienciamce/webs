/**
 * Plain-language keys for the four Human Design attributes the MCE app extracts from a chart
 * (Tipo, Autoridad, Perfil, Definición). The values come from an AI reading of the chart image,
 * so matching is by keyword, accent- and case-insensitive.
 */

export interface TypeKey {
  strategy: string;
  signature: string;
  notSelf: string;
  energy: string;
}

export interface Meaning {
  title: string;
  text: string;
}

function fold(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();
}

const TYPES: [string, TypeKey][] = [
  [
    "manifestante",
    {
      strategy: "Responder y, antes de moverte, informar.",
      signature: "Satisfacción y paz",
      notSelf: "Frustración e ira",
      energy: "Energía rápida y multitarea: saltás pasos cuando algo te enciende.",
    },
  ],
  [
    "generador",
    {
      strategy: "Responder a lo que la vida te trae, en vez de iniciar desde la mente.",
      signature: "Satisfacción",
      notSelf: "Frustración",
      energy: "Energía sostenida para construir cuando hacés lo que te prende.",
    },
  ],
  [
    "proyector",
    {
      strategy: "Esperar el reconocimiento y la invitación antes de entrar.",
      signature: "Éxito",
      notSelf: "Amargura",
      energy: "Ves a los demás y a los sistemas con claridad: tu valor es guiar, no empujar.",
    },
  ],
  [
    "manifestador",
    {
      strategy: "Informar antes de actuar.",
      signature: "Paz",
      notSelf: "Ira",
      energy: "Iniciás: abrís caminos que otros después siguen.",
    },
  ],
  [
    "reflector",
    {
      strategy: "Darte un ciclo lunar (28 días) antes de las decisiones grandes.",
      signature: "Sorpresa",
      notSelf: "Decepción",
      energy: "Reflejás tu entorno: el lugar y la gente correctos lo son todo.",
    },
  ],
];

const AUTHORITIES: [string[], Meaning][] = [
  [["emocional", "plexo"], { title: "Emocional", text: "No decidas en caliente: esperá a sentir claridad después de la ola." }],
  [["sacral"], { title: "Sacral", text: "Tu cuerpo responde en el momento: un sí o un no visceral, antes de pensarlo." }],
  [["esplen", "bazo"], { title: "Esplénica", text: "Intuición instantánea: el primer aviso es el correcto, y no se repite." }],
  [["ego", "corazon"], { title: "Del ego", text: "Comprometete solo con lo que de verdad querés y podés sostener." }],
  [["auto", "proyectad", "identidad"], { title: "Autoproyectada", text: "Escuchate hablar en voz alta: tu verdad aparece en lo que decís." }],
  [["mental", "ambiental", "ninguna", "externa"], { title: "Mental", text: "Conversá tus decisiones con otros y elegí bien el entorno en el que las tomás." }],
  [["lunar"], { title: "Lunar", text: "Dale tiempo: un ciclo lunar completo antes de comprometerte." }],
];

const LINES: Record<string, string> = {
  "1": "Investigador: necesitás bases sólidas antes de mostrarte.",
  "2": "Ermitaño: tu don aparece cuando te dejan en tu espacio y te llaman.",
  "3": "Experimentador: aprendés probando, y el error es parte del método.",
  "4": "Red: tus oportunidades llegan a través de tus vínculos.",
  "5": "Solucionador: los demás proyectan en vos la respuesta que buscan.",
  "6": "Modelo a seguir: tu vida termina siendo el ejemplo.",
};

const DEFINITIONS: [string, string][] = [
  ["cuadruple", "Cuádruple: procesás a tu ritmo, más lento y profundo."],
  ["triple", "Triple: necesitás variedad de personas para sentirte entero."],
  ["partida", "Partida: buscás en otros lo que une tus dos partes."],
  ["simple", "Simple: funcionás como una unidad, sin depender de otros para procesar."],
  ["ninguna", "Abierta: reflejás tu entorno, como un espejo."],
];

export function typeKey(value: string | null): TypeKey | null {
  if (!value) return null;
  const folded = fold(value);
  return TYPES.find(([key]) => folded.includes(key))?.[1] ?? null;
}

export function authorityMeaning(value: string | null): Meaning | null {
  if (!value) return null;
  const folded = fold(value);
  return AUTHORITIES.find(([keys]) => keys.some((k) => folded.includes(k)))?.[1] ?? null;
}

/** "1/3" → the meaning of each line. */
export function profileLines(value: string | null): string[] {
  if (!value) return [];
  const match = /([1-6])\s*\/\s*([1-6])/.exec(value);
  if (!match) return [];
  return [LINES[match[1]], LINES[match[2]]];
}

export function definitionMeaning(value: string | null): string | null {
  if (!value) return null;
  const folded = fold(value);
  return DEFINITIONS.find(([key]) => folded.includes(key))?.[1] ?? null;
}
