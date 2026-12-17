import base from './articles-base.json';
import extra from './articles-extra';
import more from './articles-more';
export type Article = { slug: string; cat: string; title: string; desc: string; body: [string, string][] };
export const CATS: Record<string, [string, string]> = {
  formulas: ['Formulas', 'Lookups, logic and sum formulas explained with working examples.'],
  'data-cleanup': ['Data cleanup', 'Fix duplicates, messy text and inconsistent entries.'],
  productivity: ['Productivity', 'Layout habits that make large sheets manageable.'],
  analysis: ['Data analysis', 'Summarize and explore data without complex formulas.'],
};
export const ARTICLES: Article[] = [...(base as unknown as Article[]), ...extra, ...more];
export const words = (a: Article) => a.body.map((b) => b[1]).join(' ').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
export const mins = (a: Article) => Math.max(1, Math.round(words(a) / 220));
export const SOURCES: [string, string][] = [
  ['Microsoft Support: Excel help center', 'https://support.microsoft.com/excel'],
  ['Google Docs Editors Help: Google Sheets', 'https://support.google.com/docs'],
];
