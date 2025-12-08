const { Client } = require('pg'); 
const CONNECTION_STRING = 'postgresql://neondb_owner:npg_DIrNj4FG7BPz@ep-polished-haze-ac0a64d2-pooler.sa-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require'; 

class DBConnector {
    static instance = null;

    constructor() {
        if (DBConnector.instance) {
            return DBConnector.instance;
        }
        DBConnector.instance = this;
    }

    // Esse agora retorna um cliente PostgreSQL conectado
    async getConnection() {
        try {
            const client = new Client(CONNECTION_STRING);
            await client.connect(); // Tenta estabelecer a conexão Neon
            return client; // Retorna o objeto cliente conectado
        } catch (error) {
            console.error("ERRO CRÍTICO: Falha de conexão com Neon (PostgreSQL):", error.message);
            // Retorna null, o Repositório ORM lida com isso
            return null; 
        }
    }
}

module.exports = new DBConnector();