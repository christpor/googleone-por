# AGENTS.md

Read `context/AGENT.md` before editing.

## Project
- Repo: `googleone-por` (public). App root: `frontend/` (Next.js + Bun).
- Purpose: clean UI clone/reference of public Google One EN pages. No auth/billing emulation.

## Commands (run in `frontend/`)
- `bun install`
- `bun run dev`
- `bun run build`
- `bun run lint`

## Rules
- Keep routes stable; update `context/ROUTE_MAP.md` on route/file changes.
- No secrets in logs/commits (`.env*`, Vercel env values, tokens).
- No `git add -A`; never commit `.clone-use/` or node_modules.
- Vercel deploys follow `vercel-use`: preview -> HTTP check -> promote prod.

## Context
- Brain: `context/AGENT.md`
- Route map: `context/ROUTE_MAP.md`
- Skill routing: `context/SKILL_INDEX.md`
