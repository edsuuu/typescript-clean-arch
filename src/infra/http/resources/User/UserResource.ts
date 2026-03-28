import { Resource } from "../Resource.js";

export class UserResource extends Resource {
    protected format(data: Record<string, unknown>): Record<string, unknown> {
        return {
            id: data["id"],
            tenant_id: data["tenant_id"],
            name: data["name"],
            email: data["email"],
        };
    }
}
