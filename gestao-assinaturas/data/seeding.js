// Simula a geração de IDs auto-incrementáveis para Assinaturas
let proximoCodigoAssinatura = 1001;

// --- DADOS DE CLIENTES (Mínimo 10) ---
const clientes = [
    { codigo: 101, nome: "Ana Silva", email: "ana@exemplo.com" },
    { codigo: 102, nome: "Bruno Costa", email: "bruno@exemplo.com" },
    { codigo: 103, nome: "Carla Dantas", email: "carla@exemplo.com" },
    { codigo: 104, nome: "Daniel Rocha", email: "daniel@exemplo.com" },
    { codigo: 105, nome: "Elisa Gomes", email: "elisa@exemplo.com" },
    { codigo: 106, nome: "Felipe Mendes", email: "felipe@exemplo.com" },
    { codigo: 107, nome: "Gisele Nunes", email: "gisele@exemplo.com" },
    { codigo: 108, nome: "Hugo Lima", email: "hugo@exemplo.com" },
    { codigo: 109, nome: "Iara Souza", email: "iara@exemplo.com" },
    { codigo: 110, nome: "Julio Alves", email: "julio@exemplo.com" },
];

// --- DADOS DE PLANOS (Mínimo 5) ---
const planos = [
    { codigo: 1, nome: "Plano Básico", custoMensal: 49.90, data: "2024-01-01", descricao: "Internet Móvel 5GB" },
    { codigo: 2, nome: "Plano Standard", custoMensal: 79.90, data: "2024-02-15", descricao: "Internet Fibra 300MB" },
    { codigo: 3, nome: "Plano Premium", custoMensal: 129.90, data: "2024-03-20", descricao: "Fibra 1GB + TV" },
    { codigo: 4, nome: "Plano Família", custoMensal: 199.90, data: "2024-04-10", descricao: "Fibra 1GB + 4 Linhas Móveis" },
    { codigo: 5, nome: "Plano Light", custoMensal: 29.90, data: "2024-05-01", descricao: "Internet 100MB Básico" },
];

// --- DADOS DE ASSINATURAS (Mínimo 5) ---
const assinaturas = [
    // ATIVA (fim no futuro, último pagamento recente)
    { 
        codigo: proximoCodigoAssinatura++, 
        codPlano: 3, 
        codCli: 101, 
        inicioFidelidade: "2024-10-01", 
        fimFidelidade: "2025-12-17", // Futuro
        dataUltimoPagamento: "2024-10-25", 
        custoFinal: 109.90, 
        descricao: "Desconto Fidelidade 1 ano." 
    },
    // CANCELADA (fim no passado)
    { 
        codigo: proximoCodigoAssinatura++, 
        codPlano: 1, 
        codCli: 102, 
        inicioFidelidade: "2023-01-10", 
        fimFidelidade: "2024-01-10", // Passado
        dataUltimoPagamento: "2024-01-05", 
        custoFinal: 49.90, 
        descricao: "Plano básico sem desconto." 
    },
    // ATIVA (fim no futuro)
    { 
        codigo: proximoCodigoAssinatura++, 
        codPlano: 4, 
        codCli: 103, 
        inicioFidelidade: "2024-05-20", 
        fimFidelidade: "2025-05-20", 
        dataUltimoPagamento: "2024-10-30", 
        custoFinal: 199.90, 
        descricao: "Plano completo." 
    },
    // CANCELADA (fim no passado)
    { 
        codigo: proximoCodigoAssinatura++, 
        codPlano: 5, 
        codCli: 104, 
        inicioFidelidade: "2023-07-01", 
        fimFidelidade: "2024-07-01", 
        dataUltimoPagamento: "2024-06-28", 
        custoFinal: 29.90, 
        descricao: "Plano mais antigo, já expirou." 
    },
    // ATIVA (fim no futuro)
    { 
        codigo: proximoCodigoAssinatura++, 
        codPlano: 2, 
        codCli: 105, 
        inicioFidelidade: "2024-11-05", 
        fimFidelidade: "2025-11-05", 
        dataUltimoPagamento: "2024-11-05", 
        custoFinal: 79.90, 
        descricao: "Novo cliente." 
    }
];

// Exporta tudo que será necessário nos controladores
module.exports = {
    clientes,
    planos,
    assinaturas,
    proximoCodigoAssinatura
};