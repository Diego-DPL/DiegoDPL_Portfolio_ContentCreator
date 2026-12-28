import type { Lang } from './piezas';

const es = {
  meta: { titulo: 'Diego DPL | Director y creador audiovisual en Murcia', desc: 'Diego DPL rueda documentales y campañas sobre deporte, viajes y vida cotidiana. Películas, fotografía, diario de rodaje y encargos.' },
  nav: { pelis: 'Películas', fotos: 'Fotografía', diario: 'Diario', yo: 'Sobre mí', contacto: 'Contacto', menu: 'Menú', cerrar: 'Cerrar', otro: 'EN', otroL: 'English', saltar: 'Saltar al contenido', idioma: '' },
  hero: { linea: 'Director y creador audiovisual en Murcia.', linea3: 'Ruedo documentales y campañas sobre deporte, viajes y vida cotidiana.', ver: 'Ver películas', pausa: 'Pausar', play: 'Reproducir', parar: 'Necesito parar.', slider: 'Montaje de la portada: recorre el día plano a plano', pista: 'Arrastra para recorrer el día' },
  p: { ver: 'Ver la película', ficha: 'Cómo se hizo' },
  serie: {
    h: 'Mi camino', intro: 'En 2027 corro la maratón de Londres. Empecé grabando cómo me preparaba. Enseguida apareció otra pregunta. ¿Para quién estoy haciendo todo esto?',
    alt: 'El último sol sobre el secano, detrás de unos árboles sin hojas', empezar: 'Empezar por el primero', ir: 'Ver la serie', ep: 'Episodio', ant: 'Capítulo anterior', sig: 'Siguiente capítulo', volver: 'Volver a la serie', nota: 'Nota de rodaje', desc: 'Serie documental de Diego DPL sobre la preparación de la maratón de Londres 2027 y la pregunta que apareció por el camino.',
  },
  mm: { h: 'Tres anuncios para MasMusculo', p: 'El gel aparece en el kilómetro en que hace falta. La proteína, mientras gira la lavadora. Busco el momento en que el producto se usa de verdad y ruedo ahí.', kit: 'Qué puedo hacer por tu marca' },
  fotos: { h: 'Fotografía', todas: 'Ver todas las fotos', abrir: 'Ampliar', ant: 'Foto anterior', sig: 'Foto siguiente', nota: 'Diario de rodaje', leer: 'Todo el diario', desc: 'Fotografías de Diego DPL: gente en movimiento, caminos y última luz.' },
  yo: {
    h: 'Primero hice música. Luego, programas. Ahora, películas.', alt: 'Diego DPL rodando con una cámara Canon de Super 8, con el mar y las montañas detrás', alba: 'Diego de espaldas, corriendo por un camino de tierra antes del amanecer',
    p: ['Me llamo Diego, vivo en Murcia y firmo como Diego DPL desde que era DJ y productor. De ahí me queda la costumbre de imaginar una secuencia por cómo debería sonar.', 'Llevo unos ocho años programando. El montaje que abre esta web junta las tres cosas: está cortado con planos de mis cinco películas.', 'También corro, como aficionado. Por eso sé qué pasa en una serie, en la cocina de antes y en el suelo de después.'],
  },
  enc: {
    h: 'Encargos', hablar: 'Hablemos', kit: 'Servicios, derechos y preguntas frecuentes',
    modos: [
      ['Una película para tus canales', 'Tú la publicas. Yo me ocupo de la idea, el rodaje, el montaje y el color, y te entrego las versiones que acordemos.'],
      ['Una colaboración en los míos', 'La publico yo. Aquí también importa quién la va a ver, así que te paso los datos de cada plataforma con su fecha.'],
    ],
    items: [
      { t: 'Producto', d: 'Me mandas el producto, lo uso y busco el momento en el que tiene sentido. Trabajo contigo desde la primera idea hasta la entrega final.' },
      { t: 'Evento', d: 'Una carrera, una presentación, un encuentro. Me interesa lo que pasa antes de la salida y lo que queda cuando se va la gente.' },
      { t: 'Viaje', d: 'Un destino o una prueba lejos de casa, contados desde dentro. Trabajo desde Murcia y me desplazo según el proyecto.' },
      { t: 'Campaña', d: 'Varias piezas que comparten una idea y un aspecto propio.' },
    ],
  },
  cert: {
    h: 'Formación', l: [
      ['Normativa publicitaria', 'Curso de capacitación básica para influencers, certificado por AUTOCONTROL. En vigor hasta febrero de 2028.', '/certificado-autocontrol-influencers.pdf', 'Ver el certificado (PDF)'],
      ['Lujo y marca', 'INSIDE LVMH Certificate, 2026. Especialización en Creation & Branding y en Retail & Client Experience.', '/certificado-inside-lvmh.pdf', 'Ver el certificado (PDF, en inglés)'],
    ],
  },
  proc: { h: 'Cómo trabajo', pasos: [['Hablamos', 'Qué quieres contar y a quién.'], ['Propongo', 'Concepto, referencias, formatos y presupuesto.'], ['Acordamos', 'El calendario y las revisiones, antes del rodaje.'], ['Ruedo y monto', 'Hablas siempre con quien hace el trabajo.'], ['Entrego', 'Las versiones acordadas, con los derechos de uso por escrito. Si publico en mis canales, podemos acordar un seguimiento de resultados.']] },
  con: {
    h: '¿Qué rodamos?', p: 'Cuéntame la idea, aunque todavía no tenga forma.', nombre: 'Cómo te llamas', email: 'Tu email', marca: 'Marca o proyecto (opcional)', que: 'Qué tienes en mente (opcional)', tipos: ['Producto', 'Evento', 'Viaje', 'Campaña', 'Otra cosa'],
    pres: 'Presupuesto (opcional)', precios: ['Aún por definir', 'Menos de 1.000 €', '1.000 a 3.000 €', '3.000 a 8.000 €', 'Más de 8.000 €'], idea: 'La idea', ideaPh: 'Qué quieres contar, para cuándo y dónde se va a ver.',
    enviar: 'Enviar', enviando: 'Enviando…', ok: 'Enviado. Te contesto por correo.', mal: 'No se ha podido enviar. Escríbeme a info@diegodpl.com y lo vemos.', falta: 'Falta algo por rellenar: revisa los campos marcados.', priv: 'Uso tus datos solo para contestarte.', privL: 'Privacidad', directo: 'O escríbeme a',
  },
  ficha: { cliente: 'Cliente', tipo: 'Tipo', formato: 'Entrega', hice: 'Lo que hice', cierre: 'Hablemos de tu proyecto', otra: 'Otra pieza para MasMusculo', dice: 'Transcripción', todas: 'Todas las películas' },
  kit: {
    h: 'Para marcas', intro: 'Dirijo, ruedo y monto. Trabajo contigo desde la primera idea hasta la entrega final.', serv: 'Servicios', faq: 'Preguntas frecuentes', desc: 'Servicios, forma de trabajar, derechos de uso y preguntas frecuentes de Diego DPL, director y creador audiovisual en Murcia.',
    s: [['Película de producto', 'Idea y guion, rodaje, edición y color. Horizontal, vertical o ambos.'], ['Eventos y viajes', 'Una pieza principal y los cortes que acordemos.'], ['Campaña', 'Dirección creativa, referencias y varias piezas con un mismo lenguaje.'], ['Fotografía', 'Producto, retrato y paisaje con luz natural.'], ['Colaboración en mis canales', 'Contenido publicado en mis perfiles e identificado como publicidad.']],
    f: [['¿Quién rueda y edita?', 'Yo: dirección, rodaje, edición y color. Hablas siempre con la persona que hace el trabajo.'], ['¿Cuánto cuesta?', 'Depende del alcance: una pieza suelta no es una campaña con varias entregas. Cuéntame qué necesitas y te preparo un presupuesto.'], ['¿Puedo usar la pieza en publicidad de pago?', 'Sí, si lo acordamos antes. Dejamos por escrito dónde se publica, durante cuánto tiempo y en qué formatos.'], ['¿Cuántas revisiones hay?', 'Las acordamos con el calendario, antes del rodaje.'], ['¿Te desplazas?', 'Trabajo desde Murcia y me desplazo según el proyecto. Los gastos van aparte en el presupuesto.'], ['¿Cómo se identifica la publicidad?', 'Lo que publico pagado en mis canales sale marcado como publicidad. Tengo la capacitación básica para influencers sobre normativa publicitaria de AUTOCONTROL.'], ['¿Qué audiencia tienes?', 'Una comunidad pequeña, en Instagram y TikTok. Si la colaboración va en mis canales, te paso los datos de cada plataforma con su periodo.']],
  },
  pie: { base: 'Murcia', marcas: 'Para marcas', priv: 'Privacidad y cookies', cookies: 'Preferencias de cookies' },
  ck: { p: 'Uso Google Analytics para saber cuánta gente llega y desde dónde. Solo si aceptas.', no: 'Rechazar', si: 'Aceptar', mas: 'Más información' },
  pl: { play: 'Reproducir', pausa: 'Pausar', son: 'Quitar sonido', mudo: 'Activar sonido', full: 'Pantalla completa', cerrar: 'Cerrar', barra: 'Posición en la película', cc: 'Subtítulos en inglés', error: 'El vídeo no se ha podido cargar.', alt: 'Abrir el archivo de vídeo' },
};

