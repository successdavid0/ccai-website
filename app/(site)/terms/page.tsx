import type { Metadata } from "next";
import { LegalView } from "@/components/legal/LegalView";
import { TERMS } from "@/content/legal";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Draft Terms of Use for the Classic Care and Affluence Institute website. Requires review before publishing.",
  alternates: { canonical: "/terms" },
  robots: { index: false },
};

export default function TermsPage() {
  return <LegalView doc={TERMS} />;
}
