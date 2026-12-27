import type { ImageMetadata } from 'astro';

// Fotos del portafolio. Guárdalas en src/assets/media/ e impórtalas aquí.
import despuesDelEsfuerzo from '~/assets/media/despues-del-esfuerzo.jpg';
import sendero from '~/assets/media/sendero.jpg';
import aPulmon from '~/assets/media/a-pulmon.jpg';
import caminoAlAnochecer from '~/assets/media/camino-al-anochecer.jpg';
import horaAzul from '~/assets/media/hora-azul.jpg';
import bajaElViento from '~/assets/media/baja-el-viento.jpg';

// Fotogramas de portada de las piezas de vídeo (ver `films` más abajo)
import filmMiCamino from '~/assets/media/film-mi-camino.jpg';
import filmGeles from '~/assets/media/film-geles.jpg';
import filmProteina from '~/assets/media/film-proteina.jpg';
import filmMiCamino02 from '~/assets/media/film-mi-camino-02.jpg';
import filmMaltodextrina from '~/assets/media/film-maltodextrina.jpg';
import miCamino1 from '~/assets/media/film-mi-camino-1.jpg';
import miCamino2 from '~/assets/media/film-mi-camino-2.jpg';
import miCamino3 from '~/assets/media/film-mi-camino-3.jpg';
import geles1 from '~/assets/media/film-geles-1.jpg';
import geles2 from '~/assets/media/film-geles-2.jpg';
import geles3 from '~/assets/media/film-geles-3.jpg';
import proteina1 from '~/assets/media/film-proteina-1.jpg';
import proteina2 from '~/assets/media/film-proteina-2.jpg';
import proteina3 from '~/assets/media/film-proteina-3.jpg';
import miCamino021 from '~/assets/media/film-mi-camino-02-1.jpg';
import miCamino022 from '~/assets/media/film-mi-camino-02-2.jpg';
import miCamino023 from '~/assets/media/film-mi-camino-02-3.jpg';
import maltodextrina1 from '~/assets/media/film-maltodextrina-1.jpg';
import maltodextrina2 from '~/assets/media/film-maltodextrina-2.jpg';
import maltodextrina3 from '~/assets/media/film-maltodextrina-3.jpg';

/**
 * FUENTE ÚNICA DE VERDAD
 * ----------------------
 * Todo el contenido editable de la web vive aquí. Si cambias algo en este
 * archivo, cambia en toda la web. No hace falta tocar ningún componente.
 */

export const site = {
  name: 'Diego DPL',
  handle: '@diegodpl',
  role: 'Director y creador',
  domain: 'diegodpl.com',
  url: 'https://diegodpl.com',
  email: 'info@diegodpl.com',
  location: 'Murcia, España',
  coords: '37°59′N 1°07′O',
  /** Idiomas en los que trabajas, para el media kit */
  languages: ['Español', 'Inglés'],
  description:
    'Diego DPL dirige, rueda y edita piezas de deporte y marca con una mirada documental. Running, viajes y lifestyle, desde Murcia.',
  tagline: 'El camino se hace levantando polvo.',
  /** Título de la portada en Google: qué haces y dónde, no sólo el nombre */
  homeTitle: 'Diego DPL — Director y creador · Piezas de deporte y marca',
  /**
   * Código de Google Search Console. Sólo hace falta si verificas por
   * etiqueta HTML; si verificas por DNS (recomendado) déjalo vacío.
   * Se pone en .env como PUBLIC_GOOGLE_SITE_VERIFICATION.
   */
  googleVerification: import.meta.env.PUBLIC_GOOGLE_SITE_VERIFICATION ?? '',
} as const;

/* ------------------------------------------------------------------ */
/* DATOS LEGALES — para /privacidad                                    */
/* ------------------------------------------------------------------ */

/**
 * La ley (RGPD y LSSI) pide identificar al responsable de la web con su
 * nombre legal y NIF. Mientras estén vacíos, /privacidad muestra el nombre
 * comercial y el email, que no basta del todo: rellénalos.
 */
export const legal = {
  owner: '',
  nif: '',
  updated: '28 de septiembre de 2026',
} as const;

