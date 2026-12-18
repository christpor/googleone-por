# googleone-por

`googleone-por` is a clean-room Next.js clone of public Google One marketing pages (English, canonical routes) for UI and frontend reference. It focuses on readable structure, real captured copy, and stable route mapping instead of pixel-perfect or account-specific behavior.

It solves a common clone problem: demo pages that mix guessed content, broken routes, and no handoff context. This repo keeps the app deployable, documents every route, and separates app code (`frontend/`) from agent context (`context/`).

## 30-second setup

<details>
<summary>Local (Bun)</summary>

```bash
cd frontend
bun install
```

Run the app:

```bash
bun run dev
```

</details>

<details>
<summary>Production build check</summary>

```bash
cd frontend
bun run build
```

</details>

## Why this exists

1. **Problem:** Clone projects drift from real source pages. **Fix:** Routes and content are mapped in [`context/ROUTE_MAP.md`](./context/ROUTE_MAP.md) and backed by captured evidence in `.clone-use/` (local, gitignored).

2. **Problem:** UI clones often become hard to maintain. **Fix:** The app lives in [`frontend/`](./frontend/) with App Router pages under [`frontend/src/app/`](./frontend/src/app/), shared shell components in [`frontend/src/components/common/`](./frontend/src/components/common/), and typed content in [`frontend/src/data/`](./frontend/src/data/).

3. **Problem:** Agents lose context and edit the wrong files. **Fix:** A small context pack ([`AGENTS.md`](./AGENTS.md), [`context/AGENT.md`](./context/AGENT.md), [`context/SKILL_INDEX.md`](./context/SKILL_INDEX.md)) gives route ownership, commands, and safety rules.

4. **Problem:** Deploy steps are often unclear or unsafe. **Fix:** This README includes a Vercel preview-then-promote flow for the `googleone-por-clone` project with `frontend/` as the root directory.

## Project map

| Area | Path | Purpose |
|---|---|---|
| App root | [`frontend/`](./frontend/) | Next.js app (Vercel root directory) |
| Routes | [`frontend/src/app/`](./frontend/src/app/) | Page entrypoints (`/`, AI plans, explore, articles, plans, FAQ, terms) |
| Shared UI | [`frontend/src/components/common/`](./frontend/src/components/common/) | Navbar, footer, reveal motion wrapper |
| Content/data | [`frontend/src/data/site.ts`](./frontend/src/data/site.ts) | Navigation, home sections, plans, FAQ/article summaries |
| Article content | [`frontend/src/data/articles.ts`](./frontend/src/data/articles.ts) | Article detail content by slug |
| Agent brain | [`context/AGENT.md`](./context/AGENT.md) | Working rules, commands, known gaps |
| Route map | [`context/ROUTE_MAP.md`](./context/ROUTE_MAP.md) | Every route mapped to source file/data |

## Route coverage

The app includes these public routes:

- `/`
- `/about/google-ai-plans`
- `/about/explore/for-daily-tasks`
- `/about/explore/for-creative-pros`
- `/about/plans`
- `/about/support`
- `/about/vpn`
- `/faq` and `/faq/[slug]` (10 FAQ detail pages)
- `/about/articles/[slug]` (4 article pages)
- `/terms-of-service`

See the complete file-level map in [`context/ROUTE_MAP.md`](./context/ROUTE_MAP.md).

## Deploy to Vercel (`googleone-por-clone`)

Target project/domain name: `googleone-por-clone` (`https://googleone-por-clone.vercel.app` when the name is available).

Use the Vercel CLI from the app root (`frontend/`). Do not print environment variable values.

<details>
<summary>Safe preview-then-promote flow</summary>

```bash
cd frontend
vercel whoami
vercel link --yes
NO_UPDATE_NOTIFIER=1 vercel --yes
```

After the preview URL is created, check it returns HTTP 200 for key routes (`/`, `/about/google-ai-plans`, `/about/plans`, `/faq`), then promote:

```bash
NO_UPDATE_NOTIFIER=1 vercel --prod --yes
```

</details>

Vercel project settings:

- Project name: `googleone-por-clone`
- Root directory: `frontend`
- Framework preset: Next.js
- Install/build commands: Vercel defaults (or `bun install` / `bun run build`)

## Verification

```bash
cd frontend
bun run build
```

README link/emoji gate (run from repo root):

```bash
python3 - << 'EOF'
import re
from pathlib import Path

text = Path("README.md").read_text(encoding="utf-8")
links = [
    l for l in re.findall(r'\]\(([^)#]+)', text)
    if not l.startswith(('http://', 'https://', 'mailto:', '#'))
]
missing = [l for l in links if not Path(l).exists()]
assert not missing, f"Broken relative links: {missing}"
emoji_re = re.compile(r'[\U0001F300-\U0001FAFF\u2600-\u27BF]')
emojis = emoji_re.findall(text)
assert not emojis, f"Emojis found in README.md: {set(emojis)}"
print(f"PASS: {len(links)} links verified, 0 broken, 0 emojis.")
EOF
```

## Notes

- This is a UI/reference clone. It does not implement Google account sign-in, billing, or live localized pricing.
- Official Google links are kept as external destinations.
- Local capture evidence is stored in `.clone-use/` and is intentionally gitignored.

## License

MIT. See [`LICENSE`](./LICENSE).
