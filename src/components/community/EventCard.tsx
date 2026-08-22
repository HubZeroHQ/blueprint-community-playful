import Link from "next/link";

import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import {
  directorySnapshot,
  isPastEvent,
  requireCommunity,
  requireTopic,
  type CommunityEvent,
} from "@/content";
import { accentStyle } from "@/utils/accent";
import { cn } from "@/utils/cn";
import {
  formatDateChip,
  formatTimeRange,
  formatUpcoming,
  formatWeekday,
} from "@/utils/datetime";

interface EventCardProps {
  event: CommunityEvent;
  /** Hidden when the card already sits inside that community's own page. */
  showCommunity?: boolean;
}

export function EventCard({ event, showCommunity = true }: EventCardProps) {
  const community = requireCommunity(event.communitySlug);
  const topic = requireTopic(community.topicSlug);
  const past = isPastEvent(event);
  const chip = formatDateChip(event.start);
  const full = event.going >= event.capacity;

  return (
    <Card
      interactive
      style={accentStyle(topic.accent)}
      className="flex h-full flex-col gap-4 p-5 sm:flex-row sm:gap-6 sm:p-6"
    >
      {/* Calendar chip - the one place a date is a shape rather than a sentence. */}
      <div
        aria-hidden="true"
        className={cn(
          "flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-lg",
          "bg-[var(--topic-wash)] leading-none",
          past && "opacity-70"
        )}
      >
        <span className="font-display text-xs font-semibold tracking-widest text-[var(--topic-text)] uppercase">
          {chip.month}
        </span>
        <span className="mt-1 font-display text-2xl font-semibold">
          {chip.day}
        </span>
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex flex-wrap items-center gap-2">
          <Chip className="bg-paper-deep">
            {event.format === "online" ? "Online" : "In person"}
          </Chip>

          {past ? (
            <Chip className="bg-paper-deep text-ink-soft">Past gathering</Chip>
          ) : full ? (
            <Chip className="bg-blush-wash">Waiting list</Chip>
          ) : (
            <Chip className="bg-lagoon-wash">
              {event.capacity - event.going} places left
            </Chip>
          )}
        </div>

        <h3 className="mt-3 font-display text-xl leading-snug font-semibold tracking-[-0.01em]">
          <Link
            href={`/events/${event.slug}`}
            className="after:absolute after:inset-0"
          >
            {event.title}
          </Link>
        </h3>

        <p className="mt-1.5 text-sm text-ink-soft">
          {formatWeekday(event.start)}, {formatTimeRange(event.start, event.end)}
          {" · "}
          {event.venue}
        </p>

        <p className="mt-3 flex-1 leading-relaxed text-ink-soft">
          {event.summary}
        </p>

        <p className="mt-4 border-t border-edge pt-3 text-sm text-ink-faint">
          {showCommunity ? (
            <>
              <span className="font-semibold text-ink">{community.name}</span>
              {" · "}
            </>
          ) : null}
          {past
            ? `${event.going} attended`
            : `${event.going} going · ${formatUpcoming(event.start, directorySnapshot)}`}
        </p>
      </div>
    </Card>
  );
}
