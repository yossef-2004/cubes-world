import { boolean, integer, jsonb, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export type OrderItem = {
  slug: string;
  name: string;
  qty: number;
};

/** أقسام المنتجات */
export const categories = pgTable("categories", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  tagline: text("tagline"),
  cover: text("cover"),
  color: text("color"),
});

/** منتجات المتجر */
export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  category_id: integer("category_id").references(() => categories.id),
  price: integer("price"),
  pieces: integer("pieces"),
  age: text("age"),
  specs: jsonb("specs"),
  featured: boolean("featured").default(false),
  cover: text("cover"),
});

/** طلبات الزبائن (طلب شراء/استفسار يتم تأكيده عبر التواصل) */
export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  ref: text("ref").notNull().unique(),
  customerName: text("customer_name").notNull(),
  phone: text("phone").notNull(),
  city: text("city"),
  notes: text("notes"),
  items: jsonb("items").$type<OrderItem[]>().notNull(),
  totalQty: integer("total_qty").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
