# Quisoft One: definición de la plataforma

Versión de cierre de la fase 1, 15-dic-2026. Conversado con Cysero en este hilo. No reemplaza ningún documento.

**Leyenda.** **[Acordado]** lo dijo o aprobó Cysero en este hilo. **[Supuesto]** dato o costo sin verificar.

**Cierre.** Con «procede con todo lo que falta» (15-dic), Cysero aprobó las propuestas que estaban pendientes. Quedan como **[Acordado 15-dic]**. Lo que sigue marcado como **[Supuesto]** o listado en la sección 12 no está resuelto.

## 1. Qué es

No es una web informativa. Es la cara de Quisoft One a la altura de las grandes marcas locales e internacionales **[Acordado]**. Se mide contra Softtek y Vention en prueba y claridad **[Acordado 15-dic]**. Estudio de competidores en `05-estudio-competidores-plataforma.md`.

**Qué la separa de las 10 competidoras:** recorridos interactivos de los sistemas reales, precios y alcance públicos, y prueba local con nombre. Ninguna de las 10 lo tiene en lo que pude leer **[Supuesto: no leí sus sitios completos]**.

**Regla de diseño [Acordado 15-dic]:** todo lo que tenga la plataforma es administrable desde el panel. Nada de contenido, texto, precio, menú, imagen ni configuración queda fijo en el código. Consecuencia para el front: las páginas se arman desde datos y deben actualizarse sin reconstruir el sitio ni llamar a un desarrollador. Eso favorece render en servidor o regeneración por demanda, y pesa en la decisión Astro o Next.js.

## 2. Partes

| Parte | Qué hace | Cuándo |
| --- | --- | --- |
| Cara pública | Empresa, servicios, productos, casos y prueba con cifras | Lanzamiento **[Acordado]** |
| Recorridos interactivos | Ver y navegar los sistemas con fotos, video y pantallas simuladas | Lanzamiento **[Acordado]** |
| Solicitud y cotización | Pedir diagnóstico, ver paquetes C con precio, agendar demo en vivo | Lanzamiento **[Acordado]** |
| Tienda de paquetes y planes | Ver y pedir paquetes C, planes de servicio y licencias de productos «X by Quisoft». **El pago se hace fuera de la plataforma al inicio [Acordado 15-dic]** | Lanzamiento **[Acordado 15-dic]** |
| Blog | Contenido por público, casos y análisis | Lanzamiento **[Acordado 15-dic]** |
| Cuenta única | Un solo acceso para tienda, recorridos de capa 2, solicitudes y área de clientes | Lanzamiento, como base **[Acordado 15-dic]** |
| Comunidad | Foro o espacio de clientes y público | Después del lanzamiento **[Acordado 15-dic]**; una comunidad vacía daña la marca |
| Panel de administración | Un solo lugar para controlar y actualizar todo: activos, blogs, secciones, promociones, solicitudes y más | Lanzamiento **[Acordado 15-dic]** |
| Área de clientes | Estado del proyecto, documentos, facturas, soporte | Después **[Acordado en doc 03]** |

## 3. Recorridos interactivos (idea de Cysero)

**[Acordado]** Un solo reproductor para todas las apps no web (escritorio, móvil y futuras). Cada app aporta su contenido: fotos, videos y pantallas reales con datos de ejemplo. Las apps web se abren directo.

- **Ángulos por rol:** el mismo sistema visto como dueño, operador o auditor. **[Acordado 15-dic]**
- **Interactivo donde se pueda:** navegar a cada rincón de la app y probar funciones principales, simuladas en el navegador.
- **Funciona en cualquier dispositivo**, celular incluido.
- **Se rotula como demostración.** No es el sistema real.

**Contra la copia [Acordado, con correo obligatorio en la capa 2]:**
1. Pública: navegación y funciones principales, datos de ejemplo.
2. Con registro por correo: más módulos y flujos.
3. Demo agendada: lo diferencial (reglas fiscales, integraciones, cálculos).

