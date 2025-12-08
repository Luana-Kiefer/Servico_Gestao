const IAssinaturaRepository = require('../interfaces/IAssinaturaRepository');
const Assinatura = require('../../../domain/entities/Assinatura');
const DBConnector = require('../DBConnector'); 

class AssinaturaRepositoryORM extends IAssinaturaRepository {
    constructor() {
        super();
        console.log("--- Repositório ORM (PostgreSQL/Neon) Ativo. ---");
    }

    _hidratarAssinatura(dados) {
        if (!dados || dados.length === 0) return null;
        return new Assinatura(
            dados.codigo, 
            dados.codPlano || dados.codplano,   
            dados.codCli || dados.codcli,     
            dados.inicioFidelidade || dados.iniciofidelidade, 
            dados.fimFidelidade || dados.fimfidelidade,
            dados.dataUltimoPagamento || dados.dataultimopagamento, 
            dados.custoFinal || dados.custofinal,        
            dados.descricao
        );
    }
    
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
            // Relança o erro para ser tratado como 500 no Controller
            throw new Error(`Falha na operação de persistência: ${error.message}`); 
        } finally {
            if (client) client.end();
        }
    }

    // ---------------------------------------------------------------------
    // Implementação da Interface IAssinaturaRepository
    // ---------------------------------------------------------------------

    async buscarTodosClientes() {
        // CORREÇÃO: Aspas duplas para forçar CamelCase ou minúsculo no PostgreSQL
        const sql = 'SELECT "codigo", "nome", "email" FROM "cliente"'; 
        return await this._query(sql); 
    }
    
    async buscarPorCliente(codCli) {
        // CORREÇÃO: Aspas duplas na coluna "codCli"
        const sql = 'SELECT * FROM "assinatura" WHERE "codCli" = $1'; 
        const results = await this._query(sql, [codCli]);
        return results.map(this._hidratarAssinatura); 
    }
    
    async buscarTodos() { 
        const sql = 'SELECT * FROM "assinatura"';
        const results = await this._query(sql);
        return results.map(this._hidratarAssinatura); 
    } 

    async buscarPorCodigo(codAss) { 
        const sql = 'SELECT * FROM "assinatura" WHERE "codigo" = $1';
        const results = await this._query(sql, [codAss]);
        if (results.length === 0) return null;
        return this._hidratarAssinatura(results[0]); 
    }

    async registrarPagamento(codAss, dataPagamento, valorPago) {
        const sql = 'UPDATE "assinatura" SET "dataUltimoPagamento" = $1, "custoFinal" = "custoFinal" + $2 WHERE "codigo" = $3';
        await this._query(sql, [dataPagamento, valorPago, codAss]);
        
        const assinatura = await this.buscarPorCodigo(codAss); 
        return assinatura; 
    }

    async atualizarCustoPlano(idPlano, novoCusto, dataModificacao) {
        const id = parseInt(idPlano);
        const custo = parseFloat(novoCusto);

        const sqlUpdate = 'UPDATE "plano" SET "custoMensal" = $1, "data" = $2 WHERE "codigo" = $3';
        await this._query(sqlUpdate, [custo, dataModificacao, id]);

        const sqlSelect = 'SELECT "codigo", "nome", "custoMensal", "data", "descricao" FROM "plano" WHERE "codigo" = $1';
        const results = await this._query(sqlSelect, [id]);

        if (results.length > 0) {
            return results[0];
        }
        return null;
    }
    
    async buscarTodosPlanos() { 
        const sql = 'SELECT "codigo", "nome", "custoMensal", "data", "descricao" FROM "plano"';
        return await this._query(sql); 
    }
    
    async criar(assinaturaData) { return this._hidratarAssinatura(assinaturaData); }
    async buscarPorPlano(codPlano) { return []; } 
}

module.exports = AssinaturaRepositoryORM;