# Agent Brain — googleone-por

## What this is
Clean-room Next.js clone of public Google One marketing pages (EN/canonical) for UI/reference study. No auth, no billing, no account state.

## Stack
- Next.js 16.5.3 (App Router) + React 19 + TypeScript + Tailwind 4
- Motion/icons: framer-motion, lucide-react
- Package manager: Bun (`frontend/package.json`)

## Repo layout
- `frontend/` — deployable Next.js app (Vercel root directory)
- `frontend/src/app/` — routes/pages
- `frontend/src/components/common/` — shared shell (Navbar/Footer/Reveal)
- `frontend/src/data/` — site/content data (`site.ts`, `articles.ts`, `raw/` evidence extracts)
- `frontend/src/lib/` — utilities
- `frontend/src/types/` — shared types
- `context/ROUTE_MAP.md` — full route/file map (read before editing pages)
- `.clone-use/` — local capture evidence (gitignored)

## Commands (run from `frontend/`)
- Install: `bun install`
- Dev: `bun run dev`
- Build/verify: `bun run build`
- Lint: `bun run lint`

## Edit rules
- Keep route paths stable; update `context/ROUTE_MAP.md` when adding/removing routes.
- Use real captured copy/assets; no lorem ipsum, no emoji UI, no placeholder blocks.
- Do not add auth/billing emulation. External Google flows remain external links.
- Never commit secrets, `.env*`, or `.clone-use/`.

## Known gaps
- `/about/plans` is a UI clone; live geo-pricing/billing is not emulated.
- EN/canonical pages only (no full `/intl/*` clone).
- Motion is lightweight (reveal/fade) and reduced-motion safe.

## Deploy
- Vercel project: `googleone-por-clone` (root directory `frontend`).
- Use `vercel-use` gates: preview deploy -> HTTP check -> promote prod. No secret exfiltration.

## LAST SESSION HANDOFF
- Build passes (`bun run build`) with 25 prerendered/SSG routes.
- Restructure to `frontend/` + context pack + README/license completed in this session.
- Verify Vercel preview/prod URL after deploy and record in README.