const en: typeof es = {
  meta: { titulo: 'Diego DPL | Director and filmmaker in Murcia, Spain', desc: 'Diego DPL makes documentaries and campaigns about sport, travel and everyday life. Films, photography and commissions.' },
  nav: { pelis: 'Films', fotos: 'Photography', diario: 'Journal (ES)', yo: 'About', contacto: 'Contact', menu: 'Menu', cerrar: 'Close', otro: 'ES', otroL: 'Español', saltar: 'Skip to content', idioma: ' (in Spanish)' },
  hero: { linea: 'Director and filmmaker in Murcia, Spain.', linea3: 'I make documentaries and campaigns about sport, travel and everyday life.', ver: 'Watch the films', pausa: 'Pause', play: 'Play', parar: 'I need to stop.', slider: 'Opening montage: go through the day shot by shot', pista: 'Drag to go through the day' },
  p: { ver: 'Watch the film', ficha: 'How it was made' },
  serie: {
    h: 'Mi camino', intro: 'In 2027 I’m running the London Marathon. I started by filming how I trained. Another question soon turned up. Who am I doing all this for?',
    alt: 'The last sun over dry fields, behind bare trees', empezar: 'Start with the first', ir: 'See the series', ep: 'Episode', ant: 'Previous episode', sig: 'Next episode', volver: 'Back to the series', nota: 'Notes from the shoot (in Spanish)', desc: 'A documentary series by Diego DPL about training for the 2027 London Marathon, and the question that turned up on the way.',
  },
  mm: { h: 'Three commercials for MasMusculo', p: 'The gel shows up at the kilometre you need it. The protein, while the washing machine spins. I look for the moment the product really gets used, and film there.', kit: 'What I can do for your brand' },
  fotos: { h: 'Photography', todas: 'See all the photos', abrir: 'Enlarge', ant: 'Previous photo', sig: 'Next photo', nota: 'Shooting journal (in Spanish)', leer: 'The whole journal (in Spanish)', desc: 'Photographs by Diego DPL: people in motion, trails and last light.' },
  yo: {
    h: 'First I made music. Then software. Now, films.', alt: 'Diego DPL filming with a Canon Super 8 camera, the sea and mountains behind him', alba: 'Diego from behind, running along a dirt track before sunrise',
    p: ['I’m Diego. I live in Murcia, and I’ve signed as Diego DPL since I was a DJ and producer. What stayed with me is imagining a sequence by how it should sound.', 'I’ve been a developer for about eight years. The montage that opens this site brings the three together: it’s cut from my five films.', 'I also run, as an amateur. That’s how I know what happens during an interval, in the kitchen before it and on the ground after it.'],
  },
  enc: {
    h: 'Commissions', hablar: 'Let’s talk', kit: 'Services, usage rights and common questions',
    modos: [['A film for your channels', 'You publish it. I take care of the idea, shoot, edit and colour, and deliver the versions we agree on.'], ['A collaboration on mine', 'I publish it. Who’s going to see it matters here too, so I’ll send you dated figures for each platform.']],
    items: [
      { t: 'Product', d: 'You send me the product, I use it and look for the moment it makes sense. I work with you from the first idea to final delivery.' },
      { t: 'Event', d: 'A race, a launch, a gathering. I care about what happens before the start and what is left when people go home.' },
      { t: 'Travel', d: 'A destination or a race far from home, told from inside. I’m based in Murcia and travel as the project needs.' },
      { t: 'Campaign', d: 'Several films that share one idea and a look of their own.' },
    ],
  },
  cert: {
    h: 'Training', l: [
      ['Advertising rules', 'Basic training course for influencers, certified by AUTOCONTROL, Spain’s advertising self-regulation body. Valid until February 2028.', '/certificado-autocontrol-influencers.pdf', 'See the certificate (PDF, in Spanish)'],
      ['Luxury and branding', 'INSIDE LVMH Certificate, 2026. Specialised in Creation & Branding and in Retail & Client Experience.', '/certificado-inside-lvmh.pdf', 'See the certificate (PDF)'],
    ],
  },
  proc: { h: 'How I work', pasos: [['We talk', 'What you want to say and who to.'], ['I propose', 'Concept, references, formats and a quote.'], ['We agree', 'The schedule and the rounds of changes, before the shoot.'], ['I shoot and edit', 'You always speak to the person doing the work.'], ['I deliver', 'The agreed versions, with usage rights in writing. If I publish on my channels, we can agree to track results.']] },
  con: {
    h: 'What shall we film?', p: 'Tell me the idea, even if it has no shape yet.', nombre: 'Your name', email: 'Your email', marca: 'Brand or project (optional)', que: 'What you have in mind (optional)', tipos: ['Product', 'Event', 'Travel', 'Campaign', 'Something else'],
    pres: 'Budget (optional)', precios: ['Not defined yet', 'Under €1,000', '€1,000 to €3,000', '€3,000 to €8,000', 'Over €8,000'], idea: 'The idea', ideaPh: 'What you want to say, when you need it and where it will be seen.',
    enviar: 'Send', enviando: 'Sending…', ok: 'Sent. I’ll reply by email.', mal: 'It couldn’t be sent. Write to info@diegodpl.com and we’ll sort it out.', falta: 'Something is missing: check the marked fields.', priv: 'I only use your details to reply.', privL: 'Privacy (in Spanish)', directo: 'Or write to',
  },
  ficha: { cliente: 'Client', tipo: 'Type', formato: 'Delivered', hice: 'What I did', cierre: 'Let’s talk about your project', otra: 'Another film for MasMusculo', dice: 'Transcript (in Spanish)', todas: 'All the films' },
  kit: {
    h: 'For brands', intro: 'I direct, shoot and edit. I work with you from the first idea to final delivery.', serv: 'Services', faq: 'Common questions', desc: 'Services, way of working, usage rights and common questions. Diego DPL, director and filmmaker in Murcia, Spain.',
    s: [['Product film', 'Idea and script, shoot, edit and colour. Horizontal, vertical or both.'], ['Events and travel', 'One main film and the cuts we agree on.'], ['Campaign', 'Creative direction, references and several films with one language.'], ['Photography', 'Product, portrait and landscape in natural light.'], ['Collaboration on my channels', 'Content published on my profiles and labelled as advertising.']],
    f: [['Who shoots and edits?', 'I do: direction, shoot, edit and colour. You always speak to the person doing the work.'], ['What does it cost?', 'It depends on the scope: one film is not a campaign with several deliverables. Tell me what you need and I’ll prepare a quote.'], ['Can we use the film in paid media?', 'Yes, if we agree it beforehand. We put in writing where it runs, for how long and in which formats.'], ['How many rounds of changes are there?', 'We agree them with the schedule, before the shoot.'], ['Do you travel?', 'I’m based in Murcia and travel as the project needs. Costs are listed separately in the quote.'], ['How is advertising disclosed?', 'Paid work on my channels is labelled as advertising. I hold AUTOCONTROL’s basic training for influencers on Spanish advertising rules.'], ['What audience do you have?', 'A small community on Instagram and TikTok. If the collaboration runs on my channels, I’ll send you figures for each platform with their dates.']],
  },
  pie: { base: 'Murcia, Spain', marcas: 'For brands', priv: 'Privacy and cookies (in Spanish)', cookies: 'Cookie preferences' },
  ck: { p: 'I use Google Analytics to see how many people visit and where from. Only if you accept.', no: 'Reject', si: 'Accept', mas: 'More information' },
  pl: { play: 'Play', pausa: 'Pause', son: 'Mute', mudo: 'Unmute', full: 'Full screen', cerrar: 'Close', barra: 'Position in the film', cc: 'English subtitles', error: 'The video couldn’t be loaded.', alt: 'Open the video file' },
};
export const textos: Record<Lang, typeof es> = { es, en };

