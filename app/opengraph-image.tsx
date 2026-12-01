import { siteConfig } from '@/data/projects';
import { ogImage, ogSize, ogContentType } from '@/lib/og';

export const alt = `${siteConfig.name}, ${siteConfig.title}`;
export const size = ogSize;
export const contentType = ogContentType;

export default function OpengraphImage() {
  return ogImage({
    eyebrow: siteConfig.location,
    title: siteConfig.name,
    subtitle: siteConfig.title,
    stats: siteConfig.proof,
  });
}
