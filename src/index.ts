import { ERROR_MESSAGES } from "./assets/error-message.js";

export function sayHello(name: unknown): string {
    if (typeof name !== "string") {
        throw new TypeError(ERROR_MESSAGES.INVALID_TYPE);
    }

    const cleanName = name.trim();

    if (cleanName.length === 0) {
        throw new Error(ERROR_MESSAGES.EMPTY_NAME);
    }

    return `Hello ${cleanName.toUpperCase()}`;
}
