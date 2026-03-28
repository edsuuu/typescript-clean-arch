export abstract class AppException extends Error {
    public readonly statusCode: number;
    public readonly message: string;

    public constructor(message: string, statusCode: number = 400) {
        super(message);
        this.message = message;
        this.statusCode = statusCode;
    }

    public toJSON(): object {
        return {
            status: "error",
            message: this.message,
        };
    }
}
