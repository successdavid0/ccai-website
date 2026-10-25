# CCAI website — build task checklist

Work top to bottom. Full prompts and "done when" criteria live in `docs/PRD.md`
section 9. Paste the Master Context Prompt (PRD Appendix A) at the start of every
new coding-agent session, then the task's prompt.

## Release 1: Admissions live

- [x] **T00. Bootstrap docs** — `docs/PRD.md` + `.design/ccai-website/` split files.
- [x] **T01. Scaffold, tooling, tokens, fonts** — Next.js 16, Tailwind v4, ESLint,
      Prettier, Vitest, Playwright; `globals.css` (PRD 4.6), `fonts.ts`,
      `content/site.ts`, CI workflow, `/dev/tokens` review page.
- [x] **T02. Layout shell** — header (navy-over-hero→solid-white, M6), Radix sheet
      mobile menu (M7), footer with guilloché, floating WhatsApp button; a11y +
      Playwright tests (focus trap/return).
- [x] **T03. Content layer and seed** — `content/programmes/decm.ts`, TODO_CLIENT
      markers, `/dev/content-gaps` page.
- [x] **T04. Database, storage, RLS** — Drizzle schema (PRD 6.11), migrations, private
      bucket, seed, anon-denied integration test. _Code complete + typecheck/lint/unit
      pass; live anon-denied test still to be run against the real Supabase project
      (needs `.env`)._
- [x] **T05. Home page (R1, static poster hero)** — sections per PRD 3.3/8.1, M1 load
      sequence, JSON-LD, Lighthouse mobile 90+.
- [x] **T06. Curriculum spread and programme page** — spread (M9, M10), Course JSON-LD,
      OG image.
- [x] **T07. Admissions, FAQ, About, Contact, legal** — draft copy, TODO_CLIENT,
      contact form (Turnstile + Resend). _Pages, Radix FAQ, Turnstile verify,
      Resend email, rate limit all built; typecheck/lint/tests/build green.
      Legal pages are typed content (not MDX) to share the TODO_CLIENT gap
      machinery. Turnstile/Resend degrade gracefully in dev and need keys set in
      prod; rate limit is in-memory pending Upstash in T15._
- [ ] **T08. Application stepper shell** — 7-step nav, progress, step rail, error
      summary, focus mgmt, autosave, M11/M12.
- [ ] **T09. Steps 1 to 5: fields and validation** — all fields per PRD 6.2, Zod
      schemas, `saveDraft` from Step 2.
- [ ] **T10. Step 6: document uploads** — direct-to-storage signed URLs, compression,
      magic-byte verification.
- [ ] **T11. Step 7: review, consent, submit, reference** — submit transaction, unique
      references under concurrency.
- [ ] **T12. Application fee with Paystack** (only if the client confirms a fee) —
      callback + webhook, idempotent.
- [ ] **T13. Emails and acknowledgement PDF** — Resend/React Email, acknowledgement PDF.
- [ ] **T14. Admin portal** — magic-link auth, list/filter/review, document viewer,
      status emails, notes, CSV export, audit log.
- [ ] **T15. SEO, analytics, monitoring, security headers** — metadata, sitemap, robots,
      OG images, analytics, Sentry, CSP.
- [ ] **T16. R1 QA and launch** — launch checklist (PRD 10.2), e2e, axe, Lighthouse CI.

## Release 2: Experience

- [ ] **T17. Land-points pipeline** — `scripts/build-land-points.ts`, `land-points.bin`.
- [ ] **T18. Globe scene** — R3F scene per PRD 5.2.
- [ ] **T19. Globe integration, tiers, poster** — `HeroGlobe.tsx`, `useGlobeTier`, poster.
- [ ] **T20. Motion pass** — audit against PRD 5.1; Before/After/Why table.
- [ ] **T21. Success seal** — `Seal.tsx` + submitted page sequence (PRD 5.4).
- [ ] **T22. Status tracker with one-time code** — `/status` (PRD 6.9).
- [ ] **T23. Save and finish later** — resume links, deadline reminder cron.
- [ ] **T24. Admission letter and tuition payment** — offer flow (PRD 6.8, 6.10).
- [ ] **T25. Design review (Phase 7)** — screenshots + `DESIGN_REVIEW.md`.
