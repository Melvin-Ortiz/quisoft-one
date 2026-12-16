# Quisoft One — Ficha corporativa y portafolio

Nov 28, 2026 · @Melvin Ortiz

## Resumen

Quisoft One es la empresa de software y soluciones tecnológicas personalizadas de Melvin Ortiz (Cysero), con base en República Dominicana. Su enfoque es que los sistemas se adapten al negocio del cliente, con la mayor calidad posible.

- **Fundador y dueño:** Melvin Ortiz (Cysero).
- **Lema formal:** «Soluciones a la medida de tu negocio.»
- **Firma de marca:** «Siempre One».
- **Patrón de marca de productos:** «X by Quisoft» (Mofis by Quisoft, Trakeo by Quisoft).
- **Producto insignia citado en las fuentes:** Koontar (finanzas personales).
- **Cliente principal documentado:** Fiducorp, S.A., a través de MOFIS ERP.
- **Mercado:** República Dominicana primero, con ambición de ser referente en la región.

## Origen del nombre y lema

El nombre une tres ideas: **Qui** = Quisqueya (su país), **Soft** = Software y **One** = los mejores y número uno de la región. Quisqueya es el nombre taíno de la isla.

- **Lema formal:** «Soluciones a la medida de tu negocio.» Va en la web, propuestas, contratos y documentos.
- **Firma de cierre:** «Siempre One». Va en el logo, pies de página, despedidas y redes. En documentos formales conviene escribirla sin signos de exclamación; la exclamación queda para redes y comunicación cercana.
- **Enfoque que lo origina:** software y soluciones tecnológicas personalizadas, donde el sistema se adapta al cliente, con excelencia de calidad.
- **Estructura de marca en Koontar:** Quisoft One (empresa), Koontar (producto) y D-Series (línea). El lema de Koontar es «Cada decisión cuenta» y es independiente del lema de la empresa.

## Identidad visual y logo

El logo vigente es una versión 3D en PNG (3072×2048) y SVG, con fondo azul profundo, resplandor detrás de la Q y reflejo tenue en el suelo.

- **Emblema:** una Q de aro grueso con el mapa de la isla dentro, con resplandor cian.
- **Cinta:** nace integrada en el aro de la Q, con los colores de la bandera dominicana (azul, blanco y rojo), cruza por delante y sale abajo a la derecha como la cola de la Q.
- **Nombre:** «QUISOFT ONE» con el mismo peso visual que el emblema. QUI va en plateado y SOFT en azul.
- **La N:** lleva un 1 azul integrado en la primera pata, del mismo azul de SOFT. No sobresale de la letra ni rompe su silueta.
- **Eslogan:** más pequeño, en gris azulado, con dos líneas finas a los lados.
- **Tipografía de apoyo:** Plus Jakarta Sans, la misma de Koontar.

