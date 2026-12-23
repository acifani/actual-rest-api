FROM ghcr.io/pnpm/pnpm:12 AS deps

RUN pnpm runtime set node 26 -g

WORKDIR /app
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --prod --frozen-lockfile

FROM node:26-slim

WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

CMD ["node", "index.ts"]
