import type { Portal } from "@/lib/roadmap-portal";

/**
 * Made-up buyer for /roadmap/demo (development only). It shows every block of the portal
 * filled in, so the layout can be judged before the real roadmaps are generated.
 */
export const demoPortal: Portal = {
  email: "demo@conscienciamce.com",
  name: "Martina Ruiz",
  tier: "vip",
  roadmap: {
    submittedAt: "2026-11-12T15:00:00.000Z",
    answers: {
      whoYouAre:
        "Soy coach de liderazgo para mujeres que emprenden. Vendo un programa grupal de 8 semanas y sesiones 1 a 1. Estoy armando mi marca personal en Instagram.",
      income: "Entre USD 2.000 y 3.000 al mes, casi todo de sesiones 1 a 1.",
      birthDate: "1991-04-23",
      birthTime: "06:40",
      birthPlace: "Rosario, Argentina",
      namePurpose:
        "Quiero que mi nombre represente liderazgo con calma. Hoy mi marca se ve como una coach más, no transmite la profundidad de lo que hago.",
      bottleneck: "No sé qué comunicar todos los días y termino copiando formatos que no son míos.",
      transformation90: "Tener una oferta clara y vender el programa grupal sin depender de las sesiones 1 a 1.",
      clarity: "Saber qué decir y a quién, sin sentir que me disfrazo.",
      whyBought: "La frase de que es más fácil parecer una autoridad que serlo.",
      question: "¿Cómo paso de sesiones sueltas a un programa que se venda solo?",
    },
  },
  humanDesign: {
    status: "ready",
    imageUrl: null,
    type: "Generador Manifestante",
    authority: "Sacral",
    profile: "3/5",
    definition: "Partida",
    summary:
      "Tenés una energía rápida que se enciende cuando algo te prende de verdad: tu cuerpo sabe antes que tu cabeza.\n\nTu perfil 3/5 aprende probando. Los errores no te frenan: son tu material. Y la gente proyecta en vos soluciones, así que tu forma de enseñar tiene que nacer de lo que viviste.",
  },
  plan: {
    generatedAt: "2026-11-19T12:00:00.000Z",
    headline: "Tu juego no es parecer una líder más: es mostrar cómo liderás con calma en medio del caos real.",
    opening:
      "Martina, leí tus respuestas una por una. Y lo primero que vi es que ya no sos una coach más: sos alguien que sostiene procesos difíciles sin perder el centro. Eso no se enseña en un curso, y casi nadie lo comunica.\n\nPor eso armé este roadmap de otra manera. No te voy a decir que copies formatos ni que publiques todos los días. Te voy a mostrar cuál es tu juego, qué decir con tu nombre y qué hacer en las próximas cuatro semanas.\n\nLeelo con calma y andá sección por sección. Si algo no te resuena en el cuerpo, descartalo: el que decide sos vos.",
    closing:
      "Martina, el roadmap termina acá, pero tu camino recién empieza. No hace falta que hagas todo: elegí una jugada, hacela esta semana y volvé a marcarla acá. Cuando lo hagas, ya vas a estar más cerca de lo que imaginás. Confío en que lo vas a lograr.",
    startingPoint: {
      today: "Facturás entre USD 2.000 y 3.000 al mes, casi todo con sesiones 1 a 1. Tu tiempo es el techo.",
      bottleneck: "Comunicás con formatos prestados, y eso tapa tu diferencial: la calma con la que sostenés procesos difíciles.",
    },
    player: {
      essence: "Una constructora rápida que aprende haciendo y enseña desde lo que probó en carne propia.",
      reading:
        "Mirando tu carta, lo que más me llama la atención es la mezcla: sos Generadora Manifestante, o sea que tenés energía para construir y a la vez ganas de ir rápido. Tu autoridad sacral te dice la verdad en el cuerpo, antes de que la mente arme el argumento.\n\nMi consejo es simple: no decidas desde la cabeza lo que el cuerpo ya respondió. Probá, sentí qué te prende y quedate con eso. Tu perfil 3/5 hace que aprendas equivocándote, y eso, contado bien, es tu mejor contenido.",
      strengths: [
        "Tu respuesta sacral: sabés en el cuerpo qué cliente y qué proyecto son para vos.",
        "Velocidad para probar formatos y quedarte con el que funciona.",
        "Credibilidad de quien ya pasó por los errores que enseña a evitar.",
      ],
      watchOut: [
        "Saltar pasos y abandonar lo que empezaste cuando aparece algo más nuevo.",
        "Decidir desde la mente lo que tu cuerpo ya te dijo que no.",
      ],
    },
    position: {
      represent: "Liderazgo con calma para mujeres que emprenden en medio de la incertidumbre.",
      message: "No necesitás endurecerte para liderar: necesitás un centro que no se mueva cuando todo se mueve.",
    },
    game: {
      create: [
        "Historias reales de tus clientas: el antes, la decisión difícil, el después.",
        "Tus propios experimentos de liderazgo, contados con lo que salió mal.",
        "Una serie fija semanal con tu punto de vista, no con tendencias.",
      ],
      sell: [
        "El programa grupal de 8 semanas como oferta principal, con cupos por edición.",
        "Las sesiones 1 a 1 solo como nivel premium, más caras y con menos lugares.",
      ],
    },
    route: [
      {
        label: "Semana 1",
        title: "Claridad",
        focus: "Decidir qué querés que tu nombre represente.",
        moves: [
          "Escribir tu manifiesto de liderazgo con calma en una página.",
          "Leerlo en voz alta y quedarte solo con lo que tu cuerpo confirma.",
          "Rehacer la bio y los destacados con ese mensaje.",
        ],
      },
      {
        label: "Semana 2",
        title: "Mensaje en acción",
        focus: "Que tu contenido cuente la transformación, no la técnica.",
        moves: [
          "Publicar 3 historias reales de clientas: antes, decisión, después.",
          "Contar uno de tus propios experimentos, con lo que salió mal.",
          "Anotar qué publicación generó más conversaciones.",
        ],
      },
      {
        label: "Semana 3",
        title: "Oferta",
        focus: "Que el programa grupal tenga promesa, fecha y lugar.",
        moves: [
          "Definir la promesa, el precio y los cupos de la próxima edición.",
          "Armar una lista de espera con las personas que ya te escriben.",
          "Subir el precio de las sesiones 1 a 1 y bajar la cantidad.",
        ],
      },
      {
        label: "Semana 4",
        title: "Abrir y medir",
        focus: "Vender la primera edición y aprender de los datos.",
        moves: [
          "Hacer un vivo de apertura contando un caso real.",
          "Abrir las inscripciones a la lista de espera primero.",
          "Revisar qué funcionó y decidir la jugada del mes siguiente.",
        ],
      },
    ],
    nextMove: "Esta semana: escribí tu manifiesto en una página y leelo en voz alta. Si tu cuerpo dice que sí, es tu mensaje.",
    answer: {
      question: "¿Cómo paso de sesiones sueltas a un programa que se venda solo?",
      response:
        "Un programa no se vende solo: se vende porque tu contenido ya contó la transformación antes de la oferta. Primero el mensaje, después la fecha.",
    },
  },
};
