# Rules for the futuristic design

These add to the root `AGENTS.md`. Where the two differ, follow this file. They are separate because `next dev` rewrites the root file, and a second version of it on this branch would stop Git from switching designs.

The design and its reasons are in `docs/superpowers/specs/2026-12-25-futuristic-redesign-design.md`.

## What the effects are for

- Every effect explains something true about his work. Do not add movement that only decorates.
- Demo data is invented and says "Made-up data". Never present a demo as the real product.
- A skill links to a place only when that place's tags, `alsoUsed` or `skillAliases` in `src/Data/Constant.ts` support it.

## Where things live

- Client components are the navigation, contact form, hero (`src/Components/Field/`), demos (`src/Components/Demos/`), skill map, time comparison and copy button. Everything else stays on the server.
- Logic lives in `src/Utils/` and is tested in `tests/` with `pnpm test`. Node runs those modules directly, so they cannot use the `@/` alias, import images or use TypeScript that needs compiling, such as enums.
- `FieldRenderer.ts` only draws. `HeroMotion.ts` decides what moves. `Field.ts` holds the geometry, which the still image and the 3D scene share.

## Styling

- Use `type-wide` for main headings and numbers, `type-title` for names and small headings, `light` for anything on or current, and `slashed` for short facts in a line.
- Every rounded corner is a squircle. Images ignore that shape, so clip them with a wrapper.
- Demos adapt to their own width with container queries, not to the window.
- Shared page transitions use `sharedPart()`. Each name may appear once per page.
- The fonts in `src/app/fonts/` hold only the characters, widths and weights in use. To add some, cut them again from the originals.

## Check before finishing

- With reduced motion, without WebGL and without JavaScript, all content is still there.
- The hero slider works with a mouse, touch and the arrow keys, and wins over the intro.
