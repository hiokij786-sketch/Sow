import type { Metadata } from "next";
import { siteUrl } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Sow — Free Online Image Tools",
    template: "%s | Sow",
  },
  description:
    "Convert, compress, resize, crop and edit images with free online tools. Your images are processed locally in your browser.",
  applicationName: "Sow",
  keywords: [
    "free image tools",
    "image compressor",
    "image resizer",
    "image converter",
    "image cropper",
    "online photo editor",
  ],
  openGraph: {
    type: "website",
    siteName: "Sow",
    title: "Sow — Free Online Image Tools",
    description:
      "Convert, compress, resize, crop and edit images with free online tools. Your images are processed locally in your browser.",
  },
  twitter: {
    card: "summary",
    title: "Sow — Free Online Image Tools",
    description:
      "Free browser-based tools to convert, compress, resize and edit images.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
