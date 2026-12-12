import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTool, tools } from '@/lib/tools';
import ToolStudio from '@/components/tool-studio';

export function generateStaticParams() {
  return tools.map((tool) => ({ slug: tool.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const tool = getTool(params.slug);
  if (!tool) return { title: 'Tool not found' };
  return {
    title: tool.name + ' — Free Online Image Tool',
    description: tool.description + ' Process images privately in your browser with Sow.',
    openGraph: { title: tool.name + ' | Sow', description: tool.description, type: 'website' },
  };
}

export default function ToolPage({ params }: { params: { slug: string } }) {
  if (!getTool(params.slug)) notFound();
  return <ToolStudio />;
}
