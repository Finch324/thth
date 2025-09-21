import { sql } from "drizzle-orm";
import { pgTable, text, varchar, decimal, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const cryptocurrencies = pgTable("cryptocurrencies", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  symbol: text("symbol").notNull().unique(),
  name: text("name").notNull(),
  price: decimal("price", { precision: 18, scale: 8 }).notNull(),
  change24h: decimal("change_24h", { precision: 8, scale: 2 }).notNull(),
  volume24h: decimal("volume_24h", { precision: 18, scale: 2 }).notNull(),
  marketCap: decimal("market_cap", { precision: 18, scale: 2 }),
  lastUpdated: timestamp("last_updated").defaultNow(),
});

export const p2pListings = pgTable("p2p_listings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  cryptoSymbol: text("crypto_symbol").notNull(),
  fiatCurrency: text("fiat_currency").notNull(),
  price: decimal("price", { precision: 18, scale: 2 }).notNull(),
  minLimit: decimal("min_limit", { precision: 18, scale: 2 }).notNull(),
  maxLimit: decimal("max_limit", { precision: 18, scale: 2 }).notNull(),
  available: decimal("available", { precision: 18, scale: 8 }).notNull(),
  paymentMethods: text("payment_methods").array().notNull(),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const orders = pgTable("orders", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  symbol: text("symbol").notNull(),
  type: text("type").notNull(), // 'buy' | 'sell'
  orderType: text("order_type").notNull(), // 'market' | 'limit'
  price: decimal("price", { precision: 18, scale: 8 }),
  quantity: decimal("quantity", { precision: 18, scale: 8 }).notNull(),
  total: decimal("total", { precision: 18, scale: 8 }).notNull(),
  status: text("status").notNull().default('pending'), // 'pending' | 'filled' | 'cancelled'
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  email: true,
  password: true,
});

export const insertCryptoSchema = createInsertSchema(cryptocurrencies).omit({
  id: true,
  lastUpdated: true,
});

export const insertP2PListingSchema = createInsertSchema(p2pListings).omit({
  id: true,
  createdAt: true,
});

export const insertOrderSchema = createInsertSchema(orders).omit({
  id: true,
  createdAt: true,
  status: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertCrypto = z.infer<typeof insertCryptoSchema>;
export type Cryptocurrency = typeof cryptocurrencies.$inferSelect;
export type InsertP2PListing = z.infer<typeof insertP2PListingSchema>;
export type P2PListing = typeof p2pListings.$inferSelect;
export type InsertOrder = z.infer<typeof insertOrderSchema>;
export type Order = typeof orders.$inferSelect;
