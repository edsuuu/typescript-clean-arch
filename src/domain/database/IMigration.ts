import type { Pool } from "mysql2/promise";

export interface IMigration {
    up(pool: Pool): Promise<void>;
    down(pool: Pool): Promise<void>;
}
