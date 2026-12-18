---
name: motion
description: Add or tune animations on a client site with the kit's CSS-only motion module. Use for scroll animations, reveal effects, parallax, page transitions, hover effects, custom cursor, intro/loading screen, micro-interactions, or "make it feel more alive". Based on elite-css-animations, filtered for speed and accessibility.
---

# Motion

Motion must earn its place: name its purpose in one word (feedback, continuity, state change, attention, delight) or don't build it. One orchestrated moment beats a fade-up on every section, which reads as generated.

## Switches (src/data/site.ts → motion)
| Switch | What it does | Mark-up |
|---|---|---|
| `reveal` | fade + rise as elements enter the viewport (CSS scroll-driven) | `data-reveal` on the element |
| `parallax` | image drifts slower than the page | `data-parallax` on a wrapper with `overflow-hidden`, image inside |
| `pageTransitions` | cross-fade between pages (View Transitions) | nothing; loads `public/transitions.css` |
| `cursor` | ring cursor that grows on links (mouse only) | nothing |
| `intro` | name on a blank screen for ~0.9 s | nothing. Only for brands where it adds something; it delays the first impression |

All are CSS-first, need no library, are skipped for `prefers-reduced-motion`, and degrade to static content in browsers without support (e.g. scroll-driven animations in older Safari). That is fine: content must never depend on an animation to be visible.

## Rules
- Animate only `transform`/`translate`/`scale`/`opacity` (and `clip-path` sparingly). Never width, height, top, margin.
- Durations: press feedback 100–150 ms; hovers ≤ 200 ms; entrances 200–400 ms; strong ease-out `cubic-bezier(0.23, 1, 0.32, 1)`. Exits faster than entrances. Never ease-in on an entrance.
- Hover effects: subtle (`-translate-y-1`, colour shift, underline growth). Never on touch-only interactions as the only signal.
- Never animate text people are reading, never hide content until JS runs, no scroll-jacking (horizontal pinned scrolling was tried and removed again). One thing moves at a time; sliding galleries and fast slides read as hectic.
- `will-change` only during an animation.
- New effects go into `src/styles/motion.css` behind `html[data-motion~="name"]` and the reduced-motion media query, plus a switch in `site.ts`.
- Need GSAP-level sequencing (pinning, horizontal scroll, timelines)? Ask first: it adds a dependency and weight.

Check afterwards: smooth at 60 fps on a mid-range phone (Chrome DevTools CPU throttling 4×), with reduced motion turned on everything still visible and usable.
