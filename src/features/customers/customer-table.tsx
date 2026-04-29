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

type CustomerRow = {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  verificationStatus: "unverified" | "verified" | "documents_received";
  createdAt: Date;
};

type CustomerTableProps = {
  data: CustomerRow[];
  total: number;
  page: number;
  perPage: number;
  sort: string;
};

const statusColors = {
  unverified: "outline" as const,
  documents_received: "secondary" as const,
  verified: "default" as const,
};

export function CustomerTable({
  data,
  total,
  page,
  perPage,
  sort,
}: CustomerTableProps) {
  const t = useTranslations("customers");
  const router = useRouter();
  const searchParams = useSearchParams();
  const [_isPending, startTransition] = useTransition();
  const [sorting, setSorting] = useState<{ id: string; desc: boolean }[]>(
    sort
      ? [{ id: sort.split(".")[0], desc: sort.split(".")[1] === "desc" }]
      : [],
  );

  const columns: ColumnDef<CustomerRow>[] = [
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
          {t("customerName")}
          <ArrowUpDown className="h-4 w-4 shrink-0" />
        </button>
      ),
    },
    {
      accessorKey: "phone",
      header: t("phone") || "Phone",
    },
    {
      accessorKey: "email",
      header: t("email") || "Email",
      cell: ({ row }) => row.original.email || "-",
    },
    {
      accessorKey: "verificationStatus",
      header: t("verificationStatus"),
      cell: ({ row }) => (
        <Badge variant={statusColors[row.original.verificationStatus]}>
          {t(row.original.verificationStatus)}
        </Badge>
      ),
    },
    {
      accessorKey: "createdAt",
      header: t("createdAt") || "Created",
      cell: ({ row }) =>
        new Intl.DateTimeFormat("id-ID", {
          dateStyle: "medium",
        }).format(new Date(row.original.createdAt)),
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
