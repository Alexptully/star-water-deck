"use client";

import { Pause, Play, Printer, X } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "motion/react";
import { ease } from "@/lib/motion";
import { Button } from "./Button";
import { sources } from "@/content/sources";
import { elapsedBefore, formatClock, pitchLength, sourcesForStep, type SlideDefinition } from "./deckTypes";

const shortcuts = [
  ["Auto-present", "A"],
  ["Next", "→ or Space"],
  ["Back", "←"],
  ["Notes", "N"],
  ["Full screen", "F"],
  ["Print", "P"],
  ["Script editor", "S"],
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
  if (slide.part === "title") return <p className="text-sm font-semibold text-ink-muted">Title: the clock starts on the next slide</p>;
  if (slide.part !== "pitch") return <p className="text-sm font-semibold text-ink-muted">Appendix: auto-present stops before this</p>;
  return (
    <p className="text-sm font-semibold text-ink-muted figures-tabular">
      {`${formatClock(elapsedBefore(slides, index, step))} into the pitch, ${formatClock(pitchLength(slides))} in all`}
    </p>
  );
}

/** The next line to say, and the slide it belongs to, which may be the next slide. */
function nextLine(slides: SlideDefinition[], index: number, step: number) {
  const slide = slides[index];
  if (step + 1 < slide.beats.length) return { beat: slide.beats[step + 1], slide };
  const following = slides[index + 1];
  return following ? { beat: following.beats[0], slide: following } : undefined;
}

/** "Next:" names the speaker only when the line passes to someone else, as a handoff cue. */
function nextLabel(current: SlideDefinition, upcoming: SlideDefinition): string {
  const speaker = upcoming.speaker;
  return speaker && speaker !== current.speaker ? `Next, ${speaker}:` : "Next:";
}

/** The step's sources and the brief requirement it covers: off the slide, but here if a judge asks. */
function Citations({ slide, step }: { slide: SlideDefinition; step: number }) {
  const cited = sourcesForStep(slide, step).map((id) => sources[id].cite);
  if (cited.length === 0 && !slide.section) return null;
  return (
    <p className="text-sm text-ink-muted">
      {slide.section ? <span className="font-semibold text-ink">{`Covers: ${slide.section}. `}</span> : null}
      {cited.length > 0 ? `Source${cited.length > 1 ? "s" : ""}: ${cited.join("; ")}` : null}
    </p>
  );
}

function Script({ slides, index, step }: { slides: SlideDefinition[]; index: number; step: number }) {
  const slide = slides[index];
  const beat = slide.beats[Math.min(step, slide.beats.length - 1)];
  const next = nextLine(slides, index, step);
  const speaker = slide.speaker;
  return (
    <div className="space-y-3 overflow-y-auto px-6 pt-3 pb-4">
      {speaker ? <p className="text-base font-bold text-navy">{speaker}</p> : null}
      <p className="text-2xl leading-snug font-semibold">{beat.say}</p>
      <p className="text-sm text-ink-muted">{`Held for ${(beat.ms / 1000).toFixed(1)} s in auto-present`}</p>
      {(slide.notes ?? []).map((paragraph) => (
        <p key={paragraph} className="text-base leading-relaxed">
          {paragraph}
        </p>
      ))}
      {next ? <p className="text-base text-ink-muted">{`${nextLabel(slide, next.slide)} ${next.beat.say}`}</p> : null}
      <Citations slide={slide} step={step} />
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
