import { siteConfig } from '@/data/projects';

/**
 * Canonical origin, no trailing slash. Order: explicit env var, then the production
 * domain Vercel injects at build time, then the address on the resume.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  'https://vishvz.vercel.app'
).replace(/\/+$/, '');

export const absoluteUrl = (path = '/') => `${siteUrl}${path === '/' ? '' : path}`;

/**
 * The name Google shows above results (instead of "Vercel"). Must match the WebSite
 * JSON-LD name and og:site_name on every page.
 */
export const siteName = siteConfig.name;

/** Bump when page content changes; used by the sitemap and structured data. */
export const contentUpdated = '2026-12-02';

export const siteDescription =
  'Full-stack software engineer building reliable systems for healthcare, IoT and enterprise: MERN stack, Next.js, NestJS, PostgreSQL.';

/** Stable @id so every page's structured data points at the same Person. */
export const personId = `${siteUrl}/#person`;

export const personRef = { '@id': personId, '@type': 'Person', name: siteConfig.name };
