'use client';
export default function CookieLink() { return <button type="button" onClick={() => window.dispatchEvent(new Event('cw-consent-open'))} className="underline">Cookie settings</button>; }
