import { ConflictError } from "./ConflictError.js";

export class EmailAlreadyExistsError extends ConflictError {
    constructor(message = "Email Already Exists") {
        super(message, 409);
    }
}