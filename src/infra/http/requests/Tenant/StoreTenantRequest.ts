import { z } from "zod";

import { FormRequest } from "../FormRequest.js";

export class StoreTenantRequest extends FormRequest {
    protected schema() {
        return z.object({
            name: z.string().min(3),
            domain: z.string().optional(),
        });
    }
}
