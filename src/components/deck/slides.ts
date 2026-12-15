import { logoPointOnStage } from "@/components/brand/Logo";
import { LENS_BOX } from "@/components/brand/LensDiagram";
import { AppendixSlide, BottleBuildSlide, BrandSlide, ContestDetailSlide, LabelPanelsSlide, MediaPlanSlide, PersonaDetailSlide, SecondChancesSlide, SourcesSlide, TeamSlide } from "@/components/slides/AppendixSlides";
import { InstagramAdSlide, TikTokAdSlide } from "@/components/slides/SocialAdFullSlides";
import {
  LaunchSlide,
  PrintSlide,
  SocialSlide,
  TIMELINE,
  milestoneX,
} from "@/components/slides/CampaignSlides";
import { CLOSE_BOTTLE, CloseSlide, END_LOGO, EndSlide, TitleSlide } from "@/components/slides/CloseSlides";
import { LANDING_CLUSTER, STAR_CENTER, clusters, molecule } from "@/components/slides/hook-data";
import { BurstSlide, HookVideoSlide, IgniteSlide, OxygenSlide, RebornSlide, StardustSlide } from "@/components/slides/HookSlides";
import { ClaireSlide, JOBS_STARS, JobsSlide, MarisolSlide, PERSONA_STAR } from "@/components/slides/PeopleSlides";
import {
  GLOW_BOTTLE,
  GlowSlide,
  LENS_DIAGRAM,
  LensSlide,
  bottleLensOnStage,
} from "@/components/slides/ProductSlides";
import { PopUpSlide, SignSlide, VoteSlide, creditOnStage, openSpotOnStage, voteWinnerOnStage } from "@/components/slides/ContestSlides";
import { NAME_LOGO, NameSlide, NicknameSlide, REBORN_STAR, ReframeSlide, TrustSlide, YearSlide } from "@/components/slides/StorySlides";
import { config, hasAsset, speakerFor } from "@/content/config";
import * as copy from "@/content/content";
import type { SlideDefinition } from "./deckTypes";
import type { GlintSpot } from "./Glint";

/* ---------------------------------------------------------------- Where the traveling star lands */

function logoTip(box: { left: number; top: number; size: number }, size: number): GlintSpot {
  return { ...logoPointOnStage(box), size };
}

function at(point: { x: number; y: number }, size: number): GlintSpot {
  return { x: point.x, y: point.y, size };
}

const voteWinner = voteWinnerOnStage();

const oxygenEdge = { x: Math.round(molecule.o.x + molecule.oRadius * 0.72), y: Math.round(molecule.o.y - molecule.oRadius * 0.72) };

/* ---------------------------------------------------------------- The title, before the clock starts */

const titleSlide: SlideDefinition = {
  id: "title",
  name: "Title",
  part: "title",
  beats: copy.titleSlide.beats,
  notes: copy.titleSlide.notes,
  glint: [logoTip(END_LOGO, 40)],
  sky: 0.9,
  Content: TitleSlide,
};

/* ---------------------------------------------------------------- The opening: 11.5 seconds */

const hookSlides: SlideDefinition[] = [
  { id: "ignite", name: "Stars shine", part: "pitch", beats: copy.ignite.beats, sourcesByStep: [["nasaStars"]], glint: [at(STAR_CENTER, 120)], sky: 0.95, Content: IgniteSlide },
  { id: "burst", name: "A star dies", part: "pitch", beats: copy.burst.beats, sourcesByStep: [["esaHerschel"]], glint: [null], sky: 0.8, Content: BurstSlide },
  { id: "reborn", name: "New stars", part: "pitch", beats: copy.reborn.beats, sourcesByStep: [["esaHerschel"]], glint: [at(clusters[LANDING_CLUSTER], 50)], sky: 0.9, Content: RebornSlide },
  { id: "oxygen", name: "Oxygen from stars", part: "pitch", beats: copy.oxygen.beats, sourcesByStep: [["esaHerschel"]], glint: [at(oxygenEdge, 36)], sky: 0.7, Content: OxygenSlide },
  { id: "stardust", name: "Water is stardust", part: "pitch", beats: copy.stardust.beats, sourcesByStep: [["esaHerschel"]], glint: [at({ x: STAR_CENTER.x, y: 600 }, 64)], sky: 0.7, Content: StardustSlide },
];

const videoSlide: SlideDefinition = {
  id: "film",
  name: copy.hookVideo.title,
  part: "pitch",
  beats: copy.hookVideo.beats,
  notes: copy.hookVideo.notes,
  glint: [null],
  sky: 0,
  Content: HookVideoSlide,
};

/** The team's film and the drawn opening run the same 11.5 seconds, so the minute never changes. */
const opening = hasAsset(config.hookVideo) ? [videoSlide] : hookSlides;

