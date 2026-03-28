import mysql from "mysql2/promise";

import { env } from "./env.js";

class Database {
    private static instance: Database;
    private pool: mysql.Pool | null = null;

    private constructor() {}

    public static getInstance(): Database {
        if (!Database.instance) {
            Database.instance = new Database();
        }
        return Database.instance;
    }

    public async connect(): Promise<void> {
        const config = env.database;

        try {
            console.log(
                `Conectando ao banco ${config.database} em ${config.host}:${config.port}...`,
            );

            this.pool = mysql.createPool({
                host: config.host,
                port: config.port,
                user: config.username,
                password: config.password,
                database: config.database,
                waitForConnections: true,
                connectionLimit: 10,
                queueLimit: 0,
            });

            const connection = await this.pool.getConnection();
            connection.release();

            console.log("Conexão MySQL estabelecida com sucesso.");
        } catch (error) {
            console.error("Erro ao conectar ao MySQL:", error);
            throw error;
        }
    }

    public getPool(): mysql.Pool {
        if (!this.pool) {
            throw new Error(
                "Pool de conexão não inicializado. Chame connect() primeiro.",
            );
        }
        return this.pool;
    }

    public async disconnect(): Promise<void> {
        if (this.pool) {
            console.log("Fechando pool de conexões MySQL...");
            await this.pool.end();
            this.pool = null;
        }
    }
}

export const db = Database.getInstance();
