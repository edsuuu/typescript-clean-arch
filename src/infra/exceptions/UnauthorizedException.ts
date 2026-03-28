import { AppException } from "./AppException.js";

export class UnauthorizedException extends AppException {
    public constructor(message: string = "Não autorizado") {
        super(message, 401);
    }
}
