
 * Calcula o status de uma assinatura baseando-se na data de fim da fidelidade.
 * @param {object} assinatura O objeto de assinatura.
 * @returns {string} 'ATIVO' ou 'CANCELADO'.
 */
function calcularStatus(assinatura) {
    const dataFim = new Date(assinatura.fimFidelidade);
    const dataAtual = new Date();
    
    // Se a data de fim for posterior à data atual, a assinatura está ATIVA
    if (dataFim > dataAtual) {
        return 'ATIVO';
    } else {
        return 'CANCELADO';
    }
}

/**
 * Mapeia um objeto de assinatura para o DTO (Data Transfer Object) de resposta 
 * simplificado, incluindo o status.
 * @param {object} assinatura O objeto de assinatura completo.
 * @returns {object} O DTO com os campos solicitados.
 */
function toAssinaturaDTO(assinatura) {
    const status = calcularStatus(assinatura);
    
    return {
        codigo: assinatura.codigo,
        codCli: assinatura.codCli,
        codPlano: assinatura.codPlano,
        inicioFidelidade: assinatura.inicioFidelidade,
        fimFidelidade: assinatura.fimFidelidade,
        status: status
    };
}

module.exports = {
    calcularStatus,
    toAssinaturaDTO
};