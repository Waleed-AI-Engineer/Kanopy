---
type: plan
status: done
created: 2026-12-30
updated: 2026-12-30
summary: Team-only email login, project search, results and detail pages
---

# Project search and login

## Goal
A signed-in Kanopy team member searches government and software projects, scans results and opens a detail page. Nobody else gets in.

## Steps
- [x] Save a snapshot of public records
- [x] Email sign-in links, sessions and the allowlist
- [x] Access checks in the search API and both project pages
- [x] Search, results, detail, loading, empty, error and not-found screens
- [x] Tests, `.env.example` and vault notes

## Decisions
- The user chose email sign-in over Google, and SMTP over Resend.
- Setup and reasons: [[app-stack]]. Look and layout: [[ui-design]].

## Open
- Real email delivery needs the team's SMTP account. It was tested only against a local mail server.
- Not built: live data refresh, saved searches, allowlist admin screen, roles, deployment.
- After signing in, people land on the search page, not on the shared link they first opened.
