<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Wanderlust repo notes

Single Next.js App Router app, no monorepo/workspaces. Pages/layouts in `src/app/`, UI in `src/components/`, helpers in `src/lib/`. Package manager is npm (`package-lock.json`).

## Commands

- `npm run dev` — dev server (Turbopack).
- `npm run lint` — ESLint 10 flat config (`eslint.config.mjs`). `next lint` was removed in Next 16; don't use it.
- `npx tsc --noEmit` — typecheck (no npm script; tsconfig is `strict`). `npm run build` also runs TypeScript.
- `npm run build` — production build (verified passing).
- There is no test runner, no CI workflow, no pre-commit config. Verification loop = `tsc --noEmit` → `npm run lint` → `npm run build`.

## Toolchain facts that change how you edit code

- Next.js 16.5.3 / React 19.3. Version-matched docs: `node_modules/next/dist/docs/`; breaking-change list: `node_modules/next/dist/docs/app/guides/upgrading/version-16.md` (e.g. `middleware` → `proxy`, async request APIs, `next/image` behavior changes).
- `next.config.ts` is non-default:
  - `cacheComponents: true` — caching is opt-in via `'use cache'`; data-fetch/caching rules differ from classic Next (`node_modules/next/dist/docs/app/getting-started/caching.md`).
  - `reactCompiler: true` — React Compiler is active: components must be pure (no impure reads/writes during render).
  - `turbopack.rules["*.css"]` loads `@tailwindcss/turbopack` — required for any Tailwind styling; don't remove.
- Tailwind CSS v4: no `tailwind.config.*` file; theme/CSS variables live in `src/app/globals.css`.
- shadcn style is `base-vega` (`components.json`): `src/components/ui/*` build on `@base-ui/react` (Base UI), **not Radix** — don't import `@radix-ui/*`. The `shadcn` CLI is a dependency for adding components.
- `cn` (from `src/lib/utils.ts`) re-exports the `cn` npm package — it is not the usual `clsx` + `tailwind-merge` pair.
- Page/layout props use Next's *global* types `PageProps<'/route'>` / `LayoutProps<'/route'>` — no import needed (see `src/app/layout.tsx`).
- Path alias: `@/*` → `./src/*`.
- Image assets are in `public/images/`; two files are spelled `Wanderlast*.png` (sic) — match the on-disk name, don't "fix" the typo in imports.

## Managed blocks

The `nextjs-agent-*` blocks above are rewritten in place by `next dev` / `next build` (`node_modules/next/dist/server/lib/generate-agent-files.js`). Keep them intact, keep your own notes outside the `BEGIN/END` markers, and commit `AGENTS.md` with your work.
