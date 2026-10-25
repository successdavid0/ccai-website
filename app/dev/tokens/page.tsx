import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Design tokens",
  robots: { index: false, follow: false },
};

type Swatch = {
  token: string;
  name?: string;
  hex: string;
  role: string;
  /** How the token is meant to be used for text/contrast (PRD 4.1). */
  contrast: string;
  /** Preview text colour + background to demonstrate an approved pairing. */
  demo: { fg: string; bg: string; label: string };
};

const COLOURS: Swatch[] = [
  {
    token: "--color-night",
    name: "Night",
    hex: "#06142F",
    role: "Deepest sections, footer",
    contrast: "Leaf gold on it: 11.4:1",
    demo: { fg: "#E7C98C", bg: "#06142F", label: "Leaf on Night" },
  },
  {
    token: "--color-navy",
    name: "Covenant navy",
    hex: "#0A1E46",
    role: "Hero, headings, primary text on light",
    contrast: "On white: 16.3:1",
    demo: { fg: "#0A1E46", bg: "#FFFFFF", label: "Navy on white" },
  },
  {
    token: "--color-ink",
    hex: "#13213A",
    role: "Body text on light",
    contrast: "On white: 16.1:1",
    demo: { fg: "#13213A", bg: "#FFFFFF", label: "Ink on white" },
  },
  {
    token: "--color-slate",
    hex: "#55627A",
    role: "Secondary text, hints",
    contrast: "On white: 6.2:1, on chapel: 5.7:1",
    demo: { fg: "#55627A", bg: "#FFFFFF", label: "Slate on white" },
  },
  {
    token: "--color-globe",
    hex: "#0B5C99",
    role: "Links, focus ring, globe body tint",
    contrast: "On white: 7.0:1",
    demo: { fg: "#0B5C99", bg: "#FFFFFF", label: "Globe on white" },
  },
  {
    token: "--color-laurel",
    name: "Laurel gold",
    hex: "#C08A33",
    role: "Large gold shapes, seal, arcs, primary button fill on navy",
    contrast:
      "On white only 3.0:1 — never for text on white. Navy text on it: 5.4:1",
    demo: { fg: "#0A1E46", bg: "#C08A33", label: "Navy on laurel" },
  },
  {
    token: "--color-burnished",
    name: "Burnished",
    hex: "#8A5B17",
    role: "Gold-coloured text on light backgrounds",
    contrast: "On white: 5.9:1",
    demo: { fg: "#8A5B17", bg: "#FFFFFF", label: "Burnished on white" },
  },
  {
    token: "--color-leaf",
    name: "Leaf",
    hex: "#E7C98C",
    role: "Gold text and lines on navy",
    contrast: "On navy-800: 10.2:1",
    demo: { fg: "#E7C98C", bg: "#0A1E46", label: "Leaf on navy" },
  },
  {
    token: "--color-vellum",
    hex: "#F3E6C6",
    role: "Book-page tint, seal highlight, selection",
    contrast: "Navy on it: 13.2:1",
    demo: { fg: "#0A1E46", bg: "#F3E6C6", label: "Navy on vellum" },
  },
  {
    token: "--color-chapel",
    hex: "#F5F6F8",
    role: "Alternate light section (cool white, not cream)",
    contrast: "—",
    demo: { fg: "#13213A", bg: "#F5F6F8", label: "Ink on chapel" },
  },
  {
    token: "--color-line",
    hex: "#D9DEE7",
    role: "Input borders, hairlines on light",
    contrast: "Non-text",
    demo: { fg: "#13213A", bg: "#D9DEE7", label: "Hairline" },
  },
  {
    token: "--color-altar",
    name: "Altar red",
    hex: "#B3122E",
    role: "Errors, closing-date urgency only",
    contrast: "On white: 6.9:1",
    demo: { fg: "#B3122E", bg: "#FFFFFF", label: "Altar on white" },
  },
];

const TYPE = [
  {
    token: "--text-display",
    use: "Hero h1 (Caslon)",
    family: "var(--font-display)",
    size: "var(--text-display)",
    lh: "1.04",
  },
  {
    token: "--text-h2",
    use: "Section titles (Caslon)",
    family: "var(--font-display)",
    size: "var(--text-h2)",
    lh: "1.1",
  },
  {
    token: "--text-h3",
    use: "Atkinson 700",
    family: "var(--font-sans)",
    size: "var(--text-h3)",
    lh: "1.25",
  },
  {
    token: "--text-lead",
    use: "Lead paragraphs",
    family: "var(--font-sans)",
    size: "var(--text-lead)",
    lh: "1.6",
  },
  {
    token: "--text-base",
    use: "Body, inputs (18px, prevents iOS zoom)",
    family: "var(--font-sans)",
    size: "var(--text-base)",
    lh: "1.6",
  },
];

