import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const biodata = pgTable("biodata", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  // Personal Details
  fullName: text("full_name").notNull(),
  dateOfBirth: text("date_of_birth"),
  gender: text("gender"),
  height: text("height"),
  bloodGroup: text("blood_group"),
  religion: text("religion"),
  caste: text("caste"),
  subcaste: text("subcaste"),
  motherTongue: text("mother_tongue"),
  maritalStatus: text("marital_status"),
  address: text("address"),
  phone: text("phone"),
  email: text("email"),
  
  // Educational & Professional
  education: text("education"),
  occupation: text("occupation"),
  company: text("company"),
  income: text("income"),
  
  // Family Details
  fatherName: text("father_name"),
  fatherOccupation: text("father_occupation"),
  motherName: text("mother_name"),
  motherOccupation: text("mother_occupation"),
  siblings: text("siblings"),
  
  // Lifestyle & Preferences
  hobbies: text("hobbies"),
  expectations: text("expectations"),
  
  // Photo and Template
  photoUrl: text("photo_url"),
  template: text("template").default("classic"),
  
  createdAt: text("created_at").default(sql`now()`),
});

export const insertBiodataSchema = createInsertSchema(biodata).omit({
  id: true,
  createdAt: true,
});

export type InsertBiodata = z.infer<typeof insertBiodataSchema>;
export type Biodata = typeof biodata.$inferSelect;
