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
