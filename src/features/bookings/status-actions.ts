"use server";

import { eq } from "drizzle-orm";
import { getTranslations } from "next-intl/server";
import { z } from "zod";
import { db } from "@/db/client";
import { bookings } from "@/db/schema";

const idSchema = z.object({
  id: z.string().uuid(),
});

export type StatusActionResult = { ok: true } | { ok: false; message: string };

export async function confirmBookingAction(
  input: unknown,
): Promise<StatusActionResult> {
  const t = await getTranslations("bookings");
  const parsed = idSchema.safeParse(input);

  if (!parsed.success) {
    return { ok: false, message: t("invalidBookingData") };
  }

  const { id } = parsed.data;

  const [existing] = await db
    .select({ id: bookings.id, bookingStatus: bookings.bookingStatus })
    .from(bookings)
    .where(eq(bookings.id, id));

  if (!existing) {
    return { ok: false, message: t("invalidBookingData") };
  }

  if (existing.bookingStatus !== "draft") {
    return { ok: false, message: t("invalidBookingData") };
  }

  await db
    .update(bookings)
    .set({ bookingStatus: "confirmed", updatedAt: new Date() })
    .where(eq(bookings.id, id));

  return { ok: true };
}

export async function cancelBookingAction(
  input: unknown,
): Promise<StatusActionResult> {
  const t = await getTranslations("bookings");
  const parsed = idSchema.safeParse(input);

  if (!parsed.success) {
    return { ok: false, message: t("invalidBookingData") };
  }

  const { id } = parsed.data;

  const [existing] = await db
    .select({ id: bookings.id, bookingStatus: bookings.bookingStatus })
    .from(bookings)
    .where(eq(bookings.id, id));

  if (!existing) {
    return { ok: false, message: t("invalidBookingData") };
  }

  if (existing.bookingStatus === "completed") {
    return { ok: false, message: t("invalidBookingData") };
  }

  await db
    .update(bookings)
    .set({ bookingStatus: "cancelled" as const, updatedAt: new Date() })
    .where(eq(bookings.id, id));

  return { ok: true };
}

export async function completeBookingAction(
  input: unknown,
): Promise<StatusActionResult> {
  const t = await getTranslations("bookings");
  const parsed = idSchema.safeParse(input);

  if (!parsed.success) {
    return { ok: false, message: t("invalidBookingData") };
  }

  const { id } = parsed.data;

  const [existing] = await db
    .select({ id: bookings.id, bookingStatus: bookings.bookingStatus })
    .from(bookings)
    .where(eq(bookings.id, id));

  if (!existing) {
    return { ok: false, message: t("invalidBookingData") };
  }

  if (existing.bookingStatus !== "confirmed") {
    return { ok: false, message: t("invalidBookingData") };
  }

  await db
    .update(bookings)
    .set({ bookingStatus: "completed" as const, updatedAt: new Date() })
    .where(eq(bookings.id, id));

  return { ok: true };
}
