# CCAI website — information architecture

> Working copy of PRD section 3. Full wireframes, page specs and flows are in
> `docs/PRD.md` §3; this is the design-flow IA reference.

## 3.1 Sitemap

```
/                                   Home
/programmes                         All programmes (one today; built for many)
/programmes/digital-evangelism-and-christian-media   Programme detail
/admissions                         How to apply, requirements, fees, key dates
/apply                              Online application (programme picker if >1 open cohort)
/apply/[cohortSlug]                 Multi-step application form
/apply/[cohortSlug]/resume          Resume a saved draft (token link from email)
/apply/payment/callback             Paystack return URL (verifies, then redirects)
/apply/submitted                    Confirmation with reference number (ref from signed cookie)
/status                             Check application status (reference + email + one-time code)
/about                              The institute, President's welcome, vision
/contact                            Phone, WhatsApp, email, form
/faq                                Questions and answers
/privacy                            Privacy notice (NDPA 2023)
/terms                              Terms of application
/admin                              Staff only: dashboard
/admin/applications                 List with filters
/admin/applications/[id]            Review one application
/admin/cohorts                      Cohort dates, fees, open/close
/admin/settings                     Staff users, email templates
```

## 3.2 Navigation

- **Header (desktop):** logo lockup left; links Programme, Admissions, About, FAQ, Contact;
  **Apply now** button right. Transparent over the navy hero; solid white + hairline navy border
  after 24px scroll (background-colour transition 150ms, no movement).
- **Header (mobile):** emblem + "CCAI"; always-visible **Apply** button; menu button opening a
  full-height sheet from the right (drawer easing, 320ms), links at 22px.
- **Floating WhatsApp button:** bottom-right on all public pages except `/apply/*` (inside the
  form, a "Need help?" link opens WhatsApp instead).
- **Footer:** navy + guilloché; columns Institute / Study / Legal; contact block; small print
  with accreditation statement and copyright.

## 3.3 Page specifications

Home sections in order: Hero (headline, body, facts line, primary/secondary actions, Mark 16:15
caption, globe) → Why this programme → Curriculum spread → Who should enrol → Schedule and
delivery → Fees → Certification → Faculty → FAQ → Closing call. Hero text is left-aligned and the
`<h1>` is the LCP element; the globe never sits behind text (appears below text on mobile).

Programme detail: full-depth hero, overview, curriculum spread, who should enrol, schedule,
fees/payment, certification, faculty, FAQ, key dates, Apply button, status link; mobile sticky
Apply bar; `Course` JSON-LD; dynamic OG image.

Apply: 7-step stepper; mobile sticky Back/Continue bar (56px) + autosave status; desktop step rail.
Submitted: success seal + reference + next steps + download acknowledgement. Status: reference +
email → 6-digit code → timeline. Admin: list with filters + detail (answers, photo, documents via
5-min signed URLs, status dialog previewing the email, notes, activity log).

## 3.4 Key user flows

Flyer → Home/Programme → Start application → Step 1 Programme → Step 2 Personal (draft saved on
server) → Steps 3–5 → Step 6 Documents → Step 7 Review + declaration → {fee? Paystack → verify} →
Submit → Submitted (seal + email + PDF) → Officer reviews → Admitted / More info (→ /status upload
→ review) / Waitlisted / Not admitted.

## 3.5 SEO and sharing

Per-route `metadata` with title template `%s | Classic Care and Affluence Institute`;
`EducationalOrganization` JSON-LD on Home, `Course` + `hasCourseInstance` on the programme page;
dynamic OG image for the programme page (navy, gold emblem, title, dates — matters for WhatsApp);
`sitemap.ts`, `robots.ts` disallowing `/admin`, `/apply/*/resume`, `/status`.
