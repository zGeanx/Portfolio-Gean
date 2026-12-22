import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "solid" | "outline";
type ButtonSize = "sm" | "md";

const base =
  "group/button inline-flex items-center justify-center gap-2 rounded-xl font-semibold whitespace-nowrap transition-[background-color,border-color,color,transform] duration-150 ease-out active:scale-[0.97] disabled:opacity-60 disabled:active:scale-100";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-signal text-signal-foreground hover:bg-signal-hover",
  solid: "bg-foreground text-background hover:bg-foreground/88",
  outline:
    "border border-border-strong bg-transparent text-foreground hover:border-foreground hover:bg-foreground/5",
};

const sizes: Record<ButtonSize, string> = {
  sm: "min-h-11 px-4 text-[0.9375rem]",
  md: "min-h-13 px-6 text-base",
};

export function buttonClasses(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  className?: string,
) {
  return cn(base, variants[variant], sizes[size], className);
}

export const buttonIconNudge =
  "h-4 w-4 shrink-0 transition-transform duration-200 ease-out group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5";
