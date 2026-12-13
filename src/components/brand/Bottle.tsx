"use client";

import { motion, type Transition } from "motion/react";
import { useId, type CSSProperties } from "react";
import { DrawPath, useStill } from "@/components/deck/primitives";
import { ease } from "@/lib/motion";
import {
  CAP,
  LABEL_BOX,
  LENS_CENTER,
  LENS_RADIUS,
  MM,
  OUTLINE,
  VIEW,
  facetLattice,
  facetShine,
  northStar,
  rayRidges,
  xAt,
  yAt,
} from "./bottleGeometry";
import { LabelArt } from "./LabelArt";

/**
 * Our glowing bottle, drawn from the physical prototype (star_bottle_v3): a 64 mm round PETG shell,
 * faceted crystal zones above and below the label band, a rounded shoulder, a petal base and a printed
 * cap. The raised eight-point north star sits in the label's star window. Its center dome fills with
 * water and focuses light to a point on the back label, and its sharp rays flash as the bottle moves.
 */
export const BOTTLE = {
  width: VIEW.width,
  height: VIEW.height,
  /** Center of the star lens, for landing the traveling star on it. */
  lens: LENS_CENTER,
  label: LABEL_BOX,
};

const STAR = northStar();
const WINDOW = northStar(1.5);
const ribs = Array.from({ length: 12 }, (_, index) => {
  const x = CAP.x + 10 + index * ((CAP.width - 20) / 11);
  return `M${x},${CAP.y + 8} L${x},${CAP.y + CAP.height - 8}`;
});
const facetZones = [MM.lowerFacets, MM.upperFacets];

type BottleProps = {
  /** 0 is clear plastic in the dark; 1 is fully lit. */
  glow?: number;
  /** Draw the lines in, or show them already drawn. */
  draw?: boolean;
  showLabel?: boolean;
  delay?: number;
  className?: string;
};

const defaults = { glow: 1, draw: false, showLabel: true, delay: 0 };

