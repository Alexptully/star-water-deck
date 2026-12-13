"use client";

import { DrawPath, Pop } from "@/components/deck/primitives";
import { lens } from "@/content/content";
import { sparklePath } from "@/lib/shapes";

/**
 * A slice through the bottle at the star: light comes in from the left, the dome at the star's
 * center (filled with water, so it works as a lens) bends it inward, and the rays meet in a point on
 * the back label, which lights up. Matches the prototype: one center lens, ray-traced to focus on the
 * label behind the back wall. Drawn in a 1250 by 680 box.
 */
const FRONT = 420;
const BACK = 900;
const CY = 340;
const HALF = 160; // half the dome's height
const BULGE = 130; // control-point offset; the dome bulges half this far toward the light

export const LENS_BOX = { width: 1250, height: 680, focus: { x: BACK, y: CY } };

const domeCurve = `Q${FRONT - BULGE},${CY} ${FRONT},${CY + HALF}`;
const frontWall = `M${FRONT},40 L${FRONT},${CY - HALF} ${domeCurve} L${FRONT},640`;
const water = `M${FRONT},40 L${FRONT},${CY - HALF} ${domeCurve} L${FRONT},640 L${BACK},640 L${BACK},40 Z`;
const offsets = [-120, -80, -40, 0, 40, 80, 120];

/** Where a level ray meets the dome's surface. */
function entryX(y: number): number {
  const t = (y - (CY - HALF)) / (2 * HALF);
  return FRONT - 2 * BULGE * t * (1 - t);
}

function rayPath(offset: number): string {
  const y = CY + offset;
  return `M60,${y} L${Math.round(entryX(y))},${y} L${BACK},${CY}`;
}

export function LensDiagram({ className, delay = 0 }: { className?: string; delay?: number }) {
  return (
    <svg viewBox={`0 0 ${LENS_BOX.width} ${LENS_BOX.height}`} className={className} role="img" aria-label="Diagram: the water-filled dome at the star's center focuses light onto the back label">
      <path d={water} fill="var(--color-orbit)" opacity={0.14} />
      <DrawPath d={frontWall} delay={delay} seconds={0.8} fill="none" stroke="var(--color-star)" strokeWidth={4} />
      <DrawPath d={`M${BACK},40 L${BACK},640`} delay={delay + 0.1} seconds={0.6} stroke="var(--color-star)" strokeWidth={4} />
      <rect x={BACK + 4} y={40} width={22} height={600} fill="var(--color-paper)" opacity={0.85} />

      {offsets.map((offset, index) => (
        <DrawPath
          key={offset}
          d={rayPath(offset)}
          delay={delay + 0.35 + index * 0.06}
          seconds={0.9}
          fill="none"
          stroke="var(--color-gold)"
          strokeOpacity={0.85}
          strokeWidth={3}
        />
      ))}

      <Pop delay={delay + 1.2}>
        <circle cx={BACK + 15} cy={CY} r={80} fill="var(--color-gold)" opacity={0.25} />
        <path d={sparklePath(BACK + 15, CY, 52, 0.16)} fill="var(--color-gold-hot)" />
      </Pop>

      <g style={{ fontFamily: "var(--font-sans)" }} fontSize={28} fontWeight={600}>
        <text x={60} y={CY - HALF - 30} fill="var(--color-gold)">
          {lens.labels.light}
        </text>
        <text x={FRONT - 30} y={CY + HALF + 60} textAnchor="end" fill="var(--color-star)">
          {lens.labels.lens}
        </text>
        <text x={(FRONT + BACK) / 2 + 40} y={610} textAnchor="middle" fill="var(--color-sky)">
          {lens.labels.water}
        </text>
        <text x={BACK + 100} y={CY - 10} fill="var(--color-star)">
          <tspan x={BACK + 100}>{lens.labels.screen.split(" ").slice(0, 2).join(" ")}</tspan>
          <tspan x={BACK + 100} dy={34}>
            {lens.labels.screen.split(" ").slice(2).join(" ")}
          </tspan>
        </text>
      </g>
    </svg>
  );
}
