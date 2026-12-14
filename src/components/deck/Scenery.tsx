"use client";

import { motion } from "motion/react";
import { memo } from "react";
import { between, round, seeded } from "@/lib/random";
import { ease, paced, pacedSpring } from "@/lib/motion";
import { useStill } from "./primitives";

/*
 * Props from the team's star film that stay on stage between slides: its two ringed planets, which glide to
 * a new spot on each slide (or drift off stage), and the palm-tree LA skyline the glowing bottle stands on.
 */

export type PlanetKind = "violet" | "rose";
/** Where a planet sits on the 1920 by 1080 stage: its center and the radius of its sphere. */
export type PlanetSpot = { x: number; y: number; size: number };
export type PlanetSpots = Partial<Record<PlanetKind, PlanetSpot>>;

/** Each planet's colors, sampled from the film: a violet planet with a pink ring, a pink one with a gold ring. */
const LOOKS: Record<PlanetKind, { body: string; band: string; ring: string; tilt: number }> = {
  violet: { body: "#6b3ec8", band: "#8a5ee0", ring: "var(--color-pink)", tilt: -18 },
  rose: { body: "var(--color-pink)", band: "#f47cc2", ring: "var(--color-gold)", tilt: -14 },
};

/** Off-stage parking spots, so a planet leaves past the nearest edge when a slide doesn't want it. */
const PARKED: Record<PlanetKind, PlanetSpot> = {
  violet: { x: -240, y: 200, size: 60 },
  rose: { x: 2180, y: 160, size: 80 },
};

const UNIT = 100; // the planet is drawn with a sphere radius of 100, then scaled
const BOX = 520;

function PlanetMark({ kind }: { kind: PlanetKind }) {
  const look = LOOKS[kind];
  const ring = { rx: 205, ry: 52 };
  return (
    <svg viewBox={`${-BOX / 2} ${-BOX / 2} ${BOX} ${BOX}`} width={BOX} height={BOX} aria-hidden className="overflow-visible">
      <defs>
        <clipPath id={`planet-${kind}-body`}>
          <circle r={UNIT} />
        </clipPath>
      </defs>
      <g transform={`rotate(${look.tilt})`}>
        {/* The back half of the ring passes behind the sphere. */}
        <path d={`M${-ring.rx},0 A${ring.rx},${ring.ry} 0 0 1 ${ring.rx},0`} fill="none" stroke={look.ring} strokeWidth={20} strokeLinecap="round" />
        <circle r={UNIT} fill={look.body} />
        <g clipPath={`url(#planet-${kind}-body)`}>
          <rect x={-UNIT} y={-34} width={UNIT * 2} height={16} fill={look.band} />
          <rect x={-UNIT} y={2} width={UNIT * 2} height={26} fill={look.band} />
          <circle cx={46} cy={44} r={UNIT} fill="#000" opacity={0.16} />
        </g>
        <path d={`M${ring.rx},0 A${ring.rx},${ring.ry} 0 0 1 ${-ring.rx},0`} fill="none" stroke={look.ring} strokeWidth={20} strokeLinecap="round" />
      </g>
    </svg>
  );
}

function planetTarget(spot: PlanetSpot) {
  return { x: spot.x - BOX / 2, y: spot.y - BOX / 2, scale: spot.size / UNIT };
}

const PLANET_SPRING = pacedSpring({ type: "spring", stiffness: 34, damping: 16, mass: 1.2 });

function Planet({ kind, spot }: { kind: PlanetKind; spot: PlanetSpot | undefined }) {
  const still = useStill();
  const goal = planetTarget(spot ?? PARKED[kind]);
  return (
    <motion.div className="absolute top-0 left-0" initial={false} animate={goal} transition={still ? { duration: 0 } : PLANET_SPRING}>
      <div className={still ? undefined : "float"} style={{ animationDelay: kind === "rose" ? "-2.4s" : "0s" }}>
        <PlanetMark kind={kind} />
      </div>
    </motion.div>
  );
}

/** Both planets, always mounted, so they glide from slide to slide instead of popping in. */
export function Planets({ spots }: { spots: PlanetSpots | undefined }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <Planet kind="violet" spot={spots?.violet} />
      <Planet kind="rose" spot={spots?.rose} />
    </div>
  );
}

/* ---------------------------------------------------------------- The skyline */

const SKYLINE = { width: 1920, height: 380, ground: 318 };

type Building = { x: number; width: number; top: number; windows: Array<{ x: number; y: number; color: string }> };

const WINDOW_COLORS = ["var(--color-gold)", "var(--color-gold)", "var(--color-gold)", "var(--color-aqua)"];

/** A building's grid of windows, with a share of them lit in gold or aqua like the film's skyline. */
function litWindows(random: () => number, building: { x: number; width: number; top: number }, lit: number): Building["windows"] {
  const windows: Building["windows"] = [];
  for (let wy = building.top + 18; wy < SKYLINE.ground - 18; wy += 22) {
    for (let wx = building.x + 10; wx < building.x + building.width - 14; wx += 18) {
      if (random() < lit) windows.push({ x: wx, y: wy, color: WINDOW_COLORS[Math.floor(random() * WINDOW_COLORS.length)] });
    }
  }
  return windows;
}

