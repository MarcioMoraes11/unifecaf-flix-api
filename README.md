# UniFECAF Flix – API de Filmes

API REST em Node.js (Express + Prisma + MySQL), organizada no padrão MVC.

## Endpoints

| Método | URL | Descrição |
|---|---|---|
| GET | `/v1/controle-filmes/filme` | Lista todos os filmes |
| GET | `/v1/controle-filmes/filme/:id` | Busca um filme pelo ID |
| GET | `/v1/controle-filmes/filtro/filme?nome=xxx` | Filtra por nome, parte do nome ou sinopse |

Status possíveis: 200 (sucesso), 400 (entrada inválida), 404 (não encontrado), 500 (erro no servidor).

## Como rodar

1. No MySQL Workbench, abra e execute `database/script.sql`.
2. Copie `.env.example` para `.env` e coloque a senha do root do MySQL.
3. No terminal, dentro desta pasta:

```bash
npm install
npx prisma generate
npm start
```

4. A API sobe em `http://localhost:8080`. Os testes estão em `postman/UniFECAF-Flix.postman_collection.json` (importe no Postman).

## Estrutura

```
app.js                          servidor Express, middlewares e rotas
src/routes/filme.routes.js      endpoints
src/controller/filme.controller.js  validação e status HTTP (Controller)
src/model/DAO/filme.dao.js      acesso ao banco via Prisma (Model)
src/modulo/config.js            mensagens padronizadas (formato da View JSON)
prisma/schema.prisma            mapeamento da tabela tbl_filme
database/script.sql             criação do banco e carga dos filmes
postman/                        coleção de testes
```
