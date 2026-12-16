# Quisoft One: diseño de la plataforma (fase 3)

15-dic-2026. Parte de lo cerrado en el doc 06 (definición) y el doc 07 (contenido). Aquí se fija **cómo** se arma: pantallas, flujos, recorridos interactivos, arquitectura con sus razones y horas por módulo.

**Leyenda.** **[Decidido]** lo decide este documento, a pedido de Cysero («procede con las siguientes fases»). Se reabre solo si una medición del prototipo lo exige. **[Supuesto]** cifra sin medir.

## Lo decidido, en corto

1. **Páginas armadas por bloques.** Cada página es una lista de bloques (héroe, prueba, tarjetas, precios, llamado, preguntas, galería, recorrido, texto) que se editan en el panel. Así se cumple «todo administrable».
2. **Dos apps de Next.js:** el sitio público (con tienda y cuenta) y el panel, aparte, en su propio subdominio. Comparten un paquete de componentes.
3. **Una API en ASP.NET Core**, monolito modular, con un esquema de PostgreSQL por módulo.
4. **Publicar es inmediato:** al publicar en el panel, la API avisa al sitio y la página se regenera en segundos, sin reconstruir.
5. **Recorridos como grafo de pantallas:** capturas reales con datos de ejemplo, zonas que se pueden tocar y pasos guiados. Un solo reproductor web.
6. **Datos separados por organización** con doble barrera: filtro en el código y seguridad por fila en PostgreSQL.
7. **Archivos en Cloudflare R2, video en Cloudflare Stream, correo con Resend, agenda con Cal.com, antispam con Turnstile, analítica con Cloudflare Web Analytics.**
8. **Hosting en Azure Container Apps** (sitio, panel y API) con PostgreSQL administrado de Azure.
9. **Presupuesto de rendimiento:** LCP menor de 2.5 s en celular con 4G lento y JavaScript inicial del sitio de 150 KB o menos.
10. **Las horas son una estimación, no una regla [Decidido 15-dic].** Referencia: ≈870 horas hasta el lanzamiento, en 6 etapas, y ≈120 más para el área de clientes. Sirven para comparar módulos y ordenar el trabajo, no para fijar plazos ni límites. Si se hace en una cuarta parte, mejor; el proyecto no depende de esa cifra.

## 1. Pantallas

Cada pantalla lleva un código para usarlo en diseño y construcción.

### 1.1 Sitio público

| Código | Pantalla | Qué lleva |
| --- | --- | --- |
| P01 | Inicio | Titular, prueba de MOFIS, 3 públicos, sistemas destacados, paquetes C, último del blog, llamados |
| P02 | Servicios | Los 4 servicios aprobados |
| P03 | Servicio (detalle) | Qué es, para quién, cómo se trabaja, casos relacionados, llamado |
| P04 | Soluciones por público | Una por público (A, B, C) con los textos del doc 07 |
| P05 | Productos y portafolio | Todas las fichas, con filtro por familia y estado; orden del doc 07 |
| P06 | Ficha de producto | Plantilla del doc 07; botón «Ver recorrido» si lo tiene |
| P07 | Landing de producto | Libre, por bloques, con su acento propio y el sello «by Quisoft One» |
| P08 | Recorrido | El reproductor (sección 3) |
| P09 | Tienda | Paquetes C, combos, planes de soporte, entradas «desde», licencias |
| P10 | Artículo de la tienda | Qué incluye, entrega, precio, mensualidad, preguntas, «Pedir» |
| P11 | Pedido | Revisión, datos del cliente y confirmación con instrucciones de pago |
| P12 | Casos | Lista de casos con cifra |
| P13 | Caso | Plantilla del doc 07 |
| P14 | Blog | Lista con filtro por público y tema |
| P15 | Entrada del blog | Texto, autor, fecha, relacionados, llamado |
| P16 | Empresa | Quiénes somos, fundador, proceso, garantía, soporte, kit de marca, enlace al portafolio de Melvin |
| P17 | Solicitar diagnóstico | Formulario en 4 pasos (sección 2, F2) |
| P18 | Agendar demo | Calendario con los cupos disponibles |
| P19 | Legales | Términos y privacidad |
| P20 | Error y no encontrado | Con buscador y enlaces útiles |

