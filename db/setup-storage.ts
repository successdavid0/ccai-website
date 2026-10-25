/**
 * Create the private `application-documents` storage bucket (PRD 6.5, T04).
 *
 * Run with `npm run db:setup-storage`. Idempotent. Uses the service role, which
 * bypasses storage RLS; the bucket is created with `public: false` so anon
 * requests get no public URL and, with no permissive policy on storage.objects,
 * cannot read objects either (proven in tests/rls.integration.test.ts).
 */

import "dotenv/config";
import { createClient } from "@supabase/supabase-js";

export const DOCUMENTS_BUCKET = "application-documents";

async function main() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) {
    throw new Error(
      "NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY must be set. See .env.example.",
    );
  }

  const supabase = createClient(url, serviceKey, {
    auth: { persistSession: false },
  });

  const { data: existing } = await supabase.storage.getBucket(DOCUMENTS_BUCKET);
  if (existing) {
    console.log(`Bucket "${DOCUMENTS_BUCKET}" already exists.`);
    return;
  }

  const { error } = await supabase.storage.createBucket(DOCUMENTS_BUCKET, {
    public: false,
  });
  if (error) throw error;
  console.log(`Created private bucket "${DOCUMENTS_BUCKET}".`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
