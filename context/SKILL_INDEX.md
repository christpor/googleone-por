# Skill Index

Use the smallest skill that matches the task.

| Task | Skill | Use for |
|---|---|---|
| Update docs/agent context | `context-engineer-por` | Keep AGENTS/context small, add handoff, avoid context bloat |
| Deploy/rollback/env/domain on Vercel | `vercel-use` | Preview deploy, HTTP check, prod promote, rollback, env keys (no secret values) |
| Re-capture source pages/assets | `clone-use` | Refresh evidence from one.google.com pages before editing copy/layout |
| README refresh | `readme-builder-por` | Keep README human, no emojis/badges/phantom commands, run link/emoji gate |

## Local safety gates
- No secrets in logs (`.env*`, Vercel env values).
- Deploy flow: preview -> verify -> promote prod.
- Keep `frontend/` as Vercel root directory.
