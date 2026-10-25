/**
 * Seed the DECM programme and the November 2026 intake (PRD T04).
 *
 * Run with `npm run db:seed` after `npm run db:migrate`. Idempotent: it upserts
 * by slug, so re-running is safe.
 *
 * Dates and fees are TODO_CLIENT placeholders — the client has not confirmed
 * the exact schedule, tuition or application fee (PRD 1.4). The month window
 * ("November 2026 to January 2027") is from the flyer; the precise dates are
 * still provisional. The admin cohort editor (PRD 6.10) is where these get set
 * for real; seeding just gives the app a row to render against.
 */

import "dotenv/config";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { DECM } from "../content/programmes/decm";
import { isTodoClient } from "../content/todo";
import { cohorts, programmes } from "./schema";

/** NOT NULL text columns can't hold a marker, so render the gap as visible copy. */
const certificationStatement = isTodoClient(DECM.certification)
  ? `TODO_CLIENT — ${DECM.certification.note}`
  : DECM.certification;

async function main() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set. See .env.example.");

  const sql = postgres(url, { max: 1, prepare: false });
  const db = drizzle(sql);

  try {
    const [programme] = await db
      .insert(programmes)
      .values({
        slug: DECM.slug,
        code: "DECM",
        title: DECM.title,
        strapline: DECM.strapline,
        summary: DECM.strapline,
        durationLabel: "3 months",
        mode: "Online",
        certificationStatement,
        isPublished: false, // stays unpublished until the client confirms content
      })
      .onConflictDoUpdate({
        target: programmes.slug,
        set: {
          title: DECM.title,
          strapline: DECM.strapline,
          certificationStatement,
        },
      })
      .returning();

    await db
      .insert(cohorts)
      .values({
        programmeId: programme.id,
        slug: "decm-nov-2026",
        name: "November 2026 intake",
        yymm: "2611",
        startsOn: "2026-11-01", // TODO_CLIENT: exact start date
        endsOn: "2027-01-31", // TODO_CLIENT: exact end date
        applicationsOpenAt: new Date("2026-10-01T00:00:00Z"), // TODO_CLIENT: open date
        applicationsCloseAt: new Date("2026-10-31T23:59:59Z"), // TODO_CLIENT: close date
        applicationFeeKobo: 0, // TODO_CLIENT: application fee (kobo), or confirm no fee
        tuitionKobo: 0, // TODO_CLIENT: tuition (kobo)
        capacity: null, // TODO_CLIENT: capacity, if any
        seq: 0,
        isOpen: true,
      })
      .onConflictDoNothing({ target: cohorts.slug });

    console.log(
      `Seeded programme "${programme.slug}" and cohort "decm-nov-2026".`,
    );
  } finally {
    await sql.end();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
