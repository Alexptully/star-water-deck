"use client";

import { BOTTLE, Bottle } from "@/components/brand/Bottle";
import { LensDiagram } from "@/components/brand/LensDiagram";
import { Sunburst } from "@/components/brand/Sunburst";
import { config, hasAsset } from "@/content/config";
import { glow, lens } from "@/content/content";
import { asset } from "@/lib/asset";
import { BottomHeadline, TopHeadline } from "./parts";

/** Where the bottle stands on the glow slide (its height in pixels). */
export const GLOW_BOTTLE = { left: 1120, top: 60, height: 920 };
export const LENS_DIAGRAM = { left: 560, top: 300, width: 1250 };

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
  return <Bottle glow={1} lightUp delay={glowDelay} className="h-full w-auto" />;
}

export function GlowSlide() {
  const lensPoint = bottleLensOnStage(GLOW_BOTTLE);
  return (
    <>
      <Sunburst x={lensPoint.x} y={lensPoint.y} radius={560} delay={0.3} />
      <div className="absolute" style={{ left: GLOW_BOTTLE.left, top: GLOW_BOTTLE.top, height: GLOW_BOTTLE.height }}>
        <BottlePicture glowDelay={0} />
      </div>
      <BottomHeadline text={glow.headline} highlight={["light", "shine"]} delay={0.05} aboveSkyline />
    </>
  );
}

export function LensSlide() {
  return (
    <>
      <TopHeadline text={lens.headline} accents={{ light: "gold", water: "aqua" }} width={1200} />
      <div className="absolute" style={{ left: LENS_DIAGRAM.left, top: LENS_DIAGRAM.top, width: LENS_DIAGRAM.width }}>
        <LensDiagram className="w-full" delay={0.2} />
      </div>
    </>
  );
}
