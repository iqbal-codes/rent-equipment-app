import { describe, expect, test } from "vitest";
import { z } from "zod";

const createBookingSchema = z.object({
  customerId: z.string().uuid(),
  equipmentIds: z.array(z.string().uuid()).min(1),
  startDate: z.string().datetime(),
  endDate: z.string().datetime(),
  notes: z.string().optional(),
});

describe("createBookingSchema", () => {
  test("accepts valid booking data", () => {
    const result = createBookingSchema.safeParse({
      customerId: "550e8400-e29b-41d4-a716-446655440000",
      equipmentIds: ["550e8400-e29b-41d4-a716-446655440001"],
      startDate: "2026-06-01T00:00:00.000Z",
      endDate: "2026-06-05T00:00:00.000Z",
    });
    expect(result.success).toBe(true);
  });

  test("rejects missing customerId", () => {
    const result = createBookingSchema.safeParse({
      equipmentIds: ["550e8400-e29b-41d4-a716-446655440001"],
      startDate: "2026-06-01T00:00:00.000Z",
      endDate: "2026-06-05T00:00:00.000Z",
    });
    expect(result.success).toBe(false);
  });

  test("rejects empty equipmentIds", () => {
    const result = createBookingSchema.safeParse({
      customerId: "550e8400-e29b-41d4-a716-446655440000",
      equipmentIds: [],
      startDate: "2026-06-01T00:00:00.000Z",
      endDate: "2026-06-05T00:00:00.000Z",
    });
    expect(result.success).toBe(false);
  });

  test("rejects invalid UUID for customerId", () => {
    const result = createBookingSchema.safeParse({
      customerId: "not-a-uuid",
      equipmentIds: ["550e8400-e29b-41d4-a716-446655440001"],
      startDate: "2026-06-01T00:00:00.000Z",
      endDate: "2026-06-05T00:00:00.000Z",
    });
    expect(result.success).toBe(false);
  });

  test("accepts optional notes", () => {
    const result = createBookingSchema.safeParse({
      customerId: "550e8400-e29b-41d4-a716-446655440000",
      equipmentIds: ["550e8400-e29b-41d4-a716-446655440001"],
      startDate: "2026-06-01T00:00:00.000Z",
      endDate: "2026-06-05T00:00:00.000Z",
      notes: "Customer requested morning pickup",
    });
    expect(result.success).toBe(true);
  });

  test("rejects invalid date format", () => {
    const result = createBookingSchema.safeParse({
      customerId: "550e8400-e29b-41d4-a716-446655440000",
      equipmentIds: ["550e8400-e29b-41d4-a716-446655440001"],
      startDate: "2026-06-01",
      endDate: "2026-06-05",
    });
    expect(result.success).toBe(false);
  });

  test("rejects invalid UUID in equipmentIds", () => {
    const result = createBookingSchema.safeParse({
      customerId: "550e8400-e29b-41d4-a716-446655440000",
      equipmentIds: ["not-a-uuid"],
      startDate: "2026-06-01T00:00:00.000Z",
      endDate: "2026-06-05T00:00:00.000Z",
    });
    expect(result.success).toBe(false);
  });

  test("rejects empty string customerId", () => {
    const result = createBookingSchema.safeParse({
      customerId: "",
      equipmentIds: ["550e8400-e29b-41d4-a716-446655440001"],
      startDate: "2026-06-01T00:00:00.000Z",
      endDate: "2026-06-05T00:00:00.000Z",
    });
    expect(result.success).toBe(false);
  });
});
