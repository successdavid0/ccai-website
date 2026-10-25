import { MessageCircle } from "lucide-react";
import { SITE } from "@/content/site";

/**
 * Floating WhatsApp button (PRD 3.2). Shown on public pages; it is placed in the
 * (site) layout, which does not wrap /apply, so it never covers the form's
 * sticky action bar.
 */
export function WhatsAppButton() {
  return (
    <a
      href={SITE.whatsapp.link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="btn fixed right-4 bottom-4 z-40 inline-flex min-h-12 items-center gap-2 rounded-full bg-[color:var(--color-navy)] px-5 text-white shadow-[var(--shadow-2)] hover:bg-[color:var(--color-night)]"
    >
      <MessageCircle aria-hidden="true" strokeWidth={1.75} />
      <span className="font-bold">WhatsApp</span>
    </a>
  );
}
