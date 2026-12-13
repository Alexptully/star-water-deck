import { round } from "./random";

type Point = [number, number];

function polar(cx: number, cy: number, radius: number, degrees: number): Point {
  const radians = ((degrees - 90) * Math.PI) / 180;
  return [round(cx + radius * Math.cos(radians)), round(cy + radius * Math.sin(radians))];
}

function closedPath(points: Point[]): string {
  return `M${points.map(([x, y]) => `${x},${y}`).join(" L")} Z`;
}

/** A star with alternating outer and inner points, the shape on the team's label panels. */
export function starPath(cx: number, cy: number, outer: number, options: { points?: number; inner?: number; rotate?: number } = {}): string {
  const { points = 5, inner = 0.44, rotate = 0 } = options;
  const vertices: Point[] = [];
  for (let index = 0; index < points * 2; index += 1) {
    const radius = index % 2 === 0 ? outer : outer * inner;
    vertices.push(polar(cx, cy, radius, rotate + (index * 180) / points));
  }
  return closedPath(vertices);
}

/** The eight-point north star: four long rays and four short ones, as on the bottle's lens and the label window. */
export function northStarPath(cx: number, cy: number, outer: number, options: { short?: number; inner?: number } = {}): string {
  const { short = 0.62, inner = 0.26 } = options;
  const vertices: Point[] = [];
  for (let index = 0; index < 16; index += 1) {
    const isTip = index % 2 === 0;
    const isLong = index % 4 === 0;
    const radius = isTip ? outer * (isLong ? 1 : short) : outer * inner;
    vertices.push(polar(cx, cy, radius, index * 22.5));
  }
  return closedPath(vertices);
}

/** The four-point glint from the logo, with gently curved sides. Drawn around (0, 0) with a radius of 1. */
export const GLINT_PATH = "M0,-1 Q0.13,-0.13 1,0 Q0.13,0.13 0,1 Q-0.13,0.13 -1,0 Q-0.13,-0.13 0,-1 Z";

/** A four-point sparkle at any size, for label art and constellations. */
export function sparklePath(cx: number, cy: number, radius: number, pinch = 0.16): string {
  const p = (dx: number, dy: number) => `${round(cx + dx * radius)},${round(cy + dy * radius)}`;
  return `M${p(0, -1)} Q${p(pinch, -pinch)} ${p(1, 0)} Q${p(pinch, pinch)} ${p(0, 1)} Q${p(-pinch, pinch)} ${p(-1, 0)} Q${p(-pinch, -pinch)} ${p(0, -1)} Z`;
}
