"use client";

import { Bottle } from "@/components/brand/Bottle";
import { Logo } from "@/components/brand/Logo";
import { Sunburst } from "@/components/brand/Sunburst";
import { Wordmark } from "@/components/brand/Wordmark";
import { Reveal, Words } from "@/components/deck/primitives";
import { bottleLensOnStage } from "@/components/slides/ProductSlides";
import { teamNames } from "@/components/slides/HookSlides";
import { config } from "@/content/config";
import { close, end } from "@/content/content";

export const CLOSE_BOTTLE = { left: 1230, top: 70, height: 900 };
export const END_LOGO = { left: 300, top: 250, size: 520 };

export function CloseSlide() {
  const lensPoint = bottleLensOnStage(CLOSE_BOTTLE);
  return (
    <>
      <Sunburst x={lensPoint.x} y={lensPoint.y} radius={600} delay={0.2} />
      <div className="absolute" style={CLOSE_BOTTLE}>
        <Bottle glow={1} className="h-full w-auto" />
      </div>
      <div className="absolute top-0 bottom-0 left-stage-x flex max-w-[1000px] items-center pb-10">
        <Words text={close.line} highlight={["water,", "life"]} className="type-display text-star" delay={0.1} />
      </div>
    </>
  );
}

/** The opening title: the mark, our group number and our names. */
export function TitleSlide() {
  return (
    <>
      <div className="absolute" style={{ left: END_LOGO.left, top: END_LOGO.top, width: END_LOGO.size, height: END_LOGO.size }}>
        <Logo className="h-full w-full" delay={0} />
      </div>
      <div className="absolute top-[250px] left-[960px]">
        <Reveal delay={0.25} rise={30}>
          <Wordmark size="hero" />
        </Reveal>
        <Reveal delay={0.45} rise={20}>
          <p className="type-title mt-12 text-gold">{config.group}</p>
        </Reveal>
        <Reveal delay={0.6} rise={20} className="mt-8 max-w-[840px]">
          <p className="type-lead text-star">{teamNames()}</p>
          <p className="type-caption mt-4 text-star-muted">{`${config.event}. ${config.pitchDate}.`}</p>
        </Reveal>
      </div>
    </>
  );
}

export function EndSlide() {
  return (
    <>
      <div className="absolute" style={{ left: END_LOGO.left, top: END_LOGO.top, width: END_LOGO.size, height: END_LOGO.size }}>
        <Logo className="h-full w-full" delay={0} />
      </div>
      <div className="absolute top-[300px] left-[960px]">
        <Reveal delay={0.25} rise={30}>
          <Wordmark size="hero" />
        </Reveal>
        <Reveal delay={0.5} rise={20}>
          <p className="type-lead mt-12 text-gold">{end.tagline}</p>
        </Reveal>
        <Reveal delay={0.7} className="mt-6 max-w-[760px]">
          <p className="type-caption text-star-muted">{`${config.teamName}: ${config.team.map((member) => member.name).join(", ")}. ${config.event}, ${config.pitchDate}.`}</p>
        </Reveal>
      </div>
    </>
  );
}
