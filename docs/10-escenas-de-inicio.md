# Quisoft One: Inicio por escenas

16-dic-2026 · Dirección de arte · Fase 4. Reemplaza el plan de piezas de Inicio del doc 09 §4 (tabla y sobre todo las tarjetas de I04). Lo demás del doc 09 sigue vigente: barra de calidad (§2), concepto de la cinta (§3), movimiento (§5), flujo de trabajo (§7), rendimiento (§9). Las piezas que no son de Inicio (I06, I07, V02, C01) no cambian.

**Por qué.** Cysero rechazó la composición de Inicio: «plana, simple, seca, novata… no simples cards amontonadas típico de la IA; cada sección debe ser una obra de arte». El error fue tratar el arte como relleno de tarjetas. Aquí el arte es el protagonista de cada sección y el texto va encima, en código.

## 1. Principios de las escenas

1. **Una sección es una escena, no una caja.** Ocupa el ancho completo (o casi) y casi toda la altura de la pantalla. Una sola idea por escena.
2. **El arte se compone con el texto desde el principio.** Cada prompt reserva una zona libre; el texto en código se alinea a esa zona. Nada de «poner el texto donde quepa».
3. **Cambio de escala y de ritmo.** Se alternan escenas oscuras inmersivas (1, 2, 4, 5, 7) con escenas claras editoriales (3, 6). Se alternan también encuadres: ancho cinematográfico, retrato alto, tipográfico sin imagen.
4. **El lazo es el hilo.** Aparece en las 7 escenas y es lo único con color en las escenas claras. La cinta plana en SVG (doc 09 §3.1) une una escena con la siguiente; la cinta 3D solo vive dentro de las imágenes y los videos.
5. **El producto real siempre encima.** El arte da atmósfera; la captura real (C01) da la prueba. Nunca se inventa una pantalla en una imagen.
6. **Tipografía como arte.** Cifras y numeraciones enormes (IBM Plex Mono / Plus Jakarta Sans 800) forman parte de la composición, a 160–320 px en escritorio, cortadas por el borde o por la cinta.
7. **Sin tarjetas blancas con sombra.** Tres excepciones permitidas: la ventana de producto (marco de dispositivo), la fila de registro de la escena 5 y el campo del formulario de contacto.

### Qué se queda del doc 09

I01 y V01 (ajustados), I02 (ahora cierre ancho), I03 (recompuesto) e I05 (recompuesto) mantienen su idea y gran parte de su prompt. I04 pasa de 16:10 a retrato 4:5 y de «tarjeta» a «panel». Nuevas: I08 (A, B, C), I09, V03, V04.

## 2. Mapa de escenas

| Escena | Sección | Tono | Arte | Texto y producto en código |
| --- | --- | --- | --- | --- |
| 1 | Portada | Oscuro | I01 + V01 | Titular, subtítulo, dos botones, lazo SVG que baja |
| 2 | Prueba MOFIS | Oscuro | I03 | Cifras gigantes, captura real de MOFIS flotando |
| 3 | Públicos | Claro | I04 A, B, C | Numeración 01/02/03, titular por panel, enlace |
| 4 | Sistemas | Oscuro, tres matices | I08 A, B, C | Nombre, línea de función, dispositivo con captura real |
| 5 | Constancia | Oscuro | I05 + V04 opcional | Filas de registro reales, titular |
| 6 | Paquetes | Claro | I09 | Catálogo tipográfico con precios |
| 7 | Cierre | Oscuro | I02 + V03 opcional | Titular, botón, pie |

### Mejoras sobre la propuesta inicial (justificadas)

- **Escena 3: la costura.** Los tres paneles comparten el mismo horizonte de superficie y la misma luz, y el lazo SVG cruza los tres por la base. Así se lee como un tríptico continuo y no como tres fotos pegadas. Por eso las tres piezas se piden en el mismo ángulo y altura de cámara.
- **Escena 4: tres matices, no tres colores.** Los tres telones se separan por temperatura y composición, no por un color nuevo. Dentro de la paleta: azul noche #0B1220, azul bandera #0A2A6B y azul #3B6FD4. Eso evita el «arcoíris de productos» y mantiene la marca.
- **Escena 5: ahora es una escena completa.** El tiempo es el actor: baldosas que se alejan. Las filas de registro reales (código) se apoyan sobre baldosas que ya existen en la imagen, así que la imagen anticipa dónde caen las filas. Se pide una versión retrato para que en celular las filas queden en la parte baja.
- **Escena 6: una sola imagen, no una por paquete.** Los precios y el alcance son texto editable; la imagen es el objeto «entrega».
- **Escena 7: el lazo termina donde empezó.** El mismo isotipo no vuelve; vuelve su lazo, ya libre y ondulando. Es el cierre del concepto.
- **Lazo largo en la portada (escena 1).** Para que el lazo «cruce todo el encuadre» sin que el bucle se vea, el lazo sale del encuadre por la izquierda y por abajo; nunca se ve su punta. Un bucle perfecto exige que ningún extremo sea visible.
- **Sin video extra en las escenas 3, 4 y 6.** El movimiento ahí es de código (el panel activo se ensancha, paralaje suave entre telón y dispositivo). Solo hay 3 videos: V01, V03, V04. Menos peso y menos riesgo de que el 3D se deforme.

