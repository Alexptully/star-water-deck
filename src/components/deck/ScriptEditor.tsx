"use client";

import { ArrowCounterClockwise, ClockCounterClockwise, Copy, FloppyDisk, X } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, type KeyboardEvent } from "react";
import { config } from "@/content/config";
import { ease } from "@/lib/motion";
import { Button } from "./Button";
import { elapsedBefore, formatClock, pitchLength, type SlideDefinition } from "./deckTypes";
import { isScripted, scriptToText } from "./script";
import type { ScriptState } from "./useScript";

const MINUTE_MS = 60_000;
const speakers = config.team.map((member) => member.name);

type Turn = { speaker: string; slides: Array<{ slide: SlideDefinition; index: number }> };

/** Consecutive slides with the same speaker, so the page reads as one block per person. */
function turnsOf(slides: SlideDefinition[]): Turn[] {
  const turns: Turn[] = [];
  slides.forEach((slide, index) => {
    if (!isScripted(slide)) return;
    const speaker = slide.speaker ?? "";
    const last = turns.at(-1);
    if (last && last.speaker === speaker) last.slides.push({ slide, index });
    else turns.push({ speaker, slides: [{ slide, index }] });
  });
  return turns;
}

function statusOf(script: ScriptState): string {
  if (script.dirty) return "Unsaved edits";
  return script.isOriginal ? "The deck's built-in script" : "Your saved script (this browser)";
}

function Toolbar({ script, totalMs, onCopy, onClose }: { script: ScriptState; totalMs: number; onCopy: () => void; onClose: () => void }) {
  const over = totalMs > MINUTE_MS;
  return (
    <header className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-4 border-b border-ink/10 bg-paper px-8 py-5">
      <div>
        <h2 className="text-2xl font-bold">Pitch script</h2>
        <p className="text-sm font-semibold text-ink-muted figures-tabular">
          <span className={over ? "text-cut" : undefined}>{`${formatClock(totalMs)} of 1:00${over ? ", over the minute" : ""}`}</span>
          {`. ${statusOf(script)}`}
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-1">
        <Button variant="solid" onClick={script.save} disabled={!script.dirty}>
          <FloppyDisk size={18} weight="bold" aria-hidden />
          Save script
        </Button>
        {script.dirty ? <Button onClick={script.discard}>Discard unsaved edits</Button> : null}
        <Button onClick={script.revert} disabled={!script.canRevert}>
          <ClockCounterClockwise size={18} weight="bold" aria-hidden />
          Revert to previous save
        </Button>
        <Button onClick={script.reset} disabled={script.isOriginal && !script.dirty}>
          <ArrowCounterClockwise size={18} weight="bold" aria-hidden />
          Reset to original
        </Button>
        <Button onClick={onCopy}>
          <Copy size={18} weight="bold" aria-hidden />
          Copy script
        </Button>
        <Button onClick={onClose} label="Close the script editor">
          <X size={18} weight="bold" aria-hidden />
        </Button>
      </div>
    </header>
  );
}

function LineEditor({ script, slide, beat }: { script: ScriptState; slide: SlideDefinition; beat: number }) {
  const line = slide.beats[beat];
  const edit = { id: slide.id, beat };
  return (
    <div className="flex items-start gap-3">
      <textarea
        aria-label={`${slide.name}, line ${beat + 1}`}
        value={line.say}
        rows={2}
        onChange={(event) => script.editLine(edit, event.target.value)}
        className="min-h-[3.5rem] flex-1 resize-y rounded-lg bg-paper-shade px-3 py-2 text-lg leading-snug text-ink outline-none focus:ring-2 focus:ring-orbit"
      />
      <label className="flex shrink-0 items-center gap-1.5 pt-2 text-sm text-ink-muted">
        <input
          type="number"
          step={0.1}
          min={0.5}
          value={(line.ms / 1000).toFixed(1)}
          onChange={(event) => script.editSeconds(edit, Number(event.target.value) || 0.5)}
          className="w-16 rounded-md bg-paper-shade px-2 py-1 text-right text-ink figures-tabular outline-none focus:ring-2 focus:ring-orbit"
        />
        s
      </label>
    </div>
  );
}

