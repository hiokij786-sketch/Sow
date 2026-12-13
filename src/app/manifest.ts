import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Sow Business Manager",
    short_name: "Sow",
    description: "Free web-based business management software for small teams worldwide. Manage sales, invoices, expenses, customers, inventory, tasks, and reports; amounts display in PKR.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#faf9f7",
    theme_color: "#f26a21",
    orientation: "any",
    icons: [
      { src: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png", purpose: "any" },
    ],
  };
}
