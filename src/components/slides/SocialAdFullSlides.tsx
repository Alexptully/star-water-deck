"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { Reveal, useStill } from "@/components/deck/primitives";
import { config, type SocialAd } from "@/content/config";
import { socialAdsInFull } from "@/content/content";
import { asset } from "@/lib/asset";
import { KeyValues, TopHeadline } from "./parts";

/** Each ad stands as tall as the stage allows, on the right, with its facts on the left. */
const AD_BOX = { top: 60, right: 120, height: 960 };
const FRAME = "h-full w-auto rounded-card shadow-float";
const FILM_ALT = "The TikTok ad: a short film of the glowing bottle, ending on the line Every drop of water is already stardust";

type AdCopy = (typeof socialAdsInFull)[keyof typeof socialAdsInFull];

function AdInFull({ copy, textWidth, children }: { copy: AdCopy; textWidth: number; children: ReactNode }) {
  return (
    <>
      <TopHeadline text={copy.heading} width={textWidth} />
      <div className="absolute top-[320px] left-stage-x" style={{ maxWidth: textWidth }}>
        <KeyValues rows={copy.facts} delay={0.15} />
      </div>
      <Reveal rise={40} className="absolute" style={AD_BOX}>
        {children}
      </Reveal>
    </>
  );
}

/** Plays the film from the top with its sound. A browser that blocks sound gets it muted instead. */
function playWithSound(element: HTMLVideoElement) {
  element.muted = false;
  element.currentTime = 0;
  element.play().catch(() => {
    element.muted = true;
    void element.play();
  });
}

/**
 * The whole film, with its soundtrack. It plays once with sound when the slide opens, then keeps
 * looping without it so nobody has to talk over the music. A click plays it again with sound.
 */
function FullFilm({ ad }: { ad: SocialAd }) {
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    if (video.current) playWithSound(video.current);
  }, []);
  const loopQuietly = () => {
    const element = video.current;
    if (!element) return;
    element.muted = true;
    element.currentTime = 0;
    void element.play();
  };
  return (
    <video
      ref={video}
      src={asset(ad.src)}
      poster={ad.poster ? asset(ad.poster) : undefined}
      className={`${FRAME} cursor-pointer`}
      onEnded={loopQuietly}
      onClick={() => video.current && playWithSound(video.current)}
      playsInline
      preload="auto"
      aria-label={FILM_ALT}
    />
  );
}

export function TikTokAdSlide() {
  const still = useStill();
  const ad = config.art.socialAds[0];
  return (
    <AdInFull copy={socialAdsInFull.tiktok} textWidth={1020}>
      {still ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={asset(ad.poster ?? "")} alt={FILM_ALT} className={FRAME} />
      ) : (
        <FullFilm ad={ad} />
      )}
    </AdInFull>
  );
}

export function InstagramAdSlide() {
  return (
    <AdInFull copy={socialAdsInFull.instagram} textWidth={800}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset(config.art.socialAds[1].src)}
        alt="The Instagram ad: a tabloid front page about the bottle, headlined AI's got a drinking problem"
        className={FRAME}
      />
    </AdInFull>
  );
}
