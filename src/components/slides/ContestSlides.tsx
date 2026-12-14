"use client";

import { motion } from "motion/react";
import { CREDIT, LabelArt, PANEL } from "@/components/brand/LabelArt";
import { LaMap, mapToStage } from "@/components/brand/LaMap";
import { BOOTH, OPEN_SPOT, PopUp } from "@/components/brand/PopUp";
import { Reveal, Words, useStill } from "@/components/deck/primitives";
import { config } from "@/content/config";
import { makeAStar, popUp, vote } from "@/content/content";
import type { PlaceId } from "@/lib/la";
import { TopHeadline } from "./parts";
import { paced } from "@/lib/motion";

/* The guerrilla approach: label pop-ups, an LA-wide vote, and a signed winner. */

export const POPUP_BOX = { left: 310, top: 262, width: 1300 };
export const SIGNED_LABEL = { left: 960, top: 210, width: 820 };

/** The vote map fills the right of the stage; each design's card hangs near its pin, joined by a line. */
export const VOTE_MAP = { left: 780, top: 40, width: 1080 };
/** A pin's card: the design on the left, its designer on the right. */
const PIN = { cardWidth: 540, imageWidth: 220, pad: 12, gap: 20, head: 11, winnerScale: 1.06 };
const PIN_IMAGE_HEIGHT = Math.round((PIN.imageWidth * PANEL.height) / PANEL.width);
const PIN_CARD_HEIGHT = PIN_IMAGE_HEIGHT + PIN.pad * 2;
const winningPin = vote.pins.find((pin) => pin.winner) ?? vote.pins[0];

/**
 * Where each card sits on the stage (its top left). The designers' places are close together on the map,
 * so the cards spread out around them instead of stacking on their pins. A place without a spot gets its
 * card straight above the pin.
 */
const CARD_SPOTS: Partial<Record<PlaceId, { left: number; top: number }>> = {
  westwood: { left: 760, top: 120 },
  universityPark: { left: 1330, top: 250 },
  culverCity: { left: 1060, top: 640 },
};

type VotePinData = (typeof vote.pins)[number];

/** A pin's card box and its pin point on the stage, with the card grown to its settled size. */
function pinLayout(pin: VotePinData) {
  const point = mapToStage(pin.place, VOTE_MAP);
  const spot = CARD_SPOTS[pin.place] ?? { left: point.x - PIN.cardWidth / 2, top: point.y - PIN_CARD_HEIGHT - 40 };
  const scale = pin.winner ? PIN.winnerScale : 1;
  const center = { x: spot.left + PIN.cardWidth / 2, y: spot.top + PIN_CARD_HEIGHT / 2 };
  return { point, spot, scale, center };
}

/** Grows a point on a card away from the card's center by the card's settled scale. */
function grown(layout: ReturnType<typeof pinLayout>, x: number, y: number) {
  return { x: layout.center.x + (x - layout.center.x) * layout.scale, y: layout.center.y + (y - layout.center.y) * layout.scale };
}

/** The middle of the winning design, once its card has grown, on the stage: where the traveling star lands. */
export function voteWinnerOnStage() {
  const layout = pinLayout(winningPin);
  const middle = grown(layout, layout.spot.left + PIN.pad + PIN.imageWidth / 2, layout.spot.top + PIN.pad + PIN_IMAGE_HEIGHT / 2);
  return { x: Math.round(middle.x), y: Math.round(middle.y) };
}

/** The line from a card to its pin starts on the card edge that faces the pin, straight above or below it. */
function leaderStart(layout: ReturnType<typeof pinLayout>) {
  const x = Math.min(Math.max(layout.point.x, layout.spot.left + 40), layout.spot.left + PIN.cardWidth - 40);
  const below = layout.point.y > layout.center.y;
  return grown(layout, x, below ? layout.spot.top + PIN_CARD_HEIGHT : layout.spot.top);
}

/** The pop-up's open pin spot, on the stage. */
export function openSpotOnStage() {
  const scale = POPUP_BOX.width / BOOTH.width;
  return { x: Math.round(POPUP_BOX.left + OPEN_SPOT.x * scale), y: Math.round(POPUP_BOX.top + OPEN_SPOT.y * scale) };
}

/** Just right of the designer's name on the signed label, on the stage. */
export function creditOnStage() {
  const scale = SIGNED_LABEL.width / PANEL.width;
  return { x: Math.round(SIGNED_LABEL.left + CREDIT.star.x * scale), y: Math.round(SIGNED_LABEL.top + CREDIT.star.y * scale) };
}

export function PopUpSlide() {
  return (
    <>
      <TopHeadline text={popUp.headline} subline={popUp.subline} highlight={["star"]} width={1720} />
      <div className="absolute" style={{ left: POPUP_BOX.left, top: POPUP_BOX.top, width: POPUP_BOX.width }}>
        <PopUp className="block w-full" delay={0.1} />
      </div>
    </>
  );
}

/** How a pin looks once the vote settles: the winner grows, glows and gets a gold head; the rest step back. */
const PIN_LOOK = {
  winner: { opacity: 1, card: "shadow-glow", head: "var(--color-gold)", layer: 2 },
  other: { opacity: 0.8, card: "", head: "var(--color-pink)", layer: 1 },
};

