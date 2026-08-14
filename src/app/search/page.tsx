import {
  SearchExplorer,
  type SearchRecord,
} from "@/components/search/SearchExplorer";
import { Container } from "@/components/layout/Container";
import { Page } from "@/components/layout/Page";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import {
  communities,
  discussions,
  events,
  members,
  requireCommunity,
  requireTopic,
} from "@/content";
import { createMetadata } from "@/seo/createMetadata";
import { accentFromSeed } from "@/utils/accent";
import { formatDate } from "@/utils/datetime";

/**
 * A search page has no standalone content of its own to rank for — the
 * directory pages it searches over do. It is linked from the header for
 * visitors and kept out of the index.
 */
export const metadata = createMetadata({
  title: "Search",
  description:
    "Search every community, gathering, thread, and member on Commonry.",
  noIndex: true,
});

/**
 * The whole directory, flattened into one searchable shape on the server so
 * the browser only ever filters strings it already has.
 */
function buildRecords(): SearchRecord[] {
  const communityRecords: SearchRecord[] = communities.map((community) => {
    const topic = requireTopic(community.topicSlug);

    return {
      id: `community-${community.slug}`,
      kind: "Community",
      title: community.name,
      description: community.summary,
      href: `/communities/${community.slug}`,
      accent: topic.accent,
      topicSlug: topic.slug,
      haystack: [
        community.name,
        community.tagline,
        community.summary,
        community.neighborhood,
        community.meetingPlace,
        community.cadence,
        topic.name,
        ...community.relatedTopicSlugs,
        ...community.rituals.map((ritual) => ritual.title),
      ]
        .join(" ")
        .toLowerCase(),
    };
  });

  const eventRecords: SearchRecord[] = events.map((event) => {
    const community = requireCommunity(event.communitySlug);
    const topic = requireTopic(community.topicSlug);

    return {
      id: `event-${event.slug}`,
      kind: "Event",
      title: event.title,
      description: `${formatDate(event.start)} · ${community.name} · ${event.venue}`,
      href: `/events/${event.slug}`,
      accent: topic.accent,
      topicSlug: topic.slug,
      haystack: [
        event.title,
        event.summary,
        event.venue,
        event.address ?? "",
        event.format,
        event.cost,
        community.name,
        topic.name,
      ]
        .join(" ")
        .toLowerCase(),
    };
  });

  const discussionRecords: SearchRecord[] = discussions.map((discussion) => {
    const community = requireCommunity(discussion.communitySlug);
    const topic = requireTopic(community.topicSlug);

    return {
      id: `discussion-${discussion.slug}`,
      kind: "Discussion",
      title: discussion.title,
      description: `${community.name} · ${discussion.replies.length} ${
        discussion.replies.length === 1 ? "reply" : "replies"
      }`,
      href: `/discussions/${discussion.slug}`,
      accent: topic.accent,
      topicSlug: topic.slug,
      haystack: [
        discussion.title,
        discussion.excerpt,
        ...discussion.body,
        community.name,
        topic.name,
      ]
        .join(" ")
        .toLowerCase(),
    };
  });

  const memberRecords: SearchRecord[] = members.map((member) => ({
    id: `member-${member.handle}`,
    kind: "Member",
    title: member.name,
    description: `${member.role} · ${member.neighborhood}`,
    href: `/members/${member.handle}`,
    accent: accentFromSeed(member.handle),
    haystack: [
      member.name,
      member.role,
      member.neighborhood,
      member.intro,
      ...member.communitySlugs.map((slug) => requireCommunity(slug).name),
    ]
      .join(" ")
      .toLowerCase(),
  }));

  return [
    ...communityRecords,
    ...eventRecords,
    ...discussionRecords,
    ...memberRecords,
  ];
}

export default function SearchPage() {
  const records = buildRecords();

  return (
    <Page>
      <PageHeader
        eyebrow="Search"
        title="Look through everything at once"
        description="Communities, gatherings, threads, and members in one place. Search by interest, by neighborhood, or by the thing you are actually trying to find."
        trail={[
          { label: "Home", href: "/" },
          { label: "Search", href: "/search" },
        ]}
      />

      <Section spacing="flush">
        <Container>
          <SearchExplorer records={records} />
        </Container>
      </Section>
    </Page>
  );
}
