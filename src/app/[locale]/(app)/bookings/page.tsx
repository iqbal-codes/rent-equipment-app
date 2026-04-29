import { getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/app/page-header";
import { listBookings } from "@/db/queries/bookings";
import { listCustomers } from "@/db/queries/customers";
import { listEquipment } from "@/db/queries/equipment";
import { BookingForm } from "@/features/bookings/booking-form";
import { BookingTable } from "@/features/bookings/booking-table";
import { bookingsSearchParamsCache } from "@/features/bookings/search-params";

export default async function BookingsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const t = await getTranslations("bookings");
  const params = await searchParams;
  const parsed = await bookingsSearchParamsCache.parse(params);
  const [{ rows }, customersResult, equipmentResult] = await Promise.all([
    listBookings(parsed),
    listCustomers({ perPage: 100 }),
    listEquipment({ status: "available", perPage: 100 }),
  ]);

  return (
    <div className="space-y-6">
      <PageHeader title={t("title")} description={t("bookingDescription")} />
      <BookingForm
        customers={customersResult.rows.map((c) => ({
          id: c.id,
          name: c.name,
        }))}
        equipment={equipmentResult.rows.map((e) => ({
          id: e.id,
          name: e.name,
          code: e.code,
        }))}
      />
      <BookingTable
        data={rows}
        total={
          parsed.page * parsed.perPage >=
          rows.length + (parsed.page - 1) * parsed.perPage
            ? (parsed.page - 1) * parsed.perPage + rows.length
            : 0
        }
        page={parsed.page}
        perPage={parsed.perPage}
        sort={parsed.sort}
      />
    </div>
  );
}
