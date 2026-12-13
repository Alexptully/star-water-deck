import { name } from "@/content/content";

type WordmarkProps = {
  size?: "hero" | "display" | "title";
  tone?: "night" | "paper";
  className?: string;
};

const sizes = {
  hero: { big: "type-hero", small: "type-title" },
  display: { big: "type-display", small: "type-heading" },
  title: { big: "type-title", small: "type-label" },
};

/** The film sets "Water" in a regular weight with no caption shadow, so it reads as the quieter half. */
const LIGHT = { fontWeight: 500, textShadow: "none" } as const;

/**
 * The title treatment from the film's end card: a heavy "Star" with a lighter periwinkle "water" tucked
 * under its right side, the way Liquid Death sets "mountain water".
 */
export function Wordmark({ size = "hero", tone = "night", className }: WordmarkProps) {
  const color = tone === "night" ? "text-star" : "text-navy";
  return (
    <p className={`inline-flex flex-col items-end leading-none ${color} ${className ?? ""}`} aria-label={`${name.wordmark} ${name.wordmarkSmall}`}>
      <span aria-hidden className={sizes[size].big}>
        {name.wordmark}
      </span>
      <span aria-hidden className={`${sizes[size].small} -mt-[0.18em] text-orbit-bright`} style={LIGHT}>
        {name.wordmarkSmall}
      </span>
    </p>
  );
}
