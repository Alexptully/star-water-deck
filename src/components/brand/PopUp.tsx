"use client";

import { motion } from "motion/react";
import { Pop, useStill } from "@/components/deck/primitives";
import { config, hasAsset } from "@/content/config";
import { popUp } from "@/content/content";
import { asset } from "@/lib/asset";
import { places } from "@/lib/la";
import { ease } from "@/lib/motion";
import { sparklePath } from "@/lib/shapes";
import { LabelArt, PANEL } from "./LabelArt";

/**
 * The label pop-up: a canopy booth with a pinboard of designs people have dropped off, an empty
 * spot waiting for the next one, markers on the table and a box where a new design slides in.
 */
export const BOOTH = { width: 1400, height: 760 };

const GROUND = 740;
const CANOPY = { apex: { x: 700, y: 22 }, left: 116, right: 1284, eave: 150, hem: 214, scallop: 236 };
const WALL = { left: 250, top: 248, right: 1150, bottom: 616 };
const CARD = { width: 196, gap: 22, left: 280, top: 266, rowGap: 16 };
const CARD_HEIGHT = (CARD.width * PANEL.height) / PANEL.width;
const TABLE = { top: 616, lip: 646, bottom: 736, left: 214, right: 1186 };
const BOX = { left: 986, top: 506, width: 168, height: 110, rise: 18 };
const SLOT_Y = BOX.top - 9;
const DROP = { width: 100, start: -170 };

/** Pinboard cells: four across the top, two below, then the open spot. */
const cells = [0, 1, 2, 3, 4, 5, 6].map((index) => {
  const row = index < 4 ? 0 : 1;
  const column = row === 0 ? index : index - 4;
  return { x: CARD.left + column * (CARD.width + CARD.gap), y: CARD.top + row * (CARD_HEIGHT + CARD.rowGap) };
});
const TILTS = [-3, 2, -2, 3, -1.5, 2.5];
const openSpot = cells[6];

/** The empty pin spot, in booth units: where the next design goes. */
export const OPEN_SPOT = { x: openSpot.x + CARD.width / 2, y: openSpot.y + CARD_HEIGHT / 2 };

function valancePath(): string {
  const count = 20;
  const width = (CANOPY.right - CANOPY.left) / count;
  let d = `M${CANOPY.left},${CANOPY.eave} L${CANOPY.right},${CANOPY.eave} L${CANOPY.right},${CANOPY.hem}`;
  for (let i = count; i > 0; i -= 1) {
    const from = CANOPY.left + i * width;
    d += ` Q${from - width / 2},${CANOPY.scallop} ${from - width},${CANOPY.hem}`;
  }
  return `${d} Z`;
}

const roofSparkles: Array<[number, number, number]> = [
  [560, 100, 14],
  [850, 96, 12],
  [700, 66, 10],
  [400, 128, 10],
  [1000, 126, 12],
];

function Canopy() {
  const { apex, left, right, eave } = CANOPY;
  return (
    <g>
      <path d={`M${apex.x},${apex.y} L${right},${eave} L${left},${eave} Z`} fill="var(--color-navy)" />
      <path d={`M${apex.x},${apex.y} L410,${eave} M${apex.x},${apex.y} L990,${eave}`} stroke="var(--color-orbit)" strokeOpacity={0.45} strokeWidth={3} />
      {roofSparkles.map(([x, y, r]) => (
        <path key={`${x}-${y}`} d={sparklePath(x, y, r, 0.2)} fill="var(--color-lemon)" />
      ))}
      <path d={valancePath()} fill="var(--color-gold)" />
      <text x={700} y={198} textAnchor="middle" fontSize={58} fill="var(--color-navy)" style={{ fontFamily: "var(--font-display)" }}>
        Star
      </text>
      <text x={752} y={216} textAnchor="end" fontSize={16} fontWeight={700} fill="var(--color-navy)" style={{ fontFamily: "var(--font-sans)" }}>
        water
      </text>
      <path d={`${sparklePath(590, 184, 14, 0.2)} ${sparklePath(810, 184, 14, 0.2)}`} fill="var(--color-navy)" />
    </g>
  );
}

function Frame() {
  return (
    <g fill="var(--color-star-faint)">
      <rect x={CANOPY.left + 10} y={CANOPY.hem} width={12} height={GROUND - CANOPY.hem} />
      <rect x={CANOPY.right - 22} y={CANOPY.hem} width={12} height={GROUND - CANOPY.hem} />
      <rect x={CANOPY.left} y={GROUND - 8} width={32} height={8} />
      <rect x={CANOPY.right - 32} y={GROUND - 8} width={32} height={8} />
    </g>
  );
}

