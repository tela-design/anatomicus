---
name: launch
description: Pre-launch and go-live checklist for a client site. Use when the user says launch, go live, deploy, publish, hand over, or "is it ready". Never deploys to production without the user's explicit OK.
---

# Launch

Go through every item; report each as done / not done / needs client. Production deploys only after the user says so.

Missing or weak titles, descriptions or alt texts found here → hand them to the `seo-bulk` subagent (Haiku) in one batch.

## Before
- [ ] `npm run build && npm run check` passes with **zero** errors (no placeholders left, incl. `public/og.png` replaced by a real 1200×630 image and `apple-touch-icon.png`/`favicon.svg` with the client's logo)
- [ ] `npm run audit:deps` clean
- [ ] `/review` done, criticals fixed
- [ ] Legal: Impressum (UID, Handelsregister), Datenschutz (hosting, form service, analytics match what's used, date), AGB if they sell services. Client confirmed in writing; recommend a legal check.
- [ ] Form: real endpoint in `site.ts`, test submission arrives, lands on `/danke`, spam test (honeypot)
- [ ] Home page shows 3–5 real customer reviews with text (client approved publishing); otherwise on the client's open list
- [ ] Rating in `site.rating` matches the live Google profile today (count, average, link)
- [ ] Analytics set up, `/danke` defined as goal; GA4 → consent banner tested
- [ ] All content approved by client (`client/decisions.md`)

## Go live
- [ ] Hosting: Netlify or Cloudflare Pages read `dist/_headers`; Apache/LiteSpeed (Hostinger) reads `dist/.htaccess` (upload it, it's a dotfile); Vercel reads `vercel.json` (clean URLs; headers go there too). Don't accept Vercel's multi-service import.
- [ ] On the live host, `/kontakt`, a service page and a language page return 200 without `.html` (a folder with the same name as a page gives 403 on Apache without the generated `.htaccess`)
- [ ] Domain + HTTPS, `www` → apex (or reverse) redirect, one canonical host matching `site.url`
- [ ] Old site? 301 redirects for every old URL (`public/_redirects`)
- [ ] Email deliverability for the form notifications (SPF/DKIM on the domain)

## After
- [ ] securityheaders.com grade A, no CSP errors in the console
- [ ] pagespeed.web.dev mobile + desktop ≥ 90 (aim 95+)
- [ ] Rich Results Test + validator.schema.org on home, a service page, contact
- [ ] Search Console: verify domain, submit `sitemap-index.xml`, request indexing of key pages
- [ ] Google Business Profile: website link, same NAP, categories, hours, photos, services
- [ ] Bing Places, Apple Business Connect, local.ch/search.ch entries with identical NAP
- [ ] Send the client: open off-site to-dos from `client/seo-plan.md`, how to request changes, care plan
