# Route Map — googleone-por

Source of truth for route ownership. Update this file when adding/removing routes.

## App routes

| Route | Type | Source file | Primary data/content | Notes |
|---|---|---|---|---|
| `/` | Static | `frontend/src/app/page.tsx` | `frontend/src/data/site.ts` | Home overview: hero, AI plans, storage plans, feature rails, storage blocks, YouTube perk, articles, FAQ, subscribe CTA |
| `/about/google-ai-plans` | Static | `frontend/src/app/about/google-ai-plans/page.tsx` | `frontend/src/data/site.ts` | Google AI plans detail page |
| `/about/explore/for-daily-tasks` | Static | `frontend/src/app/about/explore/for-daily-tasks/page.tsx` | Page content + `frontend/src/data/raw/about_explore_for_daily_tasks.json` | Daily tasks use case page |
| `/about/explore/for-creative-pros` | Static | `frontend/src/app/about/explore/for-creative-pros/page.tsx` | Page content + `frontend/src/data/raw/about_explore_for_creative_pros.json` | Creative pros use case page |
| `/about/plans` | Static UI clone | `frontend/src/app/about/plans/page.tsx` | `frontend/src/data/site.ts` | Plans/pricing comparison UI; no live geo-pricing or billing |
| `/about/support` | Static | `frontend/src/app/about/support/page.tsx` | Inline content | Support/help landing |
| `/about/vpn` | Static | `frontend/src/app/about/vpn/page.tsx` | Inline content | VPN unavailable notice |
| `/faq` | Static | `frontend/src/app/faq/page.tsx` | `frontend/src/data/site.ts` | FAQ index |
| `/faq/plan-sharing` | SSG | `frontend/src/app/faq/[slug]/page.tsx` | `pages` map in same file | FAQ detail |
| `/faq/plans-pricing` | SSG | `frontend/src/app/faq/[slug]/page.tsx` | `pages` map in same file | FAQ detail |
| `/faq/storage` | SSG | `frontend/src/app/faq/[slug]/page.tsx` | `pages` map in same file | FAQ detail |
| `/faq/member-benefits` | SSG | `frontend/src/app/faq/[slug]/page.tsx` | `pages` map in same file | FAQ detail |
| `/faq/privacy-security` | SSG | `frontend/src/app/faq/[slug]/page.tsx` | `pages` map in same file | FAQ detail |
| `/faq/google-products` | SSG | `frontend/src/app/faq/[slug]/page.tsx` | `pages` map in same file | FAQ detail |
| `/faq/google-one-app` | SSG | `frontend/src/app/faq/[slug]/page.tsx` | `pages` map in same file | FAQ detail |
| `/faq/international` | SSG | `frontend/src/app/faq/[slug]/page.tsx` | `pages` map in same file | FAQ detail |
| `/faq/google-experts` | SSG | `frontend/src/app/faq/[slug]/page.tsx` | `pages` map in same file | FAQ detail |
| `/faq/partners` | SSG | `frontend/src/app/faq/[slug]/page.tsx` | `pages` map in same file | FAQ detail |
| `/about/articles/3-ways-to-use-google-ai-plans` | SSG | `frontend/src/app/about/articles/[slug]/page.tsx` | `frontend/src/data/articles.ts` | Article detail |
| `/about/articles/google-ai-for-students` | SSG | `frontend/src/app/about/articles/[slug]/page.tsx` | `frontend/src/data/articles.ts` | Article detail |
| `/about/articles/google-one-ai-subscription-benefits` | SSG | `frontend/src/app/about/articles/[slug]/page.tsx` | `frontend/src/data/articles.ts` | Article detail |
| `/about/articles/maximize-cloud-storage-with-google-one` | SSG | `frontend/src/app/about/articles/[slug]/page.tsx` | `frontend/src/data/articles.ts` | Article detail |
| `/terms-of-service` | Static | `frontend/src/app/terms-of-service/page.tsx` | Inline content + official links | Terms summary page |
| `/_not-found` | Static | `frontend/src/app/not-found.tsx` | Inline content | 404 |

## Shared files

| Area | File/folder | Purpose |
|---|---|---|
| App shell | `frontend/src/app/layout.tsx` | Metadata, global layout, Navbar/Footer |
| Global styles | `frontend/src/app/globals.css` | Theme tokens, base styles, layout utilities |
| Navbar | `frontend/src/components/common/Navbar.tsx` | Top navigation, mobile drawer, explore menu |
| Footer | `frontend/src/components/common/Footer.tsx` | Footer links |
| Motion wrapper | `frontend/src/components/common/Reveal.tsx` | Reduced-motion-safe reveal animation |
| Site data | `frontend/src/data/site.ts` | Nav, plans, FAQs, home content, article cards |
| Article data | `frontend/src/data/articles.ts` | Article detail bodies/slugs |
| Raw evidence extracts | `frontend/src/data/raw/*.json` | Captured page extracts for reference |
| Types | `frontend/src/types/content.ts` | Shared content types |
| Utils | `frontend/src/lib/cn.ts`, `frontend/src/lib/assets.ts` | Class merge and asset helper |
| Public assets | `frontend/public/assets/` | Local static assets (currently image URL sources used) |

## Folder guide

```text
frontend/
  src/app/                 # route entrypoints (App Router)
  src/components/common/   # shared shell components
  src/components/ui/       # reusable UI primitives (add here)
  src/features/            # feature slices (add here when sections grow)
  src/data/                # content/data
  src/lib/                 # utilities
  src/types/               # TypeScript types
  src/styles/              # extra style modules/tokens (add here)
  public/assets/           # local images/icons/fonts/videos
```
