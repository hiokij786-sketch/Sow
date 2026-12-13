import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://sowtools.vercel.app";
const siteName = "SowTools";
const siteDescription =
  "SowTools business management software helps organize sales, customers, invoices, cash flow, inventory, and your team in one private workspace.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "SowTools | Business Management Software",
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
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-icon", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName,
    title: "SowTools | Business Management Software",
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
    title: "SowTools | Business Management Software",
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
  "@type": "SoftwareApplication",
  name: "SowTools Business Manager",
  alternateName: "Sow Business Manager",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description: siteDescription,
  url: siteUrl,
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