function SlideRow({ script, slide, index }: { script: ScriptState; slide: SlideDefinition; index: number }) {
  return (
    <div className="grid grid-cols-[240px_1fr] gap-6 py-4">
      <div>
        <p className="font-semibold">{`${index + 1}. ${slide.name}`}</p>
        <label className="mt-2 flex items-center gap-2 text-sm text-ink-muted">
          Said by
          <select
            value={slide.speaker}
            onChange={(event) => script.editSpeaker(slide.id, event.target.value)}
            className="rounded-md bg-paper-shade px-2 py-1 font-semibold text-ink outline-none focus:ring-2 focus:ring-orbit"
          >
            {speakers.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="space-y-2">
        {slide.beats.map((_, beat) => (
          <LineEditor key={beat} script={script} slide={slide} beat={beat} />
        ))}
      </div>
    </div>
  );
}

function TurnBlock({ script, turn, slides }: { script: ScriptState; turn: Turn; slides: SlideDefinition[] }) {
  const first = turn.slides[0].index;
  const last = turn.slides.at(-1)?.index ?? first;
  const end = elapsedBefore(slides, last + 1, 0);
  return (
    <section className="py-4">
      <h3 className="flex items-baseline gap-3">
        <span className="text-xl font-bold text-navy">{turn.speaker}</span>
        <span className="text-sm text-ink-muted figures-tabular">{`${formatClock(elapsedBefore(slides, first, 0))} to ${formatClock(end)}`}</span>
      </h3>
      <div className="divide-y divide-ink/10">
        {turn.slides.map(({ slide, index }) => (
          <SlideRow key={slide.id} script={script} slide={slide} index={index} />
        ))}
      </div>
    </section>
  );
}

type ScriptEditorProps = { open: boolean; script: ScriptState; onClose: () => void; onNotice: (message: string) => void };

/**
 * The S key's script page: every spoken line, grouped by who says it, with its hold time. Edits stay in
 * a draft until Save, which keeps them in this browser and puts them in the notes panel and auto-present.
 */
export function ScriptEditor({ open, script, onClose, onNotice }: ScriptEditorProps) {
  const root = useRef<HTMLDivElement>(null);
  const slides = script.draftSlides;
  const totalMs = pitchLength(slides);

  useEffect(() => {
    if (open) root.current?.focus();
  }, [open]);

  const copy = () => {
    const text = scriptToText(slides, script.draft, totalMs);
    navigator.clipboard.writeText(text).then(
      () => onNotice("Script copied"),
      () => onNotice("This browser blocked copying"),
    );
  };

  /** Keys typed here stay here: the deck behind never moves. Escape closes, Cmd or Ctrl+S saves. */
  const handleKeyDown = (event: KeyboardEvent) => {
    event.stopPropagation();
    if (event.key === "Escape") onClose();
    if (event.key.toLowerCase() === "s" && (event.metaKey || event.ctrlKey)) {
      event.preventDefault();
      if (script.dirty) script.save();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={root}
          tabIndex={-1}
          role="dialog"
          aria-label="Pitch script editor"
          data-interactive
          className="fixed inset-0 z-[60] cursor-auto overflow-y-auto bg-paper text-ink outline-none select-text"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.35, ease: ease.drawn } }}
          exit={{ opacity: 0, y: 8, transition: { duration: 0.2 } }}
          onKeyDown={handleKeyDown}
          onPointerDown={(event) => event.stopPropagation()}
          onPointerUp={(event) => event.stopPropagation()}
          onContextMenu={(event) => event.stopPropagation()}
        >
          <Toolbar script={script} totalMs={totalMs} onCopy={copy} onClose={onClose} />
          <div className="mx-auto max-w-5xl px-8 pt-4 pb-16">
            <p className="py-4 text-ink-muted">{`1. The film plays for ${config.hookVideoSeconds} s with nobody talking. ${slides.find(isScripted)?.speaker ?? "The first speaker"} starts on "2032".`}</p>
            {turnsOf(slides).map((turn) => (
              <TurnBlock key={`${turn.speaker}-${turn.slides[0].slide.id}`} script={script} turn={turn} slides={slides} />
            ))}
            <p className="pt-6 text-sm text-ink-muted">
              Saved edits live in this browser only. To put them in the deck for everyone, use Copy script and paste it into a
              message to whoever updates the deck.
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
