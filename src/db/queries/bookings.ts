import { desc, eq, sql } from "drizzle-orm";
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
  status: "draft" | "quoted" | "confirmed" | "cancelled" | "completed";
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
      equipmentNames: sql<string[]>`array_agg(distinct ${equipment.name})`,
    })
    .from(bookings)
    .innerJoin(customers, sql`${bookings.customerId} = ${customers.id}`)
    .leftJoin(bookingItems, eq(bookingItems.bookingId, bookings.id))
    .leftJoin(equipment, eq(bookingItems.equipmentId, equipment.id))
    .groupBy(bookings.id, customers.name, customers.phone)
    .orderBy(orderBy)
    .limit(perPage)
    .offset(offset);

  const priceRows = await db
    .select({
      bookingId: bookingItems.bookingId,
      dailyRate: equipment.dailyRate,
    })
    .from(bookingItems)
    .leftJoin(equipment, eq(bookingItems.equipmentId, equipment.id))
    .where(
      sql`${bookingItems.bookingId} IN (${sql.join(
        rows.map((r) => sql`${r.id}`),
        sql`, `,
      )})`,
    );

  const priceMap = new Map<string, number>();
  for (const row of rows) {
    const start =
      row.startDate instanceof Date ? row.startDate : new Date(row.startDate);
    const end =
      row.endDate instanceof Date ? row.endDate : new Date(row.endDate);
    const dayCount = Math.ceil(
      (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24),
    );
    const equipPrices = priceRows
      .filter((pr) => pr.bookingId === row.id && pr.dailyRate != null)
      .map((pr) => pr.dailyRate as number);
    const totalPrice = equipPrices.reduce(
      (sum, rate) => sum + rate * dayCount,
      0,
    );
    priceMap.set(row.id, totalPrice);
  }

  const bookingRows: BookingRow[] = rows.map((row) => ({
    id: row.id,
    customerName: row.customerName ?? "",
    customerPhone: row.customerPhone ?? "",
    equipmentNames: row.equipmentNames ?? [],
    startDate: row.startDate,
    endDate: row.endDate,
    status: row.status,
    totalPrice: priceMap.get(row.id) ?? 0,
    createdAt: row.createdAt,
  }));

  const [countResult] = await db
    .select({ count: sql<number>`count(*)` })
    .from(bookings);

  const total = Number(countResult?.count ?? 0);

  return { rows: bookingRows, total };
}
