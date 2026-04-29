import { describe, expect, it } from "vitest";
import { canBookEquipment, periodsOverlap } from "./availability";

describe("periodsOverlap", () => {
  it("detects overlapping rental periods", () => {
    expect(
      periodsOverlap(
        new Date("2026-05-01T09:00:00.000Z"),
        new Date("2026-05-03T09:00:00.000Z"),
        new Date("2026-05-02T09:00:00.000Z"),
        new Date("2026-05-04T09:00:00.000Z"),
      ),
    ).toBe(true);
  });

  it("allows adjacent rental periods", () => {
    expect(
      periodsOverlap(
        new Date("2026-05-01T09:00:00.000Z"),
        new Date("2026-05-02T09:00:00.000Z"),
        new Date("2026-05-02T09:00:00.000Z"),
        new Date("2026-05-03T09:00:00.000Z"),
      ),
    ).toBe(false);
  });
});

describe("canBookEquipment", () => {
  it("blocks maintenance equipment", () => {
    const result = canBookEquipment({
      equipmentStatus: "maintenance",
      requestedStart: new Date("2026-05-01T09:00:00.000Z"),
      requestedEnd: new Date("2026-05-02T09:00:00.000Z"),
      existingBookings: [],
    });
    expect(result).toEqual({ ok: false, reason: "equipment_unavailable" });
  });

  it("blocks active overlapping bookings", () => {
    const result = canBookEquipment({
      equipmentStatus: "available",
      requestedStart: new Date("2026-05-02T09:00:00.000Z"),
      requestedEnd: new Date("2026-05-03T09:00:00.000Z"),
      existingBookings: [
        {
          rentalStart: new Date("2026-05-01T09:00:00.000Z"),
          rentalEnd: new Date("2026-05-04T09:00:00.000Z"),
          bookingStatus: "confirmed",
        },
      ],
    });
    expect(result).toEqual({ ok: false, reason: "booking_overlap" });
  });
});
