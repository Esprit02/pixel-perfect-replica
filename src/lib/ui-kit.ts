import { cn } from "./utils";

type Variant = "primary" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary:
    "bg-primary text-primary-foreground hover:bg-primary-glow hover:shadow-glow hover:-translate-y-0.5 active:translate-y-0",
  outline: "border border-border bg-card/60 text-foreground hover:border-primary/50 hover:bg-elevated",
  ghost: "text-muted-foreground hover:bg-elevated hover:text-foreground",
};
const sizes: Record<Size, string> = {
  sm: "h-9 px-3.5 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-base",
};

/** Class string for buttons and button-styled links. */
export function btn(variant: Variant = "primary", size: Size = "md", extra?: string) {
  return cn(
    "inline-flex shrink-0 items-center justify-center gap-2 rounded-lg font-semibold whitespace-nowrap transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50",
    variants[variant],
    sizes[size],
    extra,
  );
}

export const field =
  "h-11 w-full rounded-lg border border-input bg-elevated px-3 text-sm text-foreground placeholder:text-subtle transition-colors focus-visible:border-primary/60 focus-visible:outline-2 focus-visible:outline-ring";

export function formatNaira(amount: number) {
  return `₦${amount.toLocaleString("en-NG")}`;
}
