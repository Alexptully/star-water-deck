"use client";

import {
  BookmarkSimple,
  CaretRight,
  ChatCenteredDots,
  ChatCircle,
  ChatCircleDots,
  DotsThree,
  FilmSlate,
  Heart,
  House,
  MagnifyingGlass,
  MusicNotesSimple,
  PaperPlaneTilt,
  Plus,
  PlusSquare,
  Repeat,
  ShareFat,
  User,
  Users,
  type Icon,
} from "@phosphor-icons/react";
import type { ReactNode } from "react";
import { Logo } from "@/components/brand/Logo";
import { social } from "@/content/content";

/*
 * The TikTok and Instagram screens that the two finished social ads sit inside. Only the app
 * around each ad is drawn here: the ads themselves are the team's finished files, shown untouched.
 * The apps show no like or view counts, so no numbers are made up.
 */

const { apps, story } = social;

/** The Star Water profile picture: the mark on night, in a circle. */
function Avatar({ size }: { size: number }) {
  return (
    <div className="flex shrink-0 items-center justify-center rounded-full bg-night ring-2 ring-star" style={{ width: size, height: size }}>
      <Logo className="h-[72%] w-[72%]" title="Star Water profile picture" />
    </div>
  );
}

/** Darkens the top and bottom of the screen so the app's white text reads over any picture. */
function Scrims() {
  return (
    <>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[190px] bg-linear-to-b from-app-bar/50 to-transparent" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[420px] bg-linear-to-t from-app-bar/75 to-transparent" />
    </>
  );
}

function ActionIcon({ icon: Glyph, name, weight, size = 50 }: { icon: Icon; name: string; weight: "fill" | "regular"; size?: number }) {
  return <Glyph size={size} weight={weight} role="img" aria-label={name} />;
}

/** A tab in an app's bottom bar. TikTok prints the label under the icon; Instagram shows the icon alone. */
type NavItem = { icon: Icon; name: string; showLabel?: boolean; active?: boolean };

/** Tab colors on TikTok's black bar and on Instagram's white one. */
const NAV_TONES = {
  dark: { active: "text-star", idle: "text-star/60" },
  light: { active: "text-ink", idle: "text-ink" },
};

function NavButton({ item, tone = "dark" }: { item: NavItem; tone?: keyof typeof NAV_TONES }) {
  const { icon: Glyph, name, showLabel = false, active = false } = item;
  const colors = NAV_TONES[tone];
  return (
    <div className={`flex flex-col items-center gap-1 ${active ? colors.active : colors.idle}`}>
      <Glyph size={34} weight={active ? "fill" : "regular"} role="img" aria-label={name} />
      {showLabel ? <span className="text-app-small">{name}</span> : null}
    </div>
  );
}

/* ---------------------------------------------------------------- TikTok */

const TIKTOK_ACTIONS: Array<{ icon: Icon; name: string }> = [
  { icon: Heart, name: "Like" },
  { icon: ChatCircleDots, name: "Comment" },
  { icon: BookmarkSimple, name: "Save" },
  { icon: ShareFat, name: "Share" },
];

function TikTokTabs() {
  const { tabs } = apps.tiktok;
  return (
    <div className="app-legible absolute inset-x-0 top-[66px] flex items-center justify-center gap-8 text-app-strong font-bold">
      <span className="text-star/65">{tabs.following}</span>
      <span className="relative text-star">
        {tabs.forYou}
        <span aria-hidden className="absolute -bottom-2.5 left-1/2 h-1 w-10 -translate-x-1/2 rounded-pill bg-star" />
      </span>
      <MagnifyingGlass size={34} weight="bold" className="absolute right-7 text-star" role="img" aria-label="Search" />
    </div>
  );
}

function TikTokSidebar() {
  return (
    <div className="app-legible absolute right-4 bottom-[118px] flex flex-col items-center gap-7 text-star">
      <div className="relative mb-2">
        <Avatar size={66} />
        <span aria-hidden className="absolute -bottom-3 left-1/2 flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full bg-pink">
          <Plus size={16} weight="bold" />
        </span>
      </div>
      {TIKTOK_ACTIONS.map((action) => (
        <ActionIcon key={action.name} icon={action.icon} name={action.name} weight="fill" />
      ))}
      <div aria-hidden className="mt-1 flex h-14 w-14 items-center justify-center rounded-full bg-night-sunken ring-8 ring-app-bar/60">
        <Logo className="h-8 w-8" title="Sound" />
      </div>
    </div>
  );
}

function TikTokCaption() {
  return (
    <div className="app-legible absolute right-[108px] bottom-[104px] left-6 text-star">
      <p className="text-app-strong font-bold">{`@${story.handle}`}</p>
      <p className="mt-2 text-app">
        {story.caption} <span className="font-bold">{apps.tiktok.hashtags}</span>
      </p>
      <p className="mt-3 inline-block rounded-md bg-star/25 px-2.5 py-1 text-app-small">{apps.sponsored}</p>
      <p className="mt-3 flex items-center gap-2 text-app">
        <MusicNotesSimple size={20} weight="fill" aria-hidden />
        {story.sound}
      </p>
    </div>
  );
}

function TikTokNav() {
  const { nav } = apps.tiktok;
  const left: NavItem[] = [
    { icon: House, name: nav.home, showLabel: true, active: true },
    { icon: Users, name: nav.friends, showLabel: true },
  ];
  const right: NavItem[] = [
    { icon: ChatCenteredDots, name: nav.inbox, showLabel: true },
    { icon: User, name: nav.profile, showLabel: true },
  ];
  return (
    <nav aria-label="TikTok tabs" className="absolute inset-x-0 bottom-0 flex h-[92px] items-start justify-around bg-app-bar px-2 pt-3">
      {left.map((item) => (
        <NavButton key={item.name} item={item} />
      ))}
      <div role="img" aria-label="Post a video" className="mt-1 flex h-10 w-[60px] items-center justify-center rounded-lg bg-star text-ink">
        <Plus size={26} weight="bold" aria-hidden />
      </div>
      {right.map((item) => (
        <NavButton key={item.name} item={item} />
      ))}
    </nav>
  );
}

/** A TikTok For You screen around a finished reel, which plays full screen behind it. */
export function TikTokScreen({ children }: { children: ReactNode }) {
  return (
    <div className="relative h-full w-full">
      {children}
      <Scrims />
      <TikTokTabs />
      <TikTokSidebar />
      <TikTokCaption />
      <TikTokNav />
    </div>
  );
}

/* ---------------------------------------------------------------- Instagram feed post */

const POST_ACTIONS: Array<{ icon: Icon; name: string }> = [
  { icon: Heart, name: "Like" },
  { icon: ChatCircle, name: "Comment" },
  { icon: Repeat, name: "Repost" },
  { icon: PaperPlaneTilt, name: "Share" },
];

function PostHeader() {
  return (
    <div className="flex items-center gap-3 px-4 py-3">
      {/* The ring Instagram draws around an account with a story, in the film's pink and gold. */}
      <div className="rounded-full bg-linear-to-tr from-gold via-pink to-nebula p-[3px]">
        <div className="rounded-full bg-app-surface p-[2px]">
          <Avatar size={46} />
        </div>
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-app font-bold">{story.handle}</p>
        <p className="text-app-small text-ink-muted">{apps.sponsored}</p>
      </div>
      <DotsThree size={30} weight="bold" role="img" aria-label="More" />
    </div>
  );
}

/** The bar Instagram puts under a sponsored post, where the ad's button goes. */
function PostActionBar() {
  return (
    <div className="flex items-center justify-between bg-app-surface-muted px-4 py-2.5 text-app-small font-semibold">
      {apps.instagram.action}
      <CaretRight size={18} weight="bold" aria-hidden />
    </div>
  );
}

function PostActions() {
  return (
    <div className="flex items-center gap-5 px-4 pt-3">
      {POST_ACTIONS.map((action) => (
        <ActionIcon key={action.name} icon={action.icon} name={action.name} weight="regular" size={34} />
      ))}
      <BookmarkSimple size={34} className="ml-auto" role="img" aria-label="Save" />
    </div>
  );
}

function PostCaption() {
  return (
    <p className="px-4 pt-3 text-app">
      <span className="font-bold">{story.handle}</span> {apps.instagram.caption} <span className="text-ink-muted">{apps.instagram.more}</span>
    </p>
  );
}

function PostNav() {
  const { nav } = apps.instagram;
  const items: NavItem[] = [
    { icon: House, name: nav.home, active: true },
    { icon: MagnifyingGlass, name: nav.search },
    { icon: PlusSquare, name: nav.post },
    { icon: FilmSlate, name: nav.reels },
  ];
  return (
    <nav aria-label="Instagram tabs" className="absolute inset-x-0 bottom-0 flex h-[86px] items-start justify-around border-t border-app-line bg-app-surface px-4 pt-4">
      {items.map((item) => (
        <NavButton key={item.name} item={item} tone="light" />
      ))}
      <Avatar size={32} />
    </nav>
  );
}

/**
 * A sponsored post in the Instagram feed, in light mode: the account, the finished 4 by 5 ad at full
 * width, the ad's button bar, the like, comment, repost, share and save row, and a caption.
 */
export function InstagramPostScreen({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-app-surface pt-14 text-ink">
      <PostHeader />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} className="block aspect-[4/5] w-full object-cover" />
      <PostActionBar />
      <PostActions />
      <PostCaption />
      <PostNav />
    </div>
  );
}
