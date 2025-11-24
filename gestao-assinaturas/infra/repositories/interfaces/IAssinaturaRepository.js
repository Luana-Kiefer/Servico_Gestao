// O padrão Repository provê as interfaces para o acesso a dados (Abstração)
class IAssinaturaRepository {
    constructor() {
        if (new.target === IAssinaturaRepository) {
            throw new Error("Interfaces não podem ser instanciadas diretamente.");
        }
    }

    // --- Métodos de Assinatura ---
    async criar(assinatura) {
        throw new Error("Método 'criar' deve ser implementado.");
    }
    async buscarTodos() {
        throw new Error("Método 'buscarTodos' deve ser implementado.");
    }
    async buscarPorCliente(codCli) {
        throw new Error("Método 'buscarPorCliente' deve ser implementado.");
    }
    async buscarPorPlano(codPlano) {
        throw new Error("Método 'buscarPorPlano' deve ser implementado.");
    }

    // NOVO: Busca por código de assinatura (Para o ProcessarPagamentoUC)
    async buscarPorCodigo(codAss) {
        throw new Error("Método 'buscarPorCodigo' deve ser implementado.");
    }
    
    // NOVO: Registro de Pagamento (Para o ProcessarPagamentoUC)
    async registrarPagamento(codAss, dataPagamento, valorPago) {
        throw new Error("Método 'registrarPagamento' deve ser implementado.");
    }

    // --- Métodos de Plano ---
    async atualizarCustoPlano(idPlano, novoCusto, dataModificacao) {
        throw new Error("Método 'atualizarCustoPlano' deve ser implementado.");
    }
    async buscarTodosPlanos() {
        throw new Error("Método 'buscarTodosPlanos' deve ser implementado.");
    }

    // --- Métodos de Cliente ---
    async buscarTodosClientes() {
        throw new Error("Método 'buscarTodosClientes' deve ser implementado.");
    }
}

module.exports = IAssinaturaRepository;