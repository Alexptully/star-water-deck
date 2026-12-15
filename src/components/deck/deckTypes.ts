import type { ComponentType } from "react";
import type { Beat } from "@/content/content";
import type { SourceId } from "@/content/sources";
import type { GlintSpot } from "./Glint";
import type { PlanetSpots } from "./Scenery";

export type SlideProps = { step: number };

export type SlideEntry = "fresh" | "continue";

export type SlideDefinition = {
  id: string;
  /** Read by the notes panel and screen readers. */
  name: string;
  /** The requirement from the brief this slide covers, shown in the notes panel. */
  section?: string;
  /** The timed one-minute pitch, or the appendix that auto-present never reaches. */
  part: "title" | "pitch" | "appendix";
  /** One beat per build step: the line to say and how long auto-present holds it. */
  beats: Beat[];
  /** Steps that get their own PDF page. Defaults to the last step. */
  printSteps?: number[];
  /** Sources for each step. The last entry carries on for later steps. */
  sourcesByStep?: SourceId[][];
  /** Where the traveling star lands on each step (null hides it). The last entry carries on. */
  glint: Array<GlintSpot | null>;
  /** How bright the night sky is behind this slide, 0 to 1. */
  sky?: number;
  /** Where the film's two planets sit on this slide. A planet left out drifts off stage. */
  planets?: PlanetSpots;
  /** Whether the film's palm-tree LA skyline stands along the bottom of this slide. */
  skyline?: boolean;
  /**
   * "continue" picks up where the slide before left off: no zoom, the old slide just fades, so words
   * that both slides share stay put and can change in place.
   */
  entry?: SlideEntry;
  /** Extra presenter notes beyond the spoken lines. */
  notes?: string[];
  /** Who says this slide's lines (from config.lineup, or the script editor). Unset for the film and the appendix. */
  speaker?: string;
  Content: ComponentType<SlideProps>;
};

export function stepCount(slide: SlideDefinition): number {
  return slide.beats.length;
}

function carried<T>(list: T[] | undefined, step: number, fallback: T): T {
  if (!list || list.length === 0) return fallback;
  return list[Math.min(step, list.length - 1)];
}

export function sourcesForStep(slide: SlideDefinition, step: number): SourceId[] {
  return carried(slide.sourcesByStep, step, []);
}

export function glintForStep(slide: SlideDefinition, step: number): GlintSpot | null {
  return carried(slide.glint, step, null);
}

/** The last place the star stood at or before this step, so it can go out in place. */
export function lastGlint(slides: SlideDefinition[], index: number, step: number): GlintSpot | undefined {
  for (let slideIndex = index; slideIndex >= 0; slideIndex -= 1) {
    const slide = slides[slideIndex];
    const fromStep = slideIndex === index ? step : slide.glint.length - 1;
    const found = slide.glint.slice(0, fromStep + 1).reverse().find((spot) => spot !== null);
    if (found) return found;
  }
  return undefined;
}

export function holdMs(slide: SlideDefinition, step: number): number {
  return carried(slide.beats, step, { say: "", ms: 2000 }).ms;
}

/** Milliseconds of pitch that come before this slide and step, for the presenter's clock. */
export function elapsedBefore(slides: SlideDefinition[], index: number, step: number): number {
  let total = 0;
  slides.forEach((slide, slideIndex) => {
    if (slide.part !== "pitch") return;
    slide.beats.forEach((beat, beatIndex) => {
      const isBefore = slideIndex < index || (slideIndex === index && beatIndex < step);
      if (isBefore) total += beat.ms;
    });
  });
  return total;
}

export function pitchLength(slides: SlideDefinition[]): number {
  return slides
    .filter((slide) => slide.part === "pitch")
    .reduce((sum, slide) => sum + slide.beats.reduce((beatSum, beat) => beatSum + beat.ms, 0), 0);
}

export function formatClock(ms: number): string {
  const seconds = ms / 1000;
  const minutes = Math.floor(seconds / 60);
  const rest = (seconds - minutes * 60).toFixed(1).padStart(4, "0");
  return `${minutes}:${rest}`;
}