function DesignerCard({ pin }: { pin: VotePinData }) {
  return (
    <div className="flex items-center" style={{ gap: PIN.gap }}>
      <div className="shrink-0" style={{ width: PIN.imageWidth }}>
        <LabelArt art={config.art.contestLabels[pin.label]} palette={pin.palette} motif={pin.motif} showWindow={false} className="block w-full" />
      </div>
      <div className="min-w-0">
        <p className="type-label text-ink">{`${pin.designer.name}, ${pin.designer.age}`}</p>
        <p className="type-caption font-semibold text-navy">{pin.designer.from}</p>
      </div>
    </div>
  );
}

/** The pin on the map and the line up (or down) to its card, drawn on the whole stage. */
function PinMark({ pin, index }: { pin: VotePinData; index: number }) {
  const still = useStill();
  const layout = pinLayout(pin);
  const look = PIN_LOOK[pin.winner ? "winner" : "other"];
  const start = leaderStart(layout);
  const delay = paced(0.25 + index * 0.12);
  return (
    <svg aria-hidden viewBox="0 0 1920 1080" className="pointer-events-none absolute inset-0 h-full w-full">
      <motion.line
        x1={start.x}
        y1={start.y}
        x2={layout.point.x}
        y2={layout.point.y}
        stroke="var(--color-paper)"
        strokeWidth={3}
        initial={still ? false : { pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: look.opacity }}
        transition={still ? { duration: 0 } : { duration: paced(0.5), delay: delay + paced(0.4) }}
      />
      <motion.circle
        cx={layout.point.x}
        cy={layout.point.y}
        r={PIN.head / 2 + 3}
        fill={look.head}
        stroke="var(--color-paper)"
        strokeWidth={3}
        initial={still ? false : { scale: 0 }}
        animate={{ scale: 1 }}
        transition={still ? { duration: 0 } : { duration: paced(0.4), delay }}
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
      />
    </svg>
  );
}

/**
 * One design and its designer on a card by its pin. Every card pops up, then the vote settles: the winner
 * grows and glows while the rest step back.
 */
function VotePin({ pin, index }: { pin: VotePinData; index: number }) {
  const still = useStill();
  const layout = pinLayout(pin);
  const look = PIN_LOOK[pin.winner ? "winner" : "other"];
  const settled = { scale: layout.scale, opacity: look.opacity };
  const transition = { duration: paced(1.9), delay: paced(0.25 + index * 0.12), times: [0, 0.3, 0.62, 1], ease: "easeOut" as const };
  return (
    <motion.div
      className={`absolute rounded-xl bg-paper shadow-paper ${look.card}`}
      style={{ left: layout.spot.left, top: layout.spot.top, width: PIN.cardWidth, padding: PIN.pad, zIndex: look.layer }}
      initial={still ? false : { scale: 0, opacity: 0 }}
      animate={still ? settled : { scale: [0, 1, 1, settled.scale], opacity: [0, 1, 1, settled.opacity] }}
      transition={still ? { duration: 0 } : transition}
    >
      <DesignerCard pin={pin} />
    </motion.div>
  );
}

/** Splits a headline after each full stop, so each sentence gets its own line. */
function sentences(text: string): string[] {
  return text.split(/(?<=\.) /);
}

export function VoteSlide() {
  return (
    <>
      <div className="absolute top-0 bottom-0 left-stage-x flex max-w-[820px] flex-col justify-center pt-[260px]">
        {sentences(vote.headline).map((sentence, index) => (
          <Words key={sentence} as={index === 0 ? "h2" : "p"} text={sentence} highlight={["Chosen"]} accent="aqua" className="type-title whitespace-nowrap text-star" delay={0.1 + index * 0.2} />
        ))}
      </div>
      <div className="absolute" style={{ left: VOTE_MAP.left, top: VOTE_MAP.top, width: VOTE_MAP.width }}>
        <LaMap className="block w-full" delay={0} tone="bold" />
      </div>
      {vote.pins.map((pin, index) => (
        <PinMark key={`${pin.place}-mark`} pin={pin} index={index} />
      ))}
      {vote.pins.map((pin, index) => (
        <VotePin key={pin.place} pin={pin} index={index} />
      ))}
    </>
  );
}

/** The winning design from the vote, now carrying its designer's name. */
export function SignSlide() {
  const winner = winningPin;
  return (
    <>
      <div className="absolute top-0 bottom-0 left-stage-x flex max-w-[720px] items-center">
        <Words text={makeAStar.headline} highlight={["shine"]} className="type-title text-star" delay={0.1} />
      </div>
      <Reveal delay={0.05} rise={30} className="absolute" style={{ left: SIGNED_LABEL.left, top: SIGNED_LABEL.top, width: SIGNED_LABEL.width }}>
        <LabelArt
          art={config.art.contestLabels[winner.label]}
          palette={winner.palette}
          motif={winner.motif}
          edition={makeAStar.creditLine}
          credit={makeAStar.credit}
          creditDelay={0.55}
          showWindow={false}
          className="w-full shadow-paper"
        />
      </Reveal>
    </>
  );
}
