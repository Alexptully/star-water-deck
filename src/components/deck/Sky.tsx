"use client";

import { motion } from "motion/react";
import { memo, type CSSProperties } from "react";
import { between, round, seeded } from "@/lib/random";
import { ease, paced } from "@/lib/motion";
import { useStill } from "./primitives";

/*
 * The film's deep space behind every slide: violet nebulae, a starfield, the film's colored confetti and
 * short streaks. A camera drifts a little on every slide, and the near layers move more than the far ones,
 * so changing slides feels like the film's camera moving through space instead of a cut.
 */

/** How far the camera can drift from center, in stage pixels. The layers are drawn this much past the edges. */
const DRIFT = { x: 260, y: 70 };
const FIELD = { left: -DRIFT.x, top: -DRIFT.y, width: 1920 + DRIFT.x * 2, height: 1080 + DRIFT.y * 2 };

/** A gentle path the camera follows, one point per slide. It never wraps, so it never jumps. */
export function cameraFor(index: number) {
  return { x: round(DRIFT.x * Math.sin(index * 0.55)), y: round(DRIFT.y * Math.sin(index * 0.9 + 1)) };
}

type Dot = { x: number; y: number; r: number; o: number; twinkle: boolean; period: number; delay: number };

const dots: Dot[] = (() => {
  const random = seeded(2032);
  return Array.from({ length: 320 }, () => {
    const bright = random() > 0.9;
    return {
      x: round(between(random, FIELD.left, FIELD.left + FIELD.width)),
      y: round(between(random, FIELD.top, FIELD.top + FIELD.height)),
      r: round(bright ? between(random, 1.5, 2.4) : between(random, 0.6, 1.4), 2),
      o: round(bright ? between(random, 0.7, 1) : between(random, 0.25, 0.7), 2),
      twinkle: random() > 0.6,
      period: round(between(random, 2.6, 6.5)),
      delay: round(between(random, -6, 0)),
    };
  });
})();

/** The film's confetti: the colors it scatters when the star dies, kept small so they never fight the type. */
const CONFETTI_COLORS = ["var(--color-pink)", "var(--color-aqua)", "var(--color-gold)", "var(--color-sun)", "var(--color-orbit-bright)"];

type Speck = { x: number; y: number; r: number; color: string; dash: boolean; angle: number };

const specks: Speck[] = (() => {
  const random = seeded(1928);
  return Array.from({ length: 70 }, (_, index) => ({
    x: round(between(random, FIELD.left, FIELD.left + FIELD.width)),
    y: round(between(random, FIELD.top, FIELD.top + FIELD.height)),
    r: round(between(random, 2, 4.2), 1),
    color: CONFETTI_COLORS[index % CONFETTI_COLORS.length],
    dash: random() > 0.55,
    angle: round(between(random, -30, 30)),
  }));
})();

/** Soft violet, magenta and blue clouds, like the film's nebula glows. Plain radial gradients, no blur filter. */
const nebulae = [
  { x: 300, y: 260, r: 760, color: "var(--color-nebula)", o: 0.75 },
  { x: 1500, y: 820, r: 820, color: "var(--color-nebula)", o: 0.6 },
  { x: 1650, y: 180, r: 560, color: "var(--color-dusk)", o: 0.28 },
  { x: 760, y: 980, r: 620, color: "#2c3cb4", o: 0.45 },
  { x: 2050, y: 520, r: 640, color: "#2c3cb4", o: 0.4 },
  { x: -260, y: 900, r: 600, color: "var(--color-dusk)", o: 0.22 },
];

const Nebulae = memo(function Nebulae() {
  return (
    <svg aria-hidden viewBox={`${FIELD.left} ${FIELD.top} ${FIELD.width} ${FIELD.height}`} className="absolute" style={{ left: FIELD.left, top: FIELD.top, width: FIELD.width, height: FIELD.height }}>
      <defs>
        {nebulae.map((cloud, index) => (
          <radialGradient key={index} id={`nebula-${index}`}>
            <stop offset="0%" stopColor={cloud.color} stopOpacity={cloud.o} />
            <stop offset="45%" stopColor={cloud.color} stopOpacity={round(cloud.o * 0.45, 2)} />
            <stop offset="100%" stopColor={cloud.color} stopOpacity={0} />
          </radialGradient>
        ))}
      </defs>
      {nebulae.map((cloud, index) => (
        <circle key={index} cx={cloud.x} cy={cloud.y} r={cloud.r} fill={`url(#nebula-${index})`} />
      ))}
    </svg>
  );
});

function twinkleStyle(dot: Dot): CSSProperties | undefined {
  if (!dot.twinkle) return undefined;
  return {
    "--twinkle-low": round(dot.o * 0.25, 2),
    "--twinkle-high": dot.o,
    "--twinkle-period": `${dot.period}s`,
    "--twinkle-delay": `${dot.delay}s`,
  } as CSSProperties;
}

function SpeckMark({ speck }: { speck: Speck }) {
  if (!speck.dash) return <circle cx={speck.x} cy={speck.y} r={speck.r} fill={speck.color} />;
  return (
    <path
      d={`M${speck.x - speck.r * 2.6},${speck.y} L${speck.x + speck.r * 2.6},${speck.y}`}
      transform={`rotate(${speck.angle} ${speck.x} ${speck.y})`}
      stroke={speck.color}
      strokeWidth={speck.r * 0.9}
      strokeLinecap="round"
      opacity={0.8}
    />
  );
}

const Field = memo(function Field() {
  return (
    <svg aria-hidden viewBox={`${FIELD.left} ${FIELD.top} ${FIELD.width} ${FIELD.height}`} className="absolute" style={{ left: FIELD.left, top: FIELD.top, width: FIELD.width, height: FIELD.height }}>
      {dots.map((dot, index) => (
        <circle key={index} cx={dot.x} cy={dot.y} r={dot.r} fill="var(--color-star)" opacity={dot.o} className={dot.twinkle ? "twinkle" : undefined} style={twinkleStyle(dot)} />
      ))}
      {specks.map((speck, index) => (
        <SpeckMark key={index} speck={speck} />
      ))}
    </svg>
  );
});

/** The night sky behind every slide. Each slide sets how bright it is and where the camera sits; it never cuts. */
export function Sky({ level, index = 0 }: { level: number; index?: number }) {
  const still = useStill();
  const camera = cameraFor(index);
  const pan = still ? { duration: 0 } : { duration: paced(1.4), ease: ease.drawn };
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <motion.div className="absolute inset-0" initial={false} animate={{ x: -camera.x * 0.45, y: -camera.y * 0.45 }} transition={pan}>
        <Nebulae />
      </motion.div>
      <motion.div className="absolute inset-0" initial={false} animate={{ opacity: level, x: -camera.x, y: -camera.y }} transition={still ? { duration: 0 } : { opacity: { duration: paced(1.2), ease: ease.sweep }, x: pan, y: pan }}>
        <Field />
      </motion.div>
    </div>
  );
}
