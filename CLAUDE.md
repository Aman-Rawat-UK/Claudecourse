# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Status

Initial scaffold for a Next.js eCommerce app. Only project structure, dependencies, config and minimal integrations exist. There are no eCommerce features, UI, DB schema, auth flows, payments or deployment yet.

## Commands

- `npm run dev` / `npm run build` / `npm start`
- `npm run lint` (ESLint), `npm run typecheck` (`tsc --noEmit`)
- `npm run db:generate | db:migrate | db:push | db:studio` (drizzle-kit, reads `DATABASE_URL`)
- No test runner is configured.

Setup: copy `.env.example` to `.env.local` and set `DATABASE_URL` (Neon), `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`.

## Stack and architecture

Next.js 16 (App Router, `src/` dir, `@/*` alias), TypeScript, Tailwind v4, Better Auth, Drizzle ORM on Neon Postgres (HTTP driver).

- `src/db/index.ts`: Drizzle client (`drizzle-orm/neon-http`). Throws at import if `DATABASE_URL` is unset.
- `src/db/schema.ts`: Drizzle schema (see Database conventions). `drizzle.config.ts` points at it and outputs migrations to `./drizzle`.
- `src/lib/auth.ts`: Better Auth server instance using `drizzleAdapter(db, { provider: "pg" })`, email/password enabled, `nextCookies()` plugin.
- `src/lib/auth-client.ts`: Better Auth React client.
- `src/app/api/auth/[...all]/route.ts`: mounts the auth handler.

Better Auth's tables (user, session, account, verification) are not defined yet. Generate them with `npx @better-auth/cli generate` into `src/db/schema.ts` before auth will work, then migrate.

## Database conventions

- Catalog schema is `categories` 1—< `products` 1—1 `inventory`. Scope is deliberately limited to these; carts, orders, payments, reviews, wishlists and variants are not modelled yet.
- Stock lives in `inventory.quantity` (one row per product, PK = `product_id`), not on `products`. The low-stock threshold (<= 3) lives in code (`getStockState` in `src/lib/data.ts`), not the DB.
- Money is stored as integer cents (`price_cents`). `formatPrice` takes cents.
- `products.image_url` and `gallery_urls` hold base image URLs without a `w=` param. Add the width at render time with `imageUrl(base, w)` from `src/lib/data.ts`.
- Categories are a table (`slug`, `name`, `position`), not free strings. Link to category pages with `categories.slug`, never by lowercasing the name.
- Pages and components never query `db` directly. Read through `src/lib/products.ts`, which returns a flat `ProductView`. Its functions use `'use cache'` with `cacheLife` and `cacheTag` (`products`, `product:<slug>`, `categories`) because `cacheComponents` is on. After changing catalog or stock data, call `revalidateTag` for those tags.
- Schema changes go through `db:generate` then `db:migrate` (review the SQL first). Avoid `db:push` so migration history stays intact.
- `npm run db:seed` (`src/db/seed.ts`) loads the catalog and is idempotent (upserts by slug). Seed before `next build`, because `generateStaticParams` needs at least one product slug.
- Better Auth tables, when generated, go into the same `src/db/schema.ts` as a separate migration.

## Notes

- `AGENTS.md` warns this Next.js version has breaking changes. Read the relevant guide in `node_modules/next/dist/docs/` before writing Next.js code.
- `LayoutProps` and similar types are generated globals. If `tsc` reports them missing, run `npx next typegen`.
- `.gitignore` ignores `.env*` except `.env.example`.
