---
name: reviews
description: Collect the client's real customer reviews from their public Google Business Profile for the home page and the rating badge. Use in /new-client, whenever the user says reviews, Rezensionen, Bewertungen, testimonials or star rating, and before launch to refresh the numbers.
---

# Reviews from the public Google profile

Goal: `site.rating` (average, count, profile link) and 3–5 real reviews with their text in the content data, so the home page shows social proof. Real words only: you copy, you never write or polish.

1. **Find the profile.** In the browser pane open `https://www.google.com/maps/search/<business name> <town>`. Decline optional cookies («Reject all»). Check name, address and phone against `site.ts`; a different business with a similar name is the usual mistake.
2. **Read the numbers.** Average and count from the overview. Put them into `site.rating` (`value`, `count`, `source: 'Google'`, `url`: the plain `/maps/place/<name>/@lat,lng` link without tracking parameters).
3. **Open the Reviews tab,** scroll the list a few times so it loads, expand every «More». Reviews can be shown machine-translated: click «See original» and copy the original wording. Read the text out of the page (`get_page_text` or a small script in the pane); a screenshot is not enough for exact words.
4. **Pick 3–5** (more if several are strong): 5 stars, with real text, specific rather than generic («regelmässig», what the treatment helped with), different topics and voices, mostly in the site's language. Skip anything with names of third parties, health details of other people or complaints about prices.
5. **Write them to the content data** (`reviews` in `content.ts`, or `src/data/reviews.ts`): text unchanged, author shortened to first name + initial, `source: 'Google'`, rating as shown. Texts keep the language they were written in.
6. **Log it in `client/decisions.md`:** date read, rating and count, which reviews, that the client must confirm in writing that they may be published, and that the numbers must be re-read before launch.

If the profile doesn't exist or has fewer than 3 text reviews: leave the list empty, add «collect reviews, create the profile» to the client's to-do list, and say so. Never fill the gap with invented text.

Google's terms don't allow bulk scraping; copying a few reviews of the client's own profile by hand for their own site is the limit. For automatic live reviews the client needs the official Places API (needs a key and billing): offer it, don't set it up unasked.
