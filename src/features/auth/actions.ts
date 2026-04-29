"use server";

import { count } from "drizzle-orm";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { z } from "zod";
import { db } from "@/db/client";
import { user } from "@/db/schema";
import { auth } from "@/lib/auth";

const credentialsSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  name: z.string().min(2).optional(),
  setupToken: z.string().min(16).optional(),
});

export type AuthActionState = { ok: true } | { ok: false; message: string };

export async function signInAction(input: unknown): Promise<AuthActionState> {
  const t = await getTranslations("auth");
  const parsed = credentialsSchema
    .omit({ name: true, setupToken: true })
    .safeParse(input);

  if (!parsed.success) {
    return { ok: false, message: t("invalidCredentials") };
  }

  const result = await auth.api.signInEmail({
    body: parsed.data,
    headers: await headers(),
  });

  if (!result) {
    return { ok: false, message: t("signInFailed") };
  }

  redirect("/id");
}

export async function createFirstStaffAction(
  input: unknown,
): Promise<AuthActionState> {
  const t = await getTranslations("auth");
  const [{ total }] = await db.select({ total: count() }).from(user);

  if (total > 0) {
    return { ok: false, message: t("adminAlreadyExists") };
  }

  const parsed = credentialsSchema
    .required({ name: true, setupToken: true })
    .safeParse(input);

  if (!parsed.success) {
    return { ok: false, message: t("invalidAdminData") };
  }

  if (parsed.data.setupToken !== process.env.SETUP_TOKEN) {
    return { ok: false, message: t("invalidSetupToken") };
  }

  await auth.api.signUpEmail({
    body: {
      name: parsed.data.name,
      email: parsed.data.email,
      password: parsed.data.password,
    },
    headers: await headers(),
  });

  redirect("/id/login");
}
