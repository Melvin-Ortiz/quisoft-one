# Quisoft One: escenas de Inicio y prompts de arte (versión 2)

16-dic-2026 · Reemplaza la versión 1 de este documento. Parte de los docs 03, 07 y 09.

**Por qué hay versión 2.** La primera ronda de generaciones (13 imágenes) mostró que los prompts eran insuficientes: la Q salió redibujada en vidrio gris, el lazo se torcía y mostraba el reverso, el rojo pesaba más de lo permitido, las piezas parecían de banco de imágenes y el tríptico no era una familia. Además solo se había usado el isotipo del tema oscuro. Esta versión corrige el método y la cobertura.

## 1. Los dos temas: claro y oscuro [Decidido]

| | Tema **oscuro** | Tema **claro** |
| --- | --- | --- |
| Isotipo que se adjunta | `identidad/aprobada/ISOTIPO/ISOTIPO_v2_TEMA_OSCURO.png` (aro y mapa blancos de cerámica satinada, lazo tricolor) | `identidad/aprobada/ISOTIPO/ISOTIPO_v2_TEMA_CLARO.png` (aro y mapa azul #1F4FC0, lazo tricolor) |
| Fondo de escena | Azul noche #0B1220 | Gris cálido muy claro #F2F3F5 |
| Azul del lazo en la imagen | #3B6FD4 | #1F56C9 |
| Luz | Contraluz frío, sombras profundas | Luz de ventana suave, sombras largas y difusas |
| Dónde se usa | Héroe, prueba, sistemas, constancia, cierre | Públicos, paquetes y la versión clara de la portada y el cierre |

**Regla:** toda pieza lleva su tono en el nombre (`-oscuro` o `-claro`). Las secciones fijan su tono (ritmo oscuro y claro del doc 09 §3.2), y la portada y el cierre existen en los dos tonos para el tema claro del sitio.

## 2. Método nuevo [Decidido]

1. **La Q nunca se deja a la interpretación de la IA.** Cada pieza con el símbolo tiene dos prompts: **con símbolo** (se adjunta el archivo y se describe el objeto, su material y su recorrido con todo detalle) y **solo escenario** (sin símbolo; el símbolo real, el PNG aprobado, se coloca en código). Se usa primero el de «con símbolo»; si sale redibujado, se pasa al de «solo escenario», que es el camino seguro.
2. **Cada prompt es completo e independiente:** se pega solo, sin leer otro. Por eso repiten el lazo, la calidad y las prohibiciones.
3. **El lazo se especifica como objeto:** cinta de seda satinada de 25 mm, una sola cara visible, sin torsión, franjas azul 42 %, blanco 33 % y rojo 25 % (la más fina), rojo por debajo del 5 % del encuadre.
4. **Dirección fotográfica en cada prompt:** lente, apertura, altura de cámara, esquema de luz con posición y temperatura, materiales, composición con coordenadas y zona libre para el texto.
5. **Serie:** el tríptico I04 comparte cuarto, horizonte, cámara y luz. Los tres telones I08 comparten esquema de luz y tratamiento.
6. **Entrega:** pide **cuatro variantes** de cada pieza, escoge la mejor, y genera en **4K** (3840 px o más en el lado largo). Guarda con el nombre de la pieza: `identidad/plataforma/<código>-v1.png`. Si el generador no llega a 4K, se amplía con un escalador antes de integrar.
7. **Correcciones:** una por mensaje, en el formato «Keep everything the same, only…».

## 3. Resumen de la primera ronda (para no repetir errores)

| Imagen | Pieza | Veredicto |
| --- | --- | --- |
| 1, 2, 3 | I01 | Rechazadas: Q redibujada y lazo torcido (la 1 y la 2 son idénticas) |
| 4 | I02 | Casi sirve, pero el lazo se tuerce y muestra el reverso |
| 5 | I03 | Placas de vidrio genéricas; el lazo casi no se ve |
| 6 | I04-A | Foto de catálogo sin drama de luz |
| 7 | I04-B | La mejor del tríptico: hilera de carpetas blancas con haz de luz; se repite con ajustes |
| 8 | I04-C | Estéril, parece banco de imágenes |
| 9, 10, 11 | I08-A, B, C | Sin idea (A), imita la Q (B), interesante pero con el lazo torcido (C) |
| 12 | I05 | La mejor en concepto: fuga de baldosas con el lazo recorriéndolas |
| 13 | I09 | Caja de regalo con moño: contradice el tono serio |



---

## Escena 1 · Portada

### I01-oscuro-logo-escritorio · Portada · tema oscuro · con el símbolo (adjunto) · escritorio 16:9

- **Dónde va:** Héroe de Inicio (póster y base del video V01)
- **Adjuntar:** `identidad/aprobada/ISOTIPO/ISOTIPO_v2_TEMA_OSCURO.png`
- **Zona libre para el texto:** Izquierda 42 % (escritorio)
- **Archivo final:** `identidad/plataforma/I01-oscuro-logo-escritorio-v1.png`

```text
Create a premium, cinematic hero still for the website of Quisoft One, a custom software company from the Dominican Republic. The attached file is the approved brand symbol (dark-theme version); it must appear in the image exactly as in the attachment.

THE SYMBOL (dark-theme version), to be reproduced exactly from the attached file, as a physical object: a thick circular ring that forms the body of the letter Q, made of OPAQUE matte-satin white ceramic with a soft rounded bevel (pure white where lit, very light cool grey #E8EDF5 in shade). It is NOT glass, NOT translucent, NOT metal, NOT grey, NOT textured, and has no inner glow. Inside the ring, a smooth flat-topped silhouette of the territory of the Dominican Republic, in the same white satin ceramic, raised only a few millimetres, with a clean smooth outline and NO mountain relief and NO terrain texture. A tri-color silk satin ribbon (blue, white, red, in that order from its top edge to its bottom edge) enters from behind the lower-left inner side of the ring, loops forward over the bottom of the ring and leaves at the lower right as the tail of the Q, with one soft S-shaped wave and a clean diagonal cut at its end. Proportions, thickness of the ring, shape of the map and the path of the ribbon must stay identical to the attached image. Do not redraw, restyle, recolor, simplify or reinterpret any part of it.

THE SCENE. A monolithic night-blue studio, color #0B1220, with a matte black basalt floor of very low reflectivity that fades into the darkness; no visible horizon line. A large soft key light (a 2 m softbox, 5600 K) sits high at the upper left at 45 degrees and makes soft gradients on the object. A thin cool rim light (6500 K, about 20% of the key intensity) touches only the right edge. There is no fill light, so the left side of the object falls softly into shadow. On the floor, directly under the object, a single faint pool of cool light about 1.2 times the object's width, fading out smoothly. A barely visible volumetric haze adds depth in the far background.

COMPOSITION AND CAMERA. Landscape 16:9. 85 mm lens, f/4, camera at the height of the object's center with a 5 degree low angle. The symbol is the hero: it floats about 8% of its own height above the floor, centered at 70% of the frame width and 48% of the frame height, about 58% of the frame height in diameter, facing the camera with a very slight 8 degree turn. The left 42% of the frame stays a calm, dark-to-darker gradient with no objects, reserved for a headline that will be added later in code.

THE RIBBON. It is a real 25 mm silk satin ribbon with finely woven selvedge edges. Only its front face is ever visible: it is never twisted, never folded, never rolled, never crosses over itself and its two edges always stay parallel. Across its width it has exactly three straight longitudinal stripes with razor-sharp boundaries, in this fixed order from the top edge to the bottom edge: royal blue #3B6FD4 (42% of the width), pure white #FFFFFF (33% of the width), crimson red #CE1126 (25% of the width, always clearly the thinnest stripe). The satin sheen is soft and directional, with a visible fine weave at close range; the blue deepens in shadow but never turns black or grey; the red is saturated but occupies a very small part of the frame (under 5% of the image area). For the ribbon that is part of the symbol itself, the attached image has priority: keep its exact path, loop and wave.

IMAGE QUALITY. Cinematic still with a restrained filmic color grade, deep but not crushed blacks, high micro-contrast, very fine film grain (about 2%), no oversharpening. Render at the highest resolution available (at least 3840 px on the long side), clean edges, no banding in the dark gradients.

FORBIDDEN. No text, no letters, no numbers, no watermark, no signature. No logos other than the one explicitly described in this prompt. No people, hands, faces or silhouettes. No screens, no user interfaces. No stars, sparkles, particles, bokeh, lens flare, glow, neon, god rays. No purple, magenta, orange, gold or green. No circuits, robots, brains, padlocks, shields, globes or any technology cliche. No generic stock-photo look, no plastic-looking glossy 3D render, no HDR look, no over-smoothed AI surfaces, no extra objects that are not described.
```

**Correcciones típicas:**
- «Keep everything the same, only make the key light softer and move the floor pool of light slightly closer to the object.»
- «Keep everything the same, only reduce the rim light on the right edge by half.»
- «Keep everything the same, only make the background gradient a little darker at the left edge.»

### I01-oscuro-logo-movil · Portada · tema oscuro · con el símbolo (adjunto) · celular 4:5

- **Dónde va:** Héroe de Inicio (póster y base del video V01)
- **Adjuntar:** `identidad/aprobada/ISOTIPO/ISOTIPO_v2_TEMA_OSCURO.png`
- **Zona libre para el texto:** 45 % inferior (celular)
- **Archivo final:** `identidad/plataforma/I01-oscuro-logo-movil-v1.png`

```text
Create a premium, cinematic hero still for the website of Quisoft One, a custom software company from the Dominican Republic. The attached file is the approved brand symbol (dark-theme version); it must appear in the image exactly as in the attachment.

THE SYMBOL (dark-theme version), to be reproduced exactly from the attached file, as a physical object: a thick circular ring that forms the body of the letter Q, made of OPAQUE matte-satin white ceramic with a soft rounded bevel (pure white where lit, very light cool grey #E8EDF5 in shade). It is NOT glass, NOT translucent, NOT metal, NOT grey, NOT textured, and has no inner glow. Inside the ring, a smooth flat-topped silhouette of the territory of the Dominican Republic, in the same white satin ceramic, raised only a few millimetres, with a clean smooth outline and NO mountain relief and NO terrain texture. A tri-color silk satin ribbon (blue, white, red, in that order from its top edge to its bottom edge) enters from behind the lower-left inner side of the ring, loops forward over the bottom of the ring and leaves at the lower right as the tail of the Q, with one soft S-shaped wave and a clean diagonal cut at its end. Proportions, thickness of the ring, shape of the map and the path of the ribbon must stay identical to the attached image. Do not redraw, restyle, recolor, simplify or reinterpret any part of it.

THE SCENE. A monolithic night-blue studio, color #0B1220, with a matte black basalt floor of very low reflectivity that fades into the darkness; no visible horizon line. A large soft key light (a 2 m softbox, 5600 K) sits high at the upper left at 45 degrees and makes soft gradients on the object. A thin cool rim light (6500 K, about 20% of the key intensity) touches only the right edge. There is no fill light, so the left side of the object falls softly into shadow. On the floor, directly under the object, a single faint pool of cool light about 1.2 times the object's width, fading out smoothly. A barely visible volumetric haze adds depth in the far background.

COMPOSITION AND CAMERA. Portrait 4:5. 85 mm lens, f/4, camera at the height of the object's center with a 5 degree low angle. The symbol is the hero: it floats about 8% of its own height above the floor, centered horizontally at 50% of the frame width and 33% of the frame height, about 60% of the frame width in diameter, facing the camera with a very slight 8 degree turn. The lower 45% of the frame stays a calm, empty, smoothly graded area reserved for a headline that will be added later in code.

THE RIBBON. It is a real 25 mm silk satin ribbon with finely woven selvedge edges. Only its front face is ever visible: it is never twisted, never folded, never rolled, never crosses over itself and its two edges always stay parallel. Across its width it has exactly three straight longitudinal stripes with razor-sharp boundaries, in this fixed order from the top edge to the bottom edge: royal blue #3B6FD4 (42% of the width), pure white #FFFFFF (33% of the width), crimson red #CE1126 (25% of the width, always clearly the thinnest stripe). The satin sheen is soft and directional, with a visible fine weave at close range; the blue deepens in shadow but never turns black or grey; the red is saturated but occupies a very small part of the frame (under 5% of the image area). For the ribbon that is part of the symbol itself, the attached image has priority: keep its exact path, loop and wave.

IMAGE QUALITY. Cinematic still with a restrained filmic color grade, deep but not crushed blacks, high micro-contrast, very fine film grain (about 2%), no oversharpening. Render at the highest resolution available (at least 3840 px on the long side), clean edges, no banding in the dark gradients.

FORBIDDEN. No text, no letters, no numbers, no watermark, no signature. No logos other than the one explicitly described in this prompt. No people, hands, faces or silhouettes. No screens, no user interfaces. No stars, sparkles, particles, bokeh, lens flare, glow, neon, god rays. No purple, magenta, orange, gold or green. No circuits, robots, brains, padlocks, shields, globes or any technology cliche. No generic stock-photo look, no plastic-looking glossy 3D render, no HDR look, no over-smoothed AI surfaces, no extra objects that are not described.
```

**Correcciones típicas:**
- «Keep everything the same, only make the key light softer and move the floor pool of light slightly closer to the object.»
- «Keep everything the same, only reduce the rim light on the right edge by half.»
- «Keep everything the same, only make the background gradient a little darker at the left edge.»

### I01-oscuro-escenario-escritorio · Portada · tema oscuro · solo el escenario, sin símbolo · escritorio 16:9

- **Dónde va:** Héroe de Inicio (el símbolo real se coloca en código)
- **Adjuntar:** Nada
- **Zona libre para el texto:** Izquierda 42 % (escritorio)
- **Archivo final:** `identidad/plataforma/I01-oscuro-escenario-escritorio-v1.png`

```text
Create a premium, cinematic hero still for the website of Quisoft One, a custom software company from the Dominican Republic. This is an empty stage: the brand symbol is NOT drawn here, because it will be composited in afterwards.

THE SCENE. A monolithic night-blue studio, color #0B1220, with a matte black basalt floor of very low reflectivity that fades into the darkness; no visible horizon line. A large soft key light (a 2 m softbox, 5600 K) sits high at the upper left at 45 degrees and makes soft gradients on the object. A thin cool rim light (6500 K, about 20% of the key intensity) touches only the right edge. There is no fill light, so the left side of the object falls softly into shadow. On the floor, directly under the object, a single faint pool of cool light about 1.2 times the object's width, fading out smoothly. A barely visible volumetric haze adds depth in the far background.

COMPOSITION AND CAMERA. Landscape 16:9. 85 mm lens, f/4, camera at the height of the object's center with a 5 degree low angle. In this image the object is NOT present. Keep a perfectly clean, empty, softly lit circular area centered at 70% of the frame width and 48% of the frame height, about 58% of the frame height in diameter, with the floor light pool and the soft shadow already in place under it, as if an object had just been removed (no outline, no marks, no ghost), because the real symbol will be composited into it later. The left 42% of the frame stays a calm, dark-to-darker gradient with no objects, reserved for a headline that will be added later in code.

No ribbon appears in this image.

IMAGE QUALITY. Cinematic still with a restrained filmic color grade, deep but not crushed blacks, high micro-contrast, very fine film grain (about 2%), no oversharpening. Render at the highest resolution available (at least 3840 px on the long side), clean edges, no banding in the dark gradients.

FORBIDDEN. No text, no letters, no numbers, no watermark, no signature. No logos other than the one explicitly described in this prompt. No people, hands, faces or silhouettes. No screens, no user interfaces. No stars, sparkles, particles, bokeh, lens flare, glow, neon, god rays. No purple, magenta, orange, gold or green. No circuits, robots, brains, padlocks, shields, globes or any technology cliche. No generic stock-photo look, no plastic-looking glossy 3D render, no HDR look, no over-smoothed AI surfaces, no extra objects that are not described.
```

**Correcciones típicas:**
- «Keep everything the same, only make the key light softer and move the floor pool of light slightly closer to the object.»
- «Keep everything the same, only reduce the rim light on the right edge by half.»
- «Keep everything the same, only make the background gradient a little darker at the left edge.»

### I01-oscuro-escenario-movil · Portada · tema oscuro · solo el escenario, sin símbolo · celular 4:5

- **Dónde va:** Héroe de Inicio (el símbolo real se coloca en código)
- **Adjuntar:** Nada
- **Zona libre para el texto:** 45 % inferior (celular)
- **Archivo final:** `identidad/plataforma/I01-oscuro-escenario-movil-v1.png`

```text
Create a premium, cinematic hero still for the website of Quisoft One, a custom software company from the Dominican Republic. This is an empty stage: the brand symbol is NOT drawn here, because it will be composited in afterwards.

THE SCENE. A monolithic night-blue studio, color #0B1220, with a matte black basalt floor of very low reflectivity that fades into the darkness; no visible horizon line. A large soft key light (a 2 m softbox, 5600 K) sits high at the upper left at 45 degrees and makes soft gradients on the object. A thin cool rim light (6500 K, about 20% of the key intensity) touches only the right edge. There is no fill light, so the left side of the object falls softly into shadow. On the floor, directly under the object, a single faint pool of cool light about 1.2 times the object's width, fading out smoothly. A barely visible volumetric haze adds depth in the far background.

COMPOSITION AND CAMERA. Portrait 4:5. 85 mm lens, f/4, camera at the height of the object's center with a 5 degree low angle. In this image the object is NOT present. Keep a perfectly clean, empty, softly lit circular area centered horizontally at 50% of the frame width and 33% of the frame height, about 60% of the frame width in diameter, with the floor light pool and the soft shadow already in place under it, as if an object had just been removed (no outline, no marks, no ghost), because the real symbol will be composited into it later. The lower 45% of the frame stays a calm, empty, smoothly graded area reserved for a headline that will be added later in code.

No ribbon appears in this image.

IMAGE QUALITY. Cinematic still with a restrained filmic color grade, deep but not crushed blacks, high micro-contrast, very fine film grain (about 2%), no oversharpening. Render at the highest resolution available (at least 3840 px on the long side), clean edges, no banding in the dark gradients.

FORBIDDEN. No text, no letters, no numbers, no watermark, no signature. No logos other than the one explicitly described in this prompt. No people, hands, faces or silhouettes. No screens, no user interfaces. No stars, sparkles, particles, bokeh, lens flare, glow, neon, god rays. No purple, magenta, orange, gold or green. No circuits, robots, brains, padlocks, shields, globes or any technology cliche. No generic stock-photo look, no plastic-looking glossy 3D render, no HDR look, no over-smoothed AI surfaces, no extra objects that are not described.
```

**Correcciones típicas:**
- «Keep everything the same, only make the key light softer and move the floor pool of light slightly closer to the object.»
- «Keep everything the same, only reduce the rim light on the right edge by half.»
- «Keep everything the same, only make the background gradient a little darker at the left edge.»

### I01-claro-logo-escritorio · Portada · tema claro · con el símbolo (adjunto) · escritorio 16:9

- **Dónde va:** Héroe de Inicio (póster y base del video V01)
- **Adjuntar:** `identidad/aprobada/ISOTIPO/ISOTIPO_v2_TEMA_CLARO.png`
- **Zona libre para el texto:** Izquierda 42 % (escritorio)
- **Archivo final:** `identidad/plataforma/I01-claro-logo-escritorio-v1.png`

```text
Create a premium, cinematic hero still for the website of Quisoft One, a custom software company from the Dominican Republic. The attached file is the approved brand symbol (light-theme version); it must appear in the image exactly as in the attachment.

THE SYMBOL (light-theme version), to be reproduced exactly from the attached file, as a physical object: a thick circular ring that forms the body of the letter Q, in flat saturated royal blue #1F4FC0 satin-matte material with a soft rounded bevel, a very gentle lighter blue on the lit side and #163C96 in the shade. It is NOT glass, NOT translucent, NOT glossy plastic, NOT metal, NOT textured, and has no inner glow. Inside the ring, a smooth flat-topped silhouette of the territory of the Dominican Republic, in the same royal blue satin-matte material, raised only a few millimetres, with a clean smooth outline and NO mountain relief and NO terrain texture. The open interior of the ring shows the clean background of the scene. A tri-color silk satin ribbon (blue, white, red, in that order from its top edge to its bottom edge) enters from behind the lower-left inner side of the ring, loops forward over the bottom of the ring and leaves at the lower right as the tail of the Q, with one soft S-shaped wave and a clean diagonal cut at its end. Proportions, thickness of the ring, shape of the map and the path of the ribbon must stay identical to the attached image. Do not redraw, restyle, recolor, simplify or reinterpret any part of it.

THE SCENE. A bright, calm studio: seamless wall and floor in very light warm-neutral grey #F2F3F5 with a soft, almost imperceptible gradient to #E4E7EC toward the corners; no visible horizon line. A large soft window-like key light (2 m softbox, 5200 K) sits high at the upper left at 45 degrees and casts one long, soft, diffused shadow to the lower right. A very gentle fill from the right (about 15% of the key) keeps the shadow side open. On the floor under the object, a soft contact shadow and a second, wider, very light shadow that fades out smoothly.

COMPOSITION AND CAMERA. Landscape 16:9. 85 mm lens, f/4, camera at the height of the object's center with a 5 degree low angle. The symbol is the hero: it floats about 8% of its own height above the floor, centered at 70% of the frame width and 48% of the frame height, about 58% of the frame height in diameter, facing the camera with a very slight 8 degree turn. The left 42% of the frame stays a calm, very light gradient with no objects, reserved for a headline that will be added later in code.

THE RIBBON. It is a real 25 mm silk satin ribbon with finely woven selvedge edges. Only its front face is ever visible: it is never twisted, never folded, never rolled, never crosses over itself and its two edges always stay parallel. Across its width it has exactly three straight longitudinal stripes with razor-sharp boundaries, in this fixed order from the top edge to the bottom edge: royal blue #1F56C9 (42% of the width), pure white #FFFFFF (33% of the width), crimson red #CE1126 (25% of the width, always clearly the thinnest stripe). The satin sheen is soft and directional, with a visible fine weave at close range; the blue deepens in shadow but never turns black or grey; the red is saturated but occupies a very small part of the frame (under 5% of the image area). For the ribbon that is part of the symbol itself, the attached image has priority: keep its exact path, loop and wave.

IMAGE QUALITY. Editorial still with a restrained, slightly warm-neutral color grade, clean whites that are never blown out, soft tonal roll-off, very fine film grain (about 1.5%), no oversharpening. Render at the highest resolution available (at least 3840 px on the long side), clean edges, no banding in the soft gradients.

FORBIDDEN. No text, no letters, no numbers, no watermark, no signature. No logos other than the one explicitly described in this prompt. No people, hands, faces or silhouettes. No screens, no user interfaces. No stars, sparkles, particles, bokeh, lens flare, glow, neon, god rays. No purple, magenta, orange, gold or green. No circuits, robots, brains, padlocks, shields, globes or any technology cliche. No generic stock-photo look, no plastic-looking glossy 3D render, no HDR look, no over-smoothed AI surfaces, no extra objects that are not described.
```

**Correcciones típicas:**
- «Keep everything the same, only make the key light softer and move the floor pool of light slightly closer to the object.»
- «Keep everything the same, only make the fill light a little weaker.»
- «Keep everything the same, only make the cast shadow a little longer and lighter.»

### I01-claro-logo-movil · Portada · tema claro · con el símbolo (adjunto) · celular 4:5

- **Dónde va:** Héroe de Inicio (póster y base del video V01)
- **Adjuntar:** `identidad/aprobada/ISOTIPO/ISOTIPO_v2_TEMA_CLARO.png`
- **Zona libre para el texto:** 45 % inferior (celular)
- **Archivo final:** `identidad/plataforma/I01-claro-logo-movil-v1.png`

```text
Create a premium, cinematic hero still for the website of Quisoft One, a custom software company from the Dominican Republic. The attached file is the approved brand symbol (light-theme version); it must appear in the image exactly as in the attachment.

THE SYMBOL (light-theme version), to be reproduced exactly from the attached file, as a physical object: a thick circular ring that forms the body of the letter Q, in flat saturated royal blue #1F4FC0 satin-matte material with a soft rounded bevel, a very gentle lighter blue on the lit side and #163C96 in the shade. It is NOT glass, NOT translucent, NOT glossy plastic, NOT metal, NOT textured, and has no inner glow. Inside the ring, a smooth flat-topped silhouette of the territory of the Dominican Republic, in the same royal blue satin-matte material, raised only a few millimetres, with a clean smooth outline and NO mountain relief and NO terrain texture. The open interior of the ring shows the clean background of the scene. A tri-color silk satin ribbon (blue, white, red, in that order from its top edge to its bottom edge) enters from behind the lower-left inner side of the ring, loops forward over the bottom of the ring and leaves at the lower right as the tail of the Q, with one soft S-shaped wave and a clean diagonal cut at its end. Proportions, thickness of the ring, shape of the map and the path of the ribbon must stay identical to the attached image. Do not redraw, restyle, recolor, simplify or reinterpret any part of it.

THE SCENE. A bright, calm studio: seamless wall and floor in very light warm-neutral grey #F2F3F5 with a soft, almost imperceptible gradient to #E4E7EC toward the corners; no visible horizon line. A large soft window-like key light (2 m softbox, 5200 K) sits high at the upper left at 45 degrees and casts one long, soft, diffused shadow to the lower right. A very gentle fill from the right (about 15% of the key) keeps the shadow side open. On the floor under the object, a soft contact shadow and a second, wider, very light shadow that fades out smoothly.

COMPOSITION AND CAMERA. Portrait 4:5. 85 mm lens, f/4, camera at the height of the object's center with a 5 degree low angle. The symbol is the hero: it floats about 8% of its own height above the floor, centered horizontally at 50% of the frame width and 33% of the frame height, about 60% of the frame width in diameter, facing the camera with a very slight 8 degree turn. The lower 45% of the frame stays a calm, empty, smoothly graded area reserved for a headline that will be added later in code.

THE RIBBON. It is a real 25 mm silk satin ribbon with finely woven selvedge edges. Only its front face is ever visible: it is never twisted, never folded, never rolled, never crosses over itself and its two edges always stay parallel. Across its width it has exactly three straight longitudinal stripes with razor-sharp boundaries, in this fixed order from the top edge to the bottom edge: royal blue #1F56C9 (42% of the width), pure white #FFFFFF (33% of the width), crimson red #CE1126 (25% of the width, always clearly the thinnest stripe). The satin sheen is soft and directional, with a visible fine weave at close range; the blue deepens in shadow but never turns black or grey; the red is saturated but occupies a very small part of the frame (under 5% of the image area). For the ribbon that is part of the symbol itself, the attached image has priority: keep its exact path, loop and wave.

IMAGE QUALITY. Editorial still with a restrained, slightly warm-neutral color grade, clean whites that are never blown out, soft tonal roll-off, very fine film grain (about 1.5%), no oversharpening. Render at the highest resolution available (at least 3840 px on the long side), clean edges, no banding in the soft gradients.

FORBIDDEN. No text, no letters, no numbers, no watermark, no signature. No logos other than the one explicitly described in this prompt. No people, hands, faces or silhouettes. No screens, no user interfaces. No stars, sparkles, particles, bokeh, lens flare, glow, neon, god rays. No purple, magenta, orange, gold or green. No circuits, robots, brains, padlocks, shields, globes or any technology cliche. No generic stock-photo look, no plastic-looking glossy 3D render, no HDR look, no over-smoothed AI surfaces, no extra objects that are not described.
```

**Correcciones típicas:**
- «Keep everything the same, only make the key light softer and move the floor pool of light slightly closer to the object.»
- «Keep everything the same, only make the fill light a little weaker.»
- «Keep everything the same, only make the cast shadow a little longer and lighter.»

### I01-claro-escenario-escritorio · Portada · tema claro · solo el escenario, sin símbolo · escritorio 16:9

- **Dónde va:** Héroe de Inicio (el símbolo real se coloca en código)
- **Adjuntar:** Nada
- **Zona libre para el texto:** Izquierda 42 % (escritorio)
- **Archivo final:** `identidad/plataforma/I01-claro-escenario-escritorio-v1.png`

```text
Create a premium, cinematic hero still for the website of Quisoft One, a custom software company from the Dominican Republic. This is an empty stage: the brand symbol is NOT drawn here, because it will be composited in afterwards.

THE SCENE. A bright, calm studio: seamless wall and floor in very light warm-neutral grey #F2F3F5 with a soft, almost imperceptible gradient to #E4E7EC toward the corners; no visible horizon line. A large soft window-like key light (2 m softbox, 5200 K) sits high at the upper left at 45 degrees and casts one long, soft, diffused shadow to the lower right. A very gentle fill from the right (about 15% of the key) keeps the shadow side open. On the floor under the object, a soft contact shadow and a second, wider, very light shadow that fades out smoothly.

COMPOSITION AND CAMERA. Landscape 16:9. 85 mm lens, f/4, camera at the height of the object's center with a 5 degree low angle. In this image the object is NOT present. Keep a perfectly clean, empty, softly lit circular area centered at 70% of the frame width and 48% of the frame height, about 58% of the frame height in diameter, with the floor light pool and the soft shadow already in place under it, as if an object had just been removed (no outline, no marks, no ghost), because the real symbol will be composited into it later. The left 42% of the frame stays a calm, very light gradient with no objects, reserved for a headline that will be added later in code.

No ribbon appears in this image.

IMAGE QUALITY. Editorial still with a restrained, slightly warm-neutral color grade, clean whites that are never blown out, soft tonal roll-off, very fine film grain (about 1.5%), no oversharpening. Render at the highest resolution available (at least 3840 px on the long side), clean edges, no banding in the soft gradients.

FORBIDDEN. No text, no letters, no numbers, no watermark, no signature. No logos other than the one explicitly described in this prompt. No people, hands, faces or silhouettes. No screens, no user interfaces. No stars, sparkles, particles, bokeh, lens flare, glow, neon, god rays. No purple, magenta, orange, gold or green. No circuits, robots, brains, padlocks, shields, globes or any technology cliche. No generic stock-photo look, no plastic-looking glossy 3D render, no HDR look, no over-smoothed AI surfaces, no extra objects that are not described.
```

**Correcciones típicas:**
- «Keep everything the same, only make the key light softer and move the floor pool of light slightly closer to the object.»
- «Keep everything the same, only make the fill light a little weaker.»
- «Keep everything the same, only make the cast shadow a little longer and lighter.»

### I01-claro-escenario-movil · Portada · tema claro · solo el escenario, sin símbolo · celular 4:5

- **Dónde va:** Héroe de Inicio (el símbolo real se coloca en código)
- **Adjuntar:** Nada
- **Zona libre para el texto:** 45 % inferior (celular)
- **Archivo final:** `identidad/plataforma/I01-claro-escenario-movil-v1.png`

```text
Create a premium, cinematic hero still for the website of Quisoft One, a custom software company from the Dominican Republic. This is an empty stage: the brand symbol is NOT drawn here, because it will be composited in afterwards.

THE SCENE. A bright, calm studio: seamless wall and floor in very light warm-neutral grey #F2F3F5 with a soft, almost imperceptible gradient to #E4E7EC toward the corners; no visible horizon line. A large soft window-like key light (2 m softbox, 5200 K) sits high at the upper left at 45 degrees and casts one long, soft, diffused shadow to the lower right. A very gentle fill from the right (about 15% of the key) keeps the shadow side open. On the floor under the object, a soft contact shadow and a second, wider, very light shadow that fades out smoothly.

COMPOSITION AND CAMERA. Portrait 4:5. 85 mm lens, f/4, camera at the height of the object's center with a 5 degree low angle. In this image the object is NOT present. Keep a perfectly clean, empty, softly lit circular area centered horizontally at 50% of the frame width and 33% of the frame height, about 60% of the frame width in diameter, with the floor light pool and the soft shadow already in place under it, as if an object had just been removed (no outline, no marks, no ghost), because the real symbol will be composited into it later. The lower 45% of the frame stays a calm, empty, smoothly graded area reserved for a headline that will be added later in code.

No ribbon appears in this image.

IMAGE QUALITY. Editorial still with a restrained, slightly warm-neutral color grade, clean whites that are never blown out, soft tonal roll-off, very fine film grain (about 1.5%), no oversharpening. Render at the highest resolution available (at least 3840 px on the long side), clean edges, no banding in the soft gradients.

FORBIDDEN. No text, no letters, no numbers, no watermark, no signature. No logos other than the one explicitly described in this prompt. No people, hands, faces or silhouettes. No screens, no user interfaces. No stars, sparkles, particles, bokeh, lens flare, glow, neon, god rays. No purple, magenta, orange, gold or green. No circuits, robots, brains, padlocks, shields, globes or any technology cliche. No generic stock-photo look, no plastic-looking glossy 3D render, no HDR look, no over-smoothed AI surfaces, no extra objects that are not described.
```

**Correcciones típicas:**
- «Keep everything the same, only make the key light softer and move the floor pool of light slightly closer to the object.»
- «Keep everything the same, only make the fill light a little weaker.»
- «Keep everything the same, only make the cast shadow a little longer and lighter.»

### V01-oscuro · Bucle de la portada · tema oscuro

- **Dónde va:** Héroe de Inicio (video, sin sonido)
- **Adjuntar:** El fotograma aprobado `I01-oscuro-logo-escritorio` (o `-movil` para el video vertical)
- **Zona libre para el texto:** Igual que el fotograma
- **Archivo final:** `identidad/plataforma/V01-oscuro-v1.png`

```text
Animate the attached still image into a seamless 6-second loop. The still shows the approved brand symbol of Quisoft One floating in a night-blue studio (#0B1220). 

CAMERA. Almost static: a very slow push-in of about 3% over 3 seconds and an equally slow pull-back over the next 3 seconds, so the first frame and the last frame are identical. No shake, no handheld motion, no rotation.

THE SYMBOL. It never changes shape, size, color, material or position. The ring, the map and the ribbon tail stay exactly as in the still. The only life in the symbol is light: one soft sweep of highlight travels slowly across the satin surface of the ring from left to right over the 6 seconds, then the light returns to the starting state.

THE RIBBON (the tail of the Q). It breathes gently, like silk in a very light, steady breeze: small, calm undulations along its length, always showing only its front face, never twisting, never folding, stripes always in order blue, white, red from top edge to bottom edge.

BACKGROUND. Absolutely still. The floor light pool stays still.

FORBIDDEN. No new objects, no particles, no dust, no text, no flicker, no color shift, no morphing of the symbol, no zoom jumps, no sound, no music. Calm, precise, premium.
```

**Alternativa corta para Kling o Runway:** «Seamless 6 second loop from the attached still. Almost static camera, 3% slow push-in and back. The symbol never changes; only one soft highlight sweeps across the ring and the ribbon tail breathes gently like silk. Background still. No new objects, no text, no sound.»

**Correcciones típicas:**
- «Keep everything the same, only make the light sweep slower.»
- «Keep everything the same, only reduce the ribbon movement by half.»
- «Keep everything the same, only make sure the last frame matches the first frame exactly.»

### V01-claro · Bucle de la portada · tema claro

- **Dónde va:** Héroe de Inicio (video, sin sonido)
- **Adjuntar:** El fotograma aprobado `I01-claro-logo-escritorio` (o `-movil` para el video vertical)
- **Zona libre para el texto:** Igual que el fotograma
- **Archivo final:** `identidad/plataforma/V01-claro-v1.png`

```text
Animate the attached still image into a seamless 6-second loop. The still shows the approved brand symbol of Quisoft One floating in a bright light-grey studio (#F2F3F5). 

CAMERA. Almost static: a very slow push-in of about 3% over 3 seconds and an equally slow pull-back over the next 3 seconds, so the first frame and the last frame are identical. No shake, no handheld motion, no rotation.

THE SYMBOL. It never changes shape, size, color, material or position. The ring, the map and the ribbon tail stay exactly as in the still. The only life in the symbol is light: one soft sweep of highlight travels slowly across the satin surface of the ring from left to right over the 6 seconds, then the light returns to the starting state.

THE RIBBON (the tail of the Q). It breathes gently, like silk in a very light, steady breeze: small, calm undulations along its length, always showing only its front face, never twisting, never folding, stripes always in order blue, white, red from top edge to bottom edge.

BACKGROUND. Absolutely still. The floor light pool stays still.

FORBIDDEN. No new objects, no particles, no dust, no text, no flicker, no color shift, no morphing of the symbol, no zoom jumps, no sound, no music. Calm, precise, premium.
```

**Alternativa corta para Kling o Runway:** «Seamless 6 second loop from the attached still. Almost static camera, 3% slow push-in and back. The symbol never changes; only one soft highlight sweeps across the ring and the ribbon tail breathes gently like silk. Background still. No new objects, no text, no sound.»

**Correcciones típicas:**
- «Keep everything the same, only make the light sweep slower.»
- «Keep everything the same, only reduce the ribbon movement by half.»
- «Keep everything the same, only make sure the last frame matches the first frame exactly.»


---

## Escena 2 · Prueba MOFIS, «De horas a minutos»

### I03-oscuro · Fondo de la prueba MOFIS · tema oscuro (macro de papel contable)

- **Dónde va:** Sección «De horas a minutos»
- **Adjuntar:** Nada
- **Zona libre para el texto:** Izquierda 40 %
- **Archivo final:** `identidad/plataforma/I03-oscuro-v1.png`

```text
Create a dark, cinematic macro photograph for a website section about a measurable business result: accounting reconciliations that went from hours to minutes. The subject is the edge of an enormous, perfectly squared block of white ledger paper, seen at an extreme low angle so that the thousands of page edges read as a dense field of fine, razor-straight parallel lines that recede into the dark.

THE SCENE. The paper block fills the right 60% of the frame and runs away to the upper right in strong perspective. The environment is a night-blue studio (#0B1220) with no visible walls. A single narrow raking light (a 30 cm strip softbox, 5000 K) from the upper left grazes the page edges, so each line catches light and the pages shimmer with a subtle rhythm (no moire). The pages in the foreground are sharp; the depth of field falls off smoothly toward the far end. The paper is warm-white archival paper with slightly rounded corners, fully matte, with no printing and no marks.

ONE ACCENT. A single tri-color silk satin ribbon is inserted between two pages near the foreground as a bookmark and exits toward the lower left, lying flat with a gentle curve for about a third of the frame width. It is the only saturated element of the image.

THE RIBBON. It is a real 25 mm silk satin ribbon with finely woven selvedge edges. Only its front face is ever visible: it is never twisted, never folded, never rolled, never crosses over itself and its two edges always stay parallel. Across its width it has exactly three straight longitudinal stripes with razor-sharp boundaries, in this fixed order from the top edge to the bottom edge: royal blue #3B6FD4 (42% of the width), pure white #FFFFFF (33% of the width), crimson red #CE1126 (25% of the width, always clearly the thinnest stripe). The satin sheen is soft and directional, with a visible fine weave at close range; the blue deepens in shadow but never turns black or grey; the red is saturated but occupies a very small part of the frame (under 5% of the image area).

COMPOSITION AND CAMERA. Landscape 16:10. 100 mm macro lens, f/5.6, camera 6 cm above the floor looking along the block at a 10 degree angle. The left 40% of the frame is a calm dark gradient with no objects, reserved for a large headline and numbers added later in code.

IMAGE QUALITY. Cinematic still with a restrained filmic color grade, deep but not crushed blacks, high micro-contrast, very fine film grain (about 2%), no oversharpening. Render at the highest resolution available (at least 3840 px on the long side), clean edges, no banding in the dark gradients.

FORBIDDEN. No text, no letters, no numbers, no watermark, no signature. No logos other than the one explicitly described in this prompt. No people, hands, faces or silhouettes. No screens, no user interfaces. No stars, sparkles, particles, bokeh, lens flare, glow, neon, god rays. No purple, magenta, orange, gold or green. No circuits, robots, brains, padlocks, shields, globes or any technology cliche. No generic stock-photo look, no plastic-looking glossy 3D render, no HDR look, no over-smoothed AI surfaces, no extra objects that are not described.
```

**Correcciones típicas:**
- «Keep everything the same, only make the raking light slightly cooler.»
- «Keep everything the same, only make the ribbon shorter and closer to the bottom edge.»
- «Keep everything the same, only deepen the shadows on the left side.»


---

## Escena 3 · Públicos, tríptico

### I04-A-claro · Panel del tríptico · Empresas · tema claro

- **Dónde va:** Tríptico de públicos, panel A
- **Adjuntar:** Nada. Opcional para B y C: adjunta la imagen A ya aprobada y añade al principio «Match the lighting, wall, floor, horizon and camera of the attached image exactly» (la serie queda más pareja).
- **Zona libre para el texto:** Tercio superior y borde inferior
- **Archivo final:** `identidad/plataforma/I04-A-claro-v1.png`

```text
Create a light, architectural, editorial still life photograph for a tall panel of a website, in the spirit of premium product campaigns: calm, tactile, precise.

SHARED SET (this image belongs to a series of three that must look like one family): a quiet room with a lime-washed plaster wall in very pale warm grey #ECEDEA and a honed pale travertine floor with a faint natural vein; the horizon line where wall meets floor sits at 38% of the frame height. Morning light from a large unseen window on the left, soft, 5200 K, casting long, soft, diffused shadows to the right, with the faint, blurred shadow of a window mullion on the wall. Camera: 50 mm lens, f/5.6, at 15 degrees above the surface, subject centered at 52% of the frame width. Palette: warm-neutral whites and light greys; the only saturated element is the ribbon.

SUBJECT (Empresas: systems for large organizations where an error costs money). Three monumental closed hardcover ledgers bound in deep blue cloth #0A2A6B with uncoated white page edges, stacked in a precise stair-step: the largest at the bottom, the smallest on top, each perfectly aligned with the others, seen from the front-left. A single ribbon bookmark emerges from the top ledger and falls down the steps of the stack in two calm, wide folds, ending on the floor in a gentle curve about 40 cm long. Nothing is written or printed on the ledgers.

THE RIBBON. It is a real 25 mm silk satin ribbon with finely woven selvedge edges. Only its front face is ever visible: it is never twisted, never folded, never rolled, never crosses over itself and its two edges always stay parallel. Across its width it has exactly three straight longitudinal stripes with razor-sharp boundaries, in this fixed order from the top edge to the bottom edge: royal blue #1F56C9 (42% of the width), pure white #FFFFFF (33% of the width), crimson red #CE1126 (25% of the width, always clearly the thinnest stripe). The satin sheen is soft and directional, with a visible fine weave at close range; the blue deepens in shadow but never turns black or grey; the red is saturated but occupies a very small part of the frame (under 5% of the image area).

COMPOSITION. Portrait 4:5. The subject occupies the lower two thirds; the upper third is calm wall with a faint light gradient. The lower 40% of the frame must keep enough tonal calm to receive white text later in code over a dark gradient overlay, so avoid fine, busy detail in the very bottom edge.

IMAGE QUALITY. Editorial still with a restrained, slightly warm-neutral color grade, clean whites that are never blown out, soft tonal roll-off, very fine film grain (about 1.5%), no oversharpening. Render at the highest resolution available (at least 3840 px on the long side), clean edges, no banding in the soft gradients.

FORBIDDEN. No text, no letters, no numbers, no watermark, no signature. No logos other than the one explicitly described in this prompt. No people, hands, faces or silhouettes. No screens, no user interfaces. No stars, sparkles, particles, bokeh, lens flare, glow, neon, god rays. No purple, magenta, orange, gold or green. No circuits, robots, brains, padlocks, shields, globes or any technology cliche. No generic stock-photo look, no plastic-looking glossy 3D render, no HDR look, no over-smoothed AI surfaces, no extra objects that are not described.
```

**Correcciones típicas:**
- «Keep everything the same, only make the window light a little softer.»
- «Keep everything the same, only make the ribbon a little shorter.»
- «Keep everything the same, only move the subject slightly to the right.»

### I04-B-claro · Panel del tríptico · Firmas de servicios · tema claro

- **Dónde va:** Tríptico de públicos, panel B
- **Adjuntar:** Nada. Opcional para B y C: adjunta la imagen A ya aprobada y añade al principio «Match the lighting, wall, floor, horizon and camera of the attached image exactly» (la serie queda más pareja).
- **Zona libre para el texto:** Tercio superior y borde inferior
- **Archivo final:** `identidad/plataforma/I04-B-claro-v1.png`

```text
Create a light, architectural, editorial still life photograph for a tall panel of a website, in the spirit of premium product campaigns: calm, tactile, precise.

SHARED SET (this image belongs to a series of three that must look like one family): a quiet room with a lime-washed plaster wall in very pale warm grey #ECEDEA and a honed pale travertine floor with a faint natural vein; the horizon line where wall meets floor sits at 38% of the frame height. Morning light from a large unseen window on the left, soft, 5200 K, casting long, soft, diffused shadows to the right, with the faint, blurred shadow of a window mullion on the wall. Camera: 50 mm lens, f/5.6, at 15 degrees above the surface, subject centered at 52% of the frame width. Palette: warm-neutral whites and light greys; the only saturated element is the ribbon.

SUBJECT (Firmas de servicios: accountants, fiduciaries and organizations whose process becomes a system). A long low oak rack holds a row of eleven identical white archive folders standing upright with their spines toward the viewer, in perfect rhythm. The sixth folder is pulled forward by 6 cm. A single ribbon ties that folder with one flat, tight, square knot (not a bow), with the two short ends hanging about 12 cm. Nothing is written or printed on the folders.

THE RIBBON. It is a real 25 mm silk satin ribbon with finely woven selvedge edges. Only its front face is ever visible: it is never twisted, never folded, never rolled, never crosses over itself and its two edges always stay parallel. Across its width it has exactly three straight longitudinal stripes with razor-sharp boundaries, in this fixed order from the top edge to the bottom edge: royal blue #1F56C9 (42% of the width), pure white #FFFFFF (33% of the width), crimson red #CE1126 (25% of the width, always clearly the thinnest stripe). The satin sheen is soft and directional, with a visible fine weave at close range; the blue deepens in shadow but never turns black or grey; the red is saturated but occupies a very small part of the frame (under 5% of the image area).

COMPOSITION. Portrait 4:5. The subject occupies the lower two thirds; the upper third is calm wall with a faint light gradient. The lower 40% of the frame must keep enough tonal calm to receive white text later in code over a dark gradient overlay, so avoid fine, busy detail in the very bottom edge.

IMAGE QUALITY. Editorial still with a restrained, slightly warm-neutral color grade, clean whites that are never blown out, soft tonal roll-off, very fine film grain (about 1.5%), no oversharpening. Render at the highest resolution available (at least 3840 px on the long side), clean edges, no banding in the soft gradients.

FORBIDDEN. No text, no letters, no numbers, no watermark, no signature. No logos other than the one explicitly described in this prompt. No people, hands, faces or silhouettes. No screens, no user interfaces. No stars, sparkles, particles, bokeh, lens flare, glow, neon, god rays. No purple, magenta, orange, gold or green. No circuits, robots, brains, padlocks, shields, globes or any technology cliche. No generic stock-photo look, no plastic-looking glossy 3D render, no HDR look, no over-smoothed AI surfaces, no extra objects that are not described.
```

**Correcciones típicas:**
- «Keep everything the same, only make the window light a little softer.»
- «Keep everything the same, only make the ribbon a little shorter.»
- «Keep everything the same, only move the subject slightly to the right.»

### I04-C-claro · Panel del tríptico · Pymes y emprendedores · tema claro

- **Dónde va:** Tríptico de públicos, panel C
- **Adjuntar:** Nada. Opcional para B y C: adjunta la imagen A ya aprobada y añade al principio «Match the lighting, wall, floor, horizon and camera of the attached image exactly» (la serie queda más pareja).
- **Zona libre para el texto:** Tercio superior y borde inferior
- **Archivo final:** `identidad/plataforma/I04-C-claro-v1.png`

```text
Create a light, architectural, editorial still life photograph for a tall panel of a website, in the spirit of premium product campaigns: calm, tactile, precise.

SHARED SET (this image belongs to a series of three that must look like one family): a quiet room with a lime-washed plaster wall in very pale warm grey #ECEDEA and a honed pale travertine floor with a faint natural vein; the horizon line where wall meets floor sits at 38% of the frame height. Morning light from a large unseen window on the left, soft, 5200 K, casting long, soft, diffused shadows to the right, with the faint, blurred shadow of a window mullion on the wall. Camera: 50 mm lens, f/5.6, at 15 degrees above the surface, subject centered at 52% of the frame width. Palette: warm-neutral whites and light greys; the only saturated element is the ribbon.

SUBJECT (Pymes y emprendedores: small businesses that start today with clear price and scope). One closed matte-white archival box with a fitted lid, linen-textured paper, perfectly square, sits on the travertine. A single ribbon band wraps it once around its width and overlaps itself at a clean seam like a delivered parcel (not a gift, no bow, no knot). Beside it, a small stack of three unmarked white cards and a folded off-white linen cloth. Nothing is written or printed on any object.

THE RIBBON. It is a real 25 mm silk satin ribbon with finely woven selvedge edges. Only its front face is ever visible: it is never twisted, never folded, never rolled, never crosses over itself and its two edges always stay parallel. Across its width it has exactly three straight longitudinal stripes with razor-sharp boundaries, in this fixed order from the top edge to the bottom edge: royal blue #1F56C9 (42% of the width), pure white #FFFFFF (33% of the width), crimson red #CE1126 (25% of the width, always clearly the thinnest stripe). The satin sheen is soft and directional, with a visible fine weave at close range; the blue deepens in shadow but never turns black or grey; the red is saturated but occupies a very small part of the frame (under 5% of the image area).

COMPOSITION. Portrait 4:5. The subject occupies the lower two thirds; the upper third is calm wall with a faint light gradient. The lower 40% of the frame must keep enough tonal calm to receive white text later in code over a dark gradient overlay, so avoid fine, busy detail in the very bottom edge.

IMAGE QUALITY. Editorial still with a restrained, slightly warm-neutral color grade, clean whites that are never blown out, soft tonal roll-off, very fine film grain (about 1.5%), no oversharpening. Render at the highest resolution available (at least 3840 px on the long side), clean edges, no banding in the soft gradients.

FORBIDDEN. No text, no letters, no numbers, no watermark, no signature. No logos other than the one explicitly described in this prompt. No people, hands, faces or silhouettes. No screens, no user interfaces. No stars, sparkles, particles, bokeh, lens flare, glow, neon, god rays. No purple, magenta, orange, gold or green. No circuits, robots, brains, padlocks, shields, globes or any technology cliche. No generic stock-photo look, no plastic-looking glossy 3D render, no HDR look, no over-smoothed AI surfaces, no extra objects that are not described.
```

**Correcciones típicas:**
- «Keep everything the same, only make the window light a little softer.»
- «Keep everything the same, only make the ribbon a little shorter.»
- «Keep everything the same, only move the subject slightly to the right.»


---

## Escena 4 · Sistemas

### I08-A-oscuro · Telón de la escena de Koontar · tema oscuro

- **Dónde va:** Escena de producto de Koontar
- **Adjuntar:** Nada
- **Zona libre para el texto:** 60 % central (queda el dispositivo)
- **Archivo final:** `identidad/plataforma/I08-A-oscuro-v1.png`

```text
Create a dark, architectural, abstract backdrop for a product scene of a website: a calm space where a device mockup will be placed on top later in code. The central 60% of the frame must stay low-contrast, calm and dark; all visual interest lives along the edges and corners.

SUBJECT (Koontar, personal finance). A stack of seven thin, matte, deep-blue anodized aluminium plates (#0F1D3A with a satin edge), staggered like a precise bar chart seen in perspective, floating over a dark floor, with their narrow lit edges forming horizontal lines. The plates occupy the left and bottom edges of the frame. The mood is orderly, precise, steady. Color emphasis: deep night blue #0B1220 with a cool blue edge light #3B6FD4.

LIGHT. Single raking key light from the upper right (a 1 m strip softbox, 5600 K), no fill.

THE ONLY ACCENT. A single tri-color ribbon threads through the composition along its main line (touching the plates, passing through the arches or running along the path of markers), lying flat and gently curved, entering at one edge and leaving at another.

THE RIBBON. It is a real 25 mm silk satin ribbon with finely woven selvedge edges. Only its front face is ever visible: it is never twisted, never folded, never rolled, never crosses over itself and its two edges always stay parallel. Across its width it has exactly three straight longitudinal stripes with razor-sharp boundaries, in this fixed order from the top edge to the bottom edge: royal blue #3B6FD4 (42% of the width), pure white #FFFFFF (33% of the width), crimson red #CE1126 (25% of the width, always clearly the thinnest stripe). The satin sheen is soft and directional, with a visible fine weave at close range; the blue deepens in shadow but never turns black or grey; the red is saturated but occupies a very small part of the frame (under 5% of the image area).

COMPOSITION AND CAMERA. Landscape 16:9. 50 mm lens, f/5.6, slightly elevated angle. Subtle atmospheric depth. No horizon line.

IMAGE QUALITY. Cinematic still with a restrained filmic color grade, deep but not crushed blacks, high micro-contrast, very fine film grain (about 2%), no oversharpening. Render at the highest resolution available (at least 3840 px on the long side), clean edges, no banding in the dark gradients.

FORBIDDEN. No text, no letters, no numbers, no watermark, no signature. No logos other than the one explicitly described in this prompt. No people, hands, faces or silhouettes. No screens, no user interfaces. No stars, sparkles, particles, bokeh, lens flare, glow, neon, god rays. No purple, magenta, orange, gold or green. No circuits, robots, brains, padlocks, shields, globes or any technology cliche. No generic stock-photo look, no plastic-looking glossy 3D render, no HDR look, no over-smoothed AI surfaces, no extra objects that are not described.
```

**Correcciones típicas:**
- «Keep everything the same, only make the central area a little darker and calmer.»
- «Keep everything the same, only reduce the number of elements by one.»
- «Keep everything the same, only make the ribbon thinner in the frame.»

### I08-B-oscuro · Telón de la escena de Viewi CRM · tema oscuro

- **Dónde va:** Escena de producto de Viewi CRM
- **Adjuntar:** Nada
- **Zona libre para el texto:** 60 % central (queda el dispositivo)
- **Archivo final:** `identidad/plataforma/I08-B-oscuro-v1.png`

```text
Create a dark, architectural, abstract backdrop for a product scene of a website: a calm space where a device mockup will be placed on top later in code. The central 60% of the frame must stay low-contrast, calm and dark; all visual interest lives along the edges and corners.

SUBJECT (Viewi CRM, sales and orders through WhatsApp). A sequence of five large, smooth, matte arches of dark blue plaster (#0A2A6B where lit, #08183A in shade), like a colonnade seen from a low angle, with the arches passing in front of one another and curving toward the upper right of the frame. The arches occupy the right and top edges. The mood is flowing, connected, professional. Color emphasis: richer flag blue #0A2A6B over night blue #0B1220.

LIGHT. Soft key light from the lower left (a 2 m softbox, 5000 K), gentle falloff, no fill.

THE ONLY ACCENT. A single tri-color ribbon threads through the composition along its main line (touching the plates, passing through the arches or running along the path of markers), lying flat and gently curved, entering at one edge and leaving at another.

THE RIBBON. It is a real 25 mm silk satin ribbon with finely woven selvedge edges. Only its front face is ever visible: it is never twisted, never folded, never rolled, never crosses over itself and its two edges always stay parallel. Across its width it has exactly three straight longitudinal stripes with razor-sharp boundaries, in this fixed order from the top edge to the bottom edge: royal blue #3B6FD4 (42% of the width), pure white #FFFFFF (33% of the width), crimson red #CE1126 (25% of the width, always clearly the thinnest stripe). The satin sheen is soft and directional, with a visible fine weave at close range; the blue deepens in shadow but never turns black or grey; the red is saturated but occupies a very small part of the frame (under 5% of the image area).

COMPOSITION AND CAMERA. Landscape 16:9. 50 mm lens, f/5.6, slightly elevated angle. Subtle atmospheric depth. No horizon line.

IMAGE QUALITY. Cinematic still with a restrained filmic color grade, deep but not crushed blacks, high micro-contrast, very fine film grain (about 2%), no oversharpening. Render at the highest resolution available (at least 3840 px on the long side), clean edges, no banding in the dark gradients.

FORBIDDEN. No text, no letters, no numbers, no watermark, no signature. No logos other than the one explicitly described in this prompt. No people, hands, faces or silhouettes. No screens, no user interfaces. No stars, sparkles, particles, bokeh, lens flare, glow, neon, god rays. No purple, magenta, orange, gold or green. No circuits, robots, brains, padlocks, shields, globes or any technology cliche. No generic stock-photo look, no plastic-looking glossy 3D render, no HDR look, no over-smoothed AI surfaces, no extra objects that are not described.
```

**Correcciones típicas:**
- «Keep everything the same, only make the central area a little darker and calmer.»
- «Keep everything the same, only reduce the number of elements by one.»
- «Keep everything the same, only make the ribbon thinner in the frame.»

### I08-C-oscuro · Telón de la escena de Trakeo · tema oscuro

- **Dónde va:** Escena de producto de Trakeo
- **Adjuntar:** Nada
- **Zona libre para el texto:** 60 % central (queda el dispositivo)
- **Archivo final:** `identidad/plataforma/I08-C-oscuro-v1.png`

```text
Create a dark, architectural, abstract backdrop for a product scene of a website: a calm space where a device mockup will be placed on top later in code. The central 60% of the frame must stay low-contrast, calm and dark; all visual interest lives along the edges and corners.

SUBJECT (Trakeo, order tracking in eight states). A winding path of eight evenly spaced, matte steel-grey round markers (diameter 12 cm, height 3 cm, with softly rounded edges) lying on a dark honed floor, connected by one very thin matte line, curving across the lower half of the frame from the lower left toward the upper right, reducing in size with distance. The markers occupy the lower and right edges. The mood is journey, progress, clarity. Color emphasis: neutral steel grey #5A6A82 over night blue #0B1220.

LIGHT. Low raking light from the left (a 1 m strip softbox, 4800 K) that gives each marker a thin lit edge and a long soft shadow.

THE ONLY ACCENT. A single tri-color ribbon threads through the composition along its main line (touching the plates, passing through the arches or running along the path of markers), lying flat and gently curved, entering at one edge and leaving at another.

THE RIBBON. It is a real 25 mm silk satin ribbon with finely woven selvedge edges. Only its front face is ever visible: it is never twisted, never folded, never rolled, never crosses over itself and its two edges always stay parallel. Across its width it has exactly three straight longitudinal stripes with razor-sharp boundaries, in this fixed order from the top edge to the bottom edge: royal blue #3B6FD4 (42% of the width), pure white #FFFFFF (33% of the width), crimson red #CE1126 (25% of the width, always clearly the thinnest stripe). The satin sheen is soft and directional, with a visible fine weave at close range; the blue deepens in shadow but never turns black or grey; the red is saturated but occupies a very small part of the frame (under 5% of the image area).

COMPOSITION AND CAMERA. Landscape 16:9. 50 mm lens, f/5.6, slightly elevated angle. Subtle atmospheric depth. No horizon line.

IMAGE QUALITY. Cinematic still with a restrained filmic color grade, deep but not crushed blacks, high micro-contrast, very fine film grain (about 2%), no oversharpening. Render at the highest resolution available (at least 3840 px on the long side), clean edges, no banding in the dark gradients.

FORBIDDEN. No text, no letters, no numbers, no watermark, no signature. No logos other than the one explicitly described in this prompt. No people, hands, faces or silhouettes. No screens, no user interfaces. No stars, sparkles, particles, bokeh, lens flare, glow, neon, god rays. No purple, magenta, orange, gold or green. No circuits, robots, brains, padlocks, shields, globes or any technology cliche. No generic stock-photo look, no plastic-looking glossy 3D render, no HDR look, no over-smoothed AI surfaces, no extra objects that are not described.
```

**Correcciones típicas:**
- «Keep everything the same, only make the central area a little darker and calmer.»
- «Keep everything the same, only reduce the number of elements by one.»
- «Keep everything the same, only make the ribbon thinner in the frame.»


---

## Escena 5 · Constancia

### I05-oscuro · Escena «constancia» · tema oscuro

- **Dónde va:** Sección de constancia y auditoría
- **Adjuntar:** Nada
- **Zona libre para el texto:** Izquierda 40 %
- **Archivo final:** `identidad/plataforma/I05-oscuro-v1.png`

```text
Create a dark, precise, abstract photograph for a website section about audit trails: every action in a system is recorded and can be traced.

THE SCENE. A perfectly straight, endless row of identical frosted-glass blocks (each 24 cm wide, 24 cm deep and 5 cm high, with 3 mm rounded edges and a satin frosted finish, translucent with a soft inner glow of cool light) lies on a honed black stone floor and recedes in perspective toward a vanishing point at the upper left of the frame. The blocks are evenly spaced (6 cm between them) and get smaller with distance; the far end dissolves smoothly into darkness. The floor has a very faint reflection of the nearest blocks.

THE RIBBON'S PATH. A single tri-color silk satin ribbon lies flat along the exact center line of the row like a ruler, with its width crossing the front edge of each block, touching every block in the row. It follows the perspective in a perfectly straight line, with only a very slight, calm wave near the foreground.

THE RIBBON. It is a real 25 mm silk satin ribbon with finely woven selvedge edges. Only its front face is ever visible: it is never twisted, never folded, never rolled, never crosses over itself and its two edges always stay parallel. Across its width it has exactly three straight longitudinal stripes with razor-sharp boundaries, in this fixed order from the top edge to the bottom edge: royal blue #3B6FD4 (42% of the width), pure white #FFFFFF (33% of the width), crimson red #CE1126 (25% of the width, always clearly the thinnest stripe). The satin sheen is soft and directional, with a visible fine weave at close range; the blue deepens in shadow but never turns black or grey; the red is saturated but occupies a very small part of the frame (under 5% of the image area).

LIGHT. A cool key light (a 1.5 m softbox, 5600 K) from the upper left, soft; a thin cool rim on the glass edges; the background is night blue #0B1220.

COMPOSITION AND CAMERA. Landscape 16:9. 35 mm lens, f/4, camera 25 cm above the floor at a 12 degree downward angle, so the first three blocks are large in the lower right and the row runs to the upper left. The left 40% of the frame stays calm and nearly empty, reserved for text added later in code. Strong sense of depth and rhythm.

IMAGE QUALITY. Cinematic still with a restrained filmic color grade, deep but not crushed blacks, high micro-contrast, very fine film grain (about 2%), no oversharpening. Render at the highest resolution available (at least 3840 px on the long side), clean edges, no banding in the dark gradients.

FORBIDDEN. No text, no letters, no numbers, no watermark, no signature. No logos other than the one explicitly described in this prompt. No people, hands, faces or silhouettes. No screens, no user interfaces. No stars, sparkles, particles, bokeh, lens flare, glow, neon, god rays. No purple, magenta, orange, gold or green. No circuits, robots, brains, padlocks, shields, globes or any technology cliche. No generic stock-photo look, no plastic-looking glossy 3D render, no HDR look, no over-smoothed AI surfaces, no extra objects that are not described.
```

**Correcciones típicas:**
- «Keep everything the same, only make the glass blocks more frosted and less transparent.»
- «Keep everything the same, only make the ribbon slightly narrower.»
- «Keep everything the same, only move the vanishing point a little further left.»

### V04-oscuro · Bucle de la constancia · tema oscuro (opcional)

- **Dónde va:** Sección de constancia (video, sin sonido)
- **Adjuntar:** La imagen `I05-oscuro` aprobada
- **Zona libre para el texto:** Igual que el fotograma
- **Archivo final:** `identidad/plataforma/V04-oscuro-v1.png`

```text
Animate the attached still image into a seamless 8-second loop. The camera performs a very slow dolly forward along the row of frosted-glass blocks, moving the equivalent of exactly one block spacing (30 cm) over the 8 seconds, so that, because the blocks are identical and evenly spaced, the final frame equals the first frame and the loop is invisible.

The ribbon stays flat on the center line and breathes with a very small, calm wave that travels slowly toward the vanishing point. The blocks glow very softly one after another as the ribbon wave passes (a gentle pulse of the inner light, never a flash).

FORBIDDEN. No new objects, no particles, no text, no flicker, no shake, no color shift, no sound. Calm, precise, premium.
```

**Alternativa corta para Kling o Runway:** «Seamless 8 second loop. Very slow forward dolly of exactly one block spacing along the row of identical frosted blocks; the ribbon on the center line breathes subtly; a faint pulse of light passes block by block. No new objects, no text, no sound.»

**Correcciones típicas:**
- «Keep everything the same, only make the dolly movement slower.»
- «Keep everything the same, only reduce the pulse of the blocks.»
- «Keep everything the same, only make the loop point less visible.»


---

## Escena 6 · Paquetes

### I09-claro · Bodegón de los paquetes · tema claro

- **Dónde va:** Catálogo de paquetes
- **Adjuntar:** Nada
- **Zona libre para el texto:** Márgenes de 18 %
- **Archivo final:** `identidad/plataforma/I09-claro-v1.png`

```text
Create a light, minimal, editorial overhead still life (flat lay) for a website section with a price list of closed packages: three package sizes delivered on a fixed date.

THE SCENE. Shot from directly above (90 degrees). Three closed matte-white archival boxes with fitted lids and linen-textured paper, perfectly square, in three sizes (small 12 cm, medium 18 cm, large 26 cm), aligned along a gentle diagonal from the lower left to the upper right with equal 6 cm gaps, on a honed pale travertine surface (#E9E6DF) with a faint natural vein. Each box is banded by one ribbon in the same position (across the center of the lid and down both sides), with a clean overlapping seam on the side, no bow, no knot. The bands have exactly the same width on the three boxes.

LIGHT. Morning light from the upper left, soft, 5200 K, giving each box a long, soft, diffused shadow to the lower right and a faint specular edge on the lid. The surface has no other objects.

THE RIBBON. It is a real 25 mm silk satin ribbon with finely woven selvedge edges. Only its front face is ever visible: it is never twisted, never folded, never rolled, never crosses over itself and its two edges always stay parallel. Across its width it has exactly three straight longitudinal stripes with razor-sharp boundaries, in this fixed order from the top edge to the bottom edge: royal blue #1F56C9 (42% of the width), pure white #FFFFFF (33% of the width), crimson red #CE1126 (25% of the width, always clearly the thinnest stripe). The satin sheen is soft and directional, with a visible fine weave at close range; the blue deepens in shadow but never turns black or grey; the red is saturated but occupies a very small part of the frame (under 5% of the image area).

COMPOSITION AND CAMERA. Portrait 4:5. 60 mm lens, f/8, camera exactly above the center. The composition leaves 18% empty margin on every side. Tonal calm everywhere; the ribbon is the only saturated element.

IMAGE QUALITY. Editorial still with a restrained, slightly warm-neutral color grade, clean whites that are never blown out, soft tonal roll-off, very fine film grain (about 1.5%), no oversharpening. Render at the highest resolution available (at least 3840 px on the long side), clean edges, no banding in the soft gradients.

FORBIDDEN. No text, no letters, no numbers, no watermark, no signature. No logos other than the one explicitly described in this prompt. No people, hands, faces or silhouettes. No screens, no user interfaces. No stars, sparkles, particles, bokeh, lens flare, glow, neon, god rays. No purple, magenta, orange, gold or green. No circuits, robots, brains, padlocks, shields, globes or any technology cliche. No generic stock-photo look, no plastic-looking glossy 3D render, no HDR look, no over-smoothed AI surfaces, no extra objects that are not described.
```

**Correcciones típicas:**
- «Keep everything the same, only make the shadows a little softer.»
- «Keep everything the same, only make the three bands exactly the same width.»
- «Keep everything the same, only move the group slightly to the left.»


---

## Escena 7 · Cierre

### I02-oscuro · Lazo del cierre · tema oscuro

- **Dónde va:** Cierre de Inicio
- **Adjuntar:** Nada
- **Zona libre para el texto:** 40 % superior y tercio central
- **Archivo final:** `identidad/plataforma/I02-oscuro-v1.png`

```text
Create a premium, cinematic closing image for a website: a single ribbon undulating across the entire width of the frame, like a long silk flag in slow, steady air.

THE SCENE. a deep night-blue studio void (#0B1220) with a very faint, smooth gradient lighter toward the center, and no floor line. The ribbon enters from the left edge at 62% of the frame height, makes three calm, wide, S-shaped waves that rise and fall with a smooth amplitude of about 18% of the frame height, and leaves at the right edge at 38% of the frame height. It is seen from slightly above and in front, so its front face is always toward the camera in every wave. It has natural silk weight: the waves are soft and rounded, never sharp, never kinked. A large soft key light (2 m softbox, 5600 K) from the upper left and a thin cool rim light (6500 K, 20%) from behind on the right. The background is an empty void, so there is no cast shadow, only a strong sense of volume.

THE RIBBON. It is a real 25 mm silk satin ribbon with finely woven selvedge edges. Only its front face is ever visible: it is never twisted, never folded, never rolled, never crosses over itself and its two edges always stay parallel. Across its width it has exactly three straight longitudinal stripes with razor-sharp boundaries, in this fixed order from the top edge to the bottom edge: royal blue #3B6FD4 (42% of the width), pure white #FFFFFF (33% of the width), crimson red #CE1126 (25% of the width, always clearly the thinnest stripe). The satin sheen is soft and directional, with a visible fine weave at close range; the blue deepens in shadow but never turns black or grey; the red is saturated but occupies a very small part of the frame (under 5% of the image area).

COMPOSITION AND CAMERA. Ultra-wide 21:9. 70 mm lens, f/5.6. The upper 40% of the frame and the center third are calm and empty, reserved for a large headline and a button added later in code. The ribbon travels along the lower half of the frame.

IMAGE QUALITY. Cinematic still with a restrained filmic color grade, deep but not crushed blacks, high micro-contrast, very fine film grain (about 2%), no oversharpening. Render at the highest resolution available (at least 3840 px on the long side), clean edges, no banding in the dark gradients.

FORBIDDEN. No text, no letters, no numbers, no watermark, no signature. No logos other than the one explicitly described in this prompt. No people, hands, faces or silhouettes. No screens, no user interfaces. No stars, sparkles, particles, bokeh, lens flare, glow, neon, god rays. No purple, magenta, orange, gold or green. No circuits, robots, brains, padlocks, shields, globes or any technology cliche. No generic stock-photo look, no plastic-looking glossy 3D render, no HDR look, no over-smoothed AI surfaces, no extra objects that are not described.
```

**Correcciones típicas:**
- «Keep everything the same, only make the waves a little calmer and wider.»
- «Keep everything the same, only make sure the front face is visible in every wave.»
- «Keep everything the same, only make the ribbon slightly narrower in the frame.»

### I02-claro · Lazo del cierre · tema claro

- **Dónde va:** Cierre de Inicio
- **Adjuntar:** Nada
- **Zona libre para el texto:** 40 % superior y tercio central
- **Archivo final:** `identidad/plataforma/I02-claro-v1.png`

```text
Create a premium, cinematic closing image for a website: a single ribbon undulating across the entire width of the frame, like a long silk flag in slow, steady air.

THE SCENE. a seamless very light warm-neutral grey studio (#F2F3F5) with a very faint, smooth gradient and no floor line. The ribbon enters from the left edge at 62% of the frame height, makes three calm, wide, S-shaped waves that rise and fall with a smooth amplitude of about 18% of the frame height, and leaves at the right edge at 38% of the frame height. It is seen from slightly above and in front, so its front face is always toward the camera in every wave. It has natural silk weight: the waves are soft and rounded, never sharp, never kinked. A large soft key light (2 m softbox, 5200 K) from the upper left and a gentle fill (15%) from the right. The background is an empty void, so there is no cast shadow, only a strong sense of volume.

THE RIBBON. It is a real 25 mm silk satin ribbon with finely woven selvedge edges. Only its front face is ever visible: it is never twisted, never folded, never rolled, never crosses over itself and its two edges always stay parallel. Across its width it has exactly three straight longitudinal stripes with razor-sharp boundaries, in this fixed order from the top edge to the bottom edge: royal blue #1F56C9 (42% of the width), pure white #FFFFFF (33% of the width), crimson red #CE1126 (25% of the width, always clearly the thinnest stripe). The satin sheen is soft and directional, with a visible fine weave at close range; the blue deepens in shadow but never turns black or grey; the red is saturated but occupies a very small part of the frame (under 5% of the image area).

COMPOSITION AND CAMERA. Ultra-wide 21:9. 70 mm lens, f/5.6. The upper 40% of the frame and the center third are calm and empty, reserved for a large headline and a button added later in code. The ribbon travels along the lower half of the frame.

IMAGE QUALITY. Editorial still with a restrained, slightly warm-neutral color grade, clean whites that are never blown out, soft tonal roll-off, very fine film grain (about 1.5%), no oversharpening. Render at the highest resolution available (at least 3840 px on the long side), clean edges, no banding in the soft gradients.

FORBIDDEN. No text, no letters, no numbers, no watermark, no signature. No logos other than the one explicitly described in this prompt. No people, hands, faces or silhouettes. No screens, no user interfaces. No stars, sparkles, particles, bokeh, lens flare, glow, neon, god rays. No purple, magenta, orange, gold or green. No circuits, robots, brains, padlocks, shields, globes or any technology cliche. No generic stock-photo look, no plastic-looking glossy 3D render, no HDR look, no over-smoothed AI surfaces, no extra objects that are not described.
```

**Correcciones típicas:**
- «Keep everything the same, only make the waves a little calmer and wider.»
- «Keep everything the same, only make sure the front face is visible in every wave.»
- «Keep everything the same, only make the ribbon slightly narrower in the frame.»

### V03-oscuro · Bucle del cierre · tema oscuro (opcional)

- **Dónde va:** Cierre de Inicio (video, sin sonido)
- **Adjuntar:** La imagen `I02-oscuro` aprobada
- **Zona libre para el texto:** Igual que el fotograma
- **Archivo final:** `identidad/plataforma/V03-oscuro-v1.png`

```text
Animate the attached still image into a seamless 6-second loop. The ribbon undulates like a long silk flag in slow, steady air: the three waves travel slowly from left to right along its length, with small, calm amplitude changes, so that the last frame equals the first.

The ribbon always shows only its front face, never twists, never folds, never crosses itself; stripes always in order blue, white, red from top edge to bottom edge. A soft highlight travels with the waves along the satin.

The camera is static. The background is absolutely still and smooth. No new objects, no particles, no text, no flicker, no color shift, no sound. Calm, precise, premium.
```

**Correcciones típicas:**
- «Keep everything the same, only make the wave speed slower.»
- «Keep everything the same, only reduce the amplitude of the waves.»
- «Keep everything the same, only make the loop point less visible.»

### V03-claro · Bucle del cierre · tema claro (opcional)

- **Dónde va:** Cierre de Inicio (video, sin sonido)
- **Adjuntar:** La imagen `I02-claro` aprobada
- **Zona libre para el texto:** Igual que el fotograma
- **Archivo final:** `identidad/plataforma/V03-claro-v1.png`

```text
Animate the attached still image into a seamless 6-second loop. The ribbon undulates like a long silk flag in slow, steady air: the three waves travel slowly from left to right along its length, with small, calm amplitude changes, so that the last frame equals the first.

The ribbon always shows only its front face, never twists, never folds, never crosses itself; stripes always in order blue, white, red from top edge to bottom edge. A soft highlight travels with the waves along the satin.

The camera is static. The background is absolutely still and smooth. No new objects, no particles, no text, no flicker, no color shift, no sound. Calm, precise, premium.
```

**Correcciones típicas:**
- «Keep everything the same, only make the wave speed slower.»
- «Keep everything the same, only reduce the amplitude of the waves.»
- «Keep everything the same, only make the loop point less visible.»


---

## 4. Orden de generación

1. **I01-oscuro-logo-escritorio** y **I01-oscuro-escenario-escritorio** (decide si la Q sale bien o vamos por el escenario). Luego las dos de celular.
2. **V01-oscuro**, desde la mejor I01 de escritorio. Si Veo deforma la Q, se usa Kling y, si tampoco, el video queda solo para el lazo y la Q real se coloca en código.
3. **I02-oscuro** y **I03-oscuro**.
4. **I04-A-claro**, y luego B y C con A adjunta para igualar la luz.
5. **I08-A, B y C**, **I05-oscuro** e **I09-claro**.
6. Versión clara: **I01-claro** (con símbolo y escenario, escritorio y celular), **I02-claro** y **V01-claro**.
7. Opcionales: **V03** y **V04**.

## 5. Qué sube Cysero

Todos los archivos a `identidad/plataforma/` con el código y la versión (`I01-oscuro-logo-escritorio-v1.png`, `I04-A-claro-v1.png`…). Si hay varias variantes buenas, súbelas con sufijo (`-v1a`, `-v1b`). Los videos en MP4 sin sonido.

## 6. Checklist de revisión

1. El símbolo (si aparece) es idéntico al aprobado de su tema: aro de cerámica blanca o azul, mapa liso, sin relieve, sin vidrio, ni gris.
2. Lazo: una sola cara visible, sin torsión ni pliegues, franjas en orden azul, blanco, rojo, rojo la más fina, azul del tono correcto (#3B6FD4 oscuro, #1F56C9 claro).
3. Rojo por debajo del 5 % del encuadre; sin morado, sin neón, sin brillos.
4. Sin texto, personas, pantallas, marcas ni objetos no descritos.
5. Deja libre la zona indicada para el texto.
6. Parece fotografía de campaña con materiales reales, no un render genérico ni un banco de imágenes.
7. La serie (I04 y I08) comparte luz, cámara y tratamiento.
8. Resolución de 3840 px o más en el lado largo, sin bandas en los degradados.
9. En video: el primer y el último fotograma coinciden, el símbolo no se deforma, no hay parpadeo ni sonido.

## 7. Cómo se integra

El agente de desarrollo recorta, optimiza (AVIF y WebP en varios tamaños), sube a Activos y conecta cada pieza a su escena. Si se usa el camino «solo escenario», coloca el isotipo real aprobado en código con su sombra y el barrido de luz. El texto y las cifras siempre van en código.
