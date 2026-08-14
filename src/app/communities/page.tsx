import Link from "next/link";
import type { Metadata } from "next";

import { CommunityCard } from "@/components/community/CommunityCard";
import { Container } from "@/components/layout/Container";
import { Page } from "@/components/layout/Page";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { TopicGlyph } from "@/components/brand/TopicGlyph";
import { CommonryIllustration } from "@/components/brand/CommonryIllustration";
import {
  communities,
  communitiesForTopic,
  getTopic,
  requireTopic,
  topics,
} from "@/content";
import { createMetadata } from "@/seo/createMetadata";
import { accentStyle } from "@/utils/accent";
import { cn } from "@/utils/cn";

interface CommunitiesPageProps {
  searchParams: Promise<{ topic?: string }>;
}

/**
 * Filtering is a server-rendered link, not client state. Each topic view is a
 * real URL with its own metadata and its own place in the sitemap — which is
 * both better for a visitor sharing a link and better for discovery.
 */
export async function generateMetadata({
  searchParams,
}: CommunitiesPageProps): Promise<Metadata> {
  const { topic: topicSlug } = await searchParams;
  const topic = topicSlug ? getTopic(topicSlug) : undefined;

  if (topicSlug && !topic) {
    return createMetadata({
      title: "Communities",
      description:
        "Browse every community on Commonry by interest and neighborhood.",
      noIndex: true,
    });
  }

  if (topic) {
    return createMetadata({
      title: `${topic.name} communities`,
      description: `${communitiesForTopic(topic.slug).length} ${topic.name.toLowerCase()} communities on Commonry. ${topic.blurb}`,
      canonical: `/communities?topic=${topic.slug}`,
      keywords: [topic.name, "communities", "local groups"],
    });
  }

  return createMetadata({
    title: "Communities",
    description:
      "Every community on Commonry, from a shared ceramics kiln to a running group that will not discuss your pace. Browse by interest or by neighborhood.",
    canonical: "/communities",
    keywords: ["communities", "interest groups", "local groups", "meetups"],
  });
}

