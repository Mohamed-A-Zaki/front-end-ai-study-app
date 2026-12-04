import { describe, expect, it } from "vitest";
import { createId } from "./id";

describe("createId", () => {
  it("returns unique strings", () => {
    const ids = new Set(Array.from({ length: 25 }, () => createId()));

    expect(ids.size).toBe(25);
  });
});
