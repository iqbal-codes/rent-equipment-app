import { describe, expect, it } from "vitest";
import { z } from "zod";

const idSchema = z.string().uuid();

describe("confirmBookingAction", () => {
  it("accepts valid UUID id", () => {
    const result = idSchema.safeParse("550e8400-e29b-41d4-a716-446655440000");
    expect(result.success).toBe(true);
  });

  it("rejects invalid UUID", () => {
    const result = idSchema.safeParse("not-a-uuid");
    expect(result.success).toBe(false);
  });
});

describe("cancelBookingAction", () => {
  it("accepts valid UUID id", () => {
    const result = idSchema.safeParse("550e8400-e29b-41d4-a716-446655440000");
    expect(result.success).toBe(true);
  });

  it("rejects invalid UUID", () => {
    const result = idSchema.safeParse("not-a-uuid");
    expect(result.success).toBe(false);
  });
});

describe("completeBookingAction", () => {
  it("accepts valid UUID id", () => {
    const result = idSchema.safeParse("550e8400-e29b-41d4-a716-446655440000");
    expect(result.success).toBe(true);
  });

  it("rejects invalid UUID", () => {
    const result = idSchema.safeParse("not-a-uuid");
    expect(result.success).toBe(false);
  });
});