const RADII = [
  {
    token: "--radius-page",
    value: "2px",
    use: "Book pages, document surfaces",
  },
  { token: "--radius-control", value: "8px", use: "Inputs and buttons" },
  {
    token: "--radius-panel",
    value: "16px",
    use: "Dialogs, admin detail panels",
  },
  { token: "999px", value: "999px", use: "WhatsApp button, status chips only" },
];

const SHADOWS = [
  { token: "--shadow-1", use: "Inputs on focus, sticky bars" },
  { token: "--shadow-2", use: "Dialogs, the book spread" },
];

export default function TokensPage() {
  return (
    <main className="mx-auto max-w-[1200px] px-5 py-16">
      <h1 style={{ fontSize: "var(--text-display)", lineHeight: 1.04 }}>
        Design tokens
      </h1>
      <p className="mt-4 text-[color:var(--color-slate)]">
        Review surface for PRD section 4. Colour pairs below demonstrate
        approved text/background combinations only — gold is never used for text
        on white.
      </p>

      <h2 className="mt-14 mb-6" style={{ fontSize: "var(--text-h2)" }}>
        Colour
      </h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {COLOURS.map((c) => (
          <div
            key={c.token}
            className="overflow-hidden rounded-[16px] border border-[color:var(--color-line)]"
          >
            <div
              className="flex h-28 items-center justify-center text-[1.05rem]"
              style={{ background: c.demo.bg, color: c.demo.fg }}
            >
              {c.demo.label}
            </div>
            <div className="p-4">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-bold">{c.name ?? c.token}</span>
                <span className="text-[color:var(--color-slate)]">{c.hex}</span>
              </div>
              <code className="mt-1 block text-[0.9rem] text-[color:var(--color-globe)]">
                {c.token}
              </code>
              <p className="mt-2 text-[0.95rem]">{c.role}</p>
              <p className="mt-1 text-[0.9rem] text-[color:var(--color-slate)]">
                {c.contrast}
              </p>
            </div>
          </div>
        ))}
      </div>

      <h2 className="mt-16 mb-6" style={{ fontSize: "var(--text-h2)" }}>
        Type scale
      </h2>
      <div className="space-y-6">
        {TYPE.map((t) => (
          <div
            key={t.token}
            className="border-b border-[color:var(--color-line)] pb-6"
          >
            <code className="text-[0.9rem] text-[color:var(--color-globe)]">
              {t.token} · {t.use}
            </code>
            <div
              className="mt-2"
              style={{
                fontFamily: t.family,
                fontSize: t.size,
                lineHeight: t.lh,
              }}
            >
              Go ye into all the world
            </div>
          </div>
        ))}
      </div>

      <h2 className="mt-16 mb-6" style={{ fontSize: "var(--text-h2)" }}>
        Radii
      </h2>
      <div className="flex flex-wrap gap-6">
        {RADII.map((r) => (
          <div key={r.token} className="text-center">
            <div
              className="h-24 w-24 border-2 border-[color:var(--color-navy)] bg-[color:var(--color-chapel)]"
              style={{ borderRadius: r.value }}
            />
            <code className="mt-2 block text-[0.85rem] text-[color:var(--color-globe)]">
              {r.token}
            </code>
            <p className="max-w-24 text-[0.8rem] text-[color:var(--color-slate)]">
              {r.use}
            </p>
          </div>
        ))}
      </div>

      <h2 className="mt-16 mb-6" style={{ fontSize: "var(--text-h2)" }}>
        Elevation
      </h2>
      <div className="flex flex-wrap gap-10 pb-10">
        {SHADOWS.map((s) => (
          <div key={s.token} className="text-center">
            <div
              className="h-28 w-48 rounded-[16px] bg-white"
              style={{ boxShadow: `var(${s.token})` }}
            />
            <code className="mt-3 block text-[0.85rem] text-[color:var(--color-globe)]">
              {s.token}
            </code>
            <p className="text-[0.85rem] text-[color:var(--color-slate)]">
              {s.use}
            </p>
          </div>
        ))}
      </div>
    </main>
  );
}
