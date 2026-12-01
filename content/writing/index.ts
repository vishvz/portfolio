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
    slug: 'no-double-bookings-postgres',
    title: 'No double bookings under concurrent load',
    summary:
      'Two patients, one slot, the same millisecond. How PostgreSQL transactions keep a multi-tenant booking system honest.',
    date: '2026-12-01',
    published: false,
  },
];

export const publishedPosts = posts.filter((p) => p.published);
