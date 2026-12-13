"use client";

import { DrawPath, Pop } from "@/components/deck/primitives";
import { lens } from "@/content/content";
import { sparklePath } from "@/lib/shapes";

/**
 * A slice through the bottle: light comes in from the left, each water-filled dome in the front wall
 * bends it inward, and the rays meet on the back label, which lights up as a star. 1100 by 680 box.
 */
const FRONT = 380;
const BACK = 900;
const domes = [170, 340, 510];
const RAY_OFFSETS = [-46, 0, 46];

export const LENS_BOX = { width: 1250, height: 680, focus: { x: BACK, y: 340 } };

function domeArc(cy: number): string {
  return `M${FRONT},${cy - 70} Q${FRONT - 70},${cy} ${FRONT},${cy + 70}`;
}

const wallPath = `M${FRONT},40 L${FRONT},${domes[0] - 70} ${domes
  .map((cy, index) => `Q${FRONT - 70},${cy} ${FRONT},${cy + 70} L${FRONT},${(domes[index + 1] ?? 710) - 70}`)
  .join(" ")}`;

/** Where a ray at height y meets the dome surface (the curve bulges toward the light). */
function entryX(cy: number, y: number): number {
  const t = (y - (cy - 70)) / 140;
  return FRONT - 70 * 2 * t * (1 - t);
}

/** Each dome sends its rays to a point on the back label, spread so the three spots form a star. */
function rayPath(cy: number, offset: number, target: number): string {
  const y = cy + offset;
  const x = entryX(cy, y);
  return `M60,${y} L${x},${y} L${BACK},${target}`;
}

const targets = [300, 340, 380];

export function LensDiagram({ className, delay = 0 }: { className?: string; delay?: number }) {
  return (
    <svg viewBox={`0 0 ${LENS_BOX.width} ${LENS_BOX.height}`} className={className} role="img" aria-label="Diagram: water-filled domes focus light onto the back label">
      <rect x={FRONT} y={40} width={BACK - FRONT} height={640} fill="var(--color-orbit)" opacity={0.12} />
      <DrawPath d={wallPath} delay={delay} seconds={0.8} fill="none" stroke="var(--color-star)" strokeWidth={4} />
      {domes.map((cy) => (
        <path key={cy} d={`${domeArc(cy)} Z`} fill="var(--color-sky)" opacity={0.18} />
      ))}
      <DrawPath d={`M${BACK},40 L${BACK},680`} delay={delay + 0.1} seconds={0.6} stroke="var(--color-star)" strokeWidth={4} />
      <rect x={BACK + 4} y={40} width={22} height={640} fill="var(--color-paper)" opacity={0.85} />

      {domes.map((cy, domeIndex) =>
        RAY_OFFSETS.map((offset, rayIndex) => (
          <DrawPath
            key={`${cy}-${offset}`}
            d={rayPath(cy, offset, targets[domeIndex])}
            delay={delay + 0.35 + domeIndex * 0.12 + rayIndex * 0.05}
            seconds={0.9}
            fill="none"
            stroke="var(--color-gold)"
            strokeOpacity={0.85}
            strokeWidth={3}
          />
        )),
      )}

      <Pop delay={delay + 1.3}>
        <circle cx={BACK + 15} cy={340} r={70} fill="var(--color-gold)" opacity={0.25} />
        <path d={sparklePath(BACK + 15, 340, 46, 0.16)} fill="var(--color-gold-hot)" />
      </Pop>

      <g style={{ fontFamily: "var(--font-sans)" }} fontSize={28} fontWeight={600}>
        <text x={60} y={110} fill="var(--color-gold)">
          {lens.labels.light}
        </text>
        <text x={FRONT - 30} y={domes[2] + 130} textAnchor="end" fill="var(--color-star)">
          {lens.labels.lens}
        </text>
        <text x={(FRONT + BACK) / 2} y={640} textAnchor="middle" fill="var(--color-sky)">
          {lens.labels.water}
        </text>
        <text x={BACK + 100} y={330} fill="var(--color-star)">
          <tspan x={BACK + 100}>{lens.labels.screen.split(" ").slice(0, 2).join(" ")}</tspan>
          <tspan x={BACK + 100} dy={34}>
            {lens.labels.screen.split(" ").slice(2).join(" ")}
          </tspan>
        </text>
      </g>
    </svg>
  );
}
