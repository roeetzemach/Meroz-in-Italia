import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/jsonld';

// Crawler policy (BRIEF, "Machines as an audience"): every reputable search and
// AI crawler, training crawlers included, may read the public pages. Only the
// private areas are closed. Names checked against each vendor's page on
// 2026-12-20; re-check them there before changing this list:
//   Google     https://developers.google.com/search/docs/crawling-indexing/overview-google-crawlers
//   OpenAI     https://developers.openai.com/api/docs/bots
//   Anthropic  https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler
//   Perplexity https://docs.perplexity.ai/guides/bots
//   Apple      https://support.apple.com/en-us/119829
//   CommonCrawl https://commoncrawl.org/ccbot
//   DuckDuckGo https://duckduckgo.com/duckduckgo-help-pages/results/duckduckbot
//   Meta       https://developers.facebook.com/docs/sharing/webmasters/web-crawlers
// Bing's crawler page could not be read on that date; Bing is covered by "*".
// A crawler with its own group ignores the "*" group, so every named group
// repeats the same private-area rules.

export const NAMED_CRAWLERS = [
  'Googlebot', 'Googlebot-Image', 'Google-Extended', 'GoogleOther',
  'OAI-SearchBot', 'GPTBot', 'ChatGPT-User',
  'ClaudeBot', 'Claude-SearchBot', 'Claude-User',
  'PerplexityBot', 'Perplexity-User',
  'Applebot', 'Applebot-Extended',
  'CCBot', 'DuckDuckBot',
  'meta-webindexer', 'meta-externalagent', 'facebookexternalhit',
];

export const PRIVATE_PATHS = [
  '/api/',
  '/dashboard', '/he/dashboard', '/en/dashboard',
  '/admin', '/he/admin', '/en/admin',
  '/auth/', '/he/auth/', '/en/auth/',
  '/he/qa-', '/en/qa-',
];

export default function robots(): MetadataRoute.Robots {
  const rule = { allow: '/', disallow: PRIVATE_PATHS };
  return {
    rules: [{ userAgent: '*', ...rule }, { userAgent: NAMED_CRAWLERS, ...rule }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
