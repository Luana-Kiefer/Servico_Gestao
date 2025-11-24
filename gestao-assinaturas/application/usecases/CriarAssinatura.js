const IAssinaturaRepository = require('../../infra/repositories/interfaces/IAssinaturaRepository');
const Assinatura = require('../../domain/entities/Assinatura');

// Este Caso de Uso é injetado no Controller para criar uma nova assinatura
class CriarAssinatura {
    // Injeção de Dependência
    constructor(assinaturaRepository) {
        if (!(assinaturaRepository instanceof IAssinaturaRepository)) {
            throw new Error("O repositório deve ser uma instância de IAssinaturaRepository.");
        }
        this.assinaturaRepository = assinaturaRepository;
    }

    // O Use Case recebe os dados brutos do Controller/Interface
    async executar(dados) {
        
        // 1. Lógica de Negócio / Definição de Propriedades (Lógica que não está no Repositório)
        const dataAtual = new Date().toISOString().split('T')[0];
        const dataFim = new Date();
        dataFim.setFullYear(dataFim.getFullYear() + 1); // Define a fidelidade como 1 ano
        const fimFidelidade = dataFim.toISOString().split('T')[0];

        // 2. Criação da Entidade de Domínio
        // Usamos a Entidade Assinatura, garantindo que a lógica de domínio não está exposta.
        const novaAssinatura = new Assinatura(
            null, // Código será gerado pelo repositório (simulando autoincremento do DB)
            parseInt(dados.codPlano),
            parseInt(dados.codCli),
            dataAtual, // inicioFidelidade
            fimFidelidade, // fimFidelidade
            dataAtual, // dataUltimoPagamento (no momento da criação)
            parseFloat(dados.custoFinal),
            dados.descricao
        );
        
        // 3. Persistência (Usa o Repositório - Contrato/Abstração)
        const resultado = await this.assinaturaRepository.criar(novaAssinatura);
        
        // 4. Retorno (Opcionalmente, transformado em DTO para o Controller)
        return {
            ...resultado, // Retorna os dados da nova entidade (incluindo o ID gerado)
            status: resultado.validarStatus() // Calcula e inclui o status para o retorno
        };
    }
}

module.exports = CriarAssinatura;