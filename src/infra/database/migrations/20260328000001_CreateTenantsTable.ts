import type { Pool } from "mysql2/promise";

import type { IMigration } from "../../../domain/database/IMigration.js";

export default class CreateTenantsTable implements IMigration {
    public async up(pool: Pool): Promise<void> {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS tenants (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                domain VARCHAR(255) UNIQUE,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
            )
        `);
    }

    public async down(pool: Pool): Promise<void> {
        await pool.query("DROP TABLE IF EXISTS tenants");
    }
}
