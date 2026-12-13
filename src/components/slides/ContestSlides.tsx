"use client";

import { motion } from "motion/react";
import { CREDIT, LabelArt, PANEL } from "@/components/brand/LabelArt";
import { LaMap, mapToStage } from "@/components/brand/LaMap";
import { BOOTH, OPEN_SPOT, PopUp } from "@/components/brand/PopUp";
import { Reveal, Words, useStill } from "@/components/deck/primitives";
import { makeAStar, popUp, vote } from "@/content/content";
import { TopHeadline } from "./parts";

/* The guerrilla approach: label pop-ups, an LA-wide vote, and a signed winner. */

export const POPUP_BOX = { left: 310, top: 262, width: 1300 };
export const SIGNED_LABEL = { left: 960, top: 210, width: 820 };

/** The vote map fills the right of the stage; each design hangs on a pin above where it was drawn. */
export const VOTE_MAP = { left: 780, top: 40, width: 1080 };
const PIN = { cardWidth: 180, pad: 8, pointer: 14, head: 11, winnerScale: 1.3 };
const PIN_CARD_HEIGHT = Math.round((PIN.cardWidth * PANEL.height) / PANEL.width) + PIN.pad * 2;
const PIN_HEIGHT = PIN_CARD_HEIGHT + PIN.pointer + PIN.head;
const winningPin = vote.pins.find((pin) => pin.winner) ?? vote.pins[0];

/** The middle of the winning design's card once it has grown, on the stage: where the traveling star lands. */
export function voteWinnerOnStage() {
  const point = mapToStage(winningPin.place, VOTE_MAP);
  const cardMiddle = PIN_HEIGHT - PIN_CARD_HEIGHT / 2;
  return { x: point.x, y: Math.round(point.y - cardMiddle * PIN.winnerScale) };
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
      <TopHeadline text={popUp.headline} highlight={["pop-ups"]} accent="pink" width={1720} />
      <div className="absolute" style={{ left: POPUP_BOX.left, top: POPUP_BOX.top, width: POPUP_BOX.width }}>
        <PopUp className="block w-full" delay={0.1} />
      </div>
    </>
  );
}

/** How a pin looks once the vote settles: the winner grows, glows and gets a gold head; the rest step back. */
const PIN_LOOK = {
  winner: { scale: PIN.winnerScale, opacity: 1, card: "shadow-glow", head: "var(--color-gold)", layer: 2 },
  other: { scale: 1, opacity: 0.62, card: "", head: "var(--color-pink)", layer: 1 },
};

/**
 * One design on a map pin. Every pin pops up from its point, then the vote settles: the winner grows and
 * glows while the rest step back.
 */
function VotePin({ pin, index }: { pin: (typeof vote.pins)[number]; index: number }) {
  const still = useStill();
  const point = mapToStage(pin.place, VOTE_MAP);
  const look = PIN_LOOK[pin.winner ? "winner" : "other"];
  const settled = { scale: look.scale, opacity: look.opacity };
  const transition = { duration: 1.9, delay: 0.25 + index * 0.08, times: [0, 0.3, 0.62, 1], ease: "easeOut" as const };
  return (
    <motion.div
      className="absolute flex flex-col items-center"
      style={{ left: point.x - PIN.cardWidth / 2 - PIN.pad, top: point.y - PIN_HEIGHT, width: PIN.cardWidth + PIN.pad * 2, transformOrigin: "50% 100%", zIndex: look.layer }}
      initial={still ? false : { scale: 0, opacity: 0 }}
      animate={still ? settled : { scale: [0, 1, 1, settled.scale], opacity: [0, 1, 1, settled.opacity] }}
      transition={still ? { duration: 0 } : transition}
    >
      <div className={`w-full rounded-xl bg-paper shadow-paper ${look.card}`} style={{ padding: PIN.pad }}>
        <LabelArt palette={pin.palette} motif={pin.motif} showWindow={false} className="block w-full" />
      </div>
      <svg aria-hidden width={PIN.pointer * 2} height={PIN.pointer + PIN.head} viewBox={`0 0 ${PIN.pointer * 2} ${PIN.pointer + PIN.head}`} className="block overflow-visible">
        <path d={`M0,0 L${PIN.pointer * 2},0 L${PIN.pointer},${PIN.pointer} Z`} fill="var(--color-paper)" />
        <circle cx={PIN.pointer} cy={PIN.pointer + PIN.head / 2} r={PIN.head / 2 + 3} fill={look.head} stroke="var(--color-paper)" strokeWidth={3} />
      </svg>
    </motion.div>
  );
}

export function VoteSlide() {
  return (
    <>
      <div className="absolute top-0 bottom-0 left-stage-x flex max-w-[640px] items-center">
        <Words text={vote.headline} highlight={["winner"]} accent="aqua" className="type-title text-star" delay={0.1} />
      </div>
      <div className="absolute" style={{ left: VOTE_MAP.left, top: VOTE_MAP.top, width: VOTE_MAP.width }}>
        <LaMap className="block w-full" delay={0} tone="bold" />
      </div>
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
        <Words text={makeAStar.headline} highlight={["star"]} className="type-title text-star" delay={0.1} />
      </div>
      <Reveal delay={0.05} rise={30} className="absolute" style={{ left: SIGNED_LABEL.left, top: SIGNED_LABEL.top, width: SIGNED_LABEL.width }}>
        <LabelArt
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
