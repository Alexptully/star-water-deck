import localFont from "next/font/local";

/**
 * Nunito (The Nunito Project, on Google Fonts, OFL), self-hosted so the deck runs offline and on GitHub Pages.
 *
 * The team's star film sets its captions in a heavy, soft geometric sans, and Nunito is the closest open
 * font to it: round bowls, softened terminals and a weight axis from 200 to 1000. One family carries the
 * whole deck, black for headlines and numbers and semibold for text, the way the film pairs a heavy
 * "Star" with a lighter "Water".
 */
export const nunito = localFont({
  src: "./fonts/Nunito-latin.woff2",
  variable: "--font-nunito",
  weight: "200 1000",
  display: "block",
});