/* ---------------------------------------------------------------- The rest of the minute */

const pitch: SlideDefinition[] = [
  { id: "year", name: "2032", part: "pitch", beats: copy.year.beats, sourcesByStep: [["mwdPureWater", "pandoBrief"]], glint: [{ x: 1090, y: 300, size: 44 }], sky: 0.35, Content: YearSlide },
  { id: "nickname", name: "Sewer water", part: "pitch", beats: copy.nickname.beats, notes: copy.nickname.notes, sourcesByStep: [["pandoBrief"]], glint: [null], sky: 0.25, Content: NicknameSlide },
  { id: "reframe", name: "Reborn, not recycled", part: "pitch", entry: "continue", beats: copy.reframe.beats, glint: [REBORN_STAR], sky: 0.6, Content: ReframeSlide },
  { id: "name", name: "Star Water", section: "Title treatment", part: "pitch", entry: "continue", beats: copy.name.beats, notes: copy.name.notes, glint: [logoTip(NAME_LOGO, 40)], sky: 0.7, Content: NameSlide },
  { id: "glow", name: "Watch it shine", section: "Label", part: "pitch", beats: copy.glow.beats, notes: copy.glow.notes, sourcesByStep: [["teamPrototype"]], glint: [at(bottleLensOnStage(GLOW_BOTTLE), 50)], sky: 0.5, Content: GlowSlide },
  { id: "lens", name: "Powered by light", section: "Label", part: "pitch", beats: copy.lens.beats, sourcesByStep: [["teamPrototype"]], glint: [{ x: LENS_DIAGRAM.left + LENS_BOX.focus.x + 15, y: LENS_DIAGRAM.top + LENS_BOX.focus.y, size: 34 }], sky: 0.4, Content: LensSlide },
  { id: "jobs", name: "Second chances", part: "pitch", beats: copy.jobs.beats, notes: copy.jobs.notes, printSteps: [1], glint: [{ x: 1680, y: 300, size: 40 }, at(JOBS_STARS[3], 44)], sky: 0.45, Content: JobsSlide },
  { id: "marisol", name: "Persona: Marisol", section: "Personas", part: "pitch", beats: copy.marisol.beats, sourcesByStep: [["photos"]], glint: [at(PERSONA_STAR, 42)], sky: 0.55, Content: MarisolSlide },
  { id: "claire", name: "Persona: Claire", section: "Personas", part: "pitch", beats: copy.claire.beats, sourcesByStep: [["photos"]], glint: [at(PERSONA_STAR, 42)], sky: 0.55, Content: ClaireSlide },
  { id: "print", name: "Print ad", section: "Print ad", part: "pitch", beats: copy.printAd.beats, glint: [{ x: 1790, y: 150, size: 30 }], sky: 0.4, Content: PrintSlide },
  { id: "social", name: "Social media ads", section: "Social media ad", part: "pitch", beats: copy.social.beats, sourcesByStep: [["photos"]], glint: [{ x: 1790, y: 150, size: 30 }], sky: 0.4, Content: SocialSlide },
  { id: "popup", name: "Every neighborhood has a star", section: "Guerrilla", part: "pitch", beats: copy.popUp.beats, notes: copy.popUp.notes, glint: [at(openSpotOnStage(), 34)], sky: 0.4, Content: PopUpSlide },
  { id: "vote", name: "Designed by LA", section: "Guerrilla", part: "pitch", beats: copy.vote.beats, notes: copy.vote.notes, glint: [at(voteWinner, 46)], sky: 0.4, Content: VoteSlide },
  { id: "star", name: "A chance to shine", section: "Guerrilla", part: "pitch", beats: copy.makeAStar.beats, notes: copy.makeAStar.notes, glint: [at(creditOnStage(), 38)], sky: 0.5, Content: SignSlide },
  { id: "launch", name: "Placement and launch", section: "Placement and launch", part: "pitch", beats: copy.launch.beats, sourcesByStep: [["pandoBrief", "la28Dates", "mwdPureWater"]], glint: [{ x: milestoneX(0), y: TIMELINE.y, size: 40 }], sky: 0.4, Content: LaunchSlide },
  { id: "close", name: "A second chance", part: "pitch", beats: copy.close.beats, glint: [at(bottleLensOnStage(CLOSE_BOTTLE), 52)], sky: 0.7, Content: CloseSlide },
  { id: "end", name: "Made with stardust", part: "pitch", beats: copy.end.beats, glint: [logoTip(END_LOGO, 40)], sky: 0.9, Content: EndSlide },
  { id: "team", name: "How is everyone", part: "pitch", beats: copy.teamSlide.beats, glint: [null], sky: 0.3, Content: TeamSlide },
];

/* ---------------------------------------------------------------- Appendix (auto-present stops before it) */

