import { projects, siteConfig, experience, skillGroups } from '@/data/projects';
import { publishedPosts } from '@/content/writing';
import { absoluteUrl, siteDescription } from '@/lib/site';

// llms.txt (https://llmstxt.org): a plain-markdown map of the site for AI assistants.
// Generated from the same data as the pages, so it never drifts.
export const dynamic = 'force-static';

export function GET() {
  const job = experience[0];
  const body = `# ${siteConfig.name}

> ${siteConfig.title} in ${siteConfig.location}. ${siteDescription}

${siteConfig.intro}

- Current role: ${job.role} at ${job.org} (${job.period})
- Contact: ${siteConfig.email}
- GitHub: ${siteConfig.github}
- LinkedIn: ${siteConfig.linkedin}
- Resume (PDF): ${absoluteUrl(siteConfig.resumePath)}
- Open to opportunities: ${siteConfig.openToWork ? 'yes' : 'no'}

## Projects

${projects
  .map(
    (p) =>
      `- [${p.name}](${absoluteUrl(`/projects/${p.id}`)}): ${p.description} Stack: ${p.techStack.join(', ')}.`
  )
  .join('\n')}
${
  publishedPosts.length
    ? `\n## Writing\n\n${publishedPosts
        .map((p) => `- [${p.title}](${absoluteUrl(`/writing/${p.slug}`)}): ${p.summary}`)
        .join('\n')}\n`
    : ''
}
## Skills

${skillGroups.map((g) => `- ${g.label}: ${g.items.join(', ')}`).join('\n')}

## Optional

- [Home](${absoluteUrl('/')})
- [Sitemap](${absoluteUrl('/sitemap.xml')})
`;

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
