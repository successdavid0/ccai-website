/**
 * Guilloché band generator (PRD 5.5).
 *
 * Returns an SVG string of interwoven sine lines — the engraving texture used,
 * sparingly, in the footer and the success screen to give the "certificate /
 * affluence" feeling without stock imagery. Rendered once on the server; no
 * runtime cost. Use at `color: var(--color-laurel)` with `opacity: 0.12`.
 */
export function guillocheBand({
  width = 1600,
  height = 220,
  lines = 36,
  amp = 26,
  wave = 180,
  phaseStep = 0.21,
}: {
  width?: number;
  height?: number;
  lines?: number;
  amp?: number;
  wave?: number;
  phaseStep?: number;
} = {}): string {
  const paths: string[] = [];
  for (let k = 0; k < lines; k++) {
    const y0 = (height / lines) * k;
    let d = "";
    for (let x = 0; x <= width; x += 8) {
      const y =
        y0 +
        amp *
          Math.sin((2 * Math.PI * x) / wave + k * phaseStep) *
          Math.sin((Math.PI * x) / width);
      d += `${x === 0 ? "M" : "L"}${x},${y.toFixed(1)}`;
    }
    paths.push(`<path d="${d}" />`);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-width="0.6" vector-effect="non-scaling-stroke">${paths.join("")}</svg>`;
}
