# Quisoft One: contenido (fase 2)

Abierto el 15-dic-2026. Fase 2 de 5: fichas de proyectos, casos, textos por público y kit de marca. Se trabaja un tema a la vez con Cysero.

**Leyenda.** **[Acordado]** lo aprobó Cysero. **[Propuesto]** propuesta del agente, sin aprobar. **[Falta dato]** lo tiene que dar Cysero.

## Reglas que ya aplican (de fases anteriores)

- Todos los sistemas, apps y webs aparecen con su **nombre real**.
- Se nombran los **clientes actuales** (por ejemplo, CN Asesoría Contable).
- **Fiducorp no se nombra.** Se dice: «una de las fiduciarias más grandes del país usa MOFIS activamente». Esa frase necesita un dato que la sostenga **[Falta dato]**.
- El **nuevo sistema fiduciario** no aparece hasta que salga.
- **MOFIS** complementa a SIFI y es un sistema completo: contabilidad, CXP, CXC, impuestos y conciliación.
- Voz del doc 03: clara, con hechos y cifras, tuteo profesional, sin palabras prohibidas.
- Nada de cómo se construye la plataforma ni de recorridos: eso es fase 3.

## Orden de trabajo [Propuesto]

1. Plantilla de ficha de proyecto y de caso.
2. Ficha de MOFIS (la principal).
3. Casos con cliente: MOFIS y CN Asesoría Contable.
4. Fichas del resto del portafolio.
5. Textos por público (A, B y C).
6. Kit de marca.

## 1. Plantilla [Propuesto]

**Ficha** = el producto o sistema. **Caso** = un cliente, su problema y el resultado. Un mismo sistema puede tener ficha y varios casos.

### Ficha de proyecto

| Campo | Qué lleva |
| --- | --- |
| Nombre | Nombre real; «X by Quisoft» si es producto propio |
| Una línea | Qué resuelve, en una frase |
| Familia | Tipo de solución que agrupa fichas parecidas (fiduciarios y contables, comercio y pedidos, finanzas personales, sitios para firmas) **[Acordado 15-dic]** |
| Para quién | Público A, B o C, y el tipo de negocio |
| Estado | En producción desde (fecha), en desarrollo (avance) o en diseño. Siempre honesto |
| Qué hace | 3 a 6 funciones principales, en palabras del cliente |
| Prueba | Cliente (si se nombra) y una cifra verificable |
| Cómo está hecho | Arquitectura y por qué, en 1 o 2 líneas |
| Componentes propios | Piezas reutilizables de Quisoft One que usa (accesos con registro, auditoría, etc.), con licencia al cliente según doc 03 |
| Constancia | Qué registra y cómo se audita (idea fija 2) |
| Qué se puede ver | Web abierta, recorrido o demo agendada |
| Siguiente paso | Agendar demo, pedir diagnóstico o ver en la tienda |

### Caso

| Campo | Qué lleva |
| --- | --- |
| Cliente | Nombre, o descripción si no se nombra |
| Antes | El problema, con cifra si la hay |
| Qué hicimos | Sistema y alcance |
| Resultado | Cifra medible: horas ahorradas, errores evitados, tiempo de cierre |
| Desde cuándo | Fecha en producción |
| Cita | Frase del cliente, con su permiso **[Falta dato]** |

**Personalizado y por familia [Acordado 15-dic].** Cada ficha y caso se escribe con los datos reales de ese sistema. La familia solo agrupa. Los estándares de arquitectura por familia no se fijan aquí: es fase 3, y la arquitectura se sigue eligiendo por proyecto.

## 2. Ficha de MOFIS: borrador [Propuesto]

Hecho con lo que ya está en la ficha corporativa y el doc 01. Lo marcado **[Falta dato]** lo completa Cysero.

