---
type: document
status: active
created: 2026-12-30
updated: 2026-12-30
summary: Web app stack, where the setup lives and why it is set up this way
---

# App stack

Next.js 16 (App Router, `src/`), React 19, TypeScript, Tailwind CSS 4, TanStack Query 5, ESLint 10, npm. Exact versions are in `package.json`.

- TanStack Query is provided to every route by `src/app/providers.tsx`, rendered in `src/app/layout.tsx`. The server creates a new client per render so cached data never crosses users; the browser reuses one.
- `cacheComponents` and `partialPrefetching` are on in `next.config.ts`. They are the `create-next-app` defaults.
- Tailwind 4 has no `tailwind.config`; theme tokens go in `src/app/globals.css`.
- ESLint ignores `.claude/`, because the vendored skill scripts there fail the app's rules.
- npm prints `ERESOLVE` peer warnings on install: plugins inside `eslint-config-next` do not list ESLint 10 yet. Lint still runs.
- `next dev` maintains the marked Next.js blocks in `AGENTS.md`. Leave them in place.
- Next.js docs for the installed version are in `node_modules/next/dist/docs/`. The query patterns are in `app/guides/client-side-data-fetching/tanstack-query.md`.

## Login
- Email sign-in links, valid for 10 minutes, then a 7-day session cookie. Both are signed tokens in `src/lib/tokens.ts`; there is no database, so a link can be reused until it expires.
- `ALLOWED_EMAILS` is the allowlist. It is reread on every request, so removing an email and restarting or redeploying ends that person's access. Empty blocks everyone.
- Changing `SESSION_SECRET` signs everyone out.
- Every page or API route that shows project data must call `requireTeamMember()` or `getTeamMember()` from `src/lib/session.ts`. Layouts and redirects alone do not protect data.
- The sign-in form answers the same way for every email, and sends after replying, so it does not reveal who is on the list. Failed sends appear only in the server log.
- Links are sent over SMTP with `nodemailer`, using the `EMAIL_*` settings in `.env.example`; encryption is required. In development with `EMAIL_HOST` empty, the link is printed in the terminal instead.
- Links use `APP_URL`, or the project's own address on Vercel, never the request's Host header, which can be forged.
- The one-minute limit on repeat requests is per server process.

## Data
- `src/data/projects.json` holds 66 public records saved on 2026-12-30: 35 contracts from the USAspending API and 31 repositories from the GitHub API.
- Contract titles were written by hand, because the source has only all-caps descriptions. Descriptions are the source text, which USAspending cuts at about 250 characters. Records naming individuals were left out.
- Agency names carry acronyms, such as "(NASA)", so searches for them work.
- Live USAspending search took up to 20 seconds per query, which is why the app uses saved data.
- When refreshing the data, update `SNAPSHOT_DATE` in `src/lib/search.ts`.

## Hosting
- Vercel project `kanopy`, team `ahab-latifs-projects`. It is not connected to GitHub, so deploys run from the CLI: `vercel deploy --prod`.
- Vercel uploads the local folder, including uncommitted changes. `.vercelignore` keeps out `.env*`, `docs/` and `.claude/`.
- Settings changes, including `ALLOWED_EMAILS`, take effect only after a new deploy.

## Checks
`npm test`, `npm run lint` and `npm run build`. Tests use Node's built-in runner.
