import type { MetadataRoute } from 'next';
import { ARTICLES, CATS } from '@/lib/articles';
import { PAGES } from '@/lib/pages';
import { SITE } from '@/lib/site';
export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  const u = ['/', '/sitemap/', ...Object.keys(PAGES).map((k) => `/${k}/`), ...Object.keys(CATS).map((k) => `/category/${k}/`), ...ARTICLES.map((a) => `/articles/${a.slug}/`)];
  return u.map((p) => ({ url: SITE.url + p }));
}
