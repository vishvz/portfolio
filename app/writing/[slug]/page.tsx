import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { publishedPosts } from '@/content/writing';
import { JsonLdScript } from '@/components/JsonLd';
import { absoluteUrl, personRef } from '@/lib/site';

type Props = { params: Promise<{ slug: string }> };

// Drafts are never routed.
export const dynamicParams = false;

export function generateStaticParams() {
  return publishedPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = publishedPosts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    // Post titles are long enough on their own; skip the " | name" suffix.
    title: { absolute: post.title },
    description: post.summary,
    alternates: { canonical: `/writing/${post.slug}` },
    openGraph: {
      type: 'article',
      url: `/writing/${post.slug}`,
      title: post.title,
      description: post.summary,
      publishedTime: post.date,
      authors: ['Vishvajeetsinh Zala'],
      siteName: 'Vishvajeetsinh Zala Portfolio',
    },
    twitter: { card: 'summary_large_image', title: post.title, description: post.summary },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = publishedPosts.find((p) => p.slug === slug);
  if (!post) notFound();
  const { default: Body } = await import(`@/content/writing/${slug}.mdx`);

  const url = absoluteUrl(`/writing/${post.slug}`);

  return (
    <main id="main-content" className="px-6 lg:px-12 pt-32 pb-24">
      <JsonLdScript
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: post.title,
            description: post.summary,
            url,
            mainEntityOfPage: url,
            image: `${url}/opengraph-image`,
            datePublished: post.date,
            dateModified: post.date,
            author: personRef,
            publisher: personRef,
            inLanguage: 'en',
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
              { '@type': 'ListItem', position: 2, name: 'Writing', item: absoluteUrl('/writing') },
              { '@type': 'ListItem', position: 3, name: post.title, item: url },
            ],
          },
        ]}
      />
      <article className="max-w-2xl mx-auto">
        <Link href="/writing" className="inline-flex items-center min-h-11 text-sm text-muted hover:text-fg transition-colors">
          ← Writing
        </Link>
        <header className="mt-6 mb-12">
          <time dateTime={post.date} className="font-mono text-sm text-muted">
            {new Date(post.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
          </time>
          <h1 className="mt-3 font-display text-4xl lg:text-5xl font-semibold tracking-tight text-fg leading-[1.08]">
            {post.title}
          </h1>
        </header>
        <div className="prose-post">
          <Body />
        </div>
      </article>
    </main>
  );
}
