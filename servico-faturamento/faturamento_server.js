const express = require('express');
const axios = require('axios');
const app = express();
const port = 3002; // Porta 3002
const GESTAO_URL = 'http://localhost:3000/gestao'; // Endereço do Serviço Principal

app.use(express.json());

// Endpoint: POST /notificar
// Simula o Banco/Sistema de Fila enviando a notificação de pagamento para processamento
app.post('/notificar', async (req, res) => {
    const { codAssinatura, valor } = req.body;

    // Objeto que representa a mensagem da fila/notificação
    const pagamento = {
        codAss: parseInt(codAssinatura),
        dataPagamento: new Date().toISOString().split('T')[0], // Data de hoje
        valorPago: parseFloat(valor)
    };

    console.log(`[Pagamentos] Simulação de consumo da fila assíncrona para Assinatura: ${codAssinatura}`);

    try {
        // --- Chamada Assíncrona: HTTP POST para o Endpoint interno do Serviço Principal ---
        // Simula o Microsserviço de Pagamentos registrando o pagamento no Serviço Gestão.
        await axios.post(`${GESTAO_URL}/processarpagamento`, pagamento);
        
        // Retorno 202 Accepted, indicando que o pedido foi aceito e despachado para processamento (Assíncrono)
        res.status(202).json({ status: 'ACEITO', mensagem: 'Notificação de pagamento enviada para processamento assíncrono.' });

    } catch (error) {
        console.error(`[Pagamentos] Falha no envio da notificação para o Serviço Principal: ${error.message}`);
        res.status(500).json({ status: 'ERRO', motivo: 'Falha no envio da notificação.' });
    }
});

app.listen(port, () => {
    console.log(`Serviço Pagamentos (Assíncrono) rodando em http://localhost:${port}`);
});