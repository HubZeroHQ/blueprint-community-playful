import type { MetadataRoute } from "next";

import {
  communities,
  discussions,
  events,
  members,
  topics,
} from "@/content";
import { site } from "@/config/site";

import { seoDefaults } from "./defaults";

/**
 * Every indexable route, built from the same content the pages render - so a
 * community added to the directory appears in the sitemap without anyone
 * remembering to add it. `/search` is deliberately absent: it is noindex.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(site.contentUpdated);
  const url = (path: string) => `${seoDefaults.url}${path}`;

  const staticRoutes: MetadataRoute.Sitemap = [
    { path: "", changeFrequency: "daily" as const, priority: 1 },
    { path: "/communities", changeFrequency: "daily" as const, priority: 0.9 },
    { path: "/events", changeFrequency: "daily" as const, priority: 0.9 },
    { path: "/discussions", changeFrequency: "daily" as const, priority: 0.8 },
    { path: "/members", changeFrequency: "weekly" as const, priority: 0.7 },
    { path: "/about", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/resources", changeFrequency: "monthly" as const, priority: 0.6 },
    { path: "/guidelines", changeFrequency: "yearly" as const, priority: 0.5 },
    { path: "/contact", changeFrequency: "yearly" as const, priority: 0.5 },
    { path: "/privacy", changeFrequency: "yearly" as const, priority: 0.3 },
    { path: "/terms", changeFrequency: "yearly" as const, priority: 0.3 },
  ].map(({ path, changeFrequency, priority }) => ({
    url: url(path),
    lastModified,
    changeFrequency,
    priority,
  }));

  const topicRoutes = topics.map((topic) => ({
    url: url(`/communities?topic=${topic.slug}`),
    lastModified,
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  const communityRoutes = communities.map((community) => ({
    url: url(`/communities/${community.slug}`),
    lastModified,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const eventRoutes = events.map((event) => ({
    url: url(`/events/${event.slug}`),
    lastModified,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const discussionRoutes = discussions.map((discussion) => ({
    url: url(`/discussions/${discussion.slug}`),
    lastModified,
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  const memberRoutes = members.map((member) => ({
    url: url(`/members/${member.handle}`),
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  return [
    ...staticRoutes,
    ...topicRoutes,
    ...communityRoutes,
    ...eventRoutes,
    ...discussionRoutes,
    ...memberRoutes,
  ];
}
