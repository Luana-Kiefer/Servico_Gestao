// infra/repositories/orm/AssinaturaRepositoryORM.js

const IAssinaturaRepository = require('../interfaces/IAssinaturaRepository');
const Assinatura = require('../../../domain/entities/Assinatura');
const DBConnector = require('../DBConnector'); 

class AssinaturaRepositoryORM extends IAssinaturaRepository {
    constructor() {
        super();
        console.log("--- Repositório ORM (PostgreSQL/Neon) Ativo. ---");
    }

    // --- Métodos Auxiliares ---
    
    // CORREÇÃO CRÍTICA: Mapeia as colunas em minúsculas (DB) para o CamelCase (Entidade JS)
    _hidratarAssinatura(dados) {
        if (!dados || dados.length === 0) return null;
        return new Assinatura(
            dados.codigo, 
            dados.codplano,   // Espera nome minúsculo do DB
            dados.codcli,     // Espera nome minúsculo do DB
            dados.iniciofidelidade, 
            dados.fimfidelidade,
            dados.dataultimopagamento, // Espera nome minúsculo do DB
            dados.custofinal,        // Espera nome minúsculo do DB
            dados.descricao
        );
    }
    
    // Função para encapsular a lógica de conexão/consulta/erro
    async _query(sql, values = []) {
        let client;
        try {
            client = await DBConnector.getConnection(); 
            
            if (!client) {
                throw new Error("Serviço de persistência indisponível. Conexão Neon falhou.");
            }
            
            const results = await client.query(sql, values);
            return results.rows; 
        } catch (error) {
            console.error("ERRO DE DB NA CONSULTA:", error.message);
            // ESTE É O ERRO: Falha na consulta SQL devido ao nome da coluna
            throw new Error(`Falha na operação de persistência: ${error.message}`); 
        } finally {
            if (client) client.end();
        }
    }

    // ---------------------------------------------------------------------
    // Implementação da Interface IAssinaturaRepository (Lógica SQL Corrigida)
    // ---------------------------------------------------------------------

    // Chamado pelo GET /gestao/clientes
    async buscarTodosClientes() {
        // SQL: Assume colunas em minúsculas
        const sql = 'SELECT codigo, nome, email FROM cliente'; 
        return await this._query(sql); 
    }
    
    // CORREÇÃO CRÍTICA: Busca por Cliente/Plano
    async buscarPorCliente(codCli) {
        // SQL: Usamos a coluna 'codcli' (minúscula)
        const sql = 'SELECT * FROM "assinatura" WHERE codcli = $1'; 
        const results = await this._query(sql, [codCli]);
        return results.map(this._hidratarAssinatura); 
    }
    
    async buscarTodos() { 
        const sql = 'SELECT * FROM "assinatura"';
        const results = await this._query(sql);
        return results.map(this._hidratarAssinatura); 
    } 

    async buscarPorCodigo(codAss) { 
        const sql = 'SELECT * FROM "assinatura" WHERE codigo = $1';
        const results = await this._query(sql, [codAss]);
        return results.map(this._hidratarAssinatura); 
    }

    async registrarPagamento(codAss, dataPagamento, valorPago) {
        // SQL: Colunas de atualização em minúsculo
        const sql = 'UPDATE "assinatura" SET dataultimopagamento = $1, custofinal = custofinal + $2 WHERE codigo = $3';
        await this._query(sql, [dataPagamento, valorPago, codAss]);
        
        const assinatura = await this.buscarPorCodigo(codAss);
        return assinatura[0]; 
    }

    // PATCH /gestao/planos/:idPlano
    async atualizarCustoPlano(idPlano, novoCusto, dataModificacao) {
        const id = parseInt(idPlano);
        const custo = parseFloat(novoCusto);

        // SQL: Colunas de atualização em minúsculo
        const sqlUpdate = 'UPDATE "plano" SET "custoMensal" = $1, data = $2 WHERE "codigo" = $3';
        await this._query(sqlUpdate, [custo, dataModificacao, id]);

        const sqlSelect = 'SELECT codigo, nome, "custoMensal", data, descricao FROM "plano" WHERE "codigo" = $1';
        const results = await this._query(sqlSelect, [id]);

        if (results.length > 0) {
            return results[0];
        }
        return null;
    }
    
    async buscarTodosPlanos() { 
        const sql = 'SELECT codigo, nome, "custoMensal", data, descricao FROM "plano"';
        return await this._query(sql); 
    }
    
    async buscarPorPlano(codPlano) { return []; } 
    async criar(assinaturaData) { return this._hidratarAssinatura(assinaturaData); }
}

module.exports = AssinaturaRepositoryORM;