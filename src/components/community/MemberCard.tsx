import Link from "next/link";

import { Avatar } from "@/components/ui/Avatar";
import { Card } from "@/components/ui/Card";
import { requireTopic, type Member } from "@/content";
import { accentStyle } from "@/utils/accent";

export function MemberCard({ member }: { member: Member }) {
  const topic = requireTopic(member.topicSlugs[0]);
  const organizes = member.organizes.length;

  return (
    <Card
      interactive
      style={accentStyle(topic.accent)}
      className="flex h-full flex-col p-5 sm:p-6"
    >
      <div className="flex items-start gap-4">
        <Avatar name={member.name} seed={member.handle} size="lg" />

        <div className="min-w-0">
          <h3 className="font-display text-lg leading-snug font-semibold">
            <Link
              href={`/members/${member.handle}`}
              className="after:absolute after:inset-0"
            >
              {member.name}
            </Link>
          </h3>

          <p className="mt-1 text-sm text-ink-soft">{member.role}</p>

          <p className="mt-1 text-sm text-ink-faint">{member.neighborhood}</p>
        </div>
      </div>

      <p className="mt-4 flex-1 leading-relaxed text-ink-soft">{member.intro}</p>

      <p className="mt-5 border-t border-edge pt-4 text-sm text-ink-faint">
        {organizes > 0 ? (
          <span className="font-semibold text-[var(--topic-text)]">
            Organizes {organizes}{" "}
            {organizes === 1 ? "community" : "communities"}
          </span>
        ) : (
          <span>Member of {member.communitySlugs.length} communities</span>
        )}
        {" · "}
        {member.contributions.discussionsStarted} threads started
      </p>
    </Card>
  );
}
