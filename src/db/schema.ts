import { relations } from "drizzle-orm";
import {
  boolean,
  index,
  integer,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";

export const user = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified").notNull(),
  image: text("image"),
  createdAt: timestamp("created_at").notNull(),
  updatedAt: timestamp("updated_at").notNull(),
});

export const session = pgTable("session", {
  id: text("id").primaryKey(),
  expiresAt: timestamp("expires_at").notNull(),
  token: text("token").notNull().unique(),
  createdAt: timestamp("created_at").notNull(),
  updatedAt: timestamp("updated_at").notNull(),
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
});

export const account = pgTable("account", {
  id: text("id").primaryKey(),
  accountId: text("account_id").notNull(),
  providerId: text("provider_id").notNull(),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  accessToken: text("access_token"),
  refreshToken: text("refresh_token"),
  idToken: text("id_token"),
  accessTokenExpiresAt: timestamp("access_token_expires_at"),
  refreshTokenExpiresAt: timestamp("refresh_token_expires_at"),
  scope: text("scope"),
  password: text("password"),
  createdAt: timestamp("created_at").notNull(),
  updatedAt: timestamp("updated_at").notNull(),
});

export const verification = pgTable("verification", {
  id: text("id").primaryKey(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expiresAt: timestamp("expires_at").notNull(),
  createdAt: timestamp("created_at"),
  updatedAt: timestamp("updated_at"),
});

export const verificationStatusEnum = pgEnum("verification_status", [
  "unverified",
  "verified",
  "documents_received",
]);
export const equipmentStatusEnum = pgEnum("equipment_status", [
  "available",
  "maintenance",
  "inactive",
]);
export const bookingStatusEnum = pgEnum("booking_status", [
  "draft",
  "quoted",
  "confirmed",
  "cancelled",
  "completed",
]);
export const pickupStatusEnum = pgEnum("pickup_status", [
  "not_picked_up",
  "picked_up",
]);
export const returnStatusEnum = pgEnum("return_status", [
  "not_returned",
  "late",
  "returned",
  "damaged_lost",
]);
export const invoiceStatusEnum = pgEnum("invoice_status", [
  "draft",
  "sent",
  "accepted",
  "paid",
  "cancelled",
]);

export const customers = pgTable(
  "customers",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    name: varchar("name", { length: 160 }).notNull(),
    phone: varchar("phone", { length: 40 }).notNull(),
    email: varchar("email", { length: 255 }),
    address: text("address"),
    ktpNumber: varchar("ktp_number", { length: 50 }),
    verificationStatus: verificationStatusEnum("verification_status")
      .notNull()
      .default("unverified"),
    depositAmount: integer("deposit_amount").notNull().default(0),
    collateralNote: text("collateral_note"),
    notes: text("notes"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => ({
    phoneIdx: index("customers_phone_idx").on(table.phone),
  }),
);

export const equipment = pgTable(
  "equipment",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    name: varchar("name", { length: 160 }).notNull(),
    category: varchar("category", { length: 120 }).notNull(),
    code: varchar("code", { length: 80 }).notNull(),
    description: text("description"),
    dailyRate: integer("daily_rate").notNull().default(0),
    status: equipmentStatusEnum("status").notNull().default("available"),
    maintenanceNote: text("maintenance_note"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => ({
    codeIdx: uniqueIndex("equipment_code_idx").on(table.code),
    statusIdx: index("equipment_status_idx").on(table.status),
  }),
);

export const bookings = pgTable(
  "bookings",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    customerId: uuid("customer_id")
      .notNull()
      .references(() => customers.id, { onDelete: "restrict" }),
    rentalStart: timestamp("rental_start").notNull(),
    rentalEnd: timestamp("rental_end").notNull(),
    bookingStatus: bookingStatusEnum("booking_status")
      .notNull()
      .default("draft"),
    pickupStatus: pickupStatusEnum("pickup_status")
      .notNull()
      .default("not_picked_up"),
    returnStatus: returnStatusEnum("return_status")
      .notNull()
      .default("not_returned"),
    notes: text("notes"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => ({
    customerIdx: index("bookings_customer_idx").on(table.customerId),
    periodIdx: index("bookings_period_idx").on(
      table.rentalStart,
      table.rentalEnd,
    ),
    statusIdx: index("bookings_status_idx").on(table.bookingStatus),
  }),
);

export const bookingItems = pgTable(
  "booking_items",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    bookingId: uuid("booking_id")
      .notNull()
      .references(() => bookings.id, { onDelete: "cascade" }),
    equipmentId: uuid("equipment_id")
      .notNull()
      .references(() => equipment.id, { onDelete: "restrict" }),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => ({
    bookingEquipmentIdx: uniqueIndex("booking_items_booking_equipment_idx").on(
      table.bookingId,
      table.equipmentId,
    ),
    equipmentIdx: index("booking_items_equipment_idx").on(table.equipmentId),
  }),
);

export const invoices = pgTable(
  "invoices",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    bookingId: uuid("booking_id")
      .notNull()
      .references(() => bookings.id, { onDelete: "cascade" }),
    number: varchar("number", { length: 80 }).notNull(),
    amount: integer("amount").notNull().default(0),
    status: invoiceStatusEnum("status").notNull().default("draft"),
    notes: text("notes"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => ({
    numberIdx: uniqueIndex("invoices_number_idx").on(table.number),
    bookingIdx: index("invoices_booking_idx").on(table.bookingId),
  }),
);

export const customersRelations = relations(customers, ({ many }) => ({
  bookings: many(bookings),
}));

export const equipmentRelations = relations(equipment, ({ many }) => ({
  bookingItems: many(bookingItems),
}));

export const bookingsRelations = relations(bookings, ({ one, many }) => ({
  customer: one(customers, {
    fields: [bookings.customerId],
    references: [customers.id],
  }),
  items: many(bookingItems),
  invoices: many(invoices),
}));

export const bookingItemsRelations = relations(bookingItems, ({ one }) => ({
  booking: one(bookings, {
    fields: [bookingItems.bookingId],
    references: [bookings.id],
  }),
  equipment: one(equipment, {
    fields: [bookingItems.equipmentId],
    references: [equipment.id],
  }),
}));

export const invoicesRelations = relations(invoices, ({ one }) => ({
  booking: one(bookings, {
    fields: [invoices.bookingId],
    references: [bookings.id],
  }),
}));
