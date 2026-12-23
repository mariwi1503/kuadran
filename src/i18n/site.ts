/**
 * Set to true on launch day. Until then every page asks search engines to stay away,
 * because placeholders are still visible.
 */
export const launched = false;

export const locales = ['en', 'id'] as const;
export type Lang = (typeof locales)[number];

export const pages = ['home', 'about', 'services', 'projects', 'contact'] as const;
export type Page = (typeof pages)[number];

const paths: Record<Page, string> = {
  home: '/',
  about: '/about/',
  services: '/services/',
  projects: '/projects/',
  contact: '/contact/',
};

/**
 * English lives at the root, Indonesian under /id. Paths end in a slash: that is how static hosts
 * serve folders, so links and canonical URLs cause no redirect. /about still works, by redirect.
 */
export function localize(path: string, lang: Lang): string {
  return lang === 'en' ? path : `/id${path}`;
}

export const pageUrl = (page: Page, lang: Lang) => localize(paths[page], lang);

/** Turns a URL of either language into the English path, e.g. /id/about/ into /about/. */
export function basePath(pathname: string): string {
  const path = pathname.replace(/^\/id(?=\/|$)/, '').replace(/\/+$/, '');
  return `${path}/`;
}

/** The same page in another language. A missing page has no counterpart, so it leads home. */
export function alternate(pathname: string, lang: Lang): string {
  const path = basePath(pathname);
  return localize(path === '/404/' ? '/' : path, lang);
}

/** Order of the services on the services page and in the footer. Also the anchors, e.g. /services/#web. */
export const serviceIds = ['custom', 'web', 'mobile', 'desktop', 'enterprise', 'consulting', 'integration', 'startups'] as const;
export type ServiceId = (typeof serviceIds)[number];
export const serviceUrl = (id: ServiceId, lang: Lang) => `${pageUrl('services', lang)}#${id}`;

export const company = {
  name: 'PT Mitra Kuadran Teknologi',
  phone: { label: '(0778) 4169062', href: 'tel:+627784169062' },
  whatsapp: { label: '+62 812 3504 5466', href: 'https://wa.me/6281235045466' }, // confirm before launch
  email: 'info@kuadranteknologi.com',
  address: ['Komp. Orchid Business Center', 'Blok A2 No 10, Batam Center', 'Batam 29432'],
  maps: 'https://www.google.com/maps/search/?api=1&query=Orchid+Business+Center+Batam',
  linkedin: 'https://www.linkedin.com/company/zambava-inc-', // confirm before launch
  x: 'https://x.com/kuadraninfo',
  profilePdf: '#company-profile', // placeholder until the PDF is supplied
};
