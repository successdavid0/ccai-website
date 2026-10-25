import Link from "next/link";
import type { ComponentProps } from "react";

export type ButtonVariant =
  | "primary"
  | "primaryOnNavy"
  | "ghost"
  | "ghostOnNavy";

/**
 * Shared button styling (PRD 4.1, 4.3).
 * - primary (on light): navy fill, white text
 * - primaryOnNavy: laurel fill, navy-900 text (gold is never text on white)
 * - ghost / ghostOnNavy: text + hairline, for secondary actions
 *
 * `.btn` (globals.css) adds scale(0.97) press feedback. Hover colours use the
 * Tailwind `hover:` variant, which Tailwind v4 already gates behind
 * `(hover: hover)` so touch devices get no sticky hover state.
 */
export function buttonClasses(variant: ButtonVariant = "primary"): string {
  const base =
    "btn inline-flex min-h-12 items-center justify-center rounded-[8px] px-5 text-[1.0625rem] font-bold no-underline";
  switch (variant) {
    case "primary":
      return `${base} bg-[color:var(--color-navy)] text-white hover:bg-[color:var(--color-night)]`;
    case "primaryOnNavy":
      return `${base} bg-[color:var(--color-laurel)] text-[color:var(--color-night)] hover:bg-[color:var(--color-leaf)]`;
    case "ghost":
      return `${base} border border-[color:var(--color-line)] bg-transparent text-[color:var(--color-navy)] hover:border-[color:var(--color-navy)]`;
    case "ghostOnNavy":
      return `${base} border border-white/30 bg-transparent text-white hover:border-white`;
  }
}

export function Button({
  variant = "primary",
  className,
  ...props
}: { variant?: ButtonVariant } & ComponentProps<"button">) {
  return (
    <button
      className={`${buttonClasses(variant)} ${className ?? ""}`}
      {...props}
    />
  );
}

export function ButtonLink({
  variant = "primary",
  className,
  ...props
}: { variant?: ButtonVariant } & ComponentProps<typeof Link>) {
  return (
    <Link
      className={`${buttonClasses(variant)} ${className ?? ""}`}
      {...props}
    />
  );
}
