# Quisoft One: plataforma

Sitio público (con tienda y cuenta en etapas siguientes), panel de administración y API.
Diseño y razones: `docs/06`, `docs/07` y `docs/08` del proyecto.

## Piezas

| Carpeta | Qué es | Puerto local |
| --- | --- | --- |
| `apps/sitio` | Sitio público en Next.js. Toda página sale de la API por su dirección y se arma con bloques | 3000 |
| `apps/panel` | Panel de administración en Next.js, aparte del sitio | 3001 |
| `packages/ui` | Sistema de diseño compartido: colores de marca, tipografía, componentes y bloques | — |
| `api` | API en ASP.NET Core 10, monolito modular. Un proyecto y un esquema de PostgreSQL por módulo | 5080 |
| `contenido/semilla` | Contenido inicial para desarrollo y pruebas (textos del doc 07) | — |
| `infra` | Notas de despliegue en Azure y Cloudflare | — |

## Arrancar en tu máquina

Necesitas Node 22, pnpm 10, .NET SDK 10 y Docker.

```bash
docker compose up -d                          # PostgreSQL local
cd api && dotnet run --project src/QuisoftOne.Api --launch-profile api   # API: migra y carga la semilla sola
# en otra terminal, desde la raíz:
pnpm install
cp .env.example apps/sitio/.env.local         # ajusta los secretos
cp .env.example apps/panel/.env.local
pnpm dev                                      # sitio en :3000 y panel en :3001
```

Para trabajar el diseño sin la API: `USAR_SEMILLA=1 pnpm --filter @quisoft/sitio dev`.

## Cómo se publica un cambio

1. El panel guarda el borrador (`PUT /api/contenido/paginas/{slug}/borrador`).
2. Al publicar (`POST .../publicar`), la API copia el borrador a lo publicado y, **en la misma transacción**, deja un aviso en la tabla de salida del módulo.
3. Un servicio en segundo plano de la API lee la tabla de salida y llama a `/api/revalidar` del sitio con la etiqueta de la página.
4. El sitio marca esa página como vencida; la siguiente visita ya la ve nueva. Medido en local: menos de 1 segundo.

Las páginas no se generan al construir el sitio: se generan en la primera visita y quedan guardadas hasta el próximo aviso. Por eso el build del sitio no necesita la API.

## Reglas que el código ya hace cumplir

- **Cada módulo es dueño de su esquema** (`contenido`, luego `identidad`, `auditoria`…), con su propia tabla de migraciones.
- **Fecha y autor en todo registro, y nada se borra de verdad**: lo hace `InterceptorRegistro` al guardar; los borrados quedan marcados y ocultos.
- **Avisos que no se pierden**: tabla de salida por módulo, con reintentos y `SKIP LOCKED` para varias instancias.
- **Cambios protegidos**: hasta que llegue Identidad (etapa 2), todo cambio en la API exige la clave interna del panel.

## Pruebas

```bash
cd api && dotnet test        # integración contra PostgreSQL real en contenedor
pnpm typecheck && pnpm build
pnpm peso                    # con el sitio corriendo: presupuesto de peso de Inicio (doc 08 §4.3)
```

GitHub Actions (`.github/workflows/ci.yml`) corre todo esto en cada cambio, revisa que las migraciones estén al día y construye las tres imágenes.

## Estado por etapa (doc 08 §7)

**Etapa 1, cimientos: base técnica hecha.** El aspecto visual del prototipo fue rechazado por Cysero (16-dic): Inicio se rehace según `docs/09-direccion-visual-y-produccion.md`. Falta abrir la cuenta de Azure y conectar el despliegue (ver `infra/README.md`).

Para trabajar con el agente de desarrollo: `.claude/CLAUDE.md` y los agentes de `.claude/agents/` (director-de-arte, constructor-de-pantallas, revisor-visual).

Quedan para la etapa 2: Identidad (cuenta, organizaciones, roles, dos pasos), Auditoría y seguridad por fila en PostgreSQL.
