import Link from "next/link";
import type { ReactNode } from "react";

import { TopicGlyph } from "@/components/brand/TopicGlyph";
import type { Topic } from "@/content/types";
import { accentStyle } from "@/utils/accent";
import { cn } from "@/utils/cn";

const base =
  "inline-flex items-center gap-1.5 rounded-pill px-3 py-1.5 text-sm font-semibold leading-none";

interface ChipProps {
  children: ReactNode;
  className?: string;
}

/** A static label — topic, format, status. */
export function Chip({ children, className }: ChipProps) {
  return (
    <span className={cn(base, "bg-[var(--topic-wash)] text-ink", className)}>
      {children}
    </span>
  );
}

/** A topic chip that links into discovery filtered by that topic. */
export function TopicChip({
  topic,
  withGlyph = true,
  className,
}: {
  topic: Topic;
  withGlyph?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={`/communities?topic=${topic.slug}`}
      style={accentStyle(topic.accent)}
      className={cn(
        base,
        "border border-transparent bg-[var(--topic-wash)] text-ink",
        "transition-[transform,border-color,background-color]",
        "duration-[var(--duration-fast)] ease-[var(--ease-spring)]",
        "hover:-translate-y-0.5 hover:border-[var(--topic)] motion-reduce:transform-none",
        className
      )}
    >
      {withGlyph ? (
        <TopicGlyph
          topicSlug={topic.slug}
          className="h-4 w-4 text-[var(--topic-text)]"
        />
      ) : null}
      {topic.name}
    </Link>
  );
}
