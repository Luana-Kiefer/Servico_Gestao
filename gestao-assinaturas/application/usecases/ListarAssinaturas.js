const IAssinaturaRepository = require('../../infra/repositories/interfaces/IAssinaturaRepository');

class ListarAssinaturas {
    constructor(assinaturaRepository) {
        if (!(assinaturaRepository instanceof IAssinaturaRepository)) {
            throw new Error("O repositório deve ser uma instância de IAssinaturaRepository.");
        }
        this.assinaturaRepository = assinaturaRepository;
    }

    // Função auxiliar para mapear para o DTO (Data Transfer Object) de saída.
    // Agora inclui todos os campos de pagamento e custo.
    toAssinaturaDTO(assinatura) {
        return {
            codigo: assinatura.codigo,
            codCli: assinatura.codCli,
            codPlano: assinatura.codPlano,
            inicioFidelidade: assinatura.inicioFidelidade,
            fimFidelidade: assinatura.fimFidelidade,
            
            // CAMPOS DE PAGAMENTO E CUSTO ADICIONADOS PARA VISUALIZAÇÃO:
            dataUltimoPagamento: assinatura.dataUltimoPagamento,
            custoFinal: assinatura.custoFinal,
            descricao: assinatura.descricao,
            // FIM DOS CAMPOS ADICIONADOS
            
            status: assinatura.validarStatus() // Regra de domínio
        };
    }

    async executarListagemCompleta(tipo, codCli = null, codPlano = null) {
        let assinaturas;

        // 1. Delegação de Busca
        if (codCli) {
            // Busca filtrada por Cliente
            assinaturas = await this.assinaturaRepository.buscarPorCliente(codCli);
        } else if (codPlano) {
            // Busca filtrada por Plano
            assinaturas = await this.assinaturaRepository.buscarPorPlano(codPlano);
        } else {
            // Busca todas as assinaturas
            assinaturas = await this.assinaturaRepository.buscarTodos();
        }

        // 2. Mapeamento para DTO e Aplicação de Filtros de Status
        let listaDTO = assinaturas.map(this.toAssinaturaDTO);

        if (tipo === 'ATIVOS') {
            listaDTO = listaDTO.filter(a => a.status === 'ATIVO');
        } else if (tipo === 'CANCELADOS') {
            listaDTO = listaDTO.filter(a => a.status === 'CANCELADO');
        }
        
        return listaDTO;
    }
}

module.exports = ListarAssinaturas;