function buildRow(seed: number, options: { minTop: number; maxTop: number; minWidth: number; maxWidth: number; lit: number }): Building[] {
  const random = seeded(seed);
  const row: Building[] = [];
  let x = -20;
  while (x < SKYLINE.width + 20) {
    const width = round(between(random, options.minWidth, options.maxWidth), 0);
    const top = round(between(random, options.minTop, options.maxTop), 0);
    row.push({ x, width, top, windows: litWindows(random, { x, width, top }, options.lit) });
    x += width + round(between(random, 2, 16), 0);
  }
  return row;
}

const farRow = buildRow(77, { minTop: 120, maxTop: 230, minWidth: 60, maxWidth: 130, lit: 0.12 });
const nearRow = buildRow(28, { minTop: 190, maxTop: 270, minWidth: 70, maxWidth: 150, lit: 0.32 });

/** A palm: a leaning trunk and a burst of drooping fronds, the silhouette in the film's skyline. */
function palmPath(x: number, height: number, lean: number): string {
  const topX = x + lean;
  const topY = SKYLINE.ground - height;
  const trunk = `M${x - 5},${SKYLINE.ground} Q${x + lean * 0.3},${topY + height * 0.5} ${topX - 3},${topY} L${topX + 3},${topY} Q${x + lean * 0.3 + 8},${topY + height * 0.5} ${x + 5},${SKYLINE.ground} Z`;
  const fronds = [-150, -115, -70, -30, 15, 55].map((angle) => {
    const radians = (angle * Math.PI) / 180;
    const reach = 62;
    const endX = round(topX + reach * Math.cos(radians));
    const endY = round(topY + reach * Math.sin(radians) + 34);
    const ctrlX = round(topX + reach * 0.6 * Math.cos(radians));
    const ctrlY = round(topY + reach * 0.6 * Math.sin(radians) - 12);
    return `M${topX},${topY} Q${ctrlX},${ctrlY} ${endX},${endY} Q${ctrlX},${ctrlY + 12} ${topX},${topY + 6} Z`;
  });
  return [trunk, ...fronds].join(" ");
}

const palms = [
  { x: 150, height: 250, lean: 18 },
  { x: 214, height: 196, lean: -14 },
  { x: 700, height: 230, lean: 12 },
  { x: 1240, height: 210, lean: -16 },
  { x: 1660, height: 262, lean: 14 },
  { x: 1722, height: 205, lean: -10 },
];

function Buildings({ row, fill }: { row: Building[]; fill: string }) {
  return (
    <g>
      {row.map((building) => (
        <g key={building.x}>
          <rect x={building.x} y={building.top} width={building.width} height={SKYLINE.ground - building.top} fill={fill} />
          {building.windows.map((light) => (
            <rect key={`${light.x}-${light.y}`} x={light.x} y={light.y} width={8} height={11} fill={light.color} />
          ))}
        </g>
      ))}
    </g>
  );
}

const SkylineArt = memo(function SkylineArt() {
  const { width, height, ground } = SKYLINE;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="block w-full" aria-hidden>
      <defs>
        <linearGradient id="skyline-dusk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--color-dusk)" stopOpacity={0} />
          <stop offset="70%" stopColor="var(--color-dusk)" stopOpacity={0.55} />
          <stop offset="100%" stopColor="var(--color-pink)" stopOpacity={0.7} />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={width} height={ground} fill="url(#skyline-dusk)" />
      <Buildings row={farRow} fill="#33248f" />
      {/* City Hall's stepped tower, the one landmark in the film's skyline. */}
      <path d={`M1010,${ground} L1010,150 L1030,150 L1030,112 L1046,112 L1046,62 L1052,40 L1058,62 L1058,112 L1074,112 L1074,150 L1094,150 L1094,${ground} Z`} fill="#2a1d7c" />
      <Buildings row={nearRow} fill="#1e1568" />
      <path d={palms.map((palm) => palmPath(palm.x, palm.height, palm.lean)).join(" ")} fill="#150e4e" />
      <rect x={0} y={ground} width={width} height={height - ground} fill="var(--color-night-sunken)" />
      <rect x={0} y={ground} width={width} height={3} fill="var(--color-line)" />
    </svg>
  );
});

/** The skyline rises from the bottom edge on the slides that want it and sinks away on the rest. */
export function Skyline({ show }: { show: boolean }) {
  const still = useStill();
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none absolute bottom-0 left-0 w-full"
      initial={false}
      animate={{ y: show ? 0 : SKYLINE.height + 20, opacity: show ? 1 : 0 }}
      transition={still ? { duration: 0 } : { duration: paced(1.1), ease: ease.drawn }}
    >
      <SkylineArt />
    </motion.div>
  );
}
