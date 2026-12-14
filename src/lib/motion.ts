/** The deck's motion scale. Components pick from these and never invent their own curves or timings. */

/**
 * How long every slide animation runs, as a share of its designed length. 0.7 plays everything 30%
 * faster. It changes how fast things move, never how long auto-present holds a slide.
 */
export const TEMPO = 0.7;

/** A designed time in seconds, played at the deck's tempo. */
export function paced(seconds: number): number {
  return seconds * TEMPO;
}

type Spring = { type: "spring"; stiffness: number; damping: number; mass?: number };

/**
 * A spring played at the deck's tempo. A spring settles in a time set by the square root of
 * mass over stiffness, so stiffness scales by the tempo squared and damping by the tempo, which keeps
 * the same bounce.
 */
export function pacedSpring<T extends Spring>(spring: T): T {
  const speedUp = 1 / TEMPO;
  return { ...spring, stiffness: spring.stiffness * speedUp * speedUp, damping: spring.damping * speedUp };
}

export const ease = {
  drawn: [0.16, 1, 0.3, 1] as const,
  sweep: [0.65, 0, 0.35, 1] as const,
  exit: [0.5, 0, 0.75, 0] as const,
  rise: [0.22, 1, 0.36, 1] as const,
};

export const duration = {
  exit: 0.26,
  enter: 0.62,
  quick: 0.34,
  draw: 1.1,
  slow: 1.6,
};

/** Delay between words in a headline reveal, short enough that a 2 second slide reads in time. */
export const wordStagger = 0.045;

/** The traveling star rides this spring between slides. Its trail rides softer copies of it. */
export const glintSpring = pacedSpring({ type: "spring", stiffness: 150, damping: 21, mass: 0.9 });

export const STAGE_WIDTH = 1920;
export const STAGE_HEIGHT = 1080;