## 3. Reglas comunes a todos los prompts

- En inglés, completo, se pega solo. No se pegan dos piezas en el mismo prompt.
- Si la pieza lleva el isotipo (Q), el primer párrafo es la instrucción «usa el archivo adjunto sin redibujarlo» y se adjunta `identidad/aprobada/ISOTIPO/ISOTIPO_v2_TEMA_OSCURO.png`. Solo I01 y V01 llevan la Q.
- El resto de piezas lleva solo el lazo. Se genera sin adjunto, salvo I02 y V03, donde se adjunta la Q solo como referencia del material de la cinta (el prompt dice que la Q no debe aparecer).
- Paleta exacta (doc 07 §8): azul noche #0B1220; blanco #FFFFFF; gris #F4F5F7; azul bandera #0A2A6B; azul en fondo oscuro #3B6FD4; azul en fondo claro #1F56C9; rojo #CE1126, menos del 5 % de la pieza.
- Cinta, siempre: tres franjas en orden de bandera, de arriba abajo, azul 42 %, blanco 33 %, rojo 25 % y la más fina. Nunca se tuerce, nunca se dobla, nunca se ve su reverso.
- Prohibidos (doc 09 §3.5), al final de cada prompt: texto, letras, números, personas, stock, robots, cerebros, circuitos, estrellas, morado, neón, brillo, partículas, bokeh, glassmorphism exagerado, ilustraciones 3D genéricas de oficina, marcas de terceros.
- Entregables: PNG sin compresión. Se guardan como `identidad/plataforma/<código>-v1-<tono>.png` (sección 14).
- Cómo corregir: una corrección por mensaje, en el formato «Keep everything the same, only …».

---

## Escena 1 · Portada

### I01 · Fotograma de la portada (se mantiene el prompt del doc 09, con el lazo más largo)

| | Escritorio | Celular |
| --- | --- | --- |
| Dónde | Fondo de la portada y póster del video | Igual |
| Tamaño | 2560×1440 (16:9), AVIF y WebP | 1080×1350 (4:5) |
| Zona libre | 45 % izquierdo, calmado y oscuro, para el titular | 45 % inferior, para el titular |

**Adjuntar:** `identidad/aprobada/ISOTIPO/ISOTIPO_v2_TEMA_OSCURO.png`

**Prompt escritorio**

```text
Use the attached image as the exact brand symbol. Do not redraw, restyle, recolor or reshape it: the Q ring, the map of the Dominican Republic inside it and the blue, white and red silk ribbon must stay identical to the attachment.

Create a premium, cinematic hero still for the website of "Quisoft One", a custom software company. Place the attached symbol slightly right of center, large (about 55% of the frame height), floating in a deep night-blue space (#0B1220). Soft studio key light from the upper left, a faint cool rim light on the right edge of the ring. The silk ribbon that forms the tail of the Q continues beyond the symbol and crosses the whole frame: it flows out to the left in three calm, wide waves, passing behind the lower part of the ring, and leaves the frame through the left edge and the bottom edge, so no end of the ribbon is ever visible. It keeps its three stripes in flag order, top to bottom: blue #3B6FD4 (42%), white #FFFFFF (33%), red #CE1126 (25%, thinnest). It never twists or folds and never shows its back side. The ribbon gets slightly out of focus as it moves away from the symbol.

Atmosphere: very subtle depth haze, a barely visible floor of light under the symbol, no visible floor line. The left 45% of the frame stays calm and dark, with only the ribbon crossing its lower third, because the headline will be added later in code. Extremely subtle film grain.

No text, no letters, no logos other than the attached symbol, no UI, no people, no particles, no stars, no bokeh, no neon, no glow, no purple, no circuits, no tech clichés. Photorealistic materials, sober and precise, premium corporate. 16:9, 4K.
```

**Prompt celular**: el mismo, cambiando el último párrafo de atmósfera y el tamaño por: «Portrait 4:5. Symbol centered in the upper half, about 45% of the frame width. The ribbon leaves the symbol toward the lower left and exits through the left edge and the bottom edge. The lower 45% of the frame stays calm and dark for the headline. 4K.»

**Correcciones típicas**

1. Keep everything the same, only make the ribbon calmer, with two waves instead of three.
2. Keep everything the same, only move the symbol further right so the left side stays emptier.
3. Keep everything the same, only make the red stripe the thinnest of the three, about a quarter of the ribbon width.

### V01 · Bucle de la portada

| | Escritorio | Celular |
| --- | --- | --- |
| Dónde | Encima de I01, carga diferida (doc 09 §9) | Igual |
| Tamaño | 1920×1080, 6 s, sin sonido | 1080×1350, 6 s |
| Zona libre | La de I01, sin movimiento visible | Igual |

**Fotograma de entrada:** I01 aprobada (la del tamaño correspondiente).

**Prompt Veo 3.1 (imagen a video)**

