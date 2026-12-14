"use client";

import { motion } from "motion/react";
import { DrawPath, useStill } from "@/components/deck/primitives";
import { ease, paced } from "@/lib/motion";
import { LOGO_TRACED, LOGO_VIEW } from "./logoPaths";

/** The top tip of the star, in logo units, for landing the traveling star on it. */
export const LOGO_STAR_TIP = { x: 184, y: 16 };

/** Where a point of the logo lands on the stage, for a logo drawn into a square box. */
export function logoPointOnStage(box: { left: number; top: number; size: number }, point = LOGO_STAR_TIP): { x: number; y: number } {
  const scale = box.size / Math.max(LOGO_VIEW.width, LOGO_VIEW.height);
  const offsetX = (box.size - LOGO_VIEW.width * scale) / 2;
  const offsetY = (box.size - LOGO_VIEW.height * scale) / 2;
  return { x: Math.round(box.left + offsetX + point.x * scale), y: Math.round(box.top + offsetY + point.y * scale) };
}

type LogoProps = {
  /** Night: the W turns to starlight so it reads on the dark stage. Paper: the original navy W. */
  surface?: "night" | "paper";
  delay?: number;
  className?: string;
  title?: string;
};

const palettes = {
  night: { star: "var(--color-gold)", w: "var(--color-star)", s: "var(--color-orbit)" },
  paper: { star: "var(--color-gold)", w: "var(--color-navy)", s: "var(--color-orbit)" },
};

/** One color of the mark: its outline draws in like a pen stroke, then the shape fills. */
function Layer({ d, color, delay }: { d: string; color: string; delay: number }) {
  const still = useStill();
  return (
    <g>
      <DrawPath d={d} delay={delay} seconds={0.75} fill="none" stroke={color} strokeWidth={1.5} />
      <motion.path
        d={d}
        fill={color}
        fillRule="evenodd"
        initial={still ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={still ? { duration: 0 } : { duration: paced(0.45), delay: paced(delay + 0.45), ease: ease.drawn }}
      />
    </g>
  );
}

/**
 * The team's SW monogram from Figma: a four-point star outlined behind a pointed W, with the S
 * orbiting the W. It draws itself in, star first, then the W, then the orbit.
 */
export function Logo({ surface = "night", delay = 0, className, title = "Star Water logo" }: LogoProps) {
  const colors = palettes[surface];
  return (
    <svg viewBox={`0 0 ${LOGO_VIEW.width} ${LOGO_VIEW.height}`} className={className} role="img" aria-label={title}>
      <Layer d={LOGO_TRACED.star} color={colors.star} delay={delay} />
      <Layer d={LOGO_TRACED.w} color={colors.w} delay={delay + 0.15} />
      <Layer d={LOGO_TRACED.s} color={colors.s} delay={delay + 0.3} />
    </svg>
  );
}
