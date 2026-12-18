# googleone-por

Clean-room Next.js clone of public Google One marketing pages for UI/reference study.

## Routes
- `/` (Google One overview)
- `/about/google-ai-plans`
- `/about/explore/for-daily-tasks`
- `/about/explore/for-creative-pros`
- `/about/articles/[slug]` (4 captured article routes)
- `/about/plans`
- `/about/support`
- `/about/vpn`
- `/faq` and `/faq/[slug]`
- `/terms-of-service`

## Dev
```bash
bun install
bun run dev
```

## Verify
```bash
bun run build
```

## Notes
- Public marketing content cloned from `one.google.com/about` evidence.
- Images use official Google-hosted asset URLs captured from source pages.
- No auth/billing flows emulated; CTAs link to official Google One flows.
