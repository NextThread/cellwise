import { ARTICLES, CATS, SOURCES, mins } from '@/lib/articles';
import { SITE } from '@/lib/site';
import { meta } from '@/lib/meta';
import Card from '@/components/Card';
import Art from '@/components/Art';
import AdSlot from '@/components/AdSlot';
export const dynamicParams = false;
export const generateStaticParams = () => ARTICLES.map((a) => ({ slug: a.slug }));
const get = (s: string) => ARTICLES.find((a) => a.slug === s)!;
export const generateMetadata = ({ params }: { params: { slug: string } }) => { const a = get(params.slug); return meta(a.title, a.desc, `/articles/${a.slug}/`, 'article'); };
export default function Page({ params }: { params: { slug: string } }) {
  const a = get(params.slug), path = `/articles/${a.slug}/`;
  const rel = ARTICLES.filter((x) => x.slug !== a.slug && x.cat === a.cat).concat(ARTICLES.filter((x) => x.slug !== a.slug && x.cat !== a.cat)).slice(0, 3);
  const crumbs = [['Home', '/'], [CATS[a.cat][0], `/category/${a.cat}/`], [a.title, path]];
  const ld = [{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c[0], item: SITE.url + c[1] })) },
    { '@context': 'https://schema.org', '@type': 'Article', headline: a.title, description: a.desc, datePublished: SITE.date, dateModified: SITE.date, mainEntityOfPage: SITE.url + path, author: { '@type': 'Organization', name: SITE.name }, publisher: { '@type': 'Organization', name: SITE.name } }];
  return (
    <article className="max-w-[680px] prose-c">
      {ld.map((o, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(o) }} />)}
      <nav aria-label="Breadcrumb" className="font-ui text-sm text-mute mb-3"><a href="/">Home</a> / <a href={`/category/${a.cat}/`}>{CATS[a.cat][0]}</a> / {a.title}</nav>
      <h1>{a.title}</h1>
      <p className="font-ui text-sm text-mute">Published {SITE.date}, {mins(a)} min read. Reviewed by the {SITE.name} editors; see our <a href="/editorial-policy/">editorial policy</a>.</p>
      <Art slug={a.slug} title={a.title} />
      {a.body.map(([h, b], i) => <section key={i}>{h && <h2>{h}</h2>}<div dangerouslySetInnerHTML={{ __html: b }} /></section>)}
      <AdSlot />
      <section><h2>Sources and further reading</h2><p>Menus and function support vary by version, so confirm against the official documentation:</p><ul>{SOURCES.map(([t, u]) => <li key={u}><a href={u} rel="noopener">{t}</a></li>)}</ul></section>
      <aside className="border-t-2 border-ink mt-10 pt-2"><h2 className="!mt-2">Keep reading</h2><ul className="list !list-none !pl-0">{rel.map((r) => <Card key={r.slug} a={r} />)}</ul></aside>
    </article>
  );
}
