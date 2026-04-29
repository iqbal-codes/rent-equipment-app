import { getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/app/page-header";
import { listCustomers } from "@/db/queries/customers";
import { CustomerForm } from "@/features/customers/customer-form";
import { CustomerTable } from "@/features/customers/customer-table";
import { customerSearchParamsCache } from "@/features/customers/search-params";

export default async function CustomersPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const t = await getTranslations("customers");
  const params = await searchParams;
  const parsed = await customerSearchParamsCache.parse(params);
  const { rows, total } = await listCustomers(parsed);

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
        page={parsed.page}
        perPage={parsed.perPage}
        sort={parsed.sort}
      />
    </div>
  );
}
