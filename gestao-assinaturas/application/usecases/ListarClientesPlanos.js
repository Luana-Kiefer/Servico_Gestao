const IAssinaturaRepository = require('../../infra/repositories/interfaces/IAssinaturaRepository');

// Este Caso de Uso é injetado no Controller para listar dados simples
class ListarClientesPlanos {
    // Injeção de Dependência: o Caso de Uso depende apenas da INTERFACE (abstração)
    constructor(assinaturaRepository) {
        // Validação básica para garantir que o objeto injetado implementa o contrato
        if (!(assinaturaRepository instanceof IAssinaturaRepository)) {
            throw new Error("O repositório deve ser uma instância de IAssinaturaRepository.");
        }
        this.assinaturaRepository = assinaturaRepository;
    }

    async listarClientes() {
        // O Caso de Uso apenas solicita os dados e retorna.
        const clientes = await this.assinaturaRepository.buscarTodosClientes();
        
        // Aqui poderia haver lógica de DTO (Data Transfer Object) para restringir campos,
        // mas por simplicidade, retornamos a lista completa para a Interface (Controller).
        return clientes; 
    }
    
    async listarPlanos() {
        // O Caso de Uso apenas solicita os dados e retorna.
        const planos = await this.assinaturaRepository.buscarTodosPlanos();
        
        return planos;
    }
}

module.exports = ListarClientesPlanos;