**Cómo se hace es fase 3, no ahora.** Cysero lo dijo el 15-dic: estamos en definición, no en desarrollo. Aquí solo queda **qué** es el recorrido. Lo que se diseñó de más en esta conversación (método de captura, reproductor, demo en vivo de MOFIS por transmisión, defensas técnicas) queda como ideas para la fase 3, sin decidir.

## 4. Qué sale en el lanzamiento [Acordado 15-dic]

- Cara pública completa, en español. Inglés después, porque Globant y Softtek son multilingües.
- Recorridos de 2 o 3 sistemas: MOFIS primero, más Viewi o Koontar.
- Casos con cliente y cifra. **[Acordado 15-dic]** Todos los sistemas, apps y webs aparecen con sus nombres reales. **Clientes [Acordado 15-dic]:** se nombran los clientes actuales, como CN Asesoría Contable. **Fiducorp no se nombra:** se dice que una de las fiduciarias más grandes del país usa MOFIS activamente. **[Supuesto: «una de las más grandes» debe poder sostenerse con un dato; no lo verifiqué.]**
- Solicitud, cotización y agenda de demo.
- **Nuevo sistema fiduciario [Acordado 15-dic]:** no aparece en la plataforma hasta que salga. Cuando salga será el sistema estrella, con su propia landing page. La plataforma debe poder alojar una landing propia por producto.
- Tienda de paquetes C y planes de servicio, y blog **[Acordado 15-dic]**. En la tienda se pide, no se paga en línea: el cobro de cualquier sistema, app o servicio se hace por fuera al inicio. Los proyectos a medida se cotizan según los requerimientos de cada cliente; la cotización la genera el flujo de solicitud. La comunidad queda para después.
- Paquetes C1–C5 con precio público. **Los precios son propuesta del agente, sin revisar por Cysero.**
- Panel de administración **[Acordado 15-dic]**: la plataforma se controla desde ahí. Lista de lo que controla, **[Acordado 15-dic]**: activos (fotos, videos, documentos), blog, secciones del sitio, promociones, solicitudes, tienda (productos, planes, precios, pedidos), contenido de los recorridos, usuarios y roles, y registro de auditoría.

### Precios por hora [Acordado 15-dic]

Cysero planteó publicar precios por hora según el mercado y aprobó el alcance que sigue. Referencias leídas (todas en dólares): firmas locales y extranjeras en Clutch RD, **US$25–49 por hora** en la mayoría, **US$50–99** en varias y **US$100–149** en PIXNABI; BairesDev, **US$50–130** según un competidor. La tarifa interna supuesta de Quisoft es RD$2,000–3,000 por hora, que equivale a **≈US$33–50** si el dólar ronda RD$60 **[Supuesto: no verifiqué el tipo de cambio]**.

**Acordado:** publicar la tarifa solo para la **bolsa de horas de soporte, los cambios fuera de alcance y la consultoría**. Los proyectos nuevos se siguen cotizando por requerimientos y se cobran por hitos con anticipo, como ya está acordado. Publicar la hora en un proyecto nuevo invita a comparar horas y no resultados.

## 5. Stack y razones (rehecho el 15-dic)

La primera versión justificaba con «ya se usa en otro proyecto». Se descarta: no es razón. Ahora cada capa sale de lo que la plataforma exige, con alternativas comparadas. **Decisiones aprobadas el 15-dic. Se reabren solo si una medición lo exige.**

### Lo que la plataforma exige

1. **Rapidez en celular y conexiones de RD.** Es la primera prueba de seriedad.
2. **Recorridos que no sirvan para clonar** (sección 3).
3. **Auditoría y datos separados por cliente**, porque es una de las tres ideas fijas y el área de clientes lo hace real.
4. **Que dure y que se pueda contratar para mantenerla**, porque es una empresa que va a crecer.
5. **Sin dependencia de un solo proveedor.** La empresa pide a sus clientes lo mismo que se exige a sí misma.

### Decisión por capa

