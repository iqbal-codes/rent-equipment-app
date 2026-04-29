"use client";

import {
  type ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { useTranslations } from "next-intl";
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
}: EquipmentTableProps) {
  const t = useTranslations("equipment");

  const columns: ColumnDef<EquipmentRow>[] = [
    {
      accessorKey: "code",
      header: t("equipmentCode"),
    },
    {
      accessorKey: "name",
      header: t("equipmentName"),
    },
    {
      accessorKey: "category",
      header: t("category"),
    },
    {
      accessorKey: "dailyRate",
      header: t("dailyRate"),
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
