/* =====================================================================
   LLINAS — CONFIGURACIÓN. Aquí se edita todo el contenido del sitio.
   ===================================================================== */
window.CONFIG = {
  name: 'LLINAS',                         // PENDIENTE: confirmar firma
  coverWord: 'DESIGN',                    // palabra grande de la portada (la puerta se abre en su «N»)
  discipline: 'Fotografía',
  line: 'Toda imagen comienza antes de ser imagen.',
  lineEn: 'Every image begins before it is an image.',
  bio: 'Mis imágenes nacen de una pregunta, una sensación o un detalle que me hace mirar dos veces. Trabajo desde la abstracción: a veces basta con voltear una ciudad o reducir una palma a su silueta para que algo familiar se sienta distinto. Entre la fotografía y el diseño, busco darle a cada idea su forma más sencilla y dejar espacio para que quien la mire encuentre su propio significado.',
  bioEn: 'My images are born from a question, a feeling or a detail that makes me look twice. I work from abstraction: sometimes it is enough to turn a city upside down or reduce a palm tree to its silhouette for something familiar to feel different. Between photography and design, I try to give each idea its simplest form and leave room for whoever looks at it to find their own meaning.',                              
  contact: [                              // PENDIENTE: escribe el valor y aparece como enlace
    { id: 'mail', label: 'Correo', labelEn: 'Email', value: 'llinas.design@gmail.com', href: v => 'mailto:' + v },
    { id: 'igDesign', label: 'Instagram · Diseño', labelEn: 'Instagram · Design', value: '@llinas.design', href: v => 'https://www.instagram.com/' + v.replace(/^@/, '') + '/' },
    { id: 'igPhoto', label: 'Instagram · Fotografía', labelEn: 'Instagram · Photography', value: '@llinas.photography', href: v => 'https://www.instagram.com/' + v.replace(/^@/, '') + '/' },
    { id: 'linkedin', label: 'LinkedIn', labelEn: 'LinkedIn', value: 'llinasdesign', href: v => 'https://www.linkedin.com/in/' + v + '/' },
  ],

  playlist: {
    uri: 'spotify:playlist:38cGVey0pST4KJSu4la2oq',
    url: 'https://open.spotify.com/playlist/38cGVey0pST4KJSu4la2oq',
  },
  // Música del juego y del inicio (en bucle). 110 pulsos por minuto; el archivo
  // empieza en un tiempo fuerte y dura 592 pulsos exactos.
  music: { file: 'audio/llinas-intro.mp4', bpm: 110 },
  // Tempo del juego cuando se juega sin música (el mismo de la canción).
  defaultBpm: 110,
};

/* ---------------------------------------------------------------------
   PÁGINAS DEL PORTAFOLIO: una fotografía por página, a pantalla completa.
   Para agregar una foto: pon el archivo en img/ (ideal .webp o .jpg de 2000 px
   por el lado largo) y escribe su nombre en `src` SIN extensión de tamaño,
   p. ej. src: 'img/mi-foto.jpg'. Si `src` está vacío se muestra un espacio
   reservado con composición abstracta.
   La foto siempre se muestra completa, sin recortes y sin nada encima.
   layout: 'frame' (grande) · 'small' (pequeña, con mucho aire). Siempre centrada.
   bg: 'white' · 'black' · 'orange' · 'blue'
   anchor (opcional): 'right' pega la foto al borde derecho (para composiciones que salen por ese borde).
   words: palabras de las esquinas en inglés (modo oscuro) · wordsEs: en español (modo claro).
   name / nameEn: nombre en el índice (español / inglés).
   bgColor (opcional): color exacto del fondo, p. ej. el negro de la foto ('#030303'), para que la foto no se vea con marco.
   --------------------------------------------------------------------- */