- **Nombre:** MOFIS ERP (Mofis by Quisoft).
- **Familia:** sistemas fiduciarios y contables.
- **Una línea:** el sistema completo de gestión que una fiduciaria usa a diario para contabilidad, cobros, pagos, impuestos y conciliación, y que complementa a SIFI.
- **Para quién:** público B (fiduciarias) y A (empresas grandes con operación contable).
- **Estado:** en producción desde marzo de 2026, en una de las fiduciarias más grandes del país. 11 meses de desarrollo. Preparado para 15 usuarios a la vez, con auditoría de concurrencia.
- **Qué hace (en producción):** contabilidad, cuentas por pagar, cuentas por cobrar, conciliación bancaria, anticipos, cartas de retención y de solicitudes, seguimiento de proformas, estado de cuenta de inquilinos, facturas y NCF, y cargue masivo desde SIFI. Alcance exacto de contabilidad **[Falta dato]**.
- **En planificación:** submódulos de impuestos DGII (606, 607, 609, IR-3, IR-17, ITBIS, TSS, INFOTEP, IR-2), agenda dinámica y punto de venta. Se muestran rotulados como «en desarrollo», nunca como disponibles.
- **Cómo está hecho:** escritorio en C# con SQL Server, capas separadas (Form, Presenter, Service, Repository). Razón: **[Falta dato]**.
- **Constancia:** qué registra y cómo se audita **[Falta dato]**.
- **Prueba:** «una de las fiduciarias más grandes del país lo usa activamente». Dato que lo sostenga **[Falta dato]**: usuarios activos, volumen de operaciones o posición en el mercado.
- **Qué se puede ver:** recorrido interactivo; demo real solo agendada.
- **Resultado [Acordado 15-dic]:** las conciliaciones, que antes tardaban horas, ahora toman pocos minutos. Falta la medición exacta (de cuántas horas a cuántos minutos) para poder publicar la cifra **[Falta dato]**.
- **Módulos:** la lista detallada sale del código cuando se desarrolle con el agente de desarrollo, que tiene acceso a todos los proyectos. No se pide ahora a Cysero.

### Verificación de «una de las fiduciarias más grandes» (15-dic)

Se buscó un dato público que la sostenga. **No se encontró.**

