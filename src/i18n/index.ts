// Languages, URLs and content lookup. German is the default and lives at the root.
import de from './content/de.json';
import en from './content/en.json';
import ru from './content/ru.json';
import fr from './content/fr.json';
import it from './content/it.json';
import es from './content/es.json';

export const langs = ['de', 'en', 'ru', 'fr', 'it', 'es'] as const;
export type Lang = (typeof langs)[number];

export const langNames: Record<Lang, string> = {
  de: 'Deutsch', en: 'English', ru: 'Русский', fr: 'Français', it: 'Italiano', es: 'Español',
};
export const locales: Record<Lang, string> = {
  de: 'de-CH', en: 'en', ru: 'ru', fr: 'fr-CH', it: 'it-CH', es: 'es',
};

export const content: Record<Lang, typeof de> = { de, en, ru, fr, it, es };

export const pageIds = [
  'home', 'therapies', 'prices', 'about', 'contact',
  'partners', 'refund', 'jobs', 'impressum', 'agb', 'privacy',
] as const;
export type PageId = (typeof pageIds)[number];

const slugs: Record<Lang, Record<PageId, string>> = {
  de: { home: '', therapies: 'leistungen', prices: 'preise', about: 'ueber-uns', contact: 'kontakt', partners: 'partner', refund: 'rueckverguetung', jobs: 'jobs', impressum: 'impressum', agb: 'agb', privacy: 'datenschutz' },
  en: { home: '', therapies: 'therapies', prices: 'prices', about: 'about', contact: 'contact', partners: 'partners', refund: 'reimbursement', jobs: 'jobs', impressum: 'legal-notice', agb: 'terms', privacy: 'privacy' },
  ru: { home: '', therapies: 'terapii', prices: 'ceny', about: 'obo-mne', contact: 'kontakty', partners: 'partnery', refund: 'vozmeshchenie', jobs: 'vakansii', impressum: 'vyhodnye-dannye', agb: 'usloviya', privacy: 'konfidencialnost' },
  fr: { home: '', therapies: 'therapies', prices: 'tarifs', about: 'a-propos', contact: 'contact', partners: 'partenaires', refund: 'remboursement', jobs: 'emplois', impressum: 'mentions-legales', agb: 'conditions', privacy: 'confidentialite' },
  it: { home: '', therapies: 'terapie', prices: 'prezzi', about: 'chi-sono', contact: 'contatto', partners: 'partner', refund: 'rimborso', jobs: 'lavoro', impressum: 'note-legali', agb: 'condizioni', privacy: 'privacy' },
  es: { home: '', therapies: 'terapias', prices: 'precios', about: 'sobre-mi', contact: 'contacto', partners: 'socios', refund: 'reembolso', jobs: 'empleo', impressum: 'aviso-legal', agb: 'condiciones', privacy: 'privacidad' },
};

const slugify = (s: string) =>
  s.toLowerCase()
    .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue')
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Russian uses the English slugs, so the address stays readable. */
export const therapySlug = (lang: Lang, id: number) =>
  slugify(content[lang === 'ru' ? 'en' : lang].therapies.find((t) => t.id === id)!.title);

/** Soft hyphens so long German compounds break cleanly on narrow screens. */
export const shy = (s: string) =>
  s.replace(/(?<=\p{L}{4})(?=massage|therapie|drainage|punkt|zonen)/gu, '\u00AD');

/** Path of a page, or of one therapy, in a language. */
export function path(lang: Lang, page: PageId, therapyId?: number): string {
  const parts = [
    lang === 'de' ? '' : lang,
    slugs[lang][page],
    therapyId ? therapySlug(lang, therapyId) : '',
  ].filter(Boolean);
  return '/' + parts.join('/');
}

// Booking, vouchers and accounts stay in the existing app on the same domain.
export const bookUrl = (lang: Lang, therapyId?: number) =>
  `/bookoptions?${therapyId ? `therapyid=${therapyId}&` : ''}lang=${lang}`;
export const voucherUrl = (lang: Lang) => `/vouchers?lang=${lang}`;
export const accountUrl = (lang: Lang) => `/account?lang=${lang}`;

// Same for every therapy (current site). The booking app holds its own copy.
export const prices = [
  { minutes: 25, chf: 75 },
  { minutes: 55, chf: 140 },
  { minutes: 85, chf: 215 },
];

// Which therapies to suggest per complaint. DRAFT: to be confirmed by the practice.
export const painTherapies = {
  neckpain: [1, 5, 13], backpain: [1, 13, 10], headache: [5], shoulderpain: [1, 13, 10],
  abdominalpain: [6], kneepain: [12, 9], calfpain: [2, 12], footpain: [4, 12],
} as const;
