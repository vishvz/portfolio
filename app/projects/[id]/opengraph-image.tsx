import { projects, siteConfig } from '@/data/projects';
import { ogImage, ogSize, ogContentType } from '@/lib/og';

export const size = ogSize;
export const contentType = ogContentType;
export const alt = 'Project case study';

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id)!;
  return ogImage({
    eyebrow: `Case study · ${siteConfig.name}`,
    title: project.name,
    subtitle: project.tagline,
    stats: project.metric ? [project.metric] : [],
  });
}
