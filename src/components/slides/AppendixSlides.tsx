"use client";

import { Bottle } from "@/components/brand/Bottle";
import { Constellation } from "@/components/brand/Constellation";
import { LabelArt } from "@/components/brand/LabelArt";
import { LaMap } from "@/components/brand/LaMap";
import { Logo } from "@/components/brand/Logo";
import { Wordmark } from "@/components/brand/Wordmark";
import { Reveal } from "@/components/deck/primitives";
import { config, hasAsset } from "@/content/config";
import { appendix, bottleBuild, brand, claire, contestDetail, labelPanels, marisol, mediaPlan, personaDetail, sourcesSlide, teamSlide, type Persona } from "@/content/content";
import { sources } from "@/content/sources";
import { asset } from "@/lib/asset";
import { places } from "@/lib/la";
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

function PersonaCard({ persona, variant, delay }: { persona: Persona; variant: "long" | "bob"; delay: number }) {
  return (
    <Reveal delay={delay} rise={30} className="flex-1">
      <Card className="flex h-full gap-10">
        <Constellation variant={variant} className="h-[260px] w-[216px] shrink-0" delay={delay} />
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
        <PersonaCard persona={marisol} variant="long" delay={0.1} />
        <PersonaCard persona={claire} variant="bob" delay={0.2} />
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
          <p className="type-caption mt-4 text-star-faint">{brand.typeface}</p>
        </Reveal>
      </div>
    </>
  );
}

export function TeamSlide() {
  return (
    <>
      <TopHeadline text={teamSlide.heading} />
      <div className="absolute top-[280px] left-stage-x space-y-8">
        {config.team.map((member, index) => (
          <Reveal key={member.name} delay={0.1 + index * 0.06} rise={16} className="flex gap-12">
            <p className="type-lead w-[320px] text-gold">{member.name}</p>
            <p className="type-lead text-star">{member.made}</p>
          </Reveal>
        ))}
      </div>
      <Reveal delay={0.5} className="absolute bottom-[110px] left-stage-x">
        <p className="type-caption text-star-faint">{`${config.teamName}. ${config.event}, ${config.pitchDate}.`}</p>
      </Reveal>
    </>
  );
}

export function SourcesSlide() {
  return (
    <>
      <TopHeadline text={sourcesSlide.heading} />
      <ol className="absolute inset-x-stage-x top-[240px] space-y-6">
        {Object.entries(sources).map(([key, source], index) => (
          <Reveal key={key} delay={0.05 + index * 0.04} rise={12}>
            <li>
              <p className="type-label text-star">{source.cite}</p>
              <p className="type-caption text-star-muted">{source.title}</p>
              {source.url ? <p className="type-fine text-orbit-bright">{source.url}</p> : null}
            </li>
          </Reveal>
        ))}
      </ol>
    </>
  );
}
