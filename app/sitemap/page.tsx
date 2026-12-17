import { ARTICLES, CATS } from '@/lib/articles';
import { PAGES } from '@/lib/pages';
import { meta } from '@/lib/meta';
export const metadata = meta('Sitemap', 'All pages on Cellwise.', '/sitemap/');
export default function S() {
  return <div className="max-w-[680px] prose-c"><h1>Sitemap</h1><ul>{Object.entries(PAGES).map(([k, p]) => <li key={k}><a href={`/${k}/`}>{p.title}</a></li>)}{Object.entries(CATS).map(([k, c]) => <li key={k}><a href={`/category/${k}/`}>{c[0]}</a></li>)}{ARTICLES.map((a) => <li key={a.slug}><a href={`/articles/${a.slug}/`}>{a.title}</a></li>)}</ul></div>;
}
