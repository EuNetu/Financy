# 💰 Financy

Aplicação FullStack de gerenciamento de finanças pessoais — gestão de transações e categorias por usuário.

Desafio da Pós-graduação FTR (Rocketseat).

## Estrutura do repositório

| Pasta | Descrição |
| --- | --- |
| [`backend/`](./backend) | API GraphQL — TypeScript, Apollo Server, TypeGraphQL, Prisma e SQLite |
| [`frontend/`](./frontend) | Aplicação React — Vite, TypeScript, Apollo Client e TailwindCSS |

## Funcionalidades

- Criação de conta e login (JWT)
- Cada usuário vê e gerencia apenas as suas transações e categorias
- CRUD completo de transações (criar, editar, deletar, listar com filtros e paginação)
- CRUD completo de categorias (criar, editar, deletar, listar)
- Dashboard com saldo total, receitas/despesas do mês, transações recentes e resumo por categoria

## Como executar

Cada subprojeto tem o seu próprio README com o passo a passo detalhado:

1. [Backend](./backend/README.md) — API em `http://localhost:4000/graphql`
2. [Frontend](./frontend/README.md) — app em `http://localhost:5173`

> Requisitos: Node.js 20+ e npm.