| Capa | Propuesta | Alternativas descartadas y por qué |
| --- | --- | --- |
| **Sitio, tienda y panel (front)** | **Next.js** (React) para el sitio público, la tienda y el panel de administración **[Acordado 15-dic]** | Con «todo administrable», las páginas salen de datos y deben actualizarse sin reconstruir: eso es render en servidor o regeneración por demanda, algo propio de Next.js. Tienda, cuentas y landing por producto son comportamiento de aplicación. El panel comparte componentes y sistema de diseño con el sitio. Hay más talento (≈1,400 ofertas vs ≈120 de Astro en un comparativo). **Costo:** envía 80–120 KB de JavaScript base frente a 0 KB de Astro (cifras agregadas de blogs). Se compensa con un presupuesto de rendimiento medido; **si el prototipo no cumple en celular con conexión lenta, se reabre la decisión** |
| **Recorridos: captura y reproductor** | **Diferido a la fase 3** | Es diseño, no definición |
| **Video** | **Cloudflare Stream [Acordado 15-dic]** | **Mux:** mejor analítica de calidad, y se puede sumar después. **Bunny:** barato en volumen, con menos presencia en Latinoamérica. **Propio:** solo vale por encima de ≈1 millón de minutos al mes |
| **Solicitudes, área de clientes y panel** | **ASP.NET Core**, monolito modular **[Acordado 15-dic]** | **Node.js:** más talento y más barato de contratar. Se elige .NET porque trae seguridad y manejo de identidad incluidos, tipado fuerte y encaja con el sector regulado al que se vende (A y B). Es el lenguaje de MOFIS y de Trakeo, y eso concentra la contratación del dev senior en un solo perfil. **Costo asumido:** hay menos desarrolladores .NET disponibles |
| **Base de datos** | **PostgreSQL administrado**, con aislamiento por cliente **[Acordado 15-dic]** | **SQL Server:** licencia y atadura. **Supabase completo:** el acceso y la autenticación quedarían en manos de un tercero; se prefiere que sean nuestros y auditables |
| **Hosting** | Cloudflare al frente (red de entrega, protección y DNS). Origen en contenedores y PostgreSQL administrado, en el este de EE. UU. **[Acordado 15-dic]** | Medición de un solo proveedor: Santo Domingo a Virginia ≈78 ms y al borde más cercano ≈8 ms; con esa brecha el origen lejano sirve para un panel y una tienda. Contenedores evitan atarse a un proveedor. **Costo [Acordado 15-dic]:** gratis o con crédito en desarrollo y pruebas; producción pagada. **Proveedor del origen:** Azure (por .NET y PostgreSQL con 12 meses gratis para cuentas nuevas); se confirma al abrir la cuenta. No abrir la cuenta hasta empezar la construcción, porque el reloj gratis corre desde el registro. Hosting local en RD: no evaluado |
| **Pagos** | **Al inicio, fuera de la plataforma [Acordado 15-dic].** Cuando se active el cobro en línea: **AZUL** como principal y **CardNET** como segundo **[Acordado 15-dic, para cuando se active el cobro en línea]** | Azul y CardNET piden documentación legal del negocio para abrir la cuenta de comercio, y los trámites legales quedan para cuando el negocio esté estable. Azul ofrece página de pago y webservices con tokenización (DataVault), 3D Secure y ambiente de pruebas (documento oficial). **Stripe no sirve** a negocios dominicanos según un blog de un competidor; **no lo confirmé en la lista oficial de Stripe**. **PayPal** queda para clientes del exterior. Comisiones (Azul 4–6 %, CardNET 3.75–4.25 %) de ese mismo blog: **[Supuesto]** |

### Qué se construye y qué se integra [Acordado 15-dic]

| Propio (diferencia a Quisoft One) | Integrado (no diferencia) |
| --- | --- |
| Cuenta única, recorridos y su reproductor, solicitudes, área de clientes, planes y licencias de productos | Pasarela de pagos, proveedor de facturación electrónica, correo, agenda de demo |

Todo como módulos de un solo sistema (monolito modular), con una cuenta única. **El contenido (blog, secciones, promociones, activos) lo administra el panel propio [Acordado 15-dic], no un CMS externo**, para tener un solo lugar y un solo registro de auditoría. Costo: es más trabajo que adoptar un CMS.

