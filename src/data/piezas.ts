// Las piezas del portfolio. Para añadir una:
// 1) deja el vídeo en public/video/<id>.mp4 y un bucle corto en <id>-loop.mp4
// 2) deja la portada en src/assets/piezas/<id>.webp y tres fotogramas <id>-1/2/3.webp
// 3) añade el id en scripts/montaje.py y ejecuta `npm run montaje`
export type Lang = 'es' | 'en';
type T = Record<Lang, string>;
export interface Pieza {
  id: string; serie?: number; seg: number; vertical: boolean; titulo: T; sub: T; narra?: T; tipo: T; cliente: T;
  frase: T; alt: T; bloques: { t: T; p: Record<Lang, string[]> }[]; hice: Record<Lang, string[]>; formato: T; stills: Record<Lang, string[]>;
  fecha: string; // publicación (AAAA-MM-DD), según la web anterior
  subs?: boolean; // public/subs/<id>.en.vtt
  dice?: string[]; // transcripción en español
}

const H = { idea: { es: 'La pregunta', en: 'The question' }, enc: { es: 'El encargo', en: 'The brief' }, dec: { es: 'La decisión', en: 'The decision' }, papel: { es: 'Mi papel', en: 'My part' } };

export const piezas: Pieza[] = [
  {
    id: 'mi-camino-02', serie: 2, seg: 103.6, vertical: false, fecha: '2026-12-25', subs: true,
    titulo: { es: 'La prisa', en: 'The rush' }, sub: { es: 'Mi camino, episodio 2', en: 'Mi camino, episode 2' },
    tipo: { es: 'Serie documental', en: 'Documentary series' }, cliente: { es: 'Proyecto propio', en: 'Personal project' },
    frase: {
      es: 'Una noche de series en la pista hasta acabar en el suelo. Después, un secano vacío para decir lo que la pista no deja oír.',
      en: 'A night of intervals on the track until I end up on the ground. Then an empty dry field, to say what the track drowns out.',
    },
    alt: { es: 'Diego, desenfocado a la izquierda, mira hacia un monte de roca que se levanta sobre un secano', en: 'Diego, out of focus on the left, looks towards a rocky hill rising over a dry almond field' },
    bloques: [
      { t: H.idea, p: { es: ['El primer capítulo preguntaba por qué hago esto. El segundo habla de cómo lo estoy haciendo: con prisa. Intentando llegar a todo y a todos, siempre pensando en lo que falta, en lo siguiente, en si estoy haciendo suficiente.'], en: ['The first episode asked why I do this. The second is about how I’m doing it: in a rush. Trying to get to everything and everyone, always thinking about what’s missing, what’s next, whether I’m doing enough.'] } },
      { t: H.dec, p: { es: ['Está partido en dos a propósito. La primera mitad es una noche de series, rodada con el obturador lento y la cámara encima, hasta acabar tumbado en el suelo. Ahí entra la única frase de esa parte: necesito parar.', 'La segunda mitad es lo contrario: coche, un camino recto entre campos de secano, un monte al fondo y la voz, por fin despacio.'], en: ['It’s split in two on purpose. The first half is a night of intervals, shot with a slow shutter and the camera right on me, until I end up lying on the ground. That’s where the only line of that part comes in: I need to stop.', 'The second half is the opposite: a car, a straight road through dry fields, a hill in the distance and the voice, slow at last.'] } },
      { t: H.papel, p: { es: ['Lo he dirigido, rodado y montado yo, con cámara en mano en la pista, y trípode y dron en el campo.'], en: ['I directed, shot and edited it, handheld on the track, with a tripod and a drone in the fields.'] } },
    ],
    hice: { es: ['Dirección', 'Cámara y dron', 'Voz', 'Edición y color'], en: ['Direction', 'Camera and drone', 'Voice', 'Edit and colour'] }, formato: { es: 'Horizontal 3:2', en: 'Horizontal 3:2' },
    stills: { es: ['Los ojos de Diego reflejados en el retrovisor del coche', 'Diego corriendo una serie en la pista de atletismo de noche, bajo los focos', 'Diego sentado solo en la grada vacía de la pista, de noche'], en: ['Diego’s eyes reflected in the car’s rear-view mirror', 'Diego running an interval on the track at night, under floodlights', 'Diego sitting alone in the empty stands at night'] },
    dice: ['Necesito parar.', 'Estoy intentando llegar a todo, a todos, siempre pensando en lo que falta, en lo siguiente, en si estoy haciendo suficiente. Esa prisa me acompaña todo el rato, incluso cuando paro.', 'Llevo mucho tiempo intentando ser muchas cosas, pero me doy cuenta de que no estoy. Quiero estar, estar presente, poder quedarme aquí un rato sin pensar en lo que viene después.'],
  },
  {
    id: 'mi-camino', serie: 1, seg: 133.8, vertical: false, fecha: '2026-12-01', subs: true,
    titulo: { es: 'El principio', en: 'The beginning' }, sub: { es: 'Mi camino, episodio 1', en: 'Mi camino, episode 1' },
    tipo: { es: 'Serie documental', en: 'Documentary series' }, cliente: { es: 'Proyecto propio', en: 'Personal project' },
    frase: { es: 'Una mañana cualquiera y una pregunta delante del micro: por qué hago esto.', en: 'An ordinary morning and one question in front of the microphone: why do this at all.' },
    alt: { es: 'Un corredor diminuto se acerca por un camino de tierra bajo un árbol grande, a pleno sol', en: 'A tiny runner approaches along a dirt road under a large tree in full sun' },
    bloques: [
      { t: H.idea, p: { es: ['No es un diario de entrenamientos. Es el intento de contestar, capítulo a capítulo, a la pregunta que abre este primero: por qué hago esto.'], en: ['This isn’t a training diary. It’s an attempt to answer, episode by episode, the question that opens this first one: why am I doing this.'] } },
      { t: H.dec, p: { es: ['Empieza donde empieza cualquier día: la persiana, el baño, el coche. Después, delante del micro, lo que cuesta más decir que correr: que llevo mucho tiempo buscando que me acepten.', 'El capítulo termina sin respuesta a propósito.'], en: ['It starts where any day starts: the blinds, the bathroom, the car. Then, in front of the microphone, the part that’s harder to say than to run: that I’ve spent a long time looking to be accepted.', 'The episode ends without an answer on purpose.'] } },
      { t: H.papel, p: { es: ['Lo he dirigido, rodado y montado yo. Cámara en trípode para las rutinas, dron para la escala y una entrevista a una sola luz.'], en: ['I directed, shot and edited it. Tripod for the routines, a drone for scale and an interview lit with a single light.'] } },
    ],
    hice: { es: ['Dirección', 'Cámara y dron', 'Entrevista', 'Edición y color'], en: ['Direction', 'Camera and drone', 'Interview', 'Edit and colour'] }, formato: { es: 'Horizontal 3:2', en: 'Horizontal 3:2' },
    stills: { es: ['Silueta de Diego levantando la persiana de su habitación al amanecer', 'Diego delante del espejo del baño, preparándose antes de salir', 'Diego conduciendo, de perfil, con la luz de la mañana entrando por la ventanilla'], en: ['Diego’s silhouette raising the blinds at dawn', 'Diego at the bathroom mirror, getting ready to leave', 'Diego driving, in profile, with morning light through the window'] },
    dice: ['Me he dado cuenta de que en general, en mi vida, he intentado siempre buscar ser aceptado y querido por las personas, y he dejado de verme a mí.', 'Llegar a correr un maratón como es el de Londres implica un largo camino: correr solo, cambios y sacrificios. Y creo que ese también es el camino que quiero recorrer personalmente. Pues para aceptarme, para comprenderme y, sobre todo, para respetarme.', '[Rótulo] ¿Entonces, para quién lo haces?', 'Y pues esa es la gran pregunta. La verdad que todavía no tengo respuesta, y es realmente lo que me gustaría descubrir al final de todo: para quién es esto. Ojalá sea para mí.'],
  },
  {
    id: 'maltodextrina', seg: 26, vertical: false, fecha: '2026-12-21',
    titulo: { es: 'Maltodextrina', en: 'Maltodextrin' }, narra: { es: 'Antes de salir', en: 'Before heading out' }, sub: { es: 'MasMusculo', en: 'MasMusculo' },
    tipo: { es: 'Anuncio', en: 'Commercial' }, cliente: { es: 'MasMusculo', en: 'MasMusculo' },
    frase: { es: 'Báscula, cacito, bidón y a la pista.', en: 'Scale, scoop, flask, and off to the track.' },
    alt: { es: 'Una mano vierte un cacito de maltodextrina en un bidón blando, con la bolsa de MasMusculo desenfocada', en: 'A hand pours a scoop of maltodextrin into a soft flask, with the MasMusculo bag out of focus' },
    bloques: [
      { t: H.enc, p: { es: ['Un anuncio para la maltodextrina de MasMusculo. Es un polvo blanco en una bolsa: por sí sola no dice nada.'], en: ['A commercial for MasMusculo’s maltodextrin. It’s white powder in a bag: on its own it says nothing.'] } },
      { t: H.dec, p: { es: ['Lo interesante es el gesto de prepararla, así que el anuncio es ese gesto. Báscula a cero, un cacito, el bidón blando y el tapón.', 'La cocina está rodada muy cerca y con una luz roja que saca el producto del blanco de catálogo. Entre plano y plano se cuelan la carretera al atardecer y la pista de noche: para qué se prepara todo eso.'], en: ['What’s interesting is the act of preparing it, so the film is that act. Scale to zero, one scoop, the soft flask and the cap.', 'The kitchen is shot very close, under a red light that takes the product away from catalogue white. Between shots you glimpse the road at dusk and the track at night: what all of it is for.'] } },
      { t: H.papel, p: { es: ['Idea, rodaje, edición y color son míos. Es la tercera pieza para MasMusculo y la primera en horizontal.'], en: ['Idea, shoot, edit and colour are mine. It’s the third film for MasMusculo and the first in horizontal.'] } },
    ],
    hice: { es: ['Idea y guion', 'Rodaje', 'Edición y color'], en: ['Idea and script', 'Shoot', 'Edit and colour'] }, formato: { es: 'Horizontal 3:2', en: 'Horizontal 3:2' },
    stills: { es: ['Primer plano de unas manos cerrando el tapón de un bidón blando', 'Un cacito con maltodextrina sobre una báscula de cocina', 'Un corredor baja por una carretera de montaña entre pinos al atardecer'], en: ['Close-up of hands closing the cap of a soft flask', 'A scoop of maltodextrin on a kitchen scale', 'A runner on a mountain road among pines at dusk'] },
  },
  {
    id: 'proteina', seg: 27.2, vertical: true, fecha: '2026-11-15',
    titulo: { es: 'Proteína', en: 'Protein' }, narra: { es: 'Mientras gira la lavadora', en: 'While the washing machine spins' }, sub: { es: 'MasMusculo', en: 'MasMusculo' },
    tipo: { es: 'Anuncio', en: 'Commercial' }, cliente: { es: 'MasMusculo', en: 'MasMusculo' },
    frase: { es: 'Lo que tarda el lavado es lo que dura el batido.', en: 'The wash takes as long as the shake.' },
    alt: { es: 'Diego visto desde dentro del tambor de la lavadora, sacando la ropa de entrenar', en: 'Diego seen from inside the washing machine drum, taking out his running kit' },
    bloques: [
      { t: H.enc, p: { es: ['Un anuncio para la proteína de MasMusculo. La proteína no se toma en el gimnasio de los anuncios: se toma en casa, sudado, mientras gira la lavadora.'], en: ['A commercial for MasMusculo’s protein. Nobody drinks protein in the gym you see in adverts: you drink it at home, sweaty, while the washing machine spins.'] } },
      { t: H.dec, p: { es: ['La rutina da la duración. Llegas de entrenar, la ropa va al tambor, y el rato que tarda el lavado es el del batido. Un solo plano fijo en la mesa deja la bolsa siempre a la vista sin señalarla.', 'Para el cierre, la cámara acaba dentro del tambor: la rutina vuelve a empezar.'], en: ['The routine sets the length. You get home, the kit goes in the drum, and the wash takes as long as the shake. A single locked shot of the table keeps the bag in view without pointing at it.', 'For the ending, the camera is inside the drum: the routine starts again.'] } },
      { t: H.papel, p: { es: ['Idea, rodaje, edición y color son míos. Rodada en casa, con luz natural. Es la primera de las tres piezas para MasMusculo.'], en: ['Idea, shoot, edit and colour are mine. Shot at home, in natural light. It’s the first of the three films for MasMusculo.'] } },
    ],
    hice: { es: ['Idea y guion', 'Rodaje', 'Edición y color'], en: ['Idea and script', 'Shoot', 'Edit and colour'] }, formato: { es: 'Vertical 9:16', en: 'Vertical 9:16' },
    stills: { es: ['Una lavadora en marcha con la ropa de entrenar dentro', 'Diego sentado a la mesa echando proteína en una taza, con la bolsa de MasMusculo al lado', 'Diego bebiendo el batido mientras mira el móvil, con la bolsa de proteína en la mesa'], en: ['A washing machine running with training kit inside', 'Diego at the table adding protein to a mug, the MasMusculo bag beside him', 'Diego drinking the shake while looking at his phone, the bag on the table'] },
  },
  {
    id: 'geles', seg: 26.1, vertical: true, fecha: '2026-11-22',
    titulo: { es: 'Geles', en: 'Energy gels' }, narra: { es: 'En mitad de la carrera', en: 'Halfway through the run' }, sub: { es: 'MasMusculo', en: 'MasMusculo' },
    tipo: { es: 'Anuncio', en: 'Commercial' }, cliente: { es: 'MasMusculo', en: 'MasMusculo' },
    frase: { es: 'El gel sale en el kilómetro en el que hace falta.', en: 'The gel comes out at the kilometre you need it.' },
    alt: { es: 'Un corredor con camiseta azul cruza corriendo un arco de piedra en una calle del centro de Murcia', en: 'A runner in a blue shirt runs through a stone archway in central Murcia' },
    bloques: [
      { t: H.enc, p: { es: ['Un anuncio para los geles de MasMusculo. Un gel no se entiende en una mesa de producto: se entiende en el kilómetro en el que hace falta.'], en: ['A commercial for MasMusculo’s energy gels. A gel makes no sense on a product table: it makes sense at the kilometre you need it.'] } },
      { t: H.dec, p: { es: ['El anuncio es una tirada por el centro de Murcia (semáforo, arco de piedra, el río) y el gel aparece cuando tocaría tomarlo de verdad. Abre entrando en el cinturón y cierra con el gesto de tomarlo sin parar del todo.', 'Entre medias, planos cortos y movimiento real: nada de posar con el producto mirando a cámara.'], en: ['The film is a run across the centre of Murcia (traffic light, stone archway, the river) and the gel shows up when you’d really take one. It opens with the gel going into the belt and closes with taking it without quite stopping.', 'In between, short shots and real movement: no posing with the product to camera.'] } },
      { t: H.papel, p: { es: ['Idea, rodaje, edición y color son míos. Rodado en una mañana y pensado desde el principio para vertical, que es donde se iba a ver.'], en: ['Idea, shoot, edit and colour are mine. Shot in one morning and planned for vertical from the start, because that’s where it would be seen.'] } },
    ],
    hice: { es: ['Idea y guion', 'Rodaje', 'Edición y color'], en: ['Idea and script', 'Shoot', 'Edit and colour'] }, formato: { es: 'Vertical 9:16', en: 'Vertical 9:16' },
    stills: { es: ['Primer plano de unas manos guardando un gel energético en el cinturón de correr', 'Corredor con camiseta azul pasando bajo un puente de piedra junto al río', 'Corredor con gorra tomándose un gel a mitad de la tirada'], en: ['Close-up of hands tucking a gel into a running belt', 'Runner in a blue shirt passing under a stone bridge by the river', 'Runner in a cap taking a gel mid-run'] },
  },
];

export const pieza = (id: string) => piezas.find((p) => p.id === id)!;
export const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;
