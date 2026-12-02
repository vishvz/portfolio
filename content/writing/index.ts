/**
 * Post list. Each post is `content/writing/<slug>.mdx`.
 * Keep `title` under 60 chars and `summary` 110-160 chars (search snippet limits).
 * Drafts (`published: false`) are not routed, linked or listed in the sitemap.
 * Flip `published` to true (and set `date`) to publish; the "Writing" nav link
 * appears once at least one post is published.
 */
export const posts = [
  {
    slug: 'mongodb-dashboard-20s-to-2s',
    title: 'Cutting a fleet dashboard from 20 seconds to under 2',
    summary:
      'How denormalized filter fields, indexes matched to real filter combinations and lighter API responses took a 20,000-device dashboard from 20s to under 2s.',
    date: '2026-12-01',
    published: true,
  },
  {
    slug: 'oopchar-seven-services',
    title: "Seven services and a socket: Oopchar's backend",
    summary:
      'How I split a multi-tenant healthcare backend into seven services behind one API gateway, and why real-time chat got a socket service of its own.',
    date: '2026-12-02',
    published: true,
  },
];

export const publishedPosts = posts.filter((p) => p.published);
