const express = require('express');
const axios = require('axios');
const app = express();
const port = 3001;

const GESTAO_URL = 'http://localhost:3000';

app.use(express.json());

app.get('/validar/:codCli/:codPlano', async (req, res) => {
    const { codCli, codPlano } = req.params;

    if (!codCli || !codPlano) {
        return res.status(400).json({ status: 'INVALIDO', motivo: 'Códigos de cliente ou plano ausentes.' });
    }

    try {
        // --- Comunicação Síncrona: Chamada REST (HTTP GET) pro Serviço Principal ---
        // O Serviço Validador DELEGA a checagem de validade pro Serviço Gestão
        
        const response = await axios.get(`${GESTAO_URL}/checarvalidade/${codCli}/${codPlano}`);
        const assinatura = response.data;

        // O Validador retorna a resposta de forma simples ao Provedor
        res.json({
            codCli: assinatura.codCli,
            codPlano: assinatura.codPlano,
            status: assinatura.status, // ATIVO ou CANCELADO
            motivo: assinatura.status === 'ATIVO' ? 'Assinatura válida.' : 'Fidelidade expirada.'
        });

    } catch (error) {
        // Trata a falha de comunicação ou a ausência da assinatura
        const status = error.response ? error.response.status : 500;
        res.status(status).json({ status: 'ERRO', motivo: `Falha ao consultar Serviço Principal: ${error.message}` });
    }
});

app.listen(port, () => {
    console.log(`Serviço Validador (Síncrono) rodando em http://localhost:${port}`);
});