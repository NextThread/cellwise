import type { Metadata } from 'next';
import { SITE } from './site';
export function meta(title: string, description: string, path: string, type: 'website' | 'article' = 'website'): Metadata {
  const t = title === SITE.name ? title : `${title} | ${SITE.name}`;
  return { title: t, description, alternates: { canonical: path }, openGraph: { title: t, description, url: path, type, siteName: SITE.name }, twitter: { card: 'summary', title: t, description } };
}
