import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://sowtools.vercel.app";
const siteName = "SowTools";
const siteDescription =
  "Web-based business management software for small teams worldwide. Organize invoices, expenses, customers, inventory, tasks, and reports in one workspace; amounts display in PKR.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "SowTools Business Manager | Small Business Management Software",
    template: "%s | SowTools",
  },
  applicationName: siteName,
  description: siteDescription,
  category: "business",
  verification: {
    google: "mthvGRKFSmWf1d3IXYwSDXZSjw7eKEI4l6DNXuXz-GA",
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-icon", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName,
    title: "SowTools Business Manager | Small Business Management Software",
    description: siteDescription,
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "SowTools business management software for sales, customers, inventory, and cash flow",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SowTools Business Manager | Small Business Management Software",
    description: siteDescription,
    images: ["/opengraph-image"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f26a21",
  colorScheme: "light",
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: siteName,
      alternateName: ["Sow Tools", "SowTools Business Manager"],
      url: siteUrl,
      logo: { "@type": "ImageObject", url: `${siteUrl}/icon.svg` },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: siteName,
      alternateName: ["Sow Tools", "SowTools Business Manager"],
      publisher: { "@id": `${siteUrl}/#organization` },
      inLanguage: "en",
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${siteUrl}/#software`,
      name: "SowTools Business Manager",
      alternateName: ["SowTools", "Sow Tools", "SowTools Business Manager"],
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description: siteDescription,
      url: siteUrl,
      publisher: { "@id": `${siteUrl}/#organization` },
      featureList: [
        "Sales and invoice tracking",
        "Expense and cash-flow tracking",
        "Customer and team records",
        "Inventory management",
        "Tasks and business reports",
      ],
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
