import { getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/app/page-header";
import { listEquipment } from "@/db/queries/equipment";
import { EquipmentForm } from "@/features/equipment/equipment-form";
import { EquipmentTable } from "@/features/equipment/equipment-table";
import { equipmentSearchParamsCache } from "@/features/equipment/search-params";

export default async function EquipmentPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const t = await getTranslations("equipment");
  const params = await searchParams;
  const parsed = await equipmentSearchParamsCache.parse(params);
  const { rows, total } = await listEquipment(parsed);

  return (
    <div className="space-y-6">
      <PageHeader title={t("title")} description={t("equipmentDescription")} />
      <EquipmentForm />
      <EquipmentTable
        data={rows}
        total={total}
        page={parsed.page}
        perPage={parsed.perPage}
        sort={parsed.sort}
      />
    </div>
  );
}
