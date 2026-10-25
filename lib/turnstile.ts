/**
 * Cloudflare Turnstile server-side verification (PRD 6.12).
 *
 * The contact form (and later the application submit and status lookup) posts a
 * `cf-turnstile-response` token which we verify here with the secret key. No npm
 * SDK is needed — it is one POST to Cloudflare's siteverify endpoint.
 *
 * When `TURNSTILE_SECRET_KEY` is unset we treat Turnstile as *not configured*:
 * allowed in development so the form is testable locally, but refused in
 * production so we never ship an unprotected form.
 */

import "server-only";

const SITEVERIFY = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

export type TurnstileResult =
  | { ok: true; configured: boolean }
  | { ok: false; reason: string };

export async function verifyTurnstile(
  token: string | undefined,
  remoteIp?: string,
): Promise<TurnstileResult> {
  const secret = process.env.TURNSTILE_SECRET_KEY;

  if (!secret) {
    if (process.env.NODE_ENV === "production") {
      return { ok: false, reason: "Turnstile is not configured." };
    }
    return { ok: true, configured: false };
  }

  if (!token) {
    return { ok: false, reason: "Please complete the anti-spam check." };
  }

  const body = new FormData();
  body.append("secret", secret);
  body.append("response", token);
  if (remoteIp) body.append("remoteip", remoteIp);

  try {
    const res = await fetch(SITEVERIFY, { method: "POST", body });
    const data = (await res.json()) as { success: boolean };
    return data.success
      ? { ok: true, configured: true }
      : { ok: false, reason: "Anti-spam check failed. Please try again." };
  } catch {
    return { ok: false, reason: "Could not reach the anti-spam service." };
  }
}