### Lo que no se puede afirmar todavía

- Las cifras de Astro vs Next.js son agregadas de blogs, con una migración de un solo sitio; **no medí nada propio**. Antes de fijar, se mide un prototipo en las dos opciones.
- Las cifras de precio de video del comparativo no cuadran entre sí; se modela con uso propio en la fase 3.
- La comparación .NET vs Node usada no trae cifras; la razón es de criterio, no de benchmark.
- Residencia de datos en RD para clientes regulados: **[Supuesto]** puede ser exigencia de algunos; hay que verificarlo con cada cliente A o B antes de elegir origen.
- Pagos de los paquetes C y cobro recurrente de licencias: sin elegir pasarela local.
- Facturación electrónica de la tienda con un proveedor e-CF: **[Supuesto]**, sin verificar.

Seguridad y estándares del doc 03 aplican a todo: accesos por rol con registro, ambientes separados, despliegue repetible, pruebas en lo crítico.

### Hosting gratis: qué se verificó (15-dic)

| Opción | Qué da gratis | Límite que importa |
| --- | --- | --- |
| **Azure** | US$200 por 30 días. 12 meses de PostgreSQL B1MS (750 h, 32 GB) y de máquina virtual B1s. 65+ servicios siempre gratis, entre ellos hasta 10 apps de App Service | Pasados los 12 meses se paga. Si se acaba el crédito y no pasas a pago, la cuenta se desactiva |
| **AWS** | Hasta US$200 en créditos (US$100 al registrarse, el resto por tareas). El plan gratis no genera cobros | Termina a los 6 meses o al agotar créditos; los créditos vencen a los 12 meses |
| **Oracle** | Siempre gratis, pero recortado en jun-2026 a 2 OCPU y 12 GB | Puede recuperar instancias poco usadas, sin soporte; la propia fuente dice que no sirve para algo de lo que dependen usuarios que pagan |
| **Cloudflare** | Plan gratis de DNS, red de entrega y reglas básicas de protección | **El video no entra:** Stream es de pago. Condiciones del plan gratis sin confirmar en la página oficial |

**Conclusión [Acordado 15-dic]:** gratis para desarrollo y pruebas, pagado para producción. Producción gratis no se recomienda: la plataforma guarda datos de clientes, solicitudes y registro de auditoría, y exige respaldos probados y soporte. El costo mensual real de producción **no está estimado**; se cotiza antes del lanzamiento.

### Costo mensual de producción, orden de magnitud (15-dic)

| Pieza | Costo | Fuente |
| --- | --- | --- |
| Cloudflare (DNS, red de entrega, protección básica) | US$0; Pro US$20/mes si hace falta | Página oficial |
| Video (Cloudflare Stream) | US$5 al mes por cada 1,000 minutos guardados + US$1 por cada 1,000 minutos vistos. Ejemplo: 3 horas de video y 6,000 minutos vistos ≈ US$11 | Página oficial |
| Correo (Resend) | US$0 hasta 3,000 al mes; US$20 hasta 50,000 | Página oficial |
| Base de datos (PostgreSQL pequeño en Azure) | ≈US$12 al mes de cómputo, más almacenamiento y respaldos | Sitio de un tercero, nov-2026; el precio oficial de Azure no cargó |
| Servidor de la aplicación | ≈US$15–60 al mes | **[Supuesto]** conocimiento general; la página oficial no cargó |
| Dominio y archivos guardados | ≈US$10–20 al año, y pocos dólares al mes | **[Supuesto]** |

**Total estimado: ≈US$40 al mes al inicio y ≈US$100–150 con holgura y tráfico.** Es un orden de magnitud, no una cotización.

**No incluye:** comisiones de la pasarela por cada venta (3.75–6 % según un blog, a negociar), el proveedor de facturación electrónica de la tienda (sin cotizar), diseño ni horas de desarrollo.

## 6. Estado de cierre de la fase 1

