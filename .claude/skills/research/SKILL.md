---
name: research
description: Research a client's industry, local market, competitors and search keywords before designing or writing, and produce client/seo-plan.md. Use for every new project and whenever the user asks about SEO, keywords, ranking, Google, competitors, target area, local search, or "why doesn't the site show up". Also use before writing any page copy.
context: fork
agent: researcher
background: false
---

# Research (industry + local SEO)

Why: ranking and converting depend on using the words customers actually type and answering what they actually ask, for the area the business actually serves. Opinions don't rank; evidence does.

This skill runs inside the `researcher` subagent (Sonnet), so the heavy reading stays out of the main session. You start without the conversation: read `client/brief.md` and `src/data/site.ts` first. Record source + date for every claim in `client/seo-plan.md`. Never present an estimate as a measured number.

## 1. Industry and vocabulary
- How customers describe the service vs. trade jargon (e.g. «Zahnreinigung» vs. «Dentalhygiene»). Use the customer words in titles and H1s; jargon in body copy where it builds trust.
- Current conventions: what the best sites in this industry show (prices? online booking? before/after?), recent regulation (e.g. medical advertising rules), seasonal demand.

## 2. Target area
- Where the business is, where its customers come from, how far people travel for this service. Primary town + only the surrounding towns they genuinely serve, plus the big city or region people search for («bei Zürich», «Zürich Nord», «Winterthur»). Use it in title and description, not only the town.
- Local pages for other towns only if the business really serves them **and** each page has unique, useful content (local projects, travel info, local FAQs). Thin copies are doorway pages and get penalised.

## 3. Keywords (open data only)
Sources, in this order:
1. **Google autocomplete** variations: «[service] [town]», «[service] in der Nähe», «[service] kosten», «[service] [town] notfall».
2. **People also ask** + related searches → FAQ candidates.
3. **Google Trends** (CH, region) for comparing terms and seasonality.
4. **Competitors' titles, H1s and headings** for the top 3 organic and local-pack results.
5. **Google Keyword Planner** (free with an Ads account) if the user can export it; Search Console after launch is the real data.
Pick one primary keyword per page (no two pages target the same one) and 2–4 secondary keywords. Write the keyword map table.

## 4. Competitors
For the top 3 organic and local-pack results: why do they rank? (reviews count, GBP completeness, page depth, location pages, backlinks, speed). Note what to beat and what to copy.

## 5. On-page plan → implement
- Title: `Primary keyword + town | Brand` or `Primary keyword + town: USP`, ≤ 60 chars.
- Description: benefit + town + call to action, 120–155 chars.
- H1 = primary keyword in natural language; H2s cover secondary keywords and PAA questions.
- FAQs from PAA (real questions, short answers) with FAQPage schema.
- Alt text describes the image and includes the place/service only when that is what the image shows.
- Internal links with descriptive anchors (not «hier klicken»).
- Content depth: enough to answer the searcher fully. Service pages typically 400–900 words; don't pad.

## 6. Off-site (write into the plan for the user)
Google Business Profile (the biggest local factor), reviews, NAP-consistent directories (local.ch, search.ch, Bing Places, Apple Business Connect, industry associations), local backlinks, Search Console. The site alone can't guarantee position 1, so say so.

Output: completed `client/seo-plan.md`, titles/descriptions filled in `src/data/content.ts` and the pages, and a 5-line summary for the user.
