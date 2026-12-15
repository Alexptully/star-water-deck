"use client";

import { motion } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { DrawPath, Pop, Reveal, useStill } from "@/components/deck/primitives";
import { config } from "@/content/config";
import { burst, hookVideo, ignite, oxygen, reborn, stardust } from "@/content/content";
import { asset } from "@/lib/asset";
import { ease, paced, pacedSpring } from "@/lib/motion";
import { sparklePath } from "@/lib/shapes";
import { DROP_PATH, STAR_CENTER, clusterTarget, clusters, dropDust, molecule, particles } from "./hook-data";
import { BottomHeadline } from "./parts";

const { x: CX, y: CY } = STAR_CENTER;

/** Thin rays of light around the newborn star, like a lens flare. */
const coronaRays = Array.from({ length: 8 }, (_, index) => {
  const angle = (index * Math.PI) / 4 + Math.PI / 8;
  const length = index % 2 === 0 ? 420 : 250;
  return `M${CX},${CY} L${Math.round(CX + Math.cos(angle) * length)},${Math.round(CY + Math.sin(angle) * length)}`;
});

export function IgniteSlide() {
  return (
    <>
      <svg viewBox="0 0 1920 1080" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <radialGradient id="ignite-halo">
            <stop offset="0%" stopColor="var(--color-gold)" stopOpacity="0.32" />
            <stop offset="100%" stopColor="var(--color-gold)" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx={CX} cy={CY} r={460} fill="url(#ignite-halo)" />
        {coronaRays.map((d, index) => (
          <DrawPath key={d} d={d} delay={0.1 + index * 0.04} seconds={0.9} stroke="var(--color-gold)" strokeOpacity={0.35} strokeWidth={2} />
        ))}
      </svg>
      <BottomHeadline text={ignite.headline} highlight={["billions"]} />
    </>
  );
}

function Swell({ still }: { still: boolean }) {
  if (still) return null;
  return (
    <>
      <defs>
        <radialGradient id="swell-fill">
          <stop offset="0%" stopColor="var(--color-gold-hot)" />
          <stop offset="60%" stopColor="var(--color-gold)" />
          <stop offset="100%" stopColor="var(--color-gold)" stopOpacity="0.55" />
        </radialGradient>
        <radialGradient id="swell-halo">
          <stop offset="30%" stopColor="var(--color-gold)" stopOpacity="0.45" />
          <stop offset="100%" stopColor="var(--color-gold)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <motion.circle
        cx={CX}
        cy={CY}
        fill="url(#swell-halo)"
        initial={{ r: 120, opacity: 0.8 }}
        animate={{ r: [120, 420, 460], opacity: [0.8, 1, 0] }}
        transition={{ duration: paced(0.95), times: [0, 0.75, 1], ease: "easeIn" }}
      />
      <motion.circle
        cx={CX}
        cy={CY}
        fill="url(#swell-fill)"
        initial={{ r: 40, opacity: 1 }}
        animate={{ r: [40, 170, 190], opacity: [1, 1, 0] }}
        transition={{ duration: paced(0.95), times: [0, 0.75, 1], ease: "easeIn" }}
      />
      <motion.circle
        cx={CX}
        cy={CY}
        fill="white"
        initial={{ r: 0, opacity: 0 }}
        animate={{ r: [0, 420], opacity: [0.95, 0] }}
        transition={{ duration: paced(0.55), delay: paced(0.7), ease: ease.drawn }}
      />
    </>
  );
}

export function BurstSlide() {
  const still = useStill();
  return (
    <>
      <svg viewBox="0 0 1920 1080" className="absolute inset-0 h-full w-full" aria-hidden>
        <Swell still={still} />
        <motion.circle
          cx={CX}
          cy={CY}
          fill="none"
          stroke="var(--color-gold)"
          strokeWidth={3}
          initial={still ? false : { r: 60, opacity: 0 }}
          animate={still ? { r: 900, opacity: 0.12 } : { r: [60, 950], opacity: [0.9, 0] }}
          transition={still ? { duration: 0 } : { duration: paced(1.5), delay: paced(0.72), ease: ease.drawn }}
        />
        {particles.map((particle, index) => (
          <motion.circle
            key={index}
            r={particle.r}
            fill={particle.color}
            initial={still ? false : { cx: CX, cy: CY, opacity: 0 }}
            animate={{ cx: particle.x, cy: particle.y, opacity: 0.9 }}
            transition={still ? { duration: 0 } : { duration: paced(particle.seconds), delay: paced(0.72), ease: ease.drawn }}
          />
        ))}
      </svg>
      <BottomHeadline text={burst.headline} highlight={["dies,"]} accent="pink" delay={0.4} />
    </>
  );
}

