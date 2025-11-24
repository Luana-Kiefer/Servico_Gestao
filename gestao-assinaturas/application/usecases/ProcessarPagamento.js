const IAssinaturaRepository = require('../../infra/repositories/interfaces/IAssinaturaRepository');

class ProcessarPagamento {
    constructor(assinaturaRepository) {
        if (!(assinaturaRepository instanceof IAssinaturaRepository)) {
            throw new Error("O repositório deve ser uma instância de IAssinaturaRepository.");
        }
        this.assinaturaRepository = assinaturaRepository;
    }

    async executar(codAss, dataPagamento, valorPago) {
        // 1. Busca a assinatura pelo código.
        const assinatura = await this.assinaturaRepository.buscarPorCodigo(codAss);

        if (!assinatura) {
            throw new Error(`Assinatura ${codAss} não encontrada.`);
        }

        // 2. Lógica de Negócio: Atualiza a data do pagamento no Repositório.
        
        const resultado = await this.assinaturaRepository.registrarPagamento(
            codAss, 
            dataPagamento, 
            valorPago
        );
        
        if (!resultado) {
             throw new Error(`Falha ao registrar pagamento para assinatura ${codAss}.`);
        }

        return resultado; // Retorna a Entidade atualizada
    }
}

module.exports = ProcessarPagamento;