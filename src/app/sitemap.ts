import type { MetadataRoute } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://sowtools.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${siteUrl.replace(/\/$/, "")}/`,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