Versiones planas ya generadas en una fase anterior: fondo oscuro, fondo claro, monocromática (tinta #0B1F3A) e isotipo simple (Q con cinta y sin mapa, para favicon e íconos de redes).

## Portafolio

Quisoft One mantiene al menos 15 productos y proyectos, seis de ellos con desarrollo activo o en producción.

| Proyecto | Qué es | Estado |
| --- | --- | --- |
| MOFIS ERP | ERP de escritorio C# WinForms para el sector fiduciario | En producción en Fiducorp |
| Koontar | Finanzas personales para RD, con modo Simple y Avanzado | En vivo en koontar.vercel.app |
| Viewi CRM | SaaS multi-tenant de comercio por WhatsApp y entregas | Fase 7 de 15 |
| IsShopy | E-commerce headless para RD y Latinoamérica | Relanzamiento; dominio en etapa final |
| Trakeo (by Quisoft) | Seguimiento de pedidos, una instancia por negocio | Diseño completo; falta desarrollo |
| Life MS | Sistema de gestión de vida | Investigación completa; MVP pendiente |
| Nuevo sistema fiduciario y empresarial | Plataforma multiplataforma para la región, distinta de MOFIS | Estudio de mercado y catálogo de 294 módulos |
| Sistema de Finanzas Personales | Producto con contratos de licencia en PDF con serial único | Relación con Koontar sin confirmar |
| VaultDocs One | Gestión documental para el sector fiduciario dominicano | Sin más detalle en las fuentes |
| Analizador Financiero Inteligente (AFI) | Herramienta HTML que convierte estados financieros PDF a Excel, con ratios y semáforos | Sin estado registrado |
| Plataforma de gestión educativa | Basada en la normativa del MINERD | Sin estado registrado |
| Simulador IASCA | Examen para auxiliares de cabina: 235 preguntas, 8 modos, 2 temas | Sin estado registrado |
| Biblioteca de finanzas avanzadas | 20 módulos empaquetados como skill | Sin estado registrado |
| Rumbo Pro | Plataforma web de pensum y rutas de estudio de ingeniería | En diseño |
| Sitio de CN Asesoría Contable | Sitio web para una firma de servicios profesionales | Casi terminado (nov 2026) |
| Sistema financiero eclesial | Gestión financiera para una iglesia evangélica | En desarrollo |

También figuran un organizador de tareas y la mejora del logo de IsShopy.

## Detalle de los productos principales

**Koontar**

- Finanzas personales para RD, diseñado para ser agnóstico de país. Dominio previsto: koontar.com, aún sin comprar.
- 19 módulos, entre ellos el SAN Dominicano; 9 módulos de UI implementados (Dashboard, Transacciones, Presupuesto, Metas, Cuentas, Deudas, Inversiones, Configuración y SAN).
- Stack: Next.js, Supabase, Vercel, Tailwind, Dinero.js y Vitest. RLS auditada en 42 tablas y cumplimiento de la Ley 172-13.
- Logo en azul marino y teal con Plus Jakarta Sans.
- Siguiente hito: pruebas con 3 a 5 usuarios reales; el correo con Resend espera la compra del dominio.

**MOFIS ERP (Mofis by Quisoft)**

- C# Windows Forms con SQL Server, arquitectura MVP estricta (Form → Presenter → Service → Repository) y ADO.NET clásico.
- Preparado para 15 usuarios simultáneos con auditoría de concurrencia.
- Módulos trabajados: anticipos, cartas de retención y de solicitudes, seguimiento de proformas, estado de cuenta de inquilinos, facturas y NCF, conciliación bancaria y cargue masivo SIFI.
- En planificación: submodulos de impuestos DGII (606, 607, 609, IR-3, IR-17, ITBIS, TSS, INFOTEP, IR-2) y una agenda dinámica.

**Viewi CRM**

- Tres apps: Dashboard, Portal y Mensajero (PWA). Nació para Facilito RD y se proyecta como producto white-label.
- Turborepo, Next.js 15, Supabase, Drizzle; 18 tablas, RLS, event sourcing en pedidos. Identidad «The Vertex».
- Repo: github.com/Melvin-Ortiz/viewi-crm. El proyecto de Supabase se llama «Quisoft ONE».

**IsShopy**

- Next.js 15 con WooCommerce y WPGraphQL en Hostinger, desplegado en Vercel. Nunca se lanzó públicamente; el relanzamiento es deliberado.
- Catálogo inicial de productos con costo puesto menor de RD$1,000 y reventa entre RD$1,500 y RD$3,500.

**Trakeo (by Quisoft)**

- Gestión de pedidos para otros emprendedores, una instancia independiente por negocio, sin multitenant. IsShopy es el candidato a piloto.
- Diseño: .NET 10 en monolito modular, PostgreSQL 18, SPA en React, flujo fijo de 8 estados y motivo visual de «riel de ruta».
- Advertencia registrada: el nombre se parece a «Trakop»; conviene registro en ONAPI y revisión legal antes de vender fuera de RD.

**Life MS**

- Categoría de software propuesta como sistema operativo integral de la vida humana, de enfoque eudaímónico.
- Arquitectura: 8 capas, 9 módulos, modelo de IA de 3 capas con 4 zonas de privacidad, 20 principios de diseño, stack federado y local-first, suscripción con precios ajustados por PPP y hoja de ruta de unos 36 meses.
- Informe final: QUISOFT\_ONE\_INFORME\_DEFINITIVO.md. Faltan salud y longevidad, capital social, riesgos personales, legado, validación empírica y el MVP.

**Nuevo sistema fiduciario y empresarial**

- Producto completo (no MVP), de escritorio multiplataforma con nube y móvil, para el país y la región. Aspira a ser el estándar de la industria.
- Base: estudio de mercado global, LatAm y RD, y un catálogo de 294 módulos en 22 dominios que se reconoce incompleto.

## Negocios y ecosistema alrededor

- **Facilito RD:** negocio logístico paralelo que Melvin opera con un familiar. Tiene mensajería propia en moto en Santo Domingo Este y San Cristóbal, y agencias aliadas (Gintracom, Sacha Pack, Aurel Pack, Caribe Tour) para el interior. Es el origen de Viewi CRM y la ventaja logística de IsShopy.
- **E-commerce de gadgets:** venta de cámaras portátiles, lentes Bluetooth, GPS y bombillos con cámara por WhatsApp Business e Instagram, con scripts de respuesta y funciones para dos empleados.
- **Fiducorp:** cliente principal de MOFIS. Melvin trabaja en una fiduciaria dominicana donde MOFIS se usa a diario en cartas, solicitudes y conciliación. Esa fiduciaria no es cliente objetivo del nuevo sistema fiduciario.
- **Formación:** estudia Sistemas Computacionales en UTESA desde 2021.
- **Trabajos por encargo:** documentos y automatización ocasionales, y el sitio de CN Asesoría Contable.

**Fuentes:** memoria de proyectos y áreas del asistente, chats anteriores de Melvin y el texto de una conversación en otra sección que pegaste hoy.
