# Portfolio Project Guide

This repository is a Next.js + TypeScript personal portfolio, exported as static files and deployed to GitHub Pages.

Read `src/AGENTS.md` too. It holds the rules of the current design and wins where the two differ.

## Stack

- Next.js 16 (App Router) with `output: "export"`. There is no server at runtime.
- React 19 and TypeScript in strict mode.
- Tailwind CSS 4. Theme tokens live in `src/app/globals.css`.
- `react-hook-form` and the EmailJS REST API for the contact form.
- `react-icons` for icons.

## Project Layout

- `src/app/` contains the routes: `page.tsx` (home), `work/[slug]/page.tsx` (case studies), `not-found.tsx` and `sitemap.ts`.
- `src/Components/Sections/` contains the home page sections, in the order used by `src/app/page.tsx`.
- `src/Components/UI/Primitives.tsx` contains shared pieces: section, buttons, tags, logo tile, metric.
- `src/Utils/` contains the logic, tested in `tests/`. Most components run on the server, and `src/AGENTS.md` lists the few that run in the browser.
- `src/Data/Constant.ts` is the single source for all profile content.
- `src/Data/Seo.ts` builds titles, descriptions, share previews and structured data from that content.
- `src/Utils/Site.ts` owns the site address and base path.
- `public/` contains the CV, portrait and share image.

## Commands

```bash
pnpm dev          # http://localhost:3000/Portfolio
pnpm lint
pnpm typecheck
pnpm test         # the logic in src/Utils/ and the claims on the page
pnpm build        # writes the static site to out/
pnpm check:links  # checks every internal link and file in out/
pnpm preview      # serves out/ at http://localhost:4173/Portfolio/
```

Use pnpm for dependency installs, scripts, and lockfile work. Do not switch to npm or yarn unless the user explicitly asks.

## Editing Rules

- Keep changes small and focused.
- Do not add dependencies unless explicitly requested.
- Change content in `src/Data/Constant.ts`, not in components. Every claim there must be true and match the CV, LinkedIn and GitHub.
- Use server components by default. Add `"use client"` only for real interaction.
- Do not use features that need a server: API routes, server actions, redirects, middleware, or on-demand image optimization.
- Never create a `src/Pages` or `src/pages` folder. On macOS, Next.js reads either one as its Pages Router.
- Use plain `<a href={withBasePath("/...")}>` for internal links, not `next/link`. `next/link` leaves keyboard focus behind on `/#Section` links, and mixing the two breaks the Back button.
- Use `withBasePath()` for `<img>` paths too, and `absoluteUrl()` for metadata. Next.js adds the base path to imported images by itself.
- Keep TypeScript below 6.1 until `eslint-config-next` supports newer versions.
- Do not modify user changes in unrelated files. Check `git status --short` before and after edits.

## UI and Styling

- Match the existing dark look and use the tokens in `src/app/globals.css`.
- Use `panel` for cards. Background blur is reserved for the navigation (`glass-nav`), because blurring many panels is slow on phones.
- Do not set `scroll-behavior: smooth` on `html` directly. It makes links such as `/#Contact` open at the top of the page.
- Keep text at 13px or larger and touch targets at 44px or larger.
- Prepare images as WebP at twice their display size before adding them to `src/assets/`.

## Verification

For every change, run `pnpm lint`, `pnpm test`, `pnpm build` and `pnpm check:links`.

For visual changes, also run `pnpm preview` and check 390, 768, 1440 and 2048px widths.

## Deployment Notes

- `.github/workflows/deploy.yml` builds and deploys `out/` on every push to `main`.
- GitHub Pages serves the site under `/Portfolio/`. To move it, change `src/Utils/Site.ts` and the two constants in `scripts/check-links.mjs` and `scripts/preview.mjs`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
