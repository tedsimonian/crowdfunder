import { sql } from "@vercel/postgres";
import { drizzle } from "drizzle-orm/vercel-postgres";
import { migrate } from "drizzle-orm/vercel-postgres/migrator";
import * as schema from "./schema";

export default async function Component() {
  // Initialize Drizzle with Vercel Postgres
  const db = drizzle(sql, { schema });

  try {
    // Step 1: Drop all existing tables
    console.log("Dropping all existing tables...");
    const tables = await sql`
      SELECT tablename FROM pg_tables WHERE schemaname = 'public'
    `;

    for (const table of tables.rows) {
      await sql`DROP TABLE IF EXISTS ${sql(table.tablename)} CASCADE`;
      console.log(`Dropped table: ${table.tablename}`);
    }

    // Step 2: Run migrations to recreate tables based on new schema
    console.log("Running migrations to recreate tables...");
    await migrate(db, { migrationsFolder: "./drizzle" });

    console.log("Database cleaned and new schema applied successfully!");
  } catch (error) {
    console.error("Error cleaning database:", error);
  }

  return null; // This component doesn't render anything
}
