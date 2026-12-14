"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { Logo, logoPointOnStage } from "@/components/brand/Logo";
import { Wordmark } from "@/components/brand/Wordmark";
import { CountUp, Reveal, Strike, timing, useStill } from "@/components/deck/primitives";
import { nickname, reframe, trust, year } from "@/content/content";
import { duration, ease, paced } from "@/lib/motion";

/** The tap-habits bar on the trust slide: one bar across the stage, each habit's share in proportion. */
export const HABITS_BAR = { left: 120, top: 700, width: 1680, height: 72, gap: 6 };
/** Where the logo sits on the name slide. */
export const NAME_LOGO = { left: 230, top: 230, size: 580 };
/**
 * The line that “Sewer water” stands on. The reframe slide starts with the phrase on the same line,
 * so it can turn into “Recycled” in place.
 */
export const STORY_LINE = { left: 120, top: 380 };
/** Where the traveling star lands at the end of “Reborn”, and when (it arrives with the word). */
export const REBORN_STAR = { x: 1000, y: 635, size: 56, delay: 1.65 };

/** When each part of the reframe happens, in seconds after the slide comes in. */
const REFRAME = { oldOut: 0.25, recycledIn: 0.5, strike: 1.0, crossedOut: 1.5, reborn: 1.5 };

export function YearSlide() {
  return (
    <div className="absolute inset-0 flex flex-col justify-center px-stage-x pb-16">
      <Reveal blur rise={40}>
        <CountUp from={year.countFrom} to={year.year} className="type-mega block text-star" />
      </Reveal>
      <Reveal delay={0.35} className="mt-10 max-w-[1300px]">
        <p className="type-lead text-star-muted">{year.caption}</p>
      </Reveal>
    </div>
  );
}

export function NicknameSlide() {
  return (
    <div className="absolute" style={STORY_LINE}>
      <Reveal rise={20} className="absolute bottom-full mb-6 whitespace-nowrap">
        <p className="type-lead text-star-muted">{nickname.caption}</p>
      </Reveal>
      <Reveal delay={0.25} rise={30}>
        <p className="type-display whitespace-nowrap text-star">{quoted(nickname.phrase)}</p>
      </Reveal>
    </div>
  );
}

function quoted(phrase: string): string {
  return `“${phrase}”`;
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
        transition={still ? { duration: 0 } : { duration: paced(0.7), delay: paced(0.5 + index * 0.12), ease: ease.drawn }}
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

/** Text that comes into focus (or goes out of focus), like eyes adjusting to see a thing differently. */
function Focus({ children, className, delay, out = false }: { children: string; className: string; delay: number; out?: boolean }) {
  const still = useStill();
  const sharp = { opacity: 1, filter: "blur(0px)" };
  const soft = { opacity: 0, filter: "blur(14px)" };
  return (
    <motion.p
      aria-hidden={out}
      className={className}
      initial={still ? false : out ? sharp : soft}
      animate={out ? soft : sharp}
      transition={timing(still, 0.55, delay, ease.sweep)}
    >
      {children}
    </motion.p>
  );
}

/** Steps a word back once it has been struck out, so the line through it stands out. */
function Fade({ children, to, delay }: { children: ReactNode; to: number; delay: number }) {
  const still = useStill();
  return (
    <motion.div initial={still ? false : { opacity: 1 }} animate={{ opacity: to }} transition={timing(still, 0.5, delay, ease.drawn)}>
      {children}
    </motion.div>
  );
}

/** A warm light that opens behind “Reborn”, the way a new star lights the cloud it was born in. */
function Bloom() {
  const still = useStill();
  return (
    <motion.div
      aria-hidden
      className="bloom-gold pointer-events-none absolute top-[-140px] left-[-260px] h-[540px] w-[1500px]"
      initial={still ? false : { opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={timing(still, duration.slow, REFRAME.reborn, ease.drawn)}
    />
  );
}

/**
 * “Sewer water” goes out of focus and “Recycled” (what the water was) sharpens in its place and is
 * struck out. Then “Reborn” (what it can become) rises in gold as the star comes back.
 */
export function ReframeSlide() {
  return (
    <div className="absolute" style={STORY_LINE}>
      <div className="relative">
        <Focus out delay={REFRAME.oldOut} className="type-display absolute top-0 left-0 whitespace-nowrap text-star">
          {quoted(nickname.phrase)}
        </Focus>
        <div className="type-display relative inline-block">
          <Fade to={0.5} delay={REFRAME.crossedOut}>
            <Focus delay={REFRAME.recycledIn} className="type-display text-star-faint">
              {reframe.oldWord}
            </Focus>
          </Fade>
          <Strike delay={REFRAME.strike} className="bg-pink shadow-strike" />
        </div>
      </div>
      <div className="relative mt-4">
        <Bloom />
        <Reveal delay={REFRAME.reborn} rise={60} className="relative">
          <p className="type-hero text-gold">{reframe.newWord}</p>
        </Reveal>
      </div>
    </div>
  );
}

const logoTipInBox = (() => {
  const tip = logoPointOnStage(NAME_LOGO);
  return `${tip.x - NAME_LOGO.left}px ${tip.y - NAME_LOGO.top}px`;
})();

/** The logo opens out of the star's tip, where the traveling star lands, as the mark draws itself. */
function LogoFromStar() {
  const still = useStill();
  return (
    <motion.div
      className="absolute"
      style={{ left: NAME_LOGO.left, top: NAME_LOGO.top, width: NAME_LOGO.size, height: NAME_LOGO.size }}
      initial={still ? false : { clipPath: `circle(0px at ${logoTipInBox})` }}
      animate={{ clipPath: `circle(${NAME_LOGO.size * 1.3}px at ${logoTipInBox})` }}
      transition={timing(still, duration.draw, 0.3, ease.drawn)}
    >
      <Logo className="h-full w-full" delay={0.3} />
    </motion.div>
  );
}

export function NameSlide() {
  return (
    <>
      <LogoFromStar />
      <Reveal delay={0.85} rise={40} className="absolute top-[300px] left-[930px]">
        <Wordmark size="hero" />
      </Reveal>
    </>
  );
}
