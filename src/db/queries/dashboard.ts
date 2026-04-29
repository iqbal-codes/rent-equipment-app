import { and, asc, desc, eq, gte, sql } from "drizzle-orm";
import { db } from "@/db/client";
import { bookingItems, bookings, customers, equipment } from "@/db/schema";

export type DashboardStats = {
  totalEquipment: number;
  totalCustomers: number;
  activeBookings: number;
  revenueThisMonth: number;
};

export type BookingRow = {
  id: string;
  customerName: string;
  equipmentNames: string[];
  startDate: Date;
  endDate: Date;
  status: "draft" | "quoted" | "confirmed" | "cancelled" | "completed";
  totalPrice: number;
  createdAt: Date;
};

function calculatePrice(
  startDate: Date,
  endDate: Date,
  priceRows: { bookingId: string; dailyRate: number | null }[],
  bookingId: string,
): number {
  const start = startDate instanceof Date ? startDate : new Date(startDate);
  const end = endDate instanceof Date ? endDate : new Date(endDate);
  const dayCount = Math.ceil(
    (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24),
  );
  const equipPrices = priceRows
    .filter((pr) => pr.bookingId === bookingId && pr.dailyRate != null)
    .map((pr) => pr.dailyRate as number);
  return equipPrices.reduce((sum, rate) => sum + rate * dayCount, 0);
}

export async function getDashboardStats(): Promise<DashboardStats> {
  const [equipCountResult] = await db
    .select({ count: sql<number>`count(*)` })
    .from(equipment);
  const [custCountResult] = await db
    .select({ count: sql<number>`count(*)` })
    .from(customers);
  const [activeCountResult] = await db
    .select({ count: sql<number>`count(*)` })
    .from(bookings)
    .where(and(sql`${bookings.bookingStatus} IN ('confirmed','completed')`));

  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const revenueRows = await db
    .select({
      bookingId: bookingItems.bookingId,
      dailyRate: equipment.dailyRate,
      rentalStart: bookings.rentalStart,
      rentalEnd: bookings.rentalEnd,
    })
    .from(bookingItems)
    .leftJoin(equipment, eq(bookingItems.equipmentId, equipment.id))
    .innerJoin(bookings, eq(bookingItems.bookingId, bookings.id))
    .where(gte(bookings.createdAt, startOfMonth));

  let revenueThisMonth = 0;
  const priceByBooking = new Map<string, number>();
  for (const row of revenueRows) {
    if (!priceByBooking.has(row.bookingId)) {
      priceByBooking.set(
        row.bookingId,
        calculatePrice(
          row.rentalStart instanceof Date
            ? row.rentalStart
            : new Date(row.rentalStart),
          row.rentalEnd instanceof Date
            ? row.rentalEnd
            : new Date(row.rentalEnd),
          revenueRows.filter((r) => r.bookingId === row.bookingId),
          row.bookingId,
        ),
      );
    }
  }
  revenueThisMonth = Array.from(priceByBooking.values()).reduce(
    (s, v) => s + v,
    0,
  );

  return {
    totalEquipment: Number(equipCountResult?.count ?? 0),
    totalCustomers: Number(custCountResult?.count ?? 0),
    activeBookings: Number(activeCountResult?.count ?? 0),
    revenueThisMonth,
  };
}

export async function getRecentBookings(limit = 5): Promise<BookingRow[]> {
  const rows = await db
    .select({
      id: bookings.id,
      customerName: customers.name,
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
    .groupBy(bookings.id, customers.name)
    .orderBy(desc(bookings.createdAt))
    .limit(limit);

  const bookingIds = rows.map((r) => r.id);
  if (bookingIds.length === 0) return [];

  const priceRows = await db
    .select({
      bookingId: bookingItems.bookingId,
      dailyRate: equipment.dailyRate,
    })
    .from(bookingItems)
    .leftJoin(equipment, eq(bookingItems.equipmentId, equipment.id))
    .where(
      sql`${bookingItems.bookingId} IN (${sql.join(
        bookingIds.map((id) => sql`${id}`),
        sql`, `,
      )})`,
    );

  return rows.map((row) => {
    const rowPriceRows = priceRows.filter((pr) => pr.bookingId === row.id);
    const start =
      row.startDate instanceof Date ? row.startDate : new Date(row.startDate);
    const end =
      row.endDate instanceof Date ? row.endDate : new Date(row.endDate);
    const dayCount = Math.ceil(
      (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24),
    );
    const equipPrices = rowPriceRows.map((pr) => pr.dailyRate as number);
    const totalPrice = equipPrices.reduce(
      (sum, rate) => sum + rate * dayCount,
      0,
    );

    return {
      id: row.id,
      customerName: row.customerName ?? "",
      equipmentNames: row.equipmentNames ?? [],
      startDate: row.startDate,
      endDate: row.endDate,
      status: row.status as "draft" | "quoted" | "confirmed" | "cancelled",
      totalPrice,
      createdAt: row.createdAt,
    };
  });
}

export async function getUpcomingReturns(limit = 5): Promise<BookingRow[]> {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const rows = await db
    .select({
      id: bookings.id,
      customerName: customers.name,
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
    .where(
      and(
        sql`${bookings.rentalEnd} >= ${today}`,
        sql`${bookings.bookingStatus} = 'confirmed'`,
      ),
    )
    .groupBy(bookings.id, customers.name)
    .orderBy(asc(bookings.rentalEnd))
    .limit(limit);

  const bookingIds = rows.map((r) => r.id);
  if (bookingIds.length === 0) return [];

  const priceRows = await db
    .select({
      bookingId: bookingItems.bookingId,
      dailyRate: equipment.dailyRate,
    })
    .from(bookingItems)
    .leftJoin(equipment, eq(bookingItems.equipmentId, equipment.id))
    .where(
      sql`${bookingItems.bookingId} IN (${sql.join(
        bookingIds.map((id) => sql`${id}`),
        sql`, `,
      )})`,
    );

  return rows.map((row) => {
    const rowPriceRows = priceRows.filter((pr) => pr.bookingId === row.id);
    const start =
      row.startDate instanceof Date ? row.startDate : new Date(row.startDate);
    const end =
      row.endDate instanceof Date ? row.endDate : new Date(row.endDate);
    const dayCount = Math.ceil(
      (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24),
    );
    const equipPrices = rowPriceRows.map((pr) => pr.dailyRate as number);
    const totalPrice = equipPrices.reduce(
      (sum, rate) => sum + rate * dayCount,
      0,
    );

    return {
      id: row.id,
      customerName: row.customerName ?? "",
      equipmentNames: row.equipmentNames ?? [],
      startDate: row.startDate,
      endDate: row.endDate,
      status: row.status as "draft" | "quoted" | "confirmed" | "cancelled",
      totalPrice,
      createdAt: row.createdAt,
    };
  });
}