- **Cerrado:** partes, alcance del lanzamiento, regla «todo administrable», stack (Next.js, ASP.NET Core, PostgreSQL, Cloudflare, Stream, hosting con esquema gratis en desarrollo), pagos por fuera al inicio, tarifa por hora acotada.
- **No cerrado:** solo lo de la sección 12: la cifra pública de la tarifa por hora, los paquetes y precios de la tienda (casi al final, juntos) y los supuestos por verificar.
- **La fase 3 no está terminada.** Las secciones 7 a 11 fijan estructura, módulos, cuenta, datos y ambientes a nivel de definición, adelantadas a pedido de Cysero. Quedan para la fase 3 las pantallas, los recorridos y la estimación de horas por módulo.

## 7. Mapa del sitio [Acordado 15-dic]

1. **Inicio**
2. **Servicios:** los 4 aprobados (sistemas a medida, WhatsApp, IA en procesos, modernización).
3. **Soluciones por público:** empresas (A), firmas de servicios (B), pymes y emprendedores (C).
4. **Productos:** una página por producto, y una **landing propia** cuando el producto lo merezca (el nuevo sistema fiduciario será el primero en tenerla cuando salga).
5. **Tienda:** paquetes C1–C5, planes de servicio y licencias.
6. **Casos y pruebas:** casos con cliente y cifra.
7. **Blog**
8. **Empresa:** quiénes somos, fundador, proceso, garantía y soporte. **Portafolio personal de Melvin [Acordado 15-dic]:** aparte y enlazado. Enlace en los dos sentidos (esta página enlaza al portafolio y el portafolio a Quisoft One); no comparten cuenta, panel, datos ni hosting; los casos de clientes viven solo en Quisoft One.
9. **Solicitar diagnóstico y agendar demo**
10. **Mi cuenta:** área de clientes.
11. **Legales:** términos de uso y privacidad.
12. **Comunidad:** después del lanzamiento. **Se abre por condiciones, no por fecha [Acordado 15-dic]:** la plataforma lleva meses funcionando con clientes reales en el área de clientes; hay contenido y clientes para que no se vea vacía (**[Supuesto]** 10 clientes activos como cifra de partida); y hay una persona asignada a moderar. Modera Cysero al inicio y pasa a soporte y operaciones cuando se contrate.

## 8. Módulos y sus límites [Acordado 15-dic]

Un solo sistema (monolito modular). **Regla:** cada módulo es dueño de sus datos; ninguno lee las tablas de otro, solo le pide cosas por su interfaz. Así cualquiera se puede separar el día que haga falta.

| Módulo | Es dueño de |
| --- | --- |
| Identidad y acceso | Cuentas, organizaciones, roles, permisos, sesiones |
| Contenido | Páginas, secciones, blog, promociones, menús, activos, traducciones |
| Catálogo | Productos, servicios, paquetes, planes, precios |
| Pedidos y cobros | Carrito, pedidos, pagos, facturas, licencias y suscripciones |
| Solicitudes y clientes | Solicitudes, cotizaciones, citas de demo, ficha del cliente |
| Recorridos | Contenido de los recorridos y su nivel de acceso (diseño: fase 3) |
| Área de clientes | Proyectos, documentos, soporte |
| Auditoría | Registro de quién hizo qué y cuándo, para todos los módulos |
| Notificaciones | Correo y, después, WhatsApp |

## 9. Cuenta única [Acordado 15-dic]

- **Una identidad por persona.** Puede pertenecer a una o varias organizaciones (clientes).
- **Roles por organización**, más roles internos de Quisoft One. El panel de administración exige verificación en dos pasos.
- **Los datos de cada organización quedan separados** de los demás, como pide el doc 03.
- Entra una vez y ve tienda, recorridos de capa 2, solicitudes y área de clientes.
- Cada inicio de sesión y cada cambio sensible quedan en el registro de auditoría.

## 10. Modelo de datos (entidades) [Acordado 15-dic]

Cuenta, organización, rol, página, sección, entrada de blog, activo, promoción, producto, servicio, paquete, plan, precio, pedido, pago, licencia, solicitud, cita de demo, proyecto, documento, factura, ticket de soporte y evento de auditoría.

