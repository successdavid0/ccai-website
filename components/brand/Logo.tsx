import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/content/site";

/**
 * Brand marks (PRD 3.2, 4.5).
 *
 * The supplied asset (`/brand/logo-full.png`) is an RGB PNG on a white
 * background, so it only reads well on light surfaces. Over the navy hero and
 * in the navy footer we use an adaptive text wordmark (`currentColor`) instead.
 *
 * TODO_CLIENT: request a transparent SVG / PNG of the emblem so the full lockup
 * (emblem + wordmark) can be used on navy too. Until then, `variant="emblem"`
 * and `variant="horizontal"` fall back to the wordmark.
 */

export function LogoImage({
  className,
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src="/brand/logo-full.png"
      alt={SITE.name}
      width={1536}
      height={1024}
      priority={priority}
      className={className}
    />
  );
}

/**
 * Adaptive text wordmark. Inherits `color` from its parent so it works on both
 * navy and white. Set `short` to render just the acronym (mobile header).
 */
export function Wordmark({
  short = false,
  withTagline = false,
  className,
}: {
  short?: boolean;
  withTagline?: boolean;
  className?: string;
}) {
  if (short) {
    return (
      <span
        className={className}
        style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem" }}
      >
        {SITE.acronym}
        <span className="sr-only"> — {SITE.name}</span>
      </span>
    );
  }
  return (
    <span className={className}>
      <span
        className="block leading-[1.05]"
        style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem" }}
      >
        {SITE.name}
      </span>
      {withTagline && (
        <span className="mt-1 block text-[0.8rem] opacity-80">
          {SITE.tagline}
        </span>
      )}
    </span>
  );
}

/**
 * The clickable brand link used in the header. Colour is inherited from the
 * parent (`currentColor`), so the header controls light/dark tone.
 */
export function BrandLink({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label={`${SITE.name} — home`}
      className={`inline-flex items-center ${className ?? ""}`}
    >
      {/* Compact wordmark on small screens, full name from sm up. */}
      <Wordmark short className="sm:hidden" />
      <Wordmark className="hidden max-w-[22ch] sm:block" />
    </Link>
  );
}
