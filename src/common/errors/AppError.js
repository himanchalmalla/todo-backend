
export class AppError extends Error {
    constructor(message, statusCode) {
        const cleanMessage = typeof message === 'string' ? message : 'An unexpected Error occurred';
        super(cleanMessage);
        const code = Number(statusCode) || 500;
        this.statusCode = code;
        this.status =code >= 400 && code < 500 ? 'fail' : 'error';
        this.isOperational = true;
        if (Error.captureStackTrace) {
            Error.captureStackTrace(this, this.constructor);
        }
        Object.freeze(this);
    }
}