/* ------------------------------------------------------------------ */
/* CERTIFICACIÓN PUBLICITARIA                                          */
/* ------------------------------------------------------------------ */

/**
 * Certificado de capacitación básica para influencers sobre normativa
 * publicitaria, emitido por AUTOCONTROL (la asociación española de
 * autorregulación de la comunicación comercial) dentro del programa
 * influencert / AdEthics.
 *
 * OJO con cómo se redacta: AUTOCONTROL no es un organismo público. Es el
 * certificado de referencia del sector y va ligado al Código de Conducta
 * sobre el uso de influencers en la publicidad, pero no se puede llamar
 * "certificado estatal" — sería justo el tipo de afirmación que el propio
 * curso enseña a no hacer.
 *
 * Caduca a los dos años. Cuando renueves, actualiza `issued` y `expires`.
 */
/**
 * El media kit en PDF, para la agencia que lo archiva y lo reenvía por
 * dentro. Se regenera desde los mismos datos con `npm run media-kit`.
 */
export const mediaKitPdf = {
  file: '/media-kit-diego-dpl.pdf',
  label: 'Descargar en PDF',
  note: '3 páginas · A4',
} as const;

export const certification = {
  name: 'Capacitación básica para influencers sobre normativa publicitaria',
  short: 'Certificado AUTOCONTROL',
  issuer: 'AUTOCONTROL',
  issuerFull: 'Asociación para la Autorregulación de la Comunicación Comercial',
  programme: 'influencert · AdEthics',
  holder: 'Diego Miguel Pérez Lorente',
  /** ISO, para el schema. */
  issued: '2026-02-26',
  expires: '2028-02-26',
  /** Cómo se lee en pantalla. */
  issuedLabel: 'Febrero 2026',
  validLabel: 'Válido hasta febrero de 2028',
  file: '/certificado-autocontrol-influencers.pdf',
  issuerUrl: 'https://www.autocontrol.es',
  /** Una línea para la ficha de "Sobre mí". */
  claim: 'Formación acreditada en normativa publicitaria',
  /** El porqué, para la marca que lo lee. */
  body:
    'Estoy certificado por AUTOCONTROL en normativa publicitaria para creadores de contenido. En la práctica significa que tu campaña sale identificada como publicidad desde el primer fotograma, con el lenguaje correcto y sin afirmaciones que no se puedan sostener. Ni sustos con la marca ni con la ley.',
} as const;

/* ------------------------------------------------------------------ */
/* REDES                                                               */
/* ------------------------------------------------------------------ */

export const socials = [
  { label: 'Instagram', handle: '@diegodpl', href: 'https://instagram.com/diegodpl' },
  { label: 'TikTok', handle: '@diegodpl_', href: 'https://tiktok.com/@diegodpl_' },
  { label: 'Strava', handle: 'Diego DPL', href: 'https://strava.app.link/giTZK7vy35b' },
] as const;

/* ------------------------------------------------------------------ */
/* NAVEGACIÓN                                                          */
/* ------------------------------------------------------------------ */

export const nav = [
  { label: 'El camino', href: '/#manifiesto', index: '01' },
  { label: 'Trabajo', href: '/#trabajo', index: '02' },
  { label: 'Sobre mí', href: '/#sobre-mi', index: '03' },
  // `cta` lo pinta destacado: es la única entrada comercial del menú
  { label: 'Marcas', href: '/media-kit', index: '04', cta: true },
  // El diario ya no va en el menú: sus entradas están para el buscador, no
  // para quien llega a la portada. Se enlaza desde el pie (Footer.astro).
  { label: 'Contacto', href: '/#contacto', index: '05' },
] as const;

/* ------------------------------------------------------------------ */
/* EL MANIFIESTO — los tres actos del camino                           */
/* ------------------------------------------------------------------ */

