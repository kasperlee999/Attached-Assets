# Oaks & Bureau Consulting

A luxury hospitality consulting website and full admin dashboard for Oaks & Bureau — a premium bar/beverage consulting brand with a dark gold/black aesthetic.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string, `SESSION_SECRET` — JWT signing secret

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite + Tailwind CSS v4 + shadcn/ui (artifact: `velvet-pour`, path `/`)
- API: Express 5 (artifact: `api-server`, path `/api`)
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec in `lib/api-spec/openapi.yaml`)
- Auth: JWT via `jsonwebtoken`, token stored in localStorage as `ob_admin_token`
- Build: esbuild (CJS bundle)

## Where things live

- `lib/api-spec/openapi.yaml` — source-of-truth API contract (edit here, then run codegen)
- `lib/db/src/schema/` — Drizzle table schemas (leads, blog-posts, services-items, portfolio-items, appointments)
- `lib/api-client-react/` — generated React Query hooks
- `lib/api-zod/` — generated Zod validation schemas used by API server
- `artifacts/velvet-pour/src/pages/` — all frontend pages (public + admin)
- `artifacts/velvet-pour/src/components/admin/` — admin layout + sidebar
- `artifacts/api-server/src/routes/` — all API route handlers
- `artifacts/api-server/src/middlewares/admin-auth.ts` — JWT validation middleware
- `artifacts/velvet-pour/src/index.css` — luxury dark theme (gold/black), Cormorant Garamond + Raleway

## Architecture decisions

- OpenAPI-first: all API changes go in `openapi.yaml` → codegen regenerates React Query hooks + Zod schemas
- Orval naming rule: NEVER name component schemas `<OperationId>Body` — Orval auto-generates Zod schemas with that pattern, causing duplicate export conflicts. Use `Input` suffix for request body schemas.
- JWT auth: `SESSION_SECRET` env var signs tokens; `ADMIN_PASSWORD` env var (default `oaksbureau2024`) gates login; `setAuthTokenGetter` from `@workspace/api-client-react` injects token on every API request
- Boolean DB columns (`published`, `active`) require USING cast when migrating from text: `ALTER TABLE ... ALTER COLUMN ... TYPE boolean USING (col = 'true')`

## Product

- Public website: Hero, Services, About, Portfolio, Pricing, Testimonials, FAQ, Contact, Blog sections
- Admin portal at `/admin`: Login → Dashboard → Leads, Appointments, Blog editor, Services, Portfolio management
- Contact form saves leads to DB; appointment booking form saves appointments to DB
- Admin can manage all content, view and delete leads, update appointment statuses

## User preferences

- Brand: Oaks & Bureau (OB monogram). Password: `oaksbureau2024`
- Design: deep charcoal (#0A0A0A, #111), champagne gold (#C9A84C), Cormorant Garamond serif + Raleway sans

## Gotchas

- Tailwind v4: no `dark` in `@apply` directives — `@apply ... dark` is invalid syntax
- Always run codegen after editing `openapi.yaml`: `pnpm --filter @workspace/api-spec run codegen`
- When changing DB column types from text → boolean, use manual SQL with USING clause before `db push`
- Orval `<OperationId>Body` naming collision: see Architecture decisions above

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
