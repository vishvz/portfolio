import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { publishedPosts } from '@/content/writing';

export const metadata: Metadata = {
  title: 'Writing',
  description: 'Notes on backend systems: telemetry at scale, databases, and booking under load.',
  alternates: { canonical: '/writing' },
};

export default function WritingPage() {
  // No public page until the first post is published.
  if (publishedPosts.length === 0) notFound();

  return (
    <main id="main-content" className="px-6 lg:px-12 pt-32 pb-24">
      <div className="max-w-3xl mx-auto">
        <p className="text-sm text-accent font-medium tracking-wide uppercase mb-6">Writing</p>
        <h1 className="font-display text-4xl lg:text-5xl font-semibold tracking-tight text-fg mb-12">
          Notes from production.
        </h1>
        <ul className="border-t border-line">
          {publishedPosts.map((post) => (
            <li key={post.slug} className="border-b border-line">
              <Link href={`/writing/${post.slug}`} className="group block py-8">
                <time dateTime={post.date} className="font-mono text-sm text-muted">
                  {new Date(post.date).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}
                </time>
                <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-fg group-hover:text-accent transition-colors">
                  {post.title}
                </h2>
                <p className="mt-2 text-fg-2">{post.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
