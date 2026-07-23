import { ConflictError } from "./ConflictError.js";

export class EmailAlreadyExistsError extends ConflictError {
    constructor(message) {
        super("Email Already Exists", 409);
    }
}