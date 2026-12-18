# TODO

- [x] T0: Recon + scaffold Next.js TS Tailwind project `google-one-clone` and git init | file: /home/christ/google-one-clone/package.json | verify: `cd /home/christ/google-one-clone && test -f package.json && test -f TODO.md`
- [x] T1: Capture evidence for key routes (about, ai-plans, daily-tasks, creative-pros, 4 articles) via clone-use key crawl | file: /home/christ/google-one-clone/.clone-use/crawl-state.json | verify: `cd /home/christ/google-one-clone && test -f .clone-use/crawl-state.json`
- [x] T2: Download/organize core assets (images/videos/icons) + build content/tokens manifests from evidence | file: /home/christ/google-one-clone/src/data/site.ts | verify: `cd /home/christ/google-one-clone && test -f src/data/site.ts`
- [x] T3: Build shared shell (layout, navbar, footer, mobile drawer, region modal, tokens, fonts) | file: /home/christ/google-one-clone/src/components/common/Navbar.tsx | verify: `cd /home/christ/google-one-clone && bun run build`
- [x] T4: Build `/about` home page with all observed sections and real assets/copy | file: /home/christ/google-one-clone/src/app/page.tsx | verify: `cd /home/christ/google-one-clone && bun run build`
- [x] T5: Build `/about/google-ai-plans` + `/about/explore/*` pages from evidence | file: /home/christ/google-one-clone/src/app/about/google-ai-plans/page.tsx | verify: `cd /home/christ/google-one-clone && bun run build`
- [x] T6: Build article template + 4 article pages from evidence | file: /home/christ/google-one-clone/src/app/about/articles/[slug]/page.tsx | verify: `cd /home/christ/google-one-clone && bun run build`
- [x] T7: Build plans/support/vpn/faq/terms routes + aliases/redirects | file: /home/christ/google-one-clone/src/app/about/plans/page.tsx | verify: `cd /home/christ/google-one-clone && bun run build`
- [x] T8: Final verify (build + link/asset sanity) and report | file: /home/christ/google-one-clone/README.md | verify: `cd /home/christ/google-one-clone && bun run build`
