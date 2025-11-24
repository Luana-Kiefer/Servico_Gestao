const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();
const PORT = 8080;

// Função para tratar erros e não derrubar o Gateway
const onErrorHandler = (err, req, res) => {
    console.error(`[ERRO NO GATEWAY] Falha ao conectar com o serviço: ${err.message}`);
    res.status(500).send('Erro: O microsserviço alvo parece estar offline ou com problemas.');
};

console.log("--- Iniciando API Gateway ---");

// Middleware de LOG para ver o que está chegando
app.use((req, res, next) => {
    console.log(`[GATEWAY] Recebi requisição: ${req.method} ${req.url}`);
    next();
});

// 1. Rota para GESTÃO (Porta 3000) - CORRIGIDO
// Remove o prefixo /gestao (ex: /gestao/clientes -> /clientes)
app.use('/gestao', createProxyMiddleware({
    target: 'http://localhost:3000',
    changeOrigin: true,
    pathRewrite: { // <--- CORREÇÃO AQUI: Remove o '/gestao'
        '^/gestao': '', 
    },
    onError: onErrorHandler 
}));

// 2. Rota para PLANOS ATIVOS (Porta 3001) - MANTIDO (CORRETO)
// Remove /planos e envia apenas a sub-rota (ex: /planos/validar -> /validar)
app.use('/planos', createProxyMiddleware({
    target: 'http://localhost:3001',
    changeOrigin: true,
    pathRewrite: {
        '^/planos': '', 
    },
    onError: onErrorHandler 
}));

// 3. Rota para FATURAMENTO (Porta 3002) - MANTIDO (CORRETO)
// Remove /faturamento e envia apenas a sub-rota
app.use('/faturamento', createProxyMiddleware({
    target: 'http://localhost:3002',
    changeOrigin: true,
    pathRewrite: {
        '^/faturamento': '', 
    },
    onError: onErrorHandler 
}));

// Rota raiz
app.get('/', (req, res) => {
    res.send('API Gateway está rodando corretamente!');
});

app.listen(PORT, () => {
    console.log(`API Gateway BLINDADO rodando na porta ${PORT}`);
});