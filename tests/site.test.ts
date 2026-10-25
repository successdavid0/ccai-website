import { describe, it, expect } from "vitest";
import { SITE } from "@/content/site";

describe("SITE constants (PRD 1.1)", () => {
  it("exposes the acronym as a single swappable constant", () => {
    // PRD 1.2: swap CCAI -> CCAA here once the client confirms.
    expect(["CCAI", "CCAA"]).toContain(SITE.acronym);
  });

  it("stores the phone number in E.164 for tel: links", () => {
    expect(SITE.phone.e164).toBe("+2348057350423");
    expect(SITE.phone.tel).toBe("tel:+2348057350423");
  });

  it("builds a wa.me WhatsApp link with no leading +", () => {
    expect(SITE.whatsapp.link).toMatch(
      /^https:\/\/wa\.me\/2348057350423\?text=/,
    );
  });
});
