# Cellwise (Next.js)
npm install && npm run build -> static site in out/. Deploy out/ free on Cloudflare Pages/Netlify/Vercel (build: npm run build, output: out).
Env vars (set at build time): NEXT_PUBLIC_SITE_URL, NEXT_PUBLIC_CONTACT_EMAIL, NEXT_PUBLIC_OWNER_NAME, NEXT_PUBLIC_GSC_VERIFICATION, NEXT_PUBLIC_GA4_ID, NEXT_PUBLIC_ADSENSE_CLIENT, NEXT_PUBLIC_ADSENSE_SLOT, NEXT_PUBLIC_ADS_ENABLED (true only after approval). Articles live in lib/articles-extra.ts and lib/articles-base.json.
