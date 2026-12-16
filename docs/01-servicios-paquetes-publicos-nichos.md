# Quisoft One: servicios, paquetes, públicos y nichos

Dec 13, 2026 · @Melvin Ortiz

## Contexto de Quisoft One (leer primero)

Este documento se puede usar solo, sin el chat donde se hizo. Define qué ofrece Quisoft One, a quién, a qué precio y qué nichos de IA evaluar o descartar.

- **Qué es:** empresa de software a la medida de Melvin Ortiz («Cysero»), en República Dominicana. El nombre es Qui (Quisqueya) + Soft + One. Lema: «Soluciones a la medida de tu negocio.» Firma: «Siempre One». Los productos propios llevan la marca «X by Quisoft».
- **Posicionamiento:** primero es una empresa de servicios, con soluciones tecnológicas a la medida para todo tipo de clientes. Los sistemas ya construidos son productos terminados que sirven de respaldo, portafolio y experiencia. Se muestran todos, los hechos y los que están en desarrollo, y se da más peso a los grandes (MOFIS y CN Asesoría Contable).
- **Reglas de la empresa:** nada genérico. La IA es un servicio, pero la empresa no depende de ella. No hay stack fijo (por ejemplo, no se usa Vercel + Next.js + Supabase por defecto): la arquitectura se elige por proyecto, según el problema. El público buscado es especializado, no el de «vibe coders». La marca personal de Melvin y la empresa crecen juntas, pero su portafolio personal es aparte de Quisoft One.
- **Fuera de alcance por ahora:** el sitio web oficial y los trámites legales (ONAPI, DGII, RNC). No se proponen todavía.
- **Lo ya decidido por Cysero:** los 4 servicios y los 3 públicos de este documento. Los precios, los paquetes del público C y las fichas son propuesta para validar con los primeros clientes.

### Portafolio al que se hace referencia

| Nombre | Qué es |
| --- | --- |
| MOFIS ERP | ERP en producción desde marzo 2026 en una empresa grande de RD. 11 meses de desarrollo, C#/.NET WinForms + SQL Server. Es el caso de respaldo principal |
| CN Asesoría Contable | Sitio web de una firma contable, casi terminado |
| Viewi CRM | CRM para comercio por WhatsApp, en fase 7 de 15 |
| Koontar | App de finanzas personales, en vivo |
| VaultDocs One | Proyecto del portafolio; no hay más detalle en este documento |
| Facilito RD | Negocio aledaño de logística |
| E-commerce de gadgets | Negocio aledaño de Melvin |
| Otros | IsShopy (relanzamiento), Trakeo, Life MS, nuevo sistema fiduciario, AFI, Rumbo Pro, sistema financiero eclesial. No hay más detalle en este documento |

### Servicios y públicos aprobados

1. Sistemas a medida para operaciones con reglas y dinero, con e-CF (factura electrónica de la DGII).
2. Automatización de ventas y atención por WhatsApp.
3. IA dentro de procesos reales, con revisión humana.
4. Modernización e integración de sistemas viejos.

Públicos: **A** medianas y grandes empresas; **B** firmas de servicios (contables, fiduciarias, iglesias y organizaciones); **C** pymes y emprendedores, incluidos los informales, con paquetes cerrados. Habrá otros nichos más adelante.

La investigación de mercado que respalda este documento es [Investigación de mercado: Quisoft One](02-investigacion-de-mercado.md), del 28-nov-2026.

La marca, el equipo, la propiedad, el soporte, la seguridad, los estándares de ingeniería y la hoja de ruta están en [Quisoft One: marca, equipo, reglas y hoja de ruta](03-marca-equipo-reglas-hoja-de-ruta.md).

## Resumen y decisiones

Quisoft One sale con 4 servicios, 3 públicos y 3 nichos de entrada; de los 11 nichos «rentables con IA» evaluados (tabla externa, ver su sección), solo chatbots encaja de lleno, 3 se reaprovechan dentro de los servicios y 7 se descartan.

