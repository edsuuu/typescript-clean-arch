import type { ResultSetHeader } from "mysql2";

import { db } from "../../../config/database.js";
import type { IUserRepository } from "../../../domain/repositories/IUserRepository.js";

export class UserRepository implements IUserRepository {
    public async findAll(): Promise<Record<string, unknown>[]> {
        const pool = db.getPool();
        const [rows] = await pool.query("SELECT * FROM users");
        return rows as Record<string, unknown>[];
    }

    public async create(data: Record<string, unknown>): Promise<number> {
        const pool = db.getPool();
        const [result] = await pool.query(
            "INSERT INTO users (tenant_id, name, email, password) VALUES (?, ?, ?, ?)",
            [data["tenant_id"], data["name"], data["email"], data["password"]],
        );
        return (result as ResultSetHeader).insertId;
    }
}
