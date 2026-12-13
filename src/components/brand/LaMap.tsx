"use client";

import { DrawPath, Pop } from "@/components/deck/primitives";
import { MAP_HEIGHT, MAP_WIDTH, coastPath, landPath, placePoint, places, ridges, type PlaceId } from "@/lib/la";
import { sparklePath } from "@/lib/shapes";

type LaMapProps = {
  /** Places that get a star, in the order they appear. */
  stars?: PlaceId[];
  /** Places drawn as dim, flickering points. */
  dimmed?: PlaceId[];
  /** Places whose name is written beside the star or point. */
  labeled?: PlaceId[];
  /** Seconds before the first star appears. */
  delay?: number;
  /** Seconds between stars. */
  stagger?: number;
  className?: string;
};

/** Coastal names sit over the ocean, to the left of their point, so they never cross inland stars. */
const NAMES_ON_LEFT: PlaceId[] = ["santaMonica", "venice", "sanPedro"];

function Name({ id, tone }: { id: PlaceId; tone: "bright" | "dim" }) {
  const [x, y] = placePoint(id);
  const onLeft = NAMES_ON_LEFT.includes(id);
  return (
    <text
      x={onLeft ? x - 20 : x + 20}
      y={y + 8}
      textAnchor={onLeft ? "end" : "start"}
      fontSize={22}
      fontWeight={600}
      fill={tone === "bright" ? "var(--color-star)" : "var(--color-star-faint)"}
      stroke="var(--color-night)"
      strokeWidth={6}
      strokeLinejoin="round"
      paintOrder="stroke"
      style={{ fontFamily: "var(--font-sans)" }}
    >
      {places[id].name}
    </text>
  );
}

/** A stylized map of the LA basin: the coast, two ridgelines, and neighborhoods as points of light. */
export function LaMap({ stars = [], dimmed = [], labeled = [], delay = 0, stagger = 0.05, className }: LaMapProps) {
  const allPlaces = Object.keys(places) as PlaceId[];
  const quiet = allPlaces.filter((id) => !stars.includes(id) && !dimmed.includes(id));
  return (
    <svg viewBox={`-20 -20 ${MAP_WIDTH + 40} ${MAP_HEIGHT + 40}`} className={className} role="img" aria-label="Map of Los Angeles neighborhoods">
      <defs>
        <radialGradient id="la-land-fade" cx="0.45" cy="0.7" r="0.62">
          <stop offset="35%" stopColor="white" />
          <stop offset="100%" stopColor="black" />
        </radialGradient>
        <mask id="la-land-mask">
          <rect x={-20} y={-20} width={MAP_WIDTH + 40} height={MAP_HEIGHT + 40} fill="url(#la-land-fade)" />
        </mask>
      </defs>
      <path d={landPath} fill="var(--color-night-raised)" opacity={0.7} mask="url(#la-land-mask)" />
      <DrawPath d={coastPath} delay={delay} seconds={1.2} fill="none" stroke="var(--color-orbit)" strokeOpacity={0.7} strokeWidth={2.5} />
      {ridges.map((d, index) => (
        <DrawPath key={d} d={d} delay={delay + 0.2 + index * 0.1} seconds={1.2} fill="none" stroke="var(--color-line)" strokeWidth={10} strokeLinecap="round" />
      ))}
      {quiet.map((id) => {
        const [x, y] = placePoint(id);
        return <circle key={id} cx={x} cy={y} r={3} fill="var(--color-star-faint)" />;
      })}
      {dimmed.map((id) => {
        const [x, y] = placePoint(id);
        return <circle key={id} cx={x} cy={y} r={5} fill="var(--color-star-faint)" opacity={0.5} className="twinkle" />;
      })}
      {stars.map((id, index) => {
        const [x, y] = placePoint(id);
        return (
          <Pop key={id} delay={delay + 0.3 + index * stagger}>
            <circle cx={x} cy={y} r={16} fill="var(--color-gold)" opacity={0.18} />
            <path d={sparklePath(x, y, 14, 0.18)} fill="var(--color-gold)" />
          </Pop>
        );
      })}
      {labeled.map((id) => (
        <Name key={id} id={id} tone={dimmed.includes(id) ? "dim" : "bright"} />
      ))}
    </svg>
  );
}

/** Converts a map point to stage pixels, given where the map sits on the stage. */
export function mapToStage(id: PlaceId, box: { left: number; top: number; width: number }): { x: number; y: number } {
  const [x, y] = placePoint(id);
  const scale = box.width / (MAP_WIDTH + 40);
  return { x: Math.round(box.left + (x + 20) * scale), y: Math.round(box.top + (y + 20) * scale) };
}
