# DT Money

App de finanças pessoais feito com React Native (Expo) e API Node.js.

## Rodar o projeto

Instalar dependências:

```bash
npm run install:all
```

Backend (terminal 1):

```bash
cd backend
copy .env.example .env
npm run migration:run
npm run dev
```

App (terminal 2):

```bash
cd frontend
npx expo start
```

No Expo, use `a` para Android ou `w` para web.

## Links

- API: http://localhost:3001
- Swagger: http://localhost:3001/docs
- Android emulador: http://10.0.2.2:3001

## Pastas

- `frontend` — app mobile
- `backend` — API REST
- `database` — banco SQLite da API (`dt-money.sqlite`)

## Funcionalidades

- Login e cadastro
- CRUD de transações
- Filtro e paginação
- Resumo de entradas, saídas e total
- Metas com SQLite local (só no celular)