export const fotos: [string, string, string][] = [
  ['despues-del-esfuerzo', 'Corredor sentado en el suelo a contraluz, recuperando el aliento', 'Runner sitting on the ground in backlight, catching his breath'],
  ['el-desierto', 'Diego, diminuto en mitad de unos badlands, bajo un cielo enorme', 'Diego, tiny in the middle of the badlands under a huge sky'],
  ['baja-el-viento', 'Mar en calma al atardecer, con una isla en el horizonte', 'Calm sea at sunset with an island on the horizon'],
  ['a-pulmon', 'Contrapicado de un corredor con gorra, gafas de sol y chaleco de hidratación contra el cielo azul', 'Low-angle shot of a runner in cap, sunglasses and hydration vest against a blue sky'],
  ['sendero', 'Corredor de espaldas avanzando por un sendero entre matorral seco', 'Runner from behind on a trail through dry scrub'],
  ['casa-sierra', 'Diego sentado en la puerta de una casa abandonada en la sierra, al atardecer', 'Diego sitting in the doorway of an abandoned house in the mountains at sunset'],
  ['hora-azul', 'Corredor de espaldas en un camino de tierra antes del amanecer', 'Runner from behind on a dirt track before sunrise'],
  ['camino-al-anochecer', 'Vista aérea de un sendero serpenteando por una ladera al anochecer', 'Aerial view of a trail winding across a hillside at dusk'],
  ['cenital', 'Vista cenital de Diego corriendo por un sendero de tierra', 'Overhead view of Diego running along a dirt trail'],
];
