"use client";

import { DrawPath, Pop } from "@/components/deck/primitives";
import { sparklePath } from "@/lib/shapes";

/**
 * A persona drawn as a constellation: points of light joined by fine lines into a head and shoulders.
 * No photos and no faces, in keeping with "everyone is a star". Drawn in a 400 by 480 box.
 */
type Figure = { points: Array<[number, number]>; lines: Array<[number, number]>; heart: number };

const figures: Record<"long" | "bob", Figure> = {
  // Long hair falling past the shoulders.
  long: {
    points: [
      [200, 52], [146, 78], [124, 140], [120, 222], [112, 306], [254, 78], [276, 140], [280, 222], [288, 306],
      [200, 246], [178, 282], [222, 282], [86, 352], [314, 352], [58, 458], [342, 458], [200, 392],
    ],
    lines: [
      [0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [5, 6], [6, 7], [7, 8], [3, 9], [7, 9], [9, 10], [9, 11],
      [10, 12], [11, 13], [4, 12], [8, 13], [12, 14], [13, 15], [12, 16], [13, 16],
    ],
    heart: 16,
  },
  // A short bob that ends at the jaw.
  bob: {
    points: [
      [200, 56], [142, 88], [128, 158], [138, 214], [258, 88], [272, 158], [262, 214], [200, 244], [182, 272],
      [218, 272], [94, 346], [306, 346], [68, 458], [332, 458], [200, 388],
    ],
    lines: [
      [0, 1], [1, 2], [2, 3], [0, 4], [4, 5], [5, 6], [3, 7], [6, 7], [7, 8], [7, 9], [8, 10], [9, 11],
      [10, 12], [11, 13], [10, 14], [11, 14],
    ],
    heart: 14,
  },
};

export const CONSTELLATION_BOX = { width: 400, height: 480 };

/** The point the traveling star lands on, in figure units. */
export function heartOf(variant: "long" | "bob"): { x: number; y: number } {
  const figure = figures[variant];
  const [x, y] = figure.points[figure.heart];
  return { x, y };
}

export function Constellation({ variant, className, delay = 0 }: { variant: "long" | "bob"; className?: string; delay?: number }) {
  const figure = figures[variant];
  return (
    <svg viewBox={`0 0 ${CONSTELLATION_BOX.width} ${CONSTELLATION_BOX.height}`} className={className} aria-hidden>
      {figure.lines.map(([from, to], index) => {
        const [x1, y1] = figure.points[from];
        const [x2, y2] = figure.points[to];
        return (
          <DrawPath
            key={`${from}-${to}`}
            d={`M${x1},${y1} L${x2},${y2}`}
            delay={delay + 0.15 + index * 0.025}
            seconds={0.5}
            stroke="var(--color-orbit-bright)"
            strokeOpacity={0.55}
            strokeWidth={1.6}
          />
        );
      })}
      {figure.points.map(([x, y], index) =>
        index === figure.heart ? null : (
          <Pop key={`${x}-${y}`} delay={delay + index * 0.03}>
            <path d={sparklePath(x, y, index % 3 === 0 ? 11 : 7, 0.2)} fill="var(--color-star)" />
          </Pop>
        ),
      )}
    </svg>
  );
}