- Cinco fiduciarias del país administran RD$537,702 millones, según datos de la Superintendencia de Bancos a junio y julio de 2026 ([El Caribe](https://www.elcaribe.com.do/panorama/dinero/cinco-fiduciarias-del-pais-administran-rd537700-millones/)): Fiduciaria Reservas (59 %), Popular (19 %), La Nacional (12 %), BHD (7 %) y FiduAPAP (3 %).
- **Fiducorp no está entre esas cinco.** Tampoco aparece en el resumen de Asofidom a junio de 2026 ([elDinero](https://eldinero.com.do/390378/sector-fiduciario-dominicano-administra-rd699066-millones-a-junio-de-2026-segun-asofidom/)), que solo da totales: RD$699,066.7 millones y 1,695 fideicomisos en todo el sector.
- Conclusión: por activos administrados, la frase no se sostiene con lo público. Hay que cambiarla o respaldarla con otra medida **[Propuesto: ver opciones]**.

Opciones de redacción:
1. «Una fiduciaria dominicana lo usa a diario en sus operaciones», sin decir «grande».
2. Una cifra propia verificable: usuarios activos, operaciones o documentos al mes.
3. Una medida que Cysero pueda probar, por ejemplo cantidad de fideicomisos que administra, si ese dato es público.

**Dato de Cysero (15-dic):** Fiducorp está entre las 6 o 7 fiduciarias más grandes y administra «más de 30MM de pesos». **[Sin verificar]** Falta aclarar la cifra: RD$30 millones y RD$30 mil millones no cuadran con estar entre las 7 mayores, y la quinta del país (FiduAPAP) administra RD$16,303 millones según la Superintendencia de Bancos. La frase no se publica hasta tener la cifra y su fuente.

**Revisión de fiducorp.do (15-dic):** el sitio solo publica «más de 4,300 millones en Bonos ITBIS» y «más de 23,000 unidades de viviendas de bajo costo». No publica activos administrados, número de fideicomisos ni posición en el mercado. No sostiene «una de las 7 mayores» ni «RD$30 mil millones». Además, citar esas cifras identificaría a la fiduciaria, que no se nombra. **Pendiente:** un documento oficial (estados auditados en sb.gob.do o carta de la fiduciaria) con el patrimonio fideicomitido, o usar la redacción sin tamaño.

**Corrección y dato verificado (15-dic):** Cysero mostró la página «Quiénes somos» de fiducorp.do. Dice: al 31-dic-2025 el patrimonio administrado es de **RD$30,760,346,017.65**, con **81,703 unidades administradas**, y 13 años de operaciones. La revisión anterior solo leyó el inicio del sitio y se equivocó al decir que no había cifra. **[Verificado en fuente propia de la fiduciaria]**

- Frase respaldada: **«una fiduciaria dominicana que administra más de RD$30 mil millones»**. Se redondea hacia abajo y no nombra a Fiducorp.
- «Entre las 6 o 7 mayores» sigue **sin verificar**: no hay lista pública por fiduciaria que la incluya. Con los datos de la Superintendencia de Bancos (jun-jul 2026) quedaría por encima de FiduAPAP (RD$16,303 millones) y por debajo de BHD (RD$38,437 millones), pero esa lista y la cifra de Fiducorp tienen fechas distintas y no cubren a todas las fiduciarias.
- Pendiente de fuente: la fiduciaria no se nombra, pero la cifra la hace identificable. Cysero decide si esa identificación es aceptable.

**Verificado (15-dic), fuente ASOFIDOM:** la lámina «Panorama General, información a junio 2026» (ASOFIDOM, miembros; elaborada por Analytica) pone a Fiducorp en el **puesto 6** por activo administrado: **RD$34,072 millones, 4.9 % del mercado**. Orden: 1 Reservas (327,220), 2 Popular (103,078), 3 Universal (84,916), 4 La Nacional (64,258), 5 BHD (41,870), 6 Fiducorp (34,072), 7 APAP (18,976), 8 Trust & Partners, 9 HTS. La lista de El Caribe omitía a Universal, por eso mi conclusión anterior era errónea.

**Frase final [Acordado 15-dic]:** «Una de las fiduciarias más grandes del país usa MOFIS activamente.» Sin «seis» y sin cifra. Queda respaldada si alguien la pide: ASOFIDOM (jun-2026) y el sitio de la fiduciaria (31-dic-2025). La lámina de ASOFIDOM es de uso para miembros.

## 3. Caso MOFIS: borrador [Propuesto]

- **Cliente:** una de las fiduciarias más grandes del país (no se nombra).
- **Antes:** las conciliaciones tomaban horas. Cifra exacta de horas **[Falta dato]**.
- **Qué hicimos:** MOFIS ERP, un sistema completo de contabilidad, cuentas por pagar y por cobrar, impuestos y conciliación, que complementa a SIFI. 11 meses de desarrollo, para 15 usuarios a la vez.
- **Resultado:** las conciliaciones pasaron de horas a pocos minutos. Cifra exacta en minutos **[Falta dato]**.
- **Desde cuándo:** en producción desde marzo de 2026, con uso diario.
- **Cita del cliente:** **[Falta dato]**, solo con permiso.
- **Titular propuesto:** «Conciliaciones de horas a minutos».

## 4. Caso CN Asesoría Contable: por completar

Lo que se sabe: es el sitio web de una firma contable, casi terminado en nov-2026, y se nombra al cliente. Para escribir el caso faltan: qué necesitaba la firma, qué incluye el sitio, fecha de salida y un resultado medible **[Falta dato]**. Como el sitio aún no sale, el caso se publica cuando esté en línea; hasta entonces va como ficha «en desarrollo».

## 5. Cierre del hilo (15-dic) [Acordado]

- **Alcance:** todas las apps, sitios y sistemas llevan ficha, con su nombre real. No se piden más datos de cada uno a Cysero.
- **Cómo se llenan:** los detalles (módulos, funciones, arquitectura, estado) los saca el agente de desarrollo directamente de los proyectos al desarrollar la plataforma. Los campos marcados **[Falta dato]** se completan entonces.
- **Hecho:** plantilla de ficha y caso (con «Familia»), ficha y caso de MOFIS, frase de la fiduciaria, y el criterio para CN Asesoría Contable (ficha «en desarrollo» hasta que salga).
- **No escrito aún:** textos por público (A, B, C), kit de marca y las fichas del resto del portafolio. Se retoman al cargar el contenido, con la plantilla de arriba.
- La cifra pública de tarifa por hora y los paquetes y precios de la tienda siguen abiertos (doc 06, sección 12).

## 6. Fichas del resto del portafolio [Propuesto, 15-dic]

A pedido de Cysero («completa todo lo pendiente»). Van todas las apps, sitios y sistemas con su nombre real, menos el nuevo sistema fiduciario, que no aparece hasta que salga. Los detalles finos (módulos, pantallas, arquitectura) los completa el agente de desarrollo desde cada proyecto al cargar el contenido. El estado es el de la ficha corporativa del 28-nov-2026 y se actualiza al cargar.

| Nombre | Familia | Una línea | Público | Estado | Qué se puede ver |
| --- | --- | --- | --- | --- | --- |
| MOFIS ERP (Mofis by Quisoft) | Fiduciarios y contables | Sección 2 | B, A | En producción desde mar-2026 | Recorrido; demo agendada |
| VaultDocs One | Fiduciarios y contables | Gestión documental para el sector fiduciario dominicano | B | En desarrollo | Recorrido cuando haya pantallas |
| Analizador Financiero Inteligente (AFI) | Fiduciarios y contables | Convierte estados financieros en PDF a Excel, con ratios y semáforos de alerta | B, A | Herramienta funcional | Recorrido |
| Sistema financiero eclesial | Fiduciarios y contables | Gestión financiera para una iglesia evangélica | B | En desarrollo | Ficha «en desarrollo» |
| Sitio de CN Asesoría Contable | Sitios para firmas | Sitio web de una firma contable, con sus servicios y contacto | B | Casi terminado | Enlace directo al salir |
| Viewi CRM | Comercio y pedidos | Ventas por WhatsApp, pedidos y entregas en un solo lugar, con panel, portal y app del mensajero | C, B | En desarrollo, fase 7 de 15 | Recorrido |
| IsShopy | Comercio y pedidos | Tienda en línea para RD y Latinoamérica, con catálogo y entrega local | C | En relanzamiento | Enlace directo al salir |
| Trakeo (Trakeo by Quisoft) | Comercio y pedidos | Seguimiento de pedidos en 8 estados, una instancia propia por negocio | C | Diseño terminado, en desarrollo | Ficha «en desarrollo» |
| Koontar | Finanzas personales | Finanzas personales para RD: presupuesto, metas, deudas, inversiones y el SAN dominicano | Personas | En vivo | Enlace directo |
| Sistema de Finanzas Personales | Finanzas personales | Producto con licencia y serial único por cliente | Personas | Por confirmar su relación con Koontar al cargar | Ficha |
| Biblioteca de finanzas avanzadas | Finanzas personales y corporativas | 20 módulos de análisis financiero empaquetados para uso con IA | B, A | Funcional | Ficha |
| Plataforma de gestión educativa | Educación | Gestión escolar según la normativa del MINERD | B | En desarrollo | Ficha «en desarrollo» |
| Simulador IASCA | Educación | Examen de práctica para auxiliares de cabina: 235 preguntas, 8 modos, 2 temas | Personas | Funcional | Enlace directo |
| Rumbo Pro | Educación | Pensum y rutas de estudio de ingeniería en la web | Personas | En diseño | Ficha «en diseño» |
| Life MS | Vida y productividad | Sistema de gestión integral de la vida personal | Personas | Investigación terminada, MVP pendiente | Ficha «en diseño» |
| Organizador de tareas | Vida y productividad | Organizador de tareas personal | Personas | Por confirmar al cargar | Ficha |

**Reglas de la sección de portafolio:**
- Orden: primero lo que está en producción o en vivo, luego en desarrollo, luego en diseño. Dentro de cada grupo, por familia.
- Cada ficha muestra su estado con una etiqueta visible: «En producción», «En vivo», «En desarrollo» o «En diseño». Nada en desarrollo se presenta como disponible.
- Lo que no es de la empresa (Facilito RD y el e-commerce de gadgets) no va como ficha. Viewi puede mencionar que nació para un negocio de mensajería real.

## 7. Textos por público [Propuesto, 15-dic]

Voz del doc 03: clara, con hechos, tuteo profesional. Sin «innovador», «disruptivo», «soluciones integrales» ni «siguiente nivel».

### Inicio

- **Titular:** Lo que construimos funciona y se queda funcionando.
- **Bajada:** Software a la medida para empresas dominicanas. Entendemos tu proceso antes de escribir código, y cada sistema deja constancia de lo que pasa.
- **Prueba:** Una de las fiduciarias más grandes del país usa MOFIS activamente. Sus conciliaciones pasaron de horas a minutos.
- **Llamados:** «Pide un diagnóstico» y «Mira los sistemas».

### A. Medianas y grandes empresas

- **Titular:** Sistemas para operaciones donde un error cuesta dinero.
- **Bajada:** Si tu operación corre en un sistema viejo, en Excel o en un parche para la factura electrónica, lo ordenamos por etapas sin apagar lo que funciona.
- **Tres puntos:**
  1. Diagnóstico pagado con alcance, arquitectura y precio cerrado de la primera fase.
  2. Accesos por rol y registro de quién hizo qué y cuándo, listos para auditoría.
  3. Facturación electrónica (e-CF) integrada con un proveedor certificado por la DGII.
- **Prueba:** MOFIS, en producción desde marzo de 2026.
- **Llamado:** «Agenda un diagnóstico».

### B. Firmas de servicios (contables, fiduciarias, iglesias y organizaciones)

- **Titular:** Tu proceso, hecho sistema, sin perder tu forma de trabajar.
- **Bajada:** Trabajamos con firmas que manejan dinero y documentos de terceros. Empezamos por un módulo chico y crecemos contigo.
- **Tres puntos:**
  1. Conciliaciones, cartas, estados de cuenta y reportes que hoy haces a mano, hechos por el sistema.
  2. IA que lee facturas y documentos, siempre con revisión de tu equipo.
  3. Tus datos son tuyos: respaldos, accesos con registro y entrega completa si decides irte.
- **Prueba:** MOFIS en una fiduciaria y el sitio de CN Asesoría Contable.
- **Llamado:** «Cuéntanos tu proceso».

### C. Pymes y emprendedores

- **Titular:** Empieza hoy, con precio y alcance claros.
- **Bajada:** Paquetes cerrados para vender por WhatsApp, llevar tu negocio en orden y estar listo para la factura electrónica. Sabes qué recibes, cuánto cuesta y cuándo te lo entregamos.
- **Tres puntos:**
  1. Precio fijo publicado, sin sorpresas.
  2. Entrega en 5 a 15 días hábiles, según el paquete.
  3. Cuando tu negocio crezca, el sistema crece contigo.
- **Prueba:** Koontar en vivo y los sistemas de comercio de Quisoft (Viewi, Trakeo).
- **Llamado:** «Ver paquetes».

## 8. Kit de marca [Propuesto, 15-dic]

El kit es una página del sitio (sección «Empresa») y una carpeta descargable para prensa y aliados. Reúne lo ya aprobado; no crea piezas nuevas.

### Qué contiene

| Pieza | Estado | Archivo de origen |
| --- | --- | --- |
| Isotipo 3D, tema claro y oscuro | Listo (14-dic) | IDENTIDAD_VISUAL.zip: ISOTIPO_v2_TEMA_CLARO / _OSCURO |
| Isotipo plano, claro, oscuro y una tinta | Listo (14-dic) | ISOTIPO_PLANO_TEMA_CLARO_v2 / _OSCURO, «Una tinta» |
| Versión micro (favicon e íconos) | Lista | «Micro» |
| Isologo, tema claro y oscuro | Listo (14-dic) | ISOLOGO_TEMA_CLARO_v2 / _OSCURO |
| Logotipo «ONE» | Listo | ONE_TEMA_CLARO / _OSCURO |
| Colores | Aprobados (doc 03) | Ver abajo |
| Tipografía | Aprobada: Plus Jakarta Sans e IBM Plex Mono | Google Fonts |
| Voz, palabras prohibidas y mensajes por público | Aprobados (doc 03) y sección 7 de este doc | — |
| Plantillas: propuesta, factura, presentación, firma de correo y portadas de redes | Por hacer en fase 4, con las piezas de arriba | — |

Las piezas están en PNG o JPEG generadas por IA. Antes del lanzamiento hace falta pasarlas a vector (SVG) para que se vean nítidas a cualquier tamaño; eso entra en la fase 4.

### Colores: una sola tabla (resuelve la inconsistencia del 14-dic)

| Uso | Color |
| --- | --- |
| Fondo oscuro y texto principal | Azul noche #0B1220 |
| Fondos claros | Blanco #FFFFFF y gris #F4F5F7 |
| Acento de interfaz (botones, enlaces) | Azul bandera #0A2A6B |
| La Q del logo en fondo claro | Azul #143FA3 (aprobado 14-dic para el isotipo) |
| Franja azul del lazo en fondo oscuro | #3B6FD4 |
| Detalle | Rojo #CE1126, menos del 5 % de cada pieza |

La tinta #0B1F3A de la ficha corporativa de noviembre queda reemplazada por #0B1220.

### Reglas de uso

- Espacio libre alrededor del logo igual al alto de la cola de la Q.
- El 3D solo en portadas y presentaciones; en documentos, facturas e interfaz va el plano.
- Nunca sobre fotos cargadas, nunca estirado, nunca con sombras añadidas.
- Productos «X by Quisoft»: acento propio y el sello «by Quisoft One» siempre igual y en el mismo lugar.

## 9. Cierre de la fase 2 [Acordado 15-dic, 5:43 PM]

Cysero dio por buenas las secciones 6 a 8 y la sección 13 del doc 06, y pidió seguir con las fases siguientes. La fase 2 queda cerrada. Sigue la fase 3: diseño de la plataforma (pantallas, recorridos y arquitectura con sus razones).
