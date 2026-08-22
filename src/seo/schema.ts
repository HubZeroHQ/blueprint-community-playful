import type { Crumb } from "@/components/layout/Breadcrumbs";
import { site } from "@/config/site";
import {
  requireCommunity,
  requireMember,
  type Community,
  type CommunityEvent,
  type Discussion,
  type Faq,
} from "@/content";
import { organizationJsonLd, type JsonLdObject } from "@/seo/jsonLd";
import { toSchemaDateTime } from "@/utils/datetime";

/**
 * Structured data for the Community architecture, built on top of the generic
 * `organizationJsonLd` supplied by Blueprint Base.
 *
 * Everything here describes content that genuinely exists on the page it is
 * attached to. Commonry publishes no ratings, no review counts, and no
 * attendance figures it cannot show - see `.hubzero/seo/principles.md`,
 * Structured Data Should Reflect Reality.
 */

const absolute = (path: string) => new URL(path, site.url).toString();

/**
 * The generic Organization schema from Blueprint Base, extended with the
 * details Commonry can honestly publish about itself.
 */
export function commonryOrganizationJsonLd(): JsonLdObject {
  return organizationJsonLd({
    description: site.description,
    logo: absolute("/brand/commonry-mark.svg"),
    foundingDate: String(site.founded),
    email: site.contact.email,
    telephone: site.contact.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.contact.address.street}, ${site.contact.address.district}`,
      addressLocality: site.contact.address.city,
      postalCode: site.contact.address.postalCode,
    },
  });
}

export function websiteJsonLd(): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    alternateName: `${site.name} - ${site.tagline}`,
    url: site.url,
    description: site.description,
    inLanguage: "en-US",
  };
}

export function breadcrumbJsonLd(trail: Crumb[]): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.label,
      item: absolute(crumb.href),
    })),
  };
}

export function communityJsonLd(community: Community): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": absolute(`/communities/${community.slug}`),
    name: community.name,
    url: absolute(`/communities/${community.slug}`),
    description: community.summary,
    slogan: community.tagline,
    foundingDate: String(community.foundedYear),
    parentOrganization: {
      "@type": "Organization",
      name: site.name,
      url: site.url,
    },
    areaServed: `${community.neighborhood}, ${site.contact.address.city}`,
    member: community.organizerHandles.map((handle) => {
      const organizer = requireMember(handle);

      return {
        "@type": "Person",
        name: organizer.name,
        url: absolute(`/members/${organizer.handle}`),
      };
    }),
  };
}

export function eventJsonLd(event: CommunityEvent): JsonLdObject {
  const community = requireCommunity(event.communitySlug);
  const host = requireMember(event.hostHandle);

  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.title,
    url: absolute(`/events/${event.slug}`),
    description: event.summary,
    startDate: toSchemaDateTime(event.start),
    endDate: toSchemaDateTime(event.end),
    eventAttendanceMode:
      event.format === "online"
        ? "https://schema.org/OnlineEventAttendanceMode"
        : "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    maximumAttendeeCapacity: event.capacity,
    location:
      event.format === "online"
        ? {
            "@type": "VirtualLocation",
            url: absolute(`/events/${event.slug}`),
          }
        : {
            "@type": "Place",
            name: event.venue,
            address: {
              "@type": "PostalAddress",
              streetAddress: event.address,
              addressLocality: site.contact.address.city,
            },
          },
    organizer: {
      "@type": "Organization",
      name: community.name,
      url: absolute(`/communities/${community.slug}`),
    },
    performer: {
      "@type": "Person",
      name: host.name,
      url: absolute(`/members/${host.handle}`),
    },
  };
}

export function discussionJsonLd(discussion: Discussion): JsonLdObject {
  const author = requireMember(discussion.authorHandle);

  return {
    "@context": "https://schema.org",
    "@type": "DiscussionForumPosting",
    "@id": absolute(`/discussions/${discussion.slug}`),
    headline: discussion.title,
    url: absolute(`/discussions/${discussion.slug}`),
    text: discussion.body.join("\n\n"),
    datePublished: toSchemaDateTime(discussion.postedAt),
    dateModified: toSchemaDateTime(discussion.lastActivityAt),
    author: {
      "@type": "Person",
      name: author.name,
      url: absolute(`/members/${author.handle}`),
    },
    isPartOf: {
      "@type": "Organization",
      name: requireCommunity(discussion.communitySlug).name,
      url: absolute(`/communities/${discussion.communitySlug}`),
    },
    commentCount: discussion.replies.length,
    comment: discussion.replies.map((reply) => {
      const replier = requireMember(reply.handle);

      return {
        "@type": "Comment",
        text: reply.body.join("\n\n"),
        datePublished: toSchemaDateTime(reply.postedAt),
        author: {
          "@type": "Person",
          name: replier.name,
          url: absolute(`/members/${replier.handle}`),
        },
      };
    }),
  };
}

export function personJsonLd(handle: string): JsonLdObject {
  const member = requireMember(handle);

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: member.name,
    url: absolute(`/members/${member.handle}`),
    description: member.intro,
    jobTitle: member.role,
    memberOf: member.communitySlugs.map((slug) => ({
      "@type": "Organization",
      name: requireCommunity(slug).name,
      url: absolute(`/communities/${slug}`),
    })),
  };
}

export function faqJsonLd(items: Faq[]): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