```text
Animate the attached still image into a seamless 6-second loop. The camera stays almost still: a very slow push-in of about 3% and back, so the first and last frames match. The brand symbol does not change shape, color or position; only light and the ribbon move. The key light drifts slowly across the satin surface of the Q ring, creating one soft sweep of highlight from left to right. The silk ribbon breathes gently, like fabric in a very light, steady breeze: small, calm undulations along its whole length, which leaves the frame at the left and bottom edges, so no end of the ribbon is ever visible. It never twists, never folds, stripes always in order blue, white, red from top to bottom. Background stays deep night blue #0B1220 and still. No new objects, no particles, no text, no camera shake, no flicker, no sound. Calm, precise, premium.
```

**Alternativa corta (Kling o Runway)**

```text
Seamless 6-second loop from the attached image. Almost static camera, 3% slow push-in and back. The Q symbol stays frozen in shape, color and position. Only a soft highlight sweeping across the ring and the silk ribbon undulating gently, stripes in order blue, white, red. No new objects, no text, no particles, no flicker, no shake.
```

**Correcciones típicas**

1. Keep everything the same, only reduce the ribbon movement by half.
2. Keep everything the same, only make the highlight sweep slower and softer.
3. Keep everything the same, only make the last frame match the first frame exactly.

---

## Escena 2 · Prueba MOFIS, «De horas a minutos»

### I03 · Fondo de la prueba (recompuesto: de sombra a escena)

| | Escritorio | Celular |
| --- | --- | --- |
| Dónde | Fondo completo de la sección, borde a borde | Igual |
| Tamaño | 2560×1400 (casi 16:9), AVIF y WebP | 1080×1620 (2:3) |
| Zona libre | 45 % izquierdo (cifras en código). La captura real de MOFIS flota sobre el centro-derecha, así que las hojas se leen detrás de ella | Tercio superior para las cifras; la captura va en el centro |

**Sin adjunto.**

**Prompt escritorio**

```text
Create a dark, cinematic, abstract background for a website section that presents a key business result: reconciliations that went from hours to minutes. Deep night blue #0B1220 base. Dozens of thin, translucent glass sheets, like precisely aligned ledger pages, stand in a long row that fans slowly from the lower right to the upper right of the frame, seen at a low angle, each sheet slightly offset from the one before it so they read as a book being paged. Cool light from the upper left catches the edges of the sheets with a thin line of #3B6FD4 (never purple) and lets a few sheets glow very faintly white. Depth of field: the nearest sheets are soft, the middle ones sharp, the far ones fade into the dark. One thin silk ribbon with three stripes in flag order top to bottom (blue #3B6FD4, white #FFFFFF, red #CE1126 as the thinnest, under 5% of the image) passes through the stack like a bookmark, running behind some sheets and in front of others. The left 45% of the frame stays clean, dark and calm, with very faint reflections only, for large numbers added later in code. Extremely subtle film grain.

No text, no numbers, no letters, no UI, no screens, no people, no logos, no locks, no particles, no bokeh, no neon, no glow, no purple, no circuits. Calm, precise, premium. 2560×1400.
```

**Prompt celular**: igual, cambiando la composición por «Portrait 2:3. The stack of glass sheets fans from the lower left to the right edge across the lower 60% of the frame. The upper 35% stays clean and dark for large numbers added in code.»

**Correcciones típicas**

1. Keep everything the same, only make the sheets thinner and more transparent.
2. Keep everything the same, only reduce the ribbon to a single thin pass through the stack.
3. Keep everything the same, only make the left half darker and emptier.

---

## Escena 3 · Públicos, tríptico

Tres paneles altos, borde a borde, de retrato 4:5. Las tres piezas se piden con la misma cámara (30 grados, misma altura) y la misma luz, para que se lean continuas. No hay nada fuera del panel; la numeración y el titular se montan en código sobre la parte superior, que es superficie vacía.

| | Escritorio | Celular |
| --- | --- | --- |
| Dónde | Tres paneles lado a lado, 1/3 cada uno; el activo se ensancha a 50 % y los otros se recortan a los lados | Tres paneles en tiras apiladas, cada una con su 4:5 recortada a 1:1 por la parte baja |
| Tamaño | 1280×1600 (4:5) cada una, AVIF y WebP | La misma pieza |
| Zona libre | Tercio superior (superficie lisa), para numeración 01/02/03 y titular | Igual |

**Sin adjunto.** Las tres comparten esta base (se copia completa en cada prompt).

### I04-A · Empresas

```text
Create a light, architectural still life for a tall website panel about systems for large companies, where an error costs money. On a soft light-grey surface (#F4F5F7) that fills the upper third of the frame as an empty, calm wall-and-table backdrop, precise stacks of white paper and a single closed dark-blue (#0A2A6B) hardcover ledger sit in the lower two thirds, perfectly aligned to each other, photographed from a 30-degree angle with the camera at table height. Soft daylight from the upper left, long soft shadows falling to the right. One thin ribbon with three stripes in flag order top to bottom (blue #1F56C9, white #FFFFFF, red #CE1126 as the thinnest, under 5% of the image) lies as a bookmark coming out of the ledger and runs off the lower edge of the frame. The ribbon is the only colour in the image besides the ledger. Minimal, calm, premium editorial photography. Portrait 4:5, 1280×1600. The upper third stays completely empty for text added later in code.

No people, no text, no numbers, no screens, no logos, no plants, no coffee cups, no stock-photo clichés, no purple, no neon, no particles.
```

