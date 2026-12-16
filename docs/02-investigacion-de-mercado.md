# Investigación de mercado: Quisoft One

Nov 28, 2026 · Fuentes leídas directamente salvo donde dice lo contrario

## Contexto de Quisoft One (leer primero)

Este documento se puede usar solo, sin el chat donde se hizo. Reúne lo que se encontró sobre el mercado de software a la medida en República Dominicana para decidir qué vender y a quién. La búsqueda del 28-nov-2026 fue superficial en varios puntos (listados tipo Clutch, sitios comerciales); para decisiones de mercado profundas conviene una búsqueda más extensa.

- **Qué es Quisoft One:** empresa de software a la medida de Melvin Ortiz («Cysero»), en República Dominicana. El nombre es Qui (Quisqueya) + Soft + One. Lema: «Soluciones a la medida de tu negocio.» Firma: «Siempre One». Los productos propios llevan la marca «X by Quisoft».
- **Posicionamiento:** primero es una empresa de servicios, con soluciones tecnológicas a la medida para todo tipo de clientes. Los sistemas ya construidos son productos terminados que sirven de respaldo, portafolio y experiencia.
- **Reglas de la empresa:** nada genérico. La IA es un servicio, pero la empresa no depende de ella. No hay stack fijo: la arquitectura se elige por proyecto. El público buscado es especializado, no el de «vibe coders». El sitio web oficial y los trámites legales (ONAPI, DGII, RNC) quedan fuera por ahora.
- **Servicios decididos:** (1) sistemas a medida para operaciones con reglas y dinero, con e-CF (factura electrónica de la DGII); (2) automatización de ventas y atención por WhatsApp; (3) IA dentro de procesos reales, con revisión humana; (4) modernización e integración de sistemas viejos.
- **Públicos decididos:** A medianas y grandes empresas; B firmas de servicios (contables, fiduciarias, iglesias y organizaciones); C pymes y emprendedores, incluidos los informales, con paquetes cerrados.
- **Portafolio que aparece en este documento:** MOFIS ERP (ERP en producción desde marzo 2026 en una empresa grande de RD, 11 meses de desarrollo, C#/.NET WinForms + SQL Server); CN Asesoría Contable (sitio web de una firma contable, casi terminado); Viewi CRM (CRM para comercio por WhatsApp, fase 7 de 15); Koontar (app de finanzas personales, en vivo); Facilito RD (negocio aledaño de logística de Melvin). Hay más proyectos sin detallar aquí.
- **Documento hermano:** [Quisoft One: servicios, paquetes, públicos y nichos](01-servicios-paquetes-publicos-nichos.md) define precios, paquetes y nichos usando esta investigación como base.

La marca, el equipo, la propiedad, el soporte, la seguridad, los estándares de ingeniería y la hoja de ruta están en [Quisoft One: marca, equipo, reglas y hoja de ruta](03-marca-equipo-reglas-hoja-de-ruta.md).

## Resumen ejecutivo

1. El mercado de pymes en RD es enorme y mayormente informal: unas 404,034 mipymes, 85.2 % sin RNC, 61.6 % del empleo (BCRD/MICM, ENMIPYMES 2022-2023).
2. El empleo formal de desarrollador en RD es pequeño: Computrabajo muestra 8 ofertas de «desarrollador de software» y 16 de «programador» el 28 nov 2026, con salarios visibles de RD$40,000/mes.
3. La demanda de empresas va hacia datos e IA: 85.5 % de 309 empresas pide personal con competencias en IA y datos (ANJE/IEET, nov 2026).
4. En Workana, lo que más se repite en español es WhatsApp (bots, API, CRM), tiendas y sitios WordPress, y apps con IA. Los presupuestos son bajos: casi todo entre US$100 y US$1,000.
5. Facturación electrónica: grandes y medianos solo pueden usar e-CF desde el 1 nov 2026, y los pequeños y micro desde el 15 nov 2026 (según terceros; no pude abrir la página de DGII). Hay 195 proveedores autorizados y un facturador gratuito de DGII.
6. El e-commerce se estima en US$5.2 mil millones (2024) y 82 % de los hogares que compran en línea usa WhatsApp (PCMI, citando a Kantar).
7. Precios locales publicados por agencias: landing RD$15,000–35,000, tienda en línea RD$60,000–400,000, sistema empresarial US$25,000–100,000+.
8. La competencia directa en RD es poca y está poco diferenciada: casi nadie publica casos con clientes con nombre. En SaaS contable y WhatsApp sí hay mucha oferta barata (US$10–99/mes).
9. Las oportunidades más respaldadas son: WhatsApp + ventas para pymes, sistemas a medida conectados a e-CF para empresas medianas, y paquetes de entrada para el segmento informal.

## 1. Vacantes

**Computrabajo RD (leído el 28 nov 2026, en el navegador):**

- [«Desarrollador de software»](https://do.computrabajo.com/trabajo-de-desarrollador-de-software): **8 ofertas**. Las visibles son de Transcapital Grupo Financiero (RD$40,000/mes), Larimar City (Higüey), Reclutadores operativos y AGILTECH. En la misma página también aparecen SPS Software (Santiago) y Laboratorios de la Rosa de León (técnico programador, RD$40,000/mes).
- [«Programador»](https://do.computrabajo.com/trabajo-de-programador): **16 ofertas**. Incluye Yoursoft Dominicana (Desarrollador Backend, remoto), además de técnicos de TI con salarios de RD$25,000 a 35,000. ATSG Corporation ofrece RD$137,695/mes por asesoría TI ligada a programas del gobierno.
- [Categoría Informática / Telecom](https://do.computrabajo.com/empleos-de-informatica-y-telecom): **53 ofertas**. La mayoría son de soporte, telecomunicaciones (8 de Viettel) y técnicos. Hay muy pocas de desarrollo.
- En los títulos y resúmenes visibles no aparece casi ninguna tecnología específica. No pude contar tecnologías con fiabilidad.

**Estudio ANJE + IEET** (309 empresas de 19 sectores; [Diario Libre, 16 nov 2026](https://www.diariolibre.com/economia/negocios/2026/11/16/empresas-requieren-personal-con-dominio-en-inteligencia-artificial/3722181)):

- 85.5 % de las empresas requiere personal con IA y manejo de datos, y 47.9 % ya usa IA.
- 51.5 % demanda perfiles tecnológicos, pero estos fueron solo 9 % de las contrataciones de 2025.
- Entre las empresas con demanda tecnológica, 38.4 % busca analistas de sistemas y datos, y 17.6 % busca desarrolladores.
- 87.1 % tuvo dificultades para cubrir al menos una vacante en 2025.
- Los salarios tecnológicos son 2.3 veces el promedio del resto del mercado.

**No verificado:** LinkedIn Jobs bloqueó la consulta (HTTP 429). No revisé Empleos.com.do ni InfoJobs. El artículo de [Zona de Empleos SD](https://www.zonadeempleossd.com/2025/07/profesiones-mas-solicitadas-en-linkedin.html) sobre LinkedIn no cita ninguna fuente, así que lo descarto.

**Lectura:** el mercado de empleo local confirma que hay pocas empresas con equipo propio de desarrollo. Eso favorece el modelo de servicio externo, más que competir por talento.

## 2. Freelancers

**Workana, categoría Programación y Tecnología en español** (2 páginas leídas el 28 nov 2026, 16 proyectos):

- **WhatsApp**: 4 de 16. Bot de pedidos para una hamburguesería (US$250–500), chatbots con la API oficial (US$100–250), conexión de WhatsApp Cloud API con Chatwoot (US$100–250).
- **Sitios y tiendas**: 4 de 16. Web informativa más tienda WooCommerce (US$100–250), sitio WordPress institucional (US$100–250), sitio en SiteGround (US$100–250), directorio web con IA y SEO (US$100–250).
- **Apps e IA**: app educativa con IA (más de US$45/h y otra de menos de US$50), app de tareas en Flutter o React Native (US$500–1,000), capacitación en IA para una empresa gastronómica, incluyendo pagos y bancos (US$500–1,000).
- **Sistemas**: full stack Angular + PHP/MySQL (más de US$45/h), app Android con SQL Server/.NET para consultar precios (US$100–250), Zoho One (menos de US$15/h).
- **Comisiones** de las plataformas ([Vivir de Freelance, may 2026](https://vivirdefreelance.com/es/02-fiverr-vs-upwork-vs-workana-comparativa/)): Fiverr 20 %, Upwork 0–15 %, Workana de 20 % bajando a 5 %.
- **Tarifas LatAm** de desarrollo web: junior US$10–25/h y senior US$30–60/h ([Vita Wallet, 2026](https://vitawallet.io/pagos-en-dolares/cuanto-pagan-a-freelancers-en-latam-guia-salarial/)). La fuente no cita de dónde salen los rangos.

**No verificado:** Upwork, Fiverr y Freelancer.com, porque necesitan sesión o bloquean la lectura automática. Tampoco pude filtrar Workana por clientes de RD.

**Lectura:** el freelance en español es una carrera de precios bajos. No conviene posicionar a Quisoft ahí.

## 3. Demanda de pymes y emprendedores (incluye informales)

- **Tamaño del mercado:** 404,034 mipymes. 85.2 % informales y 14.8 % con RNC. Por tamaño, 94.2 % micro, 4.5 % pequeñas y 1.3 % medianas. Por región, Norte 36.7 % y Gran Santo Domingo 33.2 %. Emplean a 3.05 millones de personas ([Diario Libre, 12 jun 2024](https://www.diariolibre.com/economia/negocios/2024/06/12/mas-del-85--de-las-mipymes-es-informal-en-rd/2752382), citando la ENMIPYMES del BCRD y el MICM).
- **Jóvenes:** 65 % de las mipymes lideradas por personas de 18 a 39 años es informal, y 32.7 % de las mipymes tiene un líder joven ([elDinero, 21 jul 2026](https://eldinero.com.do/373041/un-65-de-las-mipymes-lideradas-por-jovenes-en-rd-son-informales/), informe de ANJE).
- **Formales:** la DGII tenía 275,950 contribuyentes activos en 2024. Al 5 feb 2026 había 24,312 emisores de e-CF ([Diario Libre, feb 2026](https://www.diariolibre.com/economia/finanzas/2026/02/11/el-reto-del-desarrollo-de-las-mipymes/3434378), columna de CREES).
- **WhatsApp como canal de venta:** 82 % de los hogares que compran en línea usa WhatsApp (Kantar, sep 2024, citado por [PCMI, mar 2025](https://paymentscmi.com/insights/comercio-electronico-republica-dominicana-datos-clave/)).
- **E-commerce:** US$5.2 mil millones en 2024, con proyección de US$8.3 mil millones en 2027. 70 % de las compras se hace desde el móvil. 57 % del volumen va a tiendas extranjeras. Pagos: 66 % crédito y 21 % débito (PCMI).
- **Facturación electrónica:** grandes y medianos solo pueden usar e-CF desde el 1 nov 2026 (Aviso 17-26). Pequeños, micro y no clasificados desde el 15 nov 2026, tras la prórroga del Aviso 06-26. DGII reporta 195 proveedores autorizados y ofrece un facturador gratuito, que solo emite e-CF ([Colibrí, oct 2026](https://rnc.colibritools.com/blog/facturas-tipo-b-dejan-de-valer-grandes-medianos-noviembre-2026); [Pacioli, sep 2026](https://pacioli.com.do/facturacion-electronica-obligatoria-2026)). Ambos son sitios comerciales. Falta confirmarlo en dgii.gov.do.
- **Costos de WhatsApp:** cargos de Meta en RD de US$0.074 por mensaje de marketing y US$0.011 por mensaje de utilidad ([Intelia](https://www.inteliard.com/whatsapp-business-suite); [Revista Mercado, 18 nov 2026](https://revistamercado.do/technology/devices/negocios-que-venden-por-whatsapp-con-ia-bajan-sus-costos-como-funciona-y-cuanto-ahorra-una-mipyme/)).

**No verificado:** cuánto paga realmente el segmento informal. No encontré ninguna encuesta con ese dato. Lo que sí está publicado son precios de oferta (ver bloque 4).

## 4. Competencia

**Agencias y precios publicados en RD:**

| Proveedor | Precios publicados | Fuente |
| --- | --- | --- |
| Takum Studio | Landing RD$15–35k. Informativa RD$25–60k. Corporativa RD$60–150k. E-commerce RD$120–400k+. Mantenimiento RD$3–15k/mes | [takum.io, nov 2026](https://takum.io/cuanto-cuesta-una-pagina-web-rd/) |
| Webstore Dominicana | Básica RD$15–35k. Empresarial RD$35–85k. Tienda RD$60–200k+ | [webstore.do, nov 2026](https://webstore.do/cuanto-cuesta-una-pagina-web-en-republica-dominicana-en-2026/) |
| IPM TechOps | Landing desde US$249. Sitio empresarial desde US$499. Tienda US$900–1,500 | [ipmtechops.com, may 2026](https://ipmtechops.com/blog/desarrollo-web-republica-dominicana) |
| Hilos DevArt | MVP web US$8–25k. Sistema empresarial US$25–100k+. Mantenimiento US$150–500/mes | [hilosdevart.com, feb 2026](https://www.hilosdevart.com/blog/como-elegir-agencia-desarrollo-web-santo-domingo/) |

- **Clutch RD** ([developers](https://clutch.co/do/developers), [web](https://clutch.co/do/web-developers), actualizado el 27 nov 2026): las primeras posiciones son firmas extranjeras con oficina o listado en RD (Simform, Vention, AgileEngine, Designli), con tarifas de US$25–99/h y mínimos de US$10–50k. Las firmas locales que aparecen no tienen reseñas: ITC Soluciones Tecnológicas (desde 1998, 50–249 empleados), Xtudia, Center Quest, Full Stack Web, Grupo Interactivo y DomiHub. Ninguna empresa local muestra clientes con nombre.

**Competidores de MOFIS y del sitio de CN Asesoría Contable** (ERP y contabilidad con e-CF):

- Alegra: US$19–89/mes según programascontabilidad.com. Su propia página no se pudo leer.
- CSuite ERP: desde US$20/mes, con versión Lite gratis.
- Galileo: gratis hasta 10 e-CF, o US$60/mes.
- AretIA: RD$995–5,995.
- DiGitax: US$10/mes por empresa.
- Odoo, Citrus y Adm Cloud: US$150–500+/mes, más US$2,000+ de implementación.

Los precios de Galileo, AretIA y Odoo/Citrus/Adm Cloud vienen de la comparativa de [DiGitax](https://digitax.do/mejores-software-contabilidad-republica-dominicana-2026), que es un competidor y no es neutral.

**Competidores de Viewi** (comercio por WhatsApp):

- Simpli5CRM: desde RD$595/mes ([Khaostozen](https://khaostozen.com/crm/)).
- Intelia: US$397 el primer año ([inteliard.com](https://www.inteliard.com/whatsapp-business-suite)).
- Avify, con Altice.
- Regionales: Kommo US$20–45 por usuario al mes, Whaticket desde US$49, Wati US$59–299, Botmaker US$149–499 ([Chatsell, nov 2026](https://chatsell.net/mejores-crm-integracion-whatsapp-business-latam/)).

**Competidores de Koontar** (finanzas personales):

- Salo, app dominicana lanzada en jul 2026 con más de 4,000 descargas en 3 meses ([elDinero, 20 oct 2026](https://eldinero.com.do/385612/salo-app-dominicana-de-finanzas-personales-supera-las-4000-descargas/)).
- Wallet (BudgetBakers), que maneja RD$ y se conecta a bancos locales, además de apps globales ([El Caribe](https://www.elcaribe.com.do/gente/estilo/5-apps-para-ingresos-gastos-y-ahorros/)).

**Lectura:** en webs simples y SaaS contable el precio ya está bajo y hay mucha oferta. El espacio menos ocupado es el de sistemas a medida con casos reales verificables. MOFIS en producción en una empresa grande es justo el tipo de prueba que casi nadie en RD publica.

## 5. Datos oficiales y del sector

- **IED en TIC:** US$343 millones (2020), 383 (2021) y 423 (2022). La IED total fue de US$4,523 millones en 2024. Egresados STEM: 8,723 universitarios al año en 2021-2023. Fuente: BCRD, citado en el [Plan de Atracción IED TIC 2026-2036](https://micm.gob.do/wp-content/uploads/2026/03/Plan-de-Atraccion-IED-TIC-2026-2036-1.pdf) del MICM y el PNUD. Solo se pudo leer hasta la página 58, así que las metas del plan no están verificadas.
- **Conectividad** (INDOTEL, primer trimestre de 2025, citado en el mismo plan): 10.86 millones de líneas móviles, 10.17 millones de suscripciones de internet móvil y 1.32 millones de internet fijo. Según la UIT (2025), 46.1 % de los hogares tiene internet en casa.
- **Sector comunicaciones:** creció apenas 0.4 % en enero-septiembre de 2025, frente a 4.3 % un año antes (BCRD, vía [elDinero, dic 2025](https://eldinero.com.do/347785/comunicaciones-retrocedio-3-9-puntos-porcentuales-en-enero-septiembre-2025/)).
- **Exportación de servicios:** el total fue de US$11,273 millones en enero-septiembre de 2024, un 15 % más, e incluye turismo ([MICM, Desempeño Comercial 2024](https://micm.gob.do/wp-content/uploads/2025/03/Informe-Desempeno-Comercial-2024-2-1.pdf)). Para servicios modernos, el titular de [elDinero](https://eldinero.com.do/339282/exportaciones-de-servicios-modernos-alcanzaron-los-us2289-millones-en-2024/) habla de US$2,289 millones en 2024, pero no pude leer el cuerpo de la nota. Ese dato no está verificado.
- **No conseguido:** la nota de la ONE sobre uso del celular (el sitio bloqueó la lectura), datos de ProDominicana, el número de empresas TIC y cifras de Statista (la página no muestra los números sin cuenta).

## 3 oportunidades que los datos respaldan más

1. **Ventas y atención por WhatsApp para pymes, incluyendo las informales.** WhatsApp es el canal donde ya compra el 82 % de los hogares que compran en línea. Es lo que más se repite en Workana, y no exige RNC. La competencia local cobra entre RD$595 y US$400 al año, así que la diferencia de Quisoft tiene que estar en la integración con inventario, pagos y entregas (Viewi + Facilito), no en el bot solo.
2. **Sistemas a medida conectados a e-CF para empresas medianas y en crecimiento.** Hay obligación legal en vigor desde noviembre de 2026 y 195 proveedores, pero la mayoría vende SaaS genérico. Las empresas con procesos propios (fiducias, contabilidad, distribución) necesitan integración, y ahí MOFIS es el caso que lo demuestra. Las firmas extranjeras en Clutch cobran mínimos de US$10–50k, lo que deja espacio en el rango de US$5–25k.
3. **Paquetes de entrada para emprendedores** (web o tienda, catálogo, WhatsApp, facturación simple). Son 404k mipymes, 85 % informales y 94 % micro. El precio local de referencia va de RD$15,000 a 120,000. Esto sirve como puerta de entrada para luego llevar al cliente a algo más grande, no como negocio principal.

## Qué queda sin verificar

- LinkedIn Jobs (bloqueado), Empleos.com.do e InfoJobs. Tampoco hay un conteo fiable de tecnologías en las vacantes.
- Upwork, Fiverr y Freelancer.com, y el filtro de Workana por clientes de RD.
- Las fechas de e-CF directamente en dgii.gov.do (vienen de terceros), y los precios de Alegra en su propia página.
- La exportación de servicios modernos (US$2,289 millones, solo el titular), los datos de la ONE, ProDominicana y Statista, y las metas del Plan IED TIC.
- Cuánto paga el segmento informal: no hay encuesta pública, solo precios de oferta.
- Competidores en el resto del Caribe: no lo cubrí a fondo.
