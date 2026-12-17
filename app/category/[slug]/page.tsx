import { ARTICLES, CATS } from '@/lib/articles';
import { meta } from '@/lib/meta';
import Card from '@/components/Card';
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(CATS).map((slug) => ({ slug }));
export const generateMetadata = ({ params }: { params: { slug: string } }) => meta(CATS[params.slug][0], CATS[params.slug][1], `/category/${params.slug}/`);
export default function Cat({ params }: { params: { slug: string } }) {
  const c = CATS[params.slug];
  return <><nav aria-label="Breadcrumb" className="font-ui text-sm text-mute mb-3"><a href="/">Home</a> / {c[0]}</nav><h1>{c[0]}</h1><p>{c[1]}</p><ul className="list">{ARTICLES.filter((a) => a.cat === params.slug).map((a) => <Card key={a.slug} a={a} />)}</ul></>;
}
