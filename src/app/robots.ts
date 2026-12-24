import type { MetadataRoute } from "next"

import myProfile from "@/my-profile.json"

export default function robots(): MetadataRoute.Robots {
  const siteUrl = myProfile["ui-domain"]

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  }
}
