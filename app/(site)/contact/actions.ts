"use server";

import { headers } from "next/headers";
import { SITE } from "@/content/site";
import { verifyTurnstile } from "@/lib/turnstile";
import { sendToAdmissions } from "@/lib/email";
import { rateLimit } from "@/lib/rate-limit";

/**
 * Contact-form server action (PRD 3.3, 6.12). Validates the fields, checks the
 * Turnstile token, rate-limits by IP, and emails the admissions inbox via
 * Resend. Returns a serialisable state for `useActionState` so the client can
 * show field errors or a success message without a page reload.
 *
 * Validation is deliberately hand-rolled here: the shared Zod schemas arrive
 * with the application form (T09); a five-field contact form does not need them.
 */

export interface ContactState {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<"name" | "email" | "phone" | "message", string>>;
  /** Echoed back so the form can repopulate after a failed submit. */
  values?: { name: string; email: string; phone: string; message: string };
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clientIp(h: Headers): string {
  const fwd = h.get("x-forwarded-for");
  return fwd?.split(",")[0]?.trim() || "unknown";
}

export async function submitContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  const token = formData.get("cf-turnstile-response");
  const values = { name, email, phone, message };

  const errors: ContactState["errors"] = {};
  if (!name) errors.name = "Please enter your name.";
  else if (name.length > 100) errors.name = "That name is too long.";
  if (!email) errors.email = "Please enter your email.";
  else if (!EMAIL_RE.test(email))
    errors.email = "Please enter a valid email address.";
  if (phone && phone.length > 40) errors.phone = "That phone number is too long.";
  if (!message) errors.message = "Please enter a message.";
  else if (message.length < 10)
    errors.message = "Please give us a little more detail (at least 10 characters).";
  else if (message.length > 2000)
    errors.message = "Please keep your message under 2000 characters.";

  if (Object.keys(errors).length > 0) {
    return { status: "error", errors, values };
  }

  const h = await headers();
  const ip = clientIp(h);

  // PRD 6.12: anti-abuse. 5 contact messages per IP per hour.
  const limit = rateLimit(`contact:${ip}`, 5, 60 * 60 * 1000);
  if (!limit.allowed) {
    return {
      status: "error",
      message:
        "You have sent several messages recently. Please try again later, or call us on " +
        SITE.phone.local + ".",
      values,
    };
  }

  const turnstile = await verifyTurnstile(
    typeof token === "string" ? token : undefined,
    ip,
  );
  if (!turnstile.ok) {
    return { status: "error", message: turnstile.reason, values };
  }

  try {
    await sendToAdmissions({
      subject: `Website enquiry from ${name}`,
      replyTo: email,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone || "(not given)"}`,
        "",
        message,
      ].join("\n"),
    });
  } catch (err) {
    console.error("[contact] send failed", err);
    return {
      status: "error",
      message:
        "Sorry — we could not send your message just now. Please email us directly at " +
        SITE.email.admissions + ".",
      values,
    };
  }

  return {
    status: "success",
    message:
      "Thank you — your message has been sent. We will reply to the email address you gave.",
  };
}
