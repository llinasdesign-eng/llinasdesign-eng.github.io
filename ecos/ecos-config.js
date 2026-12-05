/* =====================================================================
   ECOS DE OLVIDO — CONTENIDO DE LA SECCIÓN. Aquí se edita todo.
   Cada texto va en español (es) e inglés (en).
   ===================================================================== */
window.ECOS = {
  saga: { es: 'Ecos de olvido', en: 'Echoes of Oblivion' },
  author: 'Juan Camilo Llinás',

  // Frases de la entrada: una por cada toque al círculo.
  echoes: [
    { es: 'Amar es quedarse, aunque ya no se esté.', en: 'To love is to stay, even when you are no longer here.' },
    { es: 'El amor que elijas será la forma que tome tu alma.', en: 'The love you choose will be the shape your soul takes.' },
    { es: 'Las historias no son de quien las escribe. Son de quien se queda en ellas.', en: 'Stories don’t belong to the one who writes them. They belong to whoever stays in them.' },
  ],

  // Los tres libros. available: true = a la venta. color: el acento de su portada.
  // Cuando tengas las portadas de II y III: pon available, color y cover.
  books: [
    { n: 'I', title: { es: 'Reflejo', en: 'Reflection' }, color: '#D16E00', available: true,
      line: { es: 'Un hombre, una silla de mimbre y un jardín que no sabe si existe.', en: 'A man, a wicker chair and a garden he’s not sure exists.' } },
    { n: 'II', title: { es: 'Juicio', en: 'Judgment' }, color: '', available: false,
      line: { es: 'Todo lo que hiciste vuelve a preguntar por ti.', en: 'Everything you did comes back asking for you.' } },
    { n: 'III', title: { es: 'Silencio', en: 'Silence' }, color: '', available: false,
      line: { es: 'Lo que no se dijo también deja eco.', en: 'What was never said leaves an echo too.' } },
  ],

  // Sinopsis de ECOS I (cada elemento es un párrafo).
  synopsis: {
    es: [
      'Elías despierta en una silla de mimbre frente a un jardín que no recuerda. Un niño de ocho años lo llama papá. Entre las páginas de un libro que ya no sabe leer, asoma una pluma blanca.',
      'Entre pasillos de hospital, relojes que no avanzan y recuerdos que llegan en desorden, Elías intenta armar su vida como quien recoge los pedazos de un espejo: cada fragmento refleja algo distinto, y ninguno lo muestra todo.',
      'Reflejo es el primer libro de Ecos de olvido, una saga sobre la memoria, el amor y lo que queda de nosotros cuando ya no estamos seguros de quiénes fuimos.',
    ],
    en: [
      'Elías wakes up in a wicker chair facing a garden he doesn’t remember. An eight-year-old boy calls him Dad. Between the pages of a book he can no longer read, a white feather peeks out.',
      'Through hospital hallways, clocks that don’t move and memories that arrive out of order, Elías tries to piece his life together like someone gathering the shards of a mirror: each fragment reflects something different, and none of them shows it all.',
      'Reflection is the first book of Echoes of Oblivion, a saga about memory, love and what remains of us when we’re no longer sure who we were.',
    ],
  },
  facts: { es: 'Libro digital · PDF · 153 páginas · En español', en: 'Digital book · PDF · 153 pages · In Spanish' },
  englishNote: 'Currently available in Spanish. English edition coming soon.',

  // Dónde leerlo. Para activar una tienda, escribe su enlace en url.
  stores: [
    { name: 'Hotmart', url: 'https://pay.hotmart.com/M108792631M?src=llinasweb' },
    { name: 'Amazon Kindle', url: '' },
    { name: { es: 'Google Play Libros', en: 'Google Play Books' }, url: '' },
    { name: 'Apple Books', url: '' },
    { name: { es: 'Libro impreso', en: 'Print edition' }, url: '' },
  ],
  playlist: 'https://open.spotify.com/playlist/5yDM1cY87oVaHpCVDDiMAU',

  // Anticipo. Texto con *cursiva* y ⁂ para cambio de escena.
  prologue: {
    title: { es: 'Prólogo', en: 'Prologue' },
    es: `Me llamo Elías. O al menos, así me llamaron durante el tiempo que estuve aquí.

No sé quién sostiene el lápiz mientras escribo esto. A veces siento que es mi mano, la de las uñas cortas y los nudillos gruesos de tanto partir hueso en un mostrador. A veces siento que es otra mano, más joven, que se detiene entre una palabra y la siguiente para mirar hacia un rincón, como quien consulta a alguien.

Da igual. Las historias no son de quien las escribe. Son de quien se queda en ellas.

Crecí creyendo que la muerte llegaba al final, como llega la cuenta en un restaurante: uno come, conversa, se ríe, y cuando ya no queda nada en el plato aparece un señor de corbatín con un papelito doblado. Así me lo enseñaron. Así lo creí durante años. La muerte estaba adelante, en algún mañana que nadie se atrevía a nombrar, y uno caminaba hacia ella despacio, distraído, mirando vitrinas.

No es así.

La muerte no llega. La muerte está. Está en la pluma que uno guarda entre las páginas de un libro para no perder la línea. Está en la cáscara de una naranja que cae entera al piso de la cocina. Está en la voz de un niño que grita tu nombre desde un patio, y en el día en que ese patio queda en silencio. Está en los relojes que uno deja de mirar.

Lo que viene ahora no es una historia en orden. La memoria no tiene orden; la memoria es un cajón al que alguien le dio vuelta. Hay cosas que pasaron antes y las vas a leer después. Hay cosas que todavía no han pasado y ya las vas a ver. Hay un jardín que no sé si existe. Hay un niño que me llama papá y que nunca crece.

Si en algún momento te pierdes, no te preocupes.

Yo también me perdí. Y aquí sigo.`,
    en: `My name is Elías. Or at least, that’s what they called me for the time I was here.

I don’t know who is holding the pencil while I write this. Sometimes I feel it’s my hand, the one with the short nails and the knuckles thickened from years of splitting bone at a butcher’s counter. Sometimes I feel it’s another hand, younger, that stops between one word and the next to glance toward a corner, like someone checking with somebody.

It doesn’t matter. Stories don’t belong to the one who writes them. They belong to whoever stays in them.

I grew up believing death came at the end, the way the check comes at a restaurant: you eat, you talk, you laugh, and when there’s nothing left on the plate a man in a bow tie appears with a folded slip of paper. That’s how I was taught. That’s what I believed for years. Death was up ahead, in some tomorrow no one dared to name, and you walked toward it slowly, distracted, looking at shop windows.

It isn’t like that.

Death doesn’t arrive. Death is. It’s in the feather you keep between the pages of a book so you won’t lose your line. It’s in the orange peel that falls in one piece onto the kitchen floor. It’s in the voice of a child calling your name from a courtyard, and in the day that courtyard goes quiet. It’s in the clocks you stop looking at.

What comes now is not a story told in order. Memory has no order; memory is a drawer someone turned upside down. There are things that happened before and you’ll read them after. There are things that haven’t happened yet and you’ll already see them. There is a garden I’m not sure exists. There is a boy who calls me Dad and never grows up.

If at some point you get lost, don’t worry.

I got lost too. And I’m still here.`,
  },

  chapter: {
    label: { es: 'Fragmentos · 01', en: 'Fragments · 01' },
    title: { es: 'El jardín de los olvidos', en: 'The Garden of Forgotten Things' },
    es: `La silla es de mimbre y cruje cuando me acomodo. Eso lo sé con el cuerpo antes que con la cabeza: cuando uno ha pasado mucho tiempo en una silla, la silla aprende a decirte cosas. Esta me dice que estoy más flaco que antes. Que me siento más hacia la izquierda, porque la rodilla derecha ya no dobla bien. Que llevo horas aquí.

Hay una ventana grande, de vidrio limpio, y del otro lado hay un jardín.

Es un jardín bonito, aunque un poco triste. Hojas amarillas y rojizas en el suelo, enredadas en las raíces de unos árboles viejos que tienen las ramas torcidas como manos de abuelo. En el centro hay una fuente de piedra, seca, con una mancha verde donde antes caía el agua. Alguna vez esa fuente debió hacer ruido. Ahora solo la rodea el viento.

No sé cuánto hace que miro ese jardín. Sé que el sol está en el mismo lugar desde que me senté.

Tengo un libro en las piernas. La portada está gastada en las esquinas, como se gastan las cosas que uno ha tocado mucho, y entre las páginas asoma la punta blanca de una pluma. La saco con cuidado. Es gris, pequeña, de paloma tal vez, con el borde un poco despeinado. La giro entre los dedos y algo se me mueve adentro, como cuando uno pasa por una calle donde vivió hace años y no sabe todavía por qué le dio frío.

Abro el libro donde estaba la pluma. Leo una línea. Leo otra. Las palabras están ahí, en su orden, pero no me dicen nada. Es como leer la letra de un amigo en una carta que no era para mí.

Cierro el libro y vuelvo a meter la pluma, en el mismo lugar. Eso sí lo sé hacer.

⁂

Afuera, en el jardín, hay un niño.

No lo vi llegar. Está en cuclillas junto a la fuente, descalzo, con las rodillas raspadas, revolviendo las hojas secas con una ramita. Tiene el pelo negro y desordenado, la piel muy blanca, las mejillas coloradas como si hubiera corrido. Recoge una piedra, la mira, la bota. Recoge otra cosa, la mira contra la luz, la guarda en el bolsillo de la pantaloneta.

Conozco esa manera de agacharse. Esa manera de mirar el piso como si el piso tuviera algo que decir.

El niño levanta la cabeza y me ve a través del vidrio. Sonríe. Le falta un diente de adelante.

Se levanta y viene corriendo. No oigo la puerta, no oigo los pasos sobre la grava, pero de repente está a mi lado, adentro, con olor a tierra mojada y a sol, con una pluma blanca en la mano.

—Papá, mira —dice—. La encontré al lado de la fuente. Es bonita, ¿cierto?

Papá.

Me la entrega. Es una pluma larga, curva, más blanca que el papel. La tomo como se toma algo que se puede romper. Al tocarla me llega una imagen: una biblioteca pequeña, de madera oscura, con libros acostados porque ya no cabían parados, y en cada libro una pluma asomando entre las hojas como una lengüita.

—Gracias, mijo —le digo.

Me sale solo. La palabra *mijo* me sale sola, como sale el *amén* en una iglesia aunque uno haya dejado de ir. Y en cuanto la digo, algo adentro de mí se pone de pie y dice: *no*. No es eso. No es así. Hay algo aquí que no cuadra.

El niño no lo nota. Se ríe, contento, y sale corriendo otra vez hacia el jardín.

Lo miro a través del vidrio. Tiene ocho años. No sé por qué lo sé con tanta seguridad, pero lo sé: tiene ocho años. No siete ni nueve. Ocho. Lo sé como sé mi nombre, y mi nombre es casi lo único que todavía sé.

⁂

Cierro los ojos un momento. Solo un momento.

Cuando los abro, el jardín no está.

Hay un pasillo largo, blanco, con piso de baldosa y una luz que tiembla en el techo. Huele a desinfectante. Al fondo hay un reloj redondo en la pared, de esos de colegio, con números negros, y las manecillas no se mueven. Me pongo de pie. Me pongo de pie sin que me duela la rodilla, y eso me asusta más que el pasillo.

Me miro las manos. No son las mías. Son más jóvenes, más gruesas, con una cicatriz en la base del pulgar izquierdo, una línea blanca y recta, de cuchillo. Las cierro. Las abro. Me obedecen.

Al fondo del pasillo una puerta se abre con un quejido y sale un niño corriendo. Descalzo. No hace ruido contra la baldosa. Se detiene y me mira. Tiene la cara en sombra, pero los ojos le brillan.

—Papá —dice.

Quiero contestarle y no me sale la voz. Doy un paso hacia él. Él da un paso hacia atrás, sin miedo, como en un juego. Doy otro. Parpadeo.`,
    en: `The chair is wicker and it creaks when I settle in. I know that with my body before I know it with my head: when you’ve spent a long time in a chair, the chair learns to tell you things. This one tells me I’m thinner than before. That I sit more to the left, because my right knee doesn’t bend well anymore. That I’ve been here for hours.

There’s a large window, clean glass, and on the other side there’s a garden.

It’s a pretty garden, if a little sad. Yellow and reddish leaves on the ground, tangled in the roots of old trees with branches crooked like a grandfather’s hands. In the middle there’s a stone fountain, dry, with a green stain where the water used to fall. Once, that fountain must have made a sound. Now only the wind goes around it.

I don’t know how long I’ve been looking at that garden. I know the sun has been in the same place since I sat down.

There’s a book on my lap. The cover is worn at the corners, the way things wear when you’ve touched them a lot, and the white tip of a feather peeks out from between the pages. I take it out carefully. It’s gray, small, a dove’s maybe, its edge a little ruffled. I turn it between my fingers and something shifts inside me, the way it does when you walk down a street where you lived years ago and don’t yet know why you suddenly felt cold.

I open the book where the feather was. I read a line. I read another. The words are there, in their order, but they say nothing to me. It’s like reading a friend’s handwriting in a letter that wasn’t meant for me.

I close the book and put the feather back, in the same place. That much I know how to do.

⁂

Outside, in the garden, there’s a boy.

I didn’t see him arrive. He’s crouched by the fountain, barefoot, knees scraped, stirring the dry leaves with a twig. His hair is black and messy, his skin very pale, his cheeks flushed as if he’d been running. He picks up a stone, looks at it, tosses it away. He picks up something else, holds it up to the light, puts it in the pocket of his shorts.

I know that way of crouching. That way of looking at the ground as if the ground had something to say.

The boy raises his head and sees me through the glass. He smiles. He’s missing a front tooth.

He gets up and comes running. I don’t hear the door, I don’t hear his steps on the gravel, but suddenly he’s beside me, inside, smelling of wet earth and sun, with a white feather in his hand.

“Dad, look,” he says. “I found it by the fountain. It’s pretty, right?”

Dad.

He hands it to me. It’s a long feather, curved, whiter than paper. I take it the way you take something that can break. When I touch it, an image comes to me: a small library of dark wood, books lying flat because they no longer fit standing up, and in every book a feather peeking out between the pages like a little tongue.

“Thank you, son,” I tell him.

It just comes out. The word *son* comes out on its own, the way *amen* comes out in a church even if you stopped going long ago. And as soon as I say it, something inside me stands up and says: *no*. That’s not it. That’s not how it is. Something here doesn’t add up.

The boy doesn’t notice. He laughs, happy, and runs back out into the garden.

I watch him through the glass. He’s eight years old. I don’t know why I’m so sure of it, but I know: he’s eight. Not seven, not nine. Eight. I know it the way I know my name, and my name is almost the only thing I still know.

⁂

I close my eyes for a moment. Just a moment.

When I open them, the garden is gone.

There’s a long hallway, white, with a tiled floor and a light that flickers on the ceiling. It smells of disinfectant. At the far end there’s a round clock on the wall, the kind they have in schools, with black numbers, and the hands don’t move. I stand up. I stand up without my knee hurting, and that frightens me more than the hallway.

I look at my hands. They aren’t mine. They’re younger, thicker, with a scar at the base of the left thumb, a straight white line, from a knife. I close them. I open them. They obey me.

At the end of the hallway a door opens with a groan and a boy comes running out. Barefoot. He makes no sound against the tiles. He stops and looks at me. His face is in shadow, but his eyes are shining.

“Dad,” he says.

I want to answer him and my voice won’t come. I take a step toward him. He takes a step back, without fear, as if it were a game. I take another. I blink.`,
  },
};
