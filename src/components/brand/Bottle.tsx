"use client";

import { motion, type Transition } from "motion/react";
import { useId } from "react";
import { DrawPath, useStill } from "@/components/deck/primitives";
import { ease } from "@/lib/motion";
import { northStarPath } from "@/lib/shapes";
import { LabelArt } from "./LabelArt";

/**
 * Our glowing bottle, drawn from the prototype: a faceted crystal body vacuum-formed in clear PETG,
 * a printed screw cap, and an eight-point north star lens on the front. The label wraps between the
 * seams with a star-shaped window over the lens, and the back label lights up behind it.
 * Drawn in a 400 by 1000 box.
 */
export const BOTTLE = {
  width: 400,
  height: 1000,
  /** Center of the star lens, for landing the traveling star on it. */
  lens: { x: 200, y: 767 },
  label: { x: 72, y: 664, width: 256, height: 206 },
};

const outline = "M162,160 L96,236 L72,300 L72,880 L100,936 L300,936 L328,880 L328,300 L304,236 L238,160";
const facets = [
  "M176,160 L132,300 L132,880 L150,936",
  "M200,160 L200,936",
  "M224,160 L268,300 L268,880 L250,936",
  "M72,300 L328,300",
  "M72,880 L328,880",
];
const ribs = Array.from({ length: 11 }, (_, index) => `M${160 + index * 8},46 L${160 + index * 8},102`);
const lensStar = northStarPath(BOTTLE.lens.x, BOTTLE.lens.y, 92);
const windowStar = northStarPath(BOTTLE.lens.x, BOTTLE.lens.y, 100);

type BottleProps = {
  /** 0 is clear plastic in the dark; 1 is fully lit. */
  glow?: number;
  /** Draw the lines in, or show them already drawn. */
  draw?: boolean;
  showLabel?: boolean;
  delay?: number;
  className?: string;
};

function Glass({ draw, delay }: { draw: boolean; delay: number }) {
  const line = { fill: "none", stroke: "var(--color-star)", strokeLinejoin: "round" as const };
  const drawn = (d: string, extra: number, width: number, opacity: number) =>
    draw ? (
      <DrawPath key={d} d={d} delay={delay + extra} seconds={1} strokeWidth={width} strokeOpacity={opacity} {...line} />
    ) : (
      <path key={d} d={d} strokeWidth={width} strokeOpacity={opacity} {...line} />
    );
  return (
    <g>
      {drawn(outline, 0, 3.5, 0.9)}
      {facets.map((d, index) => drawn(d, 0.15 + index * 0.05, 1.6, 0.32))}
      <rect x={146} y={112} width={108} height={14} rx={4} fill="var(--color-night-raised)" stroke="var(--color-star)" strokeOpacity={0.7} strokeWidth={2} />
      <rect x={152} y={36} width={96} height={76} rx={12} fill="var(--color-night-raised)" stroke="var(--color-star)" strokeOpacity={0.85} strokeWidth={3} />
      {ribs.map((d) => (
        <path key={d} d={d} stroke="var(--color-star)" strokeOpacity={0.25} strokeWidth={2} />
      ))}
      <path d="M162,126 L162,160 M238,126 L238,160" stroke="var(--color-star)" strokeOpacity={0.8} strokeWidth={3} />
      {/* Specular highlights along the left facets. */}
      <path d="M88,318 L88,860 M104,250 L86,296" stroke="white" strokeOpacity={0.35} strokeWidth={5} strokeLinecap="round" />
      <path d="M146,320 L146,640" stroke="white" strokeOpacity={0.14} strokeWidth={9} strokeLinecap="round" />
    </g>
  );
}

const defaults = { glow: 1, draw: false, showLabel: true, delay: 0 };

