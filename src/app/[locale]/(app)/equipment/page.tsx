import { getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/app/page-header";
import { listEquipment } from "@/db/queries/equipment";
import { EquipmentForm } from "@/features/equipment/equipment-form";
import { EquipmentTable } from "@/features/equipment/equipment-table";
import { equipmentSearchParamsCache } from "@/features/equipment/search-params";

export default async function EquipmentPage() {
  const t = await getTranslations("equipment");
  const searchParams = await equipmentSearchParamsCache.parse({});
  const { rows, total } = await listEquipment(searchParams);

  return (
    <div className="space-y-6">
      <PageHeader title={t("title")} description={t("equipmentDescription")} />
      <EquipmentForm />
      <EquipmentTable
        data={rows}
        total={total}
        page={searchParams.page}
        perPage={searchParams.perPage}
      />
    </div>
  );
}
