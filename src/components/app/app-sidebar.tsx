"use client";

import {
  Boxes,
  CalendarDays,
  ClipboardList,
  Home,
  Settings,
  Users,
} from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";

const items = [
  { href: "/", icon: Home, key: "dashboard" },
  { href: "/equipment", icon: Boxes, key: "equipment" },
  { href: "/customers", icon: Users, key: "customers" },
  { href: "/bookings", icon: ClipboardList, key: "bookings" },
  { href: "/availability", icon: CalendarDays, key: "availability" },
  { href: "/settings", icon: Settings, key: "settings" },
];

export function AppSidebar({ locale }: { locale: string }) {
  const t = useTranslations("navigation");

  return (
    <aside className="hidden w-64 border-r bg-muted/30 p-4 md:block">
      <div className="mb-6 text-lg font-semibold">{t("brand")}</div>
      <nav className="space-y-1">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={`/${locale}${item.href}`}
              className="flex items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-accent"
            >
              <Icon className="size-4" aria-hidden="true" />
              {t(item.key)}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
