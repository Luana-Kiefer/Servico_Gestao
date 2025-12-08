const express = require('express');
const router = express.Router();

class GestaoController {
    constructor(
        listarClientesPlanosUC, 
        criarAssinaturaUC,      
        atualizarPlanoUC,       
        listarAssinaturasUC,
        checarValidadeUC,
        processarPagamentoUC
    ) {
        this.listarClientesPlanosUC = listarClientesPlanosUC;
        this.criarAssinaturaUC = criarAssinaturaUC;
        this.atualizarPlanoUC = atualizarPlanoUC;
        this.listarAssinaturasUC = listarAssinaturasUC;
        this.checarValidadeUC = checarValidadeUC;
        this.processarPagamentoUC = processarPagamentoUC;
        this.router = router;

        this.setupRoutes();
    }

    setupRoutes() {
        // GET /clientes
        this.router.get('/clientes', async (req, res) => {
            try {
                const clientes = await this.listarClientesPlanosUC.listarClientes();
                res.json(clientes);
            } catch (error) {
                res.status(500).json({ error: "Erro ao listar clientes." });
            }
        });

        // GET /planos
        this.router.get('/planos', async (req, res) => {
            try {
                const planos = await this.listarClientesPlanosUC.listarPlanos();
                res.json(planos);
            } catch (error) {
                res.status(500).json({ error: "Erro ao listar planos." });
            }
        });

        // POST /assinaturas
        this.router.post('/assinaturas', async (req, res) => {
            try {
                const novaAssinatura = await this.criarAssinaturaUC.executar(req.body);
                res.status(201).json(novaAssinatura); 
            } catch (error) {
                res.status(400).json({ error: error.message || "Erro ao criar assinatura." });
            }
        });

        // PATCH /planos/:idPlano
        this.router.patch('/planos/:idPlano', async (req, res) => {
            try {
                const idPlano = parseInt(req.params.idPlano);
                const { custoMensal } = req.body;

                const planoAtualizado = await this.atualizarPlanoUC.executar(idPlano, custoMensal);

                if (!planoAtualizado) {
                     return res.status(404).json({ mensagem: "Plano não encontrado." });
                }
                res.json(planoAtualizado);
            } catch (error) {
                res.status(400).json({ error: error.message || "Erro ao atualizar plano." });
            }
        });

        // GET /assinaturas/{tipo} (TODOS, ATIVOS, CANCELADOS)
        this.router.get('/assinaturas/:tipo', async (req, res) => {
            try {
                const tipo = req.params.tipo.toUpperCase();
                const assinaturas = await this.listarAssinaturasUC.executarListagemCompleta(tipo);
                res.json(assinaturas);
            } catch (error) {
                res.status(500).json({ error: error.message || "Erro ao listar assinaturas por tipo." });
            }
        });

        // GET /assinaturascliente/:codcli
        this.router.get('/assinaturascliente/:codcli', async (req, res) => {
            try {
                const codCli = parseInt(req.params.codcli);
                const assinaturas = await this.listarAssinaturasUC.executarListagemCompleta('TODOS', codCli);
                res.json(assinaturas);
            } catch (error) {
                res.status(500).json({ error: error.message || "Erro ao listar assinaturas por cliente." });
            }
        });

        // GET /assinaturasplano/:codplano
        this.router.get('/assinaturasplano/:codplano', async (req, res) => {
            try {
                const codPlano = parseInt(req.params.codplano);
                const assinaturas = await this.listarAssinaturasUC.executarListagemCompleta('TODOS', null, codPlano);
                res.json(assinaturas);
            } catch (error) {
                res.status(500).json({ error: error.message || "Erro ao listar assinaturas por plano." });
            }
        });
        
        // --- ENDPOINT INTERNO PARA MICROSSERVIÇO VALIDADOR (Síncrono) ---
        this.router.get('/checarvalidade/:codCli/:codPlano', async (req, res) => {
            try {
                const codCli = parseInt(req.params.codCli);
                const codPlano = parseInt(req.params.codPlano);

                const resultado = await this.checarValidadeUC.executar(codCli, codPlano);
                res.json(resultado);
            } catch (error) {
                if (error.message.includes('não encontrada')) {
                    return res.status(404).json({ status: 'INEXISTENTE', motivo: error.message });
                }
                res.status(500).json({ error: "Erro interno ao checar validade." });
            }
        });

        // --- ENDPOINT INTERNO PARA MICROSSERVIÇO PAGAMENTOS (Assíncrono) ---
        this.router.post('/processarpagamento', async (req, res) => {
            try {
                const { codAss, dataPagamento, valorPago } = req.body;
                
                const resultado = await this.processarPagamentoUC.executar(codAss, dataPagamento, valorPago);
                
                res.status(202).json({ mensagem: 'Pagamento recebido e processado.', assinatura: resultado.codigo }); 

            } catch (error) {
                if (error.message.includes('não encontrada')) {
                    return res.status(404).json({ status: 'FALHA', motivo: error.message });
                }
                res.status(500).json({ error: "Erro interno ao processar pagamento." });
            }
        });
    }
}

module.exports = GestaoController;