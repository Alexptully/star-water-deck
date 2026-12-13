import localFont from "next/font/local";

/**
 * Bricolage Grotesque (Google Fonts), self-hosted so the deck runs offline.
 * One variable file carries all three axes: weight 200 to 800, width 75 to 100, optical size 12 to 96.
 * Display sizes use opsz 96 and a narrower width; body sizes use opsz 14 to 24 at full width.
 */
export const bricolage = localFont({
  src: "./fonts/BricolageGrotesque-latin.woff2",
  variable: "--font-bricolage",
  weight: "200 800",
  display: "block",
  declarations: [{ prop: "font-stretch", value: "75% 100%" }],
});
