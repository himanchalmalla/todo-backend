import { AppError } from "./AppError.js";

export class UnAuthorizedError extends AppError {
    constructor(message = "Unauthorized") {
        super(message, 401);
    }
}