import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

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
  }));
}
