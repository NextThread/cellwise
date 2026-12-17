'use client';
import { useEffect, useState } from 'react';
import { CATS } from '@/lib/articles';
export default function Header() {
  const [q, setQ] = useState(''); const [d, setD] = useState<{ t: string; d: string; u: string }[] | null>(null); const [dark, setDark] = useState(false);
  useEffect(() => { setDark(document.documentElement.classList.contains('dark')); }, []);
  useEffect(() => { if (q && !d) fetch('/search.json').then((r) => r.json()).then(setD); }, [q, d]);
  const m = q && d ? d.filter((a) => (a.t + ' ' + a.d).toLowerCase().includes(q.toLowerCase())).slice(0, 6) : [];
  const toggle = () => { const n = !dark; setDark(n); document.documentElement.classList.toggle('dark', n); try { localStorage.setItem('theme', n ? 'dark' : 'light'); } catch {} };
  return (
    <header className="border-b-2 border-ink font-ui relative">
      <div className="max-w-5xl mx-auto px-5 py-3 flex flex-wrap items-center gap-x-6 gap-y-2">
        <a href="/" className="font-bold text-2xl text-ink no-underline mr-auto">Cellwise</a>
        <nav aria-label="Main" className="flex flex-wrap gap-4 text-[.95rem]">
          {Object.entries(CATS).map(([s, c]) => <a key={s} href={`/category/${s}/`} className="text-ink no-underline hover:underline">{c[0]}</a>)}
          <a href="/about/" className="text-ink no-underline hover:underline">About</a><a href="/contact/" className="text-ink no-underline hover:underline">Contact</a>
        </nav>
        <div role="search" className="flex gap-2">
          <label htmlFor="q" className="sr-only">Search articles</label>
          <input id="q" type="search" value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === 'Escape' && setQ('')} placeholder="Search articles" autoComplete="off" className="border border-mute bg-card text-ink px-2 py-1 w-44 max-w-full" />
          <button type="button" onClick={toggle} aria-pressed={dark} className="border border-mute px-2 py-1 text-sm">{dark ? 'Light mode' : 'Dark mode'}</button>
        </div>
      </div>
      {q && <ul className="absolute right-5 top-full z-10 bg-card border border-ink max-w-[calc(100%-2.5rem)]">
        {m.length ? m.map((a) => <li key={a.u}><a href={a.u} className="block px-3 py-2 no-underline hover:bg-hl text-ink">{a.t}</a></li>) : <li className="px-3 py-2 text-ink">No matches. Try another word.</li>}
      </ul>}
    </header>
  );
}
