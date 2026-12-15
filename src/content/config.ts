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
import type { ContestLabelId } from "./content";

export type SocialAd = { src: string; format: "reel" | "post"; poster?: string; startAt?: number };

export const config = {
  /** Browser tab title and the closing slide. */
  productName: "Star Water",
  /** Closing slide and the appendix team slide. */
  teamName: "Team Star Water",
  /** Title slide. */
  group: "Group 15",
  event: "IYA Innovators Forum, Prompt 4",
  pitchDate: "December 14, 2026",

  /**
   * Appendix team slide: how everyone is doing. Each person's star shows it: `star` is "shining" (lit, with
   * a halo), "dazed" (lit, no halo), "flickering" (lit, but sputtering) or "dim" (sick), and `seeingStars` is how many little stars circle it.
   */
  team: [
    { name: "Riya", status: "Healthy and functioning", star: "shining", seeingStars: 0 },
    { name: "Alex", status: "Sick but functioning", star: "flickering", seeingStars: 0 },
    { name: "Matt", status: "Currently concussed for the 5th time", star: "dazed", seeingStars: 5 },
    { name: "Sophie", status: "Fell on a rock and is currently concussed with a head injury", star: "dazed", seeingStars: 3 },
    { name: "Jake", status: "Concussed and has COVID", star: "dim", seeingStars: 3 },
  ] as Array<{ name: string; status: string; star: "shining" | "dazed" | "flickering" | "dim"; seeingStars: number }>,

  /**
   * Who says which part of the pitch, in order, listed by the slides each turn covers. Matt opens over the
   * film (or the drawn opening that stands in for it) and closes. The notes panel (N) shows the speaker
   * beside every line and names the next one at each handoff.
   */
  lineup: [
    { name: "Matt", slides: ["film", "ignite", "burst", "reborn", "oxygen", "stardust"] },
    { name: "Riya", slides: ["year", "nickname", "reframe", "name"] },
    { name: "Alex", slides: ["glow", "lens"] },
    { name: "Sophie", slides: ["jobs", "marisol", "claire"] },
    { name: "Jake", slides: ["print", "social", "popup", "vote", "star", "launch"] },
    { name: "Matt", slides: ["close", "end", "team"] },
  ] as Array<{ name: string; slides: string[] }>,

  /**
   * The opening film (the star life cycle, with music and its own captions; Matt talks over it). It plays
   * as the first slide and replaces the five drawn opening slides. Set it to "" to use the drawn opening.
   */
  hookVideo: "/team/star-lifecycle.mp4",
  hookVideoSeconds: 11.5,
  /** The film's last title, shown in place of the film in the print and PDF version. */
  hookVideoStill: "/team/star-lifecycle-title.jpg",

  /** The team's finished pieces. Each one replaces the drawn mockup on its slide. */
  art: {
    /**
     * Print ad slide: the two finished print ads (portrait, 2 by 3). `shelter` fills the bus shelter case.
     * `magazine` sits on a white page, so its margin can be transparent. Leave `magazine` empty to show one
     * poster, and both empty to keep the drawn one.
     */
    printAds: { shelter: "/team/print-ad-shelter.jpg", magazine: "/team/print-ad-magazine.webp" },
    /** Social slide: one finished ad per phone. Leave `src` empty to keep that phone's mockup. */
    socialAds: [
      { src: "/team/social-ad-film.mp4", format: "reel", poster: "/team/social-ad-film-poster.jpg", startAt: 1.5 },
      { src: "/team/social-ad-breaking.jpg", format: "post" },
    ] as [SocialAd, SocialAd],
    /**
     * The label contest: the three finished front-panel designs from our Figma board (95.8 by 77.0 mm, with
     * the star cut out). They show on the pop-up pinboard, on the vote map and, for the winner, signed.
     * Leave one empty to draw a stand-in.
     */
    contestLabels: {
      claireGi: "/team/label-claire-gi.webp",
      graceBishara: "/team/label-grace-bishara.webp",
      renzoOgami: "/team/label-renzo-ogami.webp",
    } satisfies Record<ContestLabelId, string>,
    /**
     * More finished label designs from the Figma board (with no designer credit there). They fill the rest
     * of the pop-up booth's board after the three contest designs.
     */
    boothLabels: ["/team/label-food.webp", "/team/label-hollywood.webp", "/team/label-sports.webp"],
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
