/**
 * Client content-gap machinery (PRD 1.4, Appendix C).
 *
 * Values the client has not yet confirmed are marked with `todoClient(note)`
 * rather than guessed. Two things then fall out for free:
 *
 *   1. A plain-text search for "TODO_CLIENT" lists every gap in the codebase.
 *   2. `collectGaps()` walks a content tree and returns the gaps with their
 *      location and note, so /dev/content-gaps can render the list without a
 *      hand-maintained copy that would rot.
 *
 * `site.ts` predates this and marks a couple of fields with the bare
 * `TODO_CLIENT` string constant; `collectGaps()` understands that form too.
 */

import { TODO_CLIENT } from "./site";

/** A single unconfirmed value, carrying a human note about what is missing. */
export interface TodoClient {
  readonly todo: typeof TODO_CLIENT;
  readonly note: string;
}

/** Mark an unconfirmed value. The note says what the client must supply. */
export function todoClient(note: string): TodoClient {
  return { todo: TODO_CLIENT, note } as const;
}

export function isTodoClient(value: unknown): value is TodoClient {
  return (
    typeof value === "object" &&
    value !== null &&
    (value as { todo?: unknown }).todo === TODO_CLIENT
  );
}

/** A value that is either present now or a flagged client gap. */
export type Draft<T> = T | TodoClient;

export interface ContentGap {
  /** Dotted path to the gap within the scanned tree, e.g. "modules[6].monthMarker". */
  path: string;
  /** What the client must supply, from the `todoClient()` note. */
  note: string;
}

/**
 * Walk any content value and collect every gap. Detects both the
 * `todoClient()` marker object and a bare `TODO_CLIENT` string.
 */
export function collectGaps(root: unknown, rootPath = ""): ContentGap[] {
  const gaps: ContentGap[] = [];

  const visit = (value: unknown, path: string): void => {
    if (value === TODO_CLIENT) {
      gaps.push({ path: path || "(root)", note: "Unspecified value" });
      return;
    }
    if (isTodoClient(value)) {
      gaps.push({ path: path || "(root)", note: value.note });
      return;
    }
    if (Array.isArray(value)) {
      value.forEach((item, i) => visit(item, `${path}[${i}]`));
      return;
    }
    if (typeof value === "object" && value !== null) {
      for (const [key, child] of Object.entries(value)) {
        visit(child, path ? `${path}.${key}` : key);
      }
    }
  };

  visit(root, rootPath);
  return gaps;
}
