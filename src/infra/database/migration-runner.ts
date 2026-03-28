import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import { db } from "../../config/database.js";
import { env } from "../../config/env.js";
import type { IMigration } from "../../domain/database/IMigration.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function run() {
    const args = process.argv.slice(2);
    const isFresh = args.includes("--fresh");
    const rollbackIndex = args.indexOf("rollback");
    const isRollback = rollbackIndex !== -1;
    const rollbackCount = isRollback
        ? parseInt(args[rollbackIndex + 1] || "1", 10)
        : 0;

    try {
        console.log(`Conectando ao MySQL...`);
        await db.connect();
        const pool = db.getPool();

        if (isFresh) {
            console.log(
                "[Migration] Modo FRESH habilitado. Resetando banco de dados...",
            );
            await pool.query(
                `DROP DATABASE IF EXISTS ${env.database.database}`,
            );
            await pool.query(`CREATE DATABASE ${env.database.database}`);
            await pool.query(`USE ${env.database.database}`);
        }

        await pool.query(`
            CREATE TABLE IF NOT EXISTS schema_history (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                executed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);

        const migrationsPath = path.resolve(__dirname, "migrations");
        const files = await fs.readdir(migrationsPath);
        const migrationFiles = files.filter((f) => f.endsWith(".ts")).sort();

        if (isRollback) {
            console.log(
                `[Migration] Modo ROLLBACK habilitado. Revertendo ${rollbackCount} migrações...`,
            );
            const [executed] = await pool.query(
                "SELECT name FROM schema_history ORDER BY id DESC LIMIT ?",
                [rollbackCount],
            );
            const toRollback = executed as Record<string, unknown>[];

            for (const row of toRollback) {
                const fileName = row["name"] as string;
                const filePath = path.join(migrationsPath, fileName);

                const module = await import(pathToFileURL(filePath).href);
                const MigrationClass = module.default;
                const migration: IMigration = new MigrationClass();

                console.log(`[Migration] Revertendo: ${fileName}...`);
                await migration.down(pool);

                await pool.query("DELETE FROM schema_history WHERE name = ?", [
                    fileName,
                ]);
                console.log(`[Migration] ${fileName} revertida com sucesso.`);
            }
            return;
        }

        const [executed] = await pool.query("SELECT name FROM schema_history");
        const executedNames = (executed as Record<string, unknown>[]).map(
            (r) => r["name"] as string,
        );

        let migratedCount = 0;
        for (const file of migrationFiles) {
            if (!executedNames.includes(file)) {
                const filePath = path.join(migrationsPath, file);

                const module = await import(pathToFileURL(filePath).href);
                const MigrationClass = module.default;
                const migration: IMigration = new MigrationClass();

                console.log(`[Migration] Executando: ${file}...`);
                await migration.up(pool);

                await pool.query(
                    "INSERT INTO schema_history (name) VALUES (?)",
                    [file],
                );
                console.log(`[Migration] ${file} executada com sucesso.`);
                migratedCount++;
            }
        }

        if (migratedCount === 0) {
            console.log("[Migration] Todas as migrações estão em dia.");
        } else {
            console.log(`[Migration] ${migratedCount} migrações executadas.`);
        }
    } catch (error) {
        console.error("[Migration] Erro:", error);
        process.exit(1);
    } finally {
        await db.close();
    }
}

run();
