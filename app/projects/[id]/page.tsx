import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Flow from '@/components/Flow';
import { JsonLdScript } from '@/components/JsonLd';
import { absoluteUrl, personRef, contentUpdated } from '@/lib/site';
import { projects, experience } from '@/data/projects';

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  if (!project) return {};
  const title = project.seoTitle;
  const url = `/projects/${project.id}`;
  return {
    title,
    description: project.description,
    keywords: [project.name, ...project.techStack, `${project.type} software`],
    alternates: { canonical: url },
    // Child openGraph/twitter replace the parent's, so siteName and card type are repeated.
    openGraph: {
      type: 'article',
      url,
      title,
      description: project.description,
      siteName: 'Vishvajeetsinh Zala Portfolio',
    },
    twitter: { card: 'summary_large_image', title, description: project.description },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params;
  const index = projects.findIndex((p) => p.id === id);
  if (index === -1) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  const url = absoluteUrl(`/projects/${project.id}`);

  return (
    <main id="main-content" className="px-6 lg:px-12 pt-32 pb-24">
      <JsonLdScript
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'CreativeWork',
            '@id': `${url}#work`,
            name: project.name,
            headline: `${project.name}: ${project.tagline}`,
            description: project.description,
            url,
            image: `${url}/opengraph-image`,
            author: personRef,
            creator: personRef,
            sourceOrganization: { '@type': 'Organization', name: experience[0].org },
            keywords: project.techStack.join(', '),
            dateModified: contentUpdated,
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
              { '@type': 'ListItem', position: 2, name: 'Projects', item: absoluteUrl('/#projects') },
              { '@type': 'ListItem', position: 3, name: project.name, item: url },
            ],
          },
        ]}
      />
      <article className="max-w-6xl mx-auto">
        <Link href="/#projects" className="inline-flex items-center min-h-11 text-sm text-muted hover:text-fg transition-colors">
          ← All projects
        </Link>

        <header className="mt-6 mb-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-end">
          <div className="lg:col-span-8">
            <p className="text-sm text-accent font-medium tracking-wide uppercase mb-4">
              {project.type} · built at {experience[0].org}
            </p>
            <h1 className="font-display text-5xl lg:text-7xl font-semibold tracking-tight text-fg leading-[1.02] mb-6">
              {project.name}
            </h1>
            <p className="text-xl lg:text-2xl text-fg-2 max-w-2xl">{project.description}</p>
          </div>
          {project.metric && (
            <div className="lg:col-span-4 lg:text-right">
              <p className="font-mono text-5xl lg:text-6xl tracking-tight text-accent">{project.metric.value}</p>
              <p className="mt-1 text-sm text-muted">{project.metric.label}</p>
            </div>
          )}
        </header>

        <section aria-labelledby="architecture" className="mb-20">
          <h2 id="architecture" className="font-display text-2xl lg:text-3xl font-semibold tracking-tight text-fg mb-8">
            Architecture
          </h2>
          <Flow steps={project.flow} note={project.flowNote} />
          <ul className="mt-8 flex flex-wrap gap-2" aria-label="Tech stack">
            {project.techStack.map((tech) => (
              <li key={tech} className="text-xs px-2 py-1 bg-raised text-fg-2 border border-line">
                {tech}
              </li>
            ))}
          </ul>
        </section>

        {project.challenges && (
          <section aria-labelledby="problems" className="mb-20">
            <h2 id="problems" className="font-display text-2xl lg:text-3xl font-semibold tracking-tight text-fg mb-8">
              Problems worth solving
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
              {project.challenges.map((c) => (
                <div key={c.title} className="border-t border-line pt-6">
                  <h3 className="font-display text-xl font-semibold text-fg mb-3">{c.title}</h3>
                  <p className="text-fg-2 leading-relaxed">{c.body}</p>
                  {c.href && (
                    <Link href={c.href} className="group mt-3 inline-flex items-center gap-1 min-h-11 text-sm font-medium text-accent">
                      Read the full story
                      <span className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">→</span>
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        <section aria-labelledby="built" className="mb-20">
          <h2 id="built" className="font-display text-2xl lg:text-3xl font-semibold tracking-tight text-fg mb-8">
            What I built
          </h2>
          <ul className="space-y-3 max-w-3xl">
            {project.highlights.map((h) => (
              <li key={h} className="text-lg text-fg-2 leading-relaxed pl-5 relative">
                <span className="absolute left-0 text-muted" aria-hidden="true">—</span>
                {h}
              </li>
            ))}
          </ul>
        </section>

        <Link
          href={`/projects/${next.id}`}
          className="group block border-t border-line pt-8"
        >
          <span className="text-sm text-muted">Next project</span>
          <span className="mt-2 flex items-baseline gap-3 font-display text-3xl lg:text-4xl font-semibold tracking-tight text-fg group-hover:text-accent transition-colors">
            {next.name}
            <span className="inline-block transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">→</span>
          </span>
          <span className="mt-1 block text-fg-2">{next.tagline}</span>
        </Link>
      </article>
    </main>
  );
}
