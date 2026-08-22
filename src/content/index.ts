import { toMinuteNumber } from "@/utils/datetime";

import { communities } from "./communities";
import { discussions } from "./discussions";
import { events } from "./events";
import { faqs } from "./faqs";
import { members } from "./members";
import { resources } from "./resources";
import { stories } from "./stories";
import { topics } from "./topics";
import type {
  Community,
  CommunityEvent,
  Discussion,
  Member,
  Topic,
} from "./types";

export { communities, discussions, events, faqs, members, resources, stories, topics };
export type * from "./types";

/**
 * Commonry’s content is a fixed snapshot rather than live data. Every "recent"
 * and "upcoming" label on the site is measured against this date, so what a
 * visitor reads stays stable and matches between the server and the browser.
 */
export const directorySnapshot = "2026-08-14";

/* -- Lookups ---------------------------------------------------------- */

const communityBySlug = new Map(communities.map((c) => [c.slug, c]));
const memberByHandle = new Map(members.map((m) => [m.handle, m]));
const topicBySlug = new Map(topics.map((t) => [t.slug, t]));
const eventBySlug = new Map(events.map((e) => [e.slug, e]));
const discussionBySlug = new Map(discussions.map((d) => [d.slug, d]));

export const getCommunity = (slug: string) => communityBySlug.get(slug);
export const getMember = (handle: string) => memberByHandle.get(handle);
export const getTopic = (slug: string) => topicBySlug.get(slug);
export const getEvent = (slug: string) => eventBySlug.get(slug);
export const getDiscussion = (slug: string) => discussionBySlug.get(slug);

/**
 * Resolve-or-throw variants for content the data model guarantees exists -
 * a community“s own topic, an event”s own community. A miss is a content bug,
 * not a missing page, and should fail the build rather than render blank.
 */
function mustFind<T>(value: T | undefined, label: string): T {
  if (!value) {
    throw new Error(`Commonry content is inconsistent: ${label} not found.`);
  }

  return value;
}

export const requireCommunity = (slug: string): Community =>
  mustFind(communityBySlug.get(slug), `community "${slug}"`);

export const requireMember = (handle: string): Member =>
  mustFind(memberByHandle.get(handle), `member "${handle}"`);

export const requireTopic = (slug: string): Topic =>
  mustFind(topicBySlug.get(slug), `topic "${slug}"`);

/* -- Events ------------------------------------------------------------ */

const snapshotOrdinal = toMinuteNumber(directorySnapshot);

const byStartAscending = (a: CommunityEvent, b: CommunityEvent) =>
  toMinuteNumber(a.start) - toMinuteNumber(b.start);

export const upcomingEvents = events
  .filter((event) => toMinuteNumber(event.start) >= snapshotOrdinal)
  .sort(byStartAscending);

export const pastEvents = events
  .filter((event) => toMinuteNumber(event.start) < snapshotOrdinal)
  .sort((a, b) => toMinuteNumber(b.start) - toMinuteNumber(a.start));

export const isPastEvent = (event: CommunityEvent) =>
  toMinuteNumber(event.start) < snapshotOrdinal;

export const upcomingEventsForCommunity = (slug: string) =>
  upcomingEvents.filter((event) => event.communitySlug === slug);

export const pastEventsForCommunity = (slug: string) =>
  pastEvents.filter((event) => event.communitySlug === slug);

export const eventsHostedBy = (handle: string) =>
  [...upcomingEvents, ...pastEvents].filter(
    (event) => event.hostHandle === handle
  );

/* -- Discussions -------------------------------------------------------- */

export const discussionsByActivity = [...discussions].sort(
  (a, b) => toMinuteNumber(b.lastActivityAt) - toMinuteNumber(a.lastActivityAt)
);

export const discussionsForCommunity = (slug: string) =>
  discussionsByActivity.filter(
    (discussion) => discussion.communitySlug === slug
  );

export const discussionsStartedBy = (handle: string) =>
  discussionsByActivity.filter(
    (discussion) => discussion.authorHandle === handle
  );

/** Threads a member has replied to but did not start. */
export const discussionsRepliedToBy = (handle: string) =>
  discussionsByActivity.filter(
    (discussion) =>
      discussion.authorHandle !== handle &&
      discussion.replies.some((reply) => reply.handle === handle)
  );

/** Everyone who has posted in a thread, author first, without duplicates. */
export const participantsIn = (discussion: Discussion): Member[] => {
  const handles = [
    discussion.authorHandle,
    ...discussion.replies.map((reply) => reply.handle),
  ];

  return [...new Set(handles)].map(requireMember);
};

/* -- Communities and members ------------------------------------------- */

export const communitiesForTopic = (topicSlug: string) =>
  communities.filter((community) => community.topicSlug === topicSlug);

export const organizersOfCommunity = (community: Community) =>
  community.organizerHandles.map(requireMember);

export const communitiesForMember = (member: Member) =>
  member.communitySlugs.map(requireCommunity);

/** Communities that share a topic with this one, excluding itself. */
export const relatedCommunities = (community: Community, limit = 3) => {
  const interests = new Set([
    community.topicSlug,
    ...community.relatedTopicSlugs,
  ]);

  return communities
    .filter(
      (candidate) =>
        candidate.slug !== community.slug &&
        (interests.has(candidate.topicSlug) ||
          candidate.relatedTopicSlugs.some((slug) => interests.has(slug)))
    )
    .sort((a, b) => b.memberCount - a.memberCount)
    .slice(0, limit);
};

/* -- Directory totals --------------------------------------------------- */

export const directoryTotals = {
  communities: communities.length,
  members: communities.reduce(
    (total, community) => total + community.memberCount,
    0
  ),
  upcomingEvents: upcomingEvents.length,
  discussions: discussions.length,
  neighborhoods: new Set(
    communities
      .map((community) => community.neighborhood)
      .filter((neighborhood) => neighborhood !== "All districts")
  ).size,
} as const;
