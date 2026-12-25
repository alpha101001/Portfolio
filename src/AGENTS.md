# Rules for the futuristic design

These add to the root `AGENTS.md`. Where the two differ, follow this file.

The design and its reasons are in `docs/superpowers/specs/2026-12-25-futuristic-redesign-design.md`.

## What the effects are for

- Every effect explains something true about Avishek's work. Do not add movement that only decorates.
- AI-assisted engineering leads: the hero, the Workflow section and Start-Known come before the other work.
- The workflow is shown on Avishek's real projects, Start-Known and Alpha Dev Pro, not on this website. The website has one short entry in the project list.
- Everything in `workflow` and `buildDay` in `src/Data/Constant.ts` really happened, and is in the files or Git history of the project it names. Never claim that AI makes no mistakes. Show where they are caught.
- Private projects are never linked. `tests/Claims.test.mjs` lists the repositories that may be.
- Show the real product or describe the work in words. Never draw an invented screen for a real project.
- A skill links to a place only when that place's tags, `alsoUsed` or `skillAliases` in `src/Data/Constant.ts` support it.

## Where things live

- Client components are the navigation, contact form, hero (`src/Components/Field/`), skill map, workflow line, time comparison and copy button. Everything else stays on the server.
- Logic lives in `src/Utils/` and is tested in `tests/` with `pnpm test`. Node runs those modules directly, so they cannot use the `@/` alias, import images or use TypeScript that needs compiling, such as enums.
- `FieldRenderer.ts` only draws. `HeroMotion.ts` decides what moves. `Field.ts` holds the geometry, which the still image and the 3D scene share.

## Styling

- Use `type-wide` for main headings and numbers, `type-title` for names and small headings, `light` for anything on or current, and `slashed` for short facts in a line.
- Every rounded corner is a squircle. Images ignore that shape, so clip them with a wrapper.
- Past 1440px, `--container-page` and the root font size grow with the window, so the margins stay near 9% of the screen. Size things in `rem` to grow with them.
- `UI/Choices.tsx` shows one of several panels with radio buttons and CSS. Use it instead of new tab code.
- Pictures of real pages are taken signed out and link to the page they show. Crop them to 1280 x 680 on a desktop and 390 x 430 on a phone (390 x 480 for `SiteDay`), and save them as WebP, 1424 and 780 pixels wide.
- The `SiteDay` pictures are saved versions of the Start-Known website, each built again from its commit.
- Pictures of a private app must not show other project names, file paths or account details. Crop them out before the picture enters the repository.
- Shared page transitions use `sharedPart()`. Each name may appear once per page.
- The fonts in `src/app/fonts/` hold only the characters, widths and weights in use. To add some, cut them again from the originals.

## Check before finishing

- With reduced motion, without WebGL and without JavaScript, all content is still there.
- The hero slider works with a mouse, touch and the arrow keys, and wins over the intro.
