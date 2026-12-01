import type { MetadataRoute } from 'next';
import { projects } from '@/data/projects';
import { publishedPosts } from '@/content/writing';
import { absoluteUrl, contentUpdated } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const updated = new Date(contentUpdated);
  const latestPost = publishedPosts.map((p) => p.date).sort().at(-1);

  return [
    { url: absoluteUrl('/'), lastModified: updated, changeFrequency: 'monthly', priority: 1 },
    ...projects.map((p) => ({
      url: absoluteUrl(`/projects/${p.id}`),
      lastModified: updated,
      changeFrequency: 'yearly' as const,
      priority: 0.8,
    })),
    ...(latestPost
      ? [
          {
            url: absoluteUrl('/writing'),
            lastModified: new Date(latestPost),
            changeFrequency: 'monthly' as const,
            priority: 0.7,
          },
        ]
      : []),
    ...publishedPosts.map((p) => ({
      url: absoluteUrl(`/writing/${p.slug}`),
      lastModified: new Date(p.date),
      changeFrequency: 'yearly' as const,
      priority: 0.7,
    })),
  ];
}
