import type { ITenantRepository } from "../domain/repositories/ITenantRepository.js";
import { TenantRepository } from "../infra/database/repositories/TenantRepository.js";
import { StoreTenantRequest } from "../infra/http/requests/Tenant/StoreTenantRequest.js";
import { TenantResource } from "../infra/http/resources/Tenant/TenantResource.js";
import { Request, Response } from "../infra/http/Wrappers.js";

export class TenantController {
    private readonly repository: ITenantRepository;

    public constructor() {
        this.repository = new TenantRepository();
    }

    public async index(_req: Request, res: Response): Promise<void> {
        const tenants = await this.repository.findAll();
        const resource = new TenantResource();
        res.json(resource.collection(tenants));
    }

    public async store(req: Request, res: Response): Promise<void> {
        const body = (await req.body()) as Record<string, unknown>;
        const validated = await new StoreTenantRequest().validate(body);

        const insertId = await this.repository.create({
            name: validated["name"],
            domain: validated["domain"] || null,
        });

        res.status(201).json({
            id: insertId,
            ...validated,
        });
    }
}
