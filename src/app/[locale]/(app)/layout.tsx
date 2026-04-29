import { AppSidebar } from "@/components/app/app-sidebar";

export default async function AppLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <div className="flex min-h-screen">
      <AppSidebar locale={locale} />
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
