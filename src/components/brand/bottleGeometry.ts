/**
 * The frame every picture of our bottle shares: the front view of the physical prototype
 * (star_bottle_v3 from the bottle build), at 5 px per mm. Heights are measured up from the base.
 * scripts/render-bottle.py points its camera at exactly this box, so the star lands on LENS_CENTER.
 */
const PX = 5;
const TOTAL_MM = 206; // closed height with the printed cap
const MARGIN = 25; // px above the cap and below the base
const STAR_CENTER_MM = 93; // the center of the raised north star

export const VIEW = { width: 400, height: TOTAL_MM * PX + MARGIN * 2 };
/** Center of the star lens, for landing the traveling star on it. */
export const LENS_CENTER = { x: VIEW.width / 2, y: MARGIN + (TOTAL_MM - STAR_CENTER_MM) * PX };
