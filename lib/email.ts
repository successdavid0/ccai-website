/**
 * Transactional email via Resend (PRD 7.1, 6.8). This R1 slice carries the
 * contact-form message to the admissions inbox; the applicant/admin templates
 * and the acknowledgement PDF arrive in T13.
 *
 * When `RESEND_API_KEY` is unset we do not fail: in development we log the
 * message and report it as sent so the contact flow is testable offline; in
 * production a missing key is a hard error, because a silently-dropped enquiry
 * is worse than a visible one. The secret stays server-only (never NEXT_PUBLIC_).
 */

import "server-only";
import { Resend } from "resend";
import { SITE } from "@/content/site";

export interface AdmissionsEmail {
  readonly subject: string;
  readonly text: string;
  /** Reply-To so staff can reply straight to the enquirer. */
  readonly replyTo?: string;
}

export async function sendToAdmissions(message: AdmissionsEmail): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("RESEND_API_KEY is not set; cannot send email.");
    }
    console.warn(
      `[email] RESEND_API_KEY unset — not sending. Would send to ${SITE.email.admissions}:\n` +
        `Subject: ${message.subject}\n${message.text}`,
    );
    return;
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from: SITE.email.from,
    to: SITE.email.admissions,
    subject: message.subject,
    text: message.text,
    ...(message.replyTo ? { replyTo: message.replyTo } : {}),
  });
  if (error) {
    throw new Error(`Resend failed: ${error.message}`);
  }
}
