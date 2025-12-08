// server.js (Conteúdo focado na injeção de dependências)

const express = require('express');

// --- 1. INFRAESTRUTURA/PERSISTÊNCIA ---
// O caminho abaixo deve estar correto a partir da raiz do projeto (gestao-assinaturas)
const AssinaturaRepositoryORM = require('./infra/repositories/orm/AssinaturaRepositoryORM'); 

// --- 2. APLICAÇÃO (Use Cases) ---
const ListarClientesPlanosUC = require('./application/usecases/ListarClientesPlanos');
const CriarAssinaturaUC = require('./application/usecases/CriarAssinatura');
const AtualizarPlanoUC = require('./application/usecases/AtualizarPlano');
const ListarAssinaturasUC = require('./application/usecases/ListarAssinaturas');
const ChecarValidadeUC = require('./application/usecases/ChecarValidade');
const ProcessarPagamentoUC = require('./application/usecases/ProcessarPagamento');

// --- 3. INTERFACE (Controller) ---
const GestaoController = require('./routes/GestaoController');


// A. Criação do Repositório (Injeta a versão ORM)
const assinaturaRepository = new AssinaturaRepositoryORM(); 

// B. Criação dos Casos de Uso (Injetando o Repositório)
const listarClientesPlanosUC = new ListarClientesPlanosUC(assinaturaRepository);
const criarAssinaturaUC = new CriarAssinaturaUC(assinaturaRepository);
const atualizarPlanoUC = new AtualizarPlanoUC(assinaturaRepository);
const listarAssinaturasUC = new ListarAssinaturasUC(assinaturaRepository);
const checarValidadeUC = new ChecarValidadeUC(assinaturaRepository);
const processarPagamentoUC = new ProcessarPagamentoUC(assinaturaRepository);

// C. Criação do Controller (Injetando Use Cases)
const gestaoController = new GestaoController(
    listarClientesPlanosUC,
    criarAssinaturaUC,
    atualizarPlanoUC,
    listarAssinaturasUC,
    checarValidadeUC,
    processarPagamentoUC
);
// Configuração do Express e exposição das rotas
const app = express();

app.use(express.json());

// Monta as rotas do controller na raiz, pois o Gateway já trata o prefixo /gestao.
// CORREÇÃO: Removido o '/gestao' daqui para evitar o "Cannot GET /clientes"
app.use('/', gestaoController.router); 

// Rota raiz breve para healthcheck
app.get('/', (req, res) => {
    res.json({ status: 'ok', service: 'gestao-assinaturas' });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor HTTP iniciado em http://localhost:${PORT}`);
});

// Tratamento básico de erros não capturados para evitar encerramento silencioso
process.on('unhandledRejection', (reason, promise) => {
    console.error('Unhandled Rejection:', reason);
});

process.on('uncaughtException', (err) => {
    console.error('Uncaught Exception:', err);
});