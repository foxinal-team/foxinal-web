# Foxinal Web — AI Agent Index

> Lightweight entrypoint for the marketing / support site. Read only what the task needs.

## Stack

| Layer | Tech |
|-------|------|
| App | Next.js (App Router) · React 19 · TypeScript |
| UI | Tailwind CSS v4 · Radix / shadcn-style `components/ui` · Tabler Icons |
| Data | **Supabase** — feedback + upvotes · **GitHub Releases** (`foxinal-app`) — changelog + download assets |
| Host | **Vercel** (Hobby OK) · auto-deploy on push to `main` · repo: `foxinal-team/foxinal-web` (public) |

## Layout

```
foxinal-web/
├── app/
│   ├── page.tsx              # Landing
│   ├── changelog/            # Release notes UI (GitHub)
│   ├── feedback/             # Feedback board UI (Supabase)
│   ├── sitemap.ts / robots.ts / manifest.ts
│   └── api/                  # feedback (+ legacy changelog API)
├── components/
│   ├── landing/              # Hero, FeatureSections, LocalFirst, DownloadCTA, SectionDivider
│   ├── JsonLd.tsx            # SoftwareApplication / Organization schema
│   └── ui/
├── lib/
│   ├── site.ts               # canonical URL + SEO copy
│   ├── github-releases.ts    # changelog source of truth
│   ├── supabase.ts           # feedback only (no mock fallbacks)
│   └── types.ts
└── supabase/migrations/      # 001_init.sql — run once in Supabase SQL Editor
```

## Rules

1. **Site vs app** — marketing + changelog + feedback only. No desktop SSH/SFTP/vault logic here.
2. **Design tokens** — match `foxinal-app` dark theme + [`../foxinal-app/DESIGN.md`](../foxinal-app/DESIGN.md):
   - background `oklch(0.14 0.015 280)` (`#0B0B10`), surface-solid `#14141E`
   - fox `#ea580c`; dark ladder `fox-deep #f97316` / `fox-bright #fb923c`
   - `--submit-fg #fff7ed`, `--radius 0.875rem`, Space Grotesk + JetBrains Mono
   - Prefer CSS vars over hardcoded hex in chrome
3. **No fake data** — if Supabase/GitHub is empty or unreachable, show **empty states**. Never ship mock feedback/changelog lists.
4. **Changelog** — from GitHub Releases API (`lib/github-releases.ts`). Publishing a release on `foxinal-app` updates `/changelog` (ISR ~60s). Do **not** require Supabase `changelogs` rows for the live site.
5. **Feedback** — Supabase tables `feedback` + `feedback_upvotes` only. Create/upvote fail clearly if env is missing.
6. **Secrets** — never commit `.env.local` or service-role/secret keys. Use publishable/anon for the browser.
7. **UI** — reuse `components/landing/*` and `components/ui/*`. Avoid decorative HUD corner ornaments on panels unless explicitly requested.
8. **Docs sync** — when routes, data sources, env, or deploy conventions change, update this file and `.cursor/rules/foxinal-web.mdc` in the same task.

## Environment

Copy `.env.example` → `.env.local`. Vercel → Project → Settings → Environment Variables (Production + Preview):

| Variable | Purpose |
|----------|---------|
| `NEXT_PUBLIC_SITE_URL` | Canonical / sitemap / OG base (no trailing slash), e.g. `https://foxinal.vercel.app` or `https://foxinal.dev` |
| `NEXT_PUBLIC_SUPABASE_URL` | Project URL only: `https://xxxx.supabase.co` (**not** `…/rest/v1/`) |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | `sb_publishable_…` (preferred). Legacy `NEXT_PUBLIC_SUPABASE_ANON_KEY` (`eyJ…`) also works |
| `GITHUB_TOKEN` | Optional; raises GitHub API rate limit for changelog |

## Supabase (feedback)

1. Create a project at [supabase.com](https://supabase.com).
2. SQL Editor → run `supabase/migrations/001_init.sql` (includes RLS; upvotes need UPDATE on `feedback` + DELETE on `feedback_upvotes`).
3. Keys: **Connect** or Settings → **API Keys** / Data API — Project URL + **Publishable** (or legacy anon). Never use secret/service_role in the Next app.
4. Restart `pnpm dev` after env changes.

## Changelog workflow

1. Cut a **GitHub Release** on `foxinal-team/foxinal-app` (tag `vX.Y.Z`, title, body markdown, attach dmg/AppImage/deb…).
2. Site `/changelog` and download CTAs read that release — no manual Supabase insert for notes.
3. Draft/prerelease releases are skipped.

## Deploy (Vercel)

1. Push to `foxinal-web` `main` → Vercel builds automatically (Git integration).
2. **Hobby** cannot deploy **private** repos under a GitHub **organization**. This repo is **public** so Hobby works. Alternatives: Pro, or move repo to a personal account.
3. Prefer personal Hobby team (not “Create Team → Pro”) unless Pro is intentional.
4. Custom domain: Settings → Domains. Project rename alone may not move `*.vercel.app`; add/set the desired `*.vercel.app` under Domains.

## SEO / Google

- `app/sitemap.ts`, `app/robots.ts`, `app/manifest.ts`, JSON-LD (`components/JsonLd.tsx`).
- Per-route `metadata` + `alternates.canonical`; feedback uses `app/feedback/layout.tsx` (page is client).
- Google Search Console: verify (meta via `metadata.verification.google` in `app/layout.tsx` if needed), submit `https://<SITE>/sitemap.xml`, Request indexing for `/` (and `/changelog`).
- When the public domain changes, update `NEXT_PUBLIC_SITE_URL` and re-check Search Console property.

## Commands

```bash
pnpm install
pnpm dev      # local site
pnpm build
pnpm lint
```

## Related

- Product workspace: [`../AGENTS.md`](../AGENTS.md)
- Desktop app + design tokens: [`../foxinal-app/AGENTS.md`](../foxinal-app/AGENTS.md), [`../foxinal-app/DESIGN.md`](../foxinal-app/DESIGN.md)
- Shared commit rule: [`../.cursor/rules/git-commits.mdc`](../.cursor/rules/git-commits.mdc)
