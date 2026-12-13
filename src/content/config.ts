/**
 * Team placeholders and swappable assets. Edit this file, not the slides.
 *
 * Images and video: drop the file into public/team/ and put its path here, for example "/team/print-ad.png".
 * An empty string means the slide keeps the drawn version that ships with the deck.
 */
export const config = {
  /** Browser tab title and the closing slide. */
  productName: "Star Water",
  /** Closing slide and the appendix team slide. */
  teamName: "Team Star Water",
  event: "IYA Innovators Forum, Prompt 4",
  pitchDate: "December 14, 2026",

  /** Appendix team slide: who made what. */
  team: [
    { name: "Alex", made: "Glowing bottle prototype, guerrilla plan and this deck" },
    { name: "Sophie", made: "Label and print ad" },
    { name: "Riya", made: "Label and print ad" },
    { name: "Jake", made: "Social ads" },
    { name: "Matt", made: "Social ads" },
  ],

  /**
   * The opening film (the star life cycle, music only, with its own captions). It plays as the first
   * slide and replaces the five drawn opening slides. Set it to "" to use the drawn opening instead.
   */
  hookVideo: "/team/star-lifecycle.mp4",
  hookVideoSeconds: 11.5,

  /** The team's finished pieces. Each one replaces the drawn mockup on its slide. */
  art: {
    /** Print ad slide: the poster as designed (portrait, about 2 by 3). */
    printAd: "",
    /** Social slide: up to two vertical (9 by 16) ad frames or screenshots. */
    socialAds: ["", ""] as [string, string],
    /** Label slide: the flat front label panel (95.8 by 77.0 mm). */
    labelFront: "",
    /** Bottle slides and appendix: a photo of the real glowing prototype, ideally lit from behind on black. */
    bottlePhoto: "",
  },
} as const;

export function hasAsset(path: string): boolean {
  return path.trim().length > 0;
}