window.PAGES = [
  { name: 'Ojo', nameEn: 'Eye', words: ['Love', 'Eye', 'Mirror'], wordsEs: ['Amor', 'Ojo', 'Espejo'], img: 'eye', layout: 'frame', bg: 'black', bgColor: '#040507',
    alt: 'Ojo en blanco y negro con un reflejo en la pupila, rodeado de un halo de luz' },
  { name: 'Coco', nameEn: 'Coconut', words: ['Die', 'Up', 'Beach'], wordsEs: ['Morir', 'Arriba', 'Playa'], img: 'palm', layout: 'small', bg: 'white',
    alt: 'Silueta negra de una palmera inclinada sobre fondo blanco' },
  { name: 'Cabeza', nameEn: 'Head', words: ['Blue', 'City', 'Down'], wordsEs: ['Azul', 'Ciudad', 'Abajo'], img: 'pool', layout: 'frame', bg: 'white',
    alt: 'Fotografía invertida: muro gris arriba, arena y agua azul de una piscina abajo' },
  { name: 'Frente', nameEn: 'Front', words: ['Head', 'Palace', 'Art'], wordsEs: ['Cabeza', 'Palacio', 'Arte'], img: 'skylight', layout: 'frame', bg: 'black', bgColor: '#030303',
    alt: 'Claraboya con retícula metálica vista desde abajo, con cielo y nubes' },
  { name: 'Vicio', nameEn: 'Vice', words: ['Lust', 'Cave', 'Lost'], wordsEs: ['Lujuria', 'Cueva', 'Perdido'], img: 'chandelier', layout: 'small', bg: 'black', bgColor: '#030303',
    alt: 'Lámpara de esferas rojas vista en ojo de pez contra un tragaluz' },
  { name: 'Vida', nameEn: 'Life', words: ['Life', 'Red', 'Sky'], wordsEs: ['Vida', 'Rojo', 'Cielo'], img: 'hen', layout: 'frame', bg: 'white',
    alt: 'Gallina roja sobre el pasto bajo un cielo azul intenso' },
  // PENDIENTE: palabras de la foto 07
  { name: 'Niño', nameEn: 'Child', words: ['Gradient', 'Baby Blue', 'Serenity'], wordsEs: ['Degradado', 'Azul bebé', 'Serenidad'], img: 'sky', layout: 'small', bg: 'white',
    alt: 'Círculo de cielo azul en degradado sobre fondo blanco' },
  // Fotos nuevas (carpeta «imagenes para agregar»). La 8 y la 9 van justo después de la 7.
  // PENDIENTE: las palabras de las esquinas de cada una.
  { name: 'Adulto', nameEn: 'Adult', words: ['Gradient', 'Green', 'Compassion'], wordsEs: ['Degradado', 'Verde', 'Compasión'], img: 'n08', layout: 'frame', bg: 'white', bgColor: '#ffffff', alt: 'Círculo verde en degradado sobre fondo blanco' },
  { name: 'Anciano', nameEn: 'Elder', words: ['Gradient', 'Orange', 'Passion'], wordsEs: ['Degradado', 'Naranja', 'Pasión'], img: 'n09', layout: 'frame', bg: 'white', bgColor: '#ffffff', alt: 'Círculo naranja y amarillo en degradado sobre fondo blanco' },
  { name: 'Pasado', nameEn: 'Past', words: ['Kid', 'Voice', 'Happy'], wordsEs: ['Niño', 'Voz', 'Feliz'], img: 'n01', layout: 'frame', bg: 'white', bgColor: '#ffffff', alt: 'Figura de juguete de un monstruo azul con cuernos sobre fondo blanco' },
  { name: 'Presente', nameEn: 'Present', words: ['Red', 'Peace', 'Love'], wordsEs: ['Rojo', 'Paz', 'Amor'], img: 'n02', layout: 'frame', bg: 'black', bgColor: '#000000', alt: 'Flor roja y naranja en forma de espiga sobre fondo oscuro' },
  { name: 'Olvido', nameEn: 'Oblivion', words: ['Mark', 'Wall', 'Graphite'], wordsEs: ['Marca', 'Muro', 'Grafito'], img: 'n03', layout: 'frame', bg: 'white', bgColor: '#ffffff', alt: 'Textura gris porosa en forma de mancha sobre fondo blanco' },
  { name: 'Miami', nameEn: 'Miami', words: ['Travel', 'Economy', 'Consumerism'], wordsEs: ['Viaje', 'Economía', 'Consumismo'], img: 'n04', layout: 'frame', bg: 'white', bgColor: '#ffffff', anchor: 'right', alt: 'Dos bloques de concreto y un plano azul que sale por el borde derecho, sobre blanco' },
  { name: 'Cruz', nameEn: 'Cross', words: ['Sky', 'Check', 'God'], wordsEs: ['Cielo', 'Visto bueno', 'Dios'], img: 'n05', layout: 'frame', bg: 'white', bgColor: '#ffffff', alt: 'Estructura de vigas de madera contra el cielo azul con nubes' },
  { name: 'Tunja', nameEn: 'Tunja', words: ['Obscurantist', 'Church', 'Escape'], wordsEs: ['Oscurantista', 'Iglesia', 'Escape'], img: 'n06', layout: 'frame', bg: 'black', bgColor: '#010101', alt: 'Ventana abierta desde un interior oscuro hacia tejados y montañas' },
  { name: 'Sal', nameEn: 'Salt', words: ['Rock', 'Religious', 'Grotto'], wordsEs: ['Roca', 'Religioso', 'Gruta'], img: 'n07', layout: 'frame', bg: 'black', bgColor: '#000000', alt: 'Forma ovalada azul luminosa sobre fondo negro' },
  { name: 'Nuevo', nameEn: 'New', words: ['Hierarchy', 'Sucker', 'Change'], wordsEs: ['Jerarquía', 'Ingenuo', 'Cambio'], img: 'n10', layout: 'frame', bg: 'black', bgColor: '#000000', alt: 'Escalera blanca bajo una franja roja, sobre fondo negro' },
  { name: 'Flores amarillas', nameEn: 'Yellow Flowers', words: ['Yellow', 'Flower', 'Born'], wordsEs: ['Amarillo', 'Flor', 'Nacer'], img: 'n11', layout: 'frame', bg: 'white', bgColor: '#ffffff', alt: 'Campo de flores naranjas de cempasúchil' },
  { name: 'Y medio', nameEn: 'And a Half', words: ['One', 'Half', 'Opportunity'], wordsEs: ['Uno', 'Mitad', 'Oportunidad'], img: 'n12', layout: 'frame', bg: 'black', bgColor: '#010101', alt: 'Pasillo oscuro inclinado con una ventana luminosa al fondo' },
];
