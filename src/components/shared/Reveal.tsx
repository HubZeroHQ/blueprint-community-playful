import type { HTMLAttributes } from "react";

import { cn } from "@/utils/cn";

type RevealProps = HTMLAttributes<HTMLDivElement>;

/**
 * Reveal is a mechanism, not an aesthetic. It exposes `data-state`
 * ("hidden" | "visible") for a design language's own CSS to animate -
 * it never applies opacity, transform, or timing itself, since those are
 * Motion Language decisions that belong to each blueprint. For example:
 *
 *   [data-reveal] {
 *     transition: opacity var(--duration-normal) var(--ease-standard),
 *       transform var(--duration-normal) var(--ease-standard);
 *   }
 *   [data-reveal][data-state="hidden"] { opacity: 0; transform: translateY(1rem); }
 *   [data-reveal][data-state="visible"] { opacity: 1; transform: translateY(0); }
 *
 * When the user prefers reduced motion, content is treated as already
 * visible rather than animated in.
 */
export function Reveal({ className, children, ...props }: RevealProps) {
  return (
    <div
      data-reveal
      className={cn(className)}
      {...props}
    >
      {children}
    </div>
  );
}
