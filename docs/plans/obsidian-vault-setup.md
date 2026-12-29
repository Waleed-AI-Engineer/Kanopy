---
type: plan
status: done
created: 2026-12-30
updated: 2026-12-30
summary: Set up docs/ as an Obsidian vault and shared memory for AI agents
---

# Obsidian vault setup

## Goal
`docs/` is the one home for documents, plans, references and workflows. Any agent can find what it needs from [[Home]] and write back what it learns.

## Steps
- [x] Folders, index, templates and [[use-the-vault]]
- [x] Minimal Obsidian settings
- [x] `AGENTS.md`, `CLAUDE.md` and `.gitignore`, including the rule in [[user-runs-all-git-changes]]

## Decisions
- `AGENTS.md` holds the rules and `CLAUDE.md` imports it, so all agents share one source.
- Rules are instructions only. No hook or permission setting enforces them.
- No community plugins, sync or dashboards.

## Open
- Project overview: waiting for the user's description of Kanopy.
