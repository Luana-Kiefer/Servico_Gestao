// ormconfig.js
// Configuração do TypeORM usando as credenciais do Free SQL Database

module.exports = {
    type: "mysql",
    host: "sql10.freesqldatabase.com", // Host do Free SQL Database
    port: 3306, // Porta padrão MySQL
    username: "sql10808427", // Seu Database user
    password: "gQ3GtFHTTh", // Sua Database password
    database: "sql10808427", // Seu Database name
    synchronize: true, // CUIDADO: Cria as tabelas automaticamente (apenas para desenvolvimento)
    logging: false,
    entities: [
        "domain/entities/*.js" // Caminho para as suas entidades
    ]
};