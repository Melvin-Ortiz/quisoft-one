# Imagen del panel. Se construye desde la raíz del repositorio:
#   docker build -f apps/panel/Dockerfile -t quisoft-panel .
# La misma imagen sirve para pruebas y producción: todo lo que cambia va por variables de entorno.
FROM node:22-alpine AS base
RUN corepack enable
WORKDIR /repo

FROM base AS construir
COPY pnpm-lock.yaml pnpm-workspace.yaml package.json ./
COPY apps/panel/package.json apps/panel/
COPY packages/ui/package.json packages/ui/
RUN pnpm install --frozen-lockfile --filter @quisoft/panel...
COPY packages/ui packages/ui
COPY apps/panel apps/panel
ENV NEXT_TELEMETRY_DISABLED=1
RUN pnpm --filter @quisoft/panel build

FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3001 HOSTNAME=0.0.0.0
COPY --from=construir --chown=node:node /repo/apps/panel/.next/standalone ./
COPY --from=construir --chown=node:node /repo/apps/panel/.next/static ./apps/panel/.next/static
USER node
EXPOSE 3001
CMD ["node", "apps/panel/server.js"]
