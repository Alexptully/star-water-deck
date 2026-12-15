"use client";

import { Bottle } from "@/components/brand/Bottle";
import { Portrait } from "@/components/brand/Portrait";
import { LabelArt } from "@/components/brand/LabelArt";
import { LaMap } from "@/components/brand/LaMap";
import { Logo } from "@/components/brand/Logo";
import { Wordmark } from "@/components/brand/Wordmark";
import type { CSSProperties } from "react";
import { GlintMark } from "@/components/deck/Glint";
import { Reveal, Words } from "@/components/deck/primitives";
import { config, hasAsset } from "@/content/config";
import { appendix, bottleBuild, brand, claire, contestDetail, labelPanels, marisol, mediaPlan, personaDetail, secondChances, sourcesSlide, teamSlide, type Persona } from "@/content/content";
import { sources } from "@/content/sources";
import { asset } from "@/lib/asset";
import { places } from "@/lib/la";
import { GLINT_PATH } from "@/lib/shapes";
import { Card, KeyValues, TopHeadline } from "./parts";

export function AppendixSlide() {
  return (
    <div className="absolute inset-0 flex items-center px-stage-x">
      <div>
        <Reveal rise={40}>
          <p className="type-hero text-star">{appendix.heading}</p>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="type-lead mt-16 text-star-muted">{appendix.line}</p>
        </Reveal>
      </div>
      <Reveal delay={0.3} className="ml-auto">
        <ul className="space-y-4">
          {appendix.contents.map((item) => (
            <li key={item} className="type-lead text-star">
              {item}
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}

function PersonaCard({ persona, photo, delay }: { persona: Persona; photo: string; delay: number }) {
  return (
    <Reveal delay={delay} rise={30} className="flex-1">
      <Card className="flex h-full gap-10">
        <Portrait src={photo} alt={`${persona.name}, ${persona.age}`} className="w-[216px] shrink-0 self-start" />
        <div>
          <p className="type-lead font-semibold text-star">{`${persona.name}, ${persona.age}`}</p>
          <p className="type-label mt-3 text-star-muted">{`${places[persona.place].name}. ${persona.work}.`}</p>
          <div className="mt-8">
            <KeyValues rows={persona.details} tone="card" delay={delay + 0.1} />
          </div>
        </div>
      </Card>
    </Reveal>
  );
}

export function PersonaDetailSlide() {
  return (
    <>
      <TopHeadline text={personaDetail.heading} />
      <div className="absolute inset-x-stage-x top-[230px] flex gap-10">
        <PersonaCard persona={marisol} photo={config.art.personaPhotos.marisol} delay={0.1} />
        <PersonaCard persona={claire} photo={config.art.personaPhotos.claire} delay={0.2} />
      </div>
    </>
  );
}

export function MediaPlanSlide() {
  return (
    <>
      <TopHeadline text={mediaPlan.heading} width={1700} />
      <Reveal delay={0.15} className="absolute inset-x-stage-x top-[260px]">
        <table className="w-full table-fixed border-collapse text-left">
          <thead>
            <tr>
              {mediaPlan.columns.map((column) => (
                <th key={column} className="type-label pb-5 text-gold">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {mediaPlan.rows.map((row) => (
              <tr key={row[0]} className="border-t border-line align-top">
                {row.map((cell, index) => (
                  <td key={cell} className={`py-5 pr-10 ${index === 0 ? "type-label text-star" : "type-caption text-star-muted"}`}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </Reveal>
    </>
  );
}

/** The text color for each pillar's accent: pink for the change a job brings, gold for the star a winner becomes. */
const PILLAR_ACCENT = { pink: "text-pink", gold: "text-gold" };

/** The deck's four-point star, as a list marker. */
function StarBullet({ className }: { className: string }) {
  return (
    <svg viewBox="-1 -1 2 2" aria-hidden className={`mt-[0.32em] size-[0.8em] shrink-0 ${className}`}>
      <path d={GLINT_PATH} fill="currentColor" />
    </svg>
  );
}

function Pillar({ pillar, delay }: { pillar: (typeof secondChances.pillars)[number]; delay: number }) {
  const accent = PILLAR_ACCENT[pillar.accent];
  return (
    <Reveal delay={delay} rise={30} className="flex-1">
      <Card className="h-full px-9 py-8">
        <p className={`type-label ${accent}`}>{pillar.label}</p>
        <p className="type-lead mt-1 font-semibold text-star">{pillar.title}</p>
        <ul className="mt-4 space-y-1.5">
          {pillar.points.map((point) => (
            <li key={point} className="type-caption flex gap-4 text-star-muted">
              <StarBullet className={accent} />
              {point}
            </li>
          ))}
        </ul>
      </Card>
    </Reveal>
  );
}

export function SecondChancesSlide() {
  const { purpose } = secondChances;
  return (
    <>
      <TopHeadline text={secondChances.heading} highlight={["Second", "Chances"]} accent="pink" width={1680} />
      <div className="absolute inset-x-stage-x top-[320px] flex gap-10">
        {secondChances.pillars.map((pillar, index) => (
          <Pillar key={pillar.label} pillar={pillar} delay={0.15 + index * 0.12} />
        ))}
      </div>
      <div className="absolute inset-x-stage-x bottom-[80px] flex items-end gap-16">
        <Reveal delay={0.4} rise={20} className="max-w-[1120px]">
          <p className="type-caption text-star-muted">
            <span className="font-bold text-gold">{purpose.label}</span> {purpose.text}
          </p>
        </Reveal>
        <Words as="p" text={purpose.close} highlight={["shine"]} delay={0.55} className="type-heading ml-auto text-right text-star" />
      </div>
    </>
  );
}

export function ContestDetailSlide() {
  return (
    <>
      <TopHeadline text={contestDetail.heading} />
      <div className="absolute top-[250px] left-stage-x max-w-[820px]">
        <KeyValues rows={contestDetail.steps} delay={0.15} tone="compact" />
      </div>
      <div className="absolute top-[150px] left-[1000px] w-[840px]">
        <LaMap stars={contestDetail.stars} labeled={contestDetail.labeled} delay={0} stagger={0.03} className="w-full" />
      </div>
    </>
  );
}

export function BottleBuildSlide() {
  const photo = config.art.bottlePhoto;
  return (
    <>
      <TopHeadline text={bottleBuild.heading} width={1420} />
      <div className="absolute top-[230px] left-[1420px] h-[780px]">
        {hasAsset(photo) ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={asset(photo)} alt="The glowing Star Water prototype" className="h-full w-auto object-contain" />
        ) : (
          <Bottle glow={0.85} className="h-full w-auto" />
        )}
      </div>
      <div className="absolute top-[250px] left-stage-x max-w-[1120px]">
        <KeyValues rows={bottleBuild.parts} delay={0.15} tone="compact" />
      </div>
    </>
  );
}

export function LabelPanelsSlide() {
  const panels = [
    { ...labelPanels.front, window: true },
    { ...labelPanels.back, window: false },
  ];
  return (
    <>
      <TopHeadline text={labelPanels.heading} />
      <div className="absolute inset-x-stage-x top-[240px] flex justify-center gap-24">
        {panels.map((panel, index) => (
          <Reveal key={panel.title} delay={0.1 + index * 0.12} rise={30} className="w-[720px]">
            <LabelArt showWindow={panel.window} palette={index === 0 ? "lemon" : "sky"} className="w-full shadow-paper" />
            <p className="type-label mt-6 text-star">{panel.title}</p>
            <p className="type-caption mt-1 text-star-muted">{panel.note}</p>
          </Reveal>
        ))}
      </div>
      <Reveal delay={0.4} className="absolute bottom-[110px] left-stage-x">
        <p className="type-caption text-star-faint">{labelPanels.print}</p>
      </Reveal>
    </>
  );
}

function Swatches() {
  return (
    <div className="flex gap-6">
      {brand.swatches.map((swatch) => (
        <div key={swatch.token}>
          <div className="h-24 w-28 rounded-2xl shadow-card" style={{ background: `var(${swatch.token})` }} />
          <p className="type-caption mt-3 text-star-muted">{swatch.name}</p>
        </div>
      ))}
    </div>
  );
}

export function BrandSlide() {
  return (
    <>
      <TopHeadline text={brand.heading} />
      <Reveal delay={0.1} className="absolute top-[250px] left-stage-x">
        <div className="flex h-[440px] w-[440px] items-center justify-center rounded-card bg-paper shadow-paper">
          <Logo surface="paper" className="h-[380px] w-[380px]" />
        </div>
        <div className="mt-8 flex justify-center">
          <Wordmark size="display" />
        </div>
      </Reveal>
      <div className="absolute top-[250px] left-[680px] max-w-[1120px]">
        <KeyValues rows={brand.pieces} delay={0.2} />
        <Reveal delay={0.45} className="mt-12">
          <Swatches />
        </Reveal>
        <Reveal delay={0.55} className="mt-10">
          <p className="type-label text-gold">{brand.rejectedLabel}</p>
          <p className="type-caption mt-2 text-star-faint line-through">{brand.rejected.join(", ")}</p>
          <p className="type-caption mt-4 text-star-muted">{brand.why}</p>
        </Reveal>
      </div>
    </>
  );
}

type Teammate = (typeof config.team)[number];

/** The team slide's star column: each mark is MARK pixels square, and the little stars ride a flat RING over it. */
const MARK = 120;
const RING = { centerY: 40, radiusX: 58, radiusY: 15, star: 22 };
const RING_PATH = `M${MARK / 2 - RING.radiusX},${RING.centerY} a${RING.radiusX},${RING.radiusY} 0 1,0 ${RING.radiusX * 2},0 a${RING.radiusX},${RING.radiusY} 0 1,0 -${RING.radiusX * 2},0 z`;
const RING_TINTS = ["var(--color-gold)", "var(--color-aqua)", "var(--color-pink)"];

/** How each kind of star is drawn with the deck's glint: lit with a halo, lit without one, or faded. */
const STAR_LOOK = {
  shining: { halo: true, tint: undefined, opacity: 1, flicker: false },
  dazed: { halo: false, tint: undefined, opacity: 0.9, flicker: false },
  flickering: { halo: false, tint: undefined, opacity: 0.9, flicker: true },
  dim: { halo: false, tint: "var(--color-star-faint)", opacity: 0.5, flicker: false },
} as const;

/** The cartoon "seeing stars" ring: small glints spaced evenly on a flat ring over the teammate's star. */
function SeeingStars({ count }: { count: number }) {
  if (count === 0) return null;
  const stars = Array.from({ length: count }, (_, index) => (
    <svg
      key={index}
      viewBox="-1 -1 2 2"
      width={RING.star}
      height={RING.star}
      aria-hidden
      className="orbit-dizzy absolute top-0 left-0"
      style={{ offsetPath: `path("${RING_PATH}")`, "--orbit-start": `${(index / count) * 100}%` } as CSSProperties}
    >
      <path d={GLINT_PATH} fill={RING_TINTS[index % RING_TINTS.length]} />
    </svg>
  ));
  return (
    <>
      <svg viewBox={`0 0 ${MARK} ${MARK}`} width={MARK} height={MARK} aria-hidden className="absolute inset-0">
        <ellipse cx={MARK / 2} cy={RING.centerY} rx={RING.radiusX} ry={RING.radiusY} fill="none" stroke="var(--color-star-faint)" strokeOpacity={0.35} strokeWidth={2} />
      </svg>
      {stars}
    </>
  );
}

function TeammateStar({ teammate }: { teammate: Teammate }) {
  const look = STAR_LOOK[teammate.star];
  return (
    <div className="relative shrink-0" style={{ width: MARK, height: MARK }}>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 scale-[0.5]" style={{ opacity: look.opacity }}>
        <div className={look.flicker ? "flicker" : undefined}>
          <GlintMark id={`teammate-${teammate.name}`} halo={look.halo} tint={look.tint} />
        </div>
      </div>
      <SeeingStars count={teammate.seeingStars} />
    </div>
  );
}

export function TeamSlide() {
  return (
    <>
      <TopHeadline text={teamSlide.heading} />
      <div className="absolute top-[250px] left-stage-x space-y-4">
        {config.team.map((teammate, index) => (
          <Reveal key={teammate.name} delay={0.1 + index * 0.08} rise={16} className="flex items-center gap-10">
            <TeammateStar teammate={teammate} />
            <p className="type-lead w-[220px] shrink-0 text-star">{teammate.name}</p>
            <p className="type-lead max-w-[1240px] text-star-muted">{teammate.status}</p>
          </Reveal>
        ))}
      </div>
      <Reveal delay={0.5} className="absolute bottom-[90px] left-stage-x">
        <p className="type-caption text-star-faint">{`${config.teamName}. ${config.event}, ${config.pitchDate}.`}</p>
      </Reveal>
    </>
  );
}

export function SourcesSlide() {
  return (
    <>
      <TopHeadline text={sourcesSlide.heading} />
      <ol className="absolute inset-x-stage-x top-[210px] h-[830px] columns-3 gap-x-12">
        {Object.entries(sources).map(([key, source], index) => (
          <Reveal key={key} delay={0.05 + index * 0.04} rise={12} className="mb-5 break-inside-avoid">
            <li>
              <p className="type-fine font-semibold text-star">{source.cite}</p>
              <p className="type-fine text-star-muted">{source.title}</p>
              {source.url ? <p className="type-fine break-all text-orbit-bright">{source.url}</p> : null}
            </li>
          </Reveal>
        ))}
      </ol>
    </>
  );
}
