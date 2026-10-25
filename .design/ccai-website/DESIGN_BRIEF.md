# CCAI website — design brief

> Working copy of PRD sections 1 (Grill) and 2 (Design brief). The full document
> is `docs/PRD.md`; this file is the design-flow brief that the design review in
> `DESIGN_REVIEW.md` is run against.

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
| Phone | Flyer | 0805 735 0423 (international: +234 805 735 0423) |
| Domain | Flyer | www.classiccareinstitute.org |
| President | Flyer | Prof. Onuh Solomon A. |
| Logo asset | Received 23 Oct 2026 | Saved at `public/brand/logo-full.png` (1536×1024). Tagline on the logo reads **LEADERSHIP · PROFESSIONAL · GLOBAL IMPACT**. |

### 1.2 Inconsistencies to resolve with the client

1. **Acronym.** CCAI vs CCAA. Single constant `SITE.acronym` (placeholder "CCAI").
2. **Tagline.** "Professional" (logo) vs "Professional Studies" (flyer). Recommend "Professional Studies".
3. **Exact dates.** Need first class date, application deadline, admission decision date.

### 1.3 Decisions already made

Next.js 16 App Router + TypeScript; Supabase (Postgres, Auth, private Storage, EU region);
Drizzle; Paystack (NGN); Resend + React Email; Vercel (`lhr1`/`fra1`); typed config +
DB cohorts; British English; light theme with navy "night" sections (no dark toggle in R1);
one 3D scene only (the hero globe).

### 1.4 Questions for the client

Blocking for R1: acronym; first class/closing dates; tuition + application fee; entry
requirements; certificate wording and accreditation claim; alert/reviewer emails; official
email + DNS access; Paystack account; class delivery platform/times; published address.
Non-blocking (R2): President portrait + bio, faculty, testimonials, socials, refund policy,
scholarships, future programmes, welcome video. Full list in `docs/PRD.md` §1.4 and the
client message in Appendix C.

### 1.5 Honest-claims rule

State exactly what certificate is awarded and by which body, in client-signed wording.
Never imply university/NUC accreditation without proof. Keep the certification statement
identical on the programme page, admissions page and admission letter.

### 1.6 Timeline reality

Today is 23 Oct 2026; intake starts November. R1 (admissions live) in 7–10 days; R2
(3D globe, motion, status tracker, letters) +7 days; R3 (growth) later.

---

## 2. Phase 2: Design brief

### 2.1 Purpose

Turn a person who saw the flyer on WhatsApp into a submitted, complete application in a
single sitting on a phone. Second job: make a young institute look as credible as its emblem.

### 2.2 Audiences

- **Pastor Emmanuel, 52** (Makurdi) — mid-range Android, patchy 4G, reads with glasses.
  Needs large readable text, plain words, autosave, phone/WhatsApp reassurance, clear fee/date.
- **Grace, 24** (Lagos campus media lead) — wants detailed modules, schedule, certificate
  wording, a fast apply flow.
- **Rev. Daniel, 40** (Houston diaspora) — needs time-zone, international payment, proof it's real.
- **Admissions officer** — clean list, filters, document viewing, one-click status + email, CSV.

### 2.3 Goals and success metrics

Started→submitted ≥ 60%; mobile completion ≥ 90%; Home LCP < 2.5 s on mid Android/4G;
review time < 3 min; programme-page bounce < 45%.

### 2.4 Aesthetic direction: "Into All the World"

Mark 16:15 — a message leaving one point and reaching many. **Gold light travelling across a
navy night.** Navy = night sky + seriousness; gold = light/laurel/seal, used where something
is sent, achieved or confirmed; the book = the curriculum (contents-page layout, not cards);
engraving (guilloché) = certificate/"affluence" feel without stock photos.

### 2.5 Design principles

1. One memorable thing (the hero globe). 2. Readable by a 60-year-old on a cracked screen
(18px body, 48px targets, high contrast, plain words). 3. Every gold element means something.
4. Credibility through specifics. 5. The form is the product.

### 2.6 What we will not ship

Cream+terracotta / acid-green-on-black / broadsheet hairlines; identical grey-shadow cards;
tracked-out ALL-CAPS eyebrows; headlines with one coloured/italic word; `01/02/03` markers on
non-sequences (modules ARE a sequence, so numbered; "who should enrol" is not); arrows on every
button; middle-dot meta; monospace small labels; stock laptop/graduation-cap photos; script
fonts; section-by-section fade-up-on-scroll.

### 2.7 Plan → critique → revise

Generic first pass (centred hero + President photo, stat tiles, 8-card module grid, carousel)
is the flyer in a template. Revised: left-aligned navy hero with cropped 3D globe + gold arcs;
facts as one quiet line (not tiles); modules as a two-page contents spread; who-should-enrol as
a plain list; President as a signed letter-style welcome; guilloché only in footer + success screen.
