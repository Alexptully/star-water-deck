import { round } from "@/lib/random";

/**
 * The front view of our physical prototype (star_bottle_v3 from the bottle build), in millimeters,
 * drawn at 5 px per mm. Heights are measured up from the base, as in the generator.
 */
const PX = 5;
const TOTAL = 206; // closed height with the printed cap
const TOP = 25; // margin above the cap, in px
const CX = 200;

export const MM = {
  bodyRadius: 32, // 64 mm round body
  neckRadius: 13, // 26 mm neck
  capRadius: 17, // 34 mm printed cap
  base: 14, // petal base zone
  lowerFacets: [14, 52],
  label: [53, 132], // 79 mm label band
  upperFacets: [133, 158],
  dome: [158, 180], // rounded shoulder
  neck: [180, 187],
  cap: [190, 206],
  starCenter: 93,
  rays: { up: 30, down: 32, side: 26, diagonal: 12.5, notch: 6 },
  facetColumns: 12,
  facetPitch: 12.4,
} as const;

/** Screen y for a height in millimeters above the base. */
export const yAt = (mm: number) => round(TOP + (TOTAL - mm) * PX);
/** Screen x for a sideways offset in millimeters from the bottle's axis. */
export const xAt = (mm: number) => round(CX + mm * PX);

export const VIEW = { width: 400, height: Math.round(yAt(0) + 25) };
export const LENS_CENTER = { x: CX, y: yAt(MM.starCenter) };
export const LABEL_BOX = {
  x: xAt(-MM.bodyRadius),
  y: yAt(MM.label[1]),
  width: MM.bodyRadius * 2 * PX,
  height: (MM.label[1] - MM.label[0]) * PX,
};

/** The rounded "bubble" shoulder from the body radius in to the neck. */
function shoulderRadius(t: number): number {
  const ease = t * t * t * (t * (6 * t - 15) + 10);
  const s = 0.45 * ease + 0.55 * Math.sin((Math.PI * t) / 2) ** 1.3 * ease ** 0.4;
  return MM.bodyRadius - (MM.bodyRadius - MM.neckRadius) * s;
}

function shoulderSide(sign: 1 | -1): string[] {
  const [from, to] = MM.dome;
  const steps = 14;
  return Array.from({ length: steps + 1 }, (_, index) => {
    const t = sign === 1 ? index / steps : 1 - index / steps;
    const mm = from + (to - from) * t;
    return `${xAt(sign * shoulderRadius(t))},${yAt(mm)}`;
  });
}

/** The petal base: a rounded heel and three of the six lobes showing at the front. */
function basePath(): string {
  const r = MM.bodyRadius;
  const floor = yAt(0);
  const valley = yAt(2);
  return [
    `L${xAt(-r)},${yAt(5)}`,
    `Q${xAt(-r)},${floor} ${xAt(-25)},${floor}`,
    `Q${xAt(-18)},${floor} ${xAt(-12.6)},${valley}`,
    `Q${xAt(-7)},${floor + 2} ${xAt(0)},${floor + 2}`,
    `Q${xAt(7)},${floor + 2} ${xAt(12.6)},${valley}`,
    `Q${xAt(18)},${floor} ${xAt(25)},${floor}`,
    `Q${xAt(r)},${floor} ${xAt(r)},${yAt(5)}`,
  ].join(" ");
}

/** The clear shell's silhouette, base to neck. */
export const OUTLINE = [
  `M${xAt(-MM.neckRadius)},${yAt(MM.neck[1])}`,
  `L${xAt(-MM.neckRadius)},${yAt(MM.dome[1])}`,
  `L${shoulderSide(-1).join(" L")}`,
  `L${xAt(-MM.bodyRadius)},${yAt(MM.base)}`,
  basePath(),
  `L${xAt(MM.bodyRadius)},${yAt(MM.dome[0])}`,
  `L${shoulderSide(1).join(" L")}`,
  `L${xAt(MM.neckRadius)},${yAt(MM.neck[1])}`,
].join(" ");

