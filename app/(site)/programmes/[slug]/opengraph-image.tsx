import { ImageResponse } from "next/og";
import { SITE } from "@/content/site";
import { getProgramme, PROGRAMMES } from "@/content/programmes";

/**
 * Dynamic Open Graph image for the programme page (PRD 3.5): navy background, a
 * gold emblem, the institute name, the programme title and the cohort dates.
 * This is what WhatsApp shows when the link is shared, which is the primary
 * channel for this audience.
 */
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Classic Care and Affluence Institute programme";

export function generateStaticParams() {
  return PROGRAMMES.map((p) => ({ slug: p.slug }));
}

const NAVY = "#0A1E46";
const NIGHT = "#06142F";
const LAUREL = "#C08A33";
const LEAF = "#E7C98C";

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const programme = getProgramme(slug);
  const title = programme?.title ?? SITE.name;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: `linear-gradient(135deg, ${NAVY}, ${NIGHT})`,
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {/* Gold emblem */}
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 999,
              border: `3px solid ${LAUREL}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: LEAF,
              fontSize: 30,
              fontWeight: 700,
            }}
          >
            {SITE.acronym}
          </div>
          <div style={{ fontSize: 26, color: LEAF }}>{SITE.name}</div>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 60,
            lineHeight: 1.1,
            fontWeight: 700,
            maxWidth: 980,
          }}
        >
          {title}
        </div>

        <div style={{ fontSize: 28, color: "rgba(255,255,255,0.8)" }}>
          3 months · fully online · November 2026 to January 2027
        </div>
      </div>
    ),
    size,
  );
}
