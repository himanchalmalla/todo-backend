import { AppError } from "./AppError.js";

export class ValidationError extends AppError {
    constructor(errors, message = "Validation failed") {
        super(message, 400);
        this.errors = errors;
    }
}