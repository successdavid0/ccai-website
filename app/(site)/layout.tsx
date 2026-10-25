import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";

/**
 * Public site chrome (PRD 3.2, 7.2). Wraps the marketing and informational
 * pages. /apply and /admin have their own layouts and are deliberately not
 * inside this route group, so the WhatsApp float never overlaps the form.
 */
export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <div className="flex-1">{children}</div>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
