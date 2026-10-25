/**
 * Apply generated migrations to Supabase. Run with `npm run db:migrate`.
 *
 * Uses a dedicated single-connection client (`max: 1`) as the migrator
 * recommends, separate from the pooled app client in db/index.ts. Point
 * DATABASE_URL at the pooled connection; if the pooler rejects DDL, use the
 * direct connection (port 5432) for this command only.
 */

import "dotenv/config";
import { drizzle } from "drizzle-orm/postgres-js";
import { migrate } from "drizzle-orm/postgres-js/migrator";
import postgres from "postgres";

async function main() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set. See .env.example.");

  const sql = postgres(url, { max: 1, prepare: false });
  try {
    await migrate(drizzle(sql), { migrationsFolder: "./db/migrations" });
    console.log("Migrations applied.");
  } finally {
    await sql.end();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
