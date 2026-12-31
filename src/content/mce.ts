/**
 * Copy and settings of the Consciencia MCE pages: /mce, /mce/club, /mce/viaje, /mce/viaje/gracias, /2027 and /2027/mapa.
 * Everything Santiago may want to change lives here.
 */

import type { PhoneCopy } from "@/components/thanks/phone-field-lazy";

/** What the person signed up for. It travels with every form, so the three lists never mix. */
export type ApplicationKind = "club_mce" | "viaje_mistico" | "clase_2027";

export type Field = {
  name: string;
  label: string;
  type: "text" | "tel" | "email" | "textarea";
  autoComplete?: string;
};

export type FormCopy = {
  kind: ApplicationKind;
  fields: Field[];
  submit: string;
  sending: string;
  /** Page that opens once the form was received, through the portal. `photo` (`upright` on phones) is seen on the way: the same one that waits there. */
  thanks: { href: string; photo: string; upright?: string };
};

/** The second part is set in the italic serif. */
export type TitleParts = [string, string];

/** `photo` is what is seen through the portal on the way there. */
export type Door = { name: TitleParts; status: string; action: string; href: string; photo: string };

export type Photo = { src: string; alt: string; big?: boolean };

/**
 * What is open to the public: `club` is /mce with the Club and the trip, `masterclass` is /2027.
 * While false, those pages stay out of search engines and never send a form: the confirmation says so.
 * Before opening one, set MCE_INTAKE_URL and check that it takes that form: otherwise people get an error.
 */
export const published = { club: false, masterclass: false };

export const isOpen: Record<ApplicationKind, boolean> = {
  club_mce: published.club,
  viaje_mistico: published.club,
  clase_2027: published.masterclass,
};

/** Reminds the team, on test versions, that a closed form sends nothing. The public pages do not show it. */
export const showsPreviewNote = (open: boolean) => !open && process.env.VERCEL_ENV !== "production";

export const robotsFor = (open: boolean) => ({ index: open, follow: open });

/** Longest answer, with room for the rest of the note it becomes in the Panel. */
export const MAX_ANSWER = 1500;

const contactFields: Field[] = [
  { name: "name", label: "Nombre completo", type: "text", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "phone", label: "Tu WhatsApp", type: "tel" },
];

/** The phone field starts on the country of the device's time zone, and any other can be picked. */
export const phoneCopy: PhoneCopy = {
  phone: "Tu WhatsApp",
  phoneHint: "Elegí tu país y escribí tu número.",
  phoneCountry: "País",
  phoneSearch: "Buscar país o código",
  phoneEmpty: "No encontramos ese país.",
  phoneRequired: "Ingresá tu número de WhatsApp.",
  phoneInvalid: "Revisá el número: no parece válido para el país elegido.",
};

