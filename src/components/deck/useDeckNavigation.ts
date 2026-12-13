"use client";

import { useCallback, useEffect, useRef, useState, type MouseEvent, type PointerEvent } from "react";

export type DeckPosition = { index: number; step: number; ready: boolean };

const SWIPE_DISTANCE_PX = 60;
const INTERACTIVE_SELECTOR = "a, button, input, video, [data-interactive]";

function clampIndex(index: number, slideCount: number) {
  return Math.min(Math.max(index, 0), slideCount - 1);
}

/** The slide named in the address (#5), or null when the hash names something else, such as #print. */
function slideIndexFromHash(slideCount: number): number | null {
  const hash = window.location.hash.slice(1);
  if (hash === "") return 0;
  const slideNumber = Number.parseInt(hash, 10);
  return Number.isFinite(slideNumber) ? clampIndex(slideNumber - 1, slideCount) : null;
}

function followHashTo(current: DeckPosition, slideCount: number): DeckPosition {
  const index = slideIndexFromHash(slideCount);
  if (index === null) return current;
  return { ...moveTo(current, index, slideCount), ready: true };
}

function moveTo(current: DeckPosition, requested: number, slideCount: number, step = 0): DeckPosition {
  const index = clampIndex(requested, slideCount);
  if (index === current.index && step === current.step) return current;
  return { ...current, index, step };
}

function advance(current: DeckPosition, stepCounts: number[]): DeckPosition {
  if (current.step < stepCounts[current.index] - 1) return { ...current, step: current.step + 1 };
  return moveTo(current, current.index + 1, stepCounts.length);
}

function retreat(current: DeckPosition, stepCounts: number[]): DeckPosition {
  if (current.step > 0) return { ...current, step: current.step - 1 };
  const previous = clampIndex(current.index - 1, stepCounts.length);
  if (previous === current.index) return current;
  return moveTo(current, previous, stepCounts.length, stepCounts[previous] - 1);
}

function startsOnControl(event: PointerEvent | MouseEvent) {
  return event.target instanceof Element && event.target.closest(INTERACTIVE_SELECTOR) !== null;
}

function hasModifier(event: KeyboardEvent) {
  return event.metaKey || event.ctrlKey || event.altKey;
}

function keyActions(move: (offset: 1 | -1) => void, goTo: (index: number) => void, slideCount: number) {
  const forward = () => move(1);
  const back = () => move(-1);
  return {
    ArrowRight: forward,
    ArrowDown: forward,
    PageDown: forward,
    " ": forward,
    Enter: forward,
    ArrowLeft: back,
    ArrowUp: back,
    PageUp: back,
    Backspace: back,
    Home: () => goTo(0),
    End: () => goTo(slideCount - 1),
  } as Record<string, () => void>;
}

/**
 * Slide and build-step position. Arrows, space, click and swipe move it; the address bar tracks the
 * slide as #5 so one section can be rehearsed on its own.
 */
export function useDeckNavigation(stepCounts: number[], keysEnabled = true) {
  const slideCount = stepCounts.length;
  const [position, setPosition] = useState<DeckPosition>({ index: 0, step: 0, ready: false });
  const pointerStart = useRef<number | null>(null);

  const goTo = useCallback((index: number) => setPosition((current) => moveTo(current, index, slideCount)), [slideCount]);
  const move = useCallback(
    (offset: 1 | -1) => setPosition((current) => (offset === 1 ? advance(current, stepCounts) : retreat(current, stepCounts))),
    [stepCounts],
  );

  useEffect(() => {
    const followHash = () => setPosition((current) => followHashTo(current, slideCount));
    followHash();
    window.addEventListener("hashchange", followHash);
    return () => window.removeEventListener("hashchange", followHash);
  }, [slideCount]);

  useEffect(() => {
    if (!position.ready) return;
    window.history.replaceState(null, "", `#${position.index + 1}`);
  }, [position.ready, position.index]);

  useEffect(() => {
    if (!keysEnabled) return;
    const actions = keyActions(move, goTo, slideCount);
    function handleKeyDown(event: KeyboardEvent) {
      const action = actions[event.key];
      if (!action || hasModifier(event)) return;
      event.preventDefault();
      action();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goTo, move, slideCount, keysEnabled]);

  const handlePointerDown = useCallback((event: PointerEvent) => {
    pointerStart.current = event.button === 0 && !startsOnControl(event) ? event.clientX : null;
  }, []);

  const handlePointerUp = useCallback(
    (event: PointerEvent) => {
      const startX = pointerStart.current;
      pointerStart.current = null;
      if (startX === null) return;
      const travel = event.clientX - startX;
      move(Math.abs(travel) >= SWIPE_DISTANCE_PX && travel > 0 ? -1 : 1);
    },
    [move],
  );

  const handleContextMenu = useCallback(
    (event: MouseEvent) => {
      if (startsOnControl(event)) return;
      event.preventDefault();
      move(-1);
    },
    [move],
  );

  return { ...position, goTo, move, handlePointerDown, handlePointerUp, handleContextMenu };
}
