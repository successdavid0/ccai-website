# Classic Care and Affluence Institute: Website Blueprint and PRD

| | |
|---|---|
| **Document** | Product requirements, design system, motion/3D spec and build prompts |
| **Version** | 1.0 (23 October 2026) |
| **Client** | Classic Care and Affluence Institute (President: Prof. Onuh Solomon A.) |
| **First programme** | Professional Postgraduate Diploma in Digital Evangelism and Christian Media |
| **Brief received** | "Please complete the website so I can use it for the program. Let the site include the online admission forms." Plus two assets: the institute logo and the programme flyer. |
| **Stack** | Next.js 16 (App Router, TypeScript), Tailwind CSS v4, Supabase (Postgres, Auth, Storage), Drizzle ORM, React Three Fiber, Motion, Resend, Paystack, Vercel |
| **Build lead** | Snow |

---

## 0. How to use this document

This file is the single source of truth. It follows the design-flow sequence, so each phase builds on the one before it:

```
Phase 1  Grill            → what we know, what we decided, what we must ask the client
Phase 2  Design brief     → purpose, audiences, aesthetic direction
Phase 3  Info architecture→ sitemap, page specs, wireframes, flows
Phase 4  Design tokens    → colour, type, spacing, motion tokens + code
  ↳ Section 5 Motion & 3D spec (hero globe, curriculum spread, success seal)
  ↳ Section 6 Online admission system (form, payments, admin, data model)
  ↳ Section 7 Technical architecture
  ↳ Section 8 Copy deck
Phase 5  Tasks + prompts  → ordered build checklist, one copy-paste prompt per task
Phase 6  Build            → work the task list in order
Phase 7  Design review    → run after something is built (Section 10)
```

When working with an AI coding agent (Claude Code, Cursor, etc.), paste the **Master Context Prompt** in Appendix A at the start of every new session, then paste the prompt for the task you are on. Every task prompt assumes this PRD sits in the repo at `docs/PRD.md`.

### 0.1 Skills applied and what each contributed

| Skill | What it contributed |
|---|---|
| `design-flow` | The whole phase structure, the `.design/ccai-website/` file layout, and the rule that each phase is confirmed before the next. |
| `frontend-design` (both versions) | The two-pass plan-then-critique process in 2.7, the list of generic "AI tells" we refuse to ship, typography rules (line length, no all-caps labels, no single-word accent in headlines), "spend boldness in one place", copywriting rules in Section 8. |
| `front-end-skill` (resolves to `emil-design-eng`) | Every motion value: custom easing curves, durations under 300 ms for UI, `scale(0.97)` press feedback, never animating from `scale(0)`, transform/opacity only, hover gated behind `(hover: hover)`, reduced-motion behaviour, the Before/After review table format in Section 10. |
| `3d-web-experience` | The stack decision (React Three Fiber, because the site is React), performance targets, DPR limits on mobile, WebGL fallback, loading indicator, compressed assets, "OrbitControls must not block scroll". |
| `brand-guidelines` | Used for its **method only** (named colour roles, a heading/body pairing, rules for which colour goes on shapes vs text). Its actual palette and fonts are Anthropic's own brand (orange `#d97757`, Poppins/Lora) and would be wrong for this client, so every value here is sampled from the CCAI logo and flyer instead. |

---

## 1. Phase 1: Grill (shared understanding)

### 1.1 Facts extracted from the two assets

| Item | Source | Value |
|---|---|---|
| Institute name | Logo | Classic Care and Affluence Institute |
| Tagline | Logo / flyer | Leadership, Professional (logo) or Professional Studies (flyer), Global Impact |
| Emblem | Logo | Gold figure in a suit pointing forward, blue globe behind, open book with a navy graduation cap, laurel branches, stepped gold pedestal |
| Programme | Flyer | Professional Postgraduate Diploma in Digital Evangelism and Christian Media |
| Programme strapline | Flyer | Equipping Kingdom Communicators for a Digital World |
| Duration | Flyer | 3 months |
| Mode | Flyer | Online |
| Dates | Flyer | November 2026 to January 2027 |
| Modules (8) | Flyer | Foundations of Digital Evangelism; Christian Media and Communication; Social Media for Kingdom Impact; Content Creation and Storytelling; Video Production and Live Streaming; Managing Online Ministry Platforms; Ethics, AI and Emerging Technologies in Christian Media; Strategic Media Outreach and Global Missions |
| Target applicants (6) | Flyer | Pastors and Church Leaders; Ministers and Evangelists; Christian Media Workers; Youth and Campus Ministers; Communication and Media Enthusiasts; Believers with a passion for reaching the world through digital media |
| Closing line | Flyer | Be part of this strategic training and gain the skills to win souls and advance the Kingdom through digital platforms. |
| Phone | Flyer | 0805 735 0423 (international: +234 805 735 0423) |
| Domain | Flyer | www.classiccareinstitute.org |
| President | Flyer | Prof. Onuh Solomon A. |
| Existing website | Web search, 23 Oct 2026 | Nothing indexed for the domain. Treat as a greenfield build. |

### 1.2 Inconsistencies to resolve with the client

1. **Acronym.** The name reads as CCAI, but the flyer footer says "President, CCAA". The site, emails, reference numbers and certificates need one acronym. This PRD uses **CCAI** as a placeholder everywhere; a single constant (`SITE.acronym`) makes the swap trivial.
2. **Tagline.** "Professional" (logo) vs "Professional Studies" (flyer). Recommend "Professional Studies" because it reads as an academic offer rather than an adjective.
3. **Exact dates.** "November 2026" is a month, not a date. We need the first class date, the application deadline and the admission decision date.

### 1.3 Decisions already made (sensible defaults so building can start today)

| Decision | Default chosen | Why | Easy to reverse? |
|---|---|---|---|
| Framework | Next.js 16 App Router, TypeScript | Requested; Server Actions handle the form without a separate API | No (foundational) |
| Backend | Supabase (Postgres, Auth, private Storage) in an EU region | One vendor for DB, admin login and documents; EU regions are the lowest-latency mainstream option for Nigerian users | Medium |
| ORM | Drizzle | Typed schema, plain SQL migrations | Medium |
| Payments | Paystack (NGN, cards, bank transfer, USSD) | The default gateway for Nigerian institutions; Flutterwave as a fallback | Yes |
| Email | Resend + React Email | Simple DNS setup, templates as React | Yes |
| Hosting | Vercel, functions pinned to `lhr1` or `fra1` (same region as Supabase) | Keeps DB round-trips short | Yes |
| Content | Typed config files + DB for cohorts | One programme today; a CMS is overkill until there are several | Yes (Sanity later) |
| Language | British English spelling ("programme", "enrol") | Matches the flyer and Nigerian academic usage | Yes |
| Theme | Light site with navy "night" sections; no dark-mode toggle in R1 | The brand is navy-and-gold on white; a toggle doubles QA for little gain | Yes |
| 3D | One scene only: the hero globe | Boldness in one place; everything else is calm | Yes |

### 1.4 Questions for the client

**Blocking for Release 1 (admissions live):**

