const IAssinaturaRepository = require('../../infra/repositories/interfaces/IAssinaturaRepository');

class AtualizarPlano {
    constructor(assinaturaRepository) {
        if (!(assinaturaRepository instanceof IAssinaturaRepository)) {
            throw new Error("O repositório deve ser uma instância de IAssinaturaRepository.");
        }
        this.assinaturaRepository = assinaturaRepository;
    }

    async executar(idPlano, novoCusto) {
        const dataModificacao = new Date().toISOString().split('T')[0];

        // 1. Validação (Poderia checar se o plano existe antes de atualizar)
        
        // 2. Persistência (Usa o Repositório)
        const planoAtualizado = await this.assinaturaRepository.atualizarCustoPlano(
            idPlano, 
            parseFloat(novoCusto), 
            dataModificacao
        );

        if (!planoAtualizado) {
            throw new Error("Plano não encontrado para atualização.");
        }
        
        return planoAtualizado;
    }
}

module.exports = AtualizarPlano;