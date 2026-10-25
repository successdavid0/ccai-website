import { describe, it, expect } from "vitest";
import { DOCUMENT_REQUIREMENTS } from "@/content/documents";
import {
  APPLICATION_STEPS,
  ENTRY_REQUIREMENTS,
  KEY_DATES,
} from "@/content/admissions";
import { PRIVACY, TERMS } from "@/content/legal";
import { isTodoClient } from "@/content/todo";
import { rateLimit } from "@/lib/rate-limit";

describe("Admissions content (PRD 6.2, T07)", () => {
  it("has all seven application steps in order", () => {
    expect(APPLICATION_STEPS).toHaveLength(7);
    expect(APPLICATION_STEPS[0].title).toBe("Programme");
    expect(APPLICATION_STEPS[6].title).toBe("Review and submit");
  });

  it("requires exactly the passport photo and qualification", () => {
    const required = DOCUMENT_REQUIREMENTS.filter((d) => d.required);
    expect(required.map((d) => d.label)).toEqual([
      "Passport photograph",
      "Highest qualification certificate or statement of result",
    ]);
  });

  it("flags unconfirmed entry requirements and dates as client gaps", () => {
    // The academic minimum and exact dates are client decisions, not guesses.
    expect(ENTRY_REQUIREMENTS.some((r) => isTodoClient(r.detail))).toBe(true);
    expect(KEY_DATES.some((d) => isTodoClient(d.value))).toBe(true);
  });
});

describe("Legal drafts (PRD 6.12, T07)", () => {
  it("carry unresolved client gaps rather than invented legal facts", () => {
    for (const doc of [PRIVACY, TERMS]) {
      const hasGap = doc.sections.some((s) =>
        s.paragraphs.some((p) => isTodoClient(p)),
      );
      expect(hasGap).toBe(true);
    }
  });
});

describe("rateLimit (PRD 6.12 abuse)", () => {
  it("allows up to the limit then blocks within the window", () => {
    const key = `test:${Math.random()}`;
    expect(rateLimit(key, 2, 10_000).allowed).toBe(true);
    expect(rateLimit(key, 2, 10_000).allowed).toBe(true);
    const third = rateLimit(key, 2, 10_000);
    expect(third.allowed).toBe(false);
    expect(third.remaining).toBe(0);
  });

  it("resets after the window elapses", () => {
    const key = `test:${Math.random()}`;
    expect(rateLimit(key, 1, -1).allowed).toBe(true);
    // A non-positive window is already expired on the next call, so it resets.
    expect(rateLimit(key, 1, -1).allowed).toBe(true);
  });
});
