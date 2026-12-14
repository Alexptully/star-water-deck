"use client";

import { PORTRAIT_RATIO, Portrait } from "@/components/brand/Portrait";
import { DrawPath, Pop, Reveal } from "@/components/deck/primitives";
import type { SlideProps } from "@/components/deck/deckTypes";
import { config } from "@/content/config";
import { claire, jobs, marisol, type Persona } from "@/content/content";
import { places } from "@/lib/la";
import { sparklePath } from "@/lib/shapes";
import { TopHeadline } from "./parts";

/** Where each persona's photo sits on the stage. */
const PERSONA_PHOTO = { left: 190, top: 170, height: 740 };
/** The traveling star lands on the top right corner of the photo. */
export const PERSONA_STAR = { x: Math.round(PERSONA_PHOTO.left + PERSONA_PHOTO.height * PORTRAIT_RATIO), y: PERSONA_PHOTO.top };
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
      <TopHeadline text={jobs.headline} subline={jobs.subline} highlight={["Second", "chances"]} accent="pink" width={1720} />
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

function PersonaSlide({ persona, photo }: { persona: Persona; photo: string }) {
  return (
    <>
      <Reveal rise={40} className="absolute" style={PERSONA_PHOTO}>
        <Portrait src={photo} alt={`${persona.name}, ${persona.age}`} className="h-full" />
      </Reveal>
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
  return <PersonaSlide persona={marisol} photo={config.art.personaPhotos.marisol} />;
}

export function ClaireSlide() {
  return <PersonaSlide persona={claire} photo={config.art.personaPhotos.claire} />;
}
