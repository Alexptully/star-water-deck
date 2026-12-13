"use client";

import { motion } from "motion/react";
import { BOTTLE, Bottle } from "@/components/brand/Bottle";
import { LabelArt, PANEL } from "@/components/brand/LabelArt";
import { LensDiagram } from "@/components/brand/LensDiagram";
import { Reveal, useStill } from "@/components/deck/primitives";
import { config, hasAsset } from "@/content/config";
import { glow, labels, lens, vote } from "@/content/content";
import { asset } from "@/lib/asset";
import { places } from "@/lib/la";
import { ease } from "@/lib/motion";
import { BottomHeadline, TopHeadline } from "./parts";

/** Where the bottle stands on the glow slide (its height in pixels). */
export const GLOW_BOTTLE = { left: 1120, top: 60, height: 920 };
export const LENS_DIAGRAM = { left: 560, top: 300, width: 1250 };
export const LABEL_GRID = { left: 360, top: 270, width: 380, gap: 40, columns: 3 };
export const VOTE_ROW = { left: 220, top: 340, width: 440, gap: 80 };

export function bottleLensOnStage(box: { left: number; top: number; height: number }) {
  const scale = box.height / BOTTLE.height;
  return { x: Math.round(box.left + BOTTLE.lens.x * scale), y: Math.round(box.top + BOTTLE.lens.y * scale) };
}

/** A real photo of the prototype, when the team has added one, in place of the drawing. */
function BottlePicture({ glowDelay }: { glowDelay: number }) {
  if (hasAsset(config.art.bottlePhoto)) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={asset(config.art.bottlePhoto)} alt="The glowing Star Water prototype" className="h-full w-auto object-contain" />;
  }
  return <Bottle glow={1} draw delay={glowDelay} className="h-full w-auto" />;
}

export function GlowSlide() {
  return (
    <>
      <div className="absolute" style={{ left: GLOW_BOTTLE.left, top: GLOW_BOTTLE.top, height: GLOW_BOTTLE.height }}>
        <BottlePicture glowDelay={0} />
      </div>
      <BottomHeadline text={glow.headline} highlight={["glows"]} delay={0.05} />
    </>
  );
}

export function LensSlide() {
  return (
    <>
      <TopHeadline text={lens.headline} highlight={["star"]} width={1200} />
      <div className="absolute" style={{ left: LENS_DIAGRAM.left, top: LENS_DIAGRAM.top, width: LENS_DIAGRAM.width }}>
        <LensDiagram className="w-full" delay={0.2} />
      </div>
    </>
  );
}

const panelHeight = (width: number) => (width * PANEL.height) / PANEL.width;

export function labelCell(index: number) {
  const { left, top, width, gap, columns } = LABEL_GRID;
  const column = index % columns;
  const row = Math.floor(index / columns);
  return { left: left + column * (width + gap), top: top + row * (panelHeight(width) + gap) };
}

export function LabelsSlide() {
  const team = config.art.labelFront;
  return (
    <>
      <TopHeadline text={labels.headline} highlight={["own"]} width={1720} />
      {labels.editions.map((edition, index) => {
        const cell = labelCell(index);
        return (
          <Reveal key={edition.place} delay={0.25 + index * 0.1} rise={30} className="absolute" style={{ left: cell.left, top: cell.top, width: LABEL_GRID.width }}>
            {hasAsset(team) && index === 0 ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={asset(team)} alt="Front label panel" className="w-full shadow-paper" />
            ) : (
              <LabelArt palette={edition.palette} motif={edition.motif} edition={places[edition.place].name} showWindow={false} className="w-full shadow-paper" />
            )}
          </Reveal>
        );
      })}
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
      <TopHeadline text={vote.headline} highlight={["winner"]} />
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
