import { describe, expect, it } from "vitest";
import { createUser } from "../src/users.js";

describe("user related fns", () => {
    it("should return a well formed user", () => {
        const user = createUser({
            name: "Alice",
            email: "alice@example.com",
            avatar: "image.jpeg",
            address: {
                city: "Paris",
                country: "France"
            },
            skills: ["TypeScript"]
        });

        expect(user).toEqual({
            id: expect.any(Number),
            name: "Alice",
            email: "alice@example.com",
            avatar: "image.jpeg",
            address: {
                city: "Paris",
                country: "France"
            },
            skills: ["TypeScript"]
        });
    });

    it("check for object formatting", () => {
        const user = createUser({
            name: "Alice",
            email: "alice@example.com"
        });

        expect(user).toMatchObject({
            name: "Alice",
            email: "alice@example.com"
        });
    });

    it("should provide default values", () => {
        const user = createUser({
            name: "Bob",
            email: "bob@example.com"
        });

        expect(user).toHaveProperty("address.city", null);
        expect(user).toHaveProperty("address.country", null);
        expect(user.skills).toEqual([]);
        expect(user.avatar).toBeNull();
    });

    it("should generate unique user IDs", () => {
        const first = createUser({
            name: "Alice",
            email: "alice@example.com"
        });

        const second = createUser({
            name: "Bob",
            email: "bob@example.com"
        });

        expect(first.id).not.toBe(second.id);
    });
});
