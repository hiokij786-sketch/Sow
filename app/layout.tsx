import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Sow — Image tools, beautifully simple", description: "A complete collection of free image tools. Convert, compress, resize and edit images right in your browser.", applicationName: "Sow" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }