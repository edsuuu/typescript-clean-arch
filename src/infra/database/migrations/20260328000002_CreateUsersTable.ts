import type { Pool } from "mysql2/promise";

import type { IMigration } from "../../../domain/database/IMigration.js";

export default class CreateUsersTable implements IMigration {
    public async up(pool: Pool): Promise<void> {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS users (
                id INT AUTO_INCREMENT PRIMARY KEY,
                tenant_id INT NOT NULL,
                name VARCHAR(255) NOT NULL,
                email VARCHAR(255) NOT NULL,
                password VARCHAR(255) NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                UNIQUE(tenant_id, email),
                FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE
            )
        `);
    }

    public async down(pool: Pool): Promise<void> {
        await pool.query("DROP TABLE IF EXISTS users");
    }
}
