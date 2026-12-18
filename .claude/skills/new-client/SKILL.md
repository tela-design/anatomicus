---
name: new-client
description: Start a new client website from this kit. Use whenever the user sends a new project, intake form, call notes, a business name or an existing site to redo, even if they don't say "new client". Turns the input into client/brief.md, fills src/data/site.ts and content.ts, then hands off to /research and /design.
---

# New client

Goal: get from raw intake to a configured project with every gap visible, before any design or code.

1. **Read the input** (intake, notes, emails, existing site). If there is an existing website, fetch it and list its pages and URLs: they will need 301 redirects so the client keeps its Google rankings.
2. **Fill `client/brief.md`.** Use the client's words. Leave unanswered questions in place rather than guessing; guesses become wrong facts on a live site.
3. **Fill `src/data/site.ts`:** NAP exactly as on the Google Business Profile (look it up if public), hours, area served, the most specific schema.org type, response-time promise, CTA (the main conversion from the brief). `site.rating`: ask which platform holds the reviews (usually Google), the star average and the count, and the link to the profile; every site shows it in the hero. Then run **/reviews**: it reads the public Google profile and copies 3–5 real review texts for the home page (the client confirms publishing). Also ask: which towns and regions do clients come from (name the nearby city too), and may the street address be public (home office → Impressum only). Unknown → keep `[PLATZHALTER]`.
4. **Sketch the pages** in `src/data/content.ts`: one service entry per real service. Don't write final copy yet; that comes after /research picks the keywords.
5. **Log open items** in `client/decisions.md` (missing photos, reviews, Impressum data, decisions needed). This list becomes the email to the client.
6. Continue with **/research**, then **/design**.

Ask the user only what blocks progress (e.g. which services exist). Everything else goes on the open-items list.
