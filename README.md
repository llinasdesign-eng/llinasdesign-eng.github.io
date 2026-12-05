# LLINAS — portafolio web (v2)

Sitio estático, sin compilación: `index.html`, `styles.css`, `js/` e `img/`.

## Recorrido
1. **Entrada**: fondo blanco con un círculo naranja grande en el centro y la pregunta «¿Cómo quieres jugar?» (con música / sin música). Al elegir, cada toque hace que el círculo suelte una onda; solo los toques que caen en el pulso dejan un punto negro alrededor. Con 8 puntos, el círculo absorbe los puntos girando y aparece encima una animación de toque («Toca para empezar»). Al tocarlo, el círculo se encoge hasta convertirse en la pelota y llega un mini tutorial animado: un toque en celular, o clic y barra espaciadora en computador. Hay que hacer saltar la pelota una vez («¡Así!») y empieza el juego. Con música, arranca en la siguiente frase de la canción.
2. **Juego**: los cambios de color de cada sección caen en las frases de la canción (cada 16 pulsos). La línea recta aparece a medida que la pelota avanza. Se ve detrás de ella con sus distancias marcadas como en una regla, se desvanece debajo y no existe adelante, así que los obstáculos y la pelota parecen flotar. La pelota es plana, de un solo color, y deja una estela al moverse. Son 96 pulsos en 6 secciones. Al final el camino se detiene y la única puerta queda pegada al muro derecho (negra, abierta y con el fondo naranja); la pelota entra, se queda quieta adentro (mismo tamaño y color) y la puerta se cierra. Al tocar una esfera en el aire salta un «DESIGN» relleno, como un plop. Se salta con un toque, Espacio, ↑ o Enter, y Esc lleva al portafolio. El puntaje se ve al terminar, en la portada.
3. **Jugar de nuevo**: los botones «Jugar ↻» (barra), «Jugar de nuevo» (portada) y «Jugar de nuevo» (Contacto). El récord se guarda en el navegador.
4. **Portafolio con scroll cinematográfico**: cada foto queda fija mientras aparece y se va con un desvanecido lento, al ritmo de la rueda, y hace un leve zoom mientras giras del mouse (desplazamiento suave). Si giras la rueda rápido, avanza más y las fotos se muestran sin desvanecido. Las fotos van completas, centradas y sin nada encima; al tocarlas se amplían. En la portada, LLINAS se reduce al bajar.
5. **Puerta en la «N» y pelota azul**: al llegar al portafolio, la palabra grande de la portada («DESIGN», editable en `CONFIG.coverWord`) se ve completa y debajo, al centro, salen ondas naranjas que invitan a tocar. En la primera interacción (rueda, toque, tecla o scroll), se abre una puerta en la «N» y sale la pelota azul. La puerta se cierra y la palabra vuelve a quedar completa, sin marcas. La pelota se mueve siempre despacio por todo el portafolio, rebota en los bordes y huye del cursor (o del dedo). **Easter egg**: si tocas la puerta invisible de la «N», la pelota vuelve volando en arco, entra y la puerta se cierra; queda guardada hasta que vuelvas a tocar la puerta.
6. **Círculo que palpita** (abajo a la derecha): late con la música. Con dos toques seguidos sube al inicio del portafolio (la portada). Volver al principio de toda la experiencia es solo del logo LLINAS. Con un toque abre un menú con el control de música (reproducir, silenciar, volumen), Contacto, Instagram · Diseño, Instagram · Fotografía y la playlist de Spotify.

## Editar
Todo está en `js/config.js`:
- **Agregar una foto**: copia el archivo a `img/` (ideal .webp o .jpg de 2000 px por el lado largo). Luego, en una de las páginas de espacio de `PAGES`, escribe `src: 'img/archivo.jpg'`, `words: ['Uno','Dos','Tres']` y `alt: 'descripción de la foto'`. También puedes cambiar `layout` (frame o small) y `bg` (white, black, orange o blue).
- **Contacto e Instagram**: en `CONFIG.contact` ya están @llinas.design y @llinas.photography; falta el correo. Aparecen en Contacto y en el menú del círculo.
- **Biografía y firma**: `CONFIG.bio` y `CONFIG.name`.
- **Más dificultad o duración del juego**: los patrones `BARS` en `js/game.js` (B = bloque, T = alto, O = esfera, . = vacío). Cada fila equivale a 16 pulsos.

## Enlaces directos
`#inicio`, `#f01` … `#f19`, `#sobre` y `#contacto` abren la página sin pasar por el juego.

