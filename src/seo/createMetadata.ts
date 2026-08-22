import type { Metadata } from "next";

import { seoDefaults } from "./defaults";

interface CreateMetadataOptions {
  title?: string;
  description?: string;
  image?: string;
  canonical?: string;
  keywords?: string[];
  /**
   * Pages that should stay out of the index - search result states and other
   * routes with no standalone search intent. A noindex page also drops its
   * canonical, since declaring a canonical for a page you are asking search
   * engines to ignore sends contradictory signals.
   */
  noIndex?: boolean;
}

export function createMetadata({
  title,
  description,
  image = seoDefaults.image,
  canonical,
  keywords = [],
  noIndex = false,
}: CreateMetadataOptions = {}): Metadata {
  const socialTitle = title
    ? `${title} | ${seoDefaults.siteName}`
    : seoDefaults.title;

  const pageDescription =
    description ?? seoDefaults.description;

  const url = canonical
    ? new URL(canonical, seoDefaults.url).toString()
    : seoDefaults.url;

  return {
    /*
     * Page titles stay bare so the root template appends Commonry once.
     * Social titles do not use that template, so they are composed above.
     */
    title: title ?? { absolute: seoDefaults.title },

    description: pageDescription,

    keywords,

    robots: noIndex
      ? { index: false, follow: true }
      : seoDefaults.robots,

    alternates: noIndex
      ? undefined
      : {
          canonical: url,
        },

    openGraph: {
      type: seoDefaults.type,
      locale: seoDefaults.locale,
      url,
      siteName: seoDefaults.siteName,
      title: socialTitle,
      description: pageDescription,
      images: [
        {
          url: image,
        },
      ],
    },

    twitter: {
      card: seoDefaults.twitterCard,
      title: socialTitle,
      description: pageDescription,
      images: [image],
    },
  };
}
