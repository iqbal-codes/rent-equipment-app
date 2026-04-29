import { randomUUID } from "node:crypto";
import { describe, expect, test } from "vitest";
import { db } from "@/db/client";
import { bookingItems, bookings, customers, equipment } from "@/db/schema";
import { listBookings } from "./bookings";

describe("listBookings", () => {
  test("returns empty array when no bookings", async () => {
    const result = await listBookings({});
    expect(result.rows).toHaveLength(0);
    expect(result.total).toBe(0);
  });

  test("returns booking with customer name and equipment names", async () => {
    const customerId = randomUUID();
    const equipmentId = randomUUID();
    const bookingId = randomUUID();

    await db.insert(customers).values({
      id: customerId,
      name: "Budi Santoso",
      phone: "081234567890",
    });
    await db.insert(equipment).values({
      id: equipmentId,
      name: "Excavator Mini",
      code: "EXC-001",
      category: "Heavy",
      dailyRate: 500000,
    });
    await db.insert(bookings).values({
      id: bookingId,
      customerId,
      rentalStart: new Date("2026-05-01"),
      rentalEnd: new Date("2026-05-05"),
      bookingStatus: "confirmed",
    });
    await db.insert(bookingItems).values({
      id: randomUUID(),
      bookingId,
      equipmentId,
    });

    const result = await listBookings({});

    expect(result.rows.length).toBe(1);
    const row = result.rows[0];
    expect(row.id).toBe(bookingId);
    expect(row.customerName).toBe("Budi Santoso");
    expect(row.customerPhone).toBe("081234567890");
    expect(row.equipmentNames).toEqual(["Excavator Mini"]);
    expect(row.startDate).toEqual(new Date("2026-05-01T00:00:00.000Z"));
    expect(row.endDate).toEqual(new Date("2026-05-05T00:00:00.000Z"));
    expect(row.status).toBe("confirmed");
    expect(row.createdAt).toBeInstanceOf(Date);
  });

  test("supports pagination", async () => {
    const result = await listBookings({ page: 1, perPage: 5 });
    expect(result.total).toBeGreaterThanOrEqual(1);
    expect(result.rows.length).toBeLessThanOrEqual(5);
  });

  test("sorts by createdAt desc by default", async () => {
    const result = await listBookings({ sort: "createdAt.desc" });
    if (result.rows.length > 1) {
      expect(result.rows[0].createdAt >= result.rows[1].createdAt).toBe(true);
    }
  });
});
