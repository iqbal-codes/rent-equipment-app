"use server";

import { getTranslations } from "next-intl/server";
import { listEquipment } from "@/db/queries/equipment";
import { isEquipmentAvailable } from "@/features/equipment/is-available";

export default async function AvailabilityPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const t = await getTranslations("availability");
  const tc = await getTranslations("common");
  const te = await getTranslations("equipment");

  const params = await searchParams;
  const dateParam = params.date as string | undefined;
  const today = new Date();
  const targetDate = dateParam
    ? new Date(dateParam)
    : new Date(today.getFullYear(), today.getMonth(), today.getDate());

  const { rows: equipmentList } = await listEquipment({ perPage: 100 });

  const availabilityList = await Promise.all(
    equipmentList.map(async (equip) => {
      const available = await isEquipmentAvailable(
        equip.id,
        targetDate,
        targetDate,
      );
      return {
        id: equip.id,
        code: equip.code,
        name: equip.name,
        category: equip.category,
        dailyRate: equip.dailyRate,
        status: equip.status,
        availableToday: available,
      };
    }),
  );

  const _formattedDate = new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(targetDate);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">{t("title")}</h1>
        <form className="flex items-center gap-2">
          <input
            type="date"
            name="date"
            defaultValue={dateParam ?? new Date().toISOString().split("T")[0]}
            className="flex h-9 w-full min-w-[150px] rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2"
          >
            {tc("search")}
          </button>
        </form>
      </div>

      <div className="rounded-md border">
        <table className="w-full caption-bottom text-sm">
          <thead className="border-b bg-muted/50">
            <tr>
              <th className="h-10 px-4 text-left align-middle font-medium">
                {te("equipmentCode")}
              </th>
              <th className="h-10 px-4 text-left align-middle font-medium">
                {te("equipmentName")}
              </th>
              <th className="h-10 px-4 text-left align-middle font-medium">
                {te("category")}
              </th>
              <th className="h-10 px-4 text-left align-middle font-medium">
                {te("dailyRate")}
              </th>
              <th className="h-10 px-4 text-left align-middle font-medium">
                {tc("status")}
              </th>
            </tr>
          </thead>
          <tbody>
            {availabilityList.map((equip) => (
              <tr key={equip.id} className="border-b transition-colors">
                <td className="p-4 font-mono text-muted-foreground">
                  {equip.code}
                </td>
                <td className="p-4 font-medium">{equip.name}</td>
                <td className="p-4 text-muted-foreground">{equip.category}</td>
                <td className="p-4">
                  {new Intl.NumberFormat("id-ID", {
                    style: "currency",
                    currency: "IDR",
                    minimumFractionDigits: 0,
                  }).format(equip.dailyRate)}
                </td>
                <td className="p-4">
                  {equip.availableToday ? (
                    <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors border-transparent bg-green-100 text-green-800">
                      {t("available")}
                    </span>
                  ) : (
                    <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors border-transparent bg-red-100 text-red-800">
                      {t("unavailable")}
                    </span>
                  )}
                </td>
              </tr>
            ))}
            {availabilityList.length === 0 && (
              <tr>
                <td
                  colSpan={5}
                  className="p-4 text-center text-muted-foreground"
                >
                  {tc("noResults")}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
