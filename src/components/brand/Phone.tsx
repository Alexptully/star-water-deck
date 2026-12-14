import type { ReactNode } from "react";

/**
 * The regular phone holds a 9 by 19.5 screen. The large one holds a 9 by 16 screen, so a finished reel
 * shows whole. The tall one is a modern phone as big as the stage allows, for the app mockups.
 */
const SIZES = {
  regular: "h-[860px] w-[400px]",
  large: "h-[952px] w-[548px]",
  tall: "h-[984px] w-[464px]",
};

/** A phone, drawn with a ring of shadow rather than a border. */
export function Phone({ children, className, size = "regular" }: { children: ReactNode; className?: string; size?: keyof typeof SIZES }) {
  return (
    <div className={`relative shrink-0 rounded-phone bg-night-sunken p-[14px] shadow-phone ${SIZES[size]} ${className ?? ""}`}>
      <div className="relative h-full w-full overflow-hidden rounded-screen bg-night-raised">{children}</div>
      <div aria-hidden className="absolute top-[30px] left-1/2 h-[26px] w-[110px] -translate-x-1/2 rounded-pill bg-night-sunken" />
    </div>
  );
}
