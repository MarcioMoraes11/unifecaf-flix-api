/**************************************************************
 * Arquivo: app.js
 * Objetivo: ponto de entrada da API UniFECAF Flix. Configura o
 *           servidor Express, os middlewares e as rotas.
 * Autor: Márcio Albuquerque
 * Data: 13/12/2026
 * Versão: 1.0
 **************************************************************/

const express = require('express')
const cors = require('cors')

const filmeRoutes = require('./src/routes/filme.routes.js')
const config = require('./src/modulo/config.js')

const app = express()
const PORT = process.env.PORT || 8080

// Middlewares
app.use(cors())          // permite que outras origens (ex.: front-end) acessem a API
app.use(express.json())  // interpreta o corpo das requisições em JSON

// Rotas da API, versionadas com /v1
app.use('/v1/controle-filmes', filmeRoutes)

// Qualquer rota que não exista retorna 404 padronizado
app.use((request, response) => {
    response.status(404).json(config.ERROR_ROUTE_NOT_FOUND)
})

// Tratamento de erros inesperados: nunca deixa a API cair sem resposta
app.use((error, request, response, next) => {
    console.error(error)
    response.status(500).json(config.ERROR_INTERNAL_SERVER)
})

app.listen(PORT, () => {
    console.log(`API UniFECAF Flix rodando em http://localhost:${PORT}`)
})