### 1.2 Cuenta

| Código | Pantalla |
| --- | --- |
| C01 | Entrar (correo y contraseña, o enlace por correo) |
| C02 | Crear cuenta |
| C03 | Verificar correo |
| C04 | Recuperar acceso |
| C05 | Mi cuenta: resumen |
| C06 | Mis pedidos y licencias |
| C07 | Mis solicitudes, cotizaciones y citas |
| C08 | Perfil y seguridad (verificación en dos pasos opcional para clientes) |
| C09 | Mi organización y sus miembros |
| C10–C13 | Área de clientes, después: proyectos, documentos, facturas, soporte |

### 1.3 Panel de administración

| Código | Pantalla | Qué hace |
| --- | --- | --- |
| A01 | Entrar | Con verificación en dos pasos obligatoria |
| A02 | Resumen | Bandeja de trabajo: solicitudes nuevas, pedidos por cobrar, citas de la semana, borradores pendientes |
| A03 | Páginas | Editor por bloques con vista previa en celular y escritorio, borrador y publicado |
| A04 | Menús y pie | Navegación del sitio |
| A05 | Blog | Entradas, autores, temas |
| A06 | Activos | Biblioteca de fotos, videos y documentos |
| A07 | Promociones | Banners y descuentos con fecha de inicio y fin |
| A08 | Portafolio | Fichas y casos (plantillas del doc 07) |
| A09 | Catálogo | Productos, paquetes, planes, entradas, precios |
| A10 | Pedidos | Marcar pagado con referencia, emitir licencia, cambiar estado |
| A11 | Solicitudes y cotizaciones | Estados, notas, cotización en PDF, envío por correo |
| A12 | Citas de demo | Agenda, cupos y resultado de cada demo |
| A13 | Recorridos | Editor de recorridos (sección 3.4) |
| A14 | Usuarios, organizaciones y roles | Altas, bajas, permisos |
| A15 | Auditoría | Búsqueda por persona, módulo, fecha y registro |
| A16 | Configuración | Datos de la empresa, datos de pago por transferencia, SEO, redirecciones, plantillas de correo, idiomas |

**Roles internos [Decidido]:** Administrador (todo), Editor (contenido, blog, portafolio, activos, recorridos), Ventas (solicitudes, pedidos, citas, catálogo en lectura) y Auditor (solo lectura, auditoría incluida). Cysero tiene todos al inicio.

## 2. Flujos principales

En este proyecto «recorrido» es la demo interactiva. Los caminos de las personas por el sitio se llaman **flujos**.

**F1. Empresa (A) llega a una demo.** Inicio → Soluciones A → Caso MOFIS → Recorrido de MOFIS, capa 1 → quiere ver más módulos → crea cuenta con correo (capa 2) → «Agendar demo» (capa 3) → elige cupo → recibe confirmación y enlace de videollamada → Ventas la ve en A12 y registra el resultado.

**F2. Firma (B) pide un diagnóstico.** Soluciones B → ficha de un sistema de su familia → «Cuéntanos tu proceso» → formulario en 4 pasos: 1) quién eres y tu sector, 2) qué necesitas, 3) cómo lo haces hoy, 4) contacto y urgencia → confirmación con lo que pasa después y en cuánto tiempo → Ventas responde desde A11 y genera la cotización → el cliente la ve en C07 y la acepta.

**F3. Pyme (C) pide un paquete.** Ver paquetes → C2 → «Pedir» → cuenta rápida (o entra) → revisa el pedido → confirmación con datos de transferencia y número de pedido → correo con lo mismo → Ventas marca «pagado» en A10 con la referencia → correo de inicio con fecha de entrega.

**Estados del pedido [Decidido]:** esperando pago → pagado → en entrega → entregado. También cancelado. Sin pago en línea al inicio (doc 06).

