import { PAGES } from '@/lib/pages';
import { meta } from '@/lib/meta';
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(PAGES).map((page) => ({ page }));
export const generateMetadata = ({ params }: { params: { page: string } }) => meta(PAGES[params.page].title, PAGES[params.page].desc, `/${params.page}/`);
export default function Info({ params }: { params: { page: string } }) {
  const p = PAGES[params.page];
  return <div className="max-w-[680px] prose-c"><h1>{p.title}</h1><div dangerouslySetInnerHTML={{ __html: p.html }} /></div>;
}
