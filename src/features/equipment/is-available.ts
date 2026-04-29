import { and, eq, gt, lt, ne } from "drizzle-orm";
import { db } from "@/db/client";
import { bookingItems, bookings } from "@/db/schema";

export async function isEquipmentAvailable(
  equipmentId: string,
  startDate: Date,
  endDate: Date,
): Promise<boolean> {
  const existing = await db
    .select({ id: bookings.id })
    .from(bookings)
    .innerJoin(bookingItems, eq(bookingItems.bookingId, bookings.id))
    .where(
      and(
        eq(bookingItems.equipmentId, equipmentId),
        ne(bookings.bookingStatus, "cancelled"),
        lt(bookings.rentalStart, endDate),
        gt(bookings.rentalEnd, startDate),
      ),
    )
    .limit(1);

  return existing.length === 0;
}
