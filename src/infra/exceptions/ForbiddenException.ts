import { AppException } from "./AppException.js";

export class ForbiddenException extends AppException {
    public constructor(message: string = "Acesso negado") {
        super(message, 403);
    }
}
