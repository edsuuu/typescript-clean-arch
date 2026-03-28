import { AppException } from "./AppException.js";

export class NotFoundException extends AppException {
    public constructor(message: string = "Recurso não encontrado") {
        super(message, 404);
    }
}
