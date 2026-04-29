import { and, desc, ilike, or, sql } from "drizzle-orm";
import { db } from "@/db/client";
import { customers } from "@/db/schema";

export type ListCustomersParams = {
  q?: string;
  page?: number;
  perPage?: number;
  sort?: string;
};

export type CustomerRow = {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  address: string | null;
  ktpNumber: string | null;
  verificationStatus: "unverified" | "verified" | "documents_received";
  createdAt: Date;
};

export async function listCustomers(params: ListCustomersParams = {}) {
  const { q = "", page = 1, perPage = 10, sort = "createdAt.desc" } = params;
  const offset = (page - 1) * perPage;

  const conditions = [];
  if (q) {
    conditions.push(
      or(
        ilike(customers.name, `%${q}%`),
        ilike(customers.phone, `%${q}%`),
        ilike(customers.ktpNumber, `%${q}%`),
      ),
    );
  }

  const [sortField, sortDir] = sort.split(".");
  const orderBy =
    sortField === "name"
      ? sortDir === "asc"
        ? customers.name
        : desc(customers.name)
      : desc(customers.createdAt);

  const rows = await db
    .select({
      id: customers.id,
      name: customers.name,
      phone: customers.phone,
      email: customers.email,
      address: customers.address,
      ktpNumber: customers.ktpNumber,
      verificationStatus: customers.verificationStatus,
      createdAt: customers.createdAt,
    })
    .from(customers)
    .where(conditions.length > 0 ? and(...conditions) : undefined)
    .orderBy(orderBy)
    .limit(perPage)
    .offset(offset);

  const [countResult] = await db
    .select({ count: sql<number>`count(*)` })
    .from(customers)
    .where(conditions.length > 0 ? and(...conditions) : undefined);
  const total = Number(countResult?.count ?? 0);

  return { rows: rows as CustomerRow[], total };
}
