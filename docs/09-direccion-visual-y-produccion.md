# Quisoft One: dirección visual de la plataforma y producción con agentes

16-dic-2026 · @Melvin Ortiz · Fase 4. Parte de los docs 03 (marca), 04-v3 (logo), 07 (contenido y kit de marca) y 08 (diseño de la plataforma).

**Por qué existe.** El prototipo de la etapa 1 probó que la base técnica funciona (publicar, regenerar, peso), pero visualmente quedó muy por debajo de la calidad mínima: una página de texto sobre fondo blanco, sin logo, sin imágenes, sin producto y sin movimiento. Este documento fija lo que faltaba definir para que la plataforma se vea a la altura de una gran marca: la barra de calidad, el concepto visual, el sistema de movimiento, cada pieza de arte con su prompt y el flujo de trabajo entre el agente de desarrollo y los agentes de imagen y video.

**Leyenda.** **[Decidido]** lo decide este documento, a pedido de Cysero («si hace falta más definiciones, realízalas»). Se reabre solo si Cysero lo pide. **[Propuesto]** necesita su visto bueno al ver la primera pieza.

## Lo decidido, en corto

1. **Barra de calidad:** cada pantalla se compara lado a lado con Stripe, Linear, Vercel y Apple (páginas de producto). Si no aguanta la comparación, no se publica.
2. **Concepto: «La cinta que deja constancia».** El lazo del logo sale de la Q y se convierte en el hilo que recorre el sitio: une secciones, marca pasos y subraya cifras. Es la idea fija 2 hecha imagen.
3. **El isotipo 3D es el protagonista del héroe de Inicio**, en video corto en bucle sobre azul noche. El sitio es la «portada» de la marca, así que cumple la regla del doc 03.
4. **El producto se muestra de verdad:** capturas reales de MOFIS, Viewi, Koontar y Trakeo con datos de ejemplo, en marcos de dispositivo con profundidad. Nada de pantallas inventadas.
5. **Imágenes y video los generan agentes** (Nano Banana Pro para imagen, Veo 3.1 para video). el agente de desarrollo escribe los prompts, integra, optimiza y construye. Cysero aprueba cada pieza.
6. **Todo con la paleta y la tipografía aprobadas.** Ni stock, ni personas inventadas, ni 3D genérico, ni degradados morados (doc 03).
7. **El peso se cuida igual:** el video del héroe carga después de lo principal y nunca en conexiones lentas o con ahorro de datos.

## 1. Qué falló en el prototipo y cómo se evita

| Falla | Corrección [Decidido] |
| --- | --- |
| Sin logo ni identidad | Isotipo 3D en el héroe, isologo plano en el encabezado. Los archivos del kit están en `identidad/aprobada/` |
| Fondo blanco plano, sin profundidad | Ritmo de secciones oscuras y claras, luz suave de estudio, capas con profundidad |
| Sin producto a la vista | Capturas reales en marcos de dispositivo desde la primera pantalla |
| Cifra sin peso visual | Cifras grandes en IBM Plex Mono con contador animado y fuente al lado |
| Sin movimiento | Sistema de movimiento (sección 5), con entradas por desplazamiento y la cinta animada |
| Tarjetas genéricas | Cada público con su escena y su prueba propia |
| Se construyó sin diseño previo | Regla nueva: ninguna pantalla se programa sin su composición aprobada (sección 7) |

## 2. Barra de calidad [Decidido]

**Referencias.** Stripe (cómo muestra producto y cifras), Linear (tipografía, oscuridad y precisión), Vercel (ritmo y sobriedad), Apple (fotografía de producto y movimiento al desplazarse). Se usan para medir el nivel, no para copiar su apariencia.

**Una pantalla está lista solo si cumple todo esto:**

1. Puesta lado a lado con las referencias, no se ve de menor categoría.
2. En los primeros 3 segundos se entiende qué es Quisoft One, para quién y qué prueba tiene.
3. Hay al menos una pieza visual propia de la marca en cada pantalla (no solo texto).
4. Tipografía con jerarquía clara: titular de 56 a 88 px en escritorio, interlineado ajustado, máximo 3 tamaños de texto por sección.
5. Alineación a una rejilla de 12 columnas, espacios de la escala de tokens, nada «a ojo».
6. Contraste WCAG AA en claro y en oscuro.
7. Se ve perfecta en 390 px (celular), 768 px (tableta) y 1440 px (escritorio), revisado con captura.
8. Cumple el presupuesto de rendimiento del doc 08 §4.3.
9. Cysero la aprueba.

