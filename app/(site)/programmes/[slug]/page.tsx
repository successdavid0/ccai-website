import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SITE } from "@/content/site";
import { getProgramme, PROGRAMMES } from "@/content/programmes";
import { isTodoClient } from "@/content/todo";
import { APPLY_HREF } from "@/content/nav";
import { ButtonLink } from "@/components/ui/Button";
import { CurriculumSpread } from "@/components/programme/CurriculumSpread";

// Best-known cohort window from the flyer; exact dates are TODO_CLIENT (T04 cohort).
const COHORT = {
  name: "November 2026 intake",
  startDate: "2026-11-01",
  endDate: "2027-01-31",
  factsLine: "3 months · fully online · November 2026 to January 2027",
} as const;

export function generateStaticParams() {
  return PROGRAMMES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = getProgramme(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.strapline,
    alternates: { canonical: `/programmes/${p.slug}` },
  };
}

export default async function ProgrammePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const programme = getProgramme(slug);
  if (!programme) notFound();

  const certification = isTodoClient(programme.certification)
    ? null
    : programme.certification;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: programme.title,
    description: programme.strapline,
    provider: {
      "@type": "EducationalOrganization",
      name: SITE.name,
      sameAs: SITE.url,
    },
    ...(certification ? { educationalCredentialAwarded: certification } : {}),
    hasCourseInstance: [
      {
        "@type": "CourseInstance",
        name: COHORT.name,
        courseMode: "online",
        startDate: COHORT.startDate,
        endDate: COHORT.endDate,
        location: { "@type": "VirtualLocation", url: SITE.url },
      },
    ],
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero — navy night (header is transparent over /programmes/*). */}
      <section className="on-night bg-[color:var(--color-navy)] text-white">
        <div className="mx-auto max-w-[1200px] px-5 pt-24 pb-16">
          <h1
            className="max-w-[20ch] !text-white"
            style={{ fontSize: "var(--text-display)", lineHeight: 1.04 }}
          >
            {programme.title}
          </h1>
          <p className="mt-6 max-w-[58ch] text-[length:var(--text-lead)] text-white/85">
            {programme.strapline}
          </p>
          <p className="mt-4 text-white/70">{COHORT.factsLine}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <ButtonLink href={APPLY_HREF} variant="primaryOnNavy">
              Start your application
            </ButtonLink>
            <a href="/status" className="text-white hover:underline">
              Already applied? Check your status
            </a>
          </div>
        </div>
      </section>

      {/* Mobile sticky Apply bar — in the flow right after the title block, it
          pins to the viewport bottom while the body scrolls. Hidden on desktop. */}
      <div className="sticky bottom-0 z-40 border-t border-[color:var(--color-line)] bg-white/95 px-5 py-3 backdrop-blur lg:hidden">
        <div className="flex items-center justify-between gap-3">
          <span className="text-[0.95rem] text-[color:var(--color-slate)]">
            {COHORT.name}
          </span>
          <ButtonLink href={APPLY_HREF}>Apply now</ButtonLink>
        </div>
      </div>

      <Section title="Overview" tone="white">
        <p className="max-w-[62ch] text-[length:var(--text-lead)]">
          {programme.strapline}
        </p>
      </Section>

      <Section title="What you will study" tone="chapel">
        <CurriculumSpread modules={programme.modules} />
      </Section>

      <Section title="Who this programme is for" tone="white">
        <dl className="max-w-[70ch] divide-y divide-[color:var(--color-line)]">
          {programme.whoShouldEnrol.map((r) => (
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
      </Section>

      <Section title="Schedule and delivery" tone="chapel">
        <ul className="max-w-[62ch] space-y-2 text-[color:var(--color-slate)]">
          <li>
            Fully online over three months, November 2026 to January 2027.
          </li>
          <li className="italic opacity-80">
            Live session days and times (WAT), weekly time commitment and the
            platform are still to be confirmed by the institute.
          </li>
        </ul>
      </Section>

      <Section title="Fees and payment" tone="white">
        <ul className="max-w-[62ch] space-y-2 text-[color:var(--color-slate)]">
          <li className="italic opacity-80">
            Tuition, any application fee and the refund policy are still to be
            confirmed. Payment will be by card, bank transfer or USSD through
            Paystack.
          </li>
        </ul>
      </Section>

      <Section title="Certification" tone="chapel">
        {certification ? (
          <p className="max-w-[62ch]">{certification}</p>
        ) : (
          <p className="max-w-[62ch] text-[color:var(--color-slate)] italic opacity-80">
            The exact certification statement is awaiting the institute&rsquo;s
            written approval and will appear here and on the application.
          </p>
        )}
      </Section>

      <Section title="Faculty" tone="white">
        <p className="font-bold text-[color:var(--color-navy)]">
          {SITE.president.name}
        </p>
        <p className="text-[color:var(--color-slate)]">
          {SITE.president.title}
        </p>
        <p className="mt-2 text-[color:var(--color-slate)]">
          Further faculty will be listed as the institute confirms them.
        </p>
      </Section>

      <Section title="Questions" tone="chapel">
        <div className="max-w-[72ch] divide-y divide-[color:var(--color-line)]">
          {programme.faq.map((item) => (
            <details key={item.question} className="group py-3">
              <summary className="cursor-pointer list-none font-bold text-[color:var(--color-navy)]">
                {item.question}
              </summary>
              <p className="mt-2 text-[color:var(--color-slate)]">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </Section>

      <Section title="Key dates" tone="white">
        <dl className="max-w-[62ch] space-y-2 text-[color:var(--color-slate)]">
          <Row term="Applications open">1 October 2026 (to be confirmed)</Row>
          <Row term="Applications close">To be confirmed</Row>
          <Row term="Decisions">Within 5 working days of submitting</Row>
          <Row term="Classes start">November 2026 (to be confirmed)</Row>
        </dl>
      </Section>

      {/* Closing CTA */}
      <section className="on-night bg-[color:var(--color-night)] text-white">
        <div className="mx-auto max-w-[1200px] px-5 py-16 text-center">
          <h2 className="!text-white" style={{ fontSize: "var(--text-h2)" }}>
            Ready to apply?
          </h2>
          <p className="mx-auto mt-4 text-white/80">
            It takes about 20 minutes and your answers save as you go.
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

function Section({
  title,
  tone,
  children,
}: {
  title: string;
  tone: "white" | "chapel";
  children: React.ReactNode;
}) {
  const bg = tone === "chapel" ? "bg-[color:var(--color-chapel)]" : "";
  return (
    <section className={bg}>
      <div className="mx-auto max-w-[1200px] px-5 py-16">
        <h2 style={{ fontSize: "var(--text-h2)" }}>{title}</h2>
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}

function Row({ term, children }: { term: string; children: React.ReactNode }) {
  return (
    <div className="sm:flex sm:gap-6">
      <dt className="font-bold text-[color:var(--color-navy)] sm:w-48 sm:shrink-0">
        {term}
      </dt>
      <dd className="mt-1 sm:mt-0">{children}</dd>
    </div>
  );
}
