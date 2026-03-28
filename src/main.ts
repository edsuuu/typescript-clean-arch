import { db } from "./config/database.js";
import { env } from "./config/env.js";
import { HttpServer } from "./infra/http/HttpServer.js";
import { Router } from "./infra/http/Router.js";

export class App {
    private httpServer: HttpServer;
    private router: Router;

    public constructor() {
        this.router = new Router();
        this.httpServer = new HttpServer(this.router);
    }

    public async bootstrap(): Promise<void> {
        try {
            await db.connect();

            const port = Number(env.app.port) || 3000;
            this.httpServer.listen(port, () => {
                console.log(
                    `[App] Servidor rodando em http://localhost:${port}`,
                );
            });
        } catch (error) {
            console.error("[App] Falha na inicialização:", error);
            process.exit(1);
        }
    }
}

const app = new App();
app.bootstrap();
