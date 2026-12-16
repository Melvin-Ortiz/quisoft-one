# Imagen del sitio público. Se construye desde la raíz del repositorio:
#   docker build -f apps/sitio/Dockerfile -t quisoft-sitio .
# La misma imagen sirve para pruebas y producción: todo lo que cambia va por variables de entorno.
FROM node:22-alpine AS base
RUN corepack enable
WORKDIR /repo

FROM base AS construir
COPY pnpm-lock.yaml pnpm-workspace.yaml package.json ./
COPY apps/sitio/package.json apps/sitio/
COPY packages/ui/package.json packages/ui/
RUN pnpm install --frozen-lockfile --filter @quisoft/sitio...
COPY packages/ui packages/ui
COPY contenido contenido
COPY apps/sitio apps/sitio
ENV NEXT_TELEMETRY_DISABLED=1
RUN pnpm --filter @quisoft/sitio build

FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000 HOSTNAME=0.0.0.0
COPY --from=construir --chown=node:node /repo/apps/sitio/.next/standalone ./
COPY --from=construir --chown=node:node /repo/apps/sitio/.next/static ./apps/sitio/.next/static
USER node
EXPOSE 3000
CMD ["node", "apps/sitio/server.js"]
