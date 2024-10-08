/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
import { sql } from "drizzle-orm";
import dotenv from "dotenv";

dotenv.config();

import { db } from "~/server/db";

if (!("POSTGRES_URL" in process.env))
  throw new Error("POSTGRES_URL not found on .env");

async function resetDatabase() {
  // Initialize Drizzle with Vercel Postgres
  console.log("Resetting database...");
  const start = Date.now();

  const query = sql`
    -- Delete all tables
    DO $$ DECLARE
        r RECORD;
    BEGIN
        FOR r IN (SELECT tablename FROM pg_tables WHERE schemaname = current_schema()) LOOP
            EXECUTE 'DROP TABLE IF EXISTS ' || quote_ident(r.tablename) || ' CASCADE';
        END LOOP;
    END $$;
    
    -- Delete enums
    DO $$ DECLARE
        r RECORD;
    BEGIN
        FOR r IN (select t.typname as enum_name
        from pg_type t 
            join pg_enum e on t.oid = e.enumtypid  
            join pg_catalog.pg_namespace n ON n.oid = t.typnamespace
        where n.nspname = current_schema()) LOOP
            EXECUTE 'DROP TYPE IF EXISTS ' || quote_ident(r.enum_name);
        END LOOP;
    END $$;
    `;

  await db.execute(query);

  const end = Date.now();
  console.log("✅ Reset finished");
  console.log(`Time taken: ${end - start}ms`);
  console.log("");
  process.exit(0);
}

resetDatabase().catch((err) => {
  console.error("❌ Reset failed");
  console.error(err);
  process.exit(1);
});
