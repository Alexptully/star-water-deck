import { name } from "@/content/content";

type WordmarkProps = {
  size?: "hero" | "display" | "title";
  tone?: "night" | "paper";
  className?: string;
};

const sizes = {
  hero: { big: "type-hero", small: "type-lead" },
  display: { big: "type-display", small: "type-label" },
  title: { big: "type-title", small: "type-caption" },
};

/** The title treatment: "Star" set big and "water" set small, the way Liquid Death sets "mountain water". */
export function Wordmark({ size = "hero", tone = "night", className }: WordmarkProps) {
  const color = tone === "night" ? "text-star" : "text-navy";
  return (
    <p className={`inline-flex flex-col items-end leading-none ${color} ${className ?? ""}`} aria-label={`${name.wordmark} ${name.wordmarkSmall}`}>
      <span aria-hidden className={sizes[size].big}>
        {name.wordmark}
      </span>
      <span aria-hidden className={`${sizes[size].small} -mt-[0.1em] tracking-normal text-orbit`}>
        {name.wordmarkSmall}
      </span>
    </p>
  );
}