- **Puerta de entrada principal:** medianas empresas que desde el 1-nov-2026 tienen que emitir e-CF y cargan un sistema viejo o Excel. Se les vende diagnóstico pagado, luego modernización o sistema a medida.
- **Multiplicador:** firmas contables. Cada una tiene decenas de clientes pequeños que tendrán que migrar a e-CF cuando la DGII anuncie los plazos nuevos (primer trimestre de 2027).
- **Volumen y caja rápida:** comercios que venden por WhatsApp, con paquetes de precio fijo.
- **Regla de precio:** nunca se cobra por hora al cliente final de A y B; se cobra por fase con alcance escrito. Las horas son solo la base interna para calcular.
- **Regla de consumo:** todo costo de terceros (mensajes de Meta, modelos de IA, hosting) se factura aparte o va dentro de la mensualidad con margen. Nunca se absorbe.
- **Nichos «con IA» evaluados:** la tabla externa mide qué tan fácil es arrancar para un freelancer solo, no qué le conviene a una empresa de software. Por eso premia cosas como clipping o productos digitales que no van con Quisoft.

## Supuestos de precio

Todos los rangos están en pesos dominicanos, con el dólar a RD$62 (BCRD, venta RD$62.27 el 10-dic-2026, [fuente](https://revistamercado.do/money-invest/daily-news/precio-del-dolar-hoy-11-de-diciembre-de-2026-rd/)). Son precios de arranque para validar con los primeros 5 clientes, no tarifa definitiva.

| Supuesto | Valor | De dónde sale |
| --- | --- | --- |
| Tarifa interna de cálculo | RD$2,000–3,000 por hora (US$32–48) | Estimado mío. Payscale da RD$700,000 al año de salario promedio de un dev en RD (≈RD$340/h de costo empleado, [fuente](https://www.payscale.com/research/DO/Job=Software_Developer/Salary)). Un senior con ERP en producción factura varias veces eso. **No verificado con competidores locales.** |
| Capacidad real | 100–120 horas facturables al mes | Melvin solo, estudiando y con otros negocios. Limita a 1 proyecto A grande a la vez. |
| Soporte mensual | 15–20 % anual del valor del proyecto, dividido entre 12 | Norma común de la industria para mantenimiento. **No verificado en RD.** |
| Piso de comparación | Alegra ERP US$79–199/mes; Alegra Facturación US$15–45/mes | [Siempre al Día, 3-dic-2026](https://siemprealdia.co/republica-dominicana/impuestos/cuanto-cuesta-implementar-la-facturacion-electronica/). Si el cliente cabe en Alegra, no es cliente de software a medida. |
| Facturador Gratuito DGII | RD$0, hasta 150 facturas al mes | Misma fuente. Es el piso para el público C. |
| WhatsApp (Meta) | Cobro por mensaje desde 1-jul-2025; 1,000 mensajes de servicio gratis al mes por número desde 1-oct-2026; RD cae en «Resto de Latinoamérica» | [Meta](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing). La tarifa exacta por mensaje está en el CSV de Meta y **no la pude leer**. |
| Forma de pago | 50 % al firmar, 50 % contra entrega en C; por hitos en A y B | Práctica estándar, decisión mía. |

## Los 4 servicios

Cada servicio se vende con una entrada pequeña y pagada, y termina en una mensualidad. La mensualidad es lo que le da estabilidad a la empresa.

| Servicio | Público | Entrada | Proyecto | Mensualidad |
| --- | --- | --- | --- | --- |
| 1. Sistemas a medida con reglas y dinero (con e-CF) | A, B | Diagnóstico 2–3 semanas: RD$75,000–150,000 | Fase 1 (8–12 semanas): RD$600,000–1,500,000. Sistema completo tipo MOFIS: RD$2.5–6 millones | RD$25,000–90,000 en A; RD$12,000–35,000 en B |
| 2. Ventas y atención por WhatsApp | C (paquete); A y B (módulo) | En C, paquete fijo. En A y B, va dentro del diagnóstico | Módulo integrado: RD$60,000–250,000 | RD$8,000–30,000 + consumo de Meta |
| 3. IA dentro de procesos con revisión humana | A, B | Piloto 4–6 semanas: RD$120,000–300,000 | Paso a producción: RD$150,000–600,000 | RD$10,000–40,000 con consumo del modelo incluido |
| 4. Modernización e integración de sistemas viejos | A, B | Auditoría técnica 1–2 semanas: RD$40,000–90,000 | Integración puntual: RD$80,000–300,000. Migración por etapas: RD$500,000–3 millones | Igual que el servicio 1 |

Cómo salió el sistema completo: MOFIS tomó 11 meses. A unas 140 horas al mes y RD$2,500 la hora, son unos RD$3.85 millones. El diagnóstico se acredita en un 50 % si el cliente contrata la fase 1.

### 1. Sistemas a medida para operaciones con reglas y dinero

- **Qué incluye:** levantamiento de procesos, reglas de negocio por escrito, módulos (facturación con e-CF, cuentas por cobrar y pagar, inventario, caja, fideicomisos, cuotas y aportes), roles y bitácora de auditoría, reportes, migración de datos, capacitación y manual.
- **Diagnóstico entrega:** mapa de procesos, alcance por fases, arquitectura escogida para ese problema, precio cerrado de la fase 1 y riesgos.
- **e-CF:** al principio se integra con un proveedor de facturación electrónica ya certificado por la DGII, en vez de certificar a Quisoft. Certificarse como proveedor propio queda para después. **El proceso de certificación no lo verifiqué.**
- **Se cobra:** por fase, en 3 hitos (40 / 30 / 30). Los cambios fuera de alcance se cotizan aparte con la tarifa interna.
- **Respaldo:** MOFIS ERP en producción desde marzo 2026.

### 2. Automatización de ventas y atención por WhatsApp

- **Qué incluye:** número en la API oficial de WhatsApp, catálogo, menús y flujos, agente de IA para preguntas frecuentes, paso a humano, bandeja compartida, conexión con inventario, CRM o sistema del cliente, links de pago y reporte mensual.
- **Lo que nos diferencia:** el bot suelto ya es commodity (Leadsales, Wati, Avify con Altice). Quisoft gana cuando WhatsApp tiene que hablar con el inventario, la facturación o el sistema del cliente.
- **Referencia de mercado:** Leadsales da US$200–1,000 de setup y US$50–240 al mes para pymes ([3-jun-2026](https://leadsales.io/blog/cuanto-cuesta-implementar-agente-ia-en-whatsapp/)). Avify cobra US$0.011 por mensaje de utilidad en RD ([Revista Mercado, 18-nov-2026](https://revistamercado.do/technology/devices/negocios-que-venden-por-whatsapp-con-ia-bajan-sus-costos-como-funciona-y-cuanto-ahorra-una-mipyme/)).
- **Se cobra:** setup fijo + mensualidad. El consumo de Meta se pasa al cliente con un margen pequeño.

### 3. IA dentro de procesos reales, con revisión humana

- **Ejemplos concretos:** leer facturas de suplidores y prepararlas para contabilidad, clasificar expedientes, sugerir conciliaciones bancarias, resumir expedientes fiduciarios, borradores de respuesta para atención.
- **Reglas fijas:** ninguna decisión con dinero sin aprobación de una persona, bitácora de todo lo que hizo la IA, y métrica de éxito firmada antes del piloto (horas ahorradas, % de aciertos).
- **Demanda:** en Upwork, la integración de IA creció 178 % en 2025 (datos de EE. UU., [SelfEmployed, 14-abr-2026](https://www.selfemployed.com/news/upwork-ai-freelance-skills-demand-2026/)).
- **Se cobra:** piloto con precio fijo; si cumple la métrica, paso a producción y mensualidad con el consumo del modelo incluido.

### 4. Modernización e integración de sistemas viejos

- **Qué incluye:** auditoría del sistema actual (Access, FoxPro, VB6, Excel con macros, sistemas sin soporte), integración por API o base de datos, migración por etapas sin apagar lo que funciona, y conexión a e-CF de sistemas que no lo tienen.
- **Por qué ahora:** desde el 1-nov-2026 las medianas y grandes locales solo pueden emitir e-CF ([Alegra, actualizado 7-dic-2026](https://blog.alegra.com/republica-dominicana/prorroga-ecf-pymes/)). Muchas lo resolvieron con parches.
- **Se cobra:** auditoría fija; luego integración con precio cerrado o migración por fases, igual que el servicio 1.

## Catálogo del público C

Cinco paquetes de precio fijo y alcance cerrado. Lo que no está en la ficha se cotiza aparte, y cada paquete trae 2 rondas de cambios.

| Paquete | Para quién | Incluye | Precio | Mensualidad | Entrega |
| --- | --- | --- | --- | --- | --- |
| C1. WhatsApp en Orden | Informal que vende por WhatsApp personal | WhatsApp Business configurado, catálogo de hasta 30 productos, etiquetas, respuestas rápidas, mensaje de bienvenida y ausencia, link de pago, 1 sesión de entrenamiento | RD$9,900 | No tiene | 5 días hábiles |
| C2. WhatsApp que Vende | Negocio con más de 30 chats al día | API oficial, menú automático, agente de IA con sus preguntas frecuentes, paso a humano, bandeja para 2 usuarios, reporte mensual | RD$29,900 | RD$3,500 + consumo de Meta | 10 días hábiles |
| C3. Control del Negocio | Negocio que lleva ventas en cuaderno o Excel | Sistema sencillo de ventas, inventario, cuentas por cobrar y caja, con acceso desde el celular, para 2 usuarios | RD$35,000 | RD$2,500 (hosting, respaldo y soporte) | 15 días hábiles |
| C4. Listo para e-CF | Pequeño o micro que tendrá que facturar electrónico en 2027 | Diagnóstico de su caso, escoger entre Facturador Gratuito DGII o un proveedor, configuración, prueba y entrenamiento | RD$7,500–12,000 | Opcional RD$1,500 | 5 días hábiles |
| C5. Presencia que Vende | Negocio sin presencia en Google | Página de una sección con catálogo y botón de WhatsApp, perfil de Google Business, dominio y hosting del primer año | RD$22,000 | RD$1,500 desde el año 2 | 10 días hábiles |

- **Combos:** C1 + C5 por RD$28,000. C3 + C4 por RD$40,000. El combo es la forma de subir el ticket sin negociar.
- **Escalera:** C1 lleva a C2, y C3 lleva al servicio 1 cuando el negocio crece. Cada paquete C es la prueba de un cliente que más adelante puede ser B.
- **C3 y los productos propios:** si Koontar o IsShopy ya hacen lo de C3, C3 se vende como suscripción de ese producto en vez de desarrollo. Falta confirmar qué cubren hoy esos productos.
- **C4 tiene fecha:** la DGII dijo el 30-nov-2026 que anunciará los plazos nuevos para pequeños y micros en el primer trimestre de 2027 ([Alegra](https://blog.alegra.com/republica-dominicana/prorroga-ecf-pymes/)). Ese anuncio es el momento de salir a venderlo.

## Fichas de públicos

A da el prestigio y el ticket, B da la recurrencia y los referidos, C da caja rápida y volumen.

|  | A. Medianas y grandes | B. Firmas de servicios | C. Pymes e informales |
| --- | --- | --- | --- |
| Perfil | Empresas con contabilidad formal, varios departamentos y sistema propio o viejo | Firmas contables, fiduciarias, iglesias y organizaciones | 404,034 mipymes en RD, 85.2 % informales (BCRD/MICM, en la investigación base) |
| Dolor que se vende | e-CF obligatorio desde 1-nov-2026, sistemas viejos, procesos en Excel, falta de control | Mucho trabajo manual con documentos, reglas propias que ningún software de caja cubre | Pierden ventas en WhatsApp, no saben cuánto ganan, e-CF en 2027 |
| Quién decide | Gerente general o financiero; TI opina | Socio o director; en iglesias, la junta o el tesorero | El dueño, en una sola conversación |
| Ciclo de venta | 1 a 3 meses | 2 a 6 semanas | 1 a 7 días |
| Ticket típico | RD$600,000 a varios millones + mensualidad | RD$250,000–600,000 + mensualidad | RD$7,500–40,000 |
| Cómo llegar | Referidos del caso MOFIS, contadores y auditores, LinkedIn directo al gerente financiero | Una firma contable cliente presenta a otras; redes de iglesias | Contenido corto en TikTok e Instagram, WhatsApp, alianzas con Facilito RD |
| Prueba que se muestra | MOFIS ERP en producción | CN Asesoría Contable, sistema fiduciario, sistema eclesial | Antes y después de un negocio real |
| Riesgo | Que vean a una sola persona y teman quedarse sin soporte | Presupuesto ajustado | Regatean y piden cambios fuera del paquete |
| Cómo se cubre | Código y documentación en cuentas del cliente, contrato de soporte con tiempos de respuesta | Módulo inicial chico y pagos por hito | Alcance cerrado por escrito y 50 % por adelantado |

Alcance digital en RD para planear contenido: 10.5 millones de usuarios de internet; alcance de anuncios de 7.89 millones en TikTok (18+), 7.50 en YouTube, 6.10 en Facebook y 5.10 en Instagram, a finales de 2025 ([DataReportal Digital 2026](https://datareportal.com/reports/digital-2026-dominican-republic)).

### Nichos de entrada

Tres para los primeros 6 meses, en este orden. Los demás (colegios, clínicas, ferreterías, distribuidoras) quedan para después de tener 3 casos cerrados.

1. **Medianas que pasaron a e-CF con un parche (público A).** Se entra con la auditoría del servicio 4 y se sigue con el servicio 1. Es el nicho con fecha encima y con el caso MOFIS como prueba directa.
2. **Firmas contables (público B).** Se entra con el servicio 3, lectura de facturas de suplidores. Cada firma luego refiere a sus clientes pequeños para el paquete C4 cuando la DGII anuncie los plazos de 2027. Es el canal que multiplica.
3. **Comercios que venden por WhatsApp (público C).** Se entra con C1 y C2. Melvin ya conoce este cliente por el e-commerce de gadgets y Facilito RD.

## Los 11 nichos «rentables con IA» evaluados

Cysero recibió una tabla de una fuente externa, sin autor, fecha ni método, que presenta estos 11 nichos como «los más rentables actualmente con IA». Puntúa cada uno de 1 a 5 en cinco criterios (velocidad, simplicidad, demanda, competencia y largo plazo) y suma sobre 25. Se reproduce aquí tal cual, **sin verificar**, y el resto de la sección la contrasta con datos reales y con el mercado de RD.

| Nicho | Velocidad | Simplicidad | Demanda | Competencia | Largo plazo | Total /25 |
| --- | --- | --- | --- | --- | --- | --- |
| Editor con IA | 4 | 5 | 4 | 3 | 3 | 19 |
| Diseñador con IA | 4 | 5 | 4 | 2 | 3 | 18 |
| Chatbots | 3 | 3 | 5 | 4 | 4 | 19 |
| Shadow operator | 3 | 2 | 4 | 5 | 5 | 19 |
| Trafficker | 4 | 3 | 5 | 4 | 4 | 20 |
| Creativos con IA | 5 | 4 | 5 | 4 | 4 | 22 |
| Clipping | 4 | 4 | 4 | 3 | 3 | 18 |
| Páginas web | 4 | 4 | 4 | 4 | 4 | 20 |
| Setter con IA | 5 | 4 | 4 | 4 | 3 | 20 |
| SEO en IA | 4 | 4 | 5 | 5 | 5 | 23 |
| Productos digitales | 5 | 5 | 5 | 5 | 5 | 25 |

De los 11, chatbots encaja de lleno; setter con IA, páginas web y productos digitales se reaprovechan con otra forma; los otros 7 se descartan para Quisoft.

### Qué tiene de malo la tabla

- **No dice de dónde salen los números.** No hay fuente, fecha ni método, y las sumas cuadran pero los puntajes son opinión.
- **Mide al freelancer, no a la empresa.** Velocidad y simplicidad premian lo que una persona sola arranca esta semana. No mide ticket, margen, recurrencia ni qué tan difícil es copiarte.
- **«Competencia» es ambigua.** No dice si 5 es poca o mucha competencia. Si 5 es poca, productos digitales con 5 es falso: en Hotmart, los creadores que enseñan IA pasaron a unos 4,000 en 2025, un 260 % más que en 2023 ([Ecosistema Startup, 7-dic-2026](https://ecosistemastartup.com/hotmart-ventas-de-cursos-de-ia-crecen-8x-hasta-us27m/)).
- **Casi todo saca entre 18 y 23.** Una tabla que no separa no ayuda a decidir. Y un 25/25 perfecto para productos digitales es la señal típica de quien vende cursos de productos digitales.

### Veredicto por nicho

| Nicho | Puntaje de la tabla externa | Dato real | Veredicto para Quisoft |
| --- | --- | --- | --- |
| Chatbots | 19/25 | Desarrollo de chatbots con IA +71 % en Upwork en 2025 ([SelfEmployed](https://www.selfemployed.com/news/upwork-ai-freelance-skills-demand-2026/)). En RD ya compiten Leadsales, Wati y Avify con Altice | **Encaja.** Es el servicio 2 y parte del 3. Se gana integrándolo al sistema del cliente, no vendiendo el bot solo |
| Setter con IA | 20/25 | Un setter es la persona que califica y agenda prospectos para ventas caras; en EE. UU. cobra US$15–75 la hora o base + 10 % ([SetSmart, 21-nov-2026](https://setsmart.io/blog/hire-an-appointment-setter)) | **Se reaprovecha.** No como rol, sino como función del servicio 2: calificar y agendar por WhatsApp para clínicas, inmobiliarias, colegios |
| Páginas web | 20/25 | En Workana, web y tiendas WordPress se pagan US$100–1,000 (investigación base, 28-nov-2026) | **Solo C** (paquete C5) y como parte de proyectos A y B. Como línea propia es lo más genérico que hay |
| Productos digitales | 25/25 | Cursos de IA en Hotmart: US$27.2 millones en 2025, con 4,000 creadores compitiendo (fuente arriba) | **Después, con otra forma.** Para Quisoft, el producto digital es el software propio vendido por suscripción (Koontar, VaultDocs One, Trakeo como «X by Quisoft»), no cursos |
| SEO en IA | 23/25 | Los resúmenes de IA de Google bajan 58 % los clics al primer resultado (Ahrefs, datos de dic-2025, [fuente](https://ahrefs.com/blog/ai-overviews-reduce-clicks-update/)). La predicción de Gartner de –25 % de búsquedas en 2026 no tiene resultado publicado que yo encontrara | **Descartar como servicio.** Es real, pero difícil de medir y lleno de humo. Sí se aplica a la marca propia cuando se haga el sitio |
| Trafficker | 20/25 | Manejo de anuncios en Meta y TikTok; muy competido | **Descartar.** Es marketing, no software. Mejor un aliado al que se le refieren clientes |
| Creativos con IA | 22/25 | Generación y edición de video con IA +329 % en Upwork en 2025 (EE. UU., misma fuente) | **Descartar.** Es demanda real pero de agencia creativa; volumen alto y ticket bajo. Solo para el contenido propio de Quisoft |
| Editor con IA | 19/25 | Mismo dato de video | **Descartar.** Igual que creativos |
| Diseñador con IA | 18/25 | Sin dato propio | **Descartar** como servicio. El diseño de pantallas va dentro de cada proyecto |
| Clipping | 18/25 | Pago mediano de US$1.25 por cada 1,000 vistas, y en la práctica unos US$0.65 por topes y presupuestos agotados ([Content Rewards, 10-dic-2026](https://contentrewards.com/articles/how-much-do-clippers-make)). Cifras de la misma plataforma | **Descartar.** Es un trabajo por pieza, no un negocio de servicios |
| Shadow operator | 19/25 | No encontré una definición seria. Por cómo se usa en redes, es operar el negocio digital de otro a cambio de un porcentaje. **No verificado** | **Descartar.** Pone a Quisoft a depender del negocio de un tercero y choca con el posicionamiento |

La regla que sale de esto: un nicho «con IA» le sirve a Quisoft solo si la IA va dentro de un proceso con reglas y dinero del cliente. Si la IA es el producto entero, lo puede copiar cualquiera en una semana.

## Pendientes por verificar

- Tarifas reales de 2 o 3 empresas de software a medida en RD, para ajustar la tarifa interna.
- Tarifa exacta por mensaje de WhatsApp en «Resto de Latinoamérica» (CSV de Meta).
- Proceso y costo de certificarse como proveedor de e-CF ante la DGII (las páginas de la DGII no cargaron).
- Qué cubre hoy Koontar e IsShopy, para saber si C3 es desarrollo o suscripción.

## Fuentes

Todas abiertas el 13-dic-2026.

- [BCRD vía Revista Mercado, tasa del 10-dic-2026](https://revistamercado.do/money-invest/daily-news/precio-del-dolar-hoy-11-de-diciembre-de-2026-rd/)
- [Alegra: prórroga e-CF, actualizado 7-dic-2026](https://blog.alegra.com/republica-dominicana/prorroga-ecf-pymes/)
- [Siempre al Día: costo de implementar e-CF, 3-dic-2026](https://siemprealdia.co/republica-dominicana/impuestos/cuanto-cuesta-implementar-la-facturacion-electronica/)
- [Meta: precios de WhatsApp Business Platform](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing)
- [Leadsales: costo de un agente de IA en WhatsApp, 3-jun-2026](https://leadsales.io/blog/cuanto-cuesta-implementar-agente-ia-en-whatsapp/)
- [Revista Mercado: ventas por WhatsApp con IA en RD, 18-nov-2026](https://revistamercado.do/technology/devices/negocios-que-venden-por-whatsapp-con-ia-bajan-sus-costos-como-funciona-y-cuanto-ahorra-una-mipyme/)
- [Payscale: salario de desarrollador en RD](https://www.payscale.com/research/DO/Job=Software_Developer/Salary)
- [DataReportal: Digital 2026 República Dominicana](https://datareportal.com/reports/digital-2026-dominican-republic)
- [SelfEmployed: demanda de habilidades de IA en Upwork, 14-abr-2026](https://www.selfemployed.com/news/upwork-ai-freelance-skills-demand-2026/)
- [SetSmart: costo de un setter, 21-nov-2026](https://setsmart.io/blog/hire-an-appointment-setter)
- [Content Rewards: pago del clipping, 10-dic-2026](https://contentrewards.com/articles/how-much-do-clippers-make)
- [Ahrefs: resúmenes de IA y clics, 4-feb-2026](https://ahrefs.com/blog/ai-overviews-reduce-clicks-update/)
- [Search Engine Land: predicción de Gartner](https://searchengineland.com/search-engine-traffic-2026-prediction-437650)
- [Ecosistema Startup: cursos de IA en Hotmart, 7-dic-2026](https://ecosistemastartup.com/hotmart-ventas-de-cursos-de-ia-crecen-8x-hasta-us27m/)
- [Investigación de mercado base, 28-nov-2026](02-investigacion-de-mercado.md)
