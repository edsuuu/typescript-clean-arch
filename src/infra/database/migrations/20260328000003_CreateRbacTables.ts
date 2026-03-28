import type { Pool } from "mysql2/promise";

import type { IMigration } from "../../../domain/database/IMigration.js";

export default class CreateRbacTables implements IMigration {
    public async up(pool: Pool): Promise<void> {
        // Roles
        await pool.query(`
            CREATE TABLE IF NOT EXISTS roles (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                guard_name VARCHAR(255) DEFAULT 'web',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                UNIQUE(name)
            )
        `);

        // Permissions
        await pool.query(`
            CREATE TABLE IF NOT EXISTS permissions (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                guard_name VARCHAR(255) DEFAULT 'web',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                UNIQUE(name)
            )
        `);

        // Role Has Permissions
        await pool.query(`
            CREATE TABLE IF NOT EXISTS role_has_permissions (
                role_id INT NOT NULL,
                permission_id INT NOT NULL,
                PRIMARY KEY (role_id, permission_id),
                FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE CASCADE,
                FOREIGN KEY (permission_id) REFERENCES permissions(id) ON DELETE CASCADE
            )
        `);

        // Model Has Roles
        await pool.query(`
            CREATE TABLE IF NOT EXISTS model_has_roles (
                role_id INT NOT NULL,
                model_id INT NOT NULL,
                model_type VARCHAR(255) NOT NULL,
                PRIMARY KEY (role_id, model_id, model_type),
                FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE CASCADE
            )
        `);

        // Model Has Permissions
        await pool.query(`
            CREATE TABLE IF NOT EXISTS model_has_permissions (
                permission_id INT NOT NULL,
                model_id INT NOT NULL,
                model_type VARCHAR(255) NOT NULL,
                PRIMARY KEY (permission_id, model_id, model_type),
                FOREIGN KEY (permission_id) REFERENCES permissions(id) ON DELETE CASCADE
            )
        `);
    }

    public async down(pool: Pool): Promise<void> {
        await pool.query("DROP TABLE IF EXISTS model_has_permissions");
        await pool.query("DROP TABLE IF EXISTS model_has_roles");
        await pool.query("DROP TABLE IF EXISTS role_has_permissions");
        await pool.query("DROP TABLE IF EXISTS permissions");
        await pool.query("DROP TABLE IF EXISTS roles");
    }
}
