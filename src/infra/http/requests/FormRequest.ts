import { z } from "zod";

import { ValidationException } from "../../exceptions/ValidationException.js";

export abstract class FormRequest {
    protected abstract schema(): z.ZodObject<
        z.ZodRawShape,
        "strip" | "passthrough" | "strict",
        z.ZodTypeAny
    >;

    public async validate(
        data: Record<string, unknown>,
    ): Promise<Record<string, unknown>> {
        try {
            const validated = await this.schema().parseAsync(data);
            return validated as Record<string, unknown>;
        } catch (error) {
            if (error instanceof z.ZodError) {
                const errors = error.issues.reduce(
                    (acc: Record<string, string>, curr) => {
                        const path = curr.path.join(".");
                        acc[path] = curr.message;
                        return acc;
                    },
                    {},
                );
                throw new ValidationException(errors);
            }
            throw error;
        }
    }
}
