"use client";

import { motion } from "motion/react";
import { Logo } from "@/components/brand/Logo";
import { Wordmark } from "@/components/brand/Wordmark";
import { CountUp, Reveal, Strike, useStill } from "@/components/deck/primitives";
import { nickname, reframe, trust, year } from "@/content/content";
import { ease } from "@/lib/motion";

/** The tap-habits bar on the trust slide: one bar across the stage, each habit's share in proportion. */
export const HABITS_BAR = { left: 120, top: 700, width: 1680, height: 72, gap: 6 };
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
      <Reveal rise={20}>
        <p className="type-lead text-star-muted">{nickname.caption}</p>
      </Reveal>
      <Reveal delay={0.25} rise={30} className="mt-8">
        <p className="type-display relative inline-block text-star">
          {`“${nickname.phrase}”`}
          <Strike delay={0.95} className="bg-gold" />
        </p>
      </Reveal>
    </div>
  );
}

const habitTotal = trust.habits.reduce((sum, habit) => sum + habit.share, 0);
const usableWidth = HABITS_BAR.width - HABITS_BAR.gap * (trust.habits.length - 1);

/** Where each habit's segment starts and how wide it is, in stage pixels. */
const segments = trust.habits.map((habit, index) => {
  const before = trust.habits.slice(0, index).reduce((sum, earlier) => sum + earlier.share, 0);
  return {
    ...habit,
    left: HABITS_BAR.left + (before / habitTotal) * usableWidth + index * HABITS_BAR.gap,
    width: (habit.share / habitTotal) * usableWidth,
  };
});

type Segment = (typeof segments)[number];

function HabitLabel({ segment, index }: { segment: Segment; index: number }) {
  const last = index === segments.length - 1;
  return (
    <Reveal delay={0.7 + index * 0.12} rise={10} className={`mt-4 whitespace-nowrap ${last ? "absolute right-0 text-right" : ""}`}>
      <p className="type-label text-star-muted">{`${segment.share}% ${segment.label}`}</p>
    </Reveal>
  );
}

/**
 * Our habit (straight from the tap) is the saturated mark, in the same aqua as the big number, so it needs
 * no label of its own; the rest stay muted and are labeled under the bar.
 */
function HabitSegment({ segment, index }: { segment: Segment; index: number }) {
  const still = useStill();
  return (
    <div className="absolute" style={{ left: segment.left, top: HABITS_BAR.top, width: segment.width }}>
      <motion.div
        className={`origin-left rounded-md ${segment.ours ? "bg-aqua shadow-glow" : "bg-line"}`}
        style={{ height: HABITS_BAR.height }}
        initial={still ? false : { scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={still ? { duration: 0 } : { duration: 0.7, delay: 0.5 + index * 0.12, ease: ease.drawn }}
      />
      {segment.ours ? null : <HabitLabel segment={segment} index={index} />}
    </div>
  );
}

export function TrustSlide() {
  return (
    <>
      <div className="absolute top-[150px] left-stage-x">
        <Reveal blur rise={40}>
          <p className="type-mega text-aqua">
            <CountUp from={0} to={trust.share} />%
          </p>
        </Reveal>
        <Reveal delay={0.3} className="mt-2 max-w-[1600px]">
          <p className="type-lead text-star-muted">{trust.caption}</p>
        </Reveal>
      </div>
      {segments.map((segment, index) => (
        <HabitSegment key={segment.label} segment={segment} index={index} />
      ))}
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
