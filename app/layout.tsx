import './globals.css';
import type { Metadata } from 'next';
import { SITE } from '@/lib/site';
import Header from '@/components/Header';
import Consent from '@/components/Consent';
import CookieLink from '@/components/CookieLink';
export const metadata: Metadata = {
  metadataBase: new URL(SITE.url), title: { default: SITE.name, template: '%s' }, description: SITE.tagline,
  verification: SITE.gsc ? { google: SITE.gsc } : undefined, other: SITE.adsense ? { 'google-adsense-account': SITE.adsense } : undefined,
};
const init = `try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}`;
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: init }} /></head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:bg-hl focus:p-2 focus:z-30">Skip to content</a>
        <Header />
        <main id="main" className="max-w-5xl mx-auto px-5 py-8 min-h-[60vh]">{children}</main>
        <footer className="border-t-2 border-ink py-7 font-ui text-sm text-mute"><div className="max-w-5xl mx-auto px-5 space-y-2">
          <p className="flex flex-wrap gap-4"><a href="/about/">About</a><a href="/contact/">Contact</a><a href="/privacy-policy/">Privacy</a><a href="/terms/">Terms</a><a href="/disclaimer/">Disclaimer</a><a href="/editorial-policy/">Editorial policy</a><a href="/sitemap/">Sitemap</a><CookieLink /></p>
          <p>&copy; {new Date().getFullYear()} {SITE.owner || SITE.name}. {SITE.name} is an independent publication.</p></div></footer>
        <Consent />
      </body>
    </html>
  );
}
