import { config, hasAsset } from "@/content/config";
import { printAd } from "@/content/content";
import { asset } from "@/lib/asset";
import { Bottle } from "./Bottle";
import { Logo } from "./Logo";
import { Wordmark } from "./Wordmark";

/** The drawn print ad: the glowing bottle on a night sky, the line, and the mark. */
function DrawnPoster() {
  return (
    <div className="relative flex h-full w-full flex-col items-center overflow-hidden bg-night px-10 pt-12 pb-8">
      <p className="type-title text-center text-star">{printAd.poster.headline}</p>
      <Bottle glow={1} className="mt-4 h-[380px] shrink-0" />
      <div className="mt-auto flex w-full items-end justify-between">
        <p className="max-w-[320px] type-caption text-pretty text-star-muted">{printAd.poster.body}</p>
        <div className="flex items-end gap-3">
          <Logo className="h-[90px] w-[90px]" />
          <Wordmark size="title" className="scale-75 origin-bottom-right" />
        </div>
      </div>
    </div>
  );
}

/**
 * The print ad as it appears in a Metro bus shelter: a lit case with a metal frame and a pane of glass.
 * When the team's real poster is set in config, it replaces the drawn one.
 */
export function Poster({ className }: { className?: string }) {
  const team = config.art.printAds.shelter;
  return (
    <div className={`relative h-[900px] w-[600px] bg-line p-[14px] shadow-card ${className ?? ""}`}>
      <div className="relative h-full w-full overflow-hidden">
        {hasAsset(team) ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={asset(team)} alt="Star Water print ad for bus shelters: the bottle splashing open in front of a star" className="h-full w-full object-cover" />
        ) : (
          <DrawnPoster />
        )}
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgb(255_255_255/0.10)_0%,rgb(255_255_255/0.02)_38%,transparent_39%)]" />
      </div>
    </div>
  );
}
