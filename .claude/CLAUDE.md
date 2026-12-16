# Quisoft One: plataforma

Sitio público, panel de administración y API de Quisoft One, empresa de software a la medida de República Dominicana. Dueño: Melvin Ortiz («Cysero»).

## Antes de tocar nada

- Lee `docs/09-direccion-visual-y-produccion.md` (barra de calidad, concepto, piezas, flujo) y `docs/08-diseno-plataforma.md` (pantallas P/C/A, arquitectura, etapas).
- Contexto de marca y contenido: `docs/03` (voz y reglas), `docs/07` (textos, kit de marca, colores), `docs/06` (definición y stack).
- Escribe siempre en español: código de dominio, comentarios, commits y mensajes. Tuteo profesional.
- Si dos documentos chocan, manda el más reciente: `.claude/CLAUDE.md` y docs 06–09 (15 y 16-dic) por encima de `docs/decisiones.md` (14-dic). `docs/historial/` es solo registro.
- Logo aprobado: `identidad/aprobada/` (isotipo 3D y plano, isologo, logotipo «ONE», micro y una tinta, en claro y oscuro). `identidad/historial/` son pruebas descartadas: no se usan.

## Reglas de Cysero

- **Calidad primero.** Ninguna pantalla se da por buena si no aguanta la comparación con Stripe, Linear, Vercel y Apple (doc 09 §2). El prototipo de la etapa 1 fue rechazado por verse pobre: no repetir.
- **Composición antes que código final:** arma la pantalla con marcadores, toma capturas en 390, 768 y 1440 px, y pide aprobación antes de integrar piezas (doc 09 §7.2).
- **El agente no genera ni redibuja el logo.** Las imágenes y videos los generan Nano Banana Pro y Veo 3.1 con los prompts del doc 09; el logo aprobado se adjunta siempre como referencia.
- **Todo es administrable desde el panel.** Nada de textos, menús ni imágenes fijos en el código del sitio: salen de la API.
- Decide, propone y avanza. Pocas preguntas. No pongas en duda los datos que da Cysero. Los detalles de cada sistema (MOFIS, Viewi, Koontar, Trakeo…) se sacan de sus proyectos, no se le preguntan.
- Palabras prohibidas: «innovador», «disruptivo», «soluciones integrales», «siguiente nivel».
- Las horas del doc 08 son referencia, no plazo.

## Estructura

| Carpeta | Qué es |
| --- | --- |
| `apps/sitio` | Next.js 16. Ruta comodín `[[...ruta]]` que pinta páginas por bloques desde la API, con regeneración por etiqueta |
| `apps/panel` | Next.js 16, panel aparte |
| `packages/ui` | Tokens de marca (`tokens.css`), componentes y bloques. Contrato de bloques en `src/bloques/tipos.ts` |
| `api` | ASP.NET Core 10, monolito modular. Un proyecto y un esquema de PostgreSQL por módulo. Hoy: Contenido |
| `contenido/semilla` | Contenido de desarrollo |
| `identidad/aprobada` | Logo aprobado (PNG generado por IA; pasarlo a vector se hace después y mantiene el 3D) |
| `identidad/plataforma` | Piezas de arte de la plataforma, con código y versión: `I01-v2-oscuro.png` |
| `docs/` | Definiciones aprobadas |

## Comandos

```bash
docker compose up -d                                              # PostgreSQL local
cd api && dotnet run --project src/QuisoftOne.Api --launch-profile api
pnpm install && pnpm dev                                          # sitio :3000, panel :3001
USAR_SEMILLA=1 pnpm --filter @quisoft/sitio dev                   # diseño sin API
cd api && dotnet test                                             # integración con PostgreSQL en contenedor
pnpm typecheck && pnpm build
pnpm peso                                                         # presupuesto de peso de Inicio (sitio corriendo)
```

Capturas para revisar: `google-chrome --headless=new --hide-scrollbars --window-size=390,2400 --screenshot=captura.png http://localhost:3000/` (y 768, 1440).

## Reglas técnicas

- Cada módulo es dueño de su esquema; ninguno lee tablas de otro.
- Toda entidad hereda de `Registro` (fecha, autor, borrado lógico). Avisos entre módulos por la tabla de salida.
- Cambios de modelo: `dotnet ef migrations add <Nombre> -p src/Modulos/<Modulo> -s src/Modulos/<Modulo> -o Datos/Migraciones`.
- Sitio público: sin librerías pesadas en el cliente. JavaScript inicial ≤ 150 KB gzip, LCP < 2.5 s en 4G lento. Movimiento con CSS (doc 09 §5).
- Imágenes en AVIF con WebP de respaldo, varios tamaños. Texto nunca dentro de imágenes.
- Accesibilidad WCAG 2.1 AA en claro y oscuro.
- Estado al 16-dic: etapa 1 técnica hecha (este código). El aspecto visual del prototipo fue rechazado: Inicio se rehace según el doc 09. Siguen el rediseño de Inicio y la etapa 2 (Identidad, Auditoría, panel).
- Pospuesto por Cysero: medir en celular con conexión lenta y las plantillas de marca (propuesta, factura, presentación, firma, redes). Cuenta de Azure: se abre al desplegar.
