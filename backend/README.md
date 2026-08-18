# Financy — Back-end

API GraphQL para o gerenciamento de finanças pessoais do Financy.

## Tecnologias

- **TypeScript**
- **GraphQL** — Apollo Server 5 + Express 5
- **TypeGraphQL** (schema code-first com decorators)
- **Prisma 6** + **SQLite**
- **JWT** (`jsonwebtoken`) + **bcryptjs** para autenticação
- **CORS** habilitado

## Como executar

```bash
# 1. Instale as dependências
npm install

# 2. Configure as variáveis de ambiente
# (copie o exemplo e ajuste o JWT_SECRET)
cp .env.example .env

# 3. Crie o banco de dados (SQLite) e gere o client do Prisma
npx prisma migrate dev

# 4. (Opcional) Popule o banco com dados de demonstração
npm run seed

# 5. Suba o servidor em modo de desenvolvimento
npm run dev
```

A API fica disponível em **http://localhost:4000/graphql** (o Apollo Sandbox abre nessa URL no navegador).

> O seed cria o usuário de demonstração `financy@demo.com` (senha `12345678`) com 8 categorias e 27 transações.

### Variáveis de ambiente (`.env`)

| Variável | Descrição | Exemplo |
| --- | --- | --- |
| `DATABASE_URL` | Caminho do banco SQLite (relativo à pasta `prisma/`) | `file:./dev.db` |
| `JWT_SECRET` | Segredo usado para assinar os tokens JWT | uma string longa e aleatória |
| `PORT` | Porta HTTP da API | `4000` |

### Build de produção

```bash
npm run build
npm start
```

## Funcionalidades

- Cadastro e login de usuários (JWT com validade de 7 dias)
- Cada usuário enxerga e gerencia **apenas** as próprias transações e categorias
- CRUD de transações com paginação (10 por página) e filtros por descrição, tipo, categoria e período (mês/ano)
- CRUD de categorias com ícone (16 opções Lucide) e cor (7 opções)
- Query `dashboard` com saldo total, receitas/despesas do mês, últimas 5 transações e resumo por categoria
- Atualização do nome do perfil (`updateProfile`)

## API GraphQL

| Operação | Tipo | Auth | Descrição |
| --- | --- | --- | --- |
| `register(input)` | Mutation | — | Cria conta e retorna `{ token, user }` |
| `login(input)` | Mutation | — | Autentica e retorna `{ token, user }` |
| `me` | Query | ✅ | Usuário autenticado |
| `updateProfile(input)` | Mutation | ✅ | Atualiza o nome |
| `categories` | Query | ✅ | Lista categorias (com `transactionCount`) |
| `createCategory` / `updateCategory` / `deleteCategory` | Mutation | ✅ | CRUD de categorias |
| `transactions(page, perPage, search, type, categoryId, month, year)` | Query | ✅ | Lista paginada com filtros |
| `createTransaction` / `updateTransaction` / `deleteTransaction` | Mutation | ✅ | CRUD de transações |
| `dashboard` | Query | ✅ | Agregados do dashboard |

Envie o token no header: `Authorization: Bearer <token>`.

## Decisões técnicas

- **Valores em centavos** (`amountInCents: Int`) para evitar erros de ponto flutuante;
- **Enums no GraphQL, strings no banco**: o SQLite não suporta enums nativos no Prisma, então `TransactionType` e `CategoryColor` são validados na camada GraphQL;
- **Excluir uma categoria exclui as suas transações** (cascade) — o front-end avisa antes de confirmar;
- Registros de outro usuário retornam `NOT_FOUND` (não vazam existência);
- Erros padronizados com `extensions.code`: `UNAUTHENTICATED`, `NOT_FOUND` e `BAD_USER_INPUT`.
