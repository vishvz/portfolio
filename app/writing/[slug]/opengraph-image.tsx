import { publishedPosts } from '@/content/writing';
import { siteConfig } from '@/data/projects';
import { ogImage, ogSize, ogContentType } from '@/lib/og';

export const size = ogSize;
export const contentType = ogContentType;
export const alt = 'Article';

export function generateStaticParams() {
  return publishedPosts.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = publishedPosts.find((p) => p.slug === slug)!;
  return ogImage({ eyebrow: `Writing · ${siteConfig.name}`, title: post.title });
}
