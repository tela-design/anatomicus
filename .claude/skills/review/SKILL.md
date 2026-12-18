---
name: review
description: Critical, evidence-based review of a client site before showing it to the client or launching. Use whenever the user asks to review, audit, critique, QA, check, test or "be honest about" a site or page, and after every major build step. Combines webdesign-review (prioritised domains, severity) with Uizze audit (rendered evidence, no false passes).
context: fork
agent: reviewer
background: false
---

# Review

Be the critic the client won't be. Judge against the brief and rules, not taste; every finding names a rule and a concrete fix. Say what works too.

This runs inside the `reviewer` subagent: fresh eyes, no memory of how the site was built. Read `client/brief.md`, `client/brand.md` and `client/seo-plan.md` first so you judge against the brief.

## Evidence first
Run `npm run build && npm run check`, then open the built site (`npm run preview`) in the browser pane. Check what is **rendered**, at 375, 768, 1024, 1152, 1280 and 1440 px, with real interactions (menu, form errors, form success, map, FAQ, consent). Look at animations while they run, not only their end state (pause with `document.getAnimations()`); a hidden browser pane freezes them, so finish them by script before screenshots and say so. Source code alone proves nothing; a check that couldn't run is "not checked", never "passed".

## Order (stop and fix criticals before going on)
1. **Accessibility:** one H1, heading order, labels, alt text, contrast ≥ 4.5:1 (3:1 large text) on the real background, keyboard through every interactive element, visible focus, reduced motion.
2. **Conversion and usability:** within 5 seconds on mobile: what is this, where, how do I contact them? CTA + phone above the fold, sticky mobile CTA, clickable phone/email/address, pointer cursor on every link and button (hover to check; custom clickable `div`s are findings), back-to-top button on every page, response-time promise, review rating visible in the hero or right below it and equal to the live profile, trust (3–5 real customer reviews with text on the home page, case studies, team) near decisions, thank-you page after forms.
3. **SEO:** the region (nearby city) is named in home title/description, hero and `areaServed`, not only the town; titles/descriptions unique and match the keyword map, H1 = primary keyword, breadcrumbs, internal links, schema valid (test with validator.schema.org and Google Rich Results Test after deploy), canonical, sitemap, robots, OG image.
4. **Visual craft:** first screen on every page type at 1440×900 and 375×812 shows the content, not just a headline and a big image; pages don't look empty; photos sharp (not upscaled) with the subject whole; no inner shadows; floating buttons aligned; hierarchy, spacing rhythm, type scale, one accent, one radius scale, image crops, nothing that looks templated (see /design list), copy in the customer's words.
5. **Responsive:** no horizontal scroll at 320 px, tap targets ≥ 44 px, images never stretched or overflowing.
6. **Performance:** Lighthouse (DevTools) or pagespeed.web.dev after deploy: aim for 95+ on all four on mobile. Hero image eager, rest lazy, no layout shift, no unused JS.
7. **Hosting:** after a deploy, every top-level address works without `.html` (`curl -I /kontakt`, a service page, a language page: 200, not 404/403).
8. **Security and privacy:** `dist/_headers` CSP covers every third party used (check the browser console for CSP errors in `npm run preview` with headers, or after deploy at securityheaders.com), no secrets in `dist/`, no cookies before consent.

## Report
Top 5 priorities first. Then per finding: **Area · Severity (Critical / Important / Recommendation) · Evidence (page, viewport, what you saw) · Fix.** Max ~20 findings; group repeats. Then strengths. Return the report; the main session applies the fixes and runs `/review` again on the affected parts.
