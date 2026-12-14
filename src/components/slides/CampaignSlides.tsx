"use client";

import { BookmarkSimple, ChatCircle, Heart, MusicNotes, ShareFat } from "@phosphor-icons/react";
import { useEffect, useRef } from "react";
import { Bottle } from "@/components/brand/Bottle";
import { LabelArt } from "@/components/brand/LabelArt";
import { Phone } from "@/components/brand/Phone";
import { Poster } from "@/components/brand/Poster";
import { Logo } from "@/components/brand/Logo";
import { Pop, Reveal, Words, useStill } from "@/components/deck/primitives";
import { config, hasAsset, type SocialAd } from "@/content/config";
import { launch, placementLabels, printAd, social } from "@/content/content";
import { asset } from "@/lib/asset";
import { sparklePath } from "@/lib/shapes";
import { KeyValues, TopHeadline } from "./parts";

export const POSTER_BOX = { left: 250, top: 80 };
export const PHONES = [
  { left: 190, top: 110, rotate: -4 },
  { left: 650, top: 150, rotate: 4 },
];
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
        <Bottle glow={1} className="h-[440px]" />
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

const FILL_SCREEN = "h-full w-full object-cover";

/**
 * A finished video reel: the whole film, muted, playing on a loop for as long as the slide is up.
 * Browsers only start a video by themselves when it is muted, and some want that set before they are
 * asked to play, so this mutes it and starts it by hand instead of trusting the autoplay attribute.
 */
function ReelVideo({ ad }: { ad: SocialAd }) {
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const element = video.current;
    if (!element) return;
    element.muted = true;
    element.defaultMuted = true;
    const start = () => {
      if (element.currentTime === 0) element.currentTime = ad.startAt ?? 0;
      element.play().catch(() => {
        // A browser that still refuses keeps showing the poster frame.
      });
    };
    if (element.readyState >= HTMLMediaElement.HAVE_METADATA) start();
    else element.addEventListener("loadedmetadata", start, { once: true });
    return () => element.removeEventListener("loadedmetadata", start);
  }, [ad.startAt]);
  return (
    <video
      ref={video}
      src={asset(ad.src)}
      poster={ad.poster ? asset(ad.poster) : undefined}
      className={`pointer-events-none ${FILL_SCREEN}`}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      aria-label="Social ad: a short film of the glowing bottle"
    />
  );
}

/** A finished reel, full screen. The print version shows a video's poster frame. */
function ReelScreen({ ad }: { ad: SocialAd }) {
  const still = useStill();
  const isVideo = ad.src.endsWith(".mp4");
  if (isVideo && !still) return <ReelVideo ad={ad} />;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={asset(isVideo ? (ad.poster ?? "") : ad.src)} alt="Social ad: a short film of the glowing bottle" className={FILL_SCREEN} />;
}

/** A finished feed post, shown whole under the account name. */
function PostScreen({ ad }: { ad: SocialAd }) {
  const handle = social.story.handle;
  return (
    <div className="flex h-full flex-col justify-center bg-night-sunken pt-8">
      <div className="flex items-center gap-3 px-5 pb-4">
        <Logo className="h-11 w-11" />
        <p className="type-fine font-semibold text-star">{handle}</p>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={asset(ad.src)} alt="Social ad: a tabloid front page about the bottle, headlined AI's got a drinking problem" className="w-full" />
      <div className="flex items-center gap-5 px-5 pt-4 text-star">
        <Heart size={36} weight="fill" aria-hidden />
        <ChatCircle size={36} aria-hidden />
        <ShareFat size={36} aria-hidden />
        <BookmarkSimple size={36} aria-hidden className="ml-auto" />
      </div>
    </div>
  );
}

function PhoneScreen({ index }: { index: 0 | 1 }) {
  const ad = config.art.socialAds[index];
  if (!hasAsset(ad.src)) return index === 0 ? <StoryScreen /> : <DropScreen />;
  return ad.format === "reel" ? <ReelScreen ad={ad} /> : <PostScreen ad={ad} />;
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
        <Reveal key={milestone.when} delay={0.25 + index * 0.14} rise={20} className="absolute w-[410px]" style={{ left: milestoneX(index) - 40, top: TIMELINE.y + 60 }}>
          <p className={`type-heading ${index === 0 ? "text-gold" : "text-star"}`}>{milestone.when}</p>
          <p className="type-body mt-3 text-star-muted">{milestone.what}</p>
        </Reveal>
      ))}
    </>
  );
}
