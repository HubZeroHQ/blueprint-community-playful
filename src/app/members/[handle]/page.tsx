import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { CommunityCard } from "@/components/community/CommunityCard";
import { DiscussionCard } from "@/components/community/DiscussionCard";
import { EventCard } from "@/components/community/EventCard";
import { StatGrid } from "@/components/community/Stat";
import { Container } from "@/components/layout/Container";
import { Page } from "@/components/layout/Page";
import { PageHeader, SectionHeading } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { JsonLd } from "@/components/shared/JsonLd";
import { Avatar } from "@/components/ui/Avatar";
import { TopicChip } from "@/components/ui/Chip";
import { DemoAction } from "@/components/ui/DemoAction";
import {
  communitiesForMember,
  directorySnapshot,
  discussionsRepliedToBy,
  discussionsStartedBy,
  eventsHostedBy,
  getMember,
  members,
  requireTopic,
} from "@/content";
import { createMetadata } from "@/seo/createMetadata";
import { personJsonLd } from "@/seo/schema";
import { accentStyle } from "@/utils/accent";
import { formatDateLong } from "@/utils/datetime";

interface MemberPageProps {
  params: Promise<{ handle: string }>;
}

/*
 * The directory is a fixed snapshot, so every valid address is known at build
 * time. Closing dynamic params means an unknown slug is answered with a real
 * 404 status by the server, rather than being rendered on demand and cached -
 * which serves the not-found page under a misleading 200.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return members.map((member) => ({ handle: member.handle }));
}

export async function generateMetadata({
  params,
}: MemberPageProps): Promise<Metadata> {
  const { handle } = await params;
  const member = getMember(handle);

  if (!member) {
    return createMetadata({
      title: "Member not found",
      description:
        "This member profile is not on Commonry. The account may have been closed.",
      noIndex: true,
    });
  }

  return createMetadata({
    title: member.name,
    description: `${member.role} in ${member.neighborhood}. ${member.intro}`,
    canonical: `/members/${member.handle}`,
    keywords: [member.name, member.role, "community member"],
  });
}

export default async function MemberPage({ params }: MemberPageProps) {
  const { handle } = await params;
  const member = getMember(handle);

  if (!member) notFound();

  const primaryTopic = requireTopic(member.topicSlugs[0]);
  const joinedCommunities = communitiesForMember(member);
  const hosted = eventsHostedBy(member.handle);
  const started = discussionsStartedBy(member.handle);
  const repliedTo = discussionsRepliedToBy(member.handle);

  return (
    <Page style={accentStyle(primaryTopic.accent)}>
      <JsonLd data={personJsonLd(member.handle)} />

      <PageHeader
        eyebrow={member.organizes.length > 0 ? "Organizer" : "Member"}
        title={member.name}
        description={member.role}
        trail={[
          { label: "Home", href: "/" },
          { label: "Members", href: "/members" },
          { label: member.name, href: `/members/${member.handle}` },
        ]}
      >
        {/* items-start so expanding the demonstration note grows downward
            rather than pushing the figures beside it. */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex items-center gap-5">
            <Avatar name={member.name} seed={member.handle} size="xl" />

            <dl className="text-[0.95rem]">
              <div className="flex gap-2">
                <dt className="text-ink-faint">Based in</dt>
                <dd className="font-semibold">{member.neighborhood}</dd>
              </div>
              <div className="mt-1 flex gap-2">
                <dt className="text-ink-faint">On Commonry since</dt>
                <dd className="font-semibold">
                  <time dateTime={member.joined}>
                    {formatDateLong(member.joined)}
                  </time>
                </dd>
              </div>
            </dl>
          </div>

          <DemoAction
            variant="outline"
            label={`Follow ${member.name.split(" ")[0]}`}
            explanation={`In a deployment with accounts, following a member would surface their new threads and the gatherings they host. This blueprint has no accounts and stores nothing, so nothing is followed.`}
          />
        </div>
      </PageHeader>

      <Section spacing="flush">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
            <div>
              <div className="space-y-5 text-lg leading-relaxed text-ink-soft">
                {member.bio.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
              </div>

              <StatGrid
                className="mt-12 border-t border-edge pt-10 sm:grid-cols-3"
                items={[
                  {
                    value: String(member.contributions.discussionsStarted),
                    label: "Threads started",
                    detail: "Across every community they belong to",
                  },
                  {
                    value: String(member.contributions.eventsHosted),
                    label: "Gatherings hosted",
                    detail: `Since ${member.joined.slice(0, 4)}`,
                  },
                  {
                    value: String(member.contributions.communitiesJoined),
                    label: "Communities",
                    detail:
                      member.organizes.length > 0
                        ? `${member.organizes.length} of them as organizer`
                        : "As a member",
                  },
                ]}
              />
            </div>

            <aside>
              <div className="rounded-2xl border border-edge bg-surface p-6">
                <h2 className="font-display text-lg font-semibold">Interests</h2>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {member.topicSlugs.map((slug) => (
                    <li key={slug}>
                      <TopicChip topic={requireTopic(slug)} />
                    </li>
                  ))}
                </ul>

                <p className="mt-6 border-t border-edge pt-4 text-sm text-ink-soft">
                  Contribution figures are totals recorded by Commonry, shown
                  here as part of a fixed directory snapshot dated{" "}
                  {formatDateLong(directorySnapshot)}.
                </p>
              </div>
            </aside>
          </div>
        </Container>
      </Section>

      <Section className="bg-surface">
        <Container>
          <SectionHeading
            eyebrow="Communities"
            title={`Where ${member.name.split(" ")[0]} shows up`}
          />

          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {joinedCommunities.map((community) => (
              <li key={community.slug}>
                <CommunityCard community={community} />
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {hosted.length > 0 ? (
        <Section>
          <Container>
            <SectionHeading
              eyebrow="Hosting"
              title="Gatherings on the calendar"
            />

            <ul className="mt-10 grid gap-6 lg:grid-cols-2">
              {hosted.map((event) => (
                <li key={event.slug}>
                  <EventCard event={event} />
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}

      {started.length > 0 || repliedTo.length > 0 ? (
        <Section className="bg-surface">
          <Container>
            <SectionHeading
              eyebrow="Conversations"
              title={
                started.length > 0
                  ? "Threads they started"
                  : "Threads they are in"
              }
            />

            <ul className="mt-10 grid gap-6 md:grid-cols-2">
              {(started.length > 0 ? started : repliedTo).map((discussion) => (
                <li key={discussion.slug}>
                  <DiscussionCard discussion={discussion} />
                </li>
              ))}
            </ul>

            {started.length > 0 && repliedTo.length > 0 ? (
              <>
                <h3 className="mt-14 font-display text-xl font-semibold">
                  Also replying in
                </h3>

                <ul className="mt-6 grid gap-6 md:grid-cols-2">
                  {repliedTo.map((discussion) => (
                    <li key={discussion.slug}>
                      <DiscussionCard discussion={discussion} />
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
          </Container>
        </Section>
      ) : null}
    </Page>
  );
}
