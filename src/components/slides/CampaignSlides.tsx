"use client";

import { BookmarkSimple, ChatCircle, Heart, MusicNotes, ShareFat } from "@phosphor-icons/react";
import { useEffect, useRef } from "react";
import { Bottle } from "@/components/brand/Bottle";
import { LabelArt } from "@/components/brand/LabelArt";
import { Phone } from "@/components/brand/Phone";
import { Poster } from "@/components/brand/Poster";
import { Pop, Reveal, Words, useStill } from "@/components/deck/primitives";
import { config, hasAsset, type SocialAd } from "@/content/config";
import { launch, placementLabels, printAd, social } from "@/content/content";
import { asset } from "@/lib/asset";
import { sparklePath } from "@/lib/shapes";
import { KeyValues, TopHeadline } from "./parts";
import { InstagramPostScreen, TikTokScreen } from "./SocialFeeds";

export const POSTER_BOX = { left: 250, top: 80 };
/** Where the two finished print ads sit: the bus shelter case, and the magazine page beside it. */
export const PRINT_ADS = {
  shelter: { left: 110, top: 90 },
  magazine: { left: 790, top: 120, rotate: 3, width: 560 },
};
/** The two social ads, each in a phone inside its app: the film on TikTok, the front page as an Instagram post. */
export const SOCIAL_ADS = {
  reel: { left: 150, top: 48, rotate: -3 },
  post: { left: 760, top: 48, rotate: 3 },
};
/** Where the drawn mockups sit when an ad has no finished piece yet. */
const MOCKUP_TOP = 110;
export const TIMELINE = { left: 220, right: 1500, y: 560 };

const HEADING_SIZES = {
  wide: { box: "top-[180px] max-w-[760px]", heading: "type-display", gap: "mt-14" },
  narrow: { box: "top-[230px] max-w-[400px]", heading: "type-title", gap: "mt-12" },
};

type CampaignHeadingProps = { heading: string; where: string; when: string; left: number; size?: keyof typeof HEADING_SIZES };

function CampaignHeading({ heading, where, when, left, size = "wide" }: CampaignHeadingProps) {
  const style = HEADING_SIZES[size];
  return (
    <div className={`absolute ${style.box}`} style={{ left }}>
      <Words text={heading} className={`${style.heading} text-star`} delay={0.1} />
      <div className={style.gap}>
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

/** The magazine version of the print ad, on the white of the page it is printed on. */
function MagazinePage() {
  const { left, top, rotate, width } = PRINT_ADS.magazine;
  return (
    <Reveal delay={0.12} rise={40} className="absolute" style={{ left, top, rotate: `${rotate}deg` }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset(config.art.printAds.magazine)}
        alt="Star Water print ad for magazines: the same bottle, with a code to scan and the line Submit your own design"
        className="bg-paper shadow-paper"
        style={{ width }}
      />
    </Reveal>
  );
}

export function PrintSlide() {
  const both = hasAsset(config.art.printAds.magazine);
  return (
    <>
      <Reveal rise={40} className="absolute" style={both ? PRINT_ADS.shelter : POSTER_BOX}>
        <Poster />
      </Reveal>
      {both && <MagazinePage />}
      <CampaignHeading heading={printAd.heading} where={printAd.where} when={printAd.when} left={both ? 1440 : 1010} size={both ? "narrow" : "wide"} />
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

function ReelAd() {
  const ad = config.art.socialAds[0];
  const finished = hasAsset(ad.src);
  const { left, rotate } = SOCIAL_ADS.reel;
  return (
    <Reveal rise={50} className="absolute" style={{ left, top: finished ? SOCIAL_ADS.reel.top : MOCKUP_TOP, rotate: `${rotate}deg` }}>
      <Phone size={finished ? "tall" : "regular"}>
        {finished ? (
          <TikTokScreen>
            <ReelScreen ad={ad} />
          </TikTokScreen>
        ) : (
          <StoryScreen />
        )}
      </Phone>
    </Reveal>
  );
}

/** A finished feed post, whole, in the Instagram feed. */
function PostAd() {
  const ad = config.art.socialAds[1];
  const finished = hasAsset(ad.src);
  const { left, top, rotate } = SOCIAL_ADS.post;
  return (
    <Reveal delay={0.12} rise={50} className="absolute" style={{ left, top: finished ? top : MOCKUP_TOP, rotate: `${rotate}deg` }}>
      <Phone size={finished ? "tall" : "regular"}>
        {finished ? (
          <InstagramPostScreen src={asset(ad.src)} alt="Social ad: a tabloid front page about the bottle, headlined AI's got a drinking problem" />
        ) : (
          <DropScreen />
        )}
      </Phone>
    </Reveal>
  );
}

export function SocialSlide() {
  return (
    <>
      <ReelAd />
      <PostAd />
      <CampaignHeading heading={social.heading} where={social.where} when={social.when} left={1420} size="narrow" />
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
