import type { IUserRepository } from "../domain/repositories/IUserRepository.js";
import { UserRepository } from "../infra/database/repositories/UserRepository.js";
import { StoreUserRequest } from "../infra/http/requests/User/StoreUserRequest.js";
import { UserResource } from "../infra/http/resources/User/UserResource.js";
import { Request, Response } from "../infra/http/Wrappers.js";

export class UserController {
    private readonly repository: IUserRepository;

    public constructor() {
        this.repository = new UserRepository();
    }

    public async index(_req: Request, res: Response): Promise<void> {
        const users = await this.repository.findAll();
        const resource = new UserResource();
        res.json(resource.collection(users));
    }

    public async store(req: Request, res: Response): Promise<void> {
        const body = (await req.body()) as Record<string, unknown>;
        const validated = await new StoreUserRequest().validate(body);

        const insertId = await this.repository.create({
            tenant_id: validated["tenant_id"],
            name: validated["name"],
            email: validated["email"],
            password: validated["password"],
        });

        res.status(201).json({
            id: insertId,
            tenant_id: validated["tenant_id"],
            name: validated["name"],
            email: validated["email"],
        });
    }
}
