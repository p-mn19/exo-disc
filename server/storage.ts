import { db } from "./db";
import { savedLocations, stars, type InsertSavedLocation, type SavedLocation, type Star } from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  getLocations(): Promise<SavedLocation[]>;
  createLocation(location: InsertSavedLocation): Promise<SavedLocation>;
  deleteLocation(id: number): Promise<void>;
  
  getStars(): Promise<Star[]>;
  insertStar(star: Omit<Star, "id">): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getLocations(): Promise<SavedLocation[]> {
    return await db.select().from(savedLocations);
  }

  async createLocation(location: InsertSavedLocation): Promise<SavedLocation> {
    const [newLocation] = await db.insert(savedLocations).values(location).returning();
    return newLocation;
  }

  async deleteLocation(id: number): Promise<void> {
    await db.delete(savedLocations).where(eq(savedLocations.id, id));
  }

  async getStars(): Promise<Star[]> {
    return await db.select().from(stars);
  }
  
  async insertStar(star: Omit<Star, "id">): Promise<void> {
    await db.insert(stars).values(star);
  }
}

export const storage = new DatabaseStorage();
