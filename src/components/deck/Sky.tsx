"use client";

import { motion } from "motion/react";
import { memo, type CSSProperties } from "react";
import { between, round, seeded } from "@/lib/random";
import { ease } from "@/lib/motion";
import { useStill } from "./primitives";

type Dot = { x: number; y: number; r: number; o: number; twinkle: boolean; period: number; delay: number };

const dots: Dot[] = (() => {
  const random = seeded(2032);
  return Array.from({ length: 260 }, () => {
    const bright = random() > 0.9;
    return {
      x: round(between(random, 0, 1920)),
      y: round(between(random, 0, 1080)),
      r: round(bright ? between(random, 1.4, 2.2) : between(random, 0.5, 1.3), 2),
      o: round(bright ? between(random, 0.6, 0.95) : between(random, 0.18, 0.6), 2),
      twinkle: random() > 0.62,
      period: round(between(random, 2.6, 6.5)),
      delay: round(between(random, -6, 0)),
    };
  });
})();

const Field = memo(function Field() {
  return (
    <svg aria-hidden viewBox="0 0 1920 1080" className="absolute inset-0 h-full w-full">
      {dots.map((dot, index) => (
        <circle
          key={index}
          cx={dot.x}
          cy={dot.y}
          r={dot.r}
          fill="var(--color-star)"
          opacity={dot.o}
          className={dot.twinkle ? "twinkle" : undefined}
          style={
            dot.twinkle
              ? ({
                  "--twinkle-low": round(dot.o * 0.25, 2),
                  "--twinkle-high": dot.o,
                  "--twinkle-period": `${dot.period}s`,
                  "--twinkle-delay": `${dot.delay}s`,
                } as CSSProperties)
              : undefined
          }
        />
      ))}
    </svg>
  );
});

/** The night sky behind every slide. Each slide sets how bright it is; it never cuts, it only fades. */
export function Sky({ level }: { level: number }) {
  const still = useStill();
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none absolute inset-0"
      initial={false}
      animate={{ opacity: level }}
      transition={still ? { duration: 0 } : { duration: 1.2, ease: ease.sweep }}
    >
      <Field />
    </motion.div>
  );
}
