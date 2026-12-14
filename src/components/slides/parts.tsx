"use client";

import type { ReactNode } from "react";
import { Reveal, Words, type Accent } from "@/components/deck/primitives";

/** The headline most slides carry, set bottom-left like a film title, under the picture. */
type BottomHeadlineProps = { text: string; highlight?: string[]; accent?: Accent; delay?: number; aboveSkyline?: boolean };

export function BottomHeadline({ text, highlight, accent, delay = 0.15, aboveSkyline = false }: BottomHeadlineProps) {
  return (
    <div className={`absolute left-stage-x max-w-[1000px] ${aboveSkyline ? "bottom-[400px]" : "bottom-[120px]"}`}>
      <Words text={text} highlight={highlight} accent={accent} delay={delay} className="type-title text-star" />
    </div>
  );
}

/** A headline set at the top-left of the stage, for slides where the picture sits below. */
type TopHeadlineProps = {
  text: string;
  highlight?: string[];
  accent?: Accent;
  accents?: Record<string, Accent>;
  /** A smaller line under the headline that says what it means in practice. */
  subline?: string;
  delay?: number;
  width?: number;
};

export function TopHeadline({ text, highlight, accent, accents, subline, delay = 0.1, width = 1400 }: TopHeadlineProps) {
  return (
    <div className="absolute top-stage-y left-stage-x" style={{ maxWidth: width }}>
      <Words text={text} highlight={highlight} accent={accent} accents={accents} delay={delay} className="type-title text-star" />
      {subline ? (
        <Reveal delay={delay + 0.35} rise={16}>
          <p className="type-lead mt-5 text-star-muted">{subline}</p>
        </Reveal>
      ) : null}
    </div>
  );
}

const keyValueStyles = {
  night: { gap: "gap-y-7", label: "type-label text-gold", value: "type-lead text-balance text-star" },
  compact: { gap: "gap-y-5", label: "type-caption font-semibold text-gold", value: "type-body text-star" },
  card: { gap: "gap-y-4", label: "type-caption font-semibold text-gold", value: "type-caption text-star" },
};

/** Label and value pairs: important facts as a block, never as a dotted metadata strip. */
export function KeyValues({ rows, delay = 0, tone = "night" }: { rows: Array<{ label: string; value: string }>; delay?: number; tone?: keyof typeof keyValueStyles }) {
  const style = keyValueStyles[tone];
  return (
    <dl className={`grid grid-cols-1 ${style.gap}`}>
      {rows.map((row, index) => (
        <Reveal key={row.label} delay={delay + index * 0.08} rise={18}>
          <dt className={style.label}>{row.label}</dt>
          <dd className={`mt-1 ${style.value}`}>{row.value}</dd>
        </Reveal>
      ))}
    </dl>
  );
}

/** A raised panel on the night stage, set apart by fill and shadow, never by a border. */
export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-card bg-night-raised p-12 shadow-card ${className ?? ""}`}>{children}</div>;
}