**F4. Publicar contenido.** Editor crea o cambia en borrador → vista previa → publica → el sitio se regenera en segundos → queda en auditoría quién publicó y qué cambió. Se puede volver a la versión anterior.

**F5. Cotizar.** Solicitud en A11 → Ventas arma líneas (fase, alcance, precio, hitos) → PDF con la marca → se envía → el cliente acepta en C07 → al activar el área de clientes, la cotización aceptada abre un proyecto.

## 3. Recorridos interactivos

### 3.1 Cómo es

Un recorrido es un **grafo de pantallas**. Cada nodo es una captura real del sistema con datos de ejemplo. Cada nodo tiene **zonas**: rectángulos que se pueden tocar y llevan a otra pantalla, igual que en la app real. Encima va una **guía de pasos** opcional («Así se concilia un banco en 4 pasos») y, donde ayuda, un **video corto** del flujo.

- **Por rol:** cada recorrido tiene una entrada por rol (dueño, operador, auditor). Cada entrada arranca en un nodo distinto y muestra sus pasos.
- **Funciones simuladas:** formularios con campos que se llenan solos y un resultado ya calculado. No hay lógica real del sistema en el navegador.
- **Todo rotulado** como «Demostración, datos de ejemplo».

### 3.2 Capas contra la copia

| Capa | Quién la ve | Qué muestra | Protección |
| --- | --- | --- | --- |
| 1. Pública | Todos | Navegación y funciones principales | Marca de agua, capturas a tamaño de pantalla (no en alta) |
| 2. Con cuenta | Correo verificado | Más módulos y flujos | Lo de la capa 1 más enlaces firmados que vencen y marca de agua con el correo de quien mira |
| 3. Demo agendada | Con cita | Reglas fiscales, integraciones, cálculos | No está en la plataforma. Se muestra en vivo por videollamada desde un equipo de Quisoft con datos de ejemplo |

Cada nodo y cada video tiene su capa. El reproductor solo pide lo que la cuenta puede ver; la API lo hace cumplir.

### 3.3 Reproductor

- Componente propio de React dentro del sitio.
- Marco de dispositivo según la app: escritorio, celular o tableta.
- Las zonas se guardan en porcentajes, así funcionan a cualquier tamaño de pantalla.
- En celular, una app de escritorio se ve en horizontal con zoom y arrastre; los pasos van en una hoja inferior.
- Precarga solo la pantalla siguiente probable, para cuidar los datos del celular.
- Mide qué nodos se ven y dónde se abandona, para mejorar los recorridos y para Ventas.

### 3.4 Cómo se hace un recorrido (panel A13)

1. Se capturan las pantallas del sistema con datos de ejemplo, con cualquier herramienta de captura.
2. Se suben en lote al panel.
3. En el editor se dibujan las zonas sobre cada captura y se conectan con su destino.
4. Se marcan los roles, los pasos guiados y la capa de cada nodo.
5. Vista previa y publicar.

**Primeros recorridos [Decidido]:** MOFIS (unas 40 pantallas **[Supuesto]**) y Viewi CRM. Koontar se abre directo porque es web y está en vivo.

## 4. Arquitectura

### 4.1 Piezas

```
Persona ─► Cloudflare (DNS, red de entrega, protección, Turnstile)
              ├─► Sitio público (Next.js)  ──┐
              ├─► Panel (Next.js)          ──┼─► API (ASP.NET Core, monolito modular) ─► PostgreSQL
              ├─► Archivos (Cloudflare R2)   │                                          ├─► Resend (correo)
              └─► Video (Cloudflare Stream)  │                                          ├─► Cal.com (agenda)
                                             └──────────────────────────────────────────┘
```

