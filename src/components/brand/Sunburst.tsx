"use client";

import { motion } from "motion/react";
import { useId } from "react";
import { useStill } from "@/components/deck/primitives";
import { ease, paced } from "@/lib/motion";
import { round, seeded, between } from "@/lib/random";

/**
 * The film's finale: rays of light fanning out behind the glowing bottle. Thin wedges of gold and white
 * of uneven length, under a soft halo, turning very slowly so a held slide still feels lit.
 */
const RAYS = (() => {
  const random = seeded(88);
  return Array.from({ length: 30 }, (_, index) => ({
    angle: round(index * 12 + between(random, -3, 3)),
    length: round(between(random, 0.55, 1), 2),
    width: round(between(random, 1.2, 3.2), 1),
    white: index % 3 === 0,
  }));
})();

function rayPath(angle: number, length: number, width: number): string {
  const radians = (angle * Math.PI) / 180;
  const side = (width * Math.PI) / 180;
  const tip = length * 100;
  const point = (r: number, a: number) => `${round(r * Math.cos(a), 2)},${round(r * Math.sin(a), 2)}`;
  return `M0,0 L${point(tip, radians - side)} L${point(tip, radians + side)} Z`;
}

export function Sunburst({ x, y, radius, delay = 0 }: { x: number; y: number; radius: number; delay?: number }) {
  const still = useStill();
  const id = useId().replace(/:/g, "");
  return (
    <div aria-hidden className="pointer-events-none absolute" style={{ left: x - radius, top: y - radius, width: radius * 2, height: radius * 2 }}>
      <motion.svg
        viewBox="-100 -100 200 200"
        className="h-full w-full overflow-visible"
        initial={still ? false : { opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={still ? { duration: 0 } : { duration: paced(1.2), delay: paced(delay), ease: ease.drawn }}
      >
        <defs>
          <radialGradient id={`${id}-fade`}>
            <stop offset="0%" stopColor="white" stopOpacity={1} />
            <stop offset="55%" stopColor="white" stopOpacity={0.5} />
            <stop offset="100%" stopColor="white" stopOpacity={0} />
          </radialGradient>
          <mask id={`${id}-mask`}>
            <circle r={100} fill={`url(#${id}-fade)`} />
          </mask>
          <radialGradient id={`${id}-halo`}>
            <stop offset="0%" stopColor="var(--color-gold-hot)" stopOpacity={0.7} />
            <stop offset="30%" stopColor="var(--color-gold)" stopOpacity={0.32} />
            <stop offset="70%" stopColor="var(--color-pink)" stopOpacity={0.08} />
            <stop offset="100%" stopColor="var(--color-pink)" stopOpacity={0} />
          </radialGradient>
        </defs>
        <circle r={100} fill={`url(#${id}-halo)`} />
        <g mask={`url(#${id}-mask)`} className={still ? undefined : "spin-slow"}>
          {RAYS.map((ray) => (
            <path key={ray.angle} d={rayPath(ray.angle, ray.length, ray.width)} fill={ray.white ? "white" : "var(--color-gold)"} opacity={ray.white ? 0.55 : 0.7} />
          ))}
        </g>
      </motion.svg>
    </div>
  );
}
