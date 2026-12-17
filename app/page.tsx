import { ARTICLES, CATS } from '@/lib/articles';
import { SITE } from '@/lib/site';
import { meta } from '@/lib/meta';
import Card from '@/components/Card';
export const metadata = meta(SITE.name, `${SITE.tagline}. Original how-to guides for formulas, data cleanup, analysis and productivity.`, '/');
export default function Home() {
  return (<>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebSite', name: SITE.name, url: SITE.url }) }} />
    <section className="gridbg -mx-5 px-5 py-14 border-b border-grid mb-8"><h1 className="font-ui font-bold text-4xl md:text-5xl leading-tight max-w-[16ch] m-0 mb-3">Spreadsheet problems, solved step by step.</h1>
      <p className="text-mute max-w-[46ch] mb-5">Short guides for Excel and Google Sheets. Each one starts with the problem you have and ends with a formula or setting that fixes it.</p>
      <span aria-hidden="true" className="inline-block bg-card border-2 border-link px-3 py-1 font-mono text-base">=XLOOKUP(E2, A:A, C:C, &quot;Not found&quot;)</span></section>
    <h2 className="!mt-0">Latest guides</h2><ul className="list">{ARTICLES.map((a) => <Card key={a.slug} a={a} />)}</ul>
    <h2>Browse by topic</h2><ul className="list">{Object.entries(CATS).map(([s, c]) => <li key={s}><h3 className="text-xl font-bold m-0"><a href={`/category/${s}/`} className="no-underline hover:underline">{c[0]}</a></h3><p className="m-0">{c[1]}</p></li>)}</ul>
  </>);
}
