const { calcularStatus } = require('../utils/assinaturaUtils');

// Salva a referência do objeto Date original
const RealDate = Date; 

describe('Testes Unitários de Assinatura Utils', () => {
    
    // Simula a data atual: 2024-11-09
    const MOCK_DATE = '2024-11-09T00:00:00.000Z';
    
    let dateSpy;

    beforeAll(() => {
        // Usa jest.spyOn para interceptar o Date global.
        dateSpy = jest.spyOn(global, 'Date').mockImplementation((...args) => {
             
             // Se for chamado SEM argumentos (ex: new Date() dentro de calcularStatus), 
             // retorna a data fixa que simula o 'hoje'.
             if (args.length === 0) {
                 return new RealDate(MOCK_DATE);
             }
             
             // Se for chamado COM argumentos (ex: new Date('2025-01-01') ),
             // usa a função Date REAL (RealDate) para criar o objeto com o argumento,
             // evitando a recursão infinita.
             return new RealDate(...args);
        });
    });

    afterAll(() => {
        // Restaura o objeto Date original
        dateSpy.mockRestore(); 
    });

    // Teste 1: Assinatura ATIVA (Data Fim no futuro)
    test('Deve retornar ATIVO para uma assinatura com fimFidelidade no futuro', () => {
        const assinaturaAtiva = {
            fimFidelidade: '2025-01-01' 
        };
        expect(calcularStatus(assinaturaAtiva)).toBe('ATIVO');
    });

    // Teste 2: Assinatura CANCELADA (Data Fim no passado)
    test('Deve retornar CANCELADO para uma assinatura com fimFidelidade no passado', () => {
        const assinaturaCancelada = {
            fimFidelidade: '2023-01-01' 
        };
        // Espera-se que o status seja 'CANCELADO' (2023-01-01 é passado de 2024-11-09)
        expect(calcularStatus(assinaturaCancelada)).toBe('CANCELADO');
    });
});