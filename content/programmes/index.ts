/**
 * Registry of programmes (Release 1 ships one: DECM). Keeps route lookups and
 * `generateStaticParams` in one place as more programmes are added.
 */
import { DECM, type Programme } from "./decm";

export const PROGRAMMES: readonly Programme[] = [DECM];

export function getProgramme(slug: string): Programme | undefined {
  return PROGRAMMES.find((p) => p.slug === slug);
}

export type { Programme };