export const manifesto = {
  /** Se revela palabra a palabra saliendo del polvo */
  statement:
    'El camino hacia lo que quieres es duro y es solitario. Nadie te va a acompañar a las seis de la mañana. Nadie va a correr el kilómetro que te falta. La meta nunca fue el otro lado — la meta es en quién te conviertes mientras cruzas.',
  acts: [
    {
      index: 'I',
      title: 'La llamada',
      body: 'Todo empieza con una incomodidad. Una versión de ti que sabes que existe y todavía no has conocido. La mayoría la silencia. Yo decidí seguirla.',
    },
    {
      index: 'II',
      title: 'El desierto',
      body: 'Aquí es donde se cae casi todo el mundo. Los días en que no hay resultados, ni público, ni ganas. Sólo el trabajo, repetido, sin testigos. Es la única parte que importa.',
    },
    {
      index: 'III',
      title: 'El regreso',
      body: 'No vuelves con un trofeo. Vuelves con algo mejor: la certeza tranquila de que puedes. Y entonces empiezas otra vez, un poco más lejos.',
    },
  ],
} as const;

/* ------------------------------------------------------------------ */
/* PIEZAS — el trabajo en vídeo                                        */
/* ------------------------------------------------------------------ */

export type Film = {
  slug: string;
  title: string;
  /** Qué tipo de pieza es. Sale como etiqueta encima del título. */
  kind: string;
  /** Para quién o dentro de qué. Segunda línea del título. */
  subtitle: string;
  summary: string;
  /** Lo que hiciste tú en la pieza. Sale como etiquetas. */
  credits: string[];
  /** Duración como se lee ('2:14') y en segundos (para Google). */
  duration: string;
  seconds: number;
  /** Fecha de la pieza, ISO. La usa el schema de vídeo. */
  date: string;
  /** Proporción real del vídeo: el marco se adapta, no recorta. */
  ratio: '3 / 2' | '16 / 9' | '9 / 16';
  /** Fotograma de portada, en src/assets/media/. */
  poster: ImageMetadata;
  /** Qué se ve en la portada, para quien no puede verla. */
  alt: string;
  /** La pieza entera, con sonido. En public/video/. */
  src: string;
  /** Unos segundos mudos que se mueven en la tarjeta. En public/video/. */
  loop: string;

  /* — Para la página propia de la pieza (/trabajo/<slug>) — */
  /** Título de la página en Google. Qué es y para quién, en una línea. */
  seoTitle: string;
  /** Para quién se hizo. 'Proyecto propio' si no hay cliente. */
  client: string;
  /** Cómo se entrega: 'Horizontal 3:2', 'Vertical 9:16'… */
  format: string;
  /** El texto largo: de dónde sale la pieza y cómo se hizo. Un párrafo por entrada. */
  story: string[];
  /** Tres fotogramas sueltos, en src/assets/media/. */
  stills: { src: ImageMetadata; alt: string }[];
};

/**
 * LAS PIEZAS
 * ----------
 * Lo primero que ve una marca en «Trabajo». La primera de la lista sale en
 * grande; el resto, debajo. Cada vídeo son tres archivos:
 *
 *   public/video/<slug>.mp4        la pieza entera (H.264, con sonido)
 *   public/video/<slug>-loop.mp4   7-8 s mudos para la tarjeta (< 1 MB)
 *   src/assets/media/film-<slug>.jpg   la portada
 *
 * En el README («Poner un vídeo») están las órdenes de ffmpeg para sacarlos.
 * Cada pieza tiene además su página propia en /trabajo/<slug>.
 * Los textos en inglés van en `films` de en.ts, por `slug`.
 */
/**
 * La nota que acompaña a los anuncios en la fila de abajo: varias piezas
 * para la misma marca dicen más juntas que por separado.
 */
export const filmsNote = {
  kicker: 'MasMusculo · Nutrición deportiva',
  title: ['Tres anuncios,', 'una marca.'],
  body: 'Tres piezas para la misma marca en poco más de un mes. De la idea al máster.',
} as const;

