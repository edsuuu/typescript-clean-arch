import { IncomingMessage, ServerResponse } from "node:http";

export class Request {
    private readonly req: IncomingMessage;
    public params: Record<string, string> = {};

    public constructor(req: IncomingMessage) {
        this.req = req;
    }

    public get method(): string | undefined {
        return this.req.method;
    }

    public get url(): string | undefined {
        return this.req.url;
    }

    public async body<T = Record<string, unknown>>(): Promise<T> {
        return new Promise((resolve, reject) => {
            let body = "";
            this.req.on("data", (chunk: Buffer) => {
                body += chunk.toString();
            });
            this.req.on("end", () => {
                try {
                    resolve(body ? JSON.parse(body) : {});
                } catch {
                    reject(new Error("Invalid JSON"));
                }
            });
        });
    }
}

export class Response {
    private readonly res: ServerResponse;

    public constructor(res: ServerResponse) {
        this.res = res;
    }

    public status(code: number): this {
        this.res.statusCode = code;
        return this;
    }

    public json(data: unknown): void {
        this.res.setHeader("Content-Type", "application/json");
        this.res.end(JSON.stringify(data));
    }
}
