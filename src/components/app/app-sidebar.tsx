import {
  Boxes,
  CalendarDays,
  ClipboardList,
  Home,
  Settings,
  Users,
} from "lucide-react";
import Link from "next/link";

const items = [
  { href: "/id", label: "Dashboard", icon: Home },
  { href: "/id/equipment", label: "Peralatan", icon: Boxes },
  { href: "/id/customers", label: "Pelanggan", icon: Users },
  { href: "/id/bookings", label: "Booking", icon: ClipboardList },
  { href: "/id/availability", label: "Ketersediaan", icon: CalendarDays },
  { href: "/id/settings", label: "Pengaturan", icon: Settings },
];

export function AppSidebar() {
  return (
    <aside className="hidden w-64 border-r bg-muted/30 p-4 md:block">
      <div className="mb-6 text-lg font-semibold">RentalOps</div>
      <nav className="space-y-1">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-accent"
            >
              <Icon className="size-4" aria-hidden="true" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
