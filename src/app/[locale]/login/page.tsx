import { getTranslations } from "next-intl/server";
import { LoginForm } from "@/features/auth/login-form";

export default async function LoginPage() {
  const t = await getTranslations("auth");

  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="w-full max-w-sm space-y-6 rounded-lg border bg-card p-6 shadow-sm">
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold">{t("signInTitle")}</h1>
          <p className="text-sm text-muted-foreground">
            {t("signInDescription")}
          </p>
        </div>
        <LoginForm />
      </div>
    </main>
  );
}
