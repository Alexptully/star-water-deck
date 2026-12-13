import { between, round, seeded } from "@/lib/random";

/** Where the star lives and dies on the stage during the opening. */
export const STAR_CENTER = { x: 1180, y: 450 };

export type Particle = { x: number; y: number; r: number; color: string; seconds: number; cluster: number };

const colors = ["var(--color-gold)", "var(--color-gold-hot)", "var(--color-sky)", "var(--color-star)"];

/** The new stars that form from the dust, and where the traveling star lands among them. */
export const clusters = [
  { x: 820, y: 290 },
  { x: 1060, y: 620 },
  { x: 1400, y: 320 },
  { x: 1620, y: 640 },
  { x: 1230, y: 150 },
  { x: 1500, y: 860 },
];
export const LANDING_CLUSTER = 2;

/** The dust a dying star throws off: the same 120 particles end the burst and start the rebirth. */
/** How far a particle can fly in a direction before leaving the area right of the headline. */
function room(angle: number): number {
  const bounds = { left: 600, right: 1880, top: 40, bottom: 1040 };
  const dx = Math.cos(angle);
  const dy = Math.sin(angle) * 0.8;
  const limitX = dx > 0 ? (bounds.right - STAR_CENTER.x) / dx : (bounds.left - STAR_CENTER.x) / dx;
  const limitY = dy > 0 ? (bounds.bottom - STAR_CENTER.y) / dy : (bounds.top - STAR_CENTER.y) / dy;
  return Math.min(limitX, limitY);
}

/** The dust a dying star throws off: the same 120 particles end the burst and start the rebirth. */
export const particles: Particle[] = (() => {
  const random = seeded(1054);
  return Array.from({ length: 120 }, (_, index) => {
    const angle = between(random, 0, Math.PI * 2);
    const distance = Math.min(170 + Math.pow(random(), 0.7) * 780, room(angle) * between(random, 0.55, 0.98));
    return {
      x: round(STAR_CENTER.x + Math.cos(angle) * distance),
      y: round(STAR_CENTER.y + Math.sin(angle) * distance * 0.8),
      r: round(between(random, 1.6, 5.2)),
      color: colors[index % colors.length],
      seconds: round(between(random, 1.2, 2), 2),
      cluster: index % clusters.length,
    };
  });
})();

/** A particle's resting place inside its new star. */
export function clusterTarget(particle: Particle, index: number): { x: number; y: number } {
  const center = clusters[particle.cluster];
  const angle = index * 2.399;
  const spread = 10 + (index % 5) * 7;
  return { x: round(center.x + Math.cos(angle) * spread), y: round(center.y + Math.sin(angle) * spread) };
}

/** A water molecule: one oxygen and two hydrogens at the 104.5 degree bond angle. */
export const molecule = (() => {
  const bond = 235;
  const half = (104.5 / 2) * (Math.PI / 180);
  const o = { x: STAR_CENTER.x, y: STAR_CENTER.y - 30 };
  return {
    o,
    oRadius: 150,
    hRadius: 92,
    h: [
      { x: round(o.x - bond * Math.sin(half)), y: round(o.y + bond * Math.cos(half)) },
      { x: round(o.x + bond * Math.sin(half)), y: round(o.y + bond * Math.cos(half)) },
    ],
  };
})();

/** A drop of water, point up, centered on the star. */
export const DROP_PATH = `M${STAR_CENTER.x},150 C${STAR_CENTER.x + 20},210 ${STAR_CENTER.x + 200},420 ${STAR_CENTER.x + 200},570 A200,200 0 1,1 ${STAR_CENTER.x - 200},570 C${STAR_CENTER.x - 200},420 ${STAR_CENTER.x - 20},210 ${STAR_CENTER.x},150 Z`;

/** Dust that drifts inside the drop. */
export const dropDust = (() => {
  const random = seeded(77);
  return Array.from({ length: 34 }, () => ({
    x: round(between(random, STAR_CENTER.x - 150, STAR_CENTER.x + 150)),
    y: round(between(random, 470, 720)),
    r: round(between(random, 3, 9)),
    period: round(between(random, 2, 4.5)),
    delay: round(between(random, -4, 0)),
  }));
})();
