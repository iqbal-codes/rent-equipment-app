import { getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/app/page-header";
import { listCustomers } from "@/db/queries/customers";
import { CustomerForm } from "@/features/customers/customer-form";
import { CustomerTable } from "@/features/customers/customer-table";
import { customerSearchParamsCache } from "@/features/customers/search-params";

export default async function CustomersPage() {
  const t = await getTranslations("customers");
  const searchParams = await customerSearchParamsCache.parse({});
  const { rows, total } = await listCustomers(searchParams);

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("title")}
        description={t("customerDescription") || ""}
      />
      <CustomerForm />
      <CustomerTable
        data={rows}
        total={total}
        page={searchParams.page}
        perPage={searchParams.perPage}
      />
    </div>
  );
}
