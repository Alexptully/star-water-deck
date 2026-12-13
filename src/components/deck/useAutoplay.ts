"use client";

import { useEffect, useRef } from "react";

type AutoplayOptions = {
  running: boolean;
  /** Changes whenever the deck moves, so the timer restarts on every step, manual or automatic. */
  positionKey: string;
  /** How long to hold the current step. */
  holdMs: number;
  /** True on the last step of the pitch: auto-present stops there instead of running into the appendix. */
  atEnd: boolean;
  onAdvance: () => void;
  onFinish: () => void;
};

/** Auto-present: holds each build step for its beat, then moves on, until the pitch ends. */
export function useAutoplay({ running, positionKey, holdMs, atEnd, onAdvance, onFinish }: AutoplayOptions) {
  const callbacks = useRef({ onAdvance, onFinish });

  useEffect(() => {
    callbacks.current = { onAdvance, onFinish };
  }, [onAdvance, onFinish]);

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => (atEnd ? callbacks.current.onFinish() : callbacks.current.onAdvance()), holdMs);
    return () => window.clearTimeout(timer);
  }, [running, positionKey, holdMs, atEnd]);
}
