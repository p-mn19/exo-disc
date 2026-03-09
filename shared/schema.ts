import { pgTable, text, serial, doublePrecision } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const savedLocations = pgTable("saved_locations", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  latitude: doublePrecision("latitude").notNull(),
  longitude: doublePrecision("longitude").notNull(),
});

export const insertSavedLocationSchema = createInsertSchema(savedLocations).omit({ id: true });
export type SavedLocation = typeof savedLocations.$inferSelect;
export type InsertSavedLocation = z.infer<typeof insertSavedLocationSchema>;

export const stars = pgTable("stars", {
  id: serial("id").primaryKey(),
  hipId: serial("hip_id"), // Hipparcos ID
  name: text("name"),
  ra: doublePrecision("ra").notNull(), // Right Ascension
  dec: doublePrecision("dec").notNull(), // Declination
  mag: doublePrecision("mag").notNull(), // Magnitude
  constellation: text("constellation"),
});

export const insertStarSchema = createInsertSchema(stars).omit({ id: true });
export type Star = typeof stars.$inferSelect;
export type InsertStar = z.infer<typeof insertStarSchema>;
