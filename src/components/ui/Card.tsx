import type { HTMLAttributes } from "react";

import { cn } from "@/utils/cn";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** Adds the hover lift used by every card that is itself a link. */
  interactive?: boolean;
}

/**
 * The single card surface used across Commonry. One radius, one hairline, one
 * tinted shadow — the Corner, Border, and Shadow languages live here so no
 * page has to restate them.
 */
export function Card({
  interactive = false,
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "relative rounded-xl border border-edge bg-surface shadow-lift",
        interactive && [
          "transition-[transform,box-shadow,border-color] duration-[var(--duration-normal)]",
          "ease-[var(--ease-spring)] hover:-translate-y-1 hover:border-[var(--topic)]",
          "hover:shadow-lift-hover motion-reduce:transform-none",
          "focus-within:-translate-y-1 motion-reduce:focus-within:transform-none",
        ],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
