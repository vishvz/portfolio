import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/site';

// AI crawlers named explicitly so the intent is clear: this portfolio wants to be
// found in AI search and answers. Remove a line to opt that crawler out.
const aiCrawlers = [
  'GPTBot', // OpenAI training
  'OAI-SearchBot', // ChatGPT search
  'ChatGPT-User', // ChatGPT browsing on a user's behalf
  'ClaudeBot', // Anthropic training
  'Claude-SearchBot', // Claude search
  'Claude-User', // Claude fetching on a user's behalf
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended', // Gemini
  'Applebot-Extended', // Apple Intelligence
  'Bingbot', // also feeds Copilot
  'CCBot', // Common Crawl, used by many models
  'meta-externalagent',
  'DuckAssistBot',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // `/_next/` stays crawlable: search engines need the CSS and JS to render pages.
      { userAgent: '*', allow: '/', disallow: ['/api/'] },
      { userAgent: aiCrawlers, allow: '/' },
    ],
    sitemap: absoluteUrl('/sitemap.xml'),
  };
}
