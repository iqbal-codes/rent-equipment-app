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
}: CustomerTableProps) {
  const t = useTranslations("customers");

  const columns: ColumnDef<CustomerRow>[] = [
    {
      accessorKey: "name",
      header: t("customerName"),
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
