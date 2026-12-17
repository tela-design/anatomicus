---
name: retro
description: Improve the starter kit after a client project. Use when a project is finished or handed over, when the user says "what did we learn", "improve the kit", "optimise the skills", or when the same correction came up more than once during a project.
model: opus
---

# Retro: make the kit better every project

Why: each project should make the next one cheaper and better. Corrections the user had to make twice are the clearest signal of what the kit is missing.

1. **Collect evidence** from this project: user corrections, `/review` findings that recurred, components written from scratch, things done by hand that a script could do, research that was slow.
2. **Classify** each item:
   - rule everyone should follow → `CLAUDE.md` (keep it short: replace, don't append)
   - workflow step → the relevant skill in `.claude/skills/`
   - reusable code → a kit component or `scripts/` (only if used by 2+ projects)
   - one-off → nowhere
3. **Edit like skill-creator:** explain the why instead of adding MUSTs, remove instructions that didn't pull their weight, keep each SKILL.md lean. If a skill didn't trigger when it should have, sharpen its `description`.
4. **Show the user a short diff summary** and apply the changes to the master kit (not just this client's copy) after their OK.
5. For bigger skill changes, the user can run Anthropic's `skill-creator` to test a skill against example prompts.
