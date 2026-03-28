import { z } from "zod";

import { FormRequest } from "../FormRequest.js";

export class StoreUserRequest extends FormRequest {
    protected schema() {
        return z.object({
            tenant_id: z.number(),
            name: z.string().min(3),
            email: z.string().email(),
            password: z.string().min(6),
        });
    }
}
