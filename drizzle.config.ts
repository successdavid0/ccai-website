import "dotenv/config";
import { defineConfig } from "drizzle-kit";

/**
 * drizzle-kit reads this for `db:generate` (SQL from schema, offline) and
 * `db:push`. Migrations are applied by `db:migrate` (db/migrate.ts) using the
 * same DATABASE_URL. Prefer the pooled URL; drizzle-kit also works with the
 * direct (5432) connection if the pooler blocks DDL.
 */
export default defineConfig({
  schema: "./db/schema.ts",
  out: "./db/migrations",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL ?? "",
  },
  casing: "snake_case",
  verbose: true,
  strict: true,
});
