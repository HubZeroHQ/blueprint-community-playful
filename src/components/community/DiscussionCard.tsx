import Link from "next/link";

import { Avatar, AvatarGroup } from "@/components/ui/Avatar";
import { Card } from "@/components/ui/Card";
import {
  directorySnapshot,
  participantsIn,
  requireCommunity,
  requireMember,
  requireTopic,
  type Discussion,
} from "@/content";
import { accentStyle } from "@/utils/accent";
import { formatRelative } from "@/utils/datetime";

interface DiscussionCardProps {
  discussion: Discussion;
  showCommunity?: boolean;
}

export function DiscussionCard({
  discussion,
  showCommunity = true,
}: DiscussionCardProps) {
  const community = requireCommunity(discussion.communitySlug);
  const topic = requireTopic(community.topicSlug);
  const author = requireMember(discussion.authorHandle);
  const participants = participantsIn(discussion);

  return (
    <Card
      interactive
      style={accentStyle(topic.accent)}
      className="flex h-full flex-col p-5 sm:p-6"
    >
      <div className="flex items-center gap-3">
        <Avatar name={author.name} seed={author.handle} size="sm" />

        <p className="min-w-0 text-sm text-ink-soft">
          <span className="font-semibold text-ink">{author.name}</span>
          {showCommunity ? (
            <>
              {" in "}
              <span className="font-semibold text-[var(--topic-text)]">
                {community.name}
              </span>
            </>
          ) : null}
        </p>
      </div>

      <h3 className="mt-4 font-display text-xl leading-snug font-semibold tracking-[-0.01em] text-balance">
        <Link
          href={`/discussions/${discussion.slug}`}
          className="after:absolute after:inset-0"
        >
          {discussion.title}
        </Link>
      </h3>

      <p className="mt-2.5 flex-1 leading-relaxed text-ink-soft">
        {discussion.excerpt}
      </p>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-edge pt-4">
        <AvatarGroup
          people={participants.map((person) => ({
            name: person.name,
            handle: person.handle,
          }))}
        />

        <p className="text-sm text-ink-faint">
          {discussion.replies.length}{" "}
          {discussion.replies.length === 1 ? "reply" : "replies"}
          {" · "}
          <span className="whitespace-nowrap">
            {formatRelative(discussion.lastActivityAt, directorySnapshot)}
          </span>
        </p>
      </div>
    </Card>
  );
}
