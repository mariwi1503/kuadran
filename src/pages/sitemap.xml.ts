import type { APIRoute } from 'astro';
import { locales, localize, pages, pageUrl } from '../i18n/site';
import { details } from '../i18n/project-details';

export const GET: APIRoute = ({ site }) => {
  const paths = [...pages.map((p) => pageUrl(p, 'en')), ...Object.keys(details.en).map((slug) => `/projects/${slug}/`), '/privacy/'];
  const full = (path: string) => new URL(path, site).href;
  const urls = paths.flatMap((path) => locales.map((lang) => `  <url>
    <loc>${full(localize(path, lang))}</loc>
${locales.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${full(localize(path, l))}"/>`).join('\n')}
  </url>`));
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`, { headers: { 'Content-Type': 'application/xml' } });
};
