/**
 * The legal pages of conscienciamce.com, word for word as they were on the previous site.
 * They keep their addresses because other services link to them.
 * A link is written [text](/address), and a list of strings is a bulleted list.
 */
export type LegalBlock = string | string[];
export type LegalDoc = { kicker: string; title: string; intro: LegalBlock[]; sections: { title: string; blocks: LegalBlock[] }[] };

export const privacy: LegalDoc = {
  kicker: "Información legal",
  title: "Política de Privacidad",
  intro: [
    "En Consciencia MCE valoramos la privacidad de nuestros usuarios. Esta Política de Privacidad explica cómo recopilamos, utilizamos, almacenamos y protegemos la información dentro de nuestra plataforma digital.",
  ],
  sections: [
    {
      title: "1. Responsable de la plataforma",
      blocks: [
        "La presente Política de Privacidad corresponde a Consciencia MCE, plataforma digital privada utilizada como parte del programa Consciencia MCE. La plataforma está diseñada para acompañar a los usuarios en su proceso de crecimiento personal, profesional y estratégico.",
      ],
    },
    {
      title: "2. Información que podemos recopilar",
      blocks: [
        "Podemos recopilar información proporcionada directamente por el usuario al registrarse, completar formularios, realizar check-ins, acceder a contenidos, interactuar con herramientas de la plataforma o conectar servicios externos como Google Calendar.",
        [
          "Datos de identificación básicos, como nombre y correo electrónico.",
          "Información vinculada al progreso del usuario dentro del programa.",
          "Respuestas, registros, check-ins o información cargada voluntariamente.",
          "Datos técnicos necesarios para el funcionamiento seguro de la plataforma.",
          "Información de calendario, únicamente cuando el usuario autoriza la integración con Google Calendar.",
        ],
      ],
    },
    {
      title: "3. Uso de Google Calendar",
      blocks: [
        "Consciencia MCE puede solicitar acceso a Google Calendar con el objetivo de permitir que el usuario conecte eventos, sesiones, recordatorios o actividades relacionadas con su experiencia dentro del programa.",
        "Los datos obtenidos desde Google Calendar se utilizan exclusivamente para brindar las funcionalidades solicitadas por el usuario dentro de la plataforma. No utilizamos la información de Google Calendar con fines publicitarios, comerciales externos ni la compartimos con terceros para propósitos ajenos al funcionamiento de la app.",
      ],
    },
    {
      title: "4. Finalidad del uso de la información",
      blocks: [
        "La información recopilada se utiliza para operar, personalizar y mejorar la experiencia del usuario dentro de Consciencia MCE.",
        [
          "Permitir el acceso seguro a la plataforma.",
          "Organizar contenidos, sesiones, actividades y recordatorios.",
          "Realizar seguimiento del progreso del usuario dentro del programa.",
          "Mejorar la experiencia, navegación y funcionalidades de la plataforma.",
          "Brindar soporte técnico o asistencia cuando sea necesario.",
        ],
      ],
    },
    {
      title: "5. Protección y almacenamiento de datos",
      blocks: [
        "Implementamos medidas razonables de seguridad para proteger la información de los usuarios frente a accesos no autorizados, pérdida, uso indebido o alteración. El acceso a la información se limita a las personas o servicios estrictamente necesarios para el funcionamiento de la plataforma.",
      ],
    },
    {
      title: "6. Compartición de información con terceros",
      blocks: [
        "Consciencia MCE no vende, alquila ni comercializa los datos personales de sus usuarios. La información podrá ser procesada por proveedores tecnológicos necesarios para operar la plataforma, siempre bajo finalidades vinculadas al funcionamiento del servicio.",
      ],
    },
    {
      title: "7. Revocación de permisos",
      blocks: [
        "El usuario puede revocar el acceso concedido a Google Calendar en cualquier momento desde la configuración de seguridad de su cuenta de Google. Al revocar el acceso, algunas funcionalidades relacionadas con calendario, eventos o recordatorios podrían dejar de estar disponibles dentro de la plataforma.",
      ],
    },
    {
      title: "8. Derechos del usuario",
      blocks: [
        "El usuario puede solicitar información sobre los datos asociados a su cuenta, pedir su corrección, actualización o eliminación, siempre que corresponda de acuerdo con el funcionamiento de la plataforma y las obligaciones aplicables.",
      ],
    },
    {
      title: "9. Cambios en esta Política de Privacidad",
      blocks: [
        "Podemos actualizar esta Política de Privacidad cuando sea necesario para reflejar cambios en la plataforma, nuevas funcionalidades, requisitos legales o modificaciones en el uso de servicios externos. La versión actualizada estará siempre disponible en esta página.",
      ],
    },
    {
      title: "10. Contacto",
      blocks: [
        "Si tenés dudas sobre esta Política de Privacidad o sobre el uso de tus datos dentro de Consciencia MCE, podés contactarnos a través de los canales oficiales de la plataforma.",
        "Última actualización: mayo de 2026",
      ],
    },
  ],
};

