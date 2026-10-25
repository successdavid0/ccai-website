import type { Metadata } from "next";
import { Phone, MessageCircle, Mail } from "lucide-react";
import { PageHero, Section } from "@/components/layout/Page";
import { ContactForm } from "@/components/contact/ContactForm";
import { SITE } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${SITE.name} by phone, WhatsApp or email, or send us a message.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main>
      <PageHero
        eyebrow="Contact"
        title="Get in touch"
        lead="Questions about the programme or your application? Reach us directly, or send a message and we will reply by email."
      />

      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <div>
            <h2 style={{ fontSize: "var(--text-h3)" }}>Reach us directly</h2>
            <ul className="mt-6 space-y-5">
              <ContactRow
                icon={<Phone aria-hidden="true" strokeWidth={1.75} />}
                label="Phone"
              >
                <a href={SITE.phone.tel} className="hover:underline">
                  {SITE.phone.local}
                </a>
              </ContactRow>
              <ContactRow
                icon={<MessageCircle aria-hidden="true" strokeWidth={1.75} />}
                label="WhatsApp"
              >
                <a
                  href={SITE.whatsapp.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  Message us on {SITE.phone.local}
                </a>
              </ContactRow>
              <ContactRow
                icon={<Mail aria-hidden="true" strokeWidth={1.75} />}
                label="Email"
              >
                <a
                  href={`mailto:${SITE.email.admissions}`}
                  className="break-all hover:underline"
                >
                  {SITE.email.admissions}
                </a>
              </ContactRow>
            </ul>
          </div>

          <div>
            <h2 style={{ fontSize: "var(--text-h3)" }}>Send a message</h2>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </Section>
    </main>
  );
}

function ContactRow({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex gap-4">
      <span className="mt-0.5 text-[color:var(--color-laurel)]">{icon}</span>
      <span>
        <span className="block font-bold text-[color:var(--color-navy)]">
          {label}
        </span>
        <span className="text-[color:var(--color-slate)]">{children}</span>
      </span>
    </li>
  );
}
