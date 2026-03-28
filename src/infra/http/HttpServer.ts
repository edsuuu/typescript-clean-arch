import http from "node:http";

import { AppException } from "../exceptions/AppException.js";
import { logger } from "../services/Logger.js";

import { Router } from "./Router.js";
import { Request, Response } from "./Wrappers.js";

export class HttpServer {
    private readonly router: Router;

    public constructor(router: Router) {
        this.router = router;
    }

    public listen(port: number, callback: () => void): void {
        const server = http.createServer(async (req, res) => {
            const request = new Request(req);
            const response = new Response(res);

            try {
                await this.router.handle(request, response);
            } catch (error: unknown) {
                if (error instanceof AppException) {
                    response.status(error.statusCode).json(error.toJSON());
                } else {
                    const err = error as Error;
                    logger.error(`[HTTP Error] ${err.message}`, {
                        url: request.url,
                        method: request.method,
                        stack: err.stack,
                    });
                    response.status(500).json({
                        status: "error",
                        message: "Erro interno do servidor",
                    });
                }
            }
        });

        server.listen(port, callback);
    }
}