export default async function CommunitiesPage({
  searchParams,
}: CommunitiesPageProps) {
  const { topic: topicSlug } = await searchParams;
  const activeTopic = topicSlug ? getTopic(topicSlug) : undefined;
  const unknownFilter = Boolean(topicSlug) && !activeTopic;

  const visible = activeTopic
    ? communitiesForTopic(activeTopic.slug)
    : communities;

  return (
    <Page>
      <PageHeader
        eyebrow="Directory"
        title={
          activeTopic
            ? `${activeTopic.name} communities`
            : "Every community on Commonry"
        }
        description={
          activeTopic
            ? activeTopic.blurb
            : "Thirteen groups, each with its own rules, rhythm, and reason to exist. Read what a group actually does before you decide whether it is yours."
        }
        trail={[
          { label: "Home", href: "/" },
          { label: "Communities", href: "/communities" },
        ]}
        style={activeTopic ? accentStyle(activeTopic.accent) : undefined}
        visual={
          !activeTopic ? (
            <CommonryIllustration
              name="community-discovery"
              alt="Fictional neighbors gather in intersecting circles around gardening, making, music, reading, running, and technology."
              sizes="(min-width: 768px) 38vw, 100vw"
              imageClassName="aspect-video object-cover"
            />
          ) : undefined
        }
      >
        {/* Topic filter. Links, so the state survives sharing and refreshing. */}
        <nav aria-label="Filter communities by topic">
          <ul className="flex flex-wrap gap-2">
            <li>
              <FilterLink href="/communities" active={!activeTopic}>
                All {communities.length}
              </FilterLink>
            </li>

            {topics.map((topic) => (
              <li key={topic.slug} style={accentStyle(topic.accent)}>
                <FilterLink
                  href={`/communities?topic=${topic.slug}`}
                  active={activeTopic?.slug === topic.slug}
                >
                  <TopicGlyph
                    topicSlug={topic.slug}
                    className={cn(
                      "h-4 w-4",
                      activeTopic?.slug === topic.slug
                        ? "text-[var(--topic-on)]"
                        : "text-[var(--topic-text)]"
                    )}
                  />
                  {topic.name}
                </FilterLink>
              </li>
            ))}
          </ul>
        </nav>
      </PageHeader>

      <Section spacing="flush">
        <Container>
          {unknownFilter ? (
            <EmptyState
              title="That is not a topic we know"
              description="The interest in the address does not match anything in the directory. It may have been renamed since the link was made."
              action={
                <ButtonLink href="/communities">
                  Browse all communities
                </ButtonLink>
              }
            />
          ) : visible.length === 0 ? (
            <EmptyState
              title="No communities under this interest yet"
              description="Nobody has started a group here. If you were thinking about it, the organizer resources are written for exactly that."
              action={
                <ButtonLink href="/resources" variant="outline">
                  Read the organizer resources
                </ButtonLink>
              }
            />
          ) : (
            <>
              {/* The card titles are h3s, so the results region carries the h2
                  that keeps the outline unbroken. It is announced rather than
                  drawn — the page title above it already says this visually. */}
              <h2 className="sr-only">
                {activeTopic
                  ? `${activeTopic.name} communities`
                  : "All communities"}
              </h2>

              <p className="text-sm text-ink-soft">
                Showing {visible.length} of {communities.length} communities
                {activeTopic ? ` in ${activeTopic.name}` : ""}.
              </p>

              <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {visible.map((community) => (
                  <li key={community.slug}>
                    <CommunityCard community={community} />
                  </li>
                ))}
              </ul>
            </>
          )}
        </Container>
      </Section>

      {/* Cross-links so a filtered view is never a dead end. */}
      {activeTopic ? (
        <Section spacing="flush">
          <Container>
            <div
              style={accentStyle(activeTopic.accent)}
              className="rounded-2xl border border-edge bg-[var(--topic-wash)] p-7 sm:p-10"
            >
              <h2 className="font-display text-2xl font-semibold text-balance">
                Related interests
              </h2>

              <p className="mt-2 text-ink-soft">
                Communities rarely sit under one heading. These overlap with{" "}
                {activeTopic.name.toLowerCase()}.
              </p>

              <ul className="mt-6 flex flex-wrap gap-2">
                {relatedTopicsFor(activeTopic.slug).map((slug) => {
                  const topic = requireTopic(slug);

                  return (
                    <li key={slug} style={accentStyle(topic.accent)}>
                      <Link
                        href={`/communities?topic=${slug}`}
                        className="inline-flex items-center gap-2 rounded-pill border-2 border-edge-strong bg-surface px-4 py-2 text-sm font-semibold transition-[transform,border-color] duration-[var(--duration-fast)] ease-[var(--ease-spring)] hover:-translate-y-0.5 hover:border-[var(--topic)] motion-reduce:transform-none"
                      >
                        <TopicGlyph
                          topicSlug={slug}
                          className="h-4 w-4 text-[var(--topic-text)]"
                        />
                        {topic.name}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Container>
        </Section>
      ) : null}
    </Page>
  );
}

/** Topics that communities in this topic also list as related. */
function relatedTopicsFor(topicSlug: string): string[] {
  const related = new Set<string>();

  for (const community of communitiesForTopic(topicSlug)) {
    for (const slug of community.relatedTopicSlugs) {
      if (slug !== topicSlug) related.add(slug);
    }
  }

  return [...related];
}

function FilterLink({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "true" : undefined}
      className={cn(
        "inline-flex items-center gap-2 rounded-pill border-2 px-4 py-2 text-sm font-semibold",
        "transition-[transform,background-color,border-color,color]",
        "duration-[var(--duration-fast)] ease-[var(--ease-spring)]",
        "hover:-translate-y-0.5 motion-reduce:transform-none",
        active
          ? "border-[var(--topic)] bg-[var(--topic)] text-[var(--topic-on)]"
          : "border-edge-strong bg-surface text-ink hover:border-[var(--topic)]"
      )}
    >
      {children}
    </Link>
  );
}
