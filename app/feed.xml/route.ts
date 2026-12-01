import { publishedPosts } from '@/content/writing';
import { siteConfig } from '@/data/projects';
import { absoluteUrl } from '@/lib/site';

// RSS 2.0 feed of published posts.
export const dynamic = 'force-static';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function GET() {
  const items = publishedPosts
    .map(
      (p) => `    <item>
      <title>${esc(p.title)}</title>
      <link>${absoluteUrl(`/writing/${p.slug}`)}</link>
      <guid isPermaLink="true">${absoluteUrl(`/writing/${p.slug}`)}</guid>
      <description>${esc(p.summary)}</description>
      <pubDate>${new Date(p.date).toUTCString()}</pubDate>
    </item>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(`${siteConfig.name}: Writing`)}</title>
    <link>${absoluteUrl('/writing')}</link>
    <atom:link href="${absoluteUrl('/feed.xml')}" rel="self" type="application/rss+xml" />
    <description>Notes on backend systems from ${esc(siteConfig.name)}.</description>
    <language>en</language>
${items}
  </channel>
</rss>
`;

  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