**Reglas:** el contenido se guarda con borrador y publicado; todo registro lleva fecha y autor; nada se borra de verdad, se marca; los textos se pueden traducir por campo; toda tabla de cliente se filtra por organización.

## 11. Ambientes [Acordado 15-dic]

- **Desarrollo, pruebas y producción**, como pide el doc 03.
- Los datos de producción **nunca** se copian a pruebas.
- Pagos: pruebas usa el ambiente de pruebas de la pasarela (Azul tiene uno aparte); producción usa credenciales y certificados distintos.
- Despliegue repetible y con vuelta atrás. Respaldos con restauración probada.

## 12. Lo que sigue abierto

**Actualizado 15-dic, 4:30 PM:** a pedido de Cysero («completa y define todo lo que falta») se cerró como propuesta lo de esta sección. Ver sección 13. Lo de abajo queda como registro.

**Depende de Cysero:**
- Alcance exacto de la ficha de MOFIS (sistema completo con contabilidad: CXP, CXC, impuestos, conciliación; módulos por desarrollar, como punto de venta).
- Paquetes y planes de la tienda y sus precios: **se construyen juntos, casi al final [Acordado 15-dic]**. Como todo es administrable, son datos que se cargan en el panel y no bloquean la construcción; deben quedar fijos antes del lanzamiento. Los de C1–C5 son propuesta del agente sin revisar.
- Fijar la cifra pública de la tarifa por hora. El alcance está aprobado; la cifra (la interna supuesta es RD$2,000–3,000) se confirma al cargar el contenido.

**Por verificar (supuestos):**
- Que Stripe no opera con negocios dominicanos, en su lista oficial.
- Que Azure esté disponible con registro desde República Dominicana, y si AWS exige tarjeta.
- Precios oficiales de Azure (no cargaron), tipo de cambio y costo del proveedor de facturación electrónica.
- Residencia de datos en RD para clientes regulados.
- Rendimiento de Next.js en celular con conexión lenta, con un prototipo.

## 13. Cierre de pendientes (15-dic) [Propuesto, a pedido de Cysero]

Cysero pidió completar y definir todo lo pendiente. Lo que sigue es la propuesta del agente; queda **[Acordado]** cuando Cysero la acepte o no la objete.

### 13.1 Tarifa por hora pública

| Uso | Tarifa |
| --- | --- |
| Cambios fuera de alcance y consultoría | **RD$2,500 por hora** (≈US$40) |
| Bolsa de 10 horas de evolución | RD$23,750 (5 % menos) |
| Bolsa de 20 horas de evolución | RD$45,000 (10 % menos) |

