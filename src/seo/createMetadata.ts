import type { Metadata } from "next";

import { seoDefaults } from "./defaults";

interface CreateMetadataOptions {
  title?: string;
  description?: string;
  image?: string;
  canonical?: string;
  keywords?: string[];
  /**
   * Pages that should stay out of the index — search result states and other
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
  const pageTitle = title
    ? `${title} | ${seoDefaults.siteName}`
    : seoDefaults.title;

  const pageDescription =
    description ?? seoDefaults.description;

  const url = canonical
    ? new URL(canonical, seoDefaults.url).toString()
    : seoDefaults.url;

  return {
    /*
     * Absolute, because `createMetadata` has already composed the site name
     * into the title. Leaving it as a plain string would let the root
     * metadata's `%s | Commonry` template append it a second time.
     */
    title: { absolute: pageTitle },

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
      title: pageTitle,
      description: pageDescription,
      images: [
        {
          url: image,
        },
      ],
    },

    twitter: {
      card: seoDefaults.twitterCard,
      title: pageTitle,
      description: pageDescription,
      images: [image],
    },
  };
}