function Defs({ id }: { id: string }) {
  return (
    <defs>
      <clipPath id={`${id}-body`}>
        <path d={`${outline} Z`} />
      </clipPath>
      <radialGradient id={`${id}-halo`} cx={BOTTLE.lens.x} cy={BOTTLE.lens.y} r={330} gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="var(--color-gold-hot)" stopOpacity="0.95" />
        <stop offset="18%" stopColor="var(--color-gold)" stopOpacity="0.55" />
        <stop offset="55%" stopColor="var(--color-gold)" stopOpacity="0.12" />
        <stop offset="100%" stopColor="var(--color-gold)" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={`${id}-water`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="var(--color-sky)" stopOpacity="0.1" />
        <stop offset="100%" stopColor="var(--color-orbit)" stopOpacity="0.22" />
      </linearGradient>
      <mask id={`${id}-window`}>
        <rect width={BOTTLE.width} height={BOTTLE.height} fill="white" />
        <path d={windowStar} fill="black" />
      </mask>
    </defs>
  );
}

/** Water, the faint gold wash of light inside, and the label with its star window. */
function Contents({ id, glow, showLabel, lit }: { id: string; glow: number; showLabel: boolean; lit: Transition }) {
  const still = useStill();
  return (
    <g clipPath={`url(#${id}-body)`}>
      <rect x={60} y={250} width={280} height={700} fill={`url(#${id}-water)`} />
      <path d="M72,252 Q136,244 200,252 T328,252" fill="none" stroke="var(--color-sky)" strokeOpacity={0.5} strokeWidth={2} />
      <motion.rect x={0} y={0} width={400} height={1000} fill="var(--color-gold)" initial={still ? false : { opacity: 0 }} animate={{ opacity: glow * 0.08 }} transition={lit} />
      {showLabel ? (
        <g mask={`url(#${id}-window)`}>
          <LabelArt x={BOTTLE.label.x} y={BOTTLE.label.y} width={BOTTLE.label.width} showWindow={false} framed={false} />
        </g>
      ) : null}
    </g>
  );
}

/** The lens star: always outlined, and filled with light as the glow comes up. */
function LensLight({ glow, lit }: { glow: number; lit: Transition }) {
  const still = useStill();
  return (
    <>
      <path d={lensStar} fill="none" stroke="var(--color-star)" strokeOpacity={0.55} strokeWidth={2} />
      <motion.g initial={still ? false : { opacity: 0 }} animate={{ opacity: glow }} transition={lit}>
        <path d={lensStar} fill="var(--color-gold)" opacity={0.9} />
        <path d={northStarPath(BOTTLE.lens.x, BOTTLE.lens.y, 66)} fill="var(--color-gold-hot)" />
        <circle cx={BOTTLE.lens.x} cy={BOTTLE.lens.y} r={30} fill="white" />
        <circle cx={BOTTLE.lens.x} cy={BOTTLE.lens.y} r={150} fill="var(--color-gold)" opacity={0.22} style={{ mixBlendMode: "screen" }} />
      </motion.g>
    </>
  );
}

export function Bottle(props: BottleProps) {
  const { glow, draw, showLabel, delay } = { ...defaults, ...props };
  const id = useId().replace(/:/g, "");
  const still = useStill();
  const lit: Transition = still ? { duration: 0 } : { duration: 0.9, delay: delay + (draw ? 0.45 : 0), ease: ease.drawn };
  return (
    <svg viewBox={`0 0 ${BOTTLE.width} ${BOTTLE.height}`} className={props.className} overflow="visible" role="img" aria-label="The Star Water bottle, glowing">
      <Defs id={id} />
      {/* Light that escapes the bottle and spills onto the stage. */}
      <motion.circle cx={BOTTLE.lens.x} cy={BOTTLE.lens.y} r={330} fill={`url(#${id}-halo)`} initial={still ? false : { opacity: 0 }} animate={{ opacity: glow }} transition={lit} />
      <Contents id={id} glow={glow} showLabel={showLabel} lit={lit} />
      <LensLight glow={glow} lit={lit} />
      <Glass draw={draw} delay={delay} />
    </svg>
  );
}
