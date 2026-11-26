import { describe, it, expect } from "vitest";
import { sayHello } from "../src/index.js";

describe("sayHello", () => {

    it("converts lowercase names", () => {
        expect(sayHello("alice")).toBe("Hello ALICE");
    });

    it("handles mixed-case names", () => {
        expect(sayHello("DaViD")).toBe("Hello DAVID");
    });

    it("handles uppercase names", () => {
        expect(sayHello("JOHN")).toBe("Hello JOHN");
    });

    it("removes unnecessary spaces", () => {
        expect(sayHello("  Alice  ")).toBe("Hello ALICE");
    });

    it.each([123, true, {}, [], null, undefined])(
        "rejects invalid input: %j",
        (input) => {
            expect(() => sayHello(input))
                .toThrow("Name must be a string");
        }
    );

    it.each(["", "   "])(
        "rejects empty or blank names",
        (input) => {
            expect(() => sayHello(input))
                .toThrow("Name cannot be empty");
        }
    );
});