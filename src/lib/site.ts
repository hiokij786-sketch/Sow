const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://sowtools.vercel.app";

export const siteUrl = new URL(configuredSiteUrl).origin;
export const siteName = "SowTools";
