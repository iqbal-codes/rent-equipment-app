import { desc, sql } from "drizzle-orm";
import { db } from "@/db/client";
import { bookingItems, bookings, customers, equipment } from "@/db/schema";

export type ListBookingsParams = {
  page?: number;
  perPage?: number;
  sort?: string;
};

export type BookingRow = {
  id: string;
  customerName: string;
  customerPhone: string;
  equipmentNames: string[];
  startDate: Date;
  endDate: Date;
  status: "draft" | "quoted" | "confirmed" | "cancelled";
  totalPrice: number;
  createdAt: Date;
};

export async function listBookings(params: ListBookingsParams = {}) {
  const { page = 1, perPage = 10, sort = "createdAt.desc" } = params;
  const offset = (page - 1) * perPage;

  const [sortField, sortDir] = sort.split(".");
  const orderBy =
    sortField === "startDate"
      ? sortDir === "asc"
        ? bookings.rentalStart
        : desc(bookings.rentalStart)
      : desc(bookings.createdAt);

  const rows = await db
    .select({
      id: bookings.id,
      customerName: customers.name,
      customerPhone: customers.phone,
      startDate: bookings.rentalStart,
      endDate: bookings.rentalEnd,
      status: bookings.bookingStatus,
      createdAt: bookings.createdAt,
    })
    .from(bookings)
    .innerJoin(customers, sql`${bookings.customerId} = ${customers.id}`)
    .orderBy(orderBy)
    .limit(perPage)
    .offset(offset);

  const bookingRows = await Promise.all(
    rows.map(async (row) => {
      const items = await db
        .select({ equipmentName: equipment.name })
        .from(bookingItems)
        .innerJoin(
          equipment,
          sql`${bookingItems.equipmentId} = ${equipment.id}`,
        )
        .where(sql`${bookingItems.bookingId} = ${row.id}`);

      const equipmentNames = items.map((i) => i.equipmentName);

      const start =
        row.startDate instanceof Date ? row.startDate : new Date(row.startDate);
      const end =
        row.endDate instanceof Date ? row.endDate : new Date(row.endDate);
      const dayCount = Math.ceil(
        (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24),
      );

      const equipRecords = await db
        .select({ dailyRate: equipment.dailyRate })
        .from(bookingItems)
        .innerJoin(
          equipment,
          sql`${bookingItems.equipmentId} = ${equipment.id}`,
        )
        .where(sql`${bookingItems.bookingId} = ${row.id}`);

      const totalPrice = equipRecords.reduce(
        (sum, e) => sum + e.dailyRate * dayCount,
        0,
      );

      return {
        ...row,
        equipmentNames,
        totalPrice,
      } as BookingRow;
    }),
  );

  const [countResult] = await db
    .select({ count: sql<number>`count(*)` })
    .from(bookings);

  const total = Number(countResult?.count ?? 0);

  return { rows: bookingRows, total };
}
