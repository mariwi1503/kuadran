import type { APIRoute } from 'astro';

// Crawling stays allowed before launch too: a crawler has to open a page to see its noindex.
export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap.xml', site).href}\n`);
