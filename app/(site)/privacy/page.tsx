import type { Metadata } from "next";
import { LegalView } from "@/components/legal/LegalView";
import { PRIVACY } from "@/content/legal";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description:
    "Draft Privacy Notice — how Classic Care and Affluence Institute collects and uses your personal data. Requires review before publishing.",
  alternates: { canonical: "/privacy" },
  robots: { index: false },
};

export default function PrivacyPage() {
  return <LegalView doc={PRIVACY} />;
}
