import type { Metadata } from "next";
import { PageHero, Section } from "@/components/layout/Page";
import { ButtonLink } from "@/components/ui/Button";
import { FaqAccordion } from "@/components/ui/Accordion";
import { DECM } from "@/content/programmes/decm";
import { SITE } from "@/content/site";
import { APPLY_HREF } from "@/content/nav";

export const metadata: Metadata = {
  title: "Frequently asked questions",
  description:
    "Answers to common questions about the Digital Evangelism and Christian Media diploma — delivery, cost, documents and decisions.",
  alternates: { canonical: "/faq" },
};

/** Drafts live with the programme content (PRD 8.3); the FAQ page renders them. */
const faqItems = DECM.faq.map((f) => ({
  question: f.question,
  answer: f.answer,
}));

export default function FaqPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero
        eyebrow="FAQ"
        title="Frequently asked questions"
        lead="If your question is not answered here, message us on WhatsApp and we will help."
      />

      <Section tone="white">
        <FaqAccordion items={faqItems} />
        <p className="mt-6 max-w-[72ch] text-[0.95rem] text-[color:var(--color-slate)] italic opacity-80">
          Some answers contain details — the live-session days, exact fees and
          the certificate wording — that the institute is still confirming.
          They will be finalised before applications open.
        </p>
      </Section>

      <Section tone="chapel">
        <div className="max-w-[72ch]">
          <h2 style={{ fontSize: "var(--text-h3)" }}>Still have a question?</h2>
          <p className="mt-2 text-[color:var(--color-slate)]">
            Call or WhatsApp us on {SITE.phone.local}, or ready to begin?
          </p>
          <div className="mt-6">
            <ButtonLink href={APPLY_HREF}>Start your application</ButtonLink>
          </div>
        </div>
      </Section>
    </main>
  );
}
