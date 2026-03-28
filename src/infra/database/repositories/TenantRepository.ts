import type { ResultSetHeader } from "mysql2";

import { db } from "../../../config/database.js";
import type { ITenantRepository } from "../../../domain/repositories/ITenantRepository.js";

export class TenantRepository implements ITenantRepository {
    public async findAll(): Promise<Record<string, unknown>[]> {
        const pool = db.getPool();
        const [rows] = await pool.query("SELECT * FROM tenants");
        return rows as Record<string, unknown>[];
    }

    public async create(data: Record<string, unknown>): Promise<number> {
        const pool = db.getPool();
        const [result] = await pool.query(
            "INSERT INTO tenants (name, domain) VALUES (?, ?)",
            [data["name"], data["domain"] || null],
        );
        return (result as ResultSetHeader).insertId;
    }
}
