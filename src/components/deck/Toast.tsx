"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

/** A one-second note in the corner of the window (not the slide) that confirms auto-present started or paused. */
export function Toast({ message, version }: { message: string; version: number }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (version === 0) return;
    const show = window.setTimeout(() => setVisible(true), 0);
    const hide = window.setTimeout(() => setVisible(false), 1100);
    return () => {
      window.clearTimeout(show);
      window.clearTimeout(hide);
    };
  }, [version]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.p
          role="status"
          className="pointer-events-none fixed right-5 bottom-5 z-50 rounded-pill bg-night-raised/90 px-4 py-2 text-sm font-semibold text-star-muted"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  );
}
