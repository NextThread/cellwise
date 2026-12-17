export const SITE = {
  name: 'Cellwise', tagline: 'Plain-language guides to Excel and Google Sheets',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, ''),
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || '', owner: process.env.NEXT_PUBLIC_OWNER_NAME || '',
  gsc: process.env.NEXT_PUBLIC_GSC_VERIFICATION || '', ga4: process.env.NEXT_PUBLIC_GA4_ID || '',
  adsense: process.env.NEXT_PUBLIC_ADSENSE_CLIENT || '', adsEnabled: process.env.NEXT_PUBLIC_ADS_ENABLED === 'true',
  date: '2026-12-17',
};
