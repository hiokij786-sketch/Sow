import type { Metadata, Viewport } from "next";
import { siteName, siteUrl } from "@/lib/site";
import "./globals.css";
const siteDescription =
  "Free web-based business management software for small teams worldwide. Organize invoices, expenses, customers, inventory, tasks, and reports in one workspace; amounts display in PKR.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Sow Business Manager | Small Business Management Software",
    template: "%s | Sow",
  },
  applicationName: siteName,
  description: siteDescription,
  category: "business",
  keywords: ["Sow", "Sow Business Manager", "free business management software", "small business manager"],
  verification: {
    google: "mthvGRKFSmWf1d3IXYwSDXZSjw7eKEI4l6DNXuXz-GA",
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
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48", type: "image/x-icon" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName,
    title: "Sow Business Manager | Small Business Management Software",
    description: siteDescription,
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Sow business management software for sales, customers, inventory, and cash flow",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sow Business Manager | Small Business Management Software",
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
      alternateName: "Sow Business Manager",
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/android-chrome-512x512.png`,
        width: 512,
        height: 512,
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: siteName,
      alternateName: "Sow Business Manager",
      publisher: { "@id": `${siteUrl}/#organization` },
      inLanguage: "en",
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${siteUrl}/#software`,
      name: "Sow Business Manager",
      alternateName: "Sow",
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
