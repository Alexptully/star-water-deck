/**
 * Team placeholders and swappable assets. Edit this file, not the slides.
 *
 * Images and video: drop the file into public/team/ and put its path here, for example "/team/print-ad.png".
 * An empty string means the slide keeps the mockup that ships with the deck.
 */
/**
 * A finished social ad for one of the two phones. A "reel" fills the screen (a 9 by 16 video or frame);
 * a "post" is a feed picture of any shape, shown whole under the account name. A video needs a `poster`
 * frame for the print version, and can open at `startAt` seconds so a short slide lands on a good moment.
 */
export type SocialAd = { src: string; format: "reel" | "post"; poster?: string; startAt?: number };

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
   * Who says which part of the pitch, in order: one turn each, listed by the slides that person speaks
   * over. The notes panel (N) shows the speaker beside every line. Nobody talks over the film.
   */
  lineup: [
    { name: "Sophie", slides: ["year", "nickname", "trust", "reframe", "name"] },
    { name: "Alex", slides: ["glow", "lens", "jobs"] },
    { name: "Riya", slides: ["marisol", "claire", "print", "social"] },
    { name: "Jake", slides: ["popup", "vote", "star"] },
    { name: "Matt", slides: ["launch", "close", "end"] },
  ] as Array<{ name: string; slides: string[] }>,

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
    /** Social slide: one finished ad per phone. Leave `src` empty to keep that phone's mockup. */
    socialAds: [
      { src: "/team/social-ad-film.mp4", format: "reel", poster: "/team/social-ad-film-poster.jpg", startAt: 1.5 },
      { src: "/team/social-ad-breaking.jpg", format: "post" },
    ] as [SocialAd, SocialAd],
    /** Label slide: the flat front label panel (95.8 by 77.0 mm). */
    labelFront: "",
    /** Bottle slides and appendix: a photo of the real glowing prototype, ideally lit from behind on black. */
    bottlePhoto: "",
    /**
     * Every bottle in the deck: two renders of our real bottle model from the same camera, one with the
     * north star lit and one in the dark. Remake them with scripts/render-bottle.py.
     */
    bottle: { lit: "/team/bottle-lit.webp", unlit: "/team/bottle-unlit.webp" },
    /** Persona slides: a portrait photo for each persona, 5 wide by 6 tall. Credits are in sources.ts. */
    personaPhotos: { marisol: "/team/persona-marisol.jpg", claire: "/team/persona-claire.jpg" },
  },
} as const;

/** The team member who speaks over a slide, or undefined for the film and the appendix. */
export function speakerFor(slideId: string): string | undefined {
  return config.lineup.find((turn) => turn.slides.includes(slideId))?.name;
}

export function hasAsset(path: string): boolean {
  return path.trim().length > 0;
}
