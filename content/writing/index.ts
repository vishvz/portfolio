/**
 * Post list. Each post is `content/writing/<slug>.mdx`.
 * Drafts (`published: false`) are not routed, linked or listed in the sitemap.
 * Flip `published` to true (and set `date`) to publish; the "Writing" nav link
 * appears once at least one post is published.
 */
export const posts = [
  {
    slug: 'mongodb-dashboard-20s-to-2s',
    title: 'Cutting a fleet dashboard from 20 seconds to under 2',
    summary:
      'Denormalized filter fields, indexes that match how people actually filter, and less data on the wire: how a dashboard over ~20,000 IoT devices went from 20 seconds to under 2.',
    date: '2026-12-01',
    published: true,
  },
  {
    slug: 'no-double-bookings-postgres',
    title: 'No double bookings: appointment scheduling under concurrent load',
    summary:
      'Two patients, one slot, the same millisecond. How PostgreSQL transactions keep a multi-tenant booking system honest.',
    date: '2026-12-01',
    published: false,
  },
];

export const publishedPosts = posts.filter((p) => p.published);
