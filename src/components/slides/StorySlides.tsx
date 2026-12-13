"use client";

import { LaMap } from "@/components/brand/LaMap";
import { Logo } from "@/components/brand/Logo";
import { Wordmark } from "@/components/brand/Wordmark";
import { CountUp, Reveal, Strike, Words } from "@/components/deck/primitives";
import { nickname, reframe, trust, year } from "@/content/content";

/** Where the map sits on the trust slide, shared with the slide registry for the star's landing spot. */
export const TRUST_MAP = { left: 820, top: 70, width: 1000 };
/** Where the logo sits on the name slide. */
export const NAME_LOGO = { left: 230, top: 230, size: 580 };

export function YearSlide() {
  return (
    <div className="absolute inset-0 flex flex-col justify-center px-stage-x pb-16">
      <Reveal blur rise={40}>
        <CountUp from={year.countFrom} to={year.year} className="type-mega block text-star" />
      </Reveal>
      <Reveal delay={0.35} className="mt-10 max-w-[1150px]">
        <p className="type-lead text-star-muted">{year.caption}</p>
      </Reveal>
    </div>
  );
}

export function NicknameSlide() {
  return (
    <div className="absolute inset-0 flex flex-col justify-center px-stage-x pb-10">
      <Reveal rise={30}>
        <p className="type-display relative inline-block text-star">
          {`“${nickname.phrase}”`}
          <Strike delay={0.75} className="bg-gold" />
        </p>
      </Reveal>
      <Reveal delay={0.3} className="mt-12">
        <p className="type-lead text-star-muted">{nickname.caption}</p>
      </Reveal>
    </div>
  );
}

export function TrustSlide() {
  return (
    <>
      <div className="absolute top-0 bottom-0 left-stage-x flex max-w-[720px] items-center">
        <Words text={trust.headline} className="type-title text-star" delay={0.1} />
      </div>
      <div className="absolute" style={{ left: TRUST_MAP.left, top: TRUST_MAP.top, width: TRUST_MAP.width }}>
        <LaMap dimmed={trust.dimmed} labeled={trust.labeled} className="w-full" />
      </div>
    </>
  );
}

export function ReframeSlide() {
  return (
    <div className="absolute inset-0 flex flex-col justify-center px-stage-x pb-10">
      <Reveal rise={20}>
        <p className="type-display relative inline-block text-star-faint">
          {reframe.oldWord}
          <Strike delay={0.35} className="bg-star-muted" />
        </p>
      </Reveal>
      <Reveal delay={0.7} rise={60}>
        <p className="type-hero mt-4 text-gold">{reframe.newWord}</p>
      </Reveal>
    </div>
  );
}

export function NameSlide() {
  return (
    <>
      <div className="absolute" style={{ left: NAME_LOGO.left, top: NAME_LOGO.top, width: NAME_LOGO.size, height: NAME_LOGO.size }}>
        <Logo className="h-full w-full" />
      </div>
      <Reveal delay={0.55} rise={40} className="absolute top-[300px] left-[930px]">
        <Wordmark size="hero" />
      </Reveal>
    </>
  );
}
