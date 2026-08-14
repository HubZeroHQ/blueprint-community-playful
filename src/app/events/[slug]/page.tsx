import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { EventCard } from "@/components/community/EventCard";
import { ParticipationBar } from "@/components/community/Stat";
import { Container } from "@/components/layout/Container";
import { Page } from "@/components/layout/Page";
import { PageHeader, SectionHeading } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { JsonLd } from "@/components/shared/JsonLd";
import { Avatar } from "@/components/ui/Avatar";
import { ButtonLink } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { DemoAction } from "@/components/ui/DemoAction";
import {
  events,
  getEvent,
  isPastEvent,
  requireCommunity,
  requireMember,
  requireTopic,
  upcomingEventsForCommunity,
} from "@/content";
import { createMetadata } from "@/seo/createMetadata";
import { eventJsonLd } from "@/seo/schema";
import { accentStyle } from "@/utils/accent";
import { formatDateWithWeekday, formatTimeRange } from "@/utils/datetime";

interface EventPageProps {
  params: Promise<{ slug: string }>;
}

/*
 * The directory is a fixed snapshot, so every valid address is known at build
 * time. Closing dynamic params means an unknown slug is answered with a real
 * 404 status by the server, rather than being rendered on demand and cached —
 * which serves the not-found page under a misleading 200.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return events.map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({
  params,
}: EventPageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = getEvent(slug);

  if (!event) {
    return createMetadata({
      title: "Event not found",
      description:
        "This gathering is not on the Commonry calendar. It may have been cancelled or rescheduled.",
      noIndex: true,
    });
  }

  const community = requireCommunity(event.communitySlug);

  return createMetadata({
    title: event.title,
    description: `${formatDateWithWeekday(event.start)} · ${community.name}. ${event.summary}`,
    canonical: `/events/${event.slug}`,
    keywords: [event.title, community.name, event.venue, "community event"],
  });
}

export default async function EventPage({ params }: EventPageProps) {
  const { slug } = await params;
  const event = getEvent(slug);

  if (!event) notFound();

  const community = requireCommunity(event.communitySlug);
  const topic = requireTopic(community.topicSlug);
  const host = requireMember(event.hostHandle);
  const past = isPastEvent(event);
  const alsoFromCommunity = upcomingEventsForCommunity(community.slug).filter(
    (candidate) => candidate.slug !== event.slug
  );

  return (
    <Page style={accentStyle(topic.accent)}>
      <JsonLd data={eventJsonLd(event)} />

      <PageHeader
        eyebrow={community.name}
        title={event.title}
        description={event.summary}
        trail={[
          { label: "Home", href: "/" },
          { label: "Events", href: "/events" },
          { label: event.title, href: `/events/${event.slug}` },
        ]}
      >
        <div className="flex flex-wrap gap-2">
          <Chip className="bg-paper-deep">
            {event.format === "online" ? "Online" : "In person"}
          </Chip>
          <Chip className="bg-paper-deep">{event.cost}</Chip>
          {past ? (
            <Chip className="bg-paper-deep text-ink-soft">Past gathering</Chip>
          ) : null}
        </div>
      </PageHeader>

      <Section spacing="flush">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
            <div>
              <div className="space-y-5 text-lg leading-relaxed text-ink-soft">
                {event.details.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
              </div>

              <h2 className="mt-12 font-display text-2xl font-semibold">
                What to bring
              </h2>

              <ul className="mt-5 space-y-3">
                {event.bringList.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[var(--topic)]"
                    />
                    <span className="leading-relaxed text-ink-soft">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-12 rounded-2xl border border-edge bg-surface p-6 sm:p-8">
                <h2 className="font-display text-xl font-semibold">
                  Hosted by {host.name}
                </h2>

                <div className="mt-5 flex items-start gap-4">
                  <Avatar name={host.name} seed={host.handle} size="lg" />

                  <div>
                    <p className="leading-relaxed text-ink-soft">{host.intro}</p>

                    <Link
                      href={`/members/${host.handle}`}
                      className="mt-3 inline-block font-semibold underline decoration-[var(--topic)] decoration-2 underline-offset-4"
                    >
                      {host.name}&rsquo;s profile
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <aside className="space-y-6 lg:sticky lg:top-[calc(var(--header-height)+1.5rem)] lg:self-start">
              <div className="rounded-2xl border border-edge bg-surface p-6">
                <h2 className="font-display text-lg font-semibold">
                  When and where
                </h2>

                <dl className="mt-4 space-y-4 text-[0.95rem]">
                  <div>
                    <dt className="text-ink-faint">Date</dt>
                    <dd className="mt-0.5 font-semibold">
                      <time dateTime={event.start.slice(0, 10)}>
                        {formatDateWithWeekday(event.start)}
                      </time>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-ink-faint">Time</dt>
                    <dd className="mt-0.5 font-semibold">
                      {formatTimeRange(event.start, event.end)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-ink-faint">
                      {event.format === "online" ? "Format" : "Venue"}
                    </dt>
                    <dd className="mt-0.5 font-semibold">{event.venue}</dd>
                  </div>
                  {event.address ? (
                    <div>
                      <dt className="text-ink-faint">Address</dt>
                      <dd className="mt-0.5 font-semibold not-italic">
                        <address className="not-italic">{event.address}</address>
                      </dd>
                    </div>
                  ) : null}
                  <div>
                    <dt className="text-ink-faint">Cost</dt>
                    <dd className="mt-0.5 font-semibold">{event.cost}</dd>
                  </div>
                </dl>

                <div className="mt-6 border-t border-edge pt-5">
                  <ParticipationBar
                    going={event.going}
                    capacity={event.capacity}
                  />
                </div>

                {past ? (
                  <p className="mt-6 rounded-lg bg-paper-deep px-4 py-3 text-sm text-ink-soft">
                    This gathering has already happened. {event.going} members
                    attended.
                  </p>
                ) : (
                  <DemoAction
                    className="mt-6"
                    label={
                      event.going >= event.capacity
                        ? "Join the waiting list"
                        : "Save my place"
                    }
                    explanation={`In a deployment with accounts, this would hold one of the ${event.capacity} places and send you the meeting details the day before. This blueprint has no accounts and stores nothing, so the count above will not change.`}
                  />
                )}
              </div>

              <div className="rounded-2xl border border-edge bg-[var(--topic-wash)] p-6">
                <h2 className="font-display text-lg font-semibold">
                  {community.name}
                </h2>
                <p className="mt-2 leading-relaxed text-ink-soft">
                  {community.tagline}
                </p>
                <ButtonLink
                  href={`/communities/${community.slug}`}
                  variant="outline"
                  size="sm"
                  className="mt-4"
                >
                  About this community
                </ButtonLink>
              </div>
            </aside>
          </div>
        </Container>
      </Section>

      {alsoFromCommunity.length > 0 ? (
        <Section className="bg-surface">
          <Container>
            <SectionHeading
              eyebrow="Same community"
              title={`Also coming up from ${community.name}`}
            />

            <ul className="mt-10 grid gap-6 lg:grid-cols-2">
              {alsoFromCommunity.map((candidate) => (
                <li key={candidate.slug}>
                  <EventCard event={candidate} showCommunity={false} />
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}
    </Page>
  );
}
