"use client";

import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { duration, ease, paced } from "@/lib/motion";
import { glintForStep, holdMs, lastGlint, stepCount, type SlideDefinition, type SlideEntry } from "./deckTypes";
import { Glint } from "./Glint";
import { NotesPanel } from "./NotesPanel";
import { ScriptEditor } from "./ScriptEditor";
import { Planets, Skyline } from "./Scenery";
import { Sky } from "./Sky";
import { slides } from "./slides";
import { Toast } from "./Toast";
import { useAutoplay } from "./useAutoplay";
import { useDeckNavigation } from "./useDeckNavigation";
import { useScript } from "./useScript";
import { openPrint, useIdleCursor, usePresenterKeys, useStageScale } from "./usePresenterKeys";

/** Auto-present starts here, after the title slide. */
const firstPitchIndex = slides.findIndex((slide) => slide.part === "pitch");
const lastPitchIndex = slides.reduce((last, slide, index) => (slide.part === "pitch" ? index : last), 0);

/** Counts every build step before this one, so the traveling star turns a little more on each move. */
function stepsBefore(list: SlideDefinition[], index: number, step: number): number {
  return list.slice(0, index).reduce((sum, slide) => sum + stepCount(slide), 0) + step;
}

function isPitchEnd(index: number, step: number): boolean {
  return index === lastPitchIndex && step === stepCount(slides[index]) - 1;
}

function shouldRestart(index: number, step: number): boolean {
  return slides[index].part !== "pitch" || isPitchEnd(index, step);
}

/** Auto-present state plus the toggle the A key and the notes panel share. */
function useAutoPresent(index: number, step: number, goTo: (index: number) => void) {
  const [running, setRunning] = useState(false);
  const [toast, setToast] = useState({ message: "", version: 0 });
  const position = useRef({ index, step });

  useEffect(() => {
    position.current = { index, step };
  }, [index, step]);

  const say = useCallback((message: string) => setToast((current) => ({ message, version: current.version + 1 })), []);

  const toggle = useCallback(() => {
    if (running) {
      setRunning(false);
      say("Auto-present paused");
      return;
    }
    if (shouldRestart(position.current.index, position.current.step)) goTo(firstPitchIndex);
    setRunning(true);
    say("Auto-present on");
  }, [running, goTo, say]);

  const finish = useCallback(() => {
    setRunning(false);
    say("Auto-present finished");
  }, [say]);

  return { running, toggle, finish, toast, say };
}

/**
 * How a slide comes in and the old one goes out. AnimatePresence hands the incoming slide's entry to
 * the outgoing one too, so a "continue" slide also softens the exit of the slide before it.
 */
const sectionMotion = {
  hidden: (entry: SlideEntry = "fresh") => (entry === "continue" ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }),
  shown: { opacity: 1, scale: 1, transition: { duration: paced(0.9), ease: ease.drawn } },
  gone: (entry: SlideEntry = "fresh") =>
    entry === "continue"
      ? { opacity: 0, transition: { duration: paced(duration.quick), ease: ease.exit } }
      : { opacity: 0, scale: 1.07, filter: "blur(10px)", transition: { duration: paced(duration.exit + 0.06), ease: ease.exit } },
};

type StageProps = { index: number; step: number; ready: boolean; scale: number | null };

/** The 1080p stage: deep space, the film's planets and skyline, the current slide, the traveling star and the grain. */
function Stage({ index, step, ready, scale }: StageProps) {
  const slide = slides[index];
  const visible = ready && scale !== null;
  return (
    <div className="stage relative shrink-0 overflow-hidden bg-night" style={{ scale: scale ?? 1, opacity: visible ? 1 : 0 }}>
      <Sky level={slide.sky ?? 0.5} index={index} />
      <Planets spots={slide.planets} />
      <Skyline show={slide.skyline ?? false} />
      <AnimatePresence initial={false} custom={slide.entry}>
        {ready && (
          <motion.section
            key={slide.id}
            aria-label={`Slide ${index + 1} of ${slides.length}: ${slide.name}`}
            className="absolute inset-0"
            custom={slide.entry}
            variants={sectionMotion}
            initial="hidden"
            animate="shown"
            exit="gone"
          >
            <slide.Content step={step} />
          </motion.section>
        )}
      </AnimatePresence>
      <Glint spot={ready ? glintForStep(slide, step) : null} turn={stepsBefore(slides, index, step)} rest={lastGlint(slides, index, step)} />
      <div aria-hidden className="grain pointer-events-none absolute inset-0 z-40" />
    </div>
  );
}

export function Deck() {
  const stepCounts = useMemo(() => slides.map(stepCount), []);
  const [scriptOpen, setScriptOpen] = useState(false);
  const { index, step, ready, goTo, move, handlePointerDown, handlePointerUp, handleContextMenu } = useDeckNavigation(stepCounts, !scriptOpen);
  const autoPresent = useAutoPresent(index, step, goTo);
  const { notesOpen, toggleNotes } = usePresenterKeys(autoPresent.toggle, { scriptOpen, setScriptOpen });
  const script = useScript(slides);
  const hideCursor = useIdleCursor() && !notesOpen && !scriptOpen;
  const scale = useStageScale();
  const advance = useCallback(() => move(1), [move]);

  useAutoplay({
    running: autoPresent.running,
    positionKey: `${index}-${step}`,
    holdMs: holdMs(script.slides[index], step),
    atEnd: isPitchEnd(index, step),
    onAdvance: advance,
    onFinish: autoPresent.finish,
  });

  return (
    <MotionConfig reducedMotion="user">
      <main
        className={`fixed inset-0 flex items-center justify-center overflow-hidden bg-night-sunken select-none ${hideCursor ? "cursor-none" : ""}`}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onContextMenu={handleContextMenu}
      >
        <Stage index={index} step={step} ready={ready} scale={scale} />
        <NotesPanel
          open={notesOpen && !scriptOpen}
          slides={script.slides}
          index={index}
          step={step}
          autoplay={autoPresent.running}
          onToggleAutoplay={autoPresent.toggle}
          onPrint={openPrint}
          onClose={toggleNotes}
        />
        <ScriptEditor open={scriptOpen} script={script} onClose={() => setScriptOpen(false)} onNotice={autoPresent.say} />
        <Toast message={autoPresent.toast.message} version={autoPresent.toast.version} />
      </main>
    </MotionConfig>
  );
}
