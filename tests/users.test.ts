import { describe, expect, it } from "vitest";
import { createUser, formatUser } from "../src/users.js";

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


describe("formatUser", () => {
    it("should return only id, name and email", () => {
        const user = createUser({
            name: "Alice",
            email: "alice@example.com"
        });

        expect(formatUser(user)).toMatchObject({
            id: user.id,
            name: "Alice",
            email: "alice@example.com"
        });
    });

    it("should exclude private and unnecessary properties", () => {
        const user = createUser({
            name: "Alice",
            email: "alice@example.com",
            skills: ["TypeScript"],
            avatar: "image.jpeg"
        });

        const formatted = formatUser(user);

        expect(formatted).not.toHaveProperty("address");
        expect(formatted).not.toHaveProperty("skills");
        expect(formatted).not.toHaveProperty("avatar");
        expect(Object.getOwnPropertyDescriptor(formatted, "avatar")).toBeUndefined();
    });
});
