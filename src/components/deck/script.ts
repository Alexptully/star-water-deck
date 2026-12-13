import type { Beat } from "@/content/content";
import type { SlideDefinition } from "./deckTypes";

/*
 * The pitch script as the team can edit it: every spoken slide's speaker and lines, keyed by slide id.
 * Edits are saved in this browser (the site is static, so there is no server to save to). Each save
 * keeps the one before it, so "Revert to previous save" can step back, and the deck's built-in script
 * is always one click away.
 */

export type ScriptSlide = { speaker: string; beats: Beat[] };
export type Script = Record<string, ScriptSlide>;

type Stored = { version: 1; saved: Script | null; history: Script[] };

const STORAGE_KEY = "star-water-script";
const HISTORY_LIMIT = 20;
/** About 3 words a second, the pace the beats are timed at, with a floor so short lines still read. */
const MS_PER_WORD = 300;
const MIN_MS = 1300;

/** Slides with lines to edit: the timed pitch, minus the film, which plays with nobody talking. */
export function isScripted(slide: SlideDefinition): boolean {
  return slide.part === "pitch" && slide.speaker !== undefined;
}

export function baseScript(slides: SlideDefinition[]): Script {
  const script: Script = {};
  slides.filter(isScripted).forEach((slide) => {
    script[slide.id] = { speaker: slide.speaker ?? "", beats: slide.beats.map((beat) => ({ ...beat })) };
  });
  return script;
}

/** The deck's slides with a script's speakers and lines in place of the built-in ones. */
export function applyScript(slides: SlideDefinition[], script: Script): SlideDefinition[] {
  return slides.map((slide) => {
    const entry = script[slide.id];
    return entry ? { ...slide, speaker: entry.speaker, beats: entry.beats } : slide;
  });
}

/** A hold time for a rewritten line, from its word count. */
export function suggestMs(say: string): number {
  const words = say.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(MIN_MS, Math.round((words * MS_PER_WORD) / 50) * 50);
}

function isBeat(value: unknown): value is Beat {
  const beat = value as Beat;
  return typeof beat?.say === "string" && typeof beat?.ms === "number" && beat.ms > 0;
}

/** Keeps a saved entry only if it still fits the slide: same number of lines, all well formed. */
function fits(entry: ScriptSlide | undefined, base: ScriptSlide): entry is ScriptSlide {
  if (!entry || typeof entry.speaker !== "string" || !Array.isArray(entry.beats)) return false;
  return entry.beats.length === base.beats.length && entry.beats.every(isBeat);
}

/** A saved script checked against today's deck, so a slide added or changed since never breaks it. */
export function sanitize(saved: Script | null | undefined, base: Script): Script | null {
  if (!saved) return null;
  const clean: Script = {};
  Object.entries(base).forEach(([id, entry]) => {
    clean[id] = fits(saved[id], entry) ? saved[id] : entry;
  });
  return clean;
}

export function loadStored(base: Script): { saved: Script | null; history: Script[] } {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "null") as Stored | null;
    if (parsed?.version !== 1) return { saved: null, history: [] };
    const history = (parsed.history ?? []).map((entry) => sanitize(entry, base) ?? base);
    return { saved: sanitize(parsed.saved, base), history };
  } catch {
    return { saved: null, history: [] };
  }
}

export function writeStored(saved: Script | null, history: Script[]): boolean {
  try {
    const stored: Stored = { version: 1, saved, history: history.slice(-HISTORY_LIMIT) };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
    return true;
  } catch {
    return false;
  }
}

export function sameScript(a: Script, b: Script): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

/** The whole script as plain text, speaker by speaker, for pasting into a group chat or a doc. */
export function scriptToText(slides: SlideDefinition[], script: Script, totalMs: number): string {
  const lines = [`Star Water pitch script (${(totalMs / 1000).toFixed(1)} s)`];
  let lastSpeaker = "";
  slides.forEach((slide, index) => {
    const entry = script[slide.id];
    if (!entry) return;
    if (entry.speaker !== lastSpeaker) lines.push("", entry.speaker);
    lastSpeaker = entry.speaker;
    lines.push(`${index + 1}. ${slide.name}: ${entry.beats.map((beat) => beat.say).join(" ")}`);
  });
  return lines.join("\n");
}
