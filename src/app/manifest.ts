import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "SowTools Business Manager",
    short_name: "SowTools",
    description: "Web-based business management software for small teams worldwide. Manage sales, invoices, expenses, customers, inventory, tasks, and reports; amounts display in PKR.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#faf9f7",
    theme_color: "#f26a21",
    orientation: "any",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
