/**
 * The application's database client (PRD 6.11).
 *
 * `server-only` makes an accidental client-bundle import a build error — this
 * holds the service-role connection and must never reach the browser.
 *
 * Uses the **pooled** `DATABASE_URL` (Supabase transaction pooler, port 6543).
 * Transaction-mode pooling does not support prepared statements, so
 * `prepare: false` is required. The connection is memoised across hot reloads
 * in development to avoid exhausting the pool.
 */

import "server-only";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error(
    "DATABASE_URL is not set. Use the Supabase pooled connection string " +
      "(transaction pooler, port 6543). See .env.example.",
  );
}

const globalForDb = globalThis as unknown as {
  __ccaiSql?: ReturnType<typeof postgres>;
};

const client =
  globalForDb.__ccaiSql ?? postgres(connectionString, { prepare: false });

if (process.env.NODE_ENV !== "production") {
  globalForDb.__ccaiSql = client;
}

export const db = drizzle(client, { schema });

export { schema };