export const terms: LegalDoc = {
  kicker: "Información legal",
  title: "Términos y Condiciones",
  intro: [
    "Estos Términos y Condiciones regulan el acceso y uso de la plataforma digital Consciencia MCE, sus contenidos, recursos, herramientas y funcionalidades asociadas al programa.",
  ],
  sections: [
    {
      title: "1. Aceptación de los términos",
      blocks: [
        "Al acceder o utilizar la plataforma Consciencia MCE, el usuario acepta estos Términos y Condiciones. Si no está de acuerdo con alguno de los puntos establecidos, deberá abstenerse de utilizar la plataforma.",
      ],
    },
    {
      title: "2. Descripción de la plataforma",
      blocks: [
        "Consciencia MCE es una plataforma digital privada diseñada para acompañar a los usuarios dentro del programa Consciencia MCE. La plataforma permite acceder a contenidos, recursos, check-ins, seguimiento de progreso, herramientas de organización y funcionalidades vinculadas al proceso personal, profesional y estratégico del usuario.",
        "La plataforma puede incluir integraciones con servicios externos, como Google Calendar, con el objetivo de facilitar la organización de eventos, sesiones, recordatorios o actividades relacionadas con la experiencia del usuario dentro del programa.",
      ],
    },
    {
      title: "3. Acceso a la plataforma",
      blocks: [
        "El acceso a Consciencia MCE puede estar limitado a usuarios registrados, alumnos, clientes o personas autorizadas por el equipo responsable del programa. El usuario se compromete a proporcionar información veraz y mantener la confidencialidad de sus credenciales de acceso.",
        "Consciencia MCE se reserva el derecho de suspender o restringir el acceso a la plataforma en caso de uso indebido, incumplimiento de estos términos o conductas que puedan afectar la seguridad, integridad o funcionamiento del servicio.",
      ],
    },
    {
      title: "4. Uso permitido",
      blocks: [
        "El usuario se compromete a utilizar la plataforma de manera responsable, lícita y acorde al propósito del programa. No está permitido utilizar la plataforma para actividades que puedan dañar, sobrecargar, interferir o comprometer la seguridad del sistema, sus usuarios o sus contenidos.",
        [
          "No compartir accesos personales con terceros no autorizados.",
          "No copiar, distribuir o revender contenidos sin autorización expresa.",
          "No intentar acceder a áreas, datos o funcionalidades no habilitadas para el usuario.",
          "No utilizar la plataforma con fines fraudulentos, abusivos o contrarios a la ley.",
        ],
      ],
    },
    {
      title: "5. Contenidos y propiedad intelectual",
      blocks: [
        "Los contenidos, materiales, recursos, textos, diseños, metodologías, herramientas, videos, documentos y elementos visuales disponibles en Consciencia MCE son propiedad de sus respectivos titulares o del equipo responsable del programa, salvo que se indique lo contrario.",
        "El usuario recibe un acceso limitado, personal e intransferible para utilizar dichos contenidos dentro del marco del programa. Queda prohibida su reproducción, distribución, modificación, venta o explotación comercial sin autorización previa y por escrito.",
      ],
    },
    {
      title: "6. Integración con Google Calendar",
      blocks: [
        "La plataforma puede permitir la conexión con Google Calendar para facilitar la gestión de eventos, sesiones, recordatorios o actividades relacionadas con la experiencia del usuario en Consciencia MCE.",
        "El usuario podrá autorizar o revocar dicha integración según las opciones disponibles en su cuenta de Google. El uso de los datos vinculados a Google Calendar se encuentra detallado en nuestra Política de Privacidad.",
      ],
    },
    {
      title: "7. Responsabilidad del usuario",
      blocks: [
        "El usuario es responsable del uso que realice de la plataforma, de la información que cargue dentro de ella y de mantener la confidencialidad de sus datos de acceso. También se compromete a utilizar la plataforma de forma respetuosa y alineada con los objetivos del programa.",
      ],
    },
    {
      title: "8. Disponibilidad del servicio",
      blocks: [
        "Consciencia MCE procurará mantener la plataforma disponible y funcionando correctamente. Sin embargo, no garantiza que el servicio se encuentre libre de interrupciones, errores, tareas de mantenimiento, actualizaciones técnicas o fallas ajenas a su control.",
        "La plataforma podrá ser modificada, actualizada, suspendida o discontinuada total o parcialmente cuando resulte necesario para mejorar el servicio, corregir errores, implementar nuevas funcionalidades o realizar ajustes operativos.",
      ],
    },
    {
      title: "9. Limitación de responsabilidad",
      blocks: [
        "Consciencia MCE ofrece herramientas, contenidos y recursos orientados al acompañamiento del usuario dentro del programa. El uso de la plataforma no garantiza resultados específicos personales, profesionales, económicos o de cualquier otra naturaleza.",
        "Las decisiones tomadas por el usuario a partir de los contenidos, herramientas o sugerencias disponibles en la plataforma son de exclusiva responsabilidad del usuario.",
      ],
    },
    {
      title: "10. Privacidad y protección de datos",
      blocks: [
        "El tratamiento de la información personal del usuario se rige por nuestra [Política de Privacidad](/privacidad). Allí se explica qué información podemos recopilar, para qué la usamos, cómo la protegemos y qué derechos tiene el usuario respecto de sus datos.",
      ],
    },
    {
      title: "11. Modificaciones de los términos",
      blocks: [
        "Consciencia MCE podrá actualizar estos Términos y Condiciones cuando sea necesario para reflejar cambios en la plataforma, nuevas funcionalidades, requisitos legales o ajustes operativos. La versión vigente estará siempre disponible en esta página.",
      ],
    },
    {
      title: "12. Contacto",
      blocks: [
        "Si tenés dudas sobre estos Términos y Condiciones o sobre el uso de la plataforma, podés contactarnos a través de los canales oficiales de Consciencia MCE.",
        "Última actualización: mayo de 2026",
      ],
    },
  ],
};