export const home = {
  seo: {
    title: "Consciencia MCE",
    description: "Una red global de líderes, empresarios y creadores conscientes.",
  },
  description: "Una red global de líderes, empresarios y creadores conscientes.",
  club: {
    name: ["Club", "MCE"],
    status: "Inscripciones abiertas",
    action: "Quiero entrar",
    href: "/mce/club",
    photo: "/media/santiago/dia-1.webp",
  } satisfies Door,
  nextTrip: {
    name: ["Viaje místico", "iniciático"],
    status: "Próximo viaje",
    action: "Quiero ser parte",
    href: "/mce/viaje",
    photo: "/mce/amanecer.webp",
  } satisfies Door,
  /** The sealed plate under the symbol: it can be seen, not opened. */
  closed: { name: ["Círculo", "privado"] as TitleParts, status: "Para muy pocos. Hoy está cerrado." },
  /** The cards of the symbol: one loop is the Club, the other the trip. */
  cards: {
    club: Array.from({ length: 9 }, (_, i) => `/mce/loop/club-${i + 1}.webp`),
    trip: Array.from({ length: 12 }, (_, i) => `/mce/loop/viaje-${i + 1}.webp`),
  },
  trip: {
    title: ["Así fue", "Egipto"] as TitleParts,
    text: "Aplicá para ser parte del próximo viaje místico iniciático.",
    action: "Quiero ser parte",
    photos: [
      { src: "/mce/mesa-desierto.webp", alt: "Una mesa larga compartida en el desierto", big: true },
      { src: "/mce/grupo-piramides.webp", alt: "Parte del grupo con las pirámides de fondo" },
      { src: "/mce/camellos.webp", alt: "Parte del grupo sobre camellos" },
      { src: "/mce/velas.webp", alt: "Una mesa a la luz de las velas dentro de una carpa" },
      { src: "/mce/kiosco.webp", alt: "Templo de piedra a orillas del Nilo" },
      { src: "/mce/grupo-medinet.webp", alt: "El grupo en la entrada de un templo egipcio", big: true },
      { src: "/mce/campamento.webp", alt: "Campamento en el desierto al pie de las montañas" },
      { src: "/mce/globos.webp", alt: "Un viajero camina al amanecer con dos globos aerostáticos detrás" },
      { src: "/mce/coloso.webp", alt: "El grupo a los pies de una estatua iluminada" },
      { src: "/mce/grupo-desierto.webp", alt: "El grupo junto a las camionetas en el desierto" },
      { src: "/mce/camara.webp", alt: "El grupo dentro de una cámara de piedra", big: true },
      { src: "/mce/santiago-santuario.webp", alt: "Santiago en la cámara iluminada de un templo" },
      { src: "/mce/grupo-lamparas.webp", alt: "El grupo bajo las lámparas de una mezquita" },
      { src: "/mce/grupo-abydos.webp", alt: "El grupo entre las ruinas de un templo" },
      { src: "/mce/laberinto.webp", alt: "El grupo recorre un laberinto de piedras" },
    ] satisfies Photo[],
  },
  footer: "© Consciencia MCE 2027",
};

export const club = {
  seo: {
    title: "Club MCE · Consciencia MCE",
    description: "Un espacio para trabajar tu identidad, tus hábitos y tu forma de liderar junto a otros emprendedores.",
  },
  title: ["Club", "MCE"] as TitleParts,
  text: "Un espacio para trabajar tu identidad, tus hábitos y tu forma de liderar junto a otros emprendedores.",
  /** YouTube or Vimeo embed URL, with subtitles. It starts when pressed. While null, a published page shows the photo alone. */
  video: null as string | null,
  videoTitle: "¿Qué es el Club?",
  poster: { src: "/media/santiago/dia-1.webp", alt: "Santiago Gómez de pie en el centro de una ronda de trabajo" },
  videoPending: "Acá va el video de Santi",
  formTitle: "Aplicar al Club",
  form: {
    kind: "club_mce",
    fields: [...contactFields, { name: "reason", label: "¿Qué querés trabajar en el Club?", type: "textarea" }],
    submit: "Enviar mi aplicación",
    sending: "Enviando",
    thanks: { href: "/mce/club/gracias", photo: "/mce/ronda-desierto-ancha.webp", upright: "/mce/ronda-desierto.webp" },
  } satisfies FormCopy,
};

export const clubThanks = {
  seo: { title: "Recibimos tu aplicación al Club · Consciencia MCE" },
  title: ["Diste el", "primer paso"] as TitleParts,
  text: "Recibimos tu aplicación al Club MCE.",
  photo: { src: "/mce/ronda-desierto-ancha.webp", upright: "/mce/ronda-desierto.webp" },
  /** Invite link of a WhatsApp group. While null, there is no button. */
  group: null as string | null,
  back: "Volver al inicio",
};

export const trip = {
  seo: {
    title: "Próximo viaje místico iniciático · Consciencia MCE",
    description: "Aplicá para ser parte del próximo viaje de Consciencia MCE.",
  },
  title: ["Viaje místico", "iniciático"] as TitleParts,
  text: "Aplicá para ser parte del próximo viaje de Consciencia MCE.",
  photo: { src: "/mce/amanecer.webp", alt: "Siluetas en la cima de una montaña al amanecer" },
  caption: "Egipto, 2026",
  form: {
    kind: "viaje_mistico",
    fields: [...contactFields, { name: "reason", label: "¿Qué te mueve a hacer este viaje?", type: "textarea" }],
    submit: "Enviar mi aplicación",
    sending: "Enviando",
    thanks: { href: "/mce/viaje/gracias", photo: "/mce/amanecer.webp" },
  } satisfies FormCopy,
};

