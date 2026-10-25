/**
 * Admissions page content (PRD 3.3, T07): how to apply, who can apply, and the
 * key dates. Draft copy for client review; facts the client has not confirmed
 * are marked with `todoClient()` so they surface on /dev/content-gaps and in a
 * "TODO_CLIENT" search (see content/todo.ts).
 *
 * The documents list lives in content/documents.ts so the Step 6 upload UI
 * (T10) can reuse the same source.
 */

import { type Draft, todoClient } from "@/content/todo";

export interface ApplicationStep {
  readonly title: string;
  readonly detail: string;
}

/** The seven form steps as a plain-English overview (PRD 6.2 / 8.4). */
export const APPLICATION_STEPS: readonly ApplicationStep[] = [
  {
    title: "Programme",
    detail:
      "Confirm the programme and the intake you are applying to. There is one programme in this intake: the Digital Evangelism and Christian Media diploma.",
  },
  {
    title: "Personal details",
    detail:
      "Your name as it should appear on your certificate, contact details and location.",
  },
  {
    title: "Education",
    detail:
      "Your highest qualification and any other relevant study, including theological training.",
  },
  {
    title: "Ministry and media",
    detail:
      "Your current role in ministry or media and your experience so far.",
  },
  {
    title: "Statement and referee",
    detail:
      "A short statement of why you want to take the programme, and a referee we may contact.",
  },
  {
    title: "Documents",
    detail:
      "Upload your passport photograph and highest qualification. A CV and recommendation letter are optional.",
  },
  {
    title: "Review and submit",
    detail:
      "Check your answers, give consent, and submit. We email you a copy and a reference number straight away.",
  },
];

export interface EntryRequirement {
  readonly label: string;
  readonly detail: Draft<string>;
}

/**
 * Entry requirements (PRD 3.3). The flyer states the programme is open to
 * ministers, media workers and interested believers; the formal academic
 * minimum is a client decision, so it stays a gap.
 */
export const ENTRY_REQUIREMENTS: readonly EntryRequirement[] = [
  {
    label: "Who can apply",
    detail:
      "Pastors, ministers, evangelists, Christian media workers, youth and campus leaders, and believers with a passion for digital outreach.",
  },
  {
    label: "Academic background",
    detail: todoClient(
      "Admissions: the minimum academic qualification for entry, if any (e.g. secondary school certificate, a degree, or open entry).",
    ),
  },
  {
    label: "Equipment",
    detail:
      "A smartphone or computer and a reasonable internet connection. A laptop helps for some practical work but is not required.",
  },
  {
    label: "Language",
    detail:
      "The programme is taught in English; you should be comfortable studying in English.",
  },
];

export interface KeyDate {
  readonly label: string;
  /** Draft value; most dates are provisional until the client confirms (PRD 1.4). */
  readonly value: Draft<string>;
}

/**
 * Key dates for the November 2026 intake. These mirror the provisional window
 * seeded in db/seed.ts; the admin cohort editor (PRD 6.10) is where they get
 * set for real, after which this list can point at the cohort row.
 */
export const KEY_DATES: readonly KeyDate[] = [
  {
    label: "Applications open",
    value: todoClient("Admissions: exact applications-open date (flyer implies October 2026)."),
  },
  {
    label: "Applications close",
    value: todoClient("Admissions: exact applications-close date."),
  },
  { label: "Decisions", value: "Within 5 working days of submitting" },
  {
    label: "Classes start",
    value: todoClient("Admissions: exact class start date (flyer: November 2026)."),
  },
];
