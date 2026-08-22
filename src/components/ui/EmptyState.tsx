import type { ReactNode } from "react";

import { CommonryIllustration } from "@/components/brand/CommonryIllustration";
import { cn } from "@/utils/cn";

interface EmptyStateProps {
  title: string;
  description: string;
  action?: ReactNode;
  className?: string;
}

/**
 * The one empty state used everywhere a filter, search, or listing can
 * legitimately return nothing. It always offers a way out - an empty result
 * with no next step is a dead end, not a state.
 */
export function EmptyState({
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center rounded-xl border-2 border-dashed border-edge-strong",
        "bg-surface/60 px-6 py-14 text-center",
        className
      )}
    >
      <CommonryIllustration
        name="empty-gathering"
        alt=""
        sizes="192px"
        className="w-48 border-0 bg-transparent shadow-none"
      />

      <h3 className="mt-5 font-display text-xl font-semibold">{title}</h3>

      <p className="mt-2 max-w-md text-ink-soft">{description}</p>

      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}
