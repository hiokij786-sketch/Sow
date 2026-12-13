import type { Metadata } from "next";
import { siteName, siteUrl } from "@/lib/site";

export function createPublicPageMetadata(path: string, title: string, description: string): Metadata {
  const pageUrl = new URL(path, siteUrl).toString();
  const socialTitle = `${title} | ${siteName}`;
  const image = new URL("/opengraph-image", siteUrl).toString();

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: pageUrl,
      siteName,
      title: socialTitle,
      description,
      images: [{ url: image, width: 1200, height: 630, alt: socialTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [image],
    },
  };
}
