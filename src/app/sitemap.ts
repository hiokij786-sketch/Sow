import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// These public pages received substantive content/brand updates on this date.
const lastContentUpdated = new Date("2026-12-12T00:00:00.000Z");

const publicRoutes = [
  "/",
  "/about",
  "/sales-management",
  "/invoice-management",
  "/expense-tracker",
  "/inventory-management",
  "/business-dashboard",
  "/small-business-management-guide",
  "/what-is-business-management-software",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return publicRoutes.map((path) => ({
    url: new URL(path, siteUrl).toString(),
    lastModified: lastContentUpdated,
  }));
}
