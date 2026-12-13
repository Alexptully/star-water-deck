"use client";

import { motion } from "motion/react";
import { CREDIT, LabelArt, PANEL } from "@/components/brand/LabelArt";
import { BOOTH, OPEN_SPOT, PopUp } from "@/components/brand/PopUp";
import { Reveal, Words, useStill } from "@/components/deck/primitives";
import { makeAStar, popUp, vote } from "@/content/content";
import { places } from "@/lib/la";
import { ease } from "@/lib/motion";
import { TopHeadline } from "./parts";

/* The guerrilla approach: label pop-ups, a neighborhood vote, and a signed winner. */

export const POPUP_BOX = { left: 310, top: 262, width: 1300 };
export const VOTE_ROW = { left: 220, top: 340, width: 440, gap: 80 };
export const SIGNED_LABEL = { left: 960, top: 210, width: 820 };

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

function VoteBar({ fill, winner, delay }: { fill: number; winner: boolean; delay: number }) {
  const still = useStill();
  return (
    <div className="mt-8 h-4 w-full overflow-hidden rounded-pill bg-line" aria-hidden>
      <motion.div
        className={`h-full origin-left rounded-pill ${winner ? "bg-gold shadow-glow" : "bg-star-faint"}`}
        style={{ width: `${fill * 100}%` }}
        initial={still ? false : { scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={still ? { duration: 0 } : { duration: 0.9, delay, ease: ease.drawn }}
      />
    </div>
  );
}

export function VoteSlide() {
  return (
    <>
      <TopHeadline text={vote.headline} highlight={["winner"]} accent="aqua" />
      <Reveal delay={0.1} className="absolute left-stage-x" style={{ top: VOTE_ROW.top - 80 }}>
        <p className="type-label text-star-muted">{`${places[vote.place].name} ${vote.caption}`}</p>
      </Reveal>
      {vote.entries.map((entry, index) => (
        <div key={entry.motif} className="absolute" style={{ left: VOTE_ROW.left + index * (VOTE_ROW.width + VOTE_ROW.gap), top: VOTE_ROW.top, width: VOTE_ROW.width }}>
          <Reveal delay={0.1 + index * 0.08} rise={24}>
            <LabelArt palette={entry.palette} motif={entry.motif} showWindow={false} className={`w-full shadow-paper ${entry.winner ? "" : "opacity-60"}`} />
          </Reveal>
          <VoteBar fill={entry.fill} winner={entry.winner} delay={0.3 + index * 0.05} />
        </div>
      ))}
    </>
  );
}

/** The winning design from the vote, now carrying its designer's name. */
export function SignSlide() {
  const winner = vote.entries.find((entry) => entry.winner) ?? vote.entries[0];
  return (
    <>
      <div className="absolute top-0 bottom-0 left-stage-x flex max-w-[720px] items-center">
        <Words text={makeAStar.headline} highlight={["star"]} className="type-title text-star" delay={0.1} />
      </div>
      <Reveal delay={0.05} rise={30} className="absolute" style={{ left: SIGNED_LABEL.left, top: SIGNED_LABEL.top, width: SIGNED_LABEL.width }}>
        <LabelArt
          palette={winner.palette}
          motif={winner.motif}
          edition={places[vote.place].name}
          credit={makeAStar.credit}
          creditDelay={0.55}
          showWindow={false}
          className="w-full shadow-paper"
        />
      </Reveal>
    </>
  );
}
