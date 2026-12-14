"use client";

import { animate, motion, useMotionValue, useTransform, type SVGMotionProps } from "motion/react";
import { createContext, useContext, useEffect, type CSSProperties, type ReactNode } from "react";
import { duration, ease, paced, pacedSpring, wordStagger } from "@/lib/motion";

/* ---------------------------------------------------------------- Still mode (print) */

/** True when slides render at their end state with no motion, as in the print view. */
const StillContext = createContext(false);
export const StillProvider = StillContext.Provider;

export function useStill(): boolean {
  return useContext(StillContext);
}

/** Collapses a transition to nothing in still mode, so print shows each animation finished. */
export function timing(still: boolean, seconds: number, delay = 0, curve: readonly number[] = ease.drawn) {
  return still ? { duration: 0, delay: 0 } : { duration: paced(seconds), delay: paced(delay), ease: curve as [number, number, number, number] };
}

/* ---------------------------------------------------------------- Reveal */

type RevealProps = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  delay?: number;
  rise?: number;
  show?: boolean;
  blur?: boolean;
};

/** Lifts its children into place out of a soft blur, like a lens pulling focus. Every entrance goes through here. */
export function Reveal({ children, className, style, delay = 0, rise = 28, show = true, blur = true }: RevealProps) {
  const still = useStill();
  const hidden = { opacity: 0, y: rise, filter: blur ? "blur(10px)" : "blur(0px)" };
  const shown = { opacity: 1, y: 0, filter: "blur(0px)" };
  return (
    <motion.div
      className={className}
      style={style}
      initial={still ? false : hidden}
      animate={show ? shown : hidden}
      transition={timing(still, duration.enter, delay)}
    >
      {children}
    </motion.div>
  );
}

/* ---------------------------------------------------------------- Words */

/** The film colors one keyword per line: gold for stars and stardust, pink for change, aqua for water. */
export type Accent = "gold" | "pink" | "aqua";

const ACCENT_CLASS: Record<Accent, string> = { gold: "text-gold", pink: "text-pink", aqua: "text-aqua" };

type WordsProps = {
  text: string;
  className?: string;
  delay?: number;
  /** Words to tint in the accent color, matched without trailing punctuation ("light." matches "light"). */
  highlight?: string[];
  accent?: Accent;
  /** Words that take their own accent instead, such as "water" in aqua beside "light" in gold. */
  accents?: Record<string, Accent>;
  as?: "h1" | "h2" | "p";
};

/** A headline whose words rise one after another from behind a mask. Reads in under a second. */
function accentClass(word: string, highlight: string[], accent: Accent, accents: Record<string, Accent>): string {
  const bare = word.replace(/[.,!?;:]+$/, "");
  const own = accents[bare];
  if (own) return ACCENT_CLASS[own];
  return highlight.includes(bare) ? ACCENT_CLASS[accent] : "";
}

export function Words({ text, className, delay = 0, highlight = [], accent = "gold", accents = {}, as = "h2" }: WordsProps) {
  const still = useStill();
  const Tag = motion[as];
  const words = text.split(" ");
  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`} aria-hidden className="inline-block overflow-hidden pb-[0.12em] align-top">
          <motion.span
            className={`inline-block ${accentClass(word, highlight, accent, accents)}`}
            initial={still ? false : { y: "105%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={timing(still, 0.55, delay + index * wordStagger)}
          >
            {word}
          </motion.span>
          {index < words.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}

/* ---------------------------------------------------------------- DrawPath */

type DrawPathProps = Omit<SVGMotionProps<SVGPathElement>, "initial" | "animate" | "transition"> & {
  d: string;
  delay?: number;
  seconds?: number;
  show?: boolean;
};

/** An SVG path that draws itself in. Every line in every diagram arrives this way. */
export function DrawPath({ d, delay = 0, seconds = duration.draw, show = true, ...rest }: DrawPathProps) {
  const still = useStill();
  return (
    <motion.path
      d={d}
      initial={still ? false : { pathLength: 0, opacity: 0 }}
      animate={show ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
      transition={{ pathLength: timing(still, seconds, delay, ease.sweep), opacity: timing(still, 0.2, delay) }}
      {...rest}
    />
  );
}

/* ---------------------------------------------------------------- Pop */

type PopProps = { children: ReactNode; delay?: number; show?: boolean };

/** An SVG group that springs up from its own center: stars appearing, pins dropping. */
export function Pop({ children, delay = 0, show = true }: PopProps) {
  const still = useStill();
  return (
    <motion.g
      initial={still ? false : { scale: 0, opacity: 0 }}
      animate={show ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
      transition={still ? { duration: 0 } : { ...pacedSpring({ type: "spring", stiffness: 320, damping: 18 }), delay: paced(delay) }}
    >
      {children}
    </motion.g>
  );
}

/* ---------------------------------------------------------------- CountUp */

type CountUpProps = { from: number; to: number; seconds?: number; delay?: number; className?: string };

/** A number that rolls up to its value. Used for the year 2032. */
export function CountUp({ from, to, seconds = 0.9, delay = 0, className }: CountUpProps) {
  const still = useStill();
  const value = useMotionValue(still ? to : from);
  const shown = useTransform(value, (latest) => Math.round(latest).toString());

  useEffect(() => {
    if (still) return;
    const controls = animate(value, to, { duration: paced(seconds), delay: paced(delay), ease: ease.drawn });
    return () => controls.stop();
  }, [still, value, to, seconds, delay]);

  return (
    <motion.span className={className} aria-label={String(to)}>
      {shown}
    </motion.span>
  );
}

/* ---------------------------------------------------------------- Strike */

/**
 * A bold line that strikes through the text it sits over. It is tilted a little, like a slash drawn by
 * hand, and runs past both ends of the word so nobody misses it.
 */
export function Strike({ delay = 0, className }: { delay?: number; className?: string }) {
  const still = useStill();
  return (
    <motion.span
      aria-hidden
      className={`absolute top-1/2 left-[-5%] block h-[0.11em] w-[110%] origin-left -translate-y-1/2 -rotate-[4deg] rounded-pill ${className ?? ""}`}
      initial={still ? false : { scaleX: 0 }}
      animate={{ scaleX: 1 }}
      transition={timing(still, 0.6, delay, ease.sweep)}
    />
  );
}
