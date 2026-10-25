import { describe, it, expect } from "vitest";
import { DECM } from "@/content/programmes/decm";
import { collectGaps, isTodoClient } from "@/content/todo";

describe("DECM programme content (PRD 8)", () => {
  it("has all 8 modules in order (PRD 8.2)", () => {
    expect(DECM.modules).toHaveLength(8);
    expect(DECM.modules.map((m) => m.number)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
  });

  it("has the 6 who-should-enrol roles (PRD 8.1)", () => {
    expect(DECM.whoShouldEnrol).toHaveLength(6);
  });

  it("has FAQ drafts (PRD 8.3)", () => {
    expect(DECM.faq.length).toBeGreaterThanOrEqual(8);
  });

  it("uses the slug wired into content/nav.ts", () => {
    expect(DECM.slug).toBe("digital-evangelism-and-christian-media");
  });
});

describe("content-gap markers", () => {
  it("flags the certification statement as an unconfirmed client gap", () => {
    expect(isTodoClient(DECM.certification)).toBe(true);
  });

  it("collectGaps finds every month marker and topic placeholder", () => {
    const gaps = collectGaps(DECM);
    const paths = gaps.map((g) => g.path);
    // One month marker + one topics placeholder per module, plus certification.
    expect(paths).toContain("certification");
    expect(paths.filter((p) => p.endsWith(".monthMarker"))).toHaveLength(8);
    expect(gaps.every((g) => g.note.length > 0)).toBe(true);
  });
});
