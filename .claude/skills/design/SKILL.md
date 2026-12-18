---
name: design
description: Set the visual direction for a client site and build or restyle pages with it. Use for any design, layout, styling, "make it look better", new page, hero, colours, fonts, or redesign request. Produces client/brand.md and the tokens in src/styles/global.css, then builds with the kit's components. Merged from Anthropic frontend-design and Uizze ui-taste.
---

# Design

Act as the design lead of a studio known for giving every client a distinct identity. The client has rejected templated work before. Boldness goes in one place; everything around it stays quiet and disciplined.

## 1. Ground it in the subject
Read `client/brief.md` and `client/seo-plan.md`. Name the subject, the audience and the site's one primary job. Distinctive choices come from the subject's world: its materials, tools, places, vocabulary. A bakery, a law firm and a climbing gym must not look related.

Look at 3–6 strong references: the client's own picks first, then current examples from Awwwards, Lapa Ninja, Godly, Behance or Dribbble (fetch what is accessible; ask the user for screenshots of the rest). Write down what each does well (hierarchy, rhythm, imagery, type), not just how it looks.

If the brief doesn't say, ask the user two things before the first sketch: a finished site whose craft level they want to match, and how much movement they want. Look at that site yourself and hand the art director screenshots of it, not only words. Without a bar the first round comes out plain, and the redo costs more than the question.

## Who does what
Steps 1–2 (direction and plan) are judgment work: hand them to the **`art-director` subagent (Opus)** and wait for its plan. Step 3 (building) runs in the main session (Sonnet). Bulk alt texts and metadata go to the **`seo-bulk` subagent (Haiku)**. Bring the art director back only if the result reads generic or the client rejects the direction.

## 2. Plan before code (write it into client/brand.md)
- **Palette:** 4–6 named hex values. One accent, used only for primary actions and active states. One grey family (warm or cool, never both).
- **Type:** one or two families with clearly different roles; deliberate, not the defaults you'd pick for anything. Self-host (Fontsource or files in `public/fonts`), check the licence. Set a real scale; body line length under ~75 characters.
- **Layout:** one sentence + an ASCII wireframe of the home page. State alignment.
- **Shape rule:** one radius scale, written down (e.g. buttons pill, cards 12, inputs 6).
- **The memorable thing:** the one element people will remember.

Then **review the plan against the brief:** if any part is what you'd produce for any similar business, change it and say why. Avoid these unless the brief asks for them:
- cream background + serif + terracotta accent; near-black + one neon accent; purple/indigo gradients with glow
- identical rounded cards with the same soft shadow for every section; glassmorphism; mesh-gradient heroes
- ALL-CAPS eyebrow labels above every heading; one word in a headline coloured or italic; numbered 01/02/03 when it isn't a sequence; «→» on every link; monospace as decoration; emoji as icons
- big-number + small-label stat heroes as a substitute for real substance
- tacky or busy effects: louvre/slat sliders, hectic slide-ins, horizontal scroll-jacking, inner shadows on photos. The user rejected all of them as «way too tacky»; calm and smooth wins

## 3. Build
- Inner pages: the content starts in the first screen (short headline block, strip photo ≤ 15rem, tight gap) and the page is never empty: real photos, wide container. Photos at original width, focal point set so the subject is whole.
- Put the tokens into `@theme` in `src/styles/global.css`; components use only tokens.
- Reuse kit components; restyle them rather than writing parallel ones.
- The hero opens with the most characteristic thing in the subject's world. H1 + primary CTA + phone + review rating (`RatingBadge`) visible without scrolling on mobile.
- Once images are placed, let `seo-bulk` write all alt texts in one pass.
- Images: real photos beat stock beat illustrations. Illustrations (unDraw, Open Peeps) and 3D icons (3dicons) only when they fit the brand, recoloured to the palette and used sparingly. UI icons from one set (Lucide paths, already in `Icon.astro`).
- Copy: plain, specific, the customer's words. Buttons say what happens («Termin anfragen», not «Absenden»). Same label for the same action everywhere. Errors say what went wrong and how to fix it.
- States: hover, focus, active, disabled, loading, error, success. Visible focus everywhere. Pointer cursor on everything clickable; keep the back-to-top button.
- Motion: follow what the user said in step 1. When they want it (usual for brand sites), use **/motion** with one idea that fits the subject, calm and short. Off for forms and admin screens, or when the user says so.

## 4. Look at it
Render at 375, 768, 1024, 1152 and 1280 px (browser pane). The header, headlines and hero crops most often break between 1024 and 1200 px. Photos with hands, faces or products must keep the subject inside the crop at every width. Before calling it done, count: accent hues (1), radii outside the scale (0), grey families (1), emoji in UI (0), gradients without a reason (0), duplicate labels for one action (0). Then remove one accessory. Hand off to **/review**.
