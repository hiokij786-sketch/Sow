import type { Metadata } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://sowtools.vercel.app";
const siteName = "SowTools";

export function createPublicPageMetadata(path: string, title: string, description: string): Metadata {
  const pageUrl = `${siteUrl}${path}`;
  const socialTitle = `${title} | ${siteName}`;
  const image = `${siteUrl}/opengraph-image`;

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
