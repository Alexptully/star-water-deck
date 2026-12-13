import localFont from "next/font/local";

/**
 * Both fonts are open source (OFL) and self-hosted, so the deck runs offline and on GitHub Pages.
 *
 * Overpass (Delve Withrington for Red Hat, on Google Fonts): an open take on Highway Gothic, the
 * lettering on LA's freeway signs. Its black weight sets the headlines, numbers and the wordmark, heavy
 * and plain like the captions in the team's star film. Variable in weight, 100 to 900.
 *
 * Atkinson Hyperlegible Next (Braille Institute of America, Los Angeles, on Google Fonts): drawn so
 * every letter stays distinct for low-vision readers. It sets the body text, labels and captions.
 * Variable in weight, 200 to 800.
 */
export const overpass = localFont({
  src: "./fonts/Overpass-latin.woff2",
  variable: "--font-overpass",
  weight: "100 900",
  display: "block",
});

export const atkinson = localFont({
  src: "./fonts/AtkinsonHyperlegibleNext-latin.woff2",
  variable: "--font-atkinson",
  weight: "200 800",
  display: "block",
});
