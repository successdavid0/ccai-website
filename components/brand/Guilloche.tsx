import { guillocheBand } from "@/lib/guilloche";

/**
 * Renders the guilloché engraving band as inline SVG (PRD 4.5, 5.5).
 * Decorative only — hidden from assistive tech. Colour comes from `currentColor`
 * on the wrapper, so set `className="text-[color:var(--color-laurel)]"` and an
 * opacity on the parent.
 */
export function Guilloche({
  className,
  ...opts
}: {
  className?: string;
  width?: number;
  height?: number;
  lines?: number;
  amp?: number;
  wave?: number;
  phaseStep?: number;
}) {
  const svg = guillocheBand(opts);
  return (
    <div
      aria-hidden="true"
      className={className}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
