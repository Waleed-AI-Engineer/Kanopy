---
type: reference
status: active
created: 2026-12-30
updated: 2026-12-30
summary: Seven design skills, their limits and where their output goes
---

# UI UX Pro Max

**Source:** https://github.com/nextlevelbuilder/ui-ux-pro-max-skill (MIT), npm package `ui-ux-pro-max-cli` 2.15.0

**Accessed:** 2026-12-30

## Key points
- All seven skills live in `.claude/skills/`. Agents without skill support can read each `SKILL.md`.
- `ui-ux-pro-max` searches local data on styles, colors, fonts, UX rules and tech stacks. Needs Python 3.
- `brand`: voice, identity and messaging
- `design`: logos, corporate identity, icons and social images
- `design-system`: design tokens and component specs
- `ui-styling`: shadcn/ui and Tailwind
- `slides`: HTML presentations
- `banner-design`: banners for social, ads, web and print

## Limits
- Image generation in `design` sends prompts, and any logo supplied, to Google Gemini. It needs `GEMINI_API_KEY` and the `google-genai` and `pillow` Python packages. Never put the key in the vault or in git.
- `banner-design` refers to skills this package does not include: `ai-artist`, `ai-multimodal` and `chrome-devtools`. Its steps that run their scripts fail; HTML/CSS banners still work.
- Local change: paths in four `design` files now start with `.claude/skills/` instead of `~/.claude/skills/`. Running `uipro init` or `uipro update` may undo this.
- `uipro-cli` is an outdated package. Do not use it.

## Relevance to Kanopy
Use it for any UI work. Save design systems inside the vault, from the repo root:

```bash
python3 .claude/skills/ui-ux-pro-max/scripts/search.py "<product type> <keywords>" --design-system --persist -p "Kanopy" --output-dir docs/documents
```

This creates `docs/documents/design-system/kanopy/MASTER.md`. Then list it in [[Home]].

The `brand` skill and its scripts expect brand guidelines at `docs/brand-guidelines.md`. Keep that path, and list the note in [[Home]] too.
