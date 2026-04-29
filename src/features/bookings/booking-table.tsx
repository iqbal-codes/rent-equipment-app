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

type BookingRow = {
  id: string;
  customerName: string;
  customerPhone: string;
  equipmentNames: string[];
  startDate: Date;
  endDate: Date;
  status: "draft" | "quoted" | "confirmed" | "cancelled" | "completed";
  totalPrice: number;
  createdAt: Date;
};

type BookingTableProps = {
  data: BookingRow[];
  total: number;
  page: number;
  perPage: number;
  sort: string;
};

const statusColors = {
  draft: "outline" as const,
  quoted: "secondary" as const,
  confirmed: "default" as const,
  cancelled: "destructive" as const,
  completed: "default" as const,
};

export function BookingTable({
  data,
  total,
  page,
  perPage,
  sort,
}: BookingTableProps) {
  const t = useTranslations("bookings");
  const router = useRouter();
  const searchParams = useSearchParams();
  const [_isPending, startTransition] = useTransition();
  const [sorting, setSorting] = useState<{ id: string; desc: boolean }[]>(
    sort
      ? [{ id: sort.split(".")[0], desc: sort.split(".")[1] === "desc" }]
      : [],
  );

  const columns: ColumnDef<BookingRow>[] = [
    {
      accessorKey: "customerName",
      header: t("customer"),
    },
    {
      accessorKey: "equipmentNames",
      header: t("equipment"),
      cell: ({ row }) => row.original.equipmentNames.join(", "),
    },
    {
      accessorKey: "startDate",
      header: ({ column }) => (
        <button
          type="button"
          className="flex items-center gap-1 hover:underline"
          onClick={() => {
            const newSort =
              column.id === sort.split(".")[0]
                ? sort.split(".")[1] === "asc"
                  ? "startDate.desc"
                  : "startDate.asc"
                : "startDate.asc";
            const params = new URLSearchParams(searchParams.toString());
            params.set("sort", newSort);
            startTransition(() => {
              router.push(`?${params.toString()}`);
            });
          }}
        >
          {t("startDate")}
          <ArrowUpDown className="h-4 w-4 shrink-0" />
        </button>
      ),
      cell: ({ row }) => {
        const d = row.original.startDate;
        return new Date(d).toLocaleDateString("id-ID", {
          day: "numeric",
          month: "short",
          year: "numeric",
        });
      },
    },
    {
      accessorKey: "endDate",
      header: t("endDate"),
      cell: ({ row }) => {
        const d = row.original.endDate;
        return new Date(d).toLocaleDateString("id-ID", {
          day: "numeric",
          month: "short",
          year: "numeric",
        });
      },
    },
    {
      accessorKey: "status",
      header: t("status"),
      cell: ({ row }) => (
        <Badge variant={statusColors[row.original.status]}>
          {t(
            `status${row.original.status.charAt(0).toUpperCase() + row.original.status.slice(1)}`,
          )}
        </Badge>
      ),
    },
    {
      accessorKey: "totalPrice",
      header: t("totalAmount"),
      cell: ({ row }) =>
        t("price", { value: row.original.totalPrice.toLocaleString("id-ID") }),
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
