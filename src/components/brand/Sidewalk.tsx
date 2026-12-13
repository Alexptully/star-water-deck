"use client";

import { motion } from "motion/react";
import { useId } from "react";
import { useStill } from "@/components/deck/primitives";
import { sidewalk } from "@/content/content";
import { ease } from "@/lib/motion";
import { starPath } from "@/lib/shapes";

/**
 * Reverse graffiti, seen from above: grimy concrete slabs, and a star washed clean with Star Water.
 * The grime is the ad's background; the washing is the ad. Drawn in a 1400 by 760 box.
 */
const W = 1400;
const H = 760;
const STAR = starPath(700, 395, 330, { inner: 0.46 });
const passes = [150, 250, 350, 450, 550, 650];

export const SIDEWALK = { width: W, height: H, star: { x: 700, y: 395 } };

export function Sidewalk({ className, delay = 0 }: { className?: string; delay?: number }) {
  const id = useId().replace(/:/g, "");
  const still = useStill();
  const wash = (index: number) =>
    still ? { duration: 0 } : { duration: 0.38, delay: delay + 0.2 + index * 0.24, ease: ease.sweep };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={className} role="img" aria-label="A star washed clean into a dirty sidewalk">
      <defs>
        <filter id={`${id}-grime`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035 0.05" numOctaves={4} seed={7} result="noise" />
          <feColorMatrix
            in="noise"
            type="matrix"
            values="0 0 0 0 0.1  0 0 0 0 0.09  0 0 0 0 0.08  0 0 0 -1.1 0.95"
          />
        </filter>
        <filter id={`${id}-speckle`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={3} />
          <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.6 1.05" />
        </filter>
        <clipPath id={`${id}-star`}>
          <path d={STAR} />
        </clipPath>
        <mask id={`${id}-dirt`}>
          <rect width={W} height={H} fill="white" />
          <g clipPath={`url(#${id}-star)`}>
            {passes.map((y, index) => (
              <motion.path
                key={y}
                d={`M300,${y} L1100,${y + 40}`}
                stroke="black"
                strokeWidth={118}
                strokeLinecap="round"
                initial={still ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={wash(index)}
              />
            ))}
          </g>
        </mask>
      </defs>

      {/* Clean concrete, the color of the sidewalk under the dirt. */}
      <rect width={W} height={H} fill="var(--color-concrete)" />
      <rect width={W} height={H} filter={`url(#${id}-speckle)`} opacity={0.25} />

      {/* Years of grime, everywhere except where we washed. */}
      <g mask={`url(#${id}-dirt)`}>
        <rect width={W} height={H} fill="var(--color-grime)" opacity={0.9} />
        <rect width={W} height={H} filter={`url(#${id}-grime)`} />
      </g>

      {/* Slab joints run over both. */}
      {[0, 350, 700, 1050, 1400].map((x) => (
        <path key={x} d={`M${x},0 L${x},${H}`} stroke="var(--color-grime)" strokeWidth={6} opacity={0.8} />
      ))}
      <path d={`M0,${H / 2 + 4} L${W},${H / 2 + 4}`} stroke="var(--color-grime)" strokeWidth={6} opacity={0.6} />

      <motion.g
        initial={still ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={still ? { duration: 0 } : { duration: 0.4, delay: delay + 1.7 }}
        style={{ fontFamily: "var(--font-sans)" }}
      >
        <text x={700} y={430} textAnchor="middle" fontSize={56} fontWeight={720} fill="var(--color-grime)">
          {sidewalk.starText.name}
        </text>
        <text x={700} y={478} textAnchor="middle" fontSize={26} fontWeight={520} fill="var(--color-grime)">
          {sidewalk.starText.small}
        </text>
      </motion.g>
    </svg>
  );
}