export const tripThanks = {
  seo: { title: "Recibimos tu aplicación · Consciencia MCE" },
  title: ["Recibimos tu", "aplicación"] as TitleParts,
  /** Invite link of a WhatsApp group. While null, there is no button. */
  group: null as string | null,
  back: "Volver al inicio",
};

/** For example "Sábado 9 de enero, 11 h de Argentina". While null, no page speaks of it. */
const classDate: string | null = null;

export const event = {
  seo: {
    title: "Creá tu 2027 · Clase gratuita con Santiago Gómez",
    description: "Una clase gratuita para mirar cómo estás hoy y elegir qué querés empezar a cambiar.",
  },
  title: ["Creá tu", "2027"] as TitleParts,
  text: "Una clase gratuita de un día entero con Santiago Gómez, para mirar cómo estás hoy y elegir qué querés empezar a cambiar.",
  date: classDate as string | null,
  action: "Quiero registrarme gratis",
  photo: { src: "/mce/desierto-grupo.webp", alt: "Un grupo reunido en el centro de un laberinto de piedras, al pie de una montaña" },
  areas: {
    title: ["¿A qué parte de tu vida le querés", "hacer más lugar?"] as TitleParts,
    items: [
      { name: "Relaciones", question: "¿Con quién querés estar más presente?" },
      { name: "Propósito", question: "¿Qué querés construir este año?" },
      { name: "Riqueza", question: "¿En qué querés usar tu dinero?" },
      { name: "Físico", question: "¿Qué necesita hoy tu cuerpo?" },
    ],
  },
  egypt: {
    title: ["¿Qué te llevás de un viaje cuando", "volvés a tu rutina?"] as TitleParts,
    text: "En la clase traemos lo que vivimos en Egipto a la vida de todos los días.",
    alt: "Una mesa larga y un campamento al pie de una montaña, en el desierto",
  },
  map: {
    title: ["Tu mapa de", "partida"] as TitleParts,
    text: "Lo armás apenas te registrás.",
    /** One for each stop of the route: Giza, Luxor, Filae and Abu Simbel. The first photo is from Pexels (34852222), free to use. */
    steps: [
      { text: "Respondé ocho preguntas", photo: "/mce/mapa-giza.webp" },
      { text: "Mirá tu puntaje en cada área", photo: "/mce/mapa-luxor.webp" },
      { text: "Elegí un área para empezar", photo: "/mce/mapa-filae.webp" },
      { text: "Llevate un primer paso para esta semana", photo: "/mce/mapa-abu-simbel-entero.webp" },
    ],
  },
  registration: {
    title: ["Quiero participar de la", "clase"] as TitleParts,
    text: "Gratis. Un día entero con Santiago Gómez.",
    photo: { src: "/mce/arco.webp", alt: "El grupo cruza un arco de piedra hacia la luz" },
  },
  form: {
    kind: "clase_2027",
    fields: contactFields,
    submit: "Registrarme gratis",
    sending: "Registrando",
    thanks: { href: "/2027/gracias", photo: "/mce/noche.webp" },
  } satisfies FormCopy,
};

export const eventThanks = {
  seo: { title: "Tu lugar está reservado · Creá tu 2027" },
  title: ["Tu lugar está", "reservado"] as TitleParts,
  text: classDate ?? "Mirá desde dónde arrancás tu 2027: ocho preguntas y un primer paso para esta semana.",
  photo: { src: "/mce/noche.webp", front: "/mce/cumbre.webp" },
  /** Invite link of the WhatsApp group of the class. It is offered here and with the result of the map. */
  group: null as string | null,
  map: "Crear mi mapa",
  saved: "Guardamos tus respuestas junto con tu registro.",
};

export const groupNotes = { action: "Entrar al grupo de WhatsApp", pending: "Falta el link del grupo" };

export const formNotes = {
  previewSent: "Vista previa: no se envió nada.",
  privacy: ["Al enviar, aceptás la", "política de privacidad"],
  invalid: "Revisá los campos marcados.",
  failed: "No pudimos recibir tus datos. Probá de nuevo en unos minutos.",
};
