import { pgTable, text, boolean, serial, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const servicesItemsTable = pgTable("services_items", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull().default(""),
  icon: text("icon").notNull().default("Star"),
  price: text("price"),
  displayOrder: integer("display_order").notNull().default(0),
  active: boolean("active").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export const insertServiceItemSchema = createInsertSchema(servicesItemsTable).omit({ id: true, createdAt: true, updatedAt: true });
export type InsertServiceItem = z.infer<typeof insertServiceItemSchema>;
export type ServiceItemRecord = typeof servicesItemsTable.$inferSelect;
