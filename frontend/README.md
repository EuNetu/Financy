# Financy — Front-end

Aplicação React do Financy, construída a partir do layout do Figma.

## Tecnologias

- **React 19** + **TypeScript** + **Vite** (sem framework)
- **GraphQL** — Apollo Client 4
- **TailwindCSS v4** (tema com os tokens do style guide do Figma)
- Componentes construídos sobre **Radix UI** (estilo shadcn)
- **React Hook Form** + **Zod** para formulários
- **react-router-dom 7**, **lucide-react** (ícones do design) e **sonner** (toasts)

## Como executar

> Requer o [back-end](../backend/README.md) rodando em `http://localhost:4000`.

```bash
# 1. Instale as dependências
npm install

# 2. Configure as variáveis de ambiente
cp .env.example .env

# 3. Suba o app em modo de desenvolvimento
npm run dev
```

O app fica disponível em **http://localhost:5173**.

### Variáveis de ambiente (`.env`)

| Variável | Descrição | Exemplo |
| --- | --- | --- |
| `VITE_BACKEND_URL` | URL do endpoint GraphQL da API | `http://localhost:4000/graphql` |

### Build de produção

```bash
npm run build
npm run preview
```

## Páginas

| Rota | Tela |
| --- | --- |
| `/` | **Login** (deslogado) ou **Dashboard** (logado) |
| `/signup` | Criação de conta |
| `/transactions` | Lista de transações com busca, filtros (tipo, categoria, período) e paginação |
| `/categories` | Grid de categorias com estatísticas |
| `/profile` | Perfil do usuário (editar nome, sair da conta) |

Modais (Dialog): **Nova/Editar transação** e **Nova/Editar categoria**, além da confirmação de exclusão.

## Estrutura

```
src/
├── assets/            # logo exportado do Figma
├── components/
│   ├── ui/            # primitivos do style guide (button, input, dialog, tag...)
│   └── domain/        # componentes do domínio (header, dialogs, pickers...)
├── graphql/           # queries, mutations e tipos das operações
├── hooks/             # use-debounce
├── layouts/           # AppLayout (header + conteúdo)
├── lib/               # apollo client, auth context, formatação, tokens de categoria
├── pages/             # login, signup, dashboard, transactions, categories, profile
└── routes/            # router + guards (rota raiz condicional, rotas protegidas)
```

## Decisões técnicas

- A rota `/` renderiza condicionalmente Login ou Dashboard, conforme exigido no desafio;
- Token JWT no `localStorage`, injetado pelo `SetContextLink` do Apollo;
- Valores monetários trafegam em **centavos** e são formatados com `Intl.NumberFormat` (pt-BR); a máscara do campo Valor é própria (sem lib);
- Datas são formatadas por manipulação de string para evitar o clássico bug de fuso horário (UTC-3) do `new Date("yyyy-MM-dd")`;
- Mutations usam `refetchQueries: "active"` — os agregados (dashboard, contadores) são recalculados no servidor;
- Exclusões pedem confirmação em um dialog (a de categoria avisa que as transações vão junto).
