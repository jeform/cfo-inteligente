# CFO Inteligente

## Requisitos

- Node.js 24.x (versão indicada em `.nvmrc`)
- pnpm 10.34.9 (fixado em `package.json`)
- Docker com Docker Compose (para o PostgreSQL local)

Ative o pnpm pelo Corepack, incluído no Node.js:

```sh
corepack enable pnpm
```

## Banco de dados

O PostgreSQL local roda via Docker Compose, definido em `docker-compose.yml`.

Copie o arquivo de exemplo de variáveis de ambiente e ajuste se necessário:

```sh
cp .env.example .env
```

Suba o banco e aguarde o healthcheck ficar saudável:

```sh
docker compose up -d postgres
docker compose ps
```

Para parar o banco sem apagar os dados:

```sh
docker compose down
```

Os dados persistem no volume `postgres-data`. Para apagar o volume e recomeçar do zero, use `docker compose down -v`.

A `DATABASE_URL` padrão de desenvolvimento é:

```text
postgresql://cfo:cfo_dev_password@localhost:5432/cfo_inteligente?schema=public
```

## Prisma e migrations

O schema fica em `apps/api/prisma/schema.prisma` e as migrations em
`apps/api/prisma/migrations/`. O modelo inicial é `FinancialEntry`
(tabela `financial_entries`): tipo entrada/saída, valor positivo, data,
categoria, classificação fixo/variável e descrição opcional. Saldo do mês
e teto de gastos variáveis são calculados a partir desses lançamentos.

Com o PostgreSQL no ar (`docker compose up -d postgres`), na raiz:

```sh
pnpm install
pnpm db:generate   # gera o Prisma Client
pnpm db:migrate    # aplica/cria migrations em desenvolvimento
pnpm db:studio     # inspeciona os dados no navegador (opcional)
```

Em ambiente já provisionado, use `pnpm db:deploy` para aplicar as
migrations existentes sem criar novas. Os scripts leem o `.env` da raiz;
a API valida `DATABASE_URL` e `PORT` na inicialização e falha com
mensagem clara se algo estiver ausente ou inválido.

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
