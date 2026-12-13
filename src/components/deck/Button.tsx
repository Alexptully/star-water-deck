import type { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  label?: string;
  variant?: "quiet" | "solid";
  disabled?: boolean;
};

const variants = {
  quiet: "text-ink hover:bg-ink/8",
  solid: "bg-ink text-paper hover:bg-ink/85",
};

/** The one button in the deck's chrome (notes panel, print bar). It always says what it does. */
export function Button({ children, onClick, href, label, variant = "quiet", disabled = false }: ButtonProps) {
  const className = `inline-flex items-center gap-2 rounded-pill px-3.5 py-1.5 text-sm font-semibold transition-colors disabled:cursor-default disabled:opacity-40 ${variants[variant]}`;
  if (href) {
    return (
      <a href={href} className={className} aria-label={label}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} aria-label={label} disabled={disabled} className={className}>
      {children}
    </button>
  );
}
