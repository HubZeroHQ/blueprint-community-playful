import Link from "next/link";

import { Scene } from "@/components/brand/Scene";
import { Card } from "@/components/ui/Card";
import { requireTopic, type Community } from "@/content";
import { accentStyle } from "@/utils/accent";

interface CommunityCardProps {
  community: Community;
}

export function CommunityCard({ community }: CommunityCardProps) {
  const topic = requireTopic(community.topicSlug);
  const href = `/communities/${community.slug}`;

  return (
    <Card
      interactive
      style={accentStyle(topic.accent)}
      className="group flex h-full flex-col overflow-hidden"
    >
      <Scene
        seed={community.slug}
        topicSlug={topic.slug}
        className="h-36 w-full sm:h-40"
      />

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-sm font-semibold text-[var(--topic-text)]">{topic.name}</p>

        <h3 className="mt-1.5 font-display text-xl leading-snug font-semibold tracking-[-0.01em]">
          {/* The whole card is the target; the link keeps the accessible name. */}
          <Link href={href} className="after:absolute after:inset-0">
            {community.name}
          </Link>
        </h3>

        <p className="mt-2 flex-1 leading-relaxed text-ink-soft">
          {community.summary}
        </p>

        <dl className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-edge pt-4 text-sm">
          <div className="flex items-center gap-1.5">
            <dt className="text-ink-faint">Members</dt>
            <dd className="font-semibold">
              {community.memberCount.toLocaleString("en-US")}
            </dd>
          </div>

          <div className="flex items-center gap-1.5">
            <dt className="text-ink-faint">Meets in</dt>
            <dd className="font-semibold">{community.neighborhood}</dd>
          </div>
        </dl>
      </div>
    </Card>
  );
}
