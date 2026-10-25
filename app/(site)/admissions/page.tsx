import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { PageHero, Section, PendingNote } from "@/components/layout/Page";
import { APPLY_HREF } from "@/content/nav";
import { SITE } from "@/content/site";
import { isTodoClient } from "@/content/todo";
import {
  APPLICATION_STEPS,
  ENTRY_REQUIREMENTS,
  KEY_DATES,
} from "@/content/admissions";
import { DOCUMENT_REQUIREMENTS } from "@/content/documents";

export const metadata: Metadata = {
  title: "Admissions",
  description:
    "How to apply to Classic Care and Affluence Institute: entry requirements, documents, fees and key dates for the November 2026 intake.",
  alternates: { canonical: "/admissions" },
};

export default function AdmissionsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Admissions"
        title="How to apply"
        lead="Applications are online and take about twenty minutes. Your answers save as you go, so you can start now and finish later."
      />

      <Section title="The application, step by step" tone="white">
        <ol className="max-w-[72ch] space-y-5">
          {APPLICATION_STEPS.map((step, i) => (
            <li key={step.title} className="flex gap-4">
              <span
                aria-hidden="true"
                className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[color:var(--color-navy)] font-bold text-white"
              >
                {i + 1}
              </span>
              <div>
                <p className="font-bold text-[color:var(--color-navy)]">
                  {step.title}
                </p>
                <p className="mt-1 text-[color:var(--color-slate)]">
                  {step.detail}
                </p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-8">
          <ButtonLink href={APPLY_HREF}>Start your application</ButtonLink>
        </div>
      </Section>

      <Section title="Who can apply" tone="chapel">
        <dl className="max-w-[72ch] divide-y divide-[color:var(--color-line)]">
          {ENTRY_REQUIREMENTS.map((req) => (
            <div key={req.label} className="py-4 sm:flex sm:gap-6">
              <dt className="font-bold text-[color:var(--color-navy)] sm:w-56 sm:shrink-0">
                {req.label}
              </dt>
              <dd className="mt-1 sm:mt-0">
                {isTodoClient(req.detail) ? (
                  <PendingNote>To be confirmed by the institute.</PendingNote>
                ) : (
                  req.detail
                )}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="Documents you will need" tone="white">
        <p className="max-w-[62ch] text-[color:var(--color-slate)]">
          Have these ready before you reach the upload step. Only the first two
          are required.
        </p>
        <ul className="mt-6 max-w-[72ch] divide-y divide-[color:var(--color-line)] border-y border-[color:var(--color-line)]">
          {DOCUMENT_REQUIREMENTS.map((doc) => (
            <li key={doc.label} className="py-4">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-bold text-[color:var(--color-navy)]">
                  {doc.label}
                </span>
                <span className="text-[0.85rem] font-bold tracking-wide text-[color:var(--color-laurel)] uppercase">
                  {doc.required ? "Required" : "Optional"}
                </span>
              </div>
              <p className="mt-1 text-[color:var(--color-slate)]">
                {doc.formats.join(", ")} · up to {doc.maxSize}
                {doc.note ? ` · ${doc.note}` : ""}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Fees" tone="chapel">
        <p className="max-w-[62ch]">
          <PendingNote>
            Tuition, any application fee and the refund policy are still to be
            confirmed by the institute. Payment will be by card, bank transfer
            or USSD through Paystack.
          </PendingNote>
        </p>
      </Section>

      <Section title="Key dates — November 2026 intake" tone="white">
        <dl className="max-w-[62ch] space-y-2 text-[color:var(--color-slate)]">
          {KEY_DATES.map((d) => (
            <div key={d.label} className="sm:flex sm:gap-6">
              <dt className="font-bold text-[color:var(--color-navy)] sm:w-48 sm:shrink-0">
                {d.label}
              </dt>
              <dd className="mt-1 sm:mt-0">
                {isTodoClient(d.value) ? (
                  <PendingNote>To be confirmed</PendingNote>
                ) : (
                  d.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section tone="chapel">
        <div className="max-w-[72ch]">
          <h2 style={{ fontSize: "var(--text-h3)" }}>Already applied?</h2>
          <p className="mt-2 text-[color:var(--color-slate)]">
            You can check the progress of your application at any time with your
            reference number on the{" "}
            <a href="/status" className="font-bold text-[color:var(--color-navy)] underline">
              status page
            </a>
            , or ask us on WhatsApp on {SITE.phone.local}.
          </p>
        </div>
      </Section>
    </main>
  );
}
