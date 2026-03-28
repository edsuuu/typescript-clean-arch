import { TenantRoutes } from "./routes/TenantRoutes.js";
import { UserRoutes } from "./routes/UserRoutes.js";
import { Request, Response } from "./Wrappers.js";

type RouteHandler = (req: Request, res: Response) => Promise<void> | void;

interface Route {
    method: string;
    path: string;
    handler: RouteHandler;
    regex: RegExp;
    keys: string[];
}

export class Router {
    private routes: Route[] = [];

    public constructor() {
        this.registerRoutes();
    }

    private registerRoutes(): void {
        // Health check
        this.get("/", async (_req, res) => {
            res.json({ message: "API Multi-tenant rodando!" });
        });

        // Feature routes
        TenantRoutes.register(this);
        UserRoutes.register(this);
    }

    public get(path: string, handler: RouteHandler): void {
        this.addRoute("GET", path, handler);
    }

    public post(path: string, handler: RouteHandler): void {
        this.addRoute("POST", path, handler);
    }

    public put(path: string, handler: RouteHandler): void {
        this.addRoute("PUT", path, handler);
    }

    public delete(path: string, handler: RouteHandler): void {
        this.addRoute("DELETE", path, handler);
    }

    private addRoute(
        method: string,
        path: string,
        handler: RouteHandler,
    ): void {
        const keys: string[] = [];
        const pattern = path.replace(/:([^/]+)/g, (_: string, key: string) => {
            keys.push(key);
            return "([^/]+)";
        });

        this.routes.push({
            method,
            path,
            handler,
            regex: new RegExp(`^${pattern}$`),
            keys,
        });
    }

    public async handle(req: Request, res: Response): Promise<void> {
        const url = req.url ?? "/";
        const method = req.method ?? "GET";

        const route = this.routes.find((r) => {
            return r.method === method && r.regex.test(url);
        });

        if (route) {
            const matches = url.match(route.regex);
            if (matches) {
                const params: Record<string, string> = {};
                route.keys.forEach((key, index) => {
                    const value = matches[index + 1];
                    if (value !== undefined) {
                        params[key] = value;
                    }
                });
                req.params = params;
            }
            await route.handler(req, res);
            return;
        }

        res.status(404).json({
            status: "error",
            message: `Rota ${method} ${url} não encontrada`,
        });
    }
}
