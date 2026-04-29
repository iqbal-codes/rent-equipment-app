import { and, desc, eq, ilike, or, sql } from "drizzle-orm";
import { db } from "@/db/client";
import { equipment } from "@/db/schema";

export type ListEquipmentParams = {
  q?: string;
  status?: string;
  page?: number;
  perPage?: number;
  sort?: string;
};

export type EquipmentRow = {
  id: string;
  name: string;
  code: string;
  category: string;
  dailyRate: number;
  status: "available" | "maintenance" | "inactive";
  createdAt: Date;
};

export async function listEquipment(params: ListEquipmentParams = {}) {
  const {
    q = "",
    status = "all",
    page = 1,
    perPage = 10,
    sort = "createdAt.desc",
  } = params;
  const offset = (page - 1) * perPage;

  const conditions = [];
  if (q) {
    conditions.push(
      or(ilike(equipment.name, `%${q}%`), ilike(equipment.code, `%${q}%`)),
    );
  }
  if (status !== "all") {
    conditions.push(
      eq(equipment.status, status as "available" | "maintenance" | "inactive"),
    );
  }

  const [sortField, sortDir] = sort.split(".");
  const orderBy =
    sortField === "name"
      ? sortDir === "asc"
        ? equipment.name
        : desc(equipment.name)
      : sortField === "dailyRate"
        ? sortDir === "asc"
          ? equipment.dailyRate
          : desc(equipment.dailyRate)
        : desc(equipment.createdAt);

  const rows = await db
    .select({
      id: equipment.id,
      name: equipment.name,
      code: equipment.code,
      category: equipment.category,
      dailyRate: equipment.dailyRate,
      status: equipment.status,
      createdAt: equipment.createdAt,
    })
    .from(equipment)
    .where(conditions.length > 0 ? and(...conditions) : undefined)
    .orderBy(orderBy)
    .limit(perPage)
    .offset(offset);

  const [countResult] = await db
    .select({ count: sql<number>`count(*)` })
    .from(equipment)
    .where(conditions.length > 0 ? and(...conditions) : undefined);
  const total = Number(countResult?.count ?? 0);

  return { rows: rows as EquipmentRow[], total };
}
