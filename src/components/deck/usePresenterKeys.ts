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

/** While the script editor is open, only S and Escape reach the deck, and only from outside a text field. */
const KEYS_WITH_SCRIPT_OPEN = ["s", "Escape"];

function isTyping(event: KeyboardEvent): boolean {
  return event.target instanceof HTMLElement && event.target.closest("input, textarea, select, [contenteditable]") !== null;
}

function ignored(event: KeyboardEvent, name: string, scriptOpen: boolean): boolean {
  if (event.metaKey || event.ctrlKey || event.altKey || event.repeat || isTyping(event)) return true;
  return scriptOpen && !KEYS_WITH_SCRIPT_OPEN.includes(name);
}

type ScriptToggle = { scriptOpen: boolean; setScriptOpen: (update: (open: boolean) => boolean) => void };

/** Presenter keys: N notes, F full screen, P print, A auto-present, S script editor. Escape closes. */
export function usePresenterKeys(toggleAutoplay: () => void, { scriptOpen, setScriptOpen }: ScriptToggle) {
  const [notesOpen, setNotesOpen] = useState(false);

  useEffect(() => {
    const actions: Record<string, () => void> = {
      n: () => setNotesOpen((open) => !open),
      f: toggleFullscreen,
      p: openPrint,
      a: toggleAutoplay,
      s: () => setScriptOpen((open) => !open),
      Escape: () => (scriptOpen ? setScriptOpen(() => false) : setNotesOpen(false)),
    };
    const key = (event: KeyboardEvent) => (actions[event.key] ? event.key : event.key.toLowerCase());

    function handleKeyDown(event: KeyboardEvent) {
      const name = key(event);
      const action = actions[name];
      if (!action || ignored(event, name, scriptOpen)) return;
      event.preventDefault();
      action();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggleAutoplay, scriptOpen, setScriptOpen]);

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
