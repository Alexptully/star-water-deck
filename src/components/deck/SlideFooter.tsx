import { sources } from "@/content/sources";
import { sourcesForStep, type SlideDefinition } from "./deckTypes";

/** Fine print: only the step's sources and the brief requirement it covers. No numbers, dots or bars. */
export function SlideFooter({ slide, step }: { slide: SlideDefinition; step: number }) {
  const cited = sourcesForStep(slide, step);
  return (
    <footer className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex h-(--spacing-footer) items-center gap-10 px-stage-x pb-1">
      {cited.length > 0 ? (
        <p className="max-w-[1350px] type-fine text-star-faint">
          {`Source${cited.length > 1 ? "s" : ""}: ${cited.map((id) => sources[id].cite).join("; ")}`}
        </p>
      ) : null}
      {slide.section ? <p className="ml-auto shrink-0 type-fine text-star-faint">{slide.section}</p> : null}
    </footer>
  );
}
