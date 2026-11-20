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
    imageUrl: "/demo/carta-demo.png",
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
      "Martina, tus respuestas dicen algo claro: ya no sos una coach más, sos alguien que sostiene procesos difíciles sin perder el centro. Eso no se enseña en un curso y casi nadie lo comunica.\n\nPor eso este roadmap no te pide copiar formatos ni publicar todos los días. Te muestra cuál es tu juego, qué decir con tu nombre y qué hacer, un paso por día, durante los próximos 30 días.\n\nRecorrelo a tu ritmo. Si algo no te resuena en el cuerpo, descartalo: la que decide sos vos.",
    closing:
      "El roadmap termina acá, pero tu camino recién empieza. No hace falta hacerlo perfecto: hacé la acción de hoy, marcala y volvé mañana. Cada día que marcás te acerca más de lo que imaginás.",
    startingPoint: {
      today: "Facturás entre USD 2.000 y 3.000 al mes, casi todo con sesiones 1 a 1. Tu tiempo es el techo.",
      bottleneck: "Comunicás con formatos prestados, y eso tapa tu diferencial: la calma con la que sostenés procesos difíciles.",
    },
    player: {
      essence: "Una constructora rápida que aprende haciendo y enseña desde lo que probó en carne propia.",
      reading:
        "Tu carta muestra una mezcla poco común: sos Generadora Manifestante, con energía para construir y ganas de ir rápido. Tu autoridad sacral te dice la verdad en el cuerpo, antes de que la mente arme el argumento.\n\nLa clave es simple: no decidas desde la cabeza lo que el cuerpo ya respondió. Probá, sentí qué te prende y quedate con eso. Tu perfil 3/5 aprende equivocándose, y eso, contado bien, es tu mejor contenido.",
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
    route: {
      weeks: [
        { title: "Claridad", focus: "Decidir qué querés que tu nombre represente." },
        { title: "Mensaje en acción", focus: "Que tu contenido cuente la transformación, no la técnica." },
        { title: "Oferta", focus: "Que el programa grupal tenga promesa, fecha y lugar." },
        { title: "Abrir y medir", focus: "Vender la primera edición y aprender de los datos." },
      ],
      days: [
        { title: "Tu manifiesto, en una página", action: "Escribí sin parar, 15 minutos: qué significa para vos liderar con calma. Sin editar.", minutes: 20 },
        { title: "Subrayá lo que vibra", action: "Releé el texto y subrayá solo las frases que te dan algo en el cuerpo. El resto, afuera.", minutes: 10 },
        { title: "Tu voz, en voz alta", action: "Grabate un audio leyendo tus frases subrayadas. Escuchalo una vez, sin juzgarte.", minutes: 15 },
        { title: "Una frase que te represente", action: "Elegí UNA frase de tu manifiesto que sea tu mensaje central y escribila en un papel visible.", minutes: 10 },
        { title: "Bio con alma", action: "Reescribí tu bio de Instagram con esa frase. Publicala hoy.", minutes: 25 },
        { title: "Destacados con intención", action: "Ordená tus destacados: dejá 3 que cuenten tu mirada y archivá el resto.", minutes: 30 },
        { title: "Día de pausa consciente", action: "Hoy no produzcas nada. Caminá 20 minutos y anotá una idea que te aparezca sin buscarla.", minutes: 20 },
        { title: "Tu primera historia real", action: "Escribí el antes de una clienta (sin nombre): qué le pesaba, qué decisión le costaba.", minutes: 25 },
        { title: "Contá la decisión difícil", action: "Escribí el momento en que esa clienta decidió cambiar. Detalles concretos, sin moraleja.", minutes: 20 },
        { title: "Publicá el antes y el después", action: "Subí la historia completa a tus historias o a un post. Sin filtro de perfección.", minutes: 30 },
        { title: "Hablá con una clienta", action: "Escribile a una clienta y preguntale qué cambió desde que trabajan juntas. Anotá sus palabras.", minutes: 20 },
        { title: "Tu experimento fallido", action: "Contá algo que probaste y salió mal, y qué aprendiste. Publicalo en un formato corto.", minutes: 30 },
        { title: "Mirá qué movió", action: "Revisá qué publicación generó más conversaciones esta semana. Anotá por qué.", minutes: 15 },
        { title: "Descanso y respirada", action: "Día libre de contenido. Escribí tres cosas que ya lograste esta semana.", minutes: 10 },
        { title: "Promesa del programa", action: "Escribí en una frase qué transforma tu programa grupal y para quién. Probala con una amiga.", minutes: 30 },
        { title: "Ponele fecha", action: "Elegí la fecha de inicio de la próxima edición y anotala en tu agenda.", minutes: 10 },
        { title: "Definí el precio", action: "Decidí el precio y los cupos. Anotá por qué ese número te hace sentido.", minutes: 25 },
        { title: "Lista de espera", action: "Armá un formulario simple de lista de espera y probalo vos misma.", minutes: 40 },
        { title: "Invitá a cinco personas", action: "Escribí a cinco personas que ya te escriben y contales que viene el programa.", minutes: 30 },
        { title: "Subí el 1 a 1", action: "Definí el nuevo precio de las sesiones 1 a 1 y cuántas vas a ofrecer por mes.", minutes: 20 },
        { title: "Día de reflexión", action: "Releé lo que hiciste. Escribí qué te sorprendió de vos en estas tres semanas.", minutes: 15 },
        { title: "Guion del vivo", action: "Escribí los 5 puntos de tu vivo de apertura. El caso real va en el medio.", minutes: 40 },
        { title: "Ensayá en voz alta", action: "Ensayá el vivo una vez, de pie, con el celular grabando. Mirá solo los primeros 2 minutos.", minutes: 25 },
        { title: "Anunciá el vivo", action: "Publicá una historia con fecha y hora del vivo y por qué vale la pena estar.", minutes: 15 },
        { title: "Hacé el vivo", action: "Entrá en vivo y contá un caso real. Al final, invitá a la lista de espera.", minutes: 60 },
        { title: "Abrí la lista de espera", action: "Mandá el mensaje de apertura a tu lista de espera con el link de inscripción.", minutes: 30 },
        { title: "Respondé cada mensaje", action: "Respondé uno por uno a quienes escribieron. Con calma, sin apuro por cerrar.", minutes: 45 },
        { title: "Revisá los números", action: "Anotá cuántas personas vieron, escribieron y se inscribieron. Sin juzgar, solo datos.", minutes: 20 },
        { title: "Qué funcionó", action: "Escribí las 3 cosas que más funcionaron en estos 30 días y por qué.", minutes: 20 },
        { title: "Tu jugada del mes que viene", action: "Elegí una sola jugada para el próximo mes y escribila arriba de tu escritorio.", minutes: 15 },
      ],
    },
    nextMove: "Hoy: escribí tu manifiesto en una página, sin parar, y leelo en voz alta. Si tu cuerpo dice que sí, es tu mensaje.",
    answer: {
      question: "¿Cómo paso de sesiones sueltas a un programa que se venda solo?",
      response:
        "Un programa no se vende solo: se vende porque tu contenido ya contó la transformación antes de la oferta. Primero el mensaje, después la fecha.",
    },
  },
};
