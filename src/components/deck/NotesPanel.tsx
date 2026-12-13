"use client";

import { Pause, Play, Printer, X } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "motion/react";
import { ease } from "@/lib/motion";
import { Button } from "./Button";
import { elapsedBefore, formatClock, pitchLength, type SlideDefinition } from "./deckTypes";

const shortcuts = [
  ["Auto-present", "A"],
  ["Next", "→ or Space"],
  ["Back", "←"],
  ["Notes", "N"],
  ["Full screen", "F"],
  ["Print", "P"],
];

type NotesPanelProps = {
  open: boolean;
  slides: SlideDefinition[];
  index: number;
  step: number;
  autoplay: boolean;
  onToggleAutoplay: () => void;
  onPrint: () => void;
  onClose: () => void;
};

function Clock({ slides, index, step }: { slides: SlideDefinition[]; index: number; step: number }) {
  const slide = slides[index];
  if (slide.part !== "pitch") return <p className="text-sm font-semibold text-ink-muted">Appendix: auto-present stops before this</p>;
  return (
    <p className="text-sm font-semibold text-ink-muted figures-tabular">
      {`${formatClock(elapsedBefore(slides, index, step))} into the pitch, ${formatClock(pitchLength(slides))} in all`}
    </p>
  );
}

function Script({ slides, index, step }: { slides: SlideDefinition[]; index: number; step: number }) {
  const slide = slides[index];
  const beat = slide.beats[Math.min(step, slide.beats.length - 1)];
  const nextBeat = slide.beats[step + 1] ?? slides[index + 1]?.beats[0];
  return (
    <div className="space-y-3 overflow-y-auto px-6 pt-3 pb-4">
      <p className="text-2xl leading-snug font-semibold">{beat.say}</p>
      <p className="text-sm text-ink-muted">{`Held for ${(beat.ms / 1000).toFixed(1)} s in auto-present`}</p>
      {(slide.notes ?? []).map((paragraph) => (
        <p key={paragraph} className="text-base leading-relaxed">
          {paragraph}
        </p>
      ))}
      {nextBeat ? <p className="text-base text-ink-muted">{`Next: ${nextBeat.say}`}</p> : null}
    </div>
  );
}

function Header({ slides, index, step }: { slides: SlideDefinition[]; index: number; step: number }) {
  const slide = slides[index];
  return (
    <div className="flex flex-wrap items-baseline gap-x-3">
      <h2 className="text-lg font-bold">{`${index + 1}. ${slide.name}`}</h2>
      {slide.beats.length > 1 ? <p className="text-sm font-semibold text-ink-muted">{`Step ${step + 1} of ${slide.beats.length}`}</p> : null}
      <Clock slides={slides} index={index} step={step} />
    </div>
  );
}

/** Presenter notes, outside the stage so they never land on a slide: the line to say now, the next line, and the clock. */
export function NotesPanel({ open, slides, index, step, autoplay, onToggleAutoplay, onPrint, onClose }: NotesPanelProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.aside
          aria-label="Presenter notes"
          data-interactive
          className="fixed inset-x-4 bottom-4 z-50 mx-auto flex max-h-[44vh] max-w-4xl cursor-auto flex-col overflow-hidden rounded-2xl bg-paper text-ink shadow-float select-text"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.4, ease: ease.drawn } }}
          exit={{ opacity: 0, y: 12, transition: { duration: 0.2 } }}
          onPointerDown={(event) => event.stopPropagation()}
          onPointerUp={(event) => event.stopPropagation()}
        >
          <div className="flex items-center justify-between gap-4 px-6 pt-5">
            <Header slides={slides} index={index} step={step} />
            <div className="flex items-center gap-1">
              <Button onClick={onToggleAutoplay}>
                {autoplay ? <Pause size={18} weight="bold" aria-hidden /> : <Play size={18} weight="bold" aria-hidden />}
                {autoplay ? "Pause auto-present" : "Start auto-present"}
              </Button>
              <Button onClick={onPrint}>
                <Printer size={18} weight="bold" aria-hidden />
                Print or save as PDF
              </Button>
              <Button onClick={onClose} label="Close notes">
                <X size={18} weight="bold" aria-hidden />
              </Button>
            </div>
          </div>
          <Script slides={slides} index={index} step={step} />
          <dl className="flex flex-wrap gap-x-5 gap-y-1 bg-paper-shade px-6 py-3 text-sm text-ink-muted">
            {shortcuts.map(([action, key]) => (
              <div key={action} className="flex gap-1.5">
                <dt>{action}</dt>
                <dd className="font-semibold text-ink">{key}</dd>
              </div>
            ))}
          </dl>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