function Defs({ id }: { id: string }) {
  return (
    <defs>
      <clipPath id={`${id}-body`}>
        <path d={`${OUTLINE} Z`} />
      </clipPath>
      <radialGradient id={`${id}-halo`} cx={LENS_CENTER.x} cy={LENS_CENTER.y} r={360} gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="var(--color-gold-hot)" stopOpacity="0.9" />
        <stop offset="14%" stopColor="var(--color-gold)" stopOpacity="0.5" />
        <stop offset="50%" stopColor="var(--color-gold)" stopOpacity="0.1" />
        <stop offset="100%" stopColor="var(--color-gold)" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={`${id}-water`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="var(--color-sky)" stopOpacity="0.08" />
        <stop offset="100%" stopColor="var(--color-orbit)" stopOpacity="0.22" />
      </linearGradient>
      <radialGradient id={`${id}-bloom`}>
        <stop offset="0%" stopColor="var(--color-gold-hot)" stopOpacity="0.7" />
        <stop offset="35%" stopColor="var(--color-gold)" stopOpacity="0.3" />
        <stop offset="100%" stopColor="var(--color-gold)" stopOpacity="0" />
      </radialGradient>
      <mask id={`${id}-window`}>
        <rect width={VIEW.width} height={VIEW.height} fill="white" />
        <path d={WINDOW} fill="black" />
      </mask>
    </defs>
  );
}

/** Water, the gold wash of light inside, the crystal facets and the label with its star window. */
function Contents({ id, glow, showLabel, lit }: { id: string; glow: number; showLabel: boolean; lit: Transition }) {
  const still = useStill();
  const waterline = yAt(MM.dome[0] + 6);
  return (
    <g clipPath={`url(#${id}-body)`}>
      <rect x={0} y={waterline} width={VIEW.width} height={VIEW.height} fill={`url(#${id}-water)`} />
      <path d={`M${xAt(-MM.bodyRadius)},${waterline} Q${xAt(-16)},${waterline - 6} ${xAt(0)},${waterline} T${xAt(MM.bodyRadius)},${waterline}`} fill="none" stroke="var(--color-sky)" strokeOpacity={0.5} strokeWidth={2} />
      {facetZones
        .flatMap((zone) => facetShine(zone))
        .map((d, index) => (
          <path key={d} d={d} fill="white" opacity={index % 3 === 0 ? 0.13 : 0.05} />
        ))}
      <motion.rect x={0} y={0} width={VIEW.width} height={VIEW.height} fill="var(--color-gold)" initial={still ? false : { opacity: 0 }} animate={{ opacity: glow * 0.07 }} transition={lit} />
      {showLabel ? (
        <g mask={`url(#${id}-window)`}>
          <LabelArt x={LABEL_BOX.x} y={LABEL_BOX.y} width={LABEL_BOX.width} height={LABEL_BOX.height} fit="slice" showWindow={false} framed={false} />
        </g>
      ) : null}
    </g>
  );
}

/** The north star: always outlined; its center lens and rays fill with light as the glow comes up. */
function NorthStar({ id, glow, lit }: { id: string; glow: number; lit: Transition }) {
  const still = useStill();
  return (
    <>
      <path d={STAR} fill="var(--color-night)" fillOpacity={0.35} stroke="var(--color-star)" strokeOpacity={0.6} strokeWidth={2} strokeLinejoin="round" />
      <motion.g initial={still ? false : { opacity: 0 }} animate={{ opacity: glow }} transition={lit}>
        <path d={STAR} fill="var(--color-gold)" opacity={0.55} />
        {rayRidges.map((d, index) => (
          <path
            key={d}
            d={d}
            stroke="var(--color-gold-hot)"
            strokeWidth={3}
            strokeLinecap="round"
            className="twinkle"
            style={{ "--twinkle-low": 0.25, "--twinkle-high": 1, "--twinkle-period": "2.4s", "--twinkle-delay": `${-index * 0.3}s` } as CSSProperties}
          />
        ))}
        <circle cx={LENS_CENTER.x} cy={LENS_CENTER.y} r={LENS_RADIUS} fill="var(--color-gold-hot)" />
        <circle cx={LENS_CENTER.x} cy={LENS_CENTER.y} r={LENS_RADIUS * 0.45} fill="white" />
        <circle cx={LENS_CENTER.x} cy={LENS_CENTER.y} r={190} fill={`url(#${id}-bloom)`} style={{ mixBlendMode: "screen" }} />
      </motion.g>
    </>
  );
}

function Shell({ draw, delay }: { draw: boolean; delay: number }) {
  const line = { fill: "none", stroke: "var(--color-star)", strokeLinejoin: "round" as const };
  const lattice = facetZones.flatMap((zone) => facetLattice(zone));
  const band = `M${xAt(-MM.bodyRadius)},${yAt(MM.label[0])} L${xAt(MM.bodyRadius)},${yAt(MM.label[0])} M${xAt(-MM.bodyRadius)},${yAt(MM.label[1])} L${xAt(MM.bodyRadius)},${yAt(MM.label[1])}`;
  const drawn = (d: string, extra: number, width: number, opacity: number) =>
    draw ? (
      <DrawPath key={d} d={d} delay={delay + extra} seconds={0.9} strokeWidth={width} strokeOpacity={opacity} {...line} />
    ) : (
      <path key={d} d={d} strokeWidth={width} strokeOpacity={opacity} {...line} />
    );
  return (
    <g>
      {drawn(OUTLINE, 0, 3.5, 0.9)}
      {lattice.map((d, index) => drawn(d, 0.1 + index * 0.02, 1.4, 0.3))}
      {drawn(band, 0.1, 1.6, 0.45)}
      <rect {...CAP.ring} rx={4} fill="var(--color-night-raised)" stroke="var(--color-star)" strokeOpacity={0.7} strokeWidth={2} />
      <rect x={CAP.x} y={CAP.y} width={CAP.width} height={CAP.height} rx={12} fill="var(--color-night-raised)" stroke="var(--color-star)" strokeOpacity={0.85} strokeWidth={3} />
      {ribs.map((d) => (
        <path key={d} d={d} stroke="var(--color-star)" strokeOpacity={0.25} strokeWidth={2} />
      ))}
      {/* Specular highlights down the left of the round body. */}
      <path d={`M${xAt(-27)},${yAt(150)} L${xAt(-27)},${yAt(20)}`} stroke="white" strokeOpacity={0.3} strokeWidth={6} strokeLinecap="round" />
      <path d={`M${xAt(-19)},${yAt(150)} L${xAt(-19)},${yAt(60)}`} stroke="white" strokeOpacity={0.1} strokeWidth={10} strokeLinecap="round" />
    </g>
  );
}

export function Bottle(props: BottleProps) {
  const { glow, draw, showLabel, delay } = { ...defaults, ...props };
  const id = useId().replace(/:/g, "");
  const still = useStill();
  const lit: Transition = still ? { duration: 0 } : { duration: 0.9, delay: delay + (draw ? 0.45 : 0), ease: ease.drawn };
  return (
    <svg viewBox={`0 0 ${VIEW.width} ${VIEW.height}`} className={props.className} overflow="visible" role="img" aria-label="The Star Water bottle, glowing">
      <Defs id={id} />
      {/* Light that escapes the bottle and spills onto the stage. */}
      <motion.circle cx={LENS_CENTER.x} cy={LENS_CENTER.y} r={360} fill={`url(#${id}-halo)`} initial={still ? false : { opacity: 0 }} animate={{ opacity: glow }} transition={lit} />
      <Contents id={id} glow={glow} showLabel={showLabel} lit={lit} />
      <NorthStar id={id} glow={glow} lit={lit} />
      <Shell draw={draw} delay={delay} />
    </svg>
  );
}
