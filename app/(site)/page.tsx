import type { Metadata } from "next";
import { SITE } from "@/content/site";
import { DECM } from "@/content/programmes/decm";
import { APPLY_HREF } from "@/content/nav";
import { ButtonLink } from "@/components/ui/Button";
import { HeroGlobe } from "@/components/home/HeroGlobe";
import { CurriculumSpread } from "@/components/programme/CurriculumSpread";

/**
 * Home page (PRD 3.3, copy from 8.1). Hero on a navy "night" section with the
 * server-rendered <h1> as the LCP element and the M1 load sequence (CSS only).
 * Restraint rules from PRD 2.6: no all-caps eyebrows, no single-word accent, no
 * stat tiles, no fade-up on every section — M1 is the one entrance moment.
 *
 * The curriculum section here is an interim static list; T06 replaces it with
 * the animated book spread (CurriculumSpread, M9/M10) and the real month-marker
 * mapping once the client confirms it.
 */
export const metadata: Metadata = {
  description: DECM.strapline,
  alternates: { canonical: "/" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: SITE.name,
  alternateName: SITE.acronym,
  url: SITE.url,
  description: SITE.description,
  telephone: SITE.phone.e164,
  email: SITE.email.admissions,
  slogan: SITE.tagline,
};

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1. Hero — navy night, left-aligned, globe cropped bottom-right. */}
      <section className="on-night relative overflow-hidden bg-[color:var(--color-navy)] text-white">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-5 pt-24 pb-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-center lg:pb-28">
          <div>
            <p className="hero-rise hero-rise-1 text-[color:var(--color-leaf)]">
              Applications are open for the November 2026 intake
            </p>
            <h1
              className="hero-rise hero-rise-2 mt-4 max-w-[16ch] !text-white"
              style={{ fontSize: "var(--text-display)", lineHeight: 1.04 }}
            >
              Equipping Kingdom communicators for a digital world
            </h1>
            <p className="hero-rise hero-rise-3 mt-6 max-w-[52ch] text-[length:var(--text-lead)] text-white/85">
              A three-month online Professional Postgraduate Diploma in Digital
              Evangelism and Christian Media, for pastors, ministers and
              believers who want to carry the gospel further with today&rsquo;s
              tools.
            </p>
            <p className="hero-rise hero-rise-4 mt-4 text-white/70">
              3 months, fully online, November 2026 to January 2027
            </p>
            <div className="hero-rise hero-rise-5 mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <ButtonLink href={APPLY_HREF} variant="primaryOnNavy">
                Start your application
              </ButtonLink>
              <a href="#curriculum" className="text-white hover:underline">
                See the curriculum
              </a>
            </div>
            <p className="hero-rise hero-rise-6 mt-10 max-w-[46ch] text-[0.95rem] text-white/60 italic">
              &ldquo;Go ye into all the world, and preach the gospel to every
              creature.&rdquo; Mark 16:15
            </p>
          </div>

          {/* Desktop: the globe sits to the right. */}
          <HeroGlobe className="hidden w-full max-w-[460px] justify-self-end lg:block" />
        </div>

        {/* Mobile: the globe appears below the text, cropped at the bottom edge. */}
        <div className="-mb-16 flex justify-center lg:hidden">
          <HeroGlobe className="h-[280px] w-[280px]" />
        </div>
      </section>

      {/* 2. Why this programme + President block — chapel white. */}
      <section className="bg-[color:var(--color-chapel)]">
        <div className="mx-auto grid max-w-[1200px] gap-12 px-5 py-20 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-start">
          <div>
            <h2 style={{ fontSize: "var(--text-h2)" }}>
              Your message deserves to travel further
            </h2>
            <p className="mt-6 max-w-[62ch] text-[length:var(--text-lead)]">
              Most congregations now meet the Church on a phone before they meet
              it in a building. This programme teaches ministers and Christian
              communicators to plan, create and lead ministry online with skill
              and integrity: from your first live stream to a media strategy for
              missions.
            </p>
            <p className="mt-4 max-w-[62ch]">
              You study online over three months, with live sessions and
              recorded lessons you can return to, alongside ministers from
              across Nigeria and beyond.
            </p>
          </div>

          <figure className="rounded-[16px] border border-[color:var(--color-line)] bg-white p-6">
            <div
              className="aspect-[4/5] w-full rounded-[8px] bg-[color:var(--color-vellum)]"
              aria-hidden="true"
            />
            <figcaption className="mt-4">
              <p className="font-bold text-[color:var(--color-navy)]">
                {SITE.president.name}
              </p>
              <p className="text-[color:var(--color-slate)]">
                {SITE.president.title}
              </p>
              <p
                className="mt-3 text-[color:var(--color-slate)] italic"
                style={{ fontFamily: "var(--font-display)" }}
              >
                [President&rsquo;s welcome — to be written or approved by the
                President before publishing.]
              </p>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 3. Curriculum — chapel white. The book spread (M9/M10). */}
      <section id="curriculum" className="bg-[color:var(--color-chapel)] pb-20">
        <div className="mx-auto max-w-[1200px] px-5">
          <h2 style={{ fontSize: "var(--text-h2)" }}>What you will study</h2>
          <p className="mt-4 text-[color:var(--color-slate)]">
            Eight modules across three months, taught in sequence.
          </p>
          <div className="mt-8">
            <CurriculumSpread modules={DECM.modules} />
          </div>
        </div>
      </section>

      {/* 4. Who should enrol — plain list of roles, not cards, not numbered. */}
      <section className="mx-auto max-w-[1200px] px-5 py-20">
        <h2 style={{ fontSize: "var(--text-h2)" }}>
          Who this programme is for
        </h2>
        <dl className="mt-8 max-w-[70ch] divide-y divide-[color:var(--color-line)]">
          {DECM.whoShouldEnrol.map((r) => (
            <div key={r.role} className="py-4 sm:flex sm:gap-6">
              <dt className="font-bold text-[color:var(--color-navy)] sm:w-64 sm:shrink-0">
                {r.role}
              </dt>
              <dd className="mt-1 text-[color:var(--color-slate)] sm:mt-0">
                {r.gain}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 5. How to apply — an ordered list, because it IS a sequence. */}
      <section className="bg-[color:var(--color-chapel)]">
        <div className="mx-auto max-w-[1200px] px-5 py-20">
          <h2 style={{ fontSize: "var(--text-h2)" }}>How to apply</h2>
          <ol className="mt-8 grid max-w-[80ch] gap-6 sm:grid-cols-2">
            {[
              "Apply online. It takes about 20 minutes; your answers save as you go.",
              "Upload your documents: a passport photograph and your highest qualification.",
              "We review your application within 5 working days.",
              "Receive your admission letter by email, with payment details and your start date.",
            ].map((step, i) => (
              <li key={i} className="flex gap-4">
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[color:var(--color-navy)] text-white tabular-nums"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {i + 1}
                </span>
                <span className="pt-1">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 6. Closing CTA — navy. */}
      <section className="on-night bg-[color:var(--color-night)] text-white">
        <div className="mx-auto max-w-[1200px] px-5 py-20 text-center">
          <h2 className="!text-white" style={{ fontSize: "var(--text-h2)" }}>
            Applications close on [date to be confirmed]
          </h2>
          <p className="mx-auto mt-4 text-white/80">
            Questions first? Call or WhatsApp us on {SITE.phone.local}.
          </p>
          <div className="mt-8 flex justify-center">
            <ButtonLink href={APPLY_HREF} variant="primaryOnNavy">
              Start your application
            </ButtonLink>
          </div>
        </div>
      </section>
    </main>
  );
}
