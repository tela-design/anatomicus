// Pre-launch check on the built site (dist/). Run: npm run check
// Fails on: placeholders, missing/duplicate titles and descriptions, H1 count,
// images without alt, missing canonical, leaked secrets, example URLs.
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = 'dist';
if (!existsSync(DIST)) {
  console.error('No dist/ folder. Run `npm run build` first.');
  process.exit(1);
}

const files = (dir) =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? files(p) : [p];
  });

const all = files(DIST);
const html = all.filter((f) => f.endsWith('.html'));
const errors = [];
const warnings = [];
const titles = new Map();
const descs = new Map();

const SECRETS = [
  /sk_live_[0-9a-zA-Z]{10,}/, /AKIA[0-9A-Z]{16}/, /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
  /ghp_[0-9a-zA-Z]{30,}/, /xox[bp]-[0-9A-Za-z-]{10,}/, /service_role/,
];

for (const file of all) {
  const rel = relative(DIST, file);
  if (rel.includes('placeholder-')) errors.push(`${rel}: placeholder image still in use`);
  if (!/\.(html|txt|xml|js|css|json|svg)$|_headers$|_redirects$/.test(file)) continue;
  const text = readFileSync(file, 'utf8');
  if (text.includes('[PLATZHALTER]') || text.includes('PLATZHALTER')) errors.push(`${rel}: contains PLATZHALTER`);
  if (text.includes('example.ch')) errors.push(`${rel}: still uses example.ch`);
  for (const re of SECRETS) if (re.test(text)) errors.push(`${rel}: looks like a secret (${re})`);
}

for (const file of html) {
  const rel = relative(DIST, file);
  const t = readFileSync(file, 'utf8');
  const noindex = /<meta name="robots" content="noindex/.test(t);
  const title = t.match(/<title>([^<]*)<\/title>/)?.[1];
  const desc = t.match(/<meta name="description" content="([^"]*)"/)?.[1];
  const h1 = (t.match(/<h1[\s>]/g) ?? []).length;

  if (!title) errors.push(`${rel}: missing <title>`);
  else {
    if (title.length > 60) warnings.push(`${rel}: title ${title.length} chars (aim ≤ 60)`);
    if (!noindex) titles.set(title, [...(titles.get(title) ?? []), rel]);
  }
  if (!desc) errors.push(`${rel}: missing meta description`);
  else {
    if (!noindex && (desc.length < 70 || desc.length > 160)) warnings.push(`${rel}: description ${desc.length} chars (aim 120–155)`);
    if (!noindex) descs.set(desc, [...(descs.get(desc) ?? []), rel]);
  }
  if (!/data-to-top/.test(t)) errors.push(`${rel}: back-to-top button missing`);
  if (/^(\w\w\/)?index\.html$/.test(rel) && !/data-rating/.test(t)) errors.push(`${rel}: review rating missing (RatingBadge, site.rating)`);
  if (h1 !== 1) errors.push(`${rel}: ${h1} <h1> tags (need exactly 1)`);
  if (!noindex && !t.includes('rel="canonical"')) errors.push(`${rel}: missing canonical`);
  for (const img of t.match(/<img [^>]*>/g) ?? []) if (!/\salt(?=[=\s/>])/.test(img)) errors.push(`${rel}: <img> without alt`);
}

if (existsSync(join(DIST, 'view.js')) && html.some((f) => readFileSync(f, 'utf8').includes('data-view-set'))) {
  warnings.push('Design preview is on (site.prototype). Set it to false before go-live.');
}

{
  const home = html.find((f) => relative(DIST, f) === 'index.html');
  const n = home ? (readFileSync(home, 'utf8').match(/data-review/g) ?? []).length : 0;
  if (n < 3) warnings.push(`index.html: ${n} customer reviews with text on the home page (aim 3–5; only real ones)`);
}

for (const [v, pages] of [...titles, ...descs]) if (pages.length > 1) errors.push(`Duplicate title/description on ${pages.join(', ')}: "${v}"`);
for (const f of ['og.png', 'apple-touch-icon.png', 'favicon.svg', '_headers', 'robots.txt']) {
  if (!existsSync(join(DIST, f))) errors.push(`missing ${f}`);
}

warnings.forEach((w) => console.warn('⚠', w));
errors.forEach((e) => console.error('✖', e));
console.log(`\n${html.length} pages checked: ${errors.length} errors, ${warnings.length} warnings`);
process.exit(errors.length ? 1 : 0);
