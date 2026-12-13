import type { ReactNode } from "react";

/** A phone, drawn with a ring of shadow rather than a border, holding a 9 by 19.5 screen. */
export function Phone({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative h-[860px] w-[400px] shrink-0 rounded-phone bg-night-sunken p-[14px] shadow-phone ${className ?? ""}`}>
      <div className="relative h-full w-full overflow-hidden rounded-screen bg-night-raised">{children}</div>
      <div aria-hidden className="absolute top-[30px] left-1/2 h-[26px] w-[110px] -translate-x-1/2 rounded-pill bg-night-sunken" />
    </div>
  );
}