function PinnedCard({ index, delay }: { index: number; delay: number }) {
  const edition = popUp.editions[index];
  const cell = cells[index];
  const center = { x: cell.x + CARD.width / 2, y: cell.y + CARD_HEIGHT / 2 };
  const teamArt = config.art.labelFront;
  return (
    <Pop delay={delay}>
      <g transform={`rotate(${TILTS[index]} ${center.x} ${center.y})`}>
        {hasAsset(teamArt) && index === 0 ? (
          <image href={asset(teamArt)} x={cell.x} y={cell.y} width={CARD.width} height={CARD_HEIGHT} preserveAspectRatio="xMidYMid slice" />
        ) : (
          <LabelArt palette={edition.palette} motif={edition.motif} edition={places[edition.place].name} showWindow={false} x={cell.x} y={cell.y} width={CARD.width} />
        )}
        <circle cx={center.x} cy={cell.y + 12} r={8} fill="var(--color-cut)" />
      </g>
    </Pop>
  );
}

function OpenSpot() {
  const { x, y } = OPEN_SPOT;
  return (
    <g stroke="var(--color-star-faint)" fill="none">
      <rect x={openSpot.x} y={openSpot.y} width={CARD.width} height={CARD_HEIGHT} strokeWidth={3} strokeDasharray="10 10" />
      <path d={`M${x},${y - 20} L${x},${y + 20} M${x - 20},${y} L${x + 20},${y}`} strokeWidth={4} strokeLinecap="round" />
    </g>
  );
}

function Pinboard({ delay }: { delay: number }) {
  return (
    <g>
      <rect x={WALL.left} y={WALL.top} width={WALL.right - WALL.left} height={WALL.bottom - WALL.top} fill="var(--color-night-raised)" stroke="var(--color-line)" strokeWidth={3} />
      <OpenSpot />
      {popUp.editions.map((edition, index) => (
        <PinnedCard key={edition.place} index={index} delay={delay + index * 0.12} />
      ))}
    </g>
  );
}

function MarkerCup() {
  return (
    <g strokeLinecap="round">
      <path d="M276,570 L266,518" stroke="var(--color-cut)" strokeWidth={10} />
      <path d="M291,570 L292,510" stroke="var(--color-gold)" strokeWidth={10} />
      <path d="M306,570 L318,520" stroke="var(--color-orbit-bright)" strokeWidth={10} />
      <rect x={262} y={562} width={58} height={TABLE.top - 562} fill="var(--color-sky)" />
    </g>
  );
}

function Table() {
  const { top, lip, bottom, left, right } = TABLE;
  return (
    <g>
      <path d={`M${left + 16},${top} L${right - 16},${top} L${right},${lip} L${left},${lip} Z`} fill="var(--color-paper-shade)" />
      <rect x={left} y={lip} width={right - left} height={bottom - lip} fill="var(--color-navy)" />
      <path d={sparklePath(700, (lip + bottom) / 2, 30, 0.2)} fill="var(--color-gold)" />
    </g>
  );
}

/** A new design slides into the box, clipped at the slot so it disappears inside. */
function DropIn({ delay }: { delay: number }) {
  const still = useStill();
  const x = BOX.left + BOX.width / 2 - DROP.width / 2;
  const height = (DROP.width * PANEL.height) / PANEL.width;
  const restY = SLOT_Y - height * 0.55;
  return (
    <g clipPath="url(#popup-slot-clip)">
      <motion.g
        initial={still ? false : { y: DROP.start, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={still ? { duration: 0 } : { duration: 0.9, delay, ease: ease.drawn }}
      >
        <LabelArt palette="sky" motif="palm" showWindow={false} x={x} y={restY} width={DROP.width} />
      </motion.g>
    </g>
  );
}

function SubmissionBox() {
  const { left, top, width, height, rise } = BOX;
  const right = left + width;
  return (
    <g stroke="var(--color-ink)" strokeWidth={4} strokeLinejoin="round">
      <path d={`M${left},${top} L${right},${top} L${right - 14},${top - rise} L${left + 14},${top - rise} Z`} fill="var(--color-paper-shade)" />
      <rect x={left + width / 2 - 52} y={SLOT_Y - 4} width={104} height={8} rx={4} fill="var(--color-ink)" stroke="none" />
      <rect x={left} y={top} width={width} height={height} fill="var(--color-paper)" />
      <path d={sparklePath(left + width / 2, top + height / 2, 28, 0.2)} fill="var(--color-gold)" strokeWidth={3} />
    </g>
  );
}

export function PopUp({ className, delay = 0 }: { className?: string; delay?: number }) {
  return (
    <svg viewBox={`0 0 ${BOOTH.width} ${BOOTH.height}`} className={className} role="img" aria-label="A Star Water label pop-up: a booth with a pinboard of designs and a submission box">
      <defs>
        <clipPath id="popup-slot-clip">
          <rect x={0} y={0} width={BOOTH.width} height={SLOT_Y} />
        </clipPath>
      </defs>
      <path d={`M0,${GROUND} L${BOOTH.width},${GROUND}`} stroke="var(--color-line)" strokeWidth={4} />
      <Frame />
      <Pinboard delay={delay + 0.35} />
      <MarkerCup />
      <Table />
      <SubmissionBox />
      <DropIn delay={delay + 1.2} />
      <Pop delay={delay + 0.05}>
        <Canopy />
      </Pop>
    </svg>
  );
}
