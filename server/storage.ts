
import { db } from "./db";
import { updates, type Update, type InsertUpdate } from "@shared/schema";
import { desc } from "drizzle-orm";

export interface IStorage {
  getUpdates(): Promise<Update[]>;
  createUpdate(update: InsertUpdate): Promise<Update>;
}

export class DatabaseStorage implements IStorage {
  async getUpdates(): Promise<Update[]> {
    return await db.select().from(updates).orderBy(desc(updates.createdAt));
  }

  async createUpdate(insertUpdate: InsertUpdate): Promise<Update> {
    const [update] = await db.insert(updates).values(insertUpdate).returning();
    return update;
  }
}

export const storage = new DatabaseStorage();
