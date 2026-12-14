import { asset } from "@/lib/asset";

/** Width over height of every persona photo, so a frame can be sized from one side. */
export const PORTRAIT_RATIO = 5 / 6;

/** A persona's photograph in a soft-cornered frame. Size it with a class; the photo fills the frame. */
export function Portrait({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-card bg-night-raised shadow-float ${className ?? ""}`} style={{ aspectRatio: PORTRAIT_RATIO }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={asset(src)} alt={alt} className="h-full w-full object-cover" />
    </div>
  );
}
