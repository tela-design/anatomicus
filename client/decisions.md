# Decisions and open items

Log approved choices so they are not reopened. Newest first.

| Date | Decision / open item | By |
|---|---|---|
| 16.12.2026 | Design preview of booking, account and staff screens (18 pages, German, example data, no backend) with a view switcher Neu / Kunde / Admin. Switch off with `prototype: false` in `src/data/site.ts`. | Elias |
| 16.12.2026 | Design B «Samt und Lamellen» chosen and built. Fonts Jost + Golos Text (self-hosted). | Elias |
| confirm | «Wo tut es weh?» suggestions per complaint are a draft (`painTherapies` in `src/i18n/index.ts`). Albina to confirm. | |
| confirm | Privacy policy (six languages) is new, written from what the code does. Have it checked. | |
| confirm | New interface texts and the biography in en, ru, fr, it, es need a native check. | |
| confirm | Therapy texts contain health claims (e.g. immune system, detox). Albina to check wording. | |
| note | No contact form (none before). Voucher request, booking and login stay in the app. Going live: see `deploy.md`. | |
| 16.12.2026 | Design: keep the current look (logo, green and gold) and polish it well. | Elias |
| 16.12.2026 | All six languages stay (de, en, ru, fr, it, es). | Elias |
| 16.12.2026 | Opening hours Mo–Sa 09:30–19:30 confirmed. | Elias |
| 16.12.2026 | Keep Google tracking. The code only has a Google Ads tag (AW-16578861916), no Analytics property. A G- ID is needed for real Analytics. | Elias |
| 16.12.2026 | No further material will be delivered. Use what is in the zip. No response-time promise, no reviews link. | Elias |
| 16.12.2026 | Rebuild the public pages only. Booking, accounts and staff tools stay in the existing app. | Elias |
| open | Voucher request form: stays in the app (current assumption) | |
| open | Contact form: none today. Needed? (kit's form endpoint is still a placeholder) | |
| open | Datenschutz text: none seen on the current site | |

## Redirects needed at launch
| Old | New |
|---|---|
| `/therapy?therapyid=1` | `/leistungen/klassische-massage` |
| `/therapy?therapyid=2` | `/leistungen/sportmassage` |
| `/therapy?therapyid=3` | `/leistungen/manuelle-lymphdrainage` |
| `/therapy?therapyid=4` | `/leistungen/fussreflexzonenmassage` |
| `/therapy?therapyid=5` | `/leistungen/kopfschmerztherapie` |
| `/therapy?therapyid=6` | `/leistungen/bindegewebsmassage` |
| `/therapy?therapyid=7` | `/leistungen/anti-stress-therapie` |
| `/therapy?therapyid=8` | `/leistungen/schwangerschaftsmassage` |
| `/therapy?therapyid=9` | `/leistungen/elektrotherapie` |
| `/therapy?therapyid=10` | `/leistungen/faszientherapie` |
| `/therapy?therapyid=11` | `/leistungen/schroepftherapie` |
| `/therapy?therapyid=12` | `/leistungen/kinesiotherapie` |
| `/therapy?therapyid=13` | `/leistungen/triggerpunkttherapie` |
| `/therapies` | `/leistungen` |
| `/pricing` | `/preise` |
| `/about` | `/ueber-uns` |
| `/contacts` | `/kontakt` |

`/bookoptions`, `/account`, `/bookings`, `/vouchers` and staff routes stay with the app.


## 17.12.2026: second design round («Zweite Runde» in brand.md)
- Owner: build must reach the level of teladesign-astro, with motion. «Motion: Off» and the other rules listed in brand.md section 11 are revoked.
- Full kit used: researcher, art-director, build, motion, seo-bulk, reviewer.
- Pain-to-therapy mapping (the body figure) is still a draft: the practice must confirm it.
- Home hero photo is now `behandlung-ruecken`; its alt text in six languages is new: check with the client.

- Rating «27 Bewertungen mit 5 Sternen» shown in the home hero (figure from the owner). Source confirmed as the Google profile (27 reviews, 5.0). The texts in en/ru/fr/it/es are mine: check.
- Home page reviews section built (`Reviews.astro`, data in `src/data/reviews.ts`). 17.12.2026: 5 reviews copied word for word from the public Google profile (5.0 stars, 27 reviews; 2 German, 3 English as written; 2 were machine-translated in the view and the originals were taken). Authors shortened to first name + initial. Open: the practice confirms in writing that these may be published on the site; re-check rating and count before launch.
