/**
 * Copy of the buyers' portal: /roadmap/login and /roadmap/mapa.
 * Buyers enter with the email of their purchase, no password (product decision, Nov 2026).
 */
export const portal = {
  seo: { title: "Tu roadmap — Creadores Conscientes" },

  login: {
    eyebrow: "Creadores Conscientes",
    title: "Tu roadmap y el mapa de tu alma",
    lead: "Ingresá con el mail con el que compraste tu entrada.",
    emailLabel: "Tu mail",
    emailPlaceholder: "nombre@mail.com",
    submit: "Ingresar",
    sending: "Verificando…",
    errors: {
      invalid: "Revisá el mail: no parece válido.",
      "not-buyer": "No encontramos una compra con ese mail. Probá con el mail que usaste para pagar.",
      unavailable: "No pudimos verificar tu mail en este momento. Probá de nuevo en unos minutos.",
      expired: "Tu sesión venció. Ingresá de nuevo con tu mail.",
    },
  },

  map: {
    eyebrow: "Creadores Conscientes",
    greeting: (name: string | null) => (name ? `Hola, ${name.split(" ")[0]}.` : "Hola."),
    lead: "Acá vas a encontrar tu roadmap estratégico y el mapa de tu alma.",
    vip: "Experiencia VIP",
    logout: "Salir",
    unavailable: "No pudimos cargar tu roadmap en este momento.",
    retry: "Probar de nuevo",

    roadmapTitle: "Tu roadmap",
    roadmapPending: "Estamos preparando tu roadmap estratégico con tus respuestas. Te avisamos cuando esté listo.",
    noAnswers: "Todavía no recibimos tus respuestas.",
    noAnswersCta: "Completar mis respuestas",
    noAnswersHref: "/roadmap",
    answersTitle: "Tus respuestas",

    soulTitle: "El mapa de tu alma",
    soulPending: "Lo estamos armando con tus datos de nacimiento.",
    /** Only Human Design for now (product decision, Nov 2026). */
    charts: ["Diseño Humano"],
    birthTitle: "Tus datos de nacimiento",
    birthDate: "Fecha",
    birthTime: "Hora",
    birthPlace: "Lugar",
    preparing: "En preparación",
  },

  /** Label of each answer, in the order they are shown. Birth data goes in the soul map. */
  answers: [
    ["whoYouAre", "Quién sos y qué estás construyendo"],
    ["income", "Tus ingresos hoy"],
    ["namePurpose", "Lo que querés que tu nombre represente"],
    ["bottleneck", "Tu mayor cuello de botella"],
    ["transformation90", "Lo que querés transformar en 90 días"],
    ["clarity", "La claridad que querías llevarte"],
    ["whyBought", "Por qué compraste tu entrada"],
    ["question", "Tu pregunta para el bootcamp"],
  ] as const,
};
