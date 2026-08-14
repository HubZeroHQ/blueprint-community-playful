import type { HTMLAttributes } from "react";

import { cn } from "@/utils/cn";

/**
 * Vertical rhythm is a named choice rather than something pages override with
 * a `pt-0` in `className` — a responsive utility like `md:py-24` outranks an
 * unprefixed override, so that pattern silently does nothing at desktop width.
 */
const sectionSpacing = {
  default: "py-16 md:py-24",
  tight: "py-10 md:py-14",
  /** No top padding: the section continues directly from the block above it. */
  flush: "pb-16 md:pb-24",
  none: "",
} as const;

interface SectionProps extends HTMLAttributes<HTMLElement> {
  spacing?: keyof typeof sectionSpacing;
}

export function Section({
  spacing = "default",
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section className={cn(sectionSpacing[spacing], className)} {...props}>
      {children}
    </section>
  );
}
