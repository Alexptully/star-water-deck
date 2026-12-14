"use client";

import { motion } from "motion/react";
import { GLINT_PATH } from "@/lib/shapes";
import { glintSpring, paced, pacedSpring } from "@/lib/motion";
import { useStill } from "./primitives";

/**
 * Where the traveling star sits on the 1920 by 1080 stage: its center and its radius in pixels.
 * delay holds it back (in seconds) so it can arrive with the thing it lands on.
 */
export type GlintSpot = { x: number; y: number; size: number; delay?: number };

const BOX = 300;
const UNIT = 50; // one glint unit in pixels at scale 1 (the path has a radius of 1 inside a 6 unit box)

/** The four-point star from the logo, with a soft gold halo and a white-hot core. */
export function GlintMark({ halo = true, id, tint }: { halo?: boolean; id: string; tint?: string }) {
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
      <path d={GLINT_PATH} fill={tint ?? "var(--color-gold)"} />
      {tint ? null : <path d={GLINT_PATH} transform="scale(0.55)" fill="var(--color-gold-hot)" />}
      {tint ? null : <circle r={0.16} fill="white" />}
    </svg>
  );
}

/** When the star goes out, it shrinks where it last stood (rest) instead of drifting away. */
function target(spot: GlintSpot | null, turn: number, last: GlintSpot) {
  if (!spot) return { x: last.x - BOX / 2, y: last.y - BOX / 2, scale: 0, opacity: 0, rotate: turn * 45 };
  return { x: spot.x - BOX / 2, y: spot.y - BOX / 2, scale: spot.size / UNIT, opacity: 1, rotate: turn * 45 };
}

const CENTER: GlintSpot = { x: 960, y: 540, size: 0 };

/** Softer and softer springs: the copies lag behind the star and read as the film's aqua-to-pink comet tail. */
const TRAIL = [
  { stiffness: 105, damping: 19, opacity: 0.55, tint: "var(--color-aqua)" },
  { stiffness: 74, damping: 18, opacity: 0.4, tint: "var(--color-orbit-bright)" },
  { stiffness: 50, damping: 16, opacity: 0.28, tint: "var(--color-pink)" },
  { stiffness: 34, damping: 15, opacity: 0.16, tint: "var(--color-pink)" },
];

/**
 * The deck's motif: one star that travels from slide to slide and lands on whatever matters next.
 * It lives above the slides, so it never cuts when a slide changes; it flies.
 */
export function Glint({ spot, turn, rest = CENTER }: { spot: GlintSpot | null; turn: number; rest?: GlintSpot }) {
  const still = useStill();
  const goal = target(spot, turn, rest);
  const delay = spot?.delay ?? 0;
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
          transition={{ ...pacedSpring({ type: "spring", stiffness: ghost.stiffness, damping: ghost.damping }), delay: paced(delay) }}
        >
          <GlintMark id={`glint-trail-${index}`} halo={false} tint={ghost.tint} />
        </motion.div>
      ))}
      <motion.div className="absolute top-0 left-0" initial={false} animate={goal} transition={{ ...glintSpring, delay: paced(delay) }}>
        <div className="breathe">
          <GlintMark id="glint-main" />
        </div>
      </motion.div>
    </div>
  );
}
