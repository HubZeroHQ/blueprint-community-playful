import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { Scene } from "@/components/brand/Scene";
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
import { ButtonLink } from "@/components/ui/Button";
import { TopicChip } from "@/components/ui/Chip";
import { DemoAction } from "@/components/ui/DemoAction";
import { EmptyState } from "@/components/ui/EmptyState";
import {
  communities,
  discussionsForCommunity,
  getCommunity,
  organizersOfCommunity,
  pastEventsForCommunity,
  relatedCommunities,
  requireTopic,
  upcomingEventsForCommunity,
} from "@/content";
import { createMetadata } from "@/seo/createMetadata";
import { communityJsonLd } from "@/seo/schema";
import { accentStyle } from "@/utils/accent";

interface CommunityPageProps {
  params: Promise<{ slug: string }>;
}

/*
 * The directory is a fixed snapshot, so every valid address is known at build
 * time. Closing dynamic params means an unknown slug is answered with a real
 * 404 status by the server, rather than being rendered on demand and cached -
 * which serves the not-found page under a misleading 200.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return communities.map((community) => ({ slug: community.slug }));
}

export async function generateMetadata({
  params,
}: CommunityPageProps): Promise<Metadata> {
  const { slug } = await params;
  const community = getCommunity(slug);

  // Unreachable while `dynamicParams` is closed, but it keeps the type honest
  // and guarantees a 404 never advertises a canonical URL if that ever opens.
  if (!community) {
    return createMetadata({
      title: "Community not found",
      description:
        "This community is not in the Commonry directory. It may have been renamed or wound down.",
      noIndex: true,
    });
  }

  const topic = requireTopic(community.topicSlug);

  return createMetadata({
    title: community.name,
    description: community.summary,
    canonical: `/communities/${community.slug}`,
    keywords: [community.name, topic.name, community.neighborhood, "community"],
  });
}

export default async function CommunityPage({ params }: CommunityPageProps) {
  const { slug } = await params;
  const community = getCommunity(slug);

  if (!community) notFound();

  const topic = requireTopic(community.topicSlug);
  const organizers = organizersOfCommunity(community);
  const upcoming = upcomingEventsForCommunity(community.slug);
  const past = pastEventsForCommunity(community.slug);
  const threads = discussionsForCommunity(community.slug);
  const related = relatedCommunities(community);

  return (
    <Page style={accentStyle(topic.accent)}>
      <JsonLd data={communityJsonLd(community)} />

      <PageHeader
        eyebrow={topic.name}
        title={community.name}
        description={community.tagline}
        trail={[
          { label: "Home", href: "/" },
          { label: "Communities", href: "/communities" },
          { label: community.name, href: `/communities/${community.slug}` },
        ]}
      >
        {/* items-start so expanding the demonstration note grows downward
            rather than pushing the figures beside it. */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <StatGrid
            className="max-w-2xl grid-cols-2 gap-x-8 sm:grid-cols-4"
            items={[
              {
                value: community.memberCount.toLocaleString("en-US"),
                label: "Members",
              },
              { value: String(community.foundedYear), label: "Started" },
              { value: community.neighborhood, label: "Meets in" },
              {
                value: String(upcoming.length),
                label: "Upcoming",
              },
            ]}
          />

          <DemoAction
            label={`Join ${community.name}`}
            explanation={`In a deployment with accounts, this would add you to ${community.name} and notify you when ${organizers[0].name} posts a new gathering. This blueprint has no accounts and stores nothing, so the button opens this note instead.`}
          />
        </div>
      </PageHeader>

      {/* -- Story and practicalities ------------------------------------ */}
      <Section spacing="flush" className="pt-4">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
            <div>
              <Scene
                seed={community.slug}
                topicSlug={topic.slug}
                className="h-48 w-full rounded-2xl border border-edge sm:h-64"
              />

              <div className="mt-10 space-y-5 text-lg leading-relaxed text-ink-soft">
                {community.story.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
              </div>

              <h2 className="mt-12 font-display text-2xl font-semibold">
                What this group actually does
              </h2>

              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {community.rituals.map((ritual) => (
                  <li
                    key={ritual.title}
                    className="rounded-xl border border-edge bg-surface p-5"
                  >
                    <h3 className="font-display text-lg font-semibold">
                      {ritual.title}
                    </h3>
                    <p className="mt-2 leading-relaxed text-ink-soft">
                      {ritual.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <aside className="space-y-6">
              <div className="rounded-2xl border border-edge bg-surface p-6">
                <h2 className="font-display text-lg font-semibold">
                  The practicalities
                </h2>

                <dl className="mt-4 space-y-4 text-[0.95rem]">
                  <div>
                    <dt className="text-ink-faint">Where they meet</dt>
                    <dd className="mt-0.5 font-semibold">
                      {community.meetingPlace}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-ink-faint">How often</dt>
                    <dd className="mt-0.5 font-semibold">{community.cadence}</dd>
                  </div>
                  <div>
                    <dt className="text-ink-faint">Neighborhood</dt>
                    <dd className="mt-0.5 font-semibold">
                      {community.neighborhood}
                    </dd>
                  </div>
                </dl>

                <h3 className="mt-6 text-ink-faint">Interests</h3>

                <ul className="mt-2 flex flex-wrap gap-2">
                  <li>
                    <TopicChip topic={topic} />
                  </li>
                  {community.relatedTopicSlugs.map((relatedSlug) => (
                    <li key={relatedSlug}>
                      <TopicChip topic={requireTopic(relatedSlug)} />
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-edge bg-surface p-6">
                <h2 className="font-display text-lg font-semibold">
                  {organizers.length === 1 ? "Organizer" : "Organizers"}
                </h2>

                <ul className="mt-4 space-y-4">
                  {organizers.map((organizer) => (
                    <li key={organizer.handle}>
                      <Link
                        href={`/members/${organizer.handle}`}
                        className="group flex items-center gap-3"
                      >
                        <Avatar
                          name={organizer.name}
                          seed={organizer.handle}
                          size="md"
                        />
                        <span className="min-w-0">
                          <span className="block font-semibold underline decoration-transparent decoration-2 underline-offset-4 transition-colors group-hover:decoration-[var(--topic)]">
                            {organizer.name}
                          </span>
                          <span className="block text-sm text-ink-soft">
                            {organizer.role}
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>

                <p className="mt-5 border-t border-edge pt-4 text-sm text-ink-soft">
                  Organizers moderate this community themselves, within the{" "}
                  <Link
                    href="/guidelines"
                    className="font-semibold underline decoration-[var(--topic)] decoration-2 underline-offset-4"
                  >
                    community guidelines
                  </Link>
                  .
                </p>
              </div>
            </aside>
          </div>
        </Container>
      </Section>

      {/* -- Upcoming ------------------------------------------------------ */}
      <Section className="bg-surface">
        <Container>
          <SectionHeading
            eyebrow="Gatherings"
            title="What is coming up"
            action={
              <ButtonLink href="/events" variant="outline">
                All events
              </ButtonLink>
            }
          />

          {upcoming.length > 0 ? (
            <ul className="mt-10 grid gap-6 lg:grid-cols-2">
              {upcoming.map((event) => (
                <li key={event.slug}>
                  <EventCard event={event} showCommunity={false} />
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState
              className="mt-10"
              title="Nothing on the calendar right now"
              description={`${community.name} has not posted its next gathering yet. Its cadence is ${community.cadence.toLowerCase()}, so one is usually not far off.`}
              action={
                <ButtonLink href="/events" variant="outline">
                  See other gatherings
                </ButtonLink>
              }
            />
          )}

          {past.length > 0 ? (
            <>
              <h3 className="mt-14 font-display text-xl font-semibold">
                Previously
              </h3>

              <ul className="mt-6 grid gap-6 lg:grid-cols-2">
                {past.map((event) => (
                  <li key={event.slug}>
                    <EventCard event={event} showCommunity={false} />
                  </li>
                ))}
              </ul>
            </>
          ) : null}
        </Container>
      </Section>

      {/* -- Discussions --------------------------------------------------- */}
      <Section>
        <Container>
          <SectionHeading
            eyebrow="Conversations"
            title={`Threads in ${community.name}`}
            action={
              <ButtonLink href="/discussions" variant="outline">
                All discussions
              </ButtonLink>
            }
          />

          {threads.length > 0 ? (
            <ul className="mt-10 grid gap-6 lg:grid-cols-2">
              {threads.map((discussion) => (
                <li key={discussion.slug}>
                  <DiscussionCard
                    discussion={discussion}
                    showCommunity={false}
                  />
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState
              className="mt-10"
              title="No threads here yet"
              description="This community keeps its conversation to its gatherings. Nothing has been posted to the board."
              action={
                <ButtonLink href="/discussions" variant="outline">
                  Read other discussions
                </ButtonLink>
              }
            />
          )}
        </Container>
      </Section>

      {/* -- Related ------------------------------------------------------- */}
      {related.length > 0 ? (
        <Section className="bg-surface">
          <Container>
            <SectionHeading
              eyebrow="Nearby interests"
              title="Groups that overlap with this one"
            />

            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((candidate) => (
                <li key={candidate.slug}>
                  <CommunityCard community={candidate} />
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}
    </Page>
  );
}
