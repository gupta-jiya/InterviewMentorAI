import { neon, HTTPTransactionOptions } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

const URL = process.env.NEXT_PUBLIC_DRIZZLE_DATABASE_URL as string;

if (!URL) {
  console.error("NEXT_PUBLIC_DRIZZLE_DATABASE_URL is not set");
  throw new Error("Database URL is required");
}

console.log("Database URL length:", URL.length);
console.log("Database URL starts with:", URL.substring(0, 20) + "...");

let db: any;

try {
  const sql = neon(URL);
  db = drizzle(sql, { schema });
} catch (error) {
  console.error("Failed to initialize database connection:", error);
  throw error;
}

export { db };
