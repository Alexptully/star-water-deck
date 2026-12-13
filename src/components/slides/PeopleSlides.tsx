"use client";

import { CONSTELLATION_BOX, Constellation, heartOf } from "@/components/brand/Constellation";
import { DrawPath, Pop, Reveal } from "@/components/deck/primitives";
import type { SlideProps } from "@/components/deck/deckTypes";
import { claire, jobs, marisol, type Persona } from "@/content/content";
import { places } from "@/lib/la";
import { sparklePath } from "@/lib/shapes";
import { TopHeadline } from "./parts";

/** Where each persona's constellation sits on the stage. */
export const PERSONA_FIGURE = { left: 170, top: 150, scale: 1.55 };
/**
 * The people who bottle Star Water, drawn as four stars that rise left to right above the skyline,
 * joined like a constellation. Each star is its center on the stage; its name sits under it.
 */
export const JOBS_STARS = [
  { x: 330, y: 560 },
  { x: 750, y: 505 },
  { x: 1170, y: 450 },
  { x: 1590, y: 395 },
];
const JOBS_NAME_WIDTH = 380;

export function personaHeart(variant: "long" | "bob") {
  const heart = heartOf(variant);
  return { x: Math.round(PERSONA_FIGURE.left + heart.x * PERSONA_FIGURE.scale), y: Math.round(PERSONA_FIGURE.top + heart.y * PERSONA_FIGURE.scale) };
}

function JobsConstellation({ show }: { show: boolean }) {
  const d = JOBS_STARS.map((star, index) => `${index === 0 ? "M" : "L"}${star.x},${star.y}`).join(" ");
  return (
    <svg aria-hidden viewBox="0 0 1920 1080" className="pointer-events-none absolute inset-0 h-full w-full">
      <DrawPath d={d} show={show} seconds={1.1} fill="none" stroke="var(--color-star-faint)" strokeWidth={3} strokeDasharray="2 14" strokeLinecap="round" />
      {JOBS_STARS.map((star, index) => (
        <Pop key={star.x} show={show} delay={0.15 + index * 0.18}>
          <circle cx={star.x} cy={star.y} r={46} fill="var(--color-gold)" opacity={0.16} />
          <path d={sparklePath(star.x, star.y, 30, 0.18)} fill="var(--color-gold)" />
        </Pop>
      ))}
    </svg>
  );
}

export function JobsSlide({ step }: SlideProps) {
  const showPeople = step >= 1;
  return (
    <>
      <TopHeadline text={jobs.headline} highlight={["second", "chance"]} accent="pink" width={1500} />
      <JobsConstellation show={showPeople} />
      {jobs.groups.map((group, index) => {
        const star = JOBS_STARS[index];
        return (
          <Reveal key={group} show={showPeople} delay={0.25 + index * 0.18} rise={16} className="absolute text-center" style={{ left: star.x - JOBS_NAME_WIDTH / 2, top: star.y + 52, width: JOBS_NAME_WIDTH }}>
            <p className="type-lead text-balance text-star">{group}</p>
          </Reveal>
        );
      })}
    </>
  );
}

function PersonaSlide({ persona, variant }: { persona: Persona; variant: "long" | "bob" }) {
  const size = { width: CONSTELLATION_BOX.width * PERSONA_FIGURE.scale, height: CONSTELLATION_BOX.height * PERSONA_FIGURE.scale };
  return (
    <>
      <div className="absolute" style={{ left: PERSONA_FIGURE.left, top: PERSONA_FIGURE.top, ...size }}>
        <Constellation variant={variant} className="h-full w-full" />
      </div>
      <div className="absolute top-[200px] left-[920px] max-w-[880px]">
        <Reveal rise={30}>
          <p className="type-display text-star">{`${persona.name}, ${persona.age}`}</p>
        </Reveal>
        <Reveal delay={0.12} rise={20}>
          <p className="type-lead mt-6 text-gold">{places[persona.place].name}</p>
        </Reveal>
        <Reveal delay={0.2} rise={20}>
          <p className="type-lead mt-3 text-star-muted">{persona.work}</p>
        </Reveal>
        <Reveal delay={0.4} rise={30}>
          <p className="type-title mt-16 text-star">{persona.belief}</p>
        </Reveal>
      </div>
    </>
  );
}

export function MarisolSlide() {
  return <PersonaSlide persona={marisol} variant="long" />;
}

export function ClaireSlide() {
  return <PersonaSlide persona={claire} variant="bob" />;
}
