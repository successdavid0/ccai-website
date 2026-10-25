/**
 * Single source of truth for institute-wide constants (PRD 1.1).
 *
 * The acronym is one constant (`acronym`) so the CCAI/CCAA question (PRD 1.2)
 * can be resolved with a one-line change that flows to the site, emails,
 * reference numbers and certificates.
 *
 * Values marked TODO_CLIENT are awaiting the client's written confirmation
 * (see PRD 1.4 and Appendix C). Grep for "TODO_CLIENT" to list every gap.
 */

export const TODO_CLIENT = "TODO_CLIENT" as const;

const PHONE_LOCAL = "0805 735 0423";
const PHONE_E164 = "+2348057350423";

export const SITE = {
  name: "Classic Care and Affluence Institute",
  /** Placeholder until the client confirms CCAI vs CCAA (PRD 1.2). */
  acronym: "CCAI",
  /** Recommended "Professional Studies" over "Professional" (PRD 1.2). */
  tagline: "Leadership, Professional Studies, Global Impact",
  description:
    "A three-month online Professional Postgraduate Diploma in Digital " +
    "Evangelism and Christian Media, for pastors, ministers and believers " +
    "who want to carry the gospel further with today's tools.",

  domain: "classiccareinstitute.org",
  url: "https://classiccareinstitute.org",

  president: {
    name: "Prof. Onuh Solomon A.",
    title: "President",
    /**
     * Two-line welcome for the home/about President block. Nothing may be
     * published as his words without his approval (PRD 1.5), so this stays a
     * gap until the client supplies or approves it.
     */
    welcome: TODO_CLIENT,
  },

  phone: {
    /** As shown on the flyer, for display. */
    local: PHONE_LOCAL,
    /** International form, for display. */
    international: "+234 805 735 0423",
    /** E.164, for tel: links. */
    e164: PHONE_E164,
    tel: `tel:${PHONE_E164}`,
  },

  whatsapp: {
    /** Digits only, no "+", for wa.me links. */
    number: "2348057350423",
    link:
      "https://wa.me/2348057350423?text=" +
      encodeURIComponent(
        "Hello, I have a question about the Digital Evangelism diploma",
      ),
  },

  email: {
    /** Official admissions inbox — confirm access to the domain DNS (PRD 1.4). */
    admissions: "admissions@classiccareinstitute.org",
    from:
      "Admissions, Classic Care and Affluence Institute " +
      "<admissions@classiccareinstitute.org>",
  },

  /** Published physical/postal address, if any (PRD 1.4 item 10). */
  address: TODO_CLIENT,

  socials: {
    // TODO_CLIENT: social links are a Release 2 item (PRD 1.4 non-blocking).
  },
} as const;

export type Site = typeof SITE;
