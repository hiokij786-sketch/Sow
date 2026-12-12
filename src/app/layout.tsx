import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sow Business — Business management, made clear",
  description: "A calm, all-in-one workspace to manage sales, customers, inventory, and cash flow.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
