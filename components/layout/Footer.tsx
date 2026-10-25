import Link from "next/link";
import { Guilloche } from "@/components/brand/Guilloche";
import { Wordmark } from "@/components/brand/Logo";
import { SITE } from "@/content/site";
import { APPLY_HREF } from "@/content/nav";

const COLUMNS: { heading: string; links: { label: string; href: string }[] }[] =
  [
    {
      heading: "Institute",
      links: [
        { label: "About", href: "/about" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      heading: "Study",
      links: [
        {
          label: "Programme",
          href: "/programmes/digital-evangelism-and-christian-media",
        },
        { label: "Admissions", href: "/admissions" },
        { label: "Apply", href: APPLY_HREF },
        { label: "Check status", href: "/status" },
      ],
    },
    {
      heading: "Legal",
      links: [
        { label: "Privacy", href: "/privacy" },
        { label: "Terms", href: "/terms" },
      ],
    },
  ];

/** Site footer (PRD 3.2): navy, guilloché band, link columns, contact, small print. */
export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="on-night relative mt-24 overflow-hidden bg-[color:var(--color-night)] text-white">
      {/* Guilloché engraving across the top, laurel at 12% (PRD 4.5, 5.5). */}
      <Guilloche
        className="pointer-events-none absolute inset-x-0 top-0 h-16 w-full text-[color:var(--color-laurel)] opacity-[0.12]"
        height={120}
      />

      <div className="relative mx-auto max-w-[1200px] px-5 pt-20 pb-10">
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <Wordmark withTagline className="block" />
          </div>

          {COLUMNS.map((col) => (
            <nav key={col.heading} aria-label={col.heading}>
              <h2 className="text-[0.95rem] font-bold tracking-wide text-[color:var(--color-leaf)]">
                {col.heading}
              </h2>
              <ul className="mt-3 space-y-2">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="hover:underline">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 grid gap-6 border-t border-white/15 pt-8 text-[1rem] md:grid-cols-[1.4fr_2fr]">
          <address className="not-italic">
            <a href={SITE.phone.tel} className="block hover:underline">
              {SITE.phone.local}
            </a>
            <a
              href={SITE.whatsapp.link}
              target="_blank"
              rel="noopener noreferrer"
              className="block hover:underline"
            >
              WhatsApp us
            </a>
            <a
              href={`mailto:${SITE.email.admissions}`}
              className="block hover:underline"
            >
              {SITE.email.admissions}
            </a>
          </address>

          <div className="text-[0.95rem] text-white/80">
            {/* TODO_CLIENT: replace with the client-approved accreditation /
                certification statement, worded identically to the programme and
                admissions pages (PRD 1.5). */}
            <p>
              Classic Care and Affluence Institute runs professional studies
              programmes. The exact certification and recognition statement is
              pending the client&rsquo;s written confirmation.
            </p>
            <p className="mt-4 text-white/60">
              © {year} {SITE.name}. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
