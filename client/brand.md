# Brand and design direction

Filled by `/design`. The tokens here are mirrored in `src/styles/global.css` once a direction is chosen.

# Zweite Runde: Niveau und Bewegung

17.12.2026, art director. The owner saw the first build and says it is far below the studio's own site (`teladesign-astro`) and asks for motion. The bar is that site's **craft**: one idea carried through every moment, big confident type, generous space, a choreographed hero, hairline lists, reveals that feel heavy and deliberate. Not its look: no black, no serif, no light sweep. This is a medical massage practice in velvet green.

**Fixed and unchanged:** palette, Jost + Golos Text, Direction B, all content and facts, six languages, no new dependencies, CSP (no inline `style`/`script`), everything visible without JS and under reduced motion.

**What the screenshots show is wrong today** (home, grid, about, prices, phone): a full-bleed photo with a green box on it (template hero); a barcode-like stripe band under it; centred H2s over grids of identical 16 px rounded photo cards; three striped price blocks; type that stops at 52 px; nothing moves. Each section could belong to any practice.

## The one idea: «Lamellen»
Everything that moves or measures at Anatomicus is made of **the green slats on the reception counter** (photo `praxis-empfang-theke`: white counter, green vertical slats stepping up left to right). Slats behave like what they are in German, a **Lamellenvorhang**: they close, turn open and let the picture through. And they rise like the counter, so they measure time (prices, the app's Tagesleiste).

The motion character comes from the treatment itself: **«Druck und Lösen»** (press and release) and the **«Streichung»** (the long, even massage stroke). Things arrive softly and settle like a warm hand; nothing bounces, springs, spins or flashes. One slow wave runs along the slats now and then, like a hand along a back.

### Memorable element: «Wo tut es weh?» as a body built from slats
A simple standing figure (pictogram, not an anatomy drawing) **filled with vertical slats** like the counter. Choosing a complaint fills that body region with Samtgrün slats from the bottom up, and the matching therapies appear beside it. It joins the practice's name (anatomy charts on every wall) with its counter, and it turns the old text chips into the thing people remember and come back to.

### Where slats appear (visible), and nowhere else
1. Hero: the slat curtain over the photo that settles into the counter step (home; small version on therapy pages).
2. The slat body (pain finder).
3. The price counter (17 slats, 1 slat = 5 minutes).
4. The footer seam (white page steps down into the Samtgrün footer).
5. Invisible end state: the **louvre reveal** on large photos and the mobile menu curtain.
No slat dividers, slat bullets, slat backgrounds or slat icons anywhere else.

## Build order by visible impact
1. Global type scale, grid, spacing and shape changes (every page at once).
2. Home hero with curtain choreography + header states.
3. Slat body pain finder.
4. Therapy index with louvre preview (home) and therapy overview.
5. Price counter (home, prices page, therapy pages).
6. Single therapy page.
7. Mobile menu curtain + sticky booking bar.
8. Footer seam + footer.
9. About (timeline), Contact.
10. Scroll reveals everywhere, then hover/press details.
11. Page transitions.
12. App screens (calm set).

## 1. System: type, grid, shape

### Type scale (tokens in `@theme`, utilities `text-display`, `text-h1` …)
Jost 400 for everything ≥ 30 px (the large light Futura cut reads elegant; 500 looked heavy at 80 px). Jost 500 for h3 and UI. Golos Text for body.

| Utility | Size | Line height, tracking, weight | Use |
|---|---|---|---|
| `text-display` | clamp(2.5rem, 1.2rem + 5.4vw, 5rem), 40→80 px | 1.04, −0.015em, 400 | home hero H1 only |
| `text-h1` | clamp(2.25rem, 1.35rem + 3.6vw, 4rem), 36→64 px | 1.06, −0.01em, 400 | H1 of other pages |
| `text-h1-long` | clamp(2rem, 1.3rem + 2.8vw, 3.5rem), 32→56 px | 1.08, 400 | therapy page H1 (long compounds), always with `shy()` |
| `text-h2` | clamp(1.875rem, 1.3rem + 2.3vw, 3rem), 30→48 px | 1.1, −0.01em, 400 | section headings |
| `text-h3` | 1.5rem | 1.2, 500 (base) | sub-headings |
| `text-index` | clamp(1.5rem, 1.1rem + 1.5vw, 2.25rem), 24→36 px | 1.15, 400 | therapy names in index rows, contact rows |
| `text-lead` | clamp(1.125rem, 1rem + 0.5vw, 1.375rem) | 1.55 | intro paragraphs, max 34rem |
| `text-price` | clamp(2.5rem, 1.5rem + 4vw, 4.5rem) | 1, 300, `tabular-nums` | price counter only |
| `text-caps` | 0.8125rem | 1.4, +0.22em, 500, uppercase | wordmark, the one hero address line, footer wordmark. Nowhere else |
| body | 1.0625rem | 1.65, max 66ch | |

**Long words (six languages):** H1/H2 keep `hyphens: auto` + `overflow-wrap: anywhere` (base), and every element carries the right `lang`. Therapy titles go through `shy()`. Test strings at 320 px: «Fussreflexzonenmassage», «Массаж соединительной ткани», «Терапия триггерных точек», «Medizinische Masseurin mit eidgenössischem Fachausweis», FR lead «…près de la gare de Glattbrugg». Display size was capped at 80 px because «Медицинский» must fit the 7-column hero text block at 1280.

### Grid and spacing
- `container-page`: max **76rem**, padding-inline `clamp(1.25rem, 4vw, 3rem)`. 12 columns, gap 1.5rem (≥ 1024).
- `section`: padding-block `clamp(4.5rem, 9vw, 8rem)`. Big air is the cheapest way to the bar's level.
- **All headings left-aligned**, starting in column 1, max 8 columns wide. (Revokes B's centred headings.)
- Section rhythm on home: Samt hero → white → Wandweiss → Samt → white → Wandweiss → white → seam → Samt footer. Never two Samt sections touching except via the seam.

### Shape
- Photos on public pages: **0 radius** (`rounded-none`). Square-cut photos and flat slats are one material; the 16 px rounded photo cards were the strongest template signal.
- Buttons stay **pill** (the velvet armchair: the only soft shape). Inputs 10 px, panels and Terminkarte 16 px (app unchanged).
- Hairlines: 1 px `border-border` on white/Wandweiss, `white/20` on Samt. No shadows (except the existing app popovers).

### Colour roles (clarified, not changed)
- On Samt: the booking button is **gold** (Samtgrün text). On white: the booking button is **Praxisgrün filled** (white text, 6.7:1). Same label «Termin online buchen» everywhere. One filled button per surface.
- Gold never on white, not even as slats. Slats on white are Samtgrün or a Samt tint: `color-mix(in oklab, var(--color-samt) 22%, white)` («Samt-hell», decorative only).

## 2. Home, section by section

### 2.1 Hero (Samt, the biggest change)
```
SAMT ─ header transparent on top (white text, gold CTA) ───────────────────────────────────────────
 EUROPA-STRASSE 3 · 8152 GLATTBRUGG        (text-caps, gold)          ┌─────────────────────────────┐
                                                                     │ behandlung-ruecken.jpg       │
 Medizinische                                                        │ (thumb pressing beside the   │
 Massage in                       (text-display, white, words rise)  │  shoulder blade), portrait,  │
 Glattbrugg                                                          │  bleeds to the right edge    │
                                                                     │  and up behind the header    │
 Lead (text-lead, white/85, max 30rem)                               │                    ▮▮▮▮▮▮▮  │
                                                                     │          ▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮  │ ← 18 Samt slats,
 [Termin online buchen](gold)   ☎ 044 593 73 37                      │ ▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮  │   stepping up like
 Mo–Sa 09:30–19:30 (white/70, small)                                 └─────────────────────────────┘   the counter
```
- **Desktop ≥ 1024:** height `min(100svh, 54rem)`, pulled up under the header (`-mt-20`, text padded accordingly). Text in columns 1–7, vertically centred. Photo is an absolutely positioned block from column 8 to the viewport's right edge, full hero height, `object-cover`, `object-position: 48% 55%`.
- **Phone/tablet < 1024:** Samt block with label, H1, lead, gold CTA, phone, hours (all above the fold at 375×667, checked: ≈ 420 px). Below it the photo at 4:3, full width, same slats on its lower edge.
- **Photo swap:** `behandlung-ruecken` becomes the home hero (tactile, literally «Druck»); `behandlung-klopfung` moves to the Leistungen hub. Hero image `loading="eager" fetchpriority="high"`.
- **The slats (`HeroSlats.astro`):** an `aria-hidden` flex row of 18 `<span class="slat"><i></i></span>` over the bottom of the photo, 2 px gaps showing the photo, 0 radius, `bg-samt`. Final heights rise linearly from **5 % (left) to 32 % (right)** of the photo height. Heights come from `--i` set by 18 one-line `:nth-child(n){--i:n}` rules in CSS (no inline style): `scale: 1 calc(0.05 + (var(--i) - 1) * 0.016)`, `transform-origin: bottom`, each slat full photo height. Check that the thumb stays clear of the slats at 375, 768 and 1280; adjust `object-position`, not the slope.
- The old 48 px `.slats` band under the hero is **deleted**.

### 2.2 «Wo tut es weh?» (white): the slat body
```
H2 Wo tut es weh?                      ┌ figure ┐        Klassische Massage            ›
painText (muted)                       │  (o)   │        Massage zur Entspannung …
─────────────────────                  │ /▮▮▮\  │  ───────────────────────────────────────
 Nackenschmerzen        ●  (selected)  │ ▮▮▮▮▮  │  [72×54] Kopfschmerztherapie          ›
 Rückenschmerzen                       │  ▮ ▮   │  ───────────────────────────────────────
 Kopfschmerzen                         │  ▮ ▮   │  [72×54] Triggerpunkttherapie         ›
 Schulterschmerzen  …  (8 rows)        └────────┘
 cols 1–4                               cols 5–7          cols 8–12 (results)
```
- **Figure (`BodyFinder.astro`):** one inline SVG, `viewBox="0 0 160 400"`, `aria-hidden="true"`. A `<clipPath id="body">` built from primitives only: head `circle(80,30,r22)`; neck `rect(72,50,16,14)`; torso `path` from shoulders x40–120 at y64, tapering to x52–108 at y170, hips x50–110 at y200; arms `rect(22,70,16,150,rx8)` and `rect(122,70,16,150,rx8)`; legs `rect(52,200,26,170,rx10)` and `rect(82,200,26,170,rx10)`; feet `rect(46,370,32,14,rx7)` and `rect(82,370,32,14,rx7)`. Fill: a `<pattern>` 6 units wide with a 4-unit bar (vertical slats). Base layer = whole body in Samt-hell slats.
- **Regions** (one `<rect data-region>` each, filled with the Samt slat pattern, clipped by `#body`): headache y6–52 x56–104 · neckpain y50–66 x64–96 · shoulderpain y62–96 at x22–58 and x102–138 (two rects) · backpain y66–200 x40–120 · abdominalpain y130–200 x52–108 · kneepain y280–312 x50–110 · calfpain y312–368 x50–110 · footpain y366–386 x44–116. Hidden region = `scale: 1 0`, `transform-box: fill-box`, origin bottom.
- **Size:** desktop figure height 26rem; < 1024 the figure sits left at 7rem wide beside the 8 buttons, results full width below.
- **Markup and no-JS:** the server renders 8 groups, each `<h3>` (pain name) + a list of therapy links: all visible, readable without JS. Above them, 8 `<button hidden aria-pressed aria-controls>` with the same names. The script removes `hidden` from the buttons, visually hides the group headings, shows only the selected group, and selects «Nackenschmerzen» first. Buttons: 56 px rows, hairline between, `text-h3` size in Jost 400, selected = Samtgrün text + a 3 px Samt bar left; hover (pointer) previews the region at 50 % opacity.
- **Results:** rows (thumb 72×54 0-radius, name semibold, summary muted, chevron), linking to the therapy pages. Pointer users may also click a region on the figure; it triggers the matching button (keyboard uses the buttons only).
- `painTherapies` is still a draft mapping; leave the existing note in `decisions.md`.

### 2.3 Therapies (Wandweiss): index with louvre preview (`TherapyIndex.astro`)
- H2 «Massagen und Therapien», then **all 13** as an index (replaces the 8-card grid + «Alle» button).
- **Desktop ≥ 1024:** list in columns 1–7, sticky preview frame in columns 9–12 (`position: sticky; top: 18vh`, aspect 4:5, 0 radius). Row: hairline top, padding 1.5rem 0, name `text-index`, summary muted below, chevron right (hidden until hover). The preview holds the 13 therapy photos stacked; hover or focus on a row makes its photo active with the louvre swap (see motion). Default: first therapy.
- **< 1024:** no preview; each row has a 96×72 thumbnail left.
- After the list: text link «Alle Therapien» is dropped (all 13 are here); the nav and footer link the hub.

### 2.4 Prices (Samt): the counter (`PriceCounter.astro`, replaces `PriceSlats.astro`)
```
H2 Preise (left, white)
                                                         CHF 215
                                 Empfohlen               85 Minuten
                                 CHF 140                          ▮
         CHF 75                  55 Minuten                  ▮▮▮▮▮▮
         25 Minuten                       ▮        ▮▮▮▮▮▮▮▮▮▮▮▮▮
             ▮        ▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮      ← 17 slats rising left→right
 ▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮      slats 5, 11, 17 full gold
 insurance line + refund link                [Termin online buchen](gold)
```
- One counter of **17 slats, 1 slat = 5 minutes**. `grid-cols-17`, gap 4 px (6 px ≥ 1024); slat *n* height = n/17 × `clamp(8rem, 20vw, 16rem)` (via `--i`, nth-child rules). Slats 5, 11, 17 (= 25, 55, 85 min) are full gold; the others gold at 40 % over Samt (`color-mix`). Counter is `aria-hidden`.
- **Labels ≥ 640:** a real `<ul>` above the counter on the same 17-column grid: item 1 `col-span-5`, item 2 `col-span-6`, item 3 `col-span-6`, each **right-aligned** so it ends over its gold slat: «Empfohlen» (gold, small, existing string) on 55, price `text-price` white, minutes white/80.
- **< 640:** the same `<ul>` below the counter as three hairline rows «25 Minuten · CHF 75», with minute numbers 25/55/85 in 12 px under the gold slats.
- Below: insurance sentence + refund link (white, underlined), gold CTA. Left-aligned.

### 2.5 Albina (white)
Portrait 4:5 in columns 1–5 (louvre reveal). Columns 7–12, vertically centred: H2 «Albina Schiltknecht», `t.role` as `text-lead`, `c.about.languages`, secondary button «Mehr über Albina».

### 2.6 Die Praxis (Wandweiss)
H2 «Die Praxis». Asymmetric: `praxis-empfang-theke` (the counter itself, where the slats come from) 4:3 in columns 1–7; `praxis-kaffee` and `liege-tuecher` 4:3 stacked in columns 9–12, the column offset 6rem down. All 0 radius, louvre reveal; the two small ones get ±4 % scroll parallax.

### 2.7 Anfahrt (white)
H2 `t.visit`. Columns 1–5: address in `text-index` (Europa-Strasse 3 / 8152 Glattbrugg), hours, `parkingTransit`, `parkingCar`. Columns 7–12: `Map` (click-to-load, 0 radius). Station and entrance photos stay on the contact page.

## 3. Therapy overview `/leistungen`
1. **Head (white):** breadcrumbs, H1 `text-h1` «Massagen und Therapien», no new lead copy (use one only if a translated string already exists in all six languages).
2. **Photo band:** `behandlung-klopfung` full-bleed, 21:9 desktop / 4:3 phone, louvre reveal, scroll parallax ±4 %.
3. **Pain finder:** the same `BodyFinder` (white).
4. **Full index (Wandweiss):** 13 rows, no sticky preview here. Row grid ≥ 768: `[12rem thumb 4:3 | name text-index + summary | «25 · 55 · 85 Min» muted | chevron]`; < 768: thumb 96×72 left, text right. Hover: row background white, name shifts 8 px, thumb image scales 1.04 inside its 0-radius frame, chevron fades in. Thumbs carry the page-transition morph name (section 10).
5. **PriceCounter** (Samt).

## 4. One therapy page `/leistungen/<slug>`
1. **Hero (Samt, header transparent):** columns 1–7: breadcrumbs (white/70), H1 `text-h1-long` with `shy()`, summary as `text-lead`, gold CTA (with `therapyid`), phone link. Columns 8–12: the therapy photo 4:5 with **12 hero slats** (same component, `count={12}`, heights 5 %→24 %) and the same curtain at 70 % of the home timings. < 1024: photo 4:3 below the text.
2. **Body (white):** two columns ≥ 1024. Left, columns 1–4, sticky `top: 7rem`: a facts list with hairlines: prices (three lines «25 Min · CHF 75» …), address with pin icon, `about.languagesTitle` + `about.languages`, `refundLink`. Right, columns 6–12: `s.body` at 1.1875rem / 1.7, max 62ch. Below 1024 the facts follow the text. No invented copy; any missing «für wen / Ablauf / FAQ» stays as listed in `decisions.md`.
3. **PriceCounter** (Samt), CTA with `therapyid`.
4. **«Weitere Therapien» (white):** 4 index rows (thumb + name + summary), not cards.

## 5. Prices `/preise`
1. **Samt head (header transparent):** breadcrumbs, H1 `text-h1` «Preise», then the **PriceCounter at large size** (height up to 18rem), insurance line, refund link, gold CTA. Left-aligned.
2. **White, «Gut zu wissen»:** only existing strings: AGB points 1 and 2 (24-hour cancellation; therapy time includes greeting and goodbye) as hairline rows, plus a link to the AGB page. If no heading string exists in all languages, use `t.agb` as the H2.
3. **Wandweiss:** compact therapy list (names only, 2 columns, links) under H2 `t.therapiesTitle`.

## 6. About `/ueber-uns`
1. **Head (white):** portrait `albina` 4:5 in columns 1–5 (eager, louvre on load); columns 7–12: H1 `text-h1` «Hey, ich bin Albina!», subtitle muted `text-lead`, text, «Sprachen» h2 (`text-h3`) + text, Praxisgrün CTA.
2. **Werdegang (Wandweiss), a real sequence, so a timeline:** H2 `careerTitle`. List with a 1 px Samt-hell track on the left (desktop: between a 10rem date column and the content). Per entry: date in Jost 1.25rem `tabular-nums`, category (`title`) 14 px semibold muted, items as a plain list. A Samt fill line grows along the track with scroll (`animation-timeline: view()`, see motion); each entry's 10 px dot fills Samt as it enters. Without support: track drawn full Samt, dots filled.
3. **Die Praxis (white):** `praxis-empfang` and `praxis-behandlungsraum`, 4:3, two columns, the second offset 4rem down, louvre reveal.

## 7. Contact `/kontakt`
1. **Head (white):** H1 `text-h1` `t.contact`. Columns 1–7: three **contact rows** (hairlines): icon 24 px + small muted label (`t.phone`, «WhatsApp», `t.email`) + value in `text-index` (044 593 73 37 · 076 625 45 55 · info@anatomicus.ch). Hover: row background Wandweiss, value shifts 8 px, chevron fades in. Add Lucide `message-circle` to `Icon.astro` for WhatsApp. Columns 9–12: address block (legal name, street, zip/city), `t.hours` + «Mo–Sa 09:30–19:30», Praxisgrün CTA.
2. **The route (Wandweiss), a real sequence:** `bahnhof-glattbrugg` then `eingang-europa-strasse-3`, 3:4, side by side, small Jost numerals «1» «2» above each (honest: station first, then door), `parkingTransit` beneath, then `parkingCar`.
3. **Map** full container width, 16:9 (4:3 phone), click-to-load, 0 radius.

## 8. Header, menu, sticky bar, footer

### Header
- Height 80 px (≥ 1024) at the top, 64 px after scrolling and on phones. Wordmark: mark 40 px + «ANATOMICUS» (`text-caps`, 0.95rem) with «Medizinische Massage» as a 11 px second line (≥ 640).
- **Pages that open on Samt** (home, therapy pages, prices; set `data-tone="samt"` on `<body>`): header transparent at the top, white text, gold CTA. After 40 px of scroll: white background, 1 px hairline, Tinte text, **Praxisgrün** CTA.
- **Other pages:** white from the start.
- **Hide on scroll down** after 480 px (delta > 8 px), show on scroll up. Never while the menu is open, focus is inside, or on app screens.
- Desktop nav links: 1 px underline that draws from the left on hover/current (gold on Samt state, Praxisgrün on white).
- Language `details`: list fades and drops 6 px in, 200 ms.

### Mobile menu (< 1024): slat curtain
- Full-viewport overlay. Background = **6 vertical Samt slats** (each `calc(100%/6 + 1px)` wide so they close without seams). Content above them.
- Nav items `clamp(2rem, 1.4rem + 3vw, 2.75rem)` Jost 400 white; current page gold with a 3 px gold bar left. Then a hairline, the six language codes in a row (DE EN RU FR IT ES, each with `lang` and `aria-label` of its native name; current gold underlined), phone + WhatsApp as white links, gold CTA full width. Prototype entries (login, Meine Termine) stay.
- Behaviour: `aria-expanded`, focus moves into the menu, focus trap, `Esc` closes, focus returns to the burger, `inert` on `main` and footer, body scroll lock. Burger: two lines that turn into an X, 360 ms `--ease-hand`.
- Without JS: the burger is not shown (it gets `hidden` removed by the script); the footer lists every page.

### Sticky booking bar (< 1024)
- **Samt** bar (was white), 64 px + safe area: white outline pill «Anrufen» (phone icon) + gold «Termin buchen».
- Slides in when the hero CTA has left the viewport; slides out when the footer seam is visible. Without JS: always visible (current behaviour).

### Footer
- **Seam (`FooterSeam.astro`):** on the page background, a 5rem band of 24 Samt slats rising from 0 to full height left→right; the tallest touch the footer. `aria-hidden`.
- **Top row (Samt):** mark 48 px + «ANATOMICUS» in `text-caps` at `clamp(1.25rem, 1rem + 1.2vw, 2rem)`; right: gold CTA + phone in `text-index`.
- Hairline `white/20`, then the three existing columns (contact + hours, 13 therapies, Anatomicus links), then the legal row. Link hover: underline draws.

## 9. Motion spec

### Files and switches
- `public/motion-init.js`, loaded like `view.js` (`<script is:inline src>` in `<head>`, CSP-safe because it is a file): adds `motion` to `<html>` unless `prefers-reduced-motion: reduce`. **All hero start states key off `html.motion`**, so first paint is already the start frame (no flash) and pages without JS stay static.
- `src/scripts/motion.ts` (bundled, vanilla, no libraries): adds `is-ready` to `<html>`, IntersectionObserver reveals (`.is-in`, once), idle pause (`.is-idle`), header states, sticky bar, menu, BodyFinder, index preview. **Scroll-reveal start states only apply under `html.is-ready`**, so a failed script never hides content.
- `src/styles/motion.css` is rewritten: everything decorative inside `@media (prefers-reduced-motion: no-preference)`; scroll-driven parts additionally inside `@supports (animation-timeline: view())`.
- Animate only `transform`/`translate`/`scale`, `opacity`, `clip-path`, `mask` (`--open`). Never layout properties, never `filter: blur`.
- Positions that JS must set use CSSOM (`el.style.setProperty`), which CSP allows; nothing needed for no-JS rendering depends on it.

### Vocabulary (tokens in `@theme` / `@theme static`)
| Token | Value | Use |
|---|---|---|
| `--ease-hand` | cubic-bezier(.33, 1, .68, 1) | signature: everything arriving, reveals, menu, curtain («warm hand settles») |
| `--ease-stroke` | cubic-bezier(.65, 0, .35, 1) | things travelling: the slat wave, louvre swap |
| `--ease-exit` | cubic-bezier(.55, 0, 1, .45) | exits only (always faster than entrances) |
| `--motion-press` | 120 ms | `:active` |
| `--motion-fast` | 200 ms | exits, colour changes |
| `--motion-base` | 360 ms | hover, state changes, header |
| `--motion-slow` | 700 ms | menu, larger moves |
| `--motion-reveal` | 900 ms | scroll reveals, word masks, curtain |
| `--motion-wave` | 10 s | slat wave cycle |
| `--stagger` | 60 ms | siblings, words (max 8 steps) |
No spring or overshoot easing anywhere.

### (a) Hero choreography (home), runs from first paint under `html.motion`, ≈ 1.6 s
| t (ms) | Element | Animation |
|---|---|---|
| 0 | photo | `scale: 1.08 → 1`, 1600 ms `--ease-hand` (settling under the hand) |
| 0 → 510 | 18 slats | **curtain:** start `scale: 1 1` (the slats cover the whole photo), end at their counter height; 900 ms `--ease-hand`, stagger 30 ms left→right, `animation-fill-mode: backwards`. The photo is mostly visible by ≈ 500 ms. |
| 100 | header | opacity 0 → 1, `translate: 0 -8px → 0`, 500 ms |
| 120 | address line | opacity 0 → 1, `translate: 0 8px → 0`, 700 ms |
| 200 + 60 per word (max 6) | H1 words | mask rise: `.rw` (`overflow: clip`, `padding-bottom: .1em`) > `.rw-i` `translate: 0 110% → 0`, 900 ms `--ease-hand`. Split by words in `RevealText.astro` at build time, never by hand-made lines (six languages). |
| 650 | lead | opacity + `translate: 0 16px → 0`, 800 ms |
| 780 / 860 | gold CTA, phone + hours | same rise |
| 2000 | first slat wave | then idle (b) |
Therapy pages: the same with 12 slats, all times × 0.7, no header fade.

### (b) Idle: one loop on the whole site
**Slat wave («Streichung»):** each hero slat has an inner `<i>` that scales `1 → 1.07 → 1` on Y (origin bottom) within the first 14 % of a **10 s** cycle, `--ease-stroke`, delay `calc(2000ms + var(--i) * 70ms)`. A soft swell travels left→right across the counter every 10 s, like a hand along a back. It runs only while the hero is on screen and the tab is visible (`.is-idle` toggled by the script, `animation-play-state`). No other infinite animation exists on the public site.

### (c) Scroll reveals (`data-reveal`, IO `rootMargin: 0px 0px -10% 0px`, once)
| Type | Where | How |
|---|---|---|
| `words` | every H2, large rows titles | word mask rise as the H1, 900 ms, stagger 40 ms, max 8 |
| `rise` | paragraphs, buttons, figure+list blocks | opacity 0 → 1, `translate: 0 24px → 0`, 800 ms `--ease-hand` |
| `stagger` | index rows, result rows, footer columns, timeline entries, contact rows | children `rise`, delay `calc(var(--i) * var(--stagger))`, max 8 |
| `rule` | the hairline on top of each index/contact row | `scale: 0 1 → 1 1`, origin left, 1000 ms; row text follows 120 ms later |
| `louvre` | large photos (Albina, rooms, overview band, therapy hero on non-home pages) | registered `@property --open { syntax: '<length>'; initial-value: 24px; inherits: false }`; mask `repeating-linear-gradient(90deg, #000 0 var(--open), transparent var(--open) 24px)` (also `-webkit-mask-image`); animate `--open: 0 → 24px`, 900 ms `--ease-hand`, image inside `scale: 1.06 → 1` over 1200 ms. Fill mode none, so the mask is gone after the animation. Browsers without `@property` simply show the photo. |
| `slats` | BodyFinder figure, PriceCounter, FooterSeam | each slat/body `scale: 1 0 → 1 1` (origin bottom). Body: the whole figure rises 900 ms, then the default region fills (420 ms). Price counter: slats 700 ms, stagger 35 ms; each price label rises when its gold slat completes (delays 575 / 785 / 995 ms). Seam: 700 ms, stagger 25 ms. |
Scroll-linked (only with `animation-timeline` support): hero photo `translate: 0 0 → 0 6%` and hero text `opacity 1 → .5, translate 0 → -32px` over `animation-range: exit`; parallax ±4 % on the two small room photos and the overview band; the Werdegang fill line `scale: 1 0 → 1 1` with `view()` range `cover 15% cover 85%`. Nothing else moves with scroll.

### (d) Interaction
- **BodyFinder select:** old region `scale: 1 1 → 1 0` 200 ms `--ease-exit`; new region `1 0 → 1 1` 420 ms `--ease-hand` (fills from the feet up, like pressure building). Results: old rows fade 160 ms, new rows rise 8 px, 360 ms, stagger 50 ms. `aria-live="polite"` on the results.
- **Index preview swap:** incoming photo on top with the louvre (`--open 0 → 24px`) 520 ms `--ease-stroke`; previous photo hidden when it ends. Rapid hovering: only the last target animates (cancel running animation).
- **Booking button («Lichtstreifen»):** hover: a `::after` with three 10 px white stripes at 22 % (gold button) / 16 % (green button) slides once across the pill, 700 ms `--ease-stroke`, like light through blinds; background lightens 6 % (`color-mix`), 360 ms. Press («Druck und Lösen»): `scale: .97` in 120 ms, release back in 360 ms `--ease-hand`. Only the booking buttons get the stripes.
- **Secondary buttons:** Praxisgrün fill rises from the bottom (`::before`, `scale: 1 0 → 1 1`, 420 ms `--ease-hand`), text turns white at the midpoint (120 ms delay); leaves upward 260 ms `--ease-exit`.
- **Text links:** underline draws `scaleX .3 → 1` from the left, 500 ms. Chevrons nudge 3 px.
- **Index/contact rows:** background 360 ms, name `translate: 8px`, chevron from `-8px`/0 → 0/1, thumb `scale 1.04` over 900 ms.
- **Focus:** always visible (3 px ring, gold on Samt); never animated or delayed.

### (e) Header on scroll
`.is-scrolled` after 40 px: background/colour/hairline transition 360 ms, inner bar height via `translate`/`scale` of the logo (`scale: .86`), not `height`. `.is-hidden`: `translate: 0 -100%`, 500 ms `--ease-hand`; back in 360 ms.

### (f) Mobile menu
Open: slats `scale: 1 0 → 1 1` (origin top), 480 ms `--ease-hand`, stagger 40 ms left→right; nav items word-mask rise from 220 ms, stagger 60 ms; hairline draws at 450 ms; languages, contact and CTA fade-rise at 520 ms. Close (≈ 380 ms): content fades 150 ms, slats `1 1 → 1 0` (origin top) 300 ms `--ease-exit`, stagger 25 ms right→left.

### (g) Sticky bar
In: `translate: 0 100% → 0`, 420 ms `--ease-hand`. Out: 240 ms `--ease-exit`.

### (h) Page transitions (CSS only, cross-document View Transitions)
- In `motion.css` (reduced-motion guarded): `@view-transition { navigation: auto; }`. Root: old fades out 180 ms `--ease-exit`; new fades in with `translate: 0 8px → 0`, 320 ms `--ease-hand`. Header gets `view-transition-name: site-header`, so it stays in place. Delete `public/transitions.css` (folded in).
- **Morph:** overview row thumbnail → therapy hero photo. 13 rules `.vt-t1 { view-transition-name: t1 }` … `.vt-t13`, used **only** on the overview thumbs and the therapy hero image (one element per name per page, or the browser skips the transition). Group 500 ms `--ease-hand`.
- Unsupported browsers (Firefox today): normal navigation.

### (i) What never moves
Body text after its reveal, prices and phone numbers, form fields, the map, breadcrumbs, the legal pages (no reveals at all on Impressum/AGB/Datenschutz), cookie banner (fade only), anything while the user types. No parallax on text, no marquee, no cursor effects, no magnetic buttons, no preloader, no scroll hijacking, no autoplay.

### (j) Reduced motion and no JS
- Reduced motion: no curtain, wave, parallax, louvre, word masks, view transitions, header hiding. Reveals off (content simply present). Kept: colour/opacity state feedback ≤ 150 ms, BodyFinder region swap as an instant colour change, menu as a 150 ms fade, sticky bar appears without sliding.
- No JS: hero static at final frame, all pain groups listed, all 13 index rows with thumbnails, preview shows the first photo, sticky bar always shown, all reveals visible.

### (k) Performance
One infinite loop (wave), paused off-screen and in hidden tabs. `will-change` only during active transitions. Hero LCP is the H1 text, which starts moving at 200 ms and never waits for JS. 4× CPU throttle: no dropped frames on the curtain. Max 13 stacked preview images, `loading="lazy"`, sized for the 4:5 frame.

## 10. App screens: the calm set (booking, customer, staff)
People here are doing a task. Motion only explains a change of state; nothing decorates.
- **No** scroll reveals, idle loops, curtains, louvres, view-transition morphs, header hiding. Root cross-fade (h) is fine on patient screens; off in the staff shell.
- **Feedback ≤ 200 ms:** `.choice`, `.seg`, `.day`, `.pick` background/border 150 ms; buttons `scale: .98` press, 100 ms.
- **Duration picker (price slats):** on select, the bar's slats turn Samt → gold and grow 8 % in height, 240 ms `--ease-hand`; deselect 160 ms.
- **Step 1 collapses** to its 72 px row via `grid-template-rows: 1fr → 0fr`, 280 ms `--ease-hand`.
- **Terminkarte / bottom bar:** changed values cross-fade 160 ms.
- **Sheets:** bottom sheet `translate: 0 100% → 0` 320 ms `--ease-hand`, backdrop 200 ms; close 200 ms `--ease-exit`. Right drawer the same from the side. Centred confirm: `scale .98 → 1` + fade 200 ms. Staff nav drawer 280 ms.
- **Tabs:** active underline `scaleX 0 → 1` from the left, 220 ms.
- **Toast:** rise 12 px + fade 240 ms; hides with a 200 ms fade.
- **Staff:** Tagesleiste, «Jetzt» tick, rows, cash and report tables are static. Row hover = background only.
- Reduced motion: all of the above become instant except opacity ≤ 150 ms.

## 11. Rules revoked or changed by this round
1. B «Motion: Off» (and its single optional price-slat moment) → replaced by section 9 at the owner's request. Builder: log in `decisions.md`.
2. B «section headings centred» → all headings left-aligned.
3. B «photos and therapy tiles 16 px» → photos 0 radius on public pages; 16 px stays for panels and the Terminkarte.
4. B «slats used twice only» → slats are the system, limited to the uses listed under «Where slats appear».
5. The 48 px slat band under the hero → deleted (the step now sits on the photo).
6. Price chart of three striped bars → one 17-slat counter.
7. B photo assignment → `behandlung-ruecken` is the home hero, `behandlung-klopfung` goes to the Leistungen hub.
8. Home therapy grid (8 cards + «Alle Therapien») → index of all 13.
9. Pain chips → BodyFinder. Direction A's body chart is adapted as a slat pictogram; its leader lines, small caps and gold outline are not used.
10. B type scale (h1 36–52 px, h2 26–34 px) → section 1.
11. Sticky mobile bar white → Samt, appears after the hero.
12. Accent rule clarified: gold booking button on Samt, Praxisgrün booking button on white.
13. From the «Design-Referenzen» in `seo-plan.md`, rejected: one italic keyword per headline (generic list), the horizontal therapy rail (hides 9 of 13 therapies behind scrolling and needs controls), the entry gate. Taken in our own form: body as navigation (5), stepped slats intro (4), sticky photo column (2, as the index preview), masked headline rise (3).

## 12. Self-review (what I changed in this plan before handing over)
1. **First draft kept the full-bleed `klopfung` hero with a Samt box and dropped a slat curtain over the whole photo for 1.4 s.** Still the photo-plus-box template, and it hid the photo too long. Changed to a split Samt hero with the tactile `ruecken` photo; the curtain starts at 0 ms and ends as the counter step, so it is a picture of the practice, not an effect.
2. **I first borrowed the bar's idle set** (light sweep, breathing mark, spotlight drift). That is the studio's idea, not the practice's. Replaced with one slat wave drawn from the massage stroke; it is the only loop on the site.
3. **The first body figure was an anatomical outline with leader lines and gold strokes.** Hard to draw well, close to copying the posters, and gold on white. Now a pictogram from eight primitives filled with Samt slats; the buttons carry the meaning, so the figure can stay simple.
4. **I planned a Lanserhof-style horizontal rail** for the 13 therapies. Rails hide most items and need arrow buttons. The index with a sticky louvre preview shows all 13 as crawlable links and still gives the large-photo moment.
5. **Section labels in tracked caps and numbered chapters** crept in from the bar. Removed: caps only for the wordmark and the one address line; numerals only where there is a real sequence (the route, the booking steps, the timeline by date).
6. **Spring easing on the burger and buttons** (as on the bar) → removed. Nothing bounces on a site for people in pain.
7. **Gold slats on the white body figure** → Samt on white; gold stays on Samt only.
8. **H1 at 96 px** broke «Медицинский» in the hero column → capped at 80 px and tested against the longest strings in all six languages.

---

## Subject, audience, primary job of the site
- **Subject:** a medical massage practice (Anatomicus Medizinische Massage GmbH), Europa-Strasse 3, Glattbrugg, beside the station. Owner Albina Schiltknecht, medical masseuse with the federal Fachausweis, EMR certified, Helsana partner.
- **Audience:** people in Zürich north with a specific pain (back, neck, head, shoulder, knee, calf, foot, abdomen), plus stress, pregnancy and sport. Many commute through Glattbrugg station. Six languages, with a real Russian-speaking audience (the owner speaks Russian).
- **Primary job:** get the visitor from "it hurts here" to **Termin online buchen** (existing app). Secondary: phone 044 593 73 37, WhatsApp 076 625 45 55, voucher.
- **Owner's instruction:** keep the identity and polish it well. Keep the gold script «A» mark, deep green #13693f, gold #d3c083 and white.

### What the real material says (all photos looked at, 16.12.2026)
- **The practice is already designed in the brand colours:** green velvet armchairs, green towels on the table, a reception counter faced with **green vertical slats that step down in a diagonal**, a full-height green slat panel, oak sideboards, white walls.
- **Gold appears as thin frames** around anatomy charts («Tiefe Muskelschichten») and drawings on every wall, plus gold door handles, a gold mirror and gold spoons. Gold is a hairline, never a fill.
- **The name is literal:** anatomy charts hang in every room.
- **The Fachausweis** is set in a Garamond-style serif with a Frutiger-style sans. That is the typographic world of a Swiss federal credential.
- **The entrance sign** sets «ANATOMICUS / MEDIZINISCHE MASSAGE» in widely spaced light capitals.
- **Photos:** one consistent professional shoot (hands at work on a pale blue-grey background, 3:2 landscape) for all 13 therapies, plus `behandlung-ruecken`, `behandlung-klopfung` and `albina` from the same shoot. The room shots (`praxis-*`, `liege-tuecher`, `eingang`, `bahnhof`) are good phone photos with mixed white balance and some wide-angle distortion. Use them smaller.
- **Privacy flag:** `fachausweis.jpg` shows the owner's date of birth and place of origin. It may only be used cropped to the title block («FACHAUSWEIS / Albina Schiltknecht / Medizinische Masseurin mit eidgenössischem Fachausweis»), or with that line blurred.

### Shared facts for both directions
- **Poppins is replaced in both directions.** It has no Cyrillic, so `/ru/` renders in a fallback font today. Both proposals use OFL fonts with Latin Extended and Cyrillic, self-hosted via Fontsource and subset to `latin, latin-ext, cyrillic, cyrillic-ext`.
- **Contrast of the given colours** (WCAG, computed):
  - #13693f on white **6.7:1**. OK for text and buttons.
  - #d3c083 on white **1.8:1**. **Never text, never a meaningful line on white.**
  - #d3c083 on #13693f **3.7:1**. Large text only (≥ 24 px, or ≥ 19 px bold).
  - #d3c083 on #0c3d26 **6.8:1**. OK at any size.
  - #d3c083 on #0f4d30 **5.5:1**. OK at any size.
- **The mark** is a metallic gradient SVG. Use it at ≥ 32 px on white or dark green. For favicons and print, keep the existing files. Never recolour the gradient.
- **Wordmark (both):** «Anatomicus» set in the display font beside the mark, with «Medizinische Massage» as a small second line. No more bold Arial green as on the shirts.
- **One label per action everywhere:** «Termin online buchen». Phone is always shown as text, never only as an icon.

---

# Proposals

Two ways to polish the same identity. Same mark, same green and gold, same photos. They differ in which part of the real practice they take as the model.

## Direction A: «Anatomie-Tafel» (the framed anatomy chart)

**Feel:** like the framed charts on the practice walls. Clear, precise and medical, with gold used only as the thin frame.

### Palette
| Name | Hex | Role | Contrast |
|---|---|---|---|
| Weiss | #ffffff | page background | |
| Salbeiweiss | #eff4f0 | alternate section bg, table stripes | |
| Praxisgrün | #13693f | **accent:** all buttons, links, active states, chart leader lines | 6.7:1 on white, 6.0:1 on Salbeiweiss |
| Tiefgrün | #0c3d26 | footer only; text on gold | white 12.3:1, gold 6.8:1 |
| Gold | #d3c083 | 1 px photo frames, figure outline, rules, mark. Text only on Tiefgrün | 1.8:1 on white, so never text there |
| Tinte | #18231d | body text and headings (green-black) | about 16:1 |

Grey family: cool, green-tinted.
- muted #4f5d55: 6.9:1 on white, 6.3:1 on Salbeiweiss
- border #d6dfd9: decorative only
- input border #7d8a82: 3.6:1
- error #b3261e
- success uses Praxisgrün plus an icon

### Type
- **Headlines: Literata** (variable, opsz 7–72, weights 500 to 600). TypeTogether, OFL, Latin, Latin Ext, Cyrillic and Greek. A serif drawn for screen reading, so it stays readable at H3. It echoes the serif of the Fachausweis without looking like a spa.
- **Body and UI: Source Sans 3** (variable, 400 and 600). Adobe, OFL, Latin, Latin Ext and Cyrillic. A humanist sans in the same family of shapes as the Frutiger on the Fachausweis.
- Packages: `@fontsource-variable/literata`, `@fontsource-variable/source-sans-3`.
- **Scale** (major third, fluid). Tracking is 0 except the wordmark.

| Token | Size | Font, weight, line height |
|---|---|---|
| h1 | clamp(2.125rem, 1.6rem + 2.4vw, 3rem), 34 to 48 px | Literata 600 / 1.12 |
| h2 | clamp(1.75rem, 1.5rem + 1.1vw, 2.25rem), 28 to 36 px | Literata 600 / 1.18 |
| h3 | 1.5rem, 24 px | Literata 500 / 1.25 |
| h4 | 1.25rem, 20 px | Source Sans 3 600 / 1.3 |
| body | 1.125rem, 18 px | 400 / 1.6, max 65ch |
| small | 0.9375rem, 15 px | 400 / 1.5 |
| chart label | 0.9375rem, 15 px | Source Sans 3 600 small caps (`font-variant-caps: all-small-caps`, +0.04em). **Only inside the body chart.** |

- Alignment: **left everywhere**, a deliberate change from today's centred headings. Long German and Russian compounds read better ragged-right.

### Shape rule
- Buttons, inputs and the few cards: **4 px**.
- Photos: **0 px**, with a **1 px Gold frame inset 10 px** (a CSS outline with negative offset, or a pseudo-element), like the poster frames on the walls.
- No shadows. No pills.

### Home page, top to bottom
```
[mark] Anatomicus · Medizinische Massage    Leistungen Preise Praxis Kontakt   DE▾  044 593 73 37  [Termin online buchen]
-------------------------------------------------------------------------------------------------------------------------
H1  Medizinische Massage beim Bahnhof Glattbrugg       ┌───────────────────────────┐
Sub  Mit eidg. Fachausweis. EMR-anerkannt.             │  behandlung-ruecken.jpg   │  (gold 1px frame, inset)
[Termin online buchen]   044 593 73 37                 │                           │
Mo–Sa 09:30–19:30                                      └───────────────────────────┘
-------------------------------------------------------------------------------------------------------------------------
H2  Wo tut es weh?
  KOPF ─────────●     ●───────── NACKEN               (line figure, front + back, gold outline;
  SCHULTER ─────●  (figure)  ●── RÜCKEN                 green leader lines and dots; each label is a link
  BAUCH ────────●     ●───────── KNIE                   to the matching therapies)
  WADE ─────────●     ●───────── FUSS
  Ohne Schmerz:  Stress · Schwangerschaft · Sport
-------------------------------------------------------------------------------------------------------------------------
H2  Therapien      (index list, 2 columns: 96px thumb | name | one-line summary)   [Alle 13 Therapien]
-------------------------------------------------------------------------------------------------------------------------
H2  Preise         25 Min  CHF 75  |  55 Min  CHF 140  |  85 Min  CHF 215     (one ruled table row, Salbeiweiss bg)
                   Gleicher Preis für jede Therapie. Rückerstattung über die Zusatzversicherung →page
                   [Termin online buchen]
-------------------------------------------------------------------------------------------------------------------------
H2  Ihre Masseurin   albina.jpg (framed, 4:5) | text | Fachausweis crop (title only) · EMR · Helsana
-------------------------------------------------------------------------------------------------------------------------
H2  Die Praxis     praxis-empfang-theke.jpg (wide, framed) + praxis-behandlungsraum.jpg + liege-tuecher.jpg
-------------------------------------------------------------------------------------------------------------------------
H2  Anfahrt        bahnhof-glattbrugg.jpg | eingang-europa-strasse-3.jpg | address, hours, phone, WhatsApp,
                   map behind a click (no Google load before consent)
=========================================================================================================================
Footer (Tiefgrün): gold mark, address, hours, phone, languages, Impressum/AGB/Datenschutz, [Termin online buchen] (white button, Tiefgrün text)
```
- **Mobile (375 px):** H1, sub, button and phone sit above the photo, so all are visible without scrolling. Below that comes the photo at 4:3.
- **Body chart on mobile:** the figure is 40 % wide on the left, with the labels as a stacked list on the right. Each label has a short tick.
- **Unused here:** `praxis-empfang`, `praxis-buero` and `praxis-kaffee` go to the Über-uns and Jobs pages.

### Memorable element
**The «Wo tut es weh?» body chart drawn as an anatomy plate.**
- A simple front and back line figure with a gold outline.
- Praxisgrün leader lines and dots run to small-caps labels, and each label links to the therapies for that area.
- It turns today's pain tiles into the thing the practice is named after and has on every wall.
- **Build note:** the figure has to be drawn as a clean SVG (two outlines, about 8 points). Do not trace the posters, which are copyrighted. If it cannot be drawn well, the fallback is the same labels as a ruled two-column legend with no figure.

### Motion
Off.

---

## Direction B: «Samt & Lamellen» (the reception counter)

**Feel:** like walking into the reception, with deep velvet green, warm white and oak. It stays closest to today's site (full-bleed hero, centred headings, geometric sans) but is calmer and more precise.

### Palette
| Name | Hex | Role | Contrast |
|---|---|---|---|
| Weiss | #ffffff | page background | |
| Wandweiss | #f6f3ee | alternate section bg (warm white of the walls) | |
| Samtgrün | #0f4d30 | large bands (hero text panel on mobile, pain finder, prices, footer, sticky mobile bar) | white 9.9:1, gold 5.5:1 |
| Praxisgrün | #13693f | links and icons on white, focus ring | 6.7:1 on white |
| Gold | #d3c083 | **accent:** the «Termin online buchen» button (Samtgrün text on gold, 5.5:1), active chip, slat motif | **Lives only on Samtgrün.** Never on white |
| Tinte | #1f1d1a | body text (warm near-black) | about 16:1 |

Grey family: warm, matching the oak and walls.
- muted #5c5750: 7.2:1 on white, 6.5:1 on Wandweiss
- border #e2ddd4: decorative
- input border #8a8379: 3.75:1
- error #b3261e

**Accent rule:** the primary action is always a gold button on Samtgrün. Every booking CTA is placed in a green band or the green sticky bar, never loose on white. Secondary buttons on white are outlined in Praxisgrün.

### Type
- **Headlines: Jost** (variable, 500, wordmark 400 with +0.18em tracking in caps like the entrance sign). OFL, Latin, Latin Ext and Cyrillic. A Futura-line geometric, the nearest open relative of today's Poppins, so the site keeps its look and gains Cyrillic.
- **Body and UI: Golos Text** (variable, 400 and 600). Paratype, OFL, Latin, Latin Ext and Cyrillic. Drawn for public-service interfaces, very legible in both German and Russian at small sizes.
- Packages: `@fontsource-variable/jost`, `@fontsource-variable/golos-text`.
- **Scale** (perfect fourth, fluid):

| Token | Size | Font, weight, line height |
|---|---|---|
| h1 | clamp(2.25rem, 1.5rem + 3.2vw, 3.25rem), 36 to 52 px | Jost 500 / 1.08 |
| h2 | clamp(1.625rem, 1.3rem + 1.4vw, 2.125rem), 26 to 34 px | Jost 500 / 1.15 |
| h3 | 1.375rem, 22 px | Jost 500 / 1.25 |
| body | 1.0625rem, 17 px | Golos Text 400 / 1.6, max 68ch |
| small | 0.875rem, 14 px | Golos Text 400 / 1.5 |
| price | clamp(2.5rem, 2rem + 2vw, 3.5rem) | Jost 400, tabular figures, slat chart only |

- Alignment: **section headings centred** (continuity with today). Body text, lists and cards left-aligned.

### Shape rule
- Buttons: **pill**.
- Photos and therapy tiles: **16 px**.
- Inputs: **10 px**.
- Slats: **0 px** (flat bars, 2 px gap).
- No shadows. One radius per element type, nothing else.

### Home page, top to bottom
```
[mark] ANATOMICUS  medizinische massage       Leistungen Preise Praxis Kontakt   DE▾  044 593 73 37
-------------------------------------------------------------------------------------------------------------------------
FULL-BLEED  behandlung-klopfung.jpg (hands + Anatomicus shirt; the empty pale left half carries the text)
   H1  Medizinische Massage beim Bahnhof Glattbrugg        (Tinte on the pale photo area, no scrim)
   Sub  Mit eidg. Fachausweis. EMR-anerkannt. Mo–Sa 09:30–19:30
   [green pill panel: [Termin online buchen](gold)  044 593 73 37]
▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▯▯▯  (slat band: green bars stepping down left→right, 48px tall; motif use 1 of 2)
-------------------------------------------------------------------------------------------------------------------------
SAMTGRÜN BAND   H2 Wo tut es weh? (white, centred)
   ( Rücken ) ( Nacken ) ( Kopf ) ( Schulter ) ( Knie ) ( Wade ) ( Fuss ) ( Bauch )   text chips, white outline;
   ( Stress ) ( Schwangerschaft ) ( Sport )                                             active = gold fill
   → shows the matching therapies below the chips (no page jump)
-------------------------------------------------------------------------------------------------------------------------
H2 Therapien (centred)   grid 2/3/4 cols: therapy photo 3:2 r16 + name + summary, no card box, no shadow
-------------------------------------------------------------------------------------------------------------------------
SAMTGRÜN BAND   H2 Preise
          CHF 215
 CHF 140   ▮                (three slats whose heights are proportional to 25/55/85 min;
 CHF 75 ▮   ▮                 price in Jost above, duration below; same price for every therapy)
   ▮    ▮   ▮
  25   55  85 Min           [Termin online buchen](gold)   Rückerstattung →        (motif use 2 of 2)
-------------------------------------------------------------------------------------------------------------------------
H2 Ihre Masseurin   albina.jpg r16 | text | Fachausweis crop · EMR · Helsana
-------------------------------------------------------------------------------------------------------------------------
H2 Die Praxis   praxis-empfang-theke.jpg (wide) + praxis-kaffee.jpg + liege-tuecher.jpg (Wandweiss bg)
-------------------------------------------------------------------------------------------------------------------------
H2 Anfahrt   bahnhof-glattbrugg.jpg | eingang-europa-strasse-3.jpg | address, hours, WhatsApp, map behind a click
=========================================================================================================================
Footer Samtgrün   +   mobile sticky bar (Samtgrün): [Termin online buchen](gold) · phone icon+number
```
- **Mobile (375 px):** the hero photo becomes a 16:9 strip cropped on the hands. H1, sub, gold button and phone sit below it on Samtgrün, all above the fold.
- **Sticky booking bar:** appears after the hero scrolls out of view.
- **Unused here:** `behandlung-ruecken` goes to the Leistungen hub. `praxis-behandlungsraum`, `praxis-empfang` and `praxis-buero` go to the Über-uns and Jobs pages.

### Memorable element
**The green slats from the reception counter.**
- They step down exactly like the counter.
- Used **twice only**: as the thin band under the hero, and as the **price chart**, where three slats rise in proportion to 25, 55 and 85 minutes.
- Visitors who come in will recognise the counter. The price section stops being three identical pricing cards.

### Motion
Off. One optional moment: the three price slats grow to their height once when scrolled into view, 400 ms, and skipped under `prefers-reduced-motion`.

---

## Self-review (what was changed before handing over)
1. **A first read as a "green, gold, serif luxury spa" template.** Changed:
   - Literata for screen reading instead of the usual Cormorant or Playfair.
   - Gold limited to 1 px frames and the figure outline, taken from the real poster frames. No gold flourishes, no gold text on white.
   - Leader lines made Praxisgrün, so the chart's meaning does not rely on 1.8:1 gold.
2. **A had 13 identical photo cards.** Changed to an atlas-style index list with small thumbnails.
3. **A small-caps labels risked becoming eyebrows on every section.** Now allowed only inside the body chart.
4. **B was the kit default** (pill buttons, rounded shadowed cards, 3-tier price cards, icon tiles). Changed:
   - No shadows or card boxes.
   - Prices as the slat chart instead of three price cards.
   - Pain tiles as plain text chips instead of invented body-part icons (Lucide has none, and emoji are banned).
5. **B had gold buttons loose on white** (1.8:1 edge). Changed: every booking CTA sits on Samtgrün by layout, plus a sticky green bar on mobile.
6. **Both:** no big-number stat block (the «12 Jahre» claim stays in the about text), no «→» on every link, Poppins dropped for a documented reason (no Cyrillic), and the Fachausweis used only cropped.

## Voice (both)
- Three adjectives: precise, calm, direct. Swiss spelling (ss, no ß). «Sie».
- Use: the body part and the therapy by name, «Termin online buchen», «beim Bahnhof Glattbrugg», «Rückerstattung über die Zusatzversicherung».
- Avoid: «Wohlfühloase», «ganzheitlich» without explanation, «Ihr Wohlbefinden liegt uns am Herzen», promises about response times, invented numbers.

## Imagery (both)
- Real photos only (no stock, no illustrations), except the drawn body figure in A.
- UI icons: Lucide only.
- Therapy photos: 3:2. Room photos: corrected for white balance and verticals before use, and shown smaller than the shoot photos.

## Decision pending
Client to choose A or B. Then fill Palette, Type, Layout, Shape, Memorable thing from the chosen direction and mirror into `@theme`.
(Resolved 16.12.2026: **B chosen**, see `decisions.md`. The tokens in `global.css` are B.)

---

# Konto & Team

Redirect of the 18 logged-in preview screens (booking, customer account, staff tools), 16.12.2026. Palette, fonts and radius scale stay as in Direction B. **`@theme` is unchanged.** Only component classes in the «Logged-in areas» layer of `global.css` change. The public pages are the quality bar.

## What is wrong today (from the screenshots)
1. **No app shell.** Staff tools sit inside the marketing site. The public nav (Therapien, Preise …) sits above a second green bar of 10 gold-pill links. That bar wraps to two lines at 1280 px (an orphan «Aktive Rolle») and scrolls sideways on the phone. Below a cash register sits the full Samtgrün footer with 13 therapy links.
2. **The view switcher covers content.** On the phone it sits on the «Stornieren» buttons. On desktop it sits on the footer.
3. **Every screen is the same white rounded card on Wandweiss.** Forms, filters, stats, bookings and navigation tiles all look alike. This is the «identical cards for every section» default. Nothing on these screens comes from the practice.
4. **Big-number stat cards** on «Admin Übersicht» and «Leistungsbericht». The «Bereiche» tiles repeat the menu. Developer tools («System») get the same weight as today's patients.
5. **Too many equal buttons.** Each booking card has 6 equal pills, and «Bezahlung» is the filled primary even when the booking is already paid. Each client card has 4.
6. **Badges that break the brand rules.** `.badge-warn` is gold on white, but B says gold lives only on Samtgrün. «Bevorstehende Therapie» labels the default state, which is noise. Cancelled cards use `opacity-70`, which takes the text below 4.5:1.
7. **The booking flow is a form, not a flow.** It shows 13 therapy chips as a wall of text, three collapsed `<details>` in app jargon («Kalendertage wählen und limitieren»), and 5 columns of times that overflow on the phone. There is no running summary, and the public sticky «Termin buchen» bar shows while the user is already booking.
8. **Tables where a person needs one answer.** «Meine Termine» is an 8-column table on an empty page, when a patient only wants to know when the next appointment is and where.
9. **Tabs look like form options.** `Tabs` reuses `.choice`, so «Personendaten | Passwort» looks the same as «Frau | Herr».
10. **The Einsatzplan bars are wrong.** They ignore the start time: Donnerstag 12:00–19:30 is drawn from the left edge.

## Principles
- **Patients stay in the practice. Staff get a tool.** Patient screens keep the public header and the white/Wandweiss/Samtgrün rhythm. Staff screens get their own shell, with no public header and no public footer.
- **One Samtgrün element per screen**, and it holds that screen's one gold action. This is the B accent rule carried over to the app.
- **Panels only for objects** (an appointment, a client, a voucher). Groups of fields are separated by space and a hairline, not by boxes.
- **Default states carry no label.** Only deviations get a status: unpaid, cancelled, urgent.
- **One filled button per object.** Everything else is a secondary button or goes into the «⋯» menu.

## Memorable element: «Tagesleiste» (a slat is 30 minutes)
The public site uses the reception counter's slats to show time (the price slats rise with the minutes). The app keeps that meaning: **one slat = 30 minutes.**
- The practice day 09:30–19:30 is **20 vertical slats** with a 2 px gap and 0 radius. They are built as a CSS grid, `grid-cols-20 gap-[2px]`.
- Each slat has one of three states:
  - free: white with a 1 px `border-input` (3.75:1)
  - booked: solid `bg-samt`
  - closed or absent: `bg-surface`
- Bookings are elements with `col-start-N col-span-M`. These are Tailwind classes, not inline styles, so they pass the CSP.
- Example: 10:00–10:55 is `col-start-2 col-span-2`, and 14:30–15:55 is `col-start-11 col-span-3`.
- Row 1 above the slats: the client's short name («Anna M.», 12 px, truncated) on the same grid. Row 3 below: hour labels 10…19 (12 px muted) on every second slat.
- «Jetzt»: the current slat gets a 3 px `bg-fg` tick above it and the label «Jetzt 12:10». It is snapped to the slat, so no inline position is needed.
- Height: 56 px on desktop, 40 px on the phone. At 320 px, 20 slats fit into 280 px (12 px + 2 px gap).
- **Used in:** Heute (large), the Buchungsliste «Plan» view, Einsatzplan (working hours), the Heute week panel (8 px mini strips) and the booking time grid in admin view.
- The meaning is always also given as text (the agenda list, «09:30–19:30»). Colour is never the only carrier.
- Component: `DayStrip.astro` (props: `bookings`, `absent`, `now?`, `size: 'lg'|'sm'`). Classes `.slat-day` and `.slat-day-sm`.
- **For patients the same idea appears as the duration picker:** the public price slats become the buttons (see screen 2).

## Shell per view

### 0. Preview switch (all pages)
- Replace the floating pill with a **static strip at the very top of `<body>`**, after the skip link. It is not fixed, so it can never cover content.
- 40 px high, `bg-fg`, white 13 px text.
- Left: «Entwurf». Centre: a segmented control of three buttons, «Neuer Besuch», «Kunde (eingeloggt)», «Admin». Each button is 32 px high with pill radius. Selected is `bg-bg text-fg`. No gold here, because the strip is not part of the brand.
- Below 480 px the labels shorten to «Neu», «Kunde», «Admin».
- Delete `.view-switch` positioning and the `bottom: 4.75rem` hack.

### 1. Neuer Besuch (visitor)
- Public header as it is today («Anmelden» link, «Termin online buchen»).
- On all six patient screens (`bookoptions`, `book`, `vouchers`, `account`, `bookings`, `auto-login`):
  - **Compact footer** instead of the Samtgrün footer: `bg-surface`, `py-6`, 14 px muted, one wrapped line: «Anatomicus Medizinische Massage · Europa-Strasse 3, 8152 Glattbrugg · 044 593 73 37 · WhatsApp 076 625 45 55 · Impressum · Datenschutz · AGB».
  - **No `StickyCta`.** The booking screens have their own bar.
- Base decides the shell from `appPath`.

### 2. Kunde (eingeloggt)
- Public header with these changes:
  - The account entry is an avatar button with the right initials («AM» for Anna Muster, not «BK») plus «Meine Termine».
  - On phones the avatar (36 px) stays visible next to the burger, linking to `/bookings`.
  - In the mobile menu, «Meine Termine», «Mein Konto» and «Abmelden» come first, under a hairline.
- On `bookings` and `account`, a **Kontoleiste** sits under the H1: underline tabs «Meine Termine | Mein Konto». This is the same `.tabs` pattern as below, and the links are real pages.
- Compact footer, no `StickyCta`.

### 3. Admin (staff): its own shell
In admin view, **every app screen** renders in the staff shell. This includes the patient screens, because staff use them to book, edit accounts and request vouchers. On marketing pages, admin view keeps the public shell plus an avatar link «Team-Bereich» to `/admin`.

**Desktop (≥ 1024 px):** `grid-cols-[15rem_1fr]`.
- **Sidebar:** `on-samt`, `sticky top-0 h-dvh`, `overflow-y-auto`, padding 16 px.
  - Top: mark 32 px + `wordmark` «Anatomicus» 14 px, with «Team» 13 px gold on the line below.
  - Then the **gold pill «Neue Buchung»**, full width, linking to `/bookoptions`. This is the shell's one gold action.
  - Groups, each with a label in gold, 13 px semibold, sentence case (no caps eyebrows):
    - **Praxis:** Heute · Buchungsliste · Kundenliste · Aufgaben (count «3» right-aligned, gold on samt)
    - **Planung:** Einsatzplan · Abwesenheiten
    - **Finanzen:** Bargeldkasse · Gutscheine · Leistungsbericht
  - Link `.side-link`: 40 px high, 15 px white, Lucide icon 18 px, radius-sm. Hover: `color-mix(white 8%, samt)`. Active: same background, a 3 px gold bar on the left, semibold, `aria-current="page"`. No gold pills in the nav.
  - Bottom, above a white/15 % hairline:
    - «Rolle: Administrator» as a `details` popover listing the 7 roles (radio rows)
    - avatar «AD» + «Team»
    - «Zur Website» link
- **Content:** `bg-surface`, padding 24/32 px, max width 80rem. No public header and no public footer.

**Phone and tablet (< 1024 px):**
- **Top app bar**, 56 px, `on-samt`, sticky:
  - mark 28 px + «Team» in the wordmark style
  - right: a gold 44 px round button with a Lucide `plus` icon (label «Neue Buchung», `aria-label`), and a `menu` button that opens the sidebar as a left drawer (`dialog`, 85 vw, max 20rem).
- **Bottom tab bar**, 64 px + `env(safe-area-inset-bottom)`, white, top hairline. Five items, each a 22 px icon + 12 px label:
  - Heute (`sun`), Buchungen (`calendar-days`), Kunden (`users`), Aufgaben (`list-checks`, with count), Mehr (`ellipsis`, opens the drawer).
  - Active item: `text-accent` + 3 px accent bar on top.
  - The body gets bottom padding to match.

**Label renames** (the user can veto; everything else keeps the app's labels): «Admin Übersicht» → «Heute», «Aufgabenliste» → «Aufgaben», «Gutschein Verwaltung» → «Gutscheine». «Aktive Rolle» leaves the menu and lives in the sidebar footer. Its page stays reachable from there.

**Patient screens inside the staff shell:** a 40 px bar above the H1, `bg-bg` with a bottom border: «Ansicht für Kundin: Anna Muster · Wechseln». It makes clear whose account or booking the team is editing.

## Shared patterns (build once, use everywhere)
- **Page header (`AppPage`):** H1 left, actions right; they wrap below 640 px.
  - Patient H1: `clamp(2rem, 1.5rem + 2vw, 2.75rem)`.
  - Staff H1: 1.75rem; 1.5rem below 640 px.
  - Subtitle: 15 px muted.
  - Patient pages: `bg-bg` (white like the public site), container 44rem. The booking pages use 72rem with a summary column.
  - Staff pages: `bg-surface`.
- **Section heading:** h2 Jost 500 at 1.25rem, 12 px space below. Sections are separated by `mt-10 border-t border-border pt-8` on patient pages and by panels on staff pages.
- **Panel (`.panel`, staff only):** white, `border-border`, radius-md, padding 20 px (16 px on phone). Panels never nest.
- **Row list (`.rows`):** used instead of card grids and wide tables.
  - A panel holding `<ul>`. Rows are separated by hairlines, min height 56 px, padding 12/16 px, surface background on hover.
  - Desktop: a CSS grid of named columns, one line per row.
  - Below 768 px: two lines. Line 1 is the key fact (time + name), with the status on the right. Line 2 is muted detail. Actions sit on line 3, or in «⋯».
  - Tables (`Table.astro`) stay only for the cash book and the report, and below 768 px they get the same stacked look via `data-label`.
- **Numbers:** `tabular-nums` everywhere. Times and money in rows use Jost 18 px. Money format «CHF 1'240.00», with a true minus «−48.50».
- **Status (`.status`):** text + 8 px dot, 14 px semibold. **Replaces all `.badge*` classes; delete `.badge-warn` (gold on white).**
  - Bezahlt / Freigegeben: filled dot, `text-success`
  - Zahlung offen / Nicht freigegeben / Bald: hollow 2 px `fg` dot, `text-fg`
  - Dringend: filled dot, `text-error`
  - Storniert: `text-error`, no dot. The row's time gets `line-through`, the row stays at full opacity, and its muted text stays `text-muted`.
  - Upcoming (the default): no status at all.
- **Actions:** per object at most **one** filled `btn-primary btn-sm`, chosen by state:
  - unpaid and past → «Zahlung erfassen»
  - otherwise → «Journal»
  - plus at most one `btn-secondary btn-sm`
  - plus a **«⋯» menu** (`RowMenu.astro`, `details` popover like the language switcher): 44 px items with icons, the danger item («Stornieren», «Löschen») last after a hairline, in `text-error`.
- **Tabs (`.tabs` / `.tab`):** a row with `gap-6` and a bottom border. Tabs are at least 44 px high, 15 px semibold muted, with counts in muted text («Vergangene (2)»). Active: `text-fg` + 3 px `border-accent` underline. Scrolls sideways on phones. Restyle `Tabs.astro`; `.choice` stays only for form options.
- **Choices:** unchanged (radius-sm, selected = samt fill). Filter chips that can be removed get a `close` icon: «Albina ×».
- **Sheets:** `Modal.astro` gets two variants.
  - Below 640 px every dialog is a **bottom sheet**: full width, top radius-md, `max-h-[90dvh]`, a 32×4 px grab bar.
  - The `drawer` variant (filters, details) opens on the right at ≥ 1024 px, `h-dvh w-[26rem]`.
  - Confirmations stay centred.
- **Terminkarte (`BookingSummary.astro`):** the patient's Samtgrün element.
  - `on-samt`, radius-md, padding 24 px, with the gold mark 32 px + `wordmark` 12 px in gold on top.
  - `dl` rows (white): Therapie, Dauer · Preis, Termin, Therapeutin, Ort «Europa-Strasse 3, beim Bahnhof Glattbrugg».
  - One gold button. No perforations or other «ticket» decoration.
- **Toast:** bottom centre, above the bottom bar (`bottom-20`, `lg:bottom-6`).
- **Empty states:** one sentence + one action. No illustration.
- **Icons:** Lucide only. Add to `Icon.astro`: plus, ellipsis, sun, calendar-days, calendar-range, calendar-off, users, list-checks, banknote, gift, bar-chart-3, user-cog, file-text, pen-line, paperclip, search, check, triangle-alert, minus.

## Screens, in priority order

### 1. Shell (Base, Header, Footer, StickyCta, ViewSwitch)
Build everything under «Shell per view». Remove the admin bar from `Header.astro`. Without the shell, the rest still reads as «a website with forms».

### 2. `/bookoptions`: H1 «Termin online buchen» (was «Ihre Therapie»)
**Layout**
- ≥ 1024: `grid-cols-[1fr_20rem] gap-12`.
  - Left column: the three steps, max 44rem.
  - Right column: Terminkarte, `sticky top-24`. Its button is «Weiter», disabled until a time is chosen; it shows «Zeit wählen» instead.
- < 1024: the Terminkarte becomes a **fixed Samtgrün bottom bar** (72 px + safe area).
  - Left: «Klassische Massage · 55 Min» (15 px) above «Do 17.12. · 13:30 · CHF 140» (14 px).
  - Right: gold «Weiter».
- This is a real sequence, so the steps are numbered: h2 with a 28 px samt circle holding a white numeral, then «Therapie», «Dauer», «Termin».

**Step 1, Therapie**
- Preselected when the user arrives from a therapy page (`bookUrl(lang, id)`). It then collapses to a 72 px row: therapy photo 64×48 radius-sm (`therapyImage`, `alt=""`) | name Jost 18 | «Ändern».
- When open:
  - A row of `.choice` chips: «Alle» + the 8 pains from `painTherapies` (Nacken, Rücken, Kopf, Schulter, Bauch, Knie, Wade, Fuss). One line that scrolls sideways on phones.
  - Below the chips, a radio list of the matching therapies: 72×54 photo, name 17 px semibold, summary one line muted. 1 column, 2 columns ≥ 768.
  - Selected row: 2 px samt border + `check` icon.

**Step 2, Dauer: the price slats as buttons**
- Three radio buttons in a 3-column grid.
- Each shows «CHF 140» (Jost 24, 20 below 375 px), then «55 Min», then a slat bar of 24/52/80 px.
- Unselected: white, `border-input`, radius-md, slats in **samt** (new `.slat-bar-samt`; never gold on white).
- Selected: `bg-samt` with white text and **gold** slats. This is exactly the public price band, which «lights up».
- «Empfohlen» above 55 Min, as on the public price section. 55 Min is preselected.

**Step 3, Termin**
- **Filter line:**
  - «Therapeutin: Beliebig ▾» as a `details` popover (Beliebig, Albina, Therapeutin 2), with the existing EMR sentence inside.
  - Day-time chips «Vormittag», «Nachmittag», «Abend». These replace the time inputs.
  - «Kalender» button: opens `Calendar` in a sheet for later dates.
  - The three `<details>` are gone.
- **Day strip:** day buttons that scroll sideways, 64×76 px, radius-md, each showing «Do» 13 px muted / «17.» Jost 22 / «4 frei» 12 px. Selected: samt fill. Sundays are not shown.
- **Times of the selected day:**
  - grouped under 13 px muted subheads Vormittag / Nachmittag / Abend
  - `.choice` buttons, 48 px high, 17 px tabular; 3 columns < 640, 4 columns ≥ 640, 6 columns ≥ 1024
  - selected: samt fill
- **Under the times:** «Keine passende Zeit? 044 593 73 37 oder WhatsApp 076 625 45 55», both as links.
- **Admin view:**
  - A `DayStrip` of the selected day sits above the times.
  - Booked times appear in the grid as disabled `bg-surface` cells «10:00 · Anna M.».
  - The «Bereits gebucht» card is removed.

### 3. `/book`: H1 «Termin bestätigen»
- Same grid as screen 2. The Terminkarte is now complete:
  - a therapy photo strip on top (3:2, top radius)
  - date in Jost 26 «Donnerstag, 17. Dezember», then «13:30–14:25», therapy, Albina, CHF 140, address
  - «Ändern» links back to `/bookoptions`
- On phones the card sits at the top of the page and is not fixed. The fixed bottom bar then holds the final gold button.
- **Visitor:** inline, with no detour to `/account`.
  - h2 «Ihre E-Mail-Adresse», the existing sentence «Melden Sie sich an oder registrieren Sie sich mit Ihrer E-Mail-Adresse.», an e-mail field, and primary «Login-Link senden».
  - The link «Ich habe ein Passwort» reveals a password field.
- **Customer:**
  - «Anmerkung (optional)» textarea, 4 rows.
  - The notes as a list with `check` icons: «Sie erhalten eine Bestätigung per E-Mail.», «Stornieren ist bis 24 Stunden vor dem Termin möglich.» Drop the third, which repeats the first.
  - Gold «Termin buchen» goes to `/bookings` with the toast «Ihr Termin ist gebucht.»
- **Admin:**
  - h2 «Buchen für», a search field (`search` icon), and result rows (name, mail, phone; radio).
  - Checkbox «Buchungs-Benachrichtigung per E-Mail».
  - «Datum und Zeit überschreiben» collapsed.
  - The button reads «Termin buchen für Anna Muster».

### 4. `/admin` → «Heute» (what the therapist sees between two treatments)
**Header:** H1 «Heute», subtitle «Mittwoch, 16. Dezember 2026».

**Desktop:** `grid-cols-[1fr_22rem] gap-6`.
```
Heute                                                        Mittwoch, 16. Dezember 2026
┌ Tagesleiste (panel, full width) ─────────────────────────────────────────────────────────┐
│   Anna M.                         Jonas B.                                                │
│ ▯▮▮▯▯▯▯▯▯▯▮▮▮▯▯▯▯▯▯▯      20 slats, 56 px                                                  │
│ 10   11   12 ▲Jetzt 12:10   13   14   15   16   17   18   19                               │
└───────────────────────────────────────────────────────────────────────────────────────────┘
┌ Als Nächstes (on-samt) ────────────────────────────┐  ┌ Zu erledigen (3) ───────────────┐
│ 14:30–15:55               Jost 32, tabular          │  │ ● Dringend  Marco Probe          │
│ Jonas Beispiel (47)       Jost 22                   │  │   03.12. · CHF 140  [Erfassen]   │
│ Triggerpunkttherapie · 85 Min · CHF 215             │  │ ○ Bald      Jonas Beispiel  …    │
│ ⚠ Beschwerden: Verspannung im Nacken (Beispiel)     │  │ Alle Aufgaben                    │
│ Letzter Termin 12.11.2026 · Sportmassage 85 Min     │  └──────────────────────────────────┘
│ [Journal öffnen](gold)  Zeichnung  Dateien (2)      │  ┌ Diese Woche ─────────────────────┐
└─────────────────────────────────────────────────────┘  │ Mo ▯▮▯▯…  2   (mini strips, 8 px)│
Heute (rows)                                            │ Di … Sa                          │
 10:00–10:55  Anna Muster · Klassische Massage 55   ● Bezahlt       Journal ⋯          └──────────────────────────────────┘
 14:30–15:55  Jonas Beispiel · Triggerpunkt 85                      Journal ⋯
```
- **«Als Nächstes»** is the screen's only Samtgrün element.
  - Health lines come from the journal and use `triangle-alert` icons, white on samt.
  - The «Letzter Termin» line comes from the journal timeline.
  - Gold «Journal öffnen» is the one gold action.
- **Phone order:** Als Nächstes → Tagesleiste (40 px) → today's rows → Zu erledigen → Diese Woche.
- **Removed:**
  - the 4 stat cards (the counts live in the panel titles: «Zu erledigen (3)»)
  - the «Bereiche» tiles (they duplicate the sidebar)
  - «System» (moves to screen 18)

### 5. `/bookingList`: Buchungsliste
- **Header action:** «Neue Buchung».
- **Toolbar** (one line, wraps on phones):
  - date range «‹ Mi 16.12. – Sa 19.12. ›» + «Heute»
  - segmented «Liste | Plan». «Karten» is dropped; the list stacks on its own on phones.
  - «Filter (2)», which opens the **drawer**/sheet holding the existing Choices + Calendar
- **Active filters:** removable chips under the toolbar.
- **List:** per day a sticky subhead (Jost 18 «Mittwoch, 16. Dezember» + muted «2 Termine · 2 h 20 min»), then a `.rows` panel.
  - Desktop columns: `[7rem time | 1fr client | 1fr therapy · duration | 6rem price right | 9rem status | auto actions]`.
  - The client name links to the journal.
  - «Gebucht vor 6 Tagen» moves into «⋯» as the menu's first, non-clickable line.
  - Actions follow the shared rule (contextual primary, «Journal», «⋯»: Verschieben, Dateien (2), Zeichnung | Stornieren).
- **Plan:** per day a row `[6rem day label | DayStrip]` with names above the blocks. Below 768 the day label goes above the strip. This replaces the 10-column grid.

### 6. `/bookings`: Meine Termine (customer)
- Patient page, white, 44rem wide, with the Kontoleiste.
- **Next appointment as a large Terminkarte:**
  - therapy photo 16:9 on top on phones; 40 % to the left ≥ 768
  - date Jost 28, time, therapy, Albina, CHF 140, address + link «Anfahrt» (to the contact page)
  - white outline button «In Kalender eintragen» (*proposal, strike it if the app cannot do it*)
  - a white underlined link «Termin stornieren» with «bis 24 Stunden vor dem Termin möglich» (muted white)
- **Tabs** below: «Kommende (2) · Vergangene (2) · Storniert (1)».
  - Rows: date Jost 18 «Do 07.01.2027» | time | therapy · min | action.
  - Kommende: «Stornieren» (`btn-danger btn-sm`).
  - Vergangene: «Wieder buchen» (*proposal*, links to `/bookoptions` with the same therapy and duration).
  - Storniert: «Reaktivieren».
- **Page end:** a Samtgrün band (radius-md, padding 24) with the gold «Termin online buchen». This replaces the green «Neuen Termin buchen» button on white.
- **Visitor:** the inline login block from screen 3, instead of a card with one button.
- **Empty state:** «Sie haben keinen Termin geplant.»

### 7. `/clientList`: Kundenliste
- **Header actions:** «Neuer Kunde» (opens a dialog: e-mail field + «Neukunde hinzufügen») and «⋯» (E-Mail-Adressen kopieren (4), Leeres Neukunde-Formular DE/EN/RU/FR/IT/ES).
- **Toolbar:**
  - large search field (`flex-1`, `search` icon, placeholder «Name, E-Mail oder Telefon»)
  - «Besucher» segmented
  - «Sortierung» compact select
- The three control cards are removed.
- **Rows:** `[avatar 36 px samt with gold initials | name + (34) + language code muted | mail + phone as mailto:/tel: links | Ort | «2 künftig · 9 vergangen · 1 storniert» plain text, numbers semibold | Nächster Termin | Journal + ⋯ (Dateien, Zeichnung, Bearbeiten)]`.
  - On phones: line 1 is name + next appointment, line 2 is the phone link (the therapist calls from here).
  - The name opens the journal.

### 8. `/journal`: Journal
- **Identity bar** instead of «Journal» as H1:
  - avatar 48 + H1 «Anna Muster», muted «34 · DE · seit 12.03.2025», phone and mail links
  - actions: Zeichnung, Dateien (2), «⋯» (Bearbeiten)
- **Desktop:** `grid-cols-[20rem_1fr]`.
- **Left, sticky panel «Gesundheit»:**
  - `dl` rows; every value other than «keine» or «normal» is semibold with a `triangle-alert` icon in `text-error` (Allergien: Nüsse)
  - then «Dateien» (2 rows)
  - then a 120 px thumbnail of the last drawing, linking to `/drawingBoard`
- **Right, a timeline:**
  - A 1 px border line on the left with 8 px samt dots per session.
  - Today's entry is open: a panel titled «Heute · Klassische Massage, 55 Min», with the 4 fields in one column (2 columns ≥ 1280), textareas of 4 rows, primary «Speichern» and a muted «Gespeichert 12:04».
  - Past entries are `details` rows: date · therapy · duration + the first line of «Therapie / Behandlung». They open read-only.
- **Phone:** identity → health warnings as a compact list → today → past.

### 9. `/account`: Mein Konto
- Patient page with the Kontoleiste.
- **Inner tabs:** «Persönliche Angaben · Gesundheit · Passwort · AGB». «Rollen» shows only in admin view.
- **Persönliche Angaben:** one column, 36rem wide.
  - Anrede as Choices (Frau, Herr, Divers, Keine Angabe)
  - Vorname | Nachname (2 columns ≥ 640)
  - Telefon
  - Sprache (native names)
  - The completeness note is a muted line with a success `check` icon, not a badge.
  - Then h2 «Adresse»: Strasse mit Nr. · PLZ (6rem) + Wohnort · Land.
  - Then h2 «Für die Rückerstattung»: Geburtsdatum · Krankenkasse (Zusatzversicherung), with a link to the Rückvergütung page.
  - Then `details` «Weitere Angaben (optional)»: Autokennzeichen, Zweites Kennzeichen, Beruf, Hobby, «Wie sind Sie auf uns aufmerksam geworden?».
  - One «Speichern» at the end.
- **Gesundheit:**
  - One column, textareas of 3 rows.
  - An intro sentence on why the practice asks: «[PLATZHALTER: Text vom Kunden]». Do not invent who sees the data.
  - «Neukunde-Formular als PDF» as a secondary button.
- **Passwort:** 24rem wide.
- **Visitor:**
  - A centred block 26rem wide on white: mark 40 px, h2 «Anmelden», underline tabs «Anmelden | Neu hier».
  - Fix: «Passwort vergessen?» switches to the register tab today. Relabel it «Login-Link per E-Mail senden»; it is the same mechanism.

### 10. `/operationPlan`: Einsatzplan
- **«Therapeutinnen»** as `.rows`: name | status (Freigegeben / Nicht freigegeben) | Wochenplan select | «ab Mo 21.12.2026» date | «Freigeben» on the unreleased row. The header keeps «Alle freigeben».
- **Each Wochenplan is a panel:**
  - h2 «Woche A» with a `pen-line` rename button; «⋯» holds Klonen and Löschen
  - 7 rows `[6rem day | DayStrip sm 16 px | «09:30–19:30» muted]`
  - working slats in samt, pauses in `bg-surface`
  - Sonntag reads «geschlossen»
  - «Total 49 h»
- Clicking a row opens a sheet with Von, Bis, Flex-Pause Start and Dauer.
- Plans sit side by side ≥ 1280, stacked below.
- This fixes the start-time bug.

### 11. `/cashRegister`: Bargeldkasse
- **Top panel**, one line that wraps:
  - «Kassenstand» muted + «CHF 1'240.00» Jost 32 tabular
  - «Letzte Prüfung 11.12.2026: stimmt»
  - right: «Kasse zählen» (primary), «Buchführung PDF», «CSV»
- **Desktop:** `grid-cols-[1fr_22rem]`.
  - Left: «‹ Dezember 2026 ›» + the cash book table, amounts and Saldo right-aligned, «Quittung» per row in «⋯».
  - Right: panel «Transaktion erfassen», with Typ as a vertical Choices list of the 5 types, Datum, Betrag, Anmerkung, «Erfassen».
- **«Kasse zählen» opens a sheet/drawer:**
  - two groups, «Noten» (1000, 200, 100, 50, 20, 10) and «Münzen» (5, 2, 1, 0.50, 0.20, 0.10, 0.05)
  - one row each: «CHF 200» | − [count, 4rem, numeric] + (44 px steppers) | row total right
  - sticky foot: «Gezählt CHF 1'240.00 · Soll CHF 1'240.00 · Differenz CHF 0.00» + «Prüfung speichern»
  - This replaces the 13-field grid and the separate «Überprüfung» card.

### 12. `/vouchers`: H1 «Gutschein schenken»
The old title «Gesundheit und Wohlbefinden schenken» goes: the voice section bans the «Wohlbefinden» cliché.
- **Desktop:** `grid-cols-[1fr_24rem]`, with a sticky **live voucher preview** on the right (`VoucherCard.astro`):
  - `on-samt`, aspect 8:5, radius-md
  - gold mark 40 px + gold `wordmark`
  - «Gutschein» Jost 32 white
  - «für Lea · von Anna», filled from the inputs by a bundled script with `textContent`
  - «CHF 140» Jost 40 gold
  - the Sujet name
  - along the bottom edge the stepped `.slats` band in gold (the counter)
- **Phone:** the preview sits on top, full width.
- **Form:**
  - Wert as Choices «CHF 75 · 25 Min», «CHF 140 · 55 Min», «CHF 215 · 85 Min», «Anderer Betrag» (reveals a CHF input)
  - Von | Für
  - Sujet as Choices (Geburtstag, Weihnachten, Geschenk)
  - Bezahlung and Versand as vertical radio rows
  - the payment line (Twint, Mastercard, Google Pay, Apple Pay vor Ort) + phone/WhatsApp as muted text
  - primary «Gutschein anfragen»
- **Admin:** «Käufer» becomes a search field with results, not chips of every customer.

### 13. `/todo`: Aufgaben
- One `.rows` panel sorted by urgency.
- Row: `[status (Dringend / Bald / Offen) | «Zahlung fehlt» semibold + muted «Marco Probe · Sportmassage · 03.12.2026» | «CHF 140» right tabular | «Zahlung erfassen» (opens pay sheet)]`.
- The subtitle «3 offen» replaces the three coloured badges.
- The «Zugehörige Buchung» card is removed (the name links to the journal).
- Empty state: «Alles erledigt.»

### 14. `/voucherManagement`: Gutscheine
- **Header:** «Gutschein erfassen» (primary, to `/vouchers`), «Anfrage-Formular (PDF)».
- **Tabs:** «Aktiv | Archiv». These replace the «Archivliste anzeigen» button.
- **Rows:** `[«V000124» Jost tabular | 14.12.2026 | Käufer | «Anna → Lea» | Sujet | «CHF 140 · Rest 140» + 4 px samt remaining bar | status | Öffnen]`.
- «Öffnen» opens the drawer: the VoucherCard at the top, the existing fields below, then «Speichern» + «⋯» (Rechnung öffnen, Rechnung per E-Mail, Gutschein senden, Archivieren).
- **«Muster-Gutscheine»:** the three Sujets as small VoucherCards, the same component as screen 12.

### 15. `/performance`: Leistungsbericht
- **Remove the 5 stat cards.**
- **Top panel «Therapie-Dauer pro Monat»:** 12 samt slat columns (`bg-samt`, 0 radius, 2 px gap), heights in Tailwind steps, month initials below.
  - Values sit in the table below; the chart is `aria-hidden` and the table carries the data.
  - Slats measure time here as on the price chart.
  - Same «Beispielzahlen» label as now.
- **Table:**
  - one row per therapist, which expands (`details`, chevron) to its months instead of «↳» rows
  - numbers right-aligned tabular
  - a totals row at the bottom
- **Column explanations:** a muted footnote `dl`, 14 px.

### 16. `/absences`: Abwesenheiten
- **Top panel «Online-Buchung kurz sperren»:** «Die nächsten [−] 3 [+] Stunden keine Online-Buchung» + «Sperren».
- **Header action:** «Abwesenheit eintragen» opens a sheet with the existing fields; «Ganzer Tag» hides Von/Bis.
- **Desktop:** `grid-cols-[1fr_20rem]`.
  - Left: tabs «Künftig | Vergangen» + rows `[date Jost | type | time range | therapist | Bemerkung | ⋯ Löschen]`.
  - Right: `Calendar` (read-only) with absence days in `bg-surface` and their type as `title`/`sr-only` text.

### 17. `/drawingBoard`: Medizinische Zeichnung
- **Toolbar** on the left at 16rem on desktop; on phones a top bar that scrolls sideways:
  - Ansicht segmented (Vorne, Hinten, Links, Rechts, Wirbelsäule, Leer)
  - Farbe as 44 px swatches with `aria-label`
  - Grösse as three dots of 6/10/16 px with labels
  - Position segmented
  - «Leeren» in «⋯» with a confirm dialog
- **Canvas panel:** white, figure stroke `text-input` 1.5 px, `max-h-[70dvh]`.
- The header keeps «Zum Journal».
- Redraw the figure as a cleaner outline if time allows; do not trace posters.

### 18. Minor screens
- **`/activeRoles`** (reached from the sidebar footer):
  - Roles as a vertical radio list (rows 48 px).
  - Below it, h2 «System (nur Administrator)», moved from Heute: Scheduler Test, Test-E-Mail DE…ES, Datenbankaktualisierung Schritt 1, as `btn-secondary btn-sm` in one quiet panel.
- **`/auto-login`:**
  - Patient shell, a centred block 26rem wide.
  - mark 48 px, H1 «Login-Link abgelaufen», the existing sentence, an e-mail field, primary «Neuen Login-Link senden».

## Self-review (what I changed in this plan before handing over)
1. **My first «Heute» had a row of four KPI tiles.** That is the big-number default. I replaced it with the Tagesleiste and «Als Nächstes». They answer the real question between two treatments: who comes next, and what should I know before touching them.
2. **The first duration picker used the gold `.slat-bar` on white.** That breaks B's «gold lives on samt only». Now the slats are samt on white, and they turn gold only when the button fills samt.
3. **I first drew the Terminkarte as a ticket** with perforations and a notch. That is kitsch. It is now the same plain samt panel as the public hero panel.
4. **I considered mini occupancy strips in the patient's day picker.** They add clutter and show how busy the practice is. Dropped; patients see «4 frei».
5. **Three navigation patterns** (sidebar, drawer, bottom bar) looked like too many. Sidebar and drawer are one component. The bottom bar has only the 4 daily destinations, so I kept it.
6. **Sidebar group labels in caps** would be eyebrows. Changed to sentence case in gold.
7. **«In Kalender eintragen», «Wieder buchen» and the Gesundheit intro** are not in today's app. They are marked *proposal* or `[PLATZHALTER]`. No business facts were added.

## Checks for the builder
- 320 / 375 / 768 / 1280 px:
  - no sideways page scroll
  - the bottom bars never cover the last row (body padding)
  - the slat strip fits at 320
- No inline `style`. Slat positions are `col-start-*`/`col-span-*` classes; scripts are bundled.
- Gold only on samt. `.badge-warn` deleted. No `opacity` on text rows.
- Focus visible on samt (gold ring via `.on-samt`) and on white (accent ring).
- Every status is readable as text, not only as a dot or colour.
- Sheets: `Escape` closes them, and focus returns to the trigger.
