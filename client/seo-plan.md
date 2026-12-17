# SEO plan: Anatomicus Medizinische Massage

Researched 16.12.2026, extended 17.12.2026 (more competitors, design references). Every claim names a source and date; where no other date is given, web sources were opened or searched on 16.12.2026.

**Limits of this research**
- No search volumes: no Keyword Planner, Trends or Search Console access. "Suggested" means the term appeared in Google autocomplete (`suggestqueries.google.com`, gl=ch, 16.12.2026). It shows that the term is searched, not how often.
- Local pack and ranking positions were **not observed**. The search tool is US-only and does not show Google's Swiss results.
- Competitor facts are their own claims on their sites or directories, read through a summarising fetch tool. Re-check before quoting one publicly.

## Market snapshot
- Terms customers use (autocomplete, 16.12.2026):
  - "medizinische massage" + town, "massage glattbrugg", "massage glattpark", "massage opfikon"
  - "medizinische massage krankenkasse anerkannt", "wird medizinische massage von krankenkasse übernommen"
  - "schröpfen" (more natural than "Schröpftherapie"), "faszienmassage", "kinesio tape / taping"
  - "thai massage" + town is frequent. Anatomicus does not offer it: do not target it.
- Conventions seen on local competitor sites (16.12.2026): prices per duration shown openly, a "Termin buchen" button, a sentence on insurance. The most complete one also has complaint pages and an FAQ ([massage-glattbrugg.ch](http://massage-glattbrugg.ch/)).
- Insurance:
  - CSS states that basic insurance does not pay for classic massage; supplementary plans may ([css.ch](https://www.css.ch/de/privatkunden/schnell-erledigt/hilfe-erhalten/leistungscheck/massage.html), undated page).
  - Helsana lists medical massage under supplementary complementary medicine, with conditions ([helsana.ch list](https://www.helsana.ch/anerkannte-therapiemethoden-komplementaermedizin)). **Not verified:** seen only as a search summary (the PDF could not be read). Read it before writing any condition on the site.
  - Site wording: "EMR-zertifiziert. Ob Ihre Zusatzversicherung bezahlt, klären Sie bitte vorab mit Ihrer Kasse." Never promise reimbursement.

## Target area
- **Primary:** Glattbrugg and Opfikon (including Glattpark).
- **Secondary:** Oerlikon, Wallisellen, Kloten. All appear in autocomplete for massage terms (16.12.2026). `site.ts` lists Oerlikon, Wallisellen and Zürich; Kloten is our suggestion. **Confirm where clients really come from.**
- "Zürich" alone: do not expect to rank for it (assumption, not measured). Since 17.12.2026 the site says «Glattbrugg bei Zürich» / «Zürich Nord» / «Glattal» in the home title and description, hero lead, contact title and description, therapy descriptions, a visible area paragraph on home and contact, and `areaServed` in the schema (all six languages).
- **Zürcher Oberland not claimed:** it lies ~25 km away (Uster, Wetzikon). Add it only if Albina confirms clients come from there; a text mention without a real service area would be misleading.
- Next steps off-site (not code): Google Business Profile service area and description with the same towns, local.ch / search.ch entries, one backlink from the Helsana partner page. Still no separate town pages.

## Keywords (page → primary → secondary → evidence)
Evidence: AC = autocomplete 16.12.2026; C = used by a local competitor (see below); P = proposal, **not verified**.

| Page | Primary | Secondary | Evidence |
|---|---|---|---|
| `/` | medizinische Massage Glattbrugg | Massage Glattbrugg, medizinische Massage Opfikon, Massage Glattpark | AC, C |
| `/leistungen` | Massage-Therapien Glattbrugg | Massagepraxis Glattbrugg | P |
| `/preise` | Massage Preise Glattbrugg | klassische Massage Kosten | AC ("klassische massage kosten"), rest P |
| `/leistungen/klassische-massage` | klassische Massage Glattbrugg | Rückenmassage, Massage bei Rückenschmerzen | AC ("klassische massage" + town, "massage rückenschmerzen"), C |
| `/leistungen/sportmassage` | Sportmassage Glattbrugg | Sportmassage Oerlikon / Kloten | AC, C |
| `/leistungen/manuelle-lymphdrainage` | Lymphdrainage Glattbrugg | manuelle Lymphdrainage, Lymphdrainage nach OP | AC ("wie oft lymphdrainage nach knie op"), C |
| `/leistungen/fussreflexzonenmassage` | Fussreflexzonenmassage Glattbrugg | Fussreflexzonentherapie | AC (term + town), C |
| `/leistungen/kopfschmerztherapie` | Massage bei Kopfschmerzen | Migräne Massage, Triggerpunkt Kopfschmerzen | AC, C |
| `/leistungen/bindegewebsmassage` | Bindegewebsmassage | Wirkung, was ist das, Beine | AC (informational), C |
| `/leistungen/anti-stress-therapie` | Anti-Stress-Massage | Entspannungsmassage | AC (mostly German and Austrian towns, so weak local evidence); second term P |
| `/leistungen/schwangerschaftsmassage` | Schwangerschaftsmassage Glattbrugg | ab wann, ab welcher Woche, Ablauf | AC, C |
| `/leistungen/elektrotherapie` | Elektrotherapie TENS | Elektrotherapie Knie | AC (mostly devices and physio, weak local intent) |
| `/leistungen/faszientherapie` | Faszientherapie | Faszienmassage, Faszien lösen | AC |
| `/leistungen/schroepftherapie` | Schröpfen | Schröpfmassage, Schröpfen Rücken, Wirkung | AC, C |
| `/leistungen/kinesiotherapie` | Kinesio-Taping | Kinesio Tape Knie | AC. "Kinesio..." is dominated by Kinesiologie (a different method) and by shoppers, so say "Taping" in title and H1 |
| `/leistungen/triggerpunkttherapie` | Triggerpunkttherapie | Triggerpunkt Massage, Nacken, Schulter, Schulterblatt | AC, C |
| `/ueber-uns` | Albina Schiltknecht, medizinische Masseurin | Massage auf Russisch | P |
| `/kontakt` | Anatomicus Glattbrugg | Massage Bahnhof Glattbrugg | P |
| Reimbursement page | medizinische Massage Krankenkasse | von Krankenkasse übernommen | AC |

H1 per therapy: therapy name + "in Glattbrugg". Each page needs its own text: who it is for, what happens, duration and price, when not to book, FAQ.

## Questions people ask (→ FAQs)
Add an answer only after Albina confirms it.
- Zahlt die Krankenkasse die medizinische Massage? Brauche ich eine Verordnung? (AC)
- Ab wann, ab welcher Woche ist eine Schwangerschaftsmassage möglich? Wie läuft sie ab? (AC)
- Wie oft ist eine Lymphdrainage sinnvoll, auch nach einer Operation? (AC)
- Schröpfen: Wirkung, Nebenwirkungen, ist es gefährlich? (AC)
- Bindegewebsmassage: was ist das, Wirkung, Nebenwirkungen? (AC)
- Wie läuft eine klassische Massage ab? (AC)

Write FAQs for visitors. Google no longer shows FAQ rich results for this kind of site ([Google Search Central](https://developers.google.com/search/blog/2023/08/howto-faq-changes), plus the documentation changelog; search summary, 16.12.2026).

## Claims in current texts to check before reuse
These are in `src/data/content.ts`. Our recommendation is to tone them down; no legal review was done.
- "Selbstheilungskräfte", "stärkt das Immunsystem", "Entgiftung", "Detox": no evidence supplied.
- Bindegewebsmassage "beeinflusst die inneren Organe", Anti-Stress "bei Burnout".
- Schwangerschaftsmassage "während der gesamten Schwangerschaft": a local competitor offers it from the 4th month ([massagenatelier.ch](https://www.massagenatelier.ch/massagen-therapie-glattbrugg)). **Albina must confirm; this is a safety statement.**

## Competitors
Chosen from web search, autocomplete and directories. This is **not** a measured top 3.

| Competitor | Location | Price (own site) | What they do well | Weak point seen |
|---|---|---|---|---|
| [Massage Zentrum Glattbrugg / Glattpark](http://massage-glattbrugg.ch/) (two domains, same address) | Boulevard Lilienthal 23, Opfikon | 60 min CHF 150 | Complaint pages, FAQ, insurance explained, testimonials, 24/7 online booking, Mo–Sa 08:00–20:30 | Testimonials repeat; no language choice seen |
| [Massagepraxis Steiner](https://massagepraxis-steiner.ch/) | Schaffhauserstrasse 83, Glattbrugg | not seen | Medical masseur eidg. FA, in a medical centre, free parking, on [OneDoc](https://www.onedoc.ch/de/medizinische-masseurin-massage/opfikon/pcktx/nathalie-steiner) | German only, few therapies |
| [Massagen Atelier](https://www.massagenatelier.ch/massagen-therapie-glattbrugg) | Plattenstrasse 44, Glattbrugg | from CHF 65 | Wide menu, price per therapy, Treatwell booking | Mixes medical with wellness and bodyforming |
| [LR-Massage](https://lr-massage.ch/) | Glattbrugg, Opfikon, Stettbach | 30 min CHF 70, 55 min CHF 140 | Complaint wording, three 5-star quotes, WhatsApp | Books through partners' pages |
| [Praxis Sommavilla](https://praxis-sommavilla.ch/) | Thurgauerstrasse 117, Glattpark | 60 min CHF 150 | "medizinische Massage" + place in title, 20+ years stated | Open Tue, Wed morning, Fri only |
| [In Motion Physio](https://inmotion-physio.ch/) | Riethofstrasse 3, Glattbrugg | 50 min CHF 140 | Physio practice with medical massage, shows Google 4.9 (8 reviews) | Massage is a side offer |

Anatomicus: 25 / 55 / 85 min at CHF 75 / 140 / 215 (inventory, 16.12.2026), in line with the above.

### Added 17.12.2026
All opened or searched on 17.12.2026.

| Competitor | Location | Price | What they do well | Weak point seen |
|---|---|---|---|---|
| [Medizinische Massagepraxis Kuri](https://www.massagepraxiskuri.ch/) | Weinbergstrasse 25, Kloten | none shown | 12 treatments, online booking, vouchers, states supplementary insurance is accepted | No prices, German only, notice of closure 27.11.2026–06.01.2027 |
| [Origin Massage](https://www.origin-massage.ch/) ([Oerlikon profile](https://www.onedoc.ch/de/praxis-fur-alternative-medizin/zurich/e2cc/origin-massage-oerlikon)) | Oerlikon and other sites | OneDoc: 60 min CHF 144. Own site: from CHF 118 | Booking by therapist and time, WhatsApp, explains reimbursement step by step, German and English | A chain page (site states 22 locations in one place, «over 20» in another), only a starting price |

Closer look at three from the table above (17.12.2026):
- [Massage Zentrum Glattbrugg](http://massage-glattbrugg.ch/): 20 FAQs and complaint pages, but each review appears three times, only one price (60 min CHF 150), no therapist photos seen in the text version, and «Krankenkasse anerkannt» in the hero is only qualified further down.
- [Massagepraxis Steiner](https://massagepraxis-steiner.ch/): no prices on the page, booking process not explained, four insurer/register logos without explanation.
- [Massagen Atelier](https://www.massagenatelier.ch/massagen-therapie-glattbrugg): no reviews, page title «Services 1», booking leaves the site for Treatwell.

The [local.ch list «Massage Glattbrugg»](https://www.local.ch/de/q/glattbrugg/massage) showed 33 results on 17.12.2026 (20 readable), including **Anatomicus without any rating**; the ratings shown for others rest on 1 to 5 reviews. The local field is crowded but has little visible review strength there. Google ratings were not observed.

### Three things to beat
1. **Complaint and insurance content.** Answer "my neck hurts" and "does my insurance pay" better and more honestly than the Zentrum.
2. **Trust.** Competitors show testimonials or ratings; we have none (decision 16.12.2026). Use verifiable facts instead: named therapist, photo, federal diploma, EMR, Helsana partner (client information, brief).
3. **Booking clarity.** Price, duration, hours (Mo–Sa to 19:30) and "Termin buchen" visible on every therapy page without scrolling far.

Our edges: 13 therapies, next to the station, German and Russian spoken, six-language site. No competitor page read showed a language switch (not an exhaustive check).

## Page titles and descriptions
`src/components/Seo.astro` appends " | Anatomicus Medizinische Massage" (33 characters), which pushes these titles past 60. **Change the suffix to " | Anatomicus"** at build time. Titles below are the final full titles. Lengths were checked by hand, not by script. `content.ts` was not changed.

| URL | Title (≤ 60) | Description (120–155) |
|---|---|---|
| `/` | Medizinische Massage in Glattbrugg \| Anatomicus | Medizinische Massage in Glattbrugg, direkt beim Bahnhof. Mo–Sa 09:30–19:30, EMR-zertifiziert. Termin bei Anatomicus online buchen. |
| `/leistungen` | Massage-Therapien in Glattbrugg \| Anatomicus | 13 Therapien in Glattbrugg, von klassischer Massage über Lymphdrainage bis Triggerpunkttherapie. Therapie wählen und online buchen. |
| `/preise` | Massage-Preise in Glattbrugg \| Anatomicus | Massage-Preise in Glattbrugg: 25 Minuten CHF 75, 55 Minuten CHF 140, 85 Minuten CHF 215. Infos zur Rückerstattung und Online-Buchung. |
| `/ueber-uns` | Albina Schiltknecht, Masseurin \| Anatomicus | Albina Schiltknecht, medizinische Masseurin mit eidg. Diplom. Eigene Praxis in Glattbrugg seit 2024, Beratung auf Deutsch und Russisch. |
| `/kontakt` | Kontakt und Anfahrt in Glattbrugg \| Anatomicus | Anatomicus, Europa-Strasse 3, 8152 Glattbrugg, direkt beim Bahnhof. Telefon, WhatsApp, E-Mail und Öffnungszeiten von Montag bis Samstag. |
| reimbursement (slug open) | Massage und Krankenkasse \| Anatomicus | Zahlt die Krankenkasse die Massage? So gehen Sie bei medizinischer Massage mit Zusatzversicherung vor. Praxis in Glattbrugg. |
| `/leistungen/klassische-massage` | Klassische Massage in Glattbrugg \| Anatomicus | Klassische Massage in Glattbrugg bei Rücken- und Nackenverspannungen. 25, 55 oder 85 Minuten ab CHF 75. Beim Bahnhof, online buchen. |
| `/leistungen/sportmassage` | Sportmassage in Glattbrugg \| Anatomicus | Sportmassage in Glattbrugg zur Regeneration nach dem Training und bei verspannten Muskeln. Ab CHF 75, beim Bahnhof. Online buchen. |
| `/leistungen/manuelle-lymphdrainage` | Lymphdrainage in Glattbrugg \| Anatomicus | Manuelle Lymphdrainage in Glattbrugg bei Schwellungen, etwa nach einer Operation. Ab CHF 75, beim Bahnhof. Termin online buchen. |
| `/leistungen/fussreflexzonenmassage` | Fussreflexzonenmassage Glattbrugg \| Anatomicus | Fussreflexzonenmassage in Glattbrugg: gezielte Druckpunkte an den Füssen zur Entspannung. Ab CHF 75, beim Bahnhof. Online buchen. |
| `/leistungen/kopfschmerztherapie` | Massage bei Kopfschmerzen in Glattbrugg \| Anatomicus | Massage bei Kopfschmerzen und Migräne in Glattbrugg: Verspannungen in Nacken und Kopf lösen. Ab CHF 75, beim Bahnhof. Online buchen. |
| `/leistungen/bindegewebsmassage` | Bindegewebsmassage in Glattbrugg \| Anatomicus | Bindegewebsmassage in Glattbrugg: Behandlung von Haut und tieferem Gewebe für mehr Beweglichkeit. Ab CHF 75, beim Bahnhof. Online buchen. |
| `/leistungen/anti-stress-therapie` | Anti-Stress-Massage in Glattbrugg \| Anatomicus | Anti-Stress-Massage in Glattbrugg: Entspannung mit Massage und Atemübungen. Ab CHF 75, direkt beim Bahnhof. Termin online buchen. |
| `/leistungen/schwangerschaftsmassage` | Schwangerschaftsmassage Glattbrugg \| Anatomicus | Schwangerschaftsmassage in Glattbrugg bei Rückenschmerzen, schweren Beinen und Verspannungen. Ab CHF 75, beim Bahnhof. Online buchen. |
| `/leistungen/elektrotherapie` | Elektrotherapie (TENS) in Glattbrugg \| Anatomicus | Elektrotherapie mit TENS in Glattbrugg zur Linderung akuter und chronischer Schmerzen. Ab CHF 75, direkt beim Bahnhof. Online buchen. |
| `/leistungen/faszientherapie` | Faszientherapie in Glattbrugg \| Anatomicus | Faszientherapie und Faszienmassage in Glattbrugg für mehr Beweglichkeit und weniger Spannung. Ab CHF 75, beim Bahnhof. Online buchen. |
| `/leistungen/schroepftherapie` | Schröpfen in Glattbrugg \| Anatomicus | Schröpfen in Glattbrugg: Schröpfmassage für die Durchblutung und bei Muskelverspannungen. Ab CHF 75, beim Bahnhof. Online buchen. |
| `/leistungen/kinesiotherapie` | Kinesio-Taping in Glattbrugg \| Anatomicus | Kinesio-Taping in Glattbrugg: elastische Tapes stützen Muskeln und Gelenke, ohne die Bewegung einzuschränken. Direkt beim Bahnhof. |
| `/leistungen/triggerpunkttherapie` | Triggerpunkttherapie in Glattbrugg \| Anatomicus | Triggerpunkttherapie in Glattbrugg bei Schmerzpunkten in Nacken, Schultern und Rücken. Ab CHF 75, beim Bahnhof. Online buchen. |

## Other languages
Own URL per language, each page linking itself and all others with `hreflang`, plus `x-default` to German ([Google](https://developers.google.com/search/docs/specialty/international/localized-versions), search summary 16.12.2026). Titles and descriptions must be translated too. State on fr, it, es and en pages which languages are spoken in the practice (brief: German, Russian, understands Swiss German), so nobody expects treatment in theirs.

All translated terms need a native check. Only those marked "suggested" were seen in autocomplete on 16.12.2026.

| Lang | Main terms | Note |
|---|---|---|
| en | medical massage Glattbrugg; massage near Zurich Airport | "massage zurich airport" suggested. Glattbrugg is near the airport; check travel time before stating it. |
| ru | массаж Цюрих (suggested); медицинский массаж Глатбругг; массажист на русском | Strongest language edge: the owner speaks Russian. "массаж лица цюрих" is suggested, but face massage is not offered. No Russian-speaking competitor found (searches were limited). |
| fr | massage médical Zurich; drainage lymphatique Zurich | "massage médical" suggestions name French-speaking towns only, so expect little traffic. |
| it | massaggio Zurigo; massaggio linfodrenante Zurigo; massaggio decontratturante Zurigo (all suggested) | The last two map to lymph drainage and classic or trigger point pages. |
| es | masaje Zurich (suggested); masaje terapéutico Zurich | Only "masaje zurich" and "masaje tailandes zurich" suggested. |

## Off-site to-do (for client or agency)
- [ ] Google Business Profile: category (medical massage), hours, photos, services, link to site, same name, address and phone as `site.ts`
- [ ] Reviews: no reviews link delivered (decision 16.12.2026). Still the biggest local gap; raise again after launch.
- [ ] Directories: local.ch, search.ch, OneDoc (check cost), Bing Places, Apple Business Connect. Anatomicus did not appear in the fetched [search.ch massage list for Glattbrugg](https://search.ch/tel/Glattbrugg/Massage-Gesundheits-und-Sport) (16.12.2026). It does appear on [local.ch](https://www.local.ch/de/q/glattbrugg/massage), without a rating (17.12.2026): check and claim that entry.
- [ ] Backlinks: partners, Helsana and EMR directory entries, local associations
- [ ] Search Console: verify domain, submit sitemap
- [ ] 301 redirects as in `decisions.md`; `/refund`, `/partners` and `/jobs` still need new slugs and redirects

## Open questions
1. Which towns do clients come from?
2. Schwangerschaftsmassage: from which week? Contraindications?
3. Which insurers and supplementary plans pay, and is a prescription needed? Exact wording of the diploma and Helsana partnership?
4. Is there an existing Google Business Profile, and who has access?
5. Does every therapy really have all three durations at the same price (especially taping and electrotherapy)?
6. Who checks the Russian, French, Italian, Spanish and English texts?
7. Motion: `brand.md` (Direction B) says «Motion: Off». Does the owner's wish for motion replace that? Log it in `decisions.md`.
8. Is video of the practice or the treatments possible? `decisions.md` (16.12.2026) says no further material will be delivered, so the references below assume stills only.

## Design-Referenzen
For the art director. All fetched 17.12.2026.

**Limit:** the fetch tool returns page text, image names and award listings, not the rendered page. **No layout, image quality, typeface or animation was seen.** «Found» is what the source says. «Use» is our proposal, not a copy of an observed effect. Open each URL in a browser before relying on it.

| # | Reference | Why it is here | Standing |
|---|---|---|---|
| 1 | [Lanserhof](https://www.lanserhof.com/en/) | 13 focus areas, like our 13 therapies | medical spa; no award checked |
| 2 | [Goldust Spa](https://goldustspa.com/) | warm, ritual, microinteractions | [Awwwards Honorable Mention, 09.06.2025](https://www.awwwards.com/sites/goldust-spa) |
| 3 | [Relais Rossar](https://www.relaisrossar.it/) | editorial headlines, portrait photos | [Awwwards Honorable Mention, 09.06.2026](https://www.awwwards.com/sites/relais-rossar) |
| 4 | [Antara Spa & Wellness](https://antaraspawellness.com/) | green identity, wordmark intro | [Awwwards Honorable Mention, 07.02.2025](https://www.awwwards.com/sites/antara-spa-wellness) |
| 5 | [Vibrant Wellness](https://vibrant.noomoagency.com/) | navigating by body area | [Awwwards Site of the Day, 20.02.2026](https://www.awwwards.com/sites/vibrant-wellness) |
| 6 | [Bathhouse](https://bathhouse.com/) | booking directly in the hero | live business site; no award checked |

### 1. Lanserhof
- **Found, hero:** full-width video with poster image, H1 «Home of Health & Beauty», one sentence, a «Scroll for more» cue.
- **Found, rhythm:** promise, then «Thirteen paths. One Focus.» with 13 photo cards, expertise, four places, awards, news.
- **Found, imagery:** commissioned photography per location (photographer credits in file names).
- **Type:** not readable.
- **Use:** make the 13 therapies one designed chapter with a title of its own, not a card grid. **Motion idea:** a horizontal rail with CSS `scroll-snap`, each photo moving slightly inside its frame with `animation-timeline: view(inline)`; arrow buttons in a few lines of script.

### 2. Goldust Spa
- **Found, hero:** welcome line «where Serenity awaits you», spa photo, «Book now». The page offers «Enter with music / silence» first.
- **Found, rhythm:** about, feature cards, favourite treatments, quotes, «The Spaces» (a tour of seven rooms), boutique, FAQ.
- **Found, imagery:** interiors and treatments; warm palette (Awwwards lists #F4EEE5, #d5b8a6).
- **Found, motion (Awwwards element list):** scroll animations, text reveal on hover, step-by-step booking form.
- **Type:** not readable.
- **Use:** a room-by-room walk through the practice (entrance, reception, treatment room) with our real photos. **Motion idea:** `position: sticky` photo column while the text steps scroll past; the photo cross-fades via `IntersectionObserver` toggling a class.
- **Do not copy:** the entry gate and sound.

### 3. Relais Rossar
- **Found, hero:** H1 «La tua *oasi* di pace sul *Lago di Garda*» with the key words in italics; Awwwards lists a video hero.
- **Found, rhythm:** short chapters with one or two words as headings (Corner, Piscina, Spa & Massaggi), then offers, events, newsletter.
- **Found, imagery:** mostly portrait crops (about 950×1480). Awwwards tags: Photographic, Typography, Luxury.
- **Use:** one italic keyword per headline («Wo tut es *weh*?») in Jost italic (add the italic file to the fonts), short chapter headings, tall crops of the treatment photos (check that the 3:2 originals survive the crop). **Motion idea:** headline lines rise out of a mask once, CSS `@keyframes` on wrapped lines, no script.

### 4. Antara Spa & Wellness
- **Found, hero:** small line «Unwind, restore, and reconnect», «SCROLL» cue, H1, «Book a treatment».
- **Found, rhythm:** promise, «Past wisdom» against «Modern experiences», treatment menu, locations, promotions.
- **Found, imagery:** massage room and lobby photos, decorative leaf and curve SVGs; Awwwards lists green #425e40. The wordmark is built from separate letter files.
- **Found, motion (Awwwards tags):** Animation, Parallax, Scrolling, Transitions.
- **Type:** not readable.
- **Use:** an opening moment from our own mark and the reception slats. **Motion idea:** on first load the slats step into place (staggered `animation-delay` by `:nth-child`), under 900 ms, never hiding the H1 or the booking button. Skip the decorative leaves.

### 5. Vibrant Wellness
- **Found, hero:** «Personalized Wellness», «Start Experience», sound toggle.
- **Found, motion (Awwwards element list):** «Body Switcher Interaction and Transition», «3D Body Navigation», mouse-driven hero animation. Built with GSAP, Three.js, WebGL. Palette blue (#8EBEF9, #0774C4).
- **Imagery, type, rhythm:** not readable.
- **Use:** the idea only, the body as navigation for «Wo tut es weh?». **Motion idea:** our own flat SVG figure, front and back, with real links as hotspots; the line draws itself (`stroke-dashoffset`), and choosing an area cross-fades the matching therapies (small script, list stays usable without it). No 3D, none of their libraries. This is the memorable element proposed in Direction A of `brand.md`; it can be added to B.

### 6. Bathhouse
- **Found, hero:** full-width photo, «An oasis to be fundamentally human», directly below it a booking bar (location, «Book now»).
- **Found, rhythm:** locations, four offerings (Day Pass, Massage, Body Scrub, Memberships), «Plan your visit» with amenities, treatments, rituals.
- **Found, imagery:** one photo per place, offering and amenity.
- **Type, motion:** not readable.
- **Use:** a booking bar in the hero with therapy and duration (25 / 55 / 85 min with price) and «Termin online buchen», linking into the booking screen. **Motion idea:** the bar turns sticky after the hero (`position: sticky`, or the existing `StickyCta`).

### Technical notes for the motion
- CSS scroll-driven animations are «Baseline newly available»: Firefox 159 enabled them by default ([web.dev, 29.10.2026](https://web.dev/blog/web-platform-10-2026)); Safari has them since version 26 (search summary, 17.12.2026). Older browsers do not run them ([MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/animation-timeline)).
- So: content is visible by default, animation sits inside `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`.
- No inline `style` or inline scripts (CSP, `CLAUDE.md`). No new dependencies.
- Without video, the «wow» has to come from scale, crop, type and these few moments. Animate `transform` and `opacity` only, and do not delay the hero photo (our recommendation, not measured).