export const films: Film[] = [
  {
    slug: 'mi-camino-02',
    title: 'Mi Camino',
    kind: 'Serie documental',
    subtitle: 'EP 02 · La prisa',
    summary:
      'El segundo capítulo de la serie. Una noche de series en la pista hasta acabar en el suelo, y después un secano vacío para decir lo que la pista no deja oír: necesito parar.',
    credits: ['Dirección', 'Cámara y dron', 'Voz', 'Edición y color'],
    duration: '1:44',
    seconds: 104,
    date: '2026-12-25',
    ratio: '3 / 2',
    poster: filmMiCamino02,
    alt: 'Diego, desenfocado a la izquierda, mira hacia un monte de roca que se levanta sobre un secano de almendros',
    src: '/video/mi-camino-02.mp4',
    loop: '/video/mi-camino-02-loop.mp4',
    seoTitle: 'Mi Camino, EP 02 · La prisa — serie documental de running',
    client: 'Proyecto propio',
    format: 'Horizontal 3:2',
    story: [
      'El primer capítulo preguntaba por qué hago esto. El segundo habla de cómo lo estoy haciendo: con prisa. Intentando llegar a todo y a todos, siempre pensando en lo que falta, en lo siguiente, en si estoy haciendo suficiente.',
      'Está partido en dos a propósito. La primera mitad es una noche de series en la pista, rodada con el obturador lento y la cámara encima, hasta acabar tumbado en el suelo. Ahí entra la única frase de esa parte: necesito parar. La segunda mitad es lo contrario: coche, un camino recto entre campos de secano, un monte al fondo y la voz, por fin despacio. Esa prisa me acompaña todo el rato, incluso cuando paro.',
      'Lo he dirigido, rodado y montado yo, con cámara en mano en la pista, trípode y dron en el campo. Termina con lo que quiero aprender en este camino: estar presente, poder quedarme un rato sin pensar en lo que viene después.',
    ],
    stills: [
      { src: miCamino021, alt: 'Los ojos de Diego reflejados en el retrovisor del coche, con el camino desenfocado delante' },
      { src: miCamino022, alt: 'Diego corriendo una serie en la pista de atletismo de noche, bajo los focos' },
      { src: miCamino023, alt: 'Diego sentado solo en la grada vacía de la pista de atletismo, de noche' },
    ],
  },
  {
    slug: 'geles',
    title: 'Geles',
    kind: 'Anuncio',
    subtitle: 'MasMusculo',
    summary:
      'Veintiséis segundos en vertical. El gel sale donde se usa de verdad: a mitad de una tirada por el centro de Murcia.',
    credits: ['Idea y guion', 'Rodaje', 'Edición y color', 'Vertical 9:16'],
    duration: '0:26',
    seconds: 26,
    date: '2026-11-22',
    ratio: '9 / 16',
    poster: filmGeles,
    alt: 'Un corredor con camiseta azul cruza corriendo un arco de piedra en una calle del centro de Murcia',
    src: '/video/geles.mp4',
    loop: '/video/geles-loop.mp4',
    seoTitle: 'Anuncio de geles energéticos para MasMusculo — vídeo vertical de running',
    client: 'MasMusculo',
    format: 'Vertical 9:16',
    story: [
      'Un gel energético no se entiende en una mesa de producto: se entiende en el kilómetro en el que hace falta. La idea era tan simple como eso. El anuncio es una tirada por el centro de Murcia — semáforo, arco de piedra, el río — y el gel aparece cuando tocaría tomarlo de verdad.',
      'Abre con el gel entrando en el cinturón y cierra con el gesto de tomarlo sin parar del todo. Entre medias, planos cortos y movimiento real: nada de posar con el producto mirando a cámara.',
      'Idea, rodaje, edición y color son míos. Rodado en una mañana y pensado desde el principio para vertical, que es donde se iba a ver.',
    ],
    stills: [
      { src: geles1, alt: 'Primer plano de unas manos guardando un gel energético en el cinturón de correr' },
      { src: geles2, alt: 'Corredor con camiseta azul pasando bajo un puente de piedra en un paseo junto al río' },
      { src: geles3, alt: 'Corredor con gorra tomándose un gel energético a mitad de la tirada' },
    ],
  },
  {
    slug: 'proteina',
    title: 'Proteína',
    kind: 'Anuncio',
    subtitle: 'MasMusculo',
    summary:
      'Veintisiete segundos en vertical. La proteína metida en la rutina de después de entrenar: la ropa a la lavadora, el batido y a esperar.',
    credits: ['Idea y guion', 'Rodaje', 'Edición y color', 'Vertical 9:16'],
    duration: '0:27',
    seconds: 27,
    date: '2026-11-15',
    ratio: '9 / 16',
    poster: filmProteina,
    alt: 'Diego visto desde dentro del tambor de la lavadora, sacando la ropa de entrenar',
    src: '/video/proteina.mp4',
    loop: '/video/proteina-loop.mp4',
    seoTitle: 'Anuncio de proteína para MasMusculo — vídeo vertical para redes',
    client: 'MasMusculo',
    format: 'Vertical 9:16',
    story: [
      'La proteína no se toma en el gimnasio de los anuncios: se toma en casa, sudado, mientras gira la lavadora. Esa es la pieza. Llegas de entrenar, la ropa va al tambor, y el rato que tarda el lavado es el del batido.',
      'Está rodada en casa, con luz natural y un solo plano fijo en la mesa que deja la bolsa siempre a la vista sin señalarla. El cierre es el plano desde dentro de la lavadora: la rutina vuelve a empezar.',
      'Idea, rodaje, edición y color son míos. Es la primera de las tres piezas que he hecho para MasMusculo; después vinieron la de los geles y la de la maltodextrina.',
    ],
    stills: [
      { src: proteina1, alt: 'Una lavadora en marcha con la ropa de entrenar dentro' },
      { src: proteina2, alt: 'Diego sentado a la mesa echando proteína en una taza, con la bolsa de MasMusculo al lado' },
      { src: proteina3, alt: 'Diego bebiendo el batido mientras mira el móvil, con la bolsa de proteína en la mesa' },
    ],
  },
  {
    slug: 'maltodextrina',
    title: 'Maltodextrina',
    kind: 'Anuncio',
    subtitle: 'MasMusculo',
    summary:
      'Veintiséis segundos. La maltodextrina contada desde la encimera: la báscula, el cacito y el bidón blando que luego se va contigo a la pista.',
    credits: ['Idea y guion', 'Rodaje', 'Edición y color', 'Horizontal 3:2'],
    duration: '0:26',
    seconds: 26,
    date: '2026-12-21',
    ratio: '3 / 2',
    poster: filmMaltodextrina,
    alt: 'Una mano vierte un cacito de maltodextrina en un bidón blando, con la bolsa de MasMusculo desenfocada al lado',
    src: '/video/maltodextrina.mp4',
    loop: '/video/maltodextrina-loop.mp4',
    seoTitle: 'Anuncio de maltodextrina para MasMusculo — vídeo de nutrición para running',
    client: 'MasMusculo',
    format: 'Horizontal 3:2',
    story: [
      'La maltodextrina es un polvo blanco en una bolsa: por sí sola no dice nada. Lo que la hace interesante es el gesto de prepararla, así que el anuncio es ese gesto. Báscula a cero, un cacito, el bidón blando y el tapón.',
      'La cocina está rodada muy cerca y con una luz roja que saca el producto del blanco de catálogo. Entre plano y plano se cuelan la carretera al atardecer y la pista de noche: para qué se prepara todo eso.',
      'Idea, rodaje, edición y color son míos. Es la tercera pieza para MasMusculo y la primera en horizontal; comparte la pista de noche con el segundo capítulo de Mi Camino.',
    ],
    stills: [
      { src: maltodextrina1, alt: 'Primer plano de unas manos cerrando el tapón de un bidón blando' },
      { src: maltodextrina2, alt: 'Un cacito con maltodextrina sobre una báscula de cocina' },
      { src: maltodextrina3, alt: 'Un corredor baja por una carretera de montaña entre pinos al atardecer' },
    ],
  },
  {
    slug: 'mi-camino',
    title: 'Mi Camino',
    kind: 'Serie documental',
    subtitle: 'EP 01 · El principio',
    summary:
      'El primer capítulo de la serie que documenta mi camino hasta Londres 2027. Una mañana cualquiera y una pregunta delante del micro: por qué hago esto.',
    credits: ['Dirección', 'Cámara y dron', 'Entrevista', 'Edición y color'],
    duration: '2:14',
    seconds: 134,
    date: '2026-12-01',
    ratio: '3 / 2',
    poster: filmMiCamino,
    alt: 'Un corredor diminuto se acerca por un camino de tierra bajo un árbol grande, a pleno sol',
    src: '/video/mi-camino.mp4',
    loop: '/video/mi-camino-loop.mp4',
    seoTitle: 'Mi Camino, EP 01 · El principio — serie documental de running',
    client: 'Proyecto propio',
    format: 'Horizontal 3:2',
    story: [
      'Mi Camino es la serie en la que documento la preparación hasta Londres 2027. No es un diario de entrenamientos: es el intento de contestar, capítulo a capítulo, a la pregunta que abre este primero — por qué hago esto.',
      'El principio empieza donde empieza cualquier día: la persiana, el baño, el coche. Después, delante del micro, lo que cuesta más decir que correr: que llevo mucho tiempo buscando que me acepten, y que un objetivo así obliga a correr solo, a cambiar y a renunciar a cosas. Es también el camino que quiero hacer por dentro: aceptarme, entenderme y, sobre todo, respetarme.',
      'Lo he dirigido, rodado y montado yo. Cámara en trípode para las rutinas, dron para la escala y una entrevista a una sola luz. El capítulo termina sin respuesta a propósito: es lo que quiero descubrir al final.',
    ],
    stills: [
      { src: miCamino1, alt: 'Silueta de Diego levantando la persiana de su habitación al amanecer' },
      { src: miCamino2, alt: 'Diego delante del espejo del baño, preparándose antes de salir' },
      { src: miCamino3, alt: 'Diego conduciendo, de perfil, con la luz de la mañana entrando por la ventanilla' },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* ENCUADRES — la galería de fotos                                    */
/* ------------------------------------------------------------------ */

export type WorkItem = {
  slug: string;
  /** Título del encuadre. Corto. */
  title: string;
  /** Pie de foto: qué se ve y, sobre todo, qué demuestra que sabes hacer. */
  caption: string;
  /** Qué técnica o recurso enseña la imagen. Sale como etiquetas. */
  capability: string[];
  /**
   * Qué se ve en la foto, para quien no puede verla y para Google Imágenes.
   * Describe la escena, no la intención: eso ya lo cuenta `caption`.
   */
  alt: string;
  /** Ratio del marco: 'portrait' 4:5 · 'landscape' 16:10 · 'square' 1:1 */
  format: 'portrait' | 'landscape' | 'square';
  /**
   * Deja `null` para el placeholder de polvo.
   *
   * Para poner una foto, guárdala en `src/assets/media/` e impórtala arriba
   * del todo de este archivo. Astro genera webp, srcset y retina sola:
   *
   *   import salYAsfalto from '~/assets/media/sal-y-asfalto.jpg';
   *   …
   *   image: salYAsfalto,
   */
  image: ImageMetadata | string | null;
  /** Encuadre si la foto no tiene la proporción del marco. Ej: '50% 30%' */
  position?: string;
};

/**
 * LA GALERÍA
 * ----------
 * No son campañas ni encargos: son encuadres reales. Cada pie describe lo
 * que se ve y qué demuestra que sabes hacer, que es lo que una marca
 * necesita saber antes de escribirte. Los trabajos con nombre y apellidos
 * van arriba, en `films`.
 */
export const work: WorkItem[] = [
  {
    slug: 'cuando-ya-esta-hecho',
    alt:
      'Corredor tumbado boca arriba sobre el asfalto, recuperando el aliento al terminar de correr',
    title: 'Cuando ya está hecho',
    caption:
      'El minuto después del último kilómetro. Es el momento que casi nadie graba y el único que cuenta algo de verdad.',
    capability: ['Contraluz', 'Retrato en exteriores'],
    format: 'portrait',
    image: despuesDelEsfuerzo,
    position: '50% 38%',
  },
  {
    slug: 'a-pulmon',
    alt:
      'Contrapicado de un corredor con gorra, gafas de sol y chaleco de hidratación respirando contra el cielo azul',
    title: 'A pulmón',
    caption:
      'Contrapicado contra el cielo abierto. Sirve para prenda técnica: se ve puesta y en esfuerzo real, no colgada en un estudio.',
    capability: ['Contrapicado', 'Producto en uso'],
    format: 'portrait',
    image: aPulmon,
    position: '50% 42%',
  },
  {
    slug: 'el-camino-desde-arriba',
    alt:
      'Vista aérea de un sendero de tierra serpenteando por una ladera de monte bajo al anochecer',
    title: 'El camino, desde arriba',
    caption:
      'Dron al anochecer. La escala del terreno y una figura diminuta: es el encuadre que convierte una salida cualquiera en una historia.',
    capability: ['Dron', 'Paisaje'],
    format: 'landscape',
    image: caminoAlAnochecer,
    position: '50% 28%',
  },
  {
    slug: 'cuando-baja-el-viento',
    alt:
      'Mar en calma al atardecer, con una isla en el horizonte y las nubes teñidas de rosa',
    title: 'Cuando baja el viento',
    caption:
      'Última luz sobre el agua, sin una sola onda. El plano limpio que abre una campaña o deja respirar un feed entre piezas de esfuerzo.',
    capability: ['Paisaje', 'Última luz'],
    format: 'square',
    image: bajaElViento,
  },
  {
    slug: 'hora-azul',
    alt:
      'Corredor de espaldas en un camino de tierra antes del amanecer, con el valle y la sierra al fondo',
    title: 'Hora azul',
    caption:
      'Los veinte minutos antes de que salga el sol. Luz fría, sin sombras duras y muy poca gente dispuesta a madrugar para cogerla.',
    capability: ['Hora azul', 'Seguimiento'],
    format: 'portrait',
    image: horaAzul,
    position: '50% 62%',
  },
  {
    slug: 'terreno-suelto',
    alt:
      'Corredor de espaldas avanzando por un sendero entre matorral seco, con la sierra al fondo',
    title: 'Terreno suelto',
    caption:
      'Cámara en mano, corriendo detrás. Cuando la marca quiere movimiento de verdad y no una pose, se rueda así.',
    capability: ['Cámara en mano', 'Movimiento'],
    format: 'portrait',
    image: sendero,
    position: '50% 45%',
  },
];

/* ------------------------------------------------------------------ */
/* MEDIA KIT — números y servicios para marcas                         */
/* ------------------------------------------------------------------ */

export type Metric = { value: number; suffix?: string; label: string; note?: string };

/**
 * Datos reales. Revísalos cada trimestre en Instagram Insights y TikTok
 * Analytics. Los números se animan solos desde cero al entrar en pantalla;
 * los decimales se detectan automáticamente.
 */
export const metrics: Metric[] = [
  { value: 2600, label: 'Comunidad', note: 'Instagram + TikTok' },
  { value: 12000, label: 'Reproducciones', note: 'Últimos 30 días' },
  { value: 78.4, suffix: '%', label: 'Audiencia 25–44', note: 'Núcleo principal' },
];

/** Reparto por edad. Debe sumar 100. */
export const audience = [
  { label: '25 – 34 años', value: 57.5 },
  { label: '35 – 44 años', value: 20.9 },
  { label: '18 – 24 años', value: 9.2 },
  { label: 'Otras edades', value: 12.4 },
] as const;

export type Service = {
  index: string;
  title: string;
  body: string;
  includes: string[];
};

export const services: Service[] = [
  {
    index: '01',
    title: 'Contenido de marca',
    body:
      'Piezas verticales para Instagram y TikTok con la estética documental que define mi feed. De la idea al máster, sin intermediarios.',
    includes: ['Concepto y guion', 'Rodaje', 'Edición y color', 'Publicación y copy'],
  },
  {
    index: '02',
    title: 'Campaña y dirección',
    body:
      'Cuando la marca necesita algo más que un post: una idea que sostenga varias piezas y un lenguaje visual propio.',
    includes: ['Dirección creativa', 'Moodboard y referencias', 'Producción', 'Entrega multiformato'],
  },
  {
    index: '03',
    title: 'Fotografía',
    body:
      'Producto, retrato y paisaje con luz natural. Grano real, sin plástico. Imágenes que aguantan una valla y un feed.',
    includes: ['Sesión', 'Selección y revelado', 'Cesión de derechos', 'Formatos web y print'],
  },
  {
    index: '04',
    title: 'Embajador',
    body:
      'Relación larga en lugar de un impacto suelto. Presencia continuada, producto integrado de verdad y datos cada mes.',
    includes: ['Plan trimestral', 'Contenido recurrente', 'Eventos y carreras', 'Informe de resultados'],
  },
];

/**
 * PREGUNTAS FRECUENTES
 * --------------------
 * Están escritas a propósito sin cifras ni plazos concretos: describen cómo
 * trabajas, no te comprometen a nada. Repásalas, y si prefieres dar precios
 * o tiempos de entrega cerrados, cámbialas — pero entonces cúmplelos.
 */
export const faqs = [
  {
    q: '¿Quién rueda y edita?',
    a: 'Yo. De la idea al máster: dirección, rodaje, edición y color. No hay intermediarios ni subcontratas, así que hablas siempre con la persona que hace el trabajo.',
  },
  {
    q: '¿Cuánto cuesta una colaboración?',
    a: 'Depende del alcance: no es lo mismo una pieza suelta que una campaña con varias entregas. Cuéntame qué necesitas y te paso un presupuesto cerrado, sin extras a mitad de camino.',
  },
  {
    q: '¿Puedo usar el contenido en publicidad de pago?',
    a: 'Sí, si lo acordamos antes. Los derechos de uso se cierran por escrito en el presupuesto: dónde se publica, durante cuánto tiempo y en qué formatos. Nada de zonas grises.',
  },
  {
    q: '¿Sabes cómo hay que identificar la publicidad?',
    a: 'Sí, y está acreditado: tengo el certificado de capacitación básica para influencers sobre normativa publicitaria de AUTOCONTROL. Cada pieza pagada sale marcada como publicidad desde el principio, con el formato que exige la normativa y sin afirmaciones que la marca no pueda sostener si se las piden.',
  },
  {
    q: '¿Viajas para rodar?',
    a: 'Sí, y cuanto más lejos mejor. Trabajo desde Murcia pero me muevo por toda España y fuera. Los gastos de desplazamiento van desglosados aparte en el presupuesto.',
  },
  {
    q: '¿Qué me entregas al final?',
    a: 'El máster en horizontal, las versiones verticales para redes, las fotos seleccionadas y el texto de publicación. Todo listo para subir, no material en bruto para que lo edite otro.',
  },
] as const;

/**
 * La marquesina. Antes decía "Disponible para colaboraciones" seguido de
 * categorías sueltas: ocupaba el sitio donde el ojo busca logos de clientes
 * y lo que leía era que no los hay. Ahora enumera lo que sabes entregar,
 * que es cierto hoy y no suena a hueco por llenar.
 *
 * Cuando tengas clientes reales, sustitúyelos aquí por sus nombres: es el
 * único cambio que hace falta, la marquesina sale sola en dos sitios.
 */
export const brands = [
  // Trabajos que se pueden nombrar (autorizado por la marca)
  'MasMusculo',
  'Dirección creativa',
  'Rodaje en exteriores',
  'Edición y color',
  'Fotografía de producto',
  'Vertical para redes',
  'Dron',
  'Campañas de running',
  'Outdoor y viajes',
] as const;

/* ------------------------------------------------------------------ */
/* CONTACTO                                                            */
/* ------------------------------------------------------------------ */

export const contact = {
  /**
   * Formulario real, sin backend propio.
   * 1. Entra en https://web3forms.com, pon tu email y copia la Access Key.
   * 2. Pégala aquí (o en .env como PUBLIC_WEB3FORMS_KEY).
   * Mientras esté vacío, el formulario cae elegantemente a un mailto.
   */
  formAccessKey: import.meta.env.PUBLIC_WEB3FORMS_KEY ?? '',
  endpoint: 'https://api.web3forms.com/submit',
  budgets: ['< 1.000 €', '1.000 – 3.000 €', '3.000 – 8.000 €', '> 8.000 €', 'Aún por definir'],
  subjects: ['Contenido de marca', 'Campaña', 'Fotografía', 'Embajador', 'Otra cosa'],
} as const;