const appendixSlides: SlideDefinition[] = [
  { id: "appendix", name: "Appendix", part: "appendix", beats: copy.appendix.beats, glint: [null], sky: 0.3, Content: AppendixSlide },
  { id: "trust", name: "Few drink from the tap", part: "appendix", beats: copy.trust.beats, notes: copy.trust.notes, sourcesByStep: [["mwdSurvey2024"]], glint: [null], sky: 0.25, Content: TrustSlide },
  { id: "personas", name: "Personas in detail", section: "Personas", part: "appendix", beats: copy.personaDetail.beats, notes: copy.personaDetail.notes, sourcesByStep: [["photos"]], glint: [null], sky: 0.2, Content: PersonaDetailSlide },
  { id: "media-plan", name: "Media plan", section: "Placement and launch", part: "appendix", beats: copy.mediaPlan.beats, sourcesByStep: [["la28Dates"]], glint: [null], sky: 0.2, Content: MediaPlanSlide },
  { id: "tiktok-ad", name: "The TikTok ad", section: "Social media ad", part: "appendix", beats: copy.socialAdsInFull.tiktok.beats, notes: copy.socialAdsInFull.tiktok.notes, glint: [null], sky: 0.2, Content: TikTokAdSlide },
  { id: "instagram-ad", name: "The Instagram ad", section: "Social media ad", part: "appendix", beats: copy.socialAdsInFull.instagram.beats, sourcesByStep: [["photos"]], glint: [null], sky: 0.2, Content: InstagramAdSlide },
  { id: "second-chances", name: "Second chances into opportunities", part: "appendix", beats: copy.secondChances.beats, glint: [null], sky: 0.2, Content: SecondChancesSlide },
  { id: "contest", name: "How the label contest works", section: "Guerrilla", part: "appendix", beats: copy.contestDetail.beats, sourcesByStep: [["la28Dates"]], glint: [null], sky: 0.2, Content: ContestDetailSlide },
  { id: "bottle-build", name: "How the bottle works", section: "Label", part: "appendix", beats: copy.bottleBuild.beats, sourcesByStep: [["teamPrototype"]], glint: [null], sky: 0.2, Content: BottleBuildSlide },
  { id: "label-panels", name: "Label panels", section: "Label", part: "appendix", beats: copy.labelPanels.beats, sourcesByStep: [["teamPrototype"]], glint: [null], sky: 0.2, Content: LabelPanelsSlide },
  { id: "brand", name: "The mark", section: "Title treatment", part: "appendix", beats: copy.brand.beats, notes: [copy.brand.typeface], glint: [null], sky: 0.2, Content: BrandSlide },
  { id: "sources", name: "Sources", part: "appendix", beats: copy.sourcesSlide.beats, glint: [null], sky: 0.2, Content: SourcesSlide },
];

/* ---------------------------------------------------------------- Props from the film */

/**
 * Where the film's two planets sit on each slide (a planet left out drifts off stage), and which slides
 * stand on its palm-tree skyline. Kept off the type and pictures; dense appendix slides get neither.
 */
const scenery: Record<string, Pick<SlideDefinition, "planets" | "skyline">> = {
  year: { planets: { violet: { x: 1580, y: 640, size: 78 } } },
  nickname: { planets: { violet: { x: 1640, y: 760, size: 62 }, rose: { x: 380, y: 760, size: 92 } } },
  trust: { planets: { rose: { x: 1560, y: 290, size: 72 } } },
  reframe: { planets: { rose: { x: 430, y: 905, size: 70 }, violet: { x: 1660, y: 300, size: 58 } } },
  name: { planets: { rose: { x: 1660, y: 860, size: 64 }, violet: { x: 1730, y: 170, size: 44 } } },
  glow: { planets: { violet: { x: 420, y: 250, size: 70 } }, skyline: true },
  lens: { planets: { violet: { x: 250, y: 790, size: 58 } } },
  jobs: { skyline: true },
  print: { planets: { rose: { x: 1770, y: 1000, size: 54 } } },
  social: { planets: { violet: { x: 1770, y: 1000, size: 54 } } },
  launch: { planets: { rose: { x: 1580, y: 250, size: 72 }, violet: { x: 300, y: 880, size: 50 } } },
  close: { skyline: true },
  title: { planets: { rose: { x: 1670, y: 150, size: 70 }, violet: { x: 190, y: 150, size: 44 } } },
  end: { planets: { rose: { x: 1670, y: 190, size: 70 }, violet: { x: 190, y: 150, size: 44 } }, skyline: true },
  appendix: { planets: { violet: { x: 330, y: 840, size: 62 } } },
};

export const slides: SlideDefinition[] = [titleSlide, ...opening, ...pitch, ...appendixSlides].map((slide) => ({ ...slide, ...scenery[slide.id], speaker: speakerFor(slide.id) }));
