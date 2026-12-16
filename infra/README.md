# Despliegue

Plan del doc 08 §4.1: Cloudflare al frente; sitio, panel y API en Azure Container Apps; PostgreSQL Flexible Server.
**La cuenta de Azure aún no está abierta.** El reloj de los 12 meses gratis corre desde el registro (doc 06).

## Al abrir la cuenta

1. Crear dos grupos de recursos: `quisoft-pruebas` y `quisoft-produccion` (este de EE. UU.).
2. En cada uno: Azure Container Registry, un entorno de Container Apps, PostgreSQL Flexible Server (B1ms en pruebas) y Application Insights.
3. Tres Container Apps por ambiente: `sitio` (3000), `panel` (3001) y `api` (8080). Pruebas escala a cero.
4. Variables por ambiente (nunca en el repositorio):

| App | Variable | Para qué |
| --- | --- | --- |
| api | `ConnectionStrings__Principal` | Cadena de PostgreSQL |
| api | `Sitio__Url`, `Sitio__SecretoRevalidar` | Avisar al sitio al publicar |
| api | `Panel__ClaveInterna` | Temporal hasta la etapa 2 |
| sitio | `API_URL`, `REVALIDAR_SECRETO`, `SITIO_URL`, `AMBIENTE` | Leer contenido y recibir avisos |
| panel | `API_URL`, `PANEL_CLAVE_INTERNA` | Leer y publicar |

5. Migraciones en producción: se aplican en el despliegue, antes de cambiar de versión (`dotnet ef migrations bundle`), no al arrancar la API.
6. Cloudflare: DNS del dominio, proxy activado para el sitio; el panel en su propio subdominio.
7. Agregar a GitHub Actions el paso de publicar imágenes y desplegar: pruebas automático, producción con aprobación.

Con varias réplicas del sitio, la regeneración por etiqueta necesita una caché compartida (ver «Distributed Tag Coordination» en la documentación de Next.js). Con una réplica no hace falta.
