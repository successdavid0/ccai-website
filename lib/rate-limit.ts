/**
 * Minimal fixed-window rate limiter (PRD 6.12 "Abuse").
 *
 * This is an in-memory, per-instance limiter — enough to blunt casual abuse of
 * the contact form in R1. PRD 7.1 calls for Upstash Ratelimit in production
 * (shared across serverless instances); swap this implementation for that in
 * T15 without changing callers. The API here is intentionally the same shape
 * (identifier in, allowed/remaining out).
 */

import "server-only";

interface Window {
  count: number;
  resetAt: number;
}

const buckets = new Map<string, Window>();

export interface RateLimitResult {
  readonly allowed: boolean;
  readonly remaining: number;
  /** Epoch ms when the current window resets. */
  readonly resetAt: number;
}

/**
 * Allow `limit` hits per `windowMs` for a given key. Keys should be namespaced
 * by action, e.g. `contact:${ip}`.
 */
export function rateLimit(
  key: string,
  limit: number,
  windowMs: number,
): RateLimitResult {
  const now = Date.now();
  const existing = buckets.get(key);

  if (!existing || now >= existing.resetAt) {
    const resetAt = now + windowMs;
    buckets.set(key, { count: 1, resetAt });
    return { allowed: true, remaining: limit - 1, resetAt };
  }

  if (existing.count >= limit) {
    return { allowed: false, remaining: 0, resetAt: existing.resetAt };
  }

  existing.count += 1;
  return {
    allowed: true,
    remaining: limit - existing.count,
    resetAt: existing.resetAt,
  };
}
