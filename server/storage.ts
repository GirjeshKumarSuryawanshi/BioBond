import { type Biodata, type InsertBiodata } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getBiodata(id: string): Promise<Biodata | undefined>;
  createBiodata(biodata: InsertBiodata): Promise<Biodata>;
  updateBiodata(id: string, biodata: Partial<InsertBiodata>): Promise<Biodata | undefined>;
  getAllBiodata(): Promise<Biodata[]>;
}

export class MemStorage implements IStorage {
  private biodata: Map<string, Biodata>;

  constructor() {
    this.biodata = new Map();
  }

  async getBiodata(id: string): Promise<Biodata | undefined> {
    return this.biodata.get(id);
  }

  async createBiodata(insertBiodata: InsertBiodata): Promise<Biodata> {
    const id = randomUUID();
    const biodata: Biodata = { 
      ...insertBiodata, 
      id,
      createdAt: new Date().toISOString()
    };
    this.biodata.set(id, biodata);
    return biodata;
  }

  async updateBiodata(id: string, updateData: Partial<InsertBiodata>): Promise<Biodata | undefined> {
    const existing = this.biodata.get(id);
    if (!existing) return undefined;
    
    const updated: Biodata = { ...existing, ...updateData };
    this.biodata.set(id, updated);
    return updated;
  }

  async getAllBiodata(): Promise<Biodata[]> {
    return Array.from(this.biodata.values());
  }
}

export const storage = new MemStorage();
