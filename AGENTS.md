# Foxinal Web — AI Agent Index

> Lightweight entrypoint for the marketing / support site. Read only what the task needs.

## Stack

| Layer | Tech |
|-------|------|
| App | Next.js (App Router) · React 19 · TypeScript |
| UI | Tailwind CSS v4 · Radix / shadcn-style `components/ui` · Tabler Icons |
| Data | Supabase — feedback/upvotes · GitHub Releases — changelog (`lib/github-releases.ts`) |

## Layout

```
foxinal-web/
├── app/
│   ├── page.tsx              # Landing
│   ├── changelog/            # Release notes UI
│   ├── feedback/             # Feedback board UI
│   └── api/                  # changelog + feedback API routes
├── components/
│   ├── landing/              # Hero, FeatureSections, LocalFirst, DownloadCTA
│   └── ui/
├── lib/                      # supabase, types, utils
└── supabase/migrations/      # DB migrations
```

## Rules

1. **Site vs app** — this repo is marketing + changelog + feedback. Do not implement desktop SSH/SFTP/vault features here.
2. **Design tokens** — match `foxinal-app` dark theme + [`../foxinal-app/DESIGN.md`](../foxinal-app/DESIGN.md): background `oklch(0.14 0.015 280)` (`#0B0B10`), surface-solid `#14141E`, fox `#ea580c` with dark ladder `fox-deep #f97316` / `fox-bright #fb923c`, `--submit-fg #fff7ed`, `--radius 0.875rem`, Space Grotesk + JetBrains Mono. Prefer CSS vars over hardcoded hex in layout/chrome.
3. **No fake data** — if Supabase/GitHub is empty or unreachable, show empty states. Do not ship mock lists. Changelog is sourced from `foxinal-app` GitHub Releases (not the Supabase `changelogs` table).
4. **Secrets** — Supabase keys only via env; never commit `.env` or service-role keys. Copy `.env.example` → `.env.local`.
5. **Types** — keep `lib/types.ts` aligned with API responses and Supabase tables (`Changelog`, `Feedback`, etc.).
6. **Reuse UI** — extend `components/landing/*` and `components/ui/*` before inventing parallel layouts.
7. **Docs sync** — if routes, data models, or env requirements change, update this file in the same task.

## Supabase setup

1. Create a project at [supabase.com](https://supabase.com).
2. SQL Editor → paste & run `supabase/migrations/001_init.sql`.
3. Project Settings → API → copy **Project URL** and **anon public** key into `.env.local`:
   ```bash
   NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
   ```
4. Restart `pnpm dev`. Feedback/changelog then read/write real tables.

## SEO

- Canonical base: `NEXT_PUBLIC_SITE_URL` (`lib/site.ts`) — set in Vercel to the live domain (`https://foxinal.vercel.app` or `https://foxinal.dev`).
- `app/sitemap.ts`, `app/robots.ts`, `app/manifest.ts`, and JSON-LD (`components/JsonLd.tsx`) ship with the site.
- Prefer meaningful `title` / `description` / `alternates.canonical` on every route (`feedback/layout.tsx` for the client page).

## Commands

```bash
pnpm install
pnpm dev      # local site
pnpm build
pnpm lint
```

## Related

- Product workspace: [`../AGENTS.md`](../AGENTS.md)
- Desktop app: [`../foxinal-app/AGENTS.md`](../foxinal-app/AGENTS.md)
