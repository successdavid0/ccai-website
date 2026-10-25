import { PageHero, Section } from "@/components/layout/Page";
import { isTodoClient } from "@/content/todo";
import type { LegalDocument } from "@/content/legal";

/**
 * Renders a draft legal document (Privacy/Terms). A prominent banner marks it
 * "Draft: requires review before publishing" per PRD 6.12, and any paragraph
 * the client must supply is shown as an italic placeholder rather than guessed.
 */
export function LegalView({ doc }: { doc: LegalDocument }) {
  return (
    <main>
      <PageHero title={doc.title} lead={doc.intro} />

      <Section tone="white">
        <div
          role="note"
          className="mb-10 max-w-[72ch] rounded-[var(--radius-control)] border border-[color:var(--color-laurel)] bg-[color:var(--color-laurel)]/10 p-4 text-[color:var(--color-burnished)]"
        >
          <strong>Draft: requires review before publishing.</strong> This copy
          is a starting point and is not legal advice. It must be reviewed by
          someone qualified in Nigerian data protection (NDPA 2023) before the
          site goes live.
        </div>

        <div className="max-w-[72ch] space-y-10">
          {doc.sections.map((section) => (
            <section key={section.heading}>
              <h2 style={{ fontSize: "var(--text-h3)" }}>{section.heading}</h2>
              <div className="mt-3 space-y-3">
                {section.paragraphs.map((p, i) =>
                  isTodoClient(p) ? (
                    <p
                      key={i}
                      className="text-[color:var(--color-slate)] italic opacity-80"
                    >
                      To be supplied by the institute: {p.note}
                    </p>
                  ) : (
                    <p key={i} className="text-[color:var(--color-slate)]">
                      {p}
                    </p>
                  ),
                )}
              </div>
            </section>
          ))}
        </div>
      </Section>
    </main>
  );
}
