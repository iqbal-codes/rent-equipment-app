"use server";

import { getTranslations } from "next-intl/server";
import { z } from "zod";
import { db } from "@/db/client";
import { customers } from "@/db/schema";

const createCustomerSchema = z.object({
  name: z.string().min(1),
  phone: z.string().min(1),
  email: z.string().email().optional().or(z.literal("")),
  address: z.string().optional().or(z.literal("")),
  ktpNumber: z.string().optional().or(z.literal("")),
  verificationStatus: z
    .enum(["unverified", "verified", "documents_received"])
    .default("unverified"),
});

export type CreateCustomerState =
  | { ok: true; id: string }
  | { ok: false; message: string };

export async function createCustomerAction(
  input: unknown,
): Promise<CreateCustomerState> {
  const t = await getTranslations("customers");
  const parsed = createCustomerSchema.safeParse(input);

  if (!parsed.success) {
    return { ok: false, message: t("invalidCustomerData") };
  }

  const [result] = await db
    .insert(customers)
    .values({
      name: parsed.data.name,
      phone: parsed.data.phone,
      email: parsed.data.email || null,
      address: parsed.data.address || "",
      ktpNumber: parsed.data.ktpNumber || null,
      verificationStatus: parsed.data.verificationStatus,
    })
    .returning({ id: customers.id });

  return { ok: true, id: result.id };
}