### I04-B · Firmas de servicios

```text
Create a light, architectural still life for a tall website panel about service firms (accountants, fiduciaries, organizations) whose process becomes a system. On a soft light-grey surface (#F4F5F7) that fills the upper third of the frame as an empty, calm wall-and-table backdrop, a neat row of identical white document folders stands upright in the lower two thirds, one of them pulled slightly forward, photographed from a 30-degree angle with the camera at table height. Soft daylight from the upper left, long soft shadows falling to the right. One thin ribbon with three stripes in flag order top to bottom (blue #1F56C9, white #FFFFFF, red #CE1126 as the thinnest, under 5% of the image) ties the forward folder and runs off the lower edge of the frame. The ribbon is the only colour in the image. Minimal, calm, premium editorial photography. Portrait 4:5, 1280×1600. The upper third stays completely empty for text added later in code.

No people, no text, no numbers, no screens, no logos, no plants, no coffee cups, no stock-photo clichés, no purple, no neon, no particles.
```

### I04-C · Pymes y emprendedores

```text
Create a light, architectural still life for a tall website panel about small businesses that start today with clear price and scope. On a soft light-grey surface (#F4F5F7) that fills the upper third of the frame as an empty, calm wall-and-table backdrop, a single white box with a fitted lid, closed and perfectly square, stands in the lower two thirds next to a small stack of three white cards, photographed from a 30-degree angle with the camera at table height. Soft daylight from the upper left, long soft shadows falling to the right. One thin ribbon with three stripes in flag order top to bottom (blue #1F56C9, white #FFFFFF, red #CE1126 as the thinnest, under 5% of the image) wraps the box once like a delivered package and its loose end runs off the lower edge of the frame. The ribbon is the only colour in the image. Minimal, calm, premium editorial photography. Portrait 4:5, 1280×1600. The upper third stays completely empty for text added later in code.

No people, no text, no numbers, no screens, no logos, no plants, no coffee cups, no stock-photo clichés, no purple, no neon, no particles.
```

**Correcciones típicas (valen para A, B y C)**

1. Keep everything the same, only lower the camera slightly so the three panels share the same horizon.
2. Keep everything the same, only make the shadows softer and longer to the right.
3. Keep everything the same, only make the red stripe thinner, a quarter of the ribbon width.

**Nota de continuidad:** se genera A primero. B y C se piden con A adjunta como referencia de luz, ángulo y superficie, y la frase «Match the lighting, camera angle and surface of the attached image exactly». Es lo único que garantiza el tríptico.

---

## Escena 4 · Sistemas (Koontar, Viewi, Trakeo)

Tres telones atmosféricos oscuros, uno por sistema. Sobre cada uno va el dispositivo real (ventana, navegador, celular; doc 09 §3.3) con la captura C01. El telón da profundidad y matiz; no muestra pantallas ni interfaces. Los motivos abstractos son una propuesta de dirección de arte; se confirman con Cysero al ver el primero y no afirman nada del producto.

| | Escritorio | Celular |
| --- | --- | --- |
| Dónde | Escena de pantalla casi completa por sistema (alto 90 vh), telón borde a borde | Telón recortado, dispositivo centrado |
| Tamaño | 2560×1440 (16:9) | 1080×1620 (2:3) |
| Zona libre | A: izquierda 40 % (texto), dispositivo a la derecha. B: derecha 40 % (texto), dispositivo a la izquierda. C: texto centrado arriba, celular centrado abajo. Alternar lados evita el ritmo repetitivo | Tercio superior para el texto |

**Sin adjunto.**

### I08-A · Koontar (azul noche profundo, planos horizontales)

```text
Create a dark, atmospheric backdrop for a product scene on a website. Deep night blue #0B1220 base. Wide, thin, translucent horizontal planes of glass float at different depths like layers, softly lit from the upper left, with fine edge lines in #3B6FD4 (never purple). They suggest structure and order. In the lower third, one thin silk ribbon with three stripes in flag order top to bottom (blue #3B6FD4, white #FFFFFF, red #CE1126 as the thinnest, under 5% of the image) crosses the full width of the frame in two calm waves, behind the nearest plane. The right 55% of the frame stays dark and calm: a product device will be added there in code. The left 40% stays clean for text. Very shallow depth of field, extremely subtle film grain. 16:9, 2560×1440.

No text, no letters, no numbers, no UI, no screens, no devices, no people, no logos, no particles, no bokeh, no neon, no glow, no purple, no circuits, no 3D clichés.
```

### I08-B · Viewi (azul bandera más presente, arcos)

