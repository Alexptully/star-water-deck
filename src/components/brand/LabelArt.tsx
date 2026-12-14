"use client";

import { motion } from "motion/react";
import { useStill } from "@/components/deck/primitives";
import type { LabelMotif, LabelPalette } from "@/content/content";
import { asset } from "@/lib/asset";
import { ease, paced } from "@/lib/motion";
import { northStarPath, sparklePath, starPath } from "@/lib/shapes";

/**
 * The label panel from the team's Figma file, redrawn: line-art stars and comet trails, some stars
 * filled lemon or sky, and (on the front panel) a red cut line for the star window over the lenses.
 * Drawn at 10 units per millimeter: 958 by 770 for the 95.8 by 77.0 mm panel.
 */
export const PANEL = { width: 958, height: 770 };

const INK = "var(--color-ink)";
const PAPER = "var(--color-paper)";

const fills: Record<LabelPalette, { a: string; b: string }> = {
  lemon: { a: "var(--color-lemon)", b: "var(--color-sky)" },
  sky: { a: "var(--color-sky)", b: "var(--color-lemon)" },
  gold: { a: "var(--color-gold)", b: "var(--color-sky)" },
};

const comets = [
  "M-40,600 C220,520 520,300 1000,250",
  "M-40,650 C240,570 540,350 1000,300",
  "M-40,330 C200,250 420,220 700,-20",
  "M-40,380 C220,300 450,270 770,-20",
  "M200,820 C420,640 700,600 1000,560",
  "M260,820 C460,690 720,650 1000,610",
];

type StarSpec = { cx: number; cy: number; r: number; rotate: number; fill: "a" | "b" | "paper" };

const stars: StarSpec[] = [
  { cx: 140, cy: 160, r: 150, rotate: -12, fill: "paper" },
  { cx: 850, cy: 170, r: 165, rotate: 14, fill: "a" },
  { cx: 860, cy: 560, r: 150, rotate: -10, fill: "b" },
  { cx: 540, cy: 95, r: 62, rotate: 4, fill: "b" },
  { cx: 690, cy: 700, r: 92, rotate: 18, fill: "paper" },
  { cx: 380, cy: 690, r: 70, rotate: -6, fill: "b" },
  { cx: 300, cy: 380, r: 56, rotate: 10, fill: "paper" },
];

const cornerStar: StarSpec = { cx: 130, cy: 650, r: 150, rotate: 8, fill: "a" };

const sparkles: Array<[number, number, number]> = [
  [330, 250, 42],
  [700, 330, 36],
  [250, 520, 40],
  [600, 560, 34],
  [450, 180, 26],
  [780, 420, 30],
  [90, 420, 28],
];

/** Small line drawings of a neighborhood, each in a 170 by 170 box. */
const motifPaths: Record<Exclude<LabelMotif, "none">, string[]> = {
  papel: [
    "M5,30 Q85,52 165,30",
    "M18,34 L52,40 L50,98 L44,90 L38,98 L32,90 L26,98 L20,90 L16,96 Z",
    "M62,42 L96,44 L96,104 L90,96 L84,104 L78,96 L72,104 L66,96 L62,102 Z",
    "M106,43 L140,40 L142,98 L136,90 L130,98 L124,90 L118,98 L112,90 L108,96 Z",
  ],
  wheel: [
    "M85,15 A60,60 0 1,1 84.9,15 Z",
    "M85,15 L85,135 M25,75 L145,75 M43,33 L127,117 M127,33 L43,117",
    "M85,75 L45,165 M85,75 L125,165 M30,165 L140,165",
  ],
  drum: ["M50,40 L120,40 L132,150 L38,150 Z", "M50,40 A35,10 0 1,0 120,40 A35,10 0 1,0 50,40 Z", "M44,95 L126,95 M40,128 L130,128"],
  plane: ["M20,95 L150,75 Q166,73 160,86 L30,110 Z", "M82,85 L60,140 L95,140 L112,82", "M32,100 L18,70 L38,72 L50,96"],
  towers: ["M50,165 L70,20 L90,165", "M95,165 L118,52 L140,165", "M18,165 L34,82 L50,165", "M58,110 L82,110 M62,75 L78,75 M104,115 L132,115 M26,125 L44,125"],
  palm: [
    "M90,165 Q78,112 95,50",
    "M95,50 Q60,30 25,58 M95,50 Q70,8 38,16 M95,50 Q122,4 152,20 M95,50 Q136,34 166,62 M95,50 Q112,72 126,98",
  ],
};

function Star({ spec, palette }: { spec: StarSpec; palette: LabelPalette }) {
  const fill = spec.fill === "paper" ? PAPER : fills[palette][spec.fill];
  return <path d={starPath(spec.cx, spec.cy, spec.r, { rotate: spec.rotate })} fill={fill} stroke={INK} strokeWidth={6} strokeLinejoin="round" />;
}

function Motif({ motif, palette }: { motif: LabelMotif; palette: LabelPalette }) {
  if (motif === "none") return <Star spec={cornerStar} palette={palette} />;
  return (
    <g transform="translate(40,560)">
      <circle cx={85} cy={92} r={98} fill={fills[palette].a} stroke={INK} strokeWidth={6} />
      {motifPaths[motif].map((d) => (
        <path key={d} d={d} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
      ))}
    </g>
  );
}