| Pieza | Decisión | Razón |
| --- | --- | --- |
| Sitio y panel | Dos apps de Next.js en un solo repositorio, con un paquete de componentes compartido | El panel no carga JavaScript en el sitio público, y se le pueden poner reglas más duras (dos pasos, límites por IP). Un solo sistema de diseño |
| Render del sitio | Páginas generadas y guardadas en la red; se regeneran por etiqueta cuando la API avisa de un cambio | Rápido como un sitio estático y al día como uno dinámico. Es lo que pidió «todo administrable» |
| API | ASP.NET Core, un proyecto por módulo, un esquema de PostgreSQL por módulo | Hace cumplir «ningún módulo lee tablas de otro»: no tiene permiso para hacerlo |
| Comunicación entre módulos | Interfaces dentro del proceso y eventos internos guardados en una tabla de salida | Correos y auditoría no se pierden si algo falla a mitad |
| Tareas en segundo plano | Servicio propio de .NET que lee la tabla de salida | Sin otra dependencia |
| Sesión | Cookie segura emitida por la API con ASP.NET Core Identity, compartida en el dominio | El acceso es nuestro y auditable (doc 06). Sin tokens en el navegador |
| Separación por cliente | Cada tabla de cliente lleva su organización; filtro global en el código y seguridad por fila en PostgreSQL | Si el código falla, la base igual bloquea |
| Auditoría | Tabla solo de escritura; el usuario de la app no puede cambiar ni borrar en ella | Es la idea fija 2 hecha regla |
| Búsqueda | Texto completo de PostgreSQL | Basta para blog, portafolio y panel. Sin otro proveedor |
| Archivos | Cloudflare R2; las imágenes se guardan en varios tamaños al subirlas, en WebP y AVIF | No cobra por la salida de datos y ya está detrás de Cloudflare |
| Video | Cloudflare Stream con enlaces firmados en la capa 2 | Ya acordado (doc 06) |
| Correo | Resend, con plantillas editables en el panel | Ya estimado en el costo (doc 06) |
| Agenda de demo | Cal.com, integrado por su API y avisos | Código abierto, se puede alojar propio si hace falta. Sin atarse a un proveedor |
| Antispam | Cloudflare Turnstile en formularios | Gratis y sin rompecabezas para la persona |
| Analítica | Cloudflare Web Analytics, más eventos propios del reproductor y la tienda | Sin cookies de terceros, no hace falta aviso de cookies |
| Monitoreo | OpenTelemetry hacia Azure Application Insights | Si se cambia de proveedor, se cambia el destino, no el código |
| Hosting | Azure Container Apps para sitio, panel y API; PostgreSQL Flexible Server | Contenedores (sin atadura), escala a cero en pruebas, crédito gratis en desarrollo |
| Despliegue | GitHub Actions: pruebas, imagen, pruebas → producción con aprobación | Repetible y con vuelta atrás (doc 06) |
| Pruebas | Unitarias en lo crítico, de integración contra PostgreSQL real, y de punta a punta en F1 a F4 | Lo crítico es acceso, separación por cliente, auditoría y pedidos |

### 4.2 Idiomas, SEO y accesibilidad

- Español sin prefijo en la dirección; inglés después bajo `/en`. El modelo ya traduce por campo.
- Título, descripción e imagen para redes, editables por página. Mapa del sitio automático. Datos estructurados para empresa, producto, artículo y preguntas.
- Redirecciones administrables (A16) para no romper enlaces.
- Accesibilidad WCAG 2.1 AA: contraste, teclado, textos alternativos obligatorios al subir imágenes.

### 4.3 Presupuesto de rendimiento

| Medida | Meta en celular con 4G lento |
| --- | --- |
| LCP (lo principal visible) | Menos de 2.5 s |
| INP (respuesta al tocar) | Menos de 200 ms |
| CLS (saltos de la página) | Menos de 0.1 |
| JavaScript inicial del sitio | 150 KB o menos, comprimido |
| Peso de Inicio | 1 MB o menos |

Se mide en la etapa 1 con un prototipo de Inicio. Si no cumple, se reabre Next.js (doc 06).

## 5. Sistema de diseño

