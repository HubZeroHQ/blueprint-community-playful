import type { Metadata } from "next";

import { site } from "./site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),

  title: {
    default: `${site.name} - ${site.tagline}`,
    template: `%s | ${site.name}`,
  },

  description: site.description,

  applicationName: site.name,

  authors: [
    {
      name: site.author.name,
      url: site.author.url,
    },
  ],

  icons: {
    icon: site.icons.map(({ src, sizes, type }) => ({
      url: src,
      sizes,
      type,
    })),
    apple: "/apple-icon.png",
  },

  alternates: {
    canonical: site.url,
  },

  openGraph: {
    type: "website",
    locale: site.ogLocale,
    siteName: site.name,
    title: `${site.name} - ${site.tagline}`,
    description: site.description,
    url: site.url,
    images: [
      {
        url: site.ogImage,
        width: 1200,
        height: 630,
        alt: `${site.name} - ${site.tagline}`,
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: `${site.name} - ${site.tagline}`,
    description: site.description,
    images: [site.ogImage],
  },
};
