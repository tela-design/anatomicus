// Single source of truth for the client. Name, address, phone (NAP) must be
// identical everywhere: website, Google Business Profile, directories.
// Anything marked [PLATZHALTER] blocks `npm run check` until replaced.

export const site = {
  url: 'https://anatomicus.ch', // production URL, no trailing slash
  lang: 'de-CH',
  // Design preview: builds the booking, account and staff screens as mockups (no backend)
  // and shows the view switcher. Set to false before go-live, the real app serves those URLs.
  prototype: true,
  // Rating from the practice's Google profile (read 17.12.2026: 5.0 stars, 27 reviews). Re-check before launch.
  rating: { value: 5, count: 27, source: 'Google', url: 'https://www.google.com/maps/place/Anatomicus+Medizinische+Massage+GmbH/@47.4307601,8.5596323,17z' },
  name: 'Anatomicus Medizinische Massage',
  legalName: 'Anatomicus Medizinische Massage GmbH',
  tagline: 'Medizinische Massage und Therapie in Glattbrugg bei Zürich',
  // schema.org type, as specific as possible: Dentist, Plumber, Restaurant, LegalService …
  // https://schema.org/LocalBusiness#subtypes
  schemaType: 'HealthAndBeautyBusiness',
  priceRange: '$$',

  phone: '044 593 73 37', // display format
  phoneHref: '+41445937337', // E.164, used for tel: links
  email: 'info@anatomicus.ch',
  address: {
    street: 'Europa-Strasse 3',
    zip: '8152',
    city: 'Glattbrugg',
    region: 'ZH',
    country: 'CH',
  },
  geo: { lat: 47.43075503, lng: 8.55962741 },
  // Towns/regions the business really serves (used in schema + copy).
  areaServed: ['Glattbrugg', 'Opfikon', 'Glattpark', 'Zürich Nord', 'Oerlikon', 'Wallisellen', 'Kloten', 'Glattal', 'Zürich'],
  hours: [
    { days: ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'], opens: '09:30', closes: '19:30' },
  ],
  // Google Business Profile, Instagram, LinkedIn … (schema sameAs)
  social: [
    { label: 'Instagram', url: 'https://www.instagram.com/anatomicus.med/' },
    { label: 'Facebook', url: 'https://www.facebook.com/albina.schiltknecht' },
    { label: 'LinkedIn', url: 'https://ch.linkedin.com/in/albina-schiltknecht-9273031a6' },
    { label: 'TikTok', url: 'https://www.tiktok.com/@anatomicus_med_massage' },
  ] as { label: string; url: string }[],
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Anatomicus+Medizinische+Massage+Europa-Strasse+3+Glattbrugg',

  ogImage: '/og.png', // 1200×630, replace per client

  // 'none' | 'plausible' | 'umami' | 'ga4'. Only ga4 shows a cookie banner.
  analytics: {
    provider: 'ga4' as 'none' | 'plausible' | 'umami' | 'ga4',
    id: 'AW-16578861916', // Google Ads tag from the old site. plausible: domain, umami: website id, ga4: G-XXXX
  },
};

export type Site = typeof site;
