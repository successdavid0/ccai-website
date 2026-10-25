import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section, PendingNote } from "@/components/layout/Page";
import { ButtonLink } from "@/components/ui/Button";
import { SITE } from "@/content/site";
import { isTodoClient } from "@/content/todo";
import { APPLY_HREF } from "@/content/nav";

export const metadata: Metadata = {
  title: "About",
  description: `About ${SITE.name}: ${SITE.tagline}.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const welcome = isTodoClient(SITE.president.welcome)
    ? null
    : SITE.president.welcome;

  return (
    <main>
      <PageHero
        eyebrow="About us"
        title={SITE.name}
        lead={SITE.tagline}
      />

      <Section tone="white">
        <div className="max-w-[66ch] space-y-5 text-[color:var(--color-slate)]">
          <p>{SITE.description}</p>
          <p>
            Our first programme is a three-month, fully online{" "}
            <Link
              href="/programmes/digital-evangelism-and-christian-media"
              className="font-bold text-[color:var(--color-navy)] underline"
            >
              Professional Postgraduate Diploma in Digital Evangelism and
              Christian Media
            </Link>
            , built for ministers and Christian communicators who want to carry
            the gospel further with today&rsquo;s tools.
          </p>
          <p className="italic opacity-80">
            A fuller account of the institute&rsquo;s mission, history and
            faculty will appear here as the institute confirms it.
          </p>
        </div>
      </Section>

      <Section title="A word from our President" tone="chapel">
        <div className="grid gap-8 sm:grid-cols-[auto_1fr] sm:items-start">
          {/* Portrait frame — 3:4, awaiting the President's approved photo. */}
          <div
            className="aspect-[3/4] w-40 shrink-0 rounded-[var(--radius-control)] border border-[color:var(--color-line)] bg-white sm:w-48"
            role="img"
            aria-label={`Portrait of ${SITE.president.name} — photograph to follow`}
          >
            <div className="flex h-full items-center justify-center p-3 text-center text-[0.8rem] text-[color:var(--color-slate)] italic opacity-70">
              Portrait to follow
            </div>
          </div>

          <div className="max-w-[60ch]">
            <p className="font-bold text-[color:var(--color-navy)]">
              {SITE.president.name}
            </p>
            <p className="text-[color:var(--color-slate)]">
              {SITE.president.title}
            </p>
            <div className="mt-4">
              {welcome ? (
                <p className="text-[color:var(--color-slate)]">{welcome}</p>
              ) : (
                <p>
                  <PendingNote>
                    The President&rsquo;s welcome message will appear here once
                    it has been approved. Nothing is published in his name
                    without his approval.
                  </PendingNote>
                </p>
              )}
            </div>
          </div>
        </div>
      </Section>

      <Section tone="white">
        <div className="max-w-[72ch]">
          <h2 style={{ fontSize: "var(--text-h3)" }}>Join the next intake</h2>
          <p className="mt-2 text-[color:var(--color-slate)]">
            Applications for the November 2026 intake are handled online.
          </p>
          <div className="mt-6">
            <ButtonLink href={APPLY_HREF}>Start your application</ButtonLink>
          </div>
        </div>
      </Section>
    </main>
  );
}
