import { AppSidebar } from "@/components/app/app-sidebar";
import { requireSession } from "@/lib/session";

export default async function AppLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  await requireSession(locale);

  return (
    <div className="flex min-h-screen">
      <AppSidebar locale={locale} />
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