export function RebornSlide() {
  const still = useStill();
  return (
    <>
      <svg viewBox="0 0 1920 1080" className="absolute inset-0 h-full w-full" aria-hidden>
        {particles.map((particle, index) => {
          const goal = clusterTarget(particle, index);
          return (
            <motion.circle
              key={index}
              fill={particle.color}
              initial={still ? false : { cx: particle.x, cy: particle.y, r: particle.r, opacity: 0.9 }}
              animate={{ cx: goal.x, cy: goal.y, r: particle.r * 0.5, opacity: 0.55 }}
              transition={still ? { duration: 0 } : { duration: paced(1.1), delay: paced((index % 12) * 0.015), ease: ease.sweep }}
            />
          );
        })}
        {clusters.map((center, index) => (
          <Pop key={`${center.x}-${center.y}`} delay={0.95 + index * 0.08}>
            <circle cx={center.x} cy={center.y} r={44} fill="var(--color-gold)" opacity={0.16} />
            <path d={sparklePath(center.x, center.y, 30, 0.14)} fill="var(--color-gold-hot)" />
          </Pop>
        ))}
      </svg>
      <BottomHeadline text={reborn.headline} highlight={["new", "stars"]} />
    </>
  );
}

function Atom({ x, y, r, fill, letter, textFill, delay, from }: { x: number; y: number; r: number; fill: string; letter: string; textFill: string; delay: number; from: { x: number; y: number } }) {
  const still = useStill();
  return (
    <motion.g
      initial={still ? false : { x: from.x - x, y: from.y - y, opacity: 0 }}
      animate={{ x: 0, y: 0, opacity: 1 }}
      transition={still ? { duration: 0 } : { ...pacedSpring({ type: "spring", stiffness: 120, damping: 16 }), delay: paced(delay) }}
    >
      <circle cx={x} cy={y} r={r} fill={fill} />
      <text x={x} y={y + r * 0.34} textAnchor="middle" fontSize={r * 0.95} fontWeight={720} fill={textFill} style={{ fontFamily: "var(--font-display)" }}>
        {letter}
      </text>
    </motion.g>
  );
}

export function OxygenSlide() {
  const { o, h, oRadius, hRadius } = molecule;
  return (
    <>
      <svg viewBox="0 0 1920 1080" className="absolute inset-0 h-full w-full" aria-hidden>
        {h.map((atom) => (
          <DrawPath key={atom.x} d={`M${o.x},${o.y} L${atom.x},${atom.y}`} delay={0.75} seconds={0.4} stroke="var(--color-star)" strokeWidth={14} strokeLinecap="round" />
        ))}
        <Pop delay={0.05}>
          <circle cx={o.x} cy={o.y} r={oRadius + 40} fill="var(--color-gold)" opacity={0.14} />
        </Pop>
        <Atom x={o.x} y={o.y} r={oRadius} fill="var(--color-gold)" letter={oxygen.atoms.oxygen} textFill="var(--color-night)" delay={0} from={o} />
        <Atom x={h[0].x} y={h[0].y} r={hRadius} fill="var(--color-sky)" letter={oxygen.atoms.hydrogen} textFill="var(--color-ink)" delay={0.35} from={{ x: 560, y: h[0].y + 120 }} />
        <Atom x={h[1].x} y={h[1].y} r={hRadius} fill="var(--color-sky)" letter={oxygen.atoms.hydrogen} textFill="var(--color-ink)" delay={0.42} from={{ x: 1880, y: h[1].y + 120 }} />
      </svg>
      <BottomHeadline text={oxygen.headline} highlight={["star"]} accent="aqua" />
    </>
  );
}