1. Official acronym: CCAI or CCAA?
2. First class date and application closing date.
3. Tuition fee, and whether there is an application fee (amount in NGN, and USD for diaspora applicants if any).
4. Entry requirements. A postgraduate diploma normally requires a first degree or HND. Is that required, or is ministry experience accepted in place of it?
5. What certificate is issued and by whom, and the exact wording for accreditation or recognition (see 1.5).
6. Which email addresses receive new-application alerts, and who may log in to review applications.
7. Official email address (for example `admissions@classiccareinstitute.org`) and access to the domain's DNS.
8. Paystack business account (or permission to open one in the institute's name).
9. How classes run (Zoom, Google Meet, a learning platform, WhatsApp groups) so the admissions page can say so.
10. Physical or postal address, if one is to be published.

**Non-blocking (Release 2):** high-resolution portrait of the President and a short bio; faculty names and photos; testimonials; social media links; refund policy; scholarship or discount schemes; future programmes; a short welcome video.

### 1.5 Honest-claims rule (important)

In Nigeria, degree-level and postgraduate awards are regulated, and applicants (often pastors paying from personal income) will make decisions based on what the site says. The site must:

- State exactly what certificate is awarded and by which body, using wording the client signs off in writing.
- Never imply university or NUC accreditation unless the client provides proof. If there is none, the programme page says it is a professional certificate programme of the institute.
- Keep this statement on the programme page, the admissions page and the admission letter, worded identically.

This protects the client as much as the applicants.

### 1.6 Timeline reality

Today is 23 October 2026 and the intake starts in November. Admissions must be live first; the 3D globe and motion polish can follow a week later without anyone being harmed by their absence.

| Release | Target | Scope |
|---|---|---|
| **R1: Admissions live** | 7 to 10 days | Home (static hero poster), programme page, admissions page, FAQ, contact, full online application with documents, application fee if required, confirmation emails, admin review portal, privacy/terms |
| **R2: Experience** | +7 days | 3D hero globe, motion pass, success-seal moment, application status tracker, resume-draft email, admission letter PDF, tuition payment link |
| **R3: Growth** | Later | More programmes, faculty pages, testimonials, blog/news, WhatsApp/SMS notifications (Termii), CMS |

---

## 2. Phase 2: Design brief

### 2.1 Purpose

The site has one job: turn a person who saw the flyer on WhatsApp into a submitted, complete application in a single sitting on a phone. Its second job is to make a young institute look as credible and established as its emblem promises.

### 2.2 Audiences

| Persona | Context | What they need from the site |
|---|---|---|
| **Pastor Emmanuel, 52**, senior pastor in Makurdi | Got the flyer forwarded in a ministers' WhatsApp group. Mid-range Android, patchy 4G, reads with glasses, not confident with long forms. | Large readable text, plain words, a form that saves as he goes, a phone number and WhatsApp button for reassurance, a clear fee and date. |
| **Grace, 24**, campus fellowship media lead in Lagos | Runs her fellowship's Instagram. Compares programmes, wants to know exactly what she will learn. | The module list in detail, schedule, who teaches, what the certificate says, a fast apply flow. |
| **Rev. Daniel, 40**, Nigerian minister in Houston | Diaspora, pays in USD, different time zone. | Time zone of classes, international payment, proof the institute is real. |
| **Admissions officer** (institute staff) | Reviews applications on a laptop. | A clean list, filters, document viewing, one-click status changes that email the applicant, CSV export. |

### 2.3 Goals and success metrics

| Goal | Metric | Target |
|---|---|---|
| Applications completed | Started-to-submitted rate | 60% or more |
| Mobile-first | Share of submissions from mobile that complete without contacting support | 90% or more |
| Speed on Nigerian networks | LCP on a mid-range Android over 4G (WebPageTest, Lagos or nearest node) | Under 2.5 s |
| Low admin effort | Time to review one application | Under 3 minutes |
| Trust | Bounce rate on programme page | Under 45% |

### 2.4 Aesthetic direction: "Into All the World"

The emblem already tells the story: a figure pointing outward, a globe, an open book, laurels. The programme is about carrying a message from a local pulpit to a global screen. The governing image is **Mark 16:15**, "Go ye into all the world, and preach the gospel to every creature" (KJV, public domain): a message leaving one point and reaching many.

Visually that becomes **gold light travelling across a navy night**:

- **Navy** is the night sky and the institute's seriousness.
- **Gold** is light, the laurel, the certificate seal. It is used as light, not as decoration: it appears where something is being sent, achieved or confirmed.
- **The book** is the curriculum: the module list is laid out like the contents page of a printed Bible, not as a grid of cards.
- **Engraving** (guilloché line patterns, as on certificates and banknotes) gives the "Affluence" and "certificate" feeling without stock photos of graduation caps.

### 2.5 Design principles

1. **One memorable thing.** The hero globe, with gold signal arcs leaving Nigeria for cities around the world, is the only spectacle. Everything else is quiet, disciplined typography.
2. **Readable by a 60-year-old on a cracked screen.** 18 px body minimum, high contrast, 48 px touch targets, plain words.
3. **Every gold element means something.** Gold marks a sent signal, an achievement, a primary action or a confirmation. Never a random stripe.
4. **Credibility through specifics.** Real date, real fees, real module names, a real phone number, the President's name. No vague "world-class" claims.
5. **The form is the product.** The application gets more design attention than the homepage.

### 2.6 What we will not ship

From the frontend-design calibration list, applied to this brief:

- Cream background with terracotta accent; acid-green-on-black; broadsheet hairline layouts.
- Identical rounded cards with the same grey shadow for every section.
- Tracked-out ALL-CAPS eyebrow labels above every heading. (The flyer uses caps labels; the site will not. Caps survive only inside the logo lockup.)
- Headlines with one word coloured or italicised for "emphasis".
- `01 / 02 / 03` markers on things that are not a sequence. (Modules **are** a sequence, so they may be numbered; "Who should enrol" is not, so it is not.)
- Arrows appended to every button label; middle-dot meta strings; monospace for small labels.
- Stock photos of laptops and graduation caps; script fonts (the flyer's script "Professional" stays on the flyer).
- Section-by-section fade-up-on-scroll.

### 2.7 Plan, review against the brief, revise (frontend-design two-pass)

**First-pass plan (what a generic build would do):** white page, navy header, centred hero with the President's photo on the right, a gold "Enrol now" pill, three stat tiles (3 Months / Online / Nov 2026), an 8-card module grid with icons, testimonial carousel, footer.

**Critique:** that is the flyer reflowed into a template. The stat tiles are the default "big number, small label" treatment. The 8-card grid is the SaaS-card kit. Centred hero text is the default. Nothing about it says "message going into all the world".

**Revised plan:**

| Area | Revision | Reason |
|---|---|---|
| Hero | Left-aligned headline on a navy night; the 3D globe sits bottom-right, partly cropped by the viewport, with gold arcs leaving Nigeria | Puts the subject's most characteristic idea (global reach from a local origin) first |
| Facts | Duration, mode and dates set as one quiet sentence-style line under the headline, not tiles | Removes the stat-tile default |
| Modules | A two-page "contents" spread with leader dots, module numbers and month markers; a single page on mobile | Grounded in the book in the emblem; modules really are a sequence |
| Who should enrol | A plain list of roles, each with one line on what they gain | Not cards; this is a list, so it reads as a list |
| President | A portrait with a signed letter-style welcome, set in the display serif | Credibility from a person, not a carousel |
| Texture | Guilloché engraving pattern in the footer and the success screen only | Certificate feeling, used sparingly |

---

## 3. Phase 3: Information architecture

### 3.1 Sitemap

```
/                                   Home
/programmes                         All programmes (one today; built for many)
/programmes/digital-evangelism-and-christian-media
                                    Programme detail
/admissions                         How to apply, requirements, fees, key dates
/apply                              Online application (programme picker if >1 open cohort)
/apply/[cohortSlug]                 Multi-step application form
/apply/[cohortSlug]/resume          Resume a saved draft (token link from email)
/apply/payment/callback             Paystack return URL (verifies, then redirects)
/apply/submitted                    Confirmation with reference number (reads ref from a signed cookie, not the URL)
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

### 3.2 Navigation

**Header (desktop):** logo lockup left (emblem + "Classic Care and Affluence Institute"); links: Programme, Admissions, About, FAQ, Contact; primary button **Apply now** right. Header is transparent over the navy hero and becomes solid white with a hairline navy border once scrolled past 24 px (background-colour transition 150 ms, no movement).

**Header (mobile):** emblem + short name "CCAI"; an **Apply** button always visible; a menu button that opens a full-height sheet from the right (drawer easing, 320 ms) with the same links at 22 px.

**Floating WhatsApp button:** bottom-right on all public pages except `/apply/*` (it would cover form buttons there; inside the form a "Need help?" link in the footer of each step opens WhatsApp instead). Link: `https://wa.me/2348057350423?text=Hello%2C%20I%20have%20a%20question%20about%20the%20Digital%20Evangelism%20diploma`.

**Footer:** navy with guilloché pattern; columns: Institute (About, Contact), Study (Programme, Admissions, Apply, Status), Legal (Privacy, Terms); contact block (phone, WhatsApp, email); small print with accreditation statement and copyright.

### 3.3 Page specifications and wireframes

#### Home `/`

```
DESKTOP (1280)
┌──────────────────────────────────────────────────────────────────────────┐
│ [emblem] Classic Care and Affluence Institute   Programme Admissions … [Apply now] │
├──────────────────────────────────────────────────────────────────────────┤
│ NAVY NIGHT                                                                 │
│                                                ·  ·  .                      │
│  Equipping Kingdom communicators for a           ·  ╭───────╮  ·  ·         │
│  digital world                                   · ╱  GLOBE  ╲   ✦ city     │
│                                                  ·│  arcs ↗  │ ·            │
│  A three-month online Professional               ·╲ from NG ╱  ·           │
│  Postgraduate Diploma in Digital                   ╰───────╯ (cropped)      │
│  Evangelism and Christian Media.                                           │
│                                                                            │
│  3 months, fully online, November 2026 to January 2027                     │
│                                                                            │
│  [Start your application]   See the curriculum                             │
│                                                                            │
│  "Go ye into all the world…" Mark 16:15            (caption, small)         │
├────────────────────────────────────────────────────────────────────────────┤
│ CHAPEL WHITE  Why this programme + President portrait at right with quote    │
├────────────────────────────────────────────────────────────────────────────┤
│ CHAPEL WHITE  The curriculum: contents spread (8 modules, 2 pages)           │
├────────────────────────────────────────────────────────────────────────────┤
│ WHITE  Who should enrol: list of 6 roles with one-line gains                 │
├────────────────────────────────────────────────────────────────────────────┤
│ WHITE  How admission works: 4 numbered steps (it IS a sequence)              │
└──────────────────────────────────────────────────────────────────────────────┘

MOBILE (375)
┌───────────────────────┐
│ [emblem] CCAI [Apply][≡]│
├───────────────────────┤
│ NAVY                  │
│ Applications open…    │
│ Equipping Kingdom     │
│ communicators for a   │
│ digital world         │
│ body (2–3 lines)      │
│ facts line            │
│ [Start your application] (full width)
│ See the curriculum    │
│      ╭─────╮          │
│     │ GLOBE │ (below text, 280px tall, cropped at bottom edge)
│      ╰─────╯          │
├───────────────────────┤
│ …sections stack…      │
└───────────────────────┘
```

Rules: hero text left-aligned and the `<h1>` is the LCP element (renders server-side, no animation delay longer than 120 ms before it is visible). The globe never sits behind text on mobile; it appears below the text.

Home sections in order:

1. **Hero**: headline, body, facts line, primary/secondary actions, Mark 16:15 caption, the globe.
2. **Why this programme**: two short paragraphs on what the programme is and the outcome.
3. **Curriculum spread**: the contents page. Desktop: two facing "pages" with a soft gutter shadow; left page Modules 1 to 4, right page 5 to 8. Each entry: module number, title, a one-line description, leader dots to a month marker (Nov, Dec, Jan; the client confirms the mapping). Clicking an entry expands a short paragraph of topics (accordion, 200 ms).
4. **Who should enrol**: list.
5. **Schedule and delivery**: dates, weekly time commitment, live session days and time (WAT, with a note for other time zones), platform.
6. **Fees**: tuition, application fee if any, what is included, payment options, refund policy link.
7. **Certification**: exact client-approved statement (see 1.5).
8. **Faculty**: President first; others when supplied.
9. **FAQ**: 6 to 8 programme-specific questions.
10. **Closing call**.

```
CURRICULUM SPREAD (desktop)
┌───────────────────────────────┬───────────────────────────────┐
│                               │                               │
│ 1  Foundations of Digital     │ 5  Video Production and       │
│    Evangelism ........... Nov │    Live Streaming ....... Dec │
│ 2  Christian Media and        │ 6  Managing Online Ministry   │
│    Communication ........ Nov │    Platforms ............ Jan │
│ 3  Social Media for Kingdom   │ 7  Ethics, AI and Emerging    │
│    Impact ............... Nov │    Technologies ......... Jan │
│ 4  Content Creation and       │ 8  Strategic Media Outreach   │
│    Storytelling ......... Dec │    and Global Missions .. Jan │
│                               │                               │
│                          iv   │   v                           │
└───────────────────────────────┴───────────────────────────────┘
          (gutter shadow down the centre)
```

#### Programme detail `/programmes/[slug]`

Same sections as the Home curriculum/schedule/fees/certification, in full depth: hero (title, strapline, facts), overview, curriculum spread, who should enrol, schedule and delivery, fees and payment, certification statement, faculty, FAQ, key dates (opens, closes, decisions, classes start), Apply button, "Already applied? Check your status". Mobile sticky Apply bar after the title block. `Course` JSON-LD and a dynamic Open Graph image.

#### Apply `/apply/[cohortSlug]`

```
MOBILE (375)
┌───────────────────────┐
│ ← Save and exit   CCAI│
│ Step 2 of 7           │
│ ▓▓▓▓▓▓░░░░░░░░░░░░░░  │  progress bar
│ Personal details      │
│                       │
│ Title                 │
│ [ Pastor          ▾ ] │
│ Surname               │
│ [                   ] │
│ First name            │
│ [                   ] │
│ …                     │
│                       │
│ Saved on this device  │  (quiet autosave status, aria-live polite)
├───────────────────────┤
│ [ Back ] [ Continue ] │  sticky bottom bar, 56px buttons
│ Need help? WhatsApp us│
└───────────────────────┘
```

Desktop: a right-hand step rail listing all seven steps, completed steps clickable. Progress bar uses `transform: scaleX()`.

#### Submitted `/apply/submitted`

The success seal (see 5.4): a gold engraved seal containing the reference number, the line "Application submitted", what happens next with dates, "We've emailed a copy to [email]", buttons: Download acknowledgement (PDF), Return to homepage.

#### Status `/status`

Reference number + email → a 6-digit code emailed → status timeline (Submitted, Under review, Decision) with the decision and next steps. If "more information requested", shows the officer's note and an upload control.

#### Admin `/admin/applications`

```
┌──────────┬───────────────────────────────────────────────────────────┐
│ CCAI     │ Applications · November 2026 intake ▾        [Export CSV]  │
│          │ [Search name, email, ref]  Status ▾  Country ▾  Paid ▾     │
│ Dashboard├───────────────────────────────────────────────────────────┤
│ Apps     │ Ref            Name          Role        Status     Paid   │
│ Cohorts  │ CCAI-…-0042    Grace A.      Media lead  Submitted  ✓      │
│ Settings │ …                                                          │
└──────────┴───────────────────────────────────────────────────────────┘
Detail page: left = all answers in sections; right = photo, documents
(open in a viewer via 5-minute signed URLs), status control, internal
notes, activity log. Changing status opens a dialog with the email that
will be sent (editable) before confirming.
```

### 3.4 Key user flows

```mermaid
flowchart TD
  A[Sees flyer on WhatsApp] --> B[Home or Programme page]
  B --> C[Start your application]
  C --> D[Step 1 Programme confirmed]
  D --> E[Step 2 Personal details<br/>email captured, draft saved on server]
  E --> F[Steps 3-5 Education, Ministry, Statement and referee]
  F --> G[Step 6 Documents upload]
  G --> H[Step 7 Review and declaration]
  H --> I{Application fee?}
  I -- No --> J[Submit]
  I -- Yes --> K[Paystack checkout] --> L[Server verifies payment] --> J
  J --> M[Submitted page + seal + email with PDF]
  M --> N[Officer reviews]
  N --> O[Admitted]
  N --> P[More info requested]
  P --> Q[Applicant notified by email] --> R[/status upload/] --> N
  O --> S[Not admitted / waitlisted email]
```

### 3.5 SEO and sharing

- `metadata` per route with title template `%s | Classic Care and Affluence Institute`.
- JSON-LD: `EducationalOrganization` on Home; `Course` with `hasCourseInstance` (start/end date, `courseMode: "online"`, offers with price in NGN) on the programme page.
- Dynamic Open Graph image (`opengraph-image.tsx`) for the programme page: navy background, gold emblem, title, dates. This matters because the link will be shared on WhatsApp, which shows the OG image.
- `sitemap.ts`, `robots.ts` (disallow `/admin`, `/apply/*/resume`, `/status`).

---

## 4. Phase 4: Design tokens

### 4.1 Colour

Sampled from the logo and flyer PNGs, then adjusted for accessible contrast.

| Token | Hex | Role | Contrast notes |
|---|---|---|---|
| `--navy-900` "Night" | `#06142F` | Deepest sections, footer | Leaf gold on it: 11.4:1 |
| `--navy-800` "Covenant navy" | `#0A1E46` | Hero, headings, primary text on light | On white: 16.3:1 |
| `--ink` | `#13213A` | Body text on light | On white: 16.1:1 |
| `--slate` | `#55627A` | Secondary text, hints | On white: 6.2:1, on chapel: 5.7:1 |
| `--globe-600` | `#0B5C99` | Links, focus ring, globe body tint | On white: 7.0:1 |
| `--laurel-500` "Laurel gold" | `#C08A33` | Large gold shapes, seal, arcs, primary button fill on navy | On white only 3.0:1, so never for text on white. Navy text on it: 5.4:1 |
| `--laurel-700` "Burnished" | `#8A5B17` | Gold-coloured text on light backgrounds | On white: 5.9:1 |
| `--leaf-300` "Leaf" | `#E7C98C` | Gold text and lines on navy | On navy-800: 10.2:1 |
| `--vellum-100` | `#F3E6C6` | Book-page tint, seal highlight, selection | Navy on it: 13.2:1 |
| `--chapel-50` | `#F5F6F8` | Alternate light section | Cool white (from flyer), deliberately not cream |
| `--white` | `#FFFFFF` | Page | |
| `--altar-red` | `#B3122E` | Errors, closing-date urgency only | On white: 6.9:1 |
| `--line` | `#D9DEE7` | Input borders, hairlines on light | Non-text |

**Usage rules (brand-guidelines method):**

- Text on light: `--ink`, `--navy-800`, `--slate`, `--laurel-700`. Text on navy: white, `--leaf-300`, `--vellum-100`.
- Shapes: navy for structure, laurel gold for meaning (actions, achievements, signals), globe blue for interactive affordances (links, focus).
- Primary button: on light, navy fill with white text; on navy, laurel fill with navy-900 text. Never gold text on a white button.
- Red never decorates. The flyer's red bullets become plain navy markers.

### 4.2 Typography

| Role | Family | Why |
|---|---|---|
| Display (h1, h2, seal, President's letter) | **Libre Caslon Display** (400) | Caslon is the face of English Bible printing and classic institutions; its engraved contrast matches the logo's wedge-serif wordmark without being an all-caps Trajan copy |
| Text and UI (body, h3 and below, forms, buttons, admin) | **Atkinson Hyperlegible Next** (400, 700), fallback Atkinson Hyperlegible | Designed by the Braille Institute for low-vision readers. The audience includes older pastors on small screens, so legibility is a design statement here, not a compromise |

Both load through `next/font/google`, Latin subset, `display: swap`, with metric-matched fallbacks (`adjustFontFallback`). No third family.

> Build note: at scaffold time `next/font/google` did not expose `Atkinson_Hyperlegible_Next`, so `app/fonts.ts` uses the original `Atkinson_Hyperlegible`. Swap to the "Next" family in `app/fonts.ts` when it becomes available; nothing else changes.

**Scale** (major third, 1.25, base 18 px; display sizes fluid):

| Token | Size | Line height | Use |
|---|---|---|---|
| `--text-display` | `clamp(2.6rem, 1.6rem + 4.2vw, 4.75rem)` | 1.04 | Hero h1 (Caslon) |
| `--text-h2` | `clamp(2rem, 1.4rem + 2.2vw, 3rem)` | 1.1 | Section titles (Caslon) |
| `--text-h3` | 1.5rem (27 px) | 1.25 | Atkinson 700 |
| `--text-h4` | 1.25rem | 1.3 | Atkinson 700 |
| `--text-body-lg` | 1.25rem | 1.6 | Lead paragraphs |
| `--text-body` | 1.125rem (18 px) | 1.6 | Body, inputs (prevents iOS zoom) |
| `--text-small` | 1rem | 1.5 | Hints, captions. Never below 16 px |

**Rules:** measure 60 to 68 characters; sentence case everywhere; Caslon headings get `letter-spacing: -0.01em` at display sizes and `text-wrap: balance`; body gets `text-wrap: pretty`; figures in tables use `font-variant-numeric: tabular-nums`; no italic emphasis inside headlines.

### 4.3 Space, layout, shape, depth

- **Spacing scale (4 px base):** 4, 8, 12, 16, 24, 32, 48, 64, 96, 128. Section padding: 96 desktop, 64 mobile.
- **Grid:** 12 columns, 24 px gutters, max width 1200 px, 20 px side padding on mobile. Text blocks left-aligned to column 1; the hero globe breaks the grid to the right edge.
- **Radii carry hierarchy:** 2 px for book pages and document surfaces; 8 px for inputs and buttons; 16 px for dialogs and the admin detail panels; 999 px only for the WhatsApp button and status chips.
- **Elevation (navy-tinted, never grey):**
  - `--shadow-1: 0 1px 2px rgb(10 30 70 / 0.08), 0 2px 8px rgb(10 30 70 / 0.06)` (inputs on focus, sticky bars)
  - `--shadow-2: 0 12px 32px -8px rgb(10 30 70 / 0.22)` (dialogs, the book spread)
  - `--gutter-shadow: linear-gradient(90deg, transparent, rgb(10 30 70 / 0.12) 48%, rgb(10 30 70 / 0.18) 50%, rgb(10 30 70 / 0.12) 52%, transparent)`
- **Focus:** 3 px `--globe-600` outline, 2 px offset, on every interactive element; on navy, `--leaf-300`.
- **Touch targets:** 48 px minimum height for buttons and inputs.

### 4.4 Motion tokens (from emil-design-eng)

```css
--ease-out: cubic-bezier(0.23, 1, 0.32, 1);       /* entering, UI responses */
--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);   /* things moving on screen */
--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);    /* mobile menu sheet */
--dur-press: 140ms;   /* button press */
--dur-fast: 180ms;    /* hover colour, accordion icons */
--dur-ui: 240ms;      /* step changes, dropdowns, accordions */
--dur-sheet: 320ms;   /* drawer, dialog */
--dur-story: 900ms;   /* hero load sequence, seal (rare, first-time moments) */
```

Never `ease-in` on UI. Never `transition: all`. Only `transform`, `opacity`, `clip-path`, `filter` (blur under 8 px) and colours animate.

### 4.5 Imagery and graphic devices

- **Photography:** real photos of the President and, later, real students. No generic stock. The President's portrait is cut out on navy for the About page and sits in a 4:5 frame elsewhere. Ask the client for the original photo used on the flyer at full resolution.
- **Emblem:** request the logo as SVG or a 2000 px+ transparent PNG. Produce three lockups: full (emblem + wordmark + tagline), horizontal (emblem + two-line name, for the header), emblem-only (favicon, seal centre).
- **Guilloché:** generated in code as an SVG (Section 5.5), laurel-700 lines at 10 to 14% opacity on navy-900. Footer and success screen only.
- **Icons:** Lucide at 1.75 px stroke, navy. Used for form affordances (upload, check, phone), not as decoration on content sections.

### 4.6 Token code (`app/globals.css`, Tailwind v4)

```css
@import "tailwindcss";

@theme {
  --color-night: #06142F;
  --color-navy: #0A1E46;
  --color-ink: #13213A;
  --color-slate: #55627A;
  --color-globe: #0B5C99;
  --color-laurel: #C08A33;
  --color-burnished: #8A5B17;
  --color-leaf: #E7C98C;
  --color-vellum: #F3E6C6;
  --color-chapel: #F5F6F8;
  --color-line: #D9DEE7;
  --color-altar: #B3122E;

  --font-display: var(--font-caslon), "Libre Caslon Text", Georgia, serif;
  --font-sans: var(--font-atkinson), "Atkinson Hyperlegible", system-ui, sans-serif;

  --text-display: clamp(2.6rem, 1.6rem + 4.2vw, 4.75rem);
  --text-display--line-height: 1.04;
  --text-h2: clamp(2rem, 1.4rem + 2.2vw, 3rem);
  --text-h2--line-height: 1.1;
  --text-h3: 1.5rem;
  --text-h3--line-height: 1.25;
  --text-lead: 1.25rem;
  --text-lead--line-height: 1.6;
  --text-base: 1.125rem;
  --text-base--line-height: 1.6;

  --radius-page: 2px;
  --radius-control: 8px;
  --radius-panel: 16px;

  --shadow-1: 0 1px 2px rgb(10 30 70 / 0.08), 0 2px 8px rgb(10 30 70 / 0.06);
  --shadow-2: 0 12px 32px -8px rgb(10 30 70 / 0.22);

  --ease-out: cubic-bezier(0.23, 1, 0.32, 1);
  --ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
  --ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);
}

:root {
  --dur-press: 140ms;
  --dur-fast: 180ms;
  --dur-ui: 240ms;
  --dur-sheet: 320ms;
  --dur-story: 900ms;
  color-scheme: light;
}

html { -webkit-text-size-adjust: 100%; }
body {
  background: var(--color-white, #fff);
  color: var(--color-ink);
  font-family: var(--font-sans);
  font-size: var(--text-base);
  line-height: 1.6;
}
h1, h2 { font-family: var(--font-display); font-weight: 400; text-wrap: balance; color: var(--color-navy); }
p { text-wrap: pretty; max-width: 66ch; }
:focus-visible { outline: 3px solid var(--color-globe); outline-offset: 2px; }
.on-night :focus-visible { outline-color: var(--color-leaf); }
::selection { background: var(--color-vellum); color: var(--color-navy); }

.btn { transition: transform var(--dur-press) var(--ease-out), background-color var(--dur-fast) ease; }
.btn:active { transform: scale(0.97); }

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 1ms !important;
    animation-iteration-count: 1 !important;
    transition-property: opacity, color, background-color, border-color !important;
  }
}
```

Fonts (`app/fonts.ts`):

```ts
import { Libre_Caslon_Display, Atkinson_Hyperlegible } from "next/font/google";

export const caslon = Libre_Caslon_Display({
  subsets: ["latin"], weight: "400", display: "swap", variable: "--font-caslon",
});
export const atkinson = Atkinson_Hyperlegible({
  subsets: ["latin"], weight: ["400", "700"], display: "swap", variable: "--font-atkinson",
});
// Swap to Atkinson_Hyperlegible_Next here when next/font exposes it.
```

---

## 5. Motion and 3D experience specification

### 5.1 Motion inventory

Every motion on the site is listed here. If it is not in this table, it does not move. Frequency decides whether something animates at all (emil-design-eng framework).

| # | Moment | Trigger | What moves | Duration and easing | Purpose | Reduced motion |
|---|---|---|---|---|---|---|
| M1 | Hero load sequence | First paint of Home | Headline lines rise 12 px and unclip (`clip-path: inset(0 0 100% 0)` to `inset(0)`), 60 ms stagger; facts line and buttons follow | 520 ms each, `--ease-out`, whole sequence under 900 ms | Single orchestrated entrance; the one "story" moment of text | Instant, no movement |
| M2 | Globe poster to live canvas | Canvas ready | Poster fades out while canvas fades in, both with blur 8 px to 0 | 600 ms, `ease` | Hides the swap from image to WebGL | Static frame, no crossfade blur |
| M3 | Globe signal arcs | Continuous while hero is on screen | Gold pulses travel along arcs from Nigeria; ripples at arrival | See 5.2 | The memorable thing: the message going into all the world | Arcs drawn static at 50% opacity, no pulses |
| M4 | Globe pointer tilt | Mouse move on hover-capable devices | Globe group tilts up to 4 degrees, spring | Spring: stiffness 60, damping 18 | Makes the globe feel alive | Disabled |
| M5 | Globe scroll exit | Scrolling out of hero | Globe drifts down 40 px, rotates 0.5 rad, arcs fade | Scroll-linked | Smooth hand-off to content | Disabled |
| M6 | Header solidifies | Scroll past 24 px | Background colour and border only | 150 ms `ease` | State change | Same (colour only) |
| M7 | Mobile menu sheet | Tap menu | Sheet slides from right (`translateX(100%)` to 0), scrim fades | 320 ms `--ease-drawer`, exit 220 ms | Spatial: it lives at the right | Fade only |
| M8 | Button press | Pointer down | `scale(0.97)` | 140 ms `--ease-out` | Feedback | Same (tiny, not travel) |
| M9 | Curriculum spread settle | Spread enters viewport, once | Right page rotates from `rotateY(-14deg)` to 0 about its left edge; leader dots draw left to right | 700 ms `--ease-out`; dots 500 ms, 40 ms stagger | Shows that the curriculum is a book | None |
| M10 | Accordions (modules, FAQ) | Click | `grid-template-rows: 0fr` to `1fr`; chevron rotates | 240 ms `--ease-out` | Shows what opened | Instant |
| M11 | Form step change | Continue / Back | Outgoing step fades and moves 12 px in the direction of travel; incoming does the reverse | 240 ms `--ease-out` (exit 160 ms) | Spatial consistency between steps | Opacity only |
| M12 | Progress bar | Step change | `transform: scaleX()` from left | 300 ms `--ease-in-out` | State | Instant |
| M13 | Field error appears | Blur or submit with error | Message unclips downward; border colour changes | 180 ms `--ease-out` | Draws the eye without shaking | Colour change only |
| M14 | Upload progress | File uploading | Bar fills `scaleX`; on success a check draws (stroke) | Linear for progress; check 300 ms | Feedback on slow networks | Bar only |
| M15 | Autosave indicator | Draft saved | Text swaps "Saving…" to "Saved on this device"; no movement | 180 ms opacity | Reassurance | Same |
| M16 | Success seal | First view of submitted page | See 5.4 | 1.6 s total | Rare, celebratory, earned | Static seal |
| M17 | Toasts (admin) | Status changed, copied | Enter from bottom 100%, exit same direction | 400 ms `ease`, transitions not keyframes | Spatial consistency | Fade |

Not animated, deliberately: navigation between pages, admin table rows, links, keyboard actions, anything in the admin used dozens of times a day beyond M8 and M17.

### 5.2 The Commission Globe (hero 3D scene)

#### Concept

A navy globe made of tiny gold points for land, lit by a soft gold rim. From a single beacon over Nigeria, gold arcs launch to cities on every continent; a bright pulse travels along each arc and a ring ripples where it lands. It is the emblem's globe and pointing figure turned into motion: one place, sending outward, reaching everywhere. Online study, made visible.

#### Composition

- Desktop: globe diameter about 70% of viewport height, centred at roughly 72% across and 62% down the hero, so its right and bottom edges are cropped by the viewport. Nigeria faces the viewer, slightly left of the globe's centre, so arcs fly up and outward across the visible hemisphere.
- Mobile: globe below the hero text in a 300 px tall band, cropped at the bottom, diameter about 120% of viewport width.
- The globe never sits behind headline text.

#### Stack choice (3d-web-experience decision tree)

React app, need full control of shaders and performance → **React Three Fiber** + `three` + a few `@react-three/drei` imports (`QuadraticBezierLine` or `CubicBezierLine`). No Spline (heavy runtime, less control), no OrbitControls (it would trap scroll and adds nothing here), no post-processing (bloom is faked with additive sprites to save GPU on Android). Pin exact versions at project init that are compatible with React 19 and Next 16.

#### Scene graph

```
<Canvas dpr={tier.dpr} gl={{ antialias: tier==='full', powerPreference: 'low-power', alpha: true }}
        camera={{ fov: 35, position: [0, 0, 3.4] }} frameloop={visible ? 'always' : 'never'}>
  <group ref={world} rotation={faceLatLng(ORIGIN)}>          // Nigeria faces camera
    <GlobeBody radius={1} />                                 // ShaderMaterial, fresnel rim
    <Atmosphere radius={1.12} />                             // BackSide, additive, laurel glow
    <Graticule radius={1.001} step={30} />                   // thin lat/long lines, 12% leaf
    <LandPoints radius={1.003} count={tier.points} />        // THREE.Points, custom shader
    <OriginBeacon latLng={ORIGIN} />                         // additive sprite, slow 2.4 s breathe
    <Arcs origin={ORIGIN} destinations={DESTINATIONS} max={tier.arcs} />
    <Ripples />                                              // pooled RingGeometry meshes
  </group>
</Canvas>
```

No lights are needed; every material is a small custom shader.

#### Data pipeline: land points (build-time script)

`scripts/build-land-points.ts`, run once and commit the output:

1. Load Natural Earth 110 m land from the `world-atlas` package (public domain) and convert with `topojson-client`.
2. Generate a Fibonacci sphere of 60,000 unit vectors.
3. Keep points whose lat/lng falls on land (`d3-geo` `geoContains`). Expect about 17,000.
4. Thin to 12,000 for desktop; write every second point as the lite set (6,000).
5. Flag points inside Nigeria (ISO numeric 566) with a `uint8` attribute so they render brighter.
6. Write `public/3d/land-points.bin`: `Int16` quantised xyz (normalised ±32767) followed by the `Uint8` flags. Size about 80 KB, gzips smaller.

```ts
export function latLngToVec3(lat: number, lng: number, r = 1): [number, number, number] {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  return [-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta)];
}

// Rotate the world group so (lat, lng) faces +Z (the camera).
export function faceLatLng({ lat, lng }: { lat: number; lng: number }): [number, number, number] {
  return [lat * (Math.PI / 180) * 0.8, -(lng + 90) * (Math.PI / 180), 0];
}
```

Verify visually: at load, Nigeria must sit within 15 degrees of the globe's visible centre. Adjust the tilt factor if it does not.

#### Shaders

**Globe body (fresnel rim):**

```glsl
// vertex
varying vec3 vNormal; varying vec3 vView;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vNormal = normalize(normalMatrix * normal);
  vView = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}
// fragment
uniform vec3 uNavy;    // #0A1E46
uniform vec3 uGlobe;   // #0B5C99
uniform vec3 uLaurel;  // #C08A33
varying vec3 vNormal; varying vec3 vView;
void main() {
  float f = pow(1.0 - max(dot(vNormal, vView), 0.0), 2.6);
  vec3 col = mix(uNavy, uGlobe * 0.55, f * 0.6) + uLaurel * f * 0.35;
  gl_FragColor = vec4(col, 1.0);
}
```

**Atmosphere (BackSide, AdditiveBlending, depthWrite false):** intensity `pow(0.62 - dot(vNormal, vec3(0,0,1)), 3.0)` times laurel, so a warm halo hugs the limb.

**Land points:**

```glsl
// vertex
attribute float aNigeria;
uniform float uTime; uniform float uSize; uniform float uPixelRatio;
varying float vAlpha; varying float vNg;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  float facing = dot(normalize(normalMatrix * position), vec3(0.0, 0.0, 1.0));
  float twinkle = 0.85 + 0.15 * sin(uTime * 0.6 + position.x * 12.0 + position.y * 7.0);
  vAlpha = smoothstep(-0.05, 0.35, facing) * twinkle;
  vNg = aNigeria;
  gl_PointSize = uSize * uPixelRatio * (1.0 + aNigeria * 0.6) / -mv.z;
  gl_Position = projectionMatrix * mv;
}
// fragment
uniform vec3 uLeaf;    // #E7C98C
uniform vec3 uVellum;  // #F3E6C6
varying float vAlpha; varying float vNg;
void main() {
  float d = length(gl_PointCoord - 0.5);
  if (d > 0.5) discard;
  float a = smoothstep(0.5, 0.32, d) * vAlpha * mix(0.75, 1.0, vNg);
  gl_FragColor = vec4(mix(uLeaf, uVellum, vNg), a);
}
```

#### Arcs

- **Origin:** the institute's city (config `ORIGIN`; default Abuja 9.06, 7.49 until the client confirms; Lagos is 6.52, 3.38).
- **Destinations:** Appendix B (12 cities across Africa, Europe, the Americas, Asia and Oceania, weighted towards cities with large Nigerian and African Christian diasporas).
- **Geometry:** cubic Bézier from origin to destination; control points at 25% and 75% of the slerp between them, lifted to `radius + h` where `h = 0.18 + 0.4 * angularDistance / π`. Rendered with drei `CubicBezierLine` (Line2, so widths are in pixels and consistent across DPRs).
- **Two layers per arc:** a base line (1 px, leaf at 18% opacity, always visible once launched) and a pulse line (2.5 px, vellum, `dashed`, `dashSize` = 0.18 of the arc, `gapSize` = 2, animated by `dashOffset`) so a single bright dash travels.
- **Ripple:** on arrival, a pooled `RingGeometry` at the destination, oriented to the surface normal, scales 0.6 to 1.8 and fades 1 to 0 over 900 ms `ease-out`. Pool of 8 meshes; never allocate during animation.

#### Timeline

| Time | Event |
|---|---|
| 0 ms | Poster image visible (server-rendered `<img>`); headline sequence M1 runs |
| idle + canvas ready | Crossfade poster to canvas (M2, 600 ms) |
| +600 ms | Origin beacon ignites: scale 0.6 to 1, opacity 0 to 1, 500 ms ease-out, then breathes (scale 1 to 1.12, 2.4 s, sine) |
| +900 ms | First wave: 4 arcs launch 140 ms apart; pulse travels 1.4 s `ease-in-out`; ripple on arrival |
| then | Every 2.2 s, launch 1 or 2 arcs to random destinations (never the same city twice in a row); at most 6 pulses in flight; base lines persist |
| always | World group oscillates ±0.12 rad on Y over 24 s (sine), so Africa stays in view; it never spins away |

#### Interaction and scroll

- Pointer tilt (M4) on `(hover: hover) and (pointer: fine)` only, via a spring on rotation, max ±0.07 rad. `pointer-events: none` on the canvas wrapper for touch devices so swipes always scroll the page.
- Scroll exit (M5): hero progress `p` from 0 to 1 drives `world.position.y -= p * 0.4`, `rotation.y += p * 0.5`, arc opacity `*= 1 - p`. Use a passive scroll listener writing to a ref, read in `useFrame`; no React state per frame.
- When the hero leaves the viewport (`IntersectionObserver`), set `frameloop` to `'never'`. Pause when `document.hidden`.

#### Capability tiers (`useGlobeTier()`)

| Tier | When | Settings |
|---|---|---|
| `poster` | No WebGL2; `navigator.connection.saveData`; `effectiveType` is `2g` or `slow-2g`; `deviceMemory < 3`; WebGL context lost | Poster image only, never load the 3D chunk |
| `lite` | Viewport under 768 px, or `hardwareConcurrency <= 4`, or `deviceMemory <= 4` | 6,000 points, DPR 1, no antialias, 6 arcs max, frame budget capped by rendering on demand at about 30 fps |
| `full` | Everything else | 12,000 points, DPR `[1, 1.5]`, antialias, 12 arcs |
| reduced motion | `prefers-reduced-motion: reduce` | Lite or full geometry rendered once (`frameloop="demand"`), all arcs static at 50%, no pulses, no tilt, no oscillation |

#### Loading and fallback

- The **poster** is a 1200×1200 AVIF (with WebP fallback, target under 45 KB) rendered from the real scene (add a `?poster=1` dev route that renders one frame with all arcs at rest and saves `canvas.toDataURL()`). It is visible from first paint, so the hero is never empty: this is the loading state the 3d-web-experience checklist asks for.
- The canvas chunk loads with `next/dynamic(..., { ssr: false })`, mounted after `requestIdleCallback` (timeout 1500 ms) and only if the tier is not `poster`. The `<h1>`, not the globe, is the LCP element.
- On `webglcontextlost`, unmount the canvas and keep the poster.

#### Performance budget

| Item | Budget |
|---|---|
| 3D JS chunk (three + R3F + used drei parts + scene) | 230 KB gzip or less, not loaded on `/apply`, `/admin` or other routes |
| `land-points.bin` | 90 KB or less |
| Triangles | Under 40,000 (globe 64×64 segments, atmosphere 48×48, rings) |
| Frame rate | 60 fps desktop, 30 fps or better on a Tecno/Infinix-class Android |
| Main-thread cost after load | No long task over 50 ms caused by the scene |
| Draw calls | Under 25 |

#### Accessibility

The canvas wrapper is `aria-hidden="true"`. Its meaning is carried by text: the hero copy says the programme is fully online, and the caption quotes Mark 16:15. No information exists only in the 3D scene.

#### Files

```
components/hero/HeroGlobe.tsx          // client: tier detection, poster, dynamic import, crossfade
components/hero/globe/GlobeCanvas.tsx  // <Canvas> + scene graph
components/hero/globe/GlobeBody.tsx
components/hero/globe/Atmosphere.tsx
components/hero/globe/LandPoints.tsx
components/hero/globe/Arcs.tsx
components/hero/globe/Ripples.tsx
components/hero/globe/shaders/*.glsl.ts
components/hero/globe/geo.ts           // latLngToVec3, faceLatLng, slerp
components/hero/globe/destinations.ts  // Appendix B
hooks/useGlobeTier.ts
hooks/useIdleMount.ts
scripts/build-land-points.ts
public/3d/land-points.bin
public/images/hero-globe-poster.avif
```

#### Acceptance criteria

- Home LCP under 2.5 s on throttled "Fast 4G, mid-tier mobile" with the 3D enabled.
- Nigeria visible near centre at load; arcs never pass behind the globe without fading (back-facing points and arc segments fade).
- Scrolling on a phone over the globe always scrolls the page.
- With reduced motion on, nothing moves on the Home page except colour changes.
- With WebGL disabled in the browser, the poster shows and no 3D JS is downloaded (check the Network panel).
- No console warnings from R3F or three in production.

### 5.3 Curriculum spread (CSS 3D, no WebGL)

- Two `<ol>` "pages" in a container with `perspective: 1600px`. Pages have `--radius-page`, a vellum-to-white vertical gradient (2%), and `--shadow-2`. A centre gutter pseudo-element uses `--gutter-shadow`.
- M9 runs once when 30% of the spread is visible: right page from `rotateY(-14deg)` (transform-origin left centre) to `rotateY(0)`; leader dots are a dotted border revealed by `clip-path: inset(0 100% 0 0)` to `inset(0)`.
- Page numbers ("iv", "v") in small Caslon at the page foot are a quiet nod to a printed book.
- Mobile: one page, no 3D, no animation; modules remain an ordered list.
- Each entry is a `<button aria-expanded>` that reveals 3 to 5 topics for that module (client to supply; draft topics written by us for review).

### 5.4 Success seal (submitted page)

- An inline SVG seal, 240 px: an outer ring of two laurel branches (18 leaves each) in laurel gold, an inner ring with the institute name set on a circular path in small Caslon capitals (engraving convention for seals, the one place caps are appropriate), and in the centre the words "Application submitted" with the reference number below in tabular Atkinson 700.
- Sequence on first view only (flag in `sessionStorage`):
  1. 0 ms: seal from `scale(1.08)`, opacity 0, blur 6 px to `scale(1)`, opacity 1, blur 0; spring `{ type: "spring", duration: 0.5, bounce: 0.15 }`.
  2. 200 ms: laurel outlines draw with `stroke-dashoffset` over 1,100 ms `--ease-in-out`; leaf fills fade in over the last 300 ms.
  3. 600 ms: reference number unclips left to right, 400 ms.
  4. 900 ms: guilloché background fades to 12% over 900 ms.
- Focus moves to the `<h1>` on mount; the reference number is real text (selectable, with a "Copy reference" button that confirms "Copied").
- Reduced motion: static seal, no sequence.

### 5.5 Guilloché generator

A pure function that returns an SVG string, rendered once on the server (no runtime cost):

```ts
export function guillocheBand({ width = 1600, height = 220, lines = 36, amp = 26, wave = 180, phaseStep = 0.21 }) {
  const paths: string[] = [];
  for (let k = 0; k < lines; k++) {
    const y0 = (height / lines) * k;
    let d = "";
    for (let x = 0; x <= width; x += 8) {
      const y = y0 + amp * Math.sin((2 * Math.PI * x) / wave + k * phaseStep) * Math.sin((Math.PI * x) / width);
      d += `${x === 0 ? "M" : "L"}${x},${y.toFixed(1)}`;
    }
    paths.push(`<path d="${d}" />`);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-width="0.6" vector-effect="non-scaling-stroke">${paths.join("")}</svg>`;
}
```

Used at `color: var(--color-laurel)` with `opacity: 0.12` across the top of the footer and behind the seal (a rosette variant using a hypotrochoid for the seal).

### 5.6 Motion do-not list

No scroll-jacking or smooth-scroll libraries (Lenis etc.); no parallax on text; no fade-up on every section; no confetti; no shake on form errors; no animation on keyboard-triggered actions; no `transition: all`; nothing enters from `scale(0)`.

---

## 6. Online admission system

### 6.1 Application lifecycle

```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> submitted: applicant submits (fee verified if required)
  draft --> abandoned: no activity 30 days after cohort closes
  submitted --> under_review: officer opens / assigns
  under_review --> more_info_requested
  more_info_requested --> under_review: applicant uploads / replies
  under_review --> admitted
  under_review --> waitlisted
  under_review --> not_admitted
  waitlisted --> admitted
  admitted --> accepted: applicant accepts offer
  accepted --> enrolled: tuition paid / confirmed by officer
  submitted --> withdrawn
  admitted --> withdrawn
```

Each transition writes a `status_events` row (actor, from, to, note, time) and may send an email (6.8). Only officers change status after `submitted`.

### 6.2 Form steps and fields

Seven steps. Required fields marked `*`. All fields store trimmed strings; names are stored as typed (no forced capitalisation, since Nigerian names include intentional casing).

**Step 1: Programme**

| Field | Type | Rules |
|---|---|---|
| Programme and intake | Read-only summary card | Programme title, intake name, dates, mode, fee(s) |
| How did you hear about us? * | Select | WhatsApp, Facebook, Instagram, YouTube, Church or ministry, Friend or colleague, Flyer or poster, Other (shows text field) |

**Step 2: Personal details**

| Field | Type | Rules |
|---|---|---|
| Title | Select | Mr, Mrs, Miss, Ms, Dr, Prof, Pastor, Rev, Rt. Rev, Bishop, Apostle, Evangelist, Prophet, Elder, Deacon, Deaconess, Other |
| Surname * | Text | 1 to 60 chars |
| First name * | Text | 1 to 60 chars |
| Other names | Text | 0 to 80 chars |
| Name as it should appear on your certificate * | Text | Prefilled from title + names; editable; helper text explains it is used on the certificate |
| Sex * | Radio | Female, Male (client to confirm whether this is needed; remove if not) |
| Date of birth * | Date (three selects: day, month, year, which are easier on old Androids than a date picker) | Applicant must be 18 or over. Under 18: block with "This programme is for applicants aged 18 and over." |
| Nationality * | Country select | Default Nigeria |
| Country of residence * | Country select | Default Nigeria |
| State of residence * | Select (36 states + FCT) if Nigeria, else text "State, province or region" | |
| City or town * | Text | |
| Residential address * | Textarea | 5 to 200 chars |
| Email address * | Email | Lowercased; checked for typos of common domains ("gmial.com" suggests "gmail.com") |
| Phone number * | Phone with country code (`libphonenumber-js`), default +234 | Valid for the country |
| WhatsApp number | Checkbox "Same as phone" checked by default, else phone field | |

On completing Step 2 the server creates the draft (email known), so the resume email can be sent (R2) and the officer can see partial applications if needed.

**Step 3: Education**

| Field | Type | Rules |
|---|---|---|
| Highest qualification * | Select | SSCE/WAEC/NECO, OND, NCE, HND, Bachelor's degree, Postgraduate diploma, Master's degree, Doctorate, Theological diploma or certificate, Other |
| Institution * | Text | |
| Course or discipline * | Text | |
| Year obtained * | Year select | 1960 to current year |
| Other qualifications | Repeater (up to 3) of the same four fields | |
| Theological or ministry training | Repeater (up to 3): institution, programme, year | Optional |
| Entry-requirement notice | Inline message | If highest qualification is below the client's minimum, show the client's approved wording (for example, that ministry experience may be considered) rather than blocking |

**Step 4: Ministry and media**

| Field | Type | Rules |
|---|---|---|
| Church or ministry name * | Text | |
| Denomination | Text | Optional |
| Your role * | Select | Pastor or church leader, Minister or evangelist, Christian media worker, Youth or campus minister, Communication or media enthusiast, Other believer, Other (text) |
| Years in ministry * | Select | Less than 1, 1 to 3, 4 to 10, Over 10 |
| Occupation | Text | Optional |
| Platforms you currently use for ministry | Multi-select chips | Facebook, YouTube, Instagram, TikTok, X, WhatsApp, Telegram, Radio, Television, Website or blog, Podcast, None yet |
| Your experience with digital media * | Radio | Beginner, Some experience, Experienced |
| Devices you will study on * | Multi-select | Smartphone, Laptop or desktop, Tablet |
| How reliable is your internet? * | Radio | Reliable, Sometimes unreliable, Often unreliable (helps the institute plan recordings) |

**Step 5: Statement and referee**

| Field | Type | Rules |
|---|---|---|
| Why do you want to take this programme? * | Textarea with live word count | 80 to 400 words |
| What would you like to build or achieve with digital media in your ministry? * | Textarea | 40 to 250 words |
| Referee full name * | Text | |
| Referee title or position * | Text | e.g. Senior Pastor |
| Referee church or organisation * | Text | |
| Referee phone * | Phone | |
| Referee email | Email | Optional (many senior clergy prefer phone) |
| Relationship to you * | Text | |

**Step 6: Documents**

| Document | Required | Formats | Max size | Notes |
|---|---|---|---|---|
| Passport photograph | Yes | JPG, PNG (iPhone HEIC is converted to JPEG by Safari's picker) | 2 MB after compression | Compressed in the browser to max 1200 px and about 400 KB before upload; preview shown in a 3:4 frame |
| Highest qualification certificate or statement of result | Yes | PDF, JPG, PNG | 5 MB | Photos of documents are accepted; tip text: "A clear phone photo is fine" |
| CV | No | PDF, DOC, DOCX | 5 MB | |
| Letter of recommendation | No | PDF, JPG, PNG | 5 MB | |
| Other supporting document | No | PDF, JPG, PNG | 5 MB | |

**Step 7: Review and submit**

- A read-only summary grouped by step, each with an "Edit" link that returns to that step and then back to review.
- Checkboxes: "I confirm that the information I have given is true and complete" *; "I agree to the Institute processing my personal data for admission, as described in the Privacy Notice" * (link opens in a new tab); "I agree to the Terms of application" *; "Send me news about future programmes" (optional, unticked).
- Cloudflare Turnstile widget (invisible/managed mode).
- Primary button: **Submit application**, or **Pay ₦[amount] and submit** when an application fee applies. The toast/confirmation language then matches: "Application submitted".

### 6.3 Validation and error handling

- One Zod schema per step in `lib/validation/application.ts`, shared by the client (React Hook Form resolver) and the server action (re-validated, never trusted).
- Validate a field on blur, the whole step on Continue. On a failed Continue: focus moves to an error summary at the top of the step listing each problem as a link to its field (GOV.UK pattern), and each field shows its message below the input.
- Messages say what to do, in the interface's voice, without apologising:
  - "Enter your surname."
  - "Enter a phone number with the country code, for example +234 805 735 0423."
  - "Did you mean grace@gmail.com?"
  - "Your statement is 62 words. Write at least 80."
  - "This file is 7.4 MB. Upload a file under 5 MB, or take a photo instead."
  - "Upload your passport photograph to continue."
- Server errors: "We couldn't save that step. Check your connection and select Continue again. Your answers are saved on this device."

### 6.4 Draft saving and resume

- Every change is debounced (800 ms) to `localStorage` under `ccai:app:{cohortSlug}` (form values only, never files). Status text: "Saved on this device".
- After Step 2, and on each Continue thereafter, the step is also saved to the server draft. Status text: "Saved".
- R2: a "Save and finish later" action emails a resume link. The token is 32 random bytes, stored hashed (SHA-256) with a 14-day expiry, single-device-agnostic. Opening it loads the server draft.
- Uploaded files belong to the draft and survive resume.

### 6.5 Document uploads

- Files go **directly from the browser to Supabase Storage** using signed upload URLs created by a server action (`createSignedUploadUrl`), so large files never pass through a Next.js server action body (which is limited to about 1 MB by default).
- Bucket `application-documents` is private. Path: `{cohortId}/{applicationId}/{kind}-{uuid}.{ext}`.
- After upload, a server action `confirmUpload` checks the object exists, size is within limit, and the first bytes match the claimed type (magic-byte check for PDF, JPEG, PNG, DOCX zip header), then records it in `application_documents` with a SHA-256.
- Officers view documents through 5-minute signed download URLs generated on demand; URLs are never stored or emailed.
- Upload UI shows per-file progress (XHR `upload.onprogress`), retry on failure, and a "Replace" action.

### 6.6 Application fee (conditional on client answer)

Configured per cohort: `applicationFeeKobo` (0 means no payment step). Flow with Paystack:

1. Server action `startPayment(applicationId)` creates a `payments` row (`pending`), calls Paystack `transaction/initialize` with amount in kobo, applicant email, `reference` = payment id, `callback_url` = `/apply/payment/callback`, metadata with the application reference.
2. Browser redirects to Paystack's `authorization_url` (cards, bank transfer, USSD).
3. `/apply/payment/callback` calls `transaction/verify/{reference}` server-side; on `success` with matching amount and currency, it marks the payment paid, transitions the application to `submitted`, and redirects to `/apply/submitted`.
4. Webhook `POST /api/webhooks/paystack` verifies the `x-paystack-signature` HMAC-SHA512 with the secret key and performs the same idempotent update (covers closed tabs and bank-transfer delays).
5. If payment is abandoned, the application stays a draft; the review step shows "Payment not completed" with a retry button.

Never trust amounts or status from the browser. Diaspora applicants: confirm with the client whether the Paystack account is enabled for USD; otherwise show NGN with a note that international cards are accepted.

### 6.7 Reference numbers

Format: `CCAI-DECM-2611-0042` (acronym, programme code, intake YYMM, sequence). Generated inside the submit transaction from a per-cohort counter row (`UPDATE cohorts SET seq = seq + 1 ... RETURNING seq`). The reference is never used alone to reveal data: `/status` also needs the email and a one-time code.

### 6.8 Emails (Resend + React Email)

Sender: `Admissions, Classic Care and Affluence Institute <admissions@classiccareinstitute.org>`. Reply-to the admissions inbox. Templates share a header (emblem on navy) and plain readable body (Atkinson, 18 px).

| Email | To | When | Contents |
|---|---|---|---|
| Application submitted | Applicant | On submit | Reference, programme, intake, what happens next and when, acknowledgement PDF attached, contact and WhatsApp |
| New application | Admissions list | On submit | Name, role, country, reference, link to admin record (no attachments, no personal documents) |
| Payment receipt | Applicant | On verified payment | Amount, date, Paystack reference |
| Continue your application (R2) | Applicant | "Save and finish later" | Resume link (14 days) |
| More information requested | Applicant | Officer action | Officer's note, link to `/status` |
| Admission offer | Applicant | Officer marks admitted | Congratulations, admission letter PDF, tuition amount, payment link, acceptance deadline, start date and platform |
| Waitlisted / Not admitted | Applicant | Officer action | Clear, kind, specific wording, client-approved |
| Verification code | Applicant | `/status` lookup | 6-digit code, 10-minute expiry |
| Deadline reminder (R2) | Applicants with drafts | 48 h before close | Link to continue |

DNS: SPF, DKIM (Resend records) and a DMARC policy on the domain before launch, or emails land in spam.

### 6.9 Status tracker (`/status`, R2)

1. Applicant enters reference and email (POST, never in the URL).
2. If they match, a 6-digit code is emailed (hashed in DB, 10 minutes, 5 attempts). The response is the same whether or not they match, to avoid revealing who applied.
3. With the code, the page shows a timeline (Submitted, Under review, Decision), the current status, the officer's message if more information is requested, and an upload control for that case.
4. Session lasts 30 minutes in an HTTP-only signed cookie.

### 6.10 Admin portal

- **Auth:** Supabase magic-link login; only emails present in `staff_users` can sign in. Roles: `owner` (everything, staff and cohort settings), `reviewer` (view, change status, notes), `viewer` (read only). `/admin` is gated in `proxy.ts` (Next 16's replacement for `middleware.ts`) and checked again in every server action.
- **Dashboard:** counts by status for the current intake, submissions per day (simple bar chart), payments total, drafts started but not submitted.
- **Applications list:** server-side search (name, email, reference, phone), filters (status, country, state, role, paid), sort by submitted date; 50 per page.
- **Application detail:** all answers by section; photo; documents with an in-page viewer; status control (opens a dialog showing the exact email that will go out, editable, before confirming); internal notes (never shown to applicants); activity log.
- **Bulk actions:** select rows to change status (with one templated email each) or export.
- **CSV export:** current filter, answers flattened, no document links; the export itself is logged.
- **Cohorts:** create and edit intakes (dates, fees, open/closed, capacity), which drives the public pages and form.
- **Admission letter (R2):** PDF generated with `@react-pdf/renderer` from a template (letterhead, reference, programme, dates, fees, acceptance deadline, President's signature image, the client-approved certification statement).

### 6.11 Data model (Drizzle, Postgres)

```ts
import { pgTable, pgEnum, uuid, text, integer, boolean, timestamp, jsonb, date, bigint, uniqueIndex, index } from "drizzle-orm/pg-core";

export const appStatus = pgEnum("app_status", [
  "draft", "submitted", "under_review", "more_info_requested",
  "admitted", "waitlisted", "not_admitted", "accepted", "enrolled", "withdrawn", "abandoned",
]);
export const docKind = pgEnum("doc_kind", ["passport_photo", "qualification", "cv", "recommendation", "other", "requested"]);
export const payPurpose = pgEnum("pay_purpose", ["application_fee", "tuition"]);
export const payStatus = pgEnum("pay_status", ["pending", "success", "failed", "abandoned"]);
export const staffRole = pgEnum("staff_role", ["owner", "reviewer", "viewer"]);

export const programmes = pgTable("programmes", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: text("slug").notNull().unique(),
  code: text("code").notNull(),                 // "DECM"
  title: text("title").notNull(),
  strapline: text("strapline"),
  summary: text("summary"),
  durationLabel: text("duration_label").notNull(), // "3 months"
  mode: text("mode").notNull(),                 // "Online"
  certificationStatement: text("certification_statement").notNull(),
  isPublished: boolean("is_published").notNull().default(false),
});

export const cohorts = pgTable("cohorts", {
  id: uuid("id").primaryKey().defaultRandom(),
  programmeId: uuid("programme_id").notNull().references(() => programmes.id),
  slug: text("slug").notNull().unique(),        // "decm-nov-2026"
  name: text("name").notNull(),                 // "November 2026 intake"
  yymm: text("yymm").notNull(),                 // "2611"
  startsOn: date("starts_on").notNull(),
  endsOn: date("ends_on").notNull(),
  applicationsOpenAt: timestamp("applications_open_at", { withTimezone: true }).notNull(),
  applicationsCloseAt: timestamp("applications_close_at", { withTimezone: true }).notNull(),
  applicationFeeKobo: bigint("application_fee_kobo", { mode: "number" }).notNull().default(0),
  tuitionKobo: bigint("tuition_kobo", { mode: "number" }).notNull(),
  capacity: integer("capacity"),
  seq: integer("seq").notNull().default(0),
  isOpen: boolean("is_open").notNull().default(true),
});

export const applications = pgTable("applications", {
  id: uuid("id").primaryKey().defaultRandom(),
  cohortId: uuid("cohort_id").notNull().references(() => cohorts.id),
  reference: text("reference").unique(),        // set on submit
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
  answers: jsonb("answers").$type<Record<string, unknown>>().notNull().default({}), // all other step data
  currentStep: integer("current_step").notNull().default(1),
  consentProcessingAt: timestamp("consent_processing_at", { withTimezone: true }),
  consentMarketing: boolean("consent_marketing").notNull().default(false),
  submittedAt: timestamp("submitted_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [
  index("app_cohort_status_idx").on(t.cohortId, t.status),
  index("app_email_idx").on(t.email),
]);

export const applicationDocuments = pgTable("application_documents", {
  id: uuid("id").primaryKey().defaultRandom(),
  applicationId: uuid("application_id").notNull().references(() => applications.id, { onDelete: "cascade" }),
  kind: docKind("kind").notNull(),
  storagePath: text("storage_path").notNull(),
  originalName: text("original_name").notNull(),
  mimeType: text("mime_type").notNull(),
  sizeBytes: integer("size_bytes").notNull(),
  sha256: text("sha256").notNull(),
  uploadedAt: timestamp("uploaded_at", { withTimezone: true }).notNull().defaultNow(),
});

export const payments = pgTable("payments", {
  id: uuid("id").primaryKey().defaultRandom(),
  applicationId: uuid("application_id").notNull().references(() => applications.id),
  purpose: payPurpose("purpose").notNull(),
  amountKobo: bigint("amount_kobo", { mode: "number" }).notNull(),
  currency: text("currency").notNull().default("NGN"),
  provider: text("provider").notNull().default("paystack"),
  providerReference: text("provider_reference"),
  status: payStatus("status").notNull().default("pending"),
  paidAt: timestamp("paid_at", { withTimezone: true }),
  raw: jsonb("raw"),
}, (t) => [uniqueIndex("pay_provider_ref_idx").on(t.providerReference)]);

export const statusEvents = pgTable("status_events", {
  id: uuid("id").primaryKey().defaultRandom(),
  applicationId: uuid("application_id").notNull().references(() => applications.id, { onDelete: "cascade" }),
  fromStatus: appStatus("from_status"),
  toStatus: appStatus("to_status").notNull(),
  actorStaffId: uuid("actor_staff_id"),
  noteToApplicant: text("note_to_applicant"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const internalNotes = pgTable("internal_notes", {
  id: uuid("id").primaryKey().defaultRandom(),
  applicationId: uuid("application_id").notNull().references(() => applications.id, { onDelete: "cascade" }),
  staffId: uuid("staff_id").notNull(),
  body: text("body").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const staffUsers = pgTable("staff_users", {
  id: uuid("id").primaryKey(),                   // = auth.users.id
  email: text("email").notNull().unique(),
  name: text("name").notNull(),
  role: staffRole("role").notNull().default("reviewer"),
  isActive: boolean("is_active").notNull().default(true),
});

export const tokens = pgTable("tokens", {        // resume links and status codes
  id: uuid("id").primaryKey().defaultRandom(),
  applicationId: uuid("application_id").notNull().references(() => applications.id, { onDelete: "cascade" }),
  purpose: text("purpose").notNull(),            // "resume" | "status_code"
  tokenHash: text("token_hash").notNull(),
  attempts: integer("attempts").notNull().default(0),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  usedAt: timestamp("used_at", { withTimezone: true }),
});

export const auditLog = pgTable("audit_log", {
  id: uuid("id").primaryKey().defaultRandom(),
  staffId: uuid("staff_id"),
  action: text("action").notNull(),              // "view_document", "export_csv", "change_status", ...
  target: text("target"),
  meta: jsonb("meta"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});
```

Row Level Security is enabled on every table with **no** policies for `anon` and `authenticated`; all access goes through server code using the service role, which then enforces staff roles itself. This keeps the rules in one place.

### 6.12 Security, privacy and the Nigeria Data Protection Act 2023

| Area | Requirement |
|---|---|
| Lawful basis and notice | Privacy Notice explains what is collected, why (admission and administration of the programme), who sees it, how long it is kept, and how to request access or deletion. Have it reviewed by someone qualified in Nigerian data protection before launch; this PRD is not legal advice. |
| Consent | Explicit, unticked consent checkbox, timestamp stored. Marketing consent separate and optional. |
| Data minimisation | Every field must be justified; sex and date of birth are confirmed with the client before launch. No BVN, NIN or bank details are ever collected. |
| Retention | Default proposal for client approval: documents of unsuccessful and abandoned applications deleted 12 months after the intake closes; admitted students' records kept as long as the institute's academic records policy requires. Implement as a scheduled job. |
| Transport and headers | HTTPS only, HSTS, strict CSP (allow Paystack, Turnstile, Supabase, Vercel analytics), `X-Content-Type-Options`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` minimal. |
| Abuse | Turnstile on submit, status lookup and contact form; Upstash rate limits (for example 10 submits per IP per hour, 5 code requests per email per hour). |
| Storage | Private bucket, signed URLs only, magic-byte checks, size limits, no public listing. |
| Secrets | Service role key, Paystack secret, Resend key only in server env; never `NEXT_PUBLIC_`. |
| PII in URLs | None. Reference and email are POSTed; the submitted page reads the reference from a signed cookie. |
| Admin | Magic link only, staff allowlist, every document view, export and status change audited. |
| Backups | Supabase daily backups (plan permitting); monthly test restore documented. |

---

## 7. Technical architecture

### 7.1 Stack

| Layer | Choice | Notes |
|---|---|---|
| Framework | Next.js 16.x, App Router, React 19, TypeScript strict | Run `npm view next version` at init and pin exact versions. Turbopack is the default bundler in 16. |
| Styling | Tailwind CSS v4 (`@theme` tokens in `globals.css`) | No component kit styling; we write our own components |
| Primitives | Radix UI (Dialog, Select, Accordion, Checkbox, RadioGroup) or Base UI | Accessible behaviour, our styles |
| Forms | React Hook Form + Zod + `@hookform/resolvers` | Shared schemas client/server |
| Phone | `libphonenumber-js` | Validation and E.164 storage |
| Motion | `motion` (`motion/react`) for step transitions and the seal spring; CSS for everything else | Prefer `transform` strings for hardware acceleration under load |
| 3D | `three`, `@react-three/fiber`, `@react-three/drei` (only line helpers) | Home only, dynamically imported |
| Database | Supabase Postgres (EU region), Drizzle ORM + drizzle-kit migrations | |
| Auth | Supabase Auth (magic link) for staff only | Applicants never need accounts |
| Storage | Supabase Storage, private bucket, signed URLs | |
| Payments | Paystack REST API (no client SDK needed) | Webhook + verify |
| Email | Resend + React Email | |
| PDF | `@react-pdf/renderer` | Acknowledgement slip, admission letter |
| Anti-abuse | Cloudflare Turnstile, Upstash Ratelimit | |
| Image compression | `browser-image-compression` | Passport photos before upload |
| Analytics | Vercel Analytics + Speed Insights (cookieless) | Avoids a cookie banner |
| Errors | Sentry (free tier) | Server and client |
| Hosting | Vercel (functions in `lhr1` or `fra1`), domain `classiccareinstitute.org` | |

### 7.2 Repository structure

```
ccai-website/
├─ app/
│  ├─ (site)/
│  │  ├─ layout.tsx                 # header, footer, WhatsApp button
│  │  ├─ page.tsx                   # Home
│  │  ├─ programmes/page.tsx
│  │  ├─ programmes/[slug]/page.tsx
│  │  ├─ admissions/page.tsx
│  │  ├─ about/page.tsx
│  │  ├─ contact/page.tsx
│  │  ├─ faq/page.tsx
│  │  ├─ privacy/page.tsx
│  │  ├─ terms/page.tsx
│  │  └─ status/page.tsx
│  ├─ apply/
│  │  ├─ layout.tsx                 # minimal chrome: logo, save and exit, no WhatsApp float
│  │  ├─ page.tsx                   # picks the open cohort or lists them
│  │  ├─ [cohortSlug]/page.tsx      # the stepper
│  │  ├─ [cohortSlug]/resume/page.tsx
│  │  ├─ payment/callback/route.ts
│  │  └─ submitted/page.tsx
│  ├─ admin/
│  │  ├─ layout.tsx
│  │  ├─ page.tsx                   # dashboard
│  │  ├─ applications/page.tsx
│  │  ├─ applications/[id]/page.tsx
│  │  ├─ cohorts/page.tsx
│  │  ├─ settings/page.tsx
│  │  └─ login/page.tsx
│  ├─ api/webhooks/paystack/route.ts
│  ├─ opengraph-image.tsx
│  ├─ programmes/[slug]/opengraph-image.tsx
│  ├─ sitemap.ts
│  ├─ robots.ts
│  ├─ globals.css
│  └─ fonts.ts
├─ components/
│  ├─ brand/ (Logo, Seal, Guilloche)
│  ├─ hero/ (HeroCopy, HeroGlobe, globe/*)
│  ├─ programme/ (CurriculumSpread, WhoShouldEnrol, FactsLine, Fees)
│  ├─ apply/ (Stepper, StepRail, ErrorSummary, fields/*, steps/Step1..Step7, UploadField)
│  ├─ admin/ (ApplicationsTable, StatusDialog, DocumentViewer, Notes)
│  └─ ui/ (Button, Field, Select, Checkbox, Radio, Accordion, Sheet, Toast)
├─ content/
│  ├─ site.ts                       # name, acronym, phone, email, socials, address
│  ├─ programmes/decm.ts            # modules, topics, who should enrol, FAQs
│  └─ legal/ (privacy.mdx, terms.mdx)
├─ db/ (schema.ts, index.ts, migrations/, seed.ts)
├─ lib/
│  ├─ validation/ (application.ts)
│  ├─ paystack.ts, storage.ts, ratelimit.ts, turnstile.ts, reference.ts, pdf/
│  └─ auth.ts
├─ emails/ (ApplicationSubmitted.tsx, NewApplication.tsx, Offer.tsx, ...)
├─ hooks/ (useGlobeTier.ts, useIdleMount.ts, useAutosave.ts)
├─ scripts/build-land-points.ts
├─ public/ (3d/land-points.bin, images/, brand/)
├─ proxy.ts                         # /admin gate (Next 16 name for middleware)
├─ docs/PRD.md                      # this file
└─ .design/ccai-website/ (DESIGN_BRIEF.md, INFORMATION_ARCHITECTURE.md, DESIGN_TOKENS.css, TASKS.md, DESIGN_REVIEW.md)
```

### 7.3 Rendering per route

| Route | Strategy |
|---|---|
| Home, programme, admissions, about, FAQ, legal | Static (prerendered), revalidated when a cohort is edited (`revalidatePath` from the admin action) |
| `/apply/[cohortSlug]` | Server component shell (reads cohort, checks open/closed) + client stepper |
| `/apply/submitted`, `/status` | Dynamic, no caching |
| `/admin/*` | Dynamic, staff-gated, `noindex` |
| Webhook, callback | Route handlers, dynamic |

### 7.4 Environment variables

```
NEXT_PUBLIC_SITE_URL=https://classiccareinstitute.org
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=            # server only
DATABASE_URL=                          # pooled connection for Drizzle
PAYSTACK_SECRET_KEY=                   # server only
RESEND_API_KEY=
EMAIL_FROM="Admissions, Classic Care and Affluence Institute <admissions@classiccareinstitute.org>"
ADMISSIONS_ALERT_EMAILS=a@...,b@...
NEXT_PUBLIC_TURNSTILE_SITE_KEY=
TURNSTILE_SECRET_KEY=
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
COOKIE_SIGNING_SECRET=                 # 32+ random bytes
SENTRY_DSN=
```

Use Paystack **test** keys in preview deployments and live keys only in production.

### 7.5 Performance budgets

| Page | LCP (mid Android, Fast 4G) | JS (gzip, first load) | Notes |
|---|---|---|---|
| Home | < 2.5 s | < 110 KB before the 3D chunk | 3D chunk loads on idle |
| Programme | < 2.0 s | < 100 KB | |
| Apply | < 2.0 s | < 150 KB | No 3D, no Motion on step 1 render path beyond what the stepper needs |
| Admin | n/a | reasonable | Desktop use |

Images through `next/image` with AVIF/WebP and correct `sizes`. Two font families, Latin subset only. No carousels, no embedded social feeds. YouTube (if the welcome video arrives) uses a lite facade that loads the player only on click.

### 7.6 Accessibility (WCAG 2.2 AA)

- All colour pairs in 4.1 pass AA; gold on white is never used for text.
- Every input has a visible `<label>`; hints and errors linked with `aria-describedby`; error summary focused on failed submit; step change moves focus to the step heading and announces "Step 3 of 7, Education" in a polite live region.
- 48 px targets; 18 px minimum input text; zoom never disabled.
- Keyboard: everything reachable, visible focus, the step rail is a navigable list, dialogs trap focus and restore it.
- Reduced motion handled per 5.1. 3D is decorative and hidden from assistive tech.
- Test with VoiceOver (iOS) and TalkBack (Android) on the full application flow.

### 7.7 Testing

| Layer | Tooling | What |
|---|---|---|
| Unit | Vitest | Zod schemas, reference generator, Paystack signature verification, guilloché function, `latLngToVec3` |
| Integration | Vitest + a test Supabase project | Submit action, upload confirmation, status transitions, RLS denies anon |
| End-to-end | Playwright | Full application on mobile viewport (375×812) and desktop, with and without fee (Paystack test card), resume link, admin review and status change, `/status` flow |
| Accessibility | `@axe-core/playwright` on every public route and every apply step | Zero serious violations |
| Performance | Lighthouse CI on Home, Programme, Apply (mobile preset) | Budgets in 7.5 |
| Visual | Playwright screenshots at 375, 768, 1280 | Used by the design review |

### 7.8 Deployment checklist

Domain on Vercel with `www` redirecting to apex (or the reverse, but one canonical); Resend DNS (SPF, DKIM) and DMARC; Paystack live keys and webhook URL registered in the Paystack dashboard; Supabase production project in the same region as Vercel functions; RLS verified; staff accounts created; cohort seeded with confirmed dates and fees; Sentry release tagging; uptime monitor on `/` and `/apply`.

---

## 8. Copy deck

All copy is a **draft for client approval**. Anything attributed to the President must be approved by him; nothing below should be published as his words without that. Square brackets mark facts the client must supply.

### 8.1 Home

**Hero**
- Notice line: "Applications are open for the November 2026 intake"
- H1: "Equipping Kingdom communicators for a digital world"
- Body: "A three-month online Professional Postgraduate Diploma in Digital Evangelism and Christian Media, for pastors, ministers and believers who want to carry the gospel further with today's tools."
- Facts line: "3 months, fully online, November 2026 to January 2027"
- Primary button: "Start your application"
- Secondary link: "See the curriculum"
- Caption: "Go ye into all the world, and preach the gospel to every creature. Mark 16:15"

**Why this programme** (H2: "Your message deserves to travel further")
"Most congregations now meet the Church on a phone before they meet it in a building. This programme teaches ministers and Christian communicators to plan, create and lead ministry online with skill and integrity: from your first live stream to a media strategy for missions.

You study online over three months, with live sessions and recorded lessons you can return to, alongside ministers from across Nigeria and beyond."

**President block:** portrait, name "Prof. Onuh Solomon A., President", and a two-line welcome [to be written or approved by the President].

**Curriculum** (H2: "What you will study"): the spread (5.3).

**Who should enrol** (H2: "Who this programme is for")

| Role | One line on what they gain (draft) |
|---|---|
| Pastors and church leaders | Lead your church's online presence with a clear plan, not guesswork. |
| Ministers and evangelists | Reach people far beyond the crusade ground or the pulpit. |
| Christian media workers | Sharpen production, platforms and strategy with a ministry focus. |
| Youth and campus ministers | Speak the digital language of the generation you serve. |
| Communication and media enthusiasts | Turn your skills into structured, purposeful ministry. |
| Believers with a passion for digital outreach | Start well, with ethics and strategy from day one. |

**How admission works** (H2: "How to apply")
1. "Apply online. It takes about 20 minutes; your answers save as you go."
2. "Upload your documents: a passport photograph and your highest qualification."
3. "We review your application within [5] working days."
4. "Receive your admission letter by email, with payment details and your start date."

**Closing** (navy): H2 "Applications close on [date]". Body: "Questions first? Call or WhatsApp us on 0805 735 0423." Button: "Start your application".

### 8.2 Programme modules (draft one-liners for client review)

| # | Module | Draft description |
|---|---|---|
| 1 | Foundations of Digital Evangelism | The biblical basis and history of mass-media ministry, and what changes when the audience is online. |
| 2 | Christian Media and Communication | Message, audience and medium: communicating with clarity and conviction across formats. |
| 3 | Social Media for Kingdom Impact | Platform by platform: building community, consistency and engagement without chasing vanity metrics. |
| 4 | Content Creation and Storytelling | Writing, design and short-form video that tell the gospel story well. |
| 5 | Video Production and Live Streaming | Cameras, phones, sound, light and streaming setups for every budget. |
| 6 | Managing Online Ministry Platforms | Websites, giving, follow-up systems, moderation and teams. |
| 7 | Ethics, AI and Emerging Technologies in Christian Media | Truthfulness, privacy, copyright and the responsible use of AI tools in ministry. |
| 8 | Strategic Media Outreach and Global Missions | Planning campaigns, partnerships and measurement for outreach beyond your city. |

### 8.3 FAQ drafts

- **Is the programme fully online?** Yes. Live sessions run on [platform] on [days] at [time] WAT, and recordings are available afterwards.
- **What do I need to take part?** A smartphone or computer and a reasonable internet connection. A laptop helps for some practical work but is not required [client to confirm].
- **What if I miss a live session?** [Policy, e.g. recordings plus attendance requirement.]
- **What certificate will I receive?** [Exact client-approved certification statement, identical to the programme page.]
- **How much does it cost, and how do I pay?** Tuition is ₦[amount]. [Application fee ₦[amount], paid online when you apply.] Payment is by card, bank transfer or USSD through Paystack.
- **Can I apply from outside Nigeria?** Yes. [Currency and payment note.] Live sessions are on West Africa Time.
- **What documents do I need?** A passport photograph and your highest qualification certificate or statement of result. A CV and recommendation letter are optional.
- **When will I hear back?** Within [5] working days of submitting. You can check your status online at any time with your reference number.

### 8.4 Form microcopy

- Step titles: Programme, Personal details, Education, Ministry and media, Statement and referee, Documents, Review and submit.
- Continue button: "Continue". Back: "Back". Final: "Submit application" (or "Pay ₦[x] and submit").
- Autosave: "Saved on this device" / "Saved".
- Closed cohort: "Applications for the November 2026 intake are closed. Call 0805 735 0423 to ask about the next intake."
- Help line under every step: "Need help? WhatsApp us on 0805 735 0423."
- Submitted page H1: "Application submitted". Body: "Your reference is [ref]. We've emailed a copy to [email]. We'll review your application within [5] working days and email you our decision." Buttons: "Download acknowledgement", "Copy reference" (confirms "Copied"), link "Return to homepage".

---

## 9. Phase 5: Build tasks with prompts (TASKS.md)

Work top to bottom. Each task lists what "done" means and the prompt to paste into your coding agent after the Master Context Prompt (Appendix A). Check a task off only when its "done when" list is true.

### Release 1: Admissions live

#### T00. Bootstrap docs
**Done when:** `docs/PRD.md` is this file; `.design/ccai-website/` contains the split files.
```text
Read docs/PRD.md. Following the design-flow file layout, create .design/ccai-website/ with:
DESIGN_BRIEF.md (PRD sections 1 and 2), INFORMATION_ARCHITECTURE.md (section 3),
DESIGN_TOKENS.css (section 4.6 exactly), TASKS.md (section 9 as a checklist, every task unchecked).
Copy content verbatim; do not rewrite or summarise. Do not write any app code yet.
```

#### T01. Scaffold, tooling, tokens, fonts
**Done when:** the app runs; tokens and fonts load; lint, typecheck and a sample Vitest test pass in CI.
```text
Scaffold a Next.js 16 App Router project with TypeScript strict, Tailwind CSS v4, ESLint, Prettier,
Vitest and Playwright. Pin exact dependency versions (check the latest stable with npm view).
Implement app/globals.css from PRD 4.6 and app/fonts.ts with Libre Caslon Display and
Atkinson Hyperlegible Next (fall back to Atkinson Hyperlegible if Next is unavailable in next/font).
Create content/site.ts with every constant from PRD 1.1 (name, acronym "CCAI" as a single constant,
phone in local and E.164 forms, WhatsApp link, domain). Add a GitHub Actions workflow running
lint, typecheck and tests. Build a /dev/tokens page (noindex) showing every colour token with its
contrast pair from PRD 4.1, the type scale, radii and shadows, so I can review them.
Do not add any UI library styling; Radix primitives only when needed.
```

#### T02. Layout shell
**Done when:** header (desktop and mobile sheet), footer with guilloché, WhatsApp button work at 375, 768, 1280; keyboard and screen reader friendly.
```text
Build the (site) layout per PRD 3.2: Logo component with three lockups (full, horizontal, emblem-only)
using /public/brand assets (use the supplied PNG for now); header transparent over navy sections and
solid white after 24px scroll (M6: background and border colour only, 150ms); mobile menu as a
Radix Dialog sheet from the right (M7: 320ms --ease-drawer, exit 220ms, fade only under reduced motion);
Apply button always visible; footer per 3.2 with the guillocheBand() from PRD 5.5 rendered on the server
at 12% laurel on night; floating WhatsApp button (hidden on /apply/*). Buttons use .btn press feedback.
Follow emil-design-eng rules: no transition: all, hover styles only inside @media (hover: hover) and
(pointer: fine). Add Playwright tests for menu open/close, focus trap and focus return.
```

#### T03. Content layer and seed
**Done when:** programme content and the November 2026 cohort come from typed content + DB seed.
```text
Create content/programmes/decm.ts with the programme title, strapline, the 8 modules (number, title,
description from PRD 8.2, month marker placeholder, topics placeholder array), the 6 "who should enrol"
roles with one-liners (PRD 8.1), and FAQ drafts (PRD 8.3). Mark every client-unconfirmed value with a
TODO_CLIENT constant so a search shows all gaps. Add a /dev/content-gaps page listing all TODO_CLIENT values.
```

#### T04. Database, storage, RLS
**Done when:** migrations apply cleanly; RLS denies anon; buckets exist; seed creates programme and cohort.
```text
Set up Drizzle with the schema in PRD 6.11 exactly, generate and apply migrations to Supabase.
Enable RLS on every table with no anon/authenticated policies (server uses service role only).
Create the private bucket application-documents. Write db/seed.ts inserting the DECM programme and
the "November 2026 intake" cohort (slug decm-nov-2026, yymm 2611) using TODO_CLIENT placeholders for
dates and fees. Add an integration test proving the anon key cannot read applications or storage objects.
Put the DB client in db/index.ts using a pooled DATABASE_URL and server-only imports.
```

#### T05. Home page (R1 version, static poster hero)
**Done when:** Home matches the PRD 3.3 wireframes with real copy, poster image instead of live 3D, M1 load sequence, Lighthouse mobile performance 90+.
```text
Build the Home page per PRD 3.3 and copy in 8.1. Hero on a navy "night" section, left-aligned copy,
<h1> rendered on the server as the LCP element. Implement M1 from PRD 5.1 with CSS only
(clip-path unclip + 12px rise, 60ms stagger, --ease-out, all done in under 900ms; instant under
reduced motion). Place a HeroGlobe slot that renders the poster image from /public/images
(use a placeholder navy circle SVG until T19 produces the real poster). Sections: Why this programme,
President block (placeholder portrait, TODO_CLIENT quote), Curriculum spread (T06 component),
Who should enrol as a plain list (not cards), How to apply as an ordered list of 4 steps, navy closing CTA.
Respect the frontend-design rules in PRD 2.6: no all-caps eyebrows, no single-word accent, no stat tiles,
no fade-up on every section. Add JSON-LD EducationalOrganization.
```

#### T06. Curriculum spread and programme page
**Done when:** the programme page is complete per 3.3 with the spread (M9, M10) and Course JSON-LD.
```text
Build components/programme/CurriculumSpread.tsx per PRD 5.3: two facing pages on desktop
(modules 1-4 and 5-8), one page on mobile, leader dots to month markers, page numbers iv and v in
small Caslon, gutter shadow token. Each module is a button with aria-expanded revealing topics
(accordion via grid-template-rows 0fr->1fr, 240ms --ease-out). M9 runs once when 30% visible
(IntersectionObserver): right page rotateY(-14deg)->0 about its left edge 700ms --ease-out,
leader dots revealed with clip-path inset, 40ms stagger; no animation on mobile or reduced motion.
Then build /programmes/[slug] with every section in PRD 3.3 including the certification statement
from the programme content (TODO_CLIENT), a mobile sticky Apply bar after the title block, Course
JSON-LD with hasCourseInstance, and a dynamic opengraph-image (navy, gold emblem, title, dates).
```

#### T07. Admissions, FAQ, About, Contact, legal
**Done when:** all pages exist with draft copy and TODO_CLIENT markers; contact form sends an email (Turnstile protected).
```text
Build /admissions (PRD 3.3: steps, entry requirements, documents list with formats and sizes from
PRD 6.2 Step 6, fees, key dates from the cohort, status link), /faq (Radix Accordion with PRD 8.3),
/about (President portrait, welcome placeholder, tagline "Leadership, Professional Studies, Global
Impact"), /contact (phone, WhatsApp, email, and a short form: name, email, phone, message, Turnstile,
server action that emails the admissions list via Resend, rate limited), /privacy and /terms as MDX
drafts clearly marked "Draft: requires review before publishing" covering PRD 6.12.
```

#### T08. Application stepper shell
**Done when:** a 7-step navigable shell with progress, step rail, error summary pattern, focus management, autosave to localStorage, and M11/M12 transitions.
```text
Build /apply/[cohortSlug] per PRD 3.3 and 6.3-6.4. Server component loads the cohort and shows the
closed message (PRD 8.4) if closed. Client Stepper with React Hook Form, one Zod schema per step in
lib/validation/application.ts (fill steps in T09). Mobile: sticky bottom bar with Back/Continue
(56px). Desktop: right step rail; completed steps clickable. Progress bar uses transform scaleX
(M12). Step transitions per M11 using motion/react AnimatePresence with transform strings, 240ms in,
160ms out, opacity-only under reduced motion. On failed Continue focus an ErrorSummary listing links
to fields; on step change focus the step heading and announce "Step N of 7, Title" in a polite live
region. useAutosave: debounce 800ms to localStorage key ccai:app:{cohortSlug}; status text per 8.4.
No WhatsApp float on this route; show the "Need help?" line instead. Playwright: keyboard-only pass
through all steps with dummy schemas.
```

#### T09. Steps 1 to 5: fields and validation
**Done when:** every field in PRD 6.2 Steps 1-5 exists with the listed rules and messages; server drafts saved from Step 2 on.
```text
Implement Steps 1-5 exactly as the tables in PRD 6.2: field types, options, required flags and rules.
Use three selects for date of birth with an 18+ check; Nigeria state select (36 + FCT) switching to a
text field for other countries; libphonenumber-js phone fields defaulting to +234 storing E.164;
email typo suggestion for common domains; repeaters for other qualifications and theological training
(max 3); word counters for the statements with live counts. Error messages follow PRD 6.3 wording style.
Create server action saveDraft(cohortSlug, step, values) that, from Step 2, upserts the application
row (email is the draft key per cohort plus a signed draft id cookie), re-validates with the same Zod
schema, stores searchable columns and puts the rest in answers jsonb. Rate limit it. Unit-test every schema.
```

#### T10. Step 6: document uploads
**Done when:** uploads go direct to private storage with progress, retry, replace, compression and server verification.
```text
Implement Step 6 per PRD 6.2 and 6.5. UploadField component: accept list and size limits per document
type; passport photo compressed in the browser with browser-image-compression (max 1200px, ~400KB)
and previewed in a 3:4 frame; server action createUploadUrl returns a Supabase signed upload URL for
path {cohortId}/{applicationId}/{kind}-{uuid}.{ext}; upload via XHR with progress (M14) and retry;
server action confirmUpload verifies existence, size, magic bytes (PDF, JPEG, PNG, DOC/DOCX) and stores
a row in application_documents with sha256. Required documents gate Continue. Never expose public URLs.
Integration test with a fake PDF that has a .pdf extension but PNG bytes: it must be rejected.
```

#### T11. Step 7: review, consent, submit, reference
**Done when:** submission works end to end without a fee; reference numbers are unique under concurrency.
```text
Implement Step 7 per PRD 6.2: read-only grouped summary with Edit links that return to Review;
the three required checkboxes and optional marketing consent; Turnstile verification server-side.
Server action submitApplication: re-validate all steps, verify required documents, check the cohort is
open, then in one transaction increment cohorts.seq and set reference CCAI-{CODE}-{YYMM}-{seq padded to 4}
(PRD 6.7), status submitted, submittedAt, consent timestamp; write a status_events row. Set an HTTP-only
signed cookie with the reference and redirect to /apply/submitted (no reference in the URL). If the cohort
has applicationFeeKobo > 0, do not submit here; hand off to T12. Rate limit. Add a test that runs 20
concurrent submits and asserts 20 distinct sequential references.
```

#### T12. Application fee with Paystack (only if the client confirms a fee)
**Done when:** test-mode payments verify via callback and webhook, idempotently.
```text
Implement PRD 6.6 with the Paystack REST API (lib/paystack.ts). startPayment creates a pending payments
row and initialises a transaction (amount in kobo, email, reference = payment id, callback_url, metadata
with application id). /apply/payment/callback verifies server-side and, on success with matching amount
and currency, marks paid and runs the same submit transaction as T11, then redirects to /apply/submitted.
/api/webhooks/paystack verifies x-paystack-signature (HMAC SHA512 of the raw body with the secret key),
handles charge.success idempotently. Abandoned payments leave the application as a draft with a retry
button on Review. Unit-test signature verification; Playwright test with Paystack test card in preview.
```

#### T13. Emails and acknowledgement PDF
**Done when:** applicant and admin emails send from the institute domain; the acknowledgement PDF downloads and attaches.
```text
Set up Resend and React Email per PRD 6.8 for R1: Application submitted (applicant, PDF attached),
New application (admissions list, no personal documents, link to admin record), Payment receipt.
Shared layout: emblem on navy header, Atkinson 18px body, plain language from PRD 8.4. Build the
acknowledgement slip with @react-pdf/renderer (letterhead, reference, applicant name, programme, intake,
submitted date, next steps, contact). /apply/submitted offers "Download acknowledgement" via a route that
reads the signed cookie. Log sends; never block submission on an email failure (retry in background).
```

#### T14. Admin portal
**Done when:** staff can sign in, filter, review, view documents, change status with emails, add notes and export CSV; everything audited.
```text
Build /admin per PRD 6.10. Supabase magic-link login restricted to active staff_users; proxy.ts gates
/admin and every admin server action re-checks role (owner, reviewer, viewer). Pages: dashboard counts
by status and simple submissions-per-day bars; applications list with server-side search, filters,
sorting and pagination (50); detail page with sections, photo, DocumentViewer using 5-minute signed URLs
fetched on demand, status control that opens a dialog previewing the exact email (editable) before
confirming, internal notes, activity log; CSV export of the current filter (no document links);
cohorts editor that calls revalidatePath for public pages. Write audit_log rows for document views,
exports and status changes. Toasts per M17. Desktop-first but usable on a tablet. noindex everywhere.
```

#### T15. SEO, analytics, monitoring, security headers
**Done when:** metadata, sitemap, robots, OG images, analytics, Sentry and headers are in place.
```text
Implement PRD 3.5 and 6.12: route metadata with the title template, sitemap.ts, robots.ts disallowing
/admin, /apply/*/resume and /status; Vercel Analytics and Speed Insights; Sentry for server and client;
security headers in next.config (HSTS, CSP allowing only self, Paystack, Turnstile, Supabase, Vercel,
Google Fonts not needed because next/font self-hosts), Referrer-Policy, Permissions-Policy,
X-Content-Type-Options. Verify the CSP does not break Paystack redirects or Turnstile.
```

#### T16. R1 QA and launch
**Done when:** every item in Section 10.2 passes and the client has approved the TODO_CLIENT list.
```text
Run the full launch checklist in PRD 10.2. Produce a short report: what passed, what failed, what is
still TODO_CLIENT. Run Playwright e2e at 375x812 and 1280x800, axe on every route and apply step,
Lighthouse CI mobile on Home, Programme and Apply. Fix every serious issue before reporting.
```

### Release 2: Experience

#### T17. Land-points pipeline
```text
Write scripts/build-land-points.ts per PRD 5.2 "Data pipeline": world-atlas 110m land via
topojson-client, 60,000-point Fibonacci sphere, keep land with d3-geo geoContains, flag Nigeria
(ISO 566), thin to 12,000 (full) with every second point as the lite set, write Int16-quantised xyz
plus Uint8 flags to public/3d/land-points.bin with a tiny header (counts). Add a loader that decodes it
into Float32 positions and a flags attribute. Unit-test latLngToVec3 against known points and that the
file is under 90 KB.
```

#### T18. Globe scene
```text
Build the R3F scene in components/hero/globe per PRD 5.2: GlobeBody (fresnel shader as given),
Atmosphere (BackSide additive), Graticule (30-degree lines at 12% leaf), LandPoints (Points with the
given shaders, back-face fade, Nigeria brighter), OriginBeacon (additive sprite, 2.4s breathe),
Arcs (CubicBezierLine base + dashed pulse with animated dashOffset, control points lifted per the formula),
Ripples (pool of 8 rings). Implement the timeline table exactly, faceLatLng(ORIGIN) initial rotation,
±0.12 rad Y oscillation over 24s, pointer spring tilt only for hover-capable pointers, and the scroll exit
writing to refs read in useFrame (no React state per frame). Keep uniforms and geometries memoised;
never allocate in useFrame. Colours from the tokens. Respect the triangle and draw-call budget.
```

#### T19. Globe integration, tiers, poster
```text
Build HeroGlobe.tsx and useGlobeTier per PRD 5.2 tiers table and "Loading and fallback": poster <img>
visible from first paint; dynamic import of GlobeCanvas with ssr:false mounted via useIdleMount
(requestIdleCallback, 1500ms timeout) only when tier != poster; crossfade M2; frameloop 'never' when
off-screen or tab hidden; webglcontextlost falls back to the poster; reduced motion renders one static
frame. Add a /dev/globe-poster route that renders the final frame and lets me download a PNG; convert it to
AVIF and WebP under 45 KB and replace the placeholder. Verify every acceptance criterion in PRD 5.2 and
report measurements (chunk size, LCP, fps on a throttled mobile profile).
```

#### T20. Motion pass
```text
Audit the site against the motion inventory in PRD 5.1. Anything that moves and is not in the table:
remove it. Anything in the table not yet implemented: implement it with the listed values. Then review
using the emil-design-eng checklist and output a single Before/After/Why markdown table of fixes made.
Check reduced motion on every page.
```

#### T21. Success seal
```text
Build components/brand/Seal.tsx and the /apply/submitted page per PRD 5.4: SVG laurel ring (two branches,
18 leaves each), institute name on a circular path in small Caslon capitals, centre text and reference in
tabular Atkinson bold. First-view sequence with the given timings (spring scale/blur, stroke draw,
reference unclip, guilloché rosette fade), sessionStorage flag, focus to h1 on mount, Copy reference
button confirming "Copied". Static under reduced motion.
```

#### T22. Status tracker with one-time code
```text
Build /status per PRD 6.9: POST reference + email, identical response whether matched or not, 6-digit code
emailed (hashed in tokens, 10 minutes, 5 attempts), 30-minute signed HTTP-only session cookie, timeline view,
officer message and an upload control when status is more_info_requested (re-using UploadField with kind
"requested"); uploading moves the application back to under_review and alerts admissions. Turnstile and
rate limits on both steps.
```

#### T23. Save and finish later
```text
Implement the resume flow in PRD 6.4: "Save and finish later" emails a resume link with a 32-byte token
stored as SHA-256 with 14-day expiry; /apply/[cohortSlug]/resume validates it, loads the server draft and
files, sets the draft cookie and opens the stepper at currentStep. Add the 48-hour deadline reminder as a
scheduled job (Vercel Cron) for drafts with an email and no submission.
```

#### T24. Admission letter and tuition payment
```text
Implement the Admission offer flow (PRD 6.8, 6.10): when an officer marks an application admitted, generate
the admission letter PDF (letterhead, reference, programme, dates, tuition, acceptance deadline, President's
signature image, the exact certification statement), attach it to the Offer email with a Paystack tuition
payment link (purpose tuition), and add an "Accept offer" action on /status. A verified tuition payment
moves the application to enrolled and notifies admissions.
```

#### T25. Design review (Phase 7)
```text
Run the design review in PRD Section 10.1 against .design/ccai-website/DESIGN_BRIEF.md. Capture Playwright
screenshots of every public route and every apply step at 375, 768 and 1280 into
.design/ccai-website/screenshots/ using the naming pattern review-[page]-[device]-[width].png, plus the
seal and the globe tiers. Write DESIGN_REVIEW.md with must-fix, should-fix and nice-to-have items, each
tied to a screenshot and to the brief principle it violates. Motion findings use the Before/After/Why table.
```

---

## 10. Phase 7: Review, QA and launch

### 10.1 Design review checklist (run against the brief)

| Check | Pass condition |
|---|---|
| One memorable thing | The globe is the only spectacle; no other section competes for attention |
| Gold means something | Every gold element is a signal, achievement, primary action or confirmation |
| Generic tells absent | None of the items in 2.6 appear anywhere |
| Typography | Caslon only for h1, h2, seal and letter; body 18 px; measure under 70 characters; sentence case |
| Readability | A 60-year-old can complete Step 2 on a 5.5-inch Android without zooming |
| Hierarchy of radii | Pages 2 px, controls 8 px, panels 16 px, pills only for chips and WhatsApp |
| Copy | Specific, plain, no "world-class", no unapproved quotes from the President |
| Honest claims | Certification statement identical on programme page, admissions page, letter |
| Motion | Matches 5.1 exactly; reduced motion verified |
| Trust signals | Phone, WhatsApp, email, President's name and photo visible without hunting |

### 10.2 Launch checklist (R1)

- [ ] All TODO_CLIENT values resolved or explicitly approved as placeholders
- [ ] Acronym decided and applied everywhere (site, emails, references, PDFs)
- [ ] Certification statement approved in writing
- [ ] Cohort dates, deadline, fees correct in production DB
- [ ] Full application tested on a real low-end Android over mobile data, and on an iPhone
- [ ] Paystack live keys, webhook registered, one real low-value payment refunded successfully (if fee)
- [ ] Emails arrive in Gmail and Yahoo inboxes (not spam); SPF, DKIM, DMARC pass
- [ ] Staff accounts created; a staff member reviewed a test application and changed its status
- [ ] RLS test passes against production; storage bucket private
- [ ] Privacy notice and terms reviewed and published
- [ ] axe: zero serious issues; Lighthouse mobile performance 90+ on Home, Programme, Apply
- [ ] Sentry receiving events; uptime monitor active
- [ ] OG image previews correctly when the programme link is pasted into WhatsApp
- [ ] Test data removed; reference sequence reset to 0
- [ ] Backup confirmed

---

## Appendix A. Master Context Prompt

Paste this at the start of every new coding-agent session.

```text
You are the design engineer building the website and online admission system for the Classic Care and
Affluence Institute (placeholder acronym CCAI, a single constant). The full specification is
docs/PRD.md; the design-flow files are in .design/ccai-website/. Read the PRD sections relevant to the
task before writing code, and follow them exactly. If the PRD and my message conflict, ask.

Non-negotiables:
- Stack: Next.js 16 App Router, React 19, TypeScript strict, Tailwind v4 tokens from PRD 4.6, Supabase
  (Postgres, Auth for staff only, private Storage), Drizzle, Resend, Paystack, React Three Fiber on Home only.
- Audience: Nigerian ministers, often on low-end Android phones over mobile data. 18px body, 48px targets,
  plain sentence-case copy, British spelling ("programme", "enrol").
- Design: navy and gold, Libre Caslon Display for h1/h2 only, Atkinson Hyperlegible Next for everything
  else. Gold is never text on white. Avoid every generic pattern in PRD 2.6.
- Motion: only what PRD 5.1 lists, with its exact durations and easings; transform/opacity/clip-path only;
  never transition: all; hover effects inside (hover: hover) and (pointer: fine); full reduced-motion support.
- Security and privacy: validate on the server with the shared Zod schemas; no PII in URLs; service role
  only in server code; private documents via short-lived signed URLs; Turnstile and rate limits on public
  actions; follow PRD 6.12.
- Honesty: never invent facts about the institute (fees, dates, accreditation, quotes). Use TODO_CLIENT
  placeholders and list them.
- Quality floor: accessible (WCAG 2.2 AA), responsive at 375/768/1280, tests for logic you add.

Work one task at a time. When done, list what you built, how you verified it, and any TODO_CLIENT gaps.
```

## Appendix B. Arc destinations

Origin (config): Abuja 9.06, 7.49 (switch to Lagos 6.52, 3.38 or the institute's actual city once confirmed).

| City | Lat | Lng | Region |
|---|---|---|---|
| Accra | 5.60 | -0.19 | West Africa |
| Kinshasa | -4.32 | 15.31 | Central Africa |
| Nairobi | -1.29 | 36.82 | East Africa |
| Johannesburg | -26.20 | 28.05 | Southern Africa |
| London | 51.51 | -0.13 | Europe |
| Dubai | 25.20 | 55.27 | Middle East |
| Houston | 29.76 | -95.37 | North America |
| Toronto | 43.65 | -79.38 | North America |
| São Paulo | -23.55 | -46.63 | South America |
| Seoul | 37.57 | 126.98 | East Asia |
| Manila | 14.60 | 120.98 | South-East Asia |
| Sydney | -33.87 | 151.21 | Oceania |

Lite tier uses the first six launched in rotation; full tier uses all twelve.

## Appendix C. Message to send the client

```text
Good day sir. To complete the website and open online admissions, please confirm the following:

1. The short name to use: CCAI or CCAA?
2. First class date and application closing date for the November intake.
3. Tuition fee, and whether there is an application fee (amount).
4. Minimum entry qualification (for example first degree/HND, or ministry experience accepted).
5. The exact certificate awarded and the wording we should use about accreditation or recognition.
6. The email address(es) that should receive applications, and who on your team will review them.
7. Access to the domain classiccareinstitute.org (for the website and the official email).
8. A Paystack business account in the Institute's name (or permission to set one up).
9. How classes will hold (Zoom, Google Meet, WhatsApp, etc.) and the usual days/times.
10. Your high-resolution photo, a short bio, and the logo file in the best quality available.

Once I have items 1 to 8, admissions can go live within a week.
```
