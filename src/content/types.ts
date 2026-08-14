/**
 * The Commonry content model.
 *
 * Everything a visitor sees is defined by these structures and read at build
 * time. There is no database and no API behind them — see `README.md` and the
 * "How this demonstration works" note on the About page.
 */

/** The five accent colors of the Commonry palette. */
export type Accent =
  | "grape"
  | "tangerine"
  | "lagoon"
  | "sunbeam"
  | "blush";

export interface Topic {
  slug: string;
  name: string;
  /** One sentence describing the kind of person who follows this topic. */
  blurb: string;
  accent: Accent;
}

export interface CommunityRitual {
  title: string;
  description: string;
}

export interface Community {
  slug: string;
  name: string;
  tagline: string;
  /** Card-length summary. One or two sentences. */
  summary: string;
  /** Full description, one paragraph per entry. */
  story: string[];
  topicSlug: string;
  relatedTopicSlugs: string[];
  neighborhood: string;
  meetingPlace: string;
  cadence: string;
  memberCount: number;
  foundedYear: number;
  /** The recurring things this group actually does together. */
  rituals: CommunityRitual[];
  organizerHandles: string[];
}

export interface MemberContributions {
  discussionsStarted: number;
  eventsHosted: number;
  communitiesJoined: number;
}

export interface Member {
  handle: string;
  name: string;
  /** What they do outside Commonry — the thing that brought them here. */
  role: string;
  neighborhood: string;
  /** ISO date the member joined Commonry. */
  joined: string;
  /** Card-length introduction. */
  intro: string;
  /** Profile-page introduction, one paragraph per entry. */
  bio: string[];
  topicSlugs: string[];
  communitySlugs: string[];
  /** Communities this member organizes, a subset of `communitySlugs`. */
  organizes: string[];
  contributions: MemberContributions;
}

export type EventFormat = "in-person" | "online";

export interface CommunityEvent {
  slug: string;
  title: string;
  communitySlug: string;
  hostHandle: string;
  /** ISO date-time, local to Marrowfield. */
  start: string;
  end: string;
  format: EventFormat;
  venue: string;
  /** Street address, omitted for online gatherings. */
  address?: string;
  capacity: number;
  going: number;
  cost: string;
  summary: string;
  details: string[];
  /** What to bring or expect, so a first-timer knows what they are walking into. */
  bringList: string[];
}

export interface DiscussionReply {
  handle: string;
  postedAt: string;
  body: string[];
}

export interface Discussion {
  slug: string;
  title: string;
  communitySlug: string;
  authorHandle: string;
  postedAt: string;
  lastActivityAt: string;
  excerpt: string;
  body: string[];
  replies: DiscussionReply[];
}

export type ResourceKind =
  | "Guide"
  | "Checklist"
  | "Template"
  | "Policy";

export interface Resource {
  slug: string;
  title: string;
  description: string;
  kind: ResourceKind;
  readingTime: string;
  /** Sections of the resource, rendered on the resources page. */
  points: string[];
}

export interface Story {
  slug: string;
  title: string;
  quote: string;
  memberHandle: string;
  communitySlug: string;
  body: string[];
}

export interface Faq {
  question: string;
  answer: string;
}