```text
Create a dark, atmospheric backdrop for a product scene on a website. Deep night blue #0B1220 base with a soft, wide, calm gradient toward flag blue #0A2A6B in the lower right corner. Several large, thin, translucent glass rings and arcs, like open circles of different sizes, float at different depths and overlap partially, softly lit from the upper left with fine edge lines in #3B6FD4 (never purple). They suggest a wide view and overview. One thin silk ribbon with three stripes in flag order top to bottom (blue #3B6FD4, white #FFFFFF, red #CE1126 as the thinnest, under 5% of the image) passes through the arcs from the lower left to the middle of the frame. The left 55% of the frame stays dark and calm: a product device will be added there in code. The right 40% stays clean for text. Very shallow depth of field, extremely subtle film grain. 16:9, 2560×1440.

No text, no letters, no numbers, no UI, no screens, no devices, no people, no logos, no particles, no bokeh, no neon, no glow, no purple, no circuits, no 3D clichés.
```

### I08-C · Trakeo (azul noche con trazo, ruta)

```text
Create a dark, atmospheric backdrop for a product scene on a website, in portrait-friendly composition. Deep night blue #0B1220 base. A single, long, softly lit path of thin translucent glass tiles curves from the lower edge up and into the distance in the center of the frame, like a route being followed, with fine edge lines in #3B6FD4 (never purple). One thin silk ribbon with three stripes in flag order top to bottom (blue #3B6FD4, white #FFFFFF, red #CE1126 as the thinnest, under 5% of the image) follows the route and loops once around the middle of the frame. The central area stays dark and calm, because a phone device will be added there in code, and the upper 30% stays clean for text. Very shallow depth of field, extremely subtle film grain. 16:9, 2560×1440. For mobile, a second version in 2:3 portrait with the path running vertically.

No text, no letters, no numbers, no UI, no screens, no devices, no people, no logos, no maps, no pins, no particles, no bokeh, no neon, no glow, no purple, no circuits, no 3D clichés.
```

**Versión celular (A, B y C):** el mismo prompt, cambiando la última frase de composición por «Portrait 2:3, 1080×1620. The upper third stays clean and dark for text; the lower two thirds hold the layers and the ribbon, with the center calm for a device added in code.»

**Correcciones típicas (valen para A, B y C)**

1. Keep everything the same, only make the glass elements fewer and larger.
2. Keep everything the same, only make the ribbon cross the lower third more calmly, with fewer waves.
3. Keep everything the same, only darken the zone reserved for the device so it is almost empty.

---

## Escena 5 · Constancia

### I05 · Baldosas en fuga (recompuesta)

| | Escritorio | Celular |
| --- | --- | --- |
| Dónde | Fondo completo de la sección (alto 100 vh), con el titular a la izquierda y 4 a 5 filas de registro reales encima | Fondo con las filas abajo |
| Tamaño | 2560×1440 (16:9) | 1080×1620 (2:3) |
| Zona libre | 40 % izquierdo para el titular. El tercio inferior derecho queda libre: ahí caen las filas de registro | Tercio superior para el titular; el centro y la base para las filas |

**Sin adjunto.**

**Prompt escritorio**

```text
Create a dark, cinematic, abstract still for a website section about audit trails: every action is recorded and can be traced. Deep night blue #0B1220 space. A long, perfectly straight row of small, identical, softly lit translucent glass tiles recedes from the lower right toward the vanishing point in the upper left of the frame, in strong perspective, like an endless record. One thin silk ribbon with three stripes in flag order top to bottom (blue #3B6FD4, white #FFFFFF, red #CE1126 as the thinnest, under 5% of the image) runs along the row and touches every tile, passing over each one in a calm line. Cool light from the upper left, very soft depth of field, the far end fading into darkness. The nearest tiles are large and slightly out of focus; the middle ones are sharp. The left 40% of the frame stays calm and dark for the headline in code; the lower right third stays quiet for rows of log entries added in code. Extremely subtle film grain.

No text, no numbers, no letters, no locks, no shields, no padlocks, no fingerprints, no people, no UI, no particles, no bokeh, no neon, no glow, no purple, no circuits. Calm, precise, premium. 2560×1440.
```

**Prompt celular**: igual, cambiando composición por «Portrait 2:3. The row of tiles recedes from the lower left toward the top center. The upper third stays calm for the headline; the lower third stays quiet for log rows added in code.»

**Correcciones típicas**

1. Keep everything the same, only make the tiles smaller and more numerous toward the distance.
2. Keep everything the same, only keep the ribbon touching every tile without crossing over itself.
3. Keep everything the same, only darken the lower right third so it is almost empty.

### V04 · Bucle de la constancia (opcional)

| | Escritorio | Celular |
| --- | --- | --- |
| Dónde | Sobre I05, carga diferida igual que V01 | Igual |
| Tamaño | 1920×1080, 8 s, sin sonido | 1080×1620, 8 s |

**Fotograma de entrada:** I05 aprobada.

**Prompt Veo 3.1**

```text
Animate the attached still image into a seamless 8-second loop. The camera glides extremely slowly forward along the row of glass tiles, about 4% of the depth, and returns smoothly so the first and last frames match. The tiles stay perfectly aligned and identical; a single soft pulse of light travels along the row from the near end toward the far end once, like a record being written, then fades. The silk ribbon stays attached to the tiles and ripples very slightly, stripes always in order blue, white, red from top to bottom, never twisting or folding. Background stays deep night blue #0B1220. No new objects, no text, no particles, no camera shake, no flicker, no sound. Calm, precise, premium.
```

