/**
 * Draft legal copy — Privacy Notice and Terms (PRD T07, covering 6.12).
 *
 * THIS IS A DRAFT. The PRD is explicit (6.12): a Privacy Notice must be
 * reviewed by someone qualified in Nigerian data protection (NDPA 2023) before
 * launch, and this PRD is not legal advice. Both pages render a prominent
 * "Draft: requires review before publishing" banner, and every
 * institute-specific fact the client must confirm is a `todoClient()` gap.
 *
 * Kept as typed content (like site.ts and the programme content) rather than
 * MDX so it shares the TODO_CLIENT gap machinery and renders through one page
 * component.
 */

import { type Draft, todoClient } from "@/content/todo";

export interface LegalSection {
  readonly heading: string;
  /** Paragraphs; a Draft lets a whole paragraph be a client gap. */
  readonly paragraphs: readonly Draft<string>[];
}

export interface LegalDocument {
  readonly title: string;
  /** One-line summary under the title. */
  readonly intro: string;
  readonly sections: readonly LegalSection[];
}

export const PRIVACY: LegalDocument = {
  title: "Privacy Notice",
  intro:
    "How Classic Care and Affluence Institute collects and uses your personal data when you apply to or enquire about our programmes.",
  sections: [
    {
      heading: "Who we are",
      paragraphs: [
        "Classic Care and Affluence Institute (“we”, “us”) is the data controller for the personal data you provide through this website and the online admission system.",
        todoClient(
          "Privacy: the institute's registered legal name, physical address and a contact for data-protection queries (data-protection officer or responsible person).",
        ),
      ],
    },
    {
      heading: "What we collect",
      paragraphs: [
        "When you apply we collect the details you enter in the application form — your name, contact details, location, education and ministry background, your statement and referee, and the documents you upload (passport photograph, qualification, and any optional CV or recommendation letter).",
        "We do not collect your BVN, NIN or any bank details. Payments, where applicable, are handled by our payment provider and we never see your full card details.",
      ],
    },
    {
      heading: "Why we use it and our lawful basis",
      paragraphs: [
        "We use your data to assess your application, administer the programme, and communicate with you about your application and studies. The lawful basis is the steps necessary to enter into and perform our agreement with you, and your consent where we ask for it (for example, optional marketing).",
        "Marketing messages are optional and separate; you can opt out at any time.",
      ],
    },
    {
      heading: "Who sees it",
      paragraphs: [
        "Your data is seen by authorised admissions and academic staff of the institute. Our technology providers — our hosting, database and storage provider, our email provider, and our anti-abuse and payment providers — process data on our behalf under their own safeguards.",
        todoClient(
          "Privacy: confirm the list of third-party processors to name (hosting/database, email, payments, anti-abuse) once the stack is finalised.",
        ),
      ],
    },
    {
      heading: "How long we keep it",
      paragraphs: [
        "Proposed, subject to the institute's approval: documents belonging to unsuccessful and abandoned applications are deleted twelve months after the intake closes. The records of admitted students are kept for as long as the institute's academic records policy requires.",
        todoClient(
          "Privacy: confirm the retention periods and the academic records policy they refer to.",
        ),
      ],
    },
    {
      heading: "Your rights",
      paragraphs: [
        "Under the Nigeria Data Protection Act 2023 you may request access to the personal data we hold about you, ask us to correct it, or ask us to delete it, subject to our legal and academic obligations.",
        todoClient(
          "Privacy: the email address or route for data-access and deletion requests.",
        ),
      ],
    },
    {
      heading: "Security",
      paragraphs: [
        "We hold your data over encrypted connections, keep uploaded documents in private storage that is never publicly listed, and limit access to authorised staff. No system is perfectly secure, but we take reasonable measures to protect your information.",
      ],
    },
  ],
};

export const TERMS: LegalDocument = {
  title: "Terms of Use",
  intro:
    "The terms on which you may use this website and the online admission system.",
  sections: [
    {
      heading: "Using this site",
      paragraphs: [
        "By using this website you agree to these terms. If you do not agree, please do not use the site.",
        "You agree to provide accurate information in your application and not to misuse the site or attempt to disrupt it.",
      ],
    },
    {
      heading: "Applications and admission",
      paragraphs: [
        "Submitting an application does not guarantee admission. Admission decisions are made by the institute at its discretion based on the information and documents you provide.",
        todoClient(
          "Terms: the institute's policy on application fees (whether charged and whether refundable) and on tuition refunds, for the terms to state accurately.",
        ),
      ],
    },
    {
      heading: "Intellectual property",
      paragraphs: [
        "The content, branding and materials on this site belong to the institute or its licensors and may not be copied or reused without permission.",
      ],
    },
    {
      heading: "Liability",
      paragraphs: [
        "The site is provided on an “as is” basis. To the extent permitted by Nigerian law, we are not liable for any loss arising from your use of the site beyond what the law requires.",
        todoClient(
          "Terms: have a qualified reviewer confirm the liability and governing-law wording for Nigeria.",
        ),
      ],
    },
    {
      heading: "Changes and contact",
      paragraphs: [
        "We may update these terms from time to time; the current version always appears on this page.",
        "Questions about these terms can be sent to our admissions contact on the Contact page.",
      ],
    },
  ],
};
