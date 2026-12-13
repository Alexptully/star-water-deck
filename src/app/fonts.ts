import localFont from "next/font/local";

/**
 * Both fonts are open source (OFL) and self-hosted, so the deck runs offline and on GitHub Pages.
 *
 * League Gothic (The League of Moveable Type, on Google Fonts): a revival of Alternate Gothic, the
 * condensed face of American movie posters and marquees. It sets the headlines, numbers and the
 * wordmark, so the pitch reads like a premiere in the city of stars. Variable in width, 75 to 100.
 *
 * Atkinson Hyperlegible Next (Braille Institute of America, Los Angeles, on Google Fonts): drawn so
 * every letter stays distinct for low-vision readers. It sets the body text, labels and captions.
 * Variable in weight, 200 to 800.
 */
export const leagueGothic = localFont({
  src: "./fonts/LeagueGothic-latin.woff2",
  variable: "--font-league",
  weight: "400",
  display: "block",
  declarations: [{ prop: "font-stretch", value: "75% 100%" }],
});

export const atkinson = localFont({
  src: "./fonts/AtkinsonHyperlegibleNext-latin.woff2",
  variable: "--font-atkinson",
  weight: "200 800",
  display: "block",
});
