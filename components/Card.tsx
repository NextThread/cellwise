import { Article, CATS, mins } from '@/lib/articles';
export default function Card({ a }: { a: Article }) {
  return <li><h3 className="text-xl font-bold m-0"><a href={`/articles/${a.slug}/`} className="no-underline hover:underline">{a.title}</a></h3><p className="my-1">{a.desc}</p><p className="font-ui text-sm text-mute m-0">{CATS[a.cat][0]}, {mins(a)} min read</p></li>;
}
