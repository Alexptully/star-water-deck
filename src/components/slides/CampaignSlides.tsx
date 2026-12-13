"use client";

import { BookmarkSimple, ChatCircle, Heart, MusicNotes, ShareFat } from "@phosphor-icons/react";
import { Bottle } from "@/components/brand/Bottle";
import { Constellation } from "@/components/brand/Constellation";
import { LabelArt } from "@/components/brand/LabelArt";
import { LaMap } from "@/components/brand/LaMap";
import { Phone } from "@/components/brand/Phone";
import { Poster } from "@/components/brand/Poster";
import { Sidewalk } from "@/components/brand/Sidewalk";
import { Pop, Reveal, Words } from "@/components/deck/primitives";
import { config, hasAsset } from "@/content/config";
import { launch, placementLabels, printAd, sidewalk, social, walk } from "@/content/content";
import { asset } from "@/lib/asset";
import { sparklePath } from "@/lib/shapes";
import { KeyValues, TopHeadline } from "./parts";

export const POSTER_BOX = { left: 250, top: 80 };
export const PHONES = [
  { left: 190, top: 110, rotate: -4 },
  { left: 650, top: 150, rotate: 4 },
];
export const SIDEWALK_BOX = { left: 310, top: 250, width: 1300 };
export const WALK_MAP = { left: 840, top: 60, width: 1000 };
export const TIMELINE = { left: 220, right: 1500, y: 560 };

function CampaignHeading({ heading, where, when, left }: { heading: string; where: string; when: string; left: number }) {
  return (
    <div className="absolute top-[180px] max-w-[760px]" style={{ left }}>
      <Words text={heading} className="type-display text-star" delay={0.1} />
      <div className="mt-14">
        <KeyValues
          delay={0.3}
          rows={[
            { label: placementLabels.where, value: where },
            { label: placementLabels.when, value: when },
          ]}
        />
      </div>
    </div>
  );
}

export function PrintSlide() {
  return (
    <>
      <Reveal rise={40} className="absolute" style={POSTER_BOX}>
        <Poster />
      </Reveal>
      <CampaignHeading heading={printAd.heading} where={printAd.where} when={printAd.when} left={1010} />
    </>
  );
}

function StoryScreen() {
  const icons = [Heart, ChatCircle, BookmarkSimple, ShareFat];
  return (
    <div className="relative flex h-full flex-col bg-night px-7 pt-20 pb-9">
      <p className="self-start rounded-pill bg-gold px-4 py-1 type-caption font-semibold text-night">{social.story.series}</p>
      <div className="relative mt-6 flex flex-1 items-center justify-center">
        <Constellation variant="long" className="absolute h-[420px] opacity-60" />
        <Bottle glow={1} className="relative mt-24 h-[330px]" />
      </div>
      <div className="absolute right-5 bottom-44 flex flex-col items-center gap-7 text-star">
        {icons.map((Icon, index) => (
          <Icon key={index} size={40} weight="fill" aria-hidden />
        ))}
      </div>
      <p className="type-label pr-16 text-star">{`@${social.story.handle}`}</p>
      <p className="type-caption mt-2 pr-16 text-star">{social.story.caption}</p>
      <p className="mt-3 flex items-center gap-2 type-fine text-star-muted">
        <MusicNotes size={20} weight="fill" aria-hidden />
        {social.story.sound}
      </p>
    </div>
  );
}

function DropScreen() {
  return (
    <div className="flex h-full flex-col bg-night-raised px-7 pt-20 pb-9">
      <p className="type-lead text-star">{social.drop.title}</p>
      <div className="mt-6 flex flex-col gap-4">
        {(["lemon", "sky", "gold"] as const).map((palette, index) => (
          <LabelArt key={palette} palette={palette} motif={index === 0 ? "drum" : "none"} showWindow={false} className="w-full shadow-paper" />
        ))}
      </div>
      <p className="mt-auto rounded-pill bg-paper px-5 py-3 text-center type-label text-ink">{social.drop.action}</p>
    </div>
  );
}

function PhoneScreen({ index }: { index: 0 | 1 }) {
  const team = config.art.socialAds[index];
  if (hasAsset(team)) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={asset(team)} alt={`Social ad ${index + 1}`} className="h-full w-full object-cover" />;
  }
  return index === 0 ? <StoryScreen /> : <DropScreen />;
}

export function SocialSlide() {
  return (
    <>
      {PHONES.map((phone, index) => (
        <Reveal key={phone.left} delay={index * 0.12} rise={50} className="absolute" style={{ left: phone.left, top: phone.top, rotate: `${phone.rotate}deg` }}>
          <Phone>
            <PhoneScreen index={index as 0 | 1} />
          </Phone>
        </Reveal>
      ))}
      <CampaignHeading heading={social.heading} where={social.where} when={social.when} left={1180} />
    </>
  );
}

export function SidewalkSlide() {
  return (
    <>
      <TopHeadline text={sidewalk.heading} highlight={["stars"]} />
      <Reveal delay={0.15} className="absolute left-stage-x top-[196px] max-w-[1400px]">
        <p className="type-lead text-star-muted">{sidewalk.line}</p>
      </Reveal>
      <Reveal delay={0.05} rise={30} className="absolute shadow-card" style={{ left: SIDEWALK_BOX.left, top: SIDEWALK_BOX.top + 60, width: SIDEWALK_BOX.width }}>
        <Sidewalk className="block w-full" delay={0.2} />
      </Reveal>
    </>
  );
}

export function WalkSlide() {
  return (
    <>
      <div className="absolute top-0 bottom-0 left-stage-x flex max-w-[680px] items-center">
        <Words text={walk.headline} highlight={["Walk", "of", "Fame"]} className="type-title text-star" delay={0.1} />
      </div>
      <div className="absolute" style={{ left: WALK_MAP.left, top: WALK_MAP.top, width: WALK_MAP.width }}>
        <LaMap stars={walk.stars} labeled={walk.labeled} delay={0} stagger={0.04} className="w-full" />
      </div>
    </>
  );
}

export function milestoneX(index: number): number {
  const span = TIMELINE.right - TIMELINE.left;
  return Math.round(TIMELINE.left + (span * index) / (launch.milestones.length - 1));
}

export function LaunchSlide() {
  return (
    <>
      <TopHeadline text={launch.heading} />
      <svg viewBox="0 0 1920 1080" className="absolute inset-0 h-full w-full" aria-hidden>
        <path d={`M${TIMELINE.left - 60},${TIMELINE.y} L1800,${TIMELINE.y}`} stroke="var(--color-line)" strokeWidth={4} />
        {launch.milestones.map((milestone, index) => (
          <Pop key={milestone.when} delay={0.2 + index * 0.14}>
            <path d={sparklePath(milestoneX(index), TIMELINE.y, 22, 0.18)} fill={index === 0 ? "var(--color-gold)" : "var(--color-star)"} />
          </Pop>
        ))}
      </svg>
      {launch.milestones.map((milestone, index) => (
        <Reveal key={milestone.when} delay={0.25 + index * 0.14} rise={20} className="absolute w-[360px]" style={{ left: milestoneX(index) - 40, top: TIMELINE.y + 60 }}>
          <p className={`type-lead ${index === 0 ? "text-gold" : "text-star"}`}>{milestone.when}</p>
          <p className="type-body mt-3 text-star-muted">{milestone.what}</p>
        </Reveal>
      ))}
    </>
  );
}
