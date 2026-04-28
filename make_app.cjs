const fs = require('fs');

const rawCode = `import { useState } from "react";

// ─── PALETA ───────────────────────────────────────────────────────────────────
const P = {
  olivo:       "#686735",
  negro:       "#000000",
  cafe:        "#4b3b21",
  blanco:      "#edeeec",
  acento:      "#93966f",
  gris:        "#dedcda",
  olivoSuave:  "#93966f",
  naranja:     "#c46428",
  casiNegro:   "#140c01",
  greenDark:   "#2d3a1a",
  greenLight:  "#e8edd8",
  greenMid:    "#93966f",
  cream:       "#edeeec",
  orange:      "#c46428",
  orangeLight: "#f0dfc5",
  green:       "#93966f",
  brown:       "#140c01",
  brownMid:    "#4b3b21",
  softBg:      "#dedcda",
  card:        "#edeeec",
  border:      "#c8c5b8",
  muted:       "#686735",
  warm:        "#e8e2d0",
  modNeutral:  "#a09a85",
};

const CAT = {
  "crecimiento personal": {
    bg: "#2d3a1a", accent: "#e8edd8", pill: "#93966f",
    soft: "#e8edd8", border: "#93966f", icon: "🌱", label: "crecimiento personal",
  },
  "vínculos": {
    bg: "#4b3b21", accent: "#f5dfc5", pill: "#c46428",
    soft: "#f0e4d0", border: "#b07040", icon: "🤍", label: "vínculos",
  },
  "generales & abiertas": {
    bg: "#3a3018", accent: "#e8e2c8", pill: "#686735",
    soft: "#e8e2c8", border: "#7a6e40", icon: "📬", label: "generales & abiertas",
  },
  "dones psíquicos e intuición": {
    bg: "#1a2820", accent: "#d8e8dd", pill: "#4e6b52",
    soft: "#d8e8dd", border: "#5a6b5a", icon: "👁️", label: "dones psíquicos e intuición",
  },
};

const MODALIDAD = {
  bloqueos:         { tipo: "en vivo", label: "en vivo · zoom o whatsapp" },
  bosque:           { tipo: "en vivo", label: "en vivo · zoom o whatsapp" },
  manifestacion:    { tipo: "en vivo", label: "en vivo · zoom o whatsapp" },
  ciento80:         { tipo: "en vivo", label: "en vivo · zoom o whatsapp" },
  vueltaSol:        { tipo: "en vivo", label: "en vivo · zoom o whatsapp" },
  diagnostico:      { tipo: "en vivo", label: "en vivo · zoom o whatsapp" },
  reconciliacion:   { tipo: "en vivo", label: "en vivo · zoom o whatsapp" },
  intenciones:      { tipo: "en vivo", label: "en vivo · zoom o whatsapp" },
  ideales:          { tipo: "en vivo", label: "en vivo · zoom o whatsapp" },
  preguntasAbiertas:{ tipo: "en vivo", label: "en vivo · zoom o whatsapp" },
  rastreoTarot:     { tipo: "pdf",     label: "entrega por pdf" },
  varillas:         { tipo: "zoom",    label: "solo por zoom" },
  rastreoDones:     { tipo: "pdf",     label: "entrega por pdf" },
  psychicBlueprint: { tipo: "en vivo", label: "en vivo · zoom o whatsapp" },
};

const MOD_COLORS = {
  "en vivo": { bg: "#e0ddd0", color: "#6a6440" },
  "pdf":     { bg: "#ddd5c5", color: "#5a4a30" },
  "zoom":    { bg: "#e0ddd0", color: "#6a6440" },
};

const PRECIOS = {
  bloqueos:         { mxn: 777,  usd: 45 },
  bosque:           { mxn: 800,  usd: 55 },
  manifestacion:    { mxn: 600,  usd: 40 },
  ciento80:         { mxn: 800,  usd: 55 },
  vueltaSol:        { mxn: 1111, usd: 65 },
  diagnostico:      { mxn: 800,  usd: 55 },
  reconciliacion:   { mxn: 800,  usd: 55 },
  intenciones:      { mxn: 800,  usd: 55 },
  ideales:          { mxn: 800,  usd: 55 },
  preguntasAbiertas:{ mxn: 500,  usd: 35 },
  rastreoTarot:     { mxn: 800,  usd: 55 },
  varillas:         { mxn: 600,  usd: 40 },
  rastreoDones:     { mxn: 1111, usd: 70 },
  psychicBlueprint: { mxn: 800,  usd: 55 },
};

const ZOOM_EXTRA = { mxn: 200, usd: 15 };
const WA_LINK = "https://wa.me/message/VSGZ74K33MWYO1";

const readings = {
  bloqueos: {
    id: "bloqueos", nombre: "bloqueos", emoji: "🪨", tag: "más pedida", categoria: "crecimiento personal",
    dolor: "haces todo y de alguna forma nada avanza. hay algo que se interpone justo cuando algo bueno empieza, y ya ni sabes si eres tú o es la situación. te sabotas, te detienes, y el patrón se repite sin importar cuánto lo intentes.",
    revela: "la raíz exacta de lo que te bloquea, por qué te aferras a ello, qué no te deja ver con claridad y el primer movimiento concreto para sanarlo.",
    transformacion: "pasas de sentirte estancada a entender exactamente qué estás cargando y por qué. la claridad reemplaza la parálisis.",
    sabras: ["haces, haces, haces y de alguna forma siempre terminas en el mismo lugar", "te sabotas justo cuando algo bueno empieza", "hay un patrón que se repite sin importar lo que hagas", "sientes miedo pero no sabes de qué"],
    tiempo: "1 hr 30 min", precio: "$777 MXN / $45 USD",
    similares: [
      { id: "bosque", frase: "si te sientes perdida en general, no solo bloqueada" },
      { id: "ciento80", frase: "si sientes que algo está a punto de cambiar" },
      { id: "manifestacion", frase: "si tienes un objetivo claro que no avanza" },
    ],
  },
  bosque: {
    id: "bosque", nombre: "el bosque", emoji: "🌲", tag: null, categoria: "crecimiento personal",
    dolor: "no es que no sepas quién eres, es que en este momento todo se siente confuso, sin dirección, sin claridad. estás en un punto donde las opciones se sienten vacías o iguales, y no encuentras el hilo para salir de ahí.",
    revela: "qué te metió en esta niebla, qué estás repitiendo sin darte cuenta, qué carga hace cada paso más pesado, y tu brújula interna: lo que realmente importa aunque ahora no lo sientas.",
    transformacion: "de estar perdida en el bosque a tener un primer movimiento claro y saber cómo reconocer que algo está cambiando.",
    sabras: ["todo se siente igual: vacío, sin dirección o sin sentido", "llevas tiempo dando vueltas sin llegar a ningún lado", "no sabes qué quieres ni cómo encontrarlo", "sientes que hay algo más para ti pero no ves cómo llegar ahí"],
    tiempo: "1 hr 30 min", precio: "$800 MXN / $55 USD",
    similares: [
      { id: "bloqueos", frase: "si hay algo concreto que te frena" },
      { id: "ciento80", frase: "si sientes que es momento de un cambio profundo" },
      { id: "psychicBlueprint", frase: "si percibes cosas pero no las entiendes" },
    ],
  },
  manifestacion: {
    id: "manifestacion", nombre: "manifestación", emoji: "✨", tag: null, categoria: "crecimiento personal",
    dolor: "tienes un objetivo clarísimo pero no se mueve. haces todo bien y aun así algo en tu energía no está alineado con lo que quieres atraer.",
    revela: "dónde estás realmente en relación a tu meta, qué energía estás emitiendo y cómo sabotea tu manifestación, qué bloqueo romper y qué acción concreta tomar.",
    transformacion: "dejas de esperar a que llegue solo. entiendes exactamente qué está frenando tu atracción y la acción se vuelve clara.",
    sabras: ["tienes una meta clara pero no avanza", "lo atraes pero luego se escapa justo cuando se acerca", "hay algo que debes soltar pero no sabes qué", "quieres tomar acción pero no sabes por dónde empezar"],
    tiempo: "50 min", precio: "$600 MXN / $40 USD",
    similares: [
      { id: "bloqueos", frase: "si el bloqueo se siente más profundo e interno" },
      { id: "ciento80", frase: "si necesitas un cambio total de dirección" },
      { id: "preguntasAbiertas", frase: "si tienes preguntas concretas sobre tu proceso" },
    ],
  },
  ciento80: {
    id: "ciento80", nombre: "180 grados", emoji: "💥", tag: null, categoria: "crecimiento personal",
    dolor: "algo en ti sabe que no puedes seguir igual. estás en el umbral de un cambio profundo o ya lo iniciaste y necesitas claridad para atravesarlo sin perderte. hay un antes y un después, y estás justo en medio.",
    revela: "qué ciclo está cerrando, qué bloqueos frenan la transición, qué necesitas soltar para cruzar al otro lado, y la direction más alineada del nuevo capítulo.",
    transformacion: "el cambio deja de sentirse como caída libre. tienes mapa, dirección y claridad para atravesarlo con intención.",
    sabras: ["algo en tu vida ya no puede seguir igual y lo sientes en el cuerpo", "estás en una transición y no sabes cómo navegar lo que viene", "hay un cierre pendiente que no sabes cómo hacer", "quieres atravesar el cambio con la menor fricción posible"],
    tiempo: "1 hr 30 min", precio: "$800 MXN / $55 USD",
    similares: [
      { id: "bosque", frase: "si la confusión es más sobre dirección general" },
      { id: "bloqueos", frase: "si sientes que algo te frena para dar el paso" },
      { id: "vueltaSol", frase: "si el cambio coincide con tu cumpleaños" },
    ],
  },
  vueltaSol: {
    id: "vueltaSol", nombre: "vuelta al sol", emoji: "🌞", tag: null, categoria: "crecimiento personal",
    dolor: "un nuevo ciclo solar empieza y lo que hagas con esta energía define los 12 meses que vienen. la mayoría lo deja pasar sin intención.",
    revela: "tu arcano del año, tu número personal, las oportunidades y desafíos del nuevo ciclo, y la dirección más alineada para este año de vida.",
    transformacion: "entras a tu nuevo año de vida con un mapa claro: sabes qué energía viene, qué trabajar y cómo aprovechar el ciclo.",
    sabras: ["tu cumpleaños está cerca o acaba de pasar", "sientes que este año de vida será diferente", "quieres iniciar tu nuevo ciclo con claridad y dirección", "te interesa conocer tu número y arcano del año"],
    tiempo: "2 hrs", precio: "$1,111 MXN / $65 USD",
    similares: [
      { id: "ciento80", frase: "si el cambio es más profundo que un ciclo anual" },
      { id: "bloqueos", frase: "si quieres trabajar algo específico de este nuevo ciclo" },
      { id: "preguntasAbiertas", frase: "si tienes preguntas concretas sobre el año que viene" },
    ],
  },
  diagnostico: {
    id: "diagnostico", nombre: "diagnóstico del vínculo", emoji: "🪞", tag: null, categoria: "vínculos",
    dolor: "estás con alguien (o estuviste) y no entiendes qué está pasando realmente entre los dos. quieres saber qué hay de verdad en esa conexión, más allá de lo que ves.",
    revela: "quién es cada persona en esta dinámica, la energía actual entre ambas, fortalezas y debilidades del vínculo, lo que siente cada quien y hacia dónde va todo.",
    transformacion: "dejas de interpretarlo sola. tienes una lectura objetiva de lo que realmente está pasando en esa conexión.",
    sabras: ["no entiendes qué siente esa persona realmente", "la relación es ambigua o confusa", "quieres saber si hay futuro antes de decidir algo", "necesitas claridad antes de actuar"],
    tiempo: "1 hr 30 min", precio: "$800 MXN / $55 USD",
    similares: [
      { id: "reconciliacion", frase: "si hay una distancia o conflicto activo" },
      { id: "intenciones", frase: "si lo que no entiendes son sus intenciones" },
      { id: "ideales", frase: "si el patrón se repite en distintas relaciones" },
    ],
  },
  reconciliacion: {
    id: "reconciliacion", nombre: "reconciliación", emoji: "❤️🩹", tag: "más pedida", categoria: "vínculos",
    dolor: "hay una distancia dolorosa con alguien importante. no sabes si vale la pena intentarlo, si fue tu culpa, o cómo siquiera empezar.",
    revela: "la causa real del distanciamiento, los sentimientos y miedos ocultos de ambos, lo que cada quien contribuyó al problema y las posibilidades reales de reconciliación.",
    transformacion: "pasas de la confusión y el dolor a tener una visión completa de ambos lados. tomas decisiones desde la claridad, no desde el miedo.",
    sabras: ["hay alguien con quien rompiste el contacto o tuviste un conflicto", "no entiendes qué salió mal o qué sintió el otro", "quieres saber si hay posibilidad de sanar esa relación", "tienes sentimientos encontrados sobre si intentarlo"],
    tiempo: "1 hr 30 min", precio: "$800 MXN / $55 USD",
    similares: [
      { id: "diagnostico", frase: "si la relación aún sigue activa y confusa" },
      { id: "intenciones", frase: "si lo que necesitas entender son sus intenciones reales" },
      { id: "bloqueos", frase: "si sientes que el bloqueo viene de ti" },
    ],
  },
  intenciones: {
    id: "intenciones", nombre: "intenciones y propósito", emoji: "👀", tag: null, categoria: "vínculos",
    dolor: "alguien entró a tu vida y no entiendes para qué. algo en ti siente que esa persona tiene un propósito, pero no sabes cuál ni qué quiere realmente.",
    revela: "lo que piensa cada quien del otro, las intenciones reales de ambos, advertencias importantes y el propósito de esa persona en tu vida.",
    transformacion: "dejas de especular sobre las intenciones del otro. entiendes qué vino a enseñarte esa conexión.",
    sabras: ["conociste a alguien y no sabes qué quiere ni por qué llegó", "tienes dudas sobre las intenciones de esa persona", "sientes que esa conexión tiene un propósito más grande", "quieres saber qué vino a enseñarte antes de involucrarte más"],
    tiempo: "50 min", precio: "$800 MXN / $55 USD",
    similares: [
      { id: "diagnostico", frase: "si la relación ya tiene historia y quieres ver la dinámica completa" },
      { id: "ideales", frase: "si el patrón se repite con distintas personas" },
      { id: "reconciliacion", frase: "si hay un conflicto detrás de la confusión" },
    ],
  },
  ideales: {
    id: "ideales", nombre: "ideales", emoji: "☁️", tag: "más pedida", categoria: "vínculos",
    dolor: "atraes siempre el mismo tipo de persona o el mismo final en el amor. en algún punto ya no es coincidencia: algo en ti lo genera y lo sabes.",
    revela: "qué energía estás atrayendo, qué buscas subconscientemente en una pareja y por qué, qué necesitas realmente y cómo manifestar a alguien que genuinamente te corresponda.",
    transformacion: "entiendes el patrón desde adentro. dejas de repetir el mismo ciclo amoroso porque ahora lo ves con claridad.",
    sabras: ["siempre atraes el mismo tipo de persona", "tus relaciones terminan de la misma manera", "sabes que algo en ti lo genera pero no identificas qué", "quieres manifestar una relación que realmente te corresponda"],
    tiempo: "50 min", precio: "$800 MXN / $55 USD",
    similares: [
      { id: "bloqueos", frase: "si el patrón se siente como un bloqueo más profundo" },
      { id: "diagnostico", frase: "si hay alguien específico en quien quieres enfocarte" },
      { id: "ciento80", frase: "si sientes que este ciclo amoroso necesita un giro total" },
    ],
  },
  preguntasAbiertas: {
    id: "preguntasAbiertas", nombre: "3 preguntas abiertas", emoji: "💌", tag: null, categoria: "generales & abiertas",
    dolor: "no necesitas una estructura fija ni un tema específico. tienes algo en mente y quieres claridad, sin rodeos.",
    revela: "respuestas a 3 preguntas de tema completamente libre, siempre que no infrinjan el código de ética.",
    transformacion: "claridad específica sobre exactamente lo que necesitas saber en este momento.",
    sabras: ["tienes preguntas concretas en mente", "son de temas distintos o uno específico", "quieres respuestas directas sin estructura fija", "ya sabes exactamente qué quieres explorar"],
    tiempo: "30 min", precio: "$500 MXN / $35 USD",
    similares: [
      { id: "bloqueos", frase: "si detrás de tus preguntas hay un bloqueo que resolver" },
      { id: "rastreoTarot", frase: "si necesitas respuestas de sí/no sin que tu mente intervenga" },
      { id: "vueltaSol", frase: "si tus preguntas son sobre un ciclo nuevo que empieza" },
    ],
  },
  rastreoTarot: {
    id: "rastreoTarot", nombre: "rastreo + tarot", emoji: "⚡", tag: null, categoria: "generales & abiertas",
    dolor: "quieres una respuesta que venga directo de tu campo energético, sin que tus dudas intervengan. nada de interpretaciones, nada de ambigüedad.",
    revela: "respuestas concretas vía rastreo energético, ampliadas con tarot evolutivo para entender el trasfondo emocional y qué hacer con esa información.",
    transformacion: "obtienes claridad sin que tu ego intervenga. entiendes el porqué detrás de cada respuesta.",
    sabras: ["tu mente te confunde con todo", "necesitas saber entre dos opciones específicas", "quieres un sí o no concreto", "la entrega en pdf te funciona mejor que una sesión en vivo"],
    tiempo: "entrega 3 a 7 días", precio: "$800 MXN / $55 USD",
    similares: [
      { id: "varillas", frase: "si prefieres hacerlo en vivo por zoom" },
      { id: "preguntasAbiertas", frase: "si tus preguntas son más abiertas y necesitan contexto" },
      { id: "bloqueos", frase: "si detrás de la duda hay algo más profundo" },
    ],
  },
  varillas: {
    id: "varillas", nombre: "sesión con varillas", emoji: "🔮", tag: null, categoria: "generales & abiertas",
    dolor: "necesitas una respuesta directa, no símbolos ni análisis. esta o aquella opción. sin más vueltas.",
    revela: "respuestas precisas y directas a preguntas cerradas sobre tu situación actual mediante varillas de radiestesia.",
    transformacion: "salir de la parálisis de análisis. tener certeza en situaciones donde tu mente da vueltas sin parar.",
    sabras: ["necesitas un sí o no, no una interpretación", "estás eligiendo entre dos opciones específicas", "quieres claridad sin capas de simbolismo", "el presente es lo que te importa"],
    tiempo: "30 min", precio: "$600 MXN / $40 USD",
    similares: [
      { id: "rastreoTarot", frase: "si quieres las respuestas más el contexto emocional detrás" },
      { id: "preguntasAbiertas", frase: "si tus preguntas necesitan más desarrollo" },
      { id: "psychicBlueprint", frase: "si quieres entender cómo funciona tu propia intuición" },
    ],
  },
  rastreoDones: {
    id: "rastreoDones", nombre: "rastreo de dones", emoji: "🧬", tag: null, categoria: "dones psíquicos e intuición",
    dolor: "sientes que tienes algo, pero no tienes mapa ni estructura para entenderlo. no sabes si es don, sensibilidad, o qué exactamente está pasando contigo.",
    revela: "tus dones psíquicos principales, cómo se manifiestan en ti, sus niveles de apertura y bloqueo, cómo interactúan entre sí y tu misión espiritual.",
    transformacion: "de percibir sin entender a tener un mapa completo y personalizado de tu ecosistema psíquico.",
    sabras: ["percibes cosas que no sabes cómo nombrar", "sientes que tienes dones pero no tienes estructura", "quieres encontrar tu misión en el mundo espiritual", "buscas un punto de partida claro para tu desarrollo"],
    tiempo: "entrega 4 a 10 días", precio: "$1,111 MXN / $70 USD",
    similares: [
      { id: "psychicBlueprint", frase: "si lo que quieres entender es tu canal intuitivo específico" },
      { id: "varillas", frase: "si quieres explorar en vivo cómo responde tu campo" },
      { id: "ciento80", frase: "si esto forma parte de un proceso de transformación mayor" },
    ],
  },
  psychicBlueprint: {
    id: "psychicBlueprint", nombre: "psychic blueprint", emoji: "👁️", tag: "nuevo", categoria: "dones psíquicos e intuición",
    dolor: "percibes cosas pero no confías en lo que sientes. dudas de ti misma constantemente. no sabes si es intuición o imaginación, y esa duda te paraliza.",
    revela: "cómo funciona tu canal intuitivo específico: no qué dones tienes, sino cómo percibe tu sistema. incluye tu número de don, número de misión y sentido psíquico primario. es una lectura de tarot evolutivo.",
    transformacion: "dejas de dudar de lo que percibes. entiendes el lenguaje en que habla tu intuición y cómo escucharla sin que el miedo o la mente lo distorsionen.",
    sabras: ["sientes cosas pero no sabes si confiar en lo que percibes", "dudas entre intuición e imaginación constantemente", "quieres entender cómo funciona tu canal, no solo qué dones tienes", "buscas dejar de ignorar lo que sientes"],
    tiempo: "1 hr 30 min", precio: "$800 MXN / $55 USD",
    similares: [
      { id: "rastreoDones", frase: "si quieres un mapa completo de tu ecosistema psíquico" },
      { id: "bosque", frase: "si la duda sobre tu percepción forma parte de sentirte perdida" },
      { id: "varillas", frase: "si quieres explorar en vivo cómo responde tu energía" },
    ],
  },
};

const quizFlow = {
  q1: {
    pregunta: "¿qué está pasando en ti ahora mismo?",
    sub: "elige lo que más resuena. no hay respuesta correcta.",
    isFirst: true,
    opciones: [
      { texto: "me siento perdida, estancada o sin dirección", next: "q2_perdida" },
      { texto: "hay algo con una persona que no entiendo", next: "q2_vinculos" },
      { texto: "tengo preguntas concretas y quiero respuestas ya", next: "q2_claridad" },
      { texto: "percibo cosas y quiero entender qué es", next: "q2_dones" },
    ],
  },
  q2_perdida: {
    pregunta: "¿cómo se siente eso por dentro?",
    opciones: [
      { texto: "me freno sola, me saboteo, los patrones se repiten", result: "bloqueos" },
      { texto: "todo se siente confuso, sin rumbo, no sé por dónde empezar", result: "bosque" },
      { texto: "tengo un objetivo claro pero no se mueve", result: "manifestacion" },
      { texto: "algo en mi vida está cambiando y necesito navegarlo", next: "q3_cambio" },
    ],
  },
  q3_cambio: {
    pregunta: "¿ese cambio se siente como…?",
    opciones: [
      { texto: "una transición profunda que ya empezó", result: "ciento80" },
      { texto: "un nuevo ciclo: mi cumpleaños está cerca o acaba de pasar", result: "vueltaSol" },
      { texto: "no sé: solo sé que algo tiene que cambiar", result: "ciento80" },
    ],
  },
  q2_vinculos: {
    pregunta: "¿qué es lo que más te pesa?",
    opciones: [
      { texto: "no entiendo qué está pasando realmente entre esa persona y yo", next: "q3_vinculo_tipo" },
      { texto: "siempre termino con el mismo tipo de persona o el mismo final", result: "ideales" },
      { texto: "no entiendo las intenciones de esa persona, qué quiere", result: "intenciones" },
      { texto: "hay una distancia o ruptura y no sé si tiene solución", result: "reconciliacion" },
    ],
  },
  q3_vinculo_tipo: {
    pregunta: "esa relación que no entiendes, ¿cómo está ahora?",
    opciones: [
      { texto: "activa pero ambigua: no sé qué somos ni hacia dónde va", result: "diagnostico" },
      { texto: "hay tensión o distancia: algo se rompió", result: "reconciliacion" },
      { texto: "es reciente: llegó de la nada y no sé para qué", result: "intenciones" },
    ],
  },
  q2_claridad: {
    pregunta: "¿qué tipo de respuesta buscas?",
    opciones: [
      { texto: "tengo preguntas abiertas sobre distintos temas", result: "preguntasAbiertas" },
      { texto: "necesito un sí o no concreto, sin que mi mente intervenga", next: "q3_siono" },
      { texto: "quiero saber qué viene en mi nuevo año de vida", result: "vueltaSol" },
    ],
  },
  q3_siono: {
    pregunta: "¿cómo prefieres recibir esa claridad?",
    opciones: [
      { texto: "en vivo por zoom", result: "varillas" },
      { texto: "en pdf, a mi ritmo", result: "rastreoTarot" },
    ],
  },
  q2_dones: {
    pregunta: "¿qué necesitas entender de lo que percibes?",
    opciones: [
      { texto: "cómo funciona mi canal: por qué percibo lo que percibo", result: "psychicBlueprint" },
      { texto: "qué dones tengo y cuál es mi mapa completo", result: "rastreoDones" },
      { texto: "si lo que siento es real o me lo estoy imaginando", result: "psychicBlueprint" },
      { texto: "quiero respuestas concretas sin que mi mente lo contamine", result: "varillas" },
    ],
  },
};

const getRelated = (id) => readings[id]?.similares || [];

const COMO_FUNCIONA = [
  { n: "1", emoji: "💳", titulo: "elige y paga", desc: "elige tu lectura y realiza el pago. te confirmo en minutos por whatsapp.", bullets: null },
  { n: "2", emoji: "📋", titulo: "me envías tus datos", desc: null, bullets: ["foto clara de frente, bien iluminada, sin filtros ni lentes de sol", "nombre completo (tal como aparece en tu identificación)", "fecha de nacimiento completa (día, mes y año)", "contexto breve de tu situación actual, escrito con tus palabras", "si tu lectura involucra a otra persona: su foto, nombre completo y fecha de nacimiento con las mismas características", "tienes hasta 30 min antes de tu sesión para enviarlos. si no llegan a tiempo, la sesión se reagenda automáticamente"] },
  { n: "3", emoji: "📅", titulo: "elige tu fecha en calendly", desc: "selecciona el día y hora que mejor te funcionen desde el enlace de calendly que te envío después de tu pago.", bullets: null },
  { n: "4", emoji: "💌", titulo: "recibes tu lectura", desc: "si es en vivo: el día agendado a la hora acordada por zoom o whatsapp audios. si es pdf: en el plazo indicado según la lectura.", bullets: null },
];

const ETICA = [
  "las lecturas son evolutivas para acompañarte y brindarte claridad, no para predecir el futuro.",
  "no trabajo temas de salud, embarazo, tiempos exactos (¿cuándo va a pasar?), personas fallecidas ni trabajos de magia.",
  "no fomento la dependencia emocional ni la toma de decisiones basada únicamente en el tarot.",
  "me reservo el derecho de negarme a cualquier lectura que infrinja este código.",
  "el tarot se usa como espejo para ver tu proceso, tus patrones y tus opciones. no vengo a decirte qué va a pasar, sino a ayudarte a entender dónde estás parada y qué puedes hacer con eso.",
];

const POLITICAS = [
  { titulo: "pagos y confirmación", desc: "una vez realizado el pago, envíame el comprobante por whatsapp. la sesión se confirma al recibir el pago completo. no se realizan reembolsos por ningún motivo, solo reagenda o modificación de preguntas/tirada." },
  { titulo: "reagenda", desc: "puedes reagendar una vez usando el enlace de calendly, siempre que avises con al menos 48 horas de anticipación." },
  { titulo: "datos para la sesión", desc: "el envío de datos completos en tiempo y forma es responsabilidad del consultante. si no se reciben los datos necesarios antes de la sesión, la lectura deberá reagendarse automáticamente respetando la política de no reembolso." },
  { titulo: "no show", desc: "si no te presentas a la sesión o cancelas el mismo día, se pierde el espacio. para poder reagendar, se deberá cubrir una tarifa del 50% del valor de la lectura. de no cubrirse el mismo día, la sesión queda cancelada sin derecho a reembolso." },
  { titulo: "modalidad", desc: "para lecturas en vivo puedes elegir whatsapp (audios + fotos de las cartas) o zoom (videollamada con costo adicional de $200 MXN / $15 USD). si coordinamos una hora fuera de agenda, la lectura podría quedar para una fecha más lejana con un costo adicional de $100 MXN / $6 USD." },
];

const FAQ = [
  { q: "¿en qué idioma son las lecturas?", bullets: ["español", "inglés"] },
  { q: "¿las lecturas son predictivas?", bullets: ["no. el enfoque es evolutivo: el tarot te muestra dónde estás, qué patrones hay en juego y qué opciones tienes.", "no predigo el futuro ni te digo qué va a pasar."] },
  { q: "¿qué pasa si no puedo en el horario que elegí?", bullets: ["puedes reagendar una vez con al menos 48 horas de anticipación usando el enlace de calendly.", "si necesitas un horario fuera de agenda, escríbeme directamente por instagram o whatsapp."] },
  { q: "¿cuánto tarda en confirmarse mi lectura?", bullets: ["en minutos después de recibir tu comprobante de pago por whatsapp."] },
  { q: "¿puedo pedir preguntas adicionales durante la sesión?", bullets: ["si tu lectura es en vivo y nos sobra tiempo, ese espacio es completamente tuyo.", "si es por pdf, preguntas adicionales se cotizan aparte."] },
  { q: "¿qué datos necesitas para hacer la lectura?", bullets: ["foto clara de frente, bien iluminada, sin filtros ni lentes de sol", "nombre completo (tal como aparece en tu identificación)", "fecha de nacimiento completa (día, mes y año)", "contexto breve de tu situación, escrito con tus palabras", "si la lectura involucra a otra persona: su foto, nombre completo y fecha de nacimiento con las mismas características", "sin estos datos no puedo iniciar la lectura"] },
];

const SpiralSVG = ({ size = 32, color = "currentColor", opacity = 0.6, style = {} }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" style={{ display: "inline-block", flexShrink: 0, ...style }} aria-hidden="true">
    <path d="M20 20 C20 20, 24 16, 26 20 C28 24, 24 28, 19 27 C14 26, 11 21, 13 16 C15 11, 21 9, 27 12 C33 15, 34 23, 30 29 C26 35, 17 36, 11 31" stroke={color} strokeWidth="2.2" strokeLinecap="round" fill="none" opacity={opacity} />
  </svg>
);

const Star4SVG = ({ size = 20, color = "currentColor", opacity = 0.8, style = {} }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" style={{ display: "inline-block", flexShrink: 0, ...style }} aria-hidden="true">
    <path d="M10 1 C10 1, 11 7, 10 10 C9 13, 10 19, 10 19 C10 19, 9 13, 10 10 C11 7, 10 1, 10 1 Z" stroke={color} strokeWidth="1.5" strokeLinecap="round" fill={color} opacity={opacity} />
    <path d="M1 10 C1 10, 7 9, 10 10 C13 11, 19 10, 19 10 C19 10, 13 9, 10 10 C7 11, 1 10, 1 10 Z" stroke={color} strokeWidth="1.5" strokeLinecap="round" fill={color} opacity={opacity} />
  </svg>
);

const PlusSVG = ({ size = 12, color = "currentColor", opacity = 0.4, style = {} }) => (
  <svg width={size} height={size} viewBox="0 0 12 12" fill="none" style={{ display: "inline-block", flexShrink: 0, ...style }} aria-hidden="true">
    <path d="M6 1 L6 11 M1 6 L11 6" stroke={color} strokeWidth="1.5" strokeLinecap="round" opacity={opacity} />
  </svg>
);

const Divider = () => (
  <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, padding: "24px 0" }}>
    <SpiralSVG size={14} color={P.acento} opacity={0.45} />
    <Star4SVG size={9} color={P.naranja} opacity={0.45} />
    <SpiralSVG size={14} color={P.acento} opacity={0.45} />
  </div>
);

const PoliticasPage = ({ onBack }) => {
  const [openSection, setOpenSection] = useState(null);
  return (
    <div style={{ background: P.softBg, minHeight: "100vh", fontFamily: "'Nunito', sans-serif" }}>
      <div style={{ background: P.greenDark, padding: "32px 22px 28px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", right: 12, top: 12, opacity: 0.07 }}><SpiralSVG size={80} color={P.greenLight} opacity={1} /></div>
        <button onClick={onBack} style={{ background: "none", border: "none", cursor: "pointer", color: \`\${P.greenLight}80\`, fontSize: 14, fontFamily: "'Nunito'", fontWeight: 700, marginBottom: 16, display: "block", padding: 0 }}>
          ← regresar
        </button>
        <h2 style={{ fontFamily: "'Nunito'", fontSize: 22, fontWeight: 800, color: P.greenLight, lineHeight: 1.2, marginBottom: 6 }}>
          código de ética y políticas
        </h2>
        <p style={{ color: \`\${P.blanco}60\`, fontSize: 13, fontWeight: 600 }}>léelas con calma antes de confirmar tu reserva.</p>
      </div>
      <div style={{ padding: "24px 22px 48px" }}>
        <p style={{ fontSize: 11, color: P.muted, fontWeight: 700, marginBottom: 12, display: "flex", alignItems: "center", gap: 5 }}>
          <SpiralSVG size={12} color={P.acento} opacity={0.7} /> cómo trabajo
        </p>
        <div style={{ background: P.greenDark, borderRadius: 32, padding: "24px", marginBottom: 24, border: "none" }}>
          <div style={{ display: "grid", gap: 12 }}>
            {ETICA.map((e, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: 13, color: \`\${P.blanco}bb\`, lineHeight: 1.65 }}>
                <span style={{ color: P.acento, fontWeight: 800, flexShrink: 0, marginTop: 2 }}>✓</span>
                <span>{e}</span>
              </div>
            ))}
          </div>
        </div>
        <p style={{ fontSize: 11, color: P.muted, fontWeight: 700, marginBottom: 12, display: "flex", alignItems: "center", gap: 5 }}>
          <Star4SVG size={9} color={P.acento} opacity={0.8} /> políticas y condiciones
        </p>
        <div style={{ display: "grid", gap: 8, marginBottom: 32 }}>
          {POLITICAS.map((pol, i) => (
            <div key={i} style={{ background: P.card, borderRadius: 32, border: "none", overflow: "hidden" }}>
              <button onClick={() => setOpenSection(openSection === i ? null : i)}
                style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", background: "none", border: "none", cursor: "pointer", fontFamily: "'Nunito'", fontSize: 14, fontWeight: 700, color: P.casiNegro, padding: "18px 20px", textAlign: "left" }}>
                <span>{pol.titulo}</span>
                <span style={{ fontSize: 16, color: P.muted, flexShrink: 0, marginLeft: 8 }}>{openSection === i ? "−" : "+"}</span>
              </button>
              {openSection === i && <div style={{ padding: "0 20px 18px", fontSize: 13, color: P.muted, lineHeight: 1.65 }}>{pol.desc}</div>}
            </div>
          ))}
        </div>
        <button onClick={onBack} style={{ background: P.acento, color: P.blanco, border: "none", padding: "13px 24px", borderRadius: 999, fontFamily: "'Nunito'", fontSize: 15, fontWeight: 800, cursor: "pointer", width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
          ← regresar
        </button>
      </div>
    </div>
  );
};

const ReservaModal = ({ reading, onClose }) => {
  const esPDF = MODALIDAD[reading?.id]?.tipo === "pdf";
  const esZoomOnly = MODALIDAD[reading?.id]?.tipo === "zoom";
  const [step, setStep] = useState(esPDF || esZoomOnly ? "resumen" : "modalidad");
  const [modalidad, setModalidad] = useState(esPDF ? "pdf" : esZoomOnly ? "zoom" : null);
  const [acepto, setAcepto] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showPoliticas, setShowPoliticas] = useState(false);

  if (!reading) return null;

  if (showPoliticas) {
    return (
      <div style={{ position: "fixed", inset: 0, zIndex: 300, overflowY: "auto" }}>
        <PoliticasPage onBack={() => setShowPoliticas(false)} />
      </div>
    );
  }

  const precio = PRECIOS[reading.id];
  const totalMXN = modalidad === "zoom" ? precio.mxn + ZOOM_EXTRA.mxn : precio.mxn;
  const totalUSD = modalidad === "zoom" ? precio.usd + ZOOM_EXTRA.usd : precio.usd;
  const modalidadLabel = modalidad === "zoom" ? "videollamada por zoom" : modalidad === "pdf" ? "entrega en pdf" : "audios por whatsapp";

  const waMessage = [
    \`💌 hola vale, quiero reservar una lectura.\`,
    \`📖 lectura: \${reading.nombre}\`,
    \`🎙️ modalidad: \${modalidadLabel}\`,
    \`💰 total a transferir: $\${totalMXN} MXN / $\${totalUSD} USD\`,
    \`entiendo el código de ética y la política de reembolsos.\`
  ].join("\\n");

  const copiarMensaje = () => {
    navigator.clipboard.writeText(waMessage).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  const abrirWA = () => window.open(WA_LINK, "_blank");

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 200, background: "rgba(20,12,1,0.75)", display: "flex", alignItems: "flex-end", justifyContent: "center" }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div style={{ background: P.card, borderRadius: "32px 32px 0 0", width: "100%", maxWidth: 520, maxHeight: "92vh", overflowY: "auto", padding: "0 0 40px" }}>
        <div style={{ display: "flex", justifyContent: "center", padding: "14px 0 4px" }}>
          <div style={{ width: 38, height: 4, borderRadius: 999, background: P.border }} />
        </div>
        <div style={{ padding: "10px 22px 18px", marginBottom: 16 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <p style={{ fontSize: 11, color: P.muted, fontWeight: 700, marginBottom: 3 }}>reservando</p>
              <h3 style={{ fontFamily: "'Nunito'", fontSize: 20, fontWeight: 800, color: P.brown }}>{reading.emoji} {reading.nombre}</h3>
            </div>
            <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: P.muted, fontSize: 22, lineHeight: 1, padding: "4px 8px", borderRadius: "999px" }}>×</button>
          </div>
        </div>

        <div style={{ padding: "0px 22px 0" }}>
          {step === "modalidad" && !esPDF && !esZoomOnly && (
            <div>
              <p style={{ fontSize: 14, fontWeight: 800, color: P.brown, marginBottom: 6 }}>¿cómo prefieres tu sesión?</p>
              <p style={{ fontSize: 12, color: P.muted, marginBottom: 16, lineHeight: 1.55 }}>ambas modalidades incluyen la misma lectura completa.</p>
              <div style={{ display: "grid", gap: 10, marginBottom: 24 }}>
                {[
                  { val: "audios", label: "audios por whatsapp", emoji: "🎙️", sub: "recibes notas de voz + fotos de las cartas. puedes escucharlos cuando quieras, pausar y volver las veces que necesites.", precioLabel: \`$\${precio.mxn} MXN / $\${precio.usd} USD\`, extra: null },
                  { val: "zoom", label: "videollamada por zoom", emoji: "🎥", sub: "sesión en vivo por videollamada. puedes preguntar en el momento, aclarar dudas y profundizar en tiempo real.", precioLabel: \`$\${precio.mxn + ZOOM_EXTRA.mxn} MXN / $\${precio.usd + ZOOM_EXTRA.usd} USD\`, extra: \`+$\${ZOOM_EXTRA.mxn} MXN / +$\${ZOOM_EXTRA.usd} USD por zoom\` },
                ].map(opt => (
                  <button key={opt.val} onClick={() => setModalidad(opt.val)} style={{
                    background: modalidad === opt.val ? "#edf0e0" : P.card,
                    border: "none",
                    borderRadius: 32, padding: "20px", cursor: "pointer", textAlign: "left", fontFamily: "'Nunito'", transition: "all .18s", width: "100%",
                    boxShadow: modalidad === opt.val ? \`0 0 0 2px \${P.acento} inset\` : "none"
                  }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                      <div style={{ width: 20, height: 20, borderRadius: "50%", flexShrink: 0, border: "none", background: modalidad === opt.val ? P.acento : \`\${P.acento}33\`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        {modalidad === opt.val && <div style={{ width: 8, height: 8, borderRadius: "50%", background: P.blanco }} />}
                      </div>
                      <span style={{ fontSize: 14, fontWeight: 800, color: P.brown }}>{opt.emoji} {opt.label}</span>
                    </div>
                    <p style={{ fontSize: 12, color: P.muted, lineHeight: 1.6, paddingLeft: 30, marginBottom: 8 }}>{opt.sub}</p>
                    <div style={{ paddingLeft: 30 }}>
                      <span style={{ fontSize: 14, fontWeight: 800, color: P.naranja }}>{opt.precioLabel}</span>
                      {opt.extra && <p style={{ fontSize: 11, color: P.muted, marginTop: 2 }}>{opt.extra}</p>}
                    </div>
                  </button>
                ))}
              </div>
              <button onClick={() => setStep("resumen")} disabled={!modalidad}
                style={{ background: P.naranja, color: P.blanco, border: "none", padding: "13px 24px", borderRadius: 999, fontFamily: "'Nunito'", fontSize: 15, fontWeight: 800, cursor: modalidad ? "pointer" : "not-allowed", width: "100%", opacity: modalidad ? 1 : 0.4, transition: "all .2s" }}>
                ver resumen →
              </button>
            </div>
          )}

          {step === "modalidad" && (esPDF || esZoomOnly) && (
            <div>
              <div style={{ background: "#edf0e0", borderRadius: 32, padding: "20px", marginBottom: 20, border: "none", boxShadow: \`0 0 0 2px \${P.acento} inset\` }}>
                <p style={{ fontSize: 14, fontWeight: 800, color: P.acento, marginBottom: 4 }}>{esPDF ? "📄 entrega por pdf" : "🎥 sesión por zoom"}</p>
                <p style={{ fontSize: 13, color: P.muted, lineHeight: 1.55 }}>{esPDF ? "recibes tu lectura en pdf en el plazo indicado." : "sesión en vivo por videollamada."}</p>
              </div>
              <button onClick={() => { setModalidad(esPDF ? "pdf" : "zoom"); setStep("resumen"); }}
                style={{ background: P.naranja, color: P.blanco, border: "none", padding: "13px 24px", borderRadius: 999, fontFamily: "'Nunito'", fontSize: 15, fontWeight: 800, cursor: "pointer", width: "100%" }}>
                ver resumen →
              </button>
            </div>
          )}

          {step === "resumen" && (
            <div>
              <button onClick={() => setStep("modalidad")} style={{ background: "none", border: "none", cursor: "pointer", color: P.muted, fontSize: 13, fontFamily: "'Nunito'", fontWeight: 700, marginBottom: 18, padding: 0 }}>← cambiar modalidad</button>
              <div style={{ background: P.softBg, borderRadius: 32, padding: "24px", marginBottom: 20, border: "none" }}>
                <p style={{ fontSize: 11, color: P.muted, fontWeight: 700, marginBottom: 14 }}>resumen de tu reserva</p>
                <div style={{ display: "grid", gap: 10 }}>
                  {[
                    { label: "lectura", value: \`\${reading.emoji} \${reading.nombre}\` },
                    { label: "modalidad", value: modalidadLabel },
                    { label: "duración", value: reading.tiempo },
                  ].map((row, i) => (
                    <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: 13, color: P.muted, fontWeight: 600 }}>{row.label}</span>
                      <span style={{ fontSize: 13, fontWeight: 700, color: P.brown }}>{row.value}</span>
                    </div>
                  ))}
                  {modalidad === "zoom" && (
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span style={{ fontSize: 12, color: P.muted, fontWeight: 600 }}>cargo zoom</span>
                      <span style={{ fontSize: 12, color: P.muted, fontWeight: 700 }}>+$\${ZOOM_EXTRA.mxn} MXN / +$\${ZOOM_EXTRA.usd} USD</span>
                    </div>
                  )}
                  <div style={{ height: 1, background: P.border, margin: "4px 0" }} />
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: 15, fontWeight: 800, color: P.brown }}>total a transferir</span>
                    <span style={{ fontSize: 17, fontWeight: 800, color: P.naranja }}>$\${totalMXN} MXN / $\${totalUSD} USD</span>
                  </div>
                </div>
              </div>

              <div style={{ marginBottom: 20 }}>
                <p style={{ fontSize: 12, color: P.muted, fontWeight: 700, marginBottom: 10 }}>
                  copia este mensaje y pégalo en el chat de whatsapp con vale.
                </p>
                <div style={{ background: P.warm, borderRadius: 32, padding: "20px", border: "none", marginBottom: 10 }}>
                  <p style={{ fontSize: 12, color: P.brown, lineHeight: 1.75, whiteSpace: "pre-line", fontFamily: "'Nunito'", fontWeight: 500 }}>{waMessage}</p>
                </div>
                <button onClick={copiarMensaje} style={{
                  width: "100%", background: copied ? P.acento : P.card,
                  border: "none",
                  borderRadius: 999, padding: "13px 16px", cursor: "pointer",
                  fontFamily: "'Nunito'", fontSize: 13, fontWeight: 800,
                  color: copied ? P.blanco : P.brown, transition: "all .2s",
                  display: "flex", alignItems: "center", justifyContent: "center", gap: 8
                }}>
                  {copied ? "✓ mensaje copiado" : "📋 copiar mensaje"}
                </button>
              </div>

              <div style={{ marginBottom: 20 }}>
                <label style={{ display: "flex", alignItems: "flex-start", gap: 12, cursor: "pointer" }}>
                  <div onClick={() => setAcepto(a => !a)} style={{
                    width: 22, height: 22, borderRadius: 999, flexShrink: 0, marginTop: 2,
                    border: "none",
                    background: acepto ? P.acento : \`\${P.acento}33\`,
                    display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", transition: "all .15s"
                  }}>
                    {acepto && <span style={{ color: P.blanco, fontSize: 12, fontWeight: 800, lineHeight: 1 }}>✓</span>}
                  </div>
                  <span style={{ fontSize: 13, color: P.brown, lineHeight: 1.7, fontFamily: "'Nunito'", fontWeight: 500 }}>
                    leí el código de ética, sé que no hay reembolsos, y entiendo que si no mando mis datos a tiempo la sesión se reagenda.
                  </span>
                </label>
                <button onClick={() => setShowPoliticas(true)} style={{ background: "none", border: "none", cursor: "pointer", color: P.acento, fontSize: 12, fontFamily: "'Nunito'", fontWeight: 700, textDecoration: "underline", textUnderlineOffset: 3, padding: "10px 0 0 34px", display: "block" }}>
                  no lo he leído todavía, llévame ahí →
                </button>
              </div>

              {!acepto && <p style={{ fontSize: 11, color: P.muted, textAlign: "center", marginBottom: 10, fontWeight: 600 }}>acepta los términos para continuar</p>}

              <button onClick={abrirWA} disabled={!acepto} style={{
                background: P.naranja, color: P.blanco, border: "none", padding: "14px 24px",
                borderRadius: 999, fontFamily: "'Nunito'", fontSize: 15, fontWeight: 800,
                cursor: acepto ? "pointer" : "not-allowed", width: "100%", opacity: acepto ? 1 : 0.4, transition: "all .2s",
                display: "flex", alignItems: "center", justifyContent: "center", gap: 8
              }}>
                abrir whatsapp 💌
              </button>
              <p style={{ fontSize: 11, color: P.muted, textAlign: "center", marginTop: 10, lineHeight: 1.6 }}>
                abre el chat con vale. pega el mensaje que copiaste y envíalo.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [view, setView] = useState("home");
  const [selectedReading, setSelectedReading] = useState(null);
  const [quizStep, setQuizStep] = useState("q1");
  const [quizHistory, setQuizHistory] = useState([]);
  const [quizResult, setQuizResult] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [animKey, setAnimKey] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [transitioning, setTransitioning] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const [openSection, setOpenSection] = useState(null);
  const [reservaReading, setReservaReading] = useState(null);

  const categories = Object.keys(CAT);
  const goTo = (v) => { setAnimKey(k => k + 1); setView(v); window.scrollTo(0, 0); };

  const startQuiz = () => {
    setQuizStep("q1"); setQuizHistory([]); setQuizResult(null);
    setSelectedOpt(null); setTransitioning(false);
    setAnimKey(k => k + 1); setView("quiz");
  };

  const handleQuizOption = (option, idx) => {
    setSelectedOpt(idx);
    setTimeout(() => {
      setSelectedOpt(null);
      if (option.result) {
        setTransitioning(true);
        setTimeout(() => { setTransitioning(false); setQuizResult(option.result); setAnimKey(k => k + 1); setView("quiz_result"); }, 1500);
      } else {
        setQuizHistory(h => [...h, quizStep]);
        setQuizStep(option.next);
        setSelectedOpt(null);
        setAnimKey(k => k + 1);
      }
    }, 280);
  };

  const quizBack = () => {
    setSelectedOpt(null);
    if (quizHistory.length === 0) return goTo("home");
    const prev = quizHistory[quizHistory.length - 1];
    setQuizHistory(h => h.slice(0, -1));
    setQuizStep(prev); setAnimKey(k => k + 1);
  };

  const openReading = (id) => { setSelectedReading(id); setAnimKey(k => k + 1); setView("reading_detail"); };
  const openReserva = (id) => setReservaReading(readings[id]);

  const currentNode = quizFlow[quizStep];
  const currentReading = selectedReading ? readings[selectedReading] : null;
  const resultReading = quizResult ? readings[quizResult] : null;
  const catReadings = selectedCategory ? Object.values(readings).filter(r => r.categoria === selectedCategory) : [];

  const G = \`
    @import url('https://fonts.googleapis.com/css2?family=Nunito:ital,wght@0,400;0,600;0,700;0,800;1,400;1,600&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }
    body { background: \${P.softBg}; }
    .app {
      font-family: 'Nunito', sans-serif; min-height: 100vh; color: \${P.casiNegro};
      background-color: \${P.softBg}; text-transform: lowercase;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.025'/%3E%3C/svg%3E");
    }
    .scroll { overflow-y: auto; max-height: 100vh; }
    ::-webkit-scrollbar { width: 4px; }
    ::-webkit-scrollbar-thumb { background: \${P.border}; border-radius: 999px; }
    .fade { animation: fadeUp .38s cubic-bezier(.22,1,.36,1) both; }
    @keyframes fadeUp { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }
    @keyframes glow { 0%,100%{opacity:.2} 50%{opacity:.5} }
    @keyframes pulse-soft { 0%,100%{transform:scale(1)} 50%{transform:scale(1.07)} }

    .btn-cta { background: \${P.naranja}; color: \${P.blanco}; border: none; padding: 13px 24px; border-radius: 999px; font-family: 'Nunito'; font-size: 15px; font-weight: 800; cursor: pointer; transition: all .22s; display: inline-flex; align-items: center; justify-content: center; gap: 8px; }
    .btn-cta:hover { background: #a8551e; transform: translateY(-2px); box-shadow: 0 8px 22px rgba(196,100,40,.28); }
    .btn-cta:active { transform: scale(.97); }

    .btn-green { background: \${P.acento}; color: \${P.blanco}; border: none; padding: 13px 24px; border-radius: 999px; font-family: 'Nunito'; font-size: 15px; font-weight: 800; cursor: pointer; transition: all .22s; display: inline-flex; align-items: center; justify-content: center; gap: 8px; }
    .btn-green:hover { background: \${P.greenDark}; transform: translateY(-2px); }
    .btn-green:active { transform: scale(.97); }

    .btn-ghost { background: \${P.card}; color: \${P.casiNegro}; border: none; padding: 11px 18px; border-radius: 999px; font-family: 'Nunito'; font-size: 14px; font-weight: 700; cursor: pointer; transition: all .2s; display: inline-flex; align-items: center; justify-content: center; gap: 6px; }
    .btn-ghost:hover { background: \${P.warm}; color: \${P.acento}; }

    .chip { display: inline-flex; align-items: center; gap: 7px; padding: 8px 14px; border-radius: 999px; font-size: 12px; font-family: 'Nunito'; font-weight: 700; cursor: pointer; transition: all .2s; background: \${P.card}; color: \${P.casiNegro}; border: none; }
    .chip:hover { transform: translateY(-2px); box-shadow: 0 4px 12px rgba(0,0,0,.08); }

    .card { background: \${P.card}; border-radius: 32px; padding: 0; transition: all .22s; cursor: pointer; text-align: left; width: 100%; display: block; overflow: hidden; border: none; }
    .card:hover { box-shadow: 0 6px 22px rgba(104,103,53,.15); transform: translateY(-2px); }

    .tag-badge { display: inline-block; font-size: 10px; padding: 3px 10px; border-radius: 999px; font-weight: 800; border: none; }
    .tag-pop { background: \${P.naranja}; color: \${P.blanco}; }
    .tag-new { background: \${P.acento}; color: \${P.blanco}; }

    .mod-badge { display: inline-flex; align-items: center; gap: 4px; font-size: 11px; padding: 3px 9px; border-radius: 999px; font-weight: 700; border: none; }

    .check-row { display: flex; align-items: flex-start; gap: 10px; padding: 11px 14px; border-radius: 999px; font-size: 14px; line-height: 1.65; font-weight: 600; border: none; }

    .quiz-opt { background: \${P.card}; border: none; border-radius: 999px; padding: 14px 20px; cursor: pointer; text-align: left; font-size: 15px; line-height: 1.5; color: \${P.casiNegro}; font-family: 'Nunito'; font-weight: 600; transition: all .18s; width: 100%; display: flex; align-items: center; gap: 10px; }
    .quiz-opt:hover { background: #eef1e4; transform: translateX(4px); }
    .quiz-opt.selected { background: #faeedd; transform: translateX(4px); }

    .similar-row { display: flex; flex-direction: column; gap: 3px; padding: 16px; border-radius: 32px; background: \${P.warm}; cursor: pointer; transition: all .2s; width: 100%; text-align: left; font-family: 'Nunito'; border: none; }
    .similar-row:hover { background: #e0dbc8; transform: translateX(3px); }

    .accordion-btn { display: flex; align-items: center; justify-content: space-between; width: 100%; background: none; border: none; cursor: pointer; font-family: 'Nunito'; font-size: 14px; font-weight: 700; color: \${P.casiNegro}; padding: 16px 20px; border-radius: 999px; transition: opacity .2s; text-align: left; margin-bottom: 8px;}
    .accordion-btn:hover { opacity: 0.75; }

    .transition-screen { position: fixed; inset: 0; z-index: 100; display: flex; flex-direction: column; align-items: center; justify-content: center; background: \${P.greenDark}; animation: fadeUp .3s ease both; }

    .how-step { display: flex; align-items: flex-start; gap: 13px; padding: 20px; border-radius: 32px; background: \${P.card}; border: none; margin-bottom: 12px;}

    .card-body { padding: 18px 22px 20px; }
    .card-dolor { font-size: 13px; color: \${P.muted}; line-height: 1.65; margin-bottom: 10px; font-weight: 400; }
    .card-meta { display: flex; align-items: center; gap: 7px; flex-wrap: wrap; }
  \`;

  const Topbar = ({ onBack, backLabel = "← inicio", center = null, right = null }) => (
    <div style={{ padding: "15px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", background: P.softBg, marginBottom: 16, position: "sticky", top: 0, zIndex: 20 }}>
      <button onClick={onBack} style={{ background: "none", border: "none", cursor: "pointer", color: P.muted, fontSize: 14, fontFamily: "'Nunito'", fontWeight: 700 }}>{backLabel}</button>
      {center && <p style={{ fontSize: 12, color: P.muted, fontFamily: "'Nunito'", fontWeight: 700 }}>{center}</p>}
      {right || <div style={{ width: 60 }} />}
    </div>
  );

  const ReadingCard = ({ r, onClick }) => {
    const c = CAT[r.categoria];
    const mod = MODALIDAD[r.id];
    const mc = mod ? MOD_COLORS[mod.tipo] : null;
    return (
      <button className="card" onClick={onClick}>
        <div className="card-body">
          <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 7, flexWrap: "wrap" }}>
            <span style={{ fontSize: 18, lineHeight: 1 }}>{r.emoji}</span>
            <span style={{ fontFamily: "'Nunito'", fontSize: 15, fontWeight: 800, color: P.casiNegro }}>{r.nombre}</span>
            {r.tag === "más pedida" && <span className="tag-badge tag-pop">{r.tag}</span>}
            {r.tag === "nuevo" && <span className="tag-badge tag-new">{r.tag}</span>}
          </div>
          <p className="card-dolor">{r.dolor}</p>
          <div className="card-meta">
            {mod && mc && <span className="mod-badge" style={{ background: mc.bg, color: mc.color }}>{mod.tipo === "pdf" ? "📄" : "🎙️"} {mod.label}</span>}
            <span style={{ fontSize: 12, color: P.muted, fontWeight: 600 }}>⏱ {r.tiempo}</span>
            <span style={{ fontSize: 13, fontWeight: 800, color: P.naranja, marginLeft: "auto" }}>{r.precio}</span>
          </div>
        </div>
      </button>
    );
  };

  const SimilarRow = ({ s, onClick }) => {
    const r = readings[s.id];
    if (!r) return null;
    return (
      <button className="similar-row" onClick={onClick}>
        <span style={{ fontSize: 11, color: P.muted, fontWeight: 600 }}>{s.frase}</span>
        <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
          <span style={{ fontSize: 18 }}>{r.emoji}</span>
          <span style={{ fontFamily: "'Nunito'", fontSize: 15, fontWeight: 800, color: P.casiNegro }}>{r.nombre}</span>
          <span style={{ marginLeft: "auto", color: P.acento, fontSize: 14, fontWeight: 700 }}>→</span>
        </div>
      </button>
    );
  };

  const ComoFunciona = () => (
    <div style={{ display: "grid", gap: 10 }}>
      {COMO_FUNCIONA.map(s => (
        <div key={s.n} className="how-step">
          <div style={{ width: 30, height: 30, borderRadius: "50%", background: "#edf0e0", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <span style={{ fontSize: 12, fontWeight: 800, color: P.acento }}>{s.n}</span>
          </div>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: 14, fontWeight: 800, color: P.casiNegro, marginBottom: s.bullets ? 8 : 3 }}>{s.emoji} {s.titulo}</p>
            {s.desc && <p style={{ fontSize: 13, color: P.muted, lineHeight: 1.65 }}>{s.desc}</p>}
            {s.bullets && (
              <ul style={{ paddingLeft: 16, display: "grid", gap: 5 }}>
                {s.bullets.map((b, i) => (
                  <li key={i} style={{ fontSize: 13, color: P.muted, lineHeight: 1.6, paddingLeft: 4 }}>{b}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ))}
    </div>
  );

  const FaqSection = ({ inPage = false }) => (
    <div style={{ display: "grid", gap: 6 }}>
      {FAQ.map((item, i) => {
        const key = inPage ? \`p\${i}\` : i;
        return (
          <div key={i} style={{ background: P.card, borderRadius: 32, border: "none", overflow: "hidden" }}>
            <button className="accordion-btn" onClick={() => setOpenFaq(openFaq === key ? null : key)}>
              <span>{item.q}</span>
              <span style={{ fontSize: 16, color: P.muted, flexShrink: 0, marginLeft: 8 }}>{openFaq === key ? "−" : "+"}</span>
            </button>
            {openFaq === key && (
              <div style={{ padding: "0 20px 18px" }}>
                <ul style={{ paddingLeft: 16, display: "grid", gap: 5 }}>
                  {item.bullets.map((b, j) => (
                    <li key={j} style={{ fontSize: 13, color: P.muted, lineHeight: 1.65, paddingLeft: 4 }}>{b}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );

  const EticaBanner = () => (
    <div style={{ background: P.greenDark, borderRadius: 32, padding: "24px", border: "none" }}>
      <p style={{ fontSize: 11, color: \`\${P.greenLight}90\`, fontWeight: 700, marginBottom: 12, display: "flex", alignItems: "center", gap: 5 }}>
        <SpiralSVG size={12} color={P.greenLight} opacity={0.6} /> código de ética
      </p>
      <div style={{ display: "grid", gap: 10 }}>
        {ETICA.map((e, i) => (
          <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: 13, color: \`\${P.blanco}bb\`, lineHeight: 1.65 }}>
            <span style={{ color: P.acento, fontWeight: 800, flexShrink: 0, marginTop: 2 }}>✓</span>
            <span>{e}</span>
          </div>
        ))}
      </div>
    </div>
  );

  const PoliticasSection = () => (
    <div style={{ display: "grid", gap: 6 }}>
      {POLITICAS.map((p, i) => (
        <div key={i} style={{ background: P.card, borderRadius: 32, border: "none", overflow: "hidden" }}>
          <button className="accordion-btn" onClick={() => setOpenSection(openSection === \`pol\${i}\` ? null : \`pol\${i}\`)}>
            <span>{p.titulo}</span>
            <span style={{ fontSize: 16, color: P.muted, flexShrink: 0, marginLeft: 8 }}>{openSection === \`pol\${i}\` ? "−" : "+"}</span>
          </button>
          {openSection === \`pol\${i}\` && <div style={{ padding: "0 20px 18px", fontSize: 13, color: P.muted, lineHeight: 1.65 }}>{p.desc}</div>}
        </div>
      ))}
    </div>
  );

  const [showEticaPage, setShowEticaPage] = useState(false);
  const EticaLink = () => (
    <button onClick={() => setShowEticaPage(true)} style={{ background: P.card, border: "none", borderRadius: 999, padding: "16px 20px", cursor: "pointer", fontFamily: "'Nunito'", fontSize: 13, fontWeight: 700, color: P.acento, display: "flex", alignItems: "center", gap: 8, width: "100%", transition: "all .2s" }}
      onMouseOver={e => e.currentTarget.style.background = \`\${P.card}dd\`}
      onMouseOut={e => e.currentTarget.style.background = P.card}>
      <SpiralSVG size={14} color={P.acento} opacity={0.8} />
      leer código de ética y políticas
      <span style={{ marginLeft: "auto", opacity: 0.5 }}>→</span>
    </button>
  );

  if (showEticaPage) {
    return (
      <div style={{ fontFamily: "'Nunito', sans-serif" }}>
        <style>{G}</style>
        <PoliticasPage onBack={() => setShowEticaPage(false)} />
      </div>
    );
  }

  if (transitioning) return (
    <div className="app"><style>{G}</style>
      <div className="transition-screen">
        <div style={{ animation: "pulse-soft 1.2s ease-in-out infinite" }}><SpiralSVG size={58} color={P.greenLight} opacity={0.9} /></div>
        <p style={{ color: P.blanco, fontFamily: "'Nunito'", fontSize: 16, fontWeight: 700, marginTop: 16, opacity: 0.8 }}>leyendo tu energía…</p>
        <div style={{ display: "flex", gap: 9, marginTop: 12 }}>
          <Star4SVG size={11} color={P.greenLight} opacity={0.5} />
          <Star4SVG size={8} color={P.orangeLight} opacity={0.4} style={{ marginTop: 2 }} />
          <Star4SVG size={11} color={P.greenLight} opacity={0.5} />
        </div>
      </div>
    </div>
  );

  if (view === "home") return (
    <div className="app scroll" key={animKey}>
      <style>{G}</style>
      {reservaReading && <ReservaModal reading={reservaReading} onClose={() => setReservaReading(null)} />}
      <div style={{ background: P.greenDark, padding: "48px 22px 44px", position: "relative", overflow: "hidden", borderBottomLeftRadius: 32, borderBottomRightRadius: 32 }}>
        <div style={{ position: "absolute", top: 15, right: 18 }}><Star4SVG size={24} color={P.greenLight} opacity={0.18} /></div>
        <div style={{ position: "absolute", top: 48, right: 52 }}><PlusSVG size={10} color={P.blanco} opacity={0.14} /></div>
        <div style={{ position: "absolute", bottom: 30, right: 24 }}><SpiralSVG size={32} color={P.greenLight} opacity={0.16} /></div>
        <div style={{ position: "absolute", bottom: 14, left: 14 }}><PlusSVG size={11} color={P.blanco} opacity={0.13} /></div>
        <div style={{ position: "absolute", bottom: 52, left: 42 }}><SpiralSVG size={20} color={P.orangeLight} opacity={0.18} /></div>

        <div className="fade">
          <div style={{ display: "inline-flex", alignItems: "center", gap: 7, background: \`\${P.acento}25\`, borderRadius: 999, padding: "5px 13px", marginBottom: 16 }}>
            <Star4SVG size={10} color={P.greenLight} opacity={0.8} />
            <span style={{ color: P.greenLight, fontSize: 11, fontWeight: 700 }}>@valedevenus · lecturas evolutivas</span>
          </div>
          <h1 style={{ fontFamily: "'Nunito'", fontSize: "clamp(27px,8vw,48px)", fontWeight: 800, color: P.blanco, lineHeight: 1.15, marginBottom: 11 }}>
            encuentra la lectura<br />
            <span style={{ color: "#c8e8a0", fontStyle: "italic" }}>que necesitas ahora</span>{" "}
            <SpiralSVG size={16} color="#c8e8a0" opacity={0.7} style={{ verticalAlign: "middle" }} />
          </h1>
          <p style={{ color: \`\${P.blanco}70\`, fontSize: 14, maxWidth: 320, lineHeight: 1.65, marginBottom: 32, fontWeight: 600 }}>
            lecturas largas, detalladas y sin ambigüedades.
          </p>
          <div style={{ background: \`\${P.blanco}0c\`, border: "none", borderRadius: 32, padding: "24px", maxWidth: 380, marginBottom: 13 }}>
            <p style={{ color: P.blanco, fontFamily: "'Nunito'", fontSize: 16, fontWeight: 800, lineHeight: 1.3, marginBottom: 4 }}>
              ¿no sabes por cuál empezar?
              <SpiralSVG size={15} color="#c8e8a0" opacity={0.7} style={{ marginLeft: 5, verticalAlign: "middle" }} />
            </p>
            <p style={{ color: \`\${P.blanco}55\`, fontSize: 12, fontWeight: 600, marginBottom: 14 }}>el quiz te encuentra tu lectura en menos de 2 minutos.</p>
            <button className="btn-cta" onClick={startQuiz} style={{ width: "100%", fontSize: 14, padding: "14px" }}>
              <SpiralSVG size={13} color={P.blanco} opacity={0.9} /> descubrir mi lectura ideal
            </button>
          </div>
          <button onClick={() => goTo("catalog")} style={{ background: "none", border: "none", cursor: "pointer", color: \`\${P.blanco}55\`, fontSize: 13, fontFamily: "'Nunito'", fontWeight: 700 }}>
            ver catálogo completo ↓
          </button>
        </div>
      </div>

      <div style={{ padding: "20px 22px 16px", marginBottom: 16 }}>
        <p style={{ fontSize: 12, color: P.muted, marginBottom: 12, fontWeight: 700, display: "flex", alignItems: "center", gap: 5 }}>
          <SpiralSVG size={13} color={P.acento} opacity={0.7} /> explorar por tema
        </p>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {categories.map(cat => {
            const c = CAT[cat];
            const count = Object.values(readings).filter(r => r.categoria === cat).length;
            return (
              <button key={cat} className="chip" style={{}}
                onClick={() => { setSelectedCategory(cat); goTo("category"); }}>
                <span>{c.icon}</span><span>{c.label}</span>
                <span style={{ background: \`\${c.border}22\`, color: c.border, fontSize: 10, fontWeight: 800, padding: "1px 6px", borderRadius: 999 }}>{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <Divider />

      <div style={{ padding: "20px 22px 36px" }}>
        <h2 style={{ fontFamily: "'Nunito'", fontSize: 19, fontWeight: 800, color: P.casiNegro, marginBottom: 22, display: "flex", alignItems: "center", gap: 6 }}>
          todas las lecturas <SpiralSVG size={15} color={P.acento} opacity={0.6} />
        </h2>
        {categories.map(cat => {
          const c = CAT[cat];
          const catR = Object.values(readings).filter(r => r.categoria === cat);
          return (
            <div key={cat} style={{ marginBottom: 36 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 12 }}>
                <span style={{ fontSize: 15 }}>{c.icon}</span>
                <span style={{ fontSize: 13, color: P.casiNegro, fontWeight: 800 }}>{cat}</span>
              </div>
              <div style={{ display: "grid", gap: 10 }}>
                {catR.map(r => <ReadingCard key={r.id} r={r} onClick={() => openReading(r.id)} />)}
              </div>
            </div>
          );
        })}
      </div>

      <Divider />

      <div style={{ padding: "22px 22px 24px", marginBottom: 16 }}>
        <p style={{ fontSize: 12, color: P.muted, marginBottom: 14, fontWeight: 700, display: "flex", alignItems: "center", gap: 5 }}>
          <SpiralSVG size={13} color={P.acento} opacity={0.7} /> cómo trabajo
        </p>
        <EticaBanner />
      </div>

      <div style={{ padding: "22px 22px 24px", marginBottom: 16 }}>
        <p style={{ fontSize: 12, color: P.muted, marginBottom: 14, fontWeight: 700, display: "flex", alignItems: "center", gap: 5 }}>
          <Star4SVG size={9} color={P.acento} opacity={0.8} /> políticas y condiciones
        </p>
        <PoliticasSection />
      </div>

      <div style={{ padding: "22px 22px 28px", marginBottom: 16 }}>
        <p style={{ fontSize: 12, color: P.muted, marginBottom: 14, fontWeight: 700, display: "flex", alignItems: "center", gap: 5 }}>
          <Star4SVG size={9} color={P.acento} opacity={0.8} /> preguntas frecuentes
        </p>
        <FaqSection />
      </div>

      <div style={{ padding: "16px 22px", display: "flex", justifyContent: "center", alignItems: "center" }}>
        <p style={{ fontSize: 12, color: P.muted, fontWeight: 700, display: "flex", alignItems: "center", gap: 5 }}>
          @valedevenus <Star4SVG size={8} color={P.acento} opacity={0.7} />
        </p>
      </div>
    </div>
  );

  if (view === "catalog") return (
    <div className="app scroll" key={animKey}>
      <style>{G}</style>
      {reservaReading && <ReservaModal reading={reservaReading} onClose={() => setReservaReading(null)} />}
      <Topbar onBack={() => goTo("home")} center="catálogo completo"
        right={<button className="btn-green" onClick={startQuiz} style={{ padding: "8px 14px", fontSize: 12 }}>quiz ✦</button>} />
      <div style={{ padding: "26px 22px 52px" }} className="fade">
        <h2 style={{ fontFamily: "'Nunito'", fontSize: "clamp(21px,6vw,34px)", fontWeight: 800, marginBottom: 6, color: P.casiNegro }}>
          catálogo completo <SpiralSVG size={17} color={P.acento} opacity={0.6} style={{ verticalAlign: "middle" }} />
        </h2>
        <p style={{ color: P.muted, fontSize: 14, marginBottom: 28, lineHeight: 1.55 }}>organizadas por lo que estás viviendo.</p>
        {categories.map(cat => {
          const c = CAT[cat];
          const catR = Object.values(readings).filter(r => r.categoria === cat);
          return (
            <div key={cat} style={{ marginBottom: 40 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 14 }}>
                <span style={{ fontSize: 17 }}>{c.icon}</span>
                <h3 style={{ fontFamily: "'Nunito'", fontSize: 15, fontWeight: 800, color: P.casiNegro }}>{cat}</h3>
              </div>
              <div style={{ display: "grid", gap: 10 }}>
                {catR.map(r => <ReadingCard key={r.id} r={r} onClick={() => openReading(r.id)} />)}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  if (view === "category" && selectedCategory) {
    const c = CAT[selectedCategory];
    return (
      <div className="app scroll" key={animKey}>
        <style>{G}</style>
        {reservaReading && <ReservaModal reading={reservaReading} onClose={() => setReservaReading(null)} />}
        <div style={{ background: c.bg, padding: "40px 22px 36px", position: "relative", overflow: "hidden", borderBottomLeftRadius: 32, borderBottomRightRadius: 32 }}>
          <button onClick={() => goTo("home")} style={{ background: "none", border: "none", cursor: "pointer", color: \`\${c.accent}65\`, fontSize: 14, fontFamily: "'Nunito'", fontWeight: 700, marginBottom: 18, display: "block" }}>← inicio</button>
          <div style={{ position: "absolute", right: 16, top: 16, opacity: .09 }}><SpiralSVG size={75} color={c.accent} opacity={1} /></div>
          <p style={{ color: \`\${c.accent}55\`, fontSize: 11, marginBottom: 6, fontWeight: 700 }}>categoría</p>
          <h2 style={{ fontFamily: "'Nunito'", fontSize: "clamp(22px,7vw,40px)", fontWeight: 800, color: c.accent, lineHeight: 1.1 }}>{selectedCategory} {c.icon}</h2>
        </div>
        <div style={{ padding: "20px 22px 48px" }} className="fade">
          <div style={{ display: "grid", gap: 10 }}>
            {catReadings.map(r => <ReadingCard key={r.id} r={r} onClick={() => openReading(r.id)} />)}
          </div>
        </div>
      </div>
    );
  }

  if (view === "reading_detail" && currentReading) {
    const c = CAT[currentReading.categoria];
    const related = getRelated(currentReading.id);
    const mod = MODALIDAD[currentReading.id];
    const mc = mod ? MOD_COLORS[mod.tipo] : null;
    return (
      <div className="app scroll" key={animKey}>
        <style>{G}</style>
        {reservaReading && <ReservaModal reading={reservaReading} onClose={() => setReservaReading(null)} />}
        <div style={{ background: c.bg, padding: "40px 22px 44px", position: "relative", overflow: "hidden", borderBottomLeftRadius: 32, borderBottomRightRadius: 32 }}>
          <button onClick={() => goTo("catalog")} style={{ background: "none", border: "none", cursor: "pointer", color: \`\${c.accent}60\`, fontSize: 14, fontFamily: "'Nunito'", fontWeight: 700, marginBottom: 18, display: "block" }}>← catálogo</button>
          <div style={{ position: "absolute", right: -4, bottom: -4, opacity: .07 }}><SpiralSVG size={100} color={c.accent} opacity={1} /></div>
          <div style={{ position: "absolute", right: 24, top: 20 }}><Star4SVG size={14} color={c.accent} opacity={0.15} /></div>
          <p style={{ color: \`\${c.accent}55\`, fontSize: 11, marginBottom: 6, fontWeight: 700 }}>{currentReading.categoria}</p>
          <h1 style={{ fontFamily: "'Nunito'", fontSize: "clamp(22px,7vw,42px)", fontWeight: 800, color: c.accent, lineHeight: 1.1, marginBottom: 12 }}>
            {currentReading.emoji} {currentReading.nombre}
          </h1>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 18 }}>
            {currentReading.tag === "más pedida" && <span className="tag-badge tag-pop">{currentReading.tag}</span>}
            {currentReading.tag === "nuevo" && <span className="tag-badge tag-new">{currentReading.tag}</span>}
            {mod && mc && <span className="mod-badge" style={{ background: \`\${mc.bg}28\`, color: c.accent, border: "none" }}>{mod.label}</span>}
          </div>
          <div style={{ display: "flex", gap: 28, flexWrap: "wrap" }}>
            <div>
              <p style={{ color: \`\${c.accent}48\`, fontSize: 10, marginBottom: 3, fontWeight: 700 }}>duración</p>
              <p style={{ color: c.accent, fontSize: 14, fontWeight: 600 }}>{currentReading.tiempo}</p>
            </div>
            <div>
              <p style={{ color: \`\${c.accent}48\`, fontSize: 10, marginBottom: 3, fontWeight: 700 }}>inversión</p>
              <p style={{ color: c.accent, fontSize: 15, fontWeight: 800 }}>{currentReading.precio}</p>
            </div>
          </div>
        </div>

        <div style={{ padding: "28px 22px 0" }} className="fade">
          <div style={{ marginBottom: 26, paddingBottom: 26, marginBottom: 26 }}>
            <p style={{ fontSize: 11, color: P.muted, marginBottom: 10, fontWeight: 800, display: "flex", alignItems: "center", gap: 5 }}>
              <Star4SVG size={9} color={P.acento} opacity={0.8} /> para quien está viviendo esto
            </p>
            <p style={{ fontFamily: "'Nunito'", fontSize: "clamp(14px,4vw,17px)", lineHeight: 1.75, fontWeight: 600, color: P.casiNegro }}>{currentReading.dolor}</p>
          </div>

          <div style={{ marginBottom: 26, paddingBottom: 26, marginBottom: 26 }}>
            <p style={{ fontSize: 11, color: P.muted, marginBottom: 12, fontWeight: 800, display: "flex", alignItems: "center", gap: 5 }}>
              <SpiralSVG size={12} color={P.acento} opacity={0.8} /> esta lectura es para ti si…
            </p>
            <div style={{ display: "grid", gap: 8 }}>
              {currentReading.sabras.map((s, i) => (
                <div key={i} className="check-row" style={{ background: c.soft }}>
                  <span style={{ color: c.border, fontSize: 13, marginTop: 1, flexShrink: 0 }}>✓</span>
                  <span style={{ fontSize: 13, color: P.casiNegro }}>{s}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: 26, paddingBottom: 26, marginBottom: 26 }}>
            <p style={{ fontSize: 11, color: P.muted, marginBottom: 10, fontWeight: 800, display: "flex", alignItems: "center", gap: 5 }}>
              <Star4SVG size={9} color={P.acento} opacity={0.8} /> qué revela y desbloquea
            </p>
            <p style={{ fontSize: 14, lineHeight: 1.8, color: P.casiNegro, fontWeight: 400 }}>{currentReading.revela}</p>
          </div>

          <div style={{ marginBottom: 26, background: c.bg, borderRadius: 32, padding: "24px 20px", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", right: 8, bottom: 4, opacity: .08 }}><SpiralSVG size={48} color={c.accent} opacity={1} /></div>
            <p style={{ fontSize: 11, color: \`\${c.accent}55\`, marginBottom: 10, fontWeight: 800 }}>lo que va a mover en ti</p>
            <p style={{ fontFamily: "'Nunito'", fontSize: "clamp(13px,4vw,16px)", color: c.accent, lineHeight: 1.75, fontWeight: 600, fontStyle: "italic" }}>"{currentReading.transformacion}"</p>
          </div>

          <div style={{ display: "grid", gap: 10, marginBottom: 28 }}>
            <button className="btn-cta" style={{ width: "100%", fontSize: 14, padding: "14px" }} onClick={() => openReserva(currentReading.id)}>
              reservar {currentReading.nombre} 💌
            </button>
            <div style={{ display: "flex", gap: 8 }}>
              <button className="btn-ghost" onClick={startQuiz} style={{ flex: 1, fontSize: 13 }}>volver al quiz</button>
              <button className="btn-ghost" onClick={() => goTo("catalog")} style={{ flex: 1, fontSize: 13 }}>catálogo</button>
            </div>
          </div>

          <Divider />

          <div style={{ padding: "22px 0 0" }}>
            <EticaLink />
          </div>

          {related.length > 0 && (
            <div style={{ padding: "22px 0 26px" }}>
              <p style={{ fontSize: 11, color: P.muted, marginBottom: 12, fontWeight: 800, display: "flex", alignItems: "center", gap: 5 }}>
                <SpiralSVG size={12} color={P.acento} opacity={0.8} /> también podrías explorar
              </p>
              <div style={{ display: "grid", gap: 8 }}>
                {related.map((s, i) => <SimilarRow key={i} s={s} onClick={() => openReading(s.id)} />)}
              </div>
            </div>
          )}

          <Divider />

          <div style={{ padding: "22px 0 26px" }}>
            <div style={{ background: P.card, borderRadius: 32, overflow: "hidden" }}>
              <button className="accordion-btn" onClick={() => setOpenSection(openSection === "como" ? null : "como")}>
                <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
                  <Star4SVG size={9} color={P.acento} opacity={0.8} /> ¿cómo funciona la sesión?
                </span>
                <span style={{ fontSize: 16, color: P.muted, flexShrink: 0, marginLeft: 8 }}>{openSection === "como" ? "−" : "+"}</span>
              </button>
              {openSection === "como" && (
                <div style={{ padding: "0 20px 20px" }}>
                  <ComoFunciona />
                </div>
              )}
            </div>
          </div>

          <Divider />

          <div style={{ padding: "22px 0 40px" }}>
            <p style={{ fontSize: 11, color: P.muted, marginBottom: 14, fontWeight: 800, display: "flex", alignItems: "center", gap: 5 }}>
              <Star4SVG size={9} color={P.acento} opacity={0.8} /> preguntas frecuentes
            </p>
            <FaqSection inPage={true} />
          </div>
        </div>
      </div>
    );
  }

  if (view === "quiz") {
    const progress = quizHistory.length;
    const total = 3;
    return (
      <div className="app" key={\`\${animKey}_\${quizStep}\`} style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        <style>{G}</style>
        <div style={{ padding: "14px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
          <button onClick={quizBack} style={{ background: "none", border: "none", cursor: "pointer", color: P.muted, fontSize: 14, fontFamily: "'Nunito'", fontWeight: 700 }}>
            {quizHistory.length === 0 ? "← inicio" : "← anterior"}
          </button>
          <p style={{ fontSize: 12, color: P.muted, fontWeight: 700, display: "flex", alignItems: "center", gap: 4 }}>
            encuentra tu lectura <Star4SVG size={9} color={P.acento} opacity={0.7} />
          </p>
          <div style={{ display: "flex", gap: 5 }}>
            {Array.from({ length: total }).map((_, i) => (
              <div key={i} style={{ width: 20, height: 4, borderRadius: 999, background: i < progress ? P.naranja : P.border, transition: "background .3s" }} />
            ))}
          </div>
        </div>

        <div className="fade" style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "32px 22px" }}>
          <div style={{ maxWidth: 500, width: "100%" }}>
            <div style={{ width: 38, height: 38, borderRadius: "50%", background: "#edf0e0", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
              <SpiralSVG size={20} color={P.acento} opacity={0.9} />
            </div>
            <h2 style={{ fontFamily: "'Nunito'", fontSize: "clamp(20px,5vw,30px)", fontWeight: 800, lineHeight: 1.25, marginBottom: 8, color: P.casiNegro }}>
              {currentNode.pregunta}
            </h2>
            {currentNode.sub && (
              <p style={{ color: P.muted, fontSize: 13, marginBottom: 22, lineHeight: 1.65, fontWeight: 600 }}>{currentNode.sub}</p>
            )}
            <div style={{ display: "grid", gap: 10 }}>
              {currentNode.opciones.map((op, i) => (
                <button
                  key={i}
                  className={selectedOpt === i ? "quiz-opt selected" : "quiz-opt"}
                  onClick={() => handleQuizOption(op, i)}
                >
                  <SpiralSVG size={12} color={P.acento} opacity={0.55} style={{ flexShrink: 0 }} />
                  <span>{op.texto}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {currentNode.isFirst && (
          <div style={{ padding: "12px 22px", textAlign: "center" }}>
            <p style={{ fontSize: 11, color: P.border, fontWeight: 600 }}>no hay respuestas correctas ✦ solo las que resuenan contigo ahora</p>
          </div>
        )}
      </div>
    );
  }

  if (view === "quiz_result" && resultReading) {
    const c = CAT[resultReading.categoria];
    const related = getRelated(resultReading.id);
    return (
      <div className="app scroll" key={animKey}>
        <style>{G}</style>
        {reservaReading && <ReservaModal reading={reservaReading} onClose={() => setReservaReading(null)} />}

        <div style={{ background: c.bg, padding: "48px 22px 40px", position: "relative", overflow: "hidden", textAlign: "center", borderBottomLeftRadius: 32, borderBottomRightRadius: 32 }}>
          <div style={{ position: "absolute", inset: 0, background: \`radial-gradient(circle at 50% 40%, \${c.pill}1e 0%, transparent 65%)\`, animation: "glow 4s ease-in-out infinite" }} />
          <div style={{ position: "absolute", top: 13, right: 17 }}><Star4SVG size={20} color={c.accent} opacity={0.14} /></div>
          <div style={{ position: "absolute", bottom: 16, left: 18, opacity: .1 }}><SpiralSVG size={40} color={c.accent} opacity={1} /></div>
          <div className="fade" style={{ position: "relative" }}>
            <p style={{ color: \`\${c.accent}80\`, fontSize: 12, fontWeight: 700, marginBottom: 8, letterSpacing: "0.05em" }}>tu lectura ideal es…</p>
            <div style={{ fontSize: 48, marginBottom: 10 }}>{resultReading.emoji}</div>
            <h1 style={{ fontFamily: "'Nunito'", fontSize: "clamp(22px,7vw,46px)", fontWeight: 800, color: c.accent, lineHeight: 1.1, marginBottom: 16 }}>{resultReading.nombre}</h1>
            <div style={{ display: "flex", gap: 24, justifyContent: "center", flexWrap: "wrap" }}>
              <div><p style={{ color: \`\${c.accent}45\`, fontSize: 10, marginBottom: 3, fontWeight: 700 }}>duración</p><p style={{ color: c.accent, fontSize: 13, fontWeight: 600 }}>{resultReading.tiempo}</p></div>
              <div><p style={{ color: \`\${c.accent}45\`, fontSize: 10, marginBottom: 3, fontWeight: 700 }}>inversión</p><p style={{ color: c.accent, fontSize: 15, fontWeight: 800 }}>{resultReading.precio}</p></div>
            </div>
          </div>
        </div>

        <div style={{ padding: "28px 22px 0" }} className="fade">
          <div style={{ marginBottom: 26, paddingBottom: 26, marginBottom: 26 }}>
            <p style={{ fontSize: 11, color: P.muted, marginBottom: 10, fontWeight: 800, display: "flex", alignItems: "center", gap: 5 }}>
              <Star4SVG size={9} color={P.acento} opacity={0.8} /> por qué esta lectura es para ti ahora
            </p>
            <p style={{ fontFamily: "'Nunito'", fontSize: "clamp(14px,4vw,17px)", lineHeight: 1.75, fontWeight: 600, color: P.casiNegro }}>{resultReading.dolor}</p>
          </div>

          <div style={{ marginBottom: 26, paddingBottom: 26, marginBottom: 26 }}>
            <p style={{ fontSize: 11, color: P.muted, marginBottom: 12, fontWeight: 800, display: "flex", alignItems: "center", gap: 5 }}>
              <SpiralSVG size={12} color={P.acento} opacity={0.8} /> la reconocerás como tuya porque…
            </p>
            <div style={{ display: "grid", gap: 8 }}>
              {resultReading.sabras.map((s, i) => (
                <div key={i} className="check-row" style={{ background: c.soft }}>
                  <span style={{ color: c.border, fontSize: 13, marginTop: 1, flexShrink: 0 }}>✓</span>
                  <span style={{ fontSize: 13, fontWeight: 600 }}>{s}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: 26, background: c.bg, borderRadius: 32, padding: "24px 20px", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", right: 8, bottom: 4, opacity: .08 }}><SpiralSVG size={48} color={c.accent} opacity={1} /></div>
            <p style={{ fontSize: 11, color: \`\${c.accent}52\`, marginBottom: 10, fontWeight: 800 }}>lo que va a mover en ti</p>
            <p style={{ fontFamily: "'Nunito'", fontSize: "clamp(13px,4vw,16px)", color: c.accent, lineHeight: 1.75, fontWeight: 600, fontStyle: "italic" }}>"{resultReading.transformacion}"</p>
          </div>

          <div style={{ display: "grid", gap: 10, marginBottom: 28 }}>
            <button className="btn-cta" style={{ width: "100%", fontSize: 14, padding: "14px" }} onClick={() => openReserva(resultReading.id)}>
              reservar {resultReading.nombre} 💌
            </button>
            <div style={{ display: "flex", gap: 8 }}>
              <button className="btn-ghost" onClick={() => openReading(resultReading.id)} style={{ flex: 1, fontSize: 13 }}>ver detalle</button>
              <button className="btn-ghost" onClick={startQuiz} style={{ flex: 1, fontSize: 13 }}>repetir quiz</button>
            </div>
          </div>

          <Divider />

          {related.length > 0 && (
            <div style={{ padding: "22px 0 26px" }}>
              <p style={{ fontSize: 11, color: P.muted, marginBottom: 12, fontWeight: 800, display: "flex", alignItems: "center", gap: 5 }}>
                <SpiralSVG size={12} color={P.acento} opacity={0.8} /> también podrías explorar
              </p>
              <div style={{ display: "grid", gap: 8 }}>
                {related.map((s, i) => <SimilarRow key={i} s={s} onClick={() => openReading(s.id)} />)}
              </div>
              <div style={{ marginTop: 16, textAlign: "center" }}>
                <button onClick={() => goTo("catalog")} style={{ background: "none", border: "none", cursor: "pointer", color: P.acento, fontSize: 13, fontFamily: "'Nunito'", fontWeight: 700, textDecoration: "underline", textUnderlineOffset: 3 }}>
                  ver catálogo completo →
                </button>
              </div>
            </div>
          )}

          <Divider />

          <div style={{ padding: "22px 0 26px" }}>
            <div style={{ background: P.card, borderRadius: 32, overflow: "hidden" }}>
              <button className="accordion-btn" onClick={() => setOpenSection(openSection === "como_qr" ? null : "como_qr")}>
                <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
                  <Star4SVG size={9} color={P.acento} opacity={0.8} /> ¿cómo funciona la sesión?
                </span>
                <span style={{ fontSize: 16, color: P.muted, flexShrink: 0, marginLeft: 8 }}>{openSection === "como_qr" ? "−" : "+"}</span>
              </button>
              {openSection === "como_qr" && (
                <div style={{ padding: "0 20px 20px" }}>
                  <ComoFunciona />
                </div>
              )}
            </div>
          </div>

          <Divider />

          <div style={{ padding: "22px 0 40px" }}>
            <p style={{ fontSize: 11, color: P.muted, marginBottom: 14, fontWeight: 800, display: "flex", alignItems: "center", gap: 5 }}>
              <Star4SVG size={9} color={P.acento} opacity={0.8} /> preguntas frecuentes
            </p>
            <FaqSection inPage={true} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app"><style>{G}</style>
      <div style={{ padding: 48, display: "flex", justifyContent: "center" }}>
        <button className="btn-green" onClick={() => goTo("home")}>inicio</button>
      </div>
    </div>
  );
}
`;

fs.writeFileSync('src/App.jsx', rawCode, 'utf8');
console.log('App.jsx created successfully!');