- **Razón:** es el punto medio de la tarifa interna (RD$2,000–3,000) y cae dentro del rango que cobran la mayoría de las firmas en Clutch RD (US$25–49). Con el dólar a RD$62.27 (venta, 11-dic-2026, [Revista Mercado](https://revistamercado.do/money-invest/daily-news/precio-del-dolar-hoy-11-de-diciembre-de-2026-rd/)), RD$2,500 son ≈US$40.
- Las horas de una bolsa vencen a los 6 meses. Se usan en bloques de 30 minutos.
- Proyectos nuevos: no se publica hora. Se cotizan por requerimientos y se cobran por hitos.

### 13.2 Tienda: qué se vende y a qué precio

**Paquetes C (precio fijo, se pide en línea y se paga por fuera):** se mantienen C1–C5 y los dos combos del doc 01, sin cambios de precio. Son los únicos con precio cerrado.

| Paquete | Precio | Mensualidad |
| --- | --- | --- |
| C1. WhatsApp en Orden | RD$9,900 | No tiene |
| C2. WhatsApp que Vende | RD$29,900 | RD$3,500 + consumo de Meta |
| C3. Control del Negocio | RD$35,000 | RD$2,500 |
| C4. Listo para e-CF | RD$9,900 (precio único, antes rango 7,500–12,000) | Opcional RD$1,500 |
| C5. Presencia que Vende | RD$22,000 | RD$1,500 desde el año 2 |
| Combo C1 + C5 | RD$28,000 | Según los paquetes |
| Combo C3 + C4 | RD$40,000 | Según los paquetes |

C4 pasa a precio único porque una tienda no puede mostrar rangos en un producto cerrado.

**Planes de soporte mensual (para sistemas entregados por Quisoft):**

| Plan | Para | Precio desde | Incluye |
| --- | --- | --- | --- |
| Soporte Base | Público B | RD$12,000/mes | Respuesta crítica en 4 h y normal en 1 día hábil, respaldos verificados, actualizaciones de seguridad |
| Soporte Empresa | Público A | RD$25,000/mes | Lo de Base, más 4 horas de evolución al mes y reporte mensual |
| Soporte Crítico | A con operación de dinero diaria | RD$45,000/mes | Lo de Empresa, más 8 horas de evolución, revisión trimestral de seguridad y prueba de restauración trimestral |

«Desde» porque el precio final depende del tamaño del sistema; los pisos salen de los rangos del doc 01. Las horas de evolución no usadas no se acumulan.

**Entradas de servicio con precio publicado (se piden en la tienda, el alcance se confirma por escrito):**

| Entrada | Precio desde |
| --- | --- |
| Diagnóstico de sistema a medida (2–3 semanas) | RD$75,000; se acredita 50 % si se contrata la fase 1 |
| Auditoría técnica de sistema viejo (1–2 semanas) | RD$40,000 |
| Piloto de IA en un proceso (4–6 semanas) | RD$120,000 |

Publicar el «desde» de la entrada cumple con «precios y alcance públicos» (sección 1) sin publicar el precio de un proyecto.

**Licencias de productos «X by Quisoft»:** MOFIS se vende con demo agendada y cotización, sin precio público, porque su cliente es regulado y el precio depende de usuarios y módulos. Los demás productos muestran precio cuando salgan a la venta; mientras tanto, en la tienda aparecen como «próximamente» con registro de interés.

### 13.3 Supuestos verificados (15-dic)

| Supuesto | Resultado | Fuente |
| --- | --- | --- |
| Stripe no opera con negocios dominicanos | **Confirmado.** La lista oficial no incluye a RD; en Latinoamérica solo están Brasil y México | [stripe.com/global](https://stripe.com/global) |
| Azure se puede abrir desde RD | **Confirmado.** RD está en la lista de la cuenta gratis, facturada en dólares. Pide teléfono y tarjeta de crédito o débito no prepagada; solo hace una retención temporal | [Azure, términos de la cuenta gratis](https://azure.microsoft.com/offers/ms-azr-0044p/) |
| Precio de PostgreSQL pequeño en Azure | **US$12 al mes** (B1ms, este de EE. UU.), dato de un tercero actualizado el 16-nov-2026; la página oficial no carga sin navegador | [Bytebase](https://www.bytebase.com/dbcost/azure-flexible/instance/B1ms/) |
| Tipo de cambio | **RD$62.27** venta, 11-dic-2026 | [Revista Mercado](https://revistamercado.do/money-invest/daily-news/precio-del-dolar-hoy-11-de-diciembre-de-2026-rd/) |
| Residencia de datos en RD para clientes regulados | **No hay regla expresa de ubicación** en el Reglamento de Seguridad Cibernética de la Superintendencia de Bancos. Sí exige política de nube, análisis de riesgos y contratos con requisitos de seguridad (art. 36). Aplica a bancos y entidades del sistema de pagos; **no menciona a las fiduciarias** | [Reglamento SB](https://sb.gob.do/media/dtydqoiv/20181101_segunda-resolucion_reglamento_seguridad_cibernetica_de_la_informacion.pdf) |

**Consecuencia:** la plataforma de Quisoft One se queda en el este de EE. UU. Para un sistema de un cliente A o B regulado, Quisoft entrega su política de nube y su análisis de riesgos para que el cliente cumpla el art. 36, y la ubicación se decide en cada proyecto.

**Sigue sin verificar, y solo se puede medir construyendo:** rendimiento de Next.js en celular con conexión lenta (prototipo, fase 4) y costo del proveedor de facturación electrónica (se cotiza cuando se active el cobro en línea).
