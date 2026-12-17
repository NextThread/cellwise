'use client';
import { useEffect } from 'react';
export default function AdSlot() {
  const c = process.env.NEXT_PUBLIC_ADSENSE_CLIENT, s = process.env.NEXT_PUBLIC_ADSENSE_SLOT, on = process.env.NEXT_PUBLIC_ADS_ENABLED === 'true';
  useEffect(() => { if (c && s && on) { try { ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({}); } catch {} } }, [c, s, on]);
  if (!c || !s || !on) return null;
  return <ins className="adsbygoogle block my-8" data-ad-client={c} data-ad-slot={s} data-ad-format="auto" data-full-width-responsive="true" />;
}
