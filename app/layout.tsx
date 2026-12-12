import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: { default: 'Sow — Free Online Image Tools', template: '%s | Sow' },
  description: 'Simple, private image tools that run directly in your browser. Resize, convert, compress and edit images without uploading them.',
  applicationName: 'Sow',
  keywords: ['free image tools', 'image resizer', 'image compressor', 'image converter', 'private image editor'],
  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } : undefined,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><body>{children}</body></html>;
}