/** Where the facet columns fall across the front of a round body (12 around, so 7 edges show). */
export const facetColumns = Array.from({ length: 7 }, (_, index) => {
  const angle = ((index - 3) * 2 * Math.PI) / MM.facetColumns;
  return xAt(Math.sin(angle) * MM.bodyRadius);
});

/** Diamond facets in a zone: zigzag rows across the visible columns. */
export function facetLattice([from, to]: readonly number[]): string[] {
  const rows = Math.max(2, Math.round((to - from) / MM.facetPitch));
  const pitch = (to - from) / rows;
  const lines: string[] = [];
  for (let row = 0; row <= rows; row += 1) {
    const mm = from + row * pitch;
    const points = facetColumns.map((x, column) => `${x},${yAt(mm + ((column + row) % 2 === 0 ? pitch / 2 : 0))}`);
    lines.push(`M${points.join(" L")}`);
  }
  return lines;
}

/** The facet blocks that catch the light, alternating like cut crystal. */
export function facetShine([from, to]: readonly number[]): string[] {
  const rows = Math.max(2, Math.round((to - from) / MM.facetPitch));
  const pitch = (to - from) / rows;
  const shapes: string[] = [];
  for (let row = 0; row < rows; row += 1) {
    for (let column = 0; column < facetColumns.length - 1; column += 2) {
      const left = facetColumns[column + (row % 2)];
      const right = facetColumns[column + 1 + (row % 2)];
      if (right === undefined) continue;
      const mid = from + row * pitch + pitch / 2;
      shapes.push(`M${left},${yAt(mid)} L${round((left + right) / 2)},${yAt(mid + pitch / 2)} L${right},${yAt(mid)} L${round((left + right) / 2)},${yAt(mid - pitch / 2)} Z`);
    }
  }
  return shapes;
}

/** The raised north star: long top and bottom rays, shorter sides, four short diagonals. */
export function northStar(grow = 0): string {
  const { up, down, side, diagonal, notch } = MM.rays;
  const tips = [side, diagonal, up, diagonal, side, diagonal, down, diagonal];
  const points: string[] = [];
  tips.forEach((length, index) => {
    const angle = (index * Math.PI) / 4;
    const between = angle + Math.PI / 8;
    const tip = length + grow;
    // The star wraps around the round body, so sideways distances show a little shorter.
    points.push(`${round(CX + Math.cos(angle) * tip * PX * 0.93)},${round(LENS_CENTER.y - Math.sin(angle) * tip * PX)}`);
    points.push(`${round(CX + Math.cos(between) * (notch + grow) * PX * 0.93)},${round(LENS_CENTER.y - Math.sin(between) * (notch + grow) * PX)}`);
  });
  return `M${points.join(" L")} Z`;
}

/** Ridge lines down the middle of each ray: the sharp crests that flash as the bottle moves. */
export const rayRidges = (() => {
  const { up, down, side, diagonal } = MM.rays;
  const tips = [side, diagonal, up, diagonal, side, diagonal, down, diagonal];
  return tips.map((length, index) => {
    const angle = (index * Math.PI) / 4;
    return `M${CX},${LENS_CENTER.y} L${round(CX + Math.cos(angle) * length * PX * 0.93)},${round(LENS_CENTER.y - Math.sin(angle) * length * PX)}`;
  });
})();

export const CAP = {
  x: xAt(-MM.capRadius),
  y: yAt(MM.cap[1]),
  width: MM.capRadius * 2 * PX,
  height: (MM.cap[1] - MM.cap[0]) * PX,
  ring: { x: xAt(-MM.neckRadius - 2), y: yAt(MM.cap[0]), width: (MM.neckRadius + 2) * 2 * PX, height: (MM.cap[0] - MM.neck[1]) * PX },
};

export const LENS_RADIUS = 8 * PX; // the center dome lens
