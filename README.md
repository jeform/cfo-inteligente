# CFO Inteligente

## Requisitos

- Node.js 24.x (versão indicada em `.nvmrc`)
- pnpm 10.34.9 (fixado em `package.json`)

Ative o pnpm pelo Corepack, incluído no Node.js:

```sh
corepack enable pnpm
```

## API

A API está em `apps/api` e usa NestJS.

Na raiz do monorepo:

```sh
pnpm install
pnpm dev:api
```

A API inicia em `http://localhost:3000`.

## Web

A aplicação web fica em `apps/web` e usa React, Vite e TypeScript.

Na raiz do monorepo:

```sh
pnpm dev:web
```

A interface inicia em `http://localhost:5173`.

## Worker

O processo de background fica em `apps/worker`. Ele é um esqueleto TypeScript ocioso;
uma fonte de jobs ainda precisa ser configurada.

Na raiz do monorepo:

```sh
pnpm dev:worker
```

Para compilar e executar:

```sh
pnpm build:worker
pnpm start:worker
```

## Tipos compartilhados

Os tipos compartilhados entre os aplicativos ficam em `packages/shared-types` e são
exportados pelo pacote `@cfo-inteligente/shared-types`.

## Validação compartilhada

O pacote `@cfo-inteligente/validation` fica em `packages/validation`. Ele está
inicializado sem biblioteca ou schemas, aguardando a definição dos contratos.

## Core financeiro

O pacote `@cfo-inteligente/financial-core` fica em `packages/financial-core`.
Ele está inicializado sem regras de negócio ou dependências financeiras.

Comandos adicionais:

```sh
pnpm build:api
pnpm test:api
pnpm --filter @cfo-inteligente/api test:e2e
```
