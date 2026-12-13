"use client";

import { useEffect, useState } from "react";
import { printHref } from "@/lib/asset";

export function toggleFullscreen() {
  if (document.fullscreenElement) {
    void document.exitFullscreen();
    return;
  }
  void document.documentElement.requestFullscreen({ navigationUI: "hide" }).catch(() => undefined);
}

export function openPrint() {
  if (printHref.startsWith("#")) window.location.hash = "print";
  else window.open(printHref, "_blank");
}

/** Presenter keys: N notes, F full screen, P print, A auto-present. Escape closes the notes. */
export function usePresenterKeys(toggleAutoplay: () => void) {
  const [notesOpen, setNotesOpen] = useState(false);

  useEffect(() => {
    const actions: Record<string, () => void> = {
      n: () => setNotesOpen((open) => !open),
      f: toggleFullscreen,
      p: openPrint,
      a: toggleAutoplay,
      Escape: () => setNotesOpen(false),
    };

    function handleKeyDown(event: KeyboardEvent) {
      const action = actions[event.key] ?? actions[event.key.toLowerCase()];
      if (!action || event.metaKey || event.ctrlKey || event.altKey || event.repeat) return;
      event.preventDefault();
      action();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggleAutoplay]);

  return { notesOpen, toggleNotes: () => setNotesOpen((open) => !open) };
}

const CURSOR_IDLE_MS = 1600;

/** Hides the cursor after a moment of stillness so it never sits on a slide. */
export function useIdleCursor() {
  const [isIdle, setIsIdle] = useState(false);

  useEffect(() => {
    let timer = window.setTimeout(() => setIsIdle(true), CURSOR_IDLE_MS);
    function wake() {
      setIsIdle(false);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setIsIdle(true), CURSOR_IDLE_MS);
    }
    window.addEventListener("pointermove", wake);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("pointermove", wake);
    };
  }, []);

  return isIdle;
}

/** Scale that fits the 1920 by 1080 stage inside the window. Null until measured. */
export function useStageScale() {
  const [scale, setScale] = useState<number | null>(null);

  useEffect(() => {
    const measure = () => setScale(Math.min(window.innerWidth / 1920, window.innerHeight / 1080));
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  return scale;
}
