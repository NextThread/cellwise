import { ARTICLES } from '@/lib/articles';
export const dynamic = 'force-static';
export function GET() { return Response.json(ARTICLES.map((a) => ({ t: a.title, d: a.desc, u: `/articles/${a.slug}/` }))); }
