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
    answersKicker: "Tu punto de partida, con tus palabras",
    answersLead: "Lo que nos contaste antes del bootcamp. Con esto armamos tu roadmap.",

    birthTitle: "Tus datos de nacimiento",
    birthDate: "Fecha",
    birthTime: "Hora",
    birthPlace: "Lugar",
    preparing: "En preparación",

    demoBanner: "Vista de prueba con datos de ejemplo. No es el roadmap de nadie.",
    nav: {
      home: "Inicio",
      start: "Punto de partida",
      player: "Tu jugador",
      position: "Tu posición",
      game: "Tu juego",
      route: "Tus 30 días",
      answers: "Tus respuestas",
    },
    shell: { menu: "Menú", close: "Cerrar", previous: "Anterior", next: "Siguiente", sections: "Secciones" },
    home: {
      kicker: "Tu roadmap y el mapa de tu alma",
      routeTeaser: (weeks: number, moves: number) => `${weeks} semanas · ${moves} jugadas`,
    },
    start: { kicker: "01 · Punto de partida", title: "Dónde estás hoy", today: "Hoy", bottleneck: "Lo que te frena" },
    player: {
      kicker: "02 · El mapa de tu alma",
      kickerAlone: "01 · El mapa de tu alma",
      title: "Tu diseño de jugador",
      lead: "Tu Diseño Humano leído como un manual de juego: cómo decidís, cómo generás energía y dónde te perdés.",
      pending: "Estamos generando tu carta de Diseño Humano con tus datos de nacimiento.",
      failed: "No pudimos generar tu carta con estos datos. El equipo la va a revisar a mano.",
      zoom: "Ver la carta completa",
      close: "Cerrar",
      chartAlt: "Tu carta de Diseño Humano",
      stats: { type: "Tipo", authority: "Autoridad", profile: "Perfil", definition: "Definición" },
      strategy: "Tu estrategia",
      signature: "Cuando vas bien",
      notSelf: "Cuando te alejás",
      essence: "Tu esencia",
      strengths: "Tus fortalezas en el juego",
      watchOut: "Dónde perdés energía",
      reading: "Lectura de tu carta",
    },
    position: { kicker: "03 · Qué decir", title: "Tu posición", represent: "Lo que tu nombre tiene que representar", message: "Tu mensaje central" },
    game: { kicker: "04 · Qué crear y qué vender", title: "Tu juego", create: "Qué crear", sell: "Qué vender" },
    route: {
      kicker: "05 · Qué construir a continuación",
      title: "Tus próximos 30 días",
      lead: "Una semana a la vez. Marcá cada jugada cuando la hagas: tu avance queda guardado en este dispositivo.",
      /** {done} and {total} are filled in by the client component (functions can't cross to it). */
      progress: "{done} de {total} jugadas",
    },
    nextMove: "Tu próxima jugada",
    answerTitle: "Tu pregunta",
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
