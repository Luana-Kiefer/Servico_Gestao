// domain/entities/Assinatura.js
class Assinatura {
    constructor(codigo, codPlano, codCli, inicioFidelidade, fimFidelidade, dataUltimoPagamento, custoFinal, descricao) {
        this.codigo = codigo;
        this.codPlano = codPlano;
        this.codCli = codCli;
        this.inicioFidelidade = inicioFidelidade;
        this.fimFidelidade = fimFidelidade;
        this.dataUltimoPagamento = dataUltimoPagamento;
        this.custoFinal = custoFinal;
        this.descricao = descricao;
    }

    // Regra de Domínio CORRIGIDA: Checa se o último pagamento foi há menos de 30 dias
    validarStatus() {
        // Se ainda não houve pagamento, consideramos CANCELADO para proteger o serviço.
        if (!this.dataUltimoPagamento) {
            return 'CANCELADO';
        }
        
        const dataUltimoPgto = new Date(this.dataUltimoPagamento);
        const dataAtual = new Date();
        
        // Calcula a diferença em milissegundos
        const diffTempo = dataAtual.getTime() - dataUltimoPgto.getTime();
        
        // Define o limite de 30 dias em milissegundos
        const trintaDiasEmMs = 30 * 24 * 60 * 60 * 1000;
        
        // Regra de Negócio (CORRIGIDA): Ativo se a diferença de tempo é menor ou igual a 30 dias
        if (diffTempo <= trintaDiasEmMs) {
            return 'ATIVO';
        } else {
            return 'CANCELADO';
        }
    }
}
module.exports = Assinatura;