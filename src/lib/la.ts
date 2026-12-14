import { round } from "./random";

/**
 * A simple equirectangular projection of the LA basin onto an SVG box.
 * Longitude runs from Malibu to Pomona; latitude from Palos Verdes to the San Gabriel foothills.
 */
const WEST = -118.82;
const EAST = -117.98;
const NORTH = 34.33;
const SOUTH = 33.7;
// At 34 degrees north a degree of longitude is about 0.83 of a degree of latitude on the ground.
const LON_SCALE = 0.829;

export const MAP_WIDTH = 1000;
export const MAP_HEIGHT = round((MAP_WIDTH * (NORTH - SOUTH)) / ((EAST - WEST) * LON_SCALE), 0);

export function project(lat: number, lon: number): [number, number] {
  const x = ((lon - WEST) / (EAST - WEST)) * MAP_WIDTH;
  const y = ((NORTH - lat) / (NORTH - SOUTH)) * MAP_HEIGHT;
  return [round(x), round(y)];
}

/** Approximate centers of neighborhoods and cities, enough to place a star on a stylized map. */
export const places = {
  santaMonica: { name: "Santa Monica", lat: 34.019, lon: -118.491 },
  venice: { name: "Venice", lat: 33.985, lon: -118.469 },
  westwood: { name: "Westwood", lat: 34.063, lon: -118.445 },
  culverCity: { name: "Culver City", lat: 34.021, lon: -118.396 },
  universityPark: { name: "University Park", lat: 34.022, lon: -118.285 },
  hollywood: { name: "Hollywood", lat: 34.098, lon: -118.327 },
  koreatown: { name: "Koreatown", lat: 34.058, lon: -118.3 },
  silverLake: { name: "Silver Lake", lat: 34.087, lon: -118.27 },
  downtown: { name: "Downtown", lat: 34.043, lon: -118.247 },
  boyleHeights: { name: "Boyle Heights", lat: 34.034, lon: -118.205 },
  eastLA: { name: "East LA", lat: 34.024, lon: -118.172 },
  highlandPark: { name: "Highland Park", lat: 34.111, lon: -118.192 },
  pasadena: { name: "Pasadena", lat: 34.148, lon: -118.144 },
  glendale: { name: "Glendale", lat: 34.143, lon: -118.255 },
  burbank: { name: "Burbank", lat: 34.181, lon: -118.309 },
  northHollywood: { name: "North Hollywood", lat: 34.172, lon: -118.379 },
  vanNuys: { name: "Van Nuys", lat: 34.189, lon: -118.449 },
  pacoima: { name: "Pacoima", lat: 34.262, lon: -118.427 },
  leimertPark: { name: "Leimert Park", lat: 34.007, lon: -118.333 },
  inglewood: { name: "Inglewood", lat: 33.962, lon: -118.353 },
  watts: { name: "Watts", lat: 33.942, lon: -118.243 },
  compton: { name: "Compton", lat: 33.896, lon: -118.22 },
  huntingtonPark: { name: "Huntington Park", lat: 33.982, lon: -118.225 },
  longBeach: { name: "Long Beach", lat: 33.77, lon: -118.194 },
  sanPedro: { name: "San Pedro", lat: 33.736, lon: -118.292 },
  elMonte: { name: "El Monte", lat: 34.069, lon: -118.028 },
  whittier: { name: "Whittier", lat: 33.979, lon: -118.033 },
} as const;

export type PlaceId = keyof typeof places;

export function placePoint(id: PlaceId): [number, number] {
  const place = places[id];
  return project(place.lat, place.lon);
}

/** The coast from Malibu to Seal Beach, simplified. */
const coast: Array<[number, number]> = [
  [34.035, -118.82],
  [34.03, -118.74],
  [34.036, -118.64],
  [34.04, -118.56],
  [34.03, -118.52],
  [34.008, -118.495],
  [33.985, -118.474],
  [33.962, -118.455],
  [33.92, -118.433],
  [33.884, -118.412],
  [33.845, -118.396],
  [33.8, -118.405],
  [33.773, -118.425],
  [33.745, -118.41],
  [33.722, -118.355],
  [33.712, -118.3],
  [33.73, -118.272],
  [33.745, -118.235],
  [33.76, -118.185],
  [33.755, -118.14],
  [33.74, -118.1],
  [33.735, -118.05],
  [33.72, -117.98],
];

function smoothPath(points: Array<[number, number]>): string {
  const projected = points.map(([lat, lon]) => project(lat, lon));
  const [first, ...rest] = projected;
  return `M${first[0]},${first[1]} ${rest.map(([x, y]) => `L${x},${y}`).join(" ")}`;
}

export const coastPath = smoothPath(coast);

/** The land as one closed shape: the coast, then around the top of the box. */
export const landPath = `${coastPath} L${MAP_WIDTH},0 L0,0 Z`;

/** Two ridgelines, drawn as soft strokes: the Santa Monica Mountains and the San Gabriels. */
export const ridges = [
  smoothPath([
    [34.07, -118.8],
    [34.085, -118.7],
    [34.1, -118.6],
    [34.11, -118.5],
    [34.12, -118.4],
    [34.125, -118.33],
    [34.13, -118.28],
  ]),
  smoothPath([
    [34.31, -118.55],
    [34.29, -118.42],
    [34.255, -118.3],
    [34.225, -118.2],
    [34.21, -118.1],
    [34.2, -117.98],
  ]),
];
