import type { MetadataRoute } from "next";

import { seoDefaults } from "./defaults";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // The search page has no content of its own to rank for - it only
      // filters pages that are already indexed individually.
      disallow: ["/search"],
    },

    sitemap: `${seoDefaults.url}/sitemap.xml`,
  };
}
