import type { MetadataRoute } from 'next';
import { tools } from '@/lib/tools';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com';
  return [
    { url: base, changeFrequency: 'weekly', priority: 1 },
    ...tools.map((tool) => ({ url: base + '/tools/' + tool.slug, changeFrequency: 'monthly' as const, priority: 0.7 })),
    ...['about', 'privacy-policy', 'terms', 'contact'].map((path) => ({ url: base + '/' + path, changeFrequency: 'yearly' as const, priority: 0.3 })),
  ];
}
