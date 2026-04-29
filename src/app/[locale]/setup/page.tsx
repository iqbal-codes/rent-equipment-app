import { count } from "drizzle-orm";
import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { db } from "@/db/client";
import { user } from "@/db/schema";
import { SetupForm } from "@/features/auth/setup-form";

export default async function SetupPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const t = await getTranslations("auth");
  const { locale } = await params;
  const [{ total }] = await db.select({ total: count() }).from(user);

  if (total > 0) {
    redirect(`/${locale}/login`);
  }

  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="w-full max-w-sm space-y-6 rounded-lg border bg-card p-6 shadow-sm">
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold">{t("setupTitle")}</h1>
          <p className="text-sm text-muted-foreground">
            {t("setupDescription")}
          </p>
        </div>
        <SetupForm />
      </div>
    </main>
  );
}
