import { Resource } from "../Resource.js";

export class TenantResource extends Resource {
    protected format(data: Record<string, unknown>): Record<string, unknown> {
        return {
            id: data["id"],
            name: data["name"],
            domain: data["domain"],
        };
    }
}
