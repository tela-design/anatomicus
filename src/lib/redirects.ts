// 301 rules for the old site's addresses. The old app chose the language with ?lang=.
import { content, langs, path, type PageId } from '../i18n';

const OLD: [string, PageId][] = [
  ['therapy', 'therapies'], ['therapies', 'therapies'], ['pricing', 'prices'], ['about', 'about'],
  ['contacts', 'contact'], ['refund', 'refund'], ['partners', 'partners'], ['impressum', 'impressum'],
  ['agb', 'agb'], ['jobs', 'jobs'],
];

export function oldAddressRules(): string {
  const rules: string[] = [];
  // Languages with ?lang= first, German (no parameter) last.
  for (const lang of [...langs.filter((l) => l !== 'de'), 'de' as const]) {
    const when = lang === 'de' ? '' : `RewriteCond %{QUERY_STRING} (^|&)lang=${lang}(&|$)\n`;
    for (const t of content[lang].therapies) {
      rules.push(`${when}RewriteCond %{QUERY_STRING} (^|&)therapyid=${t.id}(&|$)\nRewriteRule ^therapy/?$ ${path(lang, 'therapies', t.id)} [R=301,QSD,L]`);
    }
    if (lang !== 'de') rules.push(`${when}RewriteRule ^$ ${path(lang, 'home')} [R=301,QSD,L]`);
    for (const [old, page] of OLD) {
      const target = path(lang, page);
      if (target !== `/${old}`) rules.push(`${when}RewriteRule ^${old}/?$ ${target} [R=301,QSD,L]`);
    }
  }
  return rules.join('\n');
}
