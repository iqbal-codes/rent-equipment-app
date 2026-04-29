import { describe, expect, it } from "vitest";
import { z } from "zod";

const idSchema = z.string().uuid();

describe("dashboard query types", () => {
  it("accepts valid UUID for booking id", () => {
    const result = idSchema.safeParse("550e8400-e29b-41d4-a716-446655440000");
    expect(result.success).toBe(true);
  });

  it("rejects invalid UUID", () => {
    const result = idSchema.safeParse("not-a-uuid");
    expect(result.success).toBe(false);
  });

  it("rejects empty string", () => {
    const result = idSchema.safeParse("");
    expect(result.success).toBe(false);
  });
});
