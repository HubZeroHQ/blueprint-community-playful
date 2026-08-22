import { site } from "@/config/site";

export const seoDefaults = {
  title: `${site.name} - ${site.tagline}`,

  description: site.description,

  siteName: site.name,

  url: site.url,

  image: site.ogImage,

  locale: site.ogLocale,

  type: "website",

  twitterCard: "summary_large_image",

  robots: {
    index: true,
    follow: true,
  },
} as const;
