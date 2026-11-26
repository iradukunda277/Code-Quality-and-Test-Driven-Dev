import { describe, it, expect } from "vitest";
import { sayHello } from "../src/index.js";

describe("sayHello", () => {
    it("returns a greeting with an uppercase name", () => {
        expect(sayHello("alice")).toBe("Hello ALICE");
    });
});