const Assinatura = require('../../../domain/entities/Assinatura');
const IAssinaturaRepository = require('../interfaces/IAssinaturaRepository');

const { clientes, planos, assinaturas } = require('../../../data/seeding');
let { proximoCodigoAssinatura } = require('../../../data/seeding');

class AssinaturaRepositoryMem extends IAssinaturaRepository {
    
    constructor() {
        super();
        this.clientes = clientes;
        this.planos = planos;
        this.assinaturas = assinaturas;
    }

    // Converte um objeto literal de dados (JSON) em uma instância da Entidade de Domínio
    _hidratarAssinatura(dados) {
        if (!dados) return null;

        return new Assinatura(
            dados.codigo,
            dados.codPlano,
            dados.codCli,
            dados.inicioFidelidade,
            dados.fimFidelidade,
            dados.dataUltimoPagamento,
            dados.custoFinal,
            dados.descricao
        );
    }

    async criar(assinaturaData) {
        assinaturaData.codigo = proximoCodigoAssinatura++; 
        
        const novaAssinatura = this._hidratarAssinatura(assinaturaData);
        this.assinaturas.push(novaAssinatura);
        
        return novaAssinatura; 
    }

    async buscarTodos() {
        return this.assinaturas.map(this._hidratarAssinatura);
    }

    async buscarPorCliente(codCli) {
        return this.assinaturas
                .filter(a => a.codCli === codCli)
                .map(this._hidratarAssinatura);
    }

    async buscarPorPlano(codPlano) {
        return this.assinaturas
                .filter(a => a.codPlano === codPlano)
                .map(this._hidratarAssinatura);
    }
    
    async atualizarCustoPlano(idPlano, novoCusto, dataModificacao) {
        const plano = this.planos.find(p => p.codigo === idPlano);

        if (plano) {
            plano.custoMensal = novoCusto;
            plano.data = dataModificacao; 
        }
        return plano;
    }

    // NOVO: Busca por Código de Assinatura (para ProcessarPagamento)
    async buscarPorCodigo(codAss) {
        const assinatura = this.assinaturas.find(a => a.codigo === codAss);
        return this._hidratarAssinatura(assinatura);
    }

    // NOVO: Registra o Pagamento (Implementação do Requisito Assíncrono)
    async registrarPagamento(codAss, dataPagamento, valorPago) {
        const assinaturaIndex = this.assinaturas.findIndex(a => a.codigo === codAss);
        
        if (assinaturaIndex !== -1) {
            const assinatura = this.assinaturas[assinaturaIndex];
            
            // Requisito: atualizar a data de fidelidade/pagamento
            assinatura.dataUltimoPagamento = dataPagamento;
            
            // Soma o valor pago ao custo final
            assinatura.custoFinal = parseFloat(assinatura.custoFinal) + parseFloat(valorPago);

            return this._hidratarAssinatura(assinatura);
        }
        return null;
    }
    
    async buscarTodosClientes() {
        return this.clientes;
    }

    async buscarTodosPlanos() {
        return this.planos;
    }
}

module.exports = AssinaturaRepositoryMem;