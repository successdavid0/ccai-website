/**
 * Programme content for the Professional Postgraduate Diploma in Digital
 * Evangelism and Christian Media (DECM) — the single programme in Release 1.
 *
 * Copy here is a DRAFT for client approval (PRD 8). Facts the client has not
 * confirmed are marked with `todoClient(note)` so they surface both in a
 * "TODO_CLIENT" search and on /dev/content-gaps. Nothing attributed to the
 * President may be published without his approval (PRD 1.5).
 *
 * Module descriptions are verbatim from PRD 8.2; FAQ drafts from PRD 8.3;
 * who-should-enrol one-liners from PRD 8.1. Month markers and detailed topics
 * are placeholders until the client supplies the schedule and syllabus.
 */

import { type Draft, type TodoClient, todoClient } from "@/content/todo";

export interface Module {
  /** 1-based position in the curriculum (PRD 8.2). */
  readonly number: number;
  /** Confirmed module title from the flyer / PRD 8.2. */
  readonly title: string;
  /** Draft one-line description for client review (PRD 8.2). */
  readonly description: string;
  /** Which of the three months (Nov/Dec/Jan) this module runs — client to confirm. */
  readonly monthMarker: Draft<string>;
  /** Detailed lesson topics — awaiting the client's syllabus. */
  readonly topics: readonly TodoClient[] | readonly string[];
}

export interface EnrolRole {
  readonly role: string;
  /** Draft one-liner on what this audience gains (PRD 8.1). */
  readonly gain: string;
}

export interface FaqItem {
  readonly question: string;
  /** Draft answer (PRD 8.3); may contain bracketed facts the client must supply. */
  readonly answer: string;
  /** The unconfirmed facts embedded in the answer, flagged for /dev/content-gaps. */
  readonly gaps?: readonly TodoClient[];
}

/** Modules 1–8, descriptions verbatim from PRD 8.2. */
const modules: readonly Module[] = [
  {
    number: 1,
    title: "Foundations of Digital Evangelism",
    description:
      "The biblical basis and history of mass-media ministry, and what changes " +
      "when the audience is online.",
    monthMarker: todoClient(
      "Module 1: which of the three months (Nov/Dec/Jan) this module runs.",
    ),
    topics: [todoClient("Module 1: detailed lesson topics from the syllabus.")],
  },
  {
    number: 2,
    title: "Christian Media and Communication",
    description:
      "Message, audience and medium: communicating with clarity and conviction " +
      "across formats.",
    monthMarker: todoClient(
      "Module 2: which of the three months (Nov/Dec/Jan) this module runs.",
    ),
    topics: [todoClient("Module 2: detailed lesson topics from the syllabus.")],
  },
  {
    number: 3,
    title: "Social Media for Kingdom Impact",
    description:
      "Platform by platform: building community, consistency and engagement " +
      "without chasing vanity metrics.",
    monthMarker: todoClient(
      "Module 3: which of the three months (Nov/Dec/Jan) this module runs.",
    ),
    topics: [todoClient("Module 3: detailed lesson topics from the syllabus.")],
  },
  {
    number: 4,
    title: "Content Creation and Storytelling",
    description:
      "Writing, design and short-form video that tell the gospel story well.",
    monthMarker: todoClient(
      "Module 4: which of the three months (Nov/Dec/Jan) this module runs.",
    ),
    topics: [todoClient("Module 4: detailed lesson topics from the syllabus.")],
  },
  {
    number: 5,
    title: "Video Production and Live Streaming",
    description:
      "Cameras, phones, sound, light and streaming setups for every budget.",
    monthMarker: todoClient(
      "Module 5: which of the three months (Nov/Dec/Jan) this module runs.",
    ),
    topics: [todoClient("Module 5: detailed lesson topics from the syllabus.")],
  },
  {
    number: 6,
    title: "Managing Online Ministry Platforms",
    description: "Websites, giving, follow-up systems, moderation and teams.",
    monthMarker: todoClient(
      "Module 6: which of the three months (Nov/Dec/Jan) this module runs.",
    ),
    topics: [todoClient("Module 6: detailed lesson topics from the syllabus.")],
  },
  {
    number: 7,
    title: "Ethics, AI and Emerging Technologies in Christian Media",
    description:
      "Truthfulness, privacy, copyright and the responsible use of AI tools in " +
      "ministry.",
    monthMarker: todoClient(
      "Module 7: which of the three months (Nov/Dec/Jan) this module runs.",
    ),
    topics: [todoClient("Module 7: detailed lesson topics from the syllabus.")],
  },
  {
    number: 8,
    title: "Strategic Media Outreach and Global Missions",
    description:
      "Planning campaigns, partnerships and measurement for outreach beyond " +
      "your city.",
    monthMarker: todoClient(
      "Module 8: which of the three months (Nov/Dec/Jan) this module runs.",
    ),
    topics: [todoClient("Module 8: detailed lesson topics from the syllabus.")],
  },
];

/** Who this programme is for — one-liners from PRD 8.1. */
const whoShouldEnrol: readonly EnrolRole[] = [
  {
    role: "Pastors and church leaders",
    gain: "Lead your church's online presence with a clear plan, not guesswork.",
  },
  {
    role: "Ministers and evangelists",
    gain: "Reach people far beyond the crusade ground or the pulpit.",
  },
  {
    role: "Christian media workers",
    gain: "Sharpen production, platforms and strategy with a ministry focus.",
  },
  {
    role: "Youth and campus ministers",
    gain: "Speak the digital language of the generation you serve.",
  },
  {
    role: "Communication and media enthusiasts",
    gain: "Turn your skills into structured, purposeful ministry.",
  },
  {
    role: "Believers with a passion for digital outreach",
    gain: "Start well, with ethics and strategy from day one.",
  },
];

/** FAQ drafts from PRD 8.3, with embedded facts flagged as gaps. */
const faq: readonly FaqItem[] = [
  {
    question: "Is the programme fully online?",
    answer:
      "Yes. Live sessions run on [platform] on [days] at [time] WAT, and " +
      "recordings are available afterwards.",
    gaps: [
      todoClient("FAQ: the live-session platform."),
      todoClient("FAQ: the live-session days of the week."),
      todoClient("FAQ: the live-session time (WAT)."),
    ],
  },
  {
    question: "What do I need to take part?",
    answer:
      "A smartphone or computer and a reasonable internet connection. A laptop " +
      "helps for some practical work but is not required.",
    gaps: [
      todoClient(
        "FAQ: confirm whether a laptop is required for practical work.",
      ),
    ],
  },
  {
    question: "What if I miss a live session?",
    answer:
      "Recordings are available afterwards, and there is an attendance " +
      "requirement.",
    gaps: [
      todoClient(
        "FAQ: the missed-session policy (e.g. recordings plus attendance requirement).",
      ),
    ],
  },
  {
    question: "What certificate will I receive?",
    answer:
      "On successful completion you receive the Professional Postgraduate " +
      "Diploma in Digital Evangelism and Christian Media.",
    gaps: [
      todoClient(
        "FAQ: exact client-approved certification statement — must be identical to the programme page.",
      ),
    ],
  },
  {
    question: "How much does it cost, and how do I pay?",
    answer:
      "Tuition is ₦[amount]. [Application fee ₦[amount], paid online when you " +
      "apply.] Payment is by card, bank transfer or USSD through Paystack.",
    gaps: [
      todoClient("FAQ: tuition amount (₦)."),
      todoClient(
        "FAQ: whether there is an application fee, and if so the amount (₦).",
      ),
    ],
  },
  {
    question: "Can I apply from outside Nigeria?",
    answer:
      "Yes. Live sessions are on West Africa Time. [Currency and payment note " +
      "for international applicants.]",
    gaps: [
      todoClient(
        "FAQ: currency and payment note for international applicants.",
      ),
    ],
  },
  {
    question: "What documents do I need?",
    answer:
      "A passport photograph and your highest qualification certificate or " +
      "statement of result. A CV and recommendation letter are optional.",
  },
  {
    question: "When will I hear back?",
    answer:
      "Within [5] working days of submitting. You can check your status online " +
      "at any time with your reference number.",
    gaps: [
      todoClient(
        "FAQ: number of working days for a decision (draft assumes 5) — must match the home page.",
      ),
    ],
  },
];

export interface Programme {
  /** URL slug; matches content/nav.ts and the DB programme row (T04). */
  readonly slug: string;
  /** Short internal code used for the cohort slug (decm-nov-2026) and references. */
  readonly code: string;
  /** Full programme title (confirmed from the flyer). */
  readonly title: string;
  /** Short draft strapline for cards and the programme hero. */
  readonly strapline: string;
  /** The client-approved certification statement, shown identically here and in the FAQ. */
  readonly certification: Draft<string>;
  readonly modules: readonly Module[];
  readonly whoShouldEnrol: readonly EnrolRole[];
  readonly faq: readonly FaqItem[];
}

export const DECM: Programme = {
  slug: "digital-evangelism-and-christian-media",
  code: "decm",
  title:
    "Professional Postgraduate Diploma in Digital Evangelism and Christian Media",
  strapline:
    "A three-month online diploma for ministers and Christian communicators " +
    "carrying the gospel further with today's tools.",
  certification: todoClient(
    "Exact client-approved certification statement — rendered identically on the programme page and in the FAQ.",
  ),
  modules,
  whoShouldEnrol,
  faq,
};