export const platform: LegalDoc = {
  kicker: "Acceso exclusivo para participantes",
  title: "Plataforma Consciencia MCE",
  intro: [
    "Consciencia MCE es una plataforma digital de acceso exclusivo para los participantes del programa Consciencia MCE.",
    "La plataforma permite que cada usuario acceda a su panel personal, contenidos, recursos, check-ins, seguimiento de progreso y herramientas de organización relacionadas con su proceso de crecimiento personal, profesional y estratégico.",
    "A través de Consciencia MCE, los participantes pueden centralizar la información relevante de su recorrido, acceder a los materiales del programa y organizar sus actividades, sesiones y eventos desde un mismo espacio.",
  ],
  sections: [
    {
      title: "Integración con Google Calendar",
      blocks: [
        "La conexión con Google Calendar es opcional y se activa únicamente cuando el usuario selecciona la opción “Conectar Google Calendar” y autoriza expresamente el acceso desde la pantalla de consentimiento de Google.",
        "Cuando el usuario conecta su cuenta, Consciencia MCE utiliza los datos de Google Calendar para:",
        [
          "Mostrar en la plataforma los calendarios y eventos del usuario.",
          "Crear nuevos eventos solicitados por el usuario.",
          "Editar el título, la fecha, el horario y otros datos de sus eventos.",
          "Eliminar eventos cuando el usuario lo solicita.",
          "Sincronizar estos cambios con su cuenta de Google Calendar.",
          "Administrar preferencias de visualización de los calendarios, como sus colores, cuando corresponda.",
        ],
        "El acceso de lectura y escritura es necesario para ofrecer una sincronización bidireccional entre Consciencia MCE y Google Calendar.",
        "Los datos obtenidos mediante Google Calendar se utilizan exclusivamente para proporcionar estas funcionalidades al usuario autenticado. No vendemos estos datos, no los utilizamos con fines publicitarios y no los compartimos con terceros para finalidades independientes o ajenas al funcionamiento de la plataforma.",
        "El usuario puede desconectar su cuenta de Google Calendar y revocar el acceso otorgado cuando lo desee.",
        "Para conocer cómo recopilamos, utilizamos, almacenamos y protegemos la información, podés consultar nuestra Política de Privacidad y nuestros Términos y Condiciones.",
      ],
    },
  ],
};
