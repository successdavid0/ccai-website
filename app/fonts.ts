import { Libre_Caslon_Display, Atkinson_Hyperlegible } from "next/font/google";

/**
 * Display face — h1, h2, the success seal and the President's letter only.
 * Libre Caslon Display is a single-weight (400) display cut.
 */
export const caslon = Libre_Caslon_Display({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-caslon",
});

/**
 * Text and UI face — body, h3 and below, forms, buttons, admin.
 *
 * PRD 4.2 asks for "Atkinson Hyperlegible Next". At the time of scaffolding,
 * next/font/google does not expose `Atkinson_Hyperlegible_Next`, so we use the
 * original `Atkinson_Hyperlegible` (same design intent: Braille Institute,
 * built for low-vision readers). Swap to the "Next" family here if/when it
 * lands in next/font — nothing else needs to change.
 */
export const atkinson = Atkinson_Hyperlegible({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-atkinson",
});