export function StardustSlide() {
  const still = useStill();
  return (
    <>
      <svg viewBox="0 0 1920 1080" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <linearGradient id="drop-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-sky)" stopOpacity="0.08" />
            <stop offset="100%" stopColor="var(--color-orbit)" stopOpacity="0.35" />
          </linearGradient>
        </defs>
        <motion.path
          d={DROP_PATH}
          fill="url(#drop-fill)"
          initial={still ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={still ? { duration: 0 } : { duration: paced(0.6), delay: paced(0.2), ease: ease.drawn }}
        />
        <DrawPath d={DROP_PATH} seconds={0.8} fill="none" stroke="var(--color-sky)" strokeWidth={6} />
        {dropDust.map((dust, index) => (
          <path
            key={index}
            d={sparklePath(dust.x, dust.y, dust.r, 0.2)}
            fill="var(--color-gold)"
            className="twinkle"
            style={{ "--twinkle-low": 0.15, "--twinkle-high": 0.95, "--twinkle-period": `${dust.period}s`, "--twinkle-delay": `${dust.delay}s` } as CSSProperties}
          />
        ))}
      </svg>
      <BottomHeadline text={stardust.headline} highlight={["stardust"]} />
    </>
  );
}

/** Set once the presenter has pressed a key or clicked, so the film never plays to an empty room on page load. */
let presenterHasStarted = false;
if (typeof window !== "undefined") {
  const mark = () => {
    presenterHasStarted = true;
  };
  window.addEventListener("keydown", mark, { once: true });
  window.addEventListener("pointerdown", mark, { once: true });
}

function play(element: HTMLVideoElement) {
  element.currentTime = 0;
  element.play().catch(() => {
    // Browsers block sound until someone has clicked or pressed a key; fall back to playing muted.
    element.muted = true;
    void element.play();
  });
}

/**
 * The team's star life-cycle film, when it is set in config. It holds on its first frame
 * until the presenter starts (A or a click), then plays from the top; arriving on it later plays at once.
 */
/**
 * Our names come up on the dark ground under the film's last title ("Every drop of water is already
 * stardust"), centered under it, once the film reaches that title. They stay up until the slide changes.
 */
const CREDITS = { atSecond: 9.3, left: 760, top: 950, width: 1100 };

/** Everyone in the lineup, once each, in the order we speak: "Matt, Riya, Alex, Sophie and Jake". */
export function teamNames(): string {
  const names = [...new Set(config.lineup.map((turn) => turn.name))];
  return `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`;
}

/** The film's last title, for print, where a video would show only its black first frame. */
function FilmStill() {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={asset(config.hookVideoStill)} alt="The film's last title: Every drop of water is already stardust" className="absolute inset-0 h-full w-full object-cover" />;
}

export function HookVideoSlide() {
  const video = useRef<HTMLVideoElement>(null);
  const still = useStill();
  const [reachedTitle, setReachedTitle] = useState(false);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    if (presenterHasStarted) {
      play(element);
      return;
    }
    const start = () => {
      presenterHasStarted = true;
      play(element);
    };
    window.addEventListener("keydown", start, { once: true });
    window.addEventListener("pointerdown", start, { once: true });
    return () => {
      window.removeEventListener("keydown", start);
      window.removeEventListener("pointerdown", start);
    };
  }, []);

  return (
    <>
      {still ? <FilmStill /> : null}
      <video
        hidden={still}
        ref={video}
        src={asset(config.hookVideo)}
        className="absolute inset-0 h-full w-full bg-night object-cover"
        playsInline
        preload="auto"
        aria-label="The life of a star, a short film"
        onTimeUpdate={(event) => {
          if (event.currentTarget.currentTime >= CREDITS.atSecond) setReachedTitle(true);
        }}
        onEnded={() => setReachedTitle(true)}
      />
      <Reveal show={still || reachedTitle} rise={16} className="absolute text-center" style={{ left: CREDITS.left, top: CREDITS.top, width: CREDITS.width }}>
        <p className="type-heading text-star">
          <span className="text-star-muted">{`${hookVideo.credits} `}</span>
          {teamNames()}
        </p>
      </Reveal>
    </>
  );
}
