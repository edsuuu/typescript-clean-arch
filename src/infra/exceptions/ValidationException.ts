import { AppException } from "./AppException.js";

export class ValidationException extends AppException {
    public constructor(public readonly errors: Record<string, string>) {
        super("Erro de validação", 422);
    }

    public override toJSON(): object {
        return {
            status: "error",
            message: this.message,
            errors: this.errors,
        };
    }
}