- **Base:** colores, tipografía (Plus Jakarta Sans e IBM Plex Mono) y reglas del kit de marca (doc 07, sección 8). Tema claro y oscuro.
- **Componentes del sitio:** encabezado, pie, héroe, tarjeta de ficha, etiqueta de estado, cifra destacada, tabla de precios, tarjeta de paquete, llamado, preguntas, cita, galería, formulario por pasos, calendario, reproductor.
- **Componentes del panel:** tabla con filtros, editor de bloques, selector de activos, editor de zonas, línea de tiempo de auditoría, tablero de estados.
- **Cada bloque** de página es un componente con un formulario en el panel. Agregar un bloque nuevo sí es código; usarlo, moverlo y llenarlo no.
- Pantallas de alta fidelidad: Inicio, ficha de producto, recorrido, tienda, solicitud, resumen del panel y editor de páginas. El resto sale de los componentes.

## 6. Horas por módulo

**Estimación de referencia, no una regla [Decidido 15-dic].** Son horas de una persona senior, con pruebas, sin descontar la ayuda de el agente de desarrollo, que debería bajarlas mucho. Úsalas para comparar el peso de cada módulo, no como presupuesto ni plazo. Si el trabajo sale en una cuarta parte, el orden y el alcance no cambian.

| Módulo o trabajo | Horas |
| --- | ---: |
| Base: repositorio, ambientes, despliegue, Azure y Cloudflare | 40 |
| Sistema de diseño y componentes | 60 |
| Identidad y acceso (cuenta, organizaciones, roles, dos pasos) | 70 |
| Auditoría | 25 |
| Contenido (páginas por bloques, menús, blog, activos, promociones, regeneración) | 120 |
| Panel: estructura, resumen y configuración | 30 |
| Cara pública (plantillas P01–P20, landing por producto, SEO) | 80 |
| Recorridos (modelo, reproductor, editor, capas) | 140 |
| Solicitudes, cotizaciones y citas (con Cal.com) | 60 |
| Catálogo | 40 |
| Pedidos y licencias (sin pago en línea) | 50 |
| Notificaciones (correo y plantillas) | 20 |
| Analítica, legales y accesibilidad | 25 |
| Carga de contenido y captura de recorridos (MOFIS y Viewi) | 60 |
| Rendimiento, seguridad y salida | 50 |
| **Total hasta el lanzamiento** | **870** |
| Área de clientes (después) | 120 |
| Cobro en línea con Azul (cuando se active) | 60 |

A 100–120 horas al mes serían 7 a 9 meses en el peor caso; a una cuarta parte de las horas, unos 2 meses. **Ningún plazo ni cupo se fija con esta tabla.** No se publica ni se promete fecha de lanzamiento a partir de ella.

## 7. Etapas de construcción (fase 4)

Ordenadas para que cada etapa deje algo que funciona. Las horas de la columna son referencia (sección 6), no tope. Sigue el orden del doc 03: primero la cara pública, las demos y la solicitud.

| Etapa | Qué sale | Horas |
| --- | --- | ---: |
| 1. Cimientos | Base, sistema de diseño, prototipo de Inicio medido contra el presupuesto | 100 |
| 2. Acceso y control | Identidad, auditoría, estructura del panel | 125 |
| 3. Contenido | Páginas por bloques, blog, activos, menús, cara pública | 200 |
| 4. Recorridos | Reproductor, editor y recorrido de MOFIS | 160 |
| 5. Solicitud y tienda | Solicitudes, cotizaciones, citas, catálogo, pedidos, correos | 170 |
| 6. Salida | Viewi, resto del contenido, analítica, legales, rendimiento, seguridad, lanzamiento | 115 |

La cuenta de Azure se abre al empezar la etapa 1 (doc 06).

## 8. Decisiones de Cysero al cierre (15-dic, 11:15 PM) [Acordado]

- **Fase 3 cerrada** y fase 4 autorizada.
- **Medición de Next.js en celular con conexión lenta:** se hace después, no es condición para empezar.
- **Logo:** si se pasa a vector, se mantiene el 3D. Las plantillas (propuesta, factura, presentación, firma de correo, redes) se hacen después.
- **Detalles de cada ficha:** los saca el agente de desarrollo de los proyectos al cargar el contenido.
- **Horas:** estimación de referencia, no regla (sección 6).
