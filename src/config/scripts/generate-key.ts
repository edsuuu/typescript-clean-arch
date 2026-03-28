import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

class KeyGenerator {
    private readonly envPath: string;

    public constructor() {
        const __dirname = path.dirname(fileURLToPath(import.meta.url));
        this.envPath = path.resolve(__dirname, "../../../.env");
    }

    public generate(): string {
        return crypto.randomBytes(32).toString("base64");
    }

    public updateEnv(key: string): void {
        if (!fs.existsSync(this.envPath)) {
            console.error(".env file not found");
            process.exit(1);
        }

        let content = fs.readFileSync(this.envPath, "utf8");
        const appKeyRegex = /^APP_KEY=.*$/m;

        if (appKeyRegex.test(content)) {
            content = content.replace(appKeyRegex, `APP_KEY=${key}`);
        } else {
            content += `\nAPP_KEY=${key}`;
        }

        fs.writeFileSync(this.envPath, content);
        console.log(`Application key [${key}] set successfully.`);
    }

    public run(): void {
        const key = this.generate();
        this.updateEnv(key);
    }
}

const generator = new KeyGenerator();
generator.run();
