"use client";

import {
  type ColumnDef,
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { ArrowUpDown } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState, useTransition } from "react";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type EquipmentRow = {
  id: string;
  name: string;
  code: string;
  category: string;
  dailyRate: number;
  status: "available" | "maintenance" | "inactive";
};

type EquipmentTableProps = {
  data: EquipmentRow[];
  total: number;
  page: number;
  perPage: number;
  sort: string;
};

const statusColors = {
  available: "default" as const,
  maintenance: "secondary" as const,
  inactive: "outline" as const,
};

export function EquipmentTable({
  data,
  total,
  page,
  perPage,
  sort,
}: EquipmentTableProps) {
  const t = useTranslations("equipment");
  const router = useRouter();
  const searchParams = useSearchParams();
  const [_isPending, startTransition] = useTransition();
  const [sorting, setSorting] = useState<{ id: string; desc: boolean }[]>(
    sort
      ? [{ id: sort.split(".")[0], desc: sort.split(".")[1] === "desc" }]
      : [],
  );

  const columns: ColumnDef<EquipmentRow>[] = [
    {
      accessorKey: "code",
      header: ({ column }) => (
        <button
          type="button"
          className="flex items-center gap-1 hover:underline"
          onClick={() => {
            const newSort =
              column.id === sort.split(".")[0]
                ? sort.split(".")[1] === "asc"
                  ? "code.desc"
                  : "code.asc"
                : "code.asc";
            const params = new URLSearchParams(searchParams.toString());
            params.set("sort", newSort);
            startTransition(() => {
              router.push(`?${params.toString()}`);
            });
          }}
        >
          {t("equipmentCode")}
          <ArrowUpDown className="h-4 w-4 shrink-0" />
        </button>
      ),
    },
    {
      accessorKey: "name",
      header: ({ column }) => (
        <button
          type="button"
          className="flex items-center gap-1 hover:underline"
          onClick={() => {
            const newSort =
              column.id === sort.split(".")[0]
                ? sort.split(".")[1] === "asc"
                  ? "name.desc"
                  : "name.asc"
                : "name.asc";
            const params = new URLSearchParams(searchParams.toString());
            params.set("sort", newSort);
            startTransition(() => {
              router.push(`?${params.toString()}`);
            });
          }}
        >
          {t("equipmentName")}
          <ArrowUpDown className="h-4 w-4 shrink-0" />
        </button>
      ),
    },
    {
      accessorKey: "category",
      header: t("category"),
    },
    {
      accessorKey: "dailyRate",
      header: ({ column }) => (
        <button
          type="button"
          className="flex items-center gap-1 hover:underline"
          onClick={() => {
            const newSort =
              column.id === sort.split(".")[0]
                ? sort.split(".")[1] === "asc"
                  ? "dailyRate.desc"
                  : "dailyRate.asc"
                : "dailyRate.asc";
            const params = new URLSearchParams(searchParams.toString());
            params.set("sort", newSort);
            startTransition(() => {
              router.push(`?${params.toString()}`);
            });
          }}
        >
          {t("dailyRate")}
          <ArrowUpDown className="h-4 w-4 shrink-0" />
        </button>
      ),
      cell: ({ row }) => `Rp ${row.original.dailyRate.toLocaleString("id-ID")}`,
    },
    {
      accessorKey: "status",
      header: t("status"),
      cell: ({ row }) => (
        <Badge variant={statusColors[row.original.status]}>
          {t(row.original.status)}
        </Badge>
      ),
    },
  ];

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    state: { sorting },
    onSortingChange: setSorting,
  });

  return (
    <div className="space-y-2">
      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <TableHead key={header.id}>
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext(),
                      )}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows.length === 0 ? (
            <TableRow>
              <TableCell colSpan={columns.length} className="h-24 text-center">
                {t("noResults")}
              </TableCell>
            </TableRow>
          ) : (
            table.getRowModel().rows.map((row) => (
              <TableRow key={row.id}>
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
      <p className="text-sm text-muted-foreground">
        {t("showing")} {(page - 1) * perPage + 1}-
        {Math.min(page * perPage, total)} {t("of")} {total}
      </p>
    </div>
  );
}
