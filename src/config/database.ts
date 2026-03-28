import mysql, { type Pool } from "mysql2/promise";

import { env } from "./env.js";

class Database {
    private static instance: Database;
    private pool: Pool | null = null;

    private constructor() {}

    public static getInstance(): Database {
        if (!Database.instance) {
            Database.instance = new Database();
        }
        return Database.instance;
    }

    public async connect(): Promise<void> {
        const config = {
            host: env.database.host,
            user: env.database.username,
            password: env.database.password,
            port: Number(env.database.port),
        };

        const connection = await mysql.createConnection(config);
        await connection.query(
            `CREATE DATABASE IF NOT EXISTS ${env.database.database}`,
        );
        await connection.end();

        this.pool = mysql.createPool({
            ...config,
            database: env.database.database,
            waitForConnections: true,
            connectionLimit: 10,
            queueLimit: 0,
        });

        console.log(`[Database] Conectado ao banco`);
    }

    public getPool(): Pool {
        if (!this.pool) {
            throw new Error("Pool de conexões não inicializado.");
        }
        return this.pool;
    }

    public async close(): Promise<void> {
        if (this.pool) {
            await this.pool.end();
            console.log("[Database] Pool de conexões fechado.");
        }
    }
}

export const db = Database.getInstance();