**Alternativa corta (Kling o Runway)**

```text
Seamless 8-second loop from the attached image. Very slow forward camera glide, then back. One soft light pulse travels along the glass tiles once. Ribbon ripples slightly, stripes in order blue, white, red. No new objects, no text, no flicker.
```

**Correcciones típicas**

1. Keep everything the same, only make the light pulse softer and slower.
2. Keep everything the same, only remove the camera movement and keep the pulse.
3. Keep everything the same, only make the last frame match the first frame exactly.

---

## Escena 6 · Paquetes

### I09 · Bodegón de la entrega

| | Escritorio | Celular |
| --- | --- | --- |
| Dónde | Mitad derecha de la sección, alto completo. Mitad izquierda: catálogo tipográfico (filas con precio a la derecha) | Arriba de la lista, como cabecera de 1:1 |
| Tamaño | 1600×1800 (8:9) | 1200×1200 (1:1) |
| Zona libre | No hay zona libre dentro de la imagen; el texto vive fuera de ella. Fondo liso para que se funda con la sección (#F4F5F7) | Igual |

**Sin adjunto.**

```text
Create a light, architectural still life for a website section about software packages with a clear price and scope. On a soft light-grey surface (#F4F5F7) that continues seamlessly into a plain light-grey background (#F4F5F7), a single large white box with a fitted lid, closed and perfectly square, stands slightly right of center, photographed from a 30-degree angle with the camera at table height. One thin silk ribbon with three stripes in flag order top to bottom (blue #1F56C9, white #FFFFFF, red #CE1126 as the thinnest, under 5% of the image) wraps the box once around the middle and ties with a precise, flat knot on the top, with a short loose end falling to the left. Soft daylight from the upper left, long soft shadows falling to the right. The ribbon is the only colour in the image. Minimal, calm, premium editorial photography. Portrait 8:9, 1600×1800, with a lot of empty space around the box.

No people, no text, no numbers, no screens, no logos, no plants, no coffee cups, no price tags, no stock-photo clichés, no purple, no neon, no particles.
```

**Versión celular:** el mismo, con «Square 1:1, 1200×1200. Box centered, a lot of empty space around it.»

**Correcciones típicas**

1. Keep everything the same, only make the box smaller so it leaves more empty space around.
2. Keep everything the same, only make the ribbon wrap the box once, with no extra loops.
3. Keep everything the same, only soften the shadow so it fades into the background.

---

## Escena 7 · Cierre

### I02 · Lazo 3D ondulando a todo el ancho (ampliado a 21:9)

| | Escritorio | Celular |
| --- | --- | --- |
| Dónde | Fondo del llamado final, borde a borde | Igual, retrato |
| Tamaño | 3360×1440 (21:9), AVIF y WebP | 1080×1620 (2:3) |
| Zona libre | Centro y tercio superior para el titular y el botón. La cinta ocupa la franja inferior y cruza la imagen de lado a lado | Tercio superior; la cinta, abajo |

**Adjuntar (solo como referencia de material, la Q no debe aparecer):** `identidad/aprobada/ISOTIPO/ISOTIPO_v2_TEMA_OSCURO.png`

**Prompt escritorio**

```text
Use the attached image only as a reference for the material, sheen and colours of the silk ribbon. The symbol itself must NOT appear in the result: no Q, no ring, no map. 

Create a wide, cinematic closing scene for a website. Deep night blue #0B1220 space. A single large realistic 3D silk ribbon with a satin sheen undulates across the full width of the frame in three or four wide, calm, elegant waves, entering from the left edge and leaving at the right edge, in the lower half of the frame. Three stripes along the whole length, in this order from top to bottom: blue #3B6FD4 (42% of the width), bright white #FFFFFF (33%), red #CE1126 (25%, the thinnest, under 5% of the whole image). It never twists, never folds over itself and never shows its back side. Soft studio key light from the upper left, a faint cool rim light on the upper edges of the waves, a very soft long shadow on a barely visible floor of light. Colors pure and saturated, never muted. The upper half and the center of the frame stay dark, calm and empty for a headline and a button added in code. Extremely subtle film grain. 21:9, 3360×1440.

No text, no letters, no logos, no symbol, no UI, no people, no particles, no stars, no bokeh, no neon, no glow, no purple, no circuits.
```

**Prompt celular**: igual, con «Portrait 2:3, 1080×1620. The ribbon runs from the left edge in the lower third to the right edge, in two wide waves. The upper two thirds stay dark and empty for the text.»

**Correcciones típicas**

1. Keep everything the same, only make the waves wider and calmer, with three instead of four.
2. Keep everything the same, only lower the ribbon so the upper half of the frame is completely empty.
3. Keep everything the same, only make the red stripe the thinnest, a quarter of the ribbon width.

### V03 · Bucle del cierre (opcional)

| | Escritorio | Celular |
| --- | --- | --- |
| Dónde | Sobre I02, carga diferida | Igual |
| Tamaño | 2560×1097 (21:9) recortado de 1920×1080 de Veo si hace falta; 6 s, sin sonido | 1080×1620, 6 s |

**Fotograma de entrada:** I02 aprobada. Si Veo no acepta 21:9, se genera en 16:9 y se recorta; se pide entonces I02 en 16:9 antes.

**Prompt Veo 3.1**

```text
Animate the attached still image into a seamless 6-second loop. The camera stays still. The large silk ribbon undulates slowly across the frame like fabric in a light, steady breeze, the waves traveling gently from left to right, and returns to its starting shape so the first and last frames match. The stripes stay in order blue, white, red from top to bottom; the ribbon never twists, never folds, never shows its back. Background stays deep night blue #0B1220 and still. A soft highlight slides once along the satin surface. No new objects, no particles, no text, no camera shake, no flicker, no sound. Calm, precise, premium.
```

**Alternativa corta (Kling o Runway)**

```text
Seamless 6-second loop from the attached image. Static camera. The silk ribbon undulates slowly left to right, stripes in order blue, white, red, never twisting or folding. One soft highlight slides along it. No new objects, no text, no flicker.
```

**Correcciones típicas**

1. Keep everything the same, only reduce the wave amplitude by a third.
2. Keep everything the same, only make the movement slower.
3. Keep everything the same, only make the last frame match the first frame exactly.

---

## 4. Tabla de piezas (reemplaza la de doc 09 §4 para Inicio)

| Código | Pieza | Escena | Agente | Escritorio | Celular | Destino |
| --- | --- | --- | --- | --- | --- | --- |
| I01 | Fotograma de portada con lazo largo | 1 | Imagen, con la Q adjunta | 2560×1440 | 1080×1350 | Fondo y póster, LCP |
| V01 | Bucle de portada | 1 | Video, desde I01 | 1920×1080, 6 s | 1080×1350, 6 s | Sobre I01, carga diferida |
| I03 | Hojas de vidrio de la prueba MOFIS | 2 | Imagen | 2560×1400 | 1080×1620 | Fondo de la sección |
| I04-A | Panel Empresas | 3 | Imagen | 1280×1600 | La misma pieza | Tríptico |
| I04-B | Panel Firmas de servicios | 3 | Imagen, con A de referencia | 1280×1600 | La misma pieza | Tríptico |
| I04-C | Panel Pymes y emprendedores | 3 | Imagen, con A de referencia | 1280×1600 | La misma pieza | Tríptico |
| I08-A | Telón de Koontar | 4 | Imagen | 2560×1440 | 1080×1620 | Fondo de la escena |
| I08-B | Telón de Viewi | 4 | Imagen | 2560×1440 | 1080×1620 | Fondo de la escena |
| I08-C | Telón de Trakeo | 4 | Imagen | 2560×1440 | 1080×1620 | Fondo de la escena |
| I05 | Baldosas en fuga | 5 | Imagen | 2560×1440 | 1080×1620 | Fondo de la sección |
| V04 | Bucle de la constancia | 5 | Video, desde I05 | 1920×1080, 8 s | 1080×1620, 8 s | Opcional |
| I09 | Bodegón de la entrega | 6 | Imagen | 1600×1800 | 1200×1200 | Mitad derecha de Paquetes |
| I02 | Lazo 3D de cierre | 7 | Imagen, con la Q solo de referencia | 3360×1440 | 1080×1620 | Fondo del cierre |
| V03 | Bucle de cierre | 7 | Video, desde I02 | 21:9, 6 s | 1080×1620, 6 s | Opcional |
| C01 | Capturas reales de MOFIS, Koontar, Viewi y Trakeo | 2 y 4 | El agente de desarrollo, desde cada proyecto | PNG en alta | PNG en alta | Dispositivos |

Totales: **14 piezas generadas** (11 imágenes, 3 videos), más 4 capturas reales. Contando versiones de celular: **19 imágenes y 6 videos** en total si se hace todo.

Fuera de Inicio y sin cambios: I06 (portadas de servicio), I07 (Open Graph), V02 (video de producto grabado). Los textos de Inicio salen de la API, no de las imágenes.

## 5. Orden de generación

Primero lo que desbloquea más y lo que más riesgo tiene.

| # | Pieza | Por qué en ese lugar |
| --- | --- | --- |
| 1 | I01 escritorio | Fija la luz, la cinta y la Q. Desbloquea V01 y es el LCP |
| 2 | I01 celular | Misma escena, cierra la portada |
| 3 | V01 | El mayor riesgo técnico (que Veo no deforme la Q). Si falla, se pasa a Kling antes de seguir |
| 4 | I02 escritorio | Fija el lenguaje del lazo suelto, que se reusa en I05, I08 e I09 |
| 5 | I03 escritorio | Desbloquea la escena de prueba, la más importante del sitio |
| 6 | I04-A | Fija la luz del tríptico. B y C lo toman como referencia |
| 7 | I04-B, I04-C | Completan el tríptico |
| 8 | I08-A, I08-B, I08-C | Telones de las tres escenas de producto |
| 9 | I05 escritorio | Escena de constancia |
| 10 | I09 | Cierra Paquetes |
| 11 | Versiones celular de I02, I03, I05, I08 | Cuando el escritorio esté aprobado |
| 12 | V03 y V04 | Opcionales; solo si el presupuesto de peso lo permite (doc 09 §9) |

## 6. Qué pedirle a Cysero que suba

Se guardan en `identidad/plataforma/` con el nombre `<código>-v<versión>-<tono>.png`. Tono: `oscuro` o `claro`. Variante de formato antes del tono si hace falta (`-movil`). Los videos van como `.mp4`.

**Lote 1 (desbloquea la composición)**

- `I01-v1-oscuro.png` (escritorio) e `I01-v1-movil-oscuro.png`
- `V01-v1-oscuro.mp4` (1920×1080) y `V01-v1-movil-oscuro.mp4` (1080×1350)
- `I02-v1-oscuro.png` y `I02-v1-movil-oscuro.png`

**Lote 2 (escenas de prueba y públicos)**

- `I03-v1-oscuro.png` y `I03-v1-movil-oscuro.png`
- `I04-A-v1-claro.png`, `I04-B-v1-claro.png`, `I04-C-v1-claro.png`

**Lote 3 (sistemas, constancia y paquetes)**

- `I08-A-v1-oscuro.png`, `I08-B-v1-oscuro.png`, `I08-C-v1-oscuro.png`, y sus `-movil-` correspondientes
- `I05-v1-oscuro.png` y `I05-v1-movil-oscuro.png`
- `I09-v1-claro.png` y `I09-v1-movil-claro.png`

**Lote 4 (opcional)**

- `V03-v1-oscuro.mp4`, `V04-v1-oscuro.mp4`

Para cada entrega, pedir también: **el prompt exacto que se usó, la herramienta y la versión del modelo**, y si hubo varias, **las dos mejores**. Con el prompt se pueden pedir correcciones iguales después.

Cuando Cysero suba una pieza, se revisa con el checklist de la sección 7 y se devuelve aprobada o con una sola corrección en el formato «Keep everything the same, only …».

## 7. Checklist de revisión (doc 09 §8 ampliado)

Aplica a cada pieza. Una sola falla se devuelve con una sola corrección.

**Imagen**

1. El isotipo es idéntico al aprobado (forma, colores, cinta, mapa). Solo aplica a I01 y V01. En I02 la Q **no** debe aparecer.
2. Cinta en orden azul, blanco y rojo de arriba abajo, sin torcerse ni mostrar el reverso; rojo la franja más fina.
3. Colores dentro de la paleta; sin morado, sin neón. Rojo menos del 5 % de la pieza.
4. Nada de texto, números, personas, pantallas inventadas ni marcas de terceros.
5. La zona reservada para el texto existe, está limpia y es del tamaño pedido.
6. Se ve bien recortada en celular.
7. En el tríptico (I04), las tres piezas comparten horizonte, luz y ángulo.
8. El rojo, la cinta y el telón no compiten con la captura real: ningún elemento brillante detrás de la zona del dispositivo (escena 4).

**Video**

9. El primer y el último fotograma coinciden (bucle sin salto).
10. La Q no se deforma, no cambia de color ni de posición durante todo el video (V01).
11. La cinta no se tuerce, no se dobla, no se cruza consigo misma y mantiene el orden azul, blanco, rojo en todos los fotogramas.
12. No aparecen objetos, partículas ni texto nuevos.
13. No hay parpadeo ni cambios de exposición entre fotogramas; cámara sin sacudida.
14. El movimiento es lento y calmado. Si la cinta se agita como bandera, se corrige.
15. Sin audio.
16. El fondo oscuro mantiene #0B1220 y la zona del texto no se mueve de forma que distraiga.
17. Pesa lo necesario: ≤ 1.5 MB por video de celular, ≤ 3 MB de escritorio, H.264 y AV1 si se puede (doc 09 §9).

**Escena (ya integrada)**

18. En 390, 768 y 1440 px, el texto en código no tapa lo importante del arte y se lee con contraste AA.
19. No hay tarjetas blancas con sombra (sección 1, principio 7).
20. Cada escena pasa por la barra de calidad del doc 09 §2.

## 8. Cómo se integra y quién hace qué

1. El agente de desarrollo arma cada escena en código con marcadores de color plano donde irán las piezas, y la muestra en capturas de 390, 768 y 1440 px. Cysero aprueba la composición (doc 09 §7.2, paso 2).
2. Se generan las piezas de esa escena en el orden de la sección 5 y se revisan con la sección 7.
3. El agente de desarrollo optimiza (AVIF, WebP, varios tamaños), las sube a Activos del panel y las conecta. Los videos van por Cloudflare Stream y solo cargan según las reglas de doc 09 §9.
4. Revisión final de la escena contra la barra de calidad y el presupuesto de peso, con captura, y aprobación de Cysero.

El orden de pantallas de doc 09 §7.3 no cambia: Inicio va primero y se aprueba escena por escena, no de una vez.
