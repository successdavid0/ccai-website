import type { Metadata } from "next";
import { DECM } from "@/content/programmes/decm";
import { SITE } from "@/content/site";
import { ENTRY_REQUIREMENTS, KEY_DATES } from "@/content/admissions";
import { PRIVACY, TERMS } from "@/content/legal";
import { collectGaps, type ContentGap } from "@/content/todo";

export const metadata: Metadata = {
  title: "Content gaps",
  robots: { index: false, follow: false },
};

/** Each content tree we scan for unconfirmed (TODO_CLIENT) values. */
const SOURCES: { label: string; gaps: ContentGap[] }[] = [
  { label: "content/site.ts", gaps: collectGaps(SITE) },
  { label: "content/programmes/decm.ts", gaps: collectGaps(DECM) },
  {
    label: "content/admissions.ts",
    gaps: collectGaps({ ENTRY_REQUIREMENTS, KEY_DATES }),
  },
  { label: "content/legal.ts", gaps: collectGaps({ PRIVACY, TERMS }) },
];

export default function ContentGapsPage() {
  const total = SOURCES.reduce((n, s) => n + s.gaps.length, 0);

  return (
    <main className="mx-auto max-w-[900px] px-5 py-16">
      <h1 style={{ fontSize: "var(--text-display)", lineHeight: 1.04 }}>
        Content gaps
      </h1>
      <p className="mt-4 text-[color:var(--color-slate)]">
        Every value still awaiting the client (PRD 1.4, Appendix C), derived
        from the content tree. Grep for <code>TODO_CLIENT</code> to find the
        same gaps in source. {total} open.
      </p>

      {SOURCES.map((source) => (
        <section key={source.label} className="mt-12">
          <h2
            className="mb-4 flex items-baseline justify-between gap-3"
            style={{ fontSize: "var(--text-h3)" }}
          >
            <code className="text-[color:var(--color-globe)]">
              {source.label}
            </code>
            <span className="text-[0.95rem] text-[color:var(--color-slate)]">
              {source.gaps.length} gap{source.gaps.length === 1 ? "" : "s"}
            </span>
          </h2>

          {source.gaps.length === 0 ? (
            <p className="text-[color:var(--color-slate)]">No open gaps. 🎉</p>
          ) : (
            <ul className="divide-y divide-[color:var(--color-line)] rounded-[16px] border border-[color:var(--color-line)]">
              {source.gaps.map((gap) => (
                <li key={gap.path} className="p-4">
                  <code className="text-[0.85rem] text-[color:var(--color-burnished)]">
                    {gap.path}
                  </code>
                  <p className="mt-1">{gap.note}</p>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </main>
  );
}
