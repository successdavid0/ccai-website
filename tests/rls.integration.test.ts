/**
 * Proves the RLS lockdown (PRD 6.11): the anon key can read neither application
 * rows nor private storage objects, even when they exist. The service role
 * inserts a throwaway row/object, the anon client fails to see it, and the
 * service role cleans up.
 *
 * Requires a migrated + seeded Supabase project. Skips cleanly when the three
 * keys are absent (e.g. CI without secrets), so it never fails for lack of
 * config — run it locally against your project with a .env in place.
 */

import "dotenv/config";
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const ANON = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const SERVICE = process.env.SUPABASE_SERVICE_ROLE_KEY;
const BUCKET = "application-documents";

const configured = Boolean(URL && ANON && SERVICE);

describe.skipIf(!configured)("RLS and storage deny anon (PRD 6.11)", () => {
  let anon: SupabaseClient;
  let service: SupabaseClient;
  const reference = `TEST-RLS-${Date.now()}`;
  const objectPath = `__rls-test__/${Date.now()}.txt`;
  let appId: string | undefined;

  beforeAll(async () => {
    anon = createClient(URL!, ANON!, { auth: { persistSession: false } });
    service = createClient(URL!, SERVICE!, { auth: { persistSession: false } });

    // A real row for anon to be unable to see. Needs the seeded cohort.
    const { data: cohort } = await service
      .from("cohorts")
      .select("id")
      .eq("slug", "decm-nov-2026")
      .single();
    if (!cohort) {
      throw new Error(
        "Cohort decm-nov-2026 not found — run db:migrate and db:seed first.",
      );
    }

    const { data: inserted, error } = await service
      .from("applications")
      .insert({
        cohort_id: cohort.id,
        email: "rls-test@example.com",
        reference,
      })
      .select("id")
      .single();
    if (error) throw error;
    appId = inserted.id;

    await service.storage
      .from(BUCKET)
      .upload(objectPath, new Blob(["rls test"]), { upsert: true });
  });

  afterAll(async () => {
    if (appId) await service.from("applications").delete().eq("id", appId);
    await service.storage.from(BUCKET).remove([objectPath]);
  });

  it("service role sees the row it just inserted", async () => {
    const { data } = await service
      .from("applications")
      .select("id")
      .eq("reference", reference);
    expect(data?.length).toBe(1);
  });

  it("anon cannot read the application row", async () => {
    const { data } = await anon
      .from("applications")
      .select("id")
      .eq("reference", reference);
    expect(data ?? []).toHaveLength(0);
  });

  it("anon cannot download from the private bucket", async () => {
    const { data, error } = await anon.storage
      .from(BUCKET)
      .download(objectPath);
    // Either an explicit error or no payload — never the file contents.
    expect(error || !data).toBeTruthy();
  });
});
