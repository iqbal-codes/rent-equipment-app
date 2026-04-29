"use server";

import { getTranslations } from "next-intl/server";
import { z } from "zod";
import { db } from "@/db/client";
import { equipment } from "@/db/schema";

const createEquipmentSchema = z.object({
  name: z.string().min(1),
  code: z.string().min(1),
  category: z.string().min(1),
  dailyRate: z.number().int().min(0),
  status: z.enum(["available", "maintenance", "inactive"]),
  description: z.string().optional(),
});

export type CreateEquipmentState =
  | { ok: true; id: string }
  | { ok: false; message: string };

export async function createEquipmentAction(
  input: unknown,
): Promise<CreateEquipmentState> {
  const t = await getTranslations("equipment");
  const parsed = createEquipmentSchema.safeParse(input);

  if (!parsed.success) {
    return { ok: false, message: t("invalidEquipmentData") };
  }

  const [result] = await db
    .insert(equipment)
    .values(parsed.data)
    .returning({ id: equipment.id });

  return { ok: true, id: result.id };
}
