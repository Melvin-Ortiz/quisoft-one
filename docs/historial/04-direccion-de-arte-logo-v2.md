# Dirección de arte del logo: brief y prompts

Dec 14, 2026 · @Melvin Ortiz · Versión 2: correcciones del isotipo después de la ronda 3D del 14 dic

Las imágenes las genera Nano Banana Pro 3. Cada prompt de este documento es completo e independiente: se pega solo, sin necesitar el brief ni otro prompt.

## Cómo usar este documento

1. Trabaja una pieza a la vez, en este orden: isotipo, logotipo, isologo. No pases a la siguiente hasta aprobar la anterior.
2. Copia el bloque completo del prompt y pégalo tal cual en Nano Banana Pro 3. No hace falta adjuntar nada; si quieres, puedes subir el boceto como apoyo.
3. Los prompts están en inglés porque el modelo los sigue con más precisión así.
4. Pide de 3 a 4 variantes y quédate con la mejor según el checklist.
5. Corrige un solo detalle por mensaje, con las frases del final.
6. Cuando apruebes la versión plana, pásala a vector (última sección). Lo que sale de estos modelos es una imagen, no un vector.

## Brief

**Concepto.** La Q de Quisoft lleva dentro el mapa de la República Dominicana. Un lazo ondulado con los colores de la bandera nace de la Q, la recorre y termina siendo su cola. Marca sobria, seria, precisa y cercana.

**Paleta aprobada**

| Color | HEX | Uso |
| --- | --- | --- |
| Azul noche | #0B1220 | Texto y fondo oscuro |
| Azul bandera | #0A2A6B | Color principal de la Q, del mapa y de la franja azul del lazo |
| Blanco | #FFFFFF | Franja blanca del lazo y fondos |
| Gris claro | #F4F5F7 | Fondos suaves |
| Rojo | #CE1126 | Solo la franja roja del lazo: menos del 5 % de la pieza |

**Reglas fijas (salen de la ronda 1)**

