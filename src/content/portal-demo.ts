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
    startingPoint: {
      today: "Facturás entre USD 2.000 y 3.000 al mes, casi todo con sesiones 1 a 1. Tu tiempo es el techo.",
      bottleneck: "Comunicás con formatos prestados, y eso tapa tu diferencial: la calma con la que sostenés procesos difíciles.",
    },
    player: {
      essence: "Una constructora rápida que aprende haciendo y enseña desde lo que probó en carne propia.",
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
        label: "Días 1 a 30",
        title: "Ordenar el mensaje",
        focus: "Que tu marca diga lo que hacés de verdad.",
        moves: [
          "Escribir tu manifiesto de liderazgo con calma en una página.",
          "Rehacer la bio y los destacados con ese mensaje.",
          "Publicar 3 historias reales por semana.",
        ],
      },
      {
        label: "Días 31 a 60",
        title: "Abrir el programa",
        focus: "Que la oferta principal tenga una fecha y un lugar.",
        moves: [
          "Definir la promesa, el precio y los cupos de la próxima edición.",
          "Armar una lista de espera con las personas que ya te escriben.",
          "Hacer un vivo de apertura contando un caso real.",
        ],
      },
      {
        label: "Días 61 a 90",
        title: "Vender sin depender del 1 a 1",
        focus: "Que el grupo sostenga la facturación.",
        moves: [
          "Lanzar la edición y cerrar las ventas en dos semanas.",
          "Subir el precio de las sesiones 1 a 1 y bajar la cantidad.",
          "Medir: qué contenido trajo a cada clienta del grupo.",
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
