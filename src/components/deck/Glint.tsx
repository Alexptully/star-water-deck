"use client";

import { motion } from "motion/react";
import { GLINT_PATH } from "@/lib/shapes";
import { glintSpring } from "@/lib/motion";
import { useStill } from "./primitives";

/** Where the traveling star sits on the 1920 by 1080 stage: its center and its radius in pixels. */
export type GlintSpot = { x: number; y: number; size: number };

const BOX = 300;
const UNIT = 50; // one glint unit in pixels at scale 1 (the path has a radius of 1 inside a 6 unit box)

/** The four-point star from the logo, with a soft gold halo and a white-hot core. */
export function GlintMark({ halo = true, id }: { halo?: boolean; id: string }) {
  return (
    <svg viewBox="-3 -3 6 6" width={BOX} height={BOX} aria-hidden className="overflow-visible">
      <defs>
        <radialGradient id={`${id}-halo`}>
          <stop offset="0%" stopColor="var(--color-gold-hot)" stopOpacity="0.85" />
          <stop offset="22%" stopColor="var(--color-gold)" stopOpacity="0.42" />
          <stop offset="60%" stopColor="var(--color-gold)" stopOpacity="0.08" />
          <stop offset="100%" stopColor="var(--color-gold)" stopOpacity="0" />
        </radialGradient>
      </defs>
      {halo ? <circle r={3} fill={`url(#${id}-halo)`} /> : null}
      <path d={GLINT_PATH} fill="var(--color-gold)" />
      <path d={GLINT_PATH} transform="scale(0.55)" fill="var(--color-gold-hot)" />
      <circle r={0.16} fill="white" />
    </svg>
  );
}

/** When the star goes out, it shrinks where it last stood (rest) instead of drifting away. */
function target(spot: GlintSpot | null, turn: number, last: GlintSpot) {
  if (!spot) return { x: last.x - BOX / 2, y: last.y - BOX / 2, scale: 0, opacity: 0, rotate: turn * 45 };
  return { x: spot.x - BOX / 2, y: spot.y - BOX / 2, scale: spot.size / UNIT, opacity: 1, rotate: turn * 45 };
}

const CENTER: GlintSpot = { x: 960, y: 540, size: 0 };

/** Softer and softer springs: the copies lag behind the star and read as a comet tail while it travels. */
const TRAIL = [
  { stiffness: 95, damping: 19, opacity: 0.26 },
  { stiffness: 62, damping: 17, opacity: 0.16 },
  { stiffness: 40, damping: 15, opacity: 0.09 },
];

/**
 * The deck's motif: one star that travels from slide to slide and lands on whatever matters next.
 * It lives above the slides, so it never cuts when a slide changes; it flies.
 */
export function Glint({ spot, turn, rest = CENTER }: { spot: GlintSpot | null; turn: number; rest?: GlintSpot }) {
  const still = useStill();
  const goal = target(spot, turn, rest);
  if (still) {
    return spot ? (
      <div aria-hidden className="pointer-events-none absolute top-0 left-0" style={{ transform: `translate(${goal.x}px, ${goal.y}px) scale(${goal.scale})` }}>
        <GlintMark id="glint-still" />
      </div>
    ) : null;
  }
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-30">
      {TRAIL.map((ghost, index) => (
        <motion.div
          key={index}
          className="absolute top-0 left-0"
          initial={false}
          animate={{ ...goal, opacity: goal.opacity * ghost.opacity }}
          transition={{ type: "spring", stiffness: ghost.stiffness, damping: ghost.damping }}
        >
          <GlintMark id={`glint-trail-${index}`} halo={false} />
        </motion.div>
      ))}
      <motion.div className="absolute top-0 left-0" initial={false} animate={goal} transition={glintSpring}>
        <div className="breathe">
          <GlintMark id="glint-main" />
        </div>
      </motion.div>
    </div>
  );
}
