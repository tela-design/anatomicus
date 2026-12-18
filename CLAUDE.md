# Client website (Astro starter kit)

Static marketing site for a small business, mostly Swiss (de-CH). Astro 7 + Tailwind 4, no backend.
Keep it simple: only build what the brief needs. Reuse before you write.

## Commands
- `npm run dev` (use `astro dev --background` when starting it yourself) · `npm run build` · `npm run preview`
- `npm run check` — launch gate on `dist/`: placeholders, titles, descriptions, H1, alt, canonical, secrets
- `npm run audit:deps` — dependency vulnerabilities

## Where things live
- `client/` — brief, brand, SEO plan, decisions. Read these first on every task.
- `src/data/site.ts` — NAP, hours, CTA, nav, analytics, form, motion switches. Single source of truth.
- `src/data/content.ts` — services (each → `/leistungen/<slug>`), FAQs, reviews, team.
- `src/content/case-studies/*.md` — case studies → `/referenzen/<slug>`.
- `src/styles/global.css` — design tokens (`@theme`). The only place brand colours/fonts/radii are set.
- `src/styles/motion.css` + `public/transitions.css` — optional animation module.
- `src/lib/schema.ts` — JSON-LD. `src/lib/headers.ts` — security headers/CSP written at build.
- Components: Header, Footer, Breadcrumbs, StickyCta, ToTop, CtaBanner, ContactForm, Map, Faq, Reviews, Team, OpeningHours, Toast, CookieBanner, Analytics, Icon, Seo.

## Skills (in order of a project)
`/new-client` → `/reviews` → `/research` → `/design` → build pages → `/review` → `/launch`. After the project: `/retro`. Any time: `/ideas` (what is still missing; proposes only).
Animations: `/motion`.

## Models (automatic)
The main session runs on Sonnet (`.claude/settings.json`) and builds. Judgment and bulk work go to subagents in `.claude/agents/`, each pinned to a model:
| Agent | Model | When |
|---|---|---|
| `researcher` | Sonnet | `/research` runs inside it |
| `art-director` | Opus, high effort | design direction and redesigns (called by `/design`) |
| `seo-bulk` | Haiku | many alt texts, titles, descriptions, FAQ drafts at once |
| `reviewer` | Sonnet, high effort, read-only | `/review` runs inside it |
`/retro` switches to Opus for its turn. If Sonnet fails the same bug twice, hand that bug to a subagent on Opus instead of retrying.

## Rules
**Content**
- Never invent facts, reviews, numbers, clients, awards, team members. Missing → `[PLATZHALTER]` + note in `client/decisions.md`.
- Name the region, not only the town: title, description, hero lead, one visible paragraph and `areaServed` say e.g. «Glattbrugg bei Zürich», «Zürich Nord», because people search for the nearby city. Only areas the client confirmed; a far region (e.g. Oberland) only if clients really come from there.
- Never promise results (rankings, reimbursement, timelines). Say why it can't be guaranteed and give an honest range. Explain for laypeople: what it is, why it matters.
- The street address is public only if the client says so (home office → Impressum only, use the town elsewhere).
- Swiss German spelling: «ss», never «ß». Guillemets «…» for quotes. CHF, 1'000.
- Every page: one H1 with the main keyword, unique title (≤ 60) and description (120–155), breadcrumbs (except home).
- Every image: Astro `<Image>`/`<Picture>`, meaningful German alt text describing the image (decorative: `alt=""`), explicit width/height. Hero image `loading="eager" fetchpriority="high"`; everything else lazy (default).
- Link internally: every service page links to other services and contact; footer lists all services.

**Layout and feel** (all of this was corrected by the user more than once)
- The page content must start inside the first screen at 1440×900 and 375×812: a short headline block, tight gap to the content, inner-page photo strips ≤ 15rem. A big hero that pushes the content below the fold is a finding.
- Inner pages are never bare text: real photos (the client's own or the old site's first), container ≥ 90rem, no empty-looking pages.
- Premium means calm and smooth, not busy. Rejected: gimmicks (louvre or slat sliders, hectic slide-ins), horizontal scroll-jacking, inner shadows or vignettes on photos, hard-to-read headline fonts. Wanted: smooth scroll and button animation that makes visitors want to see more. A first version that looks «too simple» gets rejected: run `art-director` before building and `reviewer` before showing.
- Photos: use the original width (≥ 2× the displayed size), never upscale or force a crop. Set the focal point so the subject is whole (both hands, the face), check at 1440 and 375.
- Two-column sections with a long right column: the heading column stays put (`lg:sticky lg:top-28 lg:self-start`) until the section ends. Floating buttons (back-to-top, anchor CTA) share size, radius and edge offset. Pinned (floating) photo bands only on mouse devices (`(hover:hover) and (pointer:fine)`, ≥ 48rem): iOS Safari breaks fixed images inside `clip-path`.

**Code**
- Hosting works out of the box: `npm run build` writes `dist/_headers` (Netlify, Cloudflare), `dist/.htaccess` (Apache, LiteSpeed, e.g. Hostinger; clean URLs and 404) and `vercel.json` sets clean URLs for Vercel (anatomicus: `public/.htaccess` is hand-written, keep it). Never accept Vercel's multi-service import suggestion; it breaks `/kontakt`-style addresses.
- Tailwind utilities with the tokens (`bg-accent`, `text-muted`, `rounded-md` …). No hard-coded colours outside `global.css`.
- No inline `style=""` and no inline `<script>` (CSP blocks them). Scripts go in `<script>` blocks that Astro bundles.
- Escape user content: never `set:html` with anything a visitor typed. Use `textContent` in scripts.
- No new dependency unless it clearly earns its place. Ask first.
- Every clickable element (link, button, summary, label for a checkbox, `[role=button]`) shows `cursor: pointer`; disabled ones `not-allowed`. The base rule in `global.css` does it: don't remove it, and give custom clickable elements a real `<a>`/`<button>`.
- Every page has the back-to-top button (`ToTop.astro`, already in `Base.astro`). It appears after the first screen and sits above the mobile action bar; keep it when restyling.
- Accessibility: semantic HTML, visible focus, labels on every input, colour contrast ≥ 4.5:1, works with keyboard, respects reduced motion.
- No horizontal scroll at 320 px. Check 375, 768, 1280 px.

**Security**
- Secrets never in the repo or frontend. `.env` is git-ignored; only `PUBLIC_` variables reach the browser and must be safe to publish.
- Third-party scripts/endpoints must be added to the CSP in `src/lib/headers.ts`, or they will be blocked.
- Forms: client validation + honeypot + time trap + provider spam filter. Thank-you page `/danke` is noindex.

**Third parties and privacy (Swiss revDSG / GDPR)**
- Default analytics: Plausible or Umami (no cookies, no banner). GA4 only if the client insists; it brings the consent banner.
- Google Maps is click-to-load only. No embeds that set cookies before consent.

## More languages (only when the brief asks)
Add `i18n: { defaultLocale: 'de', locales: ['de', 'fr'], routing: { prefixDefaultLocale: false } }` to `astro.config.mjs`, put translated pages under `src/pages/fr/`, add `<link rel="alternate" hreflang="…">` for every language version (+ `x-default`) in `Seo.astro`, and a language switch in the header. Translate titles/descriptions/slugs properly; research keywords per language.

## Definition of done
`npm run build` passes · `npm run check` passes (or only known placeholders remain, listed for the client) · checked in the browser at mobile, tablet, desktop · forms tested · `/review` findings fixed or listed.