## 3. Concepto visual

### 3.1 La cinta que deja constancia [Decidido]

El lazo azul, blanco y rojo del logo nace de la Q. En el sitio, esa cinta sale del isotipo del héroe y baja por la página como un hilo fino que conecta las secciones: pasa por detrás de la prueba de MOFIS, subraya la cifra, se abre en tres ramas hacia los tres públicos y termina en el llamado final. Al desplazarse, la cinta se dibuja. Significa lo que la empresa promete: todo queda unido y con constancia.

- En el héroe la cinta es 3D (video). Por debajo, es una línea vectorial plana de 2 px con las tres franjas, dibujada en código (SVG), no generada.
- El rojo sigue por debajo del 5 % de cada pantalla.

### 3.2 Escenario y luz

- **Inicio arranca en oscuro** (#0B1220) con el isotipo 3D iluminado desde arriba a la izquierda, igual que en el doc 04.
- **Ritmo de secciones:** oscuro (héroe), claro (públicos), oscuro (producto y prueba), claro (paquetes y blog), oscuro (llamado final y pie).
- **Profundidad:** luz suave de estudio, sombras largas y difusas solo en marcos de dispositivo. Nada de brillos de neón ni halos.
- **Textura:** ruido fino casi invisible (2 %) en los fondos oscuros para que no se vean planos en pantallas grandes.

### 3.3 Producto

- Marcos de dispositivo propios, dibujados en código: ventana de escritorio (MOFIS, Viewi), navegador (Koontar) y celular (Trakeo). Finos, oscuros, sin marca de terceros.
- Las capturas son reales, con datos de ejemplo y el rótulo «Demostración, datos de ejemplo». el agente de desarrollo las saca de los proyectos de cada sistema (doc 07 §5).
- Sobre una captura pueden ir llamadas cortas que señalan una función, con la cinta como línea guía.

### 3.4 Tipografía

- Plus Jakarta Sans 800 para titulares, con espaciado -0.03 em. 400 y 500 para texto.
- IBM Plex Mono 500 para cifras, códigos de estado y rótulos pequeños en mayúsculas.
- Titulares cortos, en una o dos líneas en escritorio.

### 3.5 Lo que no entra [Decidido]

Fotos de stock, personas generadas por IA, robots, cerebros, circuitos, estrellas «IA», degradados morados, glassmorphism exagerado, ilustraciones 3D genéricas de oficina y mockups con marcas de terceros. La única foto de persona es la de Cysero, real, en la página Empresa.

## 4. Piezas de arte

Las genera el agente de imagen o de video con el prompt de la sección 6. Cada pieza tiene un código para pedirla, revisarla y guardarla.

| Código | Pieza | Dónde va | Agente | Formato final |
| --- | --- | --- | --- | --- |
| V01 | Isotipo 3D en bucle, fondo oscuro | Héroe de Inicio | Video (desde la imagen I01) | 6 s en bucle, sin sonido, 1920×1080 y 1080×1350 para celular. Se sirve por Cloudflare Stream |
| I01 | Fotograma del héroe, fondo oscuro | Póster del video y lo que se ve primero | Imagen (con el isotipo aprobado adjunto) | 2560×1440 y 1080×1350, AVIF y WebP, ≤ 120 KB en celular |
| I02 | Cinta 3D suelta, en reposo | Transición entre héroe y prueba | Imagen | PNG transparente 2560×800 |
| I03 | Fondo de la prueba MOFIS | Sección «De horas a minutos» | Imagen | 2560×1200, oscuro |
| I04 | Fondos por público (A, B, C) | Tarjetas y páginas de soluciones | Imagen | 3 piezas 1600×1000, claras |
| I05 | Escena «constancia» | Sección de auditoría en Inicio y Empresa | Imagen | 2400×1400, oscuro |
| I06 | Portada por servicio (4) | P02 y P03 | Imagen | 1600×900 cada una |
| I07 | Imagen para redes (Open Graph) | Todas las páginas | Imagen | 1200×630; plantilla con titular en código |
| V02 | Video corto por flujo de producto | Fichas y recorridos | Grabación real de pantalla, no IA | MP4 15–40 s, Cloudflare Stream |
| C01 | Capturas reales de sistemas | Marcos de dispositivo, recorridos | el agente de desarrollo desde cada proyecto | PNG en alta, se reduce al subir |

**Reglas de las piezas [Decidido]:**

1. Toda pieza que lleve el logo se genera **adjuntando el archivo aprobado del isotipo** (ISOTIPO_v2_TEMA_OSCURO o _CLARO). El agente compone la escena alrededor; nunca redibuja la Q.
2. Ningún texto dentro de las imágenes. Los textos van en código para que se puedan editar y traducir.
3. Toda pieza se guarda en `identidad/plataforma/` con su código y versión (por ejemplo `I01-v2-oscuro.png`) y se sube al panel en Activos.
4. Hay versión de celular cuando la composición cambia (héroe y prueba).

## 5. Sistema de movimiento [Decidido]

| Uso | Duración | Curva |
| --- | --- | --- |
| Botones y enlaces (color, fondo) | 120 ms | ease-out |
| Entrada de elementos al desplazarse | 500 ms, escalonado 60 ms | cubic-bezier(0.2, 0.7, 0.2, 1) |
| Cinta que se dibuja al desplazarse | Ligada al desplazamiento | Lineal |
| Contador de cifras | 900 ms, una vez | ease-out |
| Cambio de paso en el recorrido | 250 ms | ease-in-out |

- Entradas: aparecen subiendo 16 px y de transparente a visible. Nada rebota, nada gira.
- Hecho con CSS y la API de animaciones del navegador (scroll-driven animations donde se pueda). Sin librerías pesadas de animación en el sitio público.
- Con «reducir movimiento» activado, todo aparece quieto y el video del héroe muestra solo el póster.

## 6. Prompts

Siguen la forma del doc 04-v3: un prompt completo por pieza, en inglés, que se pega solo. Donde dice «attached», se adjunta el isotipo aprobado.

### I01 · Fotograma del héroe, fondo oscuro

```text
Use the attached image as the exact brand symbol. Do not redraw, restyle, recolor or reshape it: the Q ring, the map of the Dominican Republic inside it and the blue, white and red silk ribbon must stay identical to the attachment.

Create a premium, cinematic hero still for the website of "Quisoft One", a custom software company. Place the attached symbol slightly right of center, large (about 55% of the frame height), floating in a deep night-blue space (#0B1220). Soft studio key light from the upper left, a faint cool rim light on the right edge of the ring. The silk ribbon that forms the tail of the Q continues beyond the symbol: it flows out to the lower left in two or three calm, wide waves and fades softly into the darkness near the bottom edge, keeping its three stripes in flag order, top to bottom: blue #3B6FD4 (42%), white #FFFFFF (33%), red #CE1126 (25%, thinnest). It never twists or folds.

Atmosphere: very subtle depth haze, a barely visible floor of light under the symbol, no visible floor line. The left 45% of the frame stays calm and dark for the headline that will be added later in code.

No text, no letters, no logos other than the attached symbol, no UI, no particles, no stars, no bokeh, no neon, no glow, no purple, no circuits, no tech clichés. Photorealistic materials, sober and precise, premium corporate. 16:9, 4K.
```

Versión celular: el mismo prompt, cambiando el último párrafo por «Portrait 4:5, symbol centered in the upper half, the lower 45% calm and dark for the headline. 4K.»

### V01 · Isotipo 3D en bucle (video, desde I01)

```text
Animate the attached still image into a seamless 6-second loop. The camera stays almost still: a very slow push-in of about 3% and back, so the first and last frames match. The brand symbol does not change shape, color or position; only light and the ribbon move. The key light drifts slowly across the satin surface of the Q ring, creating one soft sweep of highlight from left to right. The silk ribbon breathes gently, like fabric in a very light, steady breeze: small, calm undulations, never twisting, never folding, stripes always in order blue, white, red from top to bottom. Background stays deep night blue #0B1220 and still. No new objects, no particles, no text, no camera shake, no flicker, no sound. Calm, precise, premium.
```

### I02 · Cinta 3D suelta

```text
Create a single realistic silk ribbon with a satin sheen, isolated on a fully transparent background (real alpha channel). The ribbon runs horizontally across a wide 16:5 frame in three or four calm, wide waves, entering from the left edge and leaving at the right edge. Three stripes along the whole length, in this order from top to bottom: blue #3B6FD4 (42% of the width), bright white #FFFFFF (33%), red #CE1126 (25%, the thinnest). It never twists, never folds over itself and never shows its back side. Soft studio light from the upper left, no cast shadow, no reflection, no glow. Colors pure and saturated, never muted. No text, no other objects. 4K width.
```

### I03 · Fondo de la prueba MOFIS

```text
Create a dark, abstract background for a website section that presents a key business result. Deep night blue #0B1220 base. On the right third, an out-of-focus, softly lit stack of thin translucent glass sheets, like precisely aligned ledger pages, seen at a low angle, catching a cool light from the upper left (#3B6FD4 tint on the edges, never purple). The left two thirds stay clean and dark for text and a large number added later in code. Extremely subtle film grain. No text, no numbers, no UI, no people, no logos, no particles, no neon. Calm, precise, premium. 2560×1200.
```

### I04 · Fondos por público (tres piezas)

Un prompt por público. Los tres comparten luz, ángulo y estilo para que se vean como una familia.

**A · Empresas**

```text
Create a light, architectural still life for a website card about systems for large companies, where an error costs money. On a soft light-grey surface (#F4F5F7), precise stacks of white paper and a single closed dark-blue (#0A2A6B) hardcover ledger, perfectly aligned to each other, photographed from a 30-degree angle. Soft daylight from the upper left, long soft shadows. One thin ribbon with three stripes (blue #1F56C9, white, red #CE1126 as the thinnest) lies as a bookmark coming out of the ledger. Minimal, calm, premium editorial photography. No people, no text, no screens, no logos, no plants, no coffee cups. 16:10.
```

**B · Firmas de servicios**

```text
Create a light, architectural still life for a website card about service firms (accountants, fiduciaries, organizations) whose process becomes a system. On a soft light-grey surface (#F4F5F7), a neat row of identical white document folders standing upright, one of them pulled slightly forward, photographed from a 30-degree angle. Soft daylight from the upper left, long soft shadows. One thin ribbon with three stripes (blue #1F56C9, white, red #CE1126 as the thinnest) ties the forward folder. Minimal, calm, premium editorial photography. No people, no text, no screens, no logos, no plants, no coffee cups. 16:10.
```

**C · Pymes y emprendedores**

```text
Create a light, architectural still life for a website card about small businesses that start today with clear price and scope. On a soft light-grey surface (#F4F5F7), a single white box with a fitted lid, closed and perfectly square, next to a small stack of three white cards, photographed from a 30-degree angle. Soft daylight from the upper left, long soft shadows. One thin ribbon with three stripes (blue #1F56C9, white, red #CE1126 as the thinnest) wraps the box once like a delivered package. Minimal, calm, premium editorial photography. No people, no text, no screens, no logos, no plants, no coffee cups. 16:10.
```

### I05 · Escena «constancia»

```text
Create a dark, abstract still for a website section about audit trails: every action is recorded and can be traced. Deep night blue #0B1220 space. A long, perfectly straight line of small, identical, softly lit translucent glass tiles recedes into the distance in perspective, like an endless record. One thin silk ribbon with three stripes (blue #3B6FD4, white, red #CE1126 as the thinnest) runs along the line of tiles, touching each one. Cool light from the upper left, very soft depth of field, the far end fading into darkness. The left 40% of the frame stays calm for text added in code. No text, no numbers, no locks, no shields, no padlocks, no people, no neon, no purple. Calm, precise, premium. 2400×1400.
```

### I06 · Portadas de servicios

Los cuatro servicios aprobados comparten el estilo de I04 (bodegón claro, luz de la izquierda, cinta como único detalle de color). el agente de desarrollo escribe cada prompt al construir P02 con el texto del servicio, siguiendo el mismo molde.

### Cómo pedir correcciones

Igual que en el doc 04-v3: una corrección por mensaje, en frases cortas. Ejemplos: «Keep everything the same, only make the ribbon calmer, with fewer waves.» «Keep everything the same, only move the symbol further right.» «Keep everything the same, the red stripe is too wide: make it the thinnest.»

## 7. Cómo se trabaja con el agente de desarrollo y los agentes [Decidido]

### 7.1 Quién hace qué

| Quién | Hace |
| --- | --- |
| **Cysero** | Aprueba cada pantalla y cada pieza. Genera las piezas en Nano Banana Pro y el video en Veo 3.1 con los prompts de este documento (o los delega a un agente con acceso a esos modelos) |
| **el agente de desarrollo** | Construye en el repositorio. Escribe los prompts de piezas nuevas siguiendo este documento, integra lo aprobado, optimiza (AVIF, WebP, tamaños), toma capturas reales de los sistemas, revisa cada pantalla con capturas en 390, 768 y 1440 px antes de pedir aprobación |
| **Agente de imagen** | Nano Banana Pro (Gemini 3 Pro Image). Ya es la herramienta del logo |
| **Agente de video** | Veo 3.1, de imagen a video, desde el fotograma aprobado. Alternativa: Kling, si Veo no mantiene la forma del isotipo |

### 7.2 Orden por pantalla

1. **Composición:** el agente de desarrollo arma la pantalla en código con marcadores grises donde van las piezas y la muestra en capturas de celular y escritorio.
2. **Aprobación de la composición** por Cysero.
3. **Piezas:** se generan con los prompts, se revisan con el checklist de la sección 8 y se aprueban.
4. **Integración:** el agente de desarrollo las optimiza, las sube a Activos y las conecta.
5. **Revisión final** contra la barra de calidad (sección 2) y el presupuesto de peso. Captura y aprobación.

### 7.3 Orden de pantallas

1. P01 Inicio (completa, con V01, I01 a I05 y capturas de MOFIS).
2. Sistema de diseño completo en el repositorio (todos los bloques de la sección 5 del doc 08).
3. P06 Ficha de producto con MOFIS.
4. P04 Soluciones por público.
5. El resto según el doc 08 §7.

## 8. Checklist de revisión de cada pieza

1. El isotipo es idéntico al aprobado (forma, colores, cinta, mapa).
2. Cinta en orden azul, blanco y rojo de arriba abajo, sin torcerse; rojo la franja más fina.
3. Colores dentro de la paleta; sin morado, sin neón.
4. Nada de texto, personas, pantallas inventadas ni marcas de terceros.
5. Deja libre el espacio para el texto que va en código.
6. Se ve bien recortada en celular.
7. En video: el primer y el último fotograma coinciden, la Q no se deforma y no hay parpadeo.

## 9. Rendimiento con arte [Decidido]

- Lo principal visible (LCP) de Inicio es el póster I01, en AVIF, con precarga. Meta: ≤ 120 KB en celular.
- El video V01 empieza a cargar después de que la página está lista, solo si el navegador no pide ahorro de datos, la conexión no es lenta y no está activado «reducir movimiento». No cuenta en el peso inicial de 1 MB.
- Toda imagen se sirve en AVIF con WebP de respaldo y en varios tamaños (doc 08 §4.1).
- JavaScript inicial sigue en 150 KB o menos. El prototipo midió 133 KB sin componentes de cliente; el movimiento se hace con CSS para no pasarse.

## 10. Lo que necesita Cysero para empezar

1. **Repositorio en GitHub** (privado): lo crea el agente de desarrollo al arrancar [Decidido 16-dic].
2. **Logo aprobado:** ya está en `identidad/aprobada/` (IDENTIDAD_VISUAL.zip del 14-dic). Para I01 y V01 se adjunta `ISOTIPO/ISOTIPO_v2_TEMA_OSCURO.png`.
3. **Acceso a Veo 3.1** (en la app Gemini o Flow) además de Nano Banana Pro.
4. **Acceso de el agente de desarrollo a los proyectos de MOFIS, Viewi, Koontar y Trakeo** para sacar capturas y detalles de las fichas.

## Fuentes

- Nano Banana Pro (Gemini 3 Pro Image): [Google](https://blog.google/technology/ai/nano-banana-pro/), [documentación](https://ai.google.dev/gemini-api/docs/models/gemini-3-pro-image).
- Comparativos de video con Veo 3.1, Kling y Runway: [DEV Community](https://dev.to/tekmag/veo-31-vs-runway-gen-45-vs-kling-30-best-ai-video-generator-compared-2026-14bl), [WaveSpeed](https://www.wavespeed.ai/blog/posts/best-ai-video-generator-2026/). Elegir Veo es criterio propio: acepta imagen de entrada y es del mismo proveedor que Nano Banana Pro; no se midió.
