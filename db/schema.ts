/**
 * Database schema (PRD 6.11), Drizzle + Postgres.
 *
 * Every table calls `.enableRLS()` with **no** policies for `anon` or
 * `authenticated` (PRD 6.11): all access goes through server code using the
 * Supabase service role, which enforces staff roles itself. The generated
 * migration therefore ships `ALTER TABLE ... ENABLE ROW LEVEL SECURITY` for
 * each table and never a policy. See `tests/rls.integration.test.ts` for the
 * anon-denied proof.
 */

import {
  pgTable,
  pgEnum,
  uuid,
  text,
  integer,
  boolean,
  timestamp,
  jsonb,
  date,
  bigint,
  uniqueIndex,
  index,
} from "drizzle-orm/pg-core";

export const appStatus = pgEnum("app_status", [
  "draft",
  "submitted",
  "under_review",
  "more_info_requested",
  "admitted",
  "waitlisted",
  "not_admitted",
  "accepted",
  "enrolled",
  "withdrawn",
  "abandoned",
]);
export const docKind = pgEnum("doc_kind", [
  "passport_photo",
  "qualification",
  "cv",
  "recommendation",
  "other",
  "requested",
]);
export const payPurpose = pgEnum("pay_purpose", ["application_fee", "tuition"]);
export const payStatus = pgEnum("pay_status", [
  "pending",
  "success",
  "failed",
  "abandoned",
]);
export const staffRole = pgEnum("staff_role", ["owner", "reviewer", "viewer"]);

export const programmes = pgTable("programmes", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: text("slug").notNull().unique(),
  code: text("code").notNull(), // "DECM"
  title: text("title").notNull(),
  strapline: text("strapline"),
  summary: text("summary"),
  durationLabel: text("duration_label").notNull(), // "3 months"
  mode: text("mode").notNull(), // "Online"
  certificationStatement: text("certification_statement").notNull(),
  isPublished: boolean("is_published").notNull().default(false),
}).enableRLS();

export const cohorts = pgTable("cohorts", {
  id: uuid("id").primaryKey().defaultRandom(),
  programmeId: uuid("programme_id")
    .notNull()
    .references(() => programmes.id),
  slug: text("slug").notNull().unique(), // "decm-nov-2026"
  name: text("name").notNull(), // "November 2026 intake"
  yymm: text("yymm").notNull(), // "2611"
  startsOn: date("starts_on").notNull(),
  endsOn: date("ends_on").notNull(),
  applicationsOpenAt: timestamp("applications_open_at", {
    withTimezone: true,
  }).notNull(),
  applicationsCloseAt: timestamp("applications_close_at", {
    withTimezone: true,
  }).notNull(),
  applicationFeeKobo: bigint("application_fee_kobo", { mode: "number" })
    .notNull()
    .default(0),
  tuitionKobo: bigint("tuition_kobo", { mode: "number" }).notNull(),
  capacity: integer("capacity"),
  seq: integer("seq").notNull().default(0),
  isOpen: boolean("is_open").notNull().default(true),
}).enableRLS();

export const applications = pgTable(
  "applications",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    cohortId: uuid("cohort_id")
      .notNull()
      .references(() => cohorts.id),
    reference: text("reference").unique(), // set on submit
    status: appStatus("status").notNull().default("draft"),
    title: text("title"),
    surname: text("surname"),
    firstName: text("first_name"),
    otherNames: text("other_names"),
    certificateName: text("certificate_name"),
    email: text("email").notNull(),
    phone: text("phone"),
    whatsapp: text("whatsapp"),
    country: text("country"),
    state: text("state"),
    role: text("role"),
    answers: jsonb("answers")
      .$type<Record<string, unknown>>()
      .notNull()
      .default({}), // all other step data
    currentStep: integer("current_step").notNull().default(1),
    consentProcessingAt: timestamp("consent_processing_at", {
      withTimezone: true,
    }),
    consentMarketing: boolean("consent_marketing").notNull().default(false),
    submittedAt: timestamp("submitted_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => [
    index("app_cohort_status_idx").on(t.cohortId, t.status),
    index("app_email_idx").on(t.email),
  ],
).enableRLS();

export const applicationDocuments = pgTable("application_documents", {
  id: uuid("id").primaryKey().defaultRandom(),
  applicationId: uuid("application_id")
    .notNull()
    .references(() => applications.id, { onDelete: "cascade" }),
  kind: docKind("kind").notNull(),
  storagePath: text("storage_path").notNull(),
  originalName: text("original_name").notNull(),
  mimeType: text("mime_type").notNull(),
  sizeBytes: integer("size_bytes").notNull(),
  sha256: text("sha256").notNull(),
  uploadedAt: timestamp("uploaded_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
}).enableRLS();

export const payments = pgTable(
  "payments",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    applicationId: uuid("application_id")
      .notNull()
      .references(() => applications.id),
    purpose: payPurpose("purpose").notNull(),
    amountKobo: bigint("amount_kobo", { mode: "number" }).notNull(),
    currency: text("currency").notNull().default("NGN"),
    provider: text("provider").notNull().default("paystack"),
    providerReference: text("provider_reference"),
    status: payStatus("status").notNull().default("pending"),
    paidAt: timestamp("paid_at", { withTimezone: true }),
    raw: jsonb("raw"),
  },
  (t) => [uniqueIndex("pay_provider_ref_idx").on(t.providerReference)],
).enableRLS();

export const statusEvents = pgTable("status_events", {
  id: uuid("id").primaryKey().defaultRandom(),
  applicationId: uuid("application_id")
    .notNull()
    .references(() => applications.id, { onDelete: "cascade" }),
  fromStatus: appStatus("from_status"),
  toStatus: appStatus("to_status").notNull(),
  actorStaffId: uuid("actor_staff_id"),
  noteToApplicant: text("note_to_applicant"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
}).enableRLS();

export const internalNotes = pgTable("internal_notes", {
  id: uuid("id").primaryKey().defaultRandom(),
  applicationId: uuid("application_id")
    .notNull()
    .references(() => applications.id, { onDelete: "cascade" }),
  staffId: uuid("staff_id").notNull(),
  body: text("body").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
}).enableRLS();

export const staffUsers = pgTable("staff_users", {
  id: uuid("id").primaryKey(), // = auth.users.id
  email: text("email").notNull().unique(),
  name: text("name").notNull(),
  role: staffRole("role").notNull().default("reviewer"),
  isActive: boolean("is_active").notNull().default(true),
}).enableRLS();

export const tokens = pgTable("tokens", {
  // resume links and status codes
  id: uuid("id").primaryKey().defaultRandom(),
  applicationId: uuid("application_id")
    .notNull()
    .references(() => applications.id, { onDelete: "cascade" }),
  purpose: text("purpose").notNull(), // "resume" | "status_code"
  tokenHash: text("token_hash").notNull(),
  attempts: integer("attempts").notNull().default(0),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  usedAt: timestamp("used_at", { withTimezone: true }),
}).enableRLS();

export const auditLog = pgTable("audit_log", {
  id: uuid("id").primaryKey().defaultRandom(),
  staffId: uuid("staff_id"),
  action: text("action").notNull(), // "view_document", "export_csv", "change_status", ...
  target: text("target"),
  meta: jsonb("meta"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
}).enableRLS();