- **3D principal, plano derivado.** La versión principal y premium es 3D, al nivel de acabado del boceto (volumen, brillo suave, cinta de seda). La versión plana es la derivada para favicon, una tinta, fondo oscuro y documentos: sin degradados, brillos ni sombras. Las dos deben ser la misma marca.
- **Lazo en orden de bandera:** azul, blanco, rojo, de arriba hacia abajo. Las franjas no son iguales: la azul es la más ancha y la roja la más fina. Así se respeta el orden sin que el rojo pese igual que el azul.
- **Una sola forma manda.** El lazo es la cola de la Q, no un adorno que le da vueltas. Pocas ondas, curvas limpias.
- **Isla:** solo el lado de la República Dominicana, sin Haití, con la costa simplificada. La península de Samaná y la punta del suroeste se tienen que reconocer. Va centrada dentro del hueco, con aire alrededor y sin tocar el anillo. La costa va suave, con pocas bahías y sin bordes dentados.
- **Tamaño pequeño.** En la ronda 1 el mapa dejó de leerse por debajo de unos 32 px. Para el favicon se usa una versión «micro» con la isla más simple y la Q más gruesa.
- **Lazo sin torsión (ronda 3D del 14 dic).** El lazo no se tuerce, no se dobla sobre sí mismo y no pasa por detrás del aro. Nace del borde interior del aro, corre por dentro y cruza el aro una sola vez, abajo a la derecha, como cola. El orden azul, blanco, rojo se mantiene en todo el recorrido. Proporción de las franjas: azul 42 %, blanco 33 %, rojo 25 %.
- **Mapa sin islotes.** Sin Saona, Beata, Catalina ni cayos. Samaná es una sola península limpia y redondeada, sin garfio en la punta.
- **Azul en 3D.** Las piezas 3D usan un azul real vivo (núcleo #143FA3, brillos hasta #3D6FE0, sombras hasta #0A2A6B). Las planas usan el azul bandera #0A2A6B. En 3D, el mapa va un paso más claro que el aro (núcleo #2152C4) para que no se fundan.
- **Fondo oscuro.** El azul bandera casi no se ve sobre el azul noche. En fondo oscuro, la Q y la isla van en blanco frío (nunca crema, beige ni marfil, y sin bordes cian) y el lazo conserva su rojo. Esta versión solo se usa sobre fondo oscuro: que se pierda sobre blanco es normal.
- **El lema va aparte.** «Soluciones a la medida de tu negocio.» nunca va dentro del logo.
- **Prohibido:** degradados morados, brillos de neón, circuitos, cerebros, estrellas «IA» y cualquier estética genérica de tecnología.
- **Tipografía de apoyo:** Plus Jakarta Sans. El logotipo puede dibujarse aparte, pero tiene que llevarse bien con ella.

## Prompts de las piezas

Cada bloque se pega solo: repite el contexto, las reglas y los colores que necesita. La versión principal y premium es **3D** y debe igualar el acabado del boceto de Cysero. La versión **plana** es la derivada funcional (favicon, una tinta, fondo oscuro, documentos). Los prompts «con referencia» se usan adjuntando el boceto «Logo Quisoft One\_v1.png»; los demás no necesitan ninguna imagen. Los 3D piden fondo transparente: si el modelo no entrega un PNG con alfa real, pídele `Same image on a flat solid #F4F5F7 background, no shadow, no gradient` y quita el fondo después.

### Pieza 1: isotipo (solo el símbolo)

**1A. Principal 3D, tema claro, sin imagen**

```text
Create a premium, realistic 3D brand symbol (isotype) for "Quisoft One", a custom software company from the Dominican Republic. The image contains only the symbol: no text, no letters other than the Q itself, no tagline.

Subject: a large, thick capital letter Q formed by a smooth ring in a deep, vivid royal blue (core color #143FA3, brighter highlights up to #3D6FE0 on the lit edges, darker edges down to #0A2A6B), with real volume, a soft rounded bevel and a clean satin lacquer finish. Inside the round hollow of the Q, perfectly centered with clear breathing space all around it (the map never touches the ring and the ribbon never crowds it), sits a 3D extruded solid map of the Dominican Republic only (the eastern part of Hispaniola, no Haiti) in the same blue family, one subtle step lighter than the ring (core #2152C4) so the map and the ring never merge. The coastline is simplified and smooth: only a few large bays, no jagged, grainy or noisy edges, with a clearly recognizable shape. The Samaná peninsula is one clean, rounded shape with no hook at its tip. No small islands at all: no Saona, no Beata, no Catalina, no cays.

The tail of the Q is one realistic silk ribbon with a satin sheen and soft natural folds. The ribbon comes out of the Q itself, not from behind it: it is born from the ring (from its inner edge, as if the ring were unrolling into it), runs down along the body of the Q and then falls freely to the lower right with two or three graceful, natural waves, as if settling by its own weight, ending as the tail of the Q. The ribbon is continuous with the shape of the letter. It never twists, never folds over itself and never passes behind the ring or wraps around it: it crosses over the ring only once, at the lower right. Where the blue stripe leaves the ring, separate it from the ring with a thin line of light or a slightly lighter tone of blue (#1F56C9) so the two do not melt into each other. The ribbon has three clearly visible stripes in Dominican flag order, top to bottom: blue, white and red, and this order never flips anywhere along the ribbon. The white stripe is a real, wide, bright white stripe. Approximate widths: blue 42%, white 33%, red 25% of the ribbon width. Red is the thinnest and stays a small accent.

Rendering rules: realistic materials, soft even studio light from the upper left. NO cast shadows, no drop shadow, no contact shadow, no floor, no floor reflection, no vignette, no glow, no halo, no neon. Colors must be vivid, saturated, pure and solid: never muted, dull, greyish or washed out. Ribbon colors: blue stripe #1F56C9, white #FFFFFF, red #CE1126. Mood: sober, precise, trustworthy, premium corporate identity. No purple, no circuits, no brains, no stars, no futuristic tech clichés.

Background: fully transparent (PNG with a real alpha channel), the symbol cut out cleanly with crisp edges. If you cannot output real transparency, use one single flat solid #F4F5F7 background with no gradient, no vignette and no shadow, so it can be removed later. Square 1:1 canvas, symbol centered with generous margin, 2K resolution.
```

**1B. Principal 3D, tema claro, con referencia (adjunta el boceto)**

```text
The attached image is the approved concept sketch for the brand "Quisoft One", a custom software company from the Dominican Republic. Match the quality of finish of the attached image: its 3D volume, its glossy blue ring and its silk ribbon. Keep its concept (a thick Q ring, the map of the Dominican Republic inside, a flag ribbon that becomes the tail of the Q), but redo it cleaner, with these corrections:

1. Output only the symbol: no wordmark, no text, no tagline, no reflection of text.
2. Background fully transparent (PNG with a real alpha channel), symbol cut out cleanly. If you cannot output real transparency, use one single flat solid #F4F5F7 background with no gradient, no vignette, no shadow.
3. No cast shadows, no drop shadow, no floor, no floor reflection, no vignette, no neon glow, no halo. Realistic materials with soft even studio light from the upper left.
4. Colors vivid, saturated, pure and solid, never muted, dull or greyish: ring in a deep vivid royal blue (core #143FA3, highlights up to #3D6FE0, darker edges #0A2A6B); map in the same blue family, one subtle step lighter (core #2152C4) so it never merges with the ring; ribbon blue stripe #1F56C9, white #FFFFFF, red #CE1126. No purple.
5. The map shows only the Dominican Republic (no Haiti), perfectly centered inside the hollow with clear breathing space all around it (the ribbon never crowds it), with a simplified smooth coastline (few large bays, no jagged or noisy edges). The Samaná peninsula is one clean, rounded shape with no hook at its tip. No small islands at all: no Saona, no Beata, no Catalina.
6. The ribbon must come out of the Q itself, not from behind it: it is born from the ring (from its inner edge), runs down along the body of the Q and falls freely to the lower right with two or three graceful, natural waves, as if settling by its own weight, ending as the tail of the Q. It is continuous with the shape of the letter. It never twists, never folds over itself and never passes behind the ring or wraps around it: it crosses over the ring only once, at the lower right. Where the blue stripe leaves the ring, separate it with a thin line of light or a slightly lighter blue so it does not melt into the ring.
7. Ribbon stripes in Dominican flag order, top to bottom: blue, white, red, and the order never flips anywhere along the ribbon. Approximate widths: blue 42%, white 33% (a real bright white stripe), red 25%. Red is the thinnest and stays a small accent.

Full description for safety: a thick glossy capital Q ring with a centered 3D map of the Dominican Republic inside and a silk flag ribbon that comes out of the ring as its tail. Sober, precise, premium corporate look, not a generic tech logo. Square 1:1 canvas, symbol centered with generous margin, 2K resolution.
```

**1A-oscuro. Principal 3D, tema oscuro, sin imagen**

```text
Create a premium, realistic 3D brand symbol (isotype) for "Quisoft One", a custom software company from the Dominican Republic, designed to sit on a dark navy background (#0B1220). The image contains only the symbol: no text, no letters other than the Q itself, no tagline.

Subject: a large, thick capital letter Q formed by a smooth ring in very light icy blue-white (core color #E4EEFF, lit edges pure white #FFFFFF, shaded edges #9DB8F0), with real volume, a soft rounded bevel and a clean satin lacquer finish, with strong contrast against a dark background. Cool white only: no cream, beige, ivory or warm tones, and no cyan or turquoise edge anywhere, including the inner edge of the ring. Inside the round hollow of the Q, perfectly centered with clear breathing space all around it (the map never touches the ring), sits a 3D extruded solid map of the Dominican Republic only (the eastern part of Hispaniola, no Haiti) in the same light blue-white. The coastline is simplified and smooth: only a few large bays, no jagged, grainy or noisy edges, with a clearly recognizable shape. The Samaná peninsula is one clean, rounded shape with no hook at its tip. No small islands at all: no Saona, no Beata, no Catalina, no cays.

The tail of the Q is one realistic silk ribbon with a satin sheen and soft natural folds. The ribbon comes out of the Q itself, not from behind it: it is born from the ring (from its inner edge, as if the ring were unrolling into it), runs down along the body of the Q and then falls freely to the lower right with two or three graceful, natural waves, as if settling by its own weight, ending as the tail of the Q. The ribbon is continuous with the shape of the letter. It never twists, never folds over itself and never passes behind the ring or wraps around it: it crosses over the ring only once, at the lower right. Where the blue stripe leaves the ring, separate it from the ring with a thin line of light so the two do not melt into each other. Three clearly visible stripes in Dominican flag order, top to bottom: a luminous blue stripe (#4F86F0), a real wide bright white stripe (#FFFFFF) and a vivid red stripe (#CE1126). The order never flips anywhere along the ribbon. Approximate widths: blue 42%, white 33%, red 25%. Red is the thinnest and stays a small accent, but red and white must be clearly visible.

Rendering rules: realistic materials, soft even studio light from the upper left. NO cast shadows, no drop shadow, no contact shadow, no floor, no floor reflection, no vignette, no glow, no halo, no neon. Colors vivid, pure and solid: never muted, dull, greyish or washed out. Mood: sober, precise, trustworthy, premium corporate identity. No purple, no circuits, no brains, no stars, no futuristic tech clichés.

Background: fully transparent (PNG with a real alpha channel), the symbol cut out cleanly with crisp edges. If you cannot output real transparency, use one single flat solid #0B1220 background with no gradient, no vignette and no shadow. Square 1:1 canvas, symbol centered with generous margin, 2K resolution.
```

**1B-oscuro. Principal 3D, tema oscuro, con referencia (adjunta el boceto)**

```text
The attached image is the approved concept sketch for the brand "Quisoft One", a custom software company from the Dominican Republic. Match the quality of finish of the attached image: its 3D volume and its silk ribbon. Keep its concept (a thick Q ring, the map of the Dominican Republic inside, a flag ribbon that becomes the tail of the Q), but redo it as the version for a dark navy background (#0B1220), with these corrections:

1. Output only the symbol: no wordmark, no text, no tagline, no reflection of text.
2. Background fully transparent (PNG with a real alpha channel), symbol cut out cleanly. If you cannot output real transparency, use one single flat solid #0B1220 background with no gradient, no vignette, no shadow.
3. No cast shadows, no drop shadow, no floor, no floor reflection, no vignette, no neon glow, no halo. Realistic materials with soft even studio light from the upper left.
4. The ring and the map are very light icy blue-white (core #E4EEFF, lit edges #FFFFFF, shaded edges #9DB8F0), with strong contrast against the dark background. Cool white only: no cream, beige, ivory or warm tones, and no cyan or turquoise edge anywhere, including the inner edge of the ring. Ribbon stripes: luminous blue #4F86F0, bright white #FFFFFF, vivid red #CE1126. Colors vivid, pure and solid, never muted, dull or greyish. No purple.
5. The map shows only the Dominican Republic (no Haiti), perfectly centered inside the hollow with clear breathing space all around it (the ribbon never crowds it), with a simplified smooth coastline (few large bays, no jagged or noisy edges). The Samaná peninsula is one clean, rounded shape with no hook at its tip. No small islands at all: no Saona, no Beata, no Catalina.
6. The ribbon must come out of the Q itself, not from behind it: it is born from the ring (from its inner edge), runs down along the body of the Q and falls freely to the lower right with two or three graceful, natural waves, as if settling by its own weight, ending as the tail of the Q. It is continuous with the shape of the letter. It never twists, never folds over itself and never passes behind the ring or wraps around it: it crosses over the ring only once, at the lower right. Where the blue stripe leaves the ring, separate it with a thin line of light so it does not melt into the ring.
7. Stripes in Dominican flag order, top to bottom: blue, white, red, and the order never flips anywhere along the ribbon. Approximate widths: blue 42%, white 33% (a real bright stripe), red 25%. Red is the thinnest and stays a small accent but is clearly visible.

Full description for safety: a thick light-colored Q ring with a centered 3D map of the Dominican Republic inside and a silk flag ribbon that comes out of the ring as its tail, made for a dark background. Sober, precise, premium corporate look. Square 1:1 canvas, symbol centered with generous margin, 2K resolution.
```

**1C. Plano, fondo claro (sin imagen)**

```text
Design a flat, professional brand symbol (isotype) for "Quisoft One", a custom software company from the Dominican Republic. The symbol contains no text and no letters other than the Q itself.

Composition: a bold, perfectly geometric capital letter Q built from a clean circle ring with an even, thick stroke. Inside the round counter of the Q sits a solid silhouette of the Dominican Republic only (the eastern part of Hispaniola, without Haiti), centered, with clear white breathing space all around it (it never touches the ring). The coastline must be simplified and smooth: only a few large bays, no small jagged notches, no noisy edges and no small islands (no Saona, Beata or Catalina), but the Samaná peninsula (one clean rounded shape) and the southwestern tip remain recognizable.

The tail of the Q is one smooth wavy ribbon that is born inside the ring, runs along the inner side of the ring, crosses over the ring in one graceful S-shaped wave and exits at the lower right. It is one single elegant shape with few, calm waves. It has three wide, clearly visible stripes in Dominican flag order, top to bottom: blue, white, red. The white stripe is a real stripe, as wide as the red one, framed between the blue and the red (where the ribbon crosses the blue ring the white stripe shows clearly). Approximate widths: blue 42%, white 33%, red 25% of the ribbon width. The ribbon never twists and the stripe order never flips. The whole ribbon is thick enough to read at small sizes.

Colors, exact and flat: Q ring and map in #0A2A6B; ribbon stripes #0A2A6B, #FFFFFF and #CE1126. Red must cover less than 5% of the whole symbol. Plain pure white #FFFFFF background.

Style: flat vector logo, solid fills only, crisp clean edges, no gradients, no shadows, no glow, no 3D, no texture, no purple, no tech clichés (no circuits, brains, stars or neon). Sober, precise, trustworthy, like a corporate identity from a top branding studio. Legible as a small app icon. Centered on a 1:1 canvas with generous margin, 2K resolution.
```

**1D. Plano, con referencia (adjunta el boceto)**

```text
The attached image is the approved concept sketch for the brand "Quisoft One", a custom software company from the Dominican Republic. Keep its concept and composition (a capital Q with the map of the Dominican Republic inside and a flag-colored silk ribbon that becomes the tail of the Q), but redraw it as a clean FLAT vector logo with the same elegance and proportions, with these rules:

1. Output only the symbol: no text, no tagline.
2. Flat solid colors only: no gradients, no shadows, no glow, no 3D, no reflections. Plain pure white #FFFFFF background.
3. Colors, exact: Q ring and map #0A2A6B; ribbon stripes #0A2A6B, #FFFFFF, #CE1126. Red under 5% of the symbol.
4. The map is only the Dominican Republic (no Haiti), centered inside the Q with clear space around it, with a simplified smooth coastline (few large bays, no jagged or noisy edges), with the Samaná peninsula recognizable as one clean rounded shape. No small islands (no Saona, Beata or Catalina).
5. The ribbon is born inside the ring, runs along its inner side, crosses over the ring in one S-shaped wave and exits at the lower right as the tail. Three wide stripes in flag order top to bottom: blue (about 42% of the width), white (about 33%, a real visible stripe), red (about 25%, the thinnest). The ribbon never twists and the order never flips.
6. Sober, precise, premium corporate identity, legible as a small icon. Square 1:1 canvas, centered, generous margin, 2K resolution.
```

**1E. Plano, fondo oscuro**

```text
Design a flat, professional brand symbol (isotype) for "Quisoft One", a custom software company from the Dominican Republic, for use on a dark background. The symbol contains no text and no letters other than the Q itself.

Composition: a bold, perfectly geometric capital letter Q built from a clean circle ring with an even, thick stroke. Inside the round counter sits a solid silhouette of the Dominican Republic only (the eastern part of Hispaniola, without Haiti), centered with clear space around it, with a simplified smooth coastline (few large bays, no jagged edges, no small islands) and a recognizable Samaná peninsula. The tail of the Q is one smooth wavy ribbon born inside the ring, running along its inner side, crossing over the ring in one S-shaped wave and exiting at the lower right. It has three wide stripes in Dominican flag order, top to bottom: blue, white, red. On the dark background the blue stripe is rendered in lighter blue #3B6FD4 so it stays visible, the white stripe is a real wide white stripe, and the red stripe is the thinnest.

Colors, exact and flat: solid background #0B1220; Q ring and map in #FFFFFF; ribbon stripes #3B6FD4, #FFFFFF, #CE1126. Red under 5% of the whole symbol.

Style: flat vector logo, solid fills only, crisp clean edges, no gradients, no shadows, no glow, no 3D, no purple, no tech clichés. Sober, precise, trustworthy. Legible as a small app icon. Centered on a 1:1 canvas with generous margin, 2K resolution.
```

**1F. Una tinta**

```text
Design a flat, single-color brand symbol (isotype) for "Quisoft One", a custom software company from the Dominican Republic. The symbol contains no text and no letters other than the Q itself.

Composition: a bold, perfectly geometric capital letter Q built from a clean circle ring with an even, thick stroke. Inside the round counter sits a solid silhouette of the Dominican Republic only (eastern part of Hispaniola, no Haiti), centered with clear space around it, with a simplified smooth coastline (no small islands) and a recognizable Samaná peninsula. The tail of the Q is one smooth wavy ribbon born inside the ring, running along its inner side, crossing over the ring in one S-shaped wave and exiting at the lower right. The ribbon is made of three wide stripes separated by clear white gaps (the three stripes stand for the flag colors in order: top, middle, bottom).

Color: one single color only, #0B1220, on a plain pure white #FFFFFF background. No other colors, no grays.

Style: flat vector logo, solid fill only, crisp clean edges, no gradients, no shadows, no glow, no 3D, no texture, no tech clichés. Sober and precise. Legible as a small icon. Centered on a 1:1 canvas with generous margin, 2K resolution.
```

**1G. Micro (favicon, 16 a 32 px)**

```text
Design a simplified flat brand symbol for use at very small sizes (16 to 32 px, favicon) for "Quisoft One", a custom software company from the Dominican Republic. No text and no letters other than the Q itself.

Composition: a capital Q built from a very thick circle ring (the stroke is about 30% of the ring radius). Inside the counter sits a very simplified solid silhouette of the Dominican Republic only (no Haiti): one smooth bold shape with almost no small bays, but with the Samaná peninsula and the pointed southwestern end still recognizable, centered with clear space around it. A short thick ribbon with two gentle waves is born inside the ring and exits at the lower right as the tail, with three thick stripes in flag order top to bottom: blue, white, red (each clearly visible).

Colors, exact and flat: ring and map #0A2A6B; ribbon stripes #0A2A6B, #FFFFFF, #CE1126; red under 5% of the symbol. Plain pure white #FFFFFF background.

Style: flat vector logo, solid fills, very crisp edges, no gradients, no shadows, no glow, no 3D, no tech clichés. It must stay recognizable when shrunk to 16 px. Centered on a 1:1 canvas with generous margin.
```

### Pieza 2: logotipo (solo el texto)

El texto es QUISOFT ONE. El palo izquierdo de la N de ONE lleva arriba el ganchito del número 1, así que se lee como N y como 1. El rojo es del lazo, no del logotipo.

**2A. Principal 3D, sin imagen**

```text
Create a premium, realistic 3D wordmark logo for "Quisoft One", a custom software company from the Dominican Republic. It must read exactly: QUISOFT ONE (all caps, two words with a clear, even space between them, spelled letter by letter Q-U-I-S-O-F-T, then O-N-E). Text only: no symbol, no icon, no tagline.

Typography: bold, wide, geometric sans-serif capitals in the spirit of Plus Jakarta Sans ExtraBold, with even stroke, careful kerning and real extruded depth (thick solid 3D letters with a soft bevel). Finish: clean polished silver-white metal with soft natural reflections, one single consistent finish for all letters.

Key detail: in the word ONE, the letter N hides the number 1. The left vertical stem of the N has a short angled flag at its top left, exactly like the top of a numeral "1", so that stem reads as a "1" while the diagonal and the right stem complete the N. That "1" part (stem with flag) is glossy, vivid royal blue (#143FA3 core with brighter highlights up to #3D6FE0, darker edges #0A2A6B); the rest of the N stays silver. It must read as ONE at a glance and reveal the 1 on a second look.

Rendering rules: realistic materials, soft even studio light from the upper left. NO cast shadows, no drop shadow, no floor, no floor reflection, no vignette, no glow, no halo, no neon. Colors vivid, pure and solid, never muted, dull or greyish. Sober, precise, premium corporate. No purple, no tech clichés.

Background: fully transparent (PNG with a real alpha channel), the wordmark cut out cleanly with crisp edges. If you cannot output real transparency, use one single flat solid #0B1220 background with no gradient, no vignette and no shadow. Horizontal 3:1 canvas, generous margin, 2K resolution.
```

**2B. Principal 3D, con referencia (adjunta el boceto)**

```text
The attached image is the approved concept sketch for the brand "Quisoft One". Match the quality of finish of its 3D wordmark (extruded letters, silver metal, blue accent), but fix these problems:

1. Output only the wordmark QUISOFT ONE (no symbol, no tagline, no ribbon). Spelling exactly Q-U-I-S-O-F-T, then O-N-E.
2. All letters use one consistent finish (polished silver-white). Do not color SOFT in blue. The only blue part is the "1" hidden in the N of ONE.
3. Even letter spacing and a normal, clear space between QUISOFT and ONE (in the sketch the spacing is uneven).
4. In ONE, the left vertical stem of the N has a short angled flag at its top left like a numeral "1", in glossy vivid royal blue (#143FA3 core, highlights up to #3D6FE0, darker edges #0A2A6B), while the rest of the N is silver. It reads as ONE at a glance and shows the 1 on a second look.
5. Background fully transparent (PNG with a real alpha channel). If you cannot output real transparency, use one single flat solid #0B1220 background with no gradient, no vignette, no shadow.
6. No cast shadows, no drop shadow, no floor, no floor reflection, no vignette, no neon glow, no halo. Realistic materials, soft even studio light. Colors vivid, pure and solid, never muted or dull. No purple.

Full description for safety: bold wide geometric sans-serif capitals (like Plus Jakarta Sans ExtraBold), extruded 3D, horizontal 3:1 canvas, generous margin, 2K resolution.
```

**2C. Plano, fondo claro**

```text
Design a flat wordmark logo for "Quisoft One", a custom software company from the Dominican Republic. It must read exactly: QUISOFT ONE (all caps, two words, a clear space between them, spelled letter by letter Q-U-I-S-O-F-T, then O-N-E). Text only: no symbol, no icon, no tagline.

Typography: a custom geometric sans-serif in a bold weight, wide and stable, in the spirit of Plus Jakarta Sans ExtraBold. Even stroke thickness, carefully kerned, sharp and professional.

Key detail: in the word ONE, the letter N hides the number 1. The left vertical stem of the N gets a short angled flag at its top left, exactly like the top of a numeral "1", so that stem reads as a "1" while the diagonal and the right stem complete the N. It must read naturally as "ONE" at a glance and reveal the 1 on a second look. The "1" part (left stem with its flag) is #0A2A6B; all other letters are #0B1220.

Style: flat solid colors only, no gradients, no shadows, no 3D, no outlines, no purple, no tech clichés. Plain pure white #FFFFFF background, horizontal 3:1 canvas, generous margin, 2K resolution.
```

**2D. Plano, fondo oscuro**

```text
Design a flat wordmark logo for "Quisoft One", a custom software company from the Dominican Republic, for use on a dark background. It must read exactly: QUISOFT ONE (all caps, two words, a clear space between them, spelled letter by letter Q-U-I-S-O-F-T, then O-N-E). Text only: no symbol, no icon, no tagline.

Typography: a custom geometric sans-serif in a bold weight, wide and stable, in the spirit of Plus Jakarta Sans ExtraBold. Even stroke thickness, carefully kerned, sharp and professional.

Key detail: in the word ONE, the letter N hides the number 1. The left vertical stem of the N gets a short angled flag at its top left, exactly like the top of a numeral "1", so that stem reads as a "1" while the diagonal and the right stem complete the N. It must read as "ONE" at a glance and reveal the 1 on a second look. Letters in #FFFFFF; the "1" part (left stem with its flag) in #3B6FD4 so it stays visible.

Style: flat solid colors only, no gradients, no shadows, no 3D, no outlines, no purple, no tech clichés. Solid background #0B1220, horizontal 3:1 canvas, generous margin, 2K resolution.
```

### Pieza 3: isologo (texto y símbolo en una sola unidad)

El símbolo toma el lugar de la Q de QUISOFT y la cola del lazo pasa por debajo de las letras. Cada prompt describe todo; no necesita las imágenes anteriores.

**3A. Principal 3D, sin imagen**

```text
Create a premium, realistic 3D isologo (symbol and text fused into one inseparable unit) for "Quisoft One", a custom software company from the Dominican Republic. The text must read exactly: QUISOFT ONE (all caps, spelled Q-U-I-S-O-F-T, then O-N-E, with a clear space between the two words). No tagline.

The symbol IS the first letter: the Q of QUISOFT is a thick ring in deep vivid royal blue (core #143FA3, brighter highlights up to #3D6FE0, darker edges #0A2A6B) with real volume, a soft bevel and a satin lacquer finish, slightly taller than the other capitals and sitting on the same baseline. Inside its hollow, centered with breathing space around it, is a 3D extruded map of the Dominican Republic only (no Haiti) in blue, one subtle step lighter than the ring (core #2152C4), with a simplified smooth coastline and no small islands. A realistic silk ribbon comes out of the ring itself (not from behind it, continuous with its form, its blue stripe separated from the ring by a thin line of light), never twists and never passes behind the ring, runs down along the Q and falls freely to the right with graceful natural waves, continuing as a thin underline beneath UISOFT and ending under the O of ONE. The ribbon has three stripes in flag order, top to bottom: blue #1F56C9, white #FFFFFF (a real bright stripe), red #CE1126 (the thinnest accent).

The other letters (UISOFT and ONE) are bold, wide, geometric sans-serif capitals in the spirit of Plus Jakarta Sans ExtraBold, extruded in 3D, in polished silver-white metal, one consistent finish. In ONE, the N hides the number 1: its left vertical stem has a short angled flag at the top left like a numeral 1, in glossy vivid royal blue; it reads as ONE first and shows the 1 on a second look.

Rendering rules: realistic materials, soft even studio light from the upper left. NO cast shadows, no drop shadow, no floor, no floor reflection, no vignette, no glow, no halo, no neon. Colors vivid, saturated, pure and solid, never muted, dull or greyish. Sober, precise, premium corporate identity. No purple, no tech clichés.

Background: fully transparent (PNG with a real alpha channel), everything cut out cleanly with crisp edges. If you cannot output real transparency, use one single flat solid #0B1220 background with no gradient, no vignette and no shadow. Horizontal 3:1 canvas, generous margin, 2K resolution.
```

**3B. Principal 3D, con referencia (adjunta el boceto)**

```text
The attached image is the approved concept sketch for the brand "Quisoft One". Match the quality of finish of the attached image (3D glossy blue Q ring, silk flag ribbon, extruded silver letters) and build the final isologo, with these corrections:

1. The text must read exactly QUISOFT ONE, spelled Q-U-I-S-O-F-T then O-N-E, with even letter spacing and a normal clear space between the two words. All letters in the same polished silver-white finish (do not color SOFT in blue). No tagline.
2. The symbol is the Q of QUISOFT: a thick blue Q ring, slightly taller than the other letters and on the same baseline, with a centered 3D map of the Dominican Republic only (no Haiti, simplified smooth coastline, breathing space around it) inside.
3. The silk ribbon comes out of the ring itself (not from behind it, continuous with its form, its blue stripe separated from the ring by a thin line of light), runs down along the Q and falls freely to the right with graceful natural waves, continuing as a thin underline beneath UISOFT and ending under the O of ONE. Stripes in flag order top to bottom: blue, white (a real bright stripe), red (thinnest).
4. In ONE, the left stem of the N has a short angled flag at its top left like a numeral 1, in glossy blue; the rest of the N is silver.
5. Colors vivid, saturated, pure and solid, never muted or dull: blue (core #143FA3, highlights up to #3D6FE0, darker edges #0A2A6B), white #FFFFFF, red #CE1126. No purple.
6. Background fully transparent (PNG with a real alpha channel). If you cannot output real transparency, use one single flat solid #0B1220 background with no gradient, no vignette, no shadow.
7. No cast shadows, no drop shadow, no floor, no floor reflection, no vignette, no neon glow, no halo. Realistic materials, soft even studio light.

Horizontal 3:1 canvas, generous margin, 2K resolution.
```

**3C. Plano, fondo claro**

```text
Design a flat isologo (symbol and text fused into one inseparable unit) for "Quisoft One", a custom software company from the Dominican Republic. The text must read exactly: QUISOFT ONE (all caps, spelled Q-U-I-S-O-F-T, then O-N-E, with a clear space between the two words). No tagline.

The symbol IS the first letter: the Q of QUISOFT is a bold, geometric Q made from a clean circle ring with an even, thick stroke, slightly taller than the other capitals and sitting on the same baseline. Inside its counter is a solid silhouette of the Dominican Republic only (eastern part of Hispaniola, no Haiti), centered with clear space around it, with a simplified smooth coastline (few large bays, no jagged edges) and a recognizable Samaná peninsula. A smooth wavy ribbon is born inside the ring, crosses over it in one S-shaped wave and continues to the right as a thin underline beneath UISOFT, ending under the O of ONE. The ribbon has three clearly visible stripes in Dominican flag order, top to bottom: blue (about 42%), white (about 33%, a real stripe), red (about 25%, the thinnest).

The other letters (UISOFT and ONE) use a bold geometric sans-serif in the spirit of Plus Jakarta Sans ExtraBold, evenly kerned. In ONE, the N hides the number 1: its left vertical stem has a short angled flag at the top left like a numeral 1, so it reads as ONE first and shows the 1 on a second look.

Colors, exact and flat: Q ring, map and the 1 part of the N in #0A2A6B; all other letters in #0B1220; ribbon stripes #0A2A6B, #FFFFFF, #CE1126. Red under 5% of the whole logo and never as heavy as the blue. Plain pure white #FFFFFF background.

Style: flat vector logo, solid fills only, no gradients, no shadows, no glow, no 3D, no purple, no tech clichés. Sober, precise, trustworthy, corporate identity by a top branding studio. Horizontal 3:1 canvas, generous margin, 2K resolution.
```

**3D. Plano, fondo oscuro**

```text
Design a flat isologo (symbol and text fused into one inseparable unit) for "Quisoft One", a custom software company from the Dominican Republic, for use on a dark background. The text must read exactly: QUISOFT ONE (all caps, spelled Q-U-I-S-O-F-T, then O-N-E, with a clear space between the two words). No tagline.

The symbol IS the first letter: the Q of QUISOFT is a bold, geometric Q made from a clean circle ring with an even, thick stroke, slightly taller than the other capitals and on the same baseline. Inside its counter is a solid silhouette of the Dominican Republic only (eastern part of Hispaniola, no Haiti), centered with clear space around it, with a simplified smooth coastline and a recognizable Samaná peninsula. A smooth wavy ribbon is born inside the ring, crosses over it in one S-shaped wave and continues to the right as a thin underline beneath UISOFT, ending under the O of ONE, with three stripes in flag order top to bottom: light blue, white (a real stripe), red (thinnest).

The other letters use a bold geometric sans-serif in the spirit of Plus Jakarta Sans ExtraBold, evenly kerned. In ONE, the N hides the number 1: its left stem has a short angled flag at the top left like a numeral 1, reading as ONE first and showing the 1 on a second look.

Colors, exact and flat: solid background #0B1220; Q ring, map and all letters in #FFFFFF; the 1 part of the N in #3B6FD4; ribbon stripes #3B6FD4, #FFFFFF, #CE1126. Red under 5% of the whole logo.

Style: flat vector logo, solid fills only, no gradients, no shadows, no glow, no 3D, no purple, no tech clichés. Sober, precise, trustworthy. Horizontal 3:1 canvas, generous margin, 2K resolution.
```

Si el lazo por debajo carga mucho, quédate con la versión sin subrayado: en un chat de seguimiento pega `Remove the underline; the ribbon ends as the Q's tail only. Keep everything else exactly the same.`

## Checklist de revisión

Revisa cada resultado contra esta lista antes de aprobarlo. Si falla un punto, se corrige y no se aprueba todavía.

**Todas las piezas**

- [ ] Versión 3D: realista, sin sombras proyectadas, sin piso ni reflejo, colores vivos y puros (nada opaco ni grisoso) y fondo transparente. Versión plana: sin degradados, brillos, sombras ni 3D.
- [ ] Usa solo los HEX de la paleta. Ojo con los azules eléctricos o morados que los modelos meten por su cuenta.
- [ ] El rojo se ve fino y no pesa igual que el azul.
- [ ] Al achicarlo a unos 32 px en tu pantalla, todavía se reconoce.
- [ ] No tiene elementos de más: ni lema, ni estrellas, ni circuitos, ni marcos.

**Isotipo**

- [ ] La Q se lee como Q y no como lupa ni como globo de chat.
- [ ] El mapa es de la República Dominicana sola: se reconoce Samaná y no aparece Haití. Tampoco puede parecer Cuba ni Puerto Rico.
- [ ] El lazo nace de la Q y termina como cola. No le da la vuelta entera.
- [ ] Las franjas del lazo van azul, blanco y rojo, en ese orden, y la roja es la más fina.
- [ ] El lazo no se tuerce, no se dobla y no pasa por detrás del aro: lo cruza una sola vez, abajo a la derecha. El orden de las franjas no se invierte en ningún punto.
- [ ] El mapa no tiene islotes (Saona, Beata, Catalina), Samaná no termina en garfio y el lazo no le quita aire.
- [ ] En 3D claro, el mapa y el aro no se funden: el mapa va un paso más claro.
- [ ] En 3D oscuro, el aro y el mapa son blanco frío: nada crema, beige ni cian.

**Logotipo e isologo**

- [ ] Dice exactamente QUISOFT ONE, sin letras de más ni de menos.
- [ ] La N se lee como N a primera vista y el 1 se descubre después.
- [ ] Las letras tienen el mismo grosor y el espaciado es parejo.
- [ ] En el isologo, el símbolo y el texto se ven como una sola pieza.

## Cómo pedir correcciones

Pide un solo cambio por mensaje, sobre la imagen que más te gustó, y cierra siempre con «Keep everything else exactly the same.».

| Problema | Frase para pegar |
| --- | --- |
| Salió con brillo o 3D | `Make it completely flat: solid fills only, remove all gradients, shadows, glow and 3D.` |
| Colores cambiados | `Use only these exact colors: #0A2A6B, #0B1220, #FFFFFF, #CE1126.` |
| Mucho rojo | `Make the red stripe much thinner, under 5% of the logo.` |
| Mapa incorrecto | `The map must be only the Dominican Republic (no Haiti), with the Samaná peninsula visible. Make it simpler and larger.` |
| El lazo da muchas vueltas | `Simplify the ribbon to one smooth wave that becomes the Q's tail.` |
| Franjas en otro orden | `Ribbon stripes top to bottom: blue, white, red. Red is the thinnest.` |
| El lazo se tuerce o pasa por detrás del aro | `Redo the ribbon only: it is born from the inner edge of the ring, never twists, never folds and never passes behind the ring. It crosses over the ring only once, at the lower right, as the tail of the Q. Stripe order blue, white, red along its whole length.` |
| El rojo igual de ancho que el blanco | `Ribbon widths: blue about 42%, white about 33%, red about 25%. Red is the thinnest.` |
| Costa dentada o con islotes | `Simplify the coastline: few large bays, no jagged edges. Remove all small islands (Saona, Beata, Catalina). Samaná is one clean rounded peninsula with no hook.` |
| El mapa queda pegado o apretado por el lazo | `Center the map in the hollow with clear space all around it; the ribbon must not crowd it.` |
| El mapa se funde con el aro (3D claro) | `Make the map one subtle step lighter than the ring (map core #2152C4, ring core #143FA3) so they never merge.` |
| Azul apagado o grisoso (3D claro) | `Ring in deep vivid royal blue: core #143FA3, highlights up to #3D6FE0, darker edges #0A2A6B. Never muted or greyish.` |
| Tonos crema o borde cian (3D oscuro) | `Ring and map in cool icy white: core #E4EEFF, lit edges #FFFFFF, shaded edges #9DB8F0. Remove every cream, beige or cyan tone, including the inner edge of the ring.` |
| Texto mal escrito | `Fix the text so it reads exactly QUISOFT ONE.` |
| No se ve el 1 en la N | `Make the flag at the top of the N's left stem clearer so it reads as a numeral 1.` |
| El 1 se ve demasiado | `Make the 1 more subtle so the word reads as ONE first.` |

Si después de 3 correcciones sigue fallando, empieza de nuevo con el prompt completo. Los modelos se van ensuciando cuando se les corrige mucho seguido.

## Después de generar: vector y entregables

Nano Banana Pro 3 entrega imágenes, no vectores. Antes de usar el logo en web, impresión o rótulos, hay que pasarlo a SVG.

- **Vectorizar:** usa Image Trace en Illustrator, Trace Bitmap en Inkscape o vectorizer.ai. Después revisa a mano que las curvas queden limpias y que los colores sean los HEX exactos.
- **Si no quieres hacerlo tú:** mándame la imagen aprobada y la paso a SVG limpio, con los colores exactos y las versiones clara, oscura, una tinta y micro.
- **Entregables finales por pieza:** SVG y PNG en principal, fondo oscuro, una tinta y micro (solo el isotipo).
- **Revisión:** antes de usarlo como marca definitiva, conviene que lo revise un diseñador profesional.

## Fuentes

- [7 consejos para Nano Banana Pro (Google)](https://blog.google/products/gemini/prompting-tips-nano-banana-pro/): definir el papel de cada imagen de referencia, especificar el texto exacto y el formato del lienzo, y generar en 1K, 2K o 4K. El texto pequeño y la ortografía pueden fallar.
