import type { CSSProperties } from "react";

import type { Accent } from "@/content/types";

/**
 * Commonry never branches on a topic's name to pick a color. A component sets
 * the four topic variables once from the accent, and everything nested inside
 * - chips, rules, glyph tints, illustration - reads those variables. Adding a
 * topic therefore never means touching a component.
 *
 *   --topic       the accent at full strength, for fills and borders
 *   --topic-wash  its tint, for surfaces
 *   --topic-on    text that sits *on* the full-strength accent
 *   --topic-text  the accent used *as* text, darkened to stay readable
 */
export function accentStyle(accent: Accent): CSSProperties {
  return {
    "--topic": `var(--color-${accent})`,
    "--topic-wash": `var(--color-${accent}-wash)`,
    "--topic-on": `var(--color-${accent}-on)`,
    "--topic-text": `var(--color-${accent}-ink)`,
  } as CSSProperties;
}

export const accentOrder: Accent[] = [
  "grape",
  "tangerine",
  "lagoon",
  "sunbeam",
  "blush",
];

/**
 * A stable accent for content that has no topic of its own - member avatars,
 * decorative panels. Derived from the item's own identifier so it never
 * changes between renders or between the server and the browser.
 */
export function accentFromSeed(seed: string): Accent {
  let hash = 0;

  for (let index = 0; index < seed.length; index += 1) {
    hash = (hash * 31 + seed.charCodeAt(index)) % 100_003;
  }

  return accentOrder[hash % accentOrder.length];
}

/** Deterministic small integer from a seed, for choosing illustration variants. */
export function variantFromSeed(seed: string, variants: number): number {
  let hash = 7;

  for (let index = 0; index < seed.length; index += 1) {
    hash = (hash * 33 + seed.charCodeAt(index)) % 65_521;
  }

  return hash % variants;
}
