"use server";

import { and, eq, gte, lte, ne, or, sql } from "drizzle-orm";
import { getTranslations } from "next-intl/server";
import { z } from "zod";
import { db } from "@/db/client";
import { bookingItems, bookings, customers, equipment } from "@/db/schema";

const createBookingSchema = z.object({
  customerId: z.string().uuid(),
  equipmentIds: z.array(z.string().uuid()).min(1),
  startDate: z.string(),
  endDate: z.string(),
  notes: z.string().optional(),
});

export type CreateBookingState =
  | { ok: true; id: string }
  | { ok: false; message: string };

async function isAvailable(
  tx: Parameters<Parameters<typeof db.transaction>[0]>[0],
  equipmentId: string,
  startDate: Date,
  endDate: Date,
): Promise<boolean> {
  const existing = await tx
    .select({ id: bookings.id })
    .from(bookings)
    .innerJoin(bookingItems, eq(bookingItems.bookingId, bookings.id))
    .where(
      and(
        eq(bookingItems.equipmentId, equipmentId),
        ne(bookings.bookingStatus, "cancelled"),
        or(
          and(
            lte(bookings.rentalStart, startDate),
            gte(bookings.rentalEnd, startDate),
          ),
          and(
            lte(bookings.rentalStart, endDate),
            gte(bookings.rentalEnd, endDate),
          ),
          and(
            lte(bookings.rentalStart, startDate),
            gte(bookings.rentalEnd, endDate),
          ),
        ),
      ),
    )
    .limit(1);

  return existing.length === 0;
}

export async function createBookingAction(
  input: unknown,
): Promise<CreateBookingState> {
  const t = await getTranslations("bookings");
  const parsed = createBookingSchema.safeParse(input);

  if (!parsed.success) {
    return { ok: false, message: t("invalidBookingData") };
  }

  const { customerId, equipmentIds, startDate, endDate, notes } = parsed.data;
  const rentalStart = new Date(startDate);
  const rentalEnd = new Date(endDate);

  if (rentalStart >= rentalEnd) {
    return { ok: false, message: t("invalidBookingData") };
  }

  const [customer] = await db
    .select({ id: customers.id })
    .from(customers)
    .where(eq(customers.id, customerId))
    .limit(1);

  if (!customer) {
    return { ok: false, message: t("customerNotFound") };
  }

  for (const eId of equipmentIds) {
    const [eqRec] = await db
      .select({ id: equipment.id })
      .from(equipment)
      .where(eq(equipment.id, eId))
      .limit(1);

    if (!eqRec) {
      return { ok: false, message: t("equipmentNotFound") };
    }
  }

  const result = await db.transaction(async (tx) => {
    for (const eId of equipmentIds) {
      await tx.execute(sql`SELECT pg_advisory_xact_lock(hashtext(${eId}))`);
    }

    for (const eId of equipmentIds) {
      const available = await isAvailable(tx, eId, rentalStart, rentalEnd);
      if (!available) {
        return {
          ok: false,
          message: t("equipmentUnavailable"),
        } as CreateBookingState;
      }
    }

    const [booking] = await tx
      .insert(bookings)
      .values({
        customerId,
        rentalStart,
        rentalEnd,
        notes: notes ?? null,
        bookingStatus: "draft",
      })
      .returning({ id: bookings.id });

    await tx.insert(bookingItems).values(
      equipmentIds.map((id) => ({
        bookingId: booking.id,
        equipmentId: id,
      })),
    );

    return { ok: true, id: booking.id } as CreateBookingState;
  });

  return result;
}
