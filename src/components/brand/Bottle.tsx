"use client";

import { motion, type Transition } from "motion/react";
import type { CSSProperties } from "react";
import { useStill } from "@/components/deck/primitives";
import { config } from "@/content/config";
import { asset } from "@/lib/asset";
import { duration, ease, paced } from "@/lib/motion";
import { LENS_CENTER, VIEW } from "./bottleGeometry";

/**
 * Our glowing bottle, rendered in Blender from the team's real model (models/star-bottle.stl): a 64 mm
 * round shell with faceted crystal zones above and below the label band, a rounded shoulder, a petal
 * base and a printed cap. Two renders share one camera: the bottle in the dark, and the bottle with its
 * raised eight-point north star lit. The lit one fades in over the dark one as the glow comes up.
 */
export const BOTTLE = {
  width: VIEW.width,
  height: VIEW.height,
  /** Center of the star lens, for landing the traveling star on it. */
  lens: LENS_CENTER,
};

type BottleProps = {
  /** 0 is clear plastic in the dark; 1 is fully lit. */
  glow?: number;
  /** Start in the dark and switch the star on, or show the bottle already lit. */
  lightUp?: boolean;
  delay?: number;
  className?: string;
};

const LENS_AT: CSSProperties = { left: `${(LENS_CENTER.x / VIEW.width) * 100}%`, top: `${(LENS_CENTER.y / VIEW.height) * 100}%` };
const gold = (percent: number) => `color-mix(in srgb, var(--color-gold) ${percent}%, transparent)`;
const HALO = `radial-gradient(closest-side, color-mix(in srgb, var(--color-gold-hot) 80%, transparent) 0%, ${gold(45)} 14%, ${gold(10)} 50%, ${gold(0)} 100%)`;
const BLOOM = `radial-gradient(closest-side, color-mix(in srgb, var(--color-gold-hot) 55%, transparent) 0%, ${gold(22)} 35%, ${gold(0)} 100%)`;
const TWINKLE = { "--twinkle-low": 0.55, "--twinkle-high": 1, "--twinkle-period": "2.4s" } as CSSProperties;

/** A round wash of gold light centered on the star. Its width is a share of the bottle's width. */
function Light({ width, background, className = "", style }: { width: string; background: string; className?: string; style?: CSSProperties }) {
  return <div aria-hidden className={`absolute aspect-square -translate-x-1/2 -translate-y-1/2 rounded-pill ${className}`} style={{ ...LENS_AT, ...style, width, background }} />;
}

/** How the bottle arrives and how its light comes up: at once in still mode, the light last when it switches on. */
function timings(still: boolean, lightUp: boolean, delay: number): { dark: false | { opacity: number }; enter: Transition; lit: Transition } {
  if (still) return { dark: false, enter: { duration: 0 }, lit: { duration: 0 } };
  return {
    dark: lightUp ? { opacity: 0 } : false,
    enter: { duration: paced(duration.enter), delay: paced(delay), ease: ease.drawn },
    lit: { duration: paced(0.9), delay: paced(delay + (lightUp ? 0.45 : 0)), ease: ease.drawn },
  };
}

export function Bottle({ glow = 1, lightUp = false, delay = 0, className = "" }: BottleProps) {
  const { dark, enter, lit } = timings(useStill(), lightUp, delay);
  return (
    <div role="img" aria-label="The Star Water bottle, glowing" className={`relative ${className}`} style={{ aspectRatio: `${VIEW.width} / ${VIEW.height}` }}>
      {/* Light that escapes the bottle and spills onto the stage. */}
      <motion.div className="absolute inset-0" initial={dark} animate={{ opacity: glow }} transition={lit}>
        <Light width="180%" background={HALO} />
      </motion.div>
      <motion.img src={asset(config.art.bottle.unlit)} alt="" className="absolute inset-0 h-full w-full" initial={dark} animate={{ opacity: 1 }} transition={enter} />
      <motion.div className="absolute inset-0" initial={dark} animate={{ opacity: glow }} transition={lit}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset(config.art.bottle.lit)} alt="" className="absolute inset-0 h-full w-full" />
        <Light width="95%" background={BLOOM} className="twinkle mix-blend-screen" style={TWINKLE} />
      </motion.div>
    </div>
  );
}
