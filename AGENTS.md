# Foxinal Web — AI Agent Index

> Lightweight entrypoint for the marketing / support site. Read only what the task needs.

## Stack

| Layer | Tech |
|-------|------|
| App | Next.js (App Router) · React 19 · TypeScript |
| UI | Tailwind CSS v4 · Radix / shadcn-style `components/ui` · Tabler Icons |
| Data | Supabase (`lib/supabase.ts`) — changelog, feedback, upvotes |

## Layout

```
foxinal-web/
├── app/
│   ├── page.tsx              # Landing
│   ├── changelog/            # Release notes UI
│   ├── feedback/             # Feedback board UI
│   └── api/                  # changelog + feedback API routes
├── components/
│   ├── landing/              # Hero, showcase, bento, CTA, support
│   └── ui/
├── lib/                      # supabase, types, mock-data, utils
└── supabase/migrations/      # DB migrations
```

## Rules

1. **Site vs app** — this repo is marketing + changelog + feedback. Do not implement desktop SSH/SFTP/vault features here.
2. **Secrets** — Supabase keys only via env; never commit `.env` or service-role keys.
3. **Types** — keep `lib/types.ts` aligned with API responses and Supabase tables (`Changelog`, `Feedback`, etc.).
4. **Reuse UI** — extend `components/landing/*` and `components/ui/*` before inventing parallel layouts.
5. **Docs sync** — if routes, data models, or env requirements change, update this file in the same task.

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
