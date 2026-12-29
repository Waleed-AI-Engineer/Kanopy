---
type: workflow
status: active
created: 2026-12-30
updated: 2026-12-30
summary: How to find, write and maintain notes in this vault
---

# Use the vault

## When to use
Every task in this project.

## Steps
1. Read [[Home]] and open only the notes relevant to the task.
2. For planned work, create or update a note in `plans/`.
3. Do the work.
4. Before writing a note, search the vault. Update an existing note if one covers the topic.
5. Save what a later task would need: decisions with their reason, lessons, sources.
6. Update `updated` in each changed note, set the plan's status, and list new notes in [[Home]].

## Where notes go
- `memory/`: durable facts, decisions and lessons, one per note
- `plans/`: one note per piece of work
- `references/`: links, specs and research, with source and date
- `workflows/`: repeatable steps
- `documents/`: everything else, such as product and architecture notes
- `templates/`: starting points for new notes; not listed in Home

## Note format
- File names are kebab-case and unique across the vault, because links use the name only.
- Frontmatter: `type`, `status`, `created`, `updated`, `summary`. Dates are `YYYY-MM-DD`.
- `type` is `memory`, `plan`, `reference`, `workflow` or `document`.
- Plans use status `draft`, `active` or `done`. Other notes use `active`; delete them when wrong.
- Link related notes with wikilinks.
- Agents copying a template replace the `{{title}}` and `{{date}}` placeholders themselves. Obsidian fills them in when a person inserts one.
- Never include secrets, keys or personal data.