type LabelArtProps = {
  /** A finished design (an image path) to show in place of the drawn panel. */
  art?: string;
  palette?: LabelPalette;
  motif?: LabelMotif;
  /** Neighborhood name, set in a pill at the bottom of the panel. */
  edition?: string;
  /** The designer's credit line, printed above the neighborhood name when the winner signs. */
  credit?: string;
  /** Seconds before the credit appears, so a slide can show the name being added. */
  creditDelay?: number;
  /** Show the red cut line of the star window (the front panel as printed). */
  showWindow?: boolean;
  framed?: boolean;
  /** Placement when nested inside another SVG. */
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  /** "slice" fills the box and crops the sides, as the front of a wrapped label looks on the bottle. */
  fit?: "meet" | "slice";
  className?: string;
};

const labelDefaults = { palette: "lemon" as LabelPalette, motif: "none" as LabelMotif, showWindow: true, framed: true };

function EditionTag({ edition }: { edition?: string }) {
  if (!edition) return null;
  return (
    <g>
      <rect x={304} y={694} width={350} height={58} rx={29} fill={PAPER} />
      <text x={479} y={733} textAnchor="middle" fontSize={34} fontWeight={650} fill={INK} style={{ fontFamily: "var(--font-sans)" }}>
        {edition}
      </text>
    </g>
  );
}

/** The credit pill, with room at its right end for the deck's glint to land beside the name. */
export const CREDIT = { left: 240, top: 606, width: 620, height: 146, star: { x: 790, y: 679 } };

/** The signed version of the tag: the designer's name, with the neighborhood under it. */
function CreditTag({ credit, edition, delay }: { credit: string; edition?: string; delay: number }) {
  const still = useStill();
  return (
    <motion.g
      initial={still ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={still ? { duration: 0 } : { duration: paced(0.6), delay: paced(delay), ease: ease.drawn }}
    >
      <rect x={CREDIT.left} y={CREDIT.top} width={CREDIT.width} height={CREDIT.height} rx={36} fill={PAPER} />
      <text x={CREDIT.left + 40} y={CREDIT.top + 58} fontSize={38} fontWeight={700} fill={INK} style={{ fontFamily: "var(--font-sans)" }}>
        {credit}
      </text>
      <text x={CREDIT.left + 40} y={CREDIT.top + 114} fontSize={30} fontWeight={500} fill={INK} opacity={0.7} style={{ fontFamily: "var(--font-sans)" }}>
        {edition}
      </text>
    </motion.g>
  );
}

function NameTag({ credit, edition, delay }: { credit?: string; edition?: string; delay: number }) {
  if (credit) return <CreditTag credit={credit} edition={edition} delay={delay} />;
  return <EditionTag edition={edition} />;
}

function sizeOf(width?: number, height?: number) {
  if (!width) return {};
  return { width, height: height ?? (width * PANEL.height) / PANEL.width };
}

/** The drawn panel: paper, comets, stars and sparkles, the neighborhood motif and the star window. */
function DrawnPanel({ palette, motif, showWindow }: { palette: LabelPalette; motif: LabelMotif; showWindow: boolean }) {
  return (
    <>
      <rect width={PANEL.width} height={PANEL.height} fill={PAPER} />
      {comets.map((d) => (
        <path key={d} d={d} fill="none" stroke={INK} strokeWidth={6} />
      ))}
      {stars.map((spec) => (
        <Star key={`${spec.cx}-${spec.cy}`} spec={spec} palette={palette} />
      ))}
      {sparkles.map(([cx, cy, r]) => (
        <path key={`${cx}-${cy}`} d={sparklePath(cx, cy, r, 0.2)} fill={PAPER} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      ))}
      <Motif motif={motif} palette={palette} />
      {showWindow && <path d={northStarPath(479, 385, 300, { short: 0.55, inner: 0.2 })} fill="none" stroke="var(--color-cut)" strokeWidth={6} />}
    </>
  );
}

export function LabelArt(props: LabelArtProps) {
  const { palette, motif, showWindow, framed } = { ...labelDefaults, ...props };
  const { art, edition, credit, creditDelay = 0, x, y, width, height, fit, className } = props;
  return (
    <svg
      viewBox={`0 0 ${PANEL.width} ${PANEL.height}`}
      x={x}
      y={y}
      {...sizeOf(width, height)}
      preserveAspectRatio={fit === "slice" ? "xMidYMid slice" : "xMidYMid meet"}
      className={className}
      role="img"
      aria-label={`${edition ?? "Star Water"} label panel`}
    >
      {art ? (
        <image href={asset(art)} width={PANEL.width} height={PANEL.height} preserveAspectRatio="xMidYMid slice" />
      ) : (
        <DrawnPanel palette={palette} motif={motif} showWindow={showWindow} />
      )}
      <NameTag credit={credit} edition={edition} delay={creditDelay} />
      {framed && <rect x={4} y={4} width={PANEL.width - 8} height={PANEL.height - 8} fill="none" stroke={INK} strokeWidth={8} />}
    </svg>
  );
}