## Música y sincronización
- Archivo: `audio/llinas-intro.mp4` (tu tema, AAC a 96 kbps, unos 4 MB). Va a 110 pulsos por minuto. Lo recorté para que empiece justo en un tiempo fuerte (2,114 s del original) y dure 592 pulsos exactos (322,9 s), así el bucle no se sale del compás.
- Suena en bucle. Empieza al elegir «Con música».
- **Juego**: se entra con 8 toques a tiempo. Con música, cada toque se compara con el pulso real de la canción. El juego arranca en la siguiente frase (cada 16 pulsos), así cada cambio de color coincide con la música y cada obstáculo cae en un pulso. Sin música, el tempo sale de los toques.
- **Latidos**: mientras suena, el sitio analiza el audio en tiempo real. El círculo de música late con los bajos (30–110 Hz: bombo y sub) y el punto de «LLINAS.» arriba a la izquierda late con los graves (120–320 Hz: línea de bajo). En silencio o en pausa no laten.
- **Control**: el círculo que palpita abre un panel con Reproducir/Pausar, Silenciar y un deslizador de volumen. El volumen y el silencio se guardan en el navegador.
- La playlist de Spotify quedó como enlace en el mismo menú.
- Para cambiar el tema, reemplaza el archivo y ajusta `CONFIG.music` (`file`, `bpm`) en `js/config.js`.

## Publicar en Netlify
Entra a https://app.netlify.com/drop con tu cuenta y arrastra esta carpeta. Para actualizar, entra a *Deploys* y arrastra la carpeta de nuevo.

## Fotos nuevas (25 nov)
Se agregaron las 12 fotos de «imagenes para agregar»: la 8 y la 9 van justo después de la 7 (páginas 08 y 09), y luego la 1 a la 7, la 10, la 11 y la 12 (páginas 10 a 19). Cada una conserva su composición completa sobre su fondo exacto (blanco o negro), sin marco; la 4 se pega al borde derecho porque su forma azul sale por ese borde. Están en `img/n01`…`img/n12`. Faltan sus palabras de las esquinas (`words` en `js/config.js`).

## Modo claro / modo oscuro (25 nov)
- El interruptor junto a «Jugar» cambia a la vez el modo y el idioma: claro = español, oscuro = inglés. Se recuerda en el navegador.
- En modo oscuro solo cambia de color la portada: fondo negro, DESIGN azul, pelota y puerta naranjas, texto y flecha blancos, círculo de música blanco y punto de LLINAS azul.
- Textos: `js/i18n.js` (sistema), `data-en` en `index.html`, y en `js/config.js` los campos `words`/`wordsEs`, `name`/`nameEn`, `labelEn`, `lineEn` y `bioEn`.

## Metodología (25 nov)
- Página `#metodologia` entre «Sobre mí» y «Contacto» (`js/metodologia.js`): recorrido interactivo de 8 etapas. Al tocar un número se ve esa etapa con la misma diagramación (número, título, una frase, figura de puntos y quién participa: «Yo» o «Tú y yo»). El 07 es el punto de decisión (rombo).
- Se avanza con las flechas, el teclado (← →) o deslizando en el celular. Bilingüe. Sin JavaScript se leen todas las etapas en orden.

## Índice desplegable (4 dic)
- «Índice» abre un panel con: DESIGN (portada), **Proyectos**, Sobre mí, Mi metodología de trabajo y Contacto.
- **Proyectos** se despliega (+ / −) con la lista de todas las fotos en el orden de `PAGES` (`js/config.js`), numeradas 01, 02… Al agregar una foto en `PAGES` aparece sola en la lista.
- Cada vez que se abre el índice, Proyectos arranca cerrado.

## Ecos de olvido (4 dic)
- Página propia en `ecos/` (https://llinasdesign-eng.github.io/ecos/). El portafolio no cambia: solo tiene dos enlaces nuevos, en el Índice («Ecos de olvido», por fuera de Proyectos) y en el menú del círculo que palpita.
- Recorrido: entrada (círculo naranja: cada toque suelta una onda y una frase del libro) → la saga (I, II, III) → ECOS I · Reflejo (sinopsis en espejo que se endereza al mirarla) → anticipo (Prólogo y, desplegable, el comienzo del capítulo 1; un reloj quieto en las 4:17) → Léelo (tiendas y playlist).
- Todo el contenido se edita en `ecos/ecos-config.js`, en español e inglés. Para activar una tienda (Amazon, Google Play, Apple Books, impreso), escribe su enlace en `url`. Para ECOS II y III, cambia `available`, `color` y agrega la portada.
- El enlace de Hotmart lleva `?src=llinasweb` para ver en Hotmart las ventas que llegan desde la web.
