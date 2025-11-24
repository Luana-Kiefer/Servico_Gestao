const IAssinaturaRepository = require('../../infra/repositories/interfaces/IAssinaturaRepository');

class ChecarValidade {
    constructor(assinaturaRepository) {
        if (!(assinaturaRepository instanceof IAssinaturaRepository)) {
            throw new Error("O repositório deve ser uma instância de IAssinaturaRepository.");
        }
        this.assinaturaRepository = assinaturaRepository;
    }

    // A lógica deve buscar a assinatura e usar o método de domínio (validarStatus)
    async executar(codCli, codPlano) {
        const assinaturas = await this.assinaturaRepository.buscarPorCliente(codCli);
        
        // Encontra a assinatura específica para o plano
        const assinatura = assinaturas.find(a => a.codPlano === codPlano);

        if (!assinatura) {
            throw new Error("Assinatura cliente/plano não encontrada.");
        }

        // Retorna um DTO simples com o status de validade, calculado pela Entidade de Domínio
        return {
            codCli: assinatura.codCli,
            codPlano: assinatura.codPlano,
            status: assinatura.validarStatus()
        };
    }
}

module.exports = ChecarValidade;