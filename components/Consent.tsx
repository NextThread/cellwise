'use client';
import { useEffect, useState } from 'react';
const K = 'cw-consent';
function load() {
  const ga = process.env.NEXT_PUBLIC_GA4_ID, ad = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
  if (ga && !document.getElementById('ga-js')) {
    const s = document.createElement('script'); s.id = 'ga-js'; s.async = true; s.src = `https://www.googletagmanager.com/gtag/js?id=${ga}`; document.head.appendChild(s);
    const i = document.createElement('script'); i.text = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${ga}');`; document.head.appendChild(i);
  }
  if (ad && process.env.NEXT_PUBLIC_ADS_ENABLED === 'true' && !document.getElementById('ads-js')) {
    const s = document.createElement('script'); s.id = 'ads-js'; s.async = true; s.crossOrigin = 'anonymous'; s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ad}`; document.head.appendChild(s);
  }
}
export default function Consent() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    let v: string | null = null; try { v = localStorage.getItem(K); } catch {}
    if (v === 'granted') load(); else if (v !== 'denied') setOpen(true);
    const o = () => setOpen(true); window.addEventListener('cw-consent-open', o); return () => window.removeEventListener('cw-consent-open', o);
  }, []);
  const set = (v: string) => { try { localStorage.setItem(K, v); } catch {} setOpen(false); if (v === 'granted') load(); };
  if (!open) return null;
  return (
    <div role="dialog" aria-label="Cookie consent" className="fixed bottom-0 inset-x-0 z-20 bg-card border-t-2 border-ink p-4 font-ui text-sm text-ink">
      <div className="max-w-5xl mx-auto flex flex-wrap items-center gap-3">
        <p className="flex-1 min-w-[16rem] m-0">We use optional cookies for analytics and advertising only if you accept. See the <a href="/privacy-policy/">privacy policy</a>.</p>
        <button onClick={() => set('denied')} className="border border-ink px-4 py-2">Reject</button>
        <button onClick={() => set('granted')} className="bg-ink text-bg px-4 py-2">Accept</button>
      </div>
    </div>
  );
}
