"use client";

import { CONSTELLATION_BOX, Constellation, heartOf } from "@/components/brand/Constellation";
import { Pop, Reveal, Words } from "@/components/deck/primitives";
import type { SlideProps } from "@/components/deck/deckTypes";
import { claire, jobs, marisol, type Persona } from "@/content/content";
import { places } from "@/lib/la";
import { sparklePath } from "@/lib/shapes";

/** Where each persona's constellation sits on the stage. */
export const PERSONA_FIGURE = { left: 170, top: 150, scale: 1.55 };
export const JOBS_LIST = { left: 120, top: 690, rowHeight: 92 };

export function personaHeart(variant: "long" | "bob") {
  const heart = heartOf(variant);
  return { x: Math.round(PERSONA_FIGURE.left + heart.x * PERSONA_FIGURE.scale), y: Math.round(PERSONA_FIGURE.top + heart.y * PERSONA_FIGURE.scale) };
}

export function JobsSlide({ step }: SlideProps) {
  return (
    <>
      <div className="absolute top-[96px] left-stage-x max-w-[1500px]">
        <Words text={jobs.headline} highlight={["second", "chance"]} accent="pink" className="type-display text-star" delay={0.1} />
      </div>
      <ul className="absolute" style={{ left: JOBS_LIST.left, top: JOBS_LIST.top }}>
        {jobs.groups.map((group, index) => (
          <li key={group} className="flex items-center gap-6" style={{ height: JOBS_LIST.rowHeight }}>
            <svg viewBox="-20 -20 40 40" className="h-9 w-9 shrink-0" aria-hidden>
              <Pop show={step >= 1} delay={index * 0.12}>
                <path d={sparklePath(0, 0, 18, 0.18)} fill="var(--color-gold)" />
              </Pop>
            </svg>
            <Reveal show={step >= 1} delay={index * 0.12} rise={16}>
              <p className="type-lead text-star">{group}</p>
            </Reveal>
          </li>
        ))}
      </ul>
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
