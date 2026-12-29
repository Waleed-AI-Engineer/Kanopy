# Kanopy: rules for AI agents

`docs/` is an Obsidian vault and the project's shared memory. All documents, plans, references and workflows live there.

## Vault
- **Start of task:** read `docs/Home.md`, then open only the notes relevant to the task.
- **End of task:** save new decisions and lessons, update the plan's status, and list new notes in `docs/Home.md`.
- Search `docs/` before creating a note. Update the existing note, and delete facts proven wrong.
- Never store secrets, keys or personal data in the vault.
- Folders, note format and steps: `docs/workflows/use-the-vault.md`.

## UI and design work
- Start UI work with the `ui-ux-pro-max` skill. For the other design skills, their limits and where to save output, read `docs/references/ui-ux-pro-max.md`.

## Git
- Never commit, push, merge or open pull requests. The user runs every git change.
- When work is ready, give the user:
  1. the branch name
  2. the commit message
  3. the merge steps: source branch, target branch and order